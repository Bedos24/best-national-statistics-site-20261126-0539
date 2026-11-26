// NusaStat — semua angka situs tinggal di berkas ini.
// Tiap indikator disimpan sebagai satu rekaman: kode, judul, satuan, sumber,
// rilis asal, catatan cara baca, lalu deret titik [label, nilai].
// Angka dikutip apa adanya dari rilis publik resmi; proyeksi ditandai begitu.
// Titik memakai pasangan [label, nilai] supaya deret tahunan dan deret
// survei (Feb/Agu/Nov, Mar/Sep) bisa memakai bentuk yang sama.

export const SITUS = {
  nama: "NusaStat",
  julukan: "Portal Statistik Indonesia",
  negara: "Indonesia",
  diperbarui: "26 November 2026",
};

export const INDIKATOR = [
  {
    kode: "penduduk",
    judul: "Jumlah Penduduk",
    satuan: "juta jiwa",
    sumber: "BPS — Proyeksi Penduduk Indonesia 2020–2050 & Sensus Penduduk 2020",
    rilis: "Rilis BPS 2025",
    catatan: "Pertengahan tahun; 2021–2026 proyeksi interim BPS.",
    titik: [
      ["2016", 258.7], ["2017", 261.9], ["2018", 265.0], ["2019", 268.1],
      ["2020", 270.2], ["2021", 272.7], ["2022", 275.8], ["2023", 278.7],
      ["2024", 281.6], ["2025", 284.4], ["2026", 287.2],
    ],
  },
  {
    kode: "tumbuh-pdb",
    judul: "Pertumbuhan Ekonomi (PDB)",
    satuan: "% y-on-y",
    sumber: "BPS — Berita Resmi Statistik Pertumbuhan Ekonomi",
    rilis: "Rilis BPS 5 Februari 2025 & 5 Februari 2026",
    catatan: "c-to-c (kumulatif tahunan).",
    titik: [
      ["2020", -2.07], ["2021", 3.7], ["2022", 5.31],
      ["2023", 5.05], ["2024", 5.03], ["2025", 5.11],
    ],
  },
  {
    kode: "pdb-nominal",
    judul: "PDB Harga Berlaku",
    satuan: "Rp triliun",
    sumber: "BPS — Pendapatan Nasional Indonesia 2021–2025",
    rilis: "Publikasi BPS, Juni 2026",
    catatan: "Atas dasar harga berlaku.",
    titik: [
      ["2021", 16977], ["2022", 19588], ["2023", 20892],
      ["2024", 22139], ["2025", 23821],
    ],
  },
  {
    kode: "inflasi",
    judul: "Inflasi (IHK, Desember y-on-y)",
    satuan: "%",
    sumber: "BPS — Berita Resmi Statistik Inflasi; Bank Indonesia",
    rilis: "Rilis BPS Januari 2026",
    catatan: "Inflasi tahun kalender sama dengan y-on-y Desember.",
    titik: [
      ["2020", 1.68], ["2021", 1.87], ["2022", 5.51],
      ["2023", 2.61], ["2024", 1.57], ["2025", 2.92],
    ],
  },
  {
    kode: "tpt",
    judul: "Tingkat Pengangguran Terbuka (TPT)",
    satuan: "%",
    sumber: "BPS — Survei Angkatan Kerja Nasional (Sakernas)",
    rilis: "Rilis BPS November 2025 & Februari 2026",
    catatan: "Dua kali setahun (Februari & Agustus); November 2025 survei tambahan.",
    titik: [
      ["Feb 2021", 6.26], ["Agu 2021", 6.49], ["Feb 2022", 5.83],
      ["Agu 2022", 5.86], ["Feb 2023", 5.45], ["Agu 2023", 5.32],
      ["Feb 2024", 4.82], ["Agu 2024", 4.91], ["Feb 2025", 4.76],
      ["Agu 2025", 4.85], ["Nov 2025", 4.74],
    ],
  },
  {
    kode: "miskin",
    judul: "Tingkat Kemiskinan",
    satuan: "% penduduk",
    sumber: "BPS — Berita Resmi Statistik Kemiskinan",
    rilis: "Rilis BPS 25 Juli 2025",
    catatan: "Dua kali setahun (Maret & September).",
    titik: [
      ["Mar 2021", 10.14], ["Sep 2021", 9.71], ["Mar 2022", 9.54],
      ["Sep 2022", 9.57], ["Mar 2023", 9.36], ["Sep 2023", 9.36],
      ["Mar 2024", 9.03], ["Sep 2024", 8.57], ["Mar 2025", 8.47],
    ],
  },
  {
    kode: "ipm",
    judul: "Indeks Pembangunan Manusia (IPM)",
    satuan: "indeks (0–100)",
    sumber: "BPS — Indeks Pembangunan Manusia",
    rilis: "Rilis BPS 2025",
    catatan: "Kategori tinggi (70–80).",
    titik: [
      ["2020", 71.94], ["2021", 72.29], ["2022", 72.91],
      ["2023", 74.39], ["2024", 75.02],
    ],
  },
  {
    kode: "ekspor",
    judul: "Nilai Ekspor",
    satuan: "US$ miliar",
    sumber: "BPS — Statistik Perdagangan Luar Negeri",
    rilis: "Rilis BPS 2025–2026",
    catatan: "2025: Januari–November.",
    titik: [
      ["2020", 163.19], ["2021", 231.61], ["2022", 291.9],
      ["2023", 258.82], ["2024", 264.7], ["2025", 256.56],
    ],
  },
];

