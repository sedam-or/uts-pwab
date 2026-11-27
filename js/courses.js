/*
 * File: js/courses.js
 * Menangani Daftar Mata Kuliah (courses/index.html), Tambah Mata Kuliah (create.html),
 * dan Edit Mata Kuliah (update.html).
 */

cekSesiLogin("../login.html");
siapkanTombolKeluar("../login.html");

// Mengisi pilihan dropdown Program Studi
function isiDropdownProdiMatkul(selectId, labelDefault) {
    var selectEl = document.getElementById(selectId);
    if (!selectEl) {
        return;
    }
    var programs = ambilData(KEY_PROGRAMS);
    selectEl.innerHTML = '<option value="">' + labelDefault + "</option>";
    for (var i = 0; i < programs.length; i++) {
        var opt = document.createElement("option");
        opt.value = programs[i].id;
        opt.textContent = programs[i].name;
        selectEl.appendChild(opt);
    }
}

// Mengisi pilihan dropdown Semester 1 sampai 8
function isiDropdownSemester(selectId, labelDefault) {
    var selectEl = document.getElementById(selectId);
    if (!selectEl) {
        return;
    }
    selectEl.innerHTML = '<option value="">' + labelDefault + "</option>";
    for (var s = 1; s <= 8; s++) {
        var opt = document.createElement("option");
        opt.value = s;
        opt.textContent = "Semester " + s;
        selectEl.appendChild(opt);
    }
}

// Validasi form Mata Kuliah
function validasiFormMatkul() {
    var codeEl = document.getElementById("code");
    var nameEl = document.getElementById("name");
    var prodiEl = document.getElementById("study_program_id");
    var semEl = document.getElementById("semester");

    var semuaField = [codeEl, nameEl, prodiEl, semEl];
    for (var i = 0; i < semuaField.length; i++) {
        semuaField[i].classList.remove("is-invalid");
    }

    var valid = true;

    // 1. Kode: wajib 5-8 karakter huruf kapital & angka (contoh IF204)
    if (!/^[A-Z0-9]{5,8}$/.test(codeEl.value.trim())) {
        codeEl.classList.add("is-invalid");
        valid = false;
    }

    // 2. Nama Mata Kuliah: wajib minimal 3 karakter
    if (nameEl.value.trim().length < 3) {
        nameEl.classList.add("is-invalid");
        valid = false;
    }

    // 3. Program Studi: wajib dipilih
    if (prodiEl.value === "") {
        prodiEl.classList.add("is-invalid");
        valid = false;
    }

    // 4. Semester: wajib bilangan bulat 1-8
    var semNum = Number(semEl.value);
    if (!Number.isInteger(semNum) || semNum < 1 || semNum > 8) {
        semEl.classList.add("is-invalid");
        valid = false;
    }

    return valid;
}

