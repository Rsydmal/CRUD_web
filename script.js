// ==========================
// LOAD DATA SAWIT
// ==========================
function loadSawit() {
  fetch('/api/sawit')
    .then(res => res.json())
    .then(data => {
      const tabel = document.getElementById('tabelSawit');
      tabel.innerHTML = '';
      data.forEach(d => {
        tabel.innerHTML += `
          <tr class="border-t border-gray-700">
            <td class="p-2">${d.id}</td>
            <td class="p-2">${d.kebun}</td>
            <td class="p-2">${d.luas}</td>
            <td class="p-2">${d.produksi}</td>
            <td class="p-2">
              <button onclick="hapusSawit(${d.id})"
                class="bg-red-600 px-2 py-1">
                Hapus
              </button>
            </td>
          </tr>
        `;
      });
    });
}

// ==========================
// TAMBAH DATA
// ==========================
function tambahSawit() {
  const kebun = document.getElementById('kebun').value;
  const luas = document.getElementById('luas').value;
  const produksi = document.getElementById('produksi').value;

  fetch('/api/sawit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ kebun, luas, produksi })
  }).then(() => {
    loadSawit();
  });
}

// ==========================
// HAPUS DATA
// ==========================
function hapusSawit(id) {
  fetch(`/api/sawit/${id}`, {
    method: 'DELETE'
  }).then(() => loadSawit());
}

// ==========================
// PERTAMA KALI HALAMAN DIBUKA
// ==========================
loadSawit();