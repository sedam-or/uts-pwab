/*
 * File: js/login.js
 * Menangani fitur tampilkan password dan validasi form login.
 */

// Jika user sudah login sebelumnya, langsung arahkan ke Daftar Dosen
if (localStorage.getItem(KEY_USER_LOGIN)) {
    window.location.href = "lecturers/index.html";
}

var loginForm = document.getElementById("loginForm");
var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");
var togglePassword = document.getElementById("togglePassword");
var loginAlert = document.getElementById("loginAlert");

// Fitur checkbox "Tampilkan password"
togglePassword.addEventListener("change", function () {
    if (togglePassword.checked) {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
});

// Validasi saat form login disubmit
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Reset state error sebelumnya
    emailInput.classList.remove("is-invalid");
    passwordInput.classList.remove("is-invalid");
    loginAlert.classList.add("d-none");

    var emailVal = emailInput.value.trim();
    var passwordVal = passwordInput.value;
    var valid = true;

    // Cek format email menggunakan regex sederhana
    var polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailVal === "" || !polaEmail.test(emailVal)) {
        emailInput.classList.add("is-invalid");
        valid = false;
    }

    // Cek password wajib diisi & minimal 8 karakter
    if (passwordVal.length < 8) {
        passwordInput.classList.add("is-invalid");
        valid = false;
    }

    // Jika ada field tidak valid, hentikan proses
    if (!valid) {
        return;
    }

    // Cek kecocokan dengan akun admin bawaan atau data tabel lecturers
    var loginBerhasil = false;

    if (emailVal === "admin@kampus.ac.id" && passwordVal === "password123") {
        loginBerhasil = true;
    } else {
        var daftarDosen = ambilData(KEY_LECTURERS);
        for (var i = 0; i < daftarDosen.length; i++) {
            if (daftarDosen[i].email === emailVal && daftarDosen[i].password === passwordVal) {
                loginBerhasil = true;
                break;
            }
        }
    }

    if (loginBerhasil) {
        localStorage.setItem(KEY_USER_LOGIN, emailVal);
        window.location.href = "lecturers/index.html";
    } else {
        loginAlert.textContent = "Email atau password tidak ditemukan. Coba admin@kampus.ac.id / password123.";
        loginAlert.classList.remove("d-none");
    }
});
