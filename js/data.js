/*
 * File: js/data.js
 * Berisi data awal (dummy) sesuai struktur database pada ketentuan UTS
 * dan fungsi-fungsi sederhana untuk membaca/menyimpan data ke localStorage.
 */

// Kunci penyimpanan di localStorage
var KEY_LECTURERS = "siakad_lecturers";
var KEY_PROGRAMS = "siakad_study_programs";
var KEY_ORGANIZERS = "siakad_study_program_organizers";
var KEY_COURSES = "siakad_courses";
var KEY_INSTRUCTORS = "siakad_course_instructors";
var KEY_USER_LOGIN = "siakad_logged_in_user";

// Data awal Program Studi (tabel study_programs)
var defaultPrograms = [
    { id: 1, name: "Teknik Informatika" },
    { id: 2, name: "Sistem Informasi" },
    { id: 3, name: "Teknik Elektro" },
    { id: 4, name: "Manajemen" },
    { id: 5, name: "Akuntansi" }
];

// Data awal Dosen (tabel lecturers)
var defaultLecturers = [
    {
        id: 1,
        nuptk: "3172010101800001",
        nik: "3172011201800001",
        email: "andi.pratama@kampus.ac.id",
        password: "password123",
        phone_no: "081234567801",
        homebase_id: 1
    },
    {
        id: 2,
        nuptk: "3172010202810002",
        nik: "3172012302810002",
        email: "siti.rahma@kampus.ac.id",
        password: "password123",
        phone_no: "081234567802",
        homebase_id: 2
    },
    {
        id: 3,
        nuptk: "3172010303820003",
        nik: "3172013403820003",
        email: "budi.santoso@kampus.ac.id",
        password: "password123",
        phone_no: "081234567803",
        homebase_id: 1
    },
    {
        id: 4,
        nuptk: "3172010404830004",
        nik: "3172014504830004",
        email: "dewi.lestari@kampus.ac.id",
        password: "password123",
        phone_no: "081234567804",
        homebase_id: 3
    },
    {
        id: 5,
        nuptk: "3172010505840005",
        nik: "3172015605840005",
        email: "rudi.hartono@kampus.ac.id",
        password: "password123",
        phone_no: "081234567805",
        homebase_id: 4
    },
    {
        id: 6,
        nuptk: "3172010606850006",
        nik: "3172016706850006",
        email: "rina.wijaya@kampus.ac.id",
        password: "password123",
        phone_no: "081234567806",
        homebase_id: 5
    },
    {
        id: 7,
        nuptk: "3172010707860007",
        nik: "3172017807860007",
        email: "fajar.nugroho@kampus.ac.id",
        password: "password123",
        phone_no: "081234567807",
        homebase_id: 1
    },
    {
        id: 8,
        nuptk: "3172010808870008",
        nik: "3172018908870008",
        email: "maya.putri@kampus.ac.id",
        password: "password123",
        phone_no: "081234567808",
        homebase_id: 2
    },
    {
        id: 9,
        nuptk: "3172010909880009",
        nik: "3172019009880009",
        email: "hendri.saputra@kampus.ac.id",
        password: "password123",
        phone_no: "081234567809",
        homebase_id: 3
    },
    {
        id: 10,
        nuptk: "3172011010890010",
        nik: "3172010110890010",
        email: "nadia.kusuma@kampus.ac.id",
        password: "password123",
        phone_no: "081234567810",
        homebase_id: 4
    },
    {
        id: 11,
        nuptk: "3172011111900011",
        nik: "3172011211900011",
        email: "eko.prasetyo@kampus.ac.id",
        password: "password123",
        phone_no: "081234567811",
        homebase_id: 5
    },
    {
        id: 12,
        nuptk: "3172011212910012",
        nik: "3172012312910012",
        email: "tari.anggraini@kampus.ac.id",
        password: "password123",
        phone_no: "081234567812",
        homebase_id: 1
    }
];

