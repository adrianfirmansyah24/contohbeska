# Hasil pemeriksaan — 4 Desember 2026

- Chrome headless: 8 halaman × 7 lebar (320, 360, 390, 600, 768, 1024, 1366 px), total 56 tampilan. Tidak ada gulir horizontal atau gambar rusak; setiap halaman memiliki satu h1.
- Tidak ada elemen header/bar pengumuman tambahan. Lima tautan navbar tersedia langsung di desktop dan melalui tombol Menu situs pada HP.
- Beranda menempatkan tombol ulasan Google di bagian pertama. QR dan URL cabang UPN tetap sama.
- Tangkapan layar beranda desktop/HP, menu HP, dan ulasan HP diperiksa secara visual. Palet krem hangat, jarak, ukuran huruf, serta susunan kartu disesuaikan.
- Katalog berisi 31 menu. Galeri poster tertutup secara default dan berada setelah katalog.
- Pencarian Orange Americano menyisakan satu kartu; detail menampilkan judul serta poster yang benar. Hasil kosong menampilkan tombol reset; filter Squash menampilkan tiga menu.
- Belum diuji pada Android/iPhone fisik. Pengiriman ulasan setelah login tetap dilakukan oleh pengguna di Google.

## Penyederhanaan label dan hover navbar

- Titik pemisah pada label lokasi, keterangan foto, serta karakter biji kopi dihapus atau diganti koma. Tanda baca kalimat tetap normal.
- Garis bawah tautan dan label lokasi dihapus. Navbar memakai latar hangat saat hover dan latar lembut pada halaman aktif; fokus keyboard tetap terlihat.
- Lima halaman diperiksa pada 320, 390, dan 1366 px. Hover desktop berubah tanpa garis bawah; jarak filter horizontal pada 320 px dirapikan.

## Lokasi Bidakara dan Oil Centre

- Dua tautan Maps pengguna berhasil mengarah ke Beskabean Coffee Bidakara 2 Jakarta dan Beskabean Oil Centre Jakarta (HTTP 200).
- Data JSON dan fallback HTML memuat tiga cabang Jakarta. Tautan Maps sesuai pada lebar 320, 390, dan 1366 px; tidak ada overflow. Tampilan HP diperiksa melalui tangkapan layar.
- Saat JSON diblokir, tiga kartu lokasi tetap tampil. Tombol ulasan utama dan QR tetap untuk UPN; lokasi baru hanya menampilkan Maps.

## Penyederhanaan tampilan HP

- Navbar HP menjadi satu baris dengan tombol Menu situs. Lima tautan dibuka saat tombol ditekan; Escape mengembalikan fokus dan klik di luar navbar menutup menu.
- Bar bawah hanya berisi satu tombol ulasan Google. Judul halaman dibuat langsung, margin 20–24 px di HP, uraian Tentang dipendekkan, dan gambar pendukung diperkecil.
- Kartu menu HP menampilkan nama serta detail untuk membaca uraian lengkap. Seluruh 31 produk tetap tersedia.
- Chrome: 8 halaman × 7 lebar (320, 360, 390, 600, 768, 1024, 1366 px), 56 tampilan tanpa overflow atau gambar rusak. Navbar terlipat hanya pada lebar hingga 820 px.
- Tangkapan layar beranda, Tentang, katalog, serta navigasi terbuka diperiksa secara visual. Pencarian dan dialog Orange Americano berfungsi. Saat JavaScript mati, lima tautan navigasi tetap tampil tanpa overflow.

## Catatan pemeriksaan sebelumnya — 3 Desember 2026

Catatan berikut merupakan riwayat versi sebelumnya; jumlah menu dan susunan navigasi terkini mengikuti pemeriksaan 4 Desember di atas.

- Chrome: 8 halaman × lebar 360, 390, 768, 1366 px; tidak ada gulir horizontal atau gambar rusak.
- Tampilan beranda desktop, HP, halaman ulasan, dan seluruh bagian beranda diperiksa melalui tangkapan layar.
- Menu mobile: buka/tutup, status aria-expanded, dan Escape lulus.
- Tombol ulasan utama menuju Google cabang UPN secara langsung.
- File PNG QR dibaca secara independen memakai Apple Vision. Hasil: `https://search.google.com/local/writereview?placeid=ChIJF4J4VIXvaS4RIL2UgqbR_No`, sesuai tombol dan manifest.
- Tautan Google tanpa login mencapai halaman login Google dengan URL penulisan ulasan sebagai tujuan lanjutan. Formulir setelah login belum diperiksa.
- Unduhan PNG, SVG, dan halaman cetak tersedia.
- Filter katalog diuji dengan data sementara dalam memori browser: dua produk terbit tampil, produk draft tersembunyi, pencarian menyisakan satu hasil, pencarian tidak cocok menghasilkan keadaan kosong. Data uji tidak disimpan pada website.
- URL javascript:, domain tiruan Google, dan URL dengan kredensial ditolak.
- Kegagalan JSON disimulasikan: tautan Google dan gambar QR pada HTML tetap dapat dipakai.
- Sintaks JavaScript, seluruh referensi lokal HTML, atribut gambar, ID unik, h1 tunggal, keamanan tab eksternal, dan format JSON lulus.

