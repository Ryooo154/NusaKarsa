export interface Destination {
  id: string;
  name: string;
  region: string;
  elevation: string;
  travelTime: string;
  image: string;
  highlights: string[];
  recommendedFor: string[];
  description: string;
  venues: string[];
}

export const DESTINATIONS: Destination[] = [
  {
    id: 'batu-malang',
    name: 'Batu & Malang',
    region: 'Jawa Timur',
    elevation: '800–1.200 mdpl',
    travelTime: '± 2 jam dari Surabaya',
    image: '/images/pkg-corporate.jpg',
    highlights: ['Hutan Pinus Coban Talun', 'Selecta & Resort Pegunungan', 'Rafting Sungai Brantas'],
    recommendedFor: ['Corporate Team Building', 'LDKS Sekolah', 'Camping & Campervan'],
    description:
      'Destinasi favorit Jawa Timur dengan udara sejuk pegunungan, pilihan resort bintang 4 hingga area hutan pinus yang luas untuk ratusan peserta.',
    venues: ['Coban Talun Pine Forest', 'Kusuma Agrowisata', 'Pujon Kidul Highland'],
  },
  {
    id: 'trawas-pacet',
    name: 'Trawas & Pacet',
    region: 'Mojokerto, Jawa Timur',
    elevation: '600–900 mdpl',
    travelTime: '± 1,5 jam dari Surabaya',
    image: '/images/pkg-adventure.jpg',
    highlights: ['Arung Jeram Sungai Kromong', 'Air Panas Padusan', 'Villa & Lapangan Luas'],
    recommendedFor: ['Adventure Rafting', 'Employee Gathering', 'Paintball'],
    description:
      'Kombinasi ideal antara akses cepat dari Surabaya-Sidoarjo dan medan petualangan alami mulai dari jeram sungai menantang hingga jalur jeep offroad.',
    venues: ['Basecamp Rafting Pacet', 'Grand Whiz Trawas', 'Ubaya Training Center'],
  },
  {
    id: 'bogor-puncak',
    name: 'Bogor & Puncak',
    region: 'Jawa Barat',
    elevation: '700–1.400 mdpl',
    travelTime: '± 1,5 jam dari Jakarta',
    image: '/images/pkg-fun-gathering.jpg',
    highlights: ['Sentul Eco Edupark', 'Gunung Pancar', 'Kebun Teh Puncak'],
    recommendedFor: ['Corporate Outing Jabodetabek', 'Fun Gathering', 'Glamping'],
    description:
      'Lokasi paling strategis bagi perusahaan Jabodetabek yang membutuhkan agenda fullday atau 2D1N tanpa perjalanan darat terlalu panjang.',
    venues: ['Taman Budaya Sentul', 'Hutan Pinus Gunung Pancar', 'Rancamaya Highland'],
  },
  {
    id: 'lembang-bandung',
    name: 'Lembang & Bandung',
    region: 'Jawa Barat',
    elevation: '1.100–1.500 mdpl',
    travelTime: '± 45 menit dari Kota Bandung',
    image: '/images/pkg-camping.jpg',
    highlights: ['Orchid Forest Cikole', 'Trek Offroad Sukawana', 'Rafting Pangalengan'],
    recommendedFor: ['Camping & Campervan', 'Offroad Land Rover', 'Team Synergy'],
    description:
      'Nuansa hutan pinus tropis yang ikonik, jalur offroad legendaris, serta venue berkelas untuk executive retreat dan gathering kreatif.',
    venues: ['Zone 235 Cikole', 'Grafika Cikole', 'Situ Cileunca Pangalengan'],
  },
  {
    id: 'yogyakarta',
    name: 'Yogyakarta & Kaliurang',
    region: 'D.I. Yogyakarta',
    elevation: '600–900 mdpl',
    travelTime: '± 45 menit dari Tugu Jogja',
    image: '/images/pkg-ldks.jpg',
    highlights: ['Jeep Lava Tour Merapi', 'Desa Wisata Pentingsari', 'Rafting Sungai Elo'],
    recommendedFor: ['Cultural Outbound', 'Jeep Adventure', 'Family Gathering'],
    description:
      'Memadukan keseruan team building modern dengan kearifan lokal desa wisata, panorama Gunung Merapi, dan petualangan sungai yang aman bagi pemula.',
    venues: ['Desa Wisata Pentingsari', 'Ledok Sambi Kaliurang', 'Basecamp Sungai Elo'],
  },
];
