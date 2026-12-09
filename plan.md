# Plan: web portfolio
Sumber: [spec.md](spec.md). Status: disetujui 8 Des 2026, diperbarui 9 Des 2026 (nama repo menjadi `rayyan-azka-claude`, nomor issue). Kalau implementasi menyimpang, perbarui file ini di commit yang sama.

## Prasyarat
- P1 (manual oleh Rayyan). Settings > Pages > Source: GitHub Actions. Bukti: tangkapan layar setelan.
- P2 (selesai 9 Des). Issue dibuat: spec+plan = #1, A = #2, B = #3, C = #4, D = #5.

## Langkah (satu branch + PR per issue; Rayyan yang merge)
Situs memakai base path `/rayyan-azka-claude`. Semua link internal dibangun dari `import.meta.env.BASE_URL`, tidak di-hardcode.

### Issue #2 (A): fondasi + deploy (prioritas: situs hidup dulu)
1. Scaffold Astro minimal. File: `package.json`, `package-lock.json`, `astro.config.mjs` (`site: https://rayyanazka.github.io`, `base: '/rayyan-azka-claude'`), `tsconfig.json`, `src/pages/index.astro` (placeholder), `src/content/sementara.json` (teks placeholder, supaya teks tetap di `src/content/`; dihapus di #3, sudah dihapus di langkah 6), `.gitignore`. Terpasang: Astro 7.4.14 (butuh Node >= 22.23.4). Bukti: `npm run build` exit 0, `dist/index.html` ada.
2. Workflow deploy `.github/workflows/deploy.yml`: `withastro/action` + `actions/deploy-pages`, trigger push ke `main` + `workflow_dispatch`. Bukti: setelah merge, run Actions hijau dan `https://rayyanazka.github.io/rayyan-azka-claude/` menampilkan placeholder.

### Issue #3 (B): halaman utama + tema + struktur bahasa
3. Layout, gaya, dan tema: `src/layouts/Base.astro` (`lang` dari bahasa halaman, viewport, header, footer, skrip tema inline di `<head>`), `src/components/ThemeToggle.astro`, `src/styles/global.css` (mobile-first, variabel warna untuk terang dan gelap). Link navigasi memakai `BASE_URL`. Bukti: build exit 0; Playwright di 375 px, tema terang dan gelap: `scrollWidth <= innerWidth`; klik tombol tema lalu reload, tema bertahan.
4. Struktur bahasa: i18n Astro (`defaultLocale` `id` tanpa prefix, `en` di `/en/`; opsi persisnya dicek di docs versi terpasang), flag `showEnglish` di `src/site.config.ts`, `src/components/LangSwitch.astro`. Label UI per bahasa di `src/content/ui/id.json` dan `src/content/ui/en.json`. Bukti: dengan `showEnglish=false`, `dist/en/` tidak ada dan tombol bahasa tidak muncul. Dengan `true` (dicoba sekali), `dist/en/index.html` ada dan memuat `lang="en"`. Penyimpangan (9 Des): file statis `src/pages/en/index.astro` selalu dibangun, jadi flag tidak bisa mengecualikannya. Halaman `en` dibangun lewat rute dinamis `src/pages/en/[...slug].astro` yang `getStaticPaths`-nya mengembalikan `[]` bila `showEnglish` false (bukti memakai halaman uji sementara). Opsi i18n: `locales: ["id","en"]`, `defaultLocale: "id"`, `routing.prefixDefaultLocale: false`. `LangSwitch` memakai `getRelativeLocaleUrl` dari `astro:i18n`. `Base.astro` menerima props opsional `pagePath` dan `langSwitchLabel`.
5. Konten dan skema: `src/content.config.ts` (lokasi dicek di docs Astro versi terpasang). Folder per bahasa: `src/content/id/profil.md`, `src/content/id/proyek/inventaris.md`, `src/content/id/proyek/situs-ini.md`. Skema profil: `github` dan `linkedin` wajib berupa URL, tanpa field email (email tidak ditampilkan, keputusan Rayyan 9 Des); link repo Inventaris opsional. Bukti: build exit 0; build gagal jika URL kontak dikosongkan (dicoba sekali, lalu dikembalikan).
6. Halaman utama `src/pages/index.astro` dan versi EN lewat rute dinamis `src/pages/en/[...slug].astro` (bukan `en/index.astro` statis; dijaga flag `showEnglish`, lihat langkah 4). Keduanya memakai komponen yang sama dan hanya berbeda bahasa konten. Link ke How I built this memakai `BASE_URL`. Bukti: `dist/index.html` memuat kedua judul proyek serta link ke GitHub dan LinkedIn, dan tidak memuat `tel:`.

### Issue #4 (C): How I built this + cek akhir
7. `src/content/id/how-i-built-this.md`, `src/pages/how-i-built-this.astro`, halaman EN how-i-built-this lewat rute dinamis `en/[...slug].astro` yang sama (dijaga flag `showEnglish`, lihat langkah 4). Link artefak memakai URL GitHub absolut ke `main`; link internal memakai `BASE_URL`. Penyimpangan (9 Des): `src/content.config.ts` ikut diubah, ditambah koleksi `howIBuiltThis` (glob `how-i-built-this.md`, skema `judul` dan `deskripsi`); `src/styles/global.css` ikut diubah, ditambah kelas `.prosa` untuk teks panjang. Bukti: build exit 0; halaman memuat 4 nama plugin dan 3 nama model.
8. Cek akhir: skrip sekali jalan (tidak di-commit) yang mengambil semua `href` dari `dist/` lalu memeriksa dengan `curl`; screenshot 375 px semua halaman di kedua tema; grep `dist/` untuk `tel:`, `<script src="http`, `TODO`, serta `href="/` yang tidak diawali `/rayyan-azka-claude/`. Bukti: output ditempel di PR.
9. Setelah merge: buka URL live di HP. Bukti: halaman ID tampil, tombol tema berfungsi, workflow hijau.

### Issue #5 (D): teks Inggris (boleh setelah 10 Des)
10. Terjemahan `src/content/en/` (profil, dua proyek, how-i-built-this) dan `src/content/ui/en.json` lengkap, lalu `showEnglish=true`. Bukti: build exit 0; `dist/en/index.html` dan `dist/en/how-i-built-this/index.html` ada; tombol bahasa di tiap halaman membuka pasangannya; cek link dan screenshot langkah 8 diulang untuk `/en/`. Dibangun (9 Des): halaman EN lewat rute dinamis `src/pages/en/[...slug].astro` (dua path: `/en/` dan `/en/how-i-built-this/`, `[]` bila `showEnglish` false), koleksi `profilEn`, `proyekEn`, `howIBuiltThisEn` memakai skema yang sama dengan koleksi ID (satu const per skema), `showEnglish=true`.

## Urutan dan jadwal
- 9 Des: P1, merge PR spec+plan (#1), langkah 1-2 (situs placeholder live), mulai langkah 3-6.
- 10 Des pagi: sisa langkah 3-6, lalu 7-9.
- Setelah itu: langkah 10.
- Kalau terlambat: yang live lebih penting daripada yang lengkap. Yang dikorbankan lebih dulu: teks Inggris, lalu tombol tema (situs tetap mengikuti tema sistem lewat CSS), lalu How I built this.

## Risiko
- **Link tanpa base**: link internal yang ditulis `/...` tanpa `/rayyan-azka-claude` berjalan di `npm run dev` tapi 404 di Pages. Mitigasi: semua link dari `BASE_URL`; langkah 8 meng-grep `href="/` tanpa awalan base.
- **Nama repo**: diganti dari `it-inventory` menjadi `rayyan-azka-claude` pada 9 Des, sebelum live. Kalau diganti lagi setelah live, URL situs berubah dan link yang sudah disebar rusak. Repo Inventaris anti jebol nanti dibuat terpisah.
- **Link artefak 404**: link PR hanya ada setelah PR dibuat, dan file bisa berpindah. Link PR ditambahkan di langkah 7 setelah PR #2 dan #3 ada; langkah 8 memeriksa semua link.
- **Branch**: diputuskan 8 Des, satu branch per issue dengan nama `claude/issue-<N>-<slug>` (contoh: `claude/issue-2-fondasi-deploy`), dibuat dari `main` terbaru. Rayyan sudah mengizinkan Claude membuat dan push branch ini.
- **Fakta Astro**: versi, opsi i18n, dan lokasi config content collections dicek di docs saat scaffold, bukan dari ingatan.
- **Tenggat**: lihat urutan pengorbanan di jadwal. Dwibahasa dan tema menambah kerja di langkah 3-4.
- **Kedipan tema**: kalau skrip tema dimuat setelah CSS, halaman sempat tampil dengan tema yang salah. Mitigasi: skrip inline di `<head>` sebelum stylesheet, dicek lewat screenshot setelah reload.
- **Terjemahan tidak sinkron**: teks ID berubah tapi EN tidak ikut diperbarui. Mitigasi: kedua bahasa memakai skema koleksi yang sama, jadi build gagal kalau ada field EN yang kurang.

## Di luar plan
Repo Inventaris, README situs, domain kustom.
