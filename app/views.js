// NusaStat — halaman-halaman situs. Tiap halaman mengembalikan HTML yang
// dirender ke #tampilan oleh main.js. Semua kendali di dalamnya hidup:
// tombol rentang grafik, tabel yang bisa diurutkan, filter pencarian,
// dan unduhan CSV — pengikatnya ada di main.js.
import {
  INDIKATOR, cariIndikator, titikTerakhir, semuaBaris,
  SOROTAN, RILIS, PROVINSI, UMUR, SEKTOR, SUMBER,
} from "./data.js";
import { grafikGaris, grafikBatang, grafikBatangDatar } from "./charts.js";

function tulisAngka(n, des = 2) {
  return Number(n).toLocaleString("id-ID", {
    maximumFractionDigits: des,
    minimumFractionDigits: 0,
  });
}

// Satu kartu sorotan di beranda: [judul, angka, keterangan, kode, tautan].
function kartuSorotan([judul, angka, ket, , tautan]) {
  return `<a class="kartu-kpi" href="${tautan}">` +
    `<span class="kpi-judul">${judul}</span>` +
    `<span class="kpi-angka">${angka}</span>` +
    `<span class="kpi-ket">${ket}</span>` +
    `<span class="kpi-tautan">Lihat indikator →</span></a>`;
}

// Blok lengkap satu indikator: judul + sumber, tombol rentang 5/10/semua,
// grafik awal (5 titik terakhir), kalimat nilai terakhir, dan tabel deret.
function blokIndikator(rek, jenisGrafik) {
  const [labelAkhir, nilaiAkhir] = titikTerakhir(rek);
  const sebelum = rek.titik[rek.titik.length - 2];
  let arah = "—";
  let persen = 0;
  if (sebelum) {
    const selisih = ((nilaiAkhir - sebelum[1]) / Math.abs(sebelum[1])) * 100;
    arah = selisih > 0 ? "▲ naik" : selisih < 0 ? "▼ turun" : "— tetap";
    persen = Math.abs(selisih);
  }
  const limaTerakhir = rek.titik.slice(-5);
  const svgAwal = jenisGrafik === "garis"
    ? grafikGaris(limaTerakhir)
    : grafikBatang(limaTerakhir);
  const barisTabel = rek.titik.map(([label, nilai]) =>
    `<tr><td>${label}</td><td>${tulisAngka(nilai)}</td></tr>`).join("");
  return `<article class="kartu">
    <div class="kartu-kepala"><div>
      <h2>${rek.judul}</h2>
      <p class="redup">${rek.sumber} · ${rek.rilis}</p>
    </div>
    <div class="rentang" role="group" aria-label="Rentang tahun">
      <button type="button" data-jumlah="5" class="aktif">5 thn</button>
      <button type="button" data-jumlah="10">10 thn</button>
      <button type="button" data-jumlah="0">Semua</button>
    </div></div>
    <div class="grafik-bungkus" data-kode="${rek.kode}" data-jenis="${jenisGrafik}">${svgAwal}</div>
    <p class="besar">Terakhir: <strong>${tulisAngka(nilaiAkhir)} ${rek.satuan}</strong> ` +
    `<span class="redup">(${labelAkhir})</span> · ${arah} ${tulisAngka(persen, 1)}% dari periode sebelumnya.</p>
    <p class="redup kecil">${rek.catatan}</p>
    <table class="tabel"><thead><tr><th scope="col">Periode</th><th scope="col">Nilai (${rek.satuan})</th></tr></thead>
    <tbody>${barisTabel}</tbody></table>
  </article>`;
}

