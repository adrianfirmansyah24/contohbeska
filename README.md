# Beskabean Coffee Roasters

Website statis dengan HTML, CSS, dan JavaScript. Tema krem hangat dan charcoal mengikuti referensi wordmark terbaru pengguna. Hanya identitas Beskabean yang ditampilkan. Tidak ada framework, database, login, checkout, chatbot, atau analitik.

## Navigasi dan tampilan

Satu navbar tanpa bar pengumuman atau header tambahan. Pada layar hingga 820 px, tombol Menu situs membuka lima tautan halaman; Escape atau klik di luar navbar menutupnya. Tanpa JavaScript, tautan tetap terlihat. Satu tombol ulasan Google tersedia di bawah. Pada HP, judul dan isi halaman lebih ringkas, foto pendukung lebih pendek, serta margin lebih lega. Kartu katalog menampilkan nama dan tombol detail; uraian lengkap dibuka lewat detail. Kategori bisa digeser. Tombol ulasan langsung membuka Google cabang UPN, tanpa memilihkan bintang.

## Buka website

Dari folder ini:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Buka http://127.0.0.1:8000. Alternatif: jalankan `Buka Website.command` di Mac. Hentikan server dengan Ctrl+C. Jangan menguji dengan membuka HTML melalui file:// karena navigasi menggunakan rute direktori dan data dimuat dari JSON.

## Halaman

- `/`: tombol ulasan Google dan QR langsung di bagian pertama, diikuti panduan singkat, pilihan menu, lokasi UPN, dan FAQ.
- `/menu/`: 31 menu dengan pencarian, filter kategori, dan detail. Poster lengkap tersedia dalam bagian yang dapat dibuka setelah katalog.
- `/beans/`: tempat katalog roastery beserta asal, proses, sangrai, rasa, berat, dan kanal beli bila tersedia.
- `/cabang/`: UPN Veteran Jakarta, Bidakara, dan Oil Centre, beserta lokasi roastery Palembang. Tombol ulasan dan QR saat ini tersedia untuk UPN.
- `/ulasan/`: tautan ulasan dan unduhan QR per cabang.
- `/tentang/`: pengantar Beskabean.
- `/privasi/`: informasi privasi dan layanan pihak ketiga.
- `/404.html`: halaman tidak ditemukan.

## Ulasan dan QR cabang UPN

Lokasi berasal dari tautan Google Maps yang diberikan pengguna. Nama dan feature ID pada respons Google Maps sesuai cabang UPN Veteran Jakarta. Place ID yang dibentuk dari feature ID lokasi:

`ChIJF4J4VIXvaS4RIL2UgqbR_No`

URL yang dipakai tombol dan QR:

https://search.google.com/local/writereview?placeid=ChIJF4J4VIXvaS4RIL2UgqbR_No

Pengujian tanpa login diarahkan Google ke halaman masuk dengan URL penulisan ulasan sebagai tujuan lanjutan. **Profil dalam formulir setelah login, scan Android/iPhone, dan hasil cetak fisik belum diuji.** Pastikan nama cabang pada formulir Google benar sebelum produksi QR.

Hasil:

- `deliverables/qr/upnvj.png`: 1600 × 1600 px.
- `deliverables/qr/upnvj.svg`: vektor dengan area kosong empat modul.
- `deliverables/qr/upnvj-poster.pdf`: lembar A5 untuk paparan, tetap perlu uji cetak dan scan sebelum produksi.
- `deliverables/qr/upnvj-poster.html`: lembar cetak A5. Buka melalui server, lalu tombol Cetak / Simpan PDF.
- `deliverables/qr/manifest.json`: nama cabang dan URL yang disandikan.

QR langsung membuka Google tanpa beranda website atau formulir perantara. Google dapat meminta login. Website tidak mengisi bintang dan tidak menganggap klik sebagai ulasan terkirim. Tidak ada hadiah atau syarat bintang lima.

Buat ulang QR setelah mengubah URL resmi:

```sh
python3 scripts/generate-qr.py
```

Tidak perlu pip atau npm. Generator memakai pustaka Project Nayuki berlisensi MIT yang disertakan dalam `scripts/qrcodegen.py`. Jangan menghapus lisensinya.

## Data dan pembaruan konten

Data berada di `data/`. `site.json` memuat kontak/konfigurasi publik sebagai catatan pengelolaan; saat mengubah kontak atau identitas, perbarui juga HTML yang menampilkan tautannya. Tidak ada rahasia atau API key.

`branches.json`: cabang hanya dirender jika `publicationStatus` adalah `published`, ID aman, nama/alamat terisi, `verifiedAt` terisi, dan host Maps diizinkan. Isi tanggal verifikasi nyata. Jangan menebak jam atau nomor kontak. Perbarui juga fallback HTML pada halaman cabang dan ulasan supaya tautan penting tetap ada saat JavaScript/JSON gagal. Jika menambah cabang kedua, ubah tautan utama di HTML ke `/ulasan/` untuk pemilih cabang; saat hanya satu cabang, tombol langsung ke Google.

