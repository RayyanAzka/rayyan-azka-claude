---
judul: How I built this
deskripsi: Alur kerja, aturan, plugin, dan pembagian model yang saya pakai untuk membangun situs ini dengan Claude Code, termasuk yang belum berjalan baik.
---

Halaman ini menjelaskan cara situs ini dibuat. Klaim tentang isi repo ini punya link ke file atau PR aslinya, jadi Anda bisa memeriksanya sendiri. Klaim tentang pemakaian plugin berasal dari saya dan tidak bisa diperiksa lewat link.

## Alur kerja

Urutannya: intent, spec, plan, issue dan branch, PR, deploy otomatis. Tidak ada kode yang ditulis sebelum plan.md disetujui. Setiap langkah di plan menyebut buktinya sendiri, yaitu hasil `npm run build`.

**Intent.** Saya mulai dari satu file yang berisi tujuan dan batas situs ini: [`intent/portfolio.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/intent/portfolio.md).

**Spec.** Dari intent saya turunkan apa yang harus ada di setiap halaman dan kriteria selesai: [`spec.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/spec.md).

**Plan.** Spec dipecah menjadi langkah kecil, masing-masing dengan file yang boleh diubah dan buktinya: [`plan.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/plan.md).

**Issue dan branch.** Satu issue per kelompok langkah, satu branch per issue. Issue yang dipakai: [#1](https://github.com/RayyanAzka/rayyan-azka-claude/issues/1), [#2](https://github.com/RayyanAzka/rayyan-azka-claude/issues/2), [#3](https://github.com/RayyanAzka/rayyan-azka-claude/issues/3), [#4](https://github.com/RayyanAzka/rayyan-azka-claude/issues/4), dan [#5](https://github.com/RayyanAzka/rayyan-azka-claude/issues/5).

**PR yang menyebut issue.** Setiap branch masuk lewat PR yang menyebut issue-nya: "Closes #N" kalau PR itu menyelesaikan issue, "Refs #N" kalau issue masih berlanjut ke PR berikutnya. [PR #6](https://github.com/RayyanAzka/rayyan-azka-claude/pull/6) berisi spec dan plan. [PR #7](https://github.com/RayyanAzka/rayyan-azka-claude/pull/7) berisi fondasi dan deploy. [PR #8](https://github.com/RayyanAzka/rayyan-azka-claude/pull/8), [#11](https://github.com/RayyanAzka/rayyan-azka-claude/pull/11), [#12](https://github.com/RayyanAzka/rayyan-azka-claude/pull/12), dan [#13](https://github.com/RayyanAzka/rayyan-azka-claude/pull/13) berisi langkah 3 sampai 6. [PR #10](https://github.com/RayyanAzka/rayyan-azka-claude/pull/10) adalah perbaikan CI.

**Deploy otomatis.** Setiap push ke `main` menjalankan workflow [`.github/workflows/deploy.yml`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/.github/workflows/deploy.yml) yang membangun dan menerbitkan situs ke GitHub Pages.

## Aturan untuk Claude

Aturan kerja ada di [`CLAUDE.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/CLAUDE.md). Ringkasnya:

- Plan dulu, baru kode.
- Satu branch per issue.
- Verifikasi dengan `npm run build` dan tempel hasilnya.
- Kalau pengecekan gagal, perbaiki kodenya, bukan pengecekannya.
- Tanya dulu sebelum menambah dependensi.
- Tidak ada proyek atau data kantor di situs ini.

Repo ini juga punya pagar sendiri:

- [`.claude/agents/implementer.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/.claude/agents/implementer.md): subagent yang mengerjakan satu langkah plan per panggilan.
- [`.claude/agents/verifier.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/.claude/agents/verifier.md): subagent yang menjalankan `npm run build` dan `npm run preview`, mengambil halaman yang berubah dengan curl, lalu melapor tanpa memperbaiki apa pun.
- [`.claude/hooks/protect-paths.sh`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/.claude/hooks/protect-paths.sh): memblokir perubahan pada `deploy.yml` dan file `.env*`.
- [`.claude/hooks/production-gate.sh`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/.claude/hooks/production-gate.sh): memblokir perintah yang memuat "deploy" dan "production" kalau `RELEASE_APPROVAL` kosong.
- [`REVIEW.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/REVIEW.md): panduan review, yaitu bug, keamanan, dan kesesuaian dengan spec dan plan.

## Plugin

Empat plugin terpasang. Dua dipakai, dua belum.

**superpowers.** Dipakai. Skill brainstorming mewawancarai saya tentang intent sebelum spec dan plan ditulis.

**caveman.** Dipakai. Gaya jawaban yang ringkas, supaya output di terminal pendek dan hemat token output. Saya tidak punya angka penghematannya.

**andrej-karpathy-skills.** Pedoman agar perubahan tetap kecil dan asumsi diungkapkan. Terpasang, tetapi tidak dipakai untuk membangun situs ini.

**ui-ux-pro-max.** Panduan desain UI. Terpasang, tetapi tidak dipakai untuk membangun situs ini.

## Pembagian model

**Opus** untuk brainstorming, spec, dan plan, karena keputusan di tahap ini menentukan arah semua pekerjaan sesudahnya.

**Sonnet** untuk mengerjakan satu langkah plan per panggilan, seperti tertulis di [`implementer.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/.claude/agents/implementer.md) (`model: sonnet`), karena langkah yang kecil dan sudah dirinci bisa dikerjakan model yang lebih ringan.

**Haiku** untuk subagent verifier, seperti tertulis di [`verifier.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/.claude/agents/verifier.md) (`model: haiku`), karena tugasnya hanya membangun dan memeriksa, dan itu bersifat mekanis.

## Yang belum berjalan baik

- `ci.yml` awal masih menjalankan `dotnet build` dan `dotnet test`, padahal situs ini Astro, sehingga check CI gagal. Baru diganti di [PR #10](https://github.com/RayyanAzka/rayyan-azka-claude/pull/10).
- Langkah 4 di `.claude/agents/implementer.md` masih memerintahkan `dotnet build` dan `dotnet test`, jadi saya menimpanya di prompt tiap tugas.
- Subagent baru terbaca di sesi berikutnya setelah file-nya masuk, jadi sekali pekerjaan jatuh ke subagent umum.
- Kontras WCAG AA kedua tema baru dinilai dengan mata, belum diukur dengan alat.
- Link ke halaman ini sudah ada di beranda sebelum halamannya ada.
- Dua plugin di atas belum terpakai.
