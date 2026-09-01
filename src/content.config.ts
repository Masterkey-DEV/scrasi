import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Cada carpeta en src/content/productos/<slug>/ contiene:
//   producto.json (datos del producto) + las imágenes del anuncio.
const productos = defineCollection({
  loader: glob({ pattern: '**/producto.json', base: './src/content/productos' }),
  schema: z.object({
    slug: z.string().optional(),
    titulo: z.string(),
    precio: z
      .object({
        original: z.number().default(0),
        moneda: z.string().default('COP'),
        trm: z.number().nullable().optional(),
        baseCOP: z.number().default(0),
        comisionCambioPct: z.number().default(0),
        comisionCambioCOP: z.number().default(0),
        comisionesEbayPct: z.number().default(0),
        comisionesEbayCOP: z.number().default(0),
        envio: z.number().default(0),
        subtotal: z.number().default(0),
        gananciaPct: z.number().default(0),
        final: z.number().default(0)
      })
      .default({}),
    imagenes: z.array(z.string()).default([]),
    descripcion: z.string().default(''),
    caracteristicas: z.array(z.string()).default([]),
    especificaciones: z.record(z.string()).default({}),
    urlOriginal: z.string().default(''),
    itemId: z.string().default(''),
    exportado: z.string().default('')
  })
});

export const collections = { productos };
