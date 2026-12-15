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
    slug: 'gathering-sekolah-di-coban-rondo',
    title: 'Konsep, Fasilitas, dan Persiapan Gathering Sekolah di Coban Rondo',
    category: 'Rekomendasi Lokasi',
    publishedAt: '14 Desember 2026',
    readTime: '7 Menit Baca',
    author: 'Tim Redaksi Edukasi Wisata Nusantara',
    authorRole: 'Konsultan Manajemen Kegiatan Luar Ruang Pendidikan',
    image: '/images/pkg-ldks.jpg',
    excerpt:
      'Konsep gathering sekolah di Coban Rondo Malang, perbandingan penyelenggaraan mandiri vs provider outbound profesional, serta langkah teknis persiapannya.',
    callout:
      'Kawasan wisata alam Coban Rondo di Pujon, Kabupaten Malang menawarkan udara pegunungan sejuk, lapangan rumput luas hingga 500 siswa, serta zona hutan pinus yang aman untuk kegiatan edukasi.',
    sections: [
      {
        heading: '1. Mengapa Coban Rondo Ideal untuk Gathering Sekolah?',
        paragraphs: [
          'Gathering sekolah merupakan kegiatan luar ruang yang menggabungkan rekreasi alam, pembentukan karakter, dan penguatan kebersamaan antar-siswa maupun guru. Kawasan wisata alam Coban Rondo di Pujon, Kabupaten Malang menjadi salah satu destinasi paling strategis karena memiliki akses jalan memadai untuk bus pariwisata besar serta area terbuka yang tertata rapi.',
          'Udara sejuk pegunungan membuat siswa tetap bersemangat mengikuti rangkaian acara dari pagi hingga sore tanpa cepat merasa lelah. Selain itu, tersedianya zona terpisah antara lapangan utama, hutan pinus, labirin, dan area air terjun memudahkan guru dalam mengatur pembagian pos kegiatan.',
        ],
      },
      {
        heading: '2. Perbandingan Gathering Mandiri vs Provider Outbound Profesional',
        paragraphs: [
          'Sekolah dapat memilih menyelenggarakan acara secara mandiri oleh panitia guru dan OSIS, atau bekerja sama dengan provider outbound profesional. Pilihan terbaik bergantung pada jumlah peserta, kompleksitas permainan, dan ketersediaan tenaga pendamping.',
        ],
        bullets: [
          'Kendali Susunan Acara: Mandiri diatur penuh oleh guru dan OSIS; dengan provider disusun bersama tim kurikulum sekolah dan koordinator lapangan.',
          'Peralatan Permainan: Mandiri memakai alat sederhana dari sekolah; dengan provider seluruh perlengkapan game dan safety gear disiapkan lengkap.',
          'Beban Kerja Guru: Mandiri menuntut guru menjadi pemandu sekaligus pengawas; dengan provider guru dapat fokus penuh pada pengawasan dan pendampingan siswa.',
          'Manajemen Risiko: Provider menyediakan pemandu lapangan terlatih dan prosedur standar penanganan cedera.',
        ],
      },
      {
        heading: '3. Langkah Teknis Persiapan Gathering Sekolah',
        paragraphs: [
          'Agar pelaksanaan berjalan tertib dari keberangkatan hingga kepulangan, panitia sekolah perlu menyusun persiapan sejak 3–4 minggu sebelumnya.',
        ],
        bullets: [
          'Lakukan survei lokasi untuk memastikan akses parkir bus, ketersediaan toilet bersih, dan kapasitas aula cadangan saat hujan.',
          'Kirimkan surat izin resmi beserta rincian kegiatan dan perlengkapan wajib kepada orang tua siswa.',
          'Data kondisi kesehatan siswa (riwayat asma, alergi, atau mabuk perjalanan) untuk tim UKS/medis pendamping.',
        ],
      },
    ],
  },
  {
    slug: 'paket-outbound-edukasi-siswa-di-coban-rondo',
    title: 'Pilihan Paket Outbound Edukasi Siswa di Coban Rondo Berdasarkan Jenjang',
    category: 'Tips Outbound',
    publishedAt: '14 Desember 2026',
    readTime: '6 Menit Baca',
    author: 'Tim Redaksi Edukasi Wisata Nusantara',
    authorRole: 'Praktisi Kepanduan & Edukasi Luar Ruang',
    image: '/images/pkg-fun-gathering.jpg',
    excerpt:
      'Penyesuaian modul outbound edukasi siswa di Coban Rondo untuk jenjang SD, SMP, dan SMA/SMK agar tepat sasaran sesuai usia dan karakter peserta.',
    callout:
      'Modul permainan edukasi yang baik selalu menyesuaikan tingkat tantangan fisik dan psikologis peserta—mulai dari motorik ceria untuk SD hingga simulasi kepemimpinan strategis untuk SMA/SMK.',
    sections: [
      {
        heading: '1. Penyesuaian Modul Berdasarkan Jenjang Pendidikan',
        paragraphs: [
          'Setiap jenjang usia siswa memiliki kebutuhan perkembangan yang berbeda. Memaksakan permainan strategi yang terlalu rumit bagi siswa sekolah dasar akan membuat mereka kehilangan fokus, sedangkan permainan yang terlalu sederhana bagi siswa SMA akan terasa membosankan.',
        ],
        bullets: [
          'Jenjang SD (Usia 7–12 Tahun): Fokus pada motorik, keceriaan, rasa percaya diri, dan cinta alam. Contoh permainan: estafet air, jembatan titian rendah, dan tebak jejak satwa.',
          'Jenjang SMP (Usia 13–15 Tahun): Fokus pada kekompakan tim, disiplin, dan komunikasi antar-anggota. Contoh permainan: transfer bola pipa bocor, jaring laba-laba rendah, dan misi labirin.',
          'Jenjang SMA & SMK (Usia 16–18 Tahun): Fokus pada kepemimpinan, pemecahan masalah kompleks, dan manajemen strategi. Contoh permainan: simulasi menara bambu, navigasi peta buta, dan studi kasus kelompok.',
        ],
      },
      {
        heading: '2. Rasio Fasilitator & Standar Pendampingan',
        paragraphs: [
          'Untuk menjaga keterlibatan aktif setiap siswa, rasio ideal adalah 1 fasilitator mendampingi 12–15 siswa dalam satu kelompok kecil. Setiap pos permainan juga wajib diawasi oleh guru pendamping agar nilai-nilai karakter yang dibangun selaras dengan visi pendidikan sekolah.',
        ],
      },
    ],
  },
  {
    slug: 'rundown-acara-gathering-sekolah-di-coban-rondo',
    title: 'Susunan Rundown Acara Gathering Sekolah di Coban Rondo Sehari Penuh',
    category: 'Tips Outbound',
    publishedAt: '14 Desember 2026',
    readTime: '6 Menit Baca',
    author: 'Tim Redaksi Edukasi Wisata Nusantara',
    authorRole: 'Koordinator Manajemen Perjalanan Wisata Edukasi',
    image: '/images/hero-outbound.jpg',
    excerpt:
      'Contoh susunan jadwal acara (rundown) gathering sekolah sehari penuh di Coban Rondo mulai dari keberangkatan, sesi outbound, ISHOMA, hingga kepulangan.',
    callout:
      'Rundown yang realistis selalu menyisakan jeda transisi 10–15 menit antar-sesi untuk mobilisasi rombongan besar agar jadwal makan siang dan sholat tetap tepat waktu.',
    sections: [
      {
        heading: '1. Jadwal Keberangkatan & Kedatangan (06.30 – 09.00 WIB)',
        paragraphs: [
          'Ketepatan waktu pada pagi hari menentukan kelancaran seluruh rangkaian acara. Wali kelas dan tim medis melakukan pengecekan kehadiran siswa, doa bersama, serta pemeriksaan tas P3K sebelum bus berangkat menuju kawasan wisata Coban Rondo, Pujon.',
        ],
        bullets: [
          '06.30 – 07.00: Kumpul di sekolah, presensi siswa, dan pemuatan logistik ke bagasi bus.',
          '07.00 – 08.30: Perjalanan menuju kawasan Coban Rondo oleh koordinator transportasi.',
          '08.30 – 09.00: Kedatangan di area parkir, proses tiket masuk, dan mobilisasi menuju lapangan utama.',
        ],
      },
      {
        heading: '2. Sesi Pembukaan, Outbound & ISHOMA (09.00 – 13.30 WIB)',
        paragraphs: [
          'Setelah pembukaan singkat dan senam peregangan bersama, siswa dibagi ke dalam kelompok-kelompok kecil untuk mengikuti sirkuit permainan kekompakan dan pos edukasi di area lapangan serta hutan pinus.',
        ],
        bullets: [
          '09.00 – 09.45: Upacara pembukaan singkat, senam peregangan, dan sesi pencair suasana (ice breaking).',
          '09.45 – 12.00: Permainan kekompakan tim dan tantangan pos edukasi antar-kelompok.',
          '12.00 – 13.30: Istirahat, sholat berjamaah di musala, makan siang bersama, dan pembersihan area.',
        ],
      },
      {
        heading: '3. Sesi Penutup & Perjalanan Pulang (13.30 – 16.00 WIB)',
        paragraphs: [
          'Sore hari diisi dengan permainan final kolaborasi seluruh angkatan, refleksi nilai kebersamaan, pembagian hadiah kelompok terkompak, serta sesi foto bersama sebelum rombongan kembali ke sekolah dengan tertib.',
        ],
      },
    ],
  },
  {
    slug: 'aturan-keselamatan-perlengkapan-gathering-sekolah-di-coban-rondo',
    title: 'Aturan Keselamatan dan Perlengkapan Wajib Gathering Sekolah di Coban Rondo',
    category: 'Keselamatan',
    publishedAt: '15 Desember 2026',
    readTime: '7 Menit Baca',
    author: 'Tim Redaksi Edukasi Wisata Nusantara',
    authorRole: 'Praktisi Keselamatan Perjalanan & Kesehatan Lingkungan Sekolah',
    image: '/images/pkg-camping.jpg',
    excerpt:
      'Daftar perlengkapan wajib siswa, aturan keselamatan di zona hutan pinus dan air terjun, serta catatan penyiapan logistik pribadi untuk orang tua.',
    callout:
      'Pastikan setiap siswa mengenakan sepatu olahraga bertapak karet dan membawa jas hujan lipat—hindari sandal jepit atau pakaian berbahan denim tebal.',
    sections: [
      {
        heading: '1. Daftar Perlengkapan Wajib Siswa',
        paragraphs: [
          'Beraktivitas di kawasan pegunungan Coban Rondo membutuhkan persiapan pakaian dan perlengkapan yang tepat agar siswa tetap nyaman bergerak sekaligus terlindungi dari udara dingin atau gerimis.',
        ],
        bullets: [
          'Pakaian Lapangan: Kaos olahraga sekolah, celana panjang training, dan jaket hangat (hindari bahan denim tebal yang sulit kering).',
          'Alas Kaki: Sepatu olahraga atau sepatu lapangan bertapak karet dan kaus kaki cadangan; dilarang memakai sandal jepit.',
          'Antisipasi Cuaca: Jas hujan lipat atau ponco plastik dan topi lapangan di kantong luar tas ransel.',
          'Logistik & Kesehatan Pribadi: Botol minum 600 ml, tisu basah/kering, kantong plastik pakaian basah, serta obat pribadi (asma/alergi/anti-mabuk) berlabel nama.',
        ],
      },
      {
        heading: '2. Aturan Pengawasan di Zona Kegiatan',
        paragraphs: [
          'Setiap zona di Coban Rondo memiliki karakter kontur tanah yang berbeda. Di lapangan rumput utama, pasang pembatas pita agar siswa tidak berpencar. Di area hutan pinus, pastikan alas duduk terpal terpasang rapi dan sampah terkumpul.',
          'Khusus di area sekitar air terjun yang lembap dan berbatu licin, siswa wajib berada di belakang pagar pembatas kolam jatuhan air dan selalu dalam pengawasan langsung guru pendamping.',
        ],
      },
    ],
  },
];
