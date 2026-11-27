/*
 * File: js/app.js
 * Logika utama SIAKAD dengan prinsip KISS (Keep It Simple & Small):
 * fungsi bantu ditulis sekali di atas lalu dipakai ulang di semua halaman.
 */

// ==================================================
// 1. FUNGSI BANTU YANG DIPAKAI ULANG (REUSABLE)
// ==================================================

// Ambil parameter dari URL, contoh: ambilParam("id")
function ambilParam(nama) {
    return new URLSearchParams(window.location.search).get(nama);
}

// Isi pilihan <select> secara dinamis
function isiSelect(selectId, daftar, labelDefault, formatTeks) {
    var el = document.getElementById(selectId);
    if (!el) return;

    el.innerHTML = '<option value="">' + labelDefault + "</option>";
    for (var i = 0; i < daftar.length; i++) {
        var opt = document.createElement("option");
        opt.value = daftar[i].id;
        opt.textContent = formatTeks ? formatTeks(daftar[i]) : daftar[i].name;
        el.appendChild(opt);
    }
}

// Tandai input valid / tidak valid dengan class Bootstrap .is-invalid
function cekField(el, kondisiBenar) {
    if (kondisiBenar) {
        el.classList.remove("is-invalid");
        return true;
    }
    el.classList.add("is-invalid");
    return false;
}

// Hapus data berdasarkan id dengan confirm() lalu render ulang tabel
function hapusById(kunci, idTarget, pesan, renderUlang) {
    if (!confirm(pesan)) return;

    var daftar = ambilData(kunci);
    var baru = [];
    for (var i = 0; i < daftar.length; i++) {
        if (Number(daftar[i].id) !== Number(idTarget)) {
            baru.push(daftar[i]);
        }
    }
    simpanData(kunci, baru);
    renderUlang();
}

// ==================================================
// 2. LAYOUT SIDEBAR & TOPBAR (DIPAKAI SEMUA HALAMAN)
// ==================================================

function buatHtmlMenuSidebar(prefix, root, menuAktif, subAktif) {
    function clsBtn(nama) {
        return "sidebar-menu-btn" + (menuAktif === nama ? " active" : "");
    }
    function clsShow(nama) {
        return "collapse" + (menuAktif === nama ? " show" : "") + " mt-1";
    }
    function linkSub(href, kode, label) {
        var aktif = subAktif === kode;
        var dot = aktif ? '<span class="dot"></span>' : "";
        return '<a href="' + href + '" class="sidebar-sublink' + (aktif ? " active" : "") + '">' + dot + label + "</a>";
    }

    return (
        '<div class="sidebar-heading mb-2 px-1">Menu Utama</div>' +
        '<div class="mb-1">' +
        '  <button class="' + clsBtn("lecturers") + '" type="button" data-bs-toggle="collapse" data-bs-target="#' + prefix + 'Dosen">' +
        '    <span><i class="bi bi-people me-2"></i>Manajemen Dosen</span><i class="bi bi-chevron-down small"></i>' +
        "  </button>" +
        '  <div class="' + clsShow("lecturers") + '" id="' + prefix + 'Dosen">' +
             linkSub(root + "/lecturers/index.html", "lecturers-index", "Daftar Dosen") +
             linkSub(root + "/lecturers/create.html", "lecturers-create", "Tambah Dosen") +
        "  </div>" +
        "</div>" +
        '<div class="mb-1">' +
        '  <button class="' + clsBtn("programs") + '" type="button" data-bs-toggle="collapse" data-bs-target="#' + prefix + 'Prodi">' +
        '    <span><i class="bi bi-building me-2"></i>Manajemen Program Studi</span><i class="bi bi-chevron-down small"></i>' +
        "  </button>" +
        '  <div class="' + clsShow("programs") + '" id="' + prefix + 'Prodi">' +
             linkSub(root + "/programs/index.html", "programs-index", "Daftar Prodi") +
             linkSub(root + "/programs/create.html", "programs-create", "Tambah Prodi") +
        "  </div>" +
        "</div>" +
        '<div class="mb-3">' +
        '  <button class="' + clsBtn("courses") + '" type="button" data-bs-toggle="collapse" data-bs-target="#' + prefix + 'Matkul">' +
        '    <span><i class="bi bi-book me-2"></i>Manajemen Mata Kuliah</span><i class="bi bi-chevron-down small"></i>' +
        "  </button>" +
        '  <div class="' + clsShow("courses") + '" id="' + prefix + 'Matkul">' +
             linkSub(root + "/courses/index.html", "courses-index", "Daftar Mata Kuliah") +
             linkSub(root + "/courses/create.html", "courses-create", "Tambah Mata Kuliah") +
        "  </div>" +
        "</div>" +
        '<div class="mt-auto pt-3 border-top">' +
        '  <div class="sidebar-heading mb-2 px-1">Akun</div>' +
        '  <a href="#" class="sidebar-menu-btn text-decoration-none btn-logout">' +
        '    <span><i class="bi bi-box-arrow-left me-2"></i>Keluar</span>' +
        "  </a>" +
        "</div>"
    );
}

