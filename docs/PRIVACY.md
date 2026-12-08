# Privasi Bito

Bito masih berupa demo terbatas. Halaman ini menjelaskan data apa yang dipakai aplikasi desktop dan ke mana data itu pergi.

## Yang tersimpan di perangkatmu

Profil, riwayat chat, ingatan, proyek, tugas, pengingat, dan sesi fokus disimpan dalam berkas SQLite di folder data aplikasi pada perangkatmu, terpisah per akun. Berkas ini tidak dienkripsi oleh Bito; perlindungannya mengikuti akun dan enkripsi disk sistem operasimu.

## Yang dikirim ke server

- **Akun.** Saat masuk dengan Google, alamat email dan ID akunmu disimpan di Supabase Auth untuk memeriksa akses demo.
- **Chat dan lampiran.** Pesan yang kamu kirim, lampiran yang kamu pilih, potongan layar dari fitur di bawah, serta konteks singkat (nama, proyek aktif, ingatan, zona waktu) dikirim lewat HTTPS ke server Bito di Supabase, lalu diteruskan ke Google Gemini untuk dijawab.
- **Pencarian web.** Jika jawaban perlu sumber internet, hanya kata kunci pencariannya yang dikirim ke Google.

Server Bito dirancang mengosongkan isi permintaan dari catatan pekerjaannya 15 menit setelah dibuat. Yang tersisa hanyalah catatan pemakaian (waktu dan jumlah) untuk membatasi kuota. Penanganan data oleh Google mengikuti ketentuan Gemini API milik Google, di luar kendali Bito.

Bito hanya membaca layar saat kamu memakai **Tanya area layar** atau meminta panduan di layar. Selama panduan aktif, layar dibaca berkala sampai panduan selesai atau kamu batalkan dengan Escape. Bito tidak memasang analitik, dan tidak mengirim laporan galat. Catatan galat (`errors.log`) hanya tersimpan di perangkatmu.

## Kendalimu

Di **Pengaturan** kamu bisa mengelola ingatan, menghapus riwayat chat, mengekspor data, keluar, dan menghapus akun beserta data lokalnya.

## Pertanyaan

Buka isu di <https://github.com/feboyfierlyan/bito-desktop/issues>.
