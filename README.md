# SIAKAD Sederhana — UTS Praktikum PWAB

Aplikasi **Sistem Informasi Akademik (SIAKAD)** sederhana yang dibuat menggunakan **HTML5, CSS3 + Bootstrap 5 (CDN), dan JavaScript (Vanilla JS)** dengan desain responsif untuk desktop, tablet, dan smartphone.

---

## Cara Menjalankan Aplikasi

1. Clone atau buka folder project `siakad/`.
2. Jalankan menggunakan salah satu cara berikut:
   - **VS Code Live Server**: Klik kanan `login.html` lalu pilih **Open with Live Server**.
   - **Python HTTP Server**:
     ```bash
     python3 -m http.server 8085
     ```
     Lalu buka `http://localhost:8085/login.html` di browser.
   - Atau buka langsung file `login.html` di browser (pastikan ada koneksi internet karena Bootstrap 5 & Bootstrap Icons dimuat lewat CDN).

### Akun Demo Login
- **Email**: `admin@kampus.ac.id`
- **Password**: `password123`
- Bisa juga login menggunakan email dosen mana saja yang ada di data awal `js/data.js` (password default: `password123`).

### Reset Data Awal
Semua data disimpan sementara di `localStorage` browser. Jika ingin mengembalikan data ke kondisi awal setelah mencoba tambah/edit/hapus:
1. Buka **DevTools** (`F12`) > tab **Application** > **Local Storage**.
2. Hapus key yang diawali `siakad_`, lalu refresh halaman.

---

## Struktur Folder & File

```text
siakad/
├── index.html                  # Redirect otomatis ke login.html atau lecturers/index.html
├── login.html                  # Halaman login (tanpa sidebar)
├── css/
│   └── style.css               # Styling tambahan (sidebar desktop, offcanvas, mobile cards)
├── js/
│   ├── data.js                 # Data awal (dummy) & helper localStorage + pagination
│   ├── layout.js               # Cek sesi login, tampilkan email di topbar, tombol Keluar
│   ├── login.js                # Validasi form login & toggle tampilkan password
│   ├── lecturers.js            # CRUD, search, filter, validasi Manajemen Dosen
│   ├── programs.js             # CRUD, search, validasi Manajemen Program Studi
│   ├── organizers.js           # Pengaturan pejabat prodi (Ketua & Sekretaris)
│   ├── courses.js              # CRUD, search, filter Manajemen Mata Kuliah
│   └── instructors.js          # Pengaturan dosen pengampu mata kuliah
├── lecturers/
│   ├── index.html              # Daftar Dosen
│   ├── create.html             # Tambah Dosen
│   └── update.html             # Edit Dosen (?id=...)
├── programs/
│   ├── index.html              # Daftar Program Studi
│   ├── create.html             # Tambah Prodi
│   ├── update.html             # Edit Prodi (?id=...)
│   └── organizers/
│       ├── index.html          # Pengaturan Prodi & Riwayat Pejabat
│       ├── create.html         # Atur Pejabat Prodi
│       └── update.html         # Edit Pejabat Prodi (?id=...)
└── courses/
    ├── index.html              # Daftar Mata Kuliah
    ├── create.html             # Tambah Mata Kuliah
    ├── update.html             # Edit Mata Kuliah (?id=...)
    └── instructors/
        ├── index.html          # Pengaturan Mata Kuliah & Daftar Pengampu
        ├── create.html         # Tambah Pengampu Mata Kuliah
        └── update.html         # Edit Pengampu (?course_id=...&instructor_id=...)
```

---

## Panduan Singkat untuk Persiapan Uji Pemahaman Tim

1. **Tampilan Responsif (Desktop, Tablet, Smartphone)**:
   - **Grid Bootstrap**: Form memakai `col-12 col-md-6` agar di HP otomatis menumpuk 1 kolom dan di tablet/desktop menjadi 2 kolom.
   - **Sidebar vs Offcanvas**: Sidebar tetap tampil di layar `>= 992px` (`d-none d-lg-flex`). Pada tablet & HP (`< 992px`), muncul tombol hamburger (`d-lg-none`) yang membuka menu geser **Offcanvas** (`.offcanvas-start`).
   - **Tabel vs Kartu Mobile**: Data tabel memakai `d-none d-md-block` (tampil di tablet & desktop), sedangkan di smartphone (`d-md-none`) data ditampilkan sebagai kartu bertumpuk agar tidak sempit.

2. **Validasi JavaScript pada Form**:
   - Semua form memakai `event.preventDefault()` saat event `submit` agar halaman tidak reload jika masih ada input yang salah.
   - Validasi mengecek panjang karakter, format regex (seperti 16 digit angka untuk NUPTK/NIK, nomor HP `08...`, kode mata kuliah huruf kapital + angka 5–8 karakter, format tahun akademik `YYYY/YYYY`), dan perbandingan tanggal (`end_date > start_date`).
   - Jika tidak valid, input diberi class Bootstrap `.is-invalid` sehingga pesan error `.invalid-feedback` tampil di bawahnya.

3. **Penyimpanan Data Sementara (`localStorage`)**:
   - Di `js/data.js`, fungsi `inisialisasiData()` mengisi data awal ke `localStorage` jika masih kosong.
   - Data dibaca dengan `JSON.parse(localStorage.getItem(...))` dan disimpan kembali dengan `localStorage.setItem(..., JSON.stringify(...))`.

4. **Mengambil Data di Halaman Edit (`update.html`)**:
   - Halaman edit membaca parameter URL menggunakan `new URLSearchParams(window.location.search)` (contoh: `update.html?id=1`), lalu mencari data yang cocok dan mengisi nilai field secara otomatis.

5. **Konfirmasi Hapus & Keamanan Dasar**:
   - Tombol **Hapus** memanggil `confirm(...)` sebelum menghapus data dari `localStorage`.
   - Kolom `password` dosen tidak pernah ditampilkan pada tabel maupun kartu daftar dosen.

---

## Alur Kerja Tim (Git)

```bash
# 1. Ambil update terbaru sebelum mulai kerja
git pull origin main

# 2. Setelah edit file, cek perubahan
git status

# 3. Simpan dan upload perubahan
git add .
git commit -m "deskripsi singkat perubahan"
git push origin main
```

---

## Cara Kompres (ZIP) untuk Pengumpulan

Pastikan folder `.git` tidak ikut terkompres jika tidak diperlukan, atau kompres isi project dari folder induk:

```bash
zip -r kelompok-siakad.zip siakad -x "siakad/.git/*"
```
