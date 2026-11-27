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

## 5. Desain Responsif & Dokumentasi Lengkap CSS (`css/style.css`)

### A. Strategi Pemilihan Teknologi CSS (Kenapa Bootstrap 5 + `css/style.css` Tipis?)

| Pilihan yang Dipakai | Alternatif yang Tidak Dipilih | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Bootstrap 5.3.3 via CDN** | Menulis CSS Grid/Flexbox + komponen modal/offcanvas/validasi dari nol (*pure CSS*) | Ketentuan UTS menyebut *HTML, CSS/Bootstrap, JS*. Bootstrap mempercepat pembuatan form validasi (`.is-invalid`), tabel responsif, dan menu geser mobile (`.offcanvas-start`) tanpa menulis ratusan baris media query & JS animasi sendiri. |
| **Bootstrap CDN** | Tailwind CSS / SCSS / Webpack | Tidak butuh proses *build* (`npm run build`), sangat mudah dipelajari pemula, dan file HTML langsung bisa dibuka di browser. |
| **1 file `css/style.css` sederhana** | Menaruh `<style>` inline di tiap HTML atau memecah CSS jadi banyak file | Menyimpan styling tambahan di 1 file terpusat menghindari duplikasi di 17 file HTML, sekaligus tetap ringan (~208 baris) dan mudah dibaca saat uji pemahaman. |

---

### B. Strategi Responsif per Ukuran Layar

| Breakpoint | Perangkat | Perilaku Layout | Class Bootstrap / CSS yang Dipakai | Kenapa Bukan Alternatif Lain? |
| :--- | :--- | :--- | :--- | :--- |
| `>= 992px` | Desktop / Laptop | Sidebar tampil tetap di kiri (`260px`), konten utama di kanan, form 2 kolom, daftar berupa tabel | `.sidebar-desktop.d-none.d-lg-flex`, `.col-md-6`, `.d-none.d-md-block` | Memakai `992px` (`lg`) agar tablet portrait (~768–900px) tidak sesak oleh sidebar `260px`. |
| `768px – 991px` | Tablet | Sidebar disembunyikan (buka via tombol hamburger sebagai Offcanvas `280px`), konten penuh, form 2 kolom, tabel scroll internal di dalam `.table-responsive` | `.d-lg-none`, `.offcanvas-start`, `.table-responsive` | Lebih lega dibanding memaksa sidebar tetap tampil di layar 800px. |
| `< 768px` | Smartphone | Sidebar via Offcanvas, form 1 kolom, tombol *Simpan* di atas *Batal* dengan lebar penuh, tabel diganti kartu bertumpuk | `.col-12`, `.flex-column-reverse.flex-md-row`, `.d-md-none`, `.mobile-data-card` | Mengubah tabel menjadi kartu di HP jauh lebih mudah dibaca daripada memaksa user menggeser tabel horizontal 7 kolom di layar 390px (alternatif `.table-responsive` saja masih kurang nyaman di HP). |

> **Penjelasan `flex-column-reverse flex-md-row` pada tombol Form**:
> Di HTML, tombol **Batal** ditulis sebelum **Simpan** agar di desktop (`flex-md-row`) posisi **Batal** ada di kiri dan **Simpan** di kanan sesuai wireframe. Saat di layar HP (`flex-column-reverse`), urutannya otomatis terbalik sehingga tombol utama **Simpan** berada di paling atas dan lebih mudah dijangkau jempol, tanpa harus menduplikasi tombol di HTML.

---

### C. Penjelasan Detail Setiap Selector di `css/style.css` (Baris 1–208)

#### 1. `body` (baris 3–6)
- **Dipakai untuk**: Memberi warna latar abu-abu sangat terang (`#f8fafc`) dan warna teks abu-abu gelap (`#1e293b`) pada seluruh halaman.
- **Kenapa bukan alternatif lain**:
  - Tidak memakai latar putih polos (`#ffffff`) karena card/sidebar berwarna putih, sehingga `#f8fafc` memberi kontras lembut agar batas kartu dan sidebar langsung terlihat jelas.
  - Tidak memakai hitam pekat (`#000000`) karena `#1e293b` (slate gelap) lebih nyaman dibaca di layar dan selaras dengan palet warna Bootstrap modern.

#### 2. `.d-flex > .flex-grow-1 { min-width: 0; }` (baris 8–11)
- **Dipakai untuk**: Mengizinkan kolom konten utama (sebelah kanan sidebar) menyusut mengikuti lebar sisa layar pada container Flexbox.
- **Kenapa wajib ada & kenapa bukan alternatif lain**:
  - Secara default di CSS Flexbox, flex item memiliki `min-width: auto`, yang berarti lebarnya tidak mau lebih kecil dari konten di dalamnya (seperti tabel dosen 7 kolom). Akibatnya seluruh halaman ikut melebar dan tombol `+ Tambah Dosen` serta header terpotong ke kanan.
  - **Kenapa tidak pakai `body { overflow-x: hidden; }`?** `overflow-x: hidden` pada `body` hanya menyembunyikan bagian yang terpotong (tombol kanan tetap tidak bisa di-scroll!). Dengan `min-width: 0`, scroll horizontal terkunci rapi **di dalam** `.table-responsive` saja, sedangkan judul, tombol, dan pagination tetap pas di layar.