function halBeranda() {
  const penduduk = cariIndikator("penduduk");
  const tumbuh = cariIndikator("tumbuh-pdb");
  const rilisHtml = RILIS.map((r) =>
    `<li><span class="rilis-tanggal">${r.tgl}</span><div>` +
    `<strong>${r.judul}</strong><p>${r.isi}</p>` +
    `<span class="redup kecil">Sumber: ${r.lembaga}</span></div></li>`).join("");
  return `<section class="pahlawan">
    <p class="alinea-atas">Republik Indonesia · Data resmi yang terverifikasi</p>
    <h1>Angka-angka Indonesia,<br>dalam satu tempat.</h1>
    <p class="pengantar">NusaStat menyajikan statistik nasional — penduduk, ekonomi, harga, tenaga kerja,
    dan kesejahteraan — dari rilis resmi Badan Pusat Statistik dan lembaga negara lainnya.
    Semua angka di halaman ini bisa dilacak ke sumbernya. Tanpa iklan, tanpa akun, tanpa jaringan:
    situs ini bekerja sepenuhnya offline.</p>
    <div class="pahlawan-aksi">
      <a class="tombol" href="#/data">Jelajahi semua indikator →</a>
      <a class="tombol tombol-hantu" href="#/metodologi">Lihat sumber data</a>
    </div>
  </section>
  <section class="kpi-grid" aria-label="Angka utama">${SOROTAN.map(kartuSorotan).join("")}</section>
  <div class="grid-dua">
    ${blokIndikator(penduduk, "garis")}
    ${blokIndikator(tumbuh, "batang")}
  </div>
  <section class="kartu">
    <div class="kartu-kepala"><div>
      <h2>Rilis terbaru</h2>
      <p class="redup">Berita Resmi Statistik yang menjadi dasar angka di situs ini.</p>
    </div></div>
    <ol class="rilis">${rilisHtml}</ol>
  </section>
  <section class="kartu">
    <h2>Apa yang bisa dilakukan di sini?</h2>
    <div class="grid-tiga">
      <div><h3>Ikuti tren</h3><p>Grafik tiap indikator dari 2016 sampai 2025, lengkap dengan tabel nilainya.</p></div>
      <div><h3>Bandingkan daerah</h3><p>Provinsi terbesar menurut penduduk dan pengangguran — tabelnya bisa diurutkan.</p></div>
      <div><h3>Unduh datanya</h3><p>Semua indikator tersedia sebagai CSV dari halaman Data, langsung dari browser Anda.</p></div>
    </div>
  </section>`;
}

function halPenduduk() {
  const penduduk = cariIndikator("penduduk");
  const limaTerpadat = [...PROVINSI]
    .sort((a, b) => b.penduduk - a.penduduk)
    .slice(0, 5)
    .map((p) => [p.nama, p.penduduk]);
  return `<section class="kartu"><h1>Penduduk</h1>
  <p class="pengantar">Indonesia adalah negara berpenduduk terbesar keempat di dunia. Pertengahan 2025, penduduk
  diproyeksikan mencapai <strong>284,44 juta jiwa</strong>, tumbuh 1,01% dari 281,6 juta pada 2024 — laju
  yang terus melambat dari 1,04% setahun sebelumnya.</p></section>
  ${blokIndikator(penduduk, "garis")}
  <div class="grid-dua">
    <section class="kartu"><h2>Struktur umur, 2024</h2>
      <p class="redup">Pangsa penduduk menurut kelompok umur (proyeksi BPS).</p>
      ${grafikBatangDatar(UMUR)}</section>
    <section class="kartu"><h2>Provinsi terpadat, 2024</h2>
      <p class="redup">Lima provinsi dengan penduduk terbanyak (juta jiwa).</p>
      ${grafikBatangDatar(limaTerpadat, { akhiran: " jt" })}</section>
  </div>
  <section class="kartu"><h2>Fakta kunci</h2><ul class="fakta">
    <li><strong>270,20 juta</strong> — hasil Sensus Penduduk 2020, naik 32,56 juta dari 2010.</li>
    <li><strong>287,2 juta</strong> — proyeksi pertengahan 2026 (+0,97%).</li>
    <li><strong>Perempuan 142,18 juta · laki-laki 139,41 juta</strong> — komposisi 2024.</li>
    <li><strong>~300 juta</strong> — penduduk diperkirakan menembus angka ini pada 2031–2032 (proyeksi PBB).</li>
  </ul></section>`;
}

