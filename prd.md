# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# JELAJAHNUSA — TRAVEL DISCOVERY WEBSITE

**Project Name:** JelajahNusa  
**Tagline:** Discover Indonesia, One Journey at a Time.  
**Project Type:** Static Website  
**Version:** 1.1  
**Last Updated:** 17 Desember 2026  
**Status:** Aktif — implementasi berjalan, dokumen dilengkapi  
**Target Platform:** Desktop, Tablet, Mobile  
**Primary Language:** Indonesian  
**Development Stack:** HTML5, CSS3, Vanilla JavaScript

## Riwayat Versi

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | — | Versi awal PRD: overview, goals, tech stack, design system, struktur halaman, core features, data awal, responsive, animasi, struktur folder, performa, SEO, checklist fungsional, fase pengembangan, acceptance criteria. |
| 1.1 | 17 Desember 2026 | Penambahan bab 17–40: glosarium, user story & user journey, information architecture & URL contract, spesifikasi per halaman, data model & content schema, spesifikasi pencarian/filter/favorit, edge cases, keamanan & privasi, aksesibilitas, performance budget, browser support, SEO & sharing, pedoman konten, analytics opsional, rencana QA, deployment, non-functional requirements, risiko, out of scope & roadmap, definition of done, open questions, dan lampiran teknis. Penyesuaian kecil pada bab 7 dan 10 (field opsional `keywords`/`ticket`, `detail.html`, `tools/`, catatan README). |

---

# 1. PROJECT OVERVIEW

## 1.1 Deskripsi

JelajahNusa adalah website eksplorasi destinasi wisata Indonesia yang memungkinkan pengguna menemukan berbagai tempat wisata menarik berdasarkan lokasi, kategori, dan popularitas.

Website ini dirancang dengan tampilan modern, minimalis, elegan, dan visual yang kuat untuk memberikan pengalaman eksplorasi wisata yang menyenangkan.

Website tidak menggunakan backend maupun database. Seluruh informasi destinasi disimpan dalam file JavaScript statis dan fitur favorit disimpan menggunakan LocalStorage.

## 1.2 Problem Statement

Banyak calon wisatawan kesulitan menemukan destinasi wisata karena informasi tersebar di berbagai platform.

JelajahNusa hadir untuk:
- Mempermudah pencarian destinasi wisata.
- Menyediakan informasi wisata dalam satu tempat.
- Membantu pengguna menemukan wisata berdasarkan kategori dan lokasi.
- Memberikan inspirasi perjalanan melalui visual fotografi berkualitas.

## 1.3 Target User

1. Anak muda berusia 17–35 tahun.
2. Wisatawan domestik.
3. Backpacker.
4. Pengguna yang mencari inspirasi liburan.
5. Orang yang ingin mengenal destinasi wisata Indonesia.

---

# 2. PROJECT GOALS

Tujuan utama pengembangan:

- Membuat website travel discovery yang modern.
- Menyediakan katalog destinasi wisata Indonesia.
- Mengimplementasikan fitur pencarian dan filter.
- Mengimplementasikan sistem favorit menggunakan LocalStorage.
- Membuat website responsif di berbagai ukuran layar.
- Menghasilkan proyek frontend yang layak dimasukkan ke portofolio developer.

---

# 3. TECHNOLOGY STACK

Gunakan teknologi berikut:

### Frontend
- HTML5 untuk struktur halaman.
- CSS3 untuk styling, layout, animasi, dan responsive design.
- Vanilla JavaScript untuk seluruh interaksi.

### Data Storage
- JavaScript Object/Array sebagai sumber data destinasi.
- LocalStorage untuk menyimpan destinasi favorit.

### External Resources
- Google Fonts untuk typography.
- Unsplash atau sumber gambar lain yang menyediakan foto destinasi.
- Google Maps untuk tautan lokasi destinasi.

**IMPORTANT:** Jangan menggunakan React, Vue, Angular, backend, database, atau framework CSS. Project harus tetap berupa website statis berbasis HTML, CSS, dan JavaScript.

---

# 4. DESIGN SYSTEM

## 4.1 Design Direction

Gunakan konsep:

**Modern Editorial Travel Experience**

Referensi gaya desain:
- Modern travel magazine.
- Minimalist editorial website.
- Premium tourism landing page.
- Clean UI with immersive photography.

Desain harus terlihat profesional, tidak seperti template website sekolah atau template HTML biasa.

## 4.2 Color Palette

Gunakan warna berikut:

- Primary: #164E43
- Secondary: #DCE9DF
- Accent: #E9A857
- Background: #F8F8F4
- Surface: #FFFFFF
- Text Primary: #202B27
- Text Secondary: #737B75

Gunakan warna secara konsisten.

## 4.3 Typography

Gunakan Google Fonts:

- Heading: Playfair Display
- Body: Plus Jakarta Sans

Heading harus memiliki karakter editorial dan body text harus mudah dibaca.

## 4.4 UI Design Guidelines

Implementasikan:
- Rounded corners secara konsisten.
- Soft shadows.
- Clean spacing.
- High-quality destination photography.
- Smooth hover transitions.
- Subtle entrance animations.
- Konsistensi ukuran tombol dan komponen.
- Responsive navigation.
- Visual hierarchy yang jelas.

Hindari:
- Terlalu banyak warna mencolok.
- Gradien berlebihan.
- Animasi yang mengganggu.
- Terlalu banyak card dengan desain identik.
- Typography yang terlalu kecil.

---

# 5. WEBSITE STRUCTURE

Website memiliki halaman dan bagian berikut:

1. Home / Landing Page
2. Explore Destinations
3. Destination Detail
4. Favorite Destinations
5. About JelajahNusa

Gunakan pendekatan multi-page sederhana atau single-page dengan navigasi berbasis section dan detail destinasi berbasis URL parameter/hash. Pilih implementasi paling stabil tanpa backend.

---

# 6. CORE FEATURES

## 6.1 Navigation Bar

Buat navigation bar dengan:

- Logo JelajahNusa.
- Home.
- Explore.
- Destinations.
- Favorites.
- About.
- Search icon.

Ketentuan:
- Sticky navigation.
- Responsive mobile menu.
- Smooth scrolling.
- Active navigation state.
- Background semi-transparent saat halaman di-scroll.

## 6.2 Hero Section

Buat hero section yang menjadi daya tarik utama.

Konten:

Headline:
"Temukan Keindahan Indonesia."

Subheadline:
"Jelajahi surga tersembunyi, budaya yang kaya, dan keindahan alam Nusantara."

CTA:
- Explore Destinations.
- Discover More.

Desain:
- Large destination background photography.
- Overlay untuk menjaga keterbacaan teks.
- Typography besar.
- Search destination input.
- Floating location information.
- Subtle entrance animation.

## 6.3 Search Destination

Pengguna dapat mencari destinasi wisata.

Fitur:
- Search berdasarkan nama tempat.
- Search berdasarkan kota atau provinsi.
- Search berdasarkan kategori.
- Real-time search.
- Empty state jika tidak ada hasil.

Contoh:
Input: "Bali"

Hasil:
- Uluwatu.
- Nusa Penida.
- Ubud.
- Kelingking Beach.

## 6.4 Destination Categories

Buat kategori destinasi:

1. Pantai.
2. Pegunungan.
3. Budaya.
4. Air Terjun.
5. Pulau.
6. Wisata Alam.

Setiap kategori memiliki:
- Icon atau thumbnail.
- Nama kategori.
- Jumlah destinasi.
- Hover interaction.

Saat kategori diklik, tampilkan destinasi yang sesuai.

## 6.5 Destination Catalog

Buat katalog destinasi menggunakan card layout.

Setiap destination card wajib menampilkan:
- Foto destinasi.
- Nama destinasi.
- Kota atau provinsi.
- Kategori wisata.
- Deskripsi singkat.
- Tombol View Details.
- Tombol Add to Favorites.

Gunakan layout grid responsif.

Desktop: 3 kolom.
Tablet: 2 kolom.
Mobile: 1 kolom.

Tambahkan fitur:
- Filter kategori.
- Filter lokasi.
- Sorting berdasarkan nama.
- Sorting berdasarkan popularitas.
- Search.
- Pagination sederhana atau Load More.

## 6.6 Destination Detail

Ketika pengguna memilih destinasi, tampilkan detail lengkap.

Informasi:
- Nama destinasi.
- Foto utama.
- Galeri foto.
- Lokasi.
- Kategori.
- Deskripsi lengkap.
- Daya tarik utama.
- Aktivitas yang dapat dilakukan.
- Tips berkunjung.
- Informasi harga tiket jika tersedia.
- Link Google Maps.

Tambahkan tombol:
- Add to Favorites.
- Back to Explore.
- Open Google Maps.

Data yang belum diverifikasi harus diberi keterangan atau tidak ditampilkan. Jangan mengarang harga tiket maupun jam operasional.

## 6.7 Favorite System

Pengguna dapat menyimpan destinasi favorit.

Ketentuan:
- Tombol favorit dapat diaktifkan dan dinonaktifkan.
- Data favorit tersimpan menggunakan LocalStorage.
- Favorit tetap tersedia setelah browser di-refresh.
- Halaman Favorites menampilkan seluruh destinasi tersimpan.
- Pengguna dapat menghapus favorit.

Jika belum ada favorit, tampilkan empty state:

"Belum ada destinasi favorit."

CTA:
"Mulai Jelajahi"

## 6.8 About Section

Buat bagian tentang JelajahNusa.

Konten:
- Penjelasan singkat platform.
- Visi dan misi.
- Alasan menggunakan JelajahNusa.
- Statistik jumlah destinasi (berdasarkan data aktual di project).

## 6.9 Footer

Footer menampilkan:
- Logo JelajahNusa.
- Tagline.
- Navigation links.
- Social media links.
- Copyright.
- Back to Top button.

---

# 7. INITIAL DESTINATION DATA

Gunakan minimal 12 destinasi wisata Indonesia berikut sebagai data awal:

1. Nusa Penida — Bali — Pantai.
2. Uluwatu — Bali — Budaya / Pantai.
3. Ubud — Bali — Budaya.
4. Gunung Bromo — Jawa Timur — Pegunungan.
5. Kawah Ijen — Jawa Timur — Pegunungan.
6. Candi Borobudur — Jawa Tengah — Budaya.
7. Raja Ampat — Papua Barat Daya — Pulau.
8. Labuan Bajo — Nusa Tenggara Timur — Pulau.
9. Danau Toba — Sumatera Utara — Wisata Alam.
10. Taman Nasional Komodo — Nusa Tenggara Timur — Wisata Alam.
11. Tumpak Sewu — Jawa Timur — Air Terjun.
12. Pantai Pink — Nusa Tenggara Timur — Pantai.

Setiap data destinasi harus memiliki struktur:

- id
- name
- slug
- location
- province
- category
- description
- image
- gallery
- highlights
- activities
- tips
- mapUrl
- popularity
- keywords (opsional — array string untuk memperkaya pencarian)
- ticket (opsional — string harga tiket; `null` jika belum terverifikasi)

Selain itu, `js/data.js` menyimpan array `categories` berisi `slug`, `name`, `icon`, `image`, dan `description`. Detail tipe data, aturan validasi, dan prosedur penambahan destinasi dijelaskan di bab 21.

Jangan membuat data destinasi berulang atau menggunakan gambar yang tidak sesuai dengan tempatnya.

---

# 8. RESPONSIVE DESIGN

Website harus berjalan dengan baik pada:

### Desktop
- Full navigation.
- Grid tiga kolom.
- Hero dengan komposisi lebar.
- Layout editorial.

### Tablet
- Navigation menyesuaikan layar.
- Grid dua kolom.
- Ukuran typography menyesuaikan.

### Mobile
- Hamburger navigation.
- Grid satu kolom.
- Search input full width.
- Tombol mudah disentuh.
- Tidak ada horizontal overflow.
- Semua gambar menyesuaikan ukuran layar.

Gunakan CSS Media Queries.

---

# 9. ANIMATIONS & INTERACTIONS

Implementasikan animasi yang ringan:

- Smooth scrolling.
- Hover effect pada destination cards.
- Image zoom on hover.
- Fade-in on scroll.
- Button interaction.
- Mobile menu transition.
- Favorite heart animation.
- Loading skeleton jika diperlukan.

Gunakan CSS transitions dan Intersection Observer API.

Hormati prefers-reduced-motion pada sistem pengguna.

