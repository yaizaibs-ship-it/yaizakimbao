/** Artículos del blog publicados (sin borradores), del más nuevo al más antiguo */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Articulo = CollectionEntry<'blog'>;

export async function getArticulos(): Promise<Articulo[]> {
  const todos = await getCollection('blog', (a) => !a.data.borrador);
  return todos.sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
}

/** Minutos de lectura aproximados (200 palabras por minuto) */
export function minutosLectura(texto: string | undefined): number {
  const palabras = (texto ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palabras / 200));
}

export function fechaLarga(fecha: Date): string {
  return fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
