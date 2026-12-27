/*
 * Data utama situs: identitas, kontak, lokasi, kartu unggulan, galeri, dan video.
 * (Teks naratif per bagian — profil pengelola, fasilitas, label formulir — ada di komponennya.)
 *
 * PERLU DIGANTI sebelum dipublikasikan, karena semuanya masih contoh:
 * nomor WhatsApp, email, alamat & rute (diasumsikan Desa Cibodas, Lembang),
 * angka statistik, akun media sosial, ID YouTube, dan foto.
 */

export const SITE = {
  name: "Desa Wisata Cibodas Asri",
  manager: "Pokdarwis Cibodas Asri",
  region: "Lembang, Bandung Barat",
  address: "Jl. Maribaya Timur, Desa Cibodas, Kec. Lembang, Kab. Bandung Barat, Jawa Barat 40391",
  addressShort: "Jl. Maribaya Timur, Lembang",
  /** Format internasional tanpa "+" — dipakai untuk tautan wa.me */
  whatsapp: "6281234567890",
  whatsappDisplay: "0812-3456-7890",
  email: "halo@cibodasasri.id",
  mapsQuery: "Desa Cibodas, Lembang, Kabupaten Bandung Barat, Jawa Barat",
} as const;

const DEFAULT_WA_MESSAGE =
  "Halo Pengelola Desa Wisata Cibodas Asri, saya ingin bertanya tentang kunjungan ke desa.";

export function waLink(message: string = DEFAULT_WA_MESSAGE) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

const mapsQuery = encodeURIComponent(SITE.mapsQuery);
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${mapsQuery}&z=13&hl=id&output=embed`;
export const MAPS_PLACE_URL = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;

/** URL foto Pexels dengan ukuran tertentu (tanpa `h` = proporsi asli). */
export function px(id: number, w: number, h?: number) {
  const size = h ? `&w=${w}&h=${h}` : `&w=${w}`;
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop${size}`;
}

/* ------------------------------ Navigasi ------------------------------ */

export const NAV_ITEMS = [
  { id: "beranda", label: "Home" },
  { id: "tentang", label: "Tentang Kami" },
  { id: "galeri", label: "Foto Galeri" },
  { id: "video", label: "Video Galeri" },
  { id: "lokasi", label: "Google Map" },
  { id: "kontak", label: "Kontak" },
] as const;

/* -------------------------------- Hero -------------------------------- */

export const HERO_PHOTO = 10615058;

export const HERO_SUMMARY =
  "Curug yang jernih, bumi perkemahan di hutan pinus, dapur warga, dan gardu pandang berkabut — empat pengalaman dalam satu desa di Lembang, dikelola langsung oleh warganya.";

/* ------------------------- Pengalaman unggulan ------------------------ */

export type GalleryCategory = "Air Terjun" | "Camping" | "Kuliner" | "Spot Foto";
export type GalleryFilter = "Semua" | GalleryCategory;

export const GALLERY_FILTERS: GalleryFilter[] = ["Semua", "Air Terjun", "Camping", "Kuliner", "Spot Foto"];

export const HIGHLIGHTS: {
  label: string;
  title: string;
  desc: string;
  photoId: number;
  alt: string;
  category: GalleryCategory;
}[] = [
  {
    label: "Air Terjun",
    title: "Curug Cibodas",
    desc: "Air terjun setinggi 28 meter dengan kolam alami yang jernih. Jalur setapak ±20 menit dari pos informasi.",
    photoId: 18399570,
    alt: "Air terjun di antara pepohonan hijau dengan sungai kecil berbatu di depannya",
    category: "Air Terjun",
  },
  {
    label: "Camping Ground",
    title: "Bumi Perkemahan",
    desc: "Lahan kemah di tengah hutan pinus, buka 24 jam. Tersedia sewa tenda, kayu api unggun, dan air bersih.",
    photoId: 6877877,
    alt: "Deretan tenda menyala di antara pohon pinus saat senja",
    category: "Camping",
  },
  {
    label: "Kuliner Lokal",
    title: "Saung Liwet Asri",
    desc: "Nasi liwet kastrol, ayam bakakak, dan bandrek hangat — dimasak ibu-ibu desa dari hasil kebun sendiri.",
    photoId: 36425664,
    alt: "Satu keluarga menikmati hidangan khas Sunda bersama di meja makan",
    category: "Kuliner",
  },
  {
    label: "Spot Foto Alam",
    title: "Gardu Pandang Kabut",
    desc: "Dek kayu menghadap lembah. Kabut paling tebal pukul 07.00–08.00, cahaya keemasan menjelang sore.",
    photoId: 3232566,
    alt: "Seorang pengunjung berdiri di punggungan bukit menghadap lautan kabut saat matahari terbit",
    category: "Spot Foto",
  },
];