Jangan menggunakan animasi berat yang memperlambat website.

---

# 10. PROJECT FOLDER STRUCTURE

Buat struktur folder seperti berikut:

```
jelajahnusa/
│
├── index.html
├── explore.html
├── favorites.html
├── about.html
├── detail.html
│
├── assets/
│   ├── images/
│   └── icons/
│
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── components.css
│
├── js/
│   ├── main.js
│   ├── data.js
│   ├── search.js
│   ├── favorites.js
│   ├── explore.js
│   └── detail.js
│
├── tools/            (opsional — skrip bantu QA & pengolahan gambar, bukan bagian runtime)
│   ├── qa.mjs
│   ├── optimize.mjs
│   ├── fetch-images.mjs
│   └── image-credits.json
│
└── README.md
```

Kamu boleh menyesuaikan struktur jika ada alasan teknis, tetapi pertahankan pemisahan antara HTML, CSS, data, dan JavaScript.

Catatan:
- `detail.html` adalah halaman tujuan setiap destinasi dengan URL `detail.html?slug=<slug>`.
- Folder `tools/` bersifat opsional dan tidak boleh menjadi dependensi runtime; website harus tetap berjalan penuh tanpa folder tersebut.
- `README.md` wajib memuat cara menjalankan lokal, cara deploy, struktur project, dan atribusi/kredit gambar.

---

# 11. PERFORMANCE & ACCESSIBILITY

Persyaratan:
- Gunakan semantic HTML.
- Gunakan alt text pada gambar.
- Gunakan lazy loading untuk gambar non-hero.
- Optimalkan ukuran gambar.
- Hindari JavaScript yang tidak diperlukan.
- Pastikan tombol memiliki accessible labels.
- Pastikan kontras teks mudah dibaca.
- Gunakan struktur heading yang benar.
- Pastikan navigasi dapat digunakan melalui keyboard.
- Tidak ada broken images.
- Tidak ada error JavaScript di console.

---

# 12. SEO REQUIREMENTS

Implementasikan:
- Unique page title.
- Meta description.
- Meta viewport.
- Open Graph metadata.
- Semantic headings.
- Descriptive image alt text.
- Favicon.
- Descriptive URL atau slug destinasi.

---

# 13. FUNCTIONAL REQUIREMENTS

Sebelum project dinyatakan selesai, pastikan:

[ ] Navigation berfungsi.
[ ] Mobile menu berfungsi.
[ ] Search berfungsi.
[ ] Filter kategori berfungsi.
[ ] Filter lokasi berfungsi.
[ ] Sorting berfungsi.
[ ] Destination cards menampilkan data.
[ ] Detail destinasi dapat dibuka.
[ ] Favorite dapat ditambahkan.
[ ] Favorite dapat dihapus.
[ ] Favorite tersimpan setelah refresh.
[ ] Google Maps link berfungsi.
[ ] Responsive pada desktop, tablet, dan mobile.
[ ] Tidak ada broken images.
[ ] Tidak ada error di console.

---

# 14. DEVELOPMENT PHASES

Kerjakan secara bertahap:

### Phase 1 — Foundation
- Setup project.
- Buat struktur folder.
- Siapkan design system.
- Buat navigation dan footer.

### Phase 2 — Main Interface
- Buat hero section.
- Buat category section.
- Buat destination catalog.
- Buat about section.

### Phase 3 — Functionality
- Implementasikan search.
- Implementasikan filter.
- Implementasikan sorting.
- Implementasikan destination details.
- Implementasikan favorites dengan LocalStorage.

### Phase 4 — Responsive & Animation
- Implementasikan mobile navigation.
- Responsive layout.
- Hover effects.
- Scroll animations.

### Phase 5 — Quality Assurance
- Uji seluruh fitur.
- Periksa console.
- Periksa semua gambar.
- Uji LocalStorage.
- Uji responsive.
- Perbaiki bug.

---

# 15. FINAL ACCEPTANCE CRITERIA

Project dianggap selesai jika:

1. Semua halaman utama dapat diakses.
2. Seluruh fitur inti berjalan tanpa backend.
3. Data destinasi ditampilkan secara dinamis dari data.js.
4. Pencarian dan filter menghasilkan data yang benar.
5. Favorites berjalan menggunakan LocalStorage.
6. Tampilan profesional dan konsisten.
7. Responsive di berbagai perangkat.
8. Tidak ada error JavaScript yang mengganggu.
9. Website dapat dijalankan secara lokal melalui VS Code Live Server.
10. Website siap di-deploy melalui GitHub Pages atau Netlify.

---

# 16. INSTRUCTIONS FOR AI CODING AGENT

Ikuti instruksi berikut selama proses pengembangan:

1. Baca seluruh PRD sebelum menulis kode.
2. Analisis kebutuhan dan struktur project terlebih dahulu.
3. Buat seluruh folder dan file yang dibutuhkan.
4. Jangan membuat semua kode dalam satu file.
5. Pisahkan HTML, CSS, JavaScript, dan data.
6. Implementasikan semua fitur yang tercantum.
7. Gunakan data destinasi yang konsisten.
8. Jangan menggunakan placeholder untuk fitur utama yang seharusnya berfungsi.
9. Jangan membuat tombol yang hanya menjadi dekorasi.
10. Jangan menghapus fitur yang sudah selesai ketika memperbaiki bagian lain.
11. Pastikan semua link internal menggunakan path yang benar.
12. Gunakan kode yang bersih, mudah dibaca, dan mudah dikembangkan.
13. Jika terdapat keputusan teknis yang belum ditentukan, pilih solusi paling sederhana dan stabil.
14. Jangan berhenti setelah membuat tampilan awal. Selesaikan fungsionalitas dan lakukan pengujian.

**IMPORTANT FINAL INSTRUCTION:**

Bangun JelajahNusa sebagai produk website travel discovery yang benar-benar dapat digunakan, bukan hanya mockup atau desain statis.

Prioritaskan kualitas visual, fungsionalitas, konsistensi desain, dan pengalaman pengguna.

Mulai dengan menganalisis PRD, kemudian buat struktur project dan implementasikan secara bertahap sampai seluruh acceptance criteria terpenuhi.

---

# 17. GLOSARIUM

| Istilah | Definisi |
|---|---|
| Destinasi | Satu objek wisata yang terdaftar di `JN_DATA.destinations` dan memiliki halaman detail. |
| Kategori | Pengelompokan destinasi: Pantai, Pegunungan, Budaya, Air Terjun, Pulau, Wisata Alam. |
| Slug | Identitas URL ramah-pembaca, huruf kecil, dipisah tanda hubung `-`, unik untuk destinasi dan kategori. |
| Popularitas | Skor bilangan bulat 0–100 yang menjadi dasar sorting "populer". Bukan data real-time; merupakan penilaian editorial statis. |
| Katalog | Komponen grid destinasi beserta toolbar pencarian, filter, sorting, counter, dan Load More di `index.html` dan `explore.html`. |
| Suggestion | Daftar maksimal 5 destinasi yang muncul di bawah input pencarian saat pengguna mengetik. |
| Favorit | Destinasi yang disimpan pengguna di LocalStorage browser melalui tombol hati. |
| Empty state | Tampilan informasi ketika tidak ada data yang bisa ditampilkan (pencarian kosong, favorit kosong). |
| Deep link | URL yang membuka state tertentu secara langsung, misalnya `explore.html?category=budaya` atau `detail.html?slug=gunung-bromo`. |
| Verified / unverified | Status informasi (harga tiket, jam operasional) yang sudah atau belum diverifikasi ke sumber resmi. Data unverified tidak boleh ditampilkan seolah-olah fakta. |
| Page size | Jumlah kartu yang ditampilkan per batch Load More. Nilai default: 6. |
| Toast | Notifikasi singkat non-blocking di pojok layar, misalnya konfirmasi favorit ditambahkan/dihapus. |
| Breakpoint | Titik lebar layar tempat layout berubah (lihat Lampiran 40.4). |

---

# 18. USER STORIES & USER JOURNEY

## 18.1 User Stories

Prioritas menggunakan MoSCoW: **Must** (wajib untuk rilis), **Should** (penting, boleh menyusul), **Could** (nice to have).

| ID | Sebagai | Saya ingin | Agar | Prioritas |
|---|---|---|---|---|
| US-01 | Wisatawan | mencari destinasi berdasarkan nama, kota, provinsi, atau kategori | menemukan tempat yang saya incar tanpa menelusuri seluruh katalog | Must |
| US-02 | Wisatawan | melihat saran destinasi saat mengetik di kolom pencarian | bisa langsung membuka destinasi yang dimaksud | Must |
| US-03 | Wisatawan | menyaring destinasi berdasarkan kategori | melihat pilihan yang sesuai suasana perjalanan | Must |
| US-04 | Wisatawan | menyaring destinasi berdasarkan provinsi | merencanakan perjalanan sesuai lokasi | Must |
| US-05 | Wisatawan | mengurutkan destinasi berdasarkan nama dan popularitas | menemukan yang paling relevan lebih cepat | Must |
| US-06 | Wisatawan | membuka halaman detail destinasi | membaca deskripsi lengkap, daya tarik, aktivitas, dan tips | Must |
| US-07 | Wisatawan | melihat galeri foto destinasi | menilai destinasi sebelum memutuskan | Must |
| US-08 | Wisatawan | membuka lokasi destinasi di Google Maps | merencanakan rute perjalanan | Must |
| US-09 | Wisatawan | menambah dan menghapus destinasi favorit | menandai destinasi incaran | Must |
| US-10 | Wisatawan | favorit tetap tersimpan setelah refresh atau browser ditutup | tidak kehilangan pilihan | Must |
| US-11 | Wisatawan | melihat semua favorit di satu halaman | mengelola daftar rencana perjalanan | Must |
| US-12 | Wisatawan | membagikan tautan hasil filter atau halaman detail | merekomendasikan destinasi ke teman | Should |
| US-13 | Wisatawan | membuka link detail yang salah dan mendapat penjelasan jelas | tidak bingung dan bisa kembali menjelajah | Should |
| US-14 | Pengguna mobile | menjelajah nyaman di layar kecil | tetap bisa mencari, memfilter, dan menyimpan favorit | Must |
| US-15 | Pengguna keyboard / screen reader | mengoperasikan seluruh fitur tanpa mouse | situs dapat digunakan secara inklusif | Should |
| US-16 | Pengunjung | memahami apa itu JelajahNusa dan kredibilitas datanya di halaman About | percaya menggunakan situs | Should |

## 18.2 Alur Utama (User Journey)

### Flow A — Cari → Detail → Favorit → Favorites
1. Pengguna di beranda mengetik `Bali` di hero search.
2. Sistem menampilkan maksimal 5 saran destinasi yang cocok dan tautan "Lihat semua hasil untuk 'Bali'".
3. Pengguna memilih saran → membuka `detail.html?slug=<slug>`.
4. Pengguna menekan **Tambah ke Favorit** → tombol berubah menjadi aktif, label berubah, toast "X ditambahkan ke favorit." muncul.
5. Pengguna menekan **Lihat Favorit Saya** → `favorites.html` menampilkan destinasi yang disimpan.
6. Setelah refresh, destinasi tetap ada di Favorites.

### Flow B — Kategori → Explore → Filter → Load More
1. Pengguna menekan kartu kategori **Budaya** di beranda → `explore.html?category=budaya`.
2. Chip **Budaya** otomatis aktif; counter menampilkan jumlah hasil yang sesuai.
3. Pengguna mengubah lokasi, pencarian, atau sorting → URL diperbarui otomatis tanpa reload.
4. Pengguna menekan **Tampilkan Lebih Banyak** → batch berikutnya (6 destinasi) tampil.
5. Pengguna me-refresh atau membagikan URL → state filter yang sama persis terbuka kembali.

### Flow C — Pencarian dari Navbar di Halaman Mana Pun
1. Pengguna menekan ikon search di navbar → overlay pencarian terbuka dan fokus pindah ke input.
2. Pengguna mengetik kata kunci → saran muncul real-time.
3. `Enter` → membuka `explore.html?q=<kata kunci>`.
4. `Escape`, tombol tutup, atau klik backdrop → overlay tertutup dan fokus kembali ke tombol search.

### Flow D — Deep Link Detail
- Slug valid → halaman detail destinasi dirender, judul dokumen diperbarui.
- Tanpa `slug` atau slug tidak dikenal → state "Destinasi tidak ditemukan" dengan CTA kembali ke Explore.