// ==========================================
// HALAMAN DAFTAR MATA KULIAH (courses/index.html)
// ==========================================
if (document.getElementById("coursesTableBody")) {
    var halamanSekarang = 1;
    var perHalaman = 5;

    isiDropdownProdiMatkul("filterProdi", "Semua prodi");
    isiDropdownSemester("filterSemester", "Semester 1–8");

    function tampilkanDaftarMatkul() {
        var semuaMatkul = ambilData(KEY_COURSES);
        var kataCari = document.getElementById("searchMatkul").value.trim().toLowerCase();
        var filterProdi = document.getElementById("filterProdi").value;
        var filterSem = document.getElementById("filterSemester").value;

        var hasilFilter = [];
        for (var i = 0; i < semuaMatkul.length; i++) {
            var mk = semuaMatkul[i];
            var cocokCari =
                mk.code.toLowerCase().indexOf(kataCari) !== -1 ||
                mk.name.toLowerCase().indexOf(kataCari) !== -1;
            var cocokProdi = filterProdi === "" || Number(mk.study_program_id) === Number(filterProdi);
            var cocokSem = filterSem === "" || Number(mk.semester) === Number(filterSem);

            if (cocokCari && cocokProdi && cocokSem) {
                hasilFilter.push(mk);
            }
        }

        var totalHalaman = Math.max(1, Math.ceil(hasilFilter.length / perHalaman));
        if (halamanSekarang > totalHalaman) {
            halamanSekarang = totalHalaman;
        }

        var indeksMulai = (halamanSekarang - 1) * perHalaman;
        var dataHalaman = hasilFilter.slice(indeksMulai, indeksMulai + perHalaman);

        var tbody = document.getElementById("coursesTableBody");
        var mobileList = document.getElementById("coursesMobileList");
        tbody.innerHTML = "";
        mobileList.innerHTML = "";

        if (dataHalaman.length === 0) {
            tbody.innerHTML =
                '<tr><td colspan="6" class="text-center text-muted py-4">Tidak ada mata kuliah yang sesuai.</td></tr>';
            mobileList.innerHTML =
                '<div class="text-center text-muted py-4">Tidak ada mata kuliah yang sesuai.</div>';
        } else {
            for (var j = 0; j < dataHalaman.length; j++) {
                var course = dataHalaman[j];
                var nomor = indeksMulai + j + 1;
                var namaProdi = cariNamaProdi(course.study_program_id);

                // Baris tabel desktop & tablet
                var tr = document.createElement("tr");
                tr.innerHTML =
                    "<td>" + nomor + "</td>" +
                    '<td class="fw-bold">' + course.code + "</td>" +
                    "<td>" + course.name + "</td>" +
                    '<td><span class="badge rounded-pill badge-soft">' + namaProdi + "</span></td>" +
                    "<td>" + course.semester + "</td>" +
                    '<td class="text-nowrap">' +
                    '<a href="instructors/index.html?course_id=' + course.id + '" class="btn btn-primary btn-sm me-1">Pengaturan</a>' +
                    '<a href="update.html?id=' + course.id + '" class="btn btn-outline-primary btn-sm me-1">Edit</a>' +
                    '<button type="button" class="btn btn-outline-danger btn-sm btn-hapus" data-id="' + course.id + '">Hapus</button>' +
                    "</td>";
                tbody.appendChild(tr);

                // Kartu bertumpuk smartphone
                var card = document.createElement("div");
                card.className = "mobile-data-card";
                card.innerHTML =
                    '<div class="mobile-data-row"><span class="mobile-data-label">NO</span><span class="fw-semibold">' + nomor + "</span></div>" +
                    '<div class="mobile-data-row"><span class="mobile-data-label">KODE</span><span class="fw-bold">' + course.code + "</span></div>" +
                    '<div class="mb-2"><div class="mobile-data-label">NAMA MATA KULIAH</div><div class="fw-semibold">' + course.name + "</div></div>" +
                    '<div class="mobile-data-row align-items-center"><span class="mobile-data-label">PROGRAM STUDI</span><span class="badge rounded-pill badge-soft">' + namaProdi + "</span></div>" +
                    '<div class="mobile-data-row mb-2"><span class="mobile-data-label">SEMESTER</span><span class="fw-medium">' + course.semester + "</span></div>" +
                    '<div class="row g-2">' +
                    '  <div class="col-4"><a href="instructors/index.html?course_id=' + course.id + '" class="btn btn-primary btn-sm w-100">Pengaturan</a></div>' +
                    '  <div class="col-4"><a href="update.html?id=' + course.id + '" class="btn btn-outline-primary btn-sm w-100">Edit</a></div>' +
                    '  <div class="col-4"><button type="button" class="btn btn-outline-danger btn-sm w-100 btn-hapus" data-id="' + course.id + '">Hapus</button></div>' +
                    "</div>";
                mobileList.appendChild(card);
            }
        }

        // Konfirmasi hapus mata kuliah
        var tombolHapus = document.querySelectorAll(".btn-hapus");
        for (var k = 0; k < tombolHapus.length; k++) {
            tombolHapus[k].addEventListener("click", function () {
                var idHapus = Number(this.getAttribute("data-id"));
                if (confirm("Apakah Anda yakin ingin menghapus mata kuliah ini?")) {
                    hapusMatkul(idHapus);
                }
            });
        }

        renderPagination("paginationControls", "paginationInfo", hasilFilter.length, halamanSekarang, perHalaman, function (halBaru) {
            halamanSekarang = halBaru;
            tampilkanDaftarMatkul();
        });
    }

    function hapusMatkul(idTarget) {
        var daftar = ambilData(KEY_COURSES);
        var daftarBaru = [];
        for (var i = 0; i < daftar.length; i++) {
            if (Number(daftar[i].id) !== idTarget) {
                daftarBaru.push(daftar[i]);
            }
        }
        simpanData(KEY_COURSES, daftarBaru);
        tampilkanDaftarMatkul();
    }

    document.getElementById("searchMatkul").addEventListener("input", function () {
        halamanSekarang = 1;
        tampilkanDaftarMatkul();
    });
    document.getElementById("filterProdi").addEventListener("change", function () {
        halamanSekarang = 1;
        tampilkanDaftarMatkul();
    });
    document.getElementById("filterSemester").addEventListener("change", function () {
        halamanSekarang = 1;
        tampilkanDaftarMatkul();
    });

    tampilkanDaftarMatkul();
}

