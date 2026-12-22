import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryIds } from './data/categories';
import { seriesIds } from './data/series';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(categoryIds),
    // 放進哪個文章資料夾（可不填），id 寫在 src/data/series.ts
    series: z.enum(seriesIds).optional(),
    description: z.string().optional(),
    // 封面圖（可不填），圖放 public/images/blog/，這裡寫 /images/blog/檔名。首頁的最新文章會用到
    cover: z.string().startsWith('/').optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
