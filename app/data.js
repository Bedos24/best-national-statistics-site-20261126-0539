// NusaStat — data layer.
// Every figure below comes from an official public release. Each series carries
// its source and the release it was taken from; the Sources page lists them all.
// Figures are shown exactly as published (projections are labelled as such).
// Units: population in millions of people, money in rupiah unless noted.

export const META = {
  country: "Indonesia",
  siteName: "NusaStat",
  tagline: "Portal Statistik Indonesia",
  updated: "26 November 2026",
  currency: "Rp",
};

export const SERIES = {
  population: {
    id: "population",
    name: "Jumlah Penduduk",
    unit: "juta jiwa",
    source: "BPS — Proyeksi Penduduk Indonesia 2020–2050 & Sensus Penduduk 2020",
    release: "Rilis BPS 2025",
    note: "Pertengahan tahun; 2021–2026 proyeksi interim BPS.",
    values: [
      { year: 2016, v: 258.7 }, { year: 2017, v: 261.9 }, { year: 2018, v: 265.0 },
      { year: 2019, v: 268.1 }, { year: 2020, v: 270.2 }, { year: 2021, v: 272.7 },
      { year: 2022, v: 275.8 }, { year: 2023, v: 278.7 }, { year: 2024, v: 281.6 },
      { year: 2025, v: 284.4 }, { year: 2026, v: 287.2 },
    ],
  },
  gdpGrowth: {
    id: "gdpGrowth",
    name: "Pertumbuhan Ekonomi (PDB)",
    unit: "% y-on-y",
    source: "BPS — Berita Resmi Statistik Pertumbuhan Ekonomi",
    release: "Rilis BPS 5 Februari 2025 & 5 Februari 2026",
    note: "c-to-c (kumulatif tahunan).",
    values: [
      { year: 2020, v: -2.07 }, { year: 2021, v: 3.70 }, { year: 2022, v: 5.31 },
      { year: 2023, v: 5.05 }, { year: 2024, v: 5.03 }, { year: 2025, v: 5.11 },
    ],
  },
  gdpNominal: {
    id: "gdpNominal",
    name: "PDB Harga Berlaku",
    unit: "Rp triliun",
    source: "BPS — Pendapatan Nasional Indonesia 2021–2025",
    release: "Publikasi BPS, Juni 2026",
    note: "Atas dasar harga berlaku.",
    values: [
      { year: 2021, v: 16977 }, { year: 2022, v: 19588 }, { year: 2023, v: 20892 },
      { year: 2024, v: 22139 }, { year: 2025, v: 23821 },
    ],
  },
  inflation: {
    id: "inflation",
    name: "Inflasi (IHK, Desember y-on-y)",
    unit: "%",
    source: "BPS — Berita Resmi Statistik Inflasi; Bank Indonesia",
    release: "Rilis BPS Januari 2026",
    note: "Inflasi tahun kalender sama dengan y-on-y Desember.",
    values: [
      { year: 2020, v: 1.68 }, { year: 2021, v: 1.87 }, { year: 2022, v: 5.51 },
      { year: 2023, v: 2.61 }, { year: 2024, v: 1.57 }, { year: 2025, v: 2.92 },
    ],
  },
  unemployment: {
    id: "unemployment",
    name: "Tingkat Pengangguran Terbuka (TPT)",
    unit: "%",
    source: "BPS — Survei Angkatan Kerja Nasional (Sakernas)",
    release: "Rilis BPS November 2025 & Februari 2026",
    note: "Dua kali setahun (Februari & Agustus); November 2025 survei tambahan.",
    values: [
      { label: "Feb 2021", v: 6.26 }, { label: "Agu 2021", v: 6.49 },
      { label: "Feb 2022", v: 5.83 }, { label: "Agu 2022", v: 5.86 },
      { label: "Feb 2023", v: 5.45 }, { label: "Agu 2023", v: 5.32 },
      { label: "Feb 2024", v: 4.82 }, { label: "Agu 2024", v: 4.91 },
      { label: "Feb 2025", v: 4.76 }, { label: "Agu 2025", v: 4.85 },
      { label: "Nov 2025", v: 4.74 },
    ],
  },
  poverty: {
    id: "poverty",
    name: "Tingkat Kemiskinan",
    unit: "% penduduk",
    source: "BPS — Berita Resmi Statistik Kemiskinan",
    release: "Rilis BPS 25 Juli 2025",
    note: "Dua kali setahun (Maret & September).",
    values: [
      { label: "Mar 2021", v: 10.14 }, { label: "Sep 2021", v: 9.71 },
      { label: "Mar 2022", v: 9.54 }, { label: "Sep 2022", v: 9.57 },
      { label: "Mar 2023", v: 9.36 }, { label: "Sep 2023", v: 9.36 },
      { label: "Mar 2024", v: 9.03 }, { label: "Sep 2024", v: 8.57 },
      { label: "Mar 2025", v: 8.47 },
    ],
  },
  hdi: {
    id: "hdi",
    name: "Indeks Pembangunan Manusia (IPM)",
    unit: "indeks (0–100)",
    source: "BPS — Indeks Pembangunan Manusia",
    release: "Rilis BPS 2025",
    note: "Kategori tinggi (70–80).",
    values: [
      { year: 2020, v: 71.94 }, { year: 2021, v: 72.29 }, { year: 2022, v: 72.91 },
      { year: 2023, v: 74.39 }, { year: 2024, v: 75.02 },
    ],
  },
  exports: {
    id: "exports",
    name: "Nilai Ekspor",
    unit: "US$ miliar",
    source: "BPS — Statistik Perdagangan Luar Negeri",
    release: "Rilis BPS 2025–2026",
    note: "2025: Januari–November.",
    values: [
      { year: 2020, v: 163.19 }, { year: 2021, v: 231.61 }, { year: 2022, v: 291.90 },
      { year: 2023, v: 258.82 }, { year: 2024, v: 264.70 }, { year: 2025, v: 256.56 },
    ],
  },
};

