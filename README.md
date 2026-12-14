# Warta Unpam Serang – Portal Berita dan Informasi Kampus

## 1. Identitas Mahasiswa

- **Nama:** Mutiara Zahra
- **NIM:** 241091700149
- **Nomor Absensi:** 17
- **Tema Proyek:** Tema 17 – Website Portal Berita dan Informasi Kampus
- **Mata Kuliah:** Pemrograman Web 1 (UAS Paket G)
- **Program Studi:** Sistem Informasi S-1
- **Universitas:** Universitas Pamulang Kampus Serang

## 2. Deskripsi dan Tujuan

Warta Unpam Serang merupakan website portal berita dan informasi kampus yang menyajikan berita terbaru, pengumuman resmi, kategori informasi, serta detail publikasi. Website ini juga menyediakan formulir bagi mahasiswa untuk mengirimkan informasi kepada redaksi.

Tujuan pengembangan website ini adalah memudahkan mahasiswa dalam memperoleh informasi seputar kegiatan dan pengumuman kampus secara praktis melalui komputer maupun smartphone.

## 3. Fitur Utama

- **Halaman Beranda:** Menampilkan nama website, deskripsi, navigasi, gambar kampus, dan statistik informasi.
- **Berita Terbaru:** Menampilkan berita kampus yang dimuat menggunakan AJAX dari file `berita.json`.
- **Filter dan Pencarian:** Memudahkan pengunjung mencari berita berdasarkan kategori dan judul.
- **Detail Berita:** Menampilkan isi berita melalui jendela modal.
- **Pengumuman Resmi:** Menampilkan pengumuman dari file `pengumuman.json` menggunakan jQuery AJAX dalam bentuk accordion.
- **Daftar Baca:** Menyimpan berita pilihan ke localStorage melalui interaksi pada kartu berita.
- **Formulir Kirim Informasi:** Memungkinkan mahasiswa mengirim informasi kepada redaksi dengan validasi input dan notifikasi.
- **Tabel Kiriman Masuk:** Menampilkan data yang dikirim serta menyediakan fitur menghapus satu data atau seluruh data.
- **Desain Responsif:** Menyesuaikan tampilan website pada komputer dan smartphone.

## 4. Teknologi yang Digunakan

- **HTML5:** Membuat struktur dan elemen website.
- **CSS3:** Mengatur desain, warna, tata letak, dan tampilan responsif.
- **JavaScript:** Mengatur logika program, validasi formulir, manipulasi DOM, dan event handling.
- **jQuery 3.7.1:** Membantu proses manipulasi elemen dan interaksi website.
- **AJAX:** Mengambil data berita dan pengumuman dari file JSON tanpa memuat ulang seluruh halaman.
- **JSON:** Menyimpan data berita dan pengumuman.
- **LocalStorage:** Menyimpan daftar baca dan data kiriman pada browser.

## 5. Struktur Folder

```text
Project uas/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   ├── script.js
│   └── jquery-app.js
│
├── data/
│   ├── berita.json
│   └── pengumuman.json
│
└── images/
    ├── gedung.jpg
    ├── berita-1.jpeg
    ├── berita-2.jpeg
    ├── berita-3.jpeg
    ├── berita-4.jpeg
    ├── berita-5.jpeg
    ├── berita-6.jpeg
    ├── berita-7.jpeg
    └── berita-8.jpeg
```

## 6. Cara Menjalankan Website

Website dapat dijalankan menggunakan beberapa cara berikut:

**1. Menggunakan VS Code**
- Buka folder proyek di Visual Studio Code.
- Pastikan ekstensi Live Server sudah terpasang.
- Klik kanan pada file `index.html`.
- Pilih **Open with Live Server**.

**2. Menggunakan Python**
- Buka terminal pada folder proyek.
- Jalankan perintah:

```bash
python -m http.server 8000
```

- Buka browser dan akses `http://localhost:8000`.

**3. Menggunakan GitHub Pages**
- Upload seluruh folder proyek ke repository GitHub.
- Buka menu Settings pada repository.
- Pilih Pages.
- Atur Branch menjadi `main` dan folder `/ (root)`.
- Simpan pengaturan untuk memublikasikan website.

**Catatan:** Website membutuhkan koneksi internet untuk memuat library jQuery dan Google Fonts dari CDN. Gunakan Live Server atau server lokal agar file JSON dapat diakses melalui AJAX.

## 7. Tautan Website

- **Website:** https://tiaraazahrq077-bot.github.io/project-uas-portalberita/
- **Repository GitHub:** https://github.com/tiaraazahrq077-bot/project-uas-portalberita/

## 8. Screenshot Website

Screenshot tampilan website dapat ditambahkan ke folder `images/`.

**Tampilan Komputer**

![Tampilkan Website Deskop](images/Screenshot_deskop.png)

**Tampilan Smartphone**

![Tampilkan Website Smartphone](images/Screenshot_smartphone.png)

## 9. Video Tutorial

- **Video Tutorial:** https://youtu.be/GO2XNyW40rU

Video berisi penjelasan mengenai tujuan website, fitur utama, cara penggunaan, serta penerapan HTML, CSS, JavaScript, jQuery, DOM, event handling, dan AJAX.