function halEkonomi() {
  const tumbuh = cariIndikator("tumbuh-pdb");
  const nominal = cariIndikator("pdb-nominal");
  const ekspor = cariIndikator("ekspor");
  return `<section class="kartu"><h1>Ekonomi</h1>
  <p class="pengantar">Perekonomian Indonesia 2025 tumbuh <strong>5,11%</strong>, lebih cepat dari 5,03% pada 2024.
  PDB atas dasar harga berlaku mencapai <strong>Rp23.821,1 triliun</strong>, dengan PDB per kapita
  <strong>Rp83,7 juta</strong>.</p></section>
  ${blokIndikator(tumbuh, "batang")}
  ${blokIndikator(nominal, "garis")}
  <div class="grid-dua">
    <section class="kartu"><h2>Struktur PDB menurut lapangan usaha, 2024</h2>
      <p class="redup">Pangsa terhadap PDB harga berlaku (BPS).</p>
      ${grafikBatangDatar(SEKTOR)}</section>
    <div>
      ${blokIndikator(ekspor, "batang")}
      <section class="kartu"><h2>Surplus berjalan</h2>
      <p>Surplus neraca perdagangan <strong>US$38,54 miliar</strong> pada Januari–November 2025 — surplus
      berjalan 67 bulan berturut-turut sejak Mei 2020. Ekspor Januari–November 2025 US$256,56 miliar (+5,61%).</p>
      </section>
    </div>
  </div>`;
}

function halHarga() {
  const inflasi = cariIndikator("inflasi");
  return `<section class="kartu"><h1>Harga &amp; Inflasi</h1>
  <p class="pengantar">Inflasi 2025 tercatat <strong>2,92%</strong> (y-on-y Desember), naik dari 1,57% pada 2024 namun
  tetap dalam sasaran nasional 2,5±1%. Inflasi inti 2,38%; komponen bergejolak 6,21%.</p></section>
  ${blokIndikator(inflasi, "batang")}
  <section class="kartu"><h2>Membaca angka ini</h2><ul class="fakta">
    <li><strong>2022 — 5,51%</strong>: lonjakan pasca penyesuaian harga BBM bersubsidi dan pangan global.</li>
    <li><strong>2024 — 1,57%</strong>: inflasi terendah dalam beberapa tahun, di bawah sasaran.</li>
    <li><strong>Des 2025 — 0,64% (mtm)</strong>: didorong makanan, minuman, dan tembakau (+1,66% mtm).</li>
    <li><strong>Garis kemiskinan Mar 2025: Rp609.160</strong> per kapita per bulan, naik 2,34% dari September 2024.</li>
  </ul></section>`;
}

function halTenagaKerja() {
  const tpt = cariIndikator("tpt");
  return `<section class="kartu"><h1>Tenaga Kerja</h1>
  <p class="pengantar">Tingkat Pengangguran Terbuka (TPT) pada November 2025 sebesar <strong>4,74%</strong>, turun dari
  4,85% pada Agustus 2025 dan 4,91% pada Agustus 2024. Jumlah penganggur 7,46 juta orang (Agustus 2025).</p></section>
  ${blokIndikator(tpt, "garis")}
  <div class="grid-dua">
    <section class="kartu"><h2>Catatan Sakernas</h2><ul class="fakta">
      <li><strong>59,4%</strong> pekerja berada di sektor informal (Feb 2025), naik dari 57,5% (Agu 2024).</li>
      <li><strong>Rp3,33 juta</strong> rata-rata upah buruh per bulan (Nov 2025).</li>
      <li><strong>5,65%</strong> TPT perkotaan vs <strong>3,31%</strong> perdesaan (Nov 2025).</li>
      <li><strong>6,75%</strong> TPT tertinggi: Jawa Barat (Agu 2024); terendah <strong>1,32%</strong>: Papua Pegunungan.</li>
    </ul></section>
    <section class="kartu"><h2>Tren</h2>
      <p>TPT sempat melonjak ke 7,07% pada Agustus 2020 di masa pandemi, lalu menurun stabil:
      6,49% (Agu 2021), 5,86% (Agu 2022), 5,32% (Agu 2023), 4,91% (Agu 2024) — dan kini di bawah 5%.</p>
      <p class="redup kecil">Sumber: BPS, Survei Angkatan Kerja Nasional.</p>
    </section>
  </div>`;
}