// Cari satu indikator lewat kodenya; mengembalikan undefined bila tak ada.
export function cariIndikator(kode) {
  return INDIKATOR.find((rek) => rek.kode === kode);
}

// Titik terakhir sebuah indikator, sebagai pasangan [label, nilai].
export function titikTerakhir(rek) {
  return rek.titik[rek.titik.length - 1];
}

// Ratakan semua indikator menjadi baris-baris penjelajah data:
// [indikator, periode, nilai, satuan, sumber]. Dipakai halaman Data dan CSV.
export function semuaBaris() {
  const keluar = [];
  for (const rek of INDIKATOR) {
    for (const [label, nilai] of rek.titik) {
      keluar.push([rek.judul, label, nilai, rek.satuan, rek.sumber]);
    }
  }
  return keluar;
}

// Kartu-kartu angka utama di beranda: [judul, angka, keterangan, kode, tautan].
export const SOROTAN = [
  ["Penduduk", "284,4 jt", "pertengahan 2025 · BPS", "penduduk", "#/penduduk"],
  ["Pertumbuhan ekonomi", "5,11%", "2025 (c-to-c) · BPS", "tumbuh-pdb", "#/ekonomi"],
  ["PDB nominal", "Rp23.821 T", "2025 · BPS", "pdb-nominal", "#/ekonomi"],
  ["Inflasi", "2,92%", "Des 2025 y-on-y · BPS", "inflasi", "#/harga"],
  ["Pengangguran (TPT)", "4,74%", "Nov 2025 · Sakernas", "tpt", "#/tenaga-kerja"],
  ["Kemiskinan", "8,47%", "Mar 2025 · 23,85 jt jiwa", "miskin", "#/kesejahteraan"],
  ["IPM", "75,02", "2024 · kategori tinggi", "ipm", "#/kesejahteraan"],
  ["Ekspor", "US$256,6 M", "Jan–Nov 2025 · BPS", "ekspor", "#/ekonomi"],
];

