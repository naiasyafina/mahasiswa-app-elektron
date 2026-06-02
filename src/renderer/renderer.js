const api = window.api;
const form = document.getElementById('form-mahasiswa');
const tbody = document.getElementById('table-body');
const editId = document.getElementById('edit-id');
const inputNim = document.getElementById('nim');
const inputNama = document.getElementById('nama');
const inputJurusan = document.getElementById('jurusan');
const inputAngkatan = document.getElementById('angkatan');
const inputIpk = document.getElementById('ipk');
const searchInput = document.getElementById('search');
const clearButton = document.getElementById('btn-clear');
const dosenForm = document.getElementById('form-dosen');

const dosenBody =
  document.getElementById('dosen-table-body');

const dosenEditId =
  document.getElementById('dosen-edit-id');

const inputNidn =
  document.getElementById('nidn');

const inputDosenNama =
  document.getElementById('dosen-nama');

const inputBidang =
  document.getElementById('bidang');

const clearDosenButton =
  document.getElementById('btn-clear-dosen');
function escapeHtml(value) {
return String(value)
.replaceAll('&', '&')
.replaceAll('<', '<')
.replaceAll('>', '>')
.replaceAll('"', '"')
.replaceAll("'", '&#39;');
}
async function loadTable(keyword = '') {
const data = await api.getAll();
const filtered = data.filter(
  m =>
    m.nim.toLowerCase().includes(keyword.toLowerCase()) ||
    m.nama.toLowerCase().includes(keyword.toLowerCase())
);
tbody.innerHTML = '';
for (const mahasiswa of filtered) {
const row = document.createElement('tr');
row.innerHTML = `
<td>${escapeHtml(mahasiswa.nim)}</td>
<td>${escapeHtml(mahasiswa.nama)}</td>
<td>${escapeHtml(mahasiswa.jurusan)}</td>
<td>${mahasiswa.angkatan}</td>
<td>${mahasiswa.ipk}</td>
<td>
<button class="btn-edit" type="button">Edit</button>
<button class="btn-delete" type="button">Hapus</button>
</td>
`;
row.querySelector('.btn-edit').addEventListener('click', () => {
editRow(mahasiswa.id, mahasiswa.nim, mahasiswa.nama, mahasiswa.jurusan,
mahasiswa.angkatan, mahasiswa.ipk);
});
row.querySelector('.btn-delete').addEventListener('click', () => {
deleteRow(mahasiswa.id);
});
tbody.appendChild(row);
}
}
form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    nim: inputNim.value,
    nama: inputNama.value,
    jurusan: inputJurusan.value,
    angkatan: Number(inputAngkatan.value),
    ipk: Number(inputIpk.value)
  };

  try {

    if (editId.value) {
      await api.update(Number(editId.value), payload);
    } else {
      await api.insert(payload);
    }

    resetForm();
    await loadTable();

  } catch (error) {

    if (error.message.includes('mahasiswa.nim')) {
      alert('NIM sudah terdaftar!');
    } else {
      alert(error.message);
    }

  }
});
function editRow(id, nim, nama, jurusan, angkatan, ipk) {
editId.value = String(id);
inputNim.value = nim;
inputNama.value = nama;
inputJurusan.value = jurusan;
inputAngkatan.value = String(angkatan);
inputIpk.value = String(ipk);
}
async function deleteRow(id) {
if (confirm('Yakin hapus data ini?')) {
await api.delete(id);
await loadTable();
}
}
function resetForm() {
form.reset();
editId.value = '';
}
clearButton.addEventListener('click', resetForm);
loadTable();
searchInput.addEventListener('input', () => {
  console.log('search:', searchInput.value);
  loadTable(searchInput.value);
});
async function loadDosenTable() {
  const data = await api.getAllDosen();

  dosenBody.innerHTML = '';

  for (const dosen of data) {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${dosen.nidn}</td>
      <td>${dosen.nama}</td>
      <td>${dosen.bidang}</td>

      <td>
        <button class="btn-edit">
          Edit
        </button>

        <button class="btn-delete">
          Hapus
        </button>
      </td>
    `;

    row.querySelector('.btn-edit')
      .addEventListener('click', () => {
        editDosen(
          dosen.id,
          dosen.nidn,
          dosen.nama,
          dosen.bidang
        );
      });

    row.querySelector('.btn-delete')
      .addEventListener('click', () => {
        deleteDosen(dosen.id);
      });

    dosenBody.appendChild(row);
  }
}
dosenForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    nidn: inputNidn.value,
    nama: inputDosenNama.value,
    bidang: inputBidang.value
  };

  try {

    if (dosenEditId.value) {
      await api.updateDosen(
        Number(dosenEditId.value),
        payload
      );
    } else {
      await api.insertDosen(payload);
    }

    resetDosenForm();
    await loadDosenTable();

  } catch (error) {

    if (error.message.includes('dosen.nidn')) {
      alert('NIDN sudah terdaftar!');
    } else {
      alert(error.message);
    }

  }
});
function editDosen(
  id,
  nidn,
  nama,
  bidang
) {
  dosenEditId.value = String(id);

  inputNidn.value = nidn;
  inputDosenNama.value = nama;
  inputBidang.value = bidang;
}
async function deleteDosen(id) {

  if (confirm('Yakin hapus data dosen?')) {

    await api.deleteDosen(id);

    await loadDosenTable();
  }
}
function resetDosenForm() {
  dosenForm.reset();

  dosenEditId.value = '';
}

clearDosenButton.addEventListener(
  'click',
  resetDosenForm
);
loadTable();
loadDosenTable();
