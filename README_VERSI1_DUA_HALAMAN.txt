JELITA — VERSI 1 DUA HALAMAN

Landing Page:
- Mempertahankan desain StoryMap versi 1.
- Empat periode sejarah, narasi, 15 destinasi, foto arsip/galleries, timeline,
  identitas visual, dan kartu cerita tetap dipertahankan.
- Ketika destinasi dipilih, sisi visual kartu informasi menampilkan mini-map
  yang memuat basemap dan POI langsung dari layer DestinasiSejarah WebGIS.
- Marker destinasi terpilih ditonjolkan mengikuti simbolisasi POI WebGIS.

Page 02 — Peta:
- Navigasi Peta membuka peta WebGIS pada halaman terpisah peta.html.
- Seluruh fungsi WebGIS, layer, legenda, pencarian, POI, transportasi, dan
  kontrol peta tetap menggunakan WebGIS yang sudah ada.
- Jika halaman peta dibuka dari kartu destinasi, peta langsung fokus pada
  destinasi yang dipilih.
- Tombol Beranda pada header WebGIS kembali ke Landing Page.

Cara membuka:
1. Ekstrak folder proyek.
2. Buka index.html untuk Landing Page.
3. Klik Peta pada navigasi untuk membuka Page 02.
4. Pastikan koneksi internet aktif untuk basemap, font, dan foto.

Catatan teknis:
- Mini-map mengambil layer POI yang sama dari webgis/data/DestinasiSejarah.js.
- Layer transportasi, jalan, dan batas administrasi disembunyikan pada mini-map
  agar visual hanya menampilkan peta dasar dan titik destinasi.
- Pada halaman WebGIS penuh, semua panel dan layer tetap tersedia.
- JavaScript diperiksa secara sintaksis; pengujian visual akhir tetap perlu
  dilakukan di Chrome.
