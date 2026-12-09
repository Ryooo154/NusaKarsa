# Product Requirements Document (PRD)
## Website Penyedia Layanan Outbound & Team Building

**Versi Dokumen:** 1.0  
**Tanggal:** 9 Desember 2026  
**Status:** Draft / Siap Pengembangan  

---

## 1. Ringkasan Eksekutif (Executive Summary)
Website ini dirancang sebagai platform digital resmi untuk penyedia jasa kegiatan *outbound*, *team building*, *gathering*, dan wisata petualangan (seperti *rafting*, *offroad*, *paintball*, dan *camping*). Website ini bertujuan untuk mempermudah calon klien (perusahaan/korporat, instansi pemerintahan, sekolah, maupun komunitas) dalam mengeksplorasi paket kegiatan, melihat portofolio, menghitung estimasi biaya, dan melakukan pemesanan atau konsultasi secara cepat.

---

## 2. Tujuan Produk (Product Goals)
1. **Meningkatkan Konversi Leads:** Mempermudah pengunjung untuk terhubung langsung dengan tim marketing/sales melalui tombol *Call-to-Action* (CTA) WhatsApp atau formulir penawaran (*Request for Quotation*).
2. **Katalog Layanan Terstruktur:** Menyajikan informasi paket outbound yang jelas, transparan, dan mudah dibandingkan.
3. **Membangun Kepercayaan (Trust):** Menampilkan galeri dokumentasi kegiatan, daftar klien yang pernah ditangani, serta testimoni nyata.
4. **Pengalaman Pengguna (UX) Optimal:** Menyediakan navigasi yang intuitif, responsif di berbagai perangkat (*mobile-first*), dan kecepatan muat halaman yang tinggi.

---

## 3. Target Audiens (Target Audience)
* **HRD / GA Perusahaan (B2B):** Mencari vendor untuk kegiatan *Employee Gathering*, *Capacity Building*, atau *Leadership Training*.
* **Instansi Pemerintahan / Pendidikan:** Mencari paket *outbound* edukasi, LDKS (Latihan Dasar Kepemimpinan Siswa), atau *outing* dinas.
* **Komunitas & Keluarga (B2C):** Mencari paket wisata petualangan akhir pekan (*rafting*, *camping*, *fun games*).

---

## 4. Spesifikasi Desain & Navigasi (UI/UX & Navbar)

### 4.1. Spesifikasi Navbar (Mengadopsi Gaya Visual `seminarkits.id`)
Tampilan *header/navbar* dirancang agar terlihat bersih, modern, profesional, dan memiliki struktur *sticky* (tetap menempel di atas saat halaman di-scroll), mengadopsi gaya visual dari **seminarkits.id**, namun isi menu disesuaikan dengan kebutuhan website outbound:

* **Struktur Layout Navbar:**
  * **Posisi:** *Sticky top* dengan latar belakang putih (`#FFFFFF`), bayangan halus (*subtle shadow* saat di-scroll), dan tinggi sekitar `72px - 80px`.
  * **Sisi Kiri (Brand Identity):** Logo perusahaan/vendor outbound dengan ukuran proporsional.
  * **Sisi Tengah (Menu Navigasi Utama):**
    1. **Beranda** (Link langsung ke bagian atas/halaman utama)
    2. **Paket Outbound** *(Menggunakan Mega Menu / Dropdown dengan ikon & deskripsi singkat)*:
       * *Corporate Team Building*
       * *Fun Outbound & Gathering*
       * *Adventure (Rafting, Offroad, Paintball)*
       * *LDKS & Edukasi Sekolah*
       * *Camping & Campervan*
    3. **Destinasi / Lokasi** *(Dropdown pilihan lokasi populer, misal: Batu/Malang, Trawas/Pacet, Bogor/Puncak, Lembang/Bandung, dll.)*
    4. **Portofolio & Galeri** (Dokumentasi foto & video kegiatan)
    5. **Tentang Kami** (Profil perusahaan, legalitas, & fasilitator bersertifikat)
    6. **Artikel / Blog** (Tips outbound, rekomendasi tempat, & berita kegiatan)
  * **Sisi Kanan (Action / CTA Area):**
    * **Ikon Pencarian (Search):** Opsional, untuk mencari paket atau artikel.
    * **Tombol CTA Utama (Prominent Button):** Tombol kontras berbentuk *pill* atau *rounded rectangle* (misal warna hijau atau oranye cerah) bertuliskan **"Konsultasi Gratis"** atau **"Minta Penawaran"** yang mengarah langsung ke WhatsApp / Modal Form.
  * **Tampilan Mobile (Responsive):**
    * Menu tengah dan tombol CTA diringkas menjadi ikon *Hamburger Menu* di sisi kanan yang membuka *drawer/sidebar* navigasi yang rapi dan mudah diklik dengan ibu jari.

---

