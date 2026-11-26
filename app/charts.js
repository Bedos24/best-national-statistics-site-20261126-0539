// NusaStat — gambar grafik SVG tanpa pustaka dan tanpa jaringan.
// Titik masuk berupa pasangan [label, nilai] (lihat data.js).
// Tiap pembuat grafik menerima deret titik dan mengembalikan satu string <svg>.

function tulisAngka(n, des = 2) {
  return Number(n).toLocaleString("id-ID", {
    maximumFractionDigits: des,
    minimumFractionDigits: 0,
  });
}

// Bingkai kanvas yang dipakai grafik garis dan batang: lebar/tinggi,
// ruang kiri untuk label sumbu, dan pemetaan nilai -> koordinat y.
function bingkai(jumlah, lebar = 760, tinggi = 280) {
  const kiri = 52, kanan = 16, atas = 22, bawah = 34;
  const lebarIsi = lebar - kiri - kanan;
  const tinggiIsi = tinggi - atas - bawah;
  return {
    lebar, tinggi, kiri, kanan, atas, bawah, lebarIsi, tinggiIsi,
    posisiX(i) {
      if (jumlah <= 1) return kiri + lebarIsi / 2;
      return kiri + (i * lebarIsi) / (jumlah - 1);
    },
  };
}

function garisKisi(b, bawahNilai, atasNilai, hitungY) {
  const keluar = [];
  for (let k = 0; k <= 4; k++) {
    const nilai = bawahNilai + ((atasNilai - bawahNilai) * k) / 4;
    const y = hitungY(nilai);
    keluar.push(
      `<line x1="${b.kiri}" y1="${y.toFixed(1)}" x2="${b.lebar - b.kanan}" y2="${y.toFixed(1)}" class="kisi"/>` +
      `<text x="${b.kiri - 9}" y="${(y + 4).toFixed(1)}" class="sumbu" text-anchor="end">${tulisAngka(nilai)}</text>`,
    );
  }
  return keluar.join("");
}

export function grafikGaris(titik, pilihan = {}) {
  const b = bingkai(titik.length, pilihan.lebar, pilihan.tinggi);
  const nilaiSemua = titik.map(([, nilai]) => nilai);
  let bawah = Math.min(...nilaiSemua);
  let atas = Math.max(...nilaiSemua);
  if (bawah === atas) { bawah -= 1; atas += 1; }
  const rentang = atas - bawah;
  bawah -= rentang * 0.12;
  atas += rentang * 0.12;
  const hitungY = (nilai) =>
    b.atas + (1 - (nilai - bawah) / (atas - bawah)) * b.tinggiIsi;

  let jalur = "";
  let isi = "";
  titik.forEach(([, nilai], i) => {
    const x = b.posisiX(i).toFixed(1);
    const y = hitungY(nilai).toFixed(1);
    jalur += `${i === 0 ? "M" : "L"}${x},${y} `;
  });
  jalur = jalur.trim();
  isi = `${jalur} L${b.posisiX(titik.length - 1).toFixed(1)},${b.tinggi - b.bawah} ` +
    `L${b.posisiX(0).toFixed(1)},${b.tinggi - b.bawah} Z`;

  const penanda = titik.map(([label, nilai], i) => {
    const x = b.posisiX(i);
    const y = hitungY(nilai);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" class="titik">` +
      `<title>${label}: ${tulisAngka(nilai)}</title></circle>` +
      `<text x="${x.toFixed(1)}" y="${(y - 10).toFixed(1)}" class="nilai" text-anchor="middle">${tulisAngka(nilai)}</text>` +
      `<text x="${x.toFixed(1)}" y="${b.tinggi - 12}" class="sumbu" text-anchor="middle">${label}</text>`;
  }).join("");

  return `<svg viewBox="0 0 ${b.lebar} ${b.tinggi}" class="grafik" role="img" aria-label="Grafik garis">` +
    garisKisi(b, bawah, atas, hitungY) +
    `<path d="${isi}" class="area"/>` +
    `<path d="${jalur}" class="garis" fill="none"/>${penanda}</svg>`;
}

export function grafikBatang(titik, pilihan = {}) {
  const b = bingkai(titik.length, pilihan.lebar, pilihan.tinggi);
  const nilaiSemua = titik.map(([, nilai]) => nilai);
  const bawah = Math.min(0, ...nilaiSemua);
  const atas = Math.max(...nilaiSemua);
  const hitungY = (nilai) =>
    b.atas + (1 - (nilai - bawah) / (atas - bawah)) * b.tinggiIsi;

  const lebarSlot = b.lebarIsi / titik.length;
  const lebarBatang = Math.min(46, lebarSlot * 0.58);
  const batang = titik.map(([label, nilai], i) => {
    const tengah = b.kiri + lebarSlot * i + lebarSlot / 2;
    const atasBatang = hitungY(Math.max(nilai, 0));
    const tinggiBatang = Math.abs(hitungY(nilai) - hitungY(0));
    const negatif = nilai < 0;
    return `<rect x="${(tengah - lebarBatang / 2).toFixed(1)}" y="${atasBatang.toFixed(1)}" ` +
      `width="${lebarBatang.toFixed(1)}" height="${tinggiBatang.toFixed(1)}" class="${negatif ? "batang negatif" : "batang"}">` +
      `<title>${label}: ${tulisAngka(nilai)}%</title></rect>` +
      `<text x="${tengah.toFixed(1)}" y="${(hitungY(nilai) - 8).toFixed(1)}" class="nilai" text-anchor="middle">${tulisAngka(nilai)}</text>` +
      `<text x="${tengah.toFixed(1)}" y="${b.tinggi - 12}" class="sumbu" text-anchor="middle">${label}</text>`;
  }).join("");

  return `<svg viewBox="0 0 ${b.lebar} ${b.tinggi}" class="grafik" role="img" aria-label="Grafik batang">` +
    garisKisi(b, bawah, atas, hitungY) +
    `<line x1="${b.kiri}" y1="${hitungY(0).toFixed(1)}" x2="${b.lebar - b.kanan}" y2="${hitungY(0).toFixed(1)}" class="nol"/>` +
    batang + `</svg>`;
}

export function grafikBatangDatar(pasangan, pilihan = {}) {
  const lebar = pilihan.lebar ?? 660;
  const tinggiBaris = 36;
  const tinggi = tinggiBaris * pasangan.length + 18;
  const akhiran = pilihan.akhiran ?? "%";
  const terbesar = Math.max(...pasangan.map(([, nilai]) => nilai));
  const lebarMaks = lebar - 200;
  // Label dibatasi 24 karakter supaya tidak menabrak batang; label lengkap
  // tetap tersedia lewat <title> saat penunjuk diarahkan ke batang/label.
  const singkat = (teks) => teks.length > 24 ? teks.slice(0, 23) + "…" : teks;
  const baris = pasangan.map(([label, nilai], i) => {
    const y = 9 + i * tinggiBaris;
    const lebarIsi = Math.max((nilai / terbesar) * lebarMaks, 3);
    return `<text x="0" y="${y + 16}" class="sumbu"><title>${label}</title>${singkat(label)}</text>` +
      `<rect x="155" y="${y}" width="${lebarIsi.toFixed(1)}" height="21" rx="5" class="batang">` +
      `<title>${label}: ${tulisAngka(nilai)}${akhiran}</title></rect>` +
      `<text x="${(155 + lebarIsi + 9).toFixed(1)}" y="${y + 16}" class="nilai">${tulisAngka(nilai)}${akhiran}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${lebar} ${tinggi}" class="grafik" role="img" aria-label="Grafik batang mendatar">${baris}</svg>`;
}
