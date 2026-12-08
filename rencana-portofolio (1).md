# Rencana web portofolio (per 5 Des 2026)

## Tujuan
Web portofolio yang di-deploy dan bisa dibuka publik, supaya dilihat tim IT (calon rekan dan atasan teknis) di perusahaan besar Jakarta. Bukan untuk HR: yang menilai orang teknis, jadi kedalaman dan kemampuan menjelaskan lebih penting daripada tampilan.

## Keputusan
- Proyek pertama: **Inventaris anti jebol** (dipilih Rayyan, 5 Des 2026).
- Stack: ASP.NET Core versi terbaru, SQL Server, tampilan depan bawaan .NET (Razor Pages atau MVC). Alasannya sesuai pengalaman kerja di Epson. Next.js dan Spring Boot menyusul nanti, lalu CV web ditunda sampai keduanya dikuasai.
- Hosting gratis: Azure SQL Database free offer (100.000 vCore detik, 32 GB data per database per bulan, bisa dijeda otomatis saat jatah habis) dan Azure App Service F1 (60 menit CPU per hari, tidak didukung untuk produksi) atau Render dengan Docker (tidur saat idle, permintaan pertama bisa 30-60 detik). Cek ulang kuota di halaman resmi sebelum mendaftar.
- Batasi tombol demo (maksimal sekitar 100 permintaan per klik) supaya jatah vCore tidak habis, dan pasang alert "Free amount remaining".

## Isi proyek: Inventaris anti jebol
Masalah: stok terjual melebihi yang ada kalau banyak permintaan masuk bersamaan (race condition antara baca dan tulis).

Empat strategi dalam satu aplikasi:
1. Versi naif (baca, cek, update), sengaja salah untuk menunjukkan masalah.
2. Update atomik: `UPDATE Products SET Stock = Stock - @qty WHERE Id = @id AND Stock >= @qty`, lalu cek `@@ROWCOUNT`.
3. Optimistic concurrency dengan kolom `rowversion`.
4. Pessimistic locking dengan `UPDLOCK` dalam transaksi.

Tambahan: idempotency key (klik ganda atau retry tidak membuat pesanan dobel) dan constraint `CHECK (Stock >= 0)` sebagai pagar terakhir.

Tabel: Products, StockMovements (riwayat pergerakan stok), Orders, OrderItems, IdempotencyKeys.

Momen demo: tombol "Tembak N permintaan bersamaan untuk stok M". Versi naif menghasilkan stok minus atau terjual berlebih, tiga versi lain menghasilkan tepat M berhasil dan sisanya ditolak. Permintaan paralel dibuat dari server (misalnya `Task.WhenAll`), tanpa alat uji beban terpisah.

Tes otomatis untuk tiap strategi. Tes paralel harus benar-benar bisa memunculkan bug di versi naif, kalau tidak berarti tesnya belum bagus.

## Jadwal (perkiraan, belum diukur)
- Versi lengkap: sekitar 1-2 minggu di luar jam kerja.
- Target awal 11 Des 2026 (tagihan Claude Pro berikutnya): hanya irisan minimal, yaitu strategi 1 dan 2, tombol demo, tes dasar, dan deploy. Enam hari di luar jam kerja itu ketat, jadi kalau terlambat, dahulukan irisan minimal yang hidup daripada fitur lengkap yang belum di-deploy.
- Setelah itu: strategi 3 dan 4, idempotency key, tes lengkap, README.

## Aturan
- Data karangan saja. Jangan pakai kode, data, atau nama internal Epson.
- Angka performa hanya dari hasil ukur sendiri, jangan diperkirakan.
- README di bagian atas: masalah dan hasil dalam satu paragraf, lalu diagram dan cara menjalankan (`docker compose up`), lalu keputusan teknis, lalu bagian "yang kupelajari dan yang akan kuperbaiki". Tulis jujur bahwa ini proyek belajar concurrency, bukan pengalaman produksi.
- Boleh memakai Claude Code untuk menulis kode, tetapi Rayyan harus bisa menjelaskan setiap bagian dan keputusan saat wawancara (kenapa versi naif gagal, kapan optimistic vs pessimistic, risiko deadlock, apa itu isolation level).
- Jangan menggeser target mingguan lain (GitHub hijau, course, DSA, 3 lamaran, 1 mock interview).

## Ide berikutnya (urutan awal)
1. Lab performa query SQL Server (jutaan baris, query lambat vs cepat, execution plan).
2. Alur persetujuan dengan audit trail (versi umum aplikasi RTV; Keycloak diganti ASP.NET Core Identity untuk demo publik, tulis di README bahwa versi kerja memakai Keycloak).
3. Migrasi .NET Framework ke .NET modern (hanya versi modern yang di-deploy).
Lalu gabungan persetujuan + lab query bila waktunya ada.

## Cara melanjutkan di sesi baru
Ketik: "lanjutkan rencana portofolio, mulai dari inventaris anti jebol". Langkah berikutnya: skema tabel, lalu irisan minimal, lalu deploy.
