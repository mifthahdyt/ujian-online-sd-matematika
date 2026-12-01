/**
 * DATA SOAL UJIAN ONLINE SD — BAHASA INDONESIA KELAS IV (SEMESTER GANJIL)
 * Sumber: Paket_SAS_Bahasa_Indonesia_Kelas_IV.pdf (20 Butir Soal)
 * 
 * Catatan Skoring & Bobot:
 * Setiap soal bernilai maksimal 5 poin (20 soal x 5 poin = 100 poin).
 * - Pilihan Ganda (No. 1-4): Benar = 5 poin, Salah/Kosong = 0 poin.
 * - Pilihan Ganda Kompleks (No. 5-8): Memilih tepat 2 jawaban benar = 5 poin (parsial = 2.5 poin / atau sesuai proporsi ketepatan).
 * - Menjodohkan (No. 9-12): Semua pasangan tepat = 5 poin (penilaian proporsional per pasangan tepat agar adil bagi siswa SD).
 * - Isian Singkat (No. 13-16): Pencocokan kata kunci utama / angka tepat = 5 poin.
 * - Uraian (No. 17-20): Evaluasi berbasis rubrik kata kunci & kelengkapan poin (0-4 dikonversi ke skala 0-5 poin sesuai pedoman PDF).
 */

const EXAM_METADATA = {
  title: "SUMATIF AKHIR SEMESTER (SAS)",
  subject: "Bahasa Indonesia",
  gradeDefault: "Kelas IV (Empat) / Semester Ganjil",
  curriculum: "Kurikulum Merdeka",
  totalQuestions: 20,
  durationMinutes: 30,
  durationSeconds: 1800,
  maxScore: 100
};