### Flow E — Hapus Favorit
- Dari kartu di halaman Favorites atau dari halaman detail, pengguna menekan tombol favorit → favorit terhapus, tombol kembali non-aktif, toast tampil.
- Jika daftar menjadi kosong → empty state "Belum ada destinasi favorit." dengan CTA "Mulai Jelajahi".

---

# 19. INFORMATION ARCHITECTURE & URL CONTRACT

## 19.1 Sitemap

| Halaman | File | URL | Peran | Menu Aktif |
|---|---|---|---|---|
| Home | `index.html` | `index.html` | Landing page: hero, kategori, katalog, tentang, CTA | Home |
| Explore | `explore.html` | `explore.html` | Katalog penuh dengan filter/sorting yang tersinkron ke URL | Explore |
| Destination Detail | `detail.html` | `detail.html?slug=<slug>` | Detail lengkap satu destinasi | Explore (induk) |
| Favorites | `favorites.html` | `favorites.html` | Daftar favorit pengguna | Favorites |
| About | `about.html` | `about.html` | Profil, visi-misi, statistik, transparansi | About |
| 404 (rekomendasi hosting) | `404.html` | any unknown path | Halaman error statis untuk hosting | — |

Anchor di beranda: `index.html#categories`, `index.html#destinations`, `index.html#tentang`. Menu **Destinations** di navbar mengarah ke `index.html#destinations`.

## 19.2 Kontrak Query Parameter

| Halaman | Parameter | Tipe | Nilai valid | Default | Perilaku jika tidak valid |
|---|---|---|---|---|---|
| `explore.html` | `q` | string | teks bebas, di-trim | kosong | Tetap dipakai sebagai kata kunci pencarian; hasil kosong menampilkan empty state |
| `explore.html` | `category` | string | `pantai`, `pegunungan`, `budaya`, `air-terjun`, `pulau`, `wisata-alam`, `all` | `all` | Fallback ke `all` |
| `explore.html` | `location` | string | nama `province` persis seperti di `data.js` (contoh: `Jawa Timur`) | `all` | Fallback ke `all` |
| `explore.html` | `sort` | string | `popular-desc`, `popular-asc`, `name-asc`, `name-desc` | `popular-desc` | Fallback ke `popular-desc` |
| `detail.html` | `slug` | string | slug destinasi yang ada di `data.js` (case-sensitive) | — | Menampilkan state "Destinasi tidak ditemukan" |

Ketentuan sinkronisasi URL:
- Hanya `explore.html` yang menulis state filter ke URL. Katalog di `index.html` tidak mengubah URL.
- Parameter dengan nilai default tidak ditulis ke URL (URL tetap bersih).
- Nilai `q` dan `location` di-encode dengan `encodeURIComponent` / `URLSearchParams`.
- Perubahan filter menggunakan `history.replaceState` sehingga tidak menumpuk entri history; tombol Back tetap mengembalikan pengguna ke halaman sebelumnya.
- Membuka URL explore dengan parameter valid harus menghasilkan tampilan filter dan hasil yang identik dengan mengatur filter secara manual (deep-linkable).

## 19.3 Aturan Penamaan & Path Internal
- Semua link internal menggunakan **path relatif** (mis. `explore.html`, `assets/images/...`), bukan path absolut (`/explore.html`), agar tetap berjalan saat di-deploy di subfolder GitHub Pages.
- URL detail selalu dibangun dari `slug`, bukan dari `id` atau nama.
- Link eksternal (Google Maps) menggunakan `https://`, `target="_blank"`, dan `rel="noopener noreferrer"`.

---

# 20. SPESIFIKASI PER HALAMAN

## 20.1 Home (`index.html`)

Urutan section:
1. **Header/Navbar** — logo, link Home, Explore, Destinations, Favorites, About, ikon search, tombol hamburger (mobile).
2. **Hero** — headline "Temukan Keindahan Indonesia.", subheadline, CTA "Explore Destinations" dan "Discover More", foto latar resolusi tinggi, overlay gelap, search input dengan suggestions, quick keyword chips (minimal `Bali`, `pantai`, `Jawa Timur`), info lokasi mengambang.
3. **Kategori** (`#categories`) — 6 kartu kategori; setiap kartu menampilkan gambar, ikon, nama, jumlah destinasi aktual (dari `data.js`), tombol panah; klik menuju `explore.html?category=<slug>`.
4. **Katalog Destinasi** (`#destinations`) — toolbar (search, filter lokasi, sorting, reset, chips kategori dengan counter), counter hasil, grid kartu, empty state, tombol Load More. Page size: 6.
5. **Tentang singkat** (`#tentang`) — ringkasan platform, statistik aktual (jumlah destinasi, provinsi, kategori), keunggulan, CTA ke `about.html`/`explore.html`.
6. **Footer** — logo, tagline, deskripsi singkat, kolom Navigasi, Kategori, Media Sosial, copyright dengan tahun berjalan otomatis, tombol Back to Top.

Konten hero wajib menampilkan gambar yang benar-benar dimuat (bukan gambar eksternal acak) dan tetap terbaca di atas foto (kontras teks minimal 4.5:1 untuk teks normal).

## 20.2 Explore (`explore.html`)

1. **Page hero** — kicker "Explore Destinations", H1 "Jelajahi destinasi Indonesia.", deskripsi singkat.
2. **Katalog** (`data-page="explore"`, `data-page-size="6"`) — struktur sama dengan katalog beranda, dengan tambahan:
   - State awal dibaca dari query parameter (lihat 19.2).
   - Setiap perubahan filter/search/sort memperbarui URL.
   - Counter: "Menampilkan **X** dari **Y** destinasi" atau "Tidak ada destinasi yang cocok".
3. **Empty state** — ikon, judul "Tidak ada destinasi ditemukan.", saran mengubah kata kunci/menekan Reset Filter. Grid disembunyikan, Load More disembunyikan.
4. **Footer** — sama dengan beranda.

## 20.3 Destination Detail (`detail.html`)

Struktur yang dirender dari `detailRoot`:

1. **Hero detail**
   - Breadcrumb: Home / Explore / `<Kategori>` (link ke `explore.html?category=<slug>`) / `<Nama>` (`aria-current="page"`).
   - Latar foto utama destinasi + overlay.
   - Meta: lokasi (`location`, `province`), kategori, popularitas (`N/100`).
   - H1 nama destinasi.
   - Lead: kalimat pertama `description`.
   - Tombol aksi: **Tambah ke Favorit** (toggle, `aria-pressed`), **Open Google Maps**, **Back to Explore**.
2. **Galeri foto** — foto utama + thumbnail (minimal 4 foto per destinasi); klik thumbnail mengganti foto utama dan alt text-nya; thumbnail aktif ditandai `aria-pressed="true"`.
3. **Blok konten** — "Tentang `<Nama>`" (deskripsi lengkap, dipecah per paragraf), "Daya Tarik Utama" (`highlights`), "Aktivitas yang Dapat Dilakukan" (`activities`), "Tips Berkunjung" (`tips`).
4. **Sidebar informasi** — kartu "Informasi Destinasi": Lokasi, Kategori, Popularitas `N / 100`, Harga Tiket (nilai `ticket` atau teks "Belum tersedia" bila `null`), catatan disclaimer bahwa harga tiket dan jam operasional belum diverifikasi, tombol **Open Google Maps**; kartu "Simpan Destinasi Ini" dengan CTA ke `favorites.html` dan `explore.html`.
5. **State tidak ditemukan** — pengganti seluruh konten di atas bila slug kosong/tidak dikenal: kicker "Destinasi tidak ditemukan", H1 "Halaman yang kamu cari tidak ada.", paragraf penjelasan, CTA "Kembali ke Explore". Tidak boleh ada error JavaScript di console.
6. **Metadata dinamis** — `document.title` menjadi `<Nama> — <Provinsi> | JelajahNusa`; meta description dan `og:title`/`og:description` diperbarui dari deskripsi destinasi (dipotong ±156 karakter).

Aturan konten: jangan menampilkan jam operasional atau harga tiket yang tidak ada di data. Jika `ticket` kosong, tampilkan "Belum tersedia" dan disclaimer.

## 20.4 Favorites (`favorites.html`)

1. **Page hero** — H1 "Destinasi favoritmu." dan deskripsi.
2. **Ringkasan** — jika ada favorit: "Kamu menyimpan **N** destinasi favorit..." + tombol "Tambah Destinasi Lain" ke `explore.html`.
3. **Grid kartu favorit** — menggunakan komponen kartu yang sama dengan katalog; urutan mengikuti urutan data di `data.js`.
4. **Aksi hapus** — tombol favorit pada kartu menghapus destinasi dari daftar (dan dari LocalStorage) lalu me-render ulang halaman tanpa reload; toast konfirmasi tampil.
5. **Empty state** — ikon hati, judul "Belum ada destinasi favorit.", paragraf penjelasan bahwa favorit tersimpan setelah refresh, CTA "Mulai Jelajahi" ke `explore.html`.
6. **Footer** — sama dengan beranda.

## 20.5 About (`about.html`)

1. **Page hero** — H1 "Kenali JelajahNusa." + deskripsi.
2. **Statistik aktual** — jumlah destinasi, provinsi, kategori (dihitung dari `data.js`, bukan hardcode).
3. **Tentang, visi, misi** — penjelasan singkat platform, visi, misi.
4. **Alasan menggunakan JelajahNusa** — minimal 3 poin (mis. tanpa backend, cepat, fokus Indonesia).
5. **Transparansi konten** — penjelasan bahwa data bersifat statis/edukatif dan informasi harus diverifikasi ke sumber resmi.
6. **CTA penutup** — ajakan mulai menjelajah.
7. **Footer**.

## 20.6 Header & Footer (Shared)

**Header**
- Sticky di semua halaman; background berubah menjadi semi-transparan ketika halaman di-scroll.
- Mobile (< breakpoint tablet): tombol hamburger dengan `aria-expanded` dan `aria-controls`; menu mobile dapat ditutup dengan klik link, Escape, klik di luar menu, atau resize ke desktop.
- Item aktif ditandai `aria-current="page"` dan class aktif; pada halaman detail, menu Explore yang aktif.
- Overlay search: buka/tutup, fokus otomatis ke input, `aria-hidden` dan `aria-expanded` sinkron, Escape menutup dan mengembalikan fokus ke tombol pemicu.
- Skip link "Lewati ke konten utama" menuju `#main` (lihat bab 27).

**Footer**
- Logo, tagline, deskripsi, kolom Navigasi, Kategori (link ke `explore.html?category=<slug>`), Media Sosial.
- Copyright dengan tahun berjalan (diisi otomatis via `data-year`).
- Tombol Back to Top (`#backToTop`) yang muncul setelah pengguna melakukan scroll dan mengembalikan posisi ke atas dengan halus.

## 20.7 Halaman 404 (Rekomendasi)
Saat di-deploy ke Netlify/GitHub Pages, sediakan `404.html` statis dengan gaya yang sama: pesan tidak ditemukan, link ke Home dan Explore. Hosting statis tidak dapat melakukan redirect dinamis; halaman 404 memperbaiki pengalaman tautan rusak.

---

# 21. DATA MODEL & CONTENT SCHEMA

## 21.1 Struktur Data Global

`js/data.js` mengekspor satu objek global:

```js
window.JN_DATA = {
  categories: [ /* Category */ ],
  destinations: [ /* Destination */ ]
};
```

`data.js` harus dimuat **sebelum** script lain yang membutuhkannya (`search.js`, `explore.js`, `detail.js`, `favorites.js`, `main.js`).

## 21.2 Schema Category

| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| `slug` | string | Ya | huruf kecil, kebab-case, unik; dipakai sebagai nilai `?category=` |
| `name` | string | Ya | harus sama persis dengan `destination.category` |
| `icon` | string | Ya | path relatif ke SVG di `assets/icons/` |
| `image` | string | Ya | path relatif ke gambar representatif kategori |
| `description` | string | Ya | 1 kalimat, bahasa Indonesia |

Daftar kategori baku beserta slug:

| Kategori | Slug | Jumlah awal |
|---|---|---|
| Pantai | `pantai` | 2 |
| Pegunungan | `pegunungan` | 2 |
| Budaya | `budaya` | 3 |
| Air Terjun | `air-terjun` | 1 |
| Pulau | `pulau` | 2 |
| Wisata Alam | `wisata-alam` | 2 |

