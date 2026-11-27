/*
 * File: js/instructors.js
 * Menangani Pengaturan Mata Kuliah (courses/instructors/index.html),
 * Tambah Pengampu (create.html), dan Edit Pengampu (update.html).
 */

cekSesiLogin("../../login.html");
siapkanTombolKeluar("../../login.html");

// Ambil course_id dari URL (?course_id=3), default ke mata kuliah id 3 (atau yang pertama ada)
function ambilCourseId() {
    var params = new URLSearchParams(window.location.search);
    var cid = Number(params.get("course_id"));
    if (cid) {
        return cid;
    }
    var courses = ambilData(KEY_COURSES);
    for (var i = 0; i < courses.length; i++) {
        if (Number(courses[i].id) === 3) {
            return 3;
        }
    }
    return courses.length > 0 ? Number(courses[0].id) : 1;
}

// Isi dropdown dosen pengampu (NUPTK — email)
function isiDropdownDosenPengampu(selectId) {
    var selectEl = document.getElementById(selectId);
    if (!selectEl) {
        return;
    }
    var lecturers = ambilData(KEY_LECTURERS);
    selectEl.innerHTML = '<option value="">— Pilih dosen (NUPTK — email) —</option>';
    for (var i = 0; i < lecturers.length; i++) {
        var opt = document.createElement("option");
        opt.value = lecturers[i].id;
        opt.textContent = lecturers[i].nuptk + " — " + lecturers[i].email;
        selectEl.appendChild(opt);
    }
}

// Validasi form Pengampu Mata Kuliah
function validasiFormPengampu() {
    var dosenEl = document.getElementById("instructor_id");
    var yearEl = document.getElementById("academic_year");

    dosenEl.classList.remove("is-invalid");
    yearEl.classList.remove("is-invalid");

    var valid = true;

    // 1. Wajib pilih dosen pengampu
    if (dosenEl.value === "") {
        dosenEl.classList.add("is-invalid");
        valid = false;
    }

    // 2. Wajib format YYYY/YYYY dan tahun kedua = tahun pertama + 1
    var yearVal = yearEl.value.trim();
    var formatCocok = /^\d{4}\/\d{4}$/.test(yearVal);
    if (!formatCocok) {
        yearEl.classList.add("is-invalid");
        valid = false;
    } else {
        var bagian = yearVal.split("/");
        var tahun1 = Number(bagian[0]);
        var tahun2 = Number(bagian[1]);
        if (tahun2 !== tahun1 + 1) {
            yearEl.classList.add("is-invalid");
            valid = false;
        }
    }

    return valid;
}

