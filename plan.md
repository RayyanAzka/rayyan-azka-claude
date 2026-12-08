# Plan: web portfolio
Sumber: [spec.md](spec.md). Status: disetujui 8 Des 2026. Kalau implementasi menyimpang, perbarui file ini di commit yang sama.

## Prasyarat (manual oleh Rayyan, karena di luar repo)
- P1. Ganti nama repo menjadi `RayyanAzka.github.io` (Settings > General). Pastikan nama itu belum dipakai repo lain. Bukti: `https://github.com/RayyanAzka/RayyanAzka.github.io` terbuka.
- P2. Settings > Pages > Source: GitHub Actions. Bukti: tangkapan layar setelan.
- P3. Buat empat issue: #A fondasi + deploy, #B halaman utama + tema + struktur bahasa, #C How I built this, #D teks Inggris. Bukti: empat nomor issue.

## Langkah (satu branch + PR per issue; Rayyan yang merge)

### Issue A: fondasi + deploy (prioritas: situs hidup dulu)
1. Scaffold Astro minimal. File: `package.json`, `package-lock.json`, `astro.config.mjs` (`site: https://rayyanazka.github.io`, tanpa `base`), `tsconfig.json`, `src/pages/index.astro` (placeholder), `.gitignore`. Bukti: `npm run build` exit 0, `dist/index.html` ada.
2. Workflow deploy `.github/workflows/deploy.yml`: `withastro/action` + `actions/deploy-pages`, trigger push ke `main` + `workflow_dispatch`. Bukti: setelah merge, run Actions hijau dan URL live menampilkan placeholder.

### Issue B: halaman utama + tema + struktur bahasa
3. Layout, gaya, dan tema: `src/layouts/Base.astro` (`lang` dari bahasa halaman, viewport, header, footer, skrip tema inline di `<head>`), `src/components/ThemeToggle.astro`, `src/styles/global.css` (mobile-first, variabel warna untuk terang dan gelap). Bukti: build exit 0; Playwright di 375 px, tema terang dan gelap: `scrollWidth <= innerWidth`; klik tombol tema lalu reload, tema bertahan.
4. Struktur bahasa: i18n Astro (`defaultLocale` `id` tanpa prefix, `en` di `/en/`; opsi persisnya dicek di docs versi terpasang), flag `showEnglish` di konfigurasi situs, `src/components/LangSwitch.astro`. Label UI per bahasa di `src/content/ui/id.json` dan `src/content/ui/en.json`. Bukti: dengan `showEnglish=false`, `dist/en/` tidak ada dan tombol bahasa tidak muncul. Dengan `true` (dicoba sekali), `dist/en/index.html` ada dan memuat `lang="en"`.
5. Konten dan skema: `src/content.config.ts` (lokasi dicek di docs Astro versi terpasang). Folder per bahasa: `src/content/id/profil.md`, `src/content/id/proyek/inventaris.md`, `src/content/id/proyek/situs-ini.md`. URL kontak wajib di skema, link repo Inventaris opsional. Bukti: build exit 0; build gagal jika URL kontak dikosongkan (dicoba sekali, lalu dikembalikan).
6. Halaman utama `src/pages/index.astro` dan `src/pages/en/index.astro`. Keduanya memakai komponen yang sama dan hanya berbeda bahasa konten. Bukti: `dist/index.html` memuat kedua judul proyek dan `mailto:`, serta tidak memuat `tel:`.

### Issue C: How I built this + cek akhir
7. `src/content/id/how-i-built-this.md`, `src/pages/how-i-built-this.astro`, `src/pages/en/how-i-built-this.astro`. Link artefak memakai URL GitHub absolut ke `main`. Bukti: build exit 0; halaman memuat 4 nama plugin dan 3 nama model.
8. Cek akhir: skrip sekali jalan (tidak di-commit) yang mengambil semua `href` dari `dist/` lalu memeriksa dengan `curl`; screenshot 375 px semua halaman di kedua tema; grep `dist/` untuk `tel:`, `<script src="http`, `TODO`. Bukti: output ditempel di PR.
9. Setelah merge: buka URL live di HP. Bukti: halaman ID tampil, tombol tema berfungsi, workflow hijau.

### Issue D: teks Inggris (boleh setelah 10 Des)
10. Terjemahan `src/content/en/` (profil, dua proyek, how-i-built-this) dan `src/content/ui/en.json` lengkap, lalu `showEnglish=true`. Bukti: build exit 0; `dist/en/index.html` dan `dist/en/how-i-built-this/index.html` ada; tombol bahasa di tiap halaman membuka pasangannya; cek link dan screenshot langkah 8 diulang untuk `/en/`.

## Urutan dan jadwal
- 8 Des: P1-P3, langkah 1-2 (situs placeholder live).
- 9 Des: langkah 3-6.
- 10 Des pagi: langkah 7-9.
- Setelah itu: langkah 10.
- Kalau terlambat: yang live lebih penting daripada yang lengkap. Yang dikorbankan lebih dulu: teks Inggris, lalu tombol tema (situs tetap mengikuti tema sistem lewat CSS), lalu How I built this.

## Risiko
- **Ganti nama repo**: GitHub mengalihkan URL lama untuk git, tapi akses sesi Claude Code bisa terikat ke nama lama dan perlu ditambahkan ulang. Nama `RayyanAzka.github.io` mungkin sudah dipakai. Lakukan P1 sebelum langkah 1.
- **Link artefak 404**: link PR hanya ada setelah PR dibuat, dan file bisa berpindah. Link PR ditambahkan di langkah 7 setelah PR A dan B ada; langkah 8 memeriksa semua link.
- **Branch**: CLAUDE.md meminta satu branch per issue, tapi sesi Claude saat ini hanya boleh push ke branch `claude/...` yang ditentukan. Branch lain butuh izin eksplisit, atau semua issue dikerjakan berurutan di satu branch dengan satu PR per issue.
- **Email publik**: mailto bisa diambil bot spam. Ini keputusan Rayyan; alamat diisi Rayyan sendiri.
- **Fakta Astro**: versi, opsi i18n, dan lokasi config content collections dicek di docs saat scaffold, bukan dari ingatan.
- **Tenggat 2 hari**: lihat urutan pengorbanan di jadwal. Dwibahasa dan tema menambah kerja di langkah 3-4.
- **Kedipan tema**: kalau skrip tema dimuat setelah CSS, halaman sempat tampil dengan tema yang salah. Mitigasi: skrip inline di `<head>` sebelum stylesheet, dicek lewat screenshot setelah reload.
- **Terjemahan tidak sinkron**: teks ID berubah tapi EN tidak ikut diperbarui. Mitigasi: kedua bahasa memakai skema koleksi yang sama, jadi build gagal kalau ada field EN yang kurang.

## Di luar plan
Repo Inventaris, README situs, domain kustom.