Jumlah di atas adalah data awal; angka yang ditampilkan di UI wajib dihitung dinamis dari `destinations`.

## 21.3 Schema Destination

| Field | Tipe | Wajib | Aturan / Contoh |
|---|---|---|---|
| `id` | number | Ya | bilangan bulat positif, unik |
| `name` | string | Ya | nama destinasi, Title Case |
| `slug` | string | Ya | kebab-case, unik, diturunkan dari `name` |
| `location` | string | Ya | kota/kabupaten + keterangan, mis. `Nusa Penida, Klungkung` |
| `province` | string | Ya | nama provinsi baku; satu nilai saja (bukan array) |
| `category` | string | Ya | harus sama dengan salah satu `categories[].name` |
| `description` | string | Ya | 3–5 kalimat bahasa Indonesia, informatif tanpa klaim harga/jam yang belum terverifikasi |
| `image` | string | Ya | path relatif foto utama, mis. `assets/images/nusa-penida-1.jpg` |
| `gallery` | string[] | Ya | minimal 4 path gambar; item pertama sebaiknya sama dengan `image` |
| `highlights` | string[] | Ya | 3–5 poin daya tarik utama |
| `activities` | string[] | Ya | 3–5 aktivitas yang dapat dilakukan |
| `tips` | string[] | Ya | 3–5 tips praktis |
| `mapUrl` | string | Ya | URL Google Maps `https://www.google.com/maps/search/?api=1&query=...` dengan query nama tempat + kota/provinsi |
| `popularity` | number | Ya | bilangan bulat 0–100; unik atau boleh sama, tidak wajib berbeda |
| `keywords` | string[] | Opsional | kata kunci tambahan untuk pencarian (nama alternatif, fitur, aktivitas) |
| `ticket` | string \| null | Opsional | teks harga tiket jika sudah terverifikasi; `null` jika belum/tidak tersedia |

Field opsional lain yang boleh ditambahkan di masa depan: `openingHours` (string \| null), `bestTime` (string), `coordinates` (`{ lat, lng }`), `lastVerified` (ISO date), `imageCredit` (string). Jika ditambahkan, wajib didokumentasikan di PRD ini dan ditangani UI (termasuk state kosong).

## 21.4 Aturan Penamaan & Aset
- Slug destinasi: lowercase, hanya `a-z`, `0-9`, `-`; contoh `taman-nasional-komodo`.
- Nama file gambar destinasi: `<slug>-<urutan>.jpg`, urutan `1..4`; gambar hero: `hero.jpg`.
- Nama file ikon kategori: `<slug-kategori>.svg`; favicon: `assets/icons/favicon.svg`.
- Tidak boleh ada dua destinasi dengan slug atau id yang sama; tidak boleh ada dua file gambar identik untuk destinasi berbeda.
- Semua path aset relatif dan case-sensitive (huruf kecil) agar aman di hosting Linux/GitHub Pages.

## 21.5 Verifikasi Data & Disclaimer
- Data yang belum diverifikasi (harga tiket, jam operasional) **tidak boleh dikarang**. Tampilkan "Belum tersedia" atau tidak ditampilkan sama sekali.
- Halaman detail wajib menampilkan catatan bahwa informasi harga tiket dan jam operasional belum diverifikasi dan harus dicek ke sumber resmi.
- Jangan mencantumkan klaim medis, keselamatan, atau legal yang tidak bersumber.
- Jika suatu saat data terverifikasi ditambahkan, sertakan sumber dan tanggal verifikasi (`lastVerified`).

## 21.6 Spesifikasi Gambar
- Foto hero: lebar 2200 px, JPEG progressive, kualitas sekitar 72, target < 600 KB.
- Foto destinasi: lebar maksimal 1400 px, JPEG progressive, kualitas sekitar 76, target < 400 KB per file.
- Thumbnail memakai file yang sama dengan `gallery` (bukan file terpisah) dan dimuat `loading="lazy"`.
- Setiap `<img>` wajib memiliki `alt` deskriptif (kecuali gambar dekoratif dengan `alt=""` + `aria-hidden="true"`), atribut `width` dan `height` untuk mencegah layout shift.
- Sumber gambar harus jelas lisensinya (mis. Wikimedia Commons). Kredit/sumber gambar dicatat di `tools/image-credits.json` atau `README.md`.

## 21.7 Prosedur Menambahkan Destinasi Baru
1. Tentukan `id` baru (berurutan) dan `slug` unik.
2. Tambahkan foto ke `assets/images/` dengan nama `<slug>-1..4.jpg`, ukuran sesuai 21.6.
3. Tulis objek destinasi lengkap sesuai schema 21.3.
4. Pastikan `category` cocok dengan `categories[].name` dan `province` konsisten dengan data yang ada (atau tambahkan provinsi baru).
5. Isi `mapUrl` dari nama tempat + kota/provinsi.
6. Jalankan validasi data (checklist 21.8) dan QA (bab 33).
7. Periksa jumlah kategori/statistik di beranda dan About otomatis bertambah.
8. Perbarui dokumentasi kredit gambar bila perlu.

## 21.8 Checklist Validasi Integritas Data
- [ ] Semua `id` unik dan berupa angka.
- [ ] Semua `slug` unik dan sesuai pola kebab-case.
- [ ] Setiap `category` destinasi ada di `categories`.
- [ ] Setiap `province` konsisten (tidak ada variasi ejaan untuk provinsi yang sama).
- [ ] Semua file `image` dan `gallery` benar-benar ada di `assets/images/`.
- [ ] `gallery.length >= 4`, `highlights/activities/tips` masing-masing 3–5 item.
- [ ] `popularity` 0–100 dan berupa bilangan bulat.
- [ ] `mapUrl` berawalan `https://www.google.com/maps/`.
- [ ] Tidak ada deskripsi yang memuat harga tiket/jam operasional yang belum diverifikasi.

---

# 22. SPESIFIKASI PENCARIAN

## 22.1 Normalisasi Query
1. Ubah ke huruf kecil.
2. Normalisasi Unicode NFD dan buang tanda diakritik.
3. Ganti karakter non-alfanumerik dengan spasi.
4. Trim spasi berlebih.
5. Pecah menjadi token berdasarkan spasi.

Contoh: `"  Pantai  Pink "` → token `["pantai", "pink"]`.

## 22.2 Field yang Dicari
Teks pencarian destinasi dibentuk dari gabungan: `name`, `slug`, `location`, `province`, `category`, `keywords[]`. Pencocokan substring case-insensitive.

## 22.3 Logika Pencocokan
- Query kosong → kembalikan seluruh destinasi (salinan).
- Semua token query harus ditemukan di teks destinasi (logika AND). Contoh: `bali pantai` cocok dengan destinasi yang memuat "bali" dan "pantai".
- Urutan hasil mengikuti urutan data (sebelum sorting katalog diterapkan).

## 22.4 Perilaku UI
| Konteks | Perilaku |
|---|---|
| Hero search (beranda) | Real-time saat mengetik; maks. 5 saran; link "Lihat semua hasil untuk '<query>'" ke `explore.html?q=<query>`; Enter → `explore.html?q=<query>` (atau `explore.html` jika kosong); Escape menutup saran; klik di luar menutup saran |
| Overlay search (navbar) | Sama seperti hero; overlay dibuka via ikon search, fokus otomatis ke input; ditutup via Escape, tombol tutup, atau klik backdrop; fokus kembali ke tombol pemicu |
| Katalog (beranda & explore) | Input `type="search"` menyaring kartu secara real-time, digabung dengan filter kategori, lokasi, dan sorting |
| Suggestion item | Menampilkan thumbnail (52×52, lazy), nama, `location · category`; seluruh item adalah link ke `detail.html?slug=<slug>` |
| Suggestion kosong | Pesan "Tidak ada destinasi yang cocok dengan '<query>'. Coba kata kunci lain seperti Bali, pantai, atau Jawa Timur." |
| Search kosong di katalog | Semua destinasi ditampilkan (sesuai filter lain) |

## 22.5 Contoh Wajib (Acceptance)
Input `Bali` → minimal menampilkan Nusa Penida, Uluwatu, Ubud.
Input `jawa timur` → Gunung Bromo, Kawah Ijen, Tumpak Sewu.
Input `air terjun` → Tumpak Sewu.
Input `xyz` → empty state tanpa error.

## 22.6 Ketentuan Teknis & Aksesibilitas
- Tidak ada dependensi eksternal; pencarian murni JavaScript.
- Input pencarian wajib memiliki label (visual atau `.visually-hidden`) dan `aria-label`.
- Kotak saran/status hasil menggunakan `role="status"` atau `aria-live="polite"` agar perubahan diumumkan screen reader.
- Saran dapat diakses dengan keyboard (Tab/Shift+Tab, Enter, Escape). Navigasi panah opsional (Could).
- Query panjang (mis. > 100 karakter) tidak boleh menyebabkan error atau lag; tidak perlu dibatasi secara kaku tetapi harus aman.
- Karakter khusus HTML (`<`, `>`, `&`, `"`, `'`) di query wajib di-escape sebelum dimasukkan ke HTML.

---

# 23. SPESIFIKASI FILTER, SORTING & LOAD MORE

## 23.1 Filter Kategori
- Berupa deretan chip: `Semua (N)` + 6 kategori dengan jumlah masing-masing.
- Single-select; default `Semua` (`all`).
- Setiap chip memiliki `aria-pressed` (`true` untuk aktif).
- Jumlah pada chip dihitung dari seluruh `destinations` (bukan dari hasil filter saat ini).
- Klik kartu kategori di beranda → `explore.html?category=<slug>` (chip kategori otomatis aktif).

## 23.2 Filter Lokasi
- Dropdown dengan opsi "Semua Lokasi" (`all`) + daftar `province` unik dari data, diurutkan alfabetis (`localeCompare` dengan locale `id`).
- Single-select; default `all`.
- Nilai URL `location` harus sama persis dengan nama provinsi di data.

## 23.3 Sorting
| Value | Label UI | Urutan |
|---|---|---|
| `popular-desc` | Popularitas: Tinggi ke Rendah | `popularity` menurun (default) |
| `popular-asc` | Popularitas: Rendah ke Tinggi | `popularity` menaik |
| `name-asc` | Nama: A – Z | `name` menaik, locale `id` |
| `name-desc` | Nama: Z – A | `name` menurun, locale `id` |

## 23.4 Urutan Evaluasi
1. Ambil seluruh destinasi.
2. Terapkan pencarian `q` (jika ada).
3. Terapkan filter `category` (jika bukan `all`).
4. Terapkan filter `location` (jika bukan `all`).
5. Terapkan sorting.
6. Potong sebanyak `visible` (lihat 23.5) untuk ditampilkan.

Semua kondisi filter digabung dengan logika AND.

## 23.5 Load More & Counter
- Page size default: 6 (diambil dari atribut `data-page-size` pada `#catalog`).
- Tombol Load More: teks "Tampilkan Lebih Banyak (N lagi)" dan tersembunyi bila tidak ada sisa hasil.
- Setiap klik menambah `visible` sebanyak page size.
- Setiap perubahan pencarian/filter/sorting mereset `visible` ke page size.
- Counter status (`role="status"`, `aria-live="polite"`): "Menampilkan **X** dari **Y** destinasi" atau "Tidak ada destinasi yang cocok".
- Jumlah destinasi saat ini 12, sehingga batch pertama 6 kartu, lalu 6 berikutnya.

## 23.6 Reset Filter
- Tombol "Reset Filter" mengembalikan `q = ''`, `category = 'all'`, `location = 'all'`, `sort = 'popular-desc'`, `visible = page size`.
- Di `explore.html`, URL dibersihkan dari query parameter (kembali ke `explore.html`).
- Kontrol UI disinkronkan ulang dengan state.

## 23.7 Empty State Katalog
- Bila hasil nol: grid disembunyikan, Load More disembunyikan, empty state tampil dengan judul "Tidak ada destinasi ditemukan." dan saran mengubah kata kunci/menekan Reset Filter.
- Counter menampilkan "Tidak ada destinasi yang cocok".

---

# 24. SPESIFIKASI FAVORIT & LOCALSTORAGE

