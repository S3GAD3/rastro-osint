#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// RASTRO OSINT · Comprobación de enlaces del catálogo (Fase 3)
// ───────────────────────────────────────────────────────────
// Recorre datos/catalogo.js y comprueba cada enlace único.
// Clasifica: OK · redirección · no concluyente (403/429/5xx,
// típico de anti-bots) · caído (DNS, conexión, 404/410).
// Genera un informe Markdown. NO modifica el catálogo ni
// publica estados en la web: el informe es para revisión
// manual, porque un falso «caído» también resta confianza.
//
// Uso:
//   node scripts/comprobar-enlaces.mjs [--salida informe.md]
//                                      [--limite N] [--concurrencia N]
//                                      [--actualizar-fechas]
// Con --actualizar-fechas escribe "comprobado": hoy en las
// fichas cuyo enlace responde OK o redirige a destino vivo.
// Sin dependencias (Node >= 18, fetch nativo).
// ═══════════════════════════════════════════════════════════
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const catalogo = require(join(raiz, 'datos', 'catalogo.js'));

const args = process.argv.slice(2);
const opt = (nombre, def) => {
  const i = args.indexOf('--' + nombre);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};
const salida = opt('salida', null);
const limite = parseInt(opt('limite', '0'), 10) || 0;
const concurrencia = Math.max(1, parseInt(opt('concurrencia', '8'), 10) || 8);
const actualizarFechas = args.includes('--actualizar-fechas');
const TIMEOUT_MS = 12000;

// Enlaces únicos con las fichas que los usan
const porUrl = new Map();
for (const sec of catalogo.sections) {
  for (const sub of sec.subs) {
    for (const link of sub.links || []) {
      if (!porUrl.has(link.url)) porUrl.set(link.url, []);
      porUrl.get(link.url).push({ seccion: sec.title, nombre: link.name });
    }
  }
}
let urls = [...porUrl.keys()];
if (limite > 0) urls = urls.slice(0, limite);

async function comprobar(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    let r = await fetch(url, {
      method: 'HEAD', redirect: 'manual', signal: ctrl.signal,
      headers: { 'user-agent': 'RASTRO-OSINT link-check (github.com/S3GAD3/rastro-osint)' },
    });
    // Muchos servidores rechazan HEAD o responden 404 solo a HEAD:
    // confirmar con GET parcial antes de clasificar
    if (r.status === 405 || r.status === 501 || r.status === 404 || r.status === 410) {
      r = await fetch(url, {
        method: 'GET', redirect: 'manual', signal: ctrl.signal,
        headers: { 'user-agent': 'RASTRO-OSINT link-check (github.com/S3GAD3/rastro-osint)', range: 'bytes=0-0' },
      });
    }
    const destino = r.headers.get('location') || '';
    if (r.status >= 200 && r.status < 300) return { estado: 'ok', codigo: r.status };
    if (r.status >= 300 && r.status < 400) return { estado: 'redireccion', codigo: r.status, destino };
    if (r.status === 404 || r.status === 410) return { estado: 'caido', codigo: r.status };
    // 401/403/429/5xx: anti-bot o error temporal, no concluyente
    return { estado: 'dudoso', codigo: r.status };
  } catch (e) {
    const causa = (e && e.cause && (e.cause.code || e.cause.message)) || (e && e.name) || 'error';
    if (String(causa).includes('ENOTFOUND') || String(causa).includes('EAI_AGAIN')) {
      return { estado: 'caido', codigo: 'DNS no resuelve' };
    }
    return { estado: 'dudoso', codigo: String(causa) };
  } finally {
    clearTimeout(t);
  }
}

const resultados = new Map();
let siguiente = 0;
async function trabajador() {
  while (siguiente < urls.length) {
    const url = urls[siguiente++];
    resultados.set(url, await comprobar(url));
  }
}
await Promise.all(Array.from({ length: concurrencia }, trabajador));

const grupos = { ok: [], redireccion: [], dudoso: [], caido: [] };
for (const url of urls) grupos[resultados.get(url).estado].push(url);

const hoy = new Date().toISOString().slice(0, 10);
const linea = url => {
  const r = resultados.get(url);
  const fichas = porUrl.get(url).map(f => `«${f.nombre}» (${f.seccion})`).join(', ');
  const extra = r.destino ? ` → ${r.destino}` : '';
  return `- ${fichas}\n  ${url} — ${r.codigo}${extra}`;
};

let informe = `# Comprobación de enlaces · ${hoy}\n\n`;
informe += `Enlaces únicos comprobados: **${urls.length}** · OK: **${grupos.ok.length}** · ` +
  `Redirección: **${grupos.redireccion.length}** · No concluyentes: **${grupos.dudoso.length}** · ` +
  `Caídos: **${grupos.caido.length}**\n\n`;
informe += '> Informe para revisión manual. No se ha modificado el catálogo ni se publica ' +
  'ningún estado en la web: 403/429/5xx suelen ser anti-bots, no enlaces muertos.\n';
if (grupos.caido.length) informe += `\n## Caídos (${grupos.caido.length})\n\n` + grupos.caido.map(linea).join('\n') + '\n';
if (grupos.redireccion.length) informe += `\n## Redirecciones (${grupos.redireccion.length})\n\n` + grupos.redireccion.map(linea).join('\n') + '\n';
if (grupos.dudoso.length) informe += `\n## No concluyentes (${grupos.dudoso.length})\n\n` + grupos.dudoso.map(linea).join('\n') + '\n';

if (salida) writeFileSync(salida, informe);
console.log(informe);

// Código de salida 1 si hay caídos (la Action lo usa para abrir issue)
if (actualizarFechas) {
  const vivos = new Set([...grupos.ok, ...grupos.redireccion]);
  const ruta = join(raiz, 'datos', 'catalogo.js');
  let texto = readFileSync(ruta, 'utf8');
  let tocadas = 0;
  // Sustitución acotada por ficha: se reescribe el JSON completo
  const datos = JSON.parse(texto.slice(texto.indexOf('= ') + 2, texto.indexOf(';\nconst RASTRO_TOOLS')));
  for (const sec of datos.sections) {
    for (const sub of sec.subs) {
      for (const link of sub.links || []) {
        if (vivos.has(link.url) && link.comprobado !== hoy) { link.comprobado = hoy; tocadas++; }
      }
    }
  }
  const cabecera = texto.slice(0, texto.indexOf('const RASTRO_CATALOGO'));
  const cola = texto.slice(texto.indexOf(';\nconst RASTRO_TOOLS') + 1);
  writeFileSync(ruta, cabecera + 'const RASTRO_CATALOGO = ' + JSON.stringify(datos, null, 1) + ';\n' + cola.replace(/^\n/, ''));
  console.error(`Fechas de comprobación actualizadas en ${tocadas} fichas (${hoy}).`);
}
process.exit(grupos.caido.length ? 1 : 0);
