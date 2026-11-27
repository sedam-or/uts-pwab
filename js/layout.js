/*
 * File: js/layout.js
 * Mengatur cek sesi login, tampilan email user di topbar, dan fungsi logout (Keluar).
 */

// Cek apakah halaman diakses dalam keadaan sudah login
function cekSesiLogin(pathKeLogin) {
    var userEmail = localStorage.getItem(KEY_USER_LOGIN);
    if (!userEmail) {
        window.location.href = pathKeLogin;
        return;
    }

    // Tampilkan email user di header kanan atas (jika elemennya ada)
    var elEmail = document.getElementById("userEmailDisplay");
    if (elEmail) {
        elEmail.textContent = userEmail;
    }

    // Tampilkan inisial huruf pertama di avatar bulat
    var elAvatar = document.getElementById("userAvatarDisplay");
    if (elAvatar) {
        elAvatar.textContent = userEmail.charAt(0).toUpperCase();
    }
}

// Pasang event listener untuk semua tombol Keluar (baik di sidebar desktop maupun offcanvas mobile)
function siapkanTombolKeluar(pathKeLogin) {
    var tombolKeluarList = document.querySelectorAll(".btn-logout");
    for (var i = 0; i < tombolKeluarList.length; i++) {
        tombolKeluarList[i].addEventListener("click", function (event) {
            event.preventDefault();
            var yakin = confirm("Apakah Anda yakin ingin keluar dari SIAKAD?");
            if (yakin) {
                localStorage.removeItem(KEY_USER_LOGIN);
                window.location.href = pathKeLogin;
            }
        });
    }
}