function halKesejahteraan() {
  const miskin = cariIndikator("miskin");
  const ipm = cariIndikator("ipm");
  return `<section class="kartu"><h1>Kesejahteraan</h1>
  <p class="pengantar">Tingkat kemiskinan Maret 2025 sebesar <strong>8,47%</strong> — 23,85 juta jiwa — turun dari 8,57%
  pada September 2024. Perkotaan 6,73%, perdesaan 11,03%.</p></section>
  ${blokIndikator(miskin, "garis")}
  ${blokIndikator(ipm, "garis")}
  <section class="kartu"><h2>Membaca IPM</h2>
    <p>IPM 2024 sebesar <strong>75,02</strong> (kategori tinggi), naik dari 74,39 pada 2023.
    IPM mengukur umur panjang dan hidup sehat, pengetahuan, dan standar hidup layak — tiga dimensi yang
    dibangun BPS dari angka harapan hidup, harapan lama sekolah, rata-rata lama sekolah, dan pengeluaran per kapita.</p>
    <p class="redup kecil">Sumber: BPS — Berita Resmi Statistik Kemiskinan &amp; Indeks Pembangunan Manusia.</p>
  </section>`;
}

// Baris-baris tabel provinsi, diurutkan menurut kunci yang diminta.
// Dipakai saat halaman pertama kali dirender dan tiap kali judul kolom diklik.
export function barisProvinsi(kunci = "penduduk", naik = false) {
  const salinan = [...PROVINSI];
  salinan.sort((a, b) => {
    if (kunci === "nama") {
      return naik ? a.nama.localeCompare(b.nama, "id") : b.nama.localeCompare(a.nama, "id");
    }
    return naik ? a[kunci] - b[kunci] : b[kunci] - a[kunci];
  });
  return salinan.map((p) =>
    `<tr><td>${p.nama}</td><td>${tulisAngka(p.penduduk)}</td><td>${tulisAngka(p.tpt)}</td>` +
    `<td>${tulisAngka(p.padat, 0)}</td></tr>`).join("");
}

function halDaerah() {
  return `<section class="kartu"><h1>Daerah</h1>
  <p class="pengantar">Dua belas provinsi terbesar menurut penduduk pertengahan 2024 (BPS), beserta TPT Agustus 2024
  dan kepadatan penduduk. Klik judul kolom untuk mengurutkan.</p>
  <table class="tabel bisa-urut" id="tabelProv"><thead><tr>
    <th scope="col" data-kunci="nama">Provinsi ↕</th>
    <th scope="col" data-kunci="penduduk">Penduduk (jt) ↕</th>
    <th scope="col" data-kunci="tpt">TPT Agu 2024 (%) ↕</th>
    <th scope="col" data-kunci="padat">Kepadatan (jiwa/km²) ↕</th>
  </tr></thead><tbody>${barisProvinsi()}</tbody></table>
  <p class="redup kecil">Sumber: BPS — Proyeksi Penduduk &amp; Sakernas. DKI Jakarta terpadat (15.904 jiwa/km²);
  Papua Pegunungan paling jarang (23 jiwa/km²) sekaligus TPT terendah (1,32%).</p></section>`;
}

