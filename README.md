# Undangan Cita & Alan

Situs statis untuk Sabtu, 9 Januari 2027. Seluruh gambar, font, musik, dan kalender sudah disimpan di repositori. Tautan lokasi membuka Google Maps.

## Deploy di Vercel

1. Impor repositori GitHub ini sebagai proyek baru dan pilih branch `main`.
2. Biarkan Root Directory di `./`, tempat `index.html` berada. Gunakan preset `Other`. Tidak perlu perintah build, instalasi, atau variabel lingkungan. Folder keluaran sudah diatur di `vercel.json`.
3. Pilih Deploy. Setelah selesai, buka URL yang diberikan Vercel dari HP dan uji tombol Buka Undangan, musik, kalender, dan lokasi.

Pengaturan akses situs lama tidak ikut dipindahkan. Periksa akses di Vercel sebelum membagikan URL. Pengaturan noindex hanya meminta mesin pencari agar tidak mengindeks halaman.

## Nama tamu

Tambahkan `?to=Keluarga+Teh+Tri` di akhir URL. Tanpa parameter ini, sampul menampilkan “Tamu Undangan”. Nama di URL bisa dilihat oleh siapa pun yang menerima tautan tersebut.

## Pemeliharaan

- `index.html` memuat susunan acara, nama, alamat, dan tautan lokasi.
- `style.css` mengatur desain dan animasi.
- `motion.js` mengatur personalisasi, hitung mundur, gerakan, dan musik.
- `cita-alan.ics` memuat jadwal untuk kalender. Jika tanggal berubah, sesuaikan HTML, JavaScript, dan kalender bersama-sama.
- `assets/` memuat ilustrasi WebP, audio Senja Musi, font WOFF2, dan kedua lisensi font.

Untuk pratinjau lokal, jalankan `python3 -m http.server 8080` dari folder repositori lalu buka http://localhost:8080/.
