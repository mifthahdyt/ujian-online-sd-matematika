# 🎓 Website Ujian Online SD — Bahasa Indonesia Kelas IV

Aplikasi website ujian online interaktif berbasis web statis (**HTML5, CSS3, Vanilla JavaScript**) yang dirancang khusus untuk peserta didik Sekolah Dasar (SD). Seluruh 20 butir soal, ilustrasi pendukung, kunci jawaban, dan pembahasan diekstrak secara akurat dari dokumen **Sumatif Akhir Semester (SAS) Bahasa Indonesia Kelas IV (Kurikulum Merdeka)**.

---

## ✨ Fitur Utama

1. **Desain Ramah Anak & Responsif (Mobile-First)**
   - Kombinasi warna cerah namun nyaman di mata (biru utama, kuning aksen, putih bersih, hijau sukses, merah koreksi).
   - Mendukung penuh perangkat HP Android, iPhone, Tablet, Laptop, hingga Desktop (teruji mulai lebar layar `360px` hingga `1920px`).
2. **Halaman Awal (Landing Page) Interaktif**
   - Validasi identitas peserta didik (**Nama Lengkap** dan **Kelas**).
   - Informasi lengkap mata pelajaran, jumlah soal (**20 Soal**), dan durasi ujian (**30 Menit**).
3. **Timer Hitung Mundur Real-Time Berbasis Timestamp**
   - Durasi tepat **30 menit (1.800 detik)** dimulai saat tombol **MULAI UJIAN** ditekan.
   - Menggunakan acuan waktu sistem (`Date.now()`) sehingga tetap akurat meskipun siswa berpindah tab atau me-refresh halaman.
   - Dilengkapi peringatan visual pada **5 menit terakhir** dan **1 menit terakhir**.
   - **Auto-Finish**: Ketika waktu mencapai `00 : 00 : 00`, ujian otomatis dikunci dan langsung dikoreksi.
4. **Mendukung Seluruh 5 Tipe Soal pada Naskah PDF**
   - **Pilihan Ganda** (No. 1–4)
   - **Pilihan Ganda Kompleks** — pilih tepat 2 jawaban (No. 5–8)
   - **Menjodohkan** (No. 9–12)
   - **Isian Singkat** (No. 13–16)
   - **Uraian** (No. 17–20)
5. **Penyimpanan Progres Otomatis (`LocalStorage`)**
   - Setiap jawaban yang dipilih langsung tersimpan ke browser siswa.
   - Jika halaman tidak sengaja ter-refresh, progres jawaban dan sisa waktu langsung dipulihkan tanpa menambah waktu.
6. **Sistem Penilaian Otomatis, Koreksi & Pembahasan Lengkap**
   - Nilai akhir skala **0 – 100** (masing-masing soal berbobot 5 poin).
   - Menampilkan rincian jawaban peserta, kunci jawaban benar, status per nomor, pembahasan sederhana untuk siswa SD, serta tombol **Cetak Hasil Ujian**.

---

## 📁 Struktur Folder Project

```text
ujian-online-sd/
│
├── index.html              # Struktur utama halaman (Landing, Ujian, Hasil & Koreksi)
├── style.css               # Desain modern, animasi, dan tata letak responsif
├── script.js               # Logika timer, penyimpanan LocalStorage, dan sistem penilaian
├── questions.js            # Bank data 20 soal, pilihan jawaban, kunci, dan pembahasan
├── README.md               # Panduan penggunaan dan deployment GitHub Pages
│
└── assets/
    ├── images/             # Ilustrasi pendukung soal (soal-02.svg s.d. soal-17.svg)
    └── icons/              # Ikon dan ilustrasi edukatif halaman utama (hero-edu.svg)
```

---

## 💻 Cara Menjalankan Website Secara Lokal

Karena website ini dibangun menggunakan HTML, CSS, dan JavaScript murni tanpa backend:
1. Ekstrak folder `ujian-online-sd`.
2. Klik dua kali file `index.html` untuk membukanya langsung di browser (**Google Chrome**, Microsoft Edge, Firefox, atau Safari).
3. *(Opsional)* Jika menggunakan VS Code, klik kanan pada `index.html` lalu pilih **Open with Live Server**.

---

## 🚀 Panduan Deployment ke GitHub Pages (Langkah demi Langkah)

Anda dapat meng-online-kan website ini secara **gratis** melalui **GitHub Pages** agar bisa diakses siswa lewat HP atau laptop:

### Langkah 1: Buat Akun & Repository GitHub
1. Buka [github.com](https://github.com) dan masuk (Login) ke akun Anda.
2. Klik tombol **+** di pojok kanan atas, lalu pilih **New repository**.
3. Isi **Repository name**, misalnya: `ujian-online-sd-bindo`.
4. Pilih visibilitas **Public**.
5. Klik tombol **Create repository**.

### Langkah 2: Unggah (Upload) Seluruh File Project
1. Pada halaman repository yang baru dibuat, klik tautan **uploading an existing file**.
2. Buka folder `ujian-online-sd` di komputer Anda, pilih **semua isi di dalamnya** (`index.html`, `style.css`, `script.js`, `questions.js`, `README.md`, dan folder `assets/`).
3. Seret dan jatuhkan (*drag & drop*) seluruh file dan folder tersebut ke area unggah di browser.
4. Tunggu hingga seluruh file selesai terunggah, tulis pesan commit di bawah (misalnya: `Upload website ujian online SD`), lalu klik **Commit changes**.

### Langkah 3: Aktifkan GitHub Pages
1. Masuk ke tab **Settings** (ikon roda gigi) di bagian atas repository Anda.
2. Pada menu sebelah kiri, klik **Pages**.
3. Di bagian **Build and deployment** → **Source**, pilih **Deploy from a branch**.
4. Pada bagian **Branch**, pilih `main` (atau `master`) dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu sekitar 1–2 menit, lalu refresh halaman **Pages**. Akan muncul tautan website Anda, misalnya:
   `https://username-anda.github.io/ujian-online-sd-bindo/`
6. Bagikan tautan tersebut kepada peserta didik untuk mulai mengerjakan ujian!

---

## 🛠️ Cara Memperbarui Soal di Kemudian Hari

1. Buka file `questions.js` menggunakan editor teks (Notepad, Notepad++, atau VS Code).
2. Ubah teks pertanyaan, pilihan jawaban (`options`), kunci jawaban (`answer`), atau pembahasan (`explanation`) pada objek di dalam array `QUESTIONS_DATA`.
3. Jika menambah gambar soal baru, simpan gambar ke folder `assets/images/` dan sesuaikan properti `image: "assets/images/nama-gambar.svg"`.
4. Simpan perubahan dan unggah ulang file `questions.js` ke GitHub.

---

## 🔒 Catatan Teknis Keamanan (Hosting Statis)
Karena aplikasi berjalan sepenuhnya di sisi klien (*client-side* / browser) melalui GitHub Pages tanpa server backend, data soal dan kunci jawaban di dalam `questions.js` dapat dilihat apabila seseorang membuka *Developer Tools / View Page Source* pada browser. Untuk ujian formatif dan latihan mandiri SD, arsitektur ini sangat cepat, ringan, dan gratis. Jika di kemudian hari dibutuhkan kerahasiaan kunci jawaban tingkat tinggi untuk ujian nasional/resmi, disarankan menambahkan backend server untuk memvalidasi jawaban.