// Baris penjelajah data yang lolos filter kata kunci: tiap kata harus muncul
// di salah satu kolom baris (pencarian multi-kata melintasi kolom).
export function barisData(katakunci = "") {
  const kata = katakunci.toLowerCase().split(/\s+/).filter(Boolean);
  return semuaBaris()
    .filter((baris) => {
      if (kata.length === 0) return true;
      const teks = baris.map((sel) => String(sel)).join(" ").toLowerCase();
      return kata.every((k) => teks.includes(k));
    })
    .map((baris) => `<tr>${baris.map((sel, i) =>
      `<td>${i === 2 ? tulisAngka(sel) : sel}</td>`).join("")}</tr>`)
    .join("");
}

function halData() {
  const total = semuaBaris().length;
  return `<section class="kartu"><h1>Data Explorer</h1>
  <p class="pengantar">Seluruh deret angka di situs ini dalam satu tabel. Ketik untuk menyaring, lalu unduh sebagai CSV.</p>
  <div class="bilah-alat">
    <input id="cari" type="search" placeholder="Cari indikator, tahun, atau sumber… (mis. inflasi 2024)" aria-label="Cari data">
    <button class="tombol" id="unduh" type="button">Unduh CSV</button>
  </div>
  <p class="redup kecil"><span id="jumlah">${total}</span> baris · sumber tercantum di tiap baris.</p>
  <div class="gulir"><table class="tabel" id="tabelData"><thead><tr>
    <th scope="col">Indikator</th><th scope="col">Periode</th><th scope="col">Nilai</th>
    <th scope="col">Satuan</th><th scope="col">Sumber</th>
  </tr></thead><tbody>${barisData()}</tbody></table></div>
  </section>`;
}

function halMetodologi() {
  const barisSumber = SUMBER.map((s) =>
    `<tr><td>${s.lembaga}</td><td>${s.cakupan}</td><td>${s.tautan}</td></tr>`).join("");
  return `<section class="kartu"><h1>Metodologi &amp; Sumber</h1>
  <p class="pengantar">NusaStat adalah situs statis yang dibuat independen — bukan situs resmi BPS dan tidak
  berafiliasi dengan pemerintah. Semua angka dikutip apa adanya dari rilis publik resmi; tidak ada angka
  yang dikarang, diperkirakan sendiri, atau diubah.</p>
  <h2>Sumber data</h2>
  <table class="tabel"><thead><tr><th scope="col">Lembaga</th><th scope="col">Data</th><th scope="col">Tautan</th></tr></thead>
  <tbody>${barisSumber}</tbody></table>
  <h2>Catatan metodologi</h2><ul class="fakta">
    <li>Angka penduduk 2021–2026 adalah <strong>proyeksi interim BPS</strong> berbasis Sensus Penduduk 2020, bukan hasil cacah.</li>
    <li>Pertumbuhan ekonomi memakai PDB harga konstan 2010, c-to-c (kumulatif tahunan).</li>
    <li>Inflasi tahunan memakai IHK Desember terhadap Desember tahun sebelumnya.</li>
    <li>TPT dari Survei Angkatan Kerja Nasional (Sakernas), Februari &amp; Agustus tiap tahun.</li>
    <li>Kemiskinan memakai garis kemiskinan BPS per Maret 2025: Rp609.160 per kapita per bulan.</li>
    <li>Seluruh data di situs ini tersimpan di berkas situs dan dimuat tanpa jaringan — situs bekerja offline penuh.</li>
  </ul>
  <p class="redup kecil">Terakhir diperbarui: 26 November 2026. Bila ada rilis BPS yang lebih baru, angka di sini
  dapat berbeda dari rilis terbaru — periksa selalu tanggal rilis yang tercantum di tiap indikator.</p></section>`;
}

export const HALAMAN = {
  "": halBeranda,
  "penduduk": halPenduduk,
  "ekonomi": halEkonomi,
  "harga": halHarga,
  "tenaga-kerja": halTenagaKerja,
  "kesejahteraan": halKesejahteraan,
  "daerah": halDaerah,
  "data": halData,
  "metodologi": halMetodologi,
};
