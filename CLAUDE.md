# Portfolio Yaiza Kimbao — contexto para Claude

Este archivo resume el proyecto para que cualquier conversación nueva con Claude pueda continuar el trabajo sin repetir explicaciones. Mantenlo al día cuando cambie algo importante.

## Quién y para qué
- **Yaiza Ibáñez**, firma como **Yaiza Kimbao**. Visual Designer y estratega de comunicación (branding, campañas, redes, motion, moda, upcycling). Entre Barcelona y Utiel-Requena.
- Web personal bilingüe (ES por defecto / EN) para conseguir proyectos y clientes.
- Yaiza **no programa** y **no puede instalar git ni nada en su ordenador**: edita desde la web de GitHub o pide los cambios a Claude. Respuestas en español, claras y sin jerga.

## Dónde está
- Repositorio: https://github.com/yaizaibs-ship-it/yaizakimbao (rama `main`).
- Web publicada (GitHub Pages) con dominio propio: https://yaizakimbao.com (`public/CNAME`). La antigua https://yaizaibs-ship-it.github.io/yaizakimbao/ redirige.
- Cada push a `main` publica sola con `.github/workflows/publicar.yml` (`SITE: https://yaizakimbao.com`, `BASE: /`).
- DNS en el proveedor: 4 registros A de GitHub Pages para `@` y CNAME `www` → `yaizaibs-ship-it.github.io` (pasos en README).

