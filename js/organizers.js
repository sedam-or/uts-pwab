/*
 * File: js/organizers.js
 * Menangani Pengaturan Prodi (programs/organizers/index.html),
 * Atur Pejabat Prodi (create.html), dan Edit Pejabat Prodi (update.html).
 */

cekSesiLogin("../../login.html");
siapkanTombolKeluar("../../login.html");

// Ambil program_id dari URL (?program_id=1), default ke 1 jika tidak ada
function ambilProgramId() {
    var params = new URLSearchParams(window.location.search);
    var pid = Number(params.get("program_id"));
    if (!pid) {
        var programs = ambilData(KEY_PROGRAMS);
        return programs.length > 0 ? Number(programs[0].id) : 1;
    }
    return pid;
}

// Isi dropdown daftar dosen (NUPTK — email)
function isiDropdownDosen(selectId) {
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

// Tambah efek highlight biru pada radio card yang dipilih
function siapkanRadioCardJabatan() {
    var radioList = document.querySelectorAll('input[name="position"]');
    function perbaruiTampilanCard() {
        for (var i = 0; i < radioList.length; i++) {
            var card = radioList[i].closest(".radio-card");
            if (card) {
                if (radioList[i].checked) {
                    card.classList.add("selected");
                } else {
                    card.classList.remove("selected");
                }
            }
        }
    }
    for (var i = 0; i < radioList.length; i++) {
        radioList[i].addEventListener("change", perbaruiTampilanCard);
    }
    perbaruiTampilanCard();
}

// Validasi form Pejabat Prodi
function validasiFormPejabat() {
    var lecturerEl = document.getElementById("lecturer_id");
    var startEl = document.getElementById("start_date");
    var endEl = document.getElementById("end_date");
    var posError = document.getElementById("positionError");
    var endError = document.getElementById("endDateError");

    lecturerEl.classList.remove("is-invalid");
    startEl.classList.remove("is-invalid");
    endEl.classList.remove("is-invalid");
    posError.classList.add("d-none");

    var valid = true;

    // 1. Wajib pilih dosen
    if (lecturerEl.value === "") {
        lecturerEl.classList.add("is-invalid");
        valid = false;
    }

    // 2. Wajib pilih jabatan chief atau secretary
    var posTerpilih = document.querySelector('input[name="position"]:checked');
    if (!posTerpilih) {
        posError.classList.remove("d-none");
        valid = false;
    }

    // 3. Wajib tanggal mulai valid
    if (startEl.value === "") {
        startEl.classList.add("is-invalid");
        valid = false;
    }

    // 4. Wajib tanggal selesai valid & harus setelah tanggal mulai
    if (endEl.value === "") {
        endError.textContent = "Tanggal selesai wajib diisi.";
        endEl.classList.add("is-invalid");
        valid = false;
    } else if (startEl.value !== "" && endEl.value <= startEl.value) {
        endError.textContent = "Tanggal selesai harus setelah tanggal mulai.";
        endEl.classList.add("is-invalid");
        valid = false;
    }

    return valid;
}

// ==========================================
// HALAMAN PENGATURAN PRODI (organizers/index.html)
// ==========================================
if (document.getElementById("organizersTableBody")) {
    var programId = ambilProgramId();
    var namaProdi = cariNamaProdi(programId);

    document.getElementById("infoProdiName").textContent = namaProdi;
    document.getElementById("btnTambahPejabat").href = "create.html?program_id=" + programId;

    function tampilkanPejabatProdi() {
        var semuaPejabat = ambilData(KEY_ORGANIZERS);
        var daftarPejabat = [];

        for (var i = 0; i < semuaPejabat.length; i++) {
            if (Number(semuaPejabat[i].study_program_id) === programId) {
                daftarPejabat.push(semuaPejabat[i]);
            }
        }

        // Cari Ketua Aktif & Sekretaris Aktif (ambil yang end_date paling akhir)
        var ketuaEmail = "-";
        var ketuaMaxEnd = "";
        var sekEmail = "-";
        var sekMaxEnd = "";

        for (var a = 0; a < daftarPejabat.length; a++) {
            var item = daftarPejabat[a];
            var dosenItem = cariDosenById(item.lecturer_id);
            var emailText = dosenItem ? dosenItem.email : "-";

            if (item.position === "chief" && item.end_date >= ketuaMaxEnd) {
                ketuaMaxEnd = item.end_date;
                ketuaEmail = emailText;
            }
            if (item.position === "secretary" && item.end_date >= sekMaxEnd) {
                sekMaxEnd = item.end_date;
                sekEmail = emailText;
            }
        }

        document.getElementById("infoKetuaAktif").textContent = ketuaEmail;
        document.getElementById("infoSekretarisAktif").textContent = sekEmail;

        var tbody = document.getElementById("organizersTableBody");
        var mobileList = document.getElementById("organizersMobileList");
        tbody.innerHTML = "";
        mobileList.innerHTML = "";

        if (daftarPejabat.length === 0) {
            tbody.innerHTML =
                '<tr><td colspan="6" class="text-center text-muted py-4">Belum ada data pejabat untuk program studi ini.</td></tr>';
            mobileList.innerHTML =
                '<div class="text-center text-muted py-4">Belum ada data pejabat untuk program studi ini.</div>';
            return;
        }

        for (var j = 0; j < daftarPejabat.length; j++) {
            var org = daftarPejabat[j];
            var nomor = j + 1;
            var dosen = cariDosenById(org.lecturer_id);
            var nuptkDosen = dosen ? dosen.nuptk : "-";
            var emailDosen = dosen ? dosen.email : "Dosen tidak ditemukan";

            var badgeJabatan =
                org.position === "chief"
                    ? '<span class="badge rounded-pill badge-soft-primary">Ketua · chief</span>'
                    : '<span class="badge rounded-pill badge-soft">Sekretaris · secretary</span>';

            var linkEdit = "update.html?id=" + org.id + "&program_id=" + programId;

            // Baris tabel desktop & tablet
            var tr = document.createElement("tr");
            tr.innerHTML =
                "<td>" + nomor + "</td>" +
                '<td><div class="fw-medium">' + nuptkDosen + '</div><div class="small text-muted">' + emailDosen + "</div></td>" +
                "<td>" + badgeJabatan + "</td>" +
                "<td>" + org.start_date + "</td>" +
                "<td>" + org.end_date + "</td>" +
                '<td class="text-nowrap">' +
                '<a href="' + linkEdit + '" class="btn btn-outline-primary btn-sm me-1">Edit</a>' +
                '<button type="button" class="btn btn-outline-danger btn-sm btn-hapus" data-id="' + org.id + '">Hapus</button>' +
                "</td>";
            tbody.appendChild(tr);

            // Kartu bertumpuk smartphone
            var card = document.createElement("div");
            card.className = "mobile-data-card";
            card.innerHTML =
                '<div class="mobile-data-row"><span class="mobile-data-label">NO</span><span class="fw-semibold">' + nomor + "</span></div>" +
                '<div class="mb-2"><div class="mobile-data-label">DOSEN</div><div class="fw-medium small">' + nuptkDosen + '</div><div class="small text-muted">' + emailDosen + "</div></div>" +
                '<div class="mobile-data-row align-items-center"><span class="mobile-data-label">JABATAN</span>' + badgeJabatan + "</div>" +
                '<div class="mobile-data-row"><span class="mobile-data-label">MULAI</span><span>' + org.start_date + "</span></div>" +
                '<div class="mobile-data-row mb-2"><span class="mobile-data-label">SELESAI</span><span>' + org.end_date + "</span></div>" +
                '<div class="row g-2">' +
                '  <div class="col-6"><a href="' + linkEdit + '" class="btn btn-outline-primary btn-sm w-100">Edit</a></div>' +
                '  <div class="col-6"><button type="button" class="btn btn-outline-danger btn-sm w-100 btn-hapus" data-id="' + org.id + '">Hapus</button></div>' +
                "</div>";
            mobileList.appendChild(card);
        }

        // Konfirmasi hapus pejabat
        var tombolHapus = document.querySelectorAll(".btn-hapus");
        for (var k = 0; k < tombolHapus.length; k++) {
            tombolHapus[k].addEventListener("click", function () {
                var idHapus = Number(this.getAttribute("data-id"));
                if (confirm("Apakah Anda yakin ingin menghapus data pejabat prodi ini?")) {
                    hapusPejabat(idHapus);
                }
            });
        }
    }

    function hapusPejabat(idTarget) {
        var daftar = ambilData(KEY_ORGANIZERS);
        var daftarBaru = [];
        for (var i = 0; i < daftar.length; i++) {
            if (Number(daftar[i].id) !== idTarget) {
                daftarBaru.push(daftar[i]);
            }
        }
        simpanData(KEY_ORGANIZERS, daftarBaru);
        tampilkanPejabatProdi();
    }

    tampilkanPejabatProdi();
}

// ==========================================
// HALAMAN ATUR PEJABAT PRODI (organizers/create.html)
// ==========================================
if (document.getElementById("createOrganizerForm")) {
    var programIdCreate = ambilProgramId();
    document.getElementById("subtitleProdi").textContent = "Program Studi: " + cariNamaProdi(programIdCreate);
    document.getElementById("btnBatal").href = "index.html?program_id=" + programIdCreate;
    document.getElementById("breadcrumbPengaturan").href = "index.html?program_id=" + programIdCreate;

    isiDropdownDosen("lecturer_id");
    siapkanRadioCardJabatan();

    document.getElementById("createOrganizerForm").addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validasiFormPejabat()) {
            return;
        }

        var posTerpilih = document.querySelector('input[name="position"]:checked').value;
        var daftarPejabat = ambilData(KEY_ORGANIZERS);
        daftarPejabat.push({
            id: buatIdBaru(daftarPejabat),
            study_program_id: programIdCreate,
            lecturer_id: Number(document.getElementById("lecturer_id").value),
            start_date: document.getElementById("start_date").value,
            end_date: document.getElementById("end_date").value,
            position: posTerpilih
        });

        simpanData(KEY_ORGANIZERS, daftarPejabat);
        window.location.href = "index.html?program_id=" + programIdCreate;
    });
}

