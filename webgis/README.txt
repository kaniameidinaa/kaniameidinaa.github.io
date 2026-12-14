JELAJAH PUSAT — WebGIS Objek Wisata & Akses Transportasi Umum Jakarta Pusat

CARA MEMBUKA
1. Ekstrak seluruh isi ZIP ke satu folder.
2. Buka folder qgis2web_2026_10_16-20_20_21_788959.
3. Jalankan index.html menggunakan browser modern.
4. Koneksi internet dibutuhkan untuk memuat basemap online.

FUNGSI
- Landing page dan peta interaktif Leaflet.
- Layer destinasi wisata, halte TransJakarta, stasiun MRT, stasiun KRL, jalur MRT, jalur KRL, jalan, dan batas administrasi.
- Pilihan basemap terang, OpenStreetMap, citra satelit, dan Google Road.
- Pencarian nama destinasi dan perkiraan akses transportasi terdekat.
- Tombol Lokasi Saya menggunakan izin geolocation browser.

CATATAN AKURASI AKSES
Jarak yang ditampilkan adalah jarak garis lurus dari koordinat titik, bukan jarak jaringan jalan. Waktu jalan kaki merupakan perkiraan kasar berdasarkan 80 meter/menit; bukan waktu tempuh rute jalan sebenarnya. Aplikasi tidak memiliki routing engine atau data jadwal real-time.

DATA
Data spasial dan pustaka lokal qgis2web disertakan pada folder data, js, css, dan legend. Basemap memerlukan koneksi internet.


REVISI 06
- Indikator dropdown periode diberi ruang agar tidak tertutup teks kategori yang panjang.
- Titik destinasi yang dipilih diperbesar, diberi lingkaran penegas, dan diletakkan di atas layer titik transportasi.
- Status pilihan destinasi tetap terlihat setelah popup ditutup atau panel akses dibuka.
- Semua popup Leaflet diatur agar isi dan segitiga penunjuknya berada di area peta yang aman, di bawah header dan di antara panel.
- Tombol Lokasi Saya memberi penjelasan jika halaman dibuka melalui file lokal/non-HTTPS.
- Jika GPS tidak tersedia atau izin ditolak, pengguna dapat menentukan titik awal dengan mengeklik peta.
- Titik awal GPS/manual tetap tersimpan ketika pengguna memilih destinasi.
CATATAN GPS
- Geolokasi browser memerlukan konteks aman (HTTPS atau localhost) dan izin pengguna.
- Saat dibuka langsung melalui file://, gunakan fitur titik awal manual atau uji GPS setelah website di-host melalui HTTPS.