// ==========================================
// HALAMAN TAMBAH MATA KULIAH (courses/create.html)
// ==========================================
if (document.getElementById("createCourseForm")) {
    isiDropdownProdiMatkul("study_program_id", "— Pilih program studi —");
    isiDropdownSemester("semester", "— Pilih semester (1–8) —");

    document.getElementById("createCourseForm").addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validasiFormMatkul()) {
            return;
        }

        var daftarMatkul = ambilData(KEY_COURSES);
        daftarMatkul.push({
            id: buatIdBaru(daftarMatkul),
            code: document.getElementById("code").value.trim(),
            name: document.getElementById("name").value.trim(),
            study_program_id: Number(document.getElementById("study_program_id").value),
            semester: Number(document.getElementById("semester").value)
        });

        simpanData(KEY_COURSES, daftarMatkul);
        window.location.href = "index.html";
    });
}

// ==========================================
// HALAMAN EDIT MATA KULIAH (courses/update.html)
// ==========================================
if (document.getElementById("updateCourseForm")) {
    isiDropdownProdiMatkul("study_program_id", "— Pilih program studi —");
    isiDropdownSemester("semester", "— Pilih semester (1–8) —");

    var params = new URLSearchParams(window.location.search);
    var idMatkul = Number(params.get("id"));
    var dataMatkul = cariMatkulById(idMatkul);

    if (!dataMatkul) {
        alert("Data mata kuliah tidak ditemukan.");
        window.location.href = "index.html";
    } else {
        document.getElementById("subtitleEdit").textContent =
            "Perbarui mata kuliah #" + dataMatkul.id + " · update.html?id=" + dataMatkul.id;
        document.getElementById("code").value = dataMatkul.code;
        document.getElementById("name").value = dataMatkul.name;
        document.getElementById("study_program_id").value = dataMatkul.study_program_id;
        document.getElementById("semester").value = dataMatkul.semester;
    }

    document.getElementById("updateCourseForm").addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validasiFormMatkul()) {
            return;
        }

        var semuaMatkul = ambilData(KEY_COURSES);
        for (var i = 0; i < semuaMatkul.length; i++) {
            if (Number(semuaMatkul[i].id) === idMatkul) {
                semuaMatkul[i].code = document.getElementById("code").value.trim();
                semuaMatkul[i].name = document.getElementById("name").value.trim();
                semuaMatkul[i].study_program_id = Number(document.getElementById("study_program_id").value);
                semuaMatkul[i].semester = Number(document.getElementById("semester").value);
                break;
            }
        }

        simpanData(KEY_COURSES, semuaMatkul);
        window.location.href = "index.html";
    });
}