## 5. Fitur & Struktur Halaman Utama (Functional Requirements)

### 5.1. Hero Section
* **Headline Utama:** Kalimat persuasif yang menonjolkan nilai jual utama (contoh: *"Bangun Sinergi Tim Lebih Solid dengan Pengalaman Outbound Tak Terlupakan"*).
* **Sub-headline:** Penjelasan singkat mengenai layanan custom untuk perusahaan, instansi, dan komunitas.
* **Dual CTA:**
  * Primary CTA: *"Lihat Paket Outbound"* (Scroll ke katalog).
  * Secondary CTA: *"Download Katalog PDF"* atau *"Hubungi via WhatsApp"*.
* **Visual:** Foto atau video latar berkualitas tinggi yang menampilkan keseruan peserta outbound.

### 5.2. Katalog Paket Outbound (Featured Packages)
* Filter kategori paket (*Semua, Corporate, Adventure, Sekolah*).
* Kartu Paket (*Package Cards*) yang memuat:
  * Foto kegiatan.
  * Nama Paket & Durasi (misal: *1 Day Fullday Team Building*, *2D1N Camp & Outbound*).
  * Minimum peserta (misal: *Min. 30 Pax*).
  * Estimasi harga mulai dari (misal: *Mulai Rp 150.000/pax*).
  * Poin fasilitas utama (*Ice breaking, Fun games, Makan siang, Dokumentasi, P3K*).
  * Tombol **"Detail Paket"** dan **"Pesan Sekarang"**.

### 5.3. Simulasi / Estimasi Biaya (Custom Package Calculator - Nilai Tambah)
* Formulir interaktif sederhana di mana calon klien dapat memilih:
  * Jenis kegiatan.
  * Lokasi yang diinginkan.
  * Perkiraan jumlah peserta.
  * Kebutuhan tambahan (Penginapan, Transportasi/Bus, Kaos/Merchandise, Makan tambahan).
* Menghasilkan estimasi harga kasar dan tombol untuk mengirimkan rincian tersebut langsung ke WhatsApp Admin.

### 5.4. Mengapa Memilih Kami (Value Proposition)
* Poin-poin keunggulan (4 kolom ikon):
  1. Fasilitator & Trainer Bersertifikat BNSP.
  2. Peralatan Keamanan (*Safety Gear*) Standar Internasional.
  3. Konsep Program *Custom* Sesuai Kebutuhan Klien.
  4. Pilihan Lokasi Luas & Strategis.

### 5.5. Klien & Testimoni (Social Proof)
* *Logo Cloud / Carousel* perusahaan atau instansi yang pernah menggunakan jasa.
* Kartu testimoni dari perwakilan HRD/Panitia beserta foto kegiatan mereka.

### 5.6. Galeri Dokumentasi & FAQ
* Grid foto kegiatan terbaru dengan fitur *lightbox* (perbesar gambar).
* *Accordion* FAQ (Pertanyaan yang sering diajukan seperti: minimal peserta, sistem pembayaran/DP, kebijakan jika hujan, asuransi peserta).

### 5.7. Footer & Floating WhatsApp
* Informasi kontak lengkap, alamat kantor/basecamp, jam operasional, tautan media sosial (Instagram, TikTok, YouTube), dan navigasi cepat.
* Tombol *Floating WhatsApp* di pojok kanan bawah layar untuk akses cepat dari bagian halaman mana pun.

---

## 6. Spesifikasi Teknis (Non-Functional Requirements)
* **Arsitektur Frontend:** HTML5, CSS3 (Tailwind CSS direkomendasikan untuk kecepatan styling dan responsivitas), serta JavaScript (Vanilla JS atau React/Next.js).
* **Performa:** Skor Google PageSpeed Insights minimal 85+ untuk mobile dan desktop (optimasi gambar format WebP).
* **SEO Friendly:** Penggunaan struktur heading (`H1`, `H2`, `H3`) yang tepat, meta deskripsi, dan *alt text* pada setiap gambar kegiatan outbound.
* **Kompatibilitas Browser:** Mendukung Chrome, Safari, Firefox, dan Edge versi terbaru.

---

## 7. Alur Pengguna (User Flow)
1. Pengguna masuk ke **Beranda** -> Melihat **Navbar** yang bersih dan **Hero Section**.
2. Pengguna mengarahkan kursor ke menu **Paket Outbound** di navbar -> Memilih kategori yang sesuai (misal: *Corporate Team Building*).
3. Pengguna membaca detail fasilitas paket atau menggunakan fitur **Simulasi Estimasi Biaya**.
4. Pengguna mengklik tombol **"Konsultasi Gratis"** di navbar atau **"Pesan Paket Ini"**.
5. Pengguna diarahkan ke WhatsApp dengan format pesan otomatis (contoh: *"Halo Admin, saya tertarik dengan paket Corporate Team Building untuk sekitar 50 orang..."*).