function siapkanLayout() {
    var sidebarBox = document.getElementById("sidebarContainer");
    var topbarBox = document.getElementById("topbarContainer");
    if (!sidebarBox || !topbarBox) return;

    var root = document.body.getAttribute("data-root") || "..";
    var userEmail = localStorage.getItem(KEY_USER_LOGIN);
    if (!userEmail) {
        window.location.href = root + "/login.html";
        return;
    }

    var menuAktif = document.body.getAttribute("data-menu") || "";
    var subAktif = document.body.getAttribute("data-sub") || "";
    var breadcrumb = document.body.getAttribute("data-breadcrumb") || "";

    var logoHtml =
        '<div class="logo-box"><i class="bi bi-mortarboard-fill"></i></div>' +
        '<div><div class="fw-bold lh-sm">SIAKAD</div><div class="text-muted small">Sistem Akademik Prodi</div></div>';

    // Sidebar desktop + offcanvas mobile menggunakan menu yang sama
    sidebarBox.innerHTML =
        '<aside class="sidebar-desktop d-none d-lg-flex flex-column p-3">' +
        '  <div class="d-flex align-items-center gap-2 pb-3 mb-3 border-bottom">' + logoHtml + "</div>" +
           buatHtmlMenuSidebar("d", root, menuAktif, subAktif) +
        "</aside>" +
        '<div class="offcanvas offcanvas-start" tabindex="-1" id="sidebarMobile">' +
        '  <div class="offcanvas-header border-bottom">' +
        '    <div class="d-flex align-items-center gap-2">' + logoHtml + "</div>" +
        '    <button type="button" class="btn-close" data-bs-dismiss="offcanvas"></button>' +
        "  </div>" +
        '  <div class="offcanvas-body d-flex flex-column p-3">' +
             buatHtmlMenuSidebar("m", root, menuAktif, subAktif) +
        "  </div>" +
        "</div>";

    // Topbar
    topbarBox.innerHTML =
        '<header class="topbar px-3 px-lg-4 d-flex align-items-center justify-content-between">' +
        '  <div class="d-flex align-items-center gap-2">' +
        '    <button class="btn btn-outline-primary btn-sm d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#sidebarMobile">' +
        '      <i class="bi bi-list fs-5"></i>' +
        "    </button>" +
        '    <span class="fw-bold d-lg-none">SIAKAD</span>' +
        '    <nav class="d-none d-lg-block small text-muted">' + breadcrumb + "</nav>" +
        "  </div>" +
        '  <div class="d-flex align-items-center gap-2">' +
        '    <span class="small text-dark d-none d-sm-inline">' + userEmail + "</span>" +
        '    <div class="user-avatar">' + userEmail.charAt(0).toUpperCase() + "</div>" +
        "  </div>" +
        "</header>";

    // Pasang aksi logout pada semua tombol Keluar
    var tombolKeluar = document.querySelectorAll(".btn-logout");
    for (var i = 0; i < tombolKeluar.length; i++) {
        tombolKeluar[i].addEventListener("click", function (event) {
            event.preventDefault();
            if (confirm("Apakah Anda yakin ingin keluar dari SIAKAD?")) {
                localStorage.removeItem(KEY_USER_LOGIN);
                window.location.href = root + "/login.html";
            }
        });
    }
}

siapkanLayout();

// ==================================================
// 3. HALAMAN LOGIN (login.html)
// ==================================================

if (document.getElementById("loginForm")) {
    if (localStorage.getItem(KEY_USER_LOGIN)) {
        window.location.href = "lecturers/index.html";
    }

    var emailInput = document.getElementById("email");
    var passwordInput = document.getElementById("password");
    var togglePassword = document.getElementById("togglePassword");
    var loginAlert = document.getElementById("loginAlert");

    togglePassword.addEventListener("change", function () {
        passwordInput.type = togglePassword.checked ? "text" : "password";
    });

    document.getElementById("loginForm").addEventListener("submit", function (event) {
        event.preventDefault();
        loginAlert.classList.add("d-none");

        var emailVal = emailInput.value.trim();
        var pwVal = passwordInput.value;

        var okEmail = cekField(emailInput, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal));
        var okPw = cekField(passwordInput, pwVal.length >= 8);
        if (!okEmail || !okPw) return;

        var cocok = emailVal === "admin@kampus.ac.id" && pwVal === "password123";
        if (!cocok) {
            var dosenList = ambilData(KEY_LECTURERS);
            for (var i = 0; i < dosenList.length; i++) {
                if (dosenList[i].email === emailVal && dosenList[i].password === pwVal) {
                    cocok = true;
                    break;
                }
            }
        }

        if (cocok) {
            localStorage.setItem(KEY_USER_LOGIN, emailVal);
            window.location.href = "lecturers/index.html";
        } else {
            loginAlert.textContent = "Email atau password salah. Coba admin@kampus.ac.id / password123.";
            loginAlert.classList.remove("d-none");
        }
    });
}

