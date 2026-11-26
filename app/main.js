// NusaStat — router + interactions. Static site, no network.
import { ROUTES } from "./views.js";
import { SERIES } from "./data.js";
import { lineChart, barChart } from "./charts.js";

const view = document.getElementById("view");
const NAV = [
  ["", "Beranda"], ["penduduk", "Penduduk"], ["ekonomi", "Ekonomi"], ["harga", "Harga"],
  ["tenaga-kerja", "Tenaga Kerja"], ["kesejahteraan", "Kesejahteraan"],
  ["daerah", "Daerah"], ["data", "Data"], ["metodologi", "Sumber"],
];

function render() {
  const route = (location.hash.replace(/^#\/?/, "") || "").split("/")[0];
  const fn = ROUTES[route] ?? ROUTES[""];
  view.innerHTML = fn();
  document.querySelectorAll("nav a").forEach((a) =>
    a.classList.toggle("on", a.dataset.r === route));
  document.title = "NusaStat — " + (NAV.find(([r]) => r === route)?.[1] ?? "Beranda") + " | Portal Statistik Indonesia";
  window.scrollTo(0, 0);
  wire();
}

function wire() {
  // Chart range toggles: re-slice the series and re-render the SVG.
  document.querySelectorAll(".range").forEach((box) => {
    box.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      box.querySelectorAll("button").forEach((b) => b.classList.remove("on"));
      btn.classList.add("on");
      const wrap = box.closest(".panel").querySelector(".chart-wrap");
      const s = SERIES[wrap.dataset.chart];
      const n = Number(btn.dataset.n);
      const pts = n === 0 ? s.values : s.values.slice(-n);
      wrap.innerHTML = wrap.dataset.kind === "line" ? lineChart(pts) : barChart(pts);
    });
  });
  // Sortable province table.
  const tbl = document.getElementById("provTable");
  if (tbl) {
    tbl.querySelectorAll("th").forEach((th) => th.addEventListener("click", () => {
      const k = th.dataset.k;
      const rows = [...tbl.querySelector("tbody").rows];
      const idx = [...th.parentNode.children].indexOf(th);
      const num = k !== "name";
      const asc = th.dataset.asc !== "1";
      rows.sort((a, b) => {
        const av = a.cells[idx].textContent.replace(/[^\d,.-]/g, "").replace(",", ".");
        const bv = b.cells[idx].textContent.replace(/[^\d,.-]/g, "").replace(",", ".");
        return asc ? (num ? av - bv : a.cells[idx].textContent.localeCompare(b.cells[idx].textContent))
                   : (num ? bv - av : b.cells[idx].textContent.localeCompare(a.cells[idx].textContent));
      });
      th.dataset.asc = asc ? "1" : "0";
      rows.forEach((r) => tbl.querySelector("tbody").appendChild(r));
    }));
  }
  // Data explorer: live filter + CSV download.
  const q = document.getElementById("q");
  if (q) {
    const rows = [...document.querySelectorAll("#dataTable tbody tr")];
    q.addEventListener("input", () => {
      const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
      let n = 0;
      rows.forEach((r) => {
        const text = r.textContent.toLowerCase();
        const hit = words.every((w) => text.includes(w));
        r.style.display = hit ? "" : "none";
        if (hit) n++;
      });
      document.getElementById("count").textContent = n;
    });
    document.getElementById("dl").addEventListener("click", () => {
      const lines = [["Indikator", "Periode", "Nilai", "Satuan", "Sumber"]];
      rows.filter((r) => r.style.display !== "none").forEach((r) =>
        lines.push([...r.cells].map((c) => `"${c.textContent.replace(/"/g, '""')}"`)));
      const blob = new Blob([lines.map((l) => l.join(";")).join("\n")], { type: "text/csv;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "nusastat-indikator-indonesia.csv";
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }
}

// Theme toggle (persisted locally; default light).
const themeBtn = document.getElementById("theme");
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === "dark" ? "☀️ Terang" : "🌙 Gelap";
  try { localStorage.setItem("nusastat-theme", t); } catch { /* private mode */ }
}
themeBtn.addEventListener("click", () =>
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
try { applyTheme(localStorage.getItem("nusastat-theme") || "light"); } catch { applyTheme("light"); }

// Mobile nav toggle.
document.getElementById("menu").addEventListener("click", () =>
  document.querySelector("nav").classList.toggle("open"));

document.querySelector("nav").innerHTML =
  NAV.map(([r, label]) => `<a data-r="${r}" href="#/${r}">${label}</a>`).join("");

window.addEventListener("hashchange", render);
render();
