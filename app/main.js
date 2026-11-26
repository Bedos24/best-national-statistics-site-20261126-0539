// NusaStat — perute hash dan pengikat kendali. Situs statis, tanpa jaringan.
// Semua render halaman lewat HALAMAN (views.js); kendali hidup diikat di sini
// lewat satu pendengar klik pada #tampilan, bukan banyak pendengar per tombol.
import { HALAMAN, barisProvinsi, barisData } from "./views.js";
import { cariIndikator, semuaBaris } from "./data.js";
import { grafikGaris, grafikBatang } from "./charts.js";

const tampilan = document.getElementById("tampilan");
const navUtama = document.getElementById("navUtama");
const tombolTema = document.getElementById("tema");
const tombolBurger = document.getElementById("burger");

const TAUTAN = [
  ["", "Beranda"],
  ["penduduk", "Penduduk"],
  ["ekonomi", "Ekonomi"],
  ["harga", "Harga"],
  ["tenaga-kerja", "Tenaga Kerja"],
  ["kesejahteraan", "Kesejahteraan"],
  ["daerah", "Daerah"],
  ["data", "Data"],
  ["metodologi", "Sumber"],
];

navUtama.innerHTML = TAUTAN.map(([rute, label]) =>
  `<a data-rute="${rute}" href="#/${rute}">${label}</a>`).join("");

// Keadaan pengurutan tabel provinsi: kunci kolom + arah. Awalnya penduduk
// terbanyak di atas, seperti urutan aslinya.
let kunciUrut = "penduduk";
let urutNaik = false;

function ruteAktif() {
  return (location.hash.replace(/^#\/?/, "") || "").split("/")[0];
}

function tampilkan() {
  const rute = ruteAktif();
  const gambar = HALAMAN[rute] ?? HALAMAN[""];
  tampilan.innerHTML = gambar();
  navUtama.querySelectorAll("a").forEach((tautan) =>
    tautan.classList.toggle("aktif", tautan.dataset.rute === rute));
  const label = TAUTAN.find(([r]) => r === rute)?.[1] ?? "Beranda";
  document.title = `NusaStat — ${label} | Portal Statistik Indonesia`;
  window.scrollTo(0, 0);
  kunciUrut = "penduduk";
  urutNaik = false;
}

// Satu pendengar klik untuk semua kendali di dalam halaman yang dirender.
tampilan.addEventListener("click", (kejadian) => {
  const tombolRentang = kejadian.target.closest(".rentang button");
  if (tombolRentang) {
    const kelompok = tombolRentang.closest(".rentang");
    kelompok.querySelectorAll("button").forEach((b) => b.classList.remove("aktif"));
    tombolRentang.classList.add("aktif");
    const bungkus = kelompok.closest(".kartu").querySelector(".grafik-bungkus");
    const rek = cariIndikator(bungkus.dataset.kode);
    const jumlah = Number(tombolRentang.dataset.jumlah);
    const titik = jumlah === 0 ? rek.titik : rek.titik.slice(-jumlah);
    bungkus.innerHTML = bungkus.dataset.jenis === "garis"
      ? grafikGaris(titik)
      : grafikBatang(titik);
    return;
  }

  const kepalaKolom = kejadian.target.closest("#tabelProv th");
  if (kepalaKolom) {
    const kunci = kepalaKolom.dataset.kunci;
    if (kunci === kunciUrut) {
      urutNaik = !urutNaik;
    } else {
      kunciUrut = kunci;
      urutNaik = kunci === "nama";
    }
    document.querySelector("#tabelProv tbody").innerHTML =
      barisProvinsi(kunciUrut, urutNaik);
    return;
  }

  if (kejadian.target.closest("#unduh")) {
    unduhCsv();
  }
});

// Filter penjelajah data: tiap ketikan menyaring ulang baris dari data.js
// (bukan menyembunyikan baris DOM) dan memperbarui penghitung baris.
tampilan.addEventListener("input", (kejadian) => {
  if (kejadian.target.id !== "cari") return;
  const kata = kejadian.target.value;
  document.querySelector("#tabelData tbody").innerHTML = barisData(kata);
  const terhitung = document.querySelectorAll("#tabelData tbody tr").length;
  document.getElementById("jumlah").textContent = terhitung;
});

function unduhCsv() {
  const kata = document.getElementById("cari").value;
  const kataKecil = kata.toLowerCase().split(/\s+/).filter(Boolean);
  const terpilih = semuaBaris().filter((baris) => {
    if (kataKecil.length === 0) return true;
    const teks = baris.map((sel) => String(sel)).join(" ").toLowerCase();
    return kataKecil.every((k) => teks.includes(k));
  });
  const kepala = ["Indikator", "Periode", "Nilai", "Satuan", "Sumber"];
  const isi = [kepala, ...terpilih].map((baris) =>
    baris.map((sel) => `"${String(sel).replace(/"/g, '""')}"`).join(";")).join("\n");
  const blob = new Blob([isi], { type: "text/csv;charset=utf-8" });
  const tautan = document.createElement("a");
  tautan.href = URL.createObjectURL(blob);
  tautan.download = "nusastat-indikator-indonesia.csv";
  tautan.click();
  URL.revokeObjectURL(tautan.href);
}

// Tema terang/gelap, disimpan di penyimpanan lokal; bawaan terang.
function terapkanTema(tema) {
  document.documentElement.dataset.theme = tema;
  tombolTema.textContent = tema === "dark" ? "Terang" : "Gelap";
  try {
    localStorage.setItem("nusastat-tema", tema);
  } catch {
    // Mode privat: tema tetap berlaku untuk sesi ini saja.
  }
}

tombolTema.addEventListener("click", () => {
  const berikut = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  terapkanTema(berikut);
});

try {
  terapkanTema(localStorage.getItem("nusastat-tema") || "light");
} catch {
  terapkanTema("light");
}

// Menu hamburger untuk layar kecil.
tombolBurger.addEventListener("click", () =>
  navUtama.classList.toggle("buka"));

window.addEventListener("hashchange", tampilkan);
tampilkan();
