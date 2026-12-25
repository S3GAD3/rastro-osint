// ═══════════════════════════════════════════════════════════
// RASTRO OSINT · Catálogo (única fuente de verdad, Fase 3)
// ───────────────────────────────────────────────────────────
// Aquí viven las herramientas propias (tools) y las categorías
// del catálogo (sections). La portada genera tarjetas y cifras
// desde estos datos: no escribas cifras a mano en el HTML.
//
// Formato .js (y no .json) a propósito: un <script src> funciona
// igual en GitHub Pages y abriendo index.html en local (file://),
// mientras que fetch() de un JSON falla en file:// por CORS.
// El contenido es JSON puro dentro de la constante, así que el
// script scripts/comprobar-enlaces.mjs lo lee con require().
//
// Campo opcional por ficha: "comprobado": "AAAA-MM-DD", fecha de
// la última comprobación en vivo del enlace. Solo se rellena
// cuando el enlace se ha comprobado de verdad.
// ═══════════════════════════════════════════════════════════
const RASTRO_CATALOGO = {
 "tools": [
  {
   "id": "rastro-phone",
   "name": "RASTRO · PHONE",
   "tag": "Teléfono",
   "icon": "📱",
   "color": "#0e7490",
   "desc": "Investigación de números de teléfono: normalización internacional, meta-búsqueda en 9 motores, verificación IMEI, WhatsApp/Telegram y cuaderno de evidencias.",
   "url": "https://s3gad3.github.io/rastro-phone/",
   "repo": "https://github.com/S3GAD3/rastro-phone"
  },
  {
   "id": "rastro-web",
   "name": "RASTRO · WEB",
   "tag": "Dominios, IPs y URLs",
   "icon": "🌐",
   "color": "#1e3a5f",
   "desc": "Estación OSINT para dominios, IPs y URLs: WHOIS/RDAP, DNS, Certificate Transparency, Wayback Machine, grafo de relaciones y exportación cifrada AES-256.",
   "url": "https://s3gad3.github.io/rastro-web/",
   "repo": "https://github.com/S3GAD3/rastro-web"
  },
  {
   "id": "rastro-gh",
   "name": "RASTRO · GH",
   "tag": "GitHub",
   "icon": "🐙",
   "color": "#3949ab",
   "desc": "Arqueología de identidad en GitHub: perfil, eventos, commits y forks para localizar direcciones de correo asociadas a una cuenta.",
   "url": "https://s3gad3.github.io/rastro-gh/",
   "repo": "https://github.com/S3GAD3/rastro-gh"
  },
  {
   "id": "rastro-header",
   "name": "RASTRO · HEADER",
   "tag": "Cabeceras de Correo",
   "icon": "✉️",
   "color": "#be185d",
   "desc": "Análisis forense de cabeceras de correo: validación SPF/DKIM/DMARC, reconstrucción de la ruta SMTP, detección de anomalías e indicadores de suplantación, y grafo interactivo de infraestructura.",
   "url": "https://s3gad3.github.io/rastro-header/",
   "repo": "https://github.com/S3GAD3/rastro-header"
  },
  {
   "id": "rastro-finint",
   "name": "RASTRO · FININT",
   "tag": "Financiero · Cripto",
   "icon": "💶",
   "color": "#b45309",
   "desc": "Análisis financiero: validación de IBAN/CCC y entidad bancaria, identificación de tarjetas (Luhn/BIN), verificación de direcciones Bitcoin/Ethereum y análisis de extractos con grafo de movimientos.",
   "url": "https://s3gad3.github.io/rastro-finint/",
   "repo": "https://github.com/S3GAD3/rastro-finint"
  },
  {
   "id": "rastro-company",
   "name": "RASTRO · COMPANY",
   "tag": "Empresas",
   "icon": "🏢",
   "color": "#0f766e",
   "desc": "Investigación OSINT de empresas y personas jurídicas: validación de NIF/CIF, consultas DNS/RDAP, generación automática de dorks y grafo de relaciones entre empresas, personas, marcas, dominios e IPs.",
   "url": "https://s3gad3.github.io/rastro-company/",
   "repo": "https://github.com/S3GAD3/rastro-company"
  },
  {
   "id": "rastro-image",
   "name": "RASTRO · IMAGE",
   "tag": "Imágenes · IMINT",
   "icon": "🖼️",
   "color": "#ea580c",
   "desc": "Análisis OSINT de imágenes: hashes de integridad, metadatos EXIF/XMP/IPTC, geolocalización GPS con doble verificación, pivotes de búsqueda inversa, ELA, OCR y detección de códigos QR/barras.",
   "url": "https://s3gad3.github.io/rastro-image/",
   "repo": "https://github.com/S3GAD3/rastro-image"
  },
  {
   "id": "rastro-person",
   "name": "RASTRO · PERSON",
   "tag": "Personas",
   "icon": "🧑‍💼",
   "color": "#b91c1c",
   "desc": "Organiza investigaciones OSINT sobre personas a partir de nombre, alias o documento: validación de DNI/NIE, matriz de búsquedas con dorks en varios buscadores, cuaderno de evidencias con nivel de confianza para reducir homónimos, grafo de relaciones e informe exportable HTML/TXT/JSON.",
   "url": "https://s3gad3.github.io/rastro-person/",
   "repo": "https://github.com/S3GAD3/rastro-person"
  },
  {
   "id": "rastro-link",
   "name": "RASTRO · LINK",
   "tag": "Análisis de Vínculos",
   "icon": "🕸️",
   "color": "#0284c7",
   "desc": "Analiza y representa visualmente entidades, relaciones y evidencias de una investigación: grafo editable (teléfonos, SIM, IMEI, personas, cuentas…), fichas con fuentes y fechas, inventario y análisis estructural, importación JSON/CSV y exportación JSON, CSV, PNG, HTML y PDF. Todo local en el navegador.",
   "url": "https://s3gad3.github.io/rastro-link/",
   "repo": "https://github.com/S3GAD3/rastro-link"
  },
  {
   "id": "rastro-catastro",
   "name": "RASTRO · CATASTRO",
   "tag": "Catastro",
   "icon": "🏠",
   "color": "#78716c",
   "desc": "Consulta y organiza información catastral pública no protegida: búsqueda por referencia catastral, dirección, coordenadas WGS84 o parcela rústica en los servicios de la Dirección General del Catastro. Ficha organizada (localización, uso, superficies, antigüedad), enlace a la cartografía oficial y exportación JSON/PDF.",
   "url": "https://s3gad3.github.io/rastro-catastro/",
   "repo": "https://github.com/S3GAD3/rastro-catastro"
  },
  {
   "id": "rastro-carrier",
   "name": "RASTRO · CARRIER",
   "tag": "Vehículos y Transporte",
   "icon": "🚛",
   "color": "#166534",
   "desc": "Ordena consultas OSINT abiertas sobre vehículos de transporte por carretera, sus autorizaciones y las empresas o personas vinculadas. Normaliza la matrícula, copia y abre el Registro de Empresas y Actividades de Transporte (REAT), extrae heurísticamente titular/NIF/autorización de una ficha pegada, mantiene cuaderno de hallazgos y exporta informe TXT/HTML y copia JSON.",
   "url": "https://s3gad3.github.io/rastro-carrier/",
   "repo": "https://github.com/S3GAD3/rastro-carrier"
  },
  {
   "id": "rastro-huella",
   "name": "RASTRO · HUELLA",
   "tag": "Extensión · Username & Email · v0.11",
   "icon": "👣",
   "color": "#125a9c",
   "isExtension": true,
   "desc": "Extensión que investiga la huella digital de un alias o un correo desde el propio navegador: 131 adaptadores por alias (redes sociales, foros, Mastodon…) y 34 por correo. Tres alcances de búsqueda (todas las fuentes, solo redes sociales o solo Instagram), verificación de positivos, filtro de cuentas localizadas, pivotes, correlación de nombres y avatares, galería de fotos y módulo opcional de Google por correo con sesión. Exporta paquete con informe HTML, CSV de todas las comprobaciones, registro de peticiones y SHA-256.",
   "repo": "https://github.com/S3GAD3/rastro-huella-extension"
  },
  {
   "id": "rastro-ig-relations",
   "name": "RASTRO · IG-RELATIONS",
   "tag": "Extensión · Relaciones de Instagram",
   "icon": "🔗",
   "color": "#c13584",
   "isExtension": true,
   "desc": "Extensión que registra los seguidores y seguidos que Instagram muestra a la sesión del investigador mientras desplaza la lista, fusiona varios perfiles objetivo en un mismo caso e identifica recíprocos (círculo cercano), perfiles comunes entre objetivos y rutas entre perfiles en un grafo interactivo. Etiquetas y notas por perfil, cobertura frente a la cifra declarada, registro de actividad y exportación con SHA-256: paquete ZIP, informe HTML/PDF, Excel, CSV para Maltego/i2/Gephi, GEXF, GraphML y PNG.",
   "repo": "https://github.com/S3GAD3/rastro-ig-relations"
  },
  {
   "id": "rastro-x-relations",
   "name": "RASTRO · X-RELATIONS",
   "tag": "Extensión · Relaciones de X",
   "icon": "✖️",
   "color": "#0f1419",
   "isExtension": true,
   "desc": "Herramienta hermana de IG-RELATIONS para X (Twitter): registra los seguidores y seguidos que X muestra a la sesión del investigador mientras desplaza la lista, guarda la ficha del perfil (nombre, biografía, ubicación, web y fecha de alta) y cruza varios objetivos en un grafo con recíprocos, comunes y matriz de coincidencias. Permite ampliar la captura desde un nodo del grafo y exporta con SHA-256: paquete ZIP, informe HTML/PDF, Excel con hoja de relaciones, CSV, GEXF, GraphML y PNG.",
   "repo": "https://github.com/S3GAD3/rastro-x-relations"
  },
  {
   "id": "rastro-ads",
   "name": "RASTRO · ADS",
   "tag": "Extensión · Monetización y Ads",
   "icon": "💰",
   "color": "#a66b00",
   "isExtension": true,
   "desc": "Extensión de navegador que documenta indicios de monetización, analítica y publicidad en una web: pub-IDs, Google Analytics/GTM, píxeles de Meta/TikTok e identificadores UET. Exporta informe con verificación SHA-256.",
   "repo": "https://github.com/S3GAD3/rastro-ads"
  },
  {
   "id": "rastro-paypal",
   "name": "RASTRO · PAYPAL",
   "tag": "Extensión · Perfiles PayPal",
   "icon": "💳",
   "color": "#287a4b",
   "isExtension": true,
   "desc": "Extensión experimental para investigar perfiles públicos de PayPal.Me a partir de username, correo o teléfono. Extrae nombre, ubicación, tipo de cuenta y foto visibles públicamente.",
   "repo": "https://github.com/S3GAD3/rastro-paypal"
  },
  {
   "id": "rastro-contact",
   "name": "RASTRO · CONTACT",
   "tag": "Extensión · Datos de Contacto",
   "icon": "📇",
   "color": "#7c3aed",
   "isExtension": true,
   "desc": "Extensión que extrae, normaliza y analiza históricamente datos de contacto de una web: emails, teléfonos y redes sociales, incluidos formatos ofuscados. Correlaciona con snapshots de Wayback Machine.",
   "repo": "https://github.com/S3GAD3/rastro-contact-extension"
  },
  {
   "id": "rastro-payint",
   "name": "RASTRO · PAYINT",
   "tag": "Extensión · Pasarelas de Pago",
   "icon": "💸",
   "color": "#1d4ed8",
   "isExtension": true,
   "desc": "Extensión que analiza pasarelas de pago y páginas de checkout: identifica el proveedor (Stripe, PayPal, SumUp, Redsys, Adyen y otros), IDs de comerciante, descriptores bancarios e identificadores de transacción mediante DOM, tráfico de red y resolvedores específicos por proveedor. Exporta en TXT/JSON/HTML con verificación SHA-256.",
   "repo": "https://github.com/S3GAD3/rastro-payint-extension"
  },
  {
   "id": "rastro-capture",
   "name": "RASTRO · CAPTURE",
   "tag": "Extensión · Captura y Preservación",
   "icon": "📸",
   "color": "#0891b2",
   "isExtension": true,
   "desc": "Extensión para documentar y preservar contenido de redes sociales (Instagram, TikTok y webs genéricas): publicaciones, perfiles y metadatos, capturas MHTML/JSON, grabación de vídeo por pestaña y descarga masiva de medios. Exporta paquete ZIP con informe, manifiesto y verificación SHA-256, sin servidores ni telemetría.",
   "repo": "https://github.com/S3GAD3/rastro-capture-extension"
  },
  {
   "id": "rastro-ip",
   "name": "RASTRO · IP",
   "tag": "Extensión · Direcciones IP · v0.4",
   "icon": "🛰️",
   "color": "#0d9488",
   "isExtension": true,
   "desc": "Extensión que analiza una IPv4/IPv6 en una sola consulta contra siete fuentes en paralelo y sin claves API (IPWhois, ipapi.is, IPinfo, RIPEstat, DNS-over-HTTPS, Tor Onionoo y RDAP del RIR): geolocalización, ISP, ASN y prefijo, contacto de abuso, VPN/proxy/Tor/centro de datos/red móvil y discrepancias entre proveedores. Orientación sobre qué datos solicitar al operador, fecha y hora de referencia y ficha resumen (16 × 6,1 cm) lista para pegar en un informe de investigación, además de TXT/HTML/JSON/PDF con SHA-256.",
   "repo": "https://github.com/S3GAD3/rastro-ip-extension"
  },
  {
   "id": "rastro-domain",
   "name": "RASTRO · DOMAIN",
   "tag": "Extensión · Nombres de Dominio · v0.3",
   "icon": "🌐",
   "color": "#4f46e5",
   "isExtension": true,
   "desc": "Hermana de RASTRO · IP para dominios, URLs y correos: RDAP del registro y del registrador (fechas, estado, titular visible, abuso), DNS completo con SPF/DMARC, certificados y subdominios en crt.sh, primera y última captura en Wayback y empresa que aloja. Alertas de phishing (dominio reciente, homógrafos IDN, plataformas gratuitas, CDN que oculta el origen…), orientación sobre qué datos solicitar al registrador y al alojamiento, y ficha resumen lista para pegar en un informe de investigación, con exportación TXT/HTML/JSON/PDF y SHA-256.",
   "repo": "https://github.com/S3GAD3/rastro-domain-extension"
  },
  {
   "id": "rastro-social-id",
   "name": "RASTRO · SOCIAL ID",
   "tag": "Extensión · IDs de Perfiles Sociales",
   "icon": "🆔",
   "color": "#c026d3",
   "isExtension": true,
   "desc": "Extensión que obtiene el ID numérico de perfiles de Instagram, TikTok y X (y la conversión inversa ID → username en Instagram y X). Consultas individuales o por lotes, fecha de creación derivada del ID (Snowflake en X, 32 bits en TikTok), FBID/secUid, foto embebida, historial exportable JSON/CSV e informe HTML/TXT con hash SHA-256 por registro y descarga.",
   "repo": "https://github.com/S3GAD3/rastro-social-id-extension"
  }
 ],
 "sections": [
  {
   "id": "s01",
   "num": "01",
   "title": "Buscadores y Plataformas",
   "slug": "buscadores-y-plataformas",
   "color": "#125a9c",
   "subs": [
    {
     "label": "Buscadores Generales",
     "links": [
      {
       "name": "All-io",
       "url": "https://all-io.net",
       "desc": "Metabuscador que lanza la consulta simultáneamente en Google, Bing, Yahoo, DuckDuckGo y otros.",
       "tags": [
        "metabuscador",
        "simultáneo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "DuckDuckGo",
       "url": "https://duckduckgo.com",
       "desc": "Buscador privado sin rastreo de usuario. Ideal para búsquedas anónimas en investigaciones.",
       "tags": [
        "privacidad",
        "buscador"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Carrot2",
       "url": "https://search.carrot2.org/#/search/web",
       "desc": "Buscador que organiza los resultados en clústeres temáticos para facilitar el análisis.",
       "tags": [
        "clústeres",
        "análisis",
        "resultados"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Google Scorza",
       "url": "https://cse.google.com/cse?cx=d28c23ec014bd4cca#gsc.tab=0",
       "desc": "Motor de búsqueda personalizado de Google orientado a investigación OSINT.",
       "tags": [
        "google",
        "osint",
        "cse"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Búsqueda archivos en la nube",
       "url": "https://cse.google.com/cse?cx=f466f6ea4886845d1",
       "desc": "Motor CSE de Google especializado en localizar archivos alojados en servicios de nube pública.",
       "tags": [
        "archivos",
        "nube",
        "google"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Perplexity AI",
       "url": "https://www.perplexity.ai",
       "desc": "IA de búsqueda que responde con fuentes citadas en tiempo real. Útil para síntesis rápida.",
       "tags": [
        "IA",
        "síntesis",
        "tiempo real"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Búsqueda Google Avanzada",
       "url": "https://www.google.com/advanced_search",
       "desc": "Formulario para construir búsquedas avanzadas con operadores sin escribirlos manualmente.",
       "tags": [
        "google",
        "dorks",
        "avanzado"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "Plataformas Multiherramienta",
     "links": [
      {
       "name": "OSINT Industries",
       "url": "https://osint.industries",
       "desc": "Plataforma que correlaciona email, teléfono y usuario con decenas de servicios registrados.",
       "tags": [
        "correlación",
        "email",
        "teléfono"
       ],
       "flags": {
        "acceso": "Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "OSINT Rocks",
       "url": "https://osint.rocks",
       "desc": "Conjunto de herramientas OSINT rápidas: lookup de email, teléfono, usuario y dominio.",
       "tags": [
        "multiherramienta",
        "lookup",
        "rápido"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Analyst Research Tools",
       "url": "https://analystresearchtools.com",
       "desc": "Colección curada de herramientas para analistas de inteligencia y periodistas de investigación.",
       "tags": [
        "analistas",
        "inteligencia",
        "colección"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "OSINT Framework",
       "url": "https://osintframework.com",
       "desc": "Árbol interactivo con cientos de herramientas OSINT organizadas por tipo de investigación.",
       "tags": [
        "framework",
        "directorio",
        "referencia"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "OSINT.sh",
       "url": "https://osint.sh",
       "desc": "Plataforma con múltiples herramientas integradas: subdominios, emails, IPs, certificados SSL.",
       "tags": [
        "multiherramienta",
        "dominio",
        "email"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Synapsint",
       "url": "https://synapsint.com",
       "desc": "Herramienta OSINT que combina búsqueda de IPs, dominios, emails y teléfonos en una sola interfaz.",
       "tags": [
        "IP",
        "dominio",
        "email",
        "teléfono"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       },
       "comprobado": "2026-12-25"
      }
     ]
    },
    {
     "label": "Búsqueda en Código y Archivos",
     "links": [
      {
       "name": "GitHub OSINT (Sinwindie)",
       "url": "https://github.com/sinwindie/OSINT",
       "desc": "Repositorio de Sinwindie (OSINT Dojo) con diagramas de superficie de ataque, recursos y herramientas OSINT para investigadores.",
       "tags": [
        "github",
        "repositorio",
        "recursos"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Grep.app",
       "url": "https://grep.app",
       "desc": "Búsqueda de código fuente en repositorios GitHub públicos. Localiza credenciales o datos expuestos.",
       "tags": [
        "código",
        "github",
        "credenciales"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "PublicWWW",
       "url": "https://publicwww.com",
       "desc": "Motor que busca en el código fuente de páginas web. Encuentra webs con un script o fragmento concreto.",
       "tags": [
        "código fuente",
        "web",
        "análisis"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "🔍 Dorks",
     "isDorks": true,
     "dorks": [
      {
       "label": "Documentos por término (PDF, Word, Excel, PowerPoint)",
       "q": "{tema|or} (filetype:pdf OR filetype:docx OR filetype:xlsx OR filetype:pptx)[ site:{dominio|domain}]"
      },
      {
       "label": "Documentos confidenciales o de uso interno",
       "q": "(\"confidencial\" OR \"uso interno\" OR \"no distribuir\" OR \"datos personales\") (filetype:pdf OR filetype:docx OR filetype:xlsx OR filetype:pptx)[ {tema|or}][ site:{dominio|domain}]"
      },
      {
       "label": "Hojas de cálculo con datos personales",
       "q": "(filetype:xlsx OR filetype:xls OR filetype:csv) (\"DNI\" OR \"NIF\" OR \"email\" OR \"teléfono\" OR \"contraseña\")[ {tema|or}][ site:{dominio|domain}]"
      },
      {
       "label": "Directorios abiertos (index of)",
       "q": "intitle:\"index of\" (\"parent directory\" OR \"last modified\")[ {tema|or}][ site:{dominio|domain}] -inurl:(jsp|pl|php|html|aspx|htm|cf|shtml)"
      },
      {
       "label": "Ficheros de configuración y secretos expuestos",
       "q": "(ext:env OR ext:cfg OR ext:conf OR ext:ini OR ext:yml OR ext:json OR ext:xml OR ext:log) (\"DB_PASSWORD\" OR \"API_KEY\" OR \"passwd\" OR \"secret\" OR \"token\")[ {tema|or}][ site:{dominio|domain}]"
      },
      {
       "label": "Copias de seguridad y volcados de base de datos",
       "q": "(ext:sql OR ext:bak OR ext:old OR ext:zip OR ext:7z OR ext:tar OR ext:gz) (\"backup\" OR \"dump\" OR \"INSERT INTO\")[ {tema|or}][ site:{dominio|domain}]"
      },
      {
       "label": "Paneles de login y administración",
       "q": "(inurl:admin OR inurl:login OR inurl:wp-admin OR inurl:administrator OR intitle:\"panel de control\")[ {tema|or}][ site:{dominio|domain}]"
      },
      {
       "label": "phpMyAdmin expuesto (opcional: limitar a un dominio)",
       "q": "intitle:\"phpMyAdmin\" \"Welcome to phpMyAdmin\" inurl:\"/phpmyadmin/\"[ site:{dominio|domain}]"
      },
      {
       "label": "Cámaras IP y visores web expuestos",
       "q": "(intitle:\"Live View / - AXIS\" OR intitle:\"webcamXP 5\" OR inurl:\"/view/index.shtml\" OR inurl:\"ViewerFrame?Mode=\" OR intitle:\"IP Camera\" inurl:\"/view.shtml\")"
      },
      {
       "label": "Documentos compartidos públicamente (Drive, Docs, Dropbox…)",
       "q": "(site:docs.google.com OR site:drive.google.com OR site:onedrive.live.com OR site:dropbox.com OR site:mega.nz) {tema|or}"
      },
      {
       "label": "Almacenamiento en la nube abierto (S3, Azure, GCS)",
       "q": "(site:s3.amazonaws.com OR site:blob.core.windows.net OR site:storage.googleapis.com OR site:digitaloceanspaces.com) {tema|or}"
      },
      {
       "label": "Licitaciones públicas por término (Plataforma de Contratación)",
       "q": "site:contrataciondelestado.es filetype:pdf[ {tema|or}]"
      }
     ]
    }
   ]
  },
  {
   "id": "s02",
   "num": "02",
   "title": "Personas",
   "slug": "personas",
   "color": "#1e3a5f",
   "subs": [
    {
     "label": "⭐ RASTRO (propia)",
     "links": [
      {
       "name": "RASTRO · PERSON",
       "url": "https://s3gad3.github.io/rastro-person/",
       "desc": "Investigación por nombre, alias o DNI/NIE: matriz de dorks en varios buscadores, cuaderno de evidencias con nivel de confianza, grafo de relaciones e informe exportable.",
       "tags": [
        "rastro",
        "persona",
        "dorks",
        "homónimos"
       ]
      },
      {
       "name": "RASTRO · LINK",
       "url": "https://s3gad3.github.io/rastro-link/",
       "desc": "Grafo editable de entidades y relaciones con fichas de evidencia, inventario y análisis estructural. Exporta JSON, CSV, PNG, HTML y PDF.",
       "tags": [
        "rastro",
        "vínculos",
        "grafo"
       ]
      }
     ]
    },
    {
     "label": "Búsqueda de Personas",
     "links": [
      {
       "name": "WebMii",
       "url": "https://webmii.com",
       "desc": "Busca información pública de personas en internet: fotos, perfiles sociales, artículos y más.",
       "tags": [
        "personas",
        "perfiles",
        "búsqueda"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "NAMINT",
       "url": "https://seintpl.github.io/NAMINT/",
       "desc": "Genera combinaciones de nombres de usuario a partir de nombre y apellidos para buscar en redes.",
       "tags": [
        "username",
        "combinaciones",
        "nombre"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Búsqueda en redes sociales (CSE)",
       "url": "https://cse.google.com/cse?cx=001580308195336108602:oyrkxatrfyq",
       "desc": "Motor CSE de Google que busca simultáneamente en varias redes sociales.",
       "tags": [
        "redes sociales",
        "simultáneo",
        "google"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "uFind.name",
       "url": "https://ufind.name",
       "desc": "Busca perfiles de una persona en redes sociales, foros y webs usando su nombre completo.",
       "tags": [
        "nombre",
        "redes",
        "foros"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Thatsthem",
       "url": "https://thatsthem.com",
       "desc": "Directorio de personas en EE.UU. que correlaciona nombre, email, teléfono, dirección e IP.",
       "tags": [
        "personas",
        "EE.UU.",
        "directorio"
       ],
       "flags": {
        "acceso": "Registro+Pago",
        "aviso": "delicado",
        "motivo": "Agrega datos personales de pago; la consulta sale a un tercero y puede quedar registrada."
       }
      },
      {
       "name": "Spokeo",
       "url": "https://www.spokeo.com",
       "desc": "Agregador de información pública: redes sociales, registros públicos, historial de direcciones.",
       "tags": [
        "personas",
        "registros",
        "redes"
       ],
       "flags": {
        "acceso": "Registro+Pago",
        "aviso": "delicado",
        "motivo": "Agrega datos personales de pago; la consulta sale a un tercero y puede quedar registrada."
       }
      },
      {
       "name": "Pipl",
       "url": "https://pipl.com",
       "desc": "Motor de búsqueda de identidades digitales que correlaciona datos de múltiples fuentes.",
       "tags": [
        "identidad",
        "correlación",
        "perfil"
       ],
       "flags": {
        "acceso": "Registro+Pago",
        "aviso": "delicado",
        "motivo": "Agrega datos personales de pago; la consulta sale a un tercero y puede quedar registrada."
       }
      },
      {
       "name": "Free People Search Tool",
       "url": "https://freepeoplesearchtool.com/#gsc.tab=0",
       "desc": "Herramienta gratuita para buscar personas en directorios públicos de EE.UU.",
       "tags": [
        "personas",
        "EE.UU.",
        "gratuito"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "BOE.es",
       "url": "https://www.boe.es",
       "desc": "Boletín Oficial del Estado español. Busca personas en sanciones, resoluciones judiciales y registros.",
       "tags": [
        "españa",
        "oficial",
        "judicial"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "Variantes de Nombre",
     "links": [
      {
       "name": "Bellingcat Name Variant Search",
       "url": "https://bellingcat.github.io/name-variant-search/#gsc.tab=0",
       "desc": "Genera variantes de un nombre en diferentes idiomas y sistemas de escritura para búsqueda global.",
       "tags": [
        "nombres",
        "idiomas",
        "bellingcat"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Forebears.io",
       "url": "https://forebears.io",
       "desc": "Distribución geográfica de apellidos y nombres. Estima el origen nacional de un sujeto.",
       "tags": [
        "apellidos",
        "origen",
        "demografía"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "Superficie de Ataque",
     "links": [
      {
       "name": "Person OSINT Attack Surface",
       "url": "https://github.com/sinwindie/OSINT/blob/master/Person/Person%20OSINT%20Attack%20Surface.pdf",
       "desc": "Diagrama completo de la superficie de ataque OSINT sobre una persona: todos los vectores de búsqueda.",
       "tags": [
        "superficie ataque",
        "diagrama",
        "referencia"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "FilePhish",
       "url": "https://greylensresearch.github.io/filephish/",
       "desc": "Genera dorks de Google automáticamente para buscar archivos PDF, XLSX, DOCX sobre un objetivo.",
       "tags": [
        "dorks",
        "archivos",
        "google"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Social Searcher",
       "url": "https://www.social-searcher.com/unofficial-search/",
       "desc": "Monitoriza y busca menciones en redes sociales en tiempo real sin necesidad de cuenta.",
       "tags": [
        "redes sociales",
        "monitorización",
        "menciones"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "🔍 Dorks",
     "isDorks": true,
     "dorks": [
      {
       "label": "Persona en boletines oficiales (BOE/BORME)",
       "q": "site:boe.es {nombre|name}"
      },
      {
       "label": "Perfil de LinkedIn",
       "q": "site:linkedin.com/in/ {nombre|name}[ {ciudad}]"
      },
      {
       "label": "Perfiles en redes sociales principales",
       "q": "{nombre|name} (site:x.com OR site:twitter.com OR site:instagram.com OR site:facebook.com OR site:tiktok.com OR site:linkedin.com)[ {ciudad}]"
      },
      {
       "label": "CV o currículum expuesto",
       "q": "{nombre|name} (filetype:pdf OR filetype:doc OR filetype:docx) (\"curriculum vitae\" OR \"currículum\" OR \"CV\") (\"teléfono\" OR \"email\" OR \"DNI\")"
      },
      {
       "label": "Posibles correos corporativos (juan.garcia@, jgarcia@…)",
       "q": "{nombre|alias}"
      },
      {
       "label": "Documentos que mencionan a la persona",
       "q": "{nombre|name} (filetype:pdf OR filetype:docx OR filetype:xlsx) site:es"
      },
      {
       "label": "Persona en contratos públicos",
       "q": "site:contrataciondelestado.es {nombre|name}"
      },
      {
       "label": "Persona en listados de oposiciones y resoluciones",
       "q": "{nombre|name} (\"admitidos\" OR \"aprobados\" OR \"lista definitiva\" OR \"resolución\" OR \"adjudicación\") filetype:pdf site:es"
      },
      {
       "label": "Persona en noticias de prensa nacional",
       "q": "{nombre|name} (site:elpais.com OR site:elmundo.es OR site:abc.es OR site:lavanguardia.com OR site:elconfidencial.com OR site:20minutos.es OR site:lavozdegalicia.es OR site:elperiodico.com OR site:eldiario.es OR site:publico.es)[ {ciudad}]"
      },
      {
       "label": "Persona en noticias judiciales y sucesos",
       "q": "{nombre|name} (\"sentencia\" OR \"condenado\" OR \"imputado\" OR \"detenido\" OR \"investigado\" OR \"juzgado\") site:es"
      }
     ]
    }
   ]
  },
  {
   "id": "s03",
   "num": "03",
   "title": "Teléfonos",
   "slug": "telefonos",
   "color": "#0e7490",
   "subs": [
    {
     "label": "Búsqueda e Identificación",
     "links": [
      {
       "name": "OSINT Industries",
       "url": "https://osint.industries",
       "desc": "Correlaciona un número de teléfono con cuentas registradas en decenas de servicios online.",
       "tags": [
        "teléfono",
        "correlación",
        "servicios"
       ],
       "flags": {
        "acceso": "Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Epieos",
       "url": "https://epieos.com",
       "desc": "A partir de un teléfono o email obtiene servicios registrados, cuenta Google y redes sociales.",
       "tags": [
        "teléfono",
        "email",
        "google"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "HaveIBeenPwned",
       "url": "https://haveibeenpwned.com",
       "desc": "Comprueba si un email o teléfono ha aparecido en filtraciones de datos conocidas.",
       "tags": [
        "filtraciones",
        "seguridad"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Phone Number Query Constructor",
       "url": "https://jarvis2ultron.github.io/phonenumberqueryconstructor/",
       "desc": "Genera automáticamente búsquedas en Google para distintas variantes de un número de teléfono.",
       "tags": [
        "dorks",
        "variantes",
        "google"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Phone Variant Search",
       "url": "https://www.no-nonsense-intel.com/phone-variant-search",
       "desc": "Busca todas las variantes de formato de un número telefónico en internet simultáneamente.",
       "tags": [
        "variantes",
        "formato",
        "búsqueda"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "Veriphone",
       "url": "https://veriphone.io",
       "desc": "Valida y obtiene información de números telefónicos internacionales: operadora, tipo y país.",
       "tags": [
        "validación",
        "operadora",
        "internacional"
       ],
       "flags": {
        "acceso": "Gratis+Registro+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "Free Carrier Lookup",
       "url": "https://www.freecarrierlookup.com",
       "desc": "Identifica la operadora de telefonía de cualquier número en EE.UU. y otros países.",
       "tags": [
        "operadora",
        "EE.UU.",
        "gratuito"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Country Codes",
       "url": "https://countrycode.org",
       "desc": "Referencia completa de prefijos telefónicos internacionales por país.",
       "tags": [
        "prefijos",
        "países",
        "referencia"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "Portabilidad España",
     "links": [
      {
       "name": "CNMC Portabilidad Móvil",
       "url": "https://numeracionyoperadores.cnmc.es/portabilidad/movil",
       "desc": "Consulta oficial de la CNMC para identificar la operadora actual de un número móvil en España.",
       "tags": [
        "cnmc",
        "portabilidad",
        "españa"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "CNMC Portabilidad Fija",
       "url": "https://numeracionyoperadores.cnmc.es/portabilidad/fija",
       "desc": "Consulta oficial de la CNMC para identificar la operadora de un número fijo en España.",
       "tags": [
        "cnmc",
        "portabilidad",
        "fija"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "DLTCode Operadora",
       "url": "https://dltcode.es/de-que-operador-es-un-numero",
       "desc": "Herramienta española para identificar la operadora de un número por su prefijo de numeración.",
       "tags": [
        "operadora",
        "españa",
        "prefijo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "IMEI",
     "links": [
      {
       "name": "IMEI.info",
       "url": "https://www.imei.info",
       "desc": "Busca información del dispositivo por IMEI: marca, modelo, país de origen y estado de bloqueo.",
       "tags": [
        "IMEI",
        "dispositivo",
        "modelo"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "IMEI Calculadora",
       "url": "https://www.imei.info/calc/",
       "desc": "Calcula y valida IMEIs usando el algoritmo de Luhn. Útil para verificar si un IMEI es válido.",
       "tags": [
        "IMEI",
        "validación",
        "luhn"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "IMEI24 Blacklist Check",
       "url": "https://imei24.com/blacklist_check/",
       "desc": "Comprueba si un IMEI está en listas negras internacionales por robo o fraude.",
       "tags": [
        "IMEI",
        "lista negra",
        "robo"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "GSMA Device Check",
       "url": "https://devicecheck.gsma.com",
       "desc": "Servicio oficial GSMA para verificar si un dispositivo está reportado como robado o perdido.",
       "tags": [
        "GSMA",
        "oficial",
        "robo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "HLR y Estado SIM",
     "links": [
      {
       "name": "SMSC HLR Lookup",
       "url": "https://m.smsc.ru/testhlr/",
       "desc": "Consulta HLR (Home Location Register) para verificar si un número está activo y en qué red.",
       "tags": [
        "HLR",
        "activo",
        "red"
       ],
       "flags": {
        "acceso": "Registro+Pago+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "IPQualityScore HLR",
       "url": "https://www.ipqualityscore.com/free-hlr-lookup/",
       "desc": "Lookup HLR gratuito que verifica el estado de un número: activo, portado, prepago o contrato.",
       "tags": [
        "HLR",
        "estado",
        "prepago"
       ],
       "flags": {
        "acceso": "Gratis+Registro+API",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "Artículos y Guías",
     "links": [
      {
       "name": "Guía WhatsApp OSINT",
       "url": "https://telegra.ph/C%C3%B3mo-obtener-informaci%C3%B3n-de-WhatsApp-a-partir-de-un-n%C3%BAmero-de-tel%C3%A9fono-06-03",
       "desc": "Guía completa sobre cómo obtener información de WhatsApp a partir de un número de teléfono.",
       "tags": [
        "whatsapp",
        "guía",
        "tutorial"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Guía Telegram desde teléfono",
       "url": "https://telegra.ph/C%C3%B3mo-obtener-informaci%C3%B3n-de-perfil-de-Telegram-a-partir-de-un-n%C3%BAmero-de-tel%C3%A9fono-06-03",
       "desc": "Técnicas para obtener el perfil de Telegram de una persona a partir de su número telefónico.",
       "tags": [
        "telegram",
        "guía",
        "perfil"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Teléfono a usuario UBER",
       "url": "https://telegra.ph/De-un-n%C3%BAmero-de-tel%C3%A9fono-a-conocer-el-nombre-de-usuario-de-UBER-asociado-06-17",
       "desc": "Técnica para vincular un número de teléfono con el nombre de usuario de UBER asociado.",
       "tags": [
        "uber",
        "técnica",
        "usuario"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Advanced Phone Number OSINT",
       "url": "https://medium.com/@marvelous678/advanced-phone-number-osint-ddabfe3d0bb5",
       "desc": "Artículo avanzado sobre técnicas OSINT aplicadas a la investigación de números telefónicos.",
       "tags": [
        "avanzado",
        "técnicas",
        "artículo"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "🔍 Dorks",
     "isDorks": true,
     "dorks": [
      {
       "label": "Teléfono en redes sociales y mensajería",
       "q": "{telefono|phone} (site:facebook.com OR site:instagram.com OR site:x.com OR site:linkedin.com OR site:t.me OR site:tiktok.com)"
      },
      {
       "label": "Teléfono en documentos públicos",
       "q": "{telefono|phone} (filetype:pdf OR filetype:doc OR filetype:docx OR filetype:xls OR filetype:xlsx OR filetype:csv OR filetype:txt)"
      },
      {
       "label": "Teléfono en anuncios y marketplaces",
       "q": "{telefono|phone} (site:milanuncios.com OR site:wallapop.com OR site:vibbo.com OR site:idealista.com OR site:fotocasa.es OR site:segundamano.es)"
      },
      {
       "label": "Teléfono en foros españoles",
       "q": "{telefono|phone} (site:forocoches.com OR site:elotrolado.net OR site:mediavida.com OR site:burbuja.info)"
      },
      {
       "label": "Teléfono en webs de titular (aviso legal / contacto)",
       "q": "{telefono|phone} (\"aviso legal\" OR \"contacto\" OR \"titular\" OR \"quiénes somos\") site:es"
      },
      {
       "label": "Teléfono en listas de spam y llamadas molestas",
       "q": "{telefono|phone} (site:listaspam.com OR site:responderono.es OR site:tellows.es OR site:cuantoscobran.com)"
      },
      {
       "label": "Teléfono asociado a fraude o estafa",
       "q": "{telefono|phone} (\"estafa\" OR \"fraude\" OR \"timo\" OR \"phishing\" OR \"vishing\" OR \"extorsión\" OR \"denuncia\")"
      },
      {
       "label": "Teléfono en pastes y volcados",
       "q": "{telefono|phone} (site:pastebin.com OR site:paste.ee OR site:rentry.co OR site:ghostbin.co OR site:controlc.com OR site:justpaste.it)"
      },
      {
       "label": "Enlaces de WhatsApp y Telegram con ese número",
       "q": "(inurl:\"wa.me/{telefono|intl}\" OR inurl:\"phone={telefono|intl}\" OR inurl:\"api.whatsapp.com\" \"{telefono|intl}\")"
      }
     ]
    }
   ]
  },
  {
   "id": "s04",
   "num": "04",
   "title": "Correos Electrónicos",
   "slug": "correos-electronicos",
   "color": "#a66b00",
   "subs": [
    {
     "label": "⭐ RASTRO (propia)",
     "links": [
      {
       "name": "RASTRO · HUELLA",
       "url": "https://github.com/S3GAD3/rastro-huella-extension/releases",
       "desc": "Extensión (v0.11): comprueba un email en 34 servicios, pivota sobre los hallazgos y exporta informe con SHA-256. Módulo opcional de Google por correo (nombre, foto, GAIA ID y reseñas de Maps) con sesión de Google.",
       "tags": [
        "rastro",
        "email",
        "pivote",
        "extensión"
       ]
      },
      {
       "name": "RASTRO · HEADER",
       "url": "https://s3gad3.github.io/rastro-header/",
       "desc": "Análisis forense de cabeceras: SPF/DKIM/DMARC, ruta SMTP, anomalías e indicadores de suplantación.",
       "tags": [
        "rastro",
        "cabeceras",
        "forense"
       ]
      }
     ]
    },
    {
     "label": "Búsqueda e Identificación",
     "links": [
      {
       "name": "OSINT Industries",
       "url": "https://osint.industries",
       "desc": "A partir de un email obtiene servicios registrados, cuenta Google, redes sociales y más.",
       "tags": [
        "email",
        "google",
        "redes"
       ],
       "flags": {
        "acceso": "Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Epieos",
       "url": "https://epieos.com",
       "desc": "Busca servicios vinculados a un email: cuentas de Google, calendarios, redes sociales.",
       "tags": [
        "email",
        "google",
        "servicios"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Fingerprint",
       "url": "https://fingerprint.to/demo",
       "desc": "Busca un email en más de 700 plataformas de una sola vez, sin necesidad de registro.",
       "tags": [
        "email",
        "multiplataforma",
        "demo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Avatarapi",
       "url": "https://avatarapi.com/",
       "desc": "Obtiene el avatar o foto de perfil asociada a un email en servicios como Gravatar.",
       "tags": [
        "avatar",
        "gravatar",
        "foto"
       ],
       "flags": {
        "acceso": "Gratis+Registro+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "Digital Footprint Check",
       "url": "https://digitalfootprintcheck.com/free-breach-checker.html",
       "desc": "Comprueba la huella digital de un email: filtraciones, registros y presencia en webs.",
       "tags": [
        "huella digital",
        "filtraciones",
        "email"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "tercero"
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "User Email Enrichment",
       "url": "https://taitems.github.io/user-email-enrichment/",
       "desc": "Enriquece un email con información de perfiles asociados en múltiples plataformas.",
       "tags": [
        "enriquecimiento",
        "perfiles",
        "email"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Hunter.io",
       "url": "https://hunter.io",
       "desc": "Encuentra emails corporativos de una empresa por dominio y verifica si existen.",
       "tags": [
        "empresa",
        "verificación",
        "dominio"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Emailrep.io",
       "url": "https://emailrep.io",
       "desc": "Analiza reputación de un email: antigüedad, presencia en redes, filtraciones y credibilidad.",
       "tags": [
        "reputación",
        "análisis"
       ],
       "flags": {
        "acceso": "Gratis+Registro+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "Skymem",
       "url": "https://www.skymem.info",
       "desc": "Busca emails en listados de correos empresariales y directorios públicos.",
       "tags": [
        "emails",
        "empresas",
        "directorio"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "Análisis de Cabeceras",
     "links": [
      {
       "name": "MXToolbox Email Headers",
       "url": "https://mxtoolbox.com/EmailHeaders.aspx",
       "desc": "Analiza cabeceras de email para rastrear el origen real, servidores intermedios y SPF/DKIM.",
       "tags": [
        "cabeceras",
        "SPF",
        "DKIM",
        "técnico"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Google Messageheader",
       "url": "https://toolbox.googleapps.com/apps/messageheader/analyzeheader",
       "desc": "Herramienta oficial de Google para analizar cabeceras de correo y detectar anomalías.",
       "tags": [
        "cabeceras",
        "google",
        "oficial"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "IPTrackerOnline Email Headers",
       "url": "https://www.iptrackeronline.com/email-header-analysis.php",
       "desc": "Analiza cabeceras de email con geolocalización de IPs de los servidores de origen.",
       "tags": [
        "cabeceras",
        "geolocalización",
        "IP"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "MHA Azure",
       "url": "https://mha.azurewebsites.net/",
       "desc": "Analizador de cabeceras de email con visualización clara del recorrido del mensaje.",
       "tags": [
        "cabeceras",
        "visualización",
        "recorrido"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Email Header Spreadsheet",
       "url": "https://docs.google.com/spreadsheet/ccc?key=0AoW7aksoVU98dGNFSUtfeXg4akpNTWM0Z2pHWjJzZUE#gid=0",
       "desc": "Hoja de cálculo de referencia para interpretar campos de cabeceras de correo electrónico.",
       "tags": [
        "cabeceras",
        "referencia",
        "guía"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "Fugas y Filtraciones",
     "links": [
      {
       "name": "HaveIBeenPwned",
       "url": "https://haveibeenpwned.com",
       "desc": "Comprueba si un email aparece en filtraciones de datos públicas conocidas.",
       "tags": [
        "filtraciones",
        "seguridad"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Cybernews Leak Check",
       "url": "https://cybernews.com/personal-data-leak-check/",
       "desc": "Comprobador de filtraciones de datos con base de datos actualizada de brechas de seguridad.",
       "tags": [
        "filtraciones",
        "cybernews",
        "verificación"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "🔍 Dorks",
     "isDorks": true,
     "dorks": [
      {
       "label": "Correo en toda la web (incluye formas ofuscadas [at], (at), arroba)",
       "q": "{email|email}"
      },
      {
       "label": "Correo en documentos públicos",
       "q": "{email|email} (filetype:pdf OR filetype:doc OR filetype:docx OR filetype:xls OR filetype:xlsx OR filetype:csv OR filetype:txt)"
      },
      {
       "label": "Correo en pastes y volcados",
       "q": "{email|email} (site:pastebin.com OR site:paste.ee OR site:rentry.co OR site:ghostbin.co OR site:controlc.com OR site:justpaste.it)"
      },
      {
       "label": "Correo junto a contraseñas o credenciales",
       "q": "{email|email} (\"password\" OR \"contraseña\" OR \"passwd\" OR \"pass:\" OR \"hash\")"
      },
      {
       "label": "Correo en repositorios de código",
       "q": "{email|email} (site:github.com OR site:gitlab.com OR site:bitbucket.org OR site:gist.github.com)"
      },
      {
       "label": "Usuario del correo como alias en redes",
       "q": "{email|local} (site:x.com OR site:instagram.com OR site:facebook.com OR site:github.com OR site:reddit.com OR site:tiktok.com OR site:youtube.com)"
      },
      {
       "label": "Otros correos del mismo dominio",
       "q": "\"@{email|edomain}\" (filetype:pdf OR filetype:doc OR filetype:docx OR filetype:xls OR filetype:xlsx OR filetype:csv OR filetype:txt)"
      },
      {
       "label": "Correo asociado a fraude, phishing o denuncias",
       "q": "{email|email} (\"estafa\" OR \"fraude\" OR \"phishing\" OR \"denuncia\" OR \"extorsión\" OR \"timo\")"
      },
      {
       "label": "Correo en avisos legales y datos de titular",
       "q": "{email|email} (\"aviso legal\" OR \"titular\" OR \"responsable\" OR \"contacto\")"
      },
      {
       "label": "Correo en registros y dominios (WHOIS público)",
       "q": "{email|email} (site:whoxy.com OR site:viewdns.info OR site:who.is OR site:whois.com)"
      }
     ]
    }
   ]
  },
  {
   "id": "s05",
   "num": "05",
   "title": "Nombres de Usuario",
   "slug": "nombres-de-usuario",
   "color": "#3949ab",
   "subs": [
    {
     "label": "⭐ RASTRO (propia)",
     "links": [
      {
       "name": "RASTRO · HUELLA",
       "url": "https://github.com/S3GAD3/rastro-huella-extension/releases",
       "desc": "Extensión (v0.11): busca un usuario en 131 fuentes, con alcance completo, solo redes sociales o solo Instagram. Verifica positivos, agrupa las cuentas localizadas, correla perfiles y avatares y exporta informe con SHA-256.",
       "tags": [
        "rastro",
        "username",
        "pivote",
        "extensión"
       ]
      }
     ]
    },
    {
     "label": "Búsqueda Masiva",
     "links": [
      {
       "name": "WhatsMyName (Streamlit)",
       "url": "https://whatsmyname.streamlit.app",
       "desc": "Versión web de WhatsMyName. Busca un nombre de usuario en +600 plataformas sin instalar nada.",
       "tags": [
        "masivo",
        "600 plataformas",
        "web"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "WhatsMyName App",
       "url": "https://whatsmyname.app",
       "desc": "Herramienta principal de búsqueda de username en más de 600 plataformas simultáneamente.",
       "tags": [
        "masivo",
        "open source",
        "600 redes"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "UserSearch.org",
       "url": "https://usersearch.org",
       "desc": "Busca un nombre de usuario en cientos de redes sociales, foros y plataformas.",
       "tags": [
        "masivo",
        "redes",
        "foros"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "IDCrawl Username",
       "url": "https://www.idcrawl.com/username-search",
       "desc": "Busca perfiles de una persona por nombre de usuario en cientos de servicios online.",
       "tags": [
        "perfiles",
        "búsqueda masiva",
        "servicios"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Sherlock",
       "url": "https://github.com/sherlock-project/sherlock",
       "desc": "Script Python que busca un nombre de usuario en más de 300 redes sociales.",
       "tags": [
        "python",
        "open source",
        "300 redes"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Fingerprint",
       "url": "https://fingerprint.to/demo",
       "desc": "Busca un nombre de usuario en más de 700 plataformas de una sola vez, sin necesidad de registro.",
       "tags": [
        "masivo",
        "700 plataformas",
        "demo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "Verificación y Disponibilidad",
     "links": [
      {
       "name": "Instant Username",
       "url": "https://instantusername.com/#/",
       "desc": "Comprobación instantánea de disponibilidad de nombre de usuario en las principales plataformas.",
       "tags": [
        "disponibilidad",
        "instantáneo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Namecheckup",
       "url": "https://namecheckup.com",
       "desc": "Verifica si un nombre de usuario está registrado en redes sociales, apps y dominios.",
       "tags": [
        "verificación",
        "disponibilidad"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Namevine",
       "url": "https://namevine.com",
       "desc": "Busca un nombre en Twitter, Facebook, YouTube, Instagram y dominio .com simultáneamente.",
       "tags": [
        "disponibilidad",
        "redes principales"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "🔍 Dorks",
     "isDorks": true,
     "dorks": [
      {
       "label": "Alias en redes sociales principales",
       "q": "{usuario|user} (site:x.com OR site:twitter.com OR site:instagram.com OR site:facebook.com OR site:tiktok.com OR site:reddit.com OR site:youtube.com OR site:t.me)"
      },
      {
       "label": "URLs de perfil directas en varias plataformas",
       "q": "(inurl:\"instagram.com/{usuario|uraw}\" OR inurl:\"x.com/{usuario|uraw}\" OR inurl:\"tiktok.com/@{usuario|uraw}\" OR inurl:\"github.com/{usuario|uraw}\" OR inurl:\"reddit.com/user/{usuario|uraw}\" OR inurl:\"t.me/{usuario|uraw}\" OR inurl:\"facebook.com/{usuario|uraw}\")"
      },
      {
       "label": "Alias fuera de las grandes redes (presencia secundaria)",
       "q": "{usuario|user} -site:facebook.com -site:instagram.com -site:x.com -site:twitter.com -site:linkedin.com -site:tiktok.com -site:youtube.com"
      },
      {
       "label": "Perfil de foro (patrones de URL habituales)",
       "q": "(inurl:\"/members/{usuario|uraw}\" OR inurl:\"/user/{usuario|uraw}\" OR inurl:\"/users/{usuario|uraw}\" OR inurl:\"/profile/{usuario|uraw}\" OR inurl:\"/u/{usuario|uraw}\")"
      },
      {
       "label": "Agregadores de enlaces (Linktree, bio.link…)",
       "q": "(site:linktr.ee OR site:bio.link OR site:beacons.ai OR site:carrd.co OR site:solo.to OR site:linkin.bio) {usuario|user}"
      },
      {
       "label": "Alias en código y gists (GitHub, GitLab)",
       "q": "(site:github.com OR site:gist.github.com OR site:gitlab.com OR site:bitbucket.org) {usuario|user}"
      },
      {
       "label": "Alias en pastes y volcados",
       "q": "{usuario|user} (site:pastebin.com OR site:paste.ee OR site:rentry.co OR site:ghostbin.co OR site:controlc.com OR site:justpaste.it)"
      },
      {
       "label": "Alias en plataformas de juegos y creadores",
       "q": "(site:steamcommunity.com OR site:twitch.tv OR site:pinterest.com OR site:medium.com OR site:tumblr.com OR site:soundcloud.com OR site:patreon.com) {usuario|user}"
      },
      {
       "label": "Alias en foros de hacking y filtraciones",
       "q": "{usuario|user} (site:xss.is OR site:exploit.in OR site:nulled.to OR site:cracked.io OR site:breachforums.st OR site:hackforums.net)"
      }
     ]
    }
   ]
  },
  {
   "id": "s06",
   "num": "06",
   "title": "Redes Sociales · SOCMINT",
   "slug": "redes-sociales-socmint",
   "color": "#6b46c1",
   "subs": [
    {
     "label": "⭐ RASTRO (propia)",
     "links": [
      {
       "name": "RASTRO · IG-RELATIONS",
       "url": "https://github.com/S3GAD3/rastro-ig-relations/releases",
       "desc": "Extensión: captura seguidores y seguidos de uno o varios perfiles de Instagram y los analiza en grafo (recíprocos, comunes entre objetivos, rutas), con exportación para Maltego/i2/Gephi y SHA-256.",
       "tags": [
        "rastro",
        "instagram",
        "seguidores",
        "grafo",
        "extensión"
       ]
      },
      {
       "name": "RASTRO · X-RELATIONS",
       "url": "https://github.com/S3GAD3/rastro-x-relations/releases",
       "desc": "Extensión: captura seguidores y seguidos de una o varias cuentas de X, guarda la ficha del perfil y los analiza en grafo (recíprocos, comunes, matriz de coincidencias), con exportación para Gephi y SHA-256.",
       "tags": [
        "rastro",
        "x",
        "twitter",
        "seguidores",
        "grafo",
        "extensión"
       ]
      },
      {
       "name": "RASTRO · SOCIAL ID",
       "url": "https://github.com/S3GAD3/rastro-social-id-extension/releases",
       "desc": "Extensión: ID numérico de perfiles de Instagram, TikTok y X (y ID → username en Instagram y X), fecha de creación derivada del ID, lotes e informe con SHA-256.",
       "tags": [
        "rastro",
        "instagram",
        "tiktok",
        "x",
        "ID",
        "extensión"
       ]
      }
     ]
    },
    {
     "label": "Instagram",
     "links": [
      {
       "name": "TikVib Instagram",
       "url": "https://www.tikvib.com",
       "desc": "Herramienta para ver y analizar perfiles y contenidos de Instagram de forma anónima.",
       "tags": [
        "instagram",
        "anónimo",
        "análisis"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Visor anónimo de terceros; registra perfil consultado."
       }
      },
      {
       "name": "Commentpicker Username",
       "url": "https://commentpicker.com/instagram-username.php",
       "desc": "Obtiene el nombre de usuario de Instagram a partir del User ID numérico.",
       "tags": [
        "instagram",
        "username",
        "ID"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Imginn",
       "url": "https://imginn.com",
       "desc": "Visualiza y descarga fotos, vídeos e historias de Instagram de forma completamente anónima.",
       "tags": [
        "instagram",
        "anónimo",
        "descarga"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Visor anónimo de terceros; registra perfil consultado."
       }
      },
      {
       "name": "OSINT Combine Instagram",
       "url": "https://www-osintcombine-com.filesusr.com/html/c17c29_845bc86cbcd4952322d48068cdbb8f11.html",
       "desc": "Herramienta de OSINTCombine para búsqueda avanzada en Instagram por hashtag, ubicación y usuario.",
       "tags": [
        "instagram",
        "búsqueda avanzada",
        "hashtag"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Osintgram",
       "url": "https://github.com/Datalux/Osintgram",
       "desc": "Herramienta open source para análisis OSINT de perfiles Instagram: seguidores, fotos, ubicaciones.",
       "tags": [
        "instagram",
        "open source",
        "análisis"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "delicado",
        "motivo": "Genera perfiles ficticios; úsalo solo con base legal y autorización según tu marco profesional."
       }
      },
      {
       "name": "Picnob",
       "url": "https://www.picnob.com",
       "desc": "Visor y descargador de contenido Instagram sin cuenta. Historias, posts y reels.",
       "tags": [
        "instagram",
        "visor",
        "descarga"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Visor anónimo de terceros; registra perfil consultado."
       }
      },
      {
       "name": "InstaHunt",
       "url": "https://instahunt.huntintel.io",
       "desc": "Herramienta de HuntIntel para investigación OSINT en perfiles de Instagram.",
       "tags": [
        "instagram",
        "huntintel",
        "investigación"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "delicado",
        "motivo": "Consulta publicaciones por ubicación en un servicio externo; puede revelar tu interés y las funciones completas exigen cuenta."
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "Dumpor",
       "url": "https://dumpor.io",
       "desc": "Ver y descargar contenido de Instagram de forma anónima sin necesidad de cuenta.",
       "tags": [
        "instagram",
        "anónimo",
        "descarga"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Visor anónimo de terceros; registra perfil consultado."
       }
      },
      {
       "name": "One-plus Instagram",
       "url": "https://one-plus.github.io/Instagram",
       "desc": "Colección de herramientas OSINT para Instagram: búsqueda por ID, usuario, hashtag y más.",
       "tags": [
        "instagram",
        "colección",
        "herramientas"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Commentpicker User ID",
       "url": "https://commentpicker.com/instagram-user-id.php",
       "desc": "Obtiene el ID numérico de una cuenta de Instagram a partir del nombre de usuario.",
       "tags": [
        "instagram",
        "user ID",
        "técnico"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "AnonyIG",
       "url": "https://anonyig.com/es/",
       "desc": "Visualizador anónimo de historias y perfiles de Instagram en español.",
       "tags": [
        "instagram",
        "historias",
        "anónimo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Visor anónimo de terceros; registra perfil consultado."
       }
      },
      {
       "name": "Flufi",
       "url": "https://flufi.me",
       "desc": "Herramienta para ver historias y contenido de Instagram de forma anónima.",
       "tags": [
        "instagram",
        "historias",
        "anónimo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Visor anónimo de terceros; registra perfil consultado."
       }
      }
     ]
    },
    {
     "label": "Facebook",
     "links": [
      {
       "name": "Lookup-ID Facebook",
       "url": "https://lookup-id.com",
       "desc": "Obtiene el ID numérico de perfiles, páginas y grupos de Facebook a partir de la URL.",
       "tags": [
        "facebook",
        "ID",
        "técnico"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Find Facebook ID",
       "url": "https://www.codeofaninja.com/tools/find-facebook-id/",
       "desc": "Herramienta alternativa para encontrar el ID de usuario o página de Facebook.",
       "tags": [
        "facebook",
        "ID",
        "técnico"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Facebook Login Identify",
       "url": "https://www.facebook.com/login/identify",
       "desc": "Técnica OSINT: al introducir un teléfono en la recuperación de contraseña se puede identificar la cuenta.",
       "tags": [
        "facebook",
        "técnica",
        "identificación"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Flujo de recuperación; puede alertar al titular."
       }
      },
      {
       "name": "WhoPostedWhat",
       "url": "https://whopostedwhat.com",
       "desc": "Búsqueda avanzada de publicaciones en Facebook por fecha, usuario o palabras clave.",
       "tags": [
        "facebook",
        "búsqueda",
        "publicaciones"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Genera perfiles ficticios; úsalo solo con base legal y autorización según tu marco profesional."
       }
      }
     ]
    },
    {
     "label": "TikTok",
     "links": [
      {
       "name": "TikVib",
       "url": "https://www.tikvib.com",
       "desc": "Análisis de perfiles y tendencias de TikTok: seguidores, engagement y contenido.",
       "tags": [
        "tiktok",
        "análisis",
        "perfil"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Análisis TikTok de terceros; registra cuenta consultada."
       }
      },
      {
       "name": "URLBird",
       "url": "https://urlebird.com/es/",
       "desc": "Busca y analiza vídeos, usuarios y hashtags de TikTok sin necesidad de cuenta.",
       "tags": [
        "tiktok",
        "búsqueda",
        "hashtag"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Visor TikTok de terceros; registra cuenta consultada."
       }
      },
      {
       "name": "SSSTik",
       "url": "https://ssstik.io/es",
       "desc": "Descargador de vídeos de TikTok sin marca de agua, directamente por URL.",
       "tags": [
        "tiktok",
        "descarga",
        "vídeo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Mavekite",
       "url": "https://mavekite.com",
       "desc": "Herramienta de análisis de cuentas de TikTok: estadísticas, contenido y evolución.",
       "tags": [
        "tiktok",
        "estadísticas",
        "análisis"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "Guía OSINT TikTok",
       "url": "https://www.secjuice.com/osint-investigations-on-tiktok/",
       "desc": "Artículo completo sobre técnicas de investigación OSINT aplicadas a TikTok.",
       "tags": [
        "tiktok",
        "guía",
        "técnicas"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "LinkedIn",
     "links": [
      {
       "name": "RocketReach",
       "url": "https://rocketreach.co/person",
       "desc": "Encuentra emails y teléfonos de profesionales a partir de su perfil de LinkedIn.",
       "tags": [
        "linkedin",
        "emails",
        "contacto"
       ],
       "flags": {
        "acceso": "Registro+Pago",
        "aviso": "delicado",
        "motivo": "Agrega datos personales de pago; la consulta sale a un tercero y puede quedar registrada."
       }
      },
      {
       "name": "Guía búsqueda avanzada LinkedIn",
       "url": "https://nubela.co/blog/how-to-find-anyone-with-an-advanced-linkedin-people-search/",
       "desc": "Guía completa para usar la búsqueda avanzada de personas en LinkedIn al máximo.",
       "tags": [
        "linkedin",
        "búsqueda avanzada",
        "guía"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "LinkedIn CSE Google",
       "url": "https://cse.google.com/cse?cx=012951739560700154499:8rl_7tkzjgq#gsc.tab=0",
       "desc": "Motor CSE de Google especializado en buscar perfiles de LinkedIn.",
       "tags": [
        "linkedin",
        "google",
        "cse"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "YouTube",
     "links": [
      {
       "name": "Filmot",
       "url": "https://filmot.com",
       "desc": "Busca en los subtítulos de millones de vídeos de YouTube por palabras clave.",
       "tags": [
        "youtube",
        "subtítulos",
        "búsqueda"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "YouTube Lookup",
       "url": "https://youtube-lookup.vercel.app",
       "desc": "Obtiene metadatos detallados de un vídeo o canal de YouTube por su ID o URL.",
       "tags": [
        "youtube",
        "metadatos",
        "lookup"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "YouTube Geofind (Location)",
       "url": "https://mattw.io/youtube-geofind/location",
       "desc": "Busca vídeos de YouTube publicados cerca de unas coordenadas geográficas específicas.",
       "tags": [
        "youtube",
        "geolocalización",
        "ubicación"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "YouTube Metadata",
       "url": "https://mattw.io/youtube-metadata/",
       "desc": "Extrae todos los metadatos disponibles de un vídeo de YouTube: fechas, IDs, estadísticas.",
       "tags": [
        "youtube",
        "metadatos",
        "técnico"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "YouTube Geofind",
       "url": "https://mattw.io/youtube-geofind/",
       "desc": "Busca vídeos de YouTube por área geográfica en un mapa interactivo.",
       "tags": [
        "youtube",
        "mapa",
        "geolocalización"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "Twitter / X",
     "links": [
      {
       "name": "Cache Digital Digging",
       "url": "https://cache.digitaldigging.org",
       "desc": "Herramienta para acceder a versiones cacheadas de perfiles y tweets de Twitter/X.",
       "tags": [
        "twitter",
        "caché",
        "histórico"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "Discord y Reddit",
     "links": [
      {
       "name": "Disboard",
       "url": "https://disboard.org/es",
       "desc": "Directorio de servidores públicos de Discord. Busca por categoría, idioma o palabras clave.",
       "tags": [
        "discord",
        "servidores",
        "directorio"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Discord.id",
       "url": "https://discord.id",
       "desc": "Obtiene información de usuarios y servidores de Discord a partir de su ID numérico.",
       "tags": [
        "discord",
        "lookup",
        "ID"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Reddit User Analyser",
       "url": "https://reddit-user-analyser.netlify.app",
       "desc": "Analiza el historial de un usuario de Reddit: subreddits, actividad, vocabulario y horarios.",
       "tags": [
        "reddit",
        "análisis",
        "usuario"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "Artículos SOCMINT",
     "links": [
      {
       "name": "OSINT Social Networks Guide",
       "url": "https://telegra.ph/OSINT-PARA-INV-EN-REDES-SOCIALES-SOCMINT-02-25",
       "desc": "Guía completa de técnicas OSINT aplicadas a la investigación en redes sociales.",
       "tags": [
        "guía",
        "técnicas",
        "socmint"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "SocialBlade",
       "url": "https://socialblade.com",
       "desc": "Estadísticas detalladas de crecimiento y actividad de canales de YouTube, Twitch, Instagram y Twitter.",
       "tags": [
        "estadísticas",
        "youtube",
        "twitch"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "OSINT on Twitch",
       "url": "https://blog.synoslabs.com/osint/2022/12/06/osint-on-twitch.html",
       "desc": "Artículo sobre técnicas de investigación OSINT aplicadas a la plataforma Twitch.",
       "tags": [
        "twitch",
        "guía",
        "osint"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "SnapSave",
       "url": "https://snapsave.app/es1",
       "desc": "Descarga vídeos e historias de Facebook, Instagram y TikTok directamente.",
       "tags": [
        "descarga",
        "facebook",
        "instagram"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "FDown",
       "url": "https://fdown.net",
       "desc": "Descargador de vídeos de Facebook por URL, compatible con vídeos públicos y privados.",
       "tags": [
        "facebook",
        "descarga",
        "vídeo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Promete vídeos privados; legitimidad dudosa."
       }
      }
     ]
    },
    {
     "label": "🔍 Dorks",
     "isDorks": true,
     "dorks": [
      {
       "label": "Instagram: perfil por usuario",
       "q": "site:instagram.com {usuario|user}"
      },
      {
       "label": "Instagram: perfil por nombre",
       "q": "site:instagram.com {nombre|name}[ {ciudad}]"
      },
      {
       "label": "Facebook: publicaciones y perfil de persona",
       "q": "site:facebook.com {nombre|name}[ {ciudad}]"
      },
      {
       "label": "X / Twitter: menciones de un usuario",
       "q": "(site:x.com OR site:twitter.com) {usuario|user}"
      },
      {
       "label": "YouTube: vídeos y canales de persona",
       "q": "site:youtube.com {nombre|name}"
      },
      {
       "label": "Reddit: perfil y comentarios de usuario",
       "q": "(site:reddit.com/user/{usuario|uraw} OR site:reddit.com {usuario|user})"
      },
      {
       "label": "TikTok: perfil y vídeos",
       "q": "site:tiktok.com {usuario|user}"
      },
      {
       "label": "Telegram: canales y grupos por temática",
       "q": "(site:t.me OR site:telegram.me OR site:tgstat.com OR site:telemetr.io) {tema|or}"
      },
      {
       "label": "Grupos de WhatsApp públicos por temática",
       "q": "inurl:\"chat.whatsapp.com\" {tema|or}"
      },
      {
       "label": "Servidores de Discord por temática",
       "q": "(site:disboard.org OR site:discord.me OR site:discords.com OR inurl:\"discord.gg\") {tema|or}"
      },
      {
       "label": "Persona en varias redes a la vez",
       "q": "{nombre|name} (site:x.com OR site:twitter.com OR site:instagram.com OR site:facebook.com OR site:tiktok.com OR site:linkedin.com)[ {ciudad}]"
      }
     ]
    }
   ]
  },
  {
   "id": "s07",
   "num": "07",
   "title": "Imágenes · IMINT",
   "slug": "imagenes-imint",
   "color": "#0f766e",
   "subs": [
    {
     "label": "⭐ RASTRO (propia)",
     "links": [
      {
       "name": "RASTRO · IMAGE",
       "url": "https://s3gad3.github.io/rastro-image/",
       "desc": "Hashes de integridad, metadatos EXIF/XMP/IPTC, geolocalización GPS con doble verificación, ELA, OCR y detección de QR/barras.",
       "tags": [
        "rastro",
        "imagen",
        "exif",
        "ela"
       ]
      }
     ]
    },
    {
     "label": "Búsqueda Inversa y Facial",
     "links": [
      {
       "name": "Google Images",
       "url": "https://images.google.com",
       "desc": "Búsqueda inversa de imágenes de Google. Sube una foto para encontrar dónde aparece en la web.",
       "tags": [
        "imagen inversa",
        "google",
        "web"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "La foto o el perfil que consultes sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "Bing Visual Search",
       "url": "https://www.bing.com/images",
       "desc": "Búsqueda inversa de Microsoft con reconocimiento de objetos, escenas y personas.",
       "tags": [
        "imagen inversa",
        "microsoft",
        "reconocimiento"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "La foto o el perfil que consultes sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "Yandex Images",
       "url": "https://yandex.com/images/",
       "desc": "Búsqueda inversa muy eficaz para imágenes de personas, especialmente en Europa del Este.",
       "tags": [
        "imagen inversa",
        "yandex",
        "europa"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "La foto o el perfil que consultes sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "Baidu Images",
       "url": "https://image.baidu.com/",
       "desc": "Motor de búsqueda inversa de imágenes de Baidu, útil para sujetos de origen asiático.",
       "tags": [
        "imagen inversa",
        "baidu",
        "asia"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "La foto o el perfil que consultes sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "TinEye",
       "url": "https://tineye.com",
       "desc": "Encuentra el origen de una foto y sus versiones modificadas en toda la web.",
       "tags": [
        "imagen inversa",
        "origen",
        "versiones"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "delicado",
        "motivo": "La foto o el perfil que consultes sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "Lenso.ai",
       "url": "https://lenso.ai/",
       "desc": "Búsqueda inversa de imágenes con IA, especializada en encontrar personas y lugares.",
       "tags": [
        "IA",
        "imagen inversa",
        "personas"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "delicado",
        "motivo": "La foto o el perfil que consultes sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "PimEyes",
       "url": "https://pimeyes.com",
       "desc": "Motor de búsqueda facial que encuentra dónde aparece una cara en internet.",
       "tags": [
        "reconocimiento facial",
        "búsqueda",
        "cara"
       ],
       "flags": {
        "acceso": "Registro+Pago",
        "aviso": "delicado",
        "motivo": "La foto o el perfil que consultes sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "FaceCheck.id",
       "url": "https://facecheck.id/es",
       "desc": "Busca una cara en internet usando reconocimiento facial avanzado.",
       "tags": [
        "reconocimiento facial",
        "identidad",
        "búsqueda"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "delicado",
        "motivo": "La foto o el perfil que consultes sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "Search4Faces",
       "url": "https://search4faces.com/search.html",
       "desc": "Búsqueda de rostros en redes sociales rusas y bases de datos públicas.",
       "tags": [
        "reconocimiento facial",
        "redes rusas",
        "VKontakte"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "delicado",
        "motivo": "La foto o el perfil que consultes sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "Picarta.ai",
       "url": "https://picarta.ai",
       "desc": "IA de geolocalización visual: estima el país y ciudad donde fue tomada una foto.",
       "tags": [
        "geolocalización",
        "IA",
        "estimación"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "GeoEstimation TIB",
       "url": "https://labs.tib.eu/geoestimation/",
       "desc": "Herramienta académica de geolocalización de imágenes basada en aprendizaje automático.",
       "tags": [
        "geolocalización",
        "académico",
        "IA"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Imgops",
       "url": "https://imgops.com",
       "desc": "Lanza una imagen contra múltiples motores de búsqueda inversa simultáneamente.",
       "tags": [
        "imagen inversa",
        "múltiple",
        "simultáneo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "La foto o el perfil que consultes sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "Profile Image Intel",
       "url": "https://profileimageintel.com",
       "desc": "Analiza imágenes de perfil para detectar si son fotos de stock o generadas por IA.",
       "tags": [
        "foto perfil",
        "IA",
        "stock"
       ],
       "flags": {
        "acceso": "Pago+API",
        "aviso": "delicado",
        "motivo": "La foto o el perfil que consultes sale a un tercero y puede quedar registrado."
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "They See Your Photos",
       "url": "https://theyseeyourphotos.com",
       "desc": "Muestra qué información puede extraerse de tus fotos públicas de redes sociales.",
       "tags": [
        "privacidad",
        "fotos",
        "metadatos"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "Metadatos EXIF",
     "links": [
      {
       "name": "Metadata2go",
       "url": "https://www.metadata2go.com",
       "desc": "Extrae metadatos de imágenes, documentos y vídeos directamente en el navegador.",
       "tags": [
        "metadatos",
        "EXIF",
        "documentos"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Pic2Map",
       "url": "https://www.pic2map.com",
       "desc": "Extrae coordenadas GPS de los metadatos EXIF y las muestra en un mapa interactivo.",
       "tags": [
        "GPS",
        "mapa",
        "coordenadas"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "FotoForensics",
       "url": "https://fotoforensics.com",
       "desc": "Análisis forense de imágenes mediante Error Level Analysis (ELA) para detectar manipulaciones.",
       "tags": [
        "forense",
        "ELA",
        "manipulación"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "OnlineEXIFViewer",
       "url": "https://onlineexifviewer.com",
       "desc": "Visualiza todos los metadatos EXIF de una imagen sin necesidad de instalar software.",
       "tags": [
        "EXIF",
        "visualización",
        "online"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Exif.tools",
       "url": "https://exif.tools",
       "desc": "Extrae y muestra todos los metadatos EXIF de una imagen de forma detallada.",
       "tags": [
        "EXIF",
        "metadatos",
        "detallado"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "ExifInfo",
       "url": "https://exifinfo.org",
       "desc": "Herramienta de análisis de metadatos EXIF con visualización clara y exportación.",
       "tags": [
        "EXIF",
        "análisis",
        "exportación"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "ImgOnline",
       "url": "https://www.imgonline.com.ua",
       "desc": "Suite de herramientas de análisis y manipulación de imágenes online, incluyendo metadatos.",
       "tags": [
        "imágenes",
        "análisis",
        "suite"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "Geolocalización Visual",
     "links": [
      {
       "name": "GeoSpy AI",
       "url": "https://geospy.ai",
       "desc": "IA que estima la ubicación geográfica de una foto analizando entorno, señales y paisaje.",
       "tags": [
        "geolocalización",
        "IA",
        "estimación"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "tercero"
       }
      },
      {
       "name": "Bellingcat GeoLocator",
       "url": "https://geolocator.bellingcat.com",
       "desc": "Herramienta de Bellingcat para geolocalizar imágenes comparando terreno y arquitectura.",
       "tags": [
        "geolocalización",
        "bellingcat",
        "verificación"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "GeoHints",
       "url": "https://geohints.com",
       "desc": "Base de datos visual de pistas geográficas para geolocalización: señales, matrículas, arquitectura.",
       "tags": [
        "geolocalización",
        "pistas",
        "visual"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "GeoGuessr GPT",
       "url": "https://chatgpt.com/g/g-brlHi7t2R-geoguessr-gpt",
       "desc": "GPT especializado en geolocalización de imágenes. Analiza pistas visuales para determinar la ubicación.",
       "tags": [
        "geolocalización",
        "IA",
        "GPT"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "tercero"
       }
      },
      {
       "name": "Geolocation Outside Clues",
       "url": "https://github.com/seintpl/osint/blob/main/Geolocation%20Analysis%20Diagram%20Outside%20clues.pdf",
       "desc": "Diagrama de referencia con pistas externas para geolocalización de imágenes.",
       "tags": [
        "geolocalización",
        "diagrama",
        "referencia"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Finding location from road",
       "url": "https://medium.com/@arseneosint/how-to-find-a-picture-using-the-road-and-your-surroundings-quiztime-write-up-68a7aa2cd3ff",
       "desc": "Artículo sobre cómo geolocalizar una imagen usando las características de la carretera y el entorno.",
       "tags": [
        "geolocalización",
        "técnica",
        "carretera"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "Mejora y Edición Forense",
     "links": [
      {
       "name": "Cleanup.pictures",
       "url": "https://cleanup.pictures",
       "desc": "Elimina objetos, personas o marcas de agua de imágenes usando IA de relleno inteligente.",
       "tags": [
        "IA",
        "edición",
        "limpieza"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Picwish",
       "url": "https://picwish.com",
       "desc": "Herramientas de mejora de imagen con IA: eliminación de fondo, mejora de calidad y más.",
       "tags": [
        "IA",
        "mejora",
        "fondo"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Image Colorizer",
       "url": "https://imagecolorizer.com/enhance",
       "desc": "Coloriza y mejora fotos antiguas o en blanco y negro usando inteligencia artificial.",
       "tags": [
        "colorización",
        "restauración",
        "IA"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Hotpot.ai Colorize",
       "url": "https://hotpot.ai/colorize-picture",
       "desc": "Coloriza imágenes en blanco y negro con IA de alta calidad.",
       "tags": [
        "colorización",
        "IA",
        "blanco negro"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Photo Color Correction",
       "url": "https://www.cutout.pro/photo-color-correction",
       "desc": "Corrección automática de color y mejora de calidad en fotografías.",
       "tags": [
        "color",
        "corrección",
        "calidad"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Clipping Magic",
       "url": "https://clippingmagic.com",
       "desc": "Elimina fondos de imágenes de forma automática con precisión.",
       "tags": [
        "fondo",
        "eliminación",
        "recorte"
       ],
       "flags": {
        "acceso": "Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Diffchecker Images",
       "url": "https://www.diffchecker.com/image-compare/",
       "desc": "Compara dos imágenes píxel a píxel para detectar diferencias y manipulaciones.",
       "tags": [
        "comparación",
        "diferencias",
        "forense"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Postimages",
       "url": "https://postimages.org",
       "desc": "Hosting gratuito de imágenes para compartir capturas durante investigaciones.",
       "tags": [
        "hosting",
        "compartir",
        "imágenes"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "delicado",
        "motivo": "Hosting tercero; imagen queda accesible fuera."
       }
      }
     ]
    },
    {
     "label": "OCR y Matrículas",
     "links": [
      {
       "name": "JPG2Word",
       "url": "https://jpg2word.com/es/",
       "desc": "Extrae texto de imágenes mediante OCR y lo convierte a formato Word editable.",
       "tags": [
        "OCR",
        "texto",
        "Word"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "i2OCR",
       "url": "https://www.i2ocr.com",
       "desc": "Reconocimiento óptico de caracteres gratuito en múltiples idiomas.",
       "tags": [
        "OCR",
        "multiidioma",
        "texto"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "CopyFromImage",
       "url": "https://www.copyfromimage.com",
       "desc": "Extrae y copia texto de imágenes directamente en el navegador.",
       "tags": [
        "OCR",
        "texto",
        "navegador"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Plate Recognizer",
       "url": "https://platerecognizer.com",
       "desc": "Reconocimiento automático de matrículas de vehículos en imágenes y vídeos.",
       "tags": [
        "matrículas",
        "reconocimiento",
        "vehículos"
       ],
       "flags": {
        "acceso": "Registro+Pago+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "Carnet.ai",
       "url": "https://carnet.ai",
       "desc": "IA para reconocimiento de matrículas de vehículos a partir de imágenes.",
       "tags": [
        "matrículas",
        "IA",
        "vehículos"
       ],
       "flags": {
        "acceso": "Registro+Pago+API",
        "aviso": "tercero"
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "Vehicle AI",
       "url": "https://vehicle-ai.net",
       "desc": "Identifica marca, modelo y año de vehículos a partir de fotos.",
       "tags": [
        "vehículos",
        "modelo",
        "identificación"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       },
       "comprobado": "2026-12-25"
      }
     ]
    },
    {
     "label": "🔍 Dorks",
     "isDorks": true,
     "dorks": [
      {
       "label": "Imágenes de una persona (Google Imágenes)",
       "q": "{nombre|name}",
       "img": true
      },
      {
       "label": "Imágenes alojadas en un dominio (Google Imágenes)",
       "q": "site:{dominio|domain}",
       "img": true
      },
      {
       "label": "Fotos de un evento (Google Imágenes)",
       "q": "{evento|q}[ {fecha|raw}]",
       "img": true
      },
      {
       "label": "Fotos de un lugar concreto (Google Imágenes)",
       "q": "{lugar|q}",
       "img": true
      },
      {
       "label": "Documentos con fotografías de la persona",
       "q": "{nombre|name} (filetype:pdf OR filetype:docx OR filetype:pptx) (\"fotografía\" OR \"foto\" OR \"imagen\")"
      },
      {
       "label": "Galerías de Flickr de un lugar (con GPS)",
       "q": "site:flickr.com/photos {lugar|q}"
      },
      {
       "label": "Imágenes originales subidas a un sitio (WordPress uploads)",
       "q": "site:{dominio|domain} inurl:\"wp-content/uploads\" (ext:jpg OR ext:jpeg OR ext:png OR ext:tif)"
      },
      {
       "label": "Fotos de la persona en redes (búsqueda web)",
       "q": "{nombre|name} (site:instagram.com OR site:facebook.com OR site:flickr.com OR site:pinterest.com OR site:500px.com)"
      }
     ]
    }
   ]
  },
  {
   "id": "s08",
   "num": "08",
   "title": "Mapas · GEOINT",
   "slug": "mapas-geoint",
   "color": "#2b6cb0",
   "subs": [
    {
     "label": "⭐ RASTRO (propia)",
     "links": [
      {
       "name": "RASTRO · CATASTRO",
       "url": "https://s3gad3.github.io/rastro-catastro/",
       "desc": "Búsqueda catastral por referencia, dirección, coordenadas o parcela rústica en los servicios de la DGC. Ficha organizada y exportación JSON/PDF.",
       "tags": [
        "rastro",
        "catastro",
        "inmuebles"
       ]
      }
     ]
    },
    {
     "label": "Mapas y Street View",
     "links": [
      {
       "name": "Google Maps",
       "url": "https://www.google.com/maps",
       "desc": "Plataforma de mapas de Google con Street View, satélite y navegación en tiempo real.",
       "tags": [
        "mapas",
        "street view",
        "satélite"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Bing Maps",
       "url": "https://www.bing.com/maps",
       "desc": "Mapas de Microsoft con vista aérea y herramientas de medición.",
       "tags": [
        "mapas",
        "microsoft",
        "aéreo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Instant Street View",
       "url": "https://www.instantstreetview.com",
       "desc": "Accede directamente a Street View de Google en cualquier lugar del mundo por coordenadas.",
       "tags": [
        "street view",
        "coordenadas",
        "rápido"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "ShowMyStreet",
       "url": "https://showmystreet.com/",
       "desc": "Visualiza Street View en pantalla completa para cualquier dirección o coordenada.",
       "tags": [
        "street view",
        "pantalla completa",
        "dirección"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "Coordenadas y Conversión",
     "links": [
      {
       "name": "GPS Coordinates",
       "url": "https://www.gps-coordinates.net/gps-coordinates-converter",
       "desc": "Convierte entre diferentes formatos de coordenadas GPS: decimal, grados-minutos-segundos.",
       "tags": [
        "coordenadas",
        "conversión",
        "GPS"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "CalcMaps",
       "url": "https://www.calcmaps.com",
       "desc": "Calcula distancias, áreas y rutas en un mapa. Útil para análisis de movilidad.",
       "tags": [
        "distancias",
        "áreas",
        "cálculo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Quick Geolocation Search",
       "url": "https://cybdetective.com/quickgeolocationsearch.html",
       "desc": "Búsqueda rápida de coordenadas en múltiples servicios de mapas simultáneamente.",
       "tags": [
        "coordenadas",
        "múltiple",
        "rápido"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Conversor Zonas Horarias",
       "url": "https://www.datosmundial.com/zonas-horarias/conversor.php",
       "desc": "Convierte horas entre zonas horarias de todo el mundo para correlacionar eventos.",
       "tags": [
        "zonas horarias",
        "conversión",
        "global"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "Luz Solar y Sombras",
     "links": [
      {
       "name": "SunCalc",
       "url": "https://www.suncalc.org",
       "desc": "Calcula la posición del sol, sombras y horas de luz para cualquier lugar y fecha.",
       "tags": [
        "sol",
        "sombras",
        "fecha"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "ShadowMap",
       "url": "https://shadowmap.org/es/",
       "desc": "Visualiza en 3D las sombras que proyectan los edificios en cualquier lugar y momento.",
       "tags": [
        "sombras",
        "3D",
        "edificios"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Gaisma",
       "url": "https://www.gaisma.com",
       "desc": "Datos de horas de sol, amaneceres, atardeceres y luz disponible por ubicación y fecha.",
       "tags": [
        "sol",
        "amanecer",
        "luz"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "APRS.fi",
       "url": "https://aprs.fi",
       "desc": "Mapa de seguimiento de estaciones de radioaficionados y objetos con posición GPS.",
       "tags": [
        "radio",
        "GPS",
        "tracking"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "Catastro España",
     "links": [
      {
       "name": "Catastro Inmuebles",
       "url": "https://www1.sedecatastro.gob.es/CYCBienInmueble/OVCBusqueda.aspx",
       "desc": "Búsqueda de bienes inmuebles en el Catastro español: titularidad, superficie y valor catastral.",
       "tags": [
        "catastro",
        "inmuebles",
        "españa"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "🔍 Dorks",
     "isDorks": true,
     "dorks": [
      {
       "label": "Coordenadas GPS y UTM en documentos",
       "q": "{lugar|q} (\"coordenadas\" OR \"latitud\" OR \"longitud\" OR \"UTM\" OR \"lat/long\") (filetype:pdf OR filetype:xlsx OR filetype:kml OR filetype:kmz)"
      },
      {
       "label": "Páginas de ubicación en redes (Instagram, Facebook, Foursquare)",
       "q": "(site:instagram.com/explore/locations OR site:facebook.com/places OR site:foursquare.com) {lugar|q}"
      },
      {
       "label": "Referencia catastral en documentos",
       "q": "{refcat|q} (\"referencia catastral\" OR \"catastro\" OR \"inmueble\")"
      },
      {
       "label": "Dirección en boletines oficiales",
       "q": "{lugar|q} (site:boe.es OR site:dog.xunta.gal OR site:bocm.es OR site:boja.juntadeandalucia.es OR site:bopb.diba.cat)"
      },
      {
       "label": "Anuncios inmobiliarios de una dirección o zona",
       "q": "{lugar|q} (site:idealista.com OR site:fotocasa.es OR site:habitaclia.com OR site:pisos.com)"
      },
      {
       "label": "Webcams públicas de una localidad",
       "q": "{ciudad|q} (intitle:webcam OR intitle:\"cámara en directo\" OR inurl:webcam OR inurl:camara)"
      },
      {
       "label": "Ortofotos e imágenes aéreas de la zona",
       "q": "{lugar|q} (\"imagen satélite\" OR \"ortofoto\" OR \"foto aérea\" OR \"vuelo americano\") site:es"
      },
      {
       "label": "Archivos KML, KMZ y GPX de la zona",
       "q": "{lugar|q} (filetype:kml OR filetype:kmz OR filetype:gpx)"
      }
     ]
    }
   ]
  },
  {
   "id": "s09",
   "num": "09",
   "title": "Dominios e IPs",
   "slug": "dominios-e-ips",
   "color": "#1976c5",
   "subs": [
    {
     "label": "⭐ RASTRO (propia)",
     "links": [
      {
       "name": "RASTRO · DOMAIN",
       "url": "https://github.com/S3GAD3/rastro-domain-extension/releases",
       "desc": "Extensión (v0.3): RDAP del registro y del registrador, DNS, certificados (crt.sh), histórico Wayback y alojamiento de un dominio, con alertas de phishing y ficha resumen para el informe.",
       "tags": [
        "rastro",
        "dominio",
        "extensión"
       ]
      },
      {
       "name": "RASTRO · IP",
       "url": "https://github.com/S3GAD3/rastro-ip-extension/releases",
       "desc": "Extensión (v0.4): siete fuentes en paralelo para una IP (ISP, ASN, abuso, VPN/proxy/Tor, red móvil/CGNAT), orientación sobre qué datos solicitar al operador y ficha resumen lista para pegar en un informe.",
       "tags": [
        "rastro",
        "ip",
        "extensión"
       ]
      },
      {
       "name": "RASTRO · WEB",
       "url": "https://s3gad3.github.io/rastro-web/",
       "desc": "WHOIS/RDAP, DNS, Certificate Transparency, Wayback Machine y grafo de relaciones de dominios, IPs y URLs.",
       "tags": [
        "rastro",
        "dominio",
        "ip"
       ]
      }
     ]
    },
    {
     "label": "WHOIS e Histórico",
     "links": [
      {
       "name": "Investigator",
       "url": "https://abhijithb200.github.io/investigator/",
       "desc": "Herramienta OSINT para investigar dominios: WHOIS, DNS, subdominios y tecnologías.",
       "tags": [
        "dominio",
        "WHOIS",
        "DNS"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "WHOIS WebJustice",
       "url": "https://whois.webjustice.ru/",
       "desc": "Servicio de consulta WHOIS con historial de registros y cambios de titularidad.",
       "tags": [
        "WHOIS",
        "histórico",
        "titularidad"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "OSINT.sh WHOIS History",
       "url": "https://osint.sh/whoishistory/",
       "desc": "Consulta el historial completo de registros WHOIS de un dominio a lo largo del tiempo.",
       "tags": [
        "WHOIS",
        "histórico",
        "dominio"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Whoxy Reverse WHOIS",
       "url": "https://www.whoxy.com/reverse-whois/",
       "desc": "Busca todos los dominios registrados con un email, nombre o empresa concreto.",
       "tags": [
        "WHOIS",
        "inverso",
        "empresa"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "delicado",
        "motivo": "Agrega datos personales de pago; la consulta sale a un tercero y puede quedar registrada."
       }
      },
      {
       "name": "AnalyzeID",
       "url": "https://analyzeid.com",
       "desc": "Identifica todos los dominios que comparten el mismo Google Analytics ID o AdSense.",
       "tags": [
        "Google Analytics",
        "AdSense",
        "dominios relacionados"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "GoDaddy WHOIS",
       "url": "https://www.godaddy.com/es/whois",
       "desc": "Consulta WHOIS de dominios con datos del titular y fechas de registro.",
       "tags": [
        "WHOIS",
        "godaddy",
        "titular"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "DomainBigData",
       "url": "https://domainbigdata.com",
       "desc": "Relaciona dominios con IPs, emails de registro y otros dominios del mismo titular.",
       "tags": [
        "dominio",
        "IP",
        "relación"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Wayback Machine",
       "url": "https://archive.org",
       "desc": "Archivo histórico de páginas web. Ve versiones anteriores de cualquier web desde los años 90.",
       "tags": [
        "histórico",
        "archivo",
        "web"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Archive.fo",
       "url": "https://archive.fo",
       "desc": "Archiva páginas web al instante para preservar evidencias de forma permanente.",
       "tags": [
        "archivo",
        "evidencias",
        "snapshot"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Crear snapshot visita el objetivo; puede alertar."
       }
      },
      {
       "name": "CachedView",
       "url": "https://cachedview.com",
       "desc": "Accede a versiones en caché de páginas web de Google, Bing y otros motores.",
       "tags": [
        "caché",
        "web",
        "histórico"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "DNS y Subdominios",
     "links": [
      {
       "name": "DNSDumpster",
       "url": "https://dnsdumpster.com",
       "desc": "Mapea la infraestructura DNS: registros A, MX, NS, TXT y subdominios asociados.",
       "tags": [
        "DNS",
        "subdominios",
        "infraestructura"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "ninguno"
       }
      },
      {
       "name": "NS.tools",
       "url": "https://ns.tools",
       "desc": "Herramienta completa de análisis DNS: registros, propagación y comparación.",
       "tags": [
        "DNS",
        "registros",
        "propagación"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "DNS History",
       "url": "https://dnshistory.org",
       "desc": "Historial de registros DNS de un dominio: cambios de IP, MX y NS a lo largo del tiempo.",
       "tags": [
        "DNS",
        "histórico",
        "cambios"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "DNSTwist",
       "url": "https://dnstwist.it",
       "desc": "Detecta dominios similares o typosquatting que podrían usarse para phishing.",
       "tags": [
        "typosquatting",
        "phishing",
        "dominios similares"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Subdomain Finder C99",
       "url": "https://subdomainfinder.c99.nl/",
       "desc": "Enumera subdominios de un dominio objetivo usando múltiples fuentes.",
       "tags": [
        "subdominios",
        "enumeración",
        "reconocimiento"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Subdomains WhoisXML",
       "url": "https://subdomains.whoisxmlapi.com",
       "desc": "Búsqueda exhaustiva de subdominios usando la API de WhoisXML.",
       "tags": [
        "subdominios",
        "WhoisXML",
        "API"
       ],
       "flags": {
        "acceso": "Registro+Pago+API",
        "aviso": "ninguno"
       }
      },
      {
       "name": "crt.sh",
       "url": "https://crt.sh/",
       "desc": "Base de datos de certificados SSL/TLS que revela subdominios y dominios relacionados.",
       "tags": [
        "SSL",
        "certificados",
        "subdominios"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "ViewDNS",
       "url": "https://viewdns.info",
       "desc": "Conjunto de herramientas DNS: IP history, reverse IP, WHOIS, port scanner y más.",
       "tags": [
        "DNS",
        "IP history",
        "reverse"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "delicado",
        "motivo": "Incluye escáner de puertos contra objetivo."
       }
      }
     ]
    },
    {
     "label": "Análisis de URLs y Webs",
     "links": [
      {
       "name": "URLScan.io",
       "url": "https://urlscan.io",
       "desc": "Analiza URLs de forma segura: captura pantalla, tecnologías, IPs y recursos cargados.",
       "tags": [
        "URL",
        "análisis",
        "captura"
       ],
       "flags": {
        "acceso": "Gratis+Registro+API",
        "aviso": "delicado",
        "motivo": "Escaneo público por defecto; visita objetivo."
       }
      },
      {
       "name": "Web-Check",
       "url": "https://web-check.as93.net",
       "desc": "Análisis completo de una web: WHOIS, DNS, SSL, tecnologías, headers y seguridad.",
       "tags": [
        "análisis web",
        "completo",
        "seguridad"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Wappalyzer",
       "url": "https://www.wappalyzer.com",
       "desc": "Identifica tecnologías usadas en una web: CMS, frameworks, analytics y servidores.",
       "tags": [
        "tecnologías",
        "CMS",
        "frameworks"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "Unfurl",
       "url": "https://dfir.blog/unfurl/",
       "desc": "Descompone y analiza URLs complejas para extraer información oculta en sus parámetros.",
       "tags": [
        "URL",
        "análisis",
        "parámetros"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "URLdna.io",
       "url": "https://urldna.io",
       "desc": "Análisis forense de URLs: captura pantalla, tecnologías, IPs y detección de malware.",
       "tags": [
        "URL",
        "forense",
        "malware"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "delicado",
        "motivo": "Escaneo de URL en tercero; visita objetivo."
       }
      },
      {
       "name": "Lookyloo",
       "url": "https://lookyloo.circl.lu/",
       "desc": "Captura y analiza el árbol de recursos cargados por una web para identificar rastreadores.",
       "tags": [
        "recursos",
        "rastreadores",
        "captura"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Captura en tercero visita el objetivo."
       }
      },
      {
       "name": "PhishTank",
       "url": "https://www.phishtank.com",
       "desc": "Base de datos colaborativa de URLs de phishing verificadas por la comunidad.",
       "tags": [
        "phishing",
        "URLs",
        "base de datos"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Desenmascara.me",
       "url": "https://desenmascara.me",
       "desc": "Detecta si una web española es una tienda fraudulenta o tiene indicios de estafa.",
       "tags": [
        "fraude",
        "tienda",
        "españa"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Website Informer",
       "url": "https://website.informer.com",
       "desc": "Información detallada sobre webs: tráfico, registrante, tecnologías y webs relacionadas.",
       "tags": [
        "web",
        "tráfico",
        "tecnologías"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "SHDN.io",
       "url": "https://shdn.io",
       "desc": "Herramienta de análisis de dominios con información de registro y seguridad.",
       "tags": [
        "dominio",
        "registro",
        "seguridad"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "Guía Wayback Machine",
       "url": "https://gijn.org/resource/4-more-essential-tips-for-using-the-wayback-machine/",
       "desc": "Guía del GIJN con 4 técnicas avanzadas para usar la Wayback Machine en investigaciones.",
       "tags": [
        "wayback",
        "guía",
        "GIJN"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Guía investigar URLs maliciosas",
       "url": "https://derechodelared.com/2022/11/28/url-maliciosa-actor-detras/",
       "desc": "Artículo sobre cómo investigar una URL maliciosa para identificar al actor detrás.",
       "tags": [
        "URL maliciosa",
        "actor",
        "investigación"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "Análisis de IPs",
     "links": [
      {
       "name": "IPCost",
       "url": "https://ipcost.com",
       "desc": "Información detallada de IPs: geolocalización, ASN, proveedor y reputación.",
       "tags": [
        "IP",
        "geolocalización",
        "ASN"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "IPData",
       "url": "https://ipdata.co",
       "desc": "API de datos de IPs: geolocalización, VPN, Tor, proxy y detección de abuso.",
       "tags": [
        "IP",
        "VPN",
        "Tor",
        "proxy"
       ],
       "flags": {
        "acceso": "Registro+Pago+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "IPAPI",
       "url": "https://ipapi.com",
       "desc": "Geolocalización y datos de ISP de IPs con alta precisión.",
       "tags": [
        "IP",
        "geolocalización",
        "ISP"
       ],
       "flags": {
        "acceso": "Registro+Pago+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "IPAPI.co",
       "url": "https://ipapi.co",
       "desc": "Datos de IP con información de zona horaria, moneda y idioma del país.",
       "tags": [
        "IP",
        "zona horaria",
        "país"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "Spur.us",
       "url": "https://spur.us/",
       "desc": "Detección avanzada de VPN, proxy, Tor y redes residenciales de IPs.",
       "tags": [
        "VPN",
        "proxy",
        "Tor",
        "residencial"
       ],
       "flags": {
        "acceso": "Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "AbuseIPDB",
       "url": "https://www.abuseipdb.com",
       "desc": "Base de datos de IPs reportadas por spam, ataques, phishing y botnets.",
       "tags": [
        "abuso",
        "maliciosa",
        "reportes"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "VirusTotal",
       "url": "https://www.virustotal.com",
       "desc": "Analiza URLs, dominios, IPs y archivos con más de 70 motores antivirus.",
       "tags": [
        "malware",
        "análisis",
        "antivirus"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago+API",
        "aviso": "delicado",
        "motivo": "Consultas compartidas con comunidad y vendors."
       }
      },
      {
       "name": "GreyNoise",
       "url": "https://viz.greynoise.io",
       "desc": "Distingue el tráfico de internet legítimo del malicioso. Contexto de IPs escaneando la red.",
       "tags": [
        "tráfico",
        "malicioso",
        "contexto"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "ThreatYeti",
       "url": "https://threatyeti.com",
       "desc": "Plataforma de inteligencia de amenazas: análisis de IPs, dominios y URLs sospechosas.",
       "tags": [
        "amenazas",
        "inteligencia",
        "análisis"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago+API",
        "aviso": "tercero"
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "IPQualityScore VPN Check",
       "url": "https://www.ipqualityscore.com/vpn-ip-address-check",
       "desc": "Detecta si una IP está usando VPN, proxy, Tor o es una IP de datacenter.",
       "tags": [
        "VPN",
        "proxy",
        "detección"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "IP-API",
       "url": "https://ip-api.com",
       "desc": "API gratuita de geolocalización de IPs con información de ISP y conexión.",
       "tags": [
        "API",
        "geolocalización",
        "gratuito"
       ],
       "flags": {
        "acceso": "Gratis+Pago+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "IPAddress.my",
       "url": "https://www.ipaddress.my",
       "desc": "Información básica de geolocalización de cualquier dirección IP.",
       "tags": [
        "IP",
        "geolocalización",
        "básico"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "MaxMind Demo",
       "url": "https://www.maxmind.com/en/geoip-web-services-demo",
       "desc": "Demo del servicio GeoIP de MaxMind, referencia en geolocalización de IPs.",
       "tags": [
        "MaxMind",
        "GeoIP",
        "referencia"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "IP-Tracker",
       "url": "https://www.ip-tracker.org",
       "desc": "Rastreo y geolocalización de IPs con mapa interactivo.",
       "tags": [
        "tracking",
        "mapa",
        "geolocalización"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Cual es mi IP",
       "url": "https://www.cual-es-mi-ip.net/geolocalizar-ip-mapa",
       "desc": "Geolocaliza cualquier IP en un mapa. Útil para contextualizar la ubicación aproximada de una IP.",
       "tags": [
        "geolocalización",
        "mapa",
        "españa"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "WiGLE",
       "url": "https://wigle.net",
       "desc": "Base de datos de redes WiFi con geolocalización. Útil para rastrear dispositivos por MAC.",
       "tags": [
        "WiFi",
        "MAC",
        "geolocalización"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "delicado",
        "motivo": "Búsqueda de MAC/SSID y ubicación de red."
       }
      }
     ]
    },
    {
     "label": "Canary Tokens y Captura IP",
     "links": [
      {
       "name": "Canarytokens",
       "url": "https://canarytokens.org/nest/generate",
       "desc": "Crea tokens trampa (archivos, URLs, emails) que notifican cuando alguien los abre.",
       "tags": [
        "canary",
        "trampa",
        "notificación"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Captura datos de quien abre el enlace sin que lo sepa; úsalo solo con base legal y autorización según tu marco profesional."
       }
      },
      {
       "name": "Grabify",
       "url": "https://grabify.link",
       "desc": "Crea enlaces de rastreo para capturar la IP de quien los abre.",
       "tags": [
        "IP tracking",
        "enlace",
        "captura"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Captura datos de quien abre el enlace sin que lo sepa; úsalo solo con base legal y autorización según tu marco profesional."
       }
      },
      {
       "name": "IPLogger",
       "url": "https://iplogger.org/es/",
       "desc": "Servicio de registro de IPs mediante enlaces cortos o imágenes de seguimiento.",
       "tags": [
        "IP logging",
        "enlace corto",
        "seguimiento"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Captura datos de quien abre el enlace sin que lo sepa; úsalo solo con base legal y autorización según tu marco profesional."
       }
      },
      {
       "name": "InfolByIP",
       "url": "https://www.infobyip.com",
       "desc": "Información detallada de IPs y dominios con análisis de geolocalización.",
       "tags": [
        "IP",
        "dominio",
        "información"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "🔍 Dorks",
     "isDorks": true,
     "dorks": [
      {
       "label": "Subdominios indexados",
       "q": "site:*.{dominio|domain} -site:www.{dominio|domain}"
      },
      {
       "label": "Documentos públicos del dominio",
       "q": "site:{dominio|domain} (filetype:pdf OR filetype:docx OR filetype:xlsx OR filetype:pptx OR filetype:csv)"
      },
      {
       "label": "Ficheros de configuración y secretos expuestos",
       "q": "site:{dominio|domain} (ext:env OR ext:cfg OR ext:conf OR ext:ini OR ext:yml OR ext:json OR ext:xml) (\"password\" OR \"DB_PASSWORD\" OR \"API_KEY\" OR \"secret\")"
      },
      {
       "label": "Paneles de login y administración",
       "q": "site:{dominio|domain} (inurl:admin OR inurl:login OR inurl:wp-admin OR inurl:administrator OR inurl:cpanel)"
      },
      {
       "label": "Entornos de pruebas y desarrollo",
       "q": "site:{dominio|domain} (inurl:dev OR inurl:staging OR inurl:test OR inurl:beta OR inurl:demo OR inurl:preprod)"
      },
      {
       "label": "Listados de directorios abiertos",
       "q": "site:{dominio|domain} intitle:\"index of\""
      },
      {
       "label": "Menciones externas del dominio (sin el propio sitio)",
       "q": "\"{dominio|domain}\" -site:{dominio|domain}"
      },
      {
       "label": "Dominios vinculados a un correo de registrante",
       "q": "{email|email} (site:whoxy.com OR site:viewdns.info OR site:securitytrails.com OR site:who.is)"
      },
      {
       "label": "Páginas de login que imitan a una marca (posible phishing)",
       "q": "intitle:{empresa|q} (inurl:login OR inurl:verify OR inurl:secure OR inurl:account OR inurl:signin) -site:{dominio|domain}"
      },
      {
       "label": "IP en reportes de abuso y amenazas",
       "q": "{ip} (site:abuseipdb.com OR site:virustotal.com OR site:otx.alienvault.com OR site:urlhaus.abuse.ch OR site:threatfox.abuse.ch)"
      },
      {
       "label": "IP en pastes y repositorios",
       "q": "{ip} (site:pastebin.com OR site:github.com OR site:gitlab.com OR site:gist.github.com)"
      },
      {
       "label": "IP en logs y documentos",
       "q": "{ip} (filetype:log OR filetype:txt OR filetype:csv OR filetype:pdf)"
      }
     ]
    }
   ]
  },
  {
   "id": "s10",
   "num": "10",
   "title": "Data Leaks",
   "slug": "data-leaks",
   "color": "#a93434",
   "subs": [
    {
     "label": "Comprobadores de Filtraciones",
     "links": [
      {
       "name": "HaveIBeenPwned",
       "url": "https://haveibeenpwned.com",
       "desc": "Referencia global. Comprueba si un email o teléfono aparece en filtraciones de datos conocidas.",
       "tags": [
        "filtraciones",
        "email",
        "referencia"
       ],
       "flags": {
        "acceso": "Gratis+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "Cybernews Leak Check",
       "url": "https://cybernews.com/personal-data-leak-check/",
       "desc": "Comprobador de filtraciones con base de datos actualizada de brechas de seguridad.",
       "tags": [
        "filtraciones",
        "email",
        "cybernews"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "HaveIBeenZuckered",
       "url": "https://haveibeenzuckered.com",
       "desc": "Comprueba si tus datos de Facebook aparecen en la filtración masiva de 533 millones de usuarios.",
       "tags": [
        "facebook",
        "filtración",
        "533 millones"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "Bases de Datos Filtradas",
     "links": [
      {
       "name": "Hudson Rock",
       "url": "https://www.hudsonrock.com/threat-intelligence-cybercrime-tools",
       "desc": "Herramientas de inteligencia sobre cibercrimen: infostealers, credenciales robadas y actores.",
       "tags": [
        "infostealers",
        "cibercrimen",
        "credenciales"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "🔍 Dorks",
     "isDorks": true,
     "dorks": [
      {
       "label": "Credenciales de un correo en pastes",
       "q": "{email|email} (\"password\" OR \"contraseña\" OR \"pass\") (site:pastebin.com OR site:paste.ee OR site:rentry.co OR site:ghostbin.co OR site:controlc.com OR site:justpaste.it)"
      },
      {
       "label": "Credenciales de un dominio en pastes",
       "q": "\"@{dominio|domain}\" (\"password\" OR \"user\" OR \"pass\" OR \"contraseña\") (site:pastebin.com OR site:paste.ee OR site:rentry.co OR site:ghostbin.co OR site:controlc.com OR site:justpaste.it)"
      },
      {
       "label": "Datos personales (DNI/NIF) y contraseñas en pastes",
       "q": "(\"DNI\" OR \"NIF\") (\"contraseña\" OR \"password\")[ {tema|or}] (site:pastebin.com OR site:paste.ee OR site:rentry.co OR site:ghostbin.co OR site:controlc.com OR site:justpaste.it)"
      },
      {
       "label": "Secretos de un dominio en GitHub",
       "q": "site:github.com \"{dominio|domain}\" (\"password\" OR \"API_KEY\" OR \"secret\" OR \"token\" OR \"smtp\" OR \"aws_access_key\")"
      },
      {
       "label": "Fragmentos de código (gists, snippets) con un dominio",
       "q": "(site:gist.github.com OR site:gitlab.com OR site:bitbucket.org) \"{dominio|domain}\" (\"password\" OR \"secret\" OR \"token\")"
      },
      {
       "label": "Empresa en anuncios y noticias de filtraciones",
       "q": "{empresa|q} (\"data breach\" OR \"leaked\" OR \"dump\" OR \"combolist\" OR \"filtración\" OR \"brecha de datos\" OR \"ciberataque\")"
      },
      {
       "label": "Buckets en la nube que citan el dominio",
       "q": "(site:s3.amazonaws.com OR site:blob.core.windows.net OR site:storage.googleapis.com OR site:digitaloceanspaces.com) \"{dominio|domain}\""
      },
      {
       "label": "Tableros y wikis públicos con el dominio (Trello, Notion, Jira)",
       "q": "(site:trello.com OR site:notion.site OR site:atlassian.net OR site:airtable.com OR site:miro.com) \"{dominio|domain}\""
      },
      {
       "label": "Volcados y bases de datos indexadas de un dominio",
       "q": "site:{dominio|domain} (ext:sql OR ext:csv OR ext:xlsx OR ext:bak) (\"email\" OR \"password\" OR \"usuario\" OR \"INSERT INTO\")"
      }
     ]
    }
   ]
  },
  {
   "id": "s11",
   "num": "11",
   "title": "Empresas",
   "slug": "empresas",
   "color": "#287a4b",
   "subs": [
    {
     "label": "⭐ RASTRO (propia)",
     "links": [
      {
       "name": "RASTRO · COMPANY",
       "url": "https://s3gad3.github.io/rastro-company/",
       "desc": "Validación de NIF/CIF, consultas DNS/RDAP, dorks automáticos y grafo de relaciones entre empresas, personas, marcas, dominios e IPs.",
       "tags": [
        "rastro",
        "empresas",
        "nif",
        "cif"
       ]
      }
     ]
    },
    {
     "label": "Registros España y Europa",
     "links": [
      {
       "name": "InfoNIF",
       "url": "https://infonif.economia3.com",
       "desc": "Consulta de empresas españolas por NIF/CIF: datos de contacto, actividad y estado.",
       "tags": [
        "españa",
        "NIF",
        "CIF"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "DatosCIF",
       "url": "https://www.datoscif.es",
       "desc": "Base de datos de empresas españolas con CIF, actividad CNAE y datos de contacto.",
       "tags": [
        "españa",
        "CIF",
        "CNAE"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Filings.es",
       "url": "https://filings.es",
       "desc": "Consulta de información mercantil de empresas españolas a partir de su denominación o CIF.",
       "tags": [
        "españa",
        "registro mercantil",
        "CIF"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "LibreBOR",
       "url": "https://librebor.me/borme/busqueda/",
       "desc": "Búsqueda gratuita en el BORME (Boletín Oficial del Registro Mercantil) español.",
       "tags": [
        "BORME",
        "registro mercantil",
        "españa"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "BORME BOE",
       "url": "https://www.boe.es/diario_borme/",
       "desc": "Boletín Oficial del Registro Mercantil oficial. Nombramientos, ceses y actos societarios.",
       "tags": [
        "BORME",
        "oficial",
        "españa"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Transparencia.gob.es",
       "url": "https://transparencia.gob.es",
       "desc": "Portal de transparencia español. Contratos públicos, subvenciones y datos de organismos.",
       "tags": [
        "transparencia",
        "contratos",
        "españa"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "NorthData",
       "url": "https://www.northdata.com",
       "desc": "Base de datos de empresas europeas con cuentas anuales, directivos y análisis de negocio.",
       "tags": [
        "europa",
        "directivos",
        "finanzas"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "VAT Search",
       "url": "https://vat-search.co.uk",
       "desc": "Búsqueda de empresas por número de IVA en países de la Unión Europea.",
       "tags": [
        "IVA",
        "UE",
        "europa"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "Directorios Globales",
     "links": [
      {
       "name": "OpenCorporates",
       "url": "https://opencorporates.com",
       "desc": "Mayor base de datos abierta de empresas del mundo. Cubre más de 200 jurisdicciones.",
       "tags": [
        "global",
        "abierto",
        "200 países"
       ],
       "flags": {
        "acceso": "Gratis+Registro+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "OpenCheck",
       "url": "https://opencheck.world/",
       "desc": "Herramienta gratuita y de código abierto que muestra quién posee y controla una empresa y sus señales de riesgo, cruzando registros abiertos vinculados por LEI.",
       "tags": [
        "global",
        "titularidad",
        "LEI",
        "abierto"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Crunchbase",
       "url": "https://www.crunchbase.com",
       "desc": "Startups y empresas tecnológicas con inversiones, fundadores y rondas de financiación.",
       "tags": [
        "startups",
        "inversión",
        "tecnología"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "GLEIF",
       "url": "https://search.gleif.org/#/search/",
       "desc": "Global Legal Entity Identifier. Identificadores únicos de entidades legales a nivel mundial.",
       "tags": [
        "LEI",
        "legal",
        "global"
       ],
       "flags": {
        "acceso": "Gratis+API",
        "aviso": "ninguno"
       }
      },
      {
       "name": "BrownBook",
       "url": "https://www.brownbook.net",
       "desc": "Directorio de empresas globales con información de contacto y localización.",
       "tags": [
        "directorio",
        "contacto",
        "global"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "BrandDB WIPO",
       "url": "https://branddb.wipo.int",
       "desc": "Base de datos de marcas registradas de la OMPI a nivel internacional.",
       "tags": [
        "marcas",
        "OMPI",
        "registradas"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "Sanciones y Offshore",
     "links": [
      {
       "name": "ICIJ Offshore Leaks",
       "url": "https://offshoreleaks.icij.org",
       "desc": "Base de datos del ICIJ con entidades offshore: Panama Papers, Pandora Papers y otros.",
       "tags": [
        "offshore",
        "panama papers",
        "ICIJ"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "OpenSanctions",
       "url": "https://www.opensanctions.org",
       "desc": "Agrega más de 100 listas de sanciones globales, PEPs y personas de alto riesgo.",
       "tags": [
        "sanciones",
        "PEP",
        "global"
       ],
       "flags": {
        "acceso": "Gratis+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "Georgia Business Search",
       "url": "https://ecorp.sos.ga.gov/BusinessSearch",
       "desc": "Búsqueda de empresas registradas en el estado de Georgia (EE.UU.).",
       "tags": [
        "EE.UU.",
        "georgia",
        "registro"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "TMDN TMview",
       "url": "https://www.tmdn.org/tmview/#/tmview/",
       "desc": "Base de datos europea de marcas registradas gestionada por la EUIPO.",
       "tags": [
        "marcas",
        "EUIPO",
        "europa"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "🔍 Dorks",
     "isDorks": true,
     "dorks": [
      {
       "label": "Empresa en BORME (nombramientos, ceses, disoluciones)",
       "q": "site:boe.es {empresa|q} (\"nombramiento\" OR \"cese\" OR \"disolución\" OR \"constitución\" OR \"apoderado\" OR \"administrador único\")"
      },
      {
       "label": "CIF/NIF en documentos públicos",
       "q": "{cif|q} (filetype:pdf OR filetype:xlsx OR filetype:docx)"
      },
      {
       "label": "CIF/NIF en directorios de empresas",
       "q": "{cif|q} (site:einforma.com OR site:infocif.es OR site:empresite.eleconomista.es OR site:axesor.es OR site:ranking-empresas.eleconomista.es)"
      },
      {
       "label": "Webs cuyo aviso legal cita este CIF",
       "q": "{cif|q} (\"aviso legal\" OR \"titular\" OR \"responsable del sitio\" OR \"condiciones generales\")"
      },
      {
       "label": "Contratos públicos adjudicados",
       "q": "site:contrataciondelestado.es {empresa|q}"
      },
      {
       "label": "Subvenciones y ayudas recibidas",
       "q": "{empresa|q} (site:infosubvenciones.es OR site:transparencia.gob.es OR site:boe.es) (\"subvención\" OR \"ayuda\" OR \"beneficiario\")"
      },
      {
       "label": "Empresa en Offshore Leaks (ICIJ)",
       "q": "site:offshoreleaks.icij.org {empresa|q}"
      },
      {
       "label": "Directivos y empleados en LinkedIn",
       "q": "site:linkedin.com/in/ {empresa|q} (\"director\" OR \"CEO\" OR \"administrador\" OR \"gerente\" OR \"fundador\" OR \"socio\")"
      },
      {
       "label": "Sanciones y advertencias oficiales (CNMV, AEPD, CNMC…)",
       "q": "{empresa|q} (site:cnmv.es OR site:aepd.es OR site:cnmc.es OR site:bde.es OR site:consumo.gob.es)"
      },
      {
       "label": "Opiniones, denuncias y estafas",
       "q": "{empresa|q} (\"estafa\" OR \"fraude\" OR \"denuncia\" OR \"timo\" OR \"opiniones\" OR \"no paga\")"
      },
      {
       "label": "Ofertas de empleo sospechosas (posible fraude)",
       "q": "{empresa|q} (\"oferta de empleo\" OR \"trabajo desde casa\" OR \"teletrabajo\" OR \"contratación inmediata\") (\"WhatsApp\" OR \"Telegram\")"
      },
      {
       "label": "Directivo o administrador en documentos societarios",
       "q": "{nombre|name} (\"administrador\" OR \"apoderado\" OR \"consejero\" OR \"socio único\") (site:boe.es OR filetype:pdf)"
      }
     ]
    }
   ]
  },
  {
   "id": "s12",
   "num": "12",
   "title": "Investigación Financiera · FININT",
   "slug": "investigacion-financiera-finint",
   "color": "#8a6a1c",
   "subs": [
    {
     "label": "⭐ RASTRO (propia)",
     "links": [
      {
       "name": "RASTRO · FININT",
       "url": "https://s3gad3.github.io/rastro-finint/",
       "desc": "Validación de IBAN/CCC y entidad bancaria, identificación de tarjetas (Luhn/BIN), verificación de direcciones cripto y análisis de extractos con grafo de movimientos.",
       "tags": [
        "rastro",
        "finint",
        "iban",
        "tarjetas"
       ]
      }
     ]
    },
    {
     "label": "BIN y Tarjetas",
     "links": [
      {
       "name": "FreeBinChecker",
       "url": "https://www.freebinchecker.com",
       "desc": "Identifica banco emisor, tipo de tarjeta y país a partir de los primeros 6 dígitos (BIN).",
       "tags": [
        "BIN",
        "tarjeta",
        "banco emisor"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "BINlist.net",
       "url": "https://binlist.net",
       "desc": "Base de datos de BINs con información de banco, marca, tipo y país de la tarjeta.",
       "tags": [
        "BIN",
        "banco",
        "país"
       ],
       "flags": {
        "acceso": "Gratis+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "BINdb",
       "url": "https://www.bindb.com/bin-database",
       "desc": "Base de datos BIN con nivel de tarjeta (Gold, Platinum) y datos del banco emisor.",
       "tags": [
        "BIN",
        "nivel",
        "banco"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "BinCodes",
       "url": "https://www.bincodes.com/bin-search/",
       "desc": "Búsqueda de BIN con datos detallados del banco y tipo de tarjeta.",
       "tags": [
        "BIN",
        "búsqueda",
        "detallado"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "IBAN y Cuentas Bancarias",
     "links": [
      {
       "name": "IBAN.com España",
       "url": "https://es.iban.com",
       "desc": "Valida IBANs y obtiene datos del banco: BIC/SWIFT, nombre de entidad y país.",
       "tags": [
        "IBAN",
        "validación",
        "BIC"
       ],
       "flags": {
        "acceso": "Gratis+API",
        "aviso": "delicado",
        "motivo": "IBAN completo sale a tercero comercial."
       }
      },
      {
       "name": "IBAN Checker",
       "url": "https://es.iban.com/iban-checker",
       "desc": "Verificador de IBANs con desglose de país, banco y número de cuenta.",
       "tags": [
        "IBAN",
        "verificación",
        "desglose"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "IBAN completo sale a tercero comercial."
       }
      },
      {
       "name": "Calcula tu IBAN",
       "url": "https://www.calculatuiban.com",
       "desc": "Calcula y verifica IBANs españoles a partir del código de banco y número de cuenta.",
       "tags": [
        "IBAN",
        "cálculo",
        "españa"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Número de cuenta sale a tercero."
       }
      },
      {
       "name": "IBAN Calculator",
       "url": "https://es.ibancalculator.com",
       "desc": "Calculadora y validador de IBANs para múltiples países europeos.",
       "tags": [
        "IBAN",
        "calculadora",
        "europa"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "IBAN completo sale a tercero comercial."
       }
      }
     ]
    },
    {
     "label": "Entidades Financieras España",
     "links": [
      {
       "name": "BDE Lista MFI España",
       "url": "https://www.bde.es/webbe/es/estadisticas/otras-clasificaciones/clasificacion-entidades/listas-instituciones-financieras/listas-instituciones-financieras-monetarias-pais/lista-mfi-es.html",
       "desc": "Lista oficial del Banco de España de todas las instituciones financieras monetarias registradas.",
       "tags": [
        "BDE",
        "entidades",
        "españa",
        "oficial"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "SEPBLAC",
       "url": "https://www.sepblac.es",
       "desc": "Servicio Ejecutivo de Prevención del Blanqueo de Capitales. Normativa y recursos AML en España.",
       "tags": [
        "AML",
        "blanqueo",
        "españa",
        "oficial"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "OFAC SDN List",
       "url": "https://sanctionssearch.ofac.treas.gov",
       "desc": "Lista de sanciones del Tesoro de EE.UU. Busca personas, empresas y países sancionados.",
       "tags": [
        "OFAC",
        "sanciones",
        "EE.UU."
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "🔍 Dorks",
     "isDorks": true,
     "dorks": [
      {
       "label": "IBAN en toda la web (con y sin espacios)",
       "q": "{iban|iban}"
      },
      {
       "label": "IBAN en documentos públicos",
       "q": "{iban|iban} (filetype:pdf OR filetype:xlsx OR filetype:docx OR filetype:csv)"
      },
      {
       "label": "IBAN asociado a estafas o denuncias",
       "q": "{iban|iban} (\"estafa\" OR \"fraude\" OR \"transferencia\" OR \"denuncia\" OR \"timo\")"
      },
      {
       "label": "Datos bancarios publicados por una empresa",
       "q": "{empresa|q} (\"IBAN\" OR \"cuenta corriente\" OR \"nº de cuenta\" OR \"transferencia\") (filetype:pdf OR filetype:xlsx)"
      },
      {
       "label": "Facturas y documentos con datos bancarios",
       "q": "{empresa|q} (\"factura\" OR \"base imponible\" OR \"IBAN\") filetype:pdf"
      },
      {
       "label": "Contratos con importe público",
       "q": "site:contrataciondelestado.es {empresa|q} (\"importe\" OR \"adjudicación\" OR \"valor estimado\") filetype:pdf"
      },
      {
       "label": "Subvenciones en la BDNS",
       "q": "site:infosubvenciones.es {empresa|q}"
      },
      {
       "label": "Entidades no autorizadas y chiringuitos (CNMV / Banco de España)",
       "q": "{empresa|q} (site:cnmv.es OR site:bde.es) (\"advertencia\" OR \"no autorizada\" OR \"chiringuito\")"
      },
      {
       "label": "Enlaces de cobro y donación del alias (PayPal.me, Ko-fi…)",
       "q": "(inurl:\"paypal.me/{usuario|uraw}\" OR inurl:\"ko-fi.com/{usuario|uraw}\" OR inurl:\"buymeacoffee.com/{usuario|uraw}\" OR inurl:\"patreon.com/{usuario|uraw}\")"
      }
     ]
    }
   ]
  },
  {
   "id": "s13",
   "num": "13",
   "title": "Criptomonedas",
   "slug": "criptomonedas",
   "color": "#b7791f",
   "subs": [
    {
     "label": "⭐ RASTRO (propia)",
     "links": [
      {
       "name": "RASTRO · FININT",
       "url": "https://s3gad3.github.io/rastro-finint/",
       "desc": "Verificación de direcciones Bitcoin (Base58Check, Bech32, Taproot) y Ethereum (EIP-55), con análisis de extractos y grafo de movimientos.",
       "tags": [
        "rastro",
        "cripto",
        "bitcoin",
        "ethereum"
       ]
      }
     ]
    },
    {
     "label": "Exploradores Blockchain",
     "links": [
      {
       "name": "Mempool.space",
       "url": "https://mempool.space/es/",
       "desc": "Explorador de la mempool de Bitcoin en tiempo real. Visualiza transacciones pendientes y confirmadas.",
       "tags": [
        "bitcoin",
        "mempool",
        "tiempo real"
       ],
       "flags": {
        "acceso": "Gratis+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "BlockExplorer",
       "url": "https://blockexplorer.com/",
       "desc": "Explorador clásico de la blockchain de Bitcoin con búsqueda de transacciones y bloques.",
       "tags": [
        "bitcoin",
        "explorador",
        "bloques"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Ethplorer",
       "url": "https://ethplorer.io/es/",
       "desc": "Explora tokens ERC-20 en Ethereum: wallets, transferencias y distribución de tokens.",
       "tags": [
        "ethereum",
        "tokens",
        "ERC-20"
       ],
       "flags": {
        "acceso": "Gratis+API",
        "aviso": "tercero"
       }
      },
      {
       "name": "Blockchain.com Explorer",
       "url": "https://www.blockchain.com/ru/explorer",
       "desc": "Explorador oficial de Blockchain.com para Bitcoin, Ethereum y otras criptomonedas.",
       "tags": [
        "bitcoin",
        "ethereum",
        "oficial"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Blockchair",
       "url": "https://blockchair.com/",
       "desc": "Explorador multi-blockchain: Bitcoin, Ethereum, Litecoin y más de 20 redes.",
       "tags": [
        "multi-blockchain",
        "búsqueda",
        "análisis"
       ],
       "flags": {
        "acceso": "Gratis+API",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "Análisis y Trazabilidad",
     "links": [
      {
       "name": "Crystal Intelligence",
       "url": "https://lite.crystalintelligence.com",
       "desc": "Plataforma de análisis blockchain para investigadores. Traza flujos de fondos y entidades.",
       "tags": [
        "análisis",
        "trazabilidad",
        "entidades"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "tercero"
       }
      },
      {
       "name": "Ethtective",
       "url": "https://ethtective.com",
       "desc": "Herramienta visual para investigar transacciones y wallets de Ethereum.",
       "tags": [
        "ethereum",
        "visual",
        "wallets"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "Breadcrumbs.app",
       "url": "https://www.breadcrumbs.app",
       "desc": "Trazabilidad visual del flujo de fondos entre wallets. Grafos interactivos.",
       "tags": [
        "grafos",
        "flujo",
        "visual"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "tercero"
       }
      },
      {
       "name": "WalletExplorer",
       "url": "https://www.walletexplorer.com",
       "desc": "Agrupa wallets de Bitcoin por entidad conocida: exchanges, servicios y actores.",
       "tags": [
        "bitcoin",
        "entidades",
        "agrupación"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "WalletScan",
       "url": "https://tools.cybertrace.com.au/walletscan",
       "desc": "Herramienta de Cybertrace para análisis de wallets y rastreo de fondos.",
       "tags": [
        "wallet",
        "análisis",
        "cybertrace"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "TokenScope",
       "url": "https://tokenscope.com",
       "desc": "Análisis de tokens y contratos inteligentes para detectar fraudes y actividades sospechosas.",
       "tags": [
        "tokens",
        "contratos",
        "fraude"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "Ethereum Investigation Diagram",
       "url": "https://github.com/OffcierCia/On-Chain-Investigations-Tools-List/blob/main/Ethereum%20Investigation.png",
       "desc": "Diagrama de herramientas y metodología para investigaciones on-chain en Ethereum.",
       "tags": [
        "ethereum",
        "metodología",
        "diagrama"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "ATMs y Recursos",
     "links": [
      {
       "name": "CoinATMRadar España",
       "url": "https://coinatmradar.com/country/199/bitcoin-atm-spain/",
       "desc": "Mapa de cajeros de Bitcoin y criptomonedas en España con dirección y comisiones.",
       "tags": [
        "ATM",
        "cajero",
        "españa"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Guía investigación Bitcoin (INTERPOL)",
       "url": "https://advisor-bm.medium.com/bitcoin-transaction-crime-investigation-guide-interpol-3ba633354550",
       "desc": "Guía de investigación de delitos con Bitcoin publicada por INTERPOL.",
       "tags": [
        "interpol",
        "bitcoin",
        "guía"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Vídeo investigación blockchain",
       "url": "https://youtu.be/_rke7phTpLQ",
       "desc": "Vídeo tutorial sobre técnicas de investigación de transacciones en blockchain.",
       "tags": [
        "youtube",
        "tutorial",
        "blockchain"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "🔍 Dorks",
     "isDorks": true,
     "dorks": [
      {
       "label": "Dirección de wallet en toda la web",
       "q": "{wallet|q}"
      },
      {
       "label": "Wallet en foros, código y pastes",
       "q": "{wallet|q} (site:bitcointalk.org OR site:reddit.com OR site:github.com OR site:pastebin.com OR site:gist.github.com)"
      },
      {
       "label": "Wallet en bases de datos de fraude y abuso",
       "q": "{wallet|q} (site:bitcoinabuse.com OR site:chainabuse.com OR site:scamsearch.io OR site:cryptoscamdb.org)"
      },
      {
       "label": "Wallet en explorador con etiquetas (Etherscan)",
       "q": "{wallet|q} (site:etherscan.io OR site:blockchair.com OR site:blockchain.com)"
      },
      {
       "label": "Wallet en documentos y ficheros de texto",
       "q": "{wallet|q} (filetype:pdf OR filetype:txt OR filetype:csv OR filetype:xlsx)"
      },
      {
       "label": "Wallet en redes sociales y Telegram",
       "q": "{wallet|q} (site:t.me OR site:x.com OR site:twitter.com OR site:reddit.com OR site:facebook.com OR site:instagram.com)"
      },
      {
       "label": "Wallet ligada a estafa, extorsión o ransomware",
       "q": "{wallet|q} (\"scam\" OR \"estafa\" OR \"ransomware\" OR \"sextorsión\" OR \"extorsión\" OR \"phishing\")"
      },
      {
       "label": "Alias como dominio cripto (.eth, .crypto, .sol)",
       "q": "(\"{usuario|uraw}.eth\" OR \"{usuario|uraw}.crypto\" OR \"{usuario|uraw}.sol\")"
      },
      {
       "label": "Casos de estafas cripto en prensa española",
       "q": "(\"bitcoin\" OR \"criptomoneda\" OR \"criptomonedas\") (\"detenido\" OR \"detenidos\" OR \"estafa\" OR \"investigación\") site:es[ {tema|or}]"
      }
     ]
    }
   ]
  },
  {
   "id": "s15",
   "num": "14",
   "title": "Visualización y Análisis",
   "slug": "visualizacion-y-analisis",
   "color": "#0e7490",
   "subs": [
    {
     "label": "⭐ RASTRO (propia)",
     "links": [
      {
       "name": "RASTRO · LINK",
       "url": "https://s3gad3.github.io/rastro-link/",
       "desc": "Grafo editable de entidades (teléfonos, SIM, IMEI, personas, cuentas…) y relaciones con trazabilidad. Vistas de grafo, inventario y análisis estructural; exporta JSON, CSV, PNG, HTML y PDF.",
       "tags": [
        "rastro",
        "vínculos",
        "grafo",
        "análisis"
       ]
      }
     ]
    },
    {
     "label": "Mapas Mentales y Grafos",
     "links": [
      {
       "name": "OSINT Tracker",
       "url": "https://app.osintracker.com",
       "desc": "Plataforma de gestión de casos OSINT: organiza evidencias, entidades y relaciones.",
       "tags": [
        "casos",
        "evidencias",
        "gestión"
       ],
       "flags": {
        "acceso": "Registro",
        "aviso": "delicado",
        "motivo": "Las evidencias que subas quedan en la nube de un tercero; no subas material sensible."
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "Draw.io",
       "url": "https://app.diagrams.net/",
       "desc": "Herramienta gratuita para crear diagramas, mapas mentales y grafos de relaciones.",
       "tags": [
        "diagramas",
        "grafos",
        "gratuito"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Visual Paradigm Online",
       "url": "https://online.visual-paradigm.com/",
       "desc": "Suite de diagramas online: mapas mentales, organigramas y diagramas de relaciones.",
       "tags": [
        "mapas mentales",
        "organigramas",
        "suite"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "tercero"
       }
      },
      {
       "name": "Gephi",
       "url": "https://gephi.org",
       "desc": "Software de análisis y visualización de grafos y redes complejas. Referencia en análisis de redes.",
       "tags": [
        "grafos",
        "redes",
        "análisis"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Datawrapper",
       "url": "https://www.datawrapper.de",
       "desc": "Crea gráficos, tablas y mapas interactivos para visualizar datos de investigación.",
       "tags": [
        "gráficos",
        "mapas",
        "datos"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "tercero"
       }
      }
     ]
    }
   ]
  },
  {
   "id": "s16",
   "num": "15",
   "title": "Extensiones de Navegador",
   "slug": "extensiones-de-navegador",
   "color": "#475569",
   "isExtensions": true,
   "subs": [
    {
     "label": "⭐ RASTRO (extensiones propias)",
     "links": [
      {
       "name": "RASTRO · HUELLA",
       "url": "https://github.com/S3GAD3/rastro-huella-extension/releases",
       "browser": "chrome",
       "icon": "👣",
       "desc": "v0.11 · Comprueba alias (131 fuentes) y correos (34 servicios) desde el navegador: alcance por categoría o solo Instagram, verificación de positivos, pivotes, galería de fotos e informe con SHA-256.",
       "tags": [
        "rastro",
        "username",
        "email",
        "extensión"
       ]
      },
      {
       "name": "RASTRO · ADS",
       "url": "https://github.com/S3GAD3/rastro-ads/releases",
       "browser": "chrome",
       "icon": "💰",
       "desc": "Documenta indicios de monetización, analítica y publicidad en una web: pub-IDs, GA/GTM, píxeles de Meta/TikTok e identificadores UET.",
       "tags": [
        "rastro",
        "ads",
        "analítica",
        "monetización"
       ]
      },
      {
       "name": "RASTRO · PAYPAL",
       "url": "https://github.com/S3GAD3/rastro-paypal/releases",
       "browser": "chrome",
       "icon": "💳",
       "desc": "Investiga perfiles públicos de PayPal.Me a partir de username, correo o teléfono. Solo datos mostrados públicamente por PayPal.",
       "tags": [
        "rastro",
        "paypal",
        "financiero"
       ]
      },
      {
       "name": "RASTRO · CONTACT",
       "url": "https://github.com/S3GAD3/rastro-contact-extension/releases",
       "browser": "chrome",
       "icon": "📇",
       "desc": "Extrae, normaliza y analiza históricamente datos de contacto de una web: emails, teléfonos y redes, incluidos formatos ofuscados.",
       "tags": [
        "rastro",
        "contacto",
        "wayback"
       ]
      },
      {
       "name": "RASTRO · PAYINT",
       "url": "https://github.com/S3GAD3/rastro-payint-extension/releases",
       "browser": "chrome",
       "icon": "💸",
       "desc": "Analiza pasarelas de pago y checkouts: proveedor, IDs de comerciante, descriptores bancarios e identificadores de transacción. Exporta con verificación SHA-256.",
       "tags": [
        "rastro",
        "pagos",
        "financiero"
       ]
      },
      {
       "name": "RASTRO · CAPTURE",
       "url": "https://github.com/S3GAD3/rastro-capture-extension/releases",
       "browser": "chrome",
       "icon": "📸",
       "desc": "Documenta y preserva contenido de redes sociales y webs: capturas MHTML/JSON, grabación de vídeo y descarga masiva de medios en un paquete verificable.",
       "tags": [
        "rastro",
        "captura",
        "preservación"
       ]
      },
      {
       "name": "RASTRO · DOMAIN",
       "url": "https://github.com/S3GAD3/rastro-domain-extension/releases",
       "browser": "chrome",
       "icon": "🌐",
       "desc": "v0.3 · Investiga dominios, URLs y correos: RDAP, DNS, certificados, Wayback y alojamiento, alertas de phishing y ficha resumen para el informe. Exporta con SHA-256.",
       "tags": [
        "rastro",
        "dominio",
        "whois",
        "dns"
       ]
      },
      {
       "name": "RASTRO · IG-RELATIONS",
       "url": "https://github.com/S3GAD3/rastro-ig-relations/releases",
       "browser": "chrome",
       "icon": "🔗",
       "desc": "Captura seguidores y seguidos de perfiles de Instagram mientras desplazas la lista, cruza varios objetivos y detecta recíprocos y comunes en un grafo. Exporta paquete de evidencias con SHA-256.",
       "tags": [
        "rastro",
        "instagram",
        "seguidores",
        "grafo"
       ]
      },
      {
       "name": "RASTRO · X-RELATIONS",
       "url": "https://github.com/S3GAD3/rastro-x-relations/releases",
       "browser": "chrome",
       "icon": "✖️",
       "desc": "Captura seguidores y seguidos de cuentas de X mientras desplazas la lista, cruza varios objetivos y detecta recíprocos y comunes en un grafo. Exporta paquete de evidencias con SHA-256.",
       "tags": [
        "rastro",
        "x",
        "twitter",
        "seguidores",
        "grafo"
       ]
      },
      {
       "name": "RASTRO · SOCIAL ID",
       "url": "https://github.com/S3GAD3/rastro-social-id-extension/releases",
       "browser": "chrome",
       "icon": "🆔",
       "desc": "ID numérico de perfiles de Instagram, TikTok y X y conversión inversa ID → username (Instagram y X). Lotes, fecha de creación desde el ID, historial JSON/CSV e informe HTML/TXT con hash SHA-256. Chrome/Edge.",
       "tags": [
        "rastro",
        "socmint",
        "ID",
        "instagram",
        "tiktok",
        "x"
       ]
      },
      {
       "name": "RASTRO · IP",
       "url": "https://github.com/S3GAD3/rastro-ip-extension/releases",
       "browser": "chrome",
       "icon": "🛰️",
       "desc": "v0.4 · Investiga IPv4/IPv6 con siete fuentes sin claves API: ISP, ASN, abuso, VPN/proxy/Tor y centro de datos. Ficha resumen para el informe (PNG/PDF) y exportación con SHA-256.",
       "tags": [
        "rastro",
        "ip",
        "red"
       ]
      }
     ]
    },
    {
     "label": "Chrome / Chromium",
     "links": [
      {
       "name": "Instant Data Scraper",
       "url": "https://chromewebstore.google.com/detail/instant-data-scraper/ofaokhiedipichpaobibbnahnkdoiiah",
       "browser": "chrome",
       "icon": "📊",
       "desc": "Extrae datos de cualquier tabla o lista de una página web a Excel o CSV con un clic.",
       "tags": [
        "scraping",
        "datos",
        "Excel"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Photosint",
       "url": "https://github.com/Haris87/photosint",
       "browser": "chrome",
       "icon": "📷",
       "desc": "Extensión para análisis OSINT de imágenes: metadatos, búsqueda inversa y más.",
       "tags": [
        "imágenes",
        "metadatos",
        "OSINT"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "SingleFile",
       "url": "https://chrome.google.com/webstore/detail/singlefile/mpiodijhokgodhhofnpbrnapkimhoaoi",
       "browser": "chrome",
       "icon": "📄",
       "desc": "Guarda páginas web completas en un único archivo HTML. Esencial para preservar evidencias.",
       "tags": [
        "evidencias",
        "archivo",
        "HTML"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Shodan Extension",
       "url": "https://chrome.google.com/webstore/detail/shodan/jjalcfnidlmpjhdfepjhjbinfpaukeaf",
       "browser": "chrome",
       "icon": "🔭",
       "desc": "Muestra información Shodan de la web visitada: puertos, servicios y vulnerabilidades.",
       "tags": [
        "shodan",
        "puertos",
        "servicios"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "tercero"
       }
      },
      {
       "name": "Wappalyzer",
       "url": "https://chrome.google.com/webstore/detail/wappalyzer-technology-pro/gppongmhjkpfnbhagpmjfkannfbllamg",
       "browser": "chrome",
       "icon": "⚙️",
       "desc": "Identifica tecnologías de cualquier web: CMS, frameworks, analytics y servidores.",
       "tags": [
        "tecnologías",
        "CMS",
        "frameworks"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       }
      },
      {
       "name": "User-Agent Switcher",
       "url": "https://chrome.google.com/webstore/detail/user-agent-switcher-for-c/djflhoibgkdhkhhcedjiklpkjnoahfmg",
       "browser": "chrome",
       "icon": "🎭",
       "desc": "Cambia el User-Agent para simular diferentes dispositivos y evitar fingerprinting.",
       "tags": [
        "user-agent",
        "anonimato",
        "simulación"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "EXIF Viewer Pro",
       "url": "https://chrome.google.com/webstore/detail/exif-viewer-pro/mmbhfeiddhndihdjeganjggkmjapkffm",
       "browser": "chrome",
       "icon": "📸",
       "desc": "Visualiza metadatos EXIF de imágenes directamente en el navegador sin descargarlas.",
       "tags": [
        "EXIF",
        "metadatos",
        "imágenes"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "Firefox",
     "links": [
      {
       "name": "SingleFile (Firefox)",
       "url": "https://addons.mozilla.org/en-US/firefox/addon/single-file/",
       "browser": "firefox",
       "icon": "📄",
       "desc": "Versión Firefox de SingleFile. Guarda páginas completas como un único archivo HTML.",
       "tags": [
        "evidencias",
        "archivo",
        "HTML"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Save as PDF",
       "url": "https://addons.mozilla.org/en-US/firefox/addon/save-as-pdf/",
       "browser": "firefox",
       "icon": "📑",
       "desc": "Guarda cualquier página web como PDF directamente desde Firefox.",
       "tags": [
        "PDF",
        "guardar",
        "evidencias"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "tercero"
       }
      },
      {
       "name": "Wappalyzer (Firefox)",
       "url": "https://addons.mozilla.org/es/firefox/addon/wappalyzer/",
       "browser": "firefox",
       "icon": "⚙️",
       "desc": "Identifica tecnologías de páginas web en Firefox.",
       "tags": [
        "tecnologías",
        "CMS",
        "análisis"
       ],
       "flags": {
        "acceso": "Gratis+Pago",
        "aviso": "tercero"
       }
      }
     ]
    },
    {
     "label": "Multiplataforma",
     "links": [
      {
       "name": "uBlock Origin",
       "url": "https://ublockorigin.com",
       "browser": "multi",
       "icon": "🛡️",
       "desc": "Bloqueador de anuncios y rastreadores. Esencial para investigar sin ser perfilado.",
       "tags": [
        "privacidad",
        "rastreadores",
        "bloqueo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Privacy Badger",
       "url": "https://privacybadger.org",
       "browser": "multi",
       "icon": "🦡",
       "desc": "Bloquea rastreadores invisibles entre webs. Desarrollado por la EFF.",
       "tags": [
        "privacidad",
        "rastreadores",
        "EFF"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    }
   ]
  },
  {
   "id": "s17",
   "num": "16",
   "title": "Formación OSINT",
   "slug": "formacion-osint",
   "color": "#1e3a5f",
   "isTraining": true,
   "subs": [
    {
     "label": "⭐ RASTRO Academia (propia)",
     "links": [
      {
       "name": "RASTRO · Academia OSINT",
       "url": "https://s3gad3.github.io/rastro-academia-osint/",
       "type": "course",
       "desc": "Academia gratuita en español de OSINT y ciberinteligencia: 8 niveles con lecciones cortas, exámenes, 22 prácticas de entrenamiento con casos ficticios, rangos, insignias, glosario del investigador y código ético. El progreso se guarda en el navegador.",
       "tags": [
        "rastro",
        "español",
        "formación",
        "gamificada"
       ]
      }
     ]
    },
    {
     "label": "Canales de YouTube",
     "links": [
      {
       "name": "Bellingcat",
       "url": "https://www.youtube.com/@bellingcatofficial",
       "type": "yt",
       "desc": "Investigaciones reales y tutoriales de herramientas abiertas: geolocalización, verificación y SOCMINT. Incluye los directos «Open Source Challenges».",
       "tags": [
        "inglés",
        "investigaciones",
        "geolocalización"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Benjamin Strick (Bendobrown)",
       "url": "https://www.youtube.com/c/Bendobrown",
       "type": "yt",
       "desc": "Serie «Let's Geolocate» y otros vídeos de geolocalización e investigación con fuentes abiertas, paso a paso.",
       "tags": [
        "inglés",
        "geolocalización",
        "práctico"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "The OSINT Curious Project (archivo)",
       "url": "https://www.youtube.com/channel/UCjzceWf-OT3ImIKztzGkipA",
       "type": "yt",
       "desc": "Archivo de webcasts, «10 Minute Tips» y directos sobre técnicas y herramientas OSINT. El proyecto cerró en marzo de 2023, pero los vídeos siguen disponibles.",
       "tags": [
        "inglés",
        "archivo",
        "referencia"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "Vídeos recomendados",
     "links": [
      {
       "name": "SANS: How to Investigate Phishing Campaigns",
       "url": "https://youtu.be/0mmsShIqMIk",
       "type": "yt",
       "desc": "En inglés, 17 min. Investigación de campañas de phishing con VirusTotal, urlscan y Shodan.",
       "tags": [
        "inglés",
        "phishing",
        "17 min"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "De la Imagen a la Realidad: geolocalización OSINT en Google Maps",
       "url": "https://www.youtube.com/watch?v=S2CJoars-wU",
       "type": "yt",
       "desc": "Manuel Travezaño. En español, 39 min. Geolocalización de imágenes con Google Maps.",
       "tags": [
        "español",
        "geolocalización",
        "39 min"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "OSINT y SOCMINT: investigar personas y organizaciones en fuentes abiertas",
       "url": "https://www.youtube.com/watch?v=6aKwPhtXG7w",
       "type": "yt",
       "desc": "LISA Institute. En español, 1 h. Investigación de personas y organizaciones en fuentes abiertas y redes sociales.",
       "tags": [
        "español",
        "SOCMINT",
        "1 h"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Ejercicio OSINT 001: solución paso a paso",
       "url": "https://www.youtube.com/watch?v=IrIFm5q33G4",
       "type": "yt",
       "desc": "Gralhix (Sofia Santos). En inglés, 14 min. Resolución comentada de un ejercicio práctico OSINT.",
       "tags": [
        "inglés",
        "ejercicio",
        "14 min"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Start Your Geolocation Search With Ease",
       "url": "https://www.youtube.com/watch?v=FiiRpaayqag",
       "type": "yt",
       "desc": "Bellingcat. En inglés, 7 min. Cómo empezar una búsqueda de geolocalización.",
       "tags": [
        "inglés",
        "geolocalización",
        "7 min"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "How to Archive the Web: Auto Archiver",
       "url": "https://www.youtube.com/watch?v=cUV8cj5RcVo",
       "type": "yt",
       "desc": "Bellingcat. En inglés, 7 min. Archivar y preservar evidencia web con Auto Archiver.",
       "tags": [
        "inglés",
        "archivo",
        "7 min"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "Ponencias en español",
     "links": [
      {
       "name": "IntelCon: OSINT y Plan Nacional de Numeración Telefónica (Martín Vigo)",
       "url": "https://youtu.be/rm-SKJcgOPw",
       "type": "yt",
       "desc": "Ponencia en español, 1 h 10 min, sobre numeración telefónica aplicada a la investigación OSINT.",
       "tags": [
        "español",
        "teléfonos",
        "1 h 10 min"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "IntelCon: Fraude, anonimización y trazabilidad del Bitcoin",
       "url": "https://youtu.be/BIh6UqnCFXQ",
       "type": "yt",
       "desc": "Ponencia en español, 49 min, sobre fraude, anonimización y trazabilidad de Bitcoin.",
       "tags": [
        "español",
        "bitcoin",
        "49 min"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "Guías y Directorios",
     "links": [
      {
       "name": "Bellingcat Online Investigation Toolkit",
       "url": "https://docs.google.com/spreadsheets/d/18rtqh8EG2q1xBo2cLNyhIDuK9jrPGwYr9DI2UncoqJQ",
       "type": "doc",
       "desc": "Hoja con más de 500 herramientas OSINT organizadas por categoría. La referencia del sector.",
       "tags": [
        "directorio",
        "500+ herramientas",
        "referencia"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "OSINT Framework",
       "url": "https://osintframework.com",
       "type": "doc",
       "desc": "Árbol interactivo de herramientas OSINT organizadas por tipo de investigación.",
       "tags": [
        "framework",
        "directorio",
        "interactivo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Ciberpatrulla",
       "url": "https://ciberpatrulla.com",
       "type": "doc",
       "desc": "Portal español de OSINT con guías, herramientas y técnicas de investigación en fuentes abiertas.",
       "tags": [
        "español",
        "OSINT",
        "guías"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Guía búsqueda avanzada LinkedIn",
       "url": "https://nubela.co/blog/how-to-find-anyone-with-an-advanced-linkedin-people-search/",
       "type": "doc",
       "desc": "Guía completa para encontrar a cualquier persona usando la búsqueda avanzada de LinkedIn.",
       "tags": [
        "linkedin",
        "guía",
        "búsqueda"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Phishing Investigation OSINT",
       "url": "https://osintteam.blog/from-inbox-to-intel-a-deep-dive-into-phishing-investigation-via-osint-d0c7ece36070",
       "type": "doc",
       "desc": "Guía profunda sobre investigación de phishing usando técnicas OSINT.",
       "tags": [
        "phishing",
        "investigación",
        "guía"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "Práctica y Retos",
     "links": [
      {
       "name": "Trace Labs CTF",
       "url": "https://www.tracelabs.org",
       "type": "course",
       "desc": "CTF OSINT para búsqueda de personas desaparecidas. Formación práctica con impacto real.",
       "tags": [
        "CTF",
        "práctica",
        "personas"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "ninguno"
       }
      },
      {
       "name": "OSINT Dojo",
       "url": "https://www.osintdojo.com/",
       "type": "course",
       "desc": "Itinerario gratuito por rangos e insignias creado por Sinwindie (exanalista de INTERPOL), con recursos, retos y canal de YouTube.",
       "tags": [
        "inglés",
        "rangos",
        "retos"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Gralhix (Sofia Santos)",
       "url": "https://gralhix.com",
       "type": "course",
       "desc": "Ejercicios y guías de práctica OSINT de la analista Sofia Santos, con soluciones publicadas por la comunidad.",
       "tags": [
        "inglés",
        "ejercicios",
        "práctica"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      }
     ]
    }
   ]
  },
  {
   "id": "s18",
   "num": "17",
   "title": "Vehículos y Transporte",
   "slug": "vehiculos-y-transporte",
   "color": "#166534",
   "subs": [
    {
     "label": "⭐ RASTRO (propia)",
     "links": [
      {
       "name": "RASTRO · CARRIER",
       "url": "https://s3gad3.github.io/rastro-carrier/",
       "desc": "Ordena consultas sobre un vehículo de transporte: normaliza la matrícula, abre el REAT, extrae titular/NIF/autorización de una ficha pegada y documenta el expediente con cuaderno e informe exportable.",
       "tags": [
        "rastro",
        "vehículos",
        "transporte",
        "matrícula"
       ]
      }
     ]
    },
    {
     "label": "Registro y Consulta Oficial",
     "links": [
      {
       "name": "REAT — Registro de Empresas y Actividades de Transporte",
       "url": "https://apps.fomento.gob.es/crgt/servlet/ServletController?modulo=datosconsulta&accion=inicio&lang=es&estilo=default",
       "desc": "Consulta oficial del Ministerio de Transportes: titular, autorización y actividad de transportistas por matrícula o NIF.",
       "tags": [
        "oficial",
        "REAT",
        "autorización"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "Transportes.gob.es — Aplicaciones y consultas",
       "url": "https://www.transportes.gob.es/transporte-terrestre/aplicaciones-y-consultas",
       "desc": "Portal del Ministerio con el resto de aplicaciones y consultas oficiales de transporte terrestre.",
       "tags": [
        "oficial",
        "ministerio",
        "transporte terrestre"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "ninguno"
       }
      },
      {
       "name": "DGT — Consulta los datos de tus vehículos",
       "url": "https://www.dgt.es/nuestros-servicios/tu-vehiculo/tus-vehiculos/consulta-los-datos-de-tus-vehiculos/",
       "desc": "Servicio oficial de la DGT para consultar los datos de un vehículo del que se es titular.",
       "tags": [
        "oficial",
        "DGT",
        "vehículo"
       ],
       "flags": {
        "acceso": "Gratis+Registro",
        "aviso": "ninguno"
       }
      }
     ]
    },
    {
     "label": "🔍 Dorks",
     "isDorks": true,
     "dorks": [
      {
       "label": "Matrícula en anuncios de compraventa",
       "q": "{matricula|plate} (site:coches.net OR site:wallapop.com OR site:milanuncios.com OR site:autocasion.com)"
      },
      {
       "label": "Matrícula en foros y redes sociales",
       "q": "{matricula|plate} (site:forocoches.com OR site:x.com OR site:twitter.com OR site:facebook.com OR site:instagram.com)"
      },
      {
       "label": "Matrícula o vehículo en documentos públicos",
       "q": "{matricula|plate} (filetype:pdf OR filetype:docx) (\"sanción\" OR \"acta\" OR \"expediente\" OR \"denuncia\" OR \"requerimiento\")"
      },
      {
       "label": "Matrícula en noticias de sucesos",
       "q": "{matricula|plate} (\"accidente\" OR \"atropello\" OR \"a la fuga\" OR \"detenido\" OR \"investigación\") site:es"
      },
      {
       "label": "Empresa de transporte por nombre",
       "q": "{empresa|q} (\"transporte\" OR \"transportes\" OR \"logística\" OR \"mercancías\" OR \"transitario\") (site:einforma.com OR site:axesor.es OR site:empresite.eleconomista.es)"
      },
      {
       "label": "Transportista o flota en LinkedIn",
       "q": "site:linkedin.com/in/ (\"transportista\" OR \"transporte por carretera\" OR \"autónomo transporte\" OR \"conductor profesional\")[ {empresa|q}]"
      }
     ]
    }
   ]
  },
  {
   "id": "s19",
   "num": "18",
   "title": "Uso con autorización",
   "slug": "uso-con-autorizacion",
   "color": "#a93434",
   "nota": "Recursos de uso delicado. Úsalos solo con base legal y autorización según tu marco profesional; el dato que introduzcas sale a terceros y puede quedar registrado. Consulta la página de uso responsable antes de abrirlos.",
   "subs": [
    {
     "label": "Bots de identificación",
     "links": [
      {
       "name": "TrueCaller Bot (Telegram)",
       "url": "https://t.me/TrueCalleRobot",
       "desc": "Bot de Telegram que consulta la base de datos de Truecaller para identificar titulares de números.",
       "tags": [
        "truecaller",
        "telegram",
        "bot"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Identifica titulares desde bases de filtraciones vía Telegram; el dato que envíes sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "Universal Free Bot (Telegram)",
       "url": "https://t.me/VPNuniversalYourbot",
       "desc": "Bot de Telegram multi-función: lookup de teléfono, email y usuario en múltiples fuentes.",
       "tags": [
        "telegram",
        "bot",
        "lookup"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Identifica titulares desde bases de filtraciones vía Telegram; el dato que envíes sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "Universal Free Bot",
       "url": "https://t.me/VPNuniversalYourbot",
       "desc": "Bot de Telegram para lookup de emails: filtraciones, servicios registrados y más.",
       "tags": [
        "telegram",
        "bot",
        "email"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Identifica titulares desde bases de filtraciones vía Telegram; el dato que envíes sale a un tercero y puede quedar registrado."
       }
      }
     ]
    },
    {
     "label": "Filtraciones y contraseñas",
     "links": [
      {
       "name": "WhatsApp Check Leaked",
       "url": "https://whatsapp.checkleaked.cc",
       "desc": "Verifica si un número de WhatsApp está vinculado a filtraciones de datos conocidas.",
       "tags": [
        "whatsapp",
        "filtraciones",
        "verificación"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "delicado",
        "motivo": "El número que introduzcas sale a un tercero vinculado a bases de filtraciones y puede quedar registrado."
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "Proxynova COMB",
       "url": "https://www.proxynova.com/tools/comb/",
       "desc": "Busca en la base de datos COMB (Compilation of Many Breaches) por email o usuario.",
       "tags": [
        "COMB",
        "filtraciones",
        "base de datos"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Muestra o busca datos procedentes de filtraciones; el identificador que introduzcas sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "Breachdirectory",
       "url": "https://breachdirectory.org",
       "desc": "Busca emails en filtraciones y muestra contraseñas parciales hasheadas asociadas.",
       "tags": [
        "filtraciones",
        "contraseñas",
        "hash"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "delicado",
        "motivo": "Muestra o busca datos procedentes de filtraciones; el identificador que introduzcas sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "Breachdirectory",
       "url": "https://breachdirectory.org",
       "desc": "Busca nombres de usuario en filtraciones de datos y bases de datos comprometidas.",
       "tags": [
        "filtraciones",
        "comprometido"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "delicado",
        "motivo": "Muestra o busca datos procedentes de filtraciones; el identificador que introduzcas sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "IntelX Username",
       "url": "https://intelx.io/tools?tab=username",
       "desc": "Busca un nombre de usuario en filtraciones, pastes y dark web de la base de datos IntelX.",
       "tags": [
        "darkweb",
        "filtraciones",
        "intelx"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "delicado",
        "motivo": "Muestra o busca datos procedentes de filtraciones; el identificador que introduzcas sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "Breachdirectory",
       "url": "https://breachdirectory.org",
       "desc": "Busca emails y usuarios en filtraciones con contraseñas parciales hasheadas.",
       "tags": [
        "filtraciones",
        "contraseñas",
        "hash"
       ],
       "flags": {
        "acceso": "Gratis+API",
        "aviso": "delicado",
        "motivo": "Muestra o busca datos procedentes de filtraciones; el identificador que introduzcas sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "LeakPeek",
       "url": "https://leakpeek.com",
       "desc": "Búsqueda en bases de datos de filtraciones por email, usuario o contraseña.",
       "tags": [
        "filtraciones",
        "búsqueda",
        "base de datos"
       ],
       "flags": {
        "acceso": "Registro+Pago",
        "aviso": "delicado",
        "motivo": "Muestra o busca datos procedentes de filtraciones; el identificador que introduzcas sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "Pentester.com",
       "url": "https://pentester.com",
       "desc": "Herramienta de búsqueda en filtraciones de datos para investigadores de seguridad.",
       "tags": [
        "filtraciones",
        "pentesting",
        "seguridad"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "delicado",
        "motivo": "Escanea filtraciones y brokers con los datos que introduzcas; salen a un tercero y pueden quedar registrados."
       },
       "comprobado": "2026-12-25"
      },
      {
       "name": "Ciberprotector Contraseñas",
       "url": "https://ciberprotector.com/comprobador-de-contrase%C3%B1as/",
       "desc": "Comprueba si una contraseña ha aparecido en filtraciones de datos conocidas.",
       "tags": [
        "contraseñas",
        "filtraciones",
        "verificación"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Muestra o busca datos procedentes de filtraciones; el identificador que introduzcas sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "Proxynova COMB",
       "url": "https://www.proxynova.com/tools/comb/",
       "desc": "Busca en la COMB (Compilation of Many Breaches) con más de 3.000 millones de credenciales.",
       "tags": [
        "COMB",
        "credenciales",
        "masivo"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Muestra o busca datos procedentes de filtraciones; el identificador que introduzcas sale a un tercero y puede quedar registrado."
       }
      },
      {
       "name": "IntelX",
       "url": "https://intelx.io",
       "desc": "Motor de búsqueda especializado en datos filtrados, dark web, Tor y archivos históricos.",
       "tags": [
        "darkweb",
        "filtraciones",
        "archivo"
       ],
       "flags": {
        "acceso": "Gratis+Registro+Pago",
        "aviso": "delicado",
        "motivo": "Muestra o busca datos procedentes de filtraciones; el identificador que introduzcas sale a un tercero y puede quedar registrado."
       }
      }
     ]
    },
    {
     "label": "Identidades de cobertura",
     "links": [
      {
       "name": "Fake Name Generator (ES)",
       "url": "https://es.fakenamegenerator.com/",
       "desc": "Genera identidades falsas completas: nombre, dirección, teléfono, email, DNI y más datos en español.",
       "tags": [
        "identidad falsa",
        "sockpuppet",
        "español"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Genera identidades falsas completas; úsalo solo con base legal y autorización según tu marco profesional."
       }
      },
      {
       "name": "Random User",
       "url": "https://randomuser.me",
       "desc": "Genera perfiles de usuario aleatorios con foto, nombre, email y datos de contacto.",
       "tags": [
        "perfil",
        "aleatorio",
        "foto"
       ],
       "flags": {
        "acceso": "Gratis+API",
        "aviso": "delicado",
        "motivo": "Genera perfiles ficticios; úsalo solo con base legal y autorización según tu marco profesional."
       }
      },
      {
       "name": "Card Generator",
       "url": "https://cardgenerator.org",
       "desc": "Genera números de tarjeta de crédito ficticios válidos para formularios de prueba.",
       "tags": [
        "tarjeta",
        "ficticio",
        "prueba"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Genera números de tarjeta ficticios válidos; úsalo solo con base legal y autorización según tu marco profesional."
       }
      },
      {
       "name": "Dating Profile Generator",
       "url": "https://www.dating-profile-generator.org.uk",
       "desc": "Genera perfiles de citas ficticios para crear leyendas de sockpuppets.",
       "tags": [
        "perfil",
        "citas",
        "leyenda"
       ],
       "flags": {
        "acceso": "Gratis",
        "aviso": "delicado",
        "motivo": "Genera perfiles ficticios; úsalo solo con base legal y autorización según tu marco profesional."
       }
      }
     ]
    },
    {
     "label": "🔍 Dorks de identidades vinculadas",
     "isDorks": true,
     "dorks": [
      {
       "label": "Bio o frase copiada en varias redes (identidades vinculadas)",
       "q": "{frase|q} (site:x.com OR site:twitter.com OR site:instagram.com OR site:facebook.com OR site:tiktok.com OR site:linkedin.com)"
      },
      {
       "label": "Alias reutilizado fuera de las grandes redes",
       "q": "{usuario|user} -site:facebook.com -site:instagram.com -site:x.com -site:twitter.com -site:linkedin.com -site:tiktok.com"
      },
      {
       "label": "Perfil denunciado como falso o suplantación (por alias)",
       "q": "{usuario|user} (\"perfil falso\" OR \"cuenta falsa\" OR \"suplantación\" OR \"estafador\" OR \"fake account\" OR \"scammer\")"
      },
      {
       "label": "Perfil denunciado como falso o suplantación (por nombre)",
       "q": "{nombre|name} (\"perfil falso\" OR \"suplantación de identidad\" OR \"estafador\" OR \"fake\" OR \"catfish\")"
      },
      {
       "label": "Nombre asociado a estafas amorosas o romance scam",
       "q": "{nombre|name} (\"estafa amorosa\" OR \"romance scam\" OR \"estafa del amor\" OR \"catfish\")"
      },
      {
       "label": "Foto o texto de perfil en listas de cuentas falsas",
       "q": "{frase|q} (\"cuentas falsas\" OR \"perfiles falsos\" OR \"fake profiles\" OR \"bot\")"
      }
     ]
    }
   ]
  }
 ]
};
const RASTRO_TOOLS = RASTRO_CATALOGO.tools;
const SECTIONS = RASTRO_CATALOGO.sections;
if (typeof module !== 'undefined' && module.exports) module.exports = RASTRO_CATALOGO;
