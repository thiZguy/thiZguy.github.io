import { getCollection, type CollectionEntry } from 'astro:content';
import type { Idioma } from '../i18n/ui';

export type Proyecto = { slug: string; entrada: CollectionEntry<'projects'> };

/** Proyectos en orden. Si falta la traducción, usa el español y avisa en el build. */
export async function proyectos(idioma: Idioma): Promise<Proyecto[]> {
  const todos = await getCollection('projects');
  const porId = new Map(todos.map((p) => [p.id, p]));

  return todos
    .filter((p) => p.id.startsWith('es/'))
    .map((es) => {
      const slug = es.id.slice('es/'.length);
      const traducido = porId.get(`${idioma}/${slug}`);
      if (!traducido) console.warn(`[i18n] Falta src/content/projects/${idioma}/${slug}.md`);
      return { slug, entrada: traducido ?? es };
    })
    .sort(({ entrada: { data: a } }, { entrada: { data: b } }) =>
      // 'ia' va antes que 'apps'.
      b.categoria.localeCompare(a.categoria) || a.orden - b.orden,
    );
}