// Data awal Pejabat Prodi (tabel study_program_organizers)
var defaultOrganizers = [
    {
        id: 1,
        study_program_id: 1,
        lecturer_id: 1,
        start_date: "2023-09-01",
        end_date: "2027-08-31",
        position: "chief"
    },
    {
        id: 2,
        study_program_id: 1,
        lecturer_id: 3,
        start_date: "2023-09-01",
        end_date: "2027-08-31",
        position: "secretary"
    },
    {
        id: 3,
        study_program_id: 1,
        lecturer_id: 2,
        start_date: "2019-09-01",
        end_date: "2023-08-31",
        position: "chief"
    },
    {
        id: 4,
        study_program_id: 2,
        lecturer_id: 2,
        start_date: "2023-09-01",
        end_date: "2027-08-31",
        position: "chief"
    },
    {
        id: 5,
        study_program_id: 2,
        lecturer_id: 8,
        start_date: "2023-09-01",
        end_date: "2027-08-31",
        position: "secretary"
    }
];

// Data awal Mata Kuliah (tabel courses)
var defaultCourses = [
    { id: 1, code: "IF101", name: "Algoritma dan Pemrograman", study_program_id: 1, semester: 1 },
    { id: 2, code: "IF203", name: "Basis Data", study_program_id: 1, semester: 3 },
    { id: 3, code: "IF204", name: "Pemrograman Web", study_program_id: 1, semester: 4 },
    { id: 4, code: "SI305", name: "Analisis dan Perancangan Sistem", study_program_id: 2, semester: 5 },
    { id: 5, code: "IF407", name: "Kecerdasan Buatan", study_program_id: 1, semester: 7 },
    { id: 6, code: "IF102", name: "Struktur Data", study_program_id: 1, semester: 2 },
    { id: 7, code: "SI201", name: "Sistem Informasi Manajemen", study_program_id: 2, semester: 3 },
    { id: 8, code: "TE101", name: "Rangkaian Listrik", study_program_id: 3, semester: 1 },
    { id: 9, code: "TE202", name: "Sistem Digital", study_program_id: 3, semester: 2 },
    { id: 10, code: "MN101", name: "Pengantar Manajemen", study_program_id: 4, semester: 1 },
    { id: 11, code: "AK101", name: "Pengantar Akuntansi", study_program_id: 5, semester: 1 },
    { id: 12, code: "IF306", name: "Rekayasa Perangkat Lunak", study_program_id: 1, semester: 6 }
];

// Data awal Pengampu Mata Kuliah (tabel course_instructors)
var defaultInstructors = [
    { course_id: 3, instructor_id: 1, academic_year: "2024/2025" },
    { course_id: 3, instructor_id: 3, academic_year: "2024/2025" },
    { course_id: 3, instructor_id: 2, academic_year: "2023/2024" },
    { course_id: 1, instructor_id: 1, academic_year: "2024/2025" },
    { course_id: 2, instructor_id: 7, academic_year: "2024/2025" }
];

// Fungsi untuk mengisi data awal ke localStorage jika belum ada
function inisialisasiData() {
    if (!localStorage.getItem(KEY_PROGRAMS)) {
        localStorage.setItem(KEY_PROGRAMS, JSON.stringify(defaultPrograms));
    }
    if (!localStorage.getItem(KEY_LECTURERS)) {
        localStorage.setItem(KEY_LECTURERS, JSON.stringify(defaultLecturers));
    }
    if (!localStorage.getItem(KEY_ORGANIZERS)) {
        localStorage.setItem(KEY_ORGANIZERS, JSON.stringify(defaultOrganizers));
    }
    if (!localStorage.getItem(KEY_COURSES)) {
        localStorage.setItem(KEY_COURSES, JSON.stringify(defaultCourses));
    }
    if (!localStorage.getItem(KEY_INSTRUCTORS)) {
        localStorage.setItem(KEY_INSTRUCTORS, JSON.stringify(defaultInstructors));
    }
}

// Jalankan inisialisasi saat file data.js dimuat
inisialisasiData();

// Fungsi bantu membaca array data dari localStorage
function ambilData(kunci) {
    var teks = localStorage.getItem(kunci);
    if (!teks) {
        return [];
    }
    return JSON.parse(teks);
}