## 24.1 Penyimpanan
| Item | Nilai |
|---|---|
| Key LocalStorage | `jelajahnusa:favorites` |
| Format | JSON array berisi `id` destinasi (number), mis. `[3, 7, 1]` |
| Urutan | Mengikuti urutan penambahan (push ke akhir) |
| Duplikasi | Dicegah: `id` yang sudah ada tidak ditambahkan lagi |
| Isolasi | Per-browser, per-origin; tidak ada sinkronisasi server |

## 24.2 Operasi
- **Toggle(id)** — jika ada: hapus; jika belum: tambahkan. Menulis ke LocalStorage, menyinkronkan semua tombol `.fav-btn` di halaman, memberi tahu listener, dan menampilkan toast.
- **Hapus(id)** — hapus hanya jika ada; idempoten.
- **Baca** — saat load, parse JSON; jika gagal/ bukan array → anggap array kosong; item non-numerik disaring.
- **Tulis** — dibungkus try/catch; bila LocalStorage diblokir (mode privat/penuh), aplikasi tetap berjalan dengan state in-memory tanpa error.

## 24.3 Sinkronisasi UI
- Setiap tombol favorit memiliki `data-id`, class `.fav-btn`, `aria-pressed` (`true`/`false`), `aria-label` dan `title` yang menjelaskan aksi ("Tambahkan X ke favorit" / "Hapus X dari favorit").
- Saat favorit berubah dari halaman lain di tab yang sama, semua tombol di halaman aktif ikut diperbarui.
- Perubahan dari tab lain ditangkap via event `storage` pada key yang sama → state dimuat ulang, tombol dan halaman Favorites diperbarui.
- Animasi pop pada tombol favorit diputar ulang setiap klik (durasi ±500 ms).

## 24.4 Toast
- Satu elemen toast global (`#jnToast`), `role="status"`, `aria-live="polite"`.
- Pesan tambah: "<Nama> ditambahkan ke favorit."
- Pesan hapus: "<Nama> dihapus dari favorit."
- Tampil ±2,4 detik, auto-hide; klik beruntun mereset timer.

## 24.5 Halaman Favorites
- Menampilkan destinasi yang id-nya ada di daftar favorit, dalam urutan data `data.js`.
- Ringkasan jumlah favorit + tombol "Tambah Destinasi Lain" jika daftar tidak kosong.
- Menghapus favorit langsung me-render ulang daftar; jika kosong tampil empty state (lihat 20.4).
- Tidak ada dialog konfirmasi untuk menghapus; aksi dapat dibatalkan dengan menekan tombol favorit lagi (Should: tombol Undo di toast — Could).

## 24.6 Kasus Tepi Favorit
| Kasus | Perilaku yang Diharapkan |
|---|---|
| LocalStorage kosong | Halaman Favorites menampilkan empty state |
| JSON rusak / bukan array | Dianggap kosong; tidak ada error console |
| Berisi id yang tidak ada di data | Diabaikan saat render; tetap tidak error |
| LocalStorage diblokir / penuh | Tetap berfungsi selama sesi (in-memory); tidak crash |
| Favorit diubah di tab lain | Halaman ikut ter-update via `storage` event |
| Refresh halaman | Favorit tetap ada |
| Membuka halaman Favorites langsung tanpa favorit | Empty state + CTA "Mulai Jelajahi" |

---

# 25. STATE, ERROR HANDLING & EDGE CASES

| No | Skenario | Perilaku Wajib |
|---|---|---|
| 1 | `detail.html` tanpa `?slug=` | State "Destinasi tidak ditemukan" + CTA, tanpa error console |
| 2 | `detail.html?slug=tidak-ada` | State tidak ditemukan |
| 3 | `explore.html?category=hantu` | `category` fallback ke `all` |
| 4 | `explore.html?location=Atlantis` | `location` fallback ke `all` |
| 5 | `explore.html?sort=acak` | `sort` fallback ke `popular-desc` |
| 6 | `explore.html?q=` (kosong) | Semua destinasi tampil |
| 7 | Pencarian tanpa hasil | Empty state katalog; di suggestion: pesan tidak cocok |
| 8 | Kategori tanpa destinasi (mis. data berubah) | Chip tetap tampil dengan count 0; hasil kosong bila dipilih → empty state |
| 9 | Semua destinasi terhapus dari data | Halaman tetap tampil tanpa error; statistik 0; empty state |
| 10 | `data.js` gagal dimuat | Minimal halaman statis tetap tampil; tidak boleh ada error yang memblokir seluruh halaman (tampilkan state kosong) |
| 11 | Gambar gagal dimuat / 404 | Tidak boleh ada broken image di build final; jika terjadi, sediakan `onerror` fallback/placeholder (Should) |
| 12 | JavaScript dinonaktifkan | Konten Statis utama (judul, teks, link) tetap dapat dibaca; pesan `<noscript>` disarankan |
| 13 | LocalStorage diblokir | Favorit berjalan in-memory; tidak ada error |
| 14 | URL sangat panjang / query aneh | Tidak crash; konten di-escape |
| 15 | Klik favorit beruntun cepat | Tidak ada duplikasi id; toast menampilkan pesan terakhir |
| 16 | Resize saat menu mobile terbuka | Menu ditutup otomatis saat masuk breakpoint desktop |
| 17 | Pengguna menekan Back setelah memfilter di Explore | Kembali ke halaman sebelumnya (karena replaceState tidak menambah history) |
| 18 | `prefers-reduced-motion` aktif | Animasi/transisi dinonaktifkan atau diminimalkan |
| 19 | Buka situs dari `file://` | Sebaiknya tetap berfungsi; namun cara resmi adalah via server lokal (Live Server) |
| 20 | Hosting di subfolder (GitHub Pages project site) | Semua aset dan link tetap berfungsi karena memakai path relatif |

Prinsip umum: **tidak boleh ada `console.error`**, tidak boleh ada broken image, dan tidak boleh ada tombol/link yang tidak berfungsi (dead control).

---

# 26. SECURITY & PRIVACY

Karena situs statis tanpa backend, fokus keamanan ada pada pencegahan XSS dari data statis, keamanan tautan keluar, dan privasi pengguna.

## 26.1 XSS & Escaping
- Semua nilai yang berasal dari data atau input pengguna (`q`, nama destinasi, deskripsi, tips, dll.) yang disisipkan melalui `innerHTML`/template string **wajib di-escape** (`&`, `<`, `>`, `"`, `'`).
- Hindari `eval`, `new Function`, `document.write`, dan menyisipkan input pengguna mentah ke atribut HTML.
- Atribut `href` dari data (`mapUrl`, path gambar) harus berasal dari sumber tepercaya; jika memungkinkan validasi bahwa `mapUrl` berawalan `https://`.

## 26.2 Tautan Eksternal
- Semua tautan `target="_blank"` wajib memiliki `rel="noopener noreferrer"` (Google Maps, sosial media).
- URL eksternal menggunakan HTTPS.

## 26.3 Privasi
- Tidak ada data pribadi yang dikumpulkan, dikirim, atau disimpan di server.
- Favorit hanya tersimpan di LocalStorage browser pengguna dan tidak pernah dikirim ke pihak ketiga.
- Tidak ada cookie, fingerprinting, atau script pihak ketiga (selain Google Fonts) pada rilis default.
- Jelaskan di halaman About bahwa favorit tersimpan lokal di browser.
- Jika analytics ditambahkan (opsional, bab 32), gunakan yang privacy-friendly dan sampaikan di halaman About/kebijakan privasi.

## 26.4 Hardening Tambahan (Should)
- Sertakan `<meta http-equiv="Content-Security-Policy">` yang mengizinkan hanya sumber sendiri + Google Fonts (font stylesheet & `fonts.gstatic.com`), tanpa `unsafe-eval`.
- Tidak menaruh kredensial/API key apa pun di kode (tidak diperlukan).
- Validasi input pencarian tidak diperlukan untuk keamanan, cukup escaping output.

---

# 27. ACCESSIBILITY (WCAG 2.1 LEVEL AA)

Target minimal: **WCAG 2.1 Level AA**. Gunakan checklist berikut saat implementasi dan QA.

## 27.1 Struktur & Semantik
- `<html lang="id">` di semua halaman.
- Satu `<h1>` per halaman; hierarki heading berurutan tanpa melompati level.
- Landmark: `<header>`, `<nav aria-label="...">`, `<main id="main">`, `<footer>`, `<aside aria-label="...">` untuk sidebar detail.
- Skip link "Lewati ke konten utama" menuju `#main` sebagai elemen fokus pertama.
- Tombol menggunakan `<button type="button">`, navigasi menggunakan `<a href>`.

## 27.2 Keyboard & Fokus
- Seluruh fitur dapat dioperasikan hanya dengan keyboard: navbar, mobile menu, search overlay, chips filter, select, Load More, tombol favorit, thumbnail galeri, Back to Top.
- Indikator fokus terlihat jelas (`:focus-visible`) di semua elemen interaktif; jangan menghapus outline tanpa pengganti.
- Urutan Tab logis mengikuti urutan visual.
- Mobile menu: Escape menutup; fokus tidak terjebak di balik overlay.
- Search overlay: fokus otomatis ke input saat dibuka; Escape menutup dan mengembalikan fokus ke tombol search; `aria-hidden` overlay sinkron dengan state.
- Tidak ada focus trap yang memerangkap pengguna di halaman biasa.

## 27.3 ARIA & Pengumuman Dinamis
- Tombol toggle (favorit, chip kategori, thumbnail galeri) memakai `aria-pressed`.
- Tombol menu mobile memakai `aria-expanded` dan `aria-controls`.
- Link navigasi aktif memakai `aria-current="page"`.
- Counter hasil katalog dan toast memakai `role="status"` / `aria-live="polite"`.
- Ikon dekoratif memakai `aria-hidden="true"` dan gambar dekoratif `alt=""`.
- Ikon tombol tanpa teks wajib memiliki `aria-label` yang deskriptif.
- Overlay pencarian memiliki `aria-hidden` yang benar saat tertutup/terbuka (atau atribut `inert`/`hidden`).

## 27.4 Kontras & Visual
- Teks normal: kontras minimal 4.5:1; teks besar (≥ 18.66px bold atau ≥ 24px): minimal 3:1.
- Komponen UI & batas fokus: minimal 3:1 terhadap latar.
- Jangan mengandalkan warna saja untuk menyampaikan state (favorit aktif juga berubah bentuk/label/aria-pressed; error/empty state memakai teks).
- Teks tetap terbaca di atas foto hero/detail (gunakan overlay/gradient yang cukup).
- Ukuran target sentuh minimal 44×44 CSS px untuk tombol mobile.
- Font body minimal 16px.

## 27.5 Gerak, Zoom & Responsif
- `prefers-reduced-motion: reduce` mematikan/meminimalkan animasi, transisi, smooth scroll, parallax, dan autoplay.
- Konten tetap dapat digunakan pada zoom 200% tanpa kehilangan informasi.
- Tidak ada horizontal overflow pada lebar 320px.

## 27.6 Media & Gambar
- Setiap gambar informatif memiliki `alt` deskriptif; alt galeri mengikuti foto yang sedang tampil.
- Alt tidak diawali "gambar dari" atau "foto" berulang-ulang; contoh: "Pemandangan Nusa Penida di Nusa Penida, Klungkung, Bali".
- `width` dan `height` terpasang untuk mencegah layout shift.
- Teks penting (judul, deskripsi, tips) tidak dirender sebagai gambar.

## 27.7 Pengujian Aksesibilitas
- Otomatis: axe DevTools / Lighthouse Accessibility, target 0 pelanggaran serius/kritis.
- Manual: navigasi keyboard penuh di semua halaman; uji screen reader (NVDA di Windows, VoiceOver di macOS/iOS) untuk minimal alur pencarian, detail, dan favorit.
- Uji dengan mode reduced motion aktif.

---

# 28. PERFORMANCE BUDGET

## 28.1 Target Core Web Vitals & Lighthouse

| Metrik | Target (Mobile, throttled) |
|---|---|
| LCP | ≤ 2.5 detik |
| CLS | ≤ 0.1 |
| INP | ≤ 200 ms |
| Lighthouse Performance (desktop) | ≥ 90 |
| Lighthouse Performance (mobile) | ≥ 80 |
| Lighthouse Accessibility / Best Practices / SEO | ≥ 95 |

## 28.2 Budget Aset