#### 3. `.offcanvas-start { --bs-offcanvas-width: 280px; }` (baris 13–16)
- **Dipakai untuk**: Mengatur lebar panel sidebar mobile (Offcanvas) menjadi `280px`.
- **Kenapa bukan alternatif lain**:
  - Default Bootstrap `--bs-offcanvas-width` adalah `400px`. Di smartphone lebar `390px`, nilai `400px` membuat drawer menutupi seluruh layar dan meluber `10px`.
  - **Kenapa override CSS variable `--bs-offcanvas-width` bukan `width: 280px !important`?** Mengubah custom property resmi Bootstrap lebih bersih, tidak memaksa pakai `!important`, dan tetap menjaga transisi animasi Bootstrap berjalan mulus.

#### 4. `select.form-select` & `select.form-select::picker-icon` (baris 18–27)
- **Dipakai untuk**: Memastikan elemen `<select>` hanya menampilkan satu ikon panah chevron milik Bootstrap (`appearance: none`) dan menyembunyikan ikon panah bawaan `::picker-icon` (`▼`) pada browser Chromium versi baru.
- **Kenapa bukan alternatif lain**:
  - Alternatif lain adalah mengganti `<select>` dengan library dropdown kustom (seperti Select2 atau dropdown `<div>` + JS), yang terlalu kompleks dan berat untuk kode pemula. Cukup 2 rule CSS ini, elemen `<select>` native tetap aksesibel dan rapi.

#### 5. `.sidebar-desktop` (baris 29–36)
- **Dipakai untuk**: Mengatur sidebar kiri di layar desktop (`>= 992px`): lebar tetap `260px`, tinggi minimal setinggi layar (`min-height: 100vh`), latar putih, garis pemisah kanan (`border-right: 1px solid #e2e8f0`), dan `flex-shrink: 0` agar lebarnya tidak menyusut saat konten kanan penuh.
- **Kenapa bukan `position: fixed; left: 0; top: 0;` + `margin-left: 260px` pada konten?**
  - Dengan Flexbox (`<div class="d-flex">`), sidebar dan konten utama otomatis berdampingan tanpa perlu menghitung `margin-left` di setiap breakpoint atau khawatir konten tertimpa saat lebar berubah.

#### 6. `.logo-box` (baris 38–50)
- **Dipakai untuk**: Kotak ikon logo SIAKAD berukuran `40px x 40px` dengan sudut membulat (`border-radius: 10px`), latar biru lembut (`#eef4ff`), ikon biru (`#0d6efd`), serta `display: flex; align-items: center; justify-content: center;` untuk menengahkan ikon.
- **Kenapa bukan `<img>` eksternal?** Memakai ikon Bootstrap (`bi-mortarboard-fill`) di dalam `.logo-box` tidak membutuhkan file gambar tambahan dan warnanya bisa diatur langsung via CSS.

#### 7. `.sidebar-heading` (baris 52–59)
- **Dipakai untuk**: Label kategori kecil berwarna pudar (`MENU UTAMA`, `AKUN`, serta label kecil di kartu info prodi/matkul) dengan `font-size: 0.72rem`, `font-weight: 700`, `letter-spacing: 0.06em`, dan `text-transform: uppercase`.
- **Kenapa dibuat class khusus?** Diperlukan di banyak tempat (sidebar, offcanvas, info card) dengan ukuran & jarak huruf spesifik yang tidak disediakan utility class standar Bootstrap (`small` saja masih terlalu besar).

#### 8. `.sidebar-menu-btn`, `.sidebar-menu-btn:hover`, `.sidebar-menu-btn.active` (baris 61–85)
- **Dipakai untuk**: Tombol grup menu utama di sidebar (`Manajemen Dosen`, `Manajemen Program Studi`, `Manajemen Mata Kuliah`, dan `Keluar`). Mengatur `width: 100%`, `border: none`, `background: transparent`, `justify-content: space-between` (teks di kiri, ikon panah di kanan), efek hover abu-abu lembut (`#f1f5f9`), serta highlight biru penuh (`#0d6efd`) saat `.active`.
- **Kenapa tidak memakai `.nav-pills .nav-link` bawaan Bootstrap?**
  - Menu utama kita adalah `<button>` pemicu `data-bs-toggle="collapse"` yang punya ikon di kiri dan chevron di kanan, sehingga class khusus `.sidebar-menu-btn` jauh lebih ringkas dan mudah dibaca daripada menimpa banyak aturan bawaan `.nav-pills`.

