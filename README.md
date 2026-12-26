# 🔎 RASTRO OSINT

**Investigación en fuentes abiertas, en español.** Un catálogo curado con recursos útiles para España, herramientas propias que funcionan en el navegador y formación gratuita.

🌐 **Portal:** https://s3gad3.github.io/rastro-osint/

---

## 📌 Qué es

RASTRO OSINT es un proyecto público y de código abierto para la investigación en fuentes abiertas (*Open Source Intelligence*). Reúne en una sola página:

- un **catálogo curado** de recursos OSINT organizado en 18 categorías, con especial atención a fuentes y registros útiles para España;
- el **Kit RASTRO**, un conjunto de herramientas propias que se usan desde el navegador;
- una **búsqueda inteligente de pivote** que reconoce el tipo de dato y propone por dónde seguir;
- la **Academia OSINT**, formación gratuita en español.

El objetivo no es acumular enlaces, sino ofrecer un punto de partida ordenado para investigar, contrastar y documentar.

A diciembre de 2026, el catálogo suma **353 fichas en 18 categorías**, que corresponden a **330 enlaces únicos** porque algunos recursos aparecen en varias categorías. Con las herramientas del Kit que no figuran en ninguna categoría, el portal reúne **332 recursos únicos**. Estas cifras se calculan en la propia página a partir de los datos y cambian a medida que crece el catálogo.

---

## 🧭 Categorías del catálogo

1. Buscadores y Plataformas
2. Personas
3. Teléfonos
4. Correos Electrónicos
5. Nombres de Usuario
6. Redes Sociales · SOCMINT
7. Imágenes · IMINT
8. Mapas · GEOINT
9. Dominios e IPs
10. Data Leaks
11. Empresas
12. Investigación Financiera · FININT
13. Criptomonedas
14. Visualización y Análisis
15. Extensiones de Navegador
16. Formación OSINT
17. Vehículos y Transporte
18. Uso con autorización (recursos de uso delicado: bots de identificación, filtraciones y contraseñas, identidades de cobertura)

Varias categorías incluyen además generadores de búsquedas avanzadas (*dorks*) que se rellenan con el dato investigado.