| Aset | Budget |
|---|---|
| HTML per halaman | ≤ 60 KB |
| Total CSS (3 file) | ≤ 60 KB |
| Total JS termasuk `data.js` | ≤ 80 KB |
| `hero.jpg` | ≤ 600 KB, lebar 2200 px |
| Satu foto destinasi | ≤ 400 KB, lebar maks 1400 px |
| Total muatan awal beranda (tanpa gambar lazy) | ≤ 1.2 MB |
| Dependensi runtime pihak ketiga | 0 library JS/CSS (hanya Google Fonts) |

## 28.3 Ketentuan Implementasi
- Hero image dimuat langsung (tidak lazy); foto non-hero memakai `loading="lazy"` dan `decoding="async"`.
- Semua `<img>` memiliki `width` dan `height` (atau rasio aspek setara) untuk mencegah CLS.
- Script dimuat di akhir body atau `defer`; tidak ada script render-blocking yang berat.
- Google Fonts memakai `display=swap` dan `preconnect` ke `fonts.googleapis.com` serta `fonts.gstatic.com`; sediakan fallback font sistem.
- Animasi hanya memakai `transform`/`opacity` bila memungkinkan; tidak ada animasi berat (canvas/WebGL/particle) atau library animasi.
- `IntersectionObserver` dipakai untuk reveal on scroll; konten tetap terlihat bila API tidak didukung.
- Tidak ada gambar eksternal yang di-hotlink pada build final; semua gambar disimpan lokal.
- Minifikasi bukan keharusan (project tanpa build step), namun kode harus bersih dari duplikasi dan komentar berlebihan.

## 28.4 Pengukuran
- Lighthouse (Chrome DevTools, mode Incognito, tanpa ekstensi) pada desktop 1440×900 dan emulasi mobile (Moto G Power / 4x slowdown).
- Cek tab Network dengan throttling "Fast 3G" untuk memastikan hero tetap tampil cepat dan gambar lazy tidak memblokir render.

---

# 29. BROWSER SUPPORT & PROGRESSIVE ENHANCEMENT

## 29.1 Matriks Dukungan

| Browser | Versi Didukung |
|---|---|
| Google Chrome (desktop & Android) | 2 versi terbaru |
| Microsoft Edge | 2 versi terbaru |
| Mozilla Firefox | 2 versi terbaru |
| Safari (macOS & iOS) | 14+ |
| Samsung Internet | 2 versi terbaru |

Minimal baseline: browser dengan dukungan CSS custom properties, `IntersectionObserver`, `URLSearchParams`, `Array.prototype.forEach`, `Element.closest`, dan `JSON`. Tidak ada dukungan untuk IE11.

## 29.2 Progressive Enhancement
- Konten utama (judul, teks, link navigasi) tetap dapat dibaca jika JavaScript gagal/dinonaktifkan; tambahkan `<noscript>` yang menjelaskan bahwa pencarian dan favorit membutuhkan JavaScript.
- Fitur opsional harus dicek keberadaannya sebelum dipakai (feature detection):
  - Tidak ada `IntersectionObserver` → semua elemen `.reveal` langsung tampil.
  - Tidak ada `history.replaceState` → filter explore tetap berfungsi tanpa sinkronisasi URL.
  - Tidak ada `URLSearchParams` → state awal explore memakai default; fitur lain tetap jalan.
  - Tidak ada `localStorage` → favorit berjalan in-memory selama sesi tanpa error.
- Jangan menggunakan polyfill eksternal kecuali benar-benar diperlukan; prioritaskan fallback sederhana.

---

# 30. SEO & SHARING

## 30.1 Metadata Per Halaman

| Halaman | `<title>` | Meta Description |
|---|---|---|
| Home | `JelajahNusa - Temukan Keindahan Indonesia` | Platform eksplorasi destinasi wisata Indonesia... |
| Explore | `Explore Destinations - JelajahNusa` | Jelajahi katalog destinasi wisata Indonesia... |
| Detail | `Detail Destinasi - JelajahNusa` (statis) → `<Nama> — <Provinsi> \| JelajahNusa` (dinamis via JS) | Deskripsi generik (statis) → potongan deskripsi destinasi (dinamis, ±156 karakter) |
| Favorites | `Favorite Destinations - JelajahNusa` | Daftar destinasi wisata Indonesia yang kamu simpan sebagai favorit... |
| About | `About JelajahNusa - JelajahNusa` | Kenali JelajahNusa: platform eksplorasi destinasi wisata Indonesia... |