`menu.json` kini memuat 31 menu yang disampaikan pengguna pada 3 Desember 2026: 4 Oat Series, 6 Signature Coffee, 12 Espresso Based, 3 Macchiato Series, 3 Kreasi Kopi, dan 3 Squash. Deskripsi 18 menu utama mengikuti teks pengguna; menu lain memakai nama yang diberikan atau terbaca pada poster tanpa menebak resep. Harga belum diberikan sehingga tidak ditampilkan. `beans.json` masih kosong; halaman beans tetap berupa panduan karakter kopi melalui `demo-beans.json`. Masukkan hanya produk yang disetujui. Contoh skema berikut dokumentasi internal, **bukan produk Beskabean yang aktif**:

```json
{
  "name": "NAMA DARI KATALOG RESMI",
  "publicationStatus": "draft",
  "category": "KATEGORI RESMI",
  "description": "DESKRIPSI RESMI",
  "price": null,
  "branchLabel": null,
  "variant": null,
  "image": null,
  "origin": null,
  "type": null,
  "process": null,
  "roast": null,
  "tastingNotes": null,
  "weight": null,
  "brewGuide": null,
  "whatsappUrl": null,
  "shopeeUrl": null,
  "tokopediaUrl": null
}
```

`price` diisi angka rupiah tanpa pemisah, bukan string. `image` berupa path lokal seperti `/assets/images/nama-produk.jpg`. Pastikan keterangan harga, varian, dan cabang akurat. Ubah `publicationStatus` ke `published` hanya setelah disetujui. Nilai kosong tidak ditampilkan. Pembelian diarahkan ke kanal resmi, bukan diproses di website. Data tidak real-time.

Teks JSON ditampilkan dengan `textContent`; tautan eksternal diperiksa menggunakan daftar host. Perbarui pemeriksaan di `main.js` dan generator QR bila ada bentuk URL resmi baru yang perlu didukung; jangan membebaskan pengalihan ke sembarang URL.

## Aset

Header dan footer menggunakan wordmark tipografi “beskabëan” mengikuti referensi hitam terbaru pengguna. Ini rendering tipografi dengan Quicksand, bukan file master logo asli. Quicksand disimpan lokal dengan lisensi OFL di assets/Quicksand-OFL.txt. File master SVG/PNG dari pemilik dapat menggantikan rendering ini bila tersedia. Logo KlikWeb tidak digunakan.

Foto merupakan ilustrasi dari Unsplash, bukan foto produk atau gerai Beskabean. Semuanya disimpan lokal agar tampilan tidak bergantung pada layanan gambar eksternal:

- `coffee-hero.jpg`: https://images.unsplash.com/photo-1442512595331-e89e73853f31.
- `coffee-beans.jpg`: https://images.unsplash.com/photo-1447933601403-0c6688de566e.
- `coffee-brew.jpg`: https://images.unsplash.com/photo-1495474472287-4d71bcdd2085.

Keterangan ilustrasi terlihat di halaman. Ganti dengan aset resmi yang diizinkan sebelum publikasi final bila pengelola menghendaki foto asli.

## Sebelum publikasi

Draf memakai `noindex,nofollow` dan `robots.txt` melarang pengindeksan. Tidak dibuat canonical atau sitemap dengan domain palsu. Setelah domain final ditentukan dan konten disetujui, perbarui robots, hapus noindex, lalu buat canonical, sitemap, dan metadata berbagi dengan domain sebenarnya. HTML dan aset dapat langsung diunggah ke hosting statis; tidak ada build command. Pastikan rute direktori dan penanganan 404 didukung hosting.

Data yang masih dibutuhkan: menu dan harga resmi, katalog beans, foto resmi, alamat lengkap/jam/akses cabang, kontak WhatsApp, URL marketplace, serta konfirmasi hubungan pengelolaan dua akun Instagram yang diberikan.

Chatbot ditunda sesuai permintaan pengguna. Tidak ada widget atau klaim AI aktif. Tidak ada langganan atau biaya operasional baru yang diaktifkan.

## Pembaruan café dan roastery

Beranda menambahkan pilihan menu, cerita jeda di café, serta pengantar profil kopi. Halaman Tentang memakai usulan naskah hangat yang menunggu persetujuan brand; bukan klaim sejarah atau nilai resmi yang sudah disahkan. Referensi struktur katalog: https://jcoreserve.com/coffee. Naskah Beskabean tidak disalin dari referensi.

Tautan Shopee dari pengguna berhasil diarahkan ke https://shopee.co.id/beskabeanroastery (HTTP 200). URL toko langsung digunakan agar tidak bergantung pada parameter tracking. Tokopedia dikonfirmasi pengguna tidak berfungsi dan tidak ditampilkan sebagai tombol aktif; kandidat disimpan di site.json untuk catatan internal.