#### 9. `.sidebar-sublink`, `.sidebar-sublink:hover`, `.sidebar-sublink.active`, `.sidebar-sublink .dot` (baris 87–115)
- **Dipakai untuk**: Link submenu di bawah menu utama (`Daftar Dosen`, `Tambah Dosen`, dll.). `padding-left: 2.1rem` memberi indentasi sejajar dengan teks menu induk, `.active` menebalkan teks warna biru, dan `.dot` menggambar titik biru `6px x 6px` di samping menu yang sedang dibuka.
- **Kenapa pakai `<span class="dot"></span>` CSS bukan simbol karakter `•`?** Bentuk dan posisi vertikal titik biru lebih presisi dan rapi sejajar flexbox (`align-items: center; gap: 0.5rem`).

#### 10. `.topbar` (baris 117–122)
- **Dipakai untuk**: Bilah header di atas area konten dengan latar putih, garis bawah `#e2e8f0`, dan `min-height: 64px`.
- **Kenapa `min-height: 64px` bukan `height: 64px` tetap?** Jika suatu saat isi topbar memanjang di layar sempit, tingginya masih fleksibel tanpa memotong teks.

#### 11. `.user-avatar` (baris 124–137)
- **Dipakai untuk**: Lingkaran inisial huruf pertama email user (`36px x 36px`, `border-radius: 50%`) di pojok kanan atas topbar.

#### 12. `.badge-soft` & `.badge-soft-primary` (baris 139–152)
- **Dipakai untuk**: Pill badge lembut pada kolom Homebase, Program Studi, Jabatan (`Ketua · chief` / `Sekretaris · secretary`), dan Tahun Akademik.
- **Kenapa tidak memakai `.bg-primary` / `.bg-secondary` solid bawaan Bootstrap?** Warna solid terlalu mencolok dan membuat tabel ramai; badge soft dengan latar pastel + border tipis jauh lebih ringan dibaca dan sesuai dengan wireframe.

#### 13. `.radio-card` & `.radio-card.selected` (baris 154–167)
- **Dipakai untuk**: Kartu pilihan radio jabatan (`Ketua` / `Sekretaris`) pada form Pejabat Prodi. Memberi border dan highlight biru muda (`#f8fbff`) saat dipilih.
- **Kenapa memakai class `.selected` yang diatur JS (`organizers.js`), bukan selector CSS `:has(input:checked)`?**
  - Karena selector `:has()` tergolong fitur CSS baru dan pola menambah/menghapus class via JS (`classList.add/remove`) jauh lebih universal serta mudah dipahami pemula.

#### 14. `.table th` & `.table td` (baris 169–184)
- **Dipakai untuk**: Merapikan tabel data: header uppercase kecil (`0.76rem`) dengan latar `#f1f5f9` dan `white-space: nowrap` agar judul kolom tidak terpotong ke 2 baris, serta `vertical-align: middle` dan padding `0.65rem 0.6rem` pada sel agar tombol aksi sejajar di tengah vertikal.

#### 15. `.mobile-data-card`, `.mobile-data-row`, `.mobile-data-label` (baris 186–208)
- **Dipakai untuk**: Membentuk tampilan kartu bertumpuk di layar smartphone (`< 768px`) dengan label uppercase di kiri dan nilai di kanan (`display: flex; justify-content: space-between;`).
- **Kenapa tidak langsung memakai `.card` Bootstrap biasa untuk setiap item mobile?**
  - `.mobile-data-card` lebih ringan padding & border-nya agar muat banyak informasi ringkas di layar HP, serta memisahkan styling baris data mobile dari kartu container utama (`.card`).

---

### D. Pemetaan Utility Class Bootstrap 5 yang Dipakai di HTML

| Class Bootstrap | Fungsi di Project Ini |
| :--- | :--- |
| `d-none d-lg-flex` / `d-lg-none` | Menampilkan sidebar desktop hanya di `>= 992px` dan tombol hamburger hanya di `< 992px`. |
| `d-none d-md-block` / `d-md-none` | Menampilkan tabel di `>= 768px` dan kartu bertumpuk di `< 768px`. |
| `offcanvas offcanvas-start` | Komponen drawer navigasi dari kiri untuk layar tablet & smartphone. |
| `table-responsive` | Pembungkus tabel agar tetap bisa di-scroll horizontal di tablet tanpa merusak layout halaman. |
| `novalidate` (atribut `<form>`) | Mematikan balon error bawaan browser sehingga validasi penuh dikendalikan oleh JavaScript + Bootstrap `.is-invalid`. |
| `is-invalid` + `invalid-feedback` | Class yang ditambahkan/dihapus oleh JS untuk memberi border merah dan memunculkan pesan error tepat di bawah input. |
| `text-nowrap` | Mencegah tombol (`Edit`, `Hapus`, `< Daftar Matkul`) patah menjadi 2 baris di layar sempit. |
| `min-vh-100` | Memastikan tinggi container minimal setinggi layar penuh (100% viewport height). |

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
