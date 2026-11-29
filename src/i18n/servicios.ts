/**
 * PÁGINAS DE SERVICIO (/es/servicios/… y /en/services/…)
 * Cambia aquí cualquier texto. titulo ≤45 y descripcion ≤160 (salen en Google).
 */
import type { Idioma } from './rutas';

export interface Servicio {
  clave: 'marca' | 'redes' | 'visibilidad';
  slug: string;
  nombre: string;
  titulo: string;
  descripcion: string;
  h1: string;
  entradilla: string;
  secciones: { titulo: string; parrafos?: string[]; lista?: string[] }[];
}

export const SERVICIOS: Record<Idioma, Servicio[]> = {
  es: [
    {
      clave: 'marca',
      slug: 'branding-etiquetas-bodegas',
      nombre: 'Marca y etiquetas',
      titulo: 'Branding y etiquetas de vino para bodegas',
      descripcion: 'Identidad de marca, etiquetas y packaging para bodegas de Utiel-Requena, Valencia y fuera. Estrategia primero, diseño después.',
      h1: 'Branding y etiquetas para bodegas',
      entradilla: 'Un vino muy bueno con una etiqueta que no lo cuenta se queda en la estantería, esperando a que alguien lo adivine.',
      secciones: [
        { titulo: 'Para quién', parrafos: ['Bodegas con un producto que ya está a la altura y una imagen que todavía no. También para proyectos que nacen y quieren empezar con criterio.'] },
        { titulo: 'Qué puedo hacer', lista: ['Mini estrategia: posicionamiento, público, tono y referencias.', 'Logotipo y sus variantes.', 'Color, tipografías y manual básico de marca.', 'Etiqueta y contraetiqueta, familias de etiquetas y artes finales para imprenta.', 'Packaging, fichas técnicas y catálogos.'] },
        { titulo: 'Cómo trabajamos', lista: ['Hablamos y entiendo qué vendes y a quién.', 'Recibes un presupuesto con plazos y licencias de uso. Se empieza con el contrato, el material y el 50 %.', 'Dos propuestas y dos rondas de cambios.', 'Entrega de artes finales y manual.'] },
        { titulo: 'Preguntas frecuentes', parrafos: ['<strong>¿Quién pone los textos legales de la etiqueta?</strong> La bodega: los datos técnicos y legales son suyos. Yo los diseño para que se lean.', '<strong>¿Tengo que cambiar toda la marca?</strong> No siempre. A veces basta con ordenar lo que ya funciona.', '<strong>¿Solo en Utiel-Requena?</strong> Es donde mejor conozco el terreno, pero trabajo con bodegas de cualquier sitio.'] },
      ],
    },
    {
      clave: 'redes',
      slug: 'redes-sociales-bodegas-enoturismo',
      nombre: 'Redes sociales',
      titulo: 'Redes sociales para bodegas y enoturismo',
      descripcion: 'Estrategia, contenido, reels y textos para bodegas y enoturismo en Utiel-Requena y Valencia, con calendario e informe mensual.',
      h1: 'Redes sociales para bodegas y enoturismo',
      entradilla: 'La vendimia dura unas semanas. El «a ver si subimos algo» dura todo el año.',
      secciones: [
        { titulo: 'Para quién', parrafos: ['Bodegas, alojamientos y proyectos de enoturismo con cosas que contar y poco tiempo para contarlas.'] },
        { titulo: 'Qué puedo hacer', lista: ['Estrategia y calendario de contenidos.', 'Publicaciones, reels, motion y textos.', 'Foto y vídeo de lo que pasa de verdad en la bodega.', 'Gestión de la comunidad.', 'Informe mensual: qué ha funcionado y qué cambiamos.'] },
        { titulo: 'Cómo trabajamos', lista: ['Fijamos objetivo y fechas fuertes: vendimia, ferias, temporada alta.', 'Apruebas el calendario antes de publicar.', 'Se produce, se programa y cada mes revisamos los datos.'] },
        { titulo: 'Preguntas frecuentes', parrafos: ['<strong>¿Tengo que salir a cámara?</strong> No es obligatorio, aunque una cara y unas manos cuentan mucho.', '<strong>¿Usas inteligencia artificial?</strong> Como herramienta. El criterio y la dirección de arte los pongo yo.', '<strong>¿Y si no hago visitas ni catas?</strong> Entonces hablamos de tu vino, tu marca y dónde comprarlo.'] },
      ],
    },
    {
      clave: 'visibilidad',
      slug: 'publicidad-seo-visibilidad-ia',
      nombre: 'Publicidad, SEO e IA',
      titulo: 'Publicidad, SEO local e IA para bodegas',
      descripcion: 'Campañas en Meta y Google, SEO local y visibilidad en asistentes de IA para bodegas y negocios de Utiel-Requena y Valencia.',
      h1: 'Publicidad, SEO y visibilidad en IA',
      entradilla: 'Alguien está preguntando ahora qué bodega visitar. A Google o a un asistente de IA. La gracia es que puedan encontrarte.',
      secciones: [
        { titulo: 'Para quién', parrafos: ['Bodegas y negocios locales que quieren que los encuentren y medir qué les trae clientes.'] },
        { titulo: 'Qué puedo hacer', lista: ['Campañas en Meta y Google Ads: estrategia, públicos, anuncios y medición.', 'SEO local: ficha de Google, categorías, fotos y estrategia de reseñas.', 'Visibilidad en IA: qué responden hoy los asistentes sobre ti y qué conviene ordenar en tu web y tus fichas.', 'Informe con los resultados.'] },
        { titulo: 'Sin humo', parrafos: ['Nadie puede garantizarte salir el primero en Google ni en ChatGPT. Lo que hago es dejarte en condiciones de aparecer y medirlo.', 'El presupuesto de los anuncios va aparte y lo pagas directamente a la plataforma.'] },
        { titulo: 'Preguntas frecuentes', parrafos: ['<strong>¿Cuánto tarda el SEO?</strong> Se nota en meses, no en días. Las campañas dan datos antes.', '<strong>¿Necesito web?</strong> Ayuda mucho. Sin ella, empezamos por tus fichas y vemos qué falta.'] },
      ],
    },
  ],
  en: [
    {
      clave: 'marca',
      slug: 'winery-branding-wine-labels',
      nombre: 'Brand & labels',
      titulo: 'Winery branding and wine label design',
      descripcion: 'Brand identity, wine labels and packaging for wineries in Utiel-Requena, Valencia and beyond. Strategy first, design second.',
      h1: 'Winery branding and wine labels',
      entradilla: 'A great wine with a label that doesn’t say so just sits on the shelf, waiting for someone to guess.',
      secciones: [
        { titulo: 'Who it’s for', parrafos: ['Wineries whose product is already there and whose image isn’t yet. Also new projects that want to start with a clear point of view.'] },
        { titulo: 'What I can do', lista: ['Short strategy: positioning, audience, tone and references.', 'Logo and variations.', 'Colour, typography and a basic brand manual.', 'Front and back labels, label families and print-ready artwork.', 'Packaging, technical sheets and catalogues.'] },
        { titulo: 'How we work', lista: ['We talk and I learn what you sell and to whom.', 'You get a quote with timings and usage licences. Work starts with the contract, the material and a 50% deposit.', 'Two proposals and two rounds of changes.', 'Final artwork and manual delivered.'] },
        { titulo: 'FAQ', parrafos: ['<strong>Who provides the legal label copy?</strong> The winery: technical and legal data are yours. I design them so they can be read.', '<strong>Do I need a whole new brand?</strong> Not always. Sometimes it is enough to tidy up what already works.', '<strong>Only Utiel-Requena?</strong> It is the ground I know best, but I work with wineries anywhere.'] },
      ],
    },
    {
      clave: 'redes',
      slug: 'social-media-wineries-wine-tourism',
      nombre: 'Social media',
      titulo: 'Social media for wineries and wine tourism',
      descripcion: 'Strategy, content, reels and copy for wineries and wine tourism in Utiel-Requena and Valencia, with a calendar and monthly report.',
      h1: 'Social media for wineries and wine tourism',
      entradilla: 'Harvest lasts a few weeks. “We should post something” lasts all year.',
      secciones: [
        { titulo: 'Who it’s for', parrafos: ['Wineries, places to stay and wine tourism projects with plenty to say and little time to say it.'] },
        { titulo: 'What I can do', lista: ['Content strategy and calendar.', 'Posts, reels, motion and copy.', 'Photo and video of what actually happens at the winery.', 'Community management.', 'Monthly report: what worked and what we change.'] },
        { titulo: 'How we work', lista: ['We set the goal and key dates: harvest, fairs, high season.', 'You approve the calendar before anything goes out.', 'We produce, schedule and review the numbers every month.'] },
        { titulo: 'FAQ', parrafos: ['<strong>Do I have to be on camera?</strong> You don’t, although a face and a pair of hands go a long way.', '<strong>Do you use AI?</strong> As a tool. The judgement and art direction are mine.', '<strong>What if I don’t offer visits or tastings?</strong> Then we talk about your wine, your brand and where to buy it.'] },
      ],
    },
    {
      clave: 'visibilidad',
      slug: 'advertising-seo-ai-visibility',
      nombre: 'Ads, SEO & AI',
      titulo: 'Ads, local SEO and AI for wineries',
      descripcion: 'Meta and Google campaigns, local SEO and visibility in AI assistants for wineries and businesses in Utiel-Requena and Valencia.',
      h1: 'Advertising, SEO and AI visibility',
      entradilla: 'Someone is asking right now which winery to visit. They ask Google or an AI assistant. The trick is being findable.',
      secciones: [
        { titulo: 'Who it’s for', parrafos: ['Wineries and local businesses that want to be found and to measure what brings them customers.'] },
        { titulo: 'What I can do', lista: ['Meta and Google Ads: strategy, audiences, ads and tracking.', 'Local SEO: Google profile, categories, photos and review strategy.', 'AI visibility: what assistants say about you today and what to tidy up on your website and listings.', 'A report with the results.'] },
        { titulo: 'No smoke', parrafos: ['Nobody can guarantee you the top spot on Google or ChatGPT. What I do is get you ready to show up, and measure it.', 'The ad budget is separate and you pay it straight to the platform.'] },
        { titulo: 'FAQ', parrafos: ['<strong>How long does SEO take?</strong> Months, not days. Campaigns give data sooner.', '<strong>Do I need a website?</strong> It helps a lot. Without one, we start with your listings and see what is missing.'] },
      ],
    },
  ],
};

export const TEXTOS_SERVICIO = {
  es: { etiqueta: 'Servicios', otros: 'Otros servicios' },
  en: { etiqueta: 'Services', otros: 'Other services' },
} as const;
