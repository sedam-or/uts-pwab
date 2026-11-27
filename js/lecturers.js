/*
 * File: js/lecturers.js
 * Menangani halaman Daftar Dosen (index.html), Tambah Dosen (create.html), dan Edit Dosen (update.html).
 */

cekSesiLogin("../login.html");
siapkanTombolKeluar("../login.html");

// Mengisi pilihan dropdown Program Studi (dipakai di filter index & form create/update)
function isiDropdownProdi(selectId, labelDefault) {
    var selectEl = document.getElementById(selectId);
    if (!selectEl) {
        return;
    }
    var programs = ambilData(KEY_PROGRAMS);
    selectEl.innerHTML = '<option value="">' + labelDefault + "</option>";
    for (var i = 0; i < programs.length; i++) {
        var option = document.createElement("option");
        option.value = programs[i].id;
        option.textContent = programs[i].name;
        selectEl.appendChild(option);
    }
}

// Validasi form Tambah / Edit Dosen
function validasiFormDosen(isEdit) {
    var nuptkEl = document.getElementById("nuptk");
    var nikEl = document.getElementById("nik");
    var emailEl = document.getElementById("email");
    var passwordEl = document.getElementById("password");
    var phoneEl = document.getElementById("phone_no");
    var homebaseEl = document.getElementById("homebase_id");

    // Hapus class is-invalid terlebih dahulu
    var semuaField = [nuptkEl, nikEl, emailEl, passwordEl, phoneEl, homebaseEl];
    for (var i = 0; i < semuaField.length; i++) {
        semuaField[i].classList.remove("is-invalid");
    }

    var valid = true;

    // 1. Validasi NUPTK: wajib tepat 16 digit angka
    if (!/^\d{16}$/.test(nuptkEl.value.trim())) {
        nuptkEl.classList.add("is-invalid");
        valid = false;
    }

    // 2. Validasi NIK: wajib tepat 16 digit angka
    if (!/^\d{16}$/.test(nikEl.value.trim())) {
        nikEl.classList.add("is-invalid");
        valid = false;
    }

    // 3. Validasi Email: wajib format email valid
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
        emailEl.classList.add("is-invalid");
        valid = false;
    }

    // 4. Validasi Password: wajib minimal 8 karakter (huruf & angka) saat tambah; opsional saat edit
    var pwVal = passwordEl.value;
    var punyaHuruf = /[A-Za-z]/.test(pwVal);
    var punyaAngka = /[0-9]/.test(pwVal);
    if (!isEdit) {
        if (pwVal.length < 8 || !punyaHuruf || !punyaAngka) {
            passwordEl.classList.add("is-invalid");
            valid = false;
        }
    } else {
        if (pwVal !== "" && (pwVal.length < 8 || !punyaHuruf || !punyaAngka)) {
            passwordEl.classList.add("is-invalid");
            valid = false;
        }
    }

    // 5. Validasi No. HP: wajib 10-13 digit angka, diawali 08
    if (!/^08\d{8,11}$/.test(phoneEl.value.trim())) {
        phoneEl.classList.add("is-invalid");
        valid = false;
    }

    // 6. Validasi Homebase: wajib dipilih
    if (homebaseEl.value === "") {
        homebaseEl.classList.add("is-invalid");
        valid = false;
    }

    return valid;
}

