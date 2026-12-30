# Kensa · sitio web

El sitio público de Kensa (holakensa.com). Es una copia fiel de las páginas diseñadas en el lienzo de diseño de Kensa, exportada como un sitio estático: HTML, CSS y JS que cualquier hosting puede servir.

## Correr y publicar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # escribe el sitio completo en out/
```

`out/` es lo que se publica. Funciona en Vercel, Netlify, Cloudflare Pages, GitHub Pages o cualquier servidor de archivos estáticos. En Vercel o Netlify basta con conectar el repositorio: el comando de build es `npm run build` y la carpeta de salida es `out`.

## Páginas

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/funciones/` | Funciones (los 6 pasos) |
| `/como-funciona/` | Cómo funciona |
| `/precios/` | Precios |
| `/seguridad/` | Seguridad y privacidad |
| `/contacto/` | Contacto (demo y clínicas fundadoras) |
| `/quien-lo-hace/` | Quién lo hace |
| `/funciones/lista-de-espera/` | Lista de espera |
| `/recursos/` | Blog y recursos: guías y descargas gratuitas para recepción |
| `/recursos/<guía>/` | Una página por guía (33), con sus descargas en `/recursos/descargas/` |
| `/privacidad/` | Aviso de privacidad (borrador) |
| `/terminos/` | Términos de servicio (borrador) |
| `/funciones/<función>/` | Una página por función: asistente-de-whatsapp, mensajes, agenda, preparar-visitas, biblioteca-de-documentos, tus-propios-formatos, formatos-en-el-celular, autollenado, envios, firmar-y-bloquear, expedientes-sellados, hoy-y-pacientes, equipo-y-roles, configuracion-guiada |

## Cómo está hecho

- `components/site/`: una componente por página del lienzo, más el encabezado, la navegación, los menús y el pie de página. Se generaron a partir de los archivos del lienzo y conservan su estructura y estilos en línea, así que cada cambio de diseño se hace aquí mismo.
- `components/site/FuncionPlantilla.jsx`: la plantilla de todas las páginas de funciones. El contenido de cada función está en el objeto `D`, por `slug`.
- `lib/dc.js`: la clase base de las componentes y `link()`, que convierte los nombres de página del lienzo (por ejemplo `Precios.dc.html`) en rutas del sitio (`/precios/`). Para agregar una página, agrégala a `ROUTES`.
- `app/`: una carpeta por ruta, con su título y descripción para buscadores.
- `public/img/`: las capturas y mockups del producto.
- `lib/videos.js` y `components/site/DemoVideo.jsx`: los videos de demostración. Se reproducen como GIF (sin sonido, en bucle, solo mientras están en pantalla; `LoopVideo.jsx`). Para publicar uno, pon `<id>.mp4` (1920×1080, de preferencia menos de 3 MB) y `<id>.jpg` (su primer cuadro) en `public/video/` y cambia `ready` a `true`. Mientras falta, su lugar dice "Video pendiente" en local y en las vistas previas, y no aparece en el sitio en vivo.
- `content/`: el texto del blog (`content/recursos/`) y de las páginas legales (`content/legal/`), traído del sitio anterior de Sorta México (repo `SortaAI/MX-Sorta`) con `scripts/import-mx-sorta.py`, que cambia la marca a Kensa, ajusta los enlaces y la oferta de clínicas fundadoras. Las páginas los leen al compilar (`components/site/Blog.jsx`, `components/site/LegalPage.jsx`).
- Formularios: el de la portada de Inicio y la solicitud de Contacto se envían a Formspree (`lib/forms.js`). Solo muestran "Listo" cuando Formspree confirma; si falla, el visitante ve un aviso y conserva lo que escribió. Incluyen un campo trampa (`_gotcha`) contra spam.
- Suscripción por correo en las guías con descarga (`components/site/CapturaFormatos.jsx`, `lib/suscripcion.js`): aparece donde el texto de la guía lleva `<!--suscripcion-->`, debajo de la descarga, que nunca depende de ella. `app/api/suscribir/route.mjs` guarda el contacto en Resend. Esa ruta solo existe en Vercel; para probarla en local: `VERCEL=1 npx next build` y `node scripts/qa/suscripcion.mjs`, que usa un Resend simulado. Necesita `RESEND_MARKETING_API_KEY` en Vercel. En el sitio en vivo se enciende y se apaga con `SIGNUP_LIVE` en `next.config.mjs`, que muestra u oculta a la vez el formulario y sus líneas en el aviso de privacidad (entre `<!--suscripcion-->` y `<!--/suscripcion-->` en `content/legal/privacidad.json`). Si cambia el texto que acepta la persona, sube `AVISO_VERSION`.
- Contacto y llamadas a la acción: `lib/contact.js` tiene el número de WhatsApp de Kensa (+1 (915) 255-2734), el correo, la app y los mensajes prellenados por página. Todos los enlaces de WhatsApp, el botón flotante (`components/site/WhatsAppButton.jsx`) y la nota "¿Prefieres escribir?" (`components/site/WaNote.jsx`) salen de ahí. El formulario de `/contacto/` acepta `?interes=demo|fundadora|prueba` para preseleccionar la opción y envía la página de origen. Cada clic a WhatsApp se mide como `whatsapp_click` con su ubicación.
- `components/site/CookieBanner.jsx`: el aviso de cookies, con dos versiones. En México es informativo ("Entendido" y "Configurar"): Google Analytics (`G-8TMPZ18FTY`), Microsoft Clarity (`z68d2oodee`) y Metricool se cargan al mostrarlo y el visitante puede desactivarlos. En los demás países, o si no se conoce el país, no se cargan hasta "Aceptar". El país lo decide Vercel con la regla de `/cookies-region.json` en `next.config.mjs`; en local siempre sale la versión que pregunta. Solo miden en holakensa.com.

