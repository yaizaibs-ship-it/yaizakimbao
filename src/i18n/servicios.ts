/**
 * SERVICIOS DEL ESTUDIO (puertas de la home + páginas /es/servicios/… y /en/services/…)
 * ---------------------------------------------------------------------------------
 * - puerta: true  → sale como una de las tres puertas de la home (Marcas, Contenido, Objetos)
 * - titulo (≤60) y descripcion (≤160) salen en Google. No repitas la misma frase en dos páginas.
 * - lista: lo que sale en la puerta de la home (servicios concretos, con nombres que la gente busca)
 * - Las direcciones antiguas de servicios redirigen solas (ver ANTIGUOS al final).
 */
import type { Idioma } from './rutas';

export type ClaveServicio = 'marcas' | 'contenido' | 'video' | 'objetos' | 'consultoria' | 'formacion';

export interface Servicio {
  clave: ClaveServicio;
  slug: string;
  /** Nombre corto (menú, pie) */
  nombre: string;
  titulo: string;
  descripcion: string;
  h1: string;
  entradilla: string;
  /** Puerta de la home y del menú */
  puerta?: boolean;
  /** Cuándo conviene este servicio (una frase) */
  cuando?: string;
  intro?: string;
  lista?: string[];
  secciones: { titulo: string; parrafos?: string[]; lista?: string[] }[];
}

