import type { Idioma } from '../i18n/ui';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Antepone la subcarpeta del sitio, si la hay. `camino` parte con "/". */
export const ruta = (camino: string) => `${base}${camino}`;

export const rutaInicio = (idioma: Idioma) => ruta(idioma === 'es' ? '/' : '/en/');

export const rutaProyecto = (idioma: Idioma, slug: string) =>
  ruta(idioma === 'es' ? `/proyectos/${slug}/` : `/en/projects/${slug}/`);
