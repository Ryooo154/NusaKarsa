export interface OutboundPackage {
  slug: string;
  title: string;
  category: 'Corporate' | 'Fun Gathering' | 'Adventure' | 'Sekolah' | 'Camping';
  filterKey: 'corporate' | 'adventure' | 'sekolah';
  duration: string;
  minPax: number;
  priceFrom: number;
  priceDisplay: string;
  locationHighlight: string;
  image: string;
  badge?: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  facilities: string[];
  rundown: { time: string; activity: string; detail: string }[];
  objectives: string[];
  addons: { name: string; price: string }[];
}

export const PACKAGES: OutboundPackage[] = [
  {
    slug: 'corporate-team-building',
    title: 'Corporate Team Building & Synergy',
    category: 'Corporate',
    filterKey: 'corporate',
    duration: '1 Hari (Fullday)',
    minPax: 30,
    priceFrom: 185000,
    priceDisplay: 'Rp 185.000',
    locationHighlight: 'Batu, Puncak, Lembang, Trawas',
    image: '/images/pkg-corporate.jpg',
    badge: 'Terlaris B2B',
    shortDesc:
      'Program experiential learning untuk memperkuat komunikasi lintas divisi, kepemimpinan, dan kolaborasi kerja tim perusahaan.',
    fullDesc:
      'Dirancang khusus untuk perusahaan, BUMN, dan instansi pemerintahan yang ingin meningkatkan soliditas tim secara terukur. Setiap permainan dipandu fasilitator bersertifikat BNSP dan ditutup dengan sesi debriefing reflektif agar nilai kerja sama langsung relevan dengan tantangan di kantor.',
    highlights: [
      'Ice breaking & grouping energizer',
      '4–6 simulasi team challenge & leadership',
      '1x makan siang prasmanan + 2x coffee break',
      'Dokumentasi foto & video highlight',
      'P3K standar & air mineral',
    ],
    facilities: [
      'Master Game & Fasilitator bersertifikat BNSP (rasio 1:12)',
      'Sewa lahan outbound & area aula cadangan (anti-hujan)',
      'Sound system lapangan & perlengkapan game lengkap',
      'Spanduk / backdrop kegiatan ukuran custom',
      'Makan siang prasmanan menu nusantara + 2x snack & coffee break',
      'Dokumentasi foto DSLR + video short reel',
      'Tim medis lapangan, P3K, dan asuransi kegiatan',
    ],
    rundown: [
      {
        time: '08.00 - 08.45',
        activity: 'Registrasi, Welcome Drink & Pembukaan',
        detail: 'Pengkondisian peserta, pembagian bandana tim, dan pengenalan safety briefing.',
      },
      {
        time: '08.45 - 09.45',
        activity: 'Ice Breaking & Grouping Energizer',
        detail: 'Pencairan suasana, yel-yel tim, dan pembangunan energi positif bersama.',
      },
      {
        time: '09.45 - 12.00',
        activity: 'Core Synergy & Problem Solving Games',
        detail: 'Sirkuit permainan komunikasi, trust fall, strategy pipeline, dan goal alignment.',
      },
      {
        time: '12.00 - 13.15',
        activity: 'ISHOMA & Makan Siang Prasmanan',
        detail: 'Istirahat, sholat, dan makan siang bersama di area pendopo.',
      },
      {
        time: '13.15 - 15.15',
        activity: 'Final Big Project & Debriefing',
        detail: 'Tantangan kolaborasi seluruh divisi dilanjutkan refleksi nilai kerja bersama Lead Trainer.',
      },
      {
        time: '15.15 - 16.00',
        activity: 'Penutupan, Awarding & Foto Bersama',
        detail: 'Pengumuman tim terbaik, coffee break sore, dan sesi foto grup.',
      },
    ],
    objectives: [
      'Memecah sekat komunikasi antar departemen (silo mentality)',
      'Melatih pengambilan keputusan cepat di bawah tekanan',
      'Meningkatkan rasa saling percaya dan tanggung jawab kolektif',
    ],
    addons: [
      { name: 'Kaos Event / Jersey Custom', price: 'Rp 75.000 / pax' },
      { name: 'Dokumentasi Drone Pilot', price: 'Rp 1.500.000 / event' },
      { name: 'Bus Pariwisata Executive (PP)', price: 'Mulai Rp 3.800.000 / unit' },
    ],
  },
  {
    slug: 'fun-outbound-gathering',
    title: 'Fun Outbound & Employee Gathering',
    category: 'Fun Gathering',
    filterKey: 'corporate',
    duration: '1 Hari (6 Jam)',
    minPax: 30,
    priceFrom: 150000,
    priceDisplay: 'Rp 150.000',
    locationHighlight: 'Batu, Bogor, Lembang, Kaliurang',
    image: '/images/pkg-fun-gathering.jpg',
    badge: 'Favorit Kantor',
    shortDesc:
      'Kegiatan rekreasi penuh tawa untuk melepas penat kerja, mempererat keakraban karyawan maupun family gathering.',
    fullDesc:
      'Pilihan tepat bagi perusahaan atau komunitas yang mengutamakan suasana ceria, santai, namun tetap mempererat ikatan kekeluargaan. Cocok untuk Employee Gathering tahunan, Family Day, maupun acara halal bihalal perusahaan.',
    highlights: [
      'Ice breaking & fun competition games',
      'Makan siang prasmanan & 1x snack',
      'Sound system & MC hiburan',
      'Dokumentasi kegiatan & P3K',
      'Gratis spanduk acara',
    ],
    facilities: [
      'MC & Game Master energik berpengalaman',
      'Tiket masuk kawasan wisata & sewa lapangan rumput',
      'Peralatan fun games lengkap & aman untuk segala usia',
      '1x makan siang prasmanan + 1x coffee break pagi',
      'Sound system portable & mic wireless',
      'Dokumentasi foto digital & banner kegiatan',
    ],
    rundown: [
      {
        time: '08.30 - 09.15',
        activity: 'Kedatangan & Coffee Break Pagi',
        detail: 'Registrasi peserta dan menikmati hidangan pembuka di lokasi.',
      },
      {
        time: '09.15 - 10.15',
        activity: 'Senam Ceria & Ice Breaking Massal',
        detail: 'Gerak ritmis dan permainan pemecah kebekuan penuh gelak tawa.',
      },
      {
        time: '10.15 - 12.00',
        activity: 'Kompetisi Fun Games Antar Kelompok',
        detail: 'Estafet air, balap karung estafet, tarik tambang taktis, dan puzzle warna.',
      },
      {
        time: '12.00 - 13.30',
        activity: 'Makan Siang & Ramah Tamah',
        detail: 'Makan siang bersama diiringi musik hiburan dan doorprize.',
      },
      {
        time: '13.30 - 14.30',
        activity: 'Final Games, Pembagian Hadiah & Penutup',
        detail: 'Penyerahan trophy/hadiah kategori terkompak dan foto bersama.',
      },
    ],
    objectives: [
      'Menyegarkan kembali semangat kerja dan mengurangi stres kerja',
      'Menciptakan memori positif antar karyawan dan keluarga',
      'Membangun atmosfer kerja yang hangat dan inklusif',
    ],
    addons: [
      { name: 'Live Acoustic / Electone Hiburan', price: 'Rp 2.200.000 / sesi' },
      { name: 'Paket Doorprize Elektronik & Souvenir', price: 'Menyesuaikan anggaran' },
      { name: 'Upgrade Makan Siang Kambing Guling / BBQ', price: 'Rp 85.000 / pax' },
    ],
  },
  {
    slug: 'adventure-rafting-offroad',
    title: 'Adventure: Rafting, Offroad & Paintball',
    category: 'Adventure',
    filterKey: 'adventure',
    duration: '1 Hari (Full Adventure)',
    minPax: 20,
    priceFrom: 295000,
    priceDisplay: 'Rp 295.000',
    locationHighlight: 'Pacet, Batu, Pangalengan, Sungai Elo',
    image: '/images/pkg-adventure.jpg',
    badge: 'Adrenalin Tinggi',
    shortDesc:
      'Kombinasi arung jeram menantang, wisata jeep offroad hutan pinus, dan simulasi tempur paintball dengan standar safety ketat.',
    fullDesc:
      'Nikmati pengalaman pacu adrenalin bersama rekan tim! Anda dapat memilih kombinasi aktivitas petualangan seperti Rafting Grade II–III sepanjang 7–9 km, Jeep Offroad 4x4 melintasi jalur berlumpur dan perkebunan teh, atau pertempuran taktis Paintball Wargame di arena hutan alami.',
    highlights: [
      'Rafting 7–9 km dengan skipper profesional',
      'Safety gear standar internasional + asuransi',
      'Pilihan Paintball (40 peluru) atau Jeep Offroad',
      'Makan siang menu hangat khas pegunungan',
      'Shuttle transport lokal & bilas air hangat',
    ],
    facilities: [
      'Peralatan safety standar: helm, pelampung, dayung, google paintball',
      'Pemandu sungai (skipper) & rescue team bersertifikat',
      '40 butir peluru paintball + seragam loreng + pelindung dada',
      'Kendaraan transport lokal dari finish point ke basecamp',
      'Welcome drink jahe hangat / kelapa muda + makan siang prasmanan',
      'Kamar bilas bersih & asuransi wisata petualangan',
    ],
    rundown: [
      {
        time: '08.00 - 08.30',
        activity: 'Briefing Keselamatan & Pemasangan Gear',
        detail: 'Pengecekan perlengkapan pelampung, helm, serta simulasi komando dayung.',
      },
      {
        time: '08.30 - 11.00',
        activity: 'Ekspedisi Arung Jeram / Jeep Offroad',
        detail: 'Menaklukkan jeram sungai alami atau trek hutan pinus penuh tantangan.',
      },
      {
        time: '11.00 - 12.30',
        activity: 'Bilas, Welcome Drink & Makan Siang',
        detail: 'Minuman penghangat tubuh dilanjutkan santap siang di basecamp.',
      },
      {
        time: '12.30 - 15.00',
        activity: 'Sesi Paintball Wargame / Fun Outbound',
        detail: 'Simulasi strategi tim merebut bendera lawan di arena bunker hutan.',
      },
      {
        time: '15.00 - 15.30',
        activity: 'Penutupan & Pengiriman Dokumentasi',
        detail: 'Review keseruan acara dan penyerahan file foto aksi.',
      },
    ],
    objectives: [
      'Melatih keberanian keluar dari zona nyaman secara terukur',
      'Menguji koordinasi taktis dan kecepatan strategi kelompok',
      'Memberikan pengalaman petualangan yang tak terlupakan',
    ],
    addons: [
      { name: 'Tambahan Peluru Paintball (50 butir)', price: 'Rp 50.000 / pax' },
      { name: 'Action Cam & Videographer Sungai', price: 'Rp 750.000 / tim' },
      { name: 'Penginapan Villa / Resort 2D1N', price: 'Mulai Rp 220.000 / pax' },
    ],
  },
  {
    slug: 'ldks-edukasi-sekolah',
    title: 'LDKS & Outbound Edukasi Sekolah',
    category: 'Sekolah',
    filterKey: 'sekolah',
    duration: '2 Hari 1 Malam / Fullday',
    minPax: 40,
    priceFrom: 135000,
    priceDisplay: 'Rp 135.000',
    locationHighlight: 'Coban Talun, Trawas, Sentul, Kaliurang',
    image: '/images/pkg-ldks.jpg',
    badge: 'Kurikulum Edukatif',
    shortDesc:
      'Latihan Dasar Kepemimpinan Siswa (LDKS), pembentukan karakter, dan outing edukatif yang aman bagi SMP, SMA, hingga Mahasiswa.',
    fullDesc:
      'Program pembinaan karakter generasi muda yang memadukan materi kepemimpinan kelas, kedisiplinan, dan simulasi outbound di alam terbuka. Dirancang ramah anak/remaja dengan pendekatan edukatif, tanpa perpeloncoan, serta diawasi pembina dan tim medis 24 jam.',
    highlights: [
      'Materi Public Speaking & Kepemimpinan OSIS',
      'Low-ropes & teamwork problem solving',
      'Api unggun & renungan malam bermakna',
      'Pengawasan pendamping & P3K 24 jam',
      'Sertifikat keikutsertaan siswa',
    ],
    facilities: [
      'Instruktur edukasi & motivator remaja berpengalaman',
      'Akomodasi barak / tenda dome kapasitas 4–6 siswa (untuk paket 2D1N)',
      'Konsumsi bergizi 3x makan + 2x snack hangat (2D1N) atau 1x makan (Fullday)',
      'Aula kegiatan indoor, proyektor LCD & sound system',
      'Perlengkapan api unggun & games karakter lengkap',
      'E-sertifikat peserta dan dokumentasi kegiatan sekolah',
    ],
    rundown: [
      {
        time: 'Hari 1 • 08.00',
        activity: 'Upacara Pembukaan & Kontrak Belajar',
        detail: 'Penanaman tata tertib, disiplin waktu, dan pembagian regu.',
      },
      {
        time: 'Hari 1 • 10.00',
        activity: 'Materi Kepemimpinan & Manajemen Organisasi',
        detail: 'Pelatihan public speaking, problem solving, dan etika berorganisasi.',
      },
      {
        time: 'Hari 1 • 19.30',
        activity: 'Pentas Seni Regu & Api Unggun Refleksi',
        detail: 'Ekspresi kreativitas siswa dan sesi motivasi nilai kepemimpinan.',
      },
      {
        time: 'Hari 2 • 07.30',
        activity: 'Senam Pagi & Sirkuit Outbound Karakter',
        detail: 'Low-ropes challenge, jembatan tali, dan kerja sama tim di alam.',
      },
      {
        time: 'Hari 2 • 12.30',
        activity: 'Penutupan & Pembagian Sertifikat',
        detail: 'Evaluasi bersama guru pendamping dan perjalanan pulang.',
      },
    ],
    objectives: [
      'Membentuk jiwa kepemimpinan, tanggung jawab, dan kemandirian siswa',
      'Menanamkan empati, solidaritas, dan kepedulian lingkungan',
      'Melatih kemampuan komunikasi dan pengelolaan organisasi OSIS/MPK',
    ],
    addons: [
      { name: 'Upgrade Menginap 2D1N Villa/Barrack', price: 'Rp 145.000 / siswa' },
      { name: 'Kunjungan Edukasi Wisata Petik Apel / Susu', price: 'Rp 45.000 / siswa' },
      { name: 'Spanduk & Buku Panduan Cetak LDKS', price: 'Rp 20.000 / siswa' },
    ],
  },
  {
    slug: 'camping-campervan-2d1n',
    title: 'Camping Pinus & Campervan 2D1N',
    category: 'Camping',
    filterKey: 'adventure',
    duration: '2 Hari 1 Malam (2D1N)',
    minPax: 20,
    priceFrom: 345000,
    priceDisplay: 'Rp 345.000',
    locationHighlight: 'Coban Talun, Cikole Lembang, Gunung Pancar',
    image: '/images/pkg-camping.jpg',
    badge: 'Eksklusif Alam',
    shortDesc:
      'Pengalaman menginap di tengah hutan pinus dengan tenda glamping/dome nyaman, BBQ malam, api unggun, dan sesi outbound pagi.',
    fullDesc:
      'Cocok untuk tim startup, komunitas, hingga corporate retreat yang menginginkan suasana intim jauh dari hiruk pikuk kota. Peserta menikmati kesejukan hutan pinus lengkap dengan fasilitas tidur nyaman (matras tebal, sleeping bag, bantal, lampu tenda), makan malam BBQ, serta sesi team building pada pagi hari.',
    highlights: [
      'Tenda glamping / dome eksklusif (isi 2–4 pax)',
      'Malam keakraban BBQ & api unggun akustik',
      'Sesi outbound pagi & trekking ringan',
      'Konsumsi lengkap 3x makan + kopi/teh hangat',
      'Toilet bersih & area parkir campervan',
    ],
    facilities: [
      'Tenda camping/glamping lengkap matras empuk, bantal, sleeping bag & lampu',
      'Makan malam BBQ Grill + jagung bakar & wedang jahe hangat',
      'Sarapan pagi, makan siang hari ke-2 & coffee break',
      'Paket Outbound Fun / Team Building pagi (3 jam)',
      'Instalasi listrik area camp, penerangan estetik & sound system akustik',
      'Toilet air bersih terjaga & keamanan basecamp 24 jam',
    ],
    rundown: [
      {
        time: 'Hari 1 • 14.00',
        activity: 'Check-in Camp & Welcome Drink',
        detail: 'Pembagian tenda, orientasi area hutan pinus, dan waktu santai foto.',
      },
      {
        time: 'Hari 1 • 16.00',
        activity: 'Coffee Break Sore & Trekking Air Terjun',
        detail: 'Jalan santai menikmati panorama alam dan udara sejuk pegunungan.',
      },
      {
        time: 'Hari 1 • 19.00',
        activity: 'Dinner BBQ, Api Unggun & Sharing Session',
        detail: 'Makan malam bakaran bersama diiringi musik akustik hangat.',
      },
      {
        time: 'Hari 2 • 07.00',
        activity: 'Sarapan & Morning Outbound Synergy',
        detail: 'Sesi permainan kelompok yang membangkitkan energi positif pagi hari.',
      },
      {
        time: 'Hari 2 • 12.00',
        activity: 'Makan Siang & Check-out',
        detail: 'Ramah tamah penutupan dan persiapan kembali ke kota asal.',
      },
    ],
    objectives: [
      'Membangun keakraban mendalam (deep bonding) dalam suasana santai',
      'Digital detox & pemulihan fokus kreatif tim perusahaan',
      'Menyatukan rekreasi alam dengan aktivitas kolaborasi ringan',
    ],
    addons: [
      { name: 'Sewa Campervan / Motorhome Spot', price: 'Mulai Rp 950.000 / unit' },
      { name: 'Proyektor Outdoor Layar Tancap', price: 'Rp 650.000 / malam' },
      { name: 'Barista Coffee Booth On-Site', price: 'Rp 1.800.000 / 50 cup' },
    ],
  },
];
