
/* =========================================================
   SCRIPT.JS
   JavaScript Murni (Vanilla JavaScript)

   Fitur:
   1. Validasi formulir
   2. Array dan perulangan
   3. Manipulasi DOM
   4. Event Listener
   5. Local Storage
   6. Toast Notifikasi
========================================================= */

"use strict";

/* =========================================================
   1. VARIABEL DAN KONSTANTA
========================================================= */

var KUNCI_KIRIMAN = "wartaUnpam_kiriman";
var kiriman = [];

var PESAN_KATEGORI = {
    Akademik: "Contoh: jadwal ujian, perubahan perkuliahan, KRS.",
    Kemahasiswaan: "Contoh: kegiatan UKM, organisasi, himpunan.",
    Prestasi: "Contoh: juara lomba, publikasi, sertifikasi.",
    Kegiatan: "Contoh: seminar, workshop, bakti sosial.",
    Beasiswa: "Contoh: pembukaan beasiswa, syarat, tenggat.",
    Pengumuman: "Contoh: informasi resmi untuk seluruh mahasiswa."
};

/* =========================================================
   2. SELEKSI ELEMEN DOM
========================================================= */

var form = document.getElementById("form-kiriman");
var inputNama = document.getElementById("nama");
var inputNim = document.getElementById("nim");
var inputEmail = document.getElementById("email");
var inputTelepon = document.getElementById("telepon");
var selectKategori = document.getElementById("kategori");
var inputJudul = document.getElementById("judul");
var inputIsi = document.getElementById("isi");
var cekSetuju = document.getElementById("setuju");
var tbody = document.getElementById("isi-tabel");

/* =========================================================
   3. FUNGSI BANTU
========================================================= */

// Menampilkan notifikasi
function tampilToast(pesan, jenis) {
    var area = document.getElementById("toast-area");
    var toast = document.createElement("div");

    toast.className = "toast " + (jenis || "");
    toast.textContent = pesan;

    area.appendChild(toast);

    setTimeout(function () {
        toast.remove();
    }, 3500);
}