// ==========================================
// HALAMAN DAFTAR DOSEN (lecturers/index.html)
// ==========================================
if (document.getElementById("lecturersTableBody")) {
    var halamanSekarang = 1;
    var perHalaman = 5;

    isiDropdownProdi("filterHomebase", "Semua homebase");

    function tampilkanDaftarDosen() {
        var semuaDosen = ambilData(KEY_LECTURERS);
        var kataCari = document.getElementById("searchDosen").value.trim().toLowerCase();
        var filterProdi = document.getElementById("filterHomebase").value;

        // Saring data berdasarkan pencarian NUPTK / NIK / email dan filter homebase
        var hasilFilter = [];
        for (var i = 0; i < semuaDosen.length; i++) {
            var d = semuaDosen[i];
            var cocokCari =
                d.nuptk.toLowerCase().indexOf(kataCari) !== -1 ||
                d.nik.toLowerCase().indexOf(kataCari) !== -1 ||
                d.email.toLowerCase().indexOf(kataCari) !== -1;

            var cocokProdi = filterProdi === "" || Number(d.homebase_id) === Number(filterProdi);

            if (cocokCari && cocokProdi) {
                hasilFilter.push(d);
            }
        }

        var totalHalaman = Math.max(1, Math.ceil(hasilFilter.length / perHalaman));
        if (halamanSekarang > totalHalaman) {
            halamanSekarang = totalHalaman;
        }

        var indeksMulai = (halamanSekarang - 1) * perHalaman;
        var dataHalaman = hasilFilter.slice(indeksMulai, indeksMulai + perHalaman);

        var tbody = document.getElementById("lecturersTableBody");
        var mobileList = document.getElementById("lecturersMobileList");
        tbody.innerHTML = "";
        mobileList.innerHTML = "";

        if (dataHalaman.length === 0) {
            tbody.innerHTML =
                '<tr><td colspan="7" class="text-center text-muted py-4">Tidak ada data dosen yang sesuai.</td></tr>';
            mobileList.innerHTML =
                '<div class="text-center text-muted py-4">Tidak ada data dosen yang sesuai.</div>';
        } else {
            for (var j = 0; j < dataHalaman.length; j++) {
                var dosen = dataHalaman[j];
                var nomor = indeksMulai + j + 1;
                var namaProdi = cariNamaProdi(dosen.homebase_id);

                // Baris tabel untuk layar desktop/tablet
                var tr = document.createElement("tr");
                tr.innerHTML =
                    "<td>" + nomor + "</td>" +
                    "<td>" + dosen.nuptk + "</td>" +
                    "<td>" + dosen.nik + "</td>" +
                    "<td>" + dosen.email + "</td>" +
                    "<td>" + dosen.phone_no + "</td>" +
                    '<td><span class="badge rounded-pill badge-soft">' + namaProdi + "</span></td>" +
                    '<td class="text-nowrap">' +
                    '<a href="update.html?id=' + dosen.id + '" class="btn btn-outline-primary btn-sm me-1">Edit</a>' +
                    '<button type="button" class="btn btn-outline-danger btn-sm btn-hapus" data-id="' + dosen.id + '">Hapus</button>' +
                    "</td>";
                tbody.appendChild(tr);

                // Kartu bertumpuk untuk layar smartphone (< 768px)
                var card = document.createElement("div");
                card.className = "mobile-data-card";
                card.innerHTML =
                    '<div class="mobile-data-row"><span class="mobile-data-label">NO</span><span class="fw-semibold">' + nomor + "</span></div>" +
                    '<div class="mobile-data-row"><span class="mobile-data-label">NUPTK</span><span class="fw-medium">' + dosen.nuptk + "</span></div>" +
                    '<div class="mobile-data-row"><span class="mobile-data-label">NIK</span><span>' + dosen.nik + "</span></div>" +
                    '<div class="mobile-data-row"><span class="mobile-data-label">EMAIL</span><span class="text-break text-end">' + dosen.email + "</span></div>" +
                    '<div class="mobile-data-row"><span class="mobile-data-label">NO. HP</span><span>' + dosen.phone_no + "</span></div>" +
                    '<div class="mobile-data-row align-items-center mb-2"><span class="mobile-data-label">HOMEBASE</span><span class="badge rounded-pill badge-soft">' + namaProdi + "</span></div>" +
                    '<div class="row g-2">' +
                    '  <div class="col-6"><a href="update.html?id=' + dosen.id + '" class="btn btn-outline-primary btn-sm w-100">Edit</a></div>' +
                    '  <div class="col-6"><button type="button" class="btn btn-outline-danger btn-sm w-100 btn-hapus" data-id="' + dosen.id + '">Hapus</button></div>' +
                    "</div>";
                mobileList.appendChild(card);
            }
        }

        // Pasang event confirm() pada tombol Hapus
        var tombolHapus = document.querySelectorAll(".btn-hapus");
        for (var k = 0; k < tombolHapus.length; k++) {
            tombolHapus[k].addEventListener("click", function () {
                var idHapus = Number(this.getAttribute("data-id"));
                if (confirm("Apakah Anda yakin ingin menghapus data dosen ini?")) {
                    hapusDosen(idHapus);
                }
            });
        }

        renderPagination("paginationControls", "paginationInfo", hasilFilter.length, halamanSekarang, perHalaman, function (halBaru) {
            halamanSekarang = halBaru;
            tampilkanDaftarDosen();
        });
    }

    function hapusDosen(idTarget) {
        var daftar = ambilData(KEY_LECTURERS);
        var daftarBaru = [];
        for (var i = 0; i < daftar.length; i++) {
            if (Number(daftar[i].id) !== idTarget) {
                daftarBaru.push(daftar[i]);
            }
        }
        simpanData(KEY_LECTURERS, daftarBaru);
        tampilkanDaftarDosen();
    }

    document.getElementById("searchDosen").addEventListener("input", function () {
        halamanSekarang = 1;
        tampilkanDaftarDosen();
    });

    document.getElementById("filterHomebase").addEventListener("change", function () {
        halamanSekarang = 1;
        tampilkanDaftarDosen();
    });

    tampilkanDaftarDosen();
}