## Cómo está hecha
- **Astro 7 + TypeScript**, **GSAP + ScrollTrigger + Lenis**. Sin frameworks de UI.
- Tipografía única **Geist** (peso 500, tracking negativo), estilo inspirado en fuegocaminaconmigo.com. Acento **magenta #e5007e**. Fondo blanco roto que pasa a **negro** al hacer scroll.
- Variables de estilo: `src/styles/tokens.css`. Textos generales: `src/i18n/es.ts` y `en.ts`. Contacto/CV: `src/i18n/comun.ts`.
- Rutas con base: usar siempre `url()` / `conBase()` de `src/i18n/rutas.ts` (la web vive en una subcarpeta).
- Tamaños de texto: `--t-cuerpo` para párrafos, `--t-medio` para entradillas; textos de casos cortos y descripciones ≤160 caracteres (son también la meta description).
- SEO: `Base.astro` genera canonical, hreflang, robots, Open Graph (con tamaño y alt) y JSON-LD (Person con retrato y país en todas; WebSite en la home; CreativeWork + BreadcrumbList en los casos). Títulos y descripciones de cada página en `meta.paginas` de es.ts/en.ts (≤60 / ≤160). La raíz `/` redirige al instante a `/es/` con canonical. `404.astro`, `public/llms.txt` (resumen para buscadores de IA), iconos PNG y `site.webmanifest`. `robots.txt` se genera en `src/pages/robots.txt.ts` con el sitemap.
- Ubicación pública: discreta (dic 2026: Yaiza acepta nombrar Valencia y la comarca de Utiel-Requena «que se nombre pero no se note»). Las zonas van sobre todo en los datos estructurados (`areaServed` de la ficha del estudio y de cada servicio). HTTPS obligatorio activado en GitHub Pages; `www` y `http` redirigen a https://yaizakimbao.com.
- Cursor propio (dic 2026, solo con ratón): punto magenta que sigue al ratón y se estira al moverse rápido; respira si se queda quieto; «Ver» entra con efecto rodillo; los botones con `data-iman` (ahora «Cuéntame tu proyecto») se acercan al ratón y el cursor se pega a ellos. Yaiza descartó la onda al hacer clic.
- Flotar con el ratón en toda la web (dic 2026, `flota()` en `movimiento.ts`, solo con ratón y sin movimiento reducido): las fotos (`.foto`) se mueven hasta 9 px hacia el ratón y los titulares (h1, h2) hasta 4 px al revés, cada uno a una profundidad distinta. Se excluyen la tira de la portada (tiene el suyo), cabecera, pie, fotos a sangre y `data-hero/crece/encoge/iman`. `data-flota="0.8"` lo añade a otro elemento; `data-flota="0"` lo apaga. Intensidad en `FLOTA_FOTOS` / `FLOTA_TEXTO`.
- Animaciones declaradas con atributos `data-*` y programadas en `src/scripts/movimiento.ts` (documentado arriba del archivo). Las secciones fijadas usan `refreshPriority` para calcularse en orden.
- Menú (`Cabecera.astro`, dic 2026): «Servicios» (desplegable) · Trabajo · Sobre mí · Contacto. En ordenador, el desplegable baja como una hoja a todo el ancho con los seis servicios en cuadrícula 3 × 2 (nombre + frase «cuando»), velo difuminado detrás; se abre al pasar el ratón o al pulsar, se cierra con Esc. En móvil, «Servicios.» se despliega dentro del menú.
- Velo rosa bajo el menú (`.velo-arriba` en `Cabecera.astro`, dic 2026): franja fija que difumina y tiñe de rosa lo que pasa por debajo. Sobre el crema, corta y suave (a Yaiza no le gusta que desenfoque mucho); sobre el negro, más alta y con más desenfoque. La tira lleva `data-oscuro-arriba` (`movimiento.ts`): la portada se ve en crema con el rosa y, al empezar a bajar, la web funde a negro mientras corren las fotos; vuelve al crema en servicios y a negro en destacados.
- Servicios de la home: tarjetas desplegables en cuadrícula 3 × 2 (2 columnas en tableta, 1 en móvil). Al pasar el ratón (dic 2026) la tarjeta se tiñe de magenta como una mancha de tinta que nace donde entra el cursor (`.puerta-sum::before`, velocidad `--tinta-dura`), el texto pasa a blanco y la tarjeta se eleva; el cursor propio se vuelve blanco encima. Yaiza descartó iconos de línea: quiere animaciones fluidas tipo Apple.
- Pie (`src/components/Pie.astro`): línea «Esta web la he diseñado y programado yo. ¿Quieres una igual de guay?» con efecto rodillo al pasar el ratón (abre email con asunto) y enlace «Cómo la hice» al caso `esta-web`. Textos en `pie` de es.ts/en.ts.
- Home: la portada (título, subtítulo, botones) va dentro de `TiraTrabajos.astro` (slot) y comparte pantalla fija con la tira de 23 fotos (`src/assets/tira-XX.webp`): al bajar solo corren las fotos en horizontal (ruleta: recorre las 23 y vuelve a la primera; foto central algo más grande; copias marcadas con data-copia) y después sigue el scroll normal. El alto de las fotos se ajusta solo al hueco libre; velocidad en `--velocidad`. En móvil (dic 2026) la tira va pegada a la portada y deja aire abajo (`--aire-abajo`) para la barra de Safari. Efecto «ruedita del reloj»: cada foto se frena un poco en el centro y al cambiar de foto el móvil da un toquecito (vibración en Android; truco del interruptor en iPhone con Safari 18+). Detrás de la tira (`.tira-aura`, dic 2026): nube rosa suave arriba que respira (`.tira-rosa`) y halo con la foto central desenfocada que cambia al pasar de foto. Con ratón, las fotos se mueven a distintas profundidades y el título al revés (solo `pointer: fine`).
- Home (`src/views/Inicio.astro`): nombre a todo el ancho → flores que crecen a pantalla completa → cita → statement fijado (Marca/Estrategia/Movimiento) → **servicios por perfil** (`Servicios.astro`: negocio local / marca / agencia, con notita magenta desplegable) → carrusel horizontal de destacados → **muro de marcas** (`Marcas.astro`, nota de confidencialidad) → índice gigante → pie con cinta «Say hola!» (enlaza al formulario) y «Let’s create.».
- Botón «Cuéntame tu proyecto» (`BotonProyecto.astro`, admite `perfil`): en notas de servicios, marcas, final de cada caso y pie. Lleva a `contacto/?perfil=…#formulario`. «Toc, toc» (dic 2026): si lleva 3,5 s a la vista sin que nadie lo toque, da un saltito con vibración suave y repite cada 6,5 s; se calla al pasar el ratón, tocarlo o enfocarlo, y no se mueve con movimiento reducido (tiempos arriba del script del componente).
- Formulario por pasos (`Formulario.astro`, en Contacto): perfil → necesidad (según perfil) → presupuesto → urgencia → datos + privacidad. Envía con Web3Forms a yaizakimbao@gmail.com; la clave va en `src/i18n/comun.ts` → `FORMULARIO.claveWeb3Forms`. Sin clave, abre el correo de quien escribe con todo rellenado. Textos en `contacto.formulario`.
- Marcas: lista y enlaces en `comun.ts` → `MARCAS`; logos opcionales en `src/assets/marcas/<clave>.svg|png` (se pintan monocromo). Farline y Aposán enlazan a Cofares. Pendiente: logos (Yaiza los sube).

- **Analytics y cookies** (nov 2026): Google Analytics `G-PX1ETBTNFC` (`comun.ts` → `ANALYTICS`), que solo se carga si la visita pulsa «Aceptar» en el aviso (`Cookies.astro`; la elección se guarda en el navegador). En el pie: Aviso legal · Privacidad · Cookies · Configurar cookies (este último vuelve a abrir el aviso).
- **Páginas legales** (`views/Legal.astro`, textos en `src/i18n/legal.ts`): `/es/cookies`, `/es/privacidad`, `/es/aviso-legal` y `/en/cookies`, `/en/privacy`, `/en/legal-notice`. Yaiza no es autónoma: portfolio personal, solo nombre y email. **No publicar su NIF ni su domicilio**; cuando facture (autónoma o cooperativa), se rellenan en `comun.ts` → `LEGAL` y salen solo en el aviso legal.