// Fungsi bantu menyimpan array data ke localStorage
function simpanData(kunci, dataArray) {
    localStorage.setItem(kunci, JSON.stringify(dataArray));
}

// Fungsi bantu mencari ID terbesar + 1 untuk data baru
function buatIdBaru(dataArray) {
    var maxId = 0;
    for (var i = 0; i < dataArray.length; i++) {
        if (Number(dataArray[i].id) > maxId) {
            maxId = Number(dataArray[i].id);
        }
    }
    return maxId + 1;
}

// Fungsi bantu mencari nama program studi berdasarkan id
function cariNamaProdi(programId) {
    var programs = ambilData(KEY_PROGRAMS);
    for (var i = 0; i < programs.length; i++) {
        if (Number(programs[i].id) === Number(programId)) {
            return programs[i].name;
        }
    }
    return "-";
}

// Fungsi bantu mencari data dosen berdasarkan id
function cariDosenById(lecturerId) {
    var lecturers = ambilData(KEY_LECTURERS);
    for (var i = 0; i < lecturers.length; i++) {
        if (Number(lecturers[i].id) === Number(lecturerId)) {
            return lecturers[i];
        }
    }
    return null;
}

// Fungsi bantu mencari data mata kuliah berdasarkan id
function cariMatkulById(courseId) {
    var courses = ambilData(KEY_COURSES);
    for (var i = 0; i < courses.length; i++) {
        if (Number(courses[i].id) === Number(courseId)) {
            return courses[i];
        }
    }
    return null;
}

// Fungsi bantu membuat tombol pagination Bootstrap
function renderPagination(containerId, infoId, totalData, halamanSekarang, perHalaman, callbackGantiHalaman) {
    var container = document.getElementById(containerId);
    var infoEl = document.getElementById(infoId);
    if (!container || !infoEl) {
        return;
    }

    var totalHalaman = Math.ceil(totalData / perHalaman);
    if (totalHalaman < 1) {
        totalHalaman = 1;
    }

    if (totalData === 0) {
        infoEl.textContent = "Menampilkan 0 data";
    } else {
        var mulai = (halamanSekarang - 1) * perHalaman + 1;
        var selesai = Math.min(halamanSekarang * perHalaman, totalData);
        infoEl.textContent = "Menampilkan " + mulai + "-" + selesai + " dari " + totalData + " data";
    }

    container.innerHTML = "";

    // Tombol Sebelumnya (<)
    var liPrev = document.createElement("li");
    liPrev.className = "page-item" + (halamanSekarang <= 1 ? " disabled" : "");
    var btnPrev = document.createElement("button");
    btnPrev.type = "button";
    btnPrev.className = "page-link";
    btnPrev.innerHTML = "&lsaquo;";
    btnPrev.addEventListener("click", function () {
        if (halamanSekarang > 1) {
            callbackGantiHalaman(halamanSekarang - 1);
        }
    });
    liPrev.appendChild(btnPrev);
    container.appendChild(liPrev);

    // Tombol nomor halaman (1, 2, 3, ...)
    for (var p = 1; p <= totalHalaman; p++) {
        (function (nomorHalaman) {
            var li = document.createElement("li");
            li.className = "page-item" + (nomorHalaman === halamanSekarang ? " active" : "");
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "page-link";
            btn.textContent = nomorHalaman;
            btn.addEventListener("click", function () {
                callbackGantiHalaman(nomorHalaman);
            });
            li.appendChild(btn);
            container.appendChild(li);
        })(p);
    }

    // Tombol Berikutnya (>)
    var liNext = document.createElement("li");
    liNext.className = "page-item" + (halamanSekarang >= totalHalaman ? " disabled" : "");
    var btnNext = document.createElement("button");
    btnNext.type = "button";
    btnNext.className = "page-link";
    btnNext.innerHTML = "&rsaquo;";
    btnNext.addEventListener("click", function () {
        if (halamanSekarang < totalHalaman) {
            callbackGantiHalaman(halamanSekarang + 1);
        }
    });
    liNext.appendChild(btnNext);
    container.appendChild(liNext);
}
