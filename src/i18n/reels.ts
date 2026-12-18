/**
 * REELS DE LA HOME («Lo que ya circula») Y VÍDEOS EN BUCLE
 * ---------------------------------------------------------
 * Para que un reel se reproduzca solo en la web, sube el vídeo a
 *   src/assets/reels/<clave>.mp4   (y si quieres, una portada <clave>.jpg)
 * con el mismo nombre que «clave». Se reproduce en bucle y sin sonido.
 * Si no hay vídeo, sale una tarjeta con enlace al reel de Instagram.
 */
import type { Idioma } from './rutas';

export interface Reel {
  clave: string;
  url: string;
  /** Cifra grande (views, personas…). Si no hay, sale «titulo» */
  cifra?: string;
  titulo?: string;
  /** Cuenta de Instagram donde está publicado (por defecto @yaizakimbao) */
  cuenta?: string;
  unidad: Record<Idioma, string>;
  prueba: Record<Idioma, string>;
  tema: Record<Idioma, string>;
  alt: Record<Idioma, string>;
}

export const REELS: Reel[] = [
  {
    clave: 'pinza-tamagotchi',
    url: 'https://www.instagram.com/reel/DghVVprMjuP/',
    cifra: '16.253',
    unidad: { es: 'views', en: 'views' },
    prueba: { es: 'Contenido que la gente comparte sin que se lo pidas.', en: 'Content people share without being asked.' },
    tema: { es: 'Objetos', en: 'Objects' },
    alt: { es: 'Reel de una pinza del pelo con pantalla hecha a mano', en: 'Reel of a handmade hair clip with a screen' },
  },
  {
    clave: 'dia-30',
    url: 'https://www.instagram.com/reel/Dg-b9q5MXby/',
    cifra: '3.434',
    unidad: { es: 'views en 24 h', en: 'views in 24 h' },
    prueba: { es: 'El 80,4 % no me seguía. Llega más allá de tu burbuja.', en: '80.4% did not follow me. It reaches beyond your bubble.' },
    tema: { es: 'Edición', en: 'Editing' },
    alt: { es: 'Reel en formato cartoon con edición y tipografía cinética', en: 'Cartoon-style reel with editing and kinetic type' },
  },
  {
    clave: 'tengo-demasiado-tiempo',
    url: 'https://www.instagram.com/reel/DgspObcsvNt/',
    cifra: '4.044',
    unidad: { es: 'views', en: 'views' },
    prueba: { es: 'Guion, humor y un personaje propio.', en: 'Script, humour and a character of my own.' },
    tema: { es: 'Guion', en: 'Script' },
    alt: { es: 'Reel con guion y personaje propio', en: 'Scripted reel with an original character' },
  },
  {
    clave: 'taller-la-ex',
    url: 'https://www.instagram.com/reel/DSUxuoWDAgQ/',
    cifra: '25',
    unidad: { es: 'personas', en: 'people' },
    prueba: { es: 'Workshop en la Feria Urbana de La Ex, Gran Turia, 2025.', en: 'Workshop at the Feria Urbana de La Ex, Gran Turia, 2025.' },
    tema: { es: 'Talleres', en: 'Workshops' },
    alt: { es: 'Taller de upcycling en la Feria Urbana de La Ex, Valencia', en: 'Upcycling workshop at the Feria Urbana de La Ex, Valencia' },
  },
  {
    clave: 'tierra-bobal-fest-1',
    url: 'https://www.instagram.com/tierrabobal/reel/DZpXqqBM9Ci/',
    titulo: 'Tierra Bobal Fest',
    cuenta: '@tierrabobal',
    unidad: { es: 'evento', en: 'event' },
    prueba: { es: 'Reel del festival para la cuenta de Tierra Bobal.', en: 'Festival reel for the Tierra Bobal account.' },
    tema: { es: 'Eventos', en: 'Events' },
    alt: { es: 'Reel del Tierra Bobal Fest en Utiel-Requena', en: 'Tierra Bobal Fest reel, Utiel-Requena' },
  },
  {
    clave: 'tierra-bobal-fest-2',
    url: 'https://www.instagram.com/tierrabobal/reel/DZ7ddKXMYZ1/',
    titulo: 'Tierra Bobal Fest',
    cuenta: '@tierrabobal',
    unidad: { es: 'evento', en: 'event' },
    prueba: { es: 'Otro reel del festival, desde dentro.', en: 'Another festival reel, from the inside.' },
    tema: { es: 'Eventos', en: 'Events' },
    alt: { es: 'Segundo reel del Tierra Bobal Fest', en: 'Second Tierra Bobal Fest reel' },
  },
];

/** Reels que acompañan a casos o fichas (se usan como vídeo en bucle si subes el archivo) */
export const REELS_CASOS: Record<string, string> = {
  'tinaja-roja': 'https://www.instagram.com/reel/DgXsKpcM2yP/',
  'pinza-pantalla': 'https://www.instagram.com/reel/Dg22gI3oOpe/',
  kloset: 'https://www.instagram.com/reel/DgS5Pyfsbw2/',
};
