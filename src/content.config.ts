import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const profil = defineCollection({
  loader: glob({ pattern: "profil.md", base: "./src/content/id" }),
  schema: z.object({
    nama: z.string(),
    jabatan: z.string(),
    github: z.url(),
    linkedin: z.url(),
  }),
});

const proyek = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/id/proyek" }),
  schema: z.object({
    judul: z.string(),
    status: z.string(),
    urutan: z.number(),
    ringkasan: z.string(),
    repo: z.url().optional(),
    halaman: z.string().optional(),
  }),
});

const howIBuiltThis = defineCollection({
  loader: glob({ pattern: "how-i-built-this.md", base: "./src/content/id" }),
  schema: z.object({
    judul: z.string(),
    deskripsi: z.string(),
  }),
});

export const collections = { profil, proyek, howIBuiltThis };