// ==========================================
// HALAMAN EDIT PEJABAT PRODI (organizers/update.html)
// ==========================================
if (document.getElementById("updateOrganizerForm")) {
    isiDropdownDosen("lecturer_id");

    var paramsUpdate = new URLSearchParams(window.location.search);
    var idPejabat = Number(paramsUpdate.get("id"));
    var daftarPejabat = ambilData(KEY_ORGANIZERS);
    var dataTerpilih = null;

    for (var i = 0; i < daftarPejabat.length; i++) {
        if (Number(daftarPejabat[i].id) === idPejabat) {
            dataTerpilih = daftarPejabat[i];
            break;
        }
    }

    var programIdUpdate = dataTerpilih ? Number(dataTerpilih.study_program_id) : ambilProgramId();

    if (!dataTerpilih) {
        alert("Data pejabat prodi tidak ditemukan.");
        window.location.href = "index.html?program_id=" + programIdUpdate;
    } else {
        document.getElementById("subtitleProdi").textContent =
            "Program Studi: " + cariNamaProdi(programIdUpdate) + " · update.html?id=" + dataTerpilih.id;
        document.getElementById("btnBatal").href = "index.html?program_id=" + programIdUpdate;
        document.getElementById("breadcrumbPengaturan").href = "index.html?program_id=" + programIdUpdate;

        document.getElementById("lecturer_id").value = dataTerpilih.lecturer_id;
        var radioJabatan = document.querySelector('input[name="position"][value="' + dataTerpilih.position + '"]');
        if (radioJabatan) {
            radioJabatan.checked = true;
        }
        document.getElementById("start_date").value = dataTerpilih.start_date;
        document.getElementById("end_date").value = dataTerpilih.end_date;
    }

    siapkanRadioCardJabatan();

    document.getElementById("updateOrganizerForm").addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validasiFormPejabat()) {
            return;
        }

        var posTerpilih = document.querySelector('input[name="position"]:checked').value;
        var semuaPejabat = ambilData(KEY_ORGANIZERS);
        for (var j = 0; j < semuaPejabat.length; j++) {
            if (Number(semuaPejabat[j].id) === idPejabat) {
                semuaPejabat[j].lecturer_id = Number(document.getElementById("lecturer_id").value);
                semuaPejabat[j].position = posTerpilih;
                semuaPejabat[j].start_date = document.getElementById("start_date").value;
                semuaPejabat[j].end_date = document.getElementById("end_date").value;
                break;
            }
        }

        simpanData(KEY_ORGANIZERS, semuaPejabat);
        window.location.href = "index.html?program_id=" + programIdUpdate;
    });
}