- **Datos estructurados (dic 2026)**: en todas las páginas, Person + ProfessionalService (`#estudio`, con zonas y catálogo de los seis servicios). En servicios: Service + BreadcrumbList + FAQPage (sale sola de la sección «Preguntas frecuentes» si cada pregunta va en `<strong>`). En el blog: BlogPosting + BreadcrumbList. Solo datos que ya se ven en la web: nada de texto oculto.
- **llms.txt** se genera solo en `src/pages/llms.txt.ts` (servicios, proyectos publicados y artículos). No crear `public/llms.txt`.
- **Blog** (dic 2026, solo en español): artículos en `src/content/blog/<slug>.md` (copiar `_plantilla-articulo.md`), URL `/es/blog/<slug>/`. Vistas `views/Blog.astro` y `views/Articulo.astro`, textos en `src/i18n/blog.ts`. `borrador: true` = no se publica. Mientras no haya artículos publicados, `/es/blog/` es noindex, fuera del sitemap y sin enlace en el pie; con el primero aparece «Blog» en el pie. Cada artículo responde a una pregunta de cliente y enlaza a sus `servicios`.
- **Páginas de servicio** (nov 2026): `/es/servicios/<slug>/` y `/en/services/<slug>/`, textos en `src/i18n/servicios.ts`, vista `views/Servicio.astro`, enlazadas desde el pie. Sin precios.

## Proyectos (casos)
Un `.md` por idioma en `src/content/proyectos/es|en/<slug>.md`; los datos compartidos (color, orden, galería, vídeos, bloques) solo en el español; el inglés lleva textos y `galeriaAlt` / `videosTitulo` / `bloquesTexto`. Imágenes en `src/assets/proyectos/<slug>/`; si falta una, sale un placeholder.

Recursos disponibles en un caso:
- `galeria`: la primera imagen crece a pantalla completa; las demás van en rejilla (`ancha: true` = todo el ancho; las muy verticales van de tres en tres).
- `videos`: enlaces de TikTok, YouTube o Vimeo.
- `bloques`: secciones con título, texto y mosaico de piezas (`tamano`: completo, dostercios, mitad, tercio, cuarto, sexto). Opcionales para dirección de arte: `etiqueta` («Acto 01 — Campaña»), `cita` (frase grande), `fondo` + `colorTexto` (sección de color a sangre); `enlace` (texto + url bajo el texto del bloque); en cada pieza `pie` (pie de foto), `desfase: true` (baja la pieza, ritmo de revista) y `video` (TikTok/YouTube/Vimeo dentro del mosaico, sin `archivo`). En inglés se traducen con `bloquesTexto` (`etiqueta`, `cita`, `pies`, `enlace`). Un bloque sin piezas sirve como cierre de texto (p. ej. Resultados).
- `portadaPosicion`: encuadre de la portada al recortarla.
- `enProceso: true` (solo en el .md español, arriba del todo): modo «Work in progress». Portada desenfocada con etiqueta (`Wip.astro`) en tarjetas y lista, sin enlace al caso; la página del caso muestra `CasoEnProceso.astro` (noindex y fuera del sitemap). «Cómo la hice» del pie se oculta mientras `esta-web` esté en proceso. Para publicar un caso terminado: borrar esa línea.

Estado (29 nov 2026: **publicados HEAD BUTT, FAUVES y KIMBAO 999**; siguen en `enProceso: true` Tierra Bobal, hasta tener permiso por escrito de la Mancomunidad, y `esta-web`):
| Caso | Estado |
|---|---|
| HEAD BUTT BARCELONA | Rediseñado como relato en 4 actos (concepto en negro, marca en verde, sistema en azul noche, calle en crema) + cierre con reseñas. Falta: fotos reales de tienda/aplicaciones y lookbook, animación del logo |
| KIMBAO 999 | Rediseñado como relato en 4 actos (campaña en lima, identidad en negro, Workshop 999 en rosa, instalación) + cierre. Falta: resultados |
| FAUVES | Completo (brandbook). Académico, 2023. Falta: resultados |
| Esta web (`esta-web`) | Caso sobre el propio portfolio en 4 actos (proceso, tipografía en negro, animaciones en magenta, móvil), con capturas de la web. No destacado en la home. Falta: resultados; rehacer capturas si cambia mucho el diseño |
| Día de Tierra Bobal (`tierra-bobal`) | Completo con 4 bloques en mosaico. Falta: resultados; se pueden añadir campaña «Huele a Tierra Bobal», paneles e infografías como bloques nuevos |

Instagram @yaizakimbao de vuelta en la web (nov 2026): `CONTACTO.instagram` en comun.ts, enlazado en Contacto, en el pie y en el JSON-LD (sameAs). ACEROº retirado. Club Bayer, Farline y Alegre Design retirados como casos (sin permiso del cliente): solo se citan en la trayectoria de Sobre mí. CV reales ES/EN en `public/cv/` (nov 2026). Otros pendientes: posible nueva portada de la home (imagen o vídeo de flores generado con IA).

## Cómo trabajar
1. Clonar, `npm ci`, hacer el cambio, `npx astro check` y `npx astro build`.
2. Revisar con capturas (Playwright) en escritorio 1440×900 y móvil 390×844 antes de publicar; enseñar capturas a Yaiza.
3. Commit en español, push a `main` y esperar a que el workflow «Publicar web» termine en verde.
4. No inventar datos: lo desconocido va como `[PENDIENTE]`; traducciones dudosas como `[REVISAR]`.
5. No publicar imágenes de terceros (moodboards, referencias) sin confirmarlo con Yaiza.