// ==========================================
// HALAMAN PENGATURAN MATA KULIAH (instructors/index.html)
// ==========================================
if (document.getElementById("instructorsTableBody")) {
    var courseId = ambilCourseId();
    var matkul = cariMatkulById(courseId);

    if (matkul) {
        document.getElementById("infoCourseCode").textContent = matkul.code;
        document.getElementById("infoCourseName").textContent = matkul.name;
        document.getElementById("infoCourseProdi").textContent = cariNamaProdi(matkul.study_program_id);
        document.getElementById("infoCourseSemester").textContent = matkul.semester;
    }

    document.getElementById("btnTambahPengampu").href = "create.html?course_id=" + courseId;

    // Isi filter tahun akademik dari data yang tersedia
    function isiFilterTahunAkademik() {
        var filterEl = document.getElementById("filterTahunAkademik");
        var semuaPengampu = ambilData(KEY_INSTRUCTORS);
        var daftarTahun = [];

        for (var i = 0; i < semuaPengampu.length; i++) {
            if (Number(semuaPengampu[i].course_id) === courseId) {
                var th = semuaPengampu[i].academic_year;
                if (daftarTahun.indexOf(th) === -1) {
                    daftarTahun.push(th);
                }
            }
        }

        daftarTahun.sort().reverse();
        var pilihanLama = filterEl.value;
        filterEl.innerHTML = '<option value="">Semua tahun akademik</option>';
        for (var j = 0; j < daftarTahun.length; j++) {
            var opt = document.createElement("option");
            opt.value = daftarTahun[j];
            opt.textContent = daftarTahun[j];
            filterEl.appendChild(opt);
        }
        filterEl.value = pilihanLama;
    }

    function tampilkanDaftarPengampu() {
        var semuaPengampu = ambilData(KEY_INSTRUCTORS);
        var filterTahun = document.getElementById("filterTahunAkademik").value;
        var hasil = [];

        for (var i = 0; i < semuaPengampu.length; i++) {
            var item = semuaPengampu[i];
            if (Number(item.course_id) === courseId) {
                if (filterTahun === "" || item.academic_year === filterTahun) {
                    hasil.push(item);
                }
            }
        }

        var tbody = document.getElementById("instructorsTableBody");
        var mobileList = document.getElementById("instructorsMobileList");
        tbody.innerHTML = "";
        mobileList.innerHTML = "";

        if (hasil.length === 0) {
            tbody.innerHTML =
                '<tr><td colspan="4" class="text-center text-muted py-4">Belum ada dosen pengampu untuk mata kuliah ini.</td></tr>';
            mobileList.innerHTML =
                '<div class="text-center text-muted py-4">Belum ada dosen pengampu untuk mata kuliah ini.</div>';
            return;
        }

        for (var j = 0; j < hasil.length; j++) {
            var row = hasil[j];
            var nomor = j + 1;
            var dosen = cariDosenById(row.instructor_id);
            var nuptkDosen = dosen ? dosen.nuptk : "-";
            var emailDosen = dosen ? dosen.email : "Dosen tidak ditemukan";

            var linkEdit =
                "update.html?course_id=" +
                row.course_id +
                "&instructor_id=" +
                row.instructor_id +
                "&academic_year=" +
                encodeURIComponent(row.academic_year);

            // Baris tabel desktop & tablet
            var tr = document.createElement("tr");
            tr.innerHTML =
                "<td>" + nomor + "</td>" +
                '<td><div class="fw-medium">' + nuptkDosen + '</div><div class="small text-muted">' + emailDosen + "</div></td>" +
                '<td><span class="badge rounded-pill badge-soft-primary">' + row.academic_year + "</span></td>" +
                '<td class="text-nowrap">' +
                '<a href="' + linkEdit + '" class="btn btn-outline-primary btn-sm me-1">Edit</a>' +
                '<button type="button" class="btn btn-outline-danger btn-sm btn-hapus" data-instructor="' +
                row.instructor_id +
                '" data-year="' +
                row.academic_year +
                '">Hapus</button>' +
                "</td>";
            tbody.appendChild(tr);

            // Kartu bertumpuk smartphone
            var card = document.createElement("div");
            card.className = "mobile-data-card";
            card.innerHTML =
                '<div class="mobile-data-row"><span class="mobile-data-label">NO</span><span class="fw-semibold">' + nomor + "</span></div>" +
                '<div class="mb-2"><div class="mobile-data-label">DOSEN PENGAMPU</div><div class="fw-medium small">' + nuptkDosen + '</div><div class="small text-muted">' + emailDosen + "</div></div>" +
                '<div class="mobile-data-row align-items-center mb-2"><span class="mobile-data-label">TAHUN AKADEMIK</span><span class="badge rounded-pill badge-soft-primary">' + row.academic_year + "</span></div>" +
                '<div class="row g-2">' +
                '  <div class="col-6"><a href="' + linkEdit + '" class="btn btn-outline-primary btn-sm w-100">Edit</a></div>' +
                '  <div class="col-6"><button type="button" class="btn btn-outline-danger btn-sm w-100 btn-hapus" data-instructor="' +
                row.instructor_id +
                '" data-year="' +
                row.academic_year +
                '">Hapus</button></div>' +
                "</div>";
            mobileList.appendChild(card);
        }

        // Konfirmasi hapus pengampu
        var tombolHapus = document.querySelectorAll(".btn-hapus");
        for (var k = 0; k < tombolHapus.length; k++) {
            tombolHapus[k].addEventListener("click", function () {
                var instructorTarget = Number(this.getAttribute("data-instructor"));
                var yearTarget = this.getAttribute("data-year");
                if (confirm("Apakah Anda yakin ingin menghapus dosen pengampu ini?")) {
                    hapusPengampu(courseId, instructorTarget, yearTarget);
                }
            });
        }
    }

    function hapusPengampu(cId, iId, tahun) {
        var daftar = ambilData(KEY_INSTRUCTORS);
        var daftarBaru = [];
        for (var i = 0; i < daftar.length; i++) {
            var sama =
                Number(daftar[i].course_id) === cId &&
                Number(daftar[i].instructor_id) === iId &&
                daftar[i].academic_year === tahun;
            if (!sama) {
                daftarBaru.push(daftar[i]);
            }
        }
        simpanData(KEY_INSTRUCTORS, daftarBaru);
        isiFilterTahunAkademik();
        tampilkanDaftarPengampu();
    }

    document.getElementById("filterTahunAkademik").addEventListener("change", function () {
        tampilkanDaftarPengampu();
    });

    isiFilterTahunAkademik();
    tampilkanDaftarPengampu();
}