// ==========================================
// HALAMAN TAMBAH DOSEN (lecturers/create.html)
// ==========================================
if (document.getElementById("createLecturerForm")) {
    isiDropdownProdi("homebase_id", "— Pilih program studi —");

    document.getElementById("createLecturerForm").addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validasiFormDosen(false)) {
            return;
        }

        var daftarDosen = ambilData(KEY_LECTURERS);
        var dosenBaru = {
            id: buatIdBaru(daftarDosen),
            nuptk: document.getElementById("nuptk").value.trim(),
            nik: document.getElementById("nik").value.trim(),
            email: document.getElementById("email").value.trim(),
            password: document.getElementById("password").value,
            phone_no: document.getElementById("phone_no").value.trim(),
            homebase_id: Number(document.getElementById("homebase_id").value)
        };

        daftarDosen.push(dosenBaru);
        simpanData(KEY_LECTURERS, daftarDosen);
        window.location.href = "index.html";
    });
}

// ==========================================
// HALAMAN EDIT DOSEN (lecturers/update.html)
// ==========================================
if (document.getElementById("updateLecturerForm")) {
    isiDropdownProdi("homebase_id", "— Pilih program studi —");

    // Ambil parameter ?id= dari URL
    var params = new URLSearchParams(window.location.search);
    var idDosen = Number(params.get("id"));
    var dataDosen = cariDosenById(idDosen);

    if (!dataDosen) {
        alert("Data dosen tidak ditemukan.");
        window.location.href = "index.html";
    } else {
        document.getElementById("subtitleEdit").textContent =
            "Perbarui data dosen #" + dataDosen.id + " · update.html?id=" + dataDosen.id;

        // Isi otomatis semua field kecuali password
        document.getElementById("nuptk").value = dataDosen.nuptk;
        document.getElementById("nik").value = dataDosen.nik;
        document.getElementById("email").value = dataDosen.email;
        document.getElementById("phone_no").value = dataDosen.phone_no;
        document.getElementById("homebase_id").value = dataDosen.homebase_id;
    }

    document.getElementById("updateLecturerForm").addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validasiFormDosen(true)) {
            return;
        }

        var daftarDosen = ambilData(KEY_LECTURERS);
        for (var i = 0; i < daftarDosen.length; i++) {
            if (Number(daftarDosen[i].id) === idDosen) {
                daftarDosen[i].nuptk = document.getElementById("nuptk").value.trim();
                daftarDosen[i].nik = document.getElementById("nik").value.trim();
                daftarDosen[i].email = document.getElementById("email").value.trim();
                daftarDosen[i].phone_no = document.getElementById("phone_no").value.trim();
                daftarDosen[i].homebase_id = Number(document.getElementById("homebase_id").value);

                // Ubah password hanya jika kolom Password Baru diisi
                var pwBaru = document.getElementById("password").value;
                if (pwBaru !== "") {
                    daftarDosen[i].password = pwBaru;
                }
                break;
            }
        }

        simpanData(KEY_LECTURERS, daftarDosen);
        window.location.href = "index.html";
    });
}