// Headline indicators shown on the home page.
export const HEADLINES = [
  { label: "Penduduk", value: "284,4 jt", sub: "pertengahan 2025 · BPS", series: "population", href: "#/penduduk" },
  { label: "Pertumbuhan ekonomi", value: "5,11%", sub: "2025 (c-to-c) · BPS", series: "gdpGrowth", href: "#/ekonomi" },
  { label: "PDB nominal", value: "Rp23.821 T", sub: "2025 · BPS", series: "gdpNominal", href: "#/ekonomi" },
  { label: "Inflasi", value: "2,92%", sub: "Des 2025 y-on-y · BPS", series: "inflation", href: "#/harga" },
  { label: "Pengangguran (TPT)", value: "4,74%", sub: "Nov 2025 · Sakernas", series: "unemployment", href: "#/tenaga-kerja" },
  { label: "Kemiskinan", value: "8,47%", sub: "Mar 2025 · 23,85 jt jiwa", series: "poverty", href: "#/kesejahteraan" },
  { label: "IPM", value: "75,02", sub: "2024 · kategori tinggi", series: "hdi", href: "#/kesejahteraan" },
  { label: "Ekspor", value: "US$256,6 M", sub: "Jan–Nov 2025 · BPS", series: "exports", href: "#/ekonomi" },
];