// ==========================================
// HALAMAN TAMBAH PENGAMPU (instructors/create.html)
// ==========================================
if (document.getElementById("createInstructorForm")) {
    var courseIdCreate = ambilCourseId();
    var matkulCreate = cariMatkulById(courseIdCreate);
    var teksMatkul = matkulCreate ? matkulCreate.code + " — " + matkulCreate.name : "Mata Kuliah #" + courseIdCreate;

    document.getElementById("subtitleMatkul").textContent = "Mata kuliah: " + teksMatkul;
    document.getElementById("course_id_display").value = teksMatkul;
    document.getElementById("btnBatal").href = "index.html?course_id=" + courseIdCreate;
    document.getElementById("breadcrumbPengaturan").href = "index.html?course_id=" + courseIdCreate;

    isiDropdownDosenPengampu("instructor_id");

    document.getElementById("createInstructorForm").addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validasiFormPengampu()) {
            return;
        }

        var daftar = ambilData(KEY_INSTRUCTORS);
        daftar.push({
            course_id: courseIdCreate,
            instructor_id: Number(document.getElementById("instructor_id").value),
            academic_year: document.getElementById("academic_year").value.trim()
        });

        simpanData(KEY_INSTRUCTORS, daftar);
        window.location.href = "index.html?course_id=" + courseIdCreate;
    });
}

// ==========================================
// HALAMAN EDIT PENGAMPU (instructors/update.html)
// ==========================================
if (document.getElementById("updateInstructorForm")) {
    isiDropdownDosenPengampu("instructor_id");

    var paramsUpdate = new URLSearchParams(window.location.search);
    var cIdParam = Number(paramsUpdate.get("course_id")) || ambilCourseId();
    var iIdParam = Number(paramsUpdate.get("instructor_id"));
    var yearParam = paramsUpdate.get("academic_year");

    var matkulUpdate = cariMatkulById(cIdParam);
    var teksMatkulUpdate = matkulUpdate ? matkulUpdate.code + " — " + matkulUpdate.name : "Mata Kuliah #" + cIdParam;

    document.getElementById("course_id_display").value = teksMatkulUpdate;
    document.getElementById("btnBatal").href = "index.html?course_id=" + cIdParam;
    document.getElementById("breadcrumbPengaturan").href = "index.html?course_id=" + cIdParam;

    var daftarPengampu = ambilData(KEY_INSTRUCTORS);
    var indexTerpilih = -1;

    for (var i = 0; i < daftarPengampu.length; i++) {
        var cocokCourse = Number(daftarPengampu[i].course_id) === cIdParam;
        var cocokInstructor = Number(daftarPengampu[i].instructor_id) === iIdParam;
        var cocokYear = !yearParam || daftarPengampu[i].academic_year === yearParam;

        if (cocokCourse && cocokInstructor && cocokYear) {
            indexTerpilih = i;
            break;
        }
    }

    if (indexTerpilih === -1) {
        alert("Data pengampu mata kuliah tidak ditemukan.");
        window.location.href = "index.html?course_id=" + cIdParam;
    } else {
        var terpilih = daftarPengampu[indexTerpilih];
        document.getElementById("subtitleMatkul").textContent =
            "Mata kuliah: " +
            teksMatkulUpdate +
            " · update.html?course_id=" +
            terpilih.course_id +
            "&instructor_id=" +
            terpilih.instructor_id;

        document.getElementById("instructor_id").value = terpilih.instructor_id;
        document.getElementById("academic_year").value = terpilih.academic_year;
    }

    document.getElementById("updateInstructorForm").addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validasiFormPengampu()) {
            return;
        }

        var semuaPengampu = ambilData(KEY_INSTRUCTORS);
        if (indexTerpilih !== -1 && semuaPengampu[indexTerpilih]) {
            semuaPengampu[indexTerpilih].instructor_id = Number(document.getElementById("instructor_id").value);
            semuaPengampu[indexTerpilih].academic_year = document.getElementById("academic_year").value.trim();
            simpanData(KEY_INSTRUCTORS, semuaPengampu);
        }

        window.location.href = "index.html?course_id=" + cIdParam;
    });
}