Setiap halaman wajib memiliki:
- `<meta charset="utf-8">` dan `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- `<title>` unik (50–60 karakter) dan meta description unik (120–156 karakter).
- Open Graph: `og:type`, `og:site_name`, `og:title`, `og:description`, `og:image`, `og:url`, `og:locale` (`id_ID`).
- Twitter Card: `twitter:card=summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image`.
- `<link rel="canonical">` dengan URL absolut produksi.
- Favicon SVG (`assets/icons/favicon.svg`).
- `lang="id"`.

## 30.2 Open Graph Image
- Ukuran rekomendasi 1200×630 px (rasio 1.91:1), file JPEG/PNG < 1 MB, boleh memakai `hero.jpg` yang di-crop.
- Gunakan URL absolut saat produksi (OG crawler tidak selalu menerima path relatif).

## 30.3 Structured Data (JSON-LD)
- Home: `WebSite` (nama, url, description, inLanguage `id`) dan/atau `Organization`.
- Detail: `TouristAttraction` (nama, description, image, address `PostalAddress` dengan `addressRegion` = provinsi, `addressCountry` = ID, url) dan `BreadcrumbList` untuk breadcrumb.
- Validasi dengan Google Rich Results Test.

## 30.4 Crawlability & File Pendukung
- `robots.txt` di root yang mengizinkan semua crawler dan menautkan `sitemap.xml`.
- `sitemap.xml` berisi semua halaman utama dan URL detail (jika halaman detail di-pre-render) dengan `lastmod`.
- `404.html` untuk hosting (lihat 20.7).
- Tidak ada broken internal link; semua tautan memakai slug deskriptif.
- URL parameter filter di explore tidak perlu diindeks secara terpisah (`robots` meta `noindex` opsional untuk hasil filter, atau biarkan canonical ke `explore.html`).

## 30.5 Keterbatasan SEO pada Detail Dinamis
Karena `detail.html` dirender di client dari query string:
- Crawler modern (Googlebot) dapat mengeksekusi JavaScript, tetapi crawler sosial (Facebook, WhatsApp, X, LinkedIn) **tidak** — preview tautan detail akan memakai meta generik statis.
- Mitigasi bila preview sosial/SEO per destinasi penting (Should): buat skrip build sederhana (Node.js, di `tools/`, bukan runtime) yang men-generate halaman statis `destinasi/<slug>.html` dari `data.js` dengan meta spesifik, lalu arahkan tautan internal ke halaman tersebut. Jika belum diimplementasikan, batasan ini harus dicatat di README.

---

# 31. KONTEN & EDITORIAL GUIDELINES

## 31.1 Bahasa & Gaya
- Bahasa Indonesia baku, ramah, ringkas, dan aktif; hindari jargon teknis di teks pengguna.
- Gunakan satu sapaan yang konsisten di seluruh UI (rekomendasi: "kamu"); audit copy yang masih memakai "Anda" agar seragam.
- Label CTA boleh berbahasa Inggris sesuai desain PRD (mis. "Explore Destinations", "Open Google Maps", "Back to Explore"); jangan mencampur istilah Inggris dan Indonesia untuk hal yang sama di konteks berbeda.
- Nama tempat mengikuti ejaan umum/resmi: "Candi Borobudur", "Taman Nasional Komodo", "Nusa Penida".
- Hindari klaim superlatif tanpa sumber ("terbaik", "termurah", "terindah di dunia"). Deskripsi harus faktual dan tidak berlebihan.
- Angka dan satuan mengikuti kaidah Indonesia (mis. `Rp`, `WIB` bila relevan).

## 31.2 Panjang & Format Teks
| Elemen | Panduan |
|---|---|
| `description` destinasi | 60–120 kata (3–5 kalimat), dimulai dengan definisi singkat destinasi |
| Lead di hero detail | Kalimat pertama `description` |
| Deskripsi kartu | Ringkasan pendek (kalimat pertama / dipotong ±140 karakter) |
| Meta description | 120–156 karakter |
| `highlights`, `activities`, `tips` | 3–5 item; tiap item 1 kalimat pendek, kata kerja aktif untuk activities |
| Judul halaman | 50–60 karakter |
| Empty state | 1 judul + 1–2 kalimat saran + CTA |

## 31.3 Alt Text
- Foto utama/hero detail: `Pemandangan <Nama> di <Lokasi>, <Provinsi>`.
- Galeri: `<Nama> — foto <urutan>`.
- Ikon dekoratif: `alt=""` + `aria-hidden="true"`.
- Jangan mengulang kata "foto" atau "gambar" dua kali.

## 31.4 Lisensi & Kredit Gambar
- Gunakan hanya gambar berlisensi jelas dan boleh dipakai (Wikimedia Commons dengan lisensi CC, Unsplash, atau dokumentasi sendiri).
- Catat judul file sumber dan lisensi di `tools/image-credits.json` atau bagian "Kredit Gambar" di `README.md`.
- Jangan menggunakan gambar berhak cipta tanpa izin; jangan memakai foto yang tidak sesuai dengan destinasi.
- Untuk lisensi CC-BY/CC-BY-SA, cantumkan atribusi nama pembuat di README/halaman kredit.

## 31.5 Akurasi & Pemeliharaan Konten
- Harga tiket dan jam operasional tidak ditampilkan kecuali sudah diverifikasi (gunakan `ticket: null` dan teks "Belum tersedia").
- Review konten data secara berkala (mis. tiap 6 bulan) atau saat ada perubahan faktual (nama destinasi, provinsi, penutupan akses).
- Setiap perubahan data harus melewati checklist 21.8 dan bab 33.
- Jika menambah provinsi baru, pastikan penamaan konsisten dengan data yang sudah ada.

---

# 32. ANALYTICS & SUCCESS METRICS (OPSIONAL)

Analytics **tidak wajib** untuk rilis v1 (default: tanpa tracking). Jika diaktifkan, ikuti ketentuan berikut.

## 32.1 Ketentuan
- Gunakan alat privacy-friendly (mis. Plausible, Umami, atau GA4 dengan mode consent) dan muat secara `async` tanpa melanggar performance budget.
- Tidak mengumpulkan data pribadi, tidak memakai cookie non-esensial tanpa dasar yang jelas, dan dijelaskan di halaman About/Privacy.
- Tidak memblokir render bila script gagal dimuat.

## 32.2 Event yang Direkomendasikan

| Event | Pemicu | Properti |
|---|---|---|
| `search_submit` | Submit form pencarian (hero/navbar) | `query`, `source` |
| `suggestion_click` | Klik item saran | `slug`, `position` |
| `filter_apply` | Perubahan kategori/lokasi/sort | `category`, `location`, `sort` |
| `load_more` | Klik Load More | `visible_count` |
| `detail_view` | Halaman detail berhasil dirender | `slug`, `category`, `province` |
| `maps_click` | Klik Open Google Maps | `slug` |
| `favorite_add` / `favorite_remove` | Toggle favorit | `slug` |

## 32.3 KPI
| KPI | Definisi | Target awal |
|---|---|---|
| Search success rate | (klik saran/detail setelah pencarian) / total pencarian | ≥ 40% |
| Catalog → detail CTR | Kunjungan detail / kunjungan katalog | ≥ 25% |
| Favorite rate | Favorit ditambahkan / sesi dengan ≥ 1 detail view | ≥ 15% |
| Maps click-through | Klik Google Maps / detail view | ≥ 20% |
| Bounce rate beranda | Sesi beranda tanpa interaksi | ≤ 60% |

KPI bersifat indikatif untuk portofolio; tidak perlu dipaksakan tanpa data nyata.

---

# 33. TESTING & QA PLAN

## 33.1 Matriks Pengujian

**Browser:** Chrome, Edge, Firefox (desktop terbaru), Safari (macOS/iOS bila tersedia), Chrome mobile emulation.

**Viewport:**

| Perangkat | Lebar |
|---|---|
| Mobile kecil | 320–360 px |
| Mobile umum | 390×844 |
| Tablet | 768×1024 |
| Laptop | 1024×768, 1366×768 |
| Desktop | 1440×900, 1920×1080 |

## 33.2 Functional Test Cases

| ID | Skenario | Langkah | Hasil yang Diharapkan |
|---|---|---|---|
| TC-01 | Navigasi utama | Klik setiap link di navbar dari tiap halaman | Semua halaman terbuka, menu aktif sesuai halaman |
| TC-02 | Mobile menu | Buka di ≤ 640 px, klik hamburger, klik link, buka lagi lalu Escape | Menu buka/tutup, fokus & `aria-expanded` benar, tidak ada overflow horizontal |
| TC-03 | Search hero | Ketik `Bali` di hero search | Muncul saran (Nusa Penida, Uluwatu, Ubud) + link lihat semua |
| TC-04 | Submit search | Tekan Enter di hero/navbar search | Pindah ke `explore.html?q=<query>`, katalog terfilter |
| TC-05 | Search suggestion | Klik salah satu saran | Buka `detail.html?slug=<slug>` yang benar |
| TC-06 | Search tanpa hasil | Ketik `zzzz` | Pesan tidak cocok muncul; tidak ada error console |
| TC-07 | Navbar search overlay | Klik ikon search, ketik, tutup via Escape/backdrop | Overlay buka/tutup, fokus kembali ke tombol, saran tertutup |
| TC-08 | Filter kategori | Klik chip `Budaya` di Explore | Hanya destinasi budaya tampil, counter & URL benar |
| TC-09 | Kategori dari beranda | Klik kartu kategori `Pantai` | Buka `explore.html?category=pantai` dengan chip aktif |
| TC-10 | Filter lokasi | Pilih `Jawa Timur` | Hanya destinasi provinsi tersebut tampil |
| TC-11 | Sorting | Coba keempat opsi sorting | Urutan sesuai label |
| TC-12 | Kombinasi filter | Pilih kategori + lokasi + search + sort | Hasil = irisan semua kondisi, diurutkan sesuai sort |
| TC-13 | Load More | Klik Load More sampai habis | Batch bertambah 6, teks sisa benar, tombol hilang saat habis |
| TC-14 | Reset Filter | Ubah semua filter lalu klik Reset | Kembali ke default, URL explore bersih |
| TC-15 | Deep link explore | Buka `explore.html?category=budaya&sort=name-asc` | Chip & sort terisi sesuai URL, hasil sesuai |
| TC-16 | Parameter tidak valid | Buka URL dengan category/location/sort acak | Fallback ke default tanpa error |
| TC-17 | Detail valid | Buka detail tiap destinasi (12) | Semua konten & galeri tampil, judul dokumen benar |
| TC-18 | Galeri | Klik tiap thumbnail | Foto utama berganti, alt & `aria-pressed` benar |
| TC-19 | Detail tidak ditemukan | Buka `detail.html` tanpa slug dan dengan slug salah | State "Destinasi tidak ditemukan" + CTA |
| TC-20 | Google Maps | Klik Open Google Maps di detail | Tab baru terbuka ke Google Maps yang relevan (`rel="noopener noreferrer"`) |
| TC-21 | Tambah favorit | Klik tombol favorit di beranda/explore/detail | Tombol aktif, `aria-pressed=true`, toast muncul, tersimpan |
| TC-22 | Hapus favorit | Klik tombol favorit yang aktif | Tombol non-aktif, toast muncul, hilang dari Favorites |
| TC-23 | Persistensi favorit | Tambah favorit, refresh halaman | Favorit & status tombol tetap |
| TC-24 | Favorites empty state | Kosongkan favorit lalu buka Favorites | Empty state "Belum ada destinasi favorit." + CTA "Mulai Jelajahi" |
| TC-25 | Cross-tab sync | Ubah favorit di tab kedua | Tab pertama ikut memperbarui tombol/daftar |
| TC-26 | localStorage rusak | Set key favorit ke `bukan-json` lalu refresh | Dianggap kosong, tidak ada error console |
| TC-27 | Back to Top | Scroll ke bawah, klik tombol | Halaman kembali ke atas dengan halus |
| TC-28 | Footer & tahun | Cek footer di semua halaman | Link valid, tahun berjalan otomatis, kategori mengarah ke explore terfilter |
| TC-29 | About stats | Buka About | Jumlah destinasi/provinsi/kategori sesuai `data.js` |
| TC-30 | Console & assets | Buka semua halaman dengan DevTools | Tidak ada error console, tidak ada gambar/link rusak |

## 33.3 Accessibility Test Cases
- Navigasi penuh dengan keyboard di 5 halaman + state detail tidak ditemukan.
- Screen reader mengumumkan counter hasil, toast, dan label tombol favorit dengan benar.
- axe/Lighthouse Accessibility tidak menemukan pelanggaran serius.
- Mode `prefers-reduced-motion: reduce` tidak menampilkan animasi/transisi.
- Zoom 200% dan lebar 320px tidak memotong konten.

## 33.4 Performance Test Cases
- Lighthouse desktop ≥ 90 dan mobile ≥ 80 pada beranda, explore, dan detail.
- Tidak ada layout shift saat gambar lazy dimuat.
- Muatan awal beranda sesuai budget 28.2.

## 33.5 Data Integrity Test
- Jalankan checklist 21.8 untuk seluruh 12 destinasi.
- Verifikasi setiap file gambar di `gallery` ada dan dapat dibuka.
- Verifikasi tidak ada slug/id duplikat.

## 33.6 Severity & Exit Criteria
| Severity | Definisi | Contoh |
|---|---|---|
| Critical | Fitur inti tidak dapat digunakan / data hilang | Semua halaman blank, favorit tidak tersimpan, JS error fatal |
| High | Fitur inti terganggu sebagian / aksesibilitas berat | Filter menghasilkan data salah, detail tidak bisa dibuka, keyboard tidak berfungsi |
| Medium | Masalah visual/fungsional terbatas | Layout bergeser di satu viewport, teks terpotong |
| Low | Kosmetik / nice to have | Ketidaksesuaian kecil spasi/ikon |

**Exit criteria rilis:** 0 Critical, 0 High, seluruh test case Must lulus, tidak ada broken image/link, tidak ada error console.

## 33.7 Otomatisasi (Opsional)
`tools/qa.mjs` (Puppeteer + Chrome lokal) dapat dipakai untuk smoke test otomatis: menjalankan server statis lokal dan memeriksa alur utama di 5 halaman. Script ini opsional dan tidak boleh menjadi dependensi runtime.

---

# 34. DEPLOYMENT & OPERATIONS

## 34.1 Opsi Hosting
| Platform | Langkah Singkat | Catatan |
|---|---|---|
| GitHub Pages | Push repo → Settings → Pages → pilih branch/folder root | Situs berjalan di subpath `/<repo>/`; path relatif wajib benar |
| Netlify | Hubungkan repo atau drag-and-drop folder; publish directory = root; tanpa build command | Mendukung `404.html` otomatis, HTTPS gratis |
| Hosting statis lain | Upload seluruh file kecuali `tools/node_modules` | Pastikan HTTPS aktif |

## 34.2 Ketentuan Deploy
- Tidak ada proses build yang diperlukan; semua file siap pakai.
- Jangan men-deploy `tools/node_modules/` (tambahkan `.gitignore` untuk `node_modules/`).
- Pastikan semua huruf path file konsisten (hosting Linux case-sensitive).
- HTTPS wajib aktif; tidak ada konten HTTP campuran.
- URL produksi didaftarkan di canonical/OG/sitemap.
- `robots.txt`, `sitemap.xml`, `404.html` (bila ada) berada di root yang di-publish.

## 34.3 Cache & Update
- Aset gambar/CSS/JS boleh di-cache; jika hosting mendukung, set header cache (mis. Netlify `_headers`) dan pertimbangkan cache busting `?v=<versi>` pada CSS/JS saat ada perubahan besar.
- Tidak ada proses server yang perlu dimonitor.

## 34.4 README (Deliverable Wajib)
Isi minimal:
1. Deskripsi singkat project & fitur.
2. Teknologi yang digunakan.
3. Struktur folder.
4. Cara menjalankan lokal (VS Code Live Server atau `npx serve`).
5. Cara deploy (GitHub Pages / Netlify).
6. Daftar destinasi & sumber gambar/kredit lisensi.
7. Catatan batasan (tanpa backend, favorit lokal, detail berbasis query parameter).
8. Lisensi project.

## 34.5 Post-Deploy Smoke Test
- Buka kelima halaman utama di URL produksi → tidak ada 404 aset & error console.
- Buka satu URL detail valid dan satu slug tidak valid.
- Buka deep link explore dengan filter → state benar.
- Tambah favorit → refresh → tetap ada.
- Klik Open Google Maps → tab baru terbuka.
- Cek tampilan mobile nyata (bukan hanya emulator).
- Rollback: revert commit / redeploy versi sebelumnya.

---

# 35. NON-FUNCTIONAL REQUIREMENTS

## 35.1 Maintainability
- Pemisahan jelas: HTML (struktur), CSS (3 file: `style.css`, `components.css`, `responsive.css`), JS (modul IIFE per tanggung jawab), data (`data.js`).
- Gaya JS konsisten: IIFE dengan `'use strict'`, deklarasi `var`/`function`, satu modul = satu tanggung jawab, hindari global selain namespace `window.JN` dan `window.JN_DATA`.
- Gunakan komentar section (`/* ---------- Nama Bagian ---------- */`) untuk navigasi kode.
- Tidak ada kode mati, `console.log` tertinggal, atau TODO tanpa issue di rilis final.
- Fungsi kecil dan bernama jelas; hindari duplikasi logika (gunakan `JN.searchDestinations`, `JN.renderCard`, `JN.escapeHtml`).
- CSS memakai custom properties (design tokens) untuk warna, radius, shadow, spacing, dan font.

## 35.2 Gaya Kode
- Indentasi 2 spasi; kutip tunggal untuk string JS; titik koma di akhir statement.
- Panjang baris wajar (±120 karakter).
- Penamaan: file & kelas CSS kebab-case/BEM ringan (`catalog-toolbar__row`, `fav-btn`, `is-active`); ID elemen camelCase (`catalogGrid`, `heroSearch`).
- HTML well-formed, atribut kutip ganda, urutan atribut konsisten.

## 35.3 Dependency & Runtime
- Runtime: tanpa framework CSS/JS, tanpa backend/database, tanpa proses build wajib.
- Satu-satunya sumber eksternal runtime: Google Fonts (dengan fallback sistem). Jika ingin 100% offline, font dapat di-self-host (Could).
- `tools/` hanya untuk pengembangan/QA dan tidak diimpor oleh halaman web.

## 35.4 Kinerja & Kualitas
- Waktu menambah destinasi baru (mengikuti 21.7) < 15 menit.
- Semua fitur Must dapat diselesaikan pengguna tanpa petunjuk eksternal.
- Tidak ada broken link/gambar; semua gambar dimuat < 1 detik pada koneksi normal.

## 35.5 Kompatibilitas & Internasionalisasi
- Semua teks yang terlihat pengguna berbahasa Indonesia (kecuali label CTA yang memang ditetapkan Inggris di PRD).
- Format tanggal/angka tidak bergantung locale browser secara berlebihan (gunakan locale `id` untuk `localeCompare`).
- Struktur siap jika suatu saat ditambah bahasa lain (teks tidak tercampur di dalam logika JS; konten data terpusat).

---

# 36. RISIKO, ASUMSI & MITIGASI

## 36.1 Asumsi
- Pengguna memiliki browser modern dengan JavaScript aktif.
- Data 12 destinasi cukup untuk rilis portofolio; popularitas bersifat editorial.
- Hosting statis (GitHub Pages/Netlify) tersedia tanpa backend.
- Gambar yang digunakan memiliki lisensi yang mengizinkan publikasi.

## 36.2 Risiko & Mitigasi
| Risiko | Dampak | Kemungkinan | Mitigasi |
|---|---|---|---|
| Informasi wisata tidak akurat/berubah (harga, jam, akses) | Kepercayaan pengguna turun | Sedang | Jangan tampilkan data unverified; disclaimer; review berkala; `ticket: null` |
| Masalah lisensi gambar | Konten harus dihapus / masalah hukum | Rendah–Sedang | Gunakan Wikimedia Commons/Unsplash berlisensi jelas; catat kredit di README/JSON |
| Gambar hotlink eksternal rusak/lambat | Broken image, performa buruk | Sedang | Simpan gambar lokal di `assets/images/`, optimasi ukuran |
| Favorit hilang (ganti browser/perangkat, clear data, mode privat) | Pengguna kehilangan daftar | Sedang | Jelaskan di UI bahwa favorit tersimpan lokal; tangani storage error tanpa crash |
| Preview tautan detail generik di media sosial | CTR berbagi rendah | Tinggi | Dokumentasikan; opsional pre-render halaman detail statis |
| Performa menurun karena gambar/font besar | Mobile lambat | Sedang | Performance budget bab 28; optimasi gambar; lazy loading |
| Scope creep (login, booking, backend, maps embed) | Proyek tidak selesai | Sedang | Patuhi Out of Scope bab 37; setiap penambahan harus lewat PRD |
| Aksesibilitas terlewat | Pengguna disabilitas tidak terlayani | Sedang | Checklist bab 27 & QA bab 33 |
| Google Fonts tidak tersedia (offline/blokir) | Tampilan berbeda | Rendah | Fallback font sistem di `font-family`; opsional self-host |

---

# 37. OUT OF SCOPE & ROADMAP

## 37.1 Out of Scope (v1)
- Backend, database, API, autentikasi, akun pengguna.
- Booking, pembayaran, afiliasi tiket, atau reservasi.
- Ulasan/rating buatan pengguna, komentar, upload foto.
- Peta interaktif tertanam (embed Google Maps/Leaflet) — cukup tautan keluar ke Google Maps.
- Multi-bahasa / i18n.
- Dark mode.
- PWA/offline mode, push notification.
- CMS/admin panel.
- Itinerary builder / perencana rute.
- Framework SPA (React/Vue/Angular) atau framework CSS (Tailwind/Bootstrap).

## 37.2 Roadmap (Usulan)
**v1.1 (Nice to have, tanpa backend)**
- Halaman 404 statis, `robots.txt`, `sitemap.xml`.
- Pre-render halaman detail statis per slug untuk SEO/share preview.
- Destinasi terkait ("Destinasi serupa di provinsi/kategori yang sama") di halaman detail.
- Self-host font atau optimasi gambar ke WebP/AVIF dengan fallback.
- Tombol "Undo" pada toast hapus favorit.
- Manifes PWA sederhana (installable, tanpa offline kompleks).

**v2 (Membutuhkan backend — di luar lingkup statis)**
- Akun & sinkronisasi favorit lintas perangkat.
- Ulasan/rating pengguna, itinerary, multi-bahasa.

---

# 38. DEFINITION OF DONE & DELIVERABLES

## 38.1 Deliverables
- [ ] 5 halaman HTML: `index.html`, `explore.html`, `detail.html`, `favorites.html`, `about.html` (+ `404.html` direkomendasikan).
- [ ] 3 file CSS: `css/style.css`, `css/components.css`, `css/responsive.css`.
- [ ] 6 file JS: `js/data.js`, `js/main.js`, `js/search.js`, `js/favorites.js`, `js/explore.js`, `js/detail.js`.
- [ ] Aset gambar: `hero.jpg`, 4 foto per destinasi (total 48+1), ikon kategori SVG, favicon SVG.
- [ ] `README.md` lengkap (lihat 34.4).
- [ ] `prd.md` (dokumen ini) sebagai acuan.
- [ ] `tools/` opsional (tidak wajib untuk runtime).
- [ ] `robots.txt`, `sitemap.xml` (Should).

## 38.2 Definition of Done (Rilis)
Sebuah fitur dianggap selesai jika:
1. Semua user story **Must** di bab 18 terpenuhi dan teruji.
2. Checklist Fungsional bab 13 dan test case Must bab 33 lulus.
3. Tidak ada error console, broken image, atau link mati di semua halaman.
4. Responsif di seluruh viewport matriks 33.1 tanpa overflow horizontal.
5. Checklist aksesibilitas bab 27 terpenuhi (keyboard, fokus, ARIA, kontras, reduced motion).
6. Performance budget bab 28 terpenuhi.
7. Data destinasi lolos checklist validasi 21.8.
8. Deep link explore & detail berfungsi; favorit persisten setelah refresh.
9. `README.md` selesai dan akurat.
10. Smoke test pasca-deploy lulus di URL hosting.
11. Tidak ada bug Critical/High terbuka.

---

# 39. OPEN QUESTIONS & KEPUTUSAN TERBUKA

| No | Pertanyaan | Dampak | Rekomendasi |
|---|---|---|---|
| 1 | Sapaan UI: "kamu" atau "Anda"? | Konsistensi copy | Gunakan "kamu" di seluruh UI; audit teks yang masih "Anda" |
| 2 | Apakah preview media sosial untuk tiap destinasi penting? | SEO & sharing | Jika ya, implementasikan pre-render detail statis (30.5); jika tidak, dokumentasikan batasan |
| 3 | Sumber gambar final: Wikimedia Commons, Unsplash, atau campuran? | Lisensi & kredit | Wikimedia Commons dengan lisensi jelas + catat kredit; jangan hotlink |
| 4 | Apakah analytics diaktifkan? | Privasi & performa | Default tidak; bila ya, gunakan privacy-friendly dan catat di About |
| 5 | Apakah `robots.txt`, `sitemap.xml`, `404.html` masuk rilis? | SEO & pengalaman error | Sertakan di rilis final |
| 6 | Apakah label CTA dipertahankan berbahasa Inggris? | Konsistensi bahasa | Pertahankan sesuai PRD, pastikan seragam di semua halaman |
| 7 | Berapa target jumlah destinasi jangka panjang? | Skala data & performa | Minimal 12 untuk rilis; tambah bertahap dengan data tervalidasi; jika > 30 pertimbangkan pagination tetap dengan page size |
| 8 | Apakah `ticket` akan diisi data terverifikasi? | Akurasi konten | Isi hanya jika sudah diverifikasi + sertakan tanggal verifikasi |
| 9 | Perlu self-host Google Fonts? | Offline/privasi | Nice to have; fallback sistem sudah cukup untuk v1 |

Keputusan yang diambil harus dicatat di tabel ini beserta tanggal dan statusnya (Diputuskan / Ditunda).

---

# 40. LAMPIRAN

## 40.1 Contoh Objek Destinasi (JSON)

```json
{
  "id": 4,
  "name": "Gunung Bromo",
  "slug": "gunung-bromo",
  "location": "Probolinggo, Jawa Timur",
  "province": "Jawa Timur",
  "category": "Pegunungan",
  "description": "Gunung Bromo adalah ... (3–5 kalimat).",
  "image": "assets/images/gunung-bromo-1.jpg",
  "gallery": [
    "assets/images/gunung-bromo-1.jpg",
    "assets/images/gunung-bromo-2.jpg",
    "assets/images/gunung-bromo-3.jpg",
    "assets/images/gunung-bromo-4.jpg"
  ],
  "highlights": ["...", "...", "..."],
  "activities": ["...", "...", "..."],
  "tips": ["...", "...", "..."],
  "mapUrl": "https://www.google.com/maps/search/?api=1&query=Gunung+Bromo+Probolinggo",
  "popularity": 97,
  "keywords": ["bromo", "tengger", "semeru", "penanjakan", "sunrise", "kawah", "lautan pasir"],
  "ticket": null
}
```

## 40.2 Contoh URL & Payload LocalStorage

| Keperluan | Contoh |
|---|---|
| Detail destinasi | `detail.html?slug=gunung-bromo` |
| Explore terfilter | `explore.html?category=budaya&location=Jawa%20Tengah&sort=name-asc` |
| Hasil pencarian | `explore.html?q=bali` |
| Detail tidak valid | `detail.html?slug=tidak-ada` → state tidak ditemukan |
| Anchor beranda | `index.html#destinations`, `index.html#categories`, `index.html#tentang` |
| LocalStorage | Key `jelajahnusa:favorites`, value `[4, 6, 1]` |

