# SIAKAD Sederhana — Dokumentasi Teknis & Panduan Tim (UTS PWAB)

Aplikasi **Sistem Informasi Akademik (SIAKAD)** sederhana berbasis web murni frontend menggunakan **HTML5, CSS3 + Bootstrap 5.3.3 (CDN), Bootstrap Icons 1.11.3 (CDN), dan JavaScript (Vanilla JS)** dengan arsitektur **KISS (*Keep It Simple & Small*)**.

Dokumen ini disusun sebagai **panduan lengkap tim** sekaligus **referensi persiapan uji pemahaman** agar seluruh anggota kelompok memahami struktur file, pemetaan variabel, fungsi reusable, class CSS & Bootstrap, validasi data, serta alur pengguna.

---

## Daftar Isi

1. [Cara Menjalankan Aplikasi](#1-cara-menjalankan-aplikasi)
2. [Struktur Folder & Peta File](#2-struktur-folder--peta-file)
3. [Pemetaan Skema Data & Variabel `localStorage`](#3-pemetaan-skema-data--variabel-localstorage)
4. [User Flow & Data Flow](#4-user-flow--data-flow)
5. [Desain Responsif & Dokumentasi Lengkap CSS + Bootstrap](#5-desain-responsif--dokumentasi-lengkap-css--bootstrap)
6. [Dokumentasi Komprehensif `js/data.js` & `js/app.js`](#6-dokumentasi-komprehensif-jsdatajs--jsappjs)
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
   - **Buka langsung**: Klik dua kali `login.html` atau `index.html` di browser (seluruh path menggunakan relative path `..` dan `../..` sehingga tetap jalan di `file://`).

### Akun Demo Login
- **Admin bawaan**: `admin@kampus.ac.id` / `password123`
- **Akun dosen dari data awal**: email dosen manapun di `defaultLecturers` (contoh: `andi.pratama@kampus.ac.id`) dengan password `password123`.

### Cara Reset Data Awal
Semua data disimpan sementara di `localStorage` browser. Jika ingin mengembalikan data ke kondisi awal setelah mencoba tambah/edit/hapus:
1. Buka **DevTools** (`F12`) > tab **Application** > **Local Storage**.
2. Hapus key yang berawalan `siakad_`, lalu refresh halaman — fungsi `inisialisasiData()` di `js/data.js` akan mengisi ulang semua data awal.

---

## 2. Struktur Folder & Peta File

Project disederhanakan menjadi **17 file HTML, 1 file CSS, dan 2 file JS** (`data.js` + `app.js`):

```text
siakad/
├── index.html                          # Pintu masuk: redirect otomatis sesuai status login
├── login.html                          # Form login tanpa sidebar
├── README.md                           # Dokumentasi lengkap tim
├── css/
│   └── style.css                       # Custom CSS ringan (sidebar, topbar, tabel, radio-card)
├── js/
│   ├── data.js                         # Konstanta key, data seed awal, dan helper localStorage
│   └── app.js                          # Fungsi reusable KISS, layout sidebar/topbar, login, dan seluruh modul CRUD
├── lecturers/
│   ├── index.html                      # Daftar Dosen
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
        └── update.html                 # Form Edit Pengampu (?course_id=...&instructor_id=...)
```

### Urutan Pemuatan `<script>` di Setiap Halaman HTML
Urutan script wajib selalu sama:
1. `bootstrap.bundle.min.js` (CDN) — komponen interaktif Bootstrap (`Collapse`, `Offcanvas`).
2. `js/data.js` — menyediakan konstanta `KEY_*`, data seed awal, serta helper `ambilData()` dan `simpanData()`.
3. `js/app.js` — otomatis merender sidebar & topbar (kecuali `login.html`) dan menjalankan logika halaman aktif.

---

## 3. Pemetaan Skema Data & Variabel `localStorage`

### A. Konstanta Key & Data Awal (`js/data.js`)

| Konstanta Key | Nilai Key di `localStorage` | Variabel Data Awal | Jumlah Seed | Struktur Field |
| :--- | :--- | :--- | :--- | :--- |
| `KEY_PROGRAMS` | `"siakad_study_programs"` | `defaultPrograms` | 5 | `id`, `name` |
| `KEY_LECTURERS` | `"siakad_lecturers"` | `defaultLecturers` | 5 | `id`, `nuptk`, `nik`, `email`, `password`, `phone_no`, `homebase_id` |
| `KEY_ORGANIZERS` | `"siakad_study_program_organizers"` | `defaultOrganizers` | 5 | `id`, `study_program_id`, `lecturer_id`, `start_date`, `end_date`, `position` |
| `KEY_COURSES` | `"siakad_courses"` | `defaultCourses` | 5 | `id`, `code`, `name`, `study_program_id`, `semester` |
| `KEY_INSTRUCTORS` | `"siakad_course_instructors"` | `defaultInstructors` | 5 | `course_id`, `instructor_id`, `academic_year` |
| `KEY_USER_LOGIN` | `"siakad_logged_in_user"` | — | — | String email akun yang sedang login |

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

> **Catatan Relasi Tambahan**: Pada `study_program_organizers`, ditambahkan field `study_program_id` selain kolom ketentuan (`id`, `lecturer_id`, `start_date`, `end_date`, `position`) agar setiap prodi memiliki daftar pejabatnya sendiri saat tombol **Pengaturan** dibuka dari `programs/index.html`.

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

1. **Inisialisasi**: Saat `js/data.js` dimuat, `inisialisasiData()` memeriksa `localStorage.getItem(KEY_*)`. Jika belum ada (`null`), array `default*` disimpan ke `localStorage` dengan `JSON.stringify(...)`.
2. **Layout & Proteksi Halaman**: Saat `js/app.js` dimuat di halaman yang memiliki `#sidebarContainer` & `#topbarContainer`, `siapkanLayout()` mengecek `KEY_USER_LOGIN`. Jika kosong, user diarahkan paksa ke `login.html`. Jika ada, sidebar desktop, offcanvas mobile, dan topbar otomatis di-render berdasarkan atribut `data-menu`, `data-sub`, `data-breadcrumb`, dan `data-root` di `<body>`.
3. **Read & Render**: Halaman `index.html` membaca array dari `localStorage` via `ambilData(KEY_*)`, menyaring data sesuai input search & dropdown filter, lalu mengisi baris `<tr>` ke `<tbody>` di dalam `.table-responsive`.
4. **Create**: Form `create.html` memanggil `event.preventDefault()`, memvalidasi tiap input dengan helper `cekField()`, membuat ID baru lewat `buatIdBaru()`, menambahkan item ke array dengan `.push(...)`, menyimpannya lewat `simpanData(...)`, lalu kembali ke `index.html`.
5. **Update**: Halaman `update.html` mengambil parameter URL lewat `ambilParam(...)`, mengisi nilai input otomatis (pre-fill), memvalidasi ulang saat submit, memperbarui item di array, menyimpan kembali, lalu redirect ke `index.html`.
6. **Delete**: Tombol `Hapus` memanggil `hapusById(...)` (atau `hapusPengampu(...)` pada tabel relasi tanpa `id`) yang menampilkan `confirm(...)`, menghapus item, menyimpan ke `localStorage`, dan merender ulang tabel.

---

## 5. Desain Responsif & Dokumentasi Lengkap CSS + Bootstrap

### A. Strategi Pemilihan CSS (Kenapa Bootstrap 5 + 1 File `css/style.css`?)

| Pilihan yang Dipakai | Alternatif yang Tidak Dipilih | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Bootstrap 5.3.3 via CDN** | Menulis seluruh grid, tombol, form validasi, dan offcanvas dari nol (*pure CSS*) | Sesuai ketentuan UTS (*HTML, CSS/Bootstrap, JS*). Bootstrap mempercepat pembuatan layout responsif dan validasi `.is-invalid` tanpa ratusan baris media query manual. |
| **Bootstrap CDN** | Tailwind CSS / SCSS / Vite | Tidak memerlukan proses *build* (`npm run build`), cocok untuk pemula, dan file HTML langsung jalan di browser. |
| **1 file `css/style.css` tipis** | Menaruh `<style>` di setiap file HTML | Menghindari duplikasi style di 17 file HTML dan menjaga kode tetap bersih (~180 baris). |
| **Sidebar di-render via `app.js`** | Mengulang ~100 baris HTML sidebar desktop & offcanvas di 15 file HTML | File HTML tiap halaman menjadi sangat pendek (~60–85 baris) sehingga tim bisa langsung fokus ke isi form dan tabelnya. |

---

### B. Strategi Responsif per Ukuran Layar

| Breakpoint | Perangkat | Perilaku Layout | Class Bootstrap / CSS yang Dipakai | Kenapa Bukan Alternatif Lain? |
| :--- | :--- | :--- | :--- | :--- |
| `>= 992px` | Desktop / Laptop | Sidebar tetap di kiri (`240px`), konten utama di kanan, form 2 kolom, tabel muat penuh | `.sidebar-desktop.d-none.d-lg-flex`, `.col-md-6`, `.table-responsive` | Lebar `240px` memberi ruang cukup agar tabel dosen 7 kolom tetap muat utuh di layar laptop `1280px` tanpa scroll horizontal. |
| `768px – 991px` | Tablet | Sidebar disembunyikan (buka via tombol hamburger sebagai Offcanvas `280px`), konten penuh, form 2 kolom, tabel bisa di-scroll di dalam `.table-responsive` | `.d-lg-none`, `.offcanvas-start`, `.table-responsive` | Layar tablet portrait tidak sesak oleh sidebar `240px`. |
| `< 768px` | Smartphone | Sidebar via Offcanvas `280px`, form 1 kolom, tombol *Simpan* di atas *Batal* lebar penuh, tabel tetap rapi lewat `.table-responsive` | `.col-12`, `.flex-column-reverse.flex-md-row`, `.table-responsive` | Memakai `.table-responsive` (sesuai keterangan wireframe: *`.table-responsive` pada layar kecil*) menghindari duplikasi HTML/JS pembuatan kartu mobile di setiap halaman. |

> **Penjelasan `flex-column-reverse flex-md-row` pada tombol Form**:
> Di HTML, tombol **Batal** ditulis sebelum **Simpan** agar di desktop (`flex-md-row`) posisi **Batal** di kiri dan **Simpan** di kanan. Saat di layar HP (`flex-column-reverse`), urutannya otomatis terbalik sehingga tombol utama **Simpan** berada paling atas dan mudah dijangkau jempol, tanpa menduplikasi tag `<button>`.

---

### C. Penjelasan Detail Setiap Selector di `css/style.css`

1. **`body`**: Mengatur latar `#f8fafc` (abu-abu lembut agar `.card` & sidebar putih tampak kontras) dan teks `#1e293b` (lebih nyaman di mata dibanding `#000000` pekat).
2. **`.d-flex > .flex-grow-1 { min-width: 0; }`**: Mengizinkan area konten utama di Flexbox menyusut mengikuti lebar layar. Tanpa `min-width: 0`, flex item punya `min-width: auto` yang membuat tabel lebar memaksa seluruh halaman melebar keluar layar. Tidak memakai `body { overflow-x: hidden; }` karena itu hanya memotong tampilan tanpa membiarkan `.table-responsive` melakukan scroll internal.
3. **`.offcanvas-start { --bs-offcanvas-width: 280px; }`**: Memperkecil lebar panel drawer mobile dari bawaan Bootstrap (`400px`) menjadi `280px` agar tidak meluber di smartphone lebar `390px`. Mengubah CSS variable resmi Bootstrap lebih bersih daripada `width: 280px !important`.
4. **`select.form-select` & `select.form-select::picker-icon { display: none; }`**: Menyembunyikan ikon panah native ganda (`▼`) pada `<select>` di Chromium modern agar hanya chevron bawaan Bootstrap yang tampil, tanpa perlu library dropdown JS tambahan.
5. **`.sidebar-desktop`**: Sidebar kiri di desktop (`width: 240px`, `min-height: 100vh`, `flex-shrink: 0` agar tidak mengecil saat konten padat, dan garis kanan `#e2e8f0`). Memakai Flexbox (`d-flex`) lebih mudah dirawat dibanding `position: fixed` + `margin-left` manual.
6. **`.logo-box`**: Kotak logo SIAKAD `40px x 40px` (`border-radius: 10px`, latar `#eef4ff`, ikon biru `#0d6efd`, flex center) memakai Bootstrap Icons tanpa perlu file gambar eksternal.
7. **`.sidebar-heading`**: Label kategori kecil uppercase (`MENU UTAMA`, `AKUN`, dan judul kolom info card) dengan `font-size: 0.72rem` dan `letter-spacing: 0.06em`.
8. **`.sidebar-menu-btn` (`.active`, `:hover`)**: Tombol accordion grup menu sidebar dengan `justify-content: space-between` dan `gap: 0.5rem` agar teks tidak menempel dengan ikon panah. Memakai class custom lebih simpel daripada menimpa `.nav-pills` Bootstrap.
9. **`.sidebar-sublink` (`.active`, `:hover`, `.dot`)**: Link submenu dengan indentasi `padding-left: 2.1rem` dan titik indikator `.dot` (`6px x 6px`) berwarna biru untuk menandai halaman aktif.
10. **`.topbar`**: Header atas konten dengan `min-height: 64px` (fleksibel jika konten membungkus di layar sempit, bukan `height` kaku) dan `border-bottom`.
11. **`.user-avatar`**: Lingkaran `36px x 36px` (`border-radius: 50%`) berisi inisial huruf pertama email akun login.
12. **`.badge-soft` & `.badge-soft-primary`**: Pill badge warna pastel untuk Homebase, Prodi, Jabatan, dan Tahun Akademik. Dipilih sebagai pengganti `.bg-primary`/`.bg-secondary` solid agar tampilan tabel tetap ringan dan sesuai wireframe.
13. **`.radio-card` & `.radio-card.selected`**: Kotak pilihan radio jabatan Ketua/Sekretaris. Menggunakan class `.selected` yang diatur JS (`siapkanRadioJabatan`) daripada selector CSS `:has()` agar kompatibel di lebih banyak versi browser dan mudah dijelaskan pemula.
14. **`.table th` & `.table td`**: Header tabel uppercase kecil (`0.72rem`) dengan `white-space: nowrap` agar judul kolom tidak patah 2 baris, serta sel tabel `0.82rem` dengan padding `0.5rem 0.45rem` dan `vertical-align: middle` agar 7 kolom tabel dosen muat rapi di layar `1280px`.

---

### D. Dokumentasi Lengkap Class Bootstrap 5 di `index.html` Setiap Folder (& Halaman Lainnya)

#### 1. Cara Membaca Kode Jarak Bootstrap 5 (Spacing Scale `0`–`5`)
Rumus class spacing Bootstrap: `{properti}{sisi}-{ukuran}`
- **Properti**: `m` = `margin`, `p` = `padding`.
- **Sisi**: `t` = top, `b` = bottom, `s` = start (kiri), `e` = end (kanan), `x` = kiri & kanan, `y` = atas & bawah, kosong = semua sisi.
- **Skala bawaan**: `0` (`0`), `1` (`4px`), `2` (`8px`), `3` (`16px`), `4` (`24px`), `5` (`48px`), `auto` (isi sisa ruang).
- **Catatan**: Bootstrap 5 bawaan **hanya sampai skala `5`** (tidak ada `mb-8` di Bootstrap 5; itu adanya di Tailwind CSS).

#### 2. Peta Class Bootstrap per Kategori (Fungsi & Kenapa Tidak Pakai Alternatifnya)

| Kategori | Class yang Dipakai | Fungsi & Kenapa Tidak Pakai Alternatifnya |
| :--- | :--- | :--- |
| **Margin** | `mb-0`, `mb-1`, `mb-2`, `mb-3`, `mb-4`, `mt-1`, `mt-auto`, `me-1`, `me-2`, `mx-auto`, `my-4` | `mb-0` menghilangkan margin bawah bawaan `<p>`/`<ul>`; `mb-1..4` memberi jarak vertikal konsisten; `mt-auto` mendorong tombol *Keluar* ke dasar sidebar flex tanpa `position: absolute`; `me-*` menggantikan `mr-*` (Bootstrap 4) untuk jarak antar tombol/ikon; `mx-auto` menengahkan logo login. |
| **Padding** | `p-3`, `p-4`, `p-md-4`, `p-lg-4`, `px-1`, `px-3`, `px-4`, `px-lg-4`, `py-2`, `py-4`, `pb-3`, `pt-3` | `p-3 p-md-4` dan `p-3 p-lg-4` membuat padding kecil (`16px`) di HP agar tabel/form lega, lalu lebih luas (`24px`) di tablet/desktop dibanding memakai `p-4` tetap di semua layar. |
| **Gutter vs Gap** | `g-2`, `g-3` (di `.row`) vs `gap-2`, `gap-3` (di `.d-flex`) | Grid `.row` memakai margin negatif sehingga jarak antar `.col-*` wajib pakai `g-*`, sedangkan Flexbox memakai `gap-*`. Memakai margin manual di `.col-*` bisa merusak hitungan 12 kolom. |
| **Flexbox** | `d-flex`, `flex-column`, `flex-grow-1`, `flex-md-row`, `flex-column-reverse`, `align-items-center`, `align-items-md-center`, `justify-content-between`, `justify-content-center`, `justify-content-md-between` | Mengatur susunan baris/kolom dinamis (sidebar + konten, topbar kiri-kanan, tombol form terbalik di HP) jauh lebih stabil dibanding `float` atau `inline-block`. |
| **Grid 12 Kolom** | `row`, `col-12`, `col-6`, `col-md-2`, `col-md-3`, `col-md-4`, `col-md-6`, `col-md-8`, `col-lg-4`, `col-lg-8` | Membagi lebar kolom proporsional di `>= 768px` (`md`) dan otomatis menumpuk penuh `100%` (`col-12`) di HP tanpa CSS media query manual. |
| **Visibilitas** | `d-none`, `d-lg-flex`, `d-lg-none`, `d-lg-block`, `d-sm-inline` | Menyembunyikan/menampilkan sidebar desktop, tombol hamburger, breadcrumb desktop, dan email topbar murni via CSS (tanpa flicker JS). |
| **Card & Border** | `card`, `card-body`, `shadow-sm`, `border`, `border-top`, `border-bottom`, `rounded-3`, `bg-light`, `bg-white`, `w-100`, `min-vh-100` | Memberi kotak kartu modern dengan bayangan tipis (`shadow-sm`, lebih ringan dari `shadow-lg`), garis pemisah tanpa class custom, dan tinggi minimum 100% layar (`min-vh-100`). |
| **Tabel** | `table`, `table-hover`, `table-responsive`, `align-middle` | `table-responsive` membuat tabel bisa digeser horizontal di layar sempit tanpa merusak lebar halaman; `table-hover` menyorot baris aktif; `align-middle` meratakan tombol aksi dengan teks 2 baris. |
| **Form & Input** | `input-group`, `input-group-text`, `form-control`, `form-select`, `form-select-sm`, `form-label`, `form-check`, `form-check-input`, `form-check-label`, `novalidate`, `is-invalid`, `invalid-feedback`, `alert`, `alert-danger` | `input-group` menggabungkan ikon search dengan input tanpa risiko teks tertimpa `position: absolute`; `novalidate` + `.is-invalid` menyerahkan tampilan error ke validasi JS Bootstrap. |
| **Tombol** | `btn`, `btn-primary`, `btn-outline-primary`, `btn-outline-danger`, `btn-outline-secondary`, `btn-sm`, `btn-close` | Membedakan hirarki aksi: `btn-primary` solid (aksi utama: Tambah/Simpan/Pengaturan), `btn-outline-primary` (Edit), `btn-outline-danger` (Hapus), `btn-outline-secondary` (Batal/Kembali). |
| **Tipografi** | `fw-bold`, `fw-semibold`, `fw-medium`, `fs-5`, `lh-sm`, `small`, `text-muted`, `text-dark`, `text-danger`, `text-center`, `text-md-end`, `text-nowrap`, `text-decoration-none` | Menyeragamkan ukuran/tebal teks, `text-nowrap` mencegah tombol patah menjadi 2 baris di layar sempit, dan `text-md-end` meratakan tombol kembali ke kanan hanya di tablet/desktop. |
| **Komponen JS** | `collapse`, `show`, `offcanvas`, `offcanvas-start`, `offcanvas-header`, `offcanvas-body` | Menggerakkan accordion menu sidebar dan drawer menu geser mobile dengan JS bawaan Bootstrap. |

#### 3. Ringkasan Struktur Bootstrap di `index.html` Setiap Folder

| File `index.html` | Filter & Grid Utama | Kolom Tabel |
| :--- | :--- | :--- |
| [lecturers/index.html](file:///home/kepolu/UTS_PWAB/siakad/lecturers/index.html) | `.row.g-2`: Search `col-md-8` + Filter Homebase `col-md-4` | 7 kolom (`No`, `NUPTK`, `NIK`, `Email`, `No. HP`, `Homebase`, `Aksi`) |
| [programs/index.html](file:///home/kepolu/UTS_PWAB/siakad/programs/index.html) | `.input-group.mb-3` Search penuh 1 baris | 3 kolom (`No`, `Nama Program Studi`, `Aksi`) |
| [programs/organizers/index.html](file:///home/kepolu/UTS_PWAB/siakad/programs/organizers/index.html) | 2 `.card`: Kartu Info Prodi (`col-md-2` + `col-md-4` + `col-md-4` + `col-md-2`) + Kartu Riwayat Pejabat | 6 kolom (`No`, `Dosen`, `Jabatan`, `Mulai`, `Selesai`, `Aksi`) |
| [courses/index.html](file:///home/kepolu/UTS_PWAB/siakad/courses/index.html) | `.row.g-2`: Search `col-md-6` + Prodi `col-md-3` + Semester `col-md-3` | 6 kolom (`No`, `Kode`, `Nama Mata Kuliah`, `Program Studi`, `Semester`, `Aksi`) |
| [courses/instructors/index.html](file:///home/kepolu/UTS_PWAB/siakad/courses/instructors/index.html) | 2 `.card`: Kartu Info Matkul (`col-6 col-md-2`, `col-md-3`, `col-md-3`, `col-6 col-md-2`, `col-md-2`) + Kartu Pengampu dengan `.form-select-sm` | 4 kolom (`No`, `Dosen Pengampu`, `Tahun Akademik`, `Aksi`) |

---

## 6. Dokumentasi Komprehensif `js/data.js` & `js/app.js`

### A. `js/data.js` (Data Awal & Helper `localStorage`)

| Fungsi | Parameter | Nilai Kembali | Kegunaan |
| :--- | :--- | :--- | :--- |
| `inisialisasiData()` | — | `void` | Mengisi `localStorage` dari `defaultPrograms`, `defaultLecturers`, `defaultOrganizers`, `defaultCourses`, dan `defaultInstructors` jika key belum ada. |
| `ambilData(kunci)` | `kunci` (`string`) | `Array` | Membaca data dari `localStorage` dan mengubahnya ke array JS dengan `JSON.parse()`. |
| `simpanData(kunci, dataArray)` | `kunci`, `dataArray` | `void` | Menyimpan array JS ke `localStorage` menggunakan `JSON.stringify()`. |
| `buatIdBaru(dataArray)` | `dataArray` | `number` | Mencari nilai `id` terbesar lalu mengembalikan `maxId + 1`. |
| `cariNamaProdi(programId)` | `programId` | `string` | Mengembalikan nama program studi berdasarkan `id`, atau `"-"` jika tidak ada. |
| `cariDosenById(lecturerId)` | `lecturerId` | `Object\|null` | Mencari objek dosen di `KEY_LECTURERS` berdasarkan `id`. |
| `cariMatkulById(courseId)` | `courseId` | `Object\|null` | Mencari objek mata kuliah di `KEY_COURSES` berdasarkan `id`. |

---

### B. `js/app.js` — Fungsi Reusable Prinsip KISS (Bagian Atas)

Seluruh logika berulang dirangkum ke dalam fungsi-fungsi kecil yang ditulis **satu kali** dan dipakai ulang di semua modul:

| Fungsi Reusable | Parameter | Kegunaan |
| :--- | :--- | :--- |
| `ambilParam(nama)` | `nama` (`string`) | Mengambil nilai query string dari URL lewat `new URLSearchParams(window.location.search).get(nama)`. |
| `isiSelect(selectId, daftar, labelDefault, formatTeks)` | `selectId`, `daftar`, `labelDefault`, `formatTeks` (opsional) | Mengisi `<select>` dari array objek (dipakai untuk dropdown Program Studi, Dosen, Semester, dan Tahun Akademik). |
| `cekField(el, kondisiBenar)` | `el` (DOM input), `kondisiBenar` (`boolean`) | Menghapus `.is-invalid` jika `true`, atau menambahkan `.is-invalid` jika `false`, lalu mengembalikan boolean. |
| `hapusById(kunci, idTarget, pesan, renderUlang)` | `kunci`, `idTarget`, `pesan`, `renderUlang` | Menampilkan `confirm(pesan)`, menghapus objek dengan `id === idTarget` dari `localStorage`, lalu memanggil `renderUlang()`. Dipakai oleh Dosen, Prodi, Pejabat Prodi, dan Mata Kuliah. |
| `buatHtmlMenuSidebar(prefix, root, menuAktif, subAktif)` | `prefix` (`"d"`/`"m"`), `root`, `menuAktif`, `subAktif` | Menghasilkan HTML menu accordion sidebar sekali saja untuk dipakai bersama oleh sidebar desktop dan offcanvas mobile. |
| `siapkanLayout()` | — | Mengecek sesi login `KEY_USER_LOGIN`, merender `#sidebarContainer` & `#topbarContainer` berdasarkan atribut `data-*` pada `<body>`, dan memasang event logout pada `.btn-logout`. |

---

### C. `js/app.js` — Bagian per Modul

1. **Login (`#loginForm`)**:
   - Auto-redirect ke `lecturers/index.html` jika `KEY_USER_LOGIN` sudah ada.
   - Toggle `change` pada `#togglePassword` mengubah `type` input password.
   - Event `submit` memvalidasi email & password via `cekField()`, mengecek akun admin (`admin@kampus.ac.id` / `password123`) atau data `KEY_LECTURERS`, lalu menyimpan email ke `KEY_USER_LOGIN`.
2. **Manajemen Dosen (`lecturers/`)**:
   - `validasiDosen(isEdit)`: Memvalidasi 6 field (password wajib saat tambah, opsional saat edit).
   - `window.renderDosen()`: Menyaring data dosen berdasarkan `#searchDosen` (NUPTK/NIK/email) & `#filterHomebase`, lalu merender ke `#lecturersTableBody` (tanpa kolom password).
   - Form `#createLecturerForm` & `#updateLecturerForm`: Simpan baru & edit via `?id=`.
3. **Manajemen Program Studi (`programs/`)**:
   - `validasiProdi()`: Memastikan panjang `name.trim()` antara 3–100 karakter.
   - `window.renderProdi()`, `#createProgramForm`, `#updateProgramForm`.
4. **Pejabat Prodi (`programs/organizers/`)**:
   - `siapkanRadioJabatan()`: Memberi class `.selected` pada `.radio-card` sesuai radio `position` yang aktif.
   - `validasiPejabat()`: Mengecek dosen, radio jabatan (`#positionError`), tanggal mulai, dan tanggal selesai (`> start_date`).
   - `window.renderPejabat()`: Merender tabel pejabat prodi sesuai `?program_id=` sekaligus mencari **Ketua Aktif** dan **Sekretaris Aktif** berdasarkan `end_date` paling akhir.
5. **Manajemen Mata Kuliah (`courses/`)**:
   - `isiSelectSemester(selectId, labelDefault)`: Membangun array semester 1–8 lalu memanggil `isiSelect(...)`.
   - `validasiMatkul()`, `window.renderMatkul()`, `#createCourseForm`, `#updateCourseForm`.
6. **Pengampu Mata Kuliah (`courses/instructors/`)**:
   - `validasiPengampu()`: Mengecek dosen & format tahun akademik `YYYY/YYYY` (`tahun2 === tahun1 + 1`).
   - `isiFilterTahun()` & `renderPengampu()`: Mengisi dropdown tahun akademik dinamis dan memfilter daftar pengampu berdasarkan `?course_id=`.
   - `window.hapusPengampu(idxAsli)`: Menghapus entri `course_instructors` berdasarkan indeks array setelah `confirm(...)`.

---

## 7. Dokumentasi Halaman HTML & Pemetaan ID Elemen

Seluruh halaman selain `index.html` dan `login.html` memiliki struktur seragam: `<body data-menu="..." data-sub="..." data-breadcrumb="..." data-root="...">` dengan `<div id="sidebarContainer"></div>` dan `<div id="topbarContainer"></div>`.

| Halaman | Elemen / ID Penting | Catatan Khusus |
| :--- | :--- | :--- |
| `index.html` | — | Redirect ke `login.html` atau `lecturers/index.html`. |
| `login.html` | `#loginForm`, `#loginAlert`, `#email`, `#password`, `#togglePassword` | Layout khusus tanpa sidebar (`.container .row .justify-content-center .col-md-6 .col-lg-4`). |
| `lecturers/index.html` | `#searchDosen`, `#filterHomebase`, `#lecturersTableBody` | Kolom `password` tidak pernah ditampilkan. |
| `lecturers/create.html` | `#createLecturerForm`, `#nuptk`, `#nik`, `#email`, `#password`, `#phone_no`, `#homebase_id` | Grid 2 kolom di `>= 768px`. |
| `lecturers/update.html` | `#updateLecturerForm`, `#subtitleEdit`, `#nuptk`, `#nik`, `#email`, `#password`, `#phone_no`, `#homebase_id` | Pre-fill via `?id=`, field Password Baru opsional. |
| `programs/index.html` | `#searchProdi`, `#programsTableBody` | Tombol `Pengaturan` menuju `organizers/index.html?program_id=<id>`. |
| `programs/create.html` | `#createProgramForm`, `#name` | Form 1 field (`name`). |
| `programs/update.html` | `#updateProgramForm`, `#subtitleEdit`, `#name` | Pre-fill `name` via `?id=`. |
| `programs/organizers/index.html` | `#btnTambahPejabat`, `#infoProdiName`, `#infoKetuaAktif`, `#infoSekretarisAktif`, `#organizersTableBody` | Menampilkan Ketua & Sekretaris aktif di kartu atas. |
| `programs/organizers/create.html` | `#createOrganizerForm`, `#subtitleProdi`, `#lecturer_id`, `input[name="position"]`, `#positionError`, `#start_date`, `#end_date`, `#btnBatal` | Menggunakan `.radio-card` untuk memilih `chief` / `secretary`. |
| `programs/organizers/update.html` | `#updateOrganizerForm`, `#subtitleProdi`, `#lecturer_id`, `input[name="position"]`, `#positionError`, `#start_date`, `#end_date`, `#btnBatal` | Pre-fill seluruh field via `?id=`. |
| `courses/index.html` | `#searchMatkul`, `#filterProdi`, `#filterSemester`, `#coursesTableBody` | Tombol `Pengaturan` menuju `instructors/index.html?course_id=<id>`. |
| `courses/create.html` | `#createCourseForm`, `#code`, `#name`, `#study_program_id`, `#semester` | Dropdown semester 1–8. |
| `courses/update.html` | `#updateCourseForm`, `#subtitleEdit`, `#code`, `#name`, `#study_program_id`, `#semester` | Pre-fill seluruh field via `?id=`. |
| `courses/instructors/index.html` | `#btnTambahPengampu`, `#infoCourseCode`, `#infoCourseName`, `#infoCourseProdi`, `#infoCourseSemester`, `#filterTahunAkademik`, `#instructorsTableBody` | Filter tahun akademik dinamis. |
| `courses/instructors/create.html` | `#createInstructorForm`, `#subtitleMatkul`, `#course_id_display`, `#instructor_id`, `#academic_year`, `#btnBatal` | Field `#course_id_display` bertipe `readonly`. |
| `courses/instructors/update.html` | `#updateInstructorForm`, `#subtitleMatkul`, `#course_id_display`, `#instructor_id`, `#academic_year`, `#btnBatal` | Pre-fill via `?course_id=...&instructor_id=...`. |

---

## 8. Matriks Validasi Data & Event Handler

Seluruh form memakai atribut `novalidate` agar validasi bawaan browser tidak menimpa tampilan Bootstrap, lalu ditangani via `event.preventDefault()` + `cekField(...)` (`.is-invalid` + `.invalid-feedback`).

| Modul | Field | Aturan Validasi di JavaScript |
| :--- | :--- | :--- |
| **Login** | `email` | Wajib format email (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) |
| **Login** | `password` | Wajib minimal `8` karakter |
| **Dosen** | `nuptk` | Wajib tepat 16 digit angka (`/^\d{16}$/`) |
| **Dosen** | `nik` | Wajib tepat 16 digit angka (`/^\d{16}$/`) |
| **Dosen** | `email` | Wajib format email valid |
| **Dosen** | `password` | **Create**: wajib `>= 8` karakter, harus ada huruf & angka. **Update**: opsional; jika diisi wajib memenuhi aturan yang sama |
| **Dosen** | `phone_no` | Wajib 10–13 digit angka diawali `08` (`/^08\d{8,11}$/`) |
| **Dosen** | `homebase_id` | Wajib memilih program studi (`value !== ""`) |
| **Prodi** | `name` | Wajib `3`–`100` karakter setelah `.trim()` (tidak boleh hanya spasi) |
| **Pejabat Prodi** | `lecturer_id` | Wajib memilih dosen |
| **Pejabat Prodi** | `position` | Wajib memilih radio `chief` atau `secretary` |
| **Pejabat Prodi** | `start_date` | Wajib diisi tanggal valid |
| **Pejabat Prodi** | `end_date` | Wajib diisi dan harus setelah tanggal mulai (`end_date > start_date`) |
| **Mata Kuliah** | `code` | Wajib 5–8 karakter huruf kapital & angka (`/^[A-Z0-9]{5,8}$/`) |
| **Mata Kuliah** | `name` | Wajib minimal 3 karakter setelah `.trim()` |
| **Mata Kuliah** | `study_program_id` | Wajib memilih program studi |
| **Mata Kuliah** | `semester` | Wajib bilangan bulat `1`–`8` |
| **Pengampu** | `instructor_id` | Wajib memilih dosen |
| **Pengampu** | `academic_year` | Wajib format `YYYY/YYYY` dan `tahun2 === tahun1 + 1` |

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
