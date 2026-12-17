/**
 * TEXTOS DE LA HOME (estudio 2027)
 * Cambia aquí cualquier frase de la portada. Las puertas salen de servicios.ts
 * y los reels de reels.ts.
 */
import type { Idioma } from './rutas';

export const INICIO = {
  es: {
    titulo: 'Estudio de marcas, contenido y objetos tech',
    descripcion:
      'Estudio creativo en Valencia: identidad visual, edición de vídeo y reels, contenido para Instagram y TikTok, diseño web y objetos tech hechos a mano.',
    hero: {
      titular: 'Marcas, contenido y objetos tech.',
      sub: 'Estudio creativo de Yaiza Kimbao. Diseño identidades, edito vídeos que se ven hasta el final y fabrico cosas que se encienden. La IA produce; el criterio lo pongo yo.',
      verTrabajos: 'Ver trabajos',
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
    titulo: 'Brands, content and tech objects studio',
    descripcion:
      'Creative studio in Valencia, Spain: visual identity, video and reel editing, Instagram and TikTok content, web design and handmade tech objects.',
    hero: {
      titular: 'Brands, content and tech objects.',
      sub: 'Creative studio by Yaiza Kimbao. I design identities, edit videos people watch to the end and build things that light up. AI does the production; the judgement is mine.',
      verTrabajos: 'See work',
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
