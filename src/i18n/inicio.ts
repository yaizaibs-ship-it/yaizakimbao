/**
 * TEXTOS DE LA HOME (estudio 2027)
 * Cambia aquí cualquier frase de la portada. Las puertas salen de servicios.ts
 * y los reels de reels.ts.
 */
import type { Idioma } from './rutas';

export const INICIO = {
  es: {
    titulo: 'Estudio creativo para turismo, eventos y moda',
    descripcion:
      'Estudio creativo en Valencia para turismo, eventos y moda: identidad visual, edición de vídeo y reels, contenido para Instagram y TikTok y objetos tech.',
    hero: {
      titular: 'Marcas, contenido y objetos tech.',
      sub: 'Estudio creativo de Yaiza Kimbao para turismo, eventos y moda. Diseño identidades, edito vídeos que se ven hasta el final y fabrico cosas que se encienden. La IA produce; el criterio lo pongo yo.',
      verTrabajos: 'Ver trabajos',
    },
    sectores: {
      titulo: 'Turismo, eventos y moda.',
      sub: 'Donde más rodaje tengo y donde mejor sé qué funciona.',
      lista: [
        ['Turismo.', 'Destinos, bodegas y turismo rural que necesitan verse tan bien como se viven.', 'Tierra Bobal · Mancomunidad Tierra del Vino · Creaturisme'],
        ['Eventos.', 'Imagen, cartelería y cobertura en redes para que el evento se vea antes, durante y después.', 'Día de Tierra Bobal · Tierra Bobal Fest · Feria Urbana de La Ex'],
        ['Moda.', 'Marcas de ropa, upcycling y ediciones limitadas con identidad propia.', 'KIMBAO 999 · HEAD BUTT BARCELONA'],
      ],
    },
    trabajos: {
      titulo: 'Trabajos.',
      sub: 'Los que tienen proceso que contar. El resto vive en Instagram, que para eso existe.',
    },
    circula: {
      titulo: 'Lo que ya circula.',
      sub: 'Reels con números de verdad. Datos de Instagram, diciembre de 2026.',
      ver: 'Ver en Instagram',
    },
    formas: {
      titulo: 'Cuatro maneras de contratarme.',
      lista: [
        ['Auditoría de marca y redes.', 'Reviso lo que tienes, te digo qué sobra y te dejo un plan de acción por escrito.'],
        ['Proyecto cerrado.', 'Una identidad, una web o una campaña. Tiene principio, final y fecha de entrega.'],
        ['Acompañamiento mensual.', 'Diseño y contenido cada mes para negocios sin equipo propio: bodegas, turismo rural y hostelería.'],
        ['Pack marca + contenido + web.', 'Todo junto y con precio cerrado, para negocios de la comarca que quieren empezar bien desde el primer día.'],
      ],
      enlace: 'Ver consultoría',
    },
  },
  en: {
    titulo: 'Creative studio for tourism, events and fashion',
    descripcion:
      'Creative studio in Valencia, Spain, for tourism, events and fashion: visual identity, video and reel editing, Instagram and TikTok content and tech objects.',
    hero: {
      titular: 'Brands, content and tech objects.',
      sub: 'Creative studio by Yaiza Kimbao for tourism, events and fashion. I design identities, edit videos people watch to the end and build things that light up. AI does the production; the judgement is mine.',
      verTrabajos: 'See work',
    },
    sectores: {
      titulo: 'Tourism, events and fashion.',
      sub: 'Where I have the most experience and know what works.',
      lista: [
        ['Tourism.', 'Destinations, wineries and rural tourism that need to look as good as they feel.', 'Tierra Bobal · Mancomunidad Tierra del Vino · Creaturisme'],
        ['Events.', 'Identity, posters and social coverage so the event is seen before, during and after.', 'Día de Tierra Bobal · Tierra Bobal Fest · Feria Urbana de La Ex'],
        ['Fashion.', 'Clothing brands, upcycling and limited editions with a style of their own.', 'KIMBAO 999 · HEAD BUTT BARCELONA'],
      ],
    },
    trabajos: {
      titulo: 'Work.',
      sub: 'The projects with a process worth telling. The rest lives on Instagram.',
    },
    circula: {
      titulo: 'Already out there.',
      sub: 'Reels with real numbers. Instagram data, December 2026.',
      ver: 'See on Instagram',
    },
    formas: {
      titulo: 'Four ways to hire me.',
      lista: [
        ['Brand and social media audit.', 'I review what you have, tell you what to drop and leave you a written action plan.'],
        ['One-off project.', 'An identity, a website or a campaign. It has a start, an end and a delivery date.'],
        ['Monthly support.', 'Design and content every month for businesses with no in-house team.'],
        ['Brand + content + web package.', 'Everything together at a fixed price.'],
      ],
      enlace: 'See consulting',
    },
  },
} satisfies Record<Idioma, unknown>;