## 40.3 Tanggung Jawab Modul JavaScript

| File | Tanggung Jawab |
|---|---|
| `js/data.js` | Sumber data statis `window.JN_DATA` (categories, destinations); tidak ada logika UI |
| `js/main.js` | Chrome situs: header scroll state, mobile menu, back to top, reveal on scroll (IntersectionObserver), active nav, statistik & tahun dinamis |
| `js/search.js` | Normalisasi & fungsi pencarian (`JN.searchDestinations`, `JN.normalize`, `JN.escapeHtml`), suggestion hero & overlay navbar, quick keyword chips |
| `js/explore.js` | Render kartu destinasi (`JN.renderCard`) dan controller katalog (search, filter kategori/lokasi, sorting, Load More, reset, sinkronisasi URL explore) |
| `js/detail.js` | Render halaman detail dari `?slug=`, galeri, metadata dinamis, state tidak ditemukan |
| `js/favorites.js` | Penyimpanan favorit LocalStorage, toggle/hapus, sinkronisasi tombol `.fav-btn`, toast, render halaman Favorites, sinkronisasi antar-tab |

## 40.4 Breakpoint & Design Tokens

**Breakpoint (CSS media queries):**

| Nama | Kondisi | Perilaku Utama |
|---|---|---|
| Desktop besar | > 1080 px | Grid 3 kolom, layout editorial penuh |
| Desktop kecil / tablet landscape | ≤ 1080 px | Penyesuaian grid & spacing |
| Tablet | ≤ 900 px | Grid 2 kolom, navigasi menyesuaikan |
| Mobile | ≤ 640 px | Hamburger menu, grid 1 kolom, search full width |
| Mobile kecil | ≤ 380 px | Penyesuaian typography & spacing ekstra |
| Perangkat sentuh | `(hover: none)` | Hover effect dinonaktifkan/disesuaikan |

**Design tokens:**

| Token | Nilai |
|---|---|
| `--primary` / `--primary-dark` / `--primary-soft` | `#164E43` / `#0F3A32` / `#2A6B5E` |
| `--secondary` / `--accent` / `--accent-dark` | `#DCE9DF` / `#E9A857` / `#C98A3B` |
| `--bg` / `--surface` | `#F8F8F4` / `#FFFFFF` |
| `--text` / `--muted` / `--line` | `#202B27` / `#737B75` / `rgba(32, 43, 39, 0.1)` |
| `--font-heading` | `"Playfair Display", Georgia, "Times New Roman", serif` |
| `--font-body` | `"Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` |
| `--radius-sm` / `--radius-md` / `--radius-lg` / `--radius-pill` | `12px` / `18px` / `26px` / `999px` |
| `--shadow-sm` / `--shadow-md` / `--shadow-lg` | `0 2px 10px rgba(22,78,67,.06)` / `0 10px 30px rgba(22,78,67,.1)` / `0 24px 60px rgba(15,58,50,.18)` |
| `--container` / `--header-h` | `1200px` / `76px` |
| `--ease` | `cubic-bezier(0.22, 0.61, 0.36, 1)` |

## 40.5 Inventaris Ikon & Pola Nama Gambar

| Ikon | File |
|---|---|
| Favicon | `assets/icons/favicon.svg` |
| Pantai | `assets/icons/pantai.svg` |
| Pegunungan | `assets/icons/pegunungan.svg` |
| Budaya | `assets/icons/budaya.svg` |
| Air Terjun | `assets/icons/air-terjun.svg` |
| Pulau | `assets/icons/pulau.svg` |
| Wisata Alam | `assets/icons/wisata-alam.svg` |

Pola gambar: `assets/images/hero.jpg`; `assets/images/<slug-destinasi>-1.jpg` s.d. `-4.jpg` untuk setiap destinasi (saat ini 12 destinasi → 48 foto destinasi + 1 hero).

## 40.6 Perintah Tools (Opsional, Tidak untuk Runtime)
- `node tools/qa.mjs` — smoke test otomatis dengan Chrome lokal (membutuhkan dependensi di `tools/`).
- `node tools/optimize.mjs` — resize & kompres ulang gambar destinasi.
- `node tools/hero.mjs` — mengunduh/menyiapkan foto hero.
- `node tools/fetch-images.mjs [slug ...]` — mengunduh kandidat foto dari Wikimedia Commons (membutuhkan internet).
- `tools/image-credits.json` — catatan sumber file gambar.

## 40.7 Referensi Standar
- WCAG 2.1 Level AA — https://www.w3.org/TR/WCAG21/
- Core Web Vitals — https://web.dev/vitals/
- Open Graph Protocol — https://ogp.me/
- Schema.org `TouristAttraction`, `BreadcrumbList`, `WebSite` — https://schema.org/
- Google Rich Results Test — https://search.google.com/test/rich-results

---

**AKHIR DOKUMEN — JelajahNusa PRD v1.1**