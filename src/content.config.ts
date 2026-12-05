import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// El cuerpo del Markdown es la parte "Cómo lo resolví".
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '{es,en}/*.md' }),
  schema: z.object({
    titulo: z.string(),
    categoria: z.enum(['ia', 'apps']),
    orden: z.number(),
    resumen: z.string(),
    contexto: z.string(),
    problema: z.string(),
    hice: z.string(),
    tecnologias: z.array(z.string()).min(1),
    enlaces: z.array(z.object({ texto: z.string(), url: z.url() })),
    // Qué muestra public/media/<slug>.mp4. Sin este campo no hay video.
    video: z.string().optional(),
    // Imágenes en public/media/<slug>/, en el orden en que se muestran.
    imagenes: z.array(z.object({ archivo: z.string(), ancho: z.number(), alto: z.number(), texto: z.string(), alt: z.string() })).default([]),
    nota: z.string().optional(),
  }),
});

export const collections = { projects };