Las tarjetas externas llevan etiquetas de acceso (registro, pago o API) y de aviso («El dato sale a un tercero» o «Uso delicado»); abrir una de uso delicado pide confirmación previa. El marco mínimo está en la página [Uso responsable](https://s3gad3.github.io/rastro-osint/uso-responsable.html).

---

## 🛡️ Kit RASTRO

A diciembre de 2026, el Kit RASTRO tiene **22 herramientas propias**: 11 aplicaciones web, que se abren directamente en el navegador, y 11 extensiones para Chrome/Edge de instalación manual. Cada herramienta tiene su propio repositorio con instrucciones, permisos y detalle de las consultas que realiza a servicios externos.

### Aplicaciones web

| Herramienta | Qué hace | Enlaces |
|---|---|---|
| **RASTRO · PHONE** | Investigación de números de teléfono: normalización internacional, metabúsqueda, verificación IMEI, WhatsApp/Telegram y cuaderno de hallazgos. | [Abrir](https://s3gad3.github.io/rastro-phone/) · [Repo](https://github.com/S3GAD3/rastro-phone) |
| **RASTRO · WEB** | Dominios, IPs y URLs: WHOIS/RDAP, DNS, Certificate Transparency, Wayback Machine y grafo de relaciones. | [Abrir](https://s3gad3.github.io/rastro-web/) · [Repo](https://github.com/S3GAD3/rastro-web) |
| **RASTRO · GH** | Localiza direcciones de correo asociadas a una cuenta de GitHub a partir de perfil, eventos y commits públicos. | [Abrir](https://s3gad3.github.io/rastro-gh/) · [Repo](https://github.com/S3GAD3/rastro-gh) |
| **RASTRO · HEADER** | Análisis de cabeceras de correo: SPF/DKIM/DMARC, ruta SMTP, anomalías e indicadores de suplantación. | [Abrir](https://s3gad3.github.io/rastro-header/) · [Repo](https://github.com/S3GAD3/rastro-header) |
| **RASTRO · FININT** | Validación de IBAN/CCC y entidad, tarjetas (Luhn/BIN), direcciones Bitcoin/Ethereum y análisis de extractos con grafo de movimientos. | [Abrir](https://s3gad3.github.io/rastro-finint/) · [Repo](https://github.com/S3GAD3/rastro-finint) |
| **RASTRO · COMPANY** | Empresas y personas jurídicas: NIF/CIF, DNS/RDAP, dorks y grafo de relaciones entre empresas, personas, marcas, dominios e IPs. | [Abrir](https://s3gad3.github.io/rastro-company/) · [Repo](https://github.com/S3GAD3/rastro-company) |
| **RASTRO · IMAGE** | Imágenes: hashes, metadatos EXIF/XMP/IPTC, GPS, búsqueda inversa, ELA, OCR y lectura de códigos QR/barras. | [Abrir](https://s3gad3.github.io/rastro-image/) · [Repo](https://github.com/S3GAD3/rastro-image) |
| **RASTRO · PERSON** | Organiza búsquedas sobre personas a partir de nombre, alias o documento, con cuaderno de hallazgos para reducir homónimos. | [Abrir](https://s3gad3.github.io/rastro-person/) · [Repo](https://github.com/S3GAD3/rastro-person) |
| **RASTRO · LINK** | Grafo editable de entidades y relaciones de una investigación, con fichas, fuentes, fechas y exportación. | [Abrir](https://s3gad3.github.io/rastro-link/) · [Repo](https://github.com/S3GAD3/rastro-link) |
| **RASTRO · CATASTRO** | Consulta y organiza información catastral pública no protegida por referencia, dirección, coordenadas o parcela. | [Abrir](https://s3gad3.github.io/rastro-catastro/) · [Repo](https://github.com/S3GAD3/rastro-catastro) |
| **RASTRO · CARRIER** | Consultas abiertas sobre vehículos de transporte por carretera, sus autorizaciones y las empresas o personas vinculadas. | [Abrir](https://s3gad3.github.io/rastro-carrier/) · [Repo](https://github.com/S3GAD3/rastro-carrier) |

### Extensiones de navegador

Se instalan manualmente en Chrome o Edge en modo desarrollador. Cada repositorio explica la instalación paso a paso y los permisos que pide.

| Herramienta | Qué hace | Descarga |
|---|---|---|
| **RASTRO · HUELLA** | Huella digital de un alias o un correo: comprobación en numerosas fuentes, verificación de positivos, correlación de perfiles e informe. | [Releases](https://github.com/S3GAD3/rastro-huella-extension/releases) |
| **RASTRO · IG-RELATIONS** | Registra seguidores y seguidos de perfiles de Instagram y los analiza en grafo: recíprocos, comunes y rutas. | [Releases](https://github.com/S3GAD3/rastro-ig-relations/releases) |
| **RASTRO · X-RELATIONS** | Lo mismo para X: seguidores, seguidos, ficha del perfil y matriz de coincidencias entre objetivos. | [Releases](https://github.com/S3GAD3/rastro-x-relations/releases) |
| **RASTRO · ADS** | Documenta indicios de monetización, analítica y publicidad en una web (pub-IDs, GA/GTM, píxeles). | [Releases](https://github.com/S3GAD3/rastro-ads/releases) |
| **RASTRO · PAYPAL** | Experimental: datos públicos de perfiles de PayPal.Me a partir de username, correo o teléfono. | [Releases](https://github.com/S3GAD3/rastro-paypal/releases) |
| **RASTRO · CONTACT** | Extrae y analiza históricamente los datos de contacto de una web, incluidos formatos ofuscados, con Wayback Machine. | [Releases](https://github.com/S3GAD3/rastro-contact-extension/releases) |
| **RASTRO · PAYINT** | Analiza pasarelas de pago y páginas de checkout: proveedor, identificadores de comercio y descriptores. | [Releases](https://github.com/S3GAD3/rastro-payint-extension/releases) |
| **RASTRO · CAPTURE** | Documenta y preserva contenido de webs y redes sociales: capturas, metadatos, vídeo por pestaña y medios. | [Releases](https://github.com/S3GAD3/rastro-capture-extension/releases) |
| **RASTRO · IP** | Analiza una IPv4/IPv6 con varias fuentes públicas: ISP, ASN, abuso, VPN/proxy/Tor y ficha resumen para el informe. | [Releases](https://github.com/S3GAD3/rastro-ip-extension/releases) |
| **RASTRO · DOMAIN** | Analiza dominios, URLs y correos: RDAP, DNS, certificados, histórico, alojamiento y alertas de phishing. | [Releases](https://github.com/S3GAD3/rastro-domain-extension/releases) |
| **RASTRO · SOCIAL ID** | Obtiene el ID numérico de perfiles de Instagram, TikTok y X, y su conversión inversa cuando es posible. | [Releases](https://github.com/S3GAD3/rastro-social-id-extension/releases) |

---

## 🎓 Academia OSINT

Formación gratuita en español sobre OSINT y ciberinteligencia, con lecciones cortas, exámenes y práctica con casos ficticios. A diciembre de 2026 tiene **8 niveles, 29 prácticas y 8 rangos**. No requiere registro: el progreso se guarda en el propio navegador.

👉 https://s3gad3.github.io/rastro-academia-osint/

---

## ⚡ Búsqueda inteligente de pivote

Al escribir un dato en el buscador de la cabecera, el portal reconoce su tipo y propone herramientas propias y externas para continuar. Hoy detecta:

- **teléfono**
- **correo electrónico**
- **nombre de usuario**
- **dominio**
- **dirección IP** (IPv4 e IPv6)
- **URL**
- **matrícula de vehículo** (formatos españoles)
- **IMEI** (15 dígitos, con validación Luhn)
- **IBAN** (con validación módulo 97)
- **wallet cripto** (Bitcoin legacy/segwit/bech32 y Ethereum)
- **DNI / NIE** (con letra de control)

Los identificadores con dígito de control se validan en local antes de sugerir: si un DNI, IBAN o IMEI no cuadra, el portal avisa y no propone herramientas como si fuera válido. Si el dato no encaja en ninguno de estos tipos, se trata como texto libre. La detección se hace en el navegador con JavaScript; el dato solo se envía a un servicio externo cuando abres una de las herramientas propuestas, y cada sugerencia indica si el dato sale a un tercero o se queda en local.

El interruptor **«Sin salir del navegador»** oculta los recursos de terceros en el pivote y el catálogo, dejando solo las herramientas propias RASTRO; el ajuste se recuerda en el navegador.

Además, el buscador del catálogo (sobre las categorías) filtra las fichas por nombre, descripción o categoría, y cada categoría tiene enlace directo para compartir, por ejemplo `#telefonos`.

---

## 🔐 Privacidad

El portal es una página estática alojada en GitHub Pages: no tiene cuenta de usuario ni guarda lo que escribes.

- La detección del tipo de dato se hace en tu navegador.
- Al abrir un recurso externo, el dato viaja a ese servicio según sus propias condiciones. Algunos enlaces lo incluyen ya en la URL.
- La página carga tipografías desde Google Fonts y los iconos de los recursos desde el servicio de favicons de Google.
- Cada herramienta del Kit explica en su repositorio qué se procesa en local y qué consultas salen a servicios externos.

---

## ⚠️ Uso responsable

- Trabaja con fuentes abiertas y respeta la legislación aplicable y las condiciones de cada servicio.
- Contrasta los resultados antes de extraer conclusiones: un hallazgo es normalmente un nuevo punto de partida, no una conclusión.
- Que una herramienta aparezca en el catálogo no implica que cualquier uso de ella sea legítimo.
- Las herramientas y servicios externos pueden registrar las consultas que haces y asociarlas a tu IP o a tu sesión. Valora usar un entorno de investigación separado.

---

## 🤝 Contribuir y reportar enlaces rotos

- **Enlace roto, recurso obsoleto o propuesta de recurso:** abre un [issue](https://github.com/S3GAD3/rastro-osint/issues) indicando la categoría y el enlace.
- **Cambios en el portal:** haz un fork, crea una rama y envía un Pull Request. La interfaz está en `index.html` y el catálogo (herramientas propias y categorías, única fuente de verdad de tarjetas y cifras) en `datos/catalogo.js`.
- **Comprobación de enlaces:** `node scripts/comprobar-enlaces.mjs` revisa los enlaces únicos del catálogo y genera un informe (OK, redirecciones, no concluyentes y caídos) para revisión manual; una GitHub Action lo ejecuta cada semana y abre un issue si hay caídos. No se publican estados en la web sin revisar.

Se priorizan recursos que aporten valor real al trabajo de investigación, no enlaces que solo aumenten el tamaño del catálogo.

---

## 📄 Licencia

El código de este repositorio se distribuye bajo licencia **MIT**. Consulta [`LICENSE`](LICENSE). Los recursos externos enlazados tienen sus propias condiciones.

---

Mantenido por [S3GAD3](https://github.com/S3GAD3).

*Última actualización de este README: 25 de diciembre de 2026.*
