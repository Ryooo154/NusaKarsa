export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  slug: string;
  title: string;
  category: 'Tips Outbound' | 'Rekomendasi Lokasi' | 'HRD & Team Building' | 'Keselamatan';
  publishedAt: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  excerpt: string;
  callout: string;
  sections: ArticleSection[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'panduan-memilih-paket-outbound-perusahaan-sesuai-kpi',
    title: 'Panduan HRD: Memilih Paket Outbound Perusahaan Sesuai KPI Tim',
    category: 'HRD & Team Building',
    publishedAt: '5 Desember 2026',
    readTime: '5 Menit Baca',
    author: 'Dimas Pradipta',
    authorRole: 'Lead Experiential Trainer (BNSP)',
    image: '/images/pkg-corporate.jpg',
    excerpt:
      'Jangan sekadar memilih permainan seru—pelajari cara menyelaraskan modul outbound dengan target komunikasi, kolaborasi, dan retensi karyawan.',
    callout:
      'Kunci keberhasilan corporate outbound bukan pada banyaknya permainan, melainkan kedalaman sesi debriefing yang menghubungkan simulasi lapangan dengan realitas kerja tim.',
    sections: [
      {
        heading: '1. Petakan Kebutuhan Tim Sebelum Menentukan Konsep',
        paragraphs: [
          'Sebelum menghubungi vendor outbound, tim HRD atau panitia acara sebaiknya mengidentifikasi kondisi aktual organisasi. Apakah perusahaan baru saja melakukan merger departemen, merekrut banyak karyawan baru, atau justru sedang menghadapi kelelahan pasca-proyek besar?',
          'Jika tujuannya adalah pemulihan semangat dan penghargaan atas pencapaian target, paket Fun Outbound & Employee Gathering jauh lebih tepat dibandingkan simulasi kepemimpinan yang berat.',
        ],
        bullets: [
          'Tim baru / lintas divisi: fokus pada Ice Breaking, Trust Building, dan Active Listening.',
          'Tim manajerial / supervisor: fokus pada Problem Solving, Delegation, dan Crisis Simulation.',
          'Seluruh karyawan + keluarga: fokus pada Fun Games, Rekreasi Alam, dan Malam Keakraban.',
        ],
      },
      {
        heading: '2. Periksa Sertifikasi Fasilitator dan Rasio Pendampingan',
        paragraphs: [
          'Pengalaman outbound yang berdampak sangat bergantung pada kualitas fasilitator. Pastikan vendor memiliki trainer bersertifikat BNSP dengan rasio pendampingan ideal sekitar 1 fasilitator untuk 10–15 peserta agar setiap individu terlibat aktif.',
        ],
      },
      {
        heading: '3. Siapkan Rencana Cadangan Cuaca (Plan B)',
        paragraphs: [
          'Kegiatan alam terbuka selalu dipengaruhi cuaca. Memilih venue yang memiliki pendopo atau aula semi-indoor memastikan rangkaian acara tetap berjalan optimal meski hujan turun di tengah sesi.',
        ],
      },
    ],
  },
  {
    slug: '5-lokasi-outbound-sejuk-favorit-di-batu-dan-puncak',
    title: '5 Rekomendasi Lokasi Outbound Sejuk Favorit di Batu, Trawas & Puncak',
    category: 'Rekomendasi Lokasi',
    publishedAt: '2 Desember 2026',
    readTime: '6 Menit Baca',
    author: 'Nadia Larasati',
    authorRole: 'Venue & Operation Specialist',
    image: '/images/pkg-camping.jpg',
    excerpt:
      'Daftar venue hutan pinus, kawasan resort, dan basecamp rafting dengan akses bus besar serta fasilitas aula terbaik untuk rombongan kantor.',
    callout:
      'Tips survei venue: selalu cek akses jalan untuk bus pariwisata 50-seat, kapasitas toilet bersih, dan jarak antara lapangan games dengan area makan siang.',
    sections: [
      {
        heading: '1. Coban Talun Pine Forest (Kota Batu)',
        paragraphs: [
          'Dikelilingi hutan pinus berudara sejuk 18–22°C, Coban Talun menawarkan hamparan rumput luas yang mampu menampung hingga 500 peserta sekaligus. Lokasinya sangat ideal untuk Corporate Synergy, LDKS sekolah, hingga Glamping 2D1N.',
        ],
      },
      {
        heading: '2. Kawasan Trawas & Sungai Kromong Pacet',
        paragraphs: [
          'Bagi perusahaan di Surabaya dan sekitarnya yang menginginkan kombinasi Team Building dan Rafting dalam satu hari, Trawas dan Pacet adalah opsi paling efisien dari sisi waktu tempuh.',
        ],
        bullets: [
          'Waktu tempuh hanya 75–90 menit dari pusat Kota Surabaya.',
          'Tersedia pilihan villa modern, aula ber-AC, hingga trek arung jeram Grade II–III.',
          'Cocok untuk anggaran menengah hingga premium.',
        ],
      },
      {
        heading: '3. Sentul & Gunung Pancar (Bogor)',
        paragraphs: [
          'Alternatif terdekat dari Jakarta tanpa harus menghadapi kemacetan puncak akhir pekan. Lahan hutan pinus Gunung Pancar dan taman hijau Sentul mendukung acara fullday maupun camping perusahaan.',
        ],
      },
    ],
  },
  {
    slug: 'checklist-keselamatan-wajib-sebelum-rafting-dan-offroad',
    title: 'Checklist Keselamatan Wajib Sebelum Kegiatan Rafting & Jeep Offroad',
    category: 'Keselamatan',
    publishedAt: '28 November 2026',
    readTime: '4 Menit Baca',
    author: 'Rizal Mahendra',
    authorRole: 'Chief Safety & Rescue Officer',
    image: '/images/pkg-adventure.jpg',
    excerpt:
      'Panduan lengkap standar perlengkapan keselamatan, briefing wajib, dan tips persiapan fisik peserta agar wisata adrenalin tetap aman bagi pemula.',
    callout:
      'Tidak bisa berenang bukan halangan untuk ikut rafting—selama pelampung (PFD) terpasang pas di tubuh dan peserta mematuhi instruksi pemandu perahu.',
    sections: [
      {
        heading: 'Standar Gear yang Tidak Boleh Ditawar',
        paragraphs: [
          'Setiap peserta arung jeram wajib mengenakan helm pelindung benturan keras dan Personal Flotation Device (PFD) dengan daya apung penuh serta pengikat selangkangan/dada yang terkunci rapat.',
        ],
        bullets: [
          'Helm dan pelampung harus dicek penguncinya oleh skipper sebelum turun ke sungai.',
          'Gunakan alas kaki bertali (sandal gunung atau sepatu air), hindari sandal jepit.',
          'Tim rescue darat dan P3K wajib bersiaga di titik jeram utama.',
        ],
      },
      {
        heading: 'Komunikasi & Briefing Kondisi Medis',
        paragraphs: [
          'Panitia wajib mendata peserta yang memiliki riwayat asma, jantung, atau cedera tulang belakang sebelum keberangkatan agar tim medis dapat memberikan rekomendasi aktivitas alternatif yang aman.',
        ],
      },
    ],
  },
  {
    slug: 'ide-ice-breaking-seru-tanpa-alat-untuk-employee-gathering',
    title: '7 Ide Ice Breaking Seru untuk Mencairkan Suasana Employee Gathering',
    category: 'Tips Outbound',
    publishedAt: '20 November 2026',
    readTime: '4 Menit Baca',
    author: 'Dimas Pradipta',
    authorRole: 'Lead Experiential Trainer (BNSP)',
    image: '/images/pkg-fun-gathering.jpg',
    excerpt:
      'Dari tepuk fokus hingga simulasi strategi cepat, simak daftar permainan pembuka yang membuat peserta langsung akrab dalam 15 menit pertama.',
    callout:
      'Sesi ice breaking yang efektif selalu bergerak dari aktivitas individu yang aman menuju interaksi kelompok kecil sebelum tantangan besar dimulai.',
    sections: [
      {
        heading: 'Mengapa 15 Menit Pertama Menentukan Keseluruhan Acara?',
        paragraphs: [
          'Di awal kegiatan pagi, sebagian peserta biasanya masih canggung atau mengantuk karena perjalanan bus. Ice breaking berfungsi menyamakan frekuensi energi seluruh rombongan.',
        ],
        bullets: [
          'Simon Says Versi Balik: melatih fokus pendengaran sambil memancing tawa.',
          'Human Knot Challenge: menguji komunikasi non-verbal dalam kelompok 8–10 orang.',
          'Yel-Yel 60 Detik: mendorong kreativitas dan kebanggaan identitas tim.',
        ],
      },
      {
        heading: 'Tips Memandu Bagi Panitia Internal',
        paragraphs: [
          'Gunakan intonasi suara yang antusias, instruksi singkat maksimal 30 detik per game, dan hindari permainan yang mempermalukan peserta secara personal agar suasana tetap hangat dan inklusif.',
        ],
      },
    ],
  },
];