Lokasi roastery Palembang ditambahkan terpisah dari cabang café Jakarta, berdasarkan alamat dan Maps yang diberikan pengguna. Link Jakarta baru menggunakan feature ID yang sama dengan lokasi UPN sehingga tidak dibuat menjadi lokasi ganda. QR/rating utama tetap menuju UPN Veteran Jakarta.

Foto ilustrasi tambahan dari Unsplash (disimpan lokal): photo-1461023058943-07fcbe16d735 (iced coffee), photo-1555507036-ab1f4038808a (pastry), photo-1544787219-7f47ccb76574 (tea), photo-1501339847302-ac426a4a7cbb (suasana café), photo-1560148196-df61132466ce (matcha), photo-1612078960206-1709f1f0c969 (brownie). Semua merupakan ilustrasi; bukan produk atau gerai resmi Beskabean.

Foto espresso tambahan: https://images.unsplash.com/photo-1643045430990-fe81ba737677 (ilustrasi, bukan produk resmi).

## GitHub dan Vercel

Repository: https://github.com/adrianfirmansyah24/contohbeska

Untuk deploy, import repository ini di Vercel. Pilih Framework Preset **Other**, root directory folder utama repository, tanpa Build Command, Output Directory `.`. `vercel.json` sudah menyimpan pengaturan statis. Tidak ada npm install, database, atau environment variable yang diperlukan.

Konfigurasi diperiksa terhadap dokumentasi resmi: https://vercel.com/docs/builds/configure-a-build dan https://vercel.com/docs/project-configuration/vercel-json.

`.vercelignore` mengecualikan utilitas Python, launcher Mac, dokumentasi internal, ZIP, dan tangkapan layar dari hosting. QR PNG/SVG/PDF tetap disertakan.

Tema terakhir memakai hitam/charcoal, abu hangat, dan off-white, termasuk hover, fokus keyboard, kategori aktif, warna browser, dan lembar QR. Tidak ada maroon pada UI.

## Pembaruan kemudahan penggunaan

Label draf/presentasi dihapus dari halaman publik. Konten yang belum dikonfirmasi sebagai produk Beskabean dijelaskan sebagai panduan jenis minuman dan karakter rasa, dengan tautan untuk menanyakan menu aktual. Tidak ada harga yang dikarang. Header tetap terlihat saat menggulir; navigasi bawah HP memuat Menu, Lokasi, dan Ulasan Google. Beranda menyediakan empat akses cepat dan FAQ. Pencarian memakai satu kontrol kategori, mendukung tautan pencarian/kategori, dan menyediakan tombol reset saat tidak ada hasil.

Hosting produksi yang berhasil diperiksa: https://contohbeska.vercel.app. Repository telah terhubung ke Vercel; push main memicu deploy otomatis.

## Menu yang dikonfirmasi pengguna

Daftar menu dan deskripsi terbaru menggantikan contoh menu lama, termasuk pada fallback HTML dan empat pilihan di beranda. Orange Americano yang ada pada teks serta poster hanya dibuat satu entri. Nama empat gambar tanpa judul mengikuti urutan pengguna: Dirty Latte, Senja Squash, Deep Ocean, Jingga Squash.

Tiga file foto squash tersedia secara lokal dan dipakai sebagai foto produk: FOW09887.jpg.jpeg (Senja Squash), FOW09889.jpg.jpeg (Deep Ocean), FOW09886.jpg.jpeg (Jingga Squash). File dioptimalkan ke sisi terpanjang 1400 px untuk website tanpa mengubah isinya. Poster Oat Series, Macchiato Series, Kopi Butterscotch, dan Orange Americano kini tersedia melalui empat file WhatsApp yang dikirim pengguna dan sudah dipasang. Foto Dirty Latte serta Butterscotch Sea Salt Latte belum tersedia sebagai file lokal; keduanya tetap memakai foto ilustrasi berketerangan jelas. File FOW09928.jpg.jpeg yang berisi minuman bertopping popcorn tidak dipakai karena tidak sesuai foto Dirty Latte dan belum diberi nama menu oleh pengguna.

## Poster produk dari file pengguna

Empat poster asli disalin tanpa mengubah isinya ke assets/images/products/. Nama dan varian mengikuti tulisan pada masing-masing gambar. Oat Series menambah Oat Latte, Kopi Susu Oat, Matcha Oat Latte, serta Choco Oat Latte. Poster Oat dan Macchiato dipakai sebagai materi seri bersama oleh varian yang sesuai, bukan diklaim sebagai foto tunggal tiap varian. Galeri di halaman menu menampilkan keempat poster secara utuh; kartu dan dialog memakai object-fit:contain agar tulisan tidak terpotong. Harga 21K tetap berada pada poster Oat asli, tidak diperlakukan sebagai harga universal seluruh cabang atau menu lain.