// Latest official releases (the "Rilis Terbaru" feed on the home page).
export const RELEASES = [
  { date: "5 Feb 2026", title: "Ekonomi Indonesia 2025 tumbuh 5,11% (c-to-c)", detail: "PDB harga berlaku Rp23.821,1 triliun; PDB per kapita Rp83,7 juta.", source: "BPS" },
  { date: "2 Feb 2026", title: "Inflasi Desember 2025 sebesar 2,92% (y-on-y)", detail: "IHK naik dari 106,80 (Des 2024) menjadi 109,92 (Des 2025); inflasi inti 2,38%.", source: "BPS" },
  { date: "5 Jan 2026", title: "Surplus perdagangan Jan–Nov 2025 US$38,54 miliar", detail: "Ekspor US$256,56 miliar (+5,61%); surplus berjalan 67 bulan sejak Mei 2020.", source: "BPS" },
  { date: "5 Nov 2025", title: "TPT Agustus 2025 sebesar 4,85%", detail: "Penganggur 7,46 juta orang; rata-rata upah buruh Rp3,33 juta per bulan (Nov 2025: TPT 4,74%).", source: "BPS" },
  { date: "25 Jul 2025", title: "Kemiskinan Maret 2025 turun ke 8,47%", detail: "Penduduk miskin 23,85 juta jiwa; perkotaan 6,73%, perdesaan 11,03%; garis kemiskinan Rp609.160/kapita/bulan.", source: "BPS" },
  { date: "11 Jul 2025", title: "Penduduk 2025 diproyeksikan 284,44 juta jiwa", detail: "Tumbuh 1,01% dari 281,6 juta pada 2024; laju melambat dari 1,04% setahun sebelumnya.", source: "BPS" },
];

// Largest provinces by mid-2024 population (BPS) with Aug-2024 open unemployment.
export const PROVINCES = [
  { name: "Jawa Barat", pop: 49.94, tpt: 6.75, density: 1353 },
  { name: "Jawa Timur", pop: 41.81, tpt: 5.74, density: 872 },
  { name: "Jawa Tengah", pop: 38.36, tpt: 5.54, density: 1123 },
  { name: "Sumatera Utara", pop: 15.59, tpt: 5.60, density: 214 },
  { name: "Banten", pop: 12.43, tpt: 6.47, density: 1288 },
  { name: "DKI Jakarta", pop: 10.56, tpt: 6.20, density: 15904 },
  { name: "Sulawesi Selatan", pop: 9.02, tpt: 5.12, density: 192 },
  { name: "Lampung", pop: 9.03, tpt: 4.33, density: 261 },
  { name: "Sumatera Selatan", pop: 9.20, tpt: 4.26, density: 100 },
  { name: "Riau", pop: 6.56, tpt: 4.19, density: 75 },
  { name: "Aceh", pop: 5.55, tpt: 5.75, density: 96 },
  { name: "Papua Pegunungan", pop: 1.41, tpt: 1.32, density: 23 },
];

// Age structure, 2024 (BPS projection shares, percent of population).
export const AGE_STRUCTURE = [
  { group: "0–14 tahun", share: 24.5 },
  { group: "15–24 tahun", share: 16.9 },
  { group: "25–54 tahun", share: 43.0 },
  { group: "55–64 tahun", share: 9.0 },
  { group: "65+ tahun", share: 6.6 },
];

// GDP by sector, share of 2024 nominal GDP (BPS, percent).
export const GDP_SECTORS = [
  { sector: "Industri pengolahan", share: 18.9 },
  { sector: "Perdagangan", share: 12.9 },
  { sector: "Pertanian, kehutanan & perikanan", share: 12.1 },
  { sector: "Konstruksi", share: 9.9 },
  { sector: "Pertambangan & penggalian", share: 8.0 },
  { sector: "Lainnya", share: 38.2 },
];

export const SOURCES = [
  { name: "Badan Pusat Statistik (BPS)", what: "Penduduk, PDB, inflasi, TPT, kemiskinan, IPM, perdagangan", url: "https://www.bps.go.id" },
  { name: "Bank Indonesia", what: "Analisis inflasi & IHK Desember 2025", url: "https://www.bi.go.id" },
  { name: "Kementerian Keuangan — DJPK / Fiskal", what: "Ringkasan kinerja ekonomi 2025", url: "https://fiskal.kemenkeu.go.id" },
  { name: "Sensus Penduduk 2020 (BPS)", what: "Basis proyeksi penduduk 2020–2050", url: "https://www.bps.go.id" },
];
