export const SITE = {
  brandName: 'NUSAKARSA',
  brandTagline: 'Outbound & Team Building',
  fullTitle: 'NusaKarsa Outbound — Jasa Outbound, Team Building & Adventure Profesional',
  description:
    'Platform layanan outbound, corporate team building, employee gathering, rafting, offroad, paintball, LDKS sekolah, dan camping terpercaya di Indonesia dengan fasilitator bersertifikat BNSP.',
  whatsappNumber: '6281234567890',
  whatsappDisplay: '+62 812-3456-7890',
  email: 'halo@nusakarsaoutbound.id',
  address: 'Jl. Raya Selecta No. 88, Kota Batu, Jawa Timur & Basecamp Puncak Bogor',
  hours: 'Senin - Minggu: 08.00 - 20.00 WIB',
  socials: {
    instagram: 'https://instagram.com',
    tiktok: 'https://tiktok.com',
    youtube: 'https://youtube.com',
  },
};

export interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
  icon: string;
}

export const NAV_PACKAGES: NavDropdownItem[] = [
  {
    label: 'Corporate Team Building',
    description: 'Program kepemimpinan, komunikasi & sinergi tim B2B.',
    href: '/paket/corporate-team-building',
    icon: 'briefcase',
  },
  {
    label: 'Fun Outbound & Gathering',
    description: 'Ice breaking seru & employee/family gathering.',
    href: '/paket/fun-outbound-gathering',
    icon: 'sparkles',
  },
  {
    label: 'Adventure (Rafting, Offroad, Paintball)',
    description: 'Adrenalin arung jeram, jeep offroad & simulasi tempur.',
    href: '/paket/adventure-rafting-offroad',
    icon: 'compass',
  },
  {
    label: 'LDKS & Edukasi Sekolah',
    description: 'Latihan kepemimpinan siswa, karakter & outing edukatif.',
    href: '/paket/ldks-edukasi-sekolah',
    icon: 'graduation',
  },
  {
    label: 'Camping & Campervan',
    description: 'Glamping pinus & campervan eksklusif bernuansa alam.',
    href: '/paket/camping-campervan-2d1n',
    icon: 'tent',
  },
];

export const NAV_DESTINATIONS: NavDropdownItem[] = [
  {
    label: 'Batu & Malang',
    description: 'Udara sejuk pegunungan, Coban Talun & area resort.',
    href: '/destinasi#batu-malang',
    icon: 'mountain',
  },
  {
    label: 'Trawas & Pacet',
    description: 'Hutan pinus luas, sungai rafting & villa gathering.',
    href: '/destinasi#trawas-pacet',
    icon: 'trees',
  },
  {
    label: 'Bogor & Puncak',
    description: 'Akses cepat Jabodetabek untuk corporate outing.',
    href: '/destinasi#bogor-puncak',
    icon: 'map-pin',
  },
  {
    label: 'Lembang & Bandung',
    description: 'Cikole pine forest, offroad & tea walk.',
    href: '/destinasi#lembang-bandung',
    icon: 'sun',
  },
  {
    label: 'Yogyakarta & Kaliurang',
    description: 'Jeep Merapi Lava Tour & desa wisata budaya.',
    href: '/destinasi#yogyakarta',
    icon: 'compass',
  },
];

export const VALUE_PROPS = [
  {
    title: 'Fasilitator Bersertifikat BNSP',
    description:
      'Seluruh trainer, master games, dan pemandu lapangan memiliki sertifikasi kompetensi resmi dari BNSP & pengalaman menangani ratusan klien korporat.',
    icon: 'award',
  },
  {
    title: 'Safety Gear Standar Internasional',
    description:
      'Peralatan high-ropes, helm, pelampung rafting, dan unit P3K terinspeksi rutin sesuai standar keamanan kegiatan alam bebas.',
    icon: 'shield',
  },
  {
    title: 'Konsep Program Custom & Terukur',
    description:
      'Setiap modul permainan dirancang khusus menyesuaikan KPI perusahaan, profil peserta, hingga tema acara Anda.',
    icon: 'sliders',
  },
  {
    title: 'Pilihan Lokasi Luas & Strategis',
    description:
      'Bermitra dengan 25+ venue resmi di Batu, Trawas, Puncak, Lembang, dan Kaliurang lengkap dengan fasilitas aula & resort.',
    icon: 'map',
  },
];