Belum dilakukan: pengujian Android/iPhone fisik, hasil cetak fisik, profil dalam formulir Google setelah login, Lighthouse, domain produksi, dan pengujian hosting. Konten menu/harga/beans resmi masih belum diberikan. Chatbot ditunda.

## Perluasan café dan identitas terbaru

- Tema off-white/hitam, wordmark tipografi berdasarkan referensi terbaru, aksen maroon.
- 8 halaman pada 360, 390, 768, dan 1366 px diuji ulang: tanpa overflow atau gambar rusak.
- 24 contoh menu tampil; 4 kategori berisi 6 contoh masing-masing. Pencarian Cappuccino menghasilkan 1 hasil. Tautan langsung kategori Teman Kopi menampilkan 6 contoh.
- Dialog detail membuka produk yang benar dan ditutup dengan Escape.
- 6 inspirasi profil kopi tampil terpisah dari data produk resmi.
- Link Shopee pendek berhasil menuju shopee.co.id/beskabeanroastery, HTTP 200; tombol menggunakan URL toko langsung.
- Tautan Tokopedia gagal 404 pada URL singkat dan lengkap; pengguna mengonfirmasi tidak dapat dibuka. Tidak ada tautan Tokopedia aktif.
- Maps roastery Palembang dapat dibuka; lokasi ditampilkan terpisah dari café UPN Jakarta.
- QR tetap berisi URL UPN sebelumnya. PDF A5 diperbarui dengan wordmark baru.

## Penyelarasan warna

Seluruh warna maroon/merah pada CSS aktif, hover, fokus, kategori, metadata browser, dan poster QR diganti palet netral. QR dibuat ulang dengan warna charcoal tanpa mengubah URL. Katalog/filter/detail dan tautan Shopee diuji ulang; PDF A5 diperbarui.

## Pembaruan tampilan publik

- Label draf/presentasi tidak ditemukan dalam teks tampilan beranda dan menu.
- Delapan halaman pada empat lebar layar lulus pemeriksaan ulang.
- Pencarian kosong: pesan informatif dan tombol reset mengembalikan 24 pilihan; fokus kembali ke pencarian.
- Navigasi HP memiliki tiga tautan dan menyorot halaman aktif. Dropdown kategori ganda disembunyikan; kategori tersedia lewat tombol.
- Header sticky dan FAQ native details berfungsi.
- PDF QR diperbarui untuk menghapus catatan draf cetak.

## Pembaruan menu Beskabean

- 27 nama menu unik sesuai teks dan poster pengguna; Orange Americano tidak duplikat.
- Harga tidak ditampilkan karena belum diberikan.
- Tiga foto squash dipetakan sesuai urutan nama pengguna; stok ilustrasi tetap diberi keterangan.
- JSON menu resmi, fallback HTML, dan pilihan beranda diperbarui bersama.
- Delapan halaman × empat ukuran layar diuji ulang tanpa overflow atau gambar rusak.
- Jumlah hasil: Signature Coffee 6, Espresso Based 12, Macchiato Series 3, Kreasi Kopi 3, Squash 3.
- Pencarian Orange Americano menghasilkan 1 menu; Butterscotch menghasilkan 2 menu.
- Dialog Deep Ocean membuka nama dan file foto yang benar.
- Pencocokan visual: Senja hijau, Deep Ocean biru, Jingga merah muda.

## Poster asli dan Oat Series

- 31 nama menu unik; Oat Series menambah empat nama sesuai poster.
- Empat file poster asli dipetakan ke sembilan menu/varian yang sesuai.
- Semua poster dimuat dan memakai object-fit:contain pada galeri, kartu, dan dialog.
- Detail Orange Americano memuat poster Orange Americano, tanpa label ilustrasi.
- Delapan halaman pada empat lebar layar diuji ulang tanpa overflow/gambar rusak.
