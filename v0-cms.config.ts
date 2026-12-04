import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    products: defineCollection({
      label: 'Products',
      schema: defaultSchema.extend({
        origin: z.string().default('Nile Delta, Egypt'),
        season: z.string().optional(),
        featured: z.boolean().default(false),
        image: fields.image().optional(),
      }),
    }),
  },
})
