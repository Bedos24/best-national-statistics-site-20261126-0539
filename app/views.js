// NusaStat — views. Each route renders into #view. All controls are live:
// nav links, chart range toggles, sortable tables, search filter, CSV download.
import { SERIES, HEADLINES, RELEASES, PROVINCES, AGE_STRUCTURE, GDP_SECTORS, SOURCES } from "./data.js";
import { lineChart, barChart, hbarChart } from "./charts.js";

const fmt = (n, d = 2) => Number(n).toLocaleString("id-ID", { maximumFractionDigits: d, minimumFractionDigits: 0 });

function card(h) {
  return `<a class="kpi" href="${h.href}"><span class="kpi-label">${h.label}</span><span class="kpi-value">${h.value}</span><span class="kpi-sub">${h.sub}</span><span class="kpi-link">Lihat indikator →</span></a>`;
}

function seriesBlock(s, chartFn, rangeKey) {
  const last = s.values[s.values.length - 1];
  const prev = s.values[s.values.length - 2];
  const chg = prev ? ((last.v - prev.v) / Math.abs(prev.v)) * 100 : 0;
  const dir = chg > 0 ? "▲" : chg < 0 ? "▼" : "—";
  return `<section class="panel">
    <div class="panel-head"><div><h2>${s.name}</h2><p class="muted">${s.source} · ${s.release}</p></div>
    <div class="range" data-range="${rangeKey}">
      <button data-n="5" class="on">5 thn</button><button data-n="10">10 thn</button><button data-n="0">Semua</button>
    </div></div>
    <div class="chart-wrap" data-chart="${s.id}" data-kind="${chartFn}">${chartFn === "line" ? lineChart(s.values.slice(-5)) : barChart(s.values.slice(-5))}</div>
    <p class="big">Terakhir: <strong>${fmt(last.v)} ${s.unit}</strong> <span class="muted">(${last.label ?? last.year})</span> · perubahan ${dir} ${fmt(Math.abs(chg), 1)}% dari periode sebelumnya.</p>
    <p class="muted small">${s.note}</p>
    <table class="tbl"><thead><tr><th>Periode</th><th>Nilai (${s.unit})</th></tr></thead><tbody>
    ${s.values.map((p) => `<tr><td>${p.label ?? p.year}</td><td>${fmt(p.v)}</td></tr>`).join("")}
    </tbody></table>
  </section>`;
}

export function home() {
  return `
  <section class="hero">
    <p class="eyebrow">Republik Indonesia · Data resmi yang terverifikasi</p>
    <h1>Angka-angka Indonesia,<br>dalam satu tempat.</h1>
    <p class="lede">NusaStat menyajikan statistik nasional — penduduk, ekonomi, harga, tenaga kerja,
    dan kesejahteraan — dari rilis resmi Badan Pusat Statistik dan lembaga negara lainnya.
    Semua angka di halaman ini bisa dilacak ke sumbernya. Tanpa iklan, tanpa akun, tanpa jaringan:
    situs ini bekerja sepenuhnya offline.</p>
    <div class="hero-cta"><a class="btn" href="#/data">Jelajahi semua indikator →</a><a class="btn ghost" href="#/metodologi">Lihat sumber data</a></div>
  </section>
  <section class="kpis">${HEADLINES.map(card).join("")}</section>
  <div class="grid2">
    ${seriesBlock(SERIES.population, "line", "pop")}
    ${seriesBlock(SERIES.gdpGrowth, "bar", "gdp")}
  </div>
  <section class="panel">
    <div class="panel-head"><div><h2>Rilis terbaru</h2><p class="muted">Berita Resmi Statistik yang menjadi dasar angka di situs ini.</p></div></div>
    <ul class="releases">${RELEASES.map((r) => `<li><span class="rdate">${r.date}</span><div><strong>${r.title}</strong><p>${r.detail}</p><span class="muted small">Sumber: ${r.source}</span></div></li>`).join("")}</ul>
  </section>
  <section class="panel">
    <h2>Apa yang bisa dilakukan di sini?</h2>
    <div class="grid3">
      <div><h3>📈 Ikuti tren</h3><p>Grafik tiap indikator dari 2016 sampai 2025, lengkap dengan tabel nilainya.</p></div>
      <div><h3>🗺️ Bandingkan daerah</h3><p>Provinsi terbesar menurut penduduk dan pengangguran — tabelnya bisa diurutkan.</p></div>
      <div><h3>⬇️ Unduh datanya</h3><p>Semua indikator tersedia sebagai CSV dari halaman Data, langsung dari browser Anda.</p></div>
    </div>
  </section>`;
}