export const SERVICIOS: Record<Idioma, Servicio[]> = {
  es: [
    {
      clave: 'marcas',
      slug: 'marcas',
      cuando: 'Cuando tu negocio funciona pero tu imagen no lo cuenta.',
      nombre: 'Marcas',
      titulo: 'Diseño de marcas e identidad visual en Valencia',
      descripcion: 'Identidad visual, rebranding, dirección de arte, cartelería y webs para turismo, eventos y moda. Marcas que se reconocen a la primera.',
      h1: 'Marcas.',
      entradilla: 'Identidad visual y dirección de arte para que tu marca se reconozca antes de leer el nombre.',
      puerta: true,
      intro: 'Identidad visual y dirección de arte para que tu marca se reconozca antes de leer el nombre.',
      lista: ['Identidad visual: logo, sistema y tono', 'Rebranding', 'Dirección de arte para campañas', 'Diseño editorial y packaging', 'Diseño web y tiendas online'],
      secciones: [
        { titulo: 'Qué hago', lista: ['Identidad visual completa: logo, sistema gráfico, color, tipografías y tono.', 'Rebranding: ordenar lo que ya funciona y cambiar lo que no.', 'Dirección de arte para campañas y lanzamientos.', 'Diseño editorial: cartelería, programas, catálogos, portadas y packaging.', 'Diseño y desarrollo web, landing pages y tiendas online.'] },
        { titulo: 'Para quién', lista: ['Turismo y destinos.', 'Bodegas y enoturismo.', 'Eventos, festivales y ferias.', 'Moda y marcas de ropa.', 'Y cualquier negocio con un producto que ya está a la altura y una imagen que todavía no.'] },
        { titulo: 'Cómo trabajamos', lista: ['Hablamos y entiendo qué vendes y a quién.', 'Recibes un presupuesto con plazos y licencias de uso.', 'Dos propuestas y dos rondas de cambios.', 'Entrega de artes finales y manual.'] },
        { titulo: 'Preguntas frecuentes', parrafos: ['<strong>¿Tengo que cambiar toda la marca?</strong> No siempre. A veces basta con ordenar lo que ya funciona.', '<strong>¿Usas inteligencia artificial?</strong> Como herramienta de producción. Las decisiones de diseño son mías.'] },
      ],
    },
    {
      clave: 'contenido',
      slug: 'contenido',
      cuando: 'Cuando necesitas que alguien piense, grabe y publique tus redes.',
      nombre: 'Contenido',
      titulo: 'Creación de contenido para Instagram y TikTok',
      descripcion: 'Estrategia, guiones, grabación y cobertura de eventos en Instagram y TikTok para turismo, eventos y moda. Reels que ve gente que aún no te sigue.',
      h1: 'Contenido.',
      entradilla: 'Vídeo corto que se ve hasta el final. Estrategia, guion, grabación y edición para Instagram y TikTok.',
      puerta: true,
      intro: 'Vídeo corto que se ve hasta el final. Estrategia, guion, grabación y edición para Instagram y TikTok.',
      lista: ['Edición de vídeo y reels', 'Estrategia para Instagram y TikTok', 'Guiones y hooks', 'Motion graphics y tipografía cinética', 'Contenido UGC y cobertura de eventos'],
      secciones: [
        { titulo: 'Qué hago', lista: ['Estrategia y calendario para Instagram y TikTok.', 'Guiones y hooks para reels.', 'Grabación y edición de vídeo corto.', 'Motion graphics y tipografía cinética.', 'Contenido UGC para marcas.', 'Cobertura de eventos en redes.', 'Formación a equipos y automatización de contenido con IA.'] },
        { titulo: 'Para quién', lista: ['Destinos y turismo.', 'Festivales, ferias y eventos.', 'Marcas de moda.', 'Cualquier negocio con cosas que contar y poco tiempo para contarlas.', 'Equipos que quieren aprender a hacerlo solos.'] },
        { titulo: 'Cómo trabajamos', lista: ['Fijamos objetivo y fechas fuertes.', 'Apruebas el calendario y los guiones antes de grabar.', 'Se produce, se publica y cada mes revisamos los datos.'] },
        { titulo: 'Preguntas frecuentes', parrafos: ['<strong>¿Tengo que salir a cámara?</strong> No es obligatorio, aunque una cara y unas manos cuentan mucho.', '<strong>¿Solo editas o también grabas?</strong> Las dos cosas. Si solo necesitas edición, mira la página de edición de vídeo.'] },
      ],
    },
    {
      clave: 'video',
      slug: 'edicion-de-video',
      nombre: 'Edición de vídeo',
      titulo: 'Edición de vídeo y reels en Valencia',
      descripcion: 'Edición de vídeo corto para turismo, eventos y moda: reels, TikToks, subtítulos, motion graphics y aftermovies. Tú grabas y yo monto, o lo hago todo.',
      h1: 'Edición de vídeo y reels.',
      entradilla: 'Para marcas y negocios que graban pero no tienen tiempo de montar. Tú me pasas el material o lo grabo yo.',
      puerta: true,
      cuando: 'Cuando ya tienes el material grabado y solo te falta montarlo bien.',
      intro: 'Tú grabas, yo monto. Reels, TikToks, eventos y aftermovies listos para publicar.',
      lista: ['Edición de reels y TikToks', 'Subtítulos y tipografía cinética', 'Motion graphics', 'Aftermovies de eventos', 'Adaptación a 9:16, 1:1 y 16:9'],
      secciones: [
        { titulo: 'Qué hago', lista: ['Edición de reels y TikToks.', 'Subtítulos y tipografía cinética.', 'Motion graphics.', 'Vídeos de eventos y lanzamientos.', 'Adaptación de formatos: 9:16, 1:1 y 16:9.'] },
        { titulo: 'Para quién', lista: ['Marcas y negocios que graban pero no tienen tiempo de montar.', 'Eventos, festivales y lanzamientos.', 'Turismo y moda.', 'Y cualquier proyecto que viva en redes.'] },
        { titulo: 'Cómo va', lista: ['Me mandas el material.', 'Monto, rotulo y subtitulo.', 'Lo revisas y lo publicas.'] },
        { titulo: 'Preguntas frecuentes', parrafos: ['<strong>¿Grabas tú?</strong> Sí, en Valencia y alrededores. Si estás lejos, edito tu material.', '<strong>¿En qué formato lo entregas?</strong> Listo para subir a cada red, con y sin subtítulos.'] },
      ],
    },
    {
      clave: 'objetos',
      slug: 'objetos',
      cuando: 'Cuando quieres algo físico o digital que la gente recuerde y comparta.',
      nombre: 'Objetos',
      titulo: 'Objetos tech personalizados y electrónica creativa',
      descripcion: 'Diseño y fabrico objetos que se encienden: accesorios con pantalla, merch interactivo, prototipos y micro apps con inteligencia artificial.',
      h1: 'Objetos.',
      entradilla: 'Cosas que se encienden, se llevan puestas o viven en tu móvil. Las diseño, las programo y las monto yo.',
      puerta: true,
      intro: 'Cosas que se encienden, se llevan puestas o viven en tu móvil. Las diseño, las programo y las monto yo.',
      lista: ['Objetos tech personalizados', 'Prototipado con electrónica creativa', 'Merch y objetos de marca interactivos', 'Ediciones limitadas hechas a mano', 'Creación de apps con IA'],
      secciones: [
        { titulo: 'Qué hago', lista: ['Objetos tech personalizados, como mi pinza con pantalla que se controla desde el móvil.', 'Prototipado con electrónica creativa.', 'Merchandising y objetos de marca interactivos.', 'Ediciones limitadas hechas a mano, también upcycling con KIMBAO 999.', 'Micro apps y herramientas a medida creadas con IA.'] },
        { titulo: 'Para quién', lista: ['Marcas que quieren un objeto del que se hable.', 'Eventos que buscan algo distinto al merch de siempre.', 'Negocios que necesitan una herramienta pequeña hecha a su medida.'] },
        { titulo: 'Preguntas frecuentes', parrafos: ['<strong>¿Haces tiradas grandes?</strong> Trabajo ediciones cortas y prototipos. Si funciona, te ayudo a preparar la producción.'] },
      ],
    },
    {
      clave: 'consultoria',
      slug: 'consultoria',
      nombre: 'Consultoría',
      titulo: 'Consultoría de marca y redes para turismo y eventos',
      descripcion: 'Auditorías, acompañamiento mensual y packs de marca, contenido y web para bodegas, turismo rural, eventos y negocios de Utiel-Requena.',
      h1: 'Consultoría.',
      entradilla: 'Para negocios que no tienen equipo propio y quieren que alguien con criterio les ordene la marca y las redes.',
      puerta: true,
      cuando: 'Cuando no sabes por dónde empezar o necesitas a alguien cada mes.',
      intro: 'Te ordeno la marca y las redes, y te digo qué hacer primero.',
      lista: ['Auditoría de marca y redes', 'Plan de acción por escrito', 'Acompañamiento mensual', 'Packs de marca, contenido y web'],
      secciones: [
        { titulo: 'Para quién', lista: ['Negocios sin equipo propio de comunicación.', 'Bodegas, turismo rural y hostelería.', 'Eventos y comercios.', 'En la comarca de Utiel-Requena, en toda la Comunitat Valenciana y en remoto.'] },
        { titulo: 'Auditoría de marca y redes', parrafos: ['Reviso lo que tienes, te digo qué sobra y te dejo un plan de acción por escrito.'] },
        { titulo: 'Proyecto cerrado', parrafos: ['Una identidad, una web o una campaña. Tiene principio, final y fecha de entrega.'] },
        { titulo: 'Acompañamiento mensual', parrafos: ['Diseño y contenido cada mes para bodegas, turismo rural y hostelería.'] },
        { titulo: 'Pack marca + contenido + web', parrafos: ['Todo junto y con precio cerrado, para negocios de la comarca de Utiel-Requena que quieren empezar bien desde el primer día.'] },
        { titulo: 'Preguntas frecuentes', parrafos: ['<strong>¿Solo trabajas en Utiel-Requena?</strong> Es donde mejor conozco el terreno, pero trabajo con negocios de toda la Comunitat Valenciana y en remoto.'] },
      ],
    },
    {
      clave: 'formacion',
      slug: 'formacion',
      nombre: 'Formación',
      titulo: 'Formación en IA, redes y marca para equipos',
      descripcion: 'Formación práctica en IA, redes sociales, identidad de marca y comunicación de eventos para equipos de turismo, moda, eventos y comercio.',
      h1: 'Formación.',
      entradilla: 'Formación práctica para que equipos y marcas trabajen mejor su comunicación. La adapto a cada sector: turismo, moda, eventos, comercio…',
      puerta: true,
      cuando: 'Cuando tu equipo quiere aprender a hacerlo solo.',
      intro: 'Formación práctica para que equipos y marcas trabajen mejor su comunicación, adaptada a cada sector.',
      lista: ['IA para comunicar mejor', 'Redes sociales', 'Identidad de marca', 'Comunicación de eventos', 'Creatividad + tecnología'],
      secciones: [
        {
          titulo: 'Formaciones',
          lista: [
            '<strong>IA para comunicar mejor:</strong> cómo usar la inteligencia artificial en contenidos, campañas y atención al cliente sin perder la voz de la marca.',
            '<strong>Redes sociales:</strong> estrategia, contenido con el móvil, reels y métricas que de verdad importan.',
            '<strong>Identidad de marca:</strong> más allá del logo, cómo construir un sistema visual coherente y aplicarlo en cada punto de contacto.',
            '<strong>Comunicación de eventos:</strong> antes, durante y después. Cartelería, cobertura en directo y cómo reaprovechar el contenido.',
            '<strong>Creatividad + tecnología:</strong> herramientas digitales, micro apps e IA aplicadas a proyectos creativos.',
          ],
        },
        { titulo: 'Para quién', lista: ['Turismo y destinos.', 'Moda.', 'Eventos.', 'Comercio.', 'Y cualquier equipo que quiera ganar autonomía con su comunicación.'] },
        { titulo: 'Último taller', parrafos: ['Workshop en la Feria Urbana de La Ex, en el centro comercial Gran Turia (2025), con 25 personas.'] },
      ],
    },
  ],
  en: [
    {
      clave: 'marcas',
      slug: 'brands',
      cuando: "When your business works but your image doesn't show it.",
      nombre: 'Brands',
      titulo: 'Brand identity and art direction',
      descripcion: 'Visual identity, rebranding, art direction, editorial design and websites for businesses that want to be recognised at first sight.',
      h1: 'Brands.',
      entradilla: 'Visual identity and art direction so your brand is recognised before anyone reads the name.',
      puerta: true,
      intro: 'Visual identity and art direction so your brand is recognised before anyone reads the name.',
      lista: ['Visual identity: logo, system and tone', 'Rebranding', 'Art direction for campaigns', 'Editorial and packaging design', 'Websites and online stores'],
      secciones: [
        { titulo: 'What I do', lista: ['Full visual identity: logo, graphic system, colour, type and tone.', 'Rebranding.', 'Art direction for campaigns and launches.', 'Editorial design: posters, programmes, catalogues, covers and packaging.', 'Web design and development, landing pages and online stores.'] },
        { titulo: 'Who it’s for', lista: ["Tourism and destinations.", "Wineries and wine tourism.", "Events, festivals and fairs.", "Fashion and clothing brands.", "And any business whose product is already great but whose image isn’t yet."] },
      ],
    },
    {
      clave: 'contenido',
      slug: 'content',
      cuando: 'When you need someone to plan, film and post your social media.',
      nombre: 'Content',
      titulo: 'Content creation for Instagram and TikTok',
      descripcion: 'Strategy, scripts and hooks, filming, motion graphics and UGC content for brands. Reels watched by people who do not follow you yet.',
      h1: 'Content.',
      entradilla: 'Short video people watch to the end. Strategy, scripts, filming and editing for Instagram and TikTok.',
      puerta: true,
      intro: 'Short video people watch to the end. Strategy, scripts, filming and editing for Instagram and TikTok.',
      lista: ['Video and reel editing', 'Instagram and TikTok strategy', 'Scripts and hooks', 'Motion graphics and kinetic type', 'UGC content and event coverage'],
      secciones: [
        { titulo: 'What I do', lista: ['Instagram and TikTok strategy.', 'Scripts and hooks for reels.', 'Short video filming and editing.', 'Motion graphics and kinetic type.', 'UGC content for brands.', 'Event coverage on social media.', 'Team training and AI content automation.'] },
        { titulo: 'Who it’s for', lista: ["Destinations and tourism.", "Festivals, fairs and events.", "Fashion brands.", "Any business with plenty to say and little time to say it.", "Teams who want to learn to do it themselves."] },
      ],
    },
    {
      clave: 'video',
      slug: 'video-editing',
      nombre: 'Video editing',
      titulo: 'Video and reel editing',
      descripcion: 'Short video editing for brands and businesses: reels, TikToks, subtitles, motion graphics and events. You film and I edit, or I do it all.',
      h1: 'Video editing.',
      entradilla: 'For brands and businesses that film but have no time to edit. Send me your footage or I film it.',
      puerta: true,
      cuando: 'When the footage is shot and you just need it edited well.',
      intro: 'You film, I edit. Reels, TikToks, events and aftermovies ready to post.',
      lista: ['Reel and TikTok editing', 'Subtitles and kinetic type', 'Motion graphics', 'Event aftermovies', '9:16, 1:1 and 16:9 versions'],
      secciones: [
        { titulo: 'What I do', lista: ['Reel and TikTok editing.', 'Subtitles and kinetic type.', 'Motion graphics.', 'Event and launch videos.', 'Format adaptation: 9:16, 1:1 and 16:9.'] },
        { titulo: 'Who it’s for', lista: ["Brands and businesses that film but have no time to edit.", "Events, festivals and launches.", "Tourism and fashion.", "And any project that lives on social media."] },
        { titulo: 'How it works', lista: ['You send me the footage.', 'I edit, add titles and subtitles.', 'You review it and post it.'] },
      ],
    },
    {
      clave: 'objetos',
      slug: 'objects',
      cuando: 'When you want something physical or digital people remember and share.',
      nombre: 'Objects',
      titulo: 'Custom tech objects and creative electronics',
      descripcion: 'I design and make objects that light up: accessories with screens, interactive merch, prototypes and micro apps built with AI.',
      h1: 'Objects.',
      entradilla: 'Things that light up, that you wear or that live on your phone. I design, code and build them myself.',
      puerta: true,
      intro: 'Things that light up, that you wear or that live on your phone. I design, code and build them myself.',
      lista: ['Custom tech objects', 'Creative electronics prototyping', 'Interactive branded merch', 'Handmade limited editions', 'Apps built with AI'],
      secciones: [
        { titulo: 'What I do', lista: ['Custom tech objects, like my hair clip with a screen you control from your phone.', 'Creative electronics prototyping.', 'Interactive merch and branded objects.', 'Handmade limited editions, including upcycling with KIMBAO 999.', 'Micro apps and custom tools built with AI.'] },
        { titulo: 'Who it’s for', lista: ["Brands that want an object people talk about.", "Events looking for something other than the usual merch.", "Businesses that need a small tool made to measure."] },
      ],
    },
    {
      clave: 'consultoria',
      slug: 'consulting',
      nombre: 'Consulting',
      titulo: 'Brand and social media consulting',
      descripcion: 'Audits, monthly support and brand, content and web packages for wineries, rural tourism and local businesses.',
      h1: 'Consulting.',
      entradilla: 'For businesses with no in-house team that want someone with judgement to sort out their brand and social media.',
      puerta: true,
      cuando: "When you don't know where to start or need someone every month.",
      intro: 'I sort out your brand and social media and tell you what to do first.',
      lista: ['Brand and social media audit', 'Written action plan', 'Monthly support', 'Brand, content and web packages'],
      secciones: [
        { titulo: 'Who it’s for', lista: ["Businesses without an in-house communication team.", "Wineries, rural tourism and hospitality.", "Events and shops.", "In the Utiel-Requena area, across the Valencia region and remotely."] },
        { titulo: 'Brand and social media audit', parrafos: ['I review what you have, tell you what to drop and leave you a written action plan.'] },
        { titulo: 'One-off project', parrafos: ['An identity, a website or a campaign. It has a start, an end and a delivery date.'] },
        { titulo: 'Monthly support', parrafos: ['Design and content every month for wineries, rural tourism and hospitality.'] },
        { titulo: 'Brand + content + web package', parrafos: ['Everything together at a fixed price.'] },
      ],
    },
    {
      clave: 'formacion',
      slug: 'training',
      nombre: 'Training',
      titulo: 'AI, social media and brand training for teams',
      descripcion: 'Hands-on training in AI, social media, brand identity and event communication for tourism, fashion, events and retail teams.',
      h1: 'Training.',
      entradilla: 'Hands-on training so teams and brands communicate better. I tailor it to each sector: tourism, fashion, events, retail…',
      puerta: true,
      cuando: 'When your team wants to learn to do it themselves.',
      intro: 'Hands-on training so teams and brands communicate better, tailored to each sector.',
      lista: ['AI to communicate better', 'Social media', 'Brand identity', 'Event communication', 'Creativity + technology'],
      secciones: [
        {
          titulo: 'Training courses',
          lista: [
            '<strong>AI to communicate better:</strong> using AI for content, campaigns and customer service without losing the brand voice.',
            '<strong>Social media:</strong> strategy, phone-shot content, reels and the metrics that really matter.',
            '<strong>Brand identity:</strong> beyond the logo, building a coherent visual system and applying it at every touchpoint.',
            '<strong>Event communication:</strong> before, during and after. Posters, live coverage and how to reuse the content.',
            '<strong>Creativity + technology:</strong> digital tools, micro apps and AI applied to creative projects.',
          ],
        },
        { titulo: 'Who it’s for', lista: ["Tourism and destinations.", "Fashion.", "Events.", "Retail.", "And any team that wants more independence in its communication."] },
        { titulo: 'Formats', lista: ['One-session hands-on workshop.', 'Multi-session course for teams.', 'In person in the Valencia region or online.'] },
      ],
    },
  ],
};

/** Los servicios de la home y del menú */
export const puertas = (lang: Idioma) => SERVICIOS[lang].filter((s) => s.puerta);

/** Direcciones antiguas de servicios → nueva (para no romper enlaces ni Google) */
export const ANTIGUOS: Record<Idioma, Record<string, string>> = {
  es: { talleres: 'formacion', 'branding-etiquetas-bodegas': 'marcas', 'redes-sociales-bodegas-enoturismo': 'contenido', 'publicidad-seo-visibilidad-ia': 'consultoria' },
  en: { workshops: 'training', 'winery-branding-wine-labels': 'brands', 'social-media-wineries-wine-tourism': 'content', 'advertising-seo-ai-visibility': 'consulting' },
};

export const TEXTOS_SERVICIO = {
  es: { etiqueta: 'Servicios', otros: 'Otros servicios' },
  en: { etiqueta: 'Services', otros: 'Other services' },
} as const;
