import type { StudyModule } from '../../types';

export const tiuMaterials: StudyModule[] = [
  // VERBAL
  {
    id: 'tiu-analogi',
    category: 'TIU',
    group: 'Verbal',
    title: 'Analogi Verbal (Padanan Hubungan Kata)',
    estimatedMinutes: 12,
    summary:
      'Menemukan pola hubungan logis yang setara pada analogi pasangan kata maupun analogi kalimat (standar HOTS CAT BKN terbaru).',
    objectives: [
      'Mengidentifikasi jenis relasi kata (sebab-akibat, alat-fungsi, bagian-keseluruhan, bahan-produk, profesi-objek, intensitas).',
      'Memecahkan soal analogi kalimat panjang dengan memetakan subjek, predikat, objek, dan keterangan secara sejajar.',
      'Menjaga konsistensi arah hubungan dan kelas kata agar tidak terjebak opsi yang terbalik.',
    ],
    concepts: [
      'Pada tes CPNS terkini, soal analogi tidak hanya berbentuk dua pasang kata (A : B = C : D), tetapi juga berbentuk analogi kalimat berpola sebab-akibat atau fungsi aktif-pasif.',
      'Buatlah jembatan kalimat penghubung yang paling spesifik dari pasangan kata soal, lalu uji kesesuaiannya pada setiap opsi jawaban.',
      'Pada analogi kalimat, tandai unsur S-P-O-K (misal: [Profesi] menggunakan [Alat] untuk menghasilkan [Karya]), lalu cari kalimat dengan struktur peran identik.',
    ],
    keyPoints: [
      'Perhatikan urutan arah relasi: Kiri → Kanan pada pasangan acuan harus persis searah dengan Kiri → Kanan pada opsi jawaban.',
      'Periksa kesamaan kelas kata (nomina, verba, adjektiva) dan sifat hubungan (aktif vs pasif).',
      'Untuk analogi terbalik (A : B = ... : D), balikkan jembatan kalimatnya secara konsisten saat mencari padanan.',
    ],
    formulasOrStrategies: [
      'Teknik Jembatan Kalimat Spesifik: Jangan hanya berkata "berhubungan dengan". Gunakan kalimat spesifik, misal "KOMPAS digunakan pelaut untuk menentukan ARAH" → cocok dengan "TERMOMETER digunakan untuk mengukur SUHU".',
      'Teknik Pemetaan Peran (Analogi Kalimat): Jika kalimat acuan "Arsitek merancang denah sebelum tukang membangun rumah", petakan menjadi [Perencana] membuat [Rancangan] sebelum [Pelaksana] mewujudkan [Hasil].',
    ],
    examples: [
      'ES : DINGIN = API : PANAS (hubungan sifat khas benda).',
      'PENA : TINTA = MOBIL : BENSIN (benda dan bahan penggerak utamanya).',
      'Analogi kalimat: "Nelayan membutuhkan jaring untuk menangkap ikan di laut" sepadan dengan "Petani membutuhkan cangkul untuk mengolah tanah di sawah".',
    ],
    sampleQuestion: {
      question:
        'Koki membutuhkan resep sebagai panduan memasak hidangan di dapur. Hubungan yang paling sejajar dengan kalimat tersebut adalah ....',
      options: [
        'A. Siswa membeli seragam sebelum berangkat ke sekolah setiap pagi',
        'B. Arsitek memerlukan cetak biru sebagai acuan membangun gedung di lokasi proyek',
        'C. Dokter memeriksa pasien yang datang berobat ke puskesmas terdekat',
        'D. Penulis menjual buku hasil cetakannya kepada pembaca di pameran',
        'E. Sopir memarkir kendaraan setelah tiba di terminal tujuan akhir',
      ],
      answerLabel: 'B. Arsitek memerlukan cetak biru sebagai acuan membangun gedung di lokasi proyek',
      correctIndex: 1,
      explanation:
        'Pola kalimat acuan adalah [Profesi] + [membutuhkan] + [dokumen rancangan/panduan] + [untuk aktivitas produksi/eksekusi] + [di tempat kerja]. Opsi B paling presisi karena Arsitek (profesi) memerlukan cetak biru (dokumen panduan) sebagai acuan membangun gedung di lokasi proyek.',
    },
    referenceSource: 'Modul Penalaran Verbal BKN & KBBI VI (Badan Bahasa)',
  },
  {
    id: 'tiu-silogisme',
    category: 'TIU',
    group: 'Verbal',
    title: 'Silogisme dan Penarikan Kesimpulan Logis',
    estimatedMinutes: 14,
    summary:
      'Menarik kesimpulan deduktif yang sahih dari premis kuantor (Semua/Sebagian/Tidak ada), silogisme tiga premis, kontraposisi, dan Hukum De Morgan.',
    objectives: [
      'Menguasai Modus Ponens, Modus Tollens, Silogisme Hipotetis (2–3 premis), dan Ekuivalensi Kontraposisi.',
      'Menarik kesimpulan gabungan kuantor ("Semua", "Sebagian", "Tidak ada") serta negasi implikasi/konjungsi (De Morgan).',
      'Menghindari sesat pikir (fallacy) akibat membalik implikasi (P → Q disangka Q → P).',
    ],
    concepts: [
      'Modus Ponens: (P → Q) dan P ⟹ Q. Modus Tollens: (P → Q) dan ~Q ⟹ ~P. Silogisme Hipotetis berantai: (P → Q) dan (Q → R) dan (R → S) ⟹ (P → S), yang setara dengan kontraposisinya (~S → ~P).',
      'Kuantor bertingkat: Jika "Semua A adalah B", "Sebagian B adalah C", dan "Tidak ada C yang D", kesimpulan sahih tidak boleh mengeklaim hubungan A dan C secara universal, melainkan fokus pada "Sebagian B bukan D" atau "Semua D bukan C".',
      'Hukum De Morgan: ~(P ∧ Q) ≡ ~P ∨ ~Q ("Tidak benar hujan dan macet" berarti "Tidak hujan ATAU tidak macet"). Sementara ~(P ∨ Q) ≡ ~P ∧ ~Q.',
    ],
    keyPoints: [
      'Ingkaran "Semua A adalah B" adalah "Ada/Sebagian A bukan B" (bukan "Semua A bukan B").',
      'Ingkaran "Jika P maka Q" adalah "P dan tidak Q" (P ∧ ~Q).',
      'Ekuivalensi penting: P → Q ≡ ~P ∨ Q ≡ ~Q → ~P (Kontraposisi).',
      'Penalaran Disjungtif: (P ∨ Q) dan ~P ⟹ Q.',
    ],
    formulasOrStrategies: [
      'Ubah kalimat panjang menjadi notasi singkat (P → Q) agar kontraposisi (~Q → ~P) dan rantai implikasi terlihat jelas.',
      'Untuk premis "Semua... Sebagian... Tidak ada...", gambar cepat lingkaran Venn 2–3 himpunan dan uji apakah kesimpulan pada opsi PASTI benar di semua skenario irisan.',
    ],
    examples: [
      'Premis: Jika lulus SKD (P) maka ikut SKB (Q). Jika ikut SKB (Q) maka berpeluang jadi ASN (R). Fakta: Tidak berpeluang jadi ASN (~R). Kesimpulan: Tidak lulus SKD (~P).',
      'Premis: Semua pegawai wajib apel pagi. Sebagian pegawai tidak hadir karena dinas luar. Kesimpulan: Sebagian pegawai tidak mengikuti apel pagi karena dinas luar.',
    ],
    sampleQuestion: {
      question:
        'Jika anggaran disetujui, maka proyek jembatan dibangun. Jika proyek jembatan dibangun, maka akses desa lancar. Ternyata akses desa tidak lancar atau biaya perawatan membengkak, padahal biaya perawatan tidak membengkak. Kesimpulan paling sahih adalah ....',
      options: [
        'A. Anggaran disetujui tetapi proyek tertunda',
        'B. Proyek jembatan dibangun tanpa anggaran',
        'C. Anggaran tidak disetujui',
        'D. Akses desa lancar karena biaya tidak membengkak',
        'E. Tidak dapat ditarik kesimpulan yang pasti',
      ],
      answerLabel: 'C. Anggaran tidak disetujui',
      correctIndex: 2,
      explanation:
        'Dari disjungsi (~Lancar ∨ Membengkak) dan fakta (~Membengkak), diperoleh fakta sahih ~Lancar. Rantai implikasi: Anggaran disetujui → Proyek dibangun → Akses lancar. Dengan Modus Tollens berantai dari ~Lancar, disimpulkan anggaran tidak disetujui.',
      explanationVisual: {
        kind: 'logic-flow',
        title: 'Rantai Silogisme & Modus Tollens Berantai',
        steps: [
          { label: 'Anggaran Disetujui (P)', sub: 'Premis 1' },
          { label: 'Proyek Dibangun (Q)', sub: 'Premis 2' },
          { label: 'Akses Lancar (R)', sub: 'Fakta: ~R ∨ S & ~S ⇒ ~R' },
        ],
        contrapositive: [
          { label: '~Akses Lancar (~R)', sub: 'Pasti terjadi' },
          { label: '~Proyek Dibangun (~Q)' },
          { label: '~Anggaran Disetujui (~P)', sub: 'Kesimpulan sahih' },
        ],
        conclusion: 'Karena ~Membengkak, disjungsi memaksa ~Akses Lancar sehingga Modus Tollens menarik kesimpulan Anggaran tidak disetujui.',
      },
    },
    referenceSource: 'Logika Deduktif Standar CAT BKN & Matematika Logika',
  },
  {
    id: 'tiu-analisis',
    category: 'TIU',
    group: 'Verbal',
    title: 'Penalaran Analitis (Urutan & Posisi)',
    estimatedMinutes: 15,
    summary:
      'Memecahkan teka-teki peringkat bertingkat, posisi duduk melingkar (meja bundar), antrean, dan seleksi tim bersyarat tingkat HOTS.',
    objectives: [
      'Memodelkan posisi meja bundar (berhadapan, selang beberapa kursi, searah/berlawanan jarum jam) dengan tepat.',
      'Menyelesaikan seleksi kelompok bersyarat ("jika A dipilih maka B tidak ikut", "minimal 2 dari divisi X").',
      'Menyusun tabel matriks atau slot urutan untuk menguji kepastian vs kemungkinan.',
    ],
    concepts: [
      'Meja bundar berjumlah genap (6 atau 8 kursi): dua orang saling berhadapan jika jaraknya N/2 kursi. Tetapkan 1 tokoh di posisi jam 12 lalu petakan arah kanan (berlawanan jarum jam dari sudut pandang duduk menghadap meja) dan kiri secara konsisten.',
      'Seleksi tim bersyarat: ubah aturan "Jika A dipilih maka B tidak dipilih" menjadi larangan pasangan (A & B tidak boleh bersama). Jika ada aturan "A hanya ikut jika C ikut" (A → C), cek kontraposisinya (~C → ~A).',
      'Selalu kunci syarat mutlak (fixed position) terlebih dahulu, baru cabang kemungkinan untuk syarat relatif.',
    ],
    keyPoints: [
      'Gunakan simbol cepat: X > Y (lebih dari), [X–Y] (berdampingan, bisa XY atau YX), X ↔ Y (berhadapan di meja bundar), A ↛ B (jika A ada maka B gugur).',
      'Bedakan pertanyaan "HARUS benar" (berlaku di semua skenario) dengan "MUNGKIN benar" (cukup ada satu skenario valid).',
    ],
    formulasOrStrategies: [
      'Untuk meja bundar 6 orang, gambar lingkaran seperti jam 12, 2, 4, 6, 8, 10 sehingga pasangan berhadapan langsung terlihat (12↔6, 2↔8, 4↔10).',
      'Untuk soal tim 4 dari 6 orang, tulis semua 6 huruf lalu coret kandidat yang terkena larangan atau wajib pasangan.',
    ],
    examples: [
      '6 peserta duduk melingkar: A berhadapan dengan D, B di sebelah kanan A, E tidak bersebelahan dengan D → letakkan A di jam 12, D di jam 6, B di jam 10/2 sesuai orientasi, lalu kunci posisi E.',
    ],
    sampleQuestion: {
      question:
        'Enam pimpinan rapat (A, B, C, D, E, F) duduk mengelilingi meja bundar dengan jarak sama. A duduk berhadapan dengan D. B duduk tepat di antara A dan E. C tidak duduk bersebelahan dengan D. Siapakah yang duduk tepat berhadapan dengan C?',
      options: [
        'A. B',
        'B. E',
        'C. F',
        'D. A',
        'E. Tidak dapat ditentukan',
      ],
      answerLabel: 'B. E',
      correctIndex: 1,
      explanation:
        'Misalkan A di jam 12, maka D di jam 6. Karena B tepat di antara A dan E, urutan bersebelahan di satu sisi adalah A–B–E (misal jam 12, 2, 4). Tersisa kursi jam 8 dan 10 untuk C dan F. Karena C tidak bersebelahan dengan D (jam 6), C tidak bisa di jam 8, sehingga C wajib di jam 10 dan F di jam 8. Kursi yang berhadapan dengan C (jam 10) adalah jam 4, yaitu E.',
      explanationVisual: {
        kind: 'round-table',
        title: 'Denah 6 Kursi Meja Bundar (Simetri Jam)',
        seats: [
          { label: 'A (12)' },
          { label: 'B (2)' },
          { label: 'E (4)', highlight: true },
          { label: 'D (6)' },
          { label: 'F (8)' },
          { label: 'C (10)', highlight: true },
        ],
        oppositePairs: [
          [0, 3],
          [2, 5],
        ],
        note: 'Pada posisi cerminan berlawanan (A–B–E di sisi kiri: 12, 10, 8), C wajib di jam 2 agar tidak bersebelahan dengan D (6), dan tetap berhadapan dengan E (8).',
      },
    },
    referenceSource: 'Modul Penalaran Analitis Kuantitatif-Verbal CAT BKN',
  },
  {
    id: 'tiu-pemahaman-bacaan',
    category: 'TIU',
    group: 'Verbal',
    title: 'Pemahaman Bacaan dan Ide Pokok',
    estimatedMinutes: 12,
    summary:
      'Menentukan gagasan utama, inferensi tersirat, sikap/nada penulis, makna istilah dalam konteks, serta pernyataan yang sesuai atau bertentangan dengan bacaan.',
    objectives: [
      'Menemukan ide pokok paragraf deduktif, induktif, maupun campuran secara cepat.',
      'Menarik kesimpulan tersirat dan mendeteksi sikap penulis (optimistis, kritis, persuasif, netral) berbasis diksi teks.',
      'Membedakan informasi yang benar-benar tertulis dengan asumsi luar atau distorsi fakta.',
    ],
    concepts: [
      'Soal HOTS Pemahaman Bacaan menanyakan empat hal utama: (1) simpulan/inferensi paling tepat, (2) makna kata/frasa dalam konteks paragraf, (3) pernyataan yang TIDAK sesuai/melemahkan argumen teks, dan (4) sikap atau tujuan penulis.',
      'Kepatuhan teks mutlak: meski sebuah opsi benar di dunia nyata, opsi itu SALAH jika tidak didukung oleh paragraf yang diberikan.',
    ],
    keyPoints: [
      'Waspadai kata pengubah ekstrem pada opsi pengecoh: "selalu", "seluruhnya", "mustahil", "hanya", "paling buruk".',
      'Untuk soal "pernyataan yang paling melemahkan/bertentangan", cari opsi yang menyangkal hubungan sebab-akibat utama penulis.',
    ],
    formulasOrStrategies: [
      'Baca pertanyaan terlebih dahulu (2 detik), lalu lakukan scanning kalimat topik dan kata hubung pertentangan ("namun", "meskipun", "sebaliknya", "oleh sebab itu").',
    ],
    examples: [
      'Jika paragraf menyatakan "Efisiensi digital meningkat 40%, namun kesenjangan akses internet desa masih menjadi ganjalan", maka sikap penulis adalah kritis-konstruktif, bukan menolak digitalisasi.',
    ],
    sampleQuestion: {
      question:
        'Bacalah kutipan: "Peralihan arsip ke sistem komputasi awan menurunkan biaya cetak hingga 55%. Namun, ketergantungan pada vendor tunggal tanpa klausul portabilitas data berisiko mengunci instansi saat kontrak berakhir." Pernyataan yang PALING MELEMAHKAN kekhawatiran penulis adalah ....',
      options: [
        'A. Biaya cetak dokumen fisik memang mengalami kenaikan tiap tahun',
        'B. Sebagian besar instansi belum melakukan digitalisasi arsip lama',
        'C. Regulasi standar baru mewajibkan format ekspor terbuka sehingga migrasi antarvendor berlangsung tanpa hambatan',
        'D. Penyimpanan fisik membutuhkan ruang arsip yang cukup luas',
        'E. Pelatihan pegawai terhadap aplikasi baru memerlukan biaya tambahan',
      ],
      answerLabel:
        'C. Regulasi standar baru mewajibkan format ekspor terbuka sehingga migrasi antarvendor berlangsung tanpa hambatan',
      correctIndex: 2,
      explanation:
        'Kekhawatiran penulis adalah risiko terkunci pada vendor tunggal (vendor lock-in). Fakta bahwa ada format ekspor terbuka dan migrasi mudah secara langsung melemahkan risiko yang dikhawatirkan penulis.',
    },
    referenceSource: 'Pedoman Literasi Membaca & EYD V (Badan Bahasa)',
  },

  // NUMERIK
  {
    id: 'tiu-aritmetika',
    category: 'TIU',
    group: 'Numerik',
    title: 'Aritmetika dan Operasi Bilangan Cepat',
    estimatedMinutes: 16,
    summary:
      'Menguasai operasi bentuk akar (penyederhanaan, akar bersarang, rasionalisasi sekawan, deret akar), eksponen, identitas aljabar cepat, dan aritmetika modular.',
    objectives: [
      'Menyederhanakan penjumlahan/pengurangan bentuk akar tak sejenis, akar bilangan desimal, dan akar pangkat tiga.',
      'Menyelesaikan bentuk akar bersarang √((a+b) ± 2√ab), rasionalisasi konjugat, dan deret teleskopik bentuk akar.',
      'Menerapkan identitas aljabar selisih kuadrat, kubik, sifat distributif, dan trik angka satuan/sisa bagi tanpa kalkulator.',
    ],
    concepts: [
      'Operasi Bentuk Akar: √(a×b) = √a × √b. Untuk desimal, tiap 2 angka di belakang koma dalam √ menjadi 1 angka di belakang koma (√0,0064 = 0,08).',
      'Akar Bersarang Ganda: √((a + b) ± 2√(ab)) = √a ± √b dengan syarat a > b. Jika koefisien depan akar bukan 2 (misal 6√5), ubah dulu menjadi 2√(9×5) = 2√45.',
      'Rasionalisasi Penyebut Sekawan: k/(√a − √b) = k(√a + √b)/(a − b). Jika x = (√a − √b)/(√a + √b) dan y kebalikannya, maka x·y = 1 dan gunakan (x+y)² − 2xy untuk menghitung x² + y².',
      'Deret Teleskopik Akar: 1/(√n + √(n+1)) = √(n+1) − √n, sehingga suku-suku tengah saling meniadakan dan hanya menyisakan √akhir − √awal.',
      'Akar Tak Hingga: jika √(x + √(x + ...)) = k, kuadratkan menjadi x + k = k² → x = k² − k.',
    ],
    keyPoints: [
      'Identitas Aljabar Wajib: a² − b² = (a+b)(a−b); (a+b)² − (a−b)² = 4ab; a³ + b³ = (a+b)³ − 3ab(a+b).',
      'Sifat Pangkat Pecahan & Akar: √(a^m) = a^(m/2) dan a^(m/n) = (ⁿ√a)^m.',
      'Digit satuan a^n berulang tiap siklus 4 (cukup bagi pangkat dengan 4, ambil sisanya; jika habis dibagi 4, ambil pangkat 4).',
    ],
    formulasOrStrategies: [
      'Bentuk Akar Bersarang: √(14 − 6√5) = √(14 − 2√45) = √9 − √5 = 3 − √5 (cari dua angka yang jumlahnya 14 dan hasil kalinya 45).',
      'Trik Cepat x + 1/x = k → x² + 1/x² = k² − 2.',
      'Selisih Kuadrat di Bawah Akar: √(65² − 56²) = √((65+56)(65−56)) = √(121 × 9) = 11 × 3 = 33.',
    ],
    examples: [
      '√75 + √48 − √12 = 5√3 + 4√3 − 2√3 = 7√3.',
      '1/(√1+√2) + 1/(√2+√3) + ... + 1/(√99+√100) = √100 − √1 = 10 − 1 = 9.',
      '((3,75 + 1,25)² − (3,75 − 1,25)²) / (3,75 × 1,25) = 4ab / ab = 4.',
    ],
    sampleQuestion: {
      question:
        'Diketahui x = (√5 − √3)/(√5 + √3) dan y = (√5 + √3)/(√5 − √3). Nilai dari x² + y² + xy adalah ....',
      options: [
        'A. 61',
        'B. 62',
        'C. 63',
        'D. 64',
        'E. 65',
      ],
      answerLabel: 'C. 63',
      correctIndex: 2,
      explanation:
        'Perhatikan x·y = 1. Dengan merasionalkan sekawan: x = (8 − 2√15)/2 = 4 − √15 dan y = 4 + √15, sehingga x + y = 8. Maka x² + y² + xy = (x + y)² − xy = 8² − 1 = 63.',
    },
    referenceSource: 'Aljabar Elementer, Bentuk Akar (Surds), & Bank Soal TIU BKN',
  },
  {
    id: 'tiu-deret-angka',
    category: 'TIU',
    group: 'Numerik',
    title: 'Deret Angka dan Pola Bilangan',
    estimatedMinutes: 14,
    summary:
      'Mengenali pola deret bertingkat 2–3, deret 2 dan 3 larik, Fibonacci/Tribonacci, deret prima, pecahan bertingkat, serta kombinasi huruf-angka CAT BKN.',
    objectives: [
      'Mendeteksi deret bertingkat tiga, deret larik lompat-3 (3 stream), dan operasi campuran bertingkat (×n + n).',
      'Menyelesaikan deret huruf dan kombinasi huruf-angka dengan konversi alfabet A=1 s.d. Z=26 serta modulo 26.',
      'Memecahkan deret pecahan dengan memisahkan pola pembilang dan penyebut.',
    ],
    concepts: [
      'Deret 3 Larik: jika deret panjang (≥ 9 suku) terlihat melonjak naik-turun, pisahkan posisi (1,4,7,...), (2,5,8,...), dan (3,6,9,...).',
      'Deret Kombinasi Huruf-Angka BKN: pecah menjadi larik huruf dan larik angka. Jika posisi huruf melewati 26 (Z), kurangi dengan 26 untuk kembali ke awal abjad (misal 29 → 29−26 = 3 = C).',
      'Deret Pecahan: JANGAN disederhanakan terlebih dahulu; amati pola pembilang dan pola penyebut secara terpisah (misal 1/2, 3/5, 6/9, 10/14).',
      'Deret Tribonacci: suku berikutnya merupakan jumlah 3 suku tepat sebelumnya.',
    ],
    keyPoints: [
      'Bedakan selisih ganjil (+3, +5, +7, +9, +11) dengan selisih bilangan prima (+2, +3, +5, +7, +11, +13).',
      'Waspadai selisih kuadrat (+1, +4, +9, +16, +25) atau bilangan kubik (1, 8, 27, 64, 125).',
    ],
    formulasOrStrategies: [
      'Hafal patokan huruf cepat (kelipatan 5): E=5, J=10, O=15, T=20, Y=25 agar konversi huruf ke angka memakan waktu < 1 detik per huruf.',
      'Jika ada dua tanda tanya di akhir, periksa dua larik atau dua operasi berpasangan (×2, −2, ×3, −3, ...).',
    ],
    examples: [
      'Huruf-Angka: A, 1, D, 8, H, 27, M, 64 → Huruf (+3,+4,+5,+6) menjadi S(19); Angka (1³,2³,3³,4³,5³) menjadi 125.',
      'Bertingkat 3: 2, 5, 12, 27, 54, 97 → selisih +3,+7,+15,+27,+43 → tingkat 2: +4,+8,+12,+16 → berikutnya +20, sehingga +63 → 160.',
    ],
    sampleQuestion: {
      question:
        'Tentukan dua suku berikutnya dari deret kombinasi berikut: A, 3, D, 6, G, 11, J, 18, ..., ...',
      options: [
        'A. L, 25',
        'B. M, 25',
        'C. M, 27',
        'D. N, 27',
        'E. M, 29',
      ],
      answerLabel: 'C. M, 27',
      correctIndex: 2,
      explanation:
        'Larik huruf: A(1), D(4), G(7), J(10) selalu +3 → 13 (M). Larik angka: 3, 6, 11, 18 berselisih +3, +5, +7, sehingga berikutnya +9 → 18 + 9 = 27.',
      explanationVisual: {
        kind: 'series-arcs',
        title: 'Pola 2 Larik Kombinasi Huruf & Angka',
        mode: 'interleaved',
        terms: ['A₁', '3', 'D₄', '6', 'G₇', '11', 'J₁₀', '18', 'M₁₃', '27'],
        answerIndices: [8, 9],
        arcs: [
          { from: 0, to: 2, label: '+3', lane: 'top' },
          { from: 2, to: 4, label: '+3', lane: 'top' },
          { from: 4, to: 6, label: '+3', lane: 'top' },
          { from: 6, to: 8, label: '+3', lane: 'top' },
          { from: 1, to: 3, label: '+3', lane: 'bottom' },
          { from: 3, to: 5, label: '+5', lane: 'bottom' },
          { from: 5, to: 7, label: '+7', lane: 'bottom' },
          { from: 7, to: 9, label: '+9', lane: 'bottom' },
        ],
        note: 'Larik atas (posisi ganjil) menggeser huruf +3 pada abjad (J=10 → 13=M), sedangkan larik bawah menambah ganjil berurutan (+3, +5, +7, +9).',
      },
    },
    referenceSource: 'Barisan, Deret Bilangan, & Pola Huruf-Angka CAT BKN',
  },
  {
    id: 'tiu-perbandingan',
    category: 'TIU',
    group: 'Numerik',
    title: 'Perbandingan Senilai dan Berbalik Nilai',
    estimatedMinutes: 14,
    summary:
      'Menguasai perbandingan senilai/berbalik nilai, laju kerja gabungan beberapa pekerja/pipa, proyek terhenti dengan pengurangan pekerja, serta kadar campuran.',
    objectives: [
      'Menghitung waktu penyelesaian bersama untuk 2–3 pekerja atau pipa pengisi dan pembuangan.',
      'Menangani variasi proyek terhenti disertai pekerja sakit/mengundurkan diri.',
      'Menghitung kadar campuran zat dan rasio luas pada peta berskala (skala²).',
    ],
    concepts: [
      'Laju Kerja Gabungan: jika A selesai dalam t₁ dan B dalam t₂, maka laju gabungan = 1/t₁ + 1/t₂. Jika ada pipa penguras C, kurangkan dengan 1/t₃. Untuk bekerja sebagian hari bersama lalu sendiri, kurangi 1 bagian penuh dengan porsi yang sudah selesai.',
      'Campuran Larutan: kadar akhir = (V₁×%₁ + V₂×%₂) / (V₁ + V₂). Jika ditambah air murni, kadar zat terlarut air = 0% (jumlah zat terlarut konstan).',
      'Transfer Antar Rasio: jika A memberi sejumlah uang ke B, jumlah total uang mereka TETAP; samakan total rasio awal dan akhir dengan KPK.',
    ],
    keyPoints: [
      'Jika pekerja berkurang di tengah proyek yang terhenti: hitung total pekerja dibutuhkan = (Sisa beban OH / Sisa hari efektif), lalu kurangi dengan jumlah pekerja aktif yang tersisa (bukan pekerja awal).',
      'Untuk perbandingan luas peta: Luas sebenarnya = Luas peta × (penyebut skala)².',
    ],
    formulasOrStrategies: [
      'Waktu bersama 2 pekerja: T = (t₁ × t₂) / (t₁ + t₂).',
      'Perbandingan majemuk (mesin, waktu, hasil): (P₁ × W₁) / H₁ = (P₂ × W₂) / H₂.',
    ],
    examples: [
      'A selesai 12 hari, B selesai 18 hari → bersama = (12×18)/(12+18) = 216/30 = 7,2 hari.',
      '40 liter alkohol 25% (= 10 L murni) ingin diturunkan ke 20%: total larutan baru = 10 / 0,20 = 50 L → tambah 10 liter air.',
    ],
    sampleQuestion: {
      question:
        'Proyek ditargetkan selesai dalam 30 hari oleh 18 pekerja. Setelah 10 hari berjalan, 3 pekerja sakit sehingga berhenti bekerja dan proyek terhenti 2 hari. Agar selesai tepat waktu, tambahan pekerja baru yang dibutuhkan adalah ....',
      options: [
        'A. 2 orang',
        'B. 3 orang',
        'C. 4 orang',
        'D. 5 orang',
        'E. 6 orang',
      ],
      answerLabel: 'D. 5 orang',
      correctIndex: 3,
      explanation:
        'Sisa beban = 18 × (30 − 10) = 360 OH. Sisa hari efektif = 30 − 10 − 2 = 18 hari. Total pekerja dibutuhkan = 360 / 18 = 20 orang. Karena tinggal 18 − 3 = 15 pekerja aktif, dibutuhkan tambahan baru = 20 − 15 = 5 orang.',
    },
    referenceSource: 'Matematika Rasio, Laju Kerja, & Proporsi Terapan',
  },
  {
    id: 'tiu-persentase',
    category: 'TIU',
    group: 'Numerik',
    title: 'Persentase, Diskon, Untung-Rugi, dan Bunga',
    estimatedMinutes: 14,
    summary:
      'Menghitung diskon bertingkat + PPN, menentukan harga banderol, kasus jual dua barang untung-rugi sama, bruto-tara-neto, bunga majemuk, dan perubahan luas.',
    objectives: [
      'Menyelesaikan kombinasi diskon ganda plus pajak pertambahan nilai (PPN).',
      'Menghitung kerugian bersih saat dua barang dijual dengan harga jual yang sama.',
      'Menentukan bruto-tara-neto dan perubahan persentase berdimensi dua (luas/jari-jari).',
    ],
    concepts: [
      'Jual 2 Barang Harga Sama (satu untung p%, satu rugi p%): hasil transaksi keseluruhan TIDAK pernah impas, melainkan selalu RUGI sebesar (p/10)² % terhadap modal total.',
      'Diskon + PPN: hitung harga setelah diskon terlebih dahulu, baru kalikan (1 + tarif PPN).',
      'Bruto-Tara-Neto: hanya berat bersih (Neto = Bruto − Tara) yang menentukan harga jual per kg.',
    ],
    keyPoints: [
      'Rumus cepat harga banderol agar untung u% setelah diskon d%: Harga Banderol = Modal × (100 + u) / (100 − d).',
      'Perubahan luas persegi panjang (+p% panjang, −q% lebar): faktor akhir = (1 + p/100)(1 − q/100).',
      'Bunga bersih setelah pajak bunga t%: Bunga Bersih = Bunga Kotor × (1 − t/100).',
    ],
    formulasOrStrategies: [
      'Jika harga bahan naik p%, persentase penghematan pemakaian agar anggaran tetap = p / (100 + p) × 100%.',
      'Pada bunga majemuk 2 periode suku bunga i%: faktor akhir = (1 + i)².',
    ],
    examples: [
      'Panjang naik 20% (×1,2) dan lebar turun 25% (×0,75) → luas = 1,2 × 0,75 = 0,90 → turun 10%.',
      'Jari-jari lingkaran naik 30% → luas = 1,3² = 1,69 → bertambah 69%.',
    ],
    sampleQuestion: {
      question:
        'Sebuah toko menjual dua ponsel seharga masing-masing Rp2.400.000. Ponsel pertama memberi untung 20%, sedangkan ponsel kedua rugi 20%. Hasil keseluruhan transaksi pedagang tersebut adalah ....',
      options: [
        'A. Impas (tidak untung, tidak rugi)',
        'B. Untung Rp100.000',
        'C. Rugi Rp100.000',
        'D. Untung Rp200.000',
        'E. Rugi Rp200.000',
      ],
      answerLabel: 'E. Rugi Rp200.000',
      correctIndex: 4,
      explanation:
        'Modal ponsel 1 = 2.400.000 / 1,2 = Rp2.000.000; modal ponsel 2 = 2.400.000 / 0,8 = Rp3.000.000. Total modal Rp5.000.000 sedangkan total jual Rp4.800.000 → rugi Rp200.000 (atau (20/10)² = 4% rugi dari Rp5 juta).',
    },
    referenceSource: 'Aritmetika Sosial HOTS & Persentase Terapan BKN',
  },
  {
    id: 'tiu-pecahan',
    category: 'TIU',
    group: 'Numerik',
    title: 'Pecahan, Desimal, dan Persen',
    estimatedMinutes: 13,
    summary:
      'Mengonversi pecahan istimewa dan desimal berulang, menyelesaikan pecahan bersusun (bertingkat), deret pecahan teleskopik, serta sisa bertahap.',
    objectives: [
      'Mengonversi desimal berulang murni dan campuran menjadi pecahan paling sederhana secara instan.',
      'Menyelesaikan pecahan bertingkat (continued fractions) dari bagian terbawah ke atas.',
      'Menghitung proporsi sisa berlapis ("persen dari sisanya") dan penjumlahan pecahan teleskopik.',
    ],
    concepts: [
      'Desimal Berulang Murni: 0,ababab... = ab/99; dan 0,abcabc... = abc/999 (ingat faktor penting 999 = 27 × 37, sehingga 0,148148... = 148/999 = 4/27).',
      'Desimal Berulang Campuran: 0,abbbb... = (ab − a)/90 (contoh 0,2777... = (27−2)/90 = 25/90 = 5/18).',
      'Pecahan Bertingkat: kerjakan langkah demi langkah mulai penyebut terdalam/terbawah lalu balikkan pecahannya.',
    ],
    keyPoints: [
      'Pecahan istimewa wajib: 1/8 = 12,5%, 3/8 = 37,5%, 5/8 = 62,5%, 7/8 = 87,5%, 1/6 = 16⅔%, 5/6 = 83⅓%.',
      'Deret Teleskopik Pecahan: 1/(1×2) + 1/(2×3) + ... + 1/(n(n+1)) = 1 − 1/(n+1) = n/(n+1).',
      'Frasa "dari sisanya": kalikan faktor sisa berantai (1 − p₁)(1 − p₂)(1 − p₃).',
    ],
    formulasOrStrategies: [
      'Membandingkan pecahan berselisih pembilang-penyebut sama (misal 5/7, 7/9, 9/11, 11/13): makin besar angkanya, makin mendekati 1 sehingga nilainya makin besar.',
    ],
    examples: [
      '0,363636... = 36/99 = 4/11.',
      '(1 − 1/2)(1 − 1/3)...(1 − 1/25) = (1/2)(2/3)...(24/25) = 1/25.',
    ],
    sampleQuestion: {
      question:
        'Hasil dari (0,148148148... × 27) + (0,636363... × 11) adalah ....',
      options: [
        'A. 9',
        'B. 10',
        'C. 11',
        'D. 12',
        'E. 13',
      ],
      answerLabel: 'C. 11',
      correctIndex: 2,
      explanation:
        '0,148148... = 148/999 = 4/27 (dibagi 37). Sementara 0,6363... = 63/99 = 7/11. Maka (4/27)×27 + (7/11)×11 = 4 + 7 = 11.',
    },
    referenceSource: 'Bilangan Rasional, Desimal Berulang, & Pecahan Istimewa',
  },
  {
    id: 'tiu-soal-cerita',
    category: 'TIU',
    group: 'Numerik',
    title: 'Soal Cerita Matematika (Jarak, Kecepatan, Umur, & Peluang)',
    estimatedMinutes: 15,
    summary:
      'Menyelesaikan soal cerita kecepatan rata-rata harmonik, menyusul beda jam berangkat, diagram Venn aljabar, kombinasi bersyarat, permutasi siklik, dan peluang.',
    objectives: [
      'Menghitung kecepatan rata-rata pulang-pergi menggunakan rata-rata harmonik.',
      'Menentukan jarak dan waktu menyusul saat kendaraan kedua berangkat lebih lambat.',
      'Menyelesaikan kombinasi syarat "minimal", permutasi meja bundar dengan unsur berdampingan, dan peluang pengambilan sekaligus.',
    ],
    concepts: [
      'Kecepatan Rata-rata Pulang-Pergi (jarak pergi = jarak pulang): JANGAN dijumlah dibagi dua, gunakan rata-rata harmonik v_rata = (2·v₁·v₂)/(v₁ + v₂).',
      'Kombinasi vs Permutasi: tanpa jabatan/urutan → C(n,r); ada susunan/jabatan/posisi → P(n,r). Untuk meja bundar n orang → (n−1)!; jika k orang wajib berdampingan → ikat jadi 1 blok lalu kalikan k!.',
      'Diagram Venn 2 Himpunan: Semesta = n(A) + n(B) − n(A ∩ B) + n(Luar). Waspadai pertanyaan "hanya A" yaitu n(A) − n(A ∩ B).',
    ],
    keyPoints: [
      'Waktu menyusul = (v_awal × selisih jam berangkat) / (v_penyusul − v_awal).',
      'Syarat "minimal k": pecah menjadi kasus-kasus saling lepas lalu jumlahkan kombinasinya.',
      'Rata-rata susulan: Nilai rata-rata kelompok baru = Rata-rata akhir + (n_lama / n_baru) × kenaikan rata-rata.',
    ],
    formulasOrStrategies: [
      'Ubah selisih menit ke pecahan jam (40 menit = 2/3 jam) agar tidak salah saat menghitung jarak unggul awal.',
    ],
    examples: [
      'Pergi 60 km/jam dan pulang 40 km/jam pada rute sama → v_rata = (2×60×40)/(60+40) = 48 km/jam.',
      '6 orang duduk melingkar dengan 2 orang berdampingan = (5−1)! × 2! = 24 × 2 = 48 cara.',
    ],
    sampleQuestion: {
      question:
        'Dina berangkat pukul 07.30 dengan kecepatan 45 km/jam. Pukul 08.10, Eka menyusul melalui rute yang sama dengan kecepatan 65 km/jam. Pada pukul berapa Eka tepat menyusul Dina?',
      options: [
        'A. 09.20',
        'B. 09.30',
        'C. 09.40',
        'D. 09.50',
        'E. 10.00',
      ],
      answerLabel: 'C. 09.40',
      correctIndex: 2,
      explanation:
        'Selisih waktu berangkat 40 menit = 2/3 jam → Dina unggul 45 × (2/3) = 30 km saat pukul 08.10. Selisih kecepatan = 65 − 45 = 20 km/jam. Waktu susul = 30 / 20 = 1,5 jam setelah 08.10 → pukul 09.40.',
      explanationVisual: {
        kind: 'motion-track',
        title: 'Lintasan Menyusul (Beda Waktu Berangkat)',
        mode: 'overtake',
        leftLabel: 'Dina (45 km/jam)',
        rightLabel: 'Eka (65 km/jam)',
        totalDist: 'v_rel = 20 km/jam',
        segments: [
          { label: '07.30 → 08.10 (40 mnt)', detail: 'Dina unggul 30 km' },
          { label: '08.10 → 09.40 (+1,5 jam)', detail: '30 ÷ (65−45) = 1,5 jam' },
        ],
        meetLabel: 'Eka menyusul Dina tepat pukul 09.40 (jarak 97,5 km dari titik awal)',
      },
    },
    referenceSource: 'Matematika Terapan: Kinematika, Kombinatorika, & Peluang',
  },
  {
    id: 'tiu-kuantitatif',
    category: 'TIU',
    group: 'Numerik',
    title: 'Penalaran Kuantitatif (Hubungan X dan Y)',
    estimatedMinutes: 14,
    summary:
      'Menganalisis hubungan dua kuantitas P dan Q (atau X dan Y) berbasis bentuk akar, domain pecahan 0 < x < 1, pertidaksamaan nilai mutlak, serta rentang nilai.',
    objectives: [
      'Membandingkan dua ekspresi bentuk akar tanpa taksiran kasar melalui penyederhanaan, penguadratan, dan rasionalisasi.',
      'Menguji perilaku bilangan pada domain 0 < x < 1, bilangan negatif, serta persamaan berpangkat genap vs ganjil.',
      'Menentukan kapan informasi tidak cukup untuk memutuskan hubungan P dan Q.',
    ],
    concepts: [
      'Membandingkan Bentuk Akar Positif: (1) samakan bilangan pokok akar (√45 − √20 = √5); (2) kuadratkan kedua ruas jika berbentuk penjumlahan √a + √b; (3) rasionalkan ke bentuk sekawan jika berbentuk selisih √(n+k) − √n.',
      'Perilaku Domain Khusus: pada 0 < x < 1, makin besar pangkat makin kecil nilainya (x³ < x² < x < √x). Pada x³ = −27 hanya ada 1 solusi real (−3), berbeda dengan x² = 49 (+7 atau −7).',
      'Uji Rentang Nilai (Interval): jika a < x < b dan c < y < d, maka rentang x − y berada di antara (a − d) hingga (b − c). Jika nilai Q terletak di dalam interval tersebut, hubungan tidak dapat ditentukan.',
    ],
    keyPoints: [
      'Selalu cek nilai mutlak: |A| ≤ k setara dengan −k ≤ A ≤ k.',
      'Untuk selisih akar √(n+k) − √n dengan selisih dalam akar konstan (k), semakin besar n justru semakin KECIL nilainya.',
    ],
    formulasOrStrategies: [
      'Uji selisih (P − Q) atau perbandingan kuadrat (P² vs Q² bila keduanya pasti positif) agar keputusan bebas dari kesalahan taksiran desimal.',
    ],
    examples: [
      'P = √7 + √2 dan Q = √8 + 1 → P² = 9 + 2√14 = 9 + √56 > Q² = 9 + 2√8 = 9 + √32 → P > Q.',
      'P = √11 − √7 = 4/(√11+√7) lebih besar daripada Q = √13 − √9 = 4/(√13+√9) karena penyebut P lebih kecil.',
    ],
    sampleQuestion: {
      question:
        'Diketahui x dan y bilangan real dengan 1 < x < 3 dan −2 < y < 1. Jika P = x − y dan Q = 4, manakah hubungan yang benar?',
      options: [
        'A. P > Q',
        'B. Q > P',
        'C. P = Q',
        'D. P = 2Q',
        'E. Hubungan P dan Q tidak dapat ditentukan',
      ],
      answerLabel: 'E. Hubungan P dan Q tidak dapat ditentukan',
      correctIndex: 4,
      explanation:
        'Batas bawah x − y mendekati 1 − 1 = 0, dan batas atas mendekati 3 − (−2) = 5, jadi 0 < P < 5. Karena P bisa bernilai 2 (< 4) maupun 4,8 (> 4), hubungan P dan Q tidak dapat ditentukan.',
      explanationVisual: {
        kind: 'number-line',
        title: 'Peta Interval Rentang Nilai (P = x − y vs Q = 4)',
        rows: [
          {
            label: 'Interval x',
            minLabel: '1',
            maxLabel: '3',
            leftClosed: false,
            rightClosed: false,
            spanText: '1 < x < 3',
          },
          {
            label: 'Interval y',
            minLabel: '−2',
            maxLabel: '1',
            leftClosed: false,
            rightClosed: false,
            spanText: '−2 < y < 1',
          },
          {
            label: 'Interval P = x − y',
            minLabel: '0 (1−1)',
            maxLabel: '5 (3−(−2))',
            leftClosed: false,
            rightClosed: false,
            spanText: '0 < P < 5 (memuat Q = 4 di tengah)',
          },
        ],
        conclusion: 'Karena P dapat bernilai 2 (< Q) sekaligus 4,5 (> Q), hubungan P dan Q tidak dapat ditentukan.',
      },
    },
    referenceSource: 'Matematika Kuantitatif HOTS & Analisis Pertidaksamaan BKN',
  },

  // FIGURAL
  {
    id: 'tiu-figural-analogi',
    category: 'TIU',
    group: 'Figural',
    title: 'Figural: Analogi Gambar',
    estimatedMinutes: 11,
    summary:
      'Mengidentifikasi transformasi serentak 2–4 atribut (bentuk poligon, rotasi garis penunjuk emas, corak arsiran, dan titik tepi) antara pasangan gambar 1 → 2 :: 3 → ?.',
    objectives: [
      'Melacak perubahan arah sudut rotasi (kelipatan 45°, 90°, 135°, 225°) menggunakan garis penunjuk arah.',
      'Memetakan siklus perubahan corak isian (polos → bergaris diagonal → penuh/solid) dan penambahan/pengurangan sisi atau titik.',
    ],
    concepts: [
      'Soal Analogi Gambar HOTS jarang hanya mengubah satu hal; umumnya 3–4 atribut berubah bersamaan dari gambar 1 ke gambar 2.',
      'Perhatikan elemen garis penunjuk arah untuk membedakan orientasi bangun simetris (seperti persegi, belah ketupat, lingkaran, atau tanda plus).',
    ],
    keyPoints: [
      'Cek berurutan per atribut: (1) Bentuk/jumlah sisi bangun, (2) Sudut rotasi garis penunjuk, (3) Corak isian (polos/bergaris/solid), (4) Perubahan jumlah titik tepi.',
      'Semua opsi tampil sebagai gambar visual murni tanpa label deskripsi teks, sehingga ketelitian pengamatan visual adalah kunci utama.',
    ],
    formulasOrStrategies: [
      'Eliminasi bertahap: tentukan corak isian dan jumlah titik dulu dalam 3 detik untuk mencoret 3 opsi, lalu pastikan arah rotasi garis penunjuk pada 2 opsi tersisa.',
    ],
    examples: [
      'Segitiga polos, rotasi 0°, 2 titik → Persegi bergaris, rotasi 135°, 4 titik (+1 sisi, +135° rotasi, bergeser 1 tingkat arsiran, +2 titik).',
    ],
    sampleQuestion: {
      question:
        'Amati perubahan pola pada pasangan gambar 1 → 2, lalu terapkan transformasi yang sama untuk melengkapi pasangan 3 → ? pada ilustrasi di bawah ini.',
      figural: {
        type: 'analogy',
        promptShapes: [
          { shape: 'triangle', rotation: 0, fill: 'outline', dots: 2, inner: 'line' },
          { shape: 'square', rotation: 135, fill: 'striped', dots: 4, inner: 'line' },
          { shape: 'pentagon', rotation: 90, fill: 'solid', dots: 3, inner: 'line' },
        ],
        optionShapes: [
          { shape: 'hexagon', rotation: 225, fill: 'striped', dots: 5, inner: 'line' },
          { shape: 'hexagon', rotation: 225, fill: 'outline', dots: 5, inner: 'line' },
          { shape: 'hexagon', rotation: 180, fill: 'outline', dots: 5, inner: 'line' },
          { shape: 'hexagon', rotation: 225, fill: 'outline', dots: 4, inner: 'line' },
          { shape: 'pentagon', rotation: 225, fill: 'outline', dots: 5, inner: 'line' },
        ],
      },
      options: [
        'A. Figur A',
        'B. Figur B',
        'C. Figur C',
        'D. Figur D',
        'E. Figur E',
      ],
      correctIndex: 1,
      answerLabel: 'B. Figur B',
      explanation:
        'Dari gambar 1 ke gambar 2: jumlah sisi poligon bertambah +1, garis penunjuk emas berputar +135°, siklus corak maju 1 tahap (polos → bergaris → penuh → polos), dan titik tepi bertambah +2. Diterapkan pada gambar 3 (Segilima penuh, 90°, 3 titik) menghasilkan Segienam polos bersudut 225° dengan 5 titik tepi (Figur B).',
      explanationVisual: {
        kind: 'figural-breakdown',
        title: 'Pola Transformasi Analogi (1 → 2 :: 3 → Kunci B)',
        deltas: [
          'Sisi poligon +1 (Segilima → Segienam)',
          'Garis penunjuk +135° (90° → 225°)',
          'Siklus arsiran bergeser 1 tingkat (Penuh → Polos)',
          'Titik tepi +2 (3 → 5 titik)',
        ],
      },
    },
    referenceSource: 'Modul Penalaran Spasial & Figural Standar CAT BKN',
  },
  {
    id: 'tiu-figural-ketidaksamaan',
    category: 'TIU',
    group: 'Figural',
    title: 'Figural: Ketidaksamaan Gambar (Odd One Out)',
    estimatedMinutes: 11,
    summary:
      'Menemukan satu figur anomali dari lima pilihan gambar melalui analisis arah rotasi, paritas, kesesuaian jumlah sisi-titik, hingga invarian bobot arsiran.',
    objectives: [
      'Menguji hipotesis aturan visual yang berlaku pada tepat empat gambar sekaligus dan gagal pada satu gambar.',
      'Menemukan hubungan matematis tersembunyi antara sisi poligon, sudut garis penunjuk, jumlah titik, dan tingkat arsiran.',
    ],
    concepts: [
      'Pada level Mudah, perbedaan terlihat dari arah garis penunjuk, corak isian, atau paritas genap/ganjil jumlah titik.',
      'Pada level Menengah–Sulit, uji kesesuaian pasangan aturan: misalnya jumlah titik = jumlah sisi bangun, sudut = jumlah titik × 90°, sudut = jumlah sisi × 45°, atau invarian (bobot isian + jumlah titik = konstan).',
    ],
    keyPoints: [
      'Jika keempat bangun berbeda-beda bentuk dan arsirannya, hampir pasti aturannya berupa hubungan antar-atribut di dalam tiap gambar (bukan kesamaan satu atribut tunggal).',
    ],
    formulasOrStrategies: [
      'Uji cepat berurutan: (1) kesamaan arah garis/arsiran → (2) jumlah titik vs jumlah sisi → (3) hubungan sudut rotasi dengan jumlah sisi/titik → (4) invarian bobot polos(1)/bergaris(2)/solid(3) + titik.',
    ],
    examples: [
      'Empat figur memenuhi (bobot corak + jumlah titik = 6): Segitiga polos (1+5=6), Persegi bergaris (2+4=6), Segilima solid (3+3=6), Segienam bergaris (2+4=6); sedangkan Bintang solid 1 titik gagal (3+1=4 ≠ 6).',
    ],
    sampleQuestion: {
      question:
        'Amati lima figur di bawah ini. Empat figur mengikuti suatu aturan matematis konsisten antara jumlah sisi bangun, jumlah titik tepi, dan arah garis penunjuk emasnya, sedangkan satu figur menyimpang. Pilih figur yang menyimpang tersebut.',
      figural: {
        type: 'odd-one-out',
        promptShapes: [],
        optionShapes: [
          { shape: 'triangle', rotation: 135, fill: 'outline', dots: 3, inner: 'line' },
          { shape: 'square', rotation: 180, fill: 'striped', dots: 4, inner: 'line' },
          { shape: 'pentagon', rotation: 225, fill: 'solid', dots: 5, inner: 'line' },
          { shape: 'diamond', rotation: 90, fill: 'striped', dots: 4, inner: 'line' },
          { shape: 'hexagon', rotation: 270, fill: 'outline', dots: 6, inner: 'line' },
        ],
      },
      options: [
        'A. Figur A',
        'B. Figur B',
        'C. Figur C',
        'D. Figur D',
        'E. Figur E',
      ],
      correctIndex: 3,
      answerLabel: 'D. Figur D',
      explanation:
        'Pada figur A, B, C, dan E berlaku aturan: jumlah titik = jumlah sisi bangun dan sudut garis penunjuk = jumlah sisi × 45° (3→135°, 4→180°, 5→225°, 6→270°). Figur D berbentuk belah ketupat (4 sisi, 4 titik) yang seharusnya menunjuk 180° (bawah), namun justru menunjuk 90° (kanan).',
      explanationVisual: {
        kind: 'figural-breakdown',
        title: 'Identifikasi Figur Menyimpang (Kunci D)',
        sharedRule: 'Titik = jumlah sisi & sudut = sisi × 45°',
        anomalyReason:
          'Belah ketupat memiliki 4 sisi dan 4 titik (seharusnya 180°), tetapi garis penunjuknya mengarah 90°.',
      },
    },
    referenceSource: 'Modul Klasifikasi Spasial & Invarian Figural HOTS',
  },
  {
    id: 'tiu-figural-serial',
    category: 'TIU',
    group: 'Figural',
    title: 'Figural: Serial Gambar (Kelanjutan Pola)',
    estimatedMinutes: 12,
    summary:
      'Memprediksi gambar ke-5 dari deret visual 4 langkah melalui pelacakan siklus poligon, rotasi bertingkat (+45°, +90°, +135°), siklus arsiran, dan pola titik selang-seling.',
    objectives: [
      'Memisahkan pelacakan empat atribut sekaligus dari gambar 1 hingga gambar 4.',
      'Mengenali akselerasi sudut rotasi bertingkat dan siklus poligon 3-4-5-6 sisi.',
    ],
    concepts: [
      'Deret Figural level HOTS menggabungkan perubahan bentuk siklik (segitiga → persegi → segilima → segienam → kembali ke segitiga), sudut yang berakselerasi (+45°, +90°, +135°, +180°), siklus arsiran, dan deret titik non-monoton (+2, −1, +2, −1).',
    ],
    keyPoints: [
      'Hitung selisih sudut antar langkah berurutan terlebih dahulu; jika loncatannya membesar (+90°, +135°, +180°), langkah berikutnya pasti +225° (mod 360°).',
      'Catat sudut hasil akhir (0°, 45°, 90°, 135°, 180°, 225°, 270°, 315°) searah jarum jam dari titik jam 12.',
    ],
    formulasOrStrategies: [
      'Uji atribut tercepat (bentuk bangun & corak isian) untuk menyaring 3 opsi salah, lalu hitung presisi sudut rotasi dan titik tepi.',
    ],
    examples: [
      'Sudut garis penunjuk berturut-turut: 0° → 45° (+45°) → 135° (+90°) → 270° (+135°) → 90° (+180°, karena 270+180 = 450 ≡ 90°).',
    ],
    sampleQuestion: {
      question:
        'Tentukan figur ke-5 yang paling tepat untuk melanjutkan deret gambar 1 → 2 → 3 → 4 → ? berikut ini.',
      figural: {
        type: 'sequence',
        promptShapes: [
          { shape: 'triangle', rotation: 0, fill: 'outline', dots: 1, inner: 'line' },
          { shape: 'square', rotation: 90, fill: 'striped', dots: 3, inner: 'line' },
          { shape: 'pentagon', rotation: 225, fill: 'solid', dots: 2, inner: 'line' },
          { shape: 'hexagon', rotation: 45, fill: 'outline', dots: 4, inner: 'line' },
        ],
        optionShapes: [
          { shape: 'triangle', rotation: 180, fill: 'striped', dots: 3, inner: 'line' },
          { shape: 'triangle', rotation: 270, fill: 'solid', dots: 3, inner: 'line' },
          { shape: 'triangle', rotation: 270, fill: 'striped', dots: 3, inner: 'line' },
          { shape: 'triangle', rotation: 270, fill: 'striped', dots: 5, inner: 'line' },
          { shape: 'pentagon', rotation: 270, fill: 'striped', dots: 3, inner: 'line' },
        ],
      },
      options: [
        'A. Figur A',
        'B. Figur B',
        'C. Figur C',
        'D. Figur D',
        'E. Figur E',
      ],
      correctIndex: 2,
      answerLabel: 'C. Figur C',
      explanation:
        'Empat atribut bergerak serentak: (1) Bangun bersiklus Segitiga → Persegi → Segilima → Segienam → kembali ke Segitiga; (2) Rotasi bertambah +90°, +135°, +180°, lalu +225° (45° + 225° = 270°); (3) Arsiran berputar polos → bergaris → penuh → polos → bergaris; (4) Titik tepi berselang +2, −1, +2, −1 (4 − 1 = 3 titik). Figur yang memenuhi keempatnya adalah C.',
      explanationVisual: {
        kind: 'figural-breakdown',
        title: 'Pelacakan Serial 4 Langkah (1 → 4 → Kunci C)',
        stepLabels: [
          '+1 sisi, +90°, +2 titik',
          '+1 sisi, +135°, −1 titik',
          '+1 sisi, +180°, +2 titik',
          '↺ Segitiga, +225°, −1 titik',
        ],
      },
    },
    referenceSource: 'Modul Penalaran Deret Spasial CAT BKN',
  },
  {
    id: 'tiu-figural-pola-visual',
    category: 'TIU',
    group: 'Figural',
    title: 'Figural: Pola Visual & Matriks Gambar',
    estimatedMinutes: 13,
    summary:
      'Menyelesaikan matriks figur 3×3 yang menggabungkan hukum Latin-Square bentuk & corak, pergeseran sudut per baris dan kolom, serta operasi aritmetika titik tepi.',
    objectives: [
      'Membaca distribusi Latin-Square (setiap baris dan kolom memuat tepat satu dari 3 bentuk dan 3 corak isian).',
      'Mendeteksi hukum aritmetika titik antarkolom (K₁ + K₂ = K₃, K₁ − K₂ = K₃, atau jumlah baris tetap = 6).',
      'Menggabungkan pergeseran sudut rotasi horizontal (antarkolom) dan vertikal (antarbaris).',
    ],
    concepts: [
      'Dalam matriks 3×3 lengkap (8 sel isi + 1 kotak ? di sudut kanan bawah), periksa keempat lapisan aturan sekaligus: (1) variasi bentuk bangun, (2) variasi corak arsiran, (3) perubahan arah garis penunjuk dari kiri ke kanan maupun atas ke bawah, dan (4) pola jumlah titik pada kolom 1, 2, dan 3.',
    ],
    keyPoints: [
      'Prinsip Latin-Square memastikan di baris ke-3 dan kolom ke-3 kamu dapat langsung menyimpulkan bentuk serta arsiran yang belum muncul.',
      'Untuk jumlah titik di matriks 3×3, cek 3 pola tersering: konstan per baris, penjumlahan/pengurangan (K₃ = K₁ ± K₂), atau permutasi {1, 2, 3} yang berjumlah 6.',
    ],
    formulasOrStrategies: [
      'Cek dulu baris ke-3 untuk menentukan bentuk dan corak yang hilang, lalu gunakan baris ke-1 dan ke-2 untuk memverifikasi rumus rotasi dan rumus titik kolom ke-3.',
    ],
    examples: [
      'Matriks titik: Baris 1 (4, 2 → 2), Baris 2 (5, 2 → 3), Baris 3 (6, 1 → ?). Karena K₃ = K₁ − K₂, sel (?) memiliki 6 − 1 = 5 titik.',
    ],
    sampleQuestion: {
      question:
        'Amati pola baris dan kolom pada matriks figur 3×3 berikut, lalu pilih figur yang paling tepat mengisi kotak tanda tanya (?).',
      figural: {
        type: 'matrix',
        promptShapes: [
          { shape: 'circle', rotation: 0, fill: 'outline', dots: 4, inner: 'line' },
          { shape: 'triangle', rotation: 135, fill: 'striped', dots: 2, inner: 'line' },
          { shape: 'square', rotation: 270, fill: 'solid', dots: 2, inner: 'line' },
          { shape: 'triangle', rotation: 90, fill: 'striped', dots: 5, inner: 'line' },
          { shape: 'square', rotation: 225, fill: 'solid', dots: 2, inner: 'line' },
          { shape: 'circle', rotation: 0, fill: 'outline', dots: 3, inner: 'line' },
          { shape: 'square', rotation: 180, fill: 'solid', dots: 6, inner: 'line' },
          { shape: 'circle', rotation: 315, fill: 'outline', dots: 1, inner: 'line' },
        ],
        optionShapes: [
          { shape: 'triangle', rotation: 90, fill: 'solid', dots: 5, inner: 'line' },
          { shape: 'triangle', rotation: 90, fill: 'striped', dots: 5, inner: 'line' },
          { shape: 'triangle', rotation: 45, fill: 'striped', dots: 5, inner: 'line' },
          { shape: 'triangle', rotation: 90, fill: 'striped', dots: 4, inner: 'line' },
          { shape: 'square', rotation: 90, fill: 'striped', dots: 5, inner: 'line' },
        ],
      },
      options: [
        'A. Figur A',
        'B. Figur B',
        'C. Figur C',
        'D. Figur D',
        'E. Figur E',
      ],
      correctIndex: 1,
      answerLabel: 'B. Figur B',
      explanation:
        'Pada baris ke-3 dan kolom ke-3 (Latin-Square), bentuk yang tersisa adalah Segitiga dengan arsiran bergaris. Sudut garis penunjuk bertambah +135° ke kanan dan +90° ke bawah (315° + 135° = 450° ≡ 90°). Sementara jumlah titik memenuhi K₃ = K₁ − K₂ → 6 − 1 = 5 titik. Jadi jawaban tepat adalah Figur B.',
      explanationVisual: {
        kind: 'figural-breakdown',
        title: 'Aturan 4 Lapis Matriks Figur 3×3 (Kunci B)',
        matrixNotes: [
          'Latin-Square baris ke-3 & kolom ke-3 menyisakan Segitiga bercorak bergaris.',
          'Rotasi bertambah +135° ke kanan (+90° ke bawah): 315° + 135° = 450° ≡ 90°.',
          'Jumlah titik mengikuti K₃ = K₁ − K₂ (B1: 4−2=2, B2: 5−2=3, B3: 6−1 = 5 titik).',
        ],
      },
    },
    referenceSource: 'Modul Matriks Spasial 3×3 & Geometri Visual HOTS',
  },
];