export function population() {
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `<section class="panel"><h1>Penduduk</h1>
  <p class="lede">Indonesia adalah negara berpenduduk terbesar keempat di dunia. Pertengahan 2025, penduduk
  diproyeksikan mencapai <strong>284,44 juta jiwa</strong>, tumbuh 1,01% dari 281,6 juta pada 2024 — laju
  yang terus melambat dari 1,04% setahun sebelumnya.</p></section>
  ${seriesBlock(SERIES.population, "line", "pop2")}
  <div class="grid2">
  <section class="panel"><h2>Struktur umur, 2024</h2><p class="muted">Pangsa penduduk menurut kelompok umur (proyeksi BPS).</p>
  ${hbarChart(AGE_STRUCTURE.map((a) => ({ label: a.group, v: a.share })))}</section>
  <section class="panel"><h2>Provinsi terpadat, 2024</h2><p class="muted">Lima provinsi dengan penduduk terbanyak (juta jiwa).</p>
  ${hbarChart(top.map((p) => ({ label: p.name, v: p.pop })), { suffix: " jt" })}</section>
  </div>
  <section class="panel"><h2>Fakta kunci</h2><ul class="facts">
  <li><strong>270,20 juta</strong> — hasil Sensus Penduduk 2020, naik 32,56 juta dari 2010.</li>
  <li><strong>287,2 juta</strong> — proyeksi pertengahan 2026 (+0,97%).</li>
  <li><strong>Perempuan 142,18 juta · laki-laki 139,41 juta</strong> — komposisi 2024.</li>
  <li><strong>~300 juta</strong> — penduduk diperkirakan menembus angka ini pada 2031–2032 (proyeksi PBB).</li>
  </ul></section>`;
}

export function economy() {
  return `<section class="panel"><h1>Ekonomi</h1>
  <p class="lede">Perekonomian Indonesia 2025 tumbuh <strong>5,11%</strong>, lebih cepat dari 5,03% pada 2024.
  PDB atas dasar harga berlaku mencapai <strong>Rp23.821,1 triliun</strong>, dengan PDB per kapita
  <strong>Rp83,7 juta</strong>.</p></section>
  ${seriesBlock(SERIES.gdpGrowth, "bar", "gdp2")}
  ${seriesBlock(SERIES.gdpNominal, "line", "gdpn")}
  <div class="grid2">
  <section class="panel"><h2>Struktur PDB menurut lapangan usaha, 2024</h2><p class="muted">Pangsa terhadap PDB harga berlaku (BPS).</p>
  ${hbarChart(GDP_SECTORS.map((g) => ({ label: g.sector, v: g.share })))}</section>
  <section class="panel"><h2>Perdagangan luar negeri</h2>
  ${seriesBlock(SERIES.exports, "bar", "exp")}
  <p>Surplus neraca perdagangan <strong>US$38,54 miliar</strong> pada Januari–November 2025 — surplus
  berjalan 67 bulan berturut-turut sejak Mei 2020. Ekspor Januari–November 2025 US$256,56 miliar (+5,61%).</p></section>
  </div>`;
}

