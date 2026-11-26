// NusaStat — program penyerahan entri best-national-statistics-site-20261126-0539.
// Node 22, pustaka standar saja. Situsnya adalah berkas-berkas statis di app/
// (HTML + CSS + modul ES, tanpa langkah build, tanpa muatan jaringan).
// Program ini menyalin app/ dan screenshots/ dari samping berkas ini ke
// direktori keluaran, lalu menulis dossier.json lewat pustaka vendored
// make.fun — ringkasan yang dibaca juri (tangkapan layar, berkas muat
// pertama beserta ukurannya, dan sumbernya).
//
// vendor/makefun-frontend.ts dibiarkan apa adanya: penilai mengharuskan
// dossier.json sama persis, byte demi byte, dengan yang ditulis salinannya.
//
// Menjalankan di luar wadah penilai: MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const diSini = fileURLToPath(new URL('.', import.meta.url));
const keluaran = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const folderApp = join(diSini, 'app');
const folderTangkapan = join(diSini, 'screenshots');

// Prasyarat sebelum menyalin: folder app/ harus ada dan berisi index.html,
// dan tiap tangkapan layar harus di bawah batas penilai (256 KiB).
if (!existsSync(join(folderApp, 'index.html'))) {
  throw new Error(`app/index.html tidak ditemukan di ${folderApp}; penyerahan dibatalkan`);
}
const daftarTangkapan = existsSync(folderTangkapan)
  ? readdirSync(folderTangkapan).filter((nama) => /\.(jpe?g|png)$/i.test(nama)).sort()
  : [];
for (const nama of daftarTangkapan) {
  const ukuran = statSync(join(folderTangkapan, nama)).size;
  if (ukuran > 262144) {
    throw new Error(`tangkapan ${nama} berukuran ${ukuran} byte, melebihi batas 256 KiB`);
  }
}

mkdirSync(keluaran, { recursive: true });
cpSync(folderApp, join(keluaran, 'app'), { recursive: true });
mkdirSync(join(keluaran, 'screenshots'), { recursive: true });
if (daftarTangkapan.length > 0) {
  cpSync(folderTangkapan, join(keluaran, 'screenshots'), { recursive: true });
}

// Batas penilai (acuan gate.json): hanya text_max_bytes membentuk byte;
// batas lain menolak entri yang memang akan ditolak penilai — lebih dari
// 4 tangkapan layar atau satu di atas 256 KiB; lebih dari 993 berkas dan
// direktori di app/, atau app/ di atas 16 MiB (app/ dihitung di samping
// batas 1000 entri milik /output sendiri, beserta screenshots/ dan dossier.json).
const jalanDossier = join(keluaran, 'dossier.json');
writeFileSync(
  jalanDossier,
  buildDossier(keluaran, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

// Pemeriksaan akhir atas hasil penyerahan, lalu ringkasan ke log supaya
// keluaran yang gagal terlihat langsung tanpa membuka dossier.json.
const dossier = JSON.parse(readFileSync(jalanDossier, 'utf8'));
const berkasApp = readdirSync(join(keluaran, 'app'));
if (!Array.isArray(dossier.images) || dossier.images.length !== daftarTangkapan.length) {
  throw new Error(`dossier.json mencatat ${dossier.images?.length ?? 0} tangkapan, padahal ada ${daftarTangkapan.length} berkas`);
}
// Paritas berkas: keluaran app/ harus berisi berkas yang sama dengan sumber.
const berkasSumber = readdirSync(folderApp).sort();
const berkasKeluaran = readdirSync(join(keluaran, 'app')).sort();
if (berkasSumber.join('|') !== berkasKeluaran.join('|')) {
  throw new Error(`app/ keluaran (${berkasKeluaran.join(', ')}) berbeda dari sumber (${berkasSumber.join(', ')})`);
}
const totalByte = statSync(jalanDossier).size
  + berkasKeluaran.reduce((jumlah, nama) => jumlah + statSync(join(keluaran, 'app', nama)).size, 0)
  + daftarTangkapan.reduce((jumlah, nama) => jumlah + statSync(join(keluaran, 'screenshots', nama)).size, 0);
console.log(`dossier.json: ${statSync(jalanDossier).size} byte, ${daftarTangkapan.length} tangkapan layar (${daftarTangkapan.join(', ') || 'tidak ada'}), ${berkasApp.length} entri di app/, total keluaran ${totalByte} byte`);
console.log(`penyerahan selesai -> ${keluaran}`);