export const CLIENT_LOGOS = [
  'PT Bank Mandiri Tbk',
  'Telkom Indonesia',
  'Pertamina Hulu Energi',
  'Astra International',
  'Pupuk Kaltim',
  'Universitas Brawijaya',
  'Pemkot Surabaya',
  'Kawan Lama Group',
];

export const TESTIMONIALS = [
  {
    name: 'Rina Kusumawardani',
    role: 'HRD Manager — PT Sentra Logistik Nusantara',
    quote:
      'Program Corporate Team Building di Batu benar-benar mengubah dinamika tim kami. Fasilitatornya komunikatif, debriefing-nya mengena ke KPI kerja, dan semua panitia tinggal terima beres.',
    event: '120 Peserta • Batu, Malang',
    image: '/images/pkg-corporate.jpg',
  },
  {
    name: 'Budi Hartono',
    role: 'Ketua Panitia Employee Gathering — Bank Daerah Jatim',
    quote:
      'Dari sesi ice breaking pagi sampai rafting sore dan malam keakraban, rundown berjalan tepat waktu tanpa kendala. Dokumentasi drone dan fotonya juga cepat dikirim.',
    event: '85 Peserta • Pacet, Mojokerto',
    image: '/images/pkg-adventure.jpg',
  },
  {
    name: 'Dra. Siti Aminah',
    role: 'Wakasek Kesiswaan — SMAN 3 Malang',
    quote:
      'Anak-anak sangat antusias mengikuti LDKS & karakter building. Materi kedisiplinan dikemas menyenangkan namun tetap tegas dengan pengawasan keselamatan yang ketat.',
    event: '210 Siswa • Coban Talun',
    image: '/images/pkg-ldks.jpg',
  },
];

export const FAQS = [
  {
    question: 'Berapa jumlah minimal peserta untuk pemesanan paket outbound?',
    answer:
      'Minimal peserta bervariasi tergantung jenis paket, umumnya mulai dari 20–30 pax. Untuk kelompok kecil di bawah 20 orang (komunitas atau keluarga), kami tetap melayani dengan penyesuaian paket privat.',
  },
  {
    question: 'Bagaimana sistem pembayaran dan uang muka (DP)?',
    answer:
      'Booking tanggal kegiatan dikonfirmasi dengan pembayaran DP sebesar 30% dari total estimasi biaya. Pelunasan sebesar 70% dapat diselesaikan paling lambat H-3 sebelum acara atau sesuai termin administrasi perusahaan/instansi (mendukung SPK/Faktur Pajak).',
  },
  {
    question: 'Bagaimana kebijakan jika terjadi hujan saat hari pelaksanaan?',
    answer:
      'Kami selalu menyiapkan Plan B berupa ruang aula/pendopo semi-indoor di setiap venue mitra sehingga aktivitas team building tetap berjalan lancar dan seru tanpa mengurangi esensi program.',
  },
  {
    question: 'Apakah biaya paket sudah termasuk asuransi peserta?',
    answer:
      'Ya, seluruh paket khususnya program Adventure (Rafting, Offroad, Paintball) dan paket menginap sudah dilengkapi perlindungan asuransi kecelakaan kegiatan wisata serta tim P3K siaga di lapangan.',
  },
  {
    question: 'Bisakah kami meminta konsep acara custom atau survei lokasi terlebih dahulu?',
    answer:
      'Tentu! Tim kami siap mendampingi survei venue gratis (untuk rombongan di atas 50 pax) serta menyusun proposal rundown custom sesuai tujuan gathering atau training perusahaan Anda.',
  },
];