/* ------------------------------- Tentang ------------------------------ */

export const ABOUT_PHOTO = {
  id: 5849182,
  alt: "Tiga petani warga desa berdiri di kebun dengan pohon besar di belakangnya",
};

export const ABOUT_STATS = [
  { value: "07.00–17.00", label: "WIB · Wisata harian" },
  { value: "24 Jam", label: "Camping ground" },
  { value: "42 Warga", label: "Pemandu & pengelola" },
];

export const RULES = [
  { lead: "Bawa pulang sampah Anda.", text: "Kantong sampah gratis tersedia di pos informasi." },
  { lead: "Tetap di jalur resmi.", text: "Ikuti arahan pemandu, terutama di area curug." },
  { lead: "Api unggun di tungku saja.", text: "Padamkan sampai tuntas sebelum tidur." },
  { lead: "Jaga ketenangan malam.", text: "Pukul 22.00–05.00 di seluruh area camping." },
];

/* ----------------------------- Foto galeri ---------------------------- */

export type GalleryPhoto = {
  id: number;
  category: GalleryCategory;
  title: string;
  alt: string;
  desc: string;
};

/* Enam foto pertama tampil saat filter "Semua" belum diperluas. */
export const GALLERY: GalleryPhoto[] = [
  {
    id: 37579115,
    category: "Air Terjun",
    title: "Curug Cibodas",
    alt: "Air terjun melebar di tebing batu dengan seorang pengunjung berdiri di depannya",
    desc: "Aliran utama curug dilihat dari tepi kolam alami.",
  },
  {
    id: 2526025,
    category: "Camping",
    title: "Tenda di Bawah Bintang",
    alt: "Dua tenda kubah menyala jingga di bawah langit malam berbintang",
    desc: "Malam cerah di bumi perkemahan, jauh dari lampu kota.",
  },
  {
    id: 38779845,
    category: "Kuliner",
    title: "Makan Bersama di Saung",
    alt: "Sekelompok orang mengambil nasi tumpeng dan lauk bersama-sama",
    desc: "Paket botram untuk rombongan, disajikan untuk dinikmati beramai-ramai.",
  },
  {
    id: 3232541,
    category: "Spot Foto",
    title: "Fajar di Gardu Pandang",
    alt: "Matahari terbit di atas lautan kabut dengan lereng hijau di sisi kanan",
    desc: "Lautan kabut pagi dilihat dari dek gardu pandang.",
  },
  {
    id: 33852272,
    category: "Spot Foto",
    title: "Kebun Berkabut",
    alt: "Dua petani berjalan di kebun berteras dengan latar pegunungan berkabut",
    desc: "Teras kebun warga di jalur menuju gardu pandang.",
  },
  {
    id: 5597872,
    category: "Air Terjun",
    title: "Curug dari Udara",
    alt: "Foto udara air terjun tinggi di tengah hutan tropis yang lebat",
    desc: "Lembah curug yang dikelilingi hutan lindung desa.",
  },
  {
    id: 37090690,
    category: "Kuliner",
    title: "Nasi Liwet Komplit",
    alt: "Nasi dan aneka lauk tersaji di atas daun pisang dalam nampan bambu",
    desc: "Nasi, lauk, sambal, dan lalapan beralas daun pisang.",
  },
  {
    id: 33260301,
    category: "Camping",
    title: "Lampu Tenda di Hutan Pinus",
    alt: "Tenda berhias lampu kecil menyala di antara pohon pinus pada malam hari",
    desc: "Sewa tenda sudah termasuk lampu dan alas tidur.",
  },
  {
    id: 41794180,
    category: "Air Terjun",
    title: "Undakan Batu Curug",
    alt: "Air mengalir lembut di undakan batu yang dikelilingi pepohonan",
    desc: "Aliran bawah curug, aman untuk bermain air saat debit normal.",
  },
  {
    id: 6130172,
    category: "Spot Foto",
    title: "Jalur Punggungan Hijau",
    alt: "Dua orang berjalan di jalur setapak di tengah perbukitan kebun yang hijau",
    desc: "Jalur santai 15 menit dengan pemandangan lembah.",
  },
  {
    id: 36747762,
    category: "Kuliner",
    title: "Sate Bakar Arang",
    alt: "Seorang juru masak membakar sate di atas bara dengan asap mengepul",
    desc: "Dibakar dadakan di dapur terbuka saung.",
  },
  {
    id: 32973534,
    category: "Camping",
    title: "Siang di Area Kemah",
    alt: "Tenda terpasang di antara pohon-pohon besar pada siang hari",
    desc: "Lahan teduh di bawah tegakan pinus untuk bersantai.",
  },
];