## SEO

- `content/seo/pages.json`: título (la búsqueda primero, termina en "| Kensa"), descripción, encabezado de la imagen para compartir y prioridad de cada página. `lib/seo.js` arma con eso los metadatos, la URL canónica (`https://www.holakensa.com`) y las etiquetas Open Graph/Twitter. Para una página nueva, agrégala aquí.
- `app/sitemap.js`, `app/robots.js`, `app/manifest.js` y `app/llms.txt/route.js` generan `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` y `/llms.txt` al compilar; el blog se agrega solo.
- Datos estructurados (`lib/schema.js`): Organization, WebSite y SoftwareApplication en Inicio; FAQPage donde hay preguntas frecuentes (`lib/faqs.js`, el mismo texto que se ve en la página); BreadcrumbList en todas; BlogPosting en cada guía.
- Imágenes para compartir de 1200×630 en `public/og/`, una por página y por guía. `node scripts/og/share.cjs` las genera todas (necesita Playwright; `QA_PLAYWRIGHT_PATH` si está en otra carpeta). Para una página nueva, agrégala en `content/seo/pages.json` y en `CARDS` de ese archivo. Si cambian imágenes ya publicadas, sube `SHARE_VERSION` en `lib/seo.js`.
- Los artículos usan un icono propio de `lib/resourceIcons.json` en las tarjetas, la cabecera y la imagen para compartir. Después de agregar una guía, añade su icono y ejecuta `node scripts/og/share.cjs`.
- Íconos: `app/favicon.ico`, `app/icon.svg`, `app/apple-icon.png` (también en `/apple-touch-icon.png`) y `public/icons/`. Salen de la K del logo; si cambian los colores, vuelve a exportarlos.
- Guías nuevas del blog: un JSON en `content/recursos/` y su entrada en `content/recursos/_nuevas.json`. Las guías sobre normas y regulación sanitaria llevan `"author": "emiliano"`: muestran su firma, el recuadro "Sobre el autor" y un `Person` como autor en BlogPosting (datos en `lib/authors.js`, el mismo `@id` que `/quien-lo-hace/`). Sin ese campo la guía firma "Equipo de Kensa". Una guía puede llevar `faqs` (`[[pregunta, respuesta], ...]`), que se muestran al final y generan FAQPage, y `howto` (`{ name, steps: [[paso, texto], ...] }`), que genera HowTo.

## Diseño: paleta Costa

Colores tomados del logo nuevo:

| Nombre | Hex | Uso |
|---|---|---|
| Tinta | `#0E2A3B` | Texto y títulos |
| Azul Kensa | `#18648A` | Logo, botones, palabras de acento |
| Azul profundo | `#114E6C` | Botón al pasar el cursor |
| Coral | `#E0987A` | El punto del logo y los puntos finales de los títulos. Nunca como texto. |
| Arena | `#F2E9E5` | Paneles cálidos |
| Marfil | `#F9F4F0` | Fondo de las páginas |
| Niebla | `#F6F6F6` | Tarjetas neutras |
| Noche | `#0E2A3B` | Bandas oscuras |

- Logo: `public/img/kensa-logo-*.svg` y `kensa-mark-azul.svg` (también es el favicon). Se trazaron a partir de una imagen; cuando exista el SVG original del diseñador, reemplázalos.
- Tipografía: Poppins, la familia más cercana al logotipo. Los títulos terminan con el punto coral del logo.

## Movimiento

- Inicio: los fragmentos de la portada llegan una vez al cargar; los cinco trabajos de recepción se iluminan uno por uno al hacer scroll (sigue al scroll, nunca se reproduce solo).
- Funciones: la laptop fija cambia de pantalla en los pasos 1 a 5.
- En todo el sitio: las secciones aparecen suavemente al entrar, los botones y tarjetas se elevan un poco al pasar el cursor y los menús caen con suavidad.
- Solo se animan `transform` y `opacity` (y el color en cambios de estado). Con "reducir movimiento" activado no se mueve ni se oculta nada.
- Los efectos usan clases (`kn-btn`, `kn-ghost`, `kn-card`, `data-rv`) en lugar de selectores por estilo en línea.

## Pendiente antes de publicar

- El aviso de privacidad y los términos son borradores: necesitan revisión de un abogado en México (y en Texas para Sorta LLC) y completar los recuadros [CONFIRMAR] y la fecha de vigencia.
- El dominio canónico es `https://www.holakensa.com` (`lib/seo.js`). En el hosting, redirige `holakensa.com` a `www` con un 301.
- Search Console: verifica el dominio y envía `https://www.holakensa.com/sitemap.xml`.