// ==================================================
// 4. MANAJEMEN DOSEN (lecturers/)
// ==================================================

function validasiDosen(isEdit) {
    var nuptk = document.getElementById("nuptk");
    var nik = document.getElementById("nik");
    var email = document.getElementById("email");
    var pw = document.getElementById("password");
    var hp = document.getElementById("phone_no");
    var hb = document.getElementById("homebase_id");

    var pwVal = pw.value;
    var pwValid = /[A-Za-z]/.test(pwVal) && /[0-9]/.test(pwVal) && pwVal.length >= 8;
    var okPw = isEdit ? (pwVal === "" || pwValid) : pwValid;

    var v1 = cekField(nuptk, /^\d{16}$/.test(nuptk.value.trim()));
    var v2 = cekField(nik, /^\d{16}$/.test(nik.value.trim()));
    var v3 = cekField(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
    var v4 = cekField(pw, okPw);
    var v5 = cekField(hp, /^08\d{8,11}$/.test(hp.value.trim()));
    var v6 = cekField(hb, hb.value !== "");
    return v1 && v2 && v3 && v4 && v5 && v6;
}

if (document.getElementById("lecturersTableBody")) {
    isiSelect("filterHomebase", ambilData(KEY_PROGRAMS), "Semua homebase");

    window.renderDosen = function () {
        var semua = ambilData(KEY_LECTURERS);
        var cari = document.getElementById("searchDosen").value.trim().toLowerCase();
        var homebase = document.getElementById("filterHomebase").value;
        var tbody = document.getElementById("lecturersTableBody");
        tbody.innerHTML = "";

        var no = 1;
        for (var i = 0; i < semua.length; i++) {
            var d = semua[i];
            var cocokCari = d.nuptk.indexOf(cari) !== -1 || d.nik.indexOf(cari) !== -1 || d.email.toLowerCase().indexOf(cari) !== -1;
            var cocokProdi = homebase === "" || Number(d.homebase_id) === Number(homebase);

            if (cocokCari && cocokProdi) {
                var tr = document.createElement("tr");
                tr.innerHTML =
                    "<td>" + no++ + "</td>" +
                    "<td>" + d.nuptk + "</td>" +
                    "<td>" + d.nik + "</td>" +
                    "<td>" + d.email + "</td>" +
                    "<td>" + d.phone_no + "</td>" +
                    '<td><span class="badge rounded-pill badge-soft">' + cariNamaProdi(d.homebase_id) + "</span></td>" +
                    '<td class="text-nowrap">' +
                    '<a href="update.html?id=' + d.id + '" class="btn btn-outline-primary btn-sm me-1">Edit</a>' +
                    '<button type="button" class="btn btn-outline-danger btn-sm" onclick="hapusById(KEY_LECTURERS,' + d.id + ',\'Hapus data dosen ini?\', renderDosen)">Hapus</button>' +
                    "</td>";
                tbody.appendChild(tr);
            }
        }

        if (tbody.innerHTML === "") {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">Tidak ada data dosen.</td></tr>';
        }
    }

    document.getElementById("searchDosen").addEventListener("input", renderDosen);
    document.getElementById("filterHomebase").addEventListener("change", renderDosen);
    renderDosen();
}

if (document.getElementById("createLecturerForm")) {
    isiSelect("homebase_id", ambilData(KEY_PROGRAMS), "— Pilih program studi —");

    document.getElementById("createLecturerForm").addEventListener("submit", function (event) {
        event.preventDefault();
        if (!validasiDosen(false)) return;

        var daftar = ambilData(KEY_LECTURERS);
        daftar.push({
            id: buatIdBaru(daftar),
            nuptk: document.getElementById("nuptk").value.trim(),
            nik: document.getElementById("nik").value.trim(),
            email: document.getElementById("email").value.trim(),
            password: document.getElementById("password").value,
            phone_no: document.getElementById("phone_no").value.trim(),
            homebase_id: Number(document.getElementById("homebase_id").value)
        });
        simpanData(KEY_LECTURERS, daftar);
        window.location.href = "index.html";
    });
}

if (document.getElementById("updateLecturerForm")) {
    isiSelect("homebase_id", ambilData(KEY_PROGRAMS), "— Pilih program studi —");
    var idEditDosen = Number(ambilParam("id"));
    var dataDosen = cariDosenById(idEditDosen);

    if (!dataDosen) {
        alert("Data dosen tidak ditemukan.");
        window.location.href = "index.html";
    } else {
        document.getElementById("subtitleEdit").textContent = "Perbarui data dosen #" + dataDosen.id + " · update.html?id=" + dataDosen.id;
        document.getElementById("nuptk").value = dataDosen.nuptk;
        document.getElementById("nik").value = dataDosen.nik;
        document.getElementById("email").value = dataDosen.email;
        document.getElementById("phone_no").value = dataDosen.phone_no;
        document.getElementById("homebase_id").value = dataDosen.homebase_id;
    }

    document.getElementById("updateLecturerForm").addEventListener("submit", function (event) {
        event.preventDefault();
        if (!validasiDosen(true)) return;

        var daftar = ambilData(KEY_LECTURERS);
        for (var i = 0; i < daftar.length; i++) {
            if (Number(daftar[i].id) === idEditDosen) {
                daftar[i].nuptk = document.getElementById("nuptk").value.trim();
                daftar[i].nik = document.getElementById("nik").value.trim();
                daftar[i].email = document.getElementById("email").value.trim();
                daftar[i].phone_no = document.getElementById("phone_no").value.trim();
                daftar[i].homebase_id = Number(document.getElementById("homebase_id").value);
                if (document.getElementById("password").value !== "") {
                    daftar[i].password = document.getElementById("password").value;
                }
                break;
            }
        }
        simpanData(KEY_LECTURERS, daftar);
        window.location.href = "index.html";
    });
}

// ==================================================
// 5. MANAJEMEN PROGRAM STUDI (programs/)
// ==================================================

function validasiProdi() {
    var nameEl = document.getElementById("name");
    var panjang = nameEl.value.trim().length;
    return cekField(nameEl, panjang >= 3 && panjang <= 100);
}

if (document.getElementById("programsTableBody")) {
    window.renderProdi = function () {
        var semua = ambilData(KEY_PROGRAMS);
        var cari = document.getElementById("searchProdi").value.trim().toLowerCase();
        var tbody = document.getElementById("programsTableBody");
        tbody.innerHTML = "";

        var no = 1;
        for (var i = 0; i < semua.length; i++) {
            var p = semua[i];
            if (p.name.toLowerCase().indexOf(cari) !== -1) {
                var tr = document.createElement("tr");
                tr.innerHTML =
                    "<td>" + no++ + "</td>" +
                    '<td class="fw-semibold">' + p.name + "</td>" +
                    '<td class="text-nowrap">' +
                    '<a href="organizers/index.html?program_id=' + p.id + '" class="btn btn-primary btn-sm me-1">Pengaturan</a>' +
                    '<a href="update.html?id=' + p.id + '" class="btn btn-outline-primary btn-sm me-1">Edit</a>' +
                    '<button type="button" class="btn btn-outline-danger btn-sm" onclick="hapusById(KEY_PROGRAMS,' + p.id + ',\'Hapus program studi ini?\', renderProdi)">Hapus</button>' +
                    "</td>";
                tbody.appendChild(tr);
            }
        }

        if (tbody.innerHTML === "") {
            tbody.innerHTML = '<tr><td colspan="3" class="text-center text-muted py-4">Tidak ada data program studi.</td></tr>';
        }
    }

    document.getElementById("searchProdi").addEventListener("input", renderProdi);
    renderProdi();
}

if (document.getElementById("createProgramForm")) {
    document.getElementById("createProgramForm").addEventListener("submit", function (event) {
        event.preventDefault();
        if (!validasiProdi()) return;

        var daftar = ambilData(KEY_PROGRAMS);
        daftar.push({ id: buatIdBaru(daftar), name: document.getElementById("name").value.trim() });
        simpanData(KEY_PROGRAMS, daftar);
        window.location.href = "index.html";
    });
}

if (document.getElementById("updateProgramForm")) {
    var idEditProdi = Number(ambilParam("id"));
    var daftarProdi = ambilData(KEY_PROGRAMS);
    var prodiTerpilih = null;
    for (var pIdx = 0; pIdx < daftarProdi.length; pIdx++) {
        if (Number(daftarProdi[pIdx].id) === idEditProdi) prodiTerpilih = daftarProdi[pIdx];
    }

    if (!prodiTerpilih) {
        alert("Data prodi tidak ditemukan.");
        window.location.href = "index.html";
    } else {
        document.getElementById("subtitleEdit").textContent = "Perbarui program studi #" + prodiTerpilih.id + " · update.html?id=" + prodiTerpilih.id;
        document.getElementById("name").value = prodiTerpilih.name;
    }

    document.getElementById("updateProgramForm").addEventListener("submit", function (event) {
        event.preventDefault();
        if (!validasiProdi()) return;

        var semua = ambilData(KEY_PROGRAMS);
        for (var i = 0; i < semua.length; i++) {
            if (Number(semua[i].id) === idEditProdi) {
                semua[i].name = document.getElementById("name").value.trim();
                break;
            }
        }
        simpanData(KEY_PROGRAMS, semua);
        window.location.href = "index.html";
    });
}

// ==================================================
// 6. PEJABAT PRODI (programs/organizers/)
// ==================================================

function siapkanRadioJabatan() {
    var radios = document.querySelectorAll('input[name="position"]');
    function updateCard() {
        for (var i = 0; i < radios.length; i++) {
            radios[i].closest(".radio-card").classList.toggle("selected", radios[i].checked);
        }
    }
    for (var i = 0; i < radios.length; i++) {
        radios[i].addEventListener("change", updateCard);
    }
    updateCard();
}

function validasiPejabat() {
    var dosen = document.getElementById("lecturer_id");
    var mulai = document.getElementById("start_date");
    var selesai = document.getElementById("end_date");
    var posError = document.getElementById("positionError");
    var posDipilih = document.querySelector('input[name="position"]:checked');

    posError.classList.toggle("d-none", Boolean(posDipilih));
    var okTanggalSelesai = selesai.value !== "" && (mulai.value === "" || selesai.value > mulai.value);

    var v1 = cekField(dosen, dosen.value !== "");
    var v2 = Boolean(posDipilih);
    var v3 = cekField(mulai, mulai.value !== "");
    var v4 = cekField(selesai, okTanggalSelesai);
    return v1 && v2 && v3 && v4;
}

if (document.getElementById("organizersTableBody")) {
    var progId = Number(ambilParam("program_id")) || 1;
    document.getElementById("infoProdiName").textContent = cariNamaProdi(progId);
    document.getElementById("btnTambahPejabat").href = "create.html?program_id=" + progId;

    window.renderPejabat = function () {
        var semua = ambilData(KEY_ORGANIZERS);
        var tbody = document.getElementById("organizersTableBody");
        tbody.innerHTML = "";

        var ketua = "-";
        var ketuaMax = "";
        var sek = "-";
        var sekMax = "";
        var no = 1;

        for (var i = 0; i < semua.length; i++) {
            var o = semua[i];
            if (Number(o.study_program_id) !== progId) continue;

            var dosen = cariDosenById(o.lecturer_id);
            var nuptk = dosen ? dosen.nuptk : "-";
            var email = dosen ? dosen.email : "-";

            if (o.position === "chief" && o.end_date >= ketuaMax) {
                ketuaMax = o.end_date;
                ketua = email;
            }
            if (o.position === "secretary" && o.end_date >= sekMax) {
                sekMax = o.end_date;
                sek = email;
            }

            var badge = o.position === "chief"
                ? '<span class="badge rounded-pill badge-soft-primary">Ketua · chief</span>'
                : '<span class="badge rounded-pill badge-soft">Sekretaris · secretary</span>';

            var tr = document.createElement("tr");
            tr.innerHTML =
                "<td>" + no++ + "</td>" +
                '<td><div class="fw-medium">' + nuptk + '</div><div class="small text-muted">' + email + "</div></td>" +
                "<td>" + badge + "</td>" +
                "<td>" + o.start_date + "</td>" +
                "<td>" + o.end_date + "</td>" +
                '<td class="text-nowrap">' +
                '<a href="update.html?id=' + o.id + "&program_id=" + progId + '" class="btn btn-outline-primary btn-sm me-1">Edit</a>' +
                '<button type="button" class="btn btn-outline-danger btn-sm" onclick="hapusById(KEY_ORGANIZERS,' + o.id + ',\'Hapus pejabat prodi ini?\', renderPejabat)">Hapus</button>' +
                "</td>";
            tbody.appendChild(tr);
        }

        document.getElementById("infoKetuaAktif").textContent = ketua;
        document.getElementById("infoSekretarisAktif").textContent = sek;

        if (tbody.innerHTML === "") {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">Belum ada pejabat prodi.</td></tr>';
        }
    }

    renderPejabat();
}

if (document.getElementById("createOrganizerForm") || document.getElementById("updateOrganizerForm")) {
    var progIdForm = Number(ambilParam("program_id")) || 1;
    isiSelect("lecturer_id", ambilData(KEY_LECTURERS), "— Pilih dosen (NUPTK — email) —", function (d) {
        return d.nuptk + " — " + d.email;
    });
    document.getElementById("btnBatal").href = "index.html?program_id=" + progIdForm;
    document.getElementById("subtitleProdi").textContent = "Program Studi: " + cariNamaProdi(progIdForm);

    if (document.getElementById("createOrganizerForm")) {
        siapkanRadioJabatan();
        document.getElementById("createOrganizerForm").addEventListener("submit", function (event) {
            event.preventDefault();
            if (!validasiPejabat()) return;

            var daftar = ambilData(KEY_ORGANIZERS);
            daftar.push({
                id: buatIdBaru(daftar),
                study_program_id: progIdForm,
                lecturer_id: Number(document.getElementById("lecturer_id").value),
                start_date: document.getElementById("start_date").value,
                end_date: document.getElementById("end_date").value,
                position: document.querySelector('input[name="position"]:checked').value
            });
            simpanData(KEY_ORGANIZERS, daftar);
            window.location.href = "index.html?program_id=" + progIdForm;
        });
    }

    if (document.getElementById("updateOrganizerForm")) {
        var idEditOrg = Number(ambilParam("id"));
        var listOrg = ambilData(KEY_ORGANIZERS);
        var orgTerpilih = null;
        for (var i = 0; i < listOrg.length; i++) {
            if (Number(listOrg[i].id) === idEditOrg) orgTerpilih = listOrg[i];
        }

        if (!orgTerpilih) {
            alert("Data pejabat tidak ditemukan.");
            window.location.href = "index.html?program_id=" + progIdForm;
        } else {
            progIdForm = Number(orgTerpilih.study_program_id);
            document.getElementById("btnBatal").href = "index.html?program_id=" + progIdForm;
            document.getElementById("subtitleProdi").textContent = "Program Studi: " + cariNamaProdi(progIdForm) + " · update.html?id=" + orgTerpilih.id;
            document.getElementById("lecturer_id").value = orgTerpilih.lecturer_id;
            document.querySelector('input[name="position"][value="' + orgTerpilih.position + '"]').checked = true;
            document.getElementById("start_date").value = orgTerpilih.start_date;
            document.getElementById("end_date").value = orgTerpilih.end_date;
        }
        siapkanRadioJabatan();

        document.getElementById("updateOrganizerForm").addEventListener("submit", function (event) {
            event.preventDefault();
            if (!validasiPejabat()) return;

            var semua = ambilData(KEY_ORGANIZERS);
            for (var j = 0; j < semua.length; j++) {
                if (Number(semua[j].id) === idEditOrg) {
                    semua[j].lecturer_id = Number(document.getElementById("lecturer_id").value);
                    semua[j].position = document.querySelector('input[name="position"]:checked').value;
                    semua[j].start_date = document.getElementById("start_date").value;
                    semua[j].end_date = document.getElementById("end_date").value;
                    break;
                }
            }
            simpanData(KEY_ORGANIZERS, semua);
            window.location.href = "index.html?program_id=" + progIdForm;
        });
    }
}

// ==================================================
// 7. MANAJEMEN MATA KULIAH (courses/)
// ==================================================

function isiSelectSemester(selectId, labelDefault) {
    var daftarSem = [];
    for (var s = 1; s <= 8; s++) {
        daftarSem.push({ id: s, name: "Semester " + s });
    }
    isiSelect(selectId, daftarSem, labelDefault);
}

function validasiMatkul() {
    var code = document.getElementById("code");
    var name = document.getElementById("name");
    var prodi = document.getElementById("study_program_id");
    var sem = document.getElementById("semester");
    var semNum = Number(sem.value);

    var v1 = cekField(code, /^[A-Z0-9]{5,8}$/.test(code.value.trim()));
    var v2 = cekField(name, name.value.trim().length >= 3);
    var v3 = cekField(prodi, prodi.value !== "");
    var v4 = cekField(sem, Number.isInteger(semNum) && semNum >= 1 && semNum <= 8);
    return v1 && v2 && v3 && v4;
}

if (document.getElementById("coursesTableBody")) {
    isiSelect("filterProdi", ambilData(KEY_PROGRAMS), "Semua prodi");
    isiSelectSemester("filterSemester", "Semester 1–8");

    window.renderMatkul = function () {
        var semua = ambilData(KEY_COURSES);
        var cari = document.getElementById("searchMatkul").value.trim().toLowerCase();
        var prodi = document.getElementById("filterProdi").value;
        var sem = document.getElementById("filterSemester").value;
        var tbody = document.getElementById("coursesTableBody");
        tbody.innerHTML = "";

        var no = 1;
        for (var i = 0; i < semua.length; i++) {
            var c = semua[i];
            var cocokCari = c.code.toLowerCase().indexOf(cari) !== -1 || c.name.toLowerCase().indexOf(cari) !== -1;
            var cocokProdi = prodi === "" || Number(c.study_program_id) === Number(prodi);
            var cocokSem = sem === "" || Number(c.semester) === Number(sem);

            if (cocokCari && cocokProdi && cocokSem) {
                var tr = document.createElement("tr");
                tr.innerHTML =
                    "<td>" + no++ + "</td>" +
                    '<td class="fw-bold">' + c.code + "</td>" +
                    "<td>" + c.name + "</td>" +
                    '<td><span class="badge rounded-pill badge-soft">' + cariNamaProdi(c.study_program_id) + "</span></td>" +
                    "<td>" + c.semester + "</td>" +
                    '<td class="text-nowrap">' +
                    '<a href="instructors/index.html?course_id=' + c.id + '" class="btn btn-primary btn-sm me-1">Pengaturan</a>' +
                    '<a href="update.html?id=' + c.id + '" class="btn btn-outline-primary btn-sm me-1">Edit</a>' +
                    '<button type="button" class="btn btn-outline-danger btn-sm" onclick="hapusById(KEY_COURSES,' + c.id + ',\'Hapus mata kuliah ini?\', renderMatkul)">Hapus</button>' +
                    "</td>";
                tbody.appendChild(tr);
            }
        }

        if (tbody.innerHTML === "") {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">Tidak ada data mata kuliah.</td></tr>';
        }
    }

    document.getElementById("searchMatkul").addEventListener("input", renderMatkul);
    document.getElementById("filterProdi").addEventListener("change", renderMatkul);
    document.getElementById("filterSemester").addEventListener("change", renderMatkul);
    renderMatkul();
}

if (document.getElementById("createCourseForm")) {
    isiSelect("study_program_id", ambilData(KEY_PROGRAMS), "— Pilih program studi —");
    isiSelectSemester("semester", "— Pilih semester (1–8) —");

    document.getElementById("createCourseForm").addEventListener("submit", function (event) {
        event.preventDefault();
        if (!validasiMatkul()) return;

        var daftar = ambilData(KEY_COURSES);
        daftar.push({
            id: buatIdBaru(daftar),
            code: document.getElementById("code").value.trim(),
            name: document.getElementById("name").value.trim(),
            study_program_id: Number(document.getElementById("study_program_id").value),
            semester: Number(document.getElementById("semester").value)
        });
        simpanData(KEY_COURSES, daftar);
        window.location.href = "index.html";
    });
}

if (document.getElementById("updateCourseForm")) {
    isiSelect("study_program_id", ambilData(KEY_PROGRAMS), "— Pilih program studi —");
    isiSelectSemester("semester", "— Pilih semester (1–8) —");

    var idEditMk = Number(ambilParam("id"));
    var dataMk = cariMatkulById(idEditMk);
    if (!dataMk) {
        alert("Data mata kuliah tidak ditemukan.");
        window.location.href = "index.html";
    } else {
        document.getElementById("subtitleEdit").textContent = "Perbarui mata kuliah #" + dataMk.id + " · update.html?id=" + dataMk.id;
        document.getElementById("code").value = dataMk.code;
        document.getElementById("name").value = dataMk.name;
        document.getElementById("study_program_id").value = dataMk.study_program_id;
        document.getElementById("semester").value = dataMk.semester;
    }

    document.getElementById("updateCourseForm").addEventListener("submit", function (event) {
        event.preventDefault();
        if (!validasiMatkul()) return;

        var semua = ambilData(KEY_COURSES);
        for (var i = 0; i < semua.length; i++) {
            if (Number(semua[i].id) === idEditMk) {
                semua[i].code = document.getElementById("code").value.trim();
                semua[i].name = document.getElementById("name").value.trim();
                semua[i].study_program_id = Number(document.getElementById("study_program_id").value);
                semua[i].semester = Number(document.getElementById("semester").value);
                break;
            }
        }
        simpanData(KEY_COURSES, semua);
        window.location.href = "index.html";
    });
}

// ==================================================
// 8. PENGAMPU MATA KULIAH (courses/instructors/)
// ==================================================

function validasiPengampu() {
    var dosen = document.getElementById("instructor_id");
    var tahun = document.getElementById("academic_year");
    var val = tahun.value.trim();

    var okTahun = false;
    if (/^\d{4}\/\d{4}$/.test(val)) {
        var bagian = val.split("/");
        okTahun = Number(bagian[1]) === Number(bagian[0]) + 1;
    }

    var v1 = cekField(dosen, dosen.value !== "");
    var v2 = cekField(tahun, okTahun);
    return v1 && v2;
}

if (document.getElementById("instructorsTableBody")) {
    var courseId = Number(ambilParam("course_id")) || 3;
    var mk = cariMatkulById(courseId);

    if (mk) {
        document.getElementById("infoCourseCode").textContent = mk.code;
        document.getElementById("infoCourseName").textContent = mk.name;
        document.getElementById("infoCourseProdi").textContent = cariNamaProdi(mk.study_program_id);
        document.getElementById("infoCourseSemester").textContent = mk.semester;
    }
    document.getElementById("btnTambahPengampu").href = "create.html?course_id=" + courseId;

    // Isi opsi filter tahun akademik dari data pengampu mata kuliah ini
    function isiFilterTahun() {
        var selectEl = document.getElementById("filterTahunAkademik");
        var semua = ambilData(KEY_INSTRUCTORS);
        var tahunList = [];
        for (var i = 0; i < semua.length; i++) {
            if (Number(semua[i].course_id) === courseId && tahunList.indexOf(semua[i].academic_year) === -1) {
                tahunList.push(semua[i].academic_year);
            }
        }
        var daftarObj = [];
        for (var j = 0; j < tahunList.length; j++) {
            daftarObj.push({ id: tahunList[j], name: tahunList[j] });
        }
        isiSelect("filterTahunAkademik", daftarObj, "Semua tahun akademik");
    }

    window.hapusPengampu = function (idxAsli) {
        if (!confirm("Hapus dosen pengampu ini?")) return;
        var semua = ambilData(KEY_INSTRUCTORS);
        semua.splice(idxAsli, 1);
        simpanData(KEY_INSTRUCTORS, semua);
        isiFilterTahun();
        renderPengampu();
    };

    function renderPengampu() {
        var semua = ambilData(KEY_INSTRUCTORS);
        var filterTahun = document.getElementById("filterTahunAkademik").value;
        var tbody = document.getElementById("instructorsTableBody");
        tbody.innerHTML = "";

        var no = 1;
        for (var i = 0; i < semua.length; i++) {
            var item = semua[i];
            if (Number(item.course_id) !== courseId) continue;
            if (filterTahun !== "" && item.academic_year !== filterTahun) continue;

            var dosen = cariDosenById(item.instructor_id);
            var tr = document.createElement("tr");
            tr.innerHTML =
                "<td>" + no++ + "</td>" +
                '<td><div class="fw-medium">' + (dosen ? dosen.nuptk : "-") + '</div><div class="small text-muted">' + (dosen ? dosen.email : "-") + "</div></td>" +
                '<td><span class="badge rounded-pill badge-soft-primary">' + item.academic_year + "</span></td>" +
                '<td class="text-nowrap">' +
                '<a href="update.html?course_id=' + item.course_id + "&instructor_id=" + item.instructor_id + '" class="btn btn-outline-primary btn-sm me-1">Edit</a>' +
                '<button type="button" class="btn btn-outline-danger btn-sm" onclick="hapusPengampu(' + i + ')">Hapus</button>' +
                "</td>";
            tbody.appendChild(tr);
        }

        if (tbody.innerHTML === "") {
            tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted py-4">Belum ada dosen pengampu.</td></tr>';
        }
    }

    document.getElementById("filterTahunAkademik").addEventListener("change", renderPengampu);
    isiFilterTahun();
    renderPengampu();
}

if (document.getElementById("createInstructorForm") || document.getElementById("updateInstructorForm")) {
    var cIdForm = Number(ambilParam("course_id")) || 3;
    var mkForm = cariMatkulById(cIdForm);
    var teksMk = mkForm ? mkForm.code + " — " + mkForm.name : "Mata Kuliah #" + cIdForm;

    isiSelect("instructor_id", ambilData(KEY_LECTURERS), "— Pilih dosen (NUPTK — email) —", function (d) {
        return d.nuptk + " — " + d.email;
    });
    document.getElementById("course_id_display").value = teksMk;
    document.getElementById("btnBatal").href = "index.html?course_id=" + cIdForm;

    if (document.getElementById("createInstructorForm")) {
        document.getElementById("subtitleMatkul").textContent = "Mata kuliah: " + teksMk;
        document.getElementById("createInstructorForm").addEventListener("submit", function (event) {
            event.preventDefault();
            if (!validasiPengampu()) return;

            var daftar = ambilData(KEY_INSTRUCTORS);
            daftar.push({
                course_id: cIdForm,
                instructor_id: Number(document.getElementById("instructor_id").value),
                academic_year: document.getElementById("academic_year").value.trim()
            });
            simpanData(KEY_INSTRUCTORS, daftar);
            window.location.href = "index.html?course_id=" + cIdForm;
        });
    }

    if (document.getElementById("updateInstructorForm")) {
        var iIdForm = Number(ambilParam("instructor_id"));
        var listPengampu = ambilData(KEY_INSTRUCTORS);
        var idxEdit = -1;
        for (var i = 0; i < listPengampu.length; i++) {
            if (Number(listPengampu[i].course_id) === cIdForm && Number(listPengampu[i].instructor_id) === iIdForm) {
                idxEdit = i;
                break;
            }
        }

        if (idxEdit === -1) {
            alert("Data pengampu tidak ditemukan.");
            window.location.href = "index.html?course_id=" + cIdForm;
        } else {
            document.getElementById("subtitleMatkul").textContent =
                "Mata kuliah: " + teksMk + " · update.html?course_id=" + cIdForm + "&instructor_id=" + iIdForm;
            document.getElementById("instructor_id").value = listPengampu[idxEdit].instructor_id;
            document.getElementById("academic_year").value = listPengampu[idxEdit].academic_year;
        }

        document.getElementById("updateInstructorForm").addEventListener("submit", function (event) {
            event.preventDefault();
            if (!validasiPengampu()) return;

            var semua = ambilData(KEY_INSTRUCTORS);
            if (semua[idxEdit]) {
                semua[idxEdit].instructor_id = Number(document.getElementById("instructor_id").value);
                semua[idxEdit].academic_year = document.getElementById("academic_year").value.trim();
                simpanData(KEY_INSTRUCTORS, semua);
            }
            window.location.href = "index.html?course_id=" + cIdForm;
        });
    }
}