const QUESTIONS_DATA = [
  {
    id: 1,
    number: 1,
    type: "pg",
    typeLabel: "Pilihan Ganda",
    topic: "Suasana dan Mimik Puisi",
    passageTitle: "Bacalah puisi berikut!",
    passage: `Pagi menyapa daun berembun,
Burung bernyanyi di dahan jati.
Sungai jernih mengalir santun,
Kupu-kupu menari di tepi.

Bunga mekar di bawah mentari,
Angin lembut membelai taman.
Hatiku riang melihat bumi,
Ingin kujaga sepanjang zaman.`,
    question: "Bagaimana suasana dan mimik wajah yang tepat ketika membacakan bait kedua puisi tersebut?",
    options: [
      { key: "A", text: "Sedih, dengan wajah murung." },
      { key: "B", text: "Marah, dengan dahi berkerut." },
      { key: "C", text: "Gembira, dengan wajah ceria dan tersenyum." },
      { key: "D", text: "Takut, dengan wajah tegang." }
    ],
    answer: "C",
    explanation: "Bait kedua berisi bunga yang mekar, angin lembut, dan rasa riang saat melihat alam. Kata "riang" menunjukkan suasana gembira. Karena itu, puisi dibacakan dengan wajah ceria dan senyum yang sesuai dengan isi puisi."
  },
  {
    id: 2,
    number: 2,
    type: "pg",
    typeLabel: "Pilihan Ganda",
    topic: "Peristiwa Utama / Titik Balik Cerita",
    image: "assets/images/soal-02.svg",
    imageCaption: "Ilustrasi: Panen Bersama di Padang Rumput",
    passageTitle: "Perhatikan ilustrasi dan urutan kegiatan panen bersama berikut!",
    passage: `PANEN BERSAMA DI PADANG RUMPUT
07.00 mulai bekerja | 08.00 panen | 09.00 hujan turun | 09.30 panen diselamatkan

Dalam cerita fabel, Kelinci, Kura-kura, dan teman-temannya sepakat memanen jagung bersama. Pukul 07.00 mereka berkumpul. Pukul 08.00 mereka mulai memetik jagung dan berhasil mengumpulkan 6 keranjang. Pukul 09.00 hujan deras turun sehingga air sungai naik dan beberapa keranjang hampir hanyut. Kelinci segera mengajak teman-temannya memindahkan hasil panen ke tempat yang lebih tinggi. Pada pukul 09.30, sebanyak 18 keranjang berhasil diselamatkan. Mereka lalu melanjutkan panen dengan hati-hati.`,
    question: "Peristiwa yang menjadi titik balik cerita tersebut adalah ...",
    options: [
      { key: "A", text: "Kelinci dan teman-temannya berkumpul pukul 07.00." },
      { key: "B", text: "Mereka mulai memetik jagung pukul 08.00." },
      { key: "C", text: "Hujan membuat air sungai naik dan Kelinci mengajak teman-temannya menyelamatkan hasil panen." },
      { key: "D", text: "Mereka melanjutkan panen setelah berhasil mengumpulkan 18 keranjang." }
    ],
    answer: "C",
    explanation: "Pada awal cerita, hewan-hewan berkumpul dan mulai memanen. Masalah muncul ketika hujan membuat air sungai naik dan keranjang terancam hanyut. Tindakan Kelinci mengajak teman-temannya menyelamatkan panen mengubah jalannya cerita. Peristiwa inilah titik balik yang membuat hasil panen dapat diselamatkan."
  },
  {
    id: 3,
    number: 3,
    type: "pg",
    typeLabel: "Pilihan Ganda",
    topic: "Ide Pokok Paragraf Nonsastra",
    passageTitle: "Bacalah paragraf berikut!",
    passage: `Sampah plastik perlu dikelola dengan baik agar tidak mencemari lingkungan. Dari 20 kilogram sampah yang dikumpulkan di sekolah, 8 kilogram di antaranya merupakan sampah plastik. Artinya, sampah plastik mencapai 40 persen dari seluruh sampah tersebut. Botol dan wadah plastik yang masih layak dapat digunakan kembali, sedangkan plastik yang tidak terpakai dapat dipilah untuk didaur ulang. Kebiasaan memilah sampah membantu mengurangi jumlah plastik yang berakhir di tempat pembuangan.`,
    question: "Ide pokok paragraf tersebut adalah ...",
    options: [
      { key: "A", text: "Jumlah sampah di sekolah selalu mencapai 20 kilogram." },
      { key: "B", text: "Pentingnya mengelola dan memilah sampah plastik agar pencemaran berkurang." },
      { key: "C", text: "Botol plastik merupakan satu-satunya jenis sampah di sekolah." },
      { key: "D", text: "Sampah plastik selalu lebih berat daripada sampah lainnya." }
    ],
    answer: "B",
    explanation: "Sebagian besar kalimat menjelaskan perlunya mengelola, menggunakan kembali, dan memilah sampah plastik. Data 8 kilogram dari 20 kilogram atau 40 persen hanya menjadi rincian pendukung. Jadi, ide pokoknya adalah pentingnya mengelola dan memilah sampah plastik agar pencemaran berkurang."
  },
  {
    id: 4,
    number: 4,
    type: "pg",
    typeLabel: "Pilihan Ganda",
    topic: "Watak Tokoh Berdasarkan Tindakan",
    image: "assets/images/soal-04.svg",
    imageCaption: "Ilustrasi: Rani memperbaiki poster bersama teman-temannya.",
    passageTitle: "Perhatikan ilustrasi dan kutipan cerita berikut!",
    passage: `Saat pameran kelas akan dimulai, poster buatan Rani tertiup angin hingga salah satu sisinya sobek. Rani tidak marah atau menyalahkan teman-temannya. Ia mengambil kertas cadangan, lalu meminta bantuan dua orang teman untuk menempelkan kembali bagian yang sobek. Mereka bekerja bersama sampai poster selesai diperbaiki sebelum juri datang.`,
    question: "Watak Rani yang paling tepat berdasarkan tindakannya adalah ...",
    options: [
      { key: "A", text: "Pemarah dan suka menyalahkan orang lain." },
      { key: "B", text: "Mudah menyerah ketika menghadapi masalah." },
      { key: "C", text: "Tenang, bertanggung jawab, dan mau bekerja sama." },
      { key: "D", text: "Sombong karena merasa pekerjaannya paling baik." }
    ],
    answer: "C",
    explanation: "Rani tidak marah ketika poster sobek. Ia mencari kertas cadangan dan meminta bantuan teman. Tindakan tersebut menunjukkan bahwa Rani tenang saat menghadapi masalah, bertanggung jawab menyelesaikan tugas, dan mau bekerja sama."
  },
  {
    id: 5,
    number: 5,
    type: "pgk",
    typeLabel: "Pilihan Ganda Kompleks (Pilih 2 Jawaban)",
    topic: "Pelafalan dan Intonasi Puisi",
    passageTitle: "Bacalah bait puisi yang telah diberi tanda jeda (/) dan penekanan kata berikut!",
    passage: `Di tepi sawah / padi menguning,
Burung kecil terbang tinggi.
Terima kasih, wahai petani,
Jasamu besar bagi negeri.`,
    question: "Pilih dua pernyataan yang benar tentang cara membaca puisi tersebut.",
    options: [
      { key: "A", text: "Berhenti sejenak pada tanda jeda (/)." },
      { key: "B", text: "Membaca semua baris dengan cepat tanpa memperhatikan tanda baca." },
      { key: "C", text: "Mengucapkan kata yang ditekankan dengan suara lebih kuat dan jelas." },
      { key: "D", text: "Membaca puisi tanpa perubahan intonasi agar terdengar datar." }
    ],
    answer: ["A", "C"],
    explanation: "Tanda garis miring (/) menunjukkan tempat berhenti sebentar atau jeda. Kata yang diberi penekanan dibaca lebih kuat dan jelas agar maknanya terasa. Membaca terlalu cepat atau datar tidak sesuai dengan tanda dan isi puisi."
  },
  {
    id: 6,
    number: 6,
    type: "pgk",
    typeLabel: "Pilihan Ganda Kompleks (Pilih 2 Jawaban)",
    topic: "Latar Cerita dan Durasi Perjalanan",
    image: "assets/images/soal-06.svg",
    imageCaption: "Ilustrasi Perjalanan: Desa - Hutan Bambu - Danau",
    passageTitle: "Perhatikan ilustrasi perjalanan dan bacaan dongeng berikut!",
    passage: `Lila dan Burung Hantu berangkat dari Desa Pelangi pukul 06.00. Setelah berjalan selama 2 jam, mereka tiba di Hutan Bambu pukul 08.00. Hutan itu sejuk, rindang, dan dipenuhi suara burung. Mereka beristirahat selama 30 menit, kemudian melanjutkan perjalanan selama 1 jam. Pukul 09.30 mereka tiba di Danau Biru yang airnya tenang dan jernih.`,
    question: "Pilih dua pernyataan yang sesuai dengan latar cerita tersebut.",
    options: [
      { key: "A", text: "Lila tiba di Hutan Bambu pukul 08.00 setelah berjalan selama 2 jam." },
      { key: "B", text: "Lila tiba di Hutan Bambu pukul 09.00 setelah berjalan selama 3 jam." },
      { key: "C", text: "Hutan Bambu memiliki suasana sejuk dan rindang." },
      { key: "D", text: "Hutan Bambu digambarkan panas, gersang, dan tidak memiliki pepohonan." }
    ],
    answer: ["A", "C"],
    explanation: "Lila berangkat pukul 06.00 dan berjalan selama 2 jam. Pukul 06.00 ditambah 2 jam adalah pukul 08.00, sehingga pernyataan A benar. Cerita juga menyebut Hutan Bambu sejuk dan rindang, sehingga C benar."
  },
  {
    id: 7,
    number: 7,
    type: "pgk",
    typeLabel: "Pilihan Ganda Kompleks (Pilih 2 Jawaban)",
    topic: "Amanat Kerja Sama",
    passageTitle: "Bacalah cerita berikut!",
    passage: `Murid kelas IV akan mengadakan bazar. Sinta bertugas membuat daftar barang, Beni menata meja, dan Lala menghias tempat bazar. Ketika Beni kesulitan memindahkan meja, Sinta dan Lala segera membantu. Mereka juga saling meminjamkan alat dan menyelesaikan tugas tepat waktu. Bazar kelas pun berjalan lancar karena semua murid bekerja sama.`,
    question: "Pilih dua perilaku sehari-hari yang sesuai dengan amanat cerita tersebut.",
    options: [
      { key: "A", text: "Membagi tugas dan menjalankannya dengan tanggung jawab." },
      { key: "B", text: "Menolak membantu teman karena tugasnya sudah selesai." },
      { key: "C", text: "Membantu teman yang mengalami kesulitan." },
      { key: "D", text: "Mengaku paling berjasa dan tidak menghargai kerja teman." }
    ],
    answer: ["A", "C"],
    explanation: "Murid-murid membagi tugas dan saling membantu ketika ada teman yang kesulitan. Perilaku tersebut menunjukkan kerja sama. Menolak membantu atau mengaku paling berjasa justru bertentangan dengan amanat cerita."
  },
  {
    id: 8,
    number: 8,
    type: "pgk",
    typeLabel: "Pilihan Ganda Kompleks (Pilih 2 Jawaban)",
    topic: "Informasi Rincian pada Infografik",
    image: "assets/images/soal-08.svg",
    imageCaption: "Infografik: Pekan Literasi di Perpustakaan Daerah",
    passageTitle: "Perhatikan infografik laporan singkat berikut!",
    passage: `Selama Pekan Literasi, Perpustakaan Daerah dikunjungi 240 orang. Para pengunjung memanfaatkan berbagai koleksi bacaan yang tersedia.`,
    question: "Pilih dua informasi rincian tentang jenis koleksi yang dipinjam berdasarkan infografik.",
    options: [
      { key: "A", text: "Sebanyak 90 buku cerita anak dipinjam." },
      { key: "B", text: "Sebanyak 90 orang mengunjungi perpustakaan setiap hari." },
      { key: "C", text: "Sebanyak 60 buku pengetahuan dipinjam." },
      { key: "D", text: "Sebanyak 240 buku sejarah dipinjam." }
    ],
    answer: ["A", "C"],
    explanation: "Infografik menyebut 90 buku cerita anak dan 60 buku pengetahuan dipinjam. Kedua angka tersebut merupakan rincian jenis koleksi. Angka 240 menunjukkan jumlah pengunjung, bukan jumlah buku sejarah."
  },
  {
    id: 9,
    number: 9,
    type: "matching",
    typeLabel: "Menjodohkan",
    topic: "Istilah Teknik Membaca Puisi",
    question: "Pasangkan istilah teknik membaca puisi pada lajur kiri dengan pengertian yang tepat pada lajur kanan.",
    leftItems: [
      { id: "1", text: "1. Intonasi" },
      { id: "2", text: "2. Jeda" },
      { id: "3", text: "3. Artikulasi" },
      { id: "4", text: "4. Mimik" }
    ],
    rightOptions: [
      { key: "A", text: "A. Kejelasan dalam mengucapkan bunyi atau kata." },
      { key: "B", text: "B. Perubahan tinggi-rendah suara ketika membaca." },
      { key: "C", text: "C. Ekspresi wajah yang menunjukkan perasaan." },
      { key: "D", text: "D. Berhenti sebentar pada bagian tertentu saat membaca." }
    ],
    answer: {
      "1": "B",
      "2": "D",
      "3": "A",
      "4": "C"
    },
    explanation: "1-B (Intonasi adalah perubahan tinggi-rendah suara), 2-D (Jeda adalah berhenti sebentar), 3-A (Artikulasi berarti kejelasan pengucapan kata), 4-C (Mimik adalah ekspresi wajah yang menunjukkan perasaan)."
  },
  {
    id: 10,
    number: 10,
    type: "matching",
    typeLabel: "Menjodohkan",
    topic: "Watak Tokoh dalam Drama",
    passageTitle: "Bacalah kutipan naskah drama berikut!",
    passage: `Bima: "Ayo, aku bantu membawa buku-buku ini ke kelas."
Sari: "Sebelum dikumpulkan, sebaiknya kita periksa jumlah bukunya sekali lagi."
Danu: "Cepatlah! Aku tidak suka menunggu."
Setelah diingatkan, Danu meminta maaf dan membantu teman-temannya.`,
    question: "Pasangkan nama tokoh dengan wataknya.",
    leftItems: [
      { id: "1", text: "1. Bima" },
      { id: "2", text: "2. Sari" },
      { id: "3", text: "3. Danu" }
    ],
    rightOptions: [
      { key: "A", text: "A. Teliti dan berhati-hati." },
      { key: "B", text: "B. Suka menolong." },
      { key: "C", text: "C. Tidak sabar." }
    ],
    answer: {
      "1": "B",
      "2": "A",
      "3": "C"
    },
    explanation: "1-B (Bima menawarkan bantuan sehingga wataknya suka menolong), 2-A (Sari mengusulkan memeriksa jumlah buku lagi sehingga ia teliti dan berhati-hati), 3-C (Danu mengatakan tidak suka menunggu sehingga ia digambarkan tidak sabar)."
  },
  {
    id: 11,
    number: 11,
    type: "matching",
    typeLabel: "Menjodohkan",
    topic: "Ide Pokok Tiga Paragraf",
    passageTitle: "Bacalah teks nonsastra berikut yang terdiri atas tiga paragraf!",
    passage: `Paragraf 1
Air sangat dibutuhkan oleh tubuh. Air menjadi bagian dari darah dan membantu mengangkut zat-zat yang diperlukan tubuh. Air juga membantu menjaga suhu tubuh.

Paragraf 2
Saat beraktivitas di sekolah, kita perlu mengingat untuk minum air. Dita membawa botol kosong berkapasitas 1 liter. Ia mengisi botol itu dua kali, masing-masing 500 mililiter, sehingga jumlahnya menjadi 1 liter. Minum air membuat Dita merasa segar saat belajar.

Paragraf 3
Air bersih perlu dijaga dan digunakan dengan bijak. Kita dapat menutup keran setelah mencuci tangan dan tidak membiarkan air mengalir tanpa keperluan. Dengan begitu, persediaan air bersih tidak terbuang sia-sia.`,
    question: "Pasangkan nomor paragraf dengan ide pokoknya.",
    leftItems: [
      { id: "1", text: "1. Paragraf 1" },
      { id: "2", text: "2. Paragraf 2" },
      { id: "3", text: "3. Paragraf 3" }
    ],
    rightOptions: [
      { key: "A", text: "A. Cara menghemat dan menjaga penggunaan air bersih." },
      { key: "B", text: "B. Air memiliki berbagai manfaat bagi tubuh." },
      { key: "C", text: "C. Minum air membantu menjaga kesegaran saat beraktivitas." }
    ],
    answer: {
      "1": "B",
      "2": "C",
      "3": "A"
    },
    explanation: "1-B (Paragraf 1 menjelaskan manfaat air bagi tubuh), 2-C (Paragraf 2 menjelaskan bahwa minum air membantu Dita tetap segar saat belajar), 3-A (Paragraf 3 menjelaskan cara menjaga dan menghemat air bersih)."
  },
  {
    id: 12,
    number: 12,
    type: "matching",
    typeLabel: "Menjodohkan",
    topic: "Simpulan Pesan Pantun",
    passageTitle: "Bacalah tiga bait pantun nasihat berikut!",
    passage: `Bait 1
Pergi ke taman membawa bekal,
Singgah sebentar membeli jamu.
Rajin belajar janganlah tinggal,
Agar tercapai cita-citamu.

Bait 2
Pagi hari menanam melati,
Disiram air dekat perigi.
Berkata jujur sepenuh hati,
Membuat teman percaya lagi.

Bait 3
Jalan pagi di tepi kali,
Melihat bunga warna merah.
Jaga alam setiap hari,
Agar lingkungan bersih dan cerah.`,
    question: "Pasangkan setiap bait pantun dengan simpulan pesannya.",
    leftItems: [
      { id: "1", text: "1. Bait 1" },
      { id: "2", text: "2. Bait 2" },
      { id: "3", text: "3. Bait 3" }
    ],
    rightOptions: [
      { key: "A", text: "A. Kita harus menjaga kebersihan dan kelestarian alam." },
      { key: "B", text: "B. Kita perlu rajin belajar untuk meraih cita-cita." },
      { key: "C", text: "C. Kita harus berkata jujur agar dipercaya orang lain." }
    ],
    answer: {
      "1": "B",
      "2": "C",
      "3": "A"
    },
    explanation: "1-B (Bait 1 mengajak pembaca rajin belajar agar cita-cita tercapai), 2-C (Bait 2 mengajarkan kejujuran agar orang lain percaya), 3-A (Bait 3 mengajak menjaga alam supaya lingkungan bersih dan cerah)."
  },
  {
    id: 13,
    number: 13,
    type: "short",
    typeLabel: "Isian Singkat",
    topic: "Klimaks Cerita Lomba Estafet",
    image: "assets/images/soal-13.svg",
    imageCaption: "Ilustrasi Urutan Adegan Lomba Lari Estafet",
    passageTitle: "Perhatikan urutan adegan lomba lari estafet berikut!",
    passage: `Dalam lomba estafet, pelari pertama mulai berlari pukul 08.00. Pukul 08.02 ia menyerahkan tongkat kepada pelari kedua. Saat pergantian berikutnya pada pukul 08.04, tongkat terlepas dari tangan Riko dan hampir jatuh. Teman-temannya terkejut karena tim lawan semakin dekat. Riko segera mengambil tongkat itu dan menyerahkannya kepada pelari berikutnya. Pada pukul 08.07, pelari terakhir berhasil mencapai garis finis.`,
    question: "Tuliskan peristiwa yang menjadi puncak masalah (klimaks) dalam cerita tersebut!",
    placeholder: "Ketik jawaban singkatmu di sini...",
    answerText: "Tongkat estafet terlepas dari tangan Riko saat pergantian pelari pada pukul 08.04.",
    requiredKeywords: [
      ["tongkat"],
      ["terlepas", "lepas", "jatuh"],
      ["riko", "08.04", "pergantian"]
    ],
    explanation: "Tongkat estafet terlepas dari tangan Riko saat pergantian pelari pukul 08.04. Bagian ini merupakan puncak masalah karena tim terancam tertinggal dan teman-temannya terkejut. Setelah Riko mengambil tongkat, masalah mulai terselesaikan."
  },
  {
    id: 14,
    number: 14,
    type: "short",
    typeLabel: "Isian Singkat",
    topic: "Sudut Pandang Pengarang",
    passageTitle: "Bacalah paragraf pembuka cerita rakyat berikut!",
    passage: `Aku tinggal di sebuah desa yang berada di kaki gunung. Setiap pagi, aku membantu Ibu menyiram tanaman di halaman. Suatu hari, aku menemukan sebuah batu berwarna keemasan di dekat sungai.`,
    question: "Jenis sudut pandang pengarang yang digunakan dalam kutipan tersebut adalah ...",
    placeholder: "Contoh: Sudut pandang orang ...",
    answerText: "Sudut pandang orang pertama pelaku utama.",
    requiredKeywords: [
      ["orang pertama", "pertama", "ke-1", "kesatu"]
    ],
    explanation: "Sudut pandang orang pertama pelaku utama. Buktinya, pengarang menggunakan kata "aku" dan tokoh "aku" menceritakan pengalaman yang dialaminya sendiri, seperti tinggal di desa dan membantu Ibu."
  },
  {
    id: 15,
    number: 15,
    type: "short",
    typeLabel: "Isian Singkat",
    topic: "Tema Cerita tentang Petani",
    passageTitle: "Bacalah ringkasan dongeng Nusantara berikut!",
    passage: `Seorang petani menemukan ladang yang menghasilkan padi berwarna keemasan. Awalnya ia senang dan membagikan sebagian hasil panen kepada tetangganya. Lama-kelamaan, ia ingin menguasai seluruh hasil panen dan tidak mau berbagi. Ia menyimpan semua padi untuk dirinya sendiri. Karena tidak mau bekerja sama, ia kesulitan mengurus ladang yang semakin luas dan akhirnya hasil panennya rusak.`,
    question: "Tema utama cerita tersebut dalam satu atau dua kata adalah ...",
    placeholder: "Tuliskan 1 atau 2 kata...",
    answerText: "Keserakahan",
    requiredKeywords: [
      ["serakah", "keserakahan", "tamak", "ketamakan"]
    ],
    explanation: "Keserakahan. Petani awalnya mau berbagi, tetapi kemudian ingin menguasai seluruh hasil panen untuk dirinya sendiri. Sikap ingin memiliki semuanya dan tidak mau berbagi menunjukkan keserakahan."
  },
  {
    id: 16,
    number: 16,
    type: "short",
    typeLabel: "Isian Singkat",
    topic: "Selisih Pertumbuhan Tanaman",
    passageTitle: "Perhatikan tabel hasil pengamatan pertumbuhan tanaman kacang hijau selama 7 hari berikut!",
    tableData: {
      headers: ["Hari Pengamatan", "Tinggi Tanaman"],
      rows: [
        ["Hari ke-1", "2 cm"],
        ["Hari ke-2", "3 cm"],
        ["Hari ke-3", "4 cm"],
        ["Hari ke-4", "5 cm"],
        ["Hari ke-5", "6 cm"],
        ["Hari ke-6", "7 cm"],
        ["Hari ke-7", "8 cm"]
      ]
    },
    question: "Berapa sentimeter selisih tinggi tanaman pada hari ke-7 dan hari ke-1?",
    placeholder: "Contoh: 6 cm",
    answerText: "6 cm",
    requiredKeywords: [
      ["6"]
    ],
    explanation: "6 cm. Pada hari ke-1, tinggi tanaman 2 cm. Pada hari ke-7, tinggi tanaman 8 cm. Selisih diperoleh dengan mengurangi tinggi akhir dengan tinggi awal: 8 cm - 2 cm = 6 cm."
  },
  {
    id: 17,
    number: 17,
    type: "essay",
    typeLabel: "Uraian",
    topic: "Ide Pokok Dua Paragraf tentang Hemat Energi",
    image: "assets/images/soal-17.svg",
    imageCaption: "Ilustrasi: Matikan lampu dan televisi saat tidak digunakan.",
    passageTitle: "Perhatikan ilustrasi dan bacalah teks berikut!",
    passage: `Paragraf 1
Keluarga Raka berusaha menggunakan listrik seperlunya. Di ruang keluarga, mereka memakai lampu LED berdaya 10 watt. Lampu tersebut dinyalakan selama 5 jam setiap hari. Dengan mematikan lampu saat ruangan terang atau tidak digunakan, keluarga Raka dapat menghemat energi listrik.

Paragraf 2
Televisi di rumah Raka memiliki daya 60 watt dan biasanya digunakan selama 2 jam. Setelah selesai menonton, Raka mematikan televisi. Ia juga mengingatkan anggota keluarga untuk mematikan alat listrik yang tidak digunakan. Kebiasaan sederhana ini membantu mengurangi penggunaan listrik.`,
    question: "Tuliskan ide pokok setiap paragraf dengan menggunakan kalimatmu sendiri!",
    subFields: [
      { id: "p1", label: "Ide pokok paragraf 1:", placeholder: "Tuliskan ide pokok paragraf 1..." },
      { id: "p2", label: "Ide pokok paragraf 2:", placeholder: "Tuliskan ide pokok paragraf 2..." }
    ],
    answerText: "Paragraf 1: Keluarga Raka berusaha menghemat listrik dengan menggunakan lampu seperlunya.
Paragraf 2: Mematikan televisi dan alat listrik setelah digunakan merupakan kebiasaan untuk menghemat listrik.",
    rubricGroups: [
      { field: "p1", keywords: ["hemat", "menghemat", "listrik", "energi", "lampu", "seperlunya"] },
      { field: "p2", keywords: ["matikan", "mematikan", "televisi", "tv", "alat listrik", "hemat", "menghemat", "mengurangi"] }
    ],
    explanation: "Paragraf 1: Keluarga Raka menghemat listrik dengan menggunakan lampu seperlunya. Paragraf 2: Mematikan televisi dan alat listrik setelah digunakan dapat menghemat energi. Ide pokok adalah inti pembahasan paragraf. Angka 10 watt, 5 jam, 60 watt, dan 2 jam merupakan informasi rincian yang mendukung pembahasan."
  },
  {
    id: 18,
    number: 18,
    type: "essay",
    typeLabel: "Uraian",
    topic: "Amanat Fabel Semut dan Belalang",
    passageTitle: "Bacalah fabel berikut sampai selesai! — Semut dan Belalang",
    passage: `Pada musim panas, Semut rajin mengumpulkan biji-bijian dan menyimpannya di sarang. Ia bekerja sedikit demi sedikit setiap hari. Belalang lebih suka bernyanyi dan bermain. Ketika Semut mengajaknya menyiapkan persediaan makanan, Belalang menjawab bahwa ia masih memiliki banyak waktu.

Beberapa minggu kemudian, hujan turun hampir setiap hari. Tanah menjadi basah dan makanan sulit ditemukan. Belalang kelaparan lalu datang ke sarang Semut untuk meminta bantuan. Semut memberinya makanan yang cukup untuk hari itu. Semut juga mengajak Belalang ikut mengumpulkan biji-bijian ketika cuaca membaik agar mereka siap menghadapi musim berikutnya. Belalang berterima kasih dan berjanji akan membantu.`,
    question: "Jelaskan amanat fabel tersebut! Sertakan alasan atau bukti peristiwa yang mendukung jawabanmu.",
    subFields: [
      { id: "main", label: "Jawaban dan alasan/bukti peristiwa:", placeholder: "Tuliskan amanat beserta bukti peristiwanya..." }
    ],
    answerText: "Amanatnya adalah kita perlu rajin dan mempersiapkan kebutuhan sejak awal, serta mau menolong teman. Buktinya, Semut mengumpulkan biji-bijian ketika cuaca baik sehingga memiliki persediaan. Semut juga tetap memberi Belalang makanan dan mengajaknya mempersiapkan musim berikutnya.",
    rubricKeywords: [
      ["rajin", "bekerja", "menyiapkan", "mempersiapkan", "persediaan"],
      ["menolong", "membantu", "peduli", "berbagi"],
      ["semut", "biji", "makanan", "belalang"]
    ],
    explanation: "Kita perlu rajin dan mempersiapkan kebutuhan sejak awal, serta mau menolong teman. Semut mengumpulkan makanan ketika musim panas sehingga memiliki persediaan saat hujan. Ketika Belalang kesulitan, Semut tetap memberinya makanan dan mengajaknya mengumpulkan biji-bijian untuk musim berikutnya. Peristiwa ini menunjukkan sikap rajin, peduli, dan suka menolong."
  },
  {
    id: 19,
    number: 19,
    type: "essay",
    typeLabel: "Uraian",
    topic: "Pesan Puisi tentang Jasa Guru",
    passageTitle: "Bacalah transkrip pembacaan puisi berikut! — Guruku, Pelita Ilmuku",
    passage: `Engkau datang membawa cahaya,
Membuka jendela ilmu untuk kami.
Dengan sabar engkau membimbing,
Mengajari kami membaca dan memahami.

Saat kami belum mengerti,
Engkau menjelaskan sekali lagi.
Nasihatmu menjadi bekal,
Agar kami berani meraih cita-cita.

Terima kasih, wahai guruku,
Jasamu akan selalu kuingat.
Ilmu yang engkau berikan,
Akan kujaga dan kugunakan dengan tepat.`,
    question: "Simpulkan pesan utama yang ingin disampaikan penyair kepada pendengar melalui puisi tersebut!",
    subFields: [
      { id: "main", label: "Simpulan pesan utama:", placeholder: "Tuliskan simpulan pesan utama puisi..." }
    ],
    answerText: "Kita harus menghargai dan berterima kasih kepada guru atas kesabaran, bimbingan, dan ilmu yang diberikan. Kita juga perlu mengingat nasihat guru serta menggunakan ilmu untuk hal yang baik.",
    rubricKeywords: [
      ["guru"],
      ["terima kasih", "berterima kasih", "menghargai", "menghormati", "mengingat"],
      ["ilmu", "bimbingan", "nasihat", "jasa", "sabar"]
    ],
    explanation: "Kita harus menghargai dan berterima kasih kepada guru atas kesabaran, bimbingan, dan ilmu yang diberikan. Puisi menyebut guru membimbing ketika murid belum mengerti dan memberikan nasihat sebagai bekal meraih cita-cita. Karena itu, murid hendaknya mengingat nasihat guru dan menggunakan ilmu untuk kebaikan."
  },
  {
    id: 20,
    number: 20,
    type: "essay",
    typeLabel: "Uraian",
    topic: "Informasi Utama dan Rincian Laporan Kerja Bakti",
    passageTitle: "Bacalah laporan kegiatan berikut!",
    passage: `Warga RT 04 melaksanakan kerja bakti pada hari Minggu mulai pukul 07.00. Kegiatan ini diikuti oleh 30 warga. Ketua RT membagi warga menjadi tiga kelompok, masing-masing terdiri atas 10 orang. Kelompok pertama membersihkan selokan, kelompok kedua mengumpulkan sampah di sepanjang jalan, dan kelompok ketiga merapikan taman lingkungan. Kegiatan dilakukan agar lingkungan RT 04 menjadi bersih, sehat, dan nyaman. Semua kelompok menyelesaikan tugas sebelum pukul 10.00.`,
    question: "Tuliskan: (1) satu informasi utama dan (2) dua informasi rincian dari laporan tersebut.",
    subFields: [
      { id: "utama", label: "Informasi utama:", placeholder: "Tuliskan satu informasi utama laporan..." },
      { id: "rincian1", label: "Informasi rincian 1:", placeholder: "Tuliskan informasi rincian pertama..." },
      { id: "rincian2", label: "Informasi rincian 2:", placeholder: "Tuliskan informasi rincian kedua..." }
    ],
    answerText: "Informasi utama: Warga RT 04 melaksanakan kerja bakti pada hari Minggu untuk membersihkan lingkungan.
Informasi rincian (pilih dua): kegiatan dimulai pukul 07.00; diikuti 30 warga; warga dibagi menjadi tiga kelompok yang masing-masing berjumlah 10 orang; kelompok memiliki tugas membersihkan selokan, mengumpulkan sampah, dan merapikan taman; kegiatan selesai sebelum pukul 10.00.",
    rubricGroups: [
      { field: "utama", keywords: ["rt 04", "kerja bakti", "warga", "minggu", "lingkungan", "bersih"] },
      { field: "rincian1", keywords: ["07.00", "30", "tiga kelompok", "3 kelompok", "10 orang", "selokan", "sampah", "taman", "10.00"] },
      { field: "rincian2", keywords: ["07.00", "30", "tiga kelompok", "3 kelompok", "10 orang", "selokan", "sampah", "taman", "10.00"] }
    ],
    explanation: "Informasi utama: Warga RT 04 melaksanakan kerja bakti pada hari Minggu untuk membersihkan lingkungan. Dua rincian yang dapat dipilih, misalnya: kegiatan dimulai pukul 07.00; kegiatan diikuti 30 warga; warga dibagi menjadi tiga kelompok, masing-masing 10 orang; tugas kelompok meliputi membersihkan selokan, mengumpulkan sampah, dan merapikan taman; kegiatan selesai sebelum pukul 10.00."
  }
];
