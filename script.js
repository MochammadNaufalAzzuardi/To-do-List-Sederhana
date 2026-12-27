const formTodo = document.getElementById('form-todo');
const inputTugas = document.getElementById('input-tugas');
const daftarTugas = document.getElementById('daftar-tugas');
const pesanError = document.getElementById('pesan-error');
const infoJumlah = document.getElementById('info-jumlah');
const kertasKosong = document.getElementById('kertas-kosong');

// Perbarui ringkasan jumlah tugas & visibilitas baris kosong notepad
function perbaruiTampilan() {
  const semuaItem = daftarTugas.querySelectorAll('.todo-item');
  const itemSelesai = daftarTugas.querySelectorAll('.todo-item.selesai');
  const tersisa = semuaItem.length - itemSelesai.length;

  kertasKosong.classList.toggle('hidden', semuaItem.length > 0);

  if (semuaItem.length === 0) {
    infoJumlah.textContent = 'Belum ada catatan tugas';
  } else if (tersisa === 0) {
    infoJumlah.textContent = `Semua selesai (${semuaItem.length} tugas) — mantap!`;
  } else {
    infoJumlah.textContent = `${tersisa} tugas tersisa dari ${semuaItem.length} catatan`;
  }
}

// Membuat elemen <li> satu tugas memakai createElement & appendChild
function buatElemenTugas(teks) {
  const li = document.createElement('li');
  li.classList.add('todo-item');

  const label = document.createElement('label');
  label.classList.add('todo-content');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.classList.add('todo-checkbox');

  const spanTeks = document.createElement('span');
  spanTeks.classList.add('todo-text');
  spanTeks.textContent = teks;

  const tombolHapus = document.createElement('button');
  tombolHapus.type = 'button';
  tombolHapus.classList.add('btn-hapus');
  tombolHapus.textContent = 'Hapus';

  // Tandai selesai / batal memakai classList.toggle
  checkbox.addEventListener('change', function () {
    li.classList.toggle('selesai', checkbox.checked);
    perbaruiTampilan();
  });

  // Hapus tugas memakai .remove()
  tombolHapus.addEventListener('click', function () {
    li.remove();
    perbaruiTampilan();
  });

  label.appendChild(checkbox);
  label.appendChild(spanTeks);
  li.appendChild(label);
  li.appendChild(tombolHapus);

  return li;
}

// Tangani submit form (klik tombol Tambah atau tekan Enter)
formTodo.addEventListener('submit', function (event) {
  event.preventDefault();

  const teksTugas = inputTugas.value.trim();

  if (teksTugas === '') {
    pesanError.textContent = 'Isi dulu tugasnya sebelum ditambahkan.';
    inputTugas.focus();
    return;
  }

  pesanError.textContent = '';

  const itemBaru = buatElemenTugas(teksTugas);
  daftarTugas.appendChild(itemBaru);

  inputTugas.value = '';
  inputTugas.focus();

  perbaruiTampilan();
});

inputTugas.addEventListener('input', function () {
  if (pesanError.textContent !== '') {
    pesanError.textContent = '';
  }
});

perbaruiTampilan();