export function prices() {
  return `<section class="panel"><h1>Harga &amp; Inflasi</h1>
  <p class="lede">Inflasi 2025 tercatat <strong>2,92%</strong> (y-on-y Desember), naik dari 1,57% pada 2024 namun
  tetap dalam sasaran nasional 2,5±1%. Inflasi inti 2,38%; komponen bergejolak 6,21%.</p></section>
  ${seriesBlock(SERIES.inflation, "bar", "inf")}
  <section class="panel"><h2>Membaca angka ini</h2><ul class="facts">
  <li><strong>2022 — 5,51%</strong>: lonjakan pasca penyesuaian harga BBM bersubsidi dan pangan global.</li>
  <li><strong>2024 — 1,57%</strong>: inflasi terendah dalam beberapa tahun, di bawah sasaran.</li>
  <li><strong>Des 2025 — 0,64% (mtm)</strong>: didorong makanan, minuman, dan tembakau (+1,66% mtm).</li>
  <li><strong>Garis kemiskinan Mar 2025: Rp609.160</strong> per kapita per bulan, naik 2,34% dari September 2024.</li>
  </ul></section>`;
}

export function labour() {
  return `<section class="panel"><h1>Tenaga Kerja</h1>
  <p class="lede">Tingkat Pengangguran Terbuka (TPT) pada November 2025 sebesar <strong>4,74%</strong>, turun dari
  4,85% pada Agustus 2025 dan 4,91% pada Agustus 2024. Jumlah penganggur 7,46 juta orang (Agustus 2025).</p></section>
  ${seriesBlock(SERIES.unemployment, "line", "tpt")}
  <div class="grid2">
  <section class="panel"><h2>Catatan Sakernas</h2><ul class="facts">
  <li><strong>59,4%</strong> pekerja berada di sektor informal (Feb 2025), naik dari 57,5% (Agu 2024).</li>
  <li><strong>Rp3,33 juta</strong> rata-rata upah buruh per bulan (Nov 2025).</li>
  <li><strong>5,65%</strong> TPT perkotaan vs <strong>3,31%</strong> perdesaan (Nov 2025).</li>
  <li><strong>6,75%</strong> TPT tertinggi: Jawa Barat (Agu 2024); terendah <strong>1,32%</strong>: Papua Pegunungan.</li>
  </ul></section>
  <section class="panel"><h2>Tren</h2><p>TPT sempat melonjak ke 7,07% pada Agustus 2020 di masa pandemi, lalu menurun stabil:
  6,49% (Agu 2021), 5,86% (Agu 2022), 5,32% (Agu 2023), 4,91% (Agu 2024) — dan kini di bawah 5%.</p>
  <p class="muted small">Sumber: BPS, Survei Angkatan Kerja Nasional.</p></section>
  </div>`;
}

export function welfare() {
  return `<section class="panel"><h1>Kesejahteraan</h1>
  <p class="lede">Tingkat kemiskinan Maret 2025 sebesar <strong>8,47%</strong> — 23,85 juta jiwa — turun dari 8,57%
  pada September 2024. Perkotaan 6,73%, perdesaan 11,03%.</p></section>
  ${seriesBlock(SERIES.poverty, "line", "pov")}
  ${seriesBlock(SERIES.hdi, "line", "hdi")}
  <section class="panel"><h2>Membaca IPM</h2><p>IPM 2024 sebesar <strong>75,02</strong> (kategori tinggi), naik dari 74,39 pada 2023.
  IPM mengukur umur panjang dan hidup sehat, pengetahuan, dan standar hidup layak — tiga dimensi yang
  dibangun BPS dari angka harapan hidup, harapan lama sekolah, rata-rata lama sekolah, dan pengeluaran per kapita.</p>
  <p class="muted small">Sumber: BPS — Berita Resmi Statistik Kemiskinan &amp; Indeks Pembangunan Manusia.</p></section>`;
}

