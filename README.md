# Jalur UTBK 2027

Website belajar UTBK 2027: 36 pelajaran interaktif, latihan dan simulasi, buku kesalahan dengan uji ulang berjadwal, dan analisis.

- Tanpa proses build. Buka `index.html` atau sajikan folder ini sebagai situs statis.
- Login dan sinkronisasi memakai Firebase Authentication dan Cloud Firestore. Isi `konfigurasi.js` dengan konfigurasi web app Firebase. Selama nilainya `null`, website berjalan tanpa login.
- Jika Firebase aktif, pengunjung yang belum masuk hanya melihat halaman depan, pendaftaran, dan login. Gambar, ikon, dan maskot ada di `visual.js`.
- Setelah mengubah berkas, naikkan angka `?v=` di `index.html` supaya browser mengambil versi baru.
- `firestore.rules` membatasi setiap pengguna pada dokumennya sendiri. Terapkan aturan ini sebelum mengaktifkan login.
- Semua soal dibuat baru. Situs ini bukan terbitan resmi SNPMB.