/* ----------------------------- Video galeri --------------------------- */

export type Video = {
  id: string;
  tag: string;
  title: string;
  duration: string;
  desc: string;
  /** Foto sampul (Pexels) yang tampil sebelum video diputar */
  photoId: number;
  /** ID video YouTube — saat ini placeholder, ganti dengan video resmi desa */
  youtubeId: string;
};

export const VIDEOS: Video[] = [
  {
    id: "profil",
    tag: "Profil Desa",
    title: "Pesona Udara Desa Cibodas Asri",
    duration: "02:48",
    desc: "Terbang rendah di atas hutan pinus, kebun warga, dan aliran sungai yang membelah desa.",
    photoId: 3145153,
    youtubeId: "MjnGA3emE98",
  },
  {
    id: "curug",
    tag: "Suasana Curug",
    title: "Gemuruh Curug Cibodas",
    duration: "01:52",
    desc: "Pagi di curug: kabut tipis, percikan air, dan kicau burung dari tebing.",
    photoId: 10164648,
    youtubeId: "dKRUL5-GfrQ",
  },
  {
    id: "camping",
    tag: "Malam Camping",
    title: "Malam di Perkemahan",
    duration: "03:15",
    desc: "Api unggun, tenda menyala, dan sunyi hutan pinus selepas hujan.",
    photoId: 11484865,
    youtubeId: "8hu0w193WzU",
  },
  {
    id: "kuliner",
    tag: "Kuliner Lokal",
    title: "Dapur Saung Liwet Asri",
    duration: "02:20",
    desc: "Nasi liwet kastrol dan lauk rumahan, disajikan hangat di atas daun pisang.",
    photoId: 34156954,
    youtubeId: "7jVdlgRAgqY",
  },
];

/* -------------------------------- Lokasi ------------------------------ */

export const LOCATION_LEAD = "Desa Cibodas berada di kawasan Lembang, sekitar 22 km di utara pusat Kota Bandung.";

export const ROUTE_TEXT =
  "Dari Bandung: Jl. Setiabudi → Alun-alun Lembang → Jl. Maribaya → gerbang desa. Dari Jakarta: Tol Cipularang, keluar GT Pasteur, lalu ikuti arah Lembang.";

export const TRAVEL_TIMES = [
  { from: "Alun-alun Lembang", time: "±25 menit" },
  { from: "Pusat Kota Bandung", time: "±60 menit" },
  { from: "Jakarta via Tol Cipularang", time: "±3 jam" },
];

export const PARKING_TEXT =
  "Parkir utama di gerbang desa untuk ±40 mobil, 150 motor, dan 4 bus kecil. Tarif Rp5.000 motor · Rp10.000 mobil. Bus besar parkir di lapangan desa, lanjut angkutan warga.";

/* -------------------------------- Kontak ------------------------------ */

export const SOCIALS = [
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/desawisata.cibodasasri" },
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/desawisatacibodasasri" },
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@desawisatacibodasasri" },
  { key: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@desawisata.cibodasasri" },
] as const;
