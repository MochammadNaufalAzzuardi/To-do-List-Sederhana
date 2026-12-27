const formTodo = document.getElementById('form-todo');
const inputTugas = document.getElementById('input-tugas');
const daftarTugas = document.getElementById('daftar-tugas');
const pesanError = document.getElementById('pesan-error');
const infoJumlah = document.getElementById('info-jumlah');

// Bonus: memperbarui ringkasan jumlah tugas tersisa
function perbaruiRingkasan() {
  const semuaItem = daftarTugas.querySelectorAll('.todo-item');
  const itemSelesai = daftarTugas.querySelectorAll('.todo-item.selesai');
  const tersisa = semuaItem.length - itemSelesai.length;

  if (semuaItem.length === 0) {
    infoJumlah.textContent = 'Belum ada tugas.';
  } else if (tersisa === 0) {
    infoJumlah.textContent = `Semua tugas selesai (${semuaItem.length} tugas)!`;
  } else {
    infoJumlah.textContent = `${tersisa} tugas tersisa dari ${semuaItem.length} tugas`;
  }
}

// Membuat elemen <li> satu tugas menggunakan createElement & appendChild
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

  // Tandai selesai / batal selesai memakai classList.toggle
  checkbox.addEventListener('change', function () {
    li.classList.toggle('selesai', checkbox.checked);
    perbaruiRingkasan();
  });

  // Hapus tugas memakai .remove()
  tombolHapus.addEventListener('click', function () {
    li.remove();
    perbaruiRingkasan();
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

  // Cegah penambahan input kosong atau hanya spasi
  if (teksTugas === '') {
    pesanError.textContent = 'Tugas tidak boleh kosong.';
    inputTugas.focus();
    return;
  }

  pesanError.textContent = '';

  const itemBaru = buatElemenTugas(teksTugas);
  daftarTugas.appendChild(itemBaru);

  // Kosongkan input otomatis setelah berhasil ditambahkan
  inputTugas.value = '';
  inputTugas.focus();

  perbaruiRingkasan();
});

// Hilangkan pesan error begitu pengguna mulai mengetik
inputTugas.addEventListener('input', function () {
  if (pesanError.textContent !== '') {
    pesanError.textContent = '';
  }
});

perbaruiRingkasan();