// Umpan rilis resmi terbaru yang mendasari angka-angka di situs ini.
export const RILIS = [
  {
    tgl: "5 Feb 2026",
    judul: "Ekonomi Indonesia 2025 tumbuh 5,11% (c-to-c)",
    isi: "PDB harga berlaku Rp23.821,1 triliun; PDB per kapita Rp83,7 juta.",
    lembaga: "BPS",
  },
  {
    tgl: "2 Feb 2026",
    judul: "Inflasi Desember 2025 sebesar 2,92% (y-on-y)",
    isi: "IHK naik dari 106,80 (Des 2024) menjadi 109,92 (Des 2025); inflasi inti 2,38%.",
    lembaga: "BPS",
  },
  {
    tgl: "5 Jan 2026",
    judul: "Surplus perdagangan Jan–Nov 2025 US$38,54 miliar",
    isi: "Ekspor US$256,56 miliar (+5,61%); surplus berjalan 67 bulan sejak Mei 2020.",
    lembaga: "BPS",
  },
  {
    tgl: "5 Nov 2025",
    judul: "TPT Agustus 2025 sebesar 4,85%",
    isi: "Penganggur 7,46 juta orang; rata-rata upah buruh Rp3,33 juta per bulan (Nov 2025: TPT 4,74%).",
    lembaga: "BPS",
  },
  {
    tgl: "25 Jul 2025",
    judul: "Kemiskinan Maret 2025 turun ke 8,47%",
    isi: "Penduduk miskin 23,85 juta jiwa; perkotaan 6,73%, perdesaan 11,03%; garis kemiskinan Rp609.160/kapita/bulan.",
    lembaga: "BPS",
  },
  {
    tgl: "11 Jul 2025",
    judul: "Penduduk 2025 diproyeksikan 284,44 juta jiwa",
    isi: "Tumbuh 1,01% dari 281,6 juta pada 2024; laju melambat dari 1,04% setahun sebelumnya.",
    lembaga: "BPS",
  },
];

// Dua belas provinsi terbesar menurut penduduk pertengahan 2024 (BPS),
// lengkap dengan TPT Agustus 2024 dan kepadatan penduduk.
export const PROVINSI = [
  { nama: "Jawa Barat", penduduk: 49.94, tpt: 6.75, padat: 1353 },
  { nama: "Jawa Timur", penduduk: 41.81, tpt: 5.74, padat: 872 },
  { nama: "Jawa Tengah", penduduk: 38.36, tpt: 5.54, padat: 1123 },
  { nama: "Sumatera Utara", penduduk: 15.59, tpt: 5.6, padat: 214 },
  { nama: "Banten", penduduk: 12.43, tpt: 6.47, padat: 1288 },
  { nama: "DKI Jakarta", penduduk: 10.56, tpt: 6.2, padat: 15904 },
  { nama: "Sulawesi Selatan", penduduk: 9.02, tpt: 5.12, padat: 192 },
  { nama: "Lampung", penduduk: 9.03, tpt: 4.33, padat: 261 },
  { nama: "Sumatera Selatan", penduduk: 9.2, tpt: 4.26, padat: 100 },
  { nama: "Riau", penduduk: 6.56, tpt: 4.19, padat: 75 },
  { nama: "Aceh", penduduk: 5.55, tpt: 5.75, padat: 96 },
  { nama: "Papua Pegunungan", penduduk: 1.41, tpt: 1.32, padat: 23 },
];

// Struktur umur 2024 (pangsa proyeksi BPS, persen penduduk): [kelompok, pangsa].
export const UMUR = [
  ["0–14 tahun", 24.5],
  ["15–24 tahun", 16.9],
  ["25–54 tahun", 43.0],
  ["55–64 tahun", 9.0],
  ["65+ tahun", 6.6],
];

// Pangsa lapangan usaha terhadap PDB harga berlaku 2024 (BPS, persen).
export const SEKTOR = [
  ["Industri pengolahan", 18.9],
  ["Perdagangan", 12.9],
  ["Pertanian, kehutanan & perikanan", 12.1],
  ["Konstruksi", 9.9],
  ["Pertambangan & penggalian", 8.0],
  ["Lainnya", 38.2],
];

// Lembaga sumber beserta cakupan datanya dan alamat situsnya.
export const SUMBER = [
  {
    lembaga: "Badan Pusat Statistik (BPS)",
    cakupan: "Penduduk, PDB, inflasi, TPT, kemiskinan, IPM, perdagangan",
    tautan: "https://www.bps.go.id",
  },
  {
    lembaga: "Bank Indonesia",
    cakupan: "Analisis inflasi & IHK Desember 2025",
    tautan: "https://www.bi.go.id",
  },
  {
    lembaga: "Kementerian Keuangan — DJPK / Fiskal",
    cakupan: "Ringkasan kinerja ekonomi 2025",
    tautan: "https://fiskal.kemenkeu.go.id",
  },
  {
    lembaga: "Sensus Penduduk 2020 (BPS)",
    cakupan: "Basis proyeksi penduduk 2020–2050",
    tautan: "https://www.bps.go.id",
  },
];
