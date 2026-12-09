# Spec: web portfolio
Sumber: [intent/portfolio.md](intent/portfolio.md). Status: disetujui 8 Des 2026, diperbarui 9 Des 2026 (nama repo menjadi `rayyan-azka-claude`).

## Tujuan
Satu situs statis di GitHub Pages yang memperlihatkan proyek Rayyan dan cara Rayyan memakai Claude Code. Pembaca: interviewer dan rekruter. Pembaca harus bisa memeriksa sendiri klaim tentang alur kerja lewat file dan PR asli.

## Batasan
- Live di `https://rayyanazka.github.io/rayyan-azka-claude/` sebelum 10 Des 2026, tanpa biaya. Nama repo `rayyan-azka-claude` (diganti 9 Des), jadi situs memakai base path `/rayyan-azka-claude`. Semua path halaman di dokumen ini relatif terhadap base itu: `/how-i-built-this/` berarti `https://rayyanazka.github.io/rayyan-azka-claude/how-i-built-this/`.
- Astro, keluaran statis, tanpa backend, rahasia, atau skrip pelacak. Dependensi hanya Astro; tambahan lain ditanyakan dulu.
- JavaScript klien hanya satu skrip inline kecil untuk tema; tanpa skrip eksternal.
- Dwibahasa: Indonesia (default, `/`) dan Inggris (`/en/`). Istilah teknis tetap dalam bahasa aslinya.
- Teks halaman di `src/content/`, bukan di komponen, termasuk label UI (navigasi, tombol), satu set per bahasa.
- Nyaman di HP: tata letak mobile-first, tanpa scroll horizontal pada lebar 375 px.
- Tidak ada proyek, kode, data, atau detail internal kantor. Nama perusahaan hanya muncul di kalimat jabatan.
- Tidak ada alamat atau nomor telepon.
- Angka biaya, token, atau waktu hanya ditulis kalau diukur, dengan sumber ukurnya.

## Halaman `/` (utama)
1. Profil: nama, jabatan + perusahaan, 2-3 kalimat fokus (backend .NET, SQL Server, belajar concurrency).
2. Proyek (2 kartu):
   - Inventaris anti jebol: masalah dalam satu kalimat, status "sedang dibangun". Link repo muncul hanya jika repo sudah ada (field opsional di konten).
   - Situs ini: satu kalimat, link ke `/how-i-built-this/` dan ke repo.
3. Kontak: GitHub, LinkedIn, email (`mailto:`). Nilai diisi Rayyan di file konten.

## Halaman `/how-i-built-this/`
1. Alur kerja: intent -> spec -> plan -> issue/branch -> PR "Closes #N" -> deploy otomatis. Tiap langkah berisi satu paragraf dan link ke file atau PR asli di GitHub.
2. Aturan untuk Claude: ringkasan `CLAUDE.md` (plan dulu, verifikasi dengan `npm run build`, perbaiki kode bukan pengecekan), link ke file.
3. Plugin: superpowers, caveman, andrej-karpathy-skills, ui-ux-pro-max. Untuk tiap plugin: dipakai di langkah mana dan kenapa.
4. Pembagian model: Opus untuk brainstorming, spec, dan plan; Sonnet untuk menulis kode dari plan yang disetujui; Haiku untuk subagent pencari. Sertakan alasannya.
5. Yang belum berjalan baik atau yang akan diperbaiki (jujur, singkat).

## Navigasi dan tampilan
- Header: dua link (Beranda, How I built this), tombol bahasa, tombol tema. Footer: link repo. Font sistem, tanpa web font eksternal.
- Bahasa: URL `/`, `/how-i-built-this/` (ID) dan `/en/`, `/en/how-i-built-this/` (EN). Tombol bahasa membuka halaman yang sama di bahasa lain. Tanpa deteksi bahasa browser otomatis. Atribut `lang` sesuai bahasa halaman.
- Selama teks Inggris belum lengkap, halaman `/en/` tidak dibangun dan tombol bahasa tidak tampil (diatur satu flag di konfigurasi).
- Tema: default mengikuti setelan sistem (`prefers-color-scheme`); tombol mengganti terang/gelap dan pilihan disimpan di `localStorage`. Skrip dijalankan di `<head>` agar tidak ada kedipan tema salah saat halaman dimuat. Tanpa JavaScript, situs tetap terbaca dengan tema sistem. Kontras teks memenuhi WCAG AA di kedua tema.

## Bukan tujuan
Blog, deteksi bahasa otomatis, formulir kontak, analitik, CV unduhan, halaman detail per proyek.

## Kriteria selesai
- `npm run build` exit 0.
- URL live membuka kedua halaman; workflow Pages hijau.
- Semua link internal dan GitHub di `dist/` merespons 200. Semua link internal memakai awalan `/rayyan-azka-claude/`.
- Tidak ada scroll horizontal di 375 px pada semua halaman yang dibangun, di tema terang dan gelap.
- Tombol tema mengganti tema dan pilihannya bertahan setelah reload.
- `dist/` tidak memuat `tel:`, tag `<script src=` eksternal, atau placeholder `TODO`.
- Wajib 10 Des: versi Indonesia. Versi Inggris selesai bila kedua halaman `/en/` dibangun dan tombol bahasa tampil.