export function regions() {
  return `<section class="panel"><h1>Daerah</h1>
  <p class="lede">Dua belas provinsi terbesar menurut penduduk pertengahan 2024 (BPS), beserta TPT Agustus 2024
  dan kepadatan penduduk. Klik judul kolom untuk mengurutkan.</p>
  <table class="tbl sortable" id="provTable"><thead><tr>
  <th data-k="name">Provinsi ↕</th><th data-k="pop">Penduduk (jt) ↕</th><th data-k="tpt">TPT Agu 2024 (%) ↕</th><th data-k="density">Kepadatan (jiwa/km²) ↕</th>
  </tr></thead><tbody>
  ${PROVINCES.map((p) => `<tr><td>${p.name}</td><td>${fmt(p.pop)}</td><td>${fmt(p.tpt)}</td><td>${fmt(p.density, 0)}</td></tr>`).join("")}
  </tbody></table>
  <p class="muted small">Sumber: BPS — Proyeksi Penduduk &amp; Sakernas. DKI Jakarta terpadat (15.904 jiwa/km²);
  Papua Pegunungan paling jarang (23 jiwa/km²) sekaligus TPT terendah (1,32%).</p></section>`;
}

export function dataExplorer() {
  const rows = Object.values(SERIES).flatMap((s) => s.values.map((p) => ({
    ind: s.name, per: p.label ?? p.year, val: fmt(p.v), unit: s.unit, src: s.source,
  })));
  return `<section class="panel"><h1>Data Explorer</h1>
  <p class="lede">Seluruh deret angka di situs ini dalam satu tabel. Ketik untuk menyaring, lalu unduh sebagai CSV.</p>
  <div class="toolbar"><input id="q" type="search" placeholder="Cari indikator, tahun, atau sumber… (mis. inflasi 2024)" aria-label="Cari data">
  <button class="btn" id="dl">⬇ Unduh CSV</button></div>
  <p class="muted small"><span id="count">${rows.length}</span> baris · sumber tercantum di tiap baris.</p>
  <div class="scroll"><table class="tbl" id="dataTable"><thead><tr><th>Indikator</th><th>Periode</th><th>Nilai</th><th>Satuan</th><th>Sumber</th></tr></thead>
  <tbody>${rows.map((r) => `<tr><td>${r.ind}</td><td>${r.per}</td><td>${r.val}</td><td>${r.unit}</td><td>${r.src}</td></tr>`).join("")}</tbody></table></div>
  </section>`;
}

export function methodology() {
  return `<section class="panel"><h1>Metodologi &amp; Sumber</h1>
  <p class="lede">NusaStat adalah situs statis yang dibuat independen — bukan situs resmi BPS dan tidak
  berafiliasi dengan pemerintah. Semua angka dikutip apa adanya dari rilis publik resmi; tidak ada angka
  yang dikarang, diperkirakan sendiri, atau diubah.</p>
  <h2>Sumber data</h2>
  <table class="tbl"><thead><tr><th>Lembaga</th><th>Data</th><th>Tautan</th></tr></thead><tbody>
  ${SOURCES.map((s) => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.url}</td></tr>`).join("")}
  </tbody></table>
  <h2>Catatan metodologi</h2><ul class="facts">
  <li>Angka penduduk 2021–2026 adalah <strong>proyeksi interim BPS</strong> berbasis Sensus Penduduk 2020, bukan hasil cacah.</li>
  <li>Pertumbuhan ekonomi memakai PDB harga konstan 2010, c-to-c (kumulatif tahunan).</li>
  <li>Inflasi tahunan memakai IHK Desember terhadap Desember tahun sebelumnya.</li>
  <li>TPT dari Survei Angkatan Kerja Nasional (Sakernas), Februari &amp; Agustus tiap tahun.</li>
  <li>Kemiskinan memakai garis kemiskinan BPS per Maret 2025: Rp609.160 per kapita per bulan.</li>
  <li>Seluruh data di situs ini tersimpan di berkas situs dan dimuat tanpa jaringan — situs bekerja offline penuh.</li>
  </ul>
  <p class="muted small">Terakhir diperbarui: 26 November 2026. Bila ada rilis BPS yang lebih baru, angka di sini
  dapat berbeda dari rilis terbaru — periksa selalu tanggal rilis yang tercantum di tiap indikator.</p></section>`;
}

export const ROUTES = {
  "": home, "penduduk": population, "ekonomi": economy, "harga": prices,
  "tenaga-kerja": labour, "kesejahteraan": welfare, "daerah": regions,
  "data": dataExplorer, "metodologi": methodology,
};
