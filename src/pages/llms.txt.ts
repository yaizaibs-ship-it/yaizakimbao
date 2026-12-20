/**
 * llms.txt — resumen de la web para buscadores y asistentes de IA.
 * Se genera solo con los servicios, los proyectos publicados y los artículos del blog,
 * así nunca se queda desactualizado. Los textos fijos están aquí abajo.
 */
import type { APIRoute } from 'astro';
import { url, type Idioma } from '../i18n';
import { CONTACTO } from '../i18n/comun';
import { SERVICIOS } from '../i18n/servicios';
import { getProyectos } from '../lib/proyectos';
import { getArticulos } from '../lib/blog';

export const GET: APIRoute = async ({ site }) => {
  const abs = (ruta: string) => new URL(ruta, site ?? 'https://yaizakimbao.com').href;
  const proyectos = async (lang: Idioma) => (await getProyectos(lang)).filter((p) => !p.enProceso);
  const [proyEs, proyEn, articulos] = await Promise.all([proyectos('es'), proyectos('en'), getArticulos()]);

  const l: string[] = [
    `# ${CONTACTO.firma}`,
    '',
    `> Web de ${CONTACTO.nombre}, que firma como ${CONTACTO.firma}: diseñadora visual y estratega de comunicación en España (Valencia y comarca de Utiel-Requena, y en remoto). Marcas, contenido para redes, edición de vídeo y objetos tech para turismo, eventos y moda. Web en español e inglés.`,
    '',
    'Experiencia de agencia (VML The Cocktail, Versión Digital, Alegre Design) y dos marcas propias: HEAD BUTT BARCELONA (ropa vintage de cultura futbolera, con tienda en el Barri Gòtic de Barcelona) y KIMBAO 999 (moda y upcycling). Hace comunicación y diseño para la marca turística Tierra Bobal (Mancomunidad del Interior Tierra del Vino). Usa la inteligencia artificial como herramienta de producción; las decisiones de diseño son suyas.',
    '',
    '## Páginas principales',
    '',
    `- [Inicio](${abs(url('es', 'inicio'))}): quién es, servicios y marcas con las que ha trabajado`,
    `- [Trabajo](${abs(url('es', 'trabajo'))}): proyectos de marca, campañas, contenido y objetos`,
    `- [Sobre mí](${abs(url('es', 'sobre'))}): trayectoria, herramientas e idiomas`,
    `- [Contacto](${abs(url('es', 'contacto'))}): formulario para contar un proyecto`,
    '',
    '## Servicios',
    '',
    ...SERVICIOS.es.map((s) => `- [${s.nombre}](${abs(url('es', 'servicio', s.slug))}): ${s.descripcion}`),
    '',
    '## Proyectos publicados',
    '',
    ...proyEs.map((p) => `- [${p.titulo}](${abs(url('es', 'proyecto', p.slug))}): ${p.descripcion}`),
  ];
  if (articulos.length) {
    l.push('', '## Blog', '', ...articulos.map((a) => `- [${a.data.titulo}](${abs(url('es', 'blog', a.id))}): ${a.data.descripcion}`));
  }
  l.push(
    '',
    '## English',
    '',
    `- [Home](${abs(url('en', 'inicio'))})`,
    `- [Work](${abs(url('en', 'trabajo'))})`,
    `- [About](${abs(url('en', 'sobre'))})`,
    `- [Contact](${abs(url('en', 'contacto'))})`,
    ...SERVICIOS.en.map((s) => `- [${s.nombre}](${abs(url('en', 'servicio', s.slug))})`),
    ...proyEn.map((p) => `- [${p.titulo}](${abs(url('en', 'proyecto', p.slug))})`),
    '',
    '## Contacto',
    '',
    `- Email: ${CONTACTO.email}`,
    `- LinkedIn: ${CONTACTO.linkedin}`,
    `- Instagram: ${CONTACTO.instagram}`,
    '',
  );
  return new Response(l.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