// Mengubah tanggal menjadi format Indonesia
function formatTanggal(tanggal) {
    return tanggal.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

// Menyimpan data ke localStorage
function simpanKeStorage() {
    try {
        localStorage.setItem(
            KUNCI_KIRIMAN,
            JSON.stringify(kiriman)
        );
    } catch (e) {
        tampilToast(
            "Data tidak dapat disimpan di browser ini.",
            "error"
        );
    }
}

// Mengambil data dari localStorage
function muatDariStorage() {
    try {
        var data = localStorage.getItem(KUNCI_KIRIMAN);
        kiriman = data ? JSON.parse(data) : [];
    } catch (e) {
        kiriman = [];
    }
}

/* =========================================================
   4. VALIDASI FORMULIR
========================================================= */

// Menampilkan pesan kesalahan
function setError(input, idError, pesan) {
    document.getElementById(idError).textContent = pesan;

    if (input) {
        input.classList.toggle("is-invalid", pesan !== "");
        input.classList.toggle("is-valid", pesan === "");
    }
}

// Memeriksa seluruh input formulir
function validasiFormulir() {
    var daftarError = [];

    var nama = inputNama.value.trim();
    var email = inputEmail.value.trim();
    var telepon = inputTelepon.value.trim();
    var judul = inputJudul.value.trim();
    var isi = inputIsi.value.trim();

    // Validasi nama
    if (nama === "") {
        daftarError.push({
            el: inputNama,
            id: "err-nama",
            pesan: "Nama lengkap wajib diisi."
        });
    } else if (nama.length < 3) {
        daftarError.push({
            el: inputNama,
            id: "err-nama",
            pesan: "Nama minimal 3 karakter."
        });
    } else if (!/^[A-Za-z\s.'-]+$/.test(nama)) {
        daftarError.push({
            el: inputNama,
            id: "err-nama",
            pesan: "Nama hanya boleh berisi huruf dan spasi."
        });
    } else {
        setError(inputNama, "err-nama", "");
    }
// Validasi NIM
var nim = inputNim.value.trim();

if (nim === "") {
    daftarError.push({
        el: inputNim,
        id: "err-nim",
        pesan: "NIM wajib diisi."
    });
} else if (!/^[0-9]{8,15}$/.test(nim)) {
    daftarError.push({
        el: inputNim,
        id: "err-nim",
        pesan: "NIM harus berupa angka dengan panjang 8 sampai 15 digit."
    });
} else {
    setError(inputNim, "err-nim", "");
}

    // Validasi email
    var polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (email === "") {
        daftarError.push({
            el: inputEmail,
            id: "err-email",
            pesan: "Email wajib diisi."
        });
    } else if (!polaEmail.test(email)) {
        daftarError.push({
            el: inputEmail,
            id: "err-email",
            pesan: "Format email tidak valid. Contoh: nama@email.com"
        });
    } else {
        setError(inputEmail, "err-email", "");
    }

    // Validasi nomor telepon
    var polaTelepon = /^(\+62|62|0)8[1-9][0-9]{7,10}$/;

    if (telepon === "") {
        daftarError.push({
            el: inputTelepon,
            id: "err-telepon",
            pesan: "Nomor telepon wajib diisi."
        });
    } else if (!/^[+0-9]+$/.test(telepon)) {
        daftarError.push({
            el: inputTelepon,
            id: "err-telepon",
            pesan: "Nomor telepon hanya boleh berisi angka."
        });
    } else if (!polaTelepon.test(telepon)) {
        daftarError.push({
            el: inputTelepon,
            id: "err-telepon",
            pesan: "Nomor harus diawali 08 atau +62 dan panjangnya 10 sampai 13 digit."
        });
    } else {
        setError(inputTelepon, "err-telepon", "");
    }

    // Validasi kategori
    if (selectKategori.value === "") {
        daftarError.push({
            el: selectKategori,
            id: "err-kategori",
            pesan: "Pilih salah satu kategori informasi."
        });
    } else {
        setError(selectKategori, "err-kategori", "");
    }

    // Validasi judul
    if (judul === "") {
        daftarError.push({
            el: inputJudul,
            id: "err-judul",
            pesan: "Judul informasi wajib diisi."
        });
    } else if (judul.length < 8) {
        daftarError.push({
            el: inputJudul,
            id: "err-judul",
            pesan: "Judul minimal 8 karakter."
        });
    } else {
        setError(inputJudul, "err-judul", "");
    }

    // Validasi isi informasi
    if (isi === "") {
        daftarError.push({
            el: inputIsi,
            id: "err-isi",
            pesan: "Isi informasi wajib diisi."
        });
    } else if (isi.length < 20) {
        daftarError.push({
            el: inputIsi,
            id: "err-isi",
            pesan: "Isi minimal 20 karakter. Saat ini " +
                isi.length + " karakter."
        });
    } else {
        setError(inputIsi, "err-isi", "");
    }

    // Validasi persetujuan
    if (!cekSetuju.checked) {
        daftarError.push({
            el: null,
            id: "err-setuju",
            pesan: "Centang pernyataan agar informasi dapat dikirim."
        });
    } else {
        setError(null, "err-setuju", "");
    }

    // Menampilkan semua pesan kesalahan
    for (var i = 0; i < daftarError.length; i++) {
        setError(
            daftarError[i].el,
            daftarError[i].id,
            daftarError[i].pesan
        );
    }

    return daftarError;
}

/* =========================================================
   5. MENAMPILKAN DATA KIRIMAN KE TABEL
========================================================= */

function renderKiriman(idBaru) {
    tbody.innerHTML = "";

    var nomor = 0;

    for (var i = 0; i < kiriman.length; i++) {
        var item = kiriman[i];

        // Melewati data yang tidak valid
        if (!item || !item.judul) {
            continue;
        }

        nomor++;

        var tr = document.createElement("tr");

        if (item.id === idBaru) {
            tr.className = "baris-baru";
        }

        var kolom = [
    nomor,
    item.nama,
    item.nim || "-",
    item.judul,
    item.kategori
];

        // Membuat kolom tabel
        for (var k = 0; k < kolom.length; k++) {
            var td = document.createElement("td");

            td.textContent = kolom[k];
            tr.appendChild(td);
        }

        // Membuat tombol hapus
        var tdAksi = document.createElement("td");
        var tombol = document.createElement("button");

        tombol.type = "button";
        tombol.className = "btn-hapus";
        tombol.textContent = "Hapus";

        tombol.setAttribute("data-id", item.id);
        tombol.setAttribute(
            "aria-label",
            "Hapus kiriman " + item.judul
        );

        tdAksi.appendChild(tombol);
        tr.appendChild(tdAksi);

        tbody.appendChild(tr);
    }

    // Mengatur tampilan tabel
    document.getElementById("kosong-kiriman").style.display =
        nomor === 0 ? "block" : "none";

    document.getElementById("tabel-kiriman").style.display =
        nomor === 0 ? "none" : "table";

    document.getElementById("btn-hapus-semua").style.display =
        nomor === 0 ? "none" : "inline-block";

    document.getElementById("stat-kiriman").textContent = nomor;

    renderRingkasan();
}

// Menghitung jumlah kiriman berdasarkan kategori
function renderRingkasan() {
    var hitung = {};

    for (var i = 0; i < kiriman.length; i++) {
        var kat = kiriman[i].kategori;

        hitung[kat] = (hitung[kat] || 0) + 1;
    }

    var bagian = [];

    for (var nama in hitung) {
        bagian.push(nama + ": " + hitung[nama]);
    }

    document.getElementById("ringkasan-kategori").textContent =
        bagian.length
            ? "Ringkasan kategori. " + bagian.join(", ") + "."
            : "";
}

/* =========================================================
   6. MENGHAPUS DATA KIRIMAN
========================================================= */

function hapusKiriman(id) {
    for (var i = 0; i < kiriman.length; i++) {
        if (String(kiriman[i].id) === String(id)) {
            kiriman.splice(i, 1);
            break;
        }
    }

    simpanKeStorage();
    renderKiriman();

    tampilToast(
        "Kiriman berhasil dihapus.",
        "sukses"
    );
}

/* =========================================================
   7. EVENT SUBMIT FORMULIR
========================================================= */

form.addEventListener("submit", function (event) {
    event.preventDefault();

    var hasil = validasiFormulir();

    // Jika masih terdapat kesalahan
    if (hasil.length > 0) {
        if (hasil[0].el) {
            hasil[0].el.focus();
        }

        tampilToast(
            "Terdapat " + hasil.length +
            " kolom yang belum sesuai. Periksa pesan di bawah kolom.",
            "error"
        );

        return;
    }

    // Membuat data baru
    var dataBaru = {
        id: Date.now(),
        nama: inputNama.value.trim(),
        nim: inputNim.value.trim(),
        email: inputEmail.value.trim(),
        telepon: inputTelepon.value.trim(),
        kategori: selectKategori.value,
        judul: inputJudul.value.trim(),
        isi: inputIsi.value.trim(),
        tanggal: formatTanggal(new Date())
    };

    kiriman.push(dataBaru);

    simpanKeStorage();
    renderKiriman(dataBaru.id);

    form.reset();
    resetTampilanForm();

    tampilToast(
        'Berhasil. Informasi "' + dataBaru.judul +
        '" sudah masuk ke redaksi.',
        "sukses"
    );
});

/* =========================================================
   8. EVENT INPUT DAN CHANGE
========================================================= */

// Menghitung jumlah karakter pada isi informasi
inputIsi.addEventListener("input", function () {
    var panjang = inputIsi.value.length;
    var hitung = document.getElementById("hitung-isi");

    hitung.textContent = panjang;

    hitung.parentElement.classList.toggle(
        "batas",
        panjang >= 480
    );
});

// Menampilkan petunjuk kategori
selectKategori.addEventListener("change", function () {
    var hint = document.getElementById("hint-kategori");

    hint.textContent =
        PESAN_KATEGORI[selectKategori.value] || "";

    if (selectKategori.value !== "") {
        setError(selectKategori, "err-kategori", "");
    }
});

/* =========================================================
   9. VALIDASI SAAT KELUAR DARI KOLOM (BLUR)
========================================================= */

// Validasi email
inputEmail.addEventListener("blur", function () {
    var v = inputEmail.value.trim();

    if (v !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
        setError(
            inputEmail,
            "err-email",
            "Format email tidak valid. Contoh: nama@email.com"
        );
    } else if (v !== "") {
        setError(inputEmail, "err-email", "");
    }
});

// Validasi nomor telepon
inputTelepon.addEventListener("blur", function () {
    var v = inputTelepon.value.trim();

    if (v !== "" && !/^(\+62|62|0)8[1-9][0-9]{7,10}$/.test(v)) {
        setError(
            inputTelepon,
            "err-telepon",
            "Nomor harus diawali 08 atau +62 dan panjangnya 10 sampai 13 digit."
        );
    } else if (v !== "") {
        setError(inputTelepon, "err-telepon", "");
    }
});

/* =========================================================
   10. EVENT INPUT NOMOR TELEPON DAN NIM
========================================================= */

// Membatasi nomor telepon
inputTelepon.addEventListener("keypress", function (event) {
    if (!/[0-9+]/.test(event.key)) {
        event.preventDefault();
    }
});

// Membatasi input NIM hanya angka
inputNim.addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9]/g, "");
});

