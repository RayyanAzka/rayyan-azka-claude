import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Satu skema per jenis konten, dipakai untuk kedua bahasa: field Inggris yang kurang membuat build gagal.
const profilSchema = z.object({
  nama: z.string(),
  jabatan: z.string(),
  github: z.url(),
  linkedin: z.url(),
});

const proyekSchema = z.object({
  judul: z.string(),
  status: z.string(),
  urutan: z.number(),
  ringkasan: z.string(),
  repo: z.url().optional(),
  halaman: z.string().optional(),
});

const howIBuiltThisSchema = z.object({
  judul: z.string(),
  deskripsi: z.string(),
});

const profil = defineCollection({
  loader: glob({ pattern: "profil.md", base: "./src/content/id" }),
  schema: profilSchema,
});

const proyek = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/id/proyek" }),
  schema: proyekSchema,
});

const howIBuiltThis = defineCollection({
  loader: glob({ pattern: "how-i-built-this.md", base: "./src/content/id" }),
  schema: howIBuiltThisSchema,
});

const profilEn = defineCollection({
  loader: glob({ pattern: "profil.md", base: "./src/content/en" }),
  schema: profilSchema,
});

const proyekEn = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/en/proyek" }),
  schema: proyekSchema,
});

const howIBuiltThisEn = defineCollection({
  loader: glob({ pattern: "how-i-built-this.md", base: "./src/content/en" }),
  schema: howIBuiltThisSchema,
});

export const collections = {
  profil,
  proyek,
  howIBuiltThis,
  profilEn,
  proyekEn,
  howIBuiltThisEn,
};
