/*
 * File: js/programs.js
 * Menangani halaman Daftar Prodi (programs/index.html), Tambah Prodi (create.html), dan Edit Prodi (update.html).
 */

cekSesiLogin("../login.html");
siapkanTombolKeluar("../login.html");

// Validasi nama program studi: wajib, 3-100 karakter setelah trim (tidak boleh hanya spasi)
function validasiFormProdi() {
    var nameEl = document.getElementById("name");
    nameEl.classList.remove("is-invalid");

    var namaTrim = nameEl.value.trim();
    if (namaTrim.length < 3 || namaTrim.length > 100) {
        nameEl.classList.add("is-invalid");
        return false;
    }
    return true;
}

// ==========================================
// HALAMAN DAFTAR PRODI (programs/index.html)
// ==========================================
if (document.getElementById("programsTableBody")) {
    var halamanSekarang = 1;
    var perHalaman = 5;

    function tampilkanDaftarProdi() {
        var semuaProdi = ambilData(KEY_PROGRAMS);
        var kataCari = document.getElementById("searchProdi").value.trim().toLowerCase();

        var hasilFilter = [];
        for (var i = 0; i < semuaProdi.length; i++) {
            if (semuaProdi[i].name.toLowerCase().indexOf(kataCari) !== -1) {
                hasilFilter.push(semuaProdi[i]);
            }
        }

        var totalHalaman = Math.max(1, Math.ceil(hasilFilter.length / perHalaman));
        if (halamanSekarang > totalHalaman) {
            halamanSekarang = totalHalaman;
        }

        var indeksMulai = (halamanSekarang - 1) * perHalaman;
        var dataHalaman = hasilFilter.slice(indeksMulai, indeksMulai + perHalaman);

        var tbody = document.getElementById("programsTableBody");
        var mobileList = document.getElementById("programsMobileList");
        tbody.innerHTML = "";
        mobileList.innerHTML = "";

        if (dataHalaman.length === 0) {
            tbody.innerHTML =
                '<tr><td colspan="3" class="text-center text-muted py-4">Tidak ada data program studi yang sesuai.</td></tr>';
            mobileList.innerHTML =
                '<div class="text-center text-muted py-4">Tidak ada data program studi yang sesuai.</div>';
        } else {
            for (var j = 0; j < dataHalaman.length; j++) {
                var prodi = dataHalaman[j];
                var nomor = indeksMulai + j + 1;

                // Baris tabel desktop & tablet
                var tr = document.createElement("tr");
                tr.innerHTML =
                    "<td>" + nomor + "</td>" +
                    '<td class="fw-semibold">' + prodi.name + "</td>" +
                    '<td class="text-nowrap">' +
                    '<a href="organizers/index.html?program_id=' + prodi.id + '" class="btn btn-primary btn-sm me-1">Pengaturan</a>' +
                    '<a href="update.html?id=' + prodi.id + '" class="btn btn-outline-primary btn-sm me-1">Edit</a>' +
                    '<button type="button" class="btn btn-outline-danger btn-sm btn-hapus" data-id="' + prodi.id + '">Hapus</button>' +
                    "</td>";
                tbody.appendChild(tr);

                // Kartu bertumpuk smartphone
                var card = document.createElement("div");
                card.className = "mobile-data-card";
                card.innerHTML =
                    '<div class="mobile-data-row"><span class="mobile-data-label">NO</span><span class="fw-semibold">' + nomor + "</span></div>" +
                    '<div class="mobile-data-row mb-2"><span class="mobile-data-label">NAMA PROGRAM STUDI</span><span class="fw-semibold text-end">' + prodi.name + "</span></div>" +
                    '<div class="row g-2">' +
                    '  <div class="col-4"><a href="organizers/index.html?program_id=' + prodi.id + '" class="btn btn-primary btn-sm w-100">Pengaturan</a></div>' +
                    '  <div class="col-4"><a href="update.html?id=' + prodi.id + '" class="btn btn-outline-primary btn-sm w-100">Edit</a></div>' +
                    '  <div class="col-4"><button type="button" class="btn btn-outline-danger btn-sm w-100 btn-hapus" data-id="' + prodi.id + '">Hapus</button></div>' +
                    "</div>";
                mobileList.appendChild(card);
            }
        }

        // Konfirmasi hapus prodi
        var tombolHapus = document.querySelectorAll(".btn-hapus");
        for (var k = 0; k < tombolHapus.length; k++) {
            tombolHapus[k].addEventListener("click", function () {
                var idHapus = Number(this.getAttribute("data-id"));
                if (confirm("Apakah Anda yakin ingin menghapus program studi ini?")) {
                    hapusProdi(idHapus);
                }
            });
        }

        renderPagination("paginationControls", "paginationInfo", hasilFilter.length, halamanSekarang, perHalaman, function (halBaru) {
            halamanSekarang = halBaru;
            tampilkanDaftarProdi();
        });
    }

    function hapusProdi(idTarget) {
        var daftar = ambilData(KEY_PROGRAMS);
        var daftarBaru = [];
        for (var i = 0; i < daftar.length; i++) {
            if (Number(daftar[i].id) !== idTarget) {
                daftarBaru.push(daftar[i]);
            }
        }
        simpanData(KEY_PROGRAMS, daftarBaru);
        tampilkanDaftarProdi();
    }

    document.getElementById("searchProdi").addEventListener("input", function () {
        halamanSekarang = 1;
        tampilkanDaftarProdi();
    });

    tampilkanDaftarProdi();
}

// ==========================================
// HALAMAN TAMBAH PRODI (programs/create.html)
// ==========================================
if (document.getElementById("createProgramForm")) {
    document.getElementById("createProgramForm").addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validasiFormProdi()) {
            return;
        }

        var daftarProdi = ambilData(KEY_PROGRAMS);
        daftarProdi.push({
            id: buatIdBaru(daftarProdi),
            name: document.getElementById("name").value.trim()
        });

        simpanData(KEY_PROGRAMS, daftarProdi);
        window.location.href = "index.html";
    });
}

// ==========================================
// HALAMAN EDIT PRODI (programs/update.html)
// ==========================================
if (document.getElementById("updateProgramForm")) {
    var params = new URLSearchParams(window.location.search);
    var idProdi = Number(params.get("id"));
    var daftarProdi = ambilData(KEY_PROGRAMS);
    var prodiTerpilih = null;

    for (var i = 0; i < daftarProdi.length; i++) {
        if (Number(daftarProdi[i].id) === idProdi) {
            prodiTerpilih = daftarProdi[i];
            break;
        }
    }

    if (!prodiTerpilih) {
        alert("Data program studi tidak ditemukan.");
        window.location.href = "index.html";
    } else {
        document.getElementById("subtitleEdit").textContent =
            "Perbarui program studi #" + prodiTerpilih.id + " · update.html?id=" + prodiTerpilih.id;
        document.getElementById("name").value = prodiTerpilih.name;
    }

    document.getElementById("updateProgramForm").addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validasiFormProdi()) {
            return;
        }

        var semuaProdi = ambilData(KEY_PROGRAMS);
        for (var j = 0; j < semuaProdi.length; j++) {
            if (Number(semuaProdi[j].id) === idProdi) {
                semuaProdi[j].name = document.getElementById("name").value.trim();
                break;
            }
        }

        simpanData(KEY_PROGRAMS, semuaProdi);
        window.location.href = "index.html";
    });
}
