# SMART EXAM — Ujian Online Matematika Kelas IV (SAS Ganjil)

Website ujian statis (HTML + CSS + JavaScript) berisi **20 soal** hasil penyusunan dari kisi-kisi SAS Matematika Kelas IV Fase B, KKKS Kec. Sinjai Timur. Waktu ujian **90 menit**.

## Fitur
Halaman awal dengan identitas peserta · timer akurat (tetap benar setelah refresh/pindah tab) · satu soal per layar · 5 bentuk soal (PG, PGK, menjodohkan, isian, uraian) · jawaban tersimpan otomatis · penilaian otomatis + rubrik uraian untuk guru · koreksi dan pembahasan · cetak hasil · responsif HP/tablet/laptop.

## Struktur folder
```
index.html          halaman utama
css/style.css       tampilan
js/questions.js     SOAL, KUNCI, PEMBAHASAN (file yang diedit guru)
js/app.js           alur aplikasi      js/timer.js    waktu
js/grading.js       penilaian          js/storage.js  penyimpanan
documentation/      analisis, pemetaan indikator, kunci guru
.nojekyll
```

## Cara memasang di GitHub Pages (untuk pemula)
1. Ekstrak file ZIP. Anda akan mendapat folder `smart-exam-sd`.
2. Buka github.com, masuk (atau daftar gratis), klik **New repository**. Beri nama, misalnya `ujian-mtk-4`, pilih **Public**, klik **Create repository**.
3. Klik **uploading an existing file**. Seret **isi** folder `smart-exam-sd` (index.html, css, js, assets, documentation, README.md, .nojekyll) ke halaman itu. Pastikan `index.html` berada di baris paling atas repository, bukan di dalam sub-folder. Klik **Commit changes**.
4. Buka **Settings → Pages**. Pada *Source* pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, klik **Save**.
5. Tunggu 1–3 menit. Link muncul di halaman yang sama: `https://NAMA-ANDA.github.io/ujian-mtk-4/`. Bagikan link itu ke murid.

Catatan: folder `documentation/` berisi kunci jawaban guru dan ikut terunggah ke repository publik. Hapus folder itu dari repository jika tidak ingin kunci terlihat.

## Mengganti soal atau kunci
Buka `js/questions.js` (bisa langsung diedit di GitHub dengan ikon pensil). Tiap soal punya `text` (pertanyaan), `options`/`left`/`choices`, `answer` (kunci), dan `explain` (pembahasan).
- Pilihan ganda: `answer` berisi nomor pilihan mulai dari 0 (A=0, B=1, C=2, D=3).
- PGK: `answer:[0,2]` berarti A dan C. Menjodohkan: `answer` berisi nomor pilihan untuk tiap baris kiri.
- Isian: `accept:["6"]` daftar jawaban yang dianggap benar.
- Pecahan ditulis `{3/4}`.
Jika jumlah soal berubah, hasil dan statistik menyesuaikan otomatis. Ubah durasi di `EXAM_META.durasiMenit`.
Jika memakai soal baru, ubah juga `KEY` di `js/storage.js` agar data sesi lama tidak bentrok.

## Menilai soal uraian
Setelah murid selesai, di halaman hasil tiap soal uraian punya kotak **Skor guru** (0–5) dan rubrik. Isi keempatnya, lalu nilai berubah dari "sementara" menjadi "akhir". Skor guru tersimpan di browser yang sama.

## Mereset sesi
Di halaman awal tekan **Mulai sesi baru (hapus data)**. Pada perangkat bersama, lakukan ini setelah tiap murid.

## Keterbatasan (jujur)
Kunci jawaban ada di `js/questions.js` dan bisa dilihat lewat source code browser. Data hanya tersimpan di perangkat murid. Gunakan untuk latihan atau ujian terawasi.
