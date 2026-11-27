# SIAKAD Sederhana — Dokumentasi Teknis & Panduan Tim (UTS PWAB)

Aplikasi **Sistem Informasi Akademik (SIAKAD)** sederhana berbasis web murni frontend menggunakan **HTML5, CSS3 + Bootstrap 5.3.3 (CDN), Bootstrap Icons 1.11.3 (CDN), dan JavaScript (Vanilla JS)**.

Dokumen ini disusun sebagai **panduan lengkap tim** sekaligus **referensi persiapan uji pemahaman** agar seluruh anggota kelompok memahami alur kerja, pemetaan variabel, validasi, event handler, serta tanggung jawab masing-masing file.

---

## Daftar Isi

1. [Cara Menjalankan Aplikasi](#1-cara-menjalankan-aplikasi)
2. [Struktur Folder & Peta File](#2-struktur-folder--peta-file)
3. [Pemetaan Skema Data & Variabel `localStorage`](#3-pemetaan-skema-data--variabel-localstorage)
4. [User Flow & Data Flow](#4-user-flow--data-flow)
5. [Desain Responsif & Styling (`css/style.css`)](#5-desain-responsif--styling-cssstylecss)
6. [Dokumentasi Komprehensif per File JavaScript](#6-dokumentasi-komprehensif-per-file-javascript)
7. [Dokumentasi Halaman HTML & Pemetaan ID Elemen](#7-dokumentasi-halaman-html--pemetaan-id-elemen)
8. [Matriks Validasi Data & Event Handler](#8-matriks-validasi-data--event-handler)
9. [Alur Kerja Tim (Git) & Pengumpulan (ZIP)](#9-alur-kerja-tim-git--pengumpulan-zip)

---

## 1. Cara Menjalankan Aplikasi

1. Pastikan terhubung ke internet (Bootstrap CSS/JS dan Bootstrap Icons dimuat melalui CDN `cdn.jsdelivr.net`).
2. Jalankan salah satu cara berikut dari dalam folder `siakad/`:
   - **VS Code Live Server**: Klik kanan `login.html` > **Open with Live Server**.
   - **Python HTTP Server**:
     ```bash
     python3 -m http.server 8085
     ```
     Lalu buka `http://localhost:8085/login.html`.
   - **Buka langsung**: Klik dua kali `login.html` atau `index.html` di browser (semua path asset & navigasi menggunakan relative path `../` dan `../../` sehingga tetap jalan di `file://`).

### Akun Demo Login
- **Admin bawaan**: `admin@kampus.ac.id` / `password123`
- **Akun dosen dari data awal**: email dosen manapun di `defaultLecturers` (contoh: `andi.pratama@kampus.ac.id`) dengan password `password123`.

### Cara Reset Data ke Kondisi Awal
1. Buka **DevTools** (`F12`) > tab **Application** > **Local Storage**.
2. Hapus key yang berawalan `siakad_` (atau jalankan `localStorage.clear()` di tab Console).
3. Refresh halaman — fungsi `inisialisasiData()` di `js/data.js` akan mengisi ulang semua data awal.

---

## 2. Struktur Folder & Peta File

Project terdiri dari **26 file kode** (15 file HTML, 1 file CSS, 8 file JS, plus `index.html` & `README.md`):

```text
siakad/
├── index.html                          # Pintu masuk: redirect otomatis sesuai status login
├── login.html                          # Form login tanpa sidebar
├── README.md                           # Dokumentasi lengkap tim
├── css/
│   └── style.css                       # Custom CSS layout, sidebar, mobile cards, table
├── js/
│   ├── data.js                         # Konstanta key, data seed awal, CRUD helper localStorage, pagination
│   ├── layout.js                       # Cek sesi login, tampilkan info user di topbar, logout
│   ├── login.js                        # Event toggle password & validasi submit login
│   ├── lecturers.js                    # Logika daftar, tambah, edit, hapus dosen
│   ├── programs.js                     # Logika daftar, tambah, edit, hapus program studi
│   ├── organizers.js                   # Logika pengaturan pejabat prodi (chief & secretary)
│   ├── courses.js                      # Logika daftar, tambah, edit, hapus mata kuliah
│   └── instructors.js                  # Logika pengaturan dosen pengampu mata kuliah
├── lecturers/
│   ├── index.html                      # Daftar Dosen (tabel desktop/tablet, kartu mobile)
│   ├── create.html                     # Form Tambah Dosen
│   └── update.html                     # Form Edit Dosen (?id=...)
├── programs/
│   ├── index.html                      # Daftar Program Studi
│   ├── create.html                     # Form Tambah Program Studi
│   ├── update.html                     # Form Edit Program Studi (?id=...)
│   └── organizers/
│       ├── index.html                  # Pengaturan Prodi & Riwayat Pejabat (?program_id=...)
│       ├── create.html                 # Form Atur Pejabat Prodi (?program_id=...)
│       └── update.html                 # Form Edit Pejabat Prodi (?id=...&program_id=...)
└── courses/
    ├── index.html                      # Daftar Mata Kuliah
    ├── create.html                     # Form Tambah Mata Kuliah
    ├── update.html                     # Form Edit Mata Kuliah (?id=...)
    └── instructors/
        ├── index.html                  # Pengaturan Mata Kuliah & Daftar Pengampu (?course_id=...)
        ├── create.html                 # Form Tambah Pengampu (?course_id=...)
        └── update.html                 # Form Edit Pengampu (?course_id=...&instructor_id=...&academic_year=...)
```

### Urutan Pemuatan `<script>` di Setiap Halaman HTML
Urutan script wajib konsisten karena saling bergantung secara global:
1. `bootstrap.bundle.min.js` (CDN) — komponen interaktif Bootstrap (`Collapse`, `Offcanvas`).
2. `js/data.js` — menyediakan konstanta `KEY_*`, seed data awal, dan helper `ambilData`/`simpanData`.
3. `js/layout.js` (kecuali `login.html` dan `index.html`) — menyediakan `cekSesiLogin()` dan `siapkanTombolKeluar()`.
4. File JS spesifik modul (`login.js`, `lecturers.js`, `programs.js`, `organizers.js`, `courses.js`, `instructors.js`).

---

## 3. Pemetaan Skema Data & Variabel `localStorage`

### A. Konstanta Key & Data Awal (`js/data.js`)

| Konstanta Key | Nilai Key di `localStorage` | Variabel Data Awal | Jumlah Seed | Deskripsi |
| :--- | :--- | :--- | :--- | :--- |
| `KEY_PROGRAMS` | `"siakad_study_programs"` | `defaultPrograms` | 5 | Daftar program studi (`id`, `name`) |
| `KEY_LECTURERS` | `"siakad_lecturers"` | `defaultLecturers` | 12 | Data dosen (`id`, `nuptk`, `nik`, `email`, `password`, `phone_no`, `homebase_id`) |
| `KEY_ORGANIZERS` | `"siakad_study_program_organizers"` | `defaultOrganizers` | 5 | Pejabat prodi (`id`, `study_program_id`, `lecturer_id`, `start_date`, `end_date`, `position`) |
| `KEY_COURSES` | `"siakad_courses"` | `defaultCourses` | 12 | Data mata kuliah (`id`, `code`, `name`, `study_program_id`, `semester`) |
| `KEY_INSTRUCTORS` | `"siakad_course_instructors"` | `defaultInstructors` | 5 | Pengampu mata kuliah (`course_id`, `instructor_id`, `academic_year`) |
| `KEY_USER_LOGIN` | `"siakad_logged_in_user"` | — | — | Menyimpan string email akun yang sedang login |

### B. Relasi Antar Tabel

```mermaid
erDiagram
    study_programs ||--o{ lecturers : "homebase_id"
    study_programs ||--o{ study_program_organizers : "study_program_id"
    lecturers ||--o{ study_program_organizers : "lecturer_id"
    study_programs ||--o{ courses : "study_program_id"
    courses ||--o{ course_instructors : "course_id"
    lecturers ||--o{ course_instructors : "instructor_id"
```

> **Catatan Relasi Tambahan**: Pada `study_program_organizers`, ditambahkan field `study_program_id` selain kolom ketentuan (`id`, `lecturer_id`, `start_date`, `end_date`, `position`) agar setiap prodi memiliki daftar pejabatnya sendiri saat tombol **Pengaturan** dibuka dari halaman `programs/index.html`.

---

## 4. User Flow & Data Flow

### A. Alur Pengguna (User Flow)

```mermaid
flowchart LR
    A[index.html] -->|Belum login| B[login.html]
    A -->|Sudah login| C[lecturers/index.html]
    B -->|Submit valid| C

    C -->|+ Tambah Dosen| C1[lecturers/create.html]
    C -->|Edit ?id=| C2[lecturers/update.html]

    C -->|Sidebar: Daftar Prodi| D[programs/index.html]
    D -->|+ Tambah Prodi| D1[programs/create.html]
    D -->|Edit ?id=| D2[programs/update.html]
    D -->|Pengaturan ?program_id=| E[programs/organizers/index.html]
    E -->|+ Atur Pejabat Prodi| E1[programs/organizers/create.html]
    E -->|Edit ?id=&program_id=| E2[programs/organizers/update.html]

    C -->|Sidebar: Daftar Mata Kuliah| F[courses/index.html]
    F -->|+ Tambah Mata Kuliah| F1[courses/create.html]
    F -->|Edit ?id=| F2[courses/update.html]
    F -->|Pengaturan ?course_id=| G[courses/instructors/index.html]
    G -->|+ Tambah Pengampu| G1[courses/instructors/create.html]
    G -->|Edit ?course_id=&instructor_id=| G2[courses/instructors/update.html]

    C -->|Keluar + confirm| B
```

### B. Alur Data (Data Flow CRUD di Browser)

1. **Inisialisasi**: Saat file `js/data.js` dimuat, `inisialisasiData()` memeriksa `localStorage.getItem(KEY_*)`. Jika kosong (`null`), array `default*` diserialisasi dengan `JSON.stringify(...)` lalu disimpan ke `localStorage`.
2. **Proteksi Halaman**: Setiap halaman selain `index.html` dan `login.html` memanggil `cekSesiLogin(...)` di awal eksekusi JS. Jika `KEY_USER_LOGIN` tidak ada, pengguna diarahkan paksa ke `login.html`.
3. **Read & Render**: Halaman `index.html` di tiap modul membaca array dari `localStorage` via `ambilData(KEY_*)`, menyaring array berdasarkan keyword search & dropdown filter, memotong array per halaman (`slice`), lalu merender dua tampilan sekaligus:
   - Baris tabel `<tr>` ke `#*TableBody` (tampil di `>= 768px`).
   - Kartu `.mobile-data-card` ke `#*MobileList` (tampil di `< 768px`).
4. **Create**: Form `create.html` mencegah submit bawaan (`event.preventDefault()`), memanggil fungsi `validasiForm*()`, membuat ID baru lewat `buatIdBaru(array)`, mendorong objek ke array dengan `.push(...)`, menyimpannya kembali via `simpanData(...)`, lalu redirect ke `index.html`.
5. **Update**: Halaman `update.html` membaca query string menggunakan `new URLSearchParams(window.location.search)`, mencari item target, mengisi field form otomatis (pre-fill), memvalidasi ulang saat submit, menimpa properti objek di array, menyimpan kembali via `simpanData(...)`, lalu redirect ke `index.html`.
6. **Delete**: Tombol `.btn-hapus` menampilkan dialog `confirm(...)`. Jika pengguna menekan OK, fungsi `hapus*(...)` membangun array baru tanpa item target, menyimpannya ke `localStorage`, dan merender ulang daftar di layar tanpa reload halaman.

---

## 5. Desain Responsif & Styling (`css/style.css`)

| Breakpoint | Perangkat | Perilaku Layout | Class Bootstrap / CSS yang Dipakai |
| :--- | :--- | :--- | :--- |
| `>= 992px` | Desktop / Laptop | Sidebar tetap di kiri (`260px`), konten utama di kanan, form 2 kolom, daftar berupa tabel | `.sidebar-desktop.d-none.d-lg-flex`, `.col-md-6`, `.d-none.d-md-block` |
| `768px – 991px` | Tablet | Sidebar tersembunyi (buka via tombol hamburger sebagai Offcanvas `280px`), konten penuh, form 2 kolom, tabel dalam `.table-responsive` | `.d-lg-none`, `.offcanvas-start`, `.table-responsive` |
| `< 768px` | Smartphone | Sidebar via Offcanvas, form menumpuk 1 kolom, tombol submit penuh & di atas tombol Batal, tabel berubah menjadi kartu bertumpuk | `.col-12`, `.flex-column-reverse.flex-md-row`, `.d-md-none`, `.mobile-data-card` |

### Daftar Class Custom di `css/style.css`
- `.d-flex > .flex-grow-1 { min-width: 0; }`: Mencegah container flexbox konten utama meluber keluar layar saat menampung tabel lebar; menjaga scroll horizontal tetap berada di dalam `.table-responsive`.
- `.offcanvas-start { --bs-offcanvas-width: 280px; }`: Memperkecil lebar drawer menu mobile dari default `400px` menjadi `280px` agar pas di viewport smartphone `390px`.
- `select.form-select` & `select.form-select::picker-icon { display: none; }`: Menghilangkan ikon panah native ganda pada `<select>` di Chromium modern agar hanya chevron Bootstrap yang tampil.
- `.sidebar-desktop`, `.logo-box`, `.sidebar-heading`, `.sidebar-menu-btn` (`.active`), `.sidebar-sublink` (`.active`, `.dot`): Styling sidebar kiri dan menu accordion.
- `.topbar`, `.user-avatar`: Header atas halaman dan lingkaran inisial akun user.
- `.badge-soft`, `.badge-soft-primary`: Pill badge untuk Homebase, Prodi, Jabatan, dan Tahun Akademik.
- `.radio-card` (`.selected`): Kotak pilihan radio button untuk jabatan Ketua (`chief`) dan Sekretaris (`secretary`).
- `.mobile-data-card`, `.mobile-data-row`, `.mobile-data-label`: Tampilan kartu bertumpuk pengganti tabel di layar smartphone.

---

## 6. Dokumentasi Komprehensif per File JavaScript

### `js/data.js`
Berisi konstanta key `localStorage`, seed data awal, dan helper global.

| Simbol / Fungsi | Parameter | Nilai Kembali | Kegunaan |
| :--- | :--- | :--- | :--- |
| `inisialisasiData()` | — | `void` | Dipanggil otomatis saat file dimuat; mengisi `localStorage` dari `default*` jika key belum ada. |
| `ambilData(kunci)` | `kunci` (`string`) | `Array` | Membaca & `JSON.parse()` data dari `localStorage`; mengembalikan `[]` jika kosong. |
| `simpanData(kunci, dataArray)` | `kunci` (`string`), `dataArray` (`Array`) | `void` | Menyimpan array ke `localStorage` menggunakan `JSON.stringify()`. |
| `buatIdBaru(dataArray)` | `dataArray` (`Array`) | `number` | Mencari `id` terbesar di array lalu mengembalikan `maxId + 1`. |
| `cariNamaProdi(programId)` | `programId` (`number\|string`) | `string` | Mengembalikan `name` prodi dari `KEY_PROGRAMS` atau `"-"` jika tidak ketemu. |
| `cariDosenById(lecturerId)` | `lecturerId` (`number\|string`) | `Object\|null` | Mencari objek dosen di `KEY_LECTURERS` berdasarkan `id`. |
| `cariMatkulById(courseId)` | `courseId` (`number\|string`) | `Object\|null` | Mencari objek mata kuliah di `KEY_COURSES` berdasarkan `id`. |
| `renderPagination(...)` | `containerId`, `infoId`, `totalData`, `halamanSekarang`, `perHalaman`, `callbackGantiHalaman` | `void` | Menghitung total halaman, memperbarui teks `"Menampilkan X-Y dari Z data"`, dan merender tombol `<`, nomor halaman, dan `>`. |

---

### `js/layout.js`
Mengelola otorisasi sesi dan aksi keluar.

| Simbol / Fungsi | Parameter | Kegunaan |
| :--- | :--- | :--- |
| `cekSesiLogin(pathKeLogin)` | `pathKeLogin` (`string`) | Mengecek `KEY_USER_LOGIN`. Jika kosong, redirect ke `pathKeLogin`. Jika ada, mengisi `#userEmailDisplay` dengan email user dan `#userAvatarDisplay` dengan huruf awal kapital. |
| `siapkanTombolKeluar(pathKeLogin)` | `pathKeLogin` (`string`) | Memasang event `click` pada semua elemen `.btn-logout` (sidebar desktop & offcanvas mobile). Menampilkan `confirm()`, menghapus `KEY_USER_LOGIN`, dan redirect ke `pathKeLogin`. |

---

### `js/login.js`
Dipakai khusus oleh `login.html`.
- **Auto-redirect awal**: Jika `KEY_USER_LOGIN` sudah terisi, langsung mengarahkan ke `lecturers/index.html`.
- **Variabel DOM**: `loginForm`, `emailInput`, `passwordInput`, `togglePassword`, `loginAlert`.
- **Event `change` pada `#togglePassword`**: Mengubah `passwordInput.type` antara `"text"` dan `"password"`.
- **Event `submit` pada `#loginForm`**:
  1. Memanggil `event.preventDefault()`.
  2. Menghapus `.is-invalid` dan menyembunyikan `#loginAlert`.
  3. Memvalidasi `emailVal` dengan regex `polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/` dan `passwordVal.length >= 8`.
  4. Mengecek akun admin (`admin@kampus.ac.id` / `password123`) atau mencocokkan terhadap array `KEY_LECTURERS`.
  5. Jika cocok, menyimpan `emailVal` ke `KEY_USER_LOGIN` dan pindah ke `lecturers/index.html`; jika gagal, menampilkan `#loginAlert`.

---

### `js/lecturers.js`
Dipakai oleh `lecturers/index.html`, `create.html`, dan `update.html`.
- **Pemanggilan awal**: `cekSesiLogin("../login.html")`, `siapkanTombolKeluar("../login.html")`.
- **Fungsi global modul**:
  - `isiDropdownProdi(selectId, labelDefault)`: Mengisi `<select>` dengan seluruh data `KEY_PROGRAMS`.
  - `validasiFormDosen(isEdit)`: Memvalidasi `#nuptk`, `#nik`, `#email`, `#password` (wajib saat `isEdit === false`, opsional saat `isEdit === true`), `#phone_no`, dan `#homebase_id`. Mengembalikan `boolean`.
- **Blok `index.html`** (aktif jika `#lecturersTableBody` ada):
  - Variabel state: `halamanSekarang = 1`, `perHalaman = 5`.
  - Fungsi: `tampilkanDaftarDosen()`, `hapusDosen(idTarget)`.
  - Event: `input` pada `#searchDosen` dan `change` pada `#filterHomebase` (keduanya mereset `halamanSekarang = 1`), `click` pada `.btn-hapus` (`confirm()`).
- **Blok `create.html`** (aktif jika `#createLecturerForm` ada):
  - Event `submit` memvalidasi form lalu menyimpan objek dosen baru dengan `id: buatIdBaru(daftarDosen)`.
- **Blok `update.html`** (aktif jika `#updateLecturerForm` ada):
  - Membaca `?id=` via `URLSearchParams`, mengisi `#subtitleEdit` dan semua input kecuali `#password` (dibiarkan kosong).
  - Saat `submit`, jika `#password` kosong maka password lama dipertahankan.

---

### `js/programs.js`
Dipakai oleh `programs/index.html`, `create.html`, dan `update.html`.
- **Pemanggilan awal**: `cekSesiLogin("../login.html")`, `siapkanTombolKeluar("../login.html")`.
- **Fungsi global modul**:
  - `validasiFormProdi()`: Mengecek `nameEl.value.trim().length` antara `3` hingga `100` karakter.
- **Blok `index.html`** (aktif jika `#programsTableBody` ada):
  - State: `halamanSekarang = 1`, `perHalaman = 5`.
  - Fungsi: `tampilkanDaftarProdi()`, `hapusProdi(idTarget)`.
  - Event: `input` pada `#searchProdi`, `click` pada `.btn-hapus`.
- **Blok `create.html`** (aktif jika `#createProgramForm` ada): Menambahkan objek `{ id, name }` ke `KEY_PROGRAMS`.
- **Blok `update.html`** (aktif jika `#updateProgramForm` ada): Membaca `?id=`, pre-fill `#name`, lalu menyimpan pembaruan nama prodi.

---

### `js/organizers.js`
Dipakai oleh `programs/organizers/index.html`, `create.html`, dan `update.html` (kedalaman 2 folder sehingga path ke login adalah `"../../login.html"`).
- **Fungsi global modul**:
  - `ambilProgramId()`: Membaca `?program_id=` dari URL; fallback ke `programs[0].id` (atau `1`).
  - `isiDropdownDosen(selectId)`: Mengisi dropdown dengan format `"<nuptk> — <email>"`.
  - `siapkanRadioCardJabatan()`: Memasang event `change` pada `input[name="position"]` untuk menambah/menghapus class `.selected` pada `.radio-card` pembungkusnya.
  - `validasiFormPejabat()`: Memvalidasi `#lecturer_id`, `input[name="position"]:checked` (error ditampilkan di `#positionError`), `#start_date`, dan `#end_date` (`endEl.value > startEl.value`, pesan di `#endDateError`).
- **Blok `index.html`** (aktif jika `#organizersTableBody` ada):
  - Memfilter `KEY_ORGANIZERS` berdasarkan `study_program_id === programId`.
  - Menghitung **Ketua Aktif** (`ketuaEmail`) dan **Sekretaris Aktif** (`sekEmail`) dari entri `chief` dan `secretary` dengan `end_date` paling akhir.
  - Merender tabel/kartu dengan badge `Ketua · chief` (`.badge-soft-primary`) dan `Sekretaris · secretary` (`.badge-soft`), serta `hapusPejabat(idTarget)`.
- **Blok `create.html` & `update.html`**:
  - Mengatur tautan tombol `#btnBatal` dan breadcrumb `#breadcrumbPengaturan` agar tetap membawa `?program_id=...`.
  - Pada `update.html`, membaca `?id=`, mengisi `#lecturer_id`, radio `position`, `#start_date`, dan `#end_date`.

---

### `js/courses.js`
Dipakai oleh `courses/index.html`, `create.html`, dan `update.html`.
- **Fungsi global modul**:
  - `isiDropdownProdiMatkul(selectId, labelDefault)`: Mengisi opsi program studi.
  - `isiDropdownSemester(selectId, labelDefault)`: Mengisi opsi `Semester 1` s/d `Semester 8` (`value` `1`–`8`).
  - `validasiFormMatkul()`: Memvalidasi `#code`, `#name`, `#study_program_id`, dan `#semester`.
- **Blok `index.html`** (aktif jika `#coursesTableBody` ada):
  - State: `halamanSekarang = 1`, `perHalaman = 5`.
  - Fungsi: `tampilkanDaftarMatkul()`, `hapusMatkul(idTarget)`.
  - Event: `input` pada `#searchMatkul`, `change` pada `#filterProdi` dan `#filterSemester`.
- **Blok `create.html` & `update.html`**: Simpan baru / edit mata kuliah berdasarkan `?id=`.

---

### `js/instructors.js`
Dipakai oleh `courses/instructors/index.html`, `create.html`, dan `update.html` (kedalaman 2 folder, path ke login `"../../login.html"`).
- **Fungsi global modul**:
  - `ambilCourseId()`: Membaca `?course_id=` dari URL; fallback ke course `id === 3` (`IF204`) atau course pertama yang tersedia.
  - `isiDropdownDosenPengampu(selectId)`: Mengisi dropdown dengan format `"<nuptk> — <email>"`.
  - `validasiFormPengampu()`: Memvalidasi `#instructor_id` dan `#academic_year`.
- **Blok `index.html`** (aktif jika `#instructorsTableBody` ada):
  - Menampilkan kartu info mata kuliah (`#infoCourseCode`, `#infoCourseName`, `#infoCourseProdi`, `#infoCourseSemester`).
  - `isiFilterTahunAkademik()`: Mengisi dropdown `#filterTahunAkademik` secara dinamis dari tahun akademik yang dimiliki mata kuliah terkait (diurutkan terbaru dulu).
  - `tampilkanDaftarPengampu()`: Memfilter `KEY_INSTRUCTORS` berdasarkan `course_id` dan `#filterTahunAkademik`.
  - `hapusPengampu(cId, iId, tahun)`: Menghapus item berdasarkan kombinasi `course_id`, `instructor_id`, dan `academic_year`.
- **Blok `create.html` & `update.html`**:
  - Mengisi input readonly `#course_id_display` dengan format `"<code> — <name>"`.
  - Pada `update.html`, membaca `?course_id=`, `?instructor_id=`, dan opsional `?academic_year=` untuk mencari `indexTerpilih` dalam array `KEY_INSTRUCTORS` lalu memperbarui item pada indeks tersebut.

---

## 7. Dokumentasi Halaman HTML & Pemetaan ID Elemen

| Halaman | Elemen / ID Penting | Catatan Khusus |
| :--- | :--- | :--- |
| `index.html` | — | Hanya redirect ke `login.html` atau `lecturers/index.html`. |
| `login.html` | `#loginForm`, `#loginAlert`, `#email`, `#password`, `#togglePassword` | Layout tanpa sidebar (`.container .row .justify-content-center .col-md-6 .col-lg-4`). |
| `lecturers/index.html` | `#searchDosen`, `#filterHomebase`, `#lecturersTableBody`, `#lecturersMobileList`, `#paginationInfo`, `#paginationControls` | Kolom `password` tidak pernah ditampilkan di tabel maupun kartu mobile. |
| `lecturers/create.html` | `#createLecturerForm`, `#nuptk`, `#nik`, `#email`, `#password`, `#phone_no`, `#homebase_id` | Grid 2 kolom di desktop/tablet (`.col-12.col-md-6`). |
| `lecturers/update.html` | `#updateLecturerForm`, `#subtitleEdit`, `#nuptk`, `#nik`, `#email`, `#password`, `#phone_no`, `#homebase_id` | Password berlabel **Password Baru** (opsional). |
| `programs/index.html` | `#searchProdi`, `#programsTableBody`, `#programsMobileList`, `#paginationInfo`, `#paginationControls` | Tombol **Pengaturan** mengarah ke `organizers/index.html?program_id=<id>`. |
| `programs/create.html` | `#createProgramForm`, `#name` | Form 1 field (`name`). |
| `programs/update.html` | `#updateProgramForm`, `#subtitleEdit`, `#name` | Pre-fill field `name` dari `?id=`. |
| `programs/organizers/index.html` | `#btnTambahPejabat`, `#infoProdiName`, `#infoKetuaAktif`, `#infoSekretarisAktif`, `#organizersTableBody`, `#organizersMobileList` | Menampilkan Ketua & Sekretaris aktif di atas riwayat pejabat. |
| `programs/organizers/create.html` | `#createOrganizerForm`, `#subtitleProdi`, `#lecturer_id`, `input[name="position"]`, `#positionError`, `#start_date`, `#end_date`, `#endDateError`, `#btnBatal` | Menggunakan radio card untuk memilih `chief` / `secretary`. |
| `programs/organizers/update.html` | `#updateOrganizerForm`, `#subtitleProdi`, `#lecturer_id`, `input[name="position"]`, `#positionError`, `#start_date`, `#end_date`, `#endDateError`, `#btnBatal` | Nilai semua field terisi otomatis dari `?id=`. |
| `courses/index.html` | `#searchMatkul`, `#filterProdi`, `#filterSemester`, `#coursesTableBody`, `#coursesMobileList`, `#paginationInfo`, `#paginationControls` | Tombol **Pengaturan** mengarah ke `instructors/index.html?course_id=<id>`. |
| `courses/create.html` | `#createCourseForm`, `#code`, `#name`, `#study_program_id`, `#semester` | Dropdown semester otomatis berisi 1–8. |
| `courses/update.html` | `#updateCourseForm`, `#subtitleEdit`, `#code`, `#name`, `#study_program_id`, `#semester` | Pre-fill seluruh field dari `?id=`. |
| `courses/instructors/index.html` | `#btnTambahPengampu`, `#infoCourseCode`, `#infoCourseName`, `#infoCourseProdi`, `#infoCourseSemester`, `#filterTahunAkademik`, `#instructorsTableBody`, `#instructorsMobileList` | Filter tahun akademik dinamis berdasarkan data pengampu matkul tersebut. |
| `courses/instructors/create.html` | `#createInstructorForm`, `#subtitleMatkul`, `#course_id_display`, `#instructor_id`, `#academic_year`, `#btnBatal` | Field `#course_id_display` bertipe `readonly`. |
| `courses/instructors/update.html` | `#updateInstructorForm`, `#subtitleMatkul`, `#course_id_display`, `#instructor_id`, `#academic_year`, `#btnBatal` | Mendukung `?course_id=...&instructor_id=...` (plus `&academic_year=...`). |

*(Semua halaman selain `index.html` dan `login.html` juga memiliki `#sidebarMobile`, `#userEmailDisplay`, `#userAvatarDisplay`, dan tombol `.btn-logout`.)*

---

## 8. Matriks Validasi Data & Event Handler

Seluruh form memakai atribut `novalidate` agar validasi bawaan browser tidak menimpa UI Bootstrap, lalu ditangani di JavaScript dengan `event.preventDefault()` serta class `.is-invalid` + `.invalid-feedback`.

| Modul | Field | Aturan Validasi di JavaScript |
| :--- | :--- | :--- |
| **Login** | `email` | Wajib diisi dan cocok regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` |
| **Login** | `password` | Wajib diisi dan panjang `>= 8` karakter |
| **Dosen** | `nuptk` | Wajib tepat 16 digit angka (`/^\d{16}$/`) |
| **Dosen** | `nik` | Wajib tepat 16 digit angka (`/^\d{16}$/`) |
| **Dosen** | `email` | Wajib format email valid (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) |
| **Dosen** | `password` | **Create**: wajib `>= 8` karakter, harus ada huruf (`/[A-Za-z]/`) & angka (`/[0-9]/`). **Update**: boleh kosong; jika diisi, wajib memenuhi aturan yang sama |
| **Dosen** | `phone_no` | Wajib 10–13 digit angka diawali `08` (`/^08\d{8,11}$/`) |
| **Dosen** | `homebase_id` | Wajib memilih salah satu program studi (`value !== ""`) |
| **Prodi** | `name` | Wajib diisi, panjang setelah `.trim()` antara `3`–`100` karakter (tidak boleh hanya spasi) |
| **Pejabat Prodi** | `lecturer_id` | Wajib memilih dosen dari daftar (`value !== ""`) |
| **Pejabat Prodi** | `position` | Wajib memilih salah satu radio `chief` atau `secretary` |
| **Pejabat Prodi** | `start_date` | Wajib diisi tanggal valid (`value !== ""`) |
| **Pejabat Prodi** | `end_date` | Wajib diisi dan harus setelah tanggal mulai (`endEl.value > startEl.value`) |
| **Mata Kuliah** | `code` | Wajib 5–8 karakter huruf kapital & angka (`/^[A-Z0-9]{5,8}$/`) |
| **Mata Kuliah** | `name` | Wajib minimal 3 karakter setelah `.trim()` |
| **Mata Kuliah** | `study_program_id` | Wajib memilih salah satu program studi (`value !== ""`) |
| **Mata Kuliah** | `semester` | Wajib bilangan bulat `1`–`8` (`Number.isInteger(semNum) && semNum >= 1 && semNum <= 8`) |
| **Pengampu** | `instructor_id` | Wajib memilih dosen dari daftar (`value !== ""`) |
| **Pengampu** | `academic_year` | Wajib format `YYYY/YYYY` (`/^\d{4}\/\d{4}$/`) dan tahun kedua sama dengan tahun pertama + 1 (`tahun2 === tahun1 + 1`) |

---

## 9. Alur Kerja Tim (Git) & Pengumpulan (ZIP)

### Kolaborasi Tim via Git

```bash
# 1. Ambil update terbaru sebelum mulai mengedit
git pull origin main

# 2. Cek file yang berubah
git status

# 3. Simpan perubahan ke commit dan upload ke GitHub
git add .
git commit -m "feat: deskripsi singkat perubahan"
git push origin main
```

### Pengumpulan Tugas ke Classroom (Maksimal 11.30 WIB)
Kompres folder `siakad/` menjadi file `.zip` tanpa menyertakan folder `.git/`:

```bash
zip -r kelompok-siakad.zip siakad -x "siakad/.git/*"
```