/* =========================================================
   11. EVENT KLIK TOMBOL HAPUS
========================================================= */

tbody.addEventListener("click", function (event) {
    var target = event.target;

    if (target.classList.contains("btn-hapus")) {
        var id = target.getAttribute("data-id");

        if (confirm("Hapus kiriman ini dari daftar?")) {
            hapusKiriman(id);
        }
    }
});

/* =========================================================
   12. HAPUS SEMUA DATA
========================================================= */

document.getElementById("btn-hapus-semua").addEventListener(
    "click",
    function () {
        if (kiriman.length === 0) {
            return;
        }

        if (confirm(
            "Hapus seluruh kiriman? Tindakan ini tidak dapat dibatalkan."
        )) {
            kiriman = [];

            simpanKeStorage();
            renderKiriman();

            tampilToast(
                "Semua kiriman telah dihapus.",
                "sukses"
            );
        }
    }
);

/* =========================================================
   13. RESET FORMULIR
========================================================= */

document.getElementById("btn-reset").addEventListener(
    "click",
    function () {
        setTimeout(resetTampilanForm, 0);
    }
);

// Membersihkan pesan validasi dan tampilan formulir
function resetTampilanForm() {
    var daftarId = [
        "err-nama",
        "err-nim",
        "err-email",
        "err-telepon",
        "err-kategori",
        "err-judul",
        "err-isi",
        "err-setuju"
    ];

    for (var i = 0; i < daftarId.length; i++) {
        document.getElementById(daftarId[i]).textContent = "";
    }

    var kolom = form.querySelectorAll(
        "input, select, textarea"
    );

    kolom.forEach(function (el) {
        el.classList.remove("is-invalid", "is-valid");
    });

    document.getElementById("hitung-isi").textContent = "0";
    document.getElementById("hint-kategori").textContent = "";
}

/* =========================================================
   14. MENU HAMBURGER (MOBILE)
========================================================= */

var btnMenu = document.getElementById("btn-menu");
var menu = document.getElementById("menu-utama");

btnMenu.addEventListener("click", function () {
    var terbuka = menu.classList.toggle("buka");

    btnMenu.setAttribute("aria-expanded", terbuka);
    btnMenu.setAttribute(
        "aria-label",
        terbuka ? "Tutup menu" : "Buka menu"
    );
});

menu.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
        menu.classList.remove("buka");
        btnMenu.setAttribute("aria-expanded", "false");
    }
});

/* =========================================================
   15. TOMBOL ESCAPE UNTUK MENUTUP MODAL
========================================================= */

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        var tutup = document.getElementById("modal-tutup");

        if (tutup) {
            tutup.click();
        }
    }
});

/* =========================================================
   16. INISIALISASI WEBSITE
========================================================= */

// Menampilkan tanggal hari ini
document.getElementById("tanggal-hari-ini").textContent =
    new Date().toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// Menampilkan tahun sekarang
document.getElementById("tahun").textContent =
    new Date().getFullYear();

// Memuat dan menampilkan data kiriman
muatDariStorage();
renderKiriman();
