let semuaData = [];
let dataTampil = [];

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("filterTindak").addEventListener("change", filterData);
  document.getElementById("filterJenis").addEventListener("change", filterData);
  document.getElementById("searchInput").addEventListener("input", filterData);
  document.getElementById("btnRefresh").addEventListener("click", loadData);

  loadData();
});

async function loadData() {
  const tbody = document.getElementById("dataBody");
  tbody.innerHTML = `<tr><td colspan="6" class="loading">Memuat data...</td></tr>`;

  try {
    semuaData = await ambilDataPermintaan();

    isiFilter();
    filterData();
  } catch (error) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="empty">Gagal memuat data</td>
      </tr>
    `;
  }
}

function isiFilter() {
  const filterTindak = document.getElementById("filterTindak");
  const filterJenis = document.getElementById("filterJenis");

  const tindakList = [...new Set(semuaData.map(item => item.tindakLanjut).filter(Boolean))];
  const jenisList = [...new Set(semuaData.map(item => item.jenis).filter(Boolean))];

  filterTindak.innerHTML = `<option value="">Semua</option>`;
  filterJenis.innerHTML = `<option value="">Semua</option>`;

  tindakList.forEach(item => {
    filterTindak.innerHTML += `<option value="${escapeHtml(item)}">${escapeHtml(item)}</option>`;
  });

  jenisList.forEach(item => {
    filterJenis.innerHTML += `<option value="${escapeHtml(item)}">${escapeHtml(item)}</option>`;
  });
}

function filterData() {
  const tindak = document.getElementById("filterTindak").value.toLowerCase();
  const jenis = document.getElementById("filterJenis").value.toLowerCase();
  const keyword = document.getElementById("searchInput").value.toLowerCase();

  dataTampil = semuaData.filter(item => {
    const cocokTindak = !tindak || item.tindakLanjut.toLowerCase() === tindak;
    const cocokJenis = !jenis || item.jenis.toLowerCase() === jenis;

    const cocokKeyword =
      item.nama.toLowerCase().includes(keyword) ||
      item.keterangan.toLowerCase().includes(keyword) ||
      item.whatsapp.toLowerCase().includes(keyword);

    return cocokTindak && cocokJenis && cocokKeyword;
  });

  tampilkanData();
}

function tampilkanData() {
  const tbody = document.getElementById("dataBody");
  const jumlahData = document.getElementById("jumlahData");

  jumlahData.textContent = `Menampilkan ${dataTampil.length} dari ${semuaData.length} data`;

  if (dataTampil.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="empty">Tidak ada data</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = dataTampil.map(item => {
    return `
      <tr class="${getStatusClass(item.tindakLanjut)}">
        <td>${escapeHtml(item.timestamp)}</td>
        <td>${escapeHtml(item.nama)}</td>
        <td>${escapeHtml(item.whatsapp)}</td>
        <td>${escapeHtml(item.jenis)}</td>
        <td><span class="badge">${escapeHtml(item.tindakLanjut)}</span></td>
        <td>${escapeHtml(item.keterangan)}</td>
      </tr>
    `;
  }).join("");
}

function getStatusClass(status) {
  const value = status.toLowerCase();

  if (value.includes("selesai")) return "status-selesai";
  if (value.includes("tidak")) return "status-tidak";
  if (value.includes("konfirmasi")) return "status-konfirmasi";

  return "";
}

function escapeHtml(text) {
  return String(text || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
