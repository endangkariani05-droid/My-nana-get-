// POPUP HARTA KARUN

function hartaKarun() {
    document.getElementById("popupHarta").style.display = "flex";
}

function tutupPopup() {
    document.getElementById("popupHarta").style.display = "none";
}

// PINDAH HALAMAN

function showLogin() {
    document.getElementById("loginPage").classList.remove("hidden");
    document.getElementById("registerPage").classList.add("hidden");
    document.getElementById("homePage").classList.add("hidden");
}

function showRegister() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("registerPage").classList.remove("hidden");
    document.getElementById("homePage").classList.add("hidden");
}

// DAFTAR AKUN

function register() {
    let username = document.getElementById("regUser").value.trim();
    let password = document.getElementById("regPass").value;

    if (!username || !password) {
        alert("Username dan password harus diisi!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("bookspace_users")) || [];

    if (users.some(u => u.username === username)) {
        alert("Username sudah digunakan!");
        return;
    }

    users.push({
        username: username,
        password: password
    });

    localStorage.setItem("bookspace_users", JSON.stringify(users));

    alert("Pendaftaran berhasil! Silakan login.");

    document.getElementById("regUser").value = "";
    document.getElementById("regPass").value = "";

    showLogin();
}

// LOGIN

function login() {
    let username = document.getElementById("loginUser").value.trim();
    let password = document.getElementById("loginPass").value;

    let users = JSON.parse(localStorage.getItem("bookspace_users")) || [];

    let user = users.find(u =>
        u.username === username &&
        u.password === password
    );

    if (user) {
        localStorage.setItem("bookspace_session", username);
        bukaBeranda();
        alert("Login berhasil! Selamat datang di BookSpace.");
    } else {
        alert("Username atau password salah!");
    }
}

// BUKA BERANDA

function bukaBeranda() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("registerPage").classList.add("hidden");
    document.getElementById("homePage").classList.remove("hidden");

    tampilkanBuku();
}

// LOGOUT

function logout() {
    localStorage.removeItem("bookspace_session");

    document.getElementById("homePage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");

    document.getElementById("loginUser").value = "";
    document.getElementById("loginPass").value = "";

    alert("Anda berhasil logout.");
}

// SIMPAN BUKU

function simpanBuku(nama) {
    let username = localStorage.getItem("bookspace_session");

    if (!username) {
        alert("Silakan login terlebih dahulu!");
        return;
    }

    let key = "bookspace_saved_" + username;
    let buku = JSON.parse(localStorage.getItem(key)) || [];

    if (buku.includes(nama)) {
        alert("Buku sudah tersimpan!");
        return;
    }

    buku.push(nama);
    localStorage.setItem(key, JSON.stringify(buku));

    tampilkanBuku();

    alert(nama + " berhasil disimpan!");
}

// TAMPILKAN BUKU

function tampilkanBuku() {
    let username = localStorage.getItem("bookspace_session");
    let key = "bookspace_saved_" + username;

    let buku = JSON.parse(localStorage.getItem(key)) || [];
    let daftar = document.getElementById("daftarBuku");

    daftar.innerHTML = "";

    buku.forEach(nama => {
        let item = document.createElement("li");

        let judul = document.createElement("span");
        judul.textContent = nama;

        let hapus = document.createElement("button");
        hapus.textContent = "Hapus";
        hapus.className = "hapus";

        hapus.onclick = function() {
            hapusBuku(nama);
        };

        item.appendChild(judul);
        item.appendChild(hapus);

        daftar.appendChild(item);
    });
}

// HAPUS BUKU

function hapusBuku(nama) {
    let username = localStorage.getItem("bookspace_session");
    let key = "bookspace_saved_" + username;

    let buku = JSON.parse(localStorage.getItem(key)) || [];

    buku = buku.filter(item => item !== nama);

    localStorage.setItem(key, JSON.stringify(buku));

    tampilkanBuku();
}

// CARI BUKU

function cariBuku() {
    let input = document.getElementById("cariBuku").value.toLowerCase();

    let buku = document.querySelectorAll(".book");
    let ditemukan = false;

    buku.forEach(item => {
        let teks = item.textContent.toLowerCase();

        if (teks.includes(input)) {
            item.style.display = "block";
            ditemukan = true;
        } else {
            item.style.display = "none";
        }
    });

    document.getElementById("pesanKosong").classList.toggle(
        "hidden", ditemukan
    );
}

// CEK SESI LOGIN

if (localStorage.getItem("bookspace_session")) {
    bukaBeranda();
} else {
    showLogin();
}
