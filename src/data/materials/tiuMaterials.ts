import type { StudyModule } from '../../types';

export const tiuMaterials: StudyModule[] = [
  // VERBAL
  {
    id: 'tiu-analogi',
    category: 'TIU',
    group: 'Verbal',
    title: 'Analogi Verbal (Padanan Hubungan Kata)',
    estimatedMinutes: 10,
    summary:
      'Menemukan pola hubungan logis yang setara antara dua pasang kata secara akurat dan bebas bias urutan.',
    objectives: [
      'Mengidentifikasi jenis relasi kata (sebab-akibat, alat-fungsi, bagian-keseluruhan, sinonim/antonim, profesi-tempat).',
      'Menjaga konsistensi arah hubungan kiri ke kanan agar tidak tertukar.',
    ],
    concepts: [
      'Analogi menguji kemampuan menangkap hubungan semantik antar kata, bukan sekadar makna terpisah.',
      'Buatlah kalimat penghubung (jembatan kalimat) singkat dari pasangan kata soal, lalu uji pada setiap opsi jawaban.',
    ],
    keyPoints: [
      'Perhatikan urutan: A : B = C : D harus searah dengan B ke A atau A ke B.',
      'Periksa kelas kata (kata benda, kerja, sifat) agar pasangan analogi tepat jenisnya.',
    ],
    formulasOrStrategies: [
      'Teknik Jembatan Kalimat: Contoh "DOKTER : STETOSKOP" -> "[Subjek] menggunakan [Alat] untuk bekerja." Maka cocok dengan "KOKI : WAJAN" atau "PETANI : CANGKUL".',
      'Jika ada dua opsi mirip, persempit jembatan kalimat (misal: alat ukur spesifik vs alat kerja umum).',
    ],
    examples: [
      'ES : DINGIN = API : PANAS (hubungan sifat khas benda).',
      'KOMPAS : ARAH = TERMOMETER : SUHU (alat dan besaran yang diukur).',
    ],
    sampleQuestion: {
      question: 'ARCA : MUSEUM = ... : ...',
      options: [
        'A. Ikan : Nelayan',
        'B. Buku : Perpustakaan',
        'C. Kayu : Gergaji',
        'D. Padi : Sawah',
        'E. Obat : Dokter',
      ],
      answerLabel: 'B. Buku : Perpustakaan',
      explanation:
        'Jembatan kalimat: "Arca dikoleksi dan disimpan untuk dipelajari di museum." Hubungan yang paling setara dan searah adalah "Buku dikoleksi dan disimpan untuk dibaca di perpustakaan."',
    },
    referenceSource: 'Modul Penalaran Verbal & KBBI VI (Badan Bahasa)',
  },
  {
    id: 'tiu-silogisme',
    category: 'TIU',
    group: 'Verbal',
    title: 'Silogisme dan Penarikan Kesimpulan Logis',
    estimatedMinutes: 12,
    summary:
      'Menarik kesimpulan deduktif yang sahih dari premis kuantor (Semua/Sebagian) dan proposisi kondisional (Jika... maka...).',
    objectives: [
      'Menguasai aturan Modus Ponens, Modus Tollens, dan Silogisme Hipotetis.',
      'Menghindari sesat pikir (fallacy) akibat membalik implikasi atau salah menafsirkan kata "sebagian".',
    ],
    concepts: [
      'Modus Ponens: Jika P maka Q. P benar. Kesimpulan: Q benar.',
      'Modus Tollens: Jika P maka Q. Tidak Q (~Q). Kesimpulan: Tidak P (~P).',
      'Silogisme Hipotetis: Jika P maka Q, dan jika Q maka R -> Jika P maka R.',
      'Kuantor: Jika satu premis menggunakan "Semua" dan satu lagi "Sebagian", maka kesimpulan sahih menggunakan "Sebagian/Ada".',
    ],
    keyPoints: [
      'Ingkaran dari "Semua A adalah B" adalah "Ada/Sebagian A yang bukan B" (bukan "Semua A bukan B").',
      'Ingkaran dari "Jika P maka Q" adalah "P dan tidak Q" (P ∧ ~Q).',
      'Ekuivalensi: "Jika P maka Q" sama nilainya dengan kontraposisi "Jika bukan Q maka bukan P".',
    ],
    formulasOrStrategies: [
      'Ubah premis kata menjadi simbol (P → Q) agar tidak terkecoh oleh isi kalimat yang panjang.',
      'Gunakan diagram Venn cepat untuk soal "Semua" dan "Sebagian".',
    ],
    examples: [
      'Semua ASN wajib berintegritas. Sebagian pegawai kantor X adalah ASN. Kesimpulan: Sebagian pegawai kantor X wajib berintegritas.',
    ],
    sampleQuestion: {
      question:
        'Jika hujan turun deras, maka jalan protokol macet. Hari ini jalan protokol tidak macet. Kesimpulan yang paling sahih adalah...',
      options: [
        'A. Hari ini hujan turun deras',
        'B. Hari ini hujan tidak turun deras',
        'C. Hari ini pasti cerah sepanjang hari',
        'D. Lalu lintas hari ini sangat lancar karena libur',
        'E. Tidak dapat ditarik kesimpulan',
      ],
      answerLabel: 'B. Hari ini hujan tidak turun deras',
      explanation:
        'Premis: P → Q (hujan deras → jalan macet). Fakta: ~Q (jalan tidak macet). Sesuai Modus Tollens, kesimpulan sahih adalah ~P (hari ini hujan tidak turun deras).',
    },
    referenceSource: 'Logika Deduktif Standar & Matematika Logika Dasar',
  },
  {
    id: 'tiu-analisis',
    category: 'TIU',
    group: 'Verbal',
    title: 'Penalaran Analitis (Urutan & Posisi)',
    estimatedMinutes: 14,
    summary:
      'Memecahkan teka-teki penjadwalan, peringkat, posisi duduk melingkar/sejajar, dan kombinasi syarat secara sistematis.',
    objectives: [
      'Memodelkan syarat relasional ("lebih tinggi", "di antara", "tidak bersebelahan") menjadi sketsa cepat.',
      'Menguji opsi jawaban secara efisien tanpa kehabisan waktu.',
    ],
    concepts: [
      'Penalaran analitis memiliki dua tipe utama: pengurutan linier/peringkat dan pengelompokan/posisi meja bundar.',
      'Selalu dahulukan syarat yang bersifat pasti (fixed constraint) sebelum syarat relatif.',
    ],
    keyPoints: [
      'Gunakan simbol sederhana: > (lebih dari), < (kurang dari), X | Y (bersebelahan), X ≠ Y (tidak berdekatan).',
      'Untuk posisi melingkar, tetapkan satu tokoh di puncak jam 12 sebagai patokan arah kiri/kanan.',
    ],
    formulasOrStrategies: [
      'Gambar slot kosong (misal _ _ _ _ _) di kertas buram saat ujian CAT.',
      'Jika soal menanyakan "manakah yang mungkin", eliminasi opsi yang melanggar syarat mutlak terlebih dahulu.',
    ],
    examples: [
      'Lima peserta antre: Budi di depan Ani, Cici tepat di belakang Dedi, dan Edi terakhir. Maka urutannya berpusat pada posisi pasti Edi di slot ke-5.',
    ],
    sampleQuestion: {
      question:
        'Empat peserta wawancara (Rani, Sinta, Tono, Umar) mendapat giliran berurutan 1 sampai 4. Tono maju tepat sebelum Rani. Sinta bukan peserta pertama dan mendapat giliran tepat setelah Umar. Jika Rani mendapat urutan terakhir (ke-4), siapakah peserta urutan pertama?',
      options: [
        'A. Sinta',
        'B. Tono',
        'C. Umar',
        'D. Rani',
        'E. Tidak dapat ditentukan',
      ],
      answerLabel: 'C. Umar',
      explanation:
        'Rani = 4. Karena Tono maju tepat sebelum Rani, maka Tono = 3. Tersisa slot 1 dan 2 untuk pasangan berurutan (Umar, Sinta). Karena Sinta tepat setelah Umar dan bukan urutan pertama, maka Umar = 1 dan Sinta = 2.',
    },
    referenceSource: 'Modul Penalaran Analitis Kuantitatif-Verbal',
  },
  {
    id: 'tiu-pemahaman-bacaan',
    category: 'TIU',
    group: 'Verbal',
    title: 'Pemahaman Bacaan dan Ide Pokok',
    estimatedMinutes: 10,
    summary:
      'Menentukan gagasan utama paragraf, simpulan tersirat, kesesuaian pernyataan dengan teks, dan perbaikan kalimat efektif.',
    objectives: [
      'Menemukan kalimat utama (deduktif, induktif, campuran) dengan teknik skimming cepat.',
      'Membedakan fakta eksplisit dalam teks dari asumsi luar yang tidak tertulis.',
    ],
    concepts: [
      'Ide pokok adalah inti pembahasan paragraf yang didukung oleh kalimat-kalimat penjelas.',
      'Jangan menggunakan pengetahuan pribadi di luar teks untuk menjawab soal pemahaman bacaan; patuhi isi paragraf secara ketat.',
    ],
    keyPoints: [
      'Perhatikan kata kunci kesimpulan di akhir paragraf: "oleh karena itu", "dengan demikian", "jadi".',
      'Waspadai kata pengubah makna pada opsi jebakan: "selalu", "tidak pernah", "hanya", "semua".',
    ],
    formulasOrStrategies: [
      'Baca pertanyaan terlebih dahulu sebelum membaca paragraf panjang agar fokus mencari informasi sasaran.',
    ],
    examples: [
      'Paragraf yang membuka dengan pernyataan umum lalu memerinci tiga contoh faktor penyebab termasuk paragraf deduktif.',
    ],
    sampleQuestion: {
      question:
        'Bacalah kutipan: "Digitalisasi layanan kepegawaian memangkas waktu pengurusan berkas hingga 60%. Meski demikian, tanpa literasi keamanan siber bagi operator daerah, celah kebocoran data tetap mengintai." Simpulan paling tepat dari kutipan tersebut adalah...',
      options: [
        'A. Digitalisasi tidak memberikan manfaat efisiensi waktu',
        'B. Operator daerah tidak perlu dilatih keamanan siber',
        'C. Efisiensi digitalisasi harus diimbangi peningkatan literasi keamanan siber',
        'D. Seluruh layanan kepegawaian sebaiknya kembali ke berkas fisik',
        'E. Kebocoran data hanya terjadi pada sistem manual',
      ],
      answerLabel: 'C. Efisiensi digitalisasi harus diimbangi peningkatan literasi keamanan siber',
      explanation:
        'Kutipan menyoroti dua sisi: manfaat efisiensi 60% dan risiko kebocoran data bila literasi keamanan siber kurang. Jadi simpulan logisnya adalah perlunya keseimbangan antara digitalisasi dan literasi keamanan siber.',
    },
    referenceSource: 'Pedoman Literasi Membaca & EYD V (Badan Bahasa)',
  },

  // NUMERIK
  {
    id: 'tiu-aritmetika',
    category: 'TIU',
    group: 'Numerik',
    title: 'Aritmetika dan Operasi Bilangan Cepat',
    estimatedMinutes: 12,
    summary:
      'Menguasai prioritas operasi hitung (KABATAKU), sifat distributif, selisih kuadrat, dan trik pendekatan angka desimal.',
    objectives: [
      'Menghitung ekspresi bilangan besar tanpa kalkulator melalui pemfaktoran dan sifat aljabar.',
      'Menghindari kesalahan urutan operasi hitung campuran.',
    ],
    concepts: [
      'Prioritas operasi: Tanda kurung → Pangkat/Akar → Kali & Bagi (dari kiri ke kanan) → Tambah & Kurang (dari kiri ke kanan).',
      'Identitas aljabar penghemat waktu: a² - b² = (a + b)(a - b) dan (a ± b)² = a² ± 2ab + b².',
    ],
    keyPoints: [
      'Sifat distributif: a×b + a×c = a × (b + c).',
      'Untuk pilihan ganda dengan selisih besar, gunakan pembulatan cerdas (aproksimasi).',
    ],
    formulasOrStrategies: [
      'Rumus cepat: 2027² - 2026² = (2027 + 2026)(2027 - 2026) = 4053 × 1 = 4053.',
      'Perkalian ×5 = bagi 2 lalu kali 10; perkalian ×25 = bagi 4 lalu kali 100.',
    ],
    examples: [
      '125 × 48 = 125 × 8 × 6 = 1000 × 6 = 6000.',
    ],
    sampleQuestion: {
      question: 'Nilai dari 75² - 25² + 12 × 25 adalah...',
      options: [
        'A. 4.800',
        'B. 5.000',
        'C. 5.300',
        'D. 5.500',
        'E. 6.000',
      ],
      answerLabel: 'C. 5.300',
      explanation:
        '75² - 25² = (75 + 25)(75 - 25) = 100 × 50 = 5.000. Kemudian 12 × 25 = 300. Total = 5.000 + 300 = 5.300.',
    },
    referenceSource: 'Aritmetika Dasar & Aljabar Elementer',
  },
  {
    id: 'tiu-deret-angka',
    category: 'TIU',
    group: 'Numerik',
    title: 'Deret Angka dan Pola Bilangan',
    estimatedMinutes: 14,
    summary:
      'Mengenali pola deret aritmetika, geometri, bertingkat, larik selang-seling (2–3 larik), dan deret Fibonacci.',
    objectives: [
      'Mendeteksi pola selisih konstan, rasio perkalian, kuadrat/kubik, maupun pola lompat.',
      'Menghitung dua suku lanjutan secara cepat dan teliti.',
    ],
    concepts: [
      'Deret 1 larik: cek selisih (+ / -) atau rasio (× / ÷) antar suku berurutan.',
      'Deret bertingkat: jika selisih tingkat 1 belum konstan, cek selisih tingkat 2.',
      'Deret 2 atau 3 larik: suku naik-turun acak umumnya melompati 1 atau 2 suku (U1→U3→U5 dan U2→U4→U6).',
      'Deret Fibonacci: suku berikutnya merupakan penjumlahan dua suku sebelumnya.',
    ],
    keyPoints: [
      'Waspadai pola campuran seperti ×2 + 1, ×2 - 1, atau penambahan bilangan prima (+2, +3, +5, +7, +11).',
      'Jika deret membesar sangat cepat, kemungkinan pola perkalian atau perpangkatan.',
    ],
    formulasOrStrategies: [
      'Langkah 1: Hitung selisih antar suku. Langkah 2: Jika tidak beraturan atau naik-turun, uji lompat 1 suku (2 larik). Langkah 3: Jika angka mirip hasil penjumlahan sebelumnya, uji Fibonacci.',
    ],
    examples: [
      '2, 6, 12, 20, 30, ... → selisihnya +4, +6, +8, +10, maka berikutnya +12 → 42.',
    ],
    sampleQuestion: {
      question: 'Angka yang tepat untuk melengkapi deret berikut: 4, 7, 13, 25, 49, ... adalah...',
      options: [
        'A. 73',
        'B. 85',
        'C. 95',
        'D. 97',
        'E. 99',
      ],
      answerLabel: 'D. 97',
      explanation:
        'Selisih antar suku: 7-4=3, 13-7=6, 25-13=12, 49-25=24. Selisihnya selalu dikali 2 (+3, +6, +12, +24), sehingga selisih berikutnya +48. Nilai selanjutnya = 49 + 48 = 97 (atau pola ×2 - 1).',
    },
    referenceSource: 'Barisan dan Deret Bilangan Matematika Dasar',
  },
  {
    id: 'tiu-perbandingan',
    category: 'TIU',
    group: 'Numerik',
    title: 'Perbandingan Senilai dan Berbalik Nilai',
    estimatedMinutes: 12,
    summary:
      'Membedakan kasus perbandingan senilai (searah) dan berbalik nilai (pekerja-waktu, kecepatan-waktu) beserta rasio skala.',
    objectives: [
      'Menyelesaikan soal pekerja tambahan saat proyek terhenti di tengah jalan.',
      'Mengonversi rasio majemuk A:B dan B:C menjadi satu rasio utuh A:B:C.',
    ],
    concepts: [
      'Perbandingan senilai: jika satu besaran naik, besaran lain ikut naik (a1/b1 = a2/b2). Contoh: jarak dan bensin.',
      'Perbandingan berbalik nilai: jika satu besaran naik, besaran lain turun (a1 × b1 = a2 × b2). Contoh: jumlah pekerja dan hari selesai.',
    ],
    keyPoints: [
      'Rumus cepat proyek terhenti: Tambahan pekerja = (Pekerja awal × Lama berhenti) / Sisa hari normal setelah berhenti.',
      'Untuk menyatukan rasio A:B dan B:C, samakan nilai B menggunakan KPK.',
    ],
    formulasOrStrategies: [
      'Selalu cek logika: lebih banyak pekerja pasti butuh waktu lebih sedikit → gunakan perkalian sejajar (berbalik nilai).',
    ],
    examples: [
      '12 pekerja selesai dalam 20 hari. Jika ingin selesai dalam 15 hari, pekerja yang dibutuhkan = (12 × 20) / 15 = 16 orang.',
    ],
    sampleQuestion: {
      question:
        'Suatu proyek perbaikan gedung direncanakan selesai oleh 15 pekerja dalam 24 hari. Setelah bekerja 8 hari, pekerjaan terpaksa dihentikan selama 4 hari. Agar proyek selesai tepat waktu, berapa pekerja tambahan yang diperlukan?',
      options: [
        'A. 3 orang',
        'B. 4 orang',
        'C. 5 orang',
        'D. 6 orang',
        'E. 8 orang',
      ],
      answerLabel: 'C. 5 orang',
      explanation:
        'Sisa beban kerja = 15 × (24 - 8) = 15 × 16 = 240 orang-hari. Sisa waktu tersedia = 24 - 8 - 4 = 12 hari. Total pekerja dibutuhkan = 240 / 12 = 20 orang. Tambahan = 20 - 15 = 5 orang.',
    },
    referenceSource: 'Matematika Rasio, Proporsi, dan Beban Kerja',
  },
  {
    id: 'tiu-persentase',
    category: 'TIU',
    group: 'Numerik',
    title: 'Persentase, Diskon, Untung-Rugi, dan Bunga',
    estimatedMinutes: 12,
    summary:
      'Menghitung perubahan persentase bertingkat, harga awal sebelum diskon/pajak, persentase keuntungan, dan bunga tunggal.',
    objectives: [
      'Menghitung persentase untung/rugi terhadap harga beli dengan tepat.',
      'Menghitung diskon ganda tanpa terjebak menjumlahkan persentase secara langsung.',
    ],
    concepts: [
      'Persentase Untung/Rugi = (Selisih Harga / Harga Beli) × 100%.',
      'Diskon beruntun d1% lalu d2% setara dengan diskon tunggal: d1 + d2 - (d1 × d2 / 100)%.',
      'Jika harga setelah diskon d% adalah H_akhir, maka harga awal = H_akhir / (1 - d/100).',
    ],
    keyPoints: [
      'Kenaikan p% lalu turun p% TIDAK kembali ke nilai awal, melainkan turun sebesar (p²/100)%.',
      'Bunga tunggal tahunan: Bunga = Modal × Suku Bunga × (Bulan / 12).',
    ],
    formulasOrStrategies: [
      'Gunakan angka permisalan 100 untuk soal persentase tanpa nominal uang.',
    ],
    examples: [
      'Diskon 20% + 10% = 20 + 10 - (20×10/100) = 28%, bukan 30%.',
    ],
    sampleQuestion: {
      question:
        'Setelah mendapat diskon 20%, sebuah tas kerja dibeli dengan harga Rp360.000. Berapakah harga asli tas sebelum diskon?',
      options: [
        'A. Rp420.000',
        'B. Rp432.000',
        'C. Rp440.000',
        'D. Rp450.000',
        'E. Rp480.000',
      ],
      answerLabel: 'D. Rp450.000',
      explanation:
        'Harga Rp360.000 adalah 80% dari harga asli (100% - 20%). Maka harga asli = 360.000 × (100 / 80) = 360.000 × 5 / 4 = Rp450.000.',
    },
    referenceSource: 'Aritmetika Sosial & Persentase Terapan',
  },
  {
    id: 'tiu-pecahan',
    category: 'TIU',
    group: 'Numerik',
    title: 'Pecahan, Desimal, dan Persen',
    estimatedMinutes: 10,
    summary:
      'Mengurutkan dan mengoperasikan pecahan biasa, campuran, desimal, serta hafalan konversi pecahan istimewa.',
    objectives: [
      'Menguasai daftar pecahan istimewa untuk mempercepat perhitungan persentase dan desimal.',
      'Membandingkan dua pecahan secara cepat dengan perkalian silang.',
    ],
    concepts: [
      'Pecahan istimewa: 1/2 = 50% = 0,5; 1/4 = 25% = 0,25; 1/5 = 20% = 0,2; 1/8 = 12,5% = 0,125; 3/8 = 37,5%; 1/3 ≈ 33,33%; 1/6 ≈ 16,67%.',
      'Untuk membandingkan a/b dan c/d (penyebut positif), bandingkan hasil kali silang a×d dengan b×c.',
    ],
    keyPoints: [
      'Dalam penjumlahan/pengurangan pecahan, samakan penyebut dengan KPK.',
      'Dalam pembagian pecahan, balik pembilang-penyebut pecahan pembagi lalu kalikan.',
    ],
    formulasOrStrategies: [
      'Ubah bentuk desimal berulang atau persentase istimewa menjadi pecahan sederhana (contoh 12,5% × 64 = 1/8 × 64 = 8).',
    ],
    examples: [
      '37,5% dari 240 = 3/8 × 240 = 3 × 30 = 90.',
    ],
    sampleQuestion: {
      question: 'Hasil dari 37,5% × 48 + 2/3 × 27 adalah...',
      options: [
        'A. 32',
        'B. 34',
        'C. 36',
        'D. 38',
        'E. 40',
      ],
      answerLabel: 'C. 36',
      explanation:
        '37,5% = 3/8. Jadi (3/8 × 48) + (2/3 × 27) = (3 × 6) + (2 × 9) = 18 + 18 = 36.',
    },
    referenceSource: 'Operasi Bilangan Rasional & Pecahan Istimewa',
  },
  {
    id: 'tiu-soal-cerita',
    category: 'TIU',
    group: 'Numerik',
    title: 'Soal Cerita Matematika (Jarak, Kecepatan, Umur, & Peluang)',
    estimatedMinutes: 14,
    summary:
      'Menerjemahkan soal narasi sehari-hari menjadi persamaan aljabar untuk jarak-waktu-kecepatan (susul-menyusul & berpapasan), perbandingan umur, dan rata-rata gabungan.',
    objectives: [
      'Menghitung waktu berpapasan (kecepatan dijumlah) dan waktu menyusul (kecepatan dikurang).',
      'Menyusun persamaan linier dua variabel untuk soal umur dan rata-rata gabungan.',
    ],
    concepts: [
      'Segitiga JKW: Jarak = Kecepatan × Waktu.',
      'Waktu berpapasan (berangkat bersamaan) = Jarak Total / (v1 + v2).',
      'Waktu menyusul = Selisih Jarak Awal / (v_cepat - v_lambat).',
      'Rata-rata gabungan = (n1·x1 + n2·x2) / (n1 + n2).',
    ],
    keyPoints: [
      'Jika salah satu kendaraan berangkat lebih dulu, kurangi jarak total dengan jarak yang sudah ditempuh kendaraan pertama sebelum menghitung waktu berpapasan.',
      'Pada soal umur, selisih umur dua orang selalu tetap sepanjang waktu.',
    ],
    formulasOrStrategies: [
      'Pastikan satuan konsisten (km/jam dengan jam, m/detik dengan detik) sebelum menghitung.',
    ],
    examples: [
      'Kota A–B berjarak 180 km. Mobil 1 (50 km/jam) dan Mobil 2 (40 km/jam) berangkat bersamaan saling mendekat → bertemu setelah 180/(50+40) = 2 jam.',
    ],
    sampleQuestion: {
      question:
        'Andi berangkat dari kota P ke Q pukul 07.00 dengan kecepatan 60 km/jam. Pukul 07.30, Budi menyusul dari kota P dengan kecepatan 80 km/jam pada rute yang sama. Pada pukul berapakah Budi tepat menyusul Andi?',
      options: [
        'A. 08.30',
        'B. 09.00',
        'C. 09.15',
        'D. 09.30',
        'E. 10.00',
      ],
      answerLabel: 'B. 09.00',
      explanation:
        'Dalam 0,5 jam (07.00–07.30), Andi sudah menempuh 60 × 0,5 = 30 km. Waktu menyusul = 30 / (80 - 60) = 30 / 20 = 1,5 jam sejak Budi berangkat (07.30 + 1 jam 30 menit = 09.00).',
    },
    referenceSource: 'Matematika Terapan: Kinematika Dasar & Aljabar Cerita',
  },
  {
    id: 'tiu-kuantitatif',
    category: 'TIU',
    group: 'Numerik',
    title: 'Penalaran Kuantitatif (Hubungan X dan Y)',
    estimatedMinutes: 12,
    summary:
      'Membandingkan dua kuantitas P dan Q (atau X dan Y) secara aljabar maupun logika batasan nilai tanpa menghitung penuh.',
    objectives: [
      'Menentukan apakah X > Y, X < Y, X = Y, atau hubungan tidak dapat ditentukan.',
      'Menguji nilai negatif, nol, dan pecahan agar tidak terjebak asumsi bilangan bulat positif.',
    ],
    concepts: [
      'Jika pertidaksamaan dikali atau dibagi bilangan negatif, tanda ketidaksamaan berbalik.',
      'Jika x² = 16, maka x bisa bernilai +4 atau -4; sehingga bila dibandingkan dengan y = 3, hubungan X dan Y tidak dapat ditentukan karena 4 > 3 namun -4 < 3.',
    ],
    keyPoints: [
      'Selalu uji minimal tiga titik uji bila domain bilangan tidak dibatasi: bilangan negatif, pecahan antara 0 dan 1, serta bilangan bulat positif.',
    ],
    formulasOrStrategies: [
      'Bandingkan selisih (P - Q): jika selalu positif → P > Q; selalu negatif → P < Q; bisa positif atau negatif → tidak dapat ditentukan.',
    ],
    examples: [
      'Diketahui 0 < a < 1. Maka a² < a (contoh a = 0,5 → a² = 0,25 < 0,5).',
    ],
    sampleQuestion: {
      question:
        'Diketahui x adalah bilangan bulat dengan x² = 25, dan y = 4. Manakah pernyataan yang benar mengenai hubungan x dan y?',
      options: [
        'A. x > y',
        'B. x < y',
        'C. x = y',
        'D. 2x = 3y',
        'E. Hubungan x dan y tidak dapat ditentukan',
      ],
      answerLabel: 'E. Hubungan x dan y tidak dapat ditentukan',
      explanation:
        'Karena x² = 25, nilai x bisa 5 atau -5. Jika x = 5 maka x > y (5 > 4), tetapi jika x = -5 maka x < y (-5 < 4). Karena dua nilai memberikan kesimpulan berlawanan, hubungan tidak dapat ditentukan.',
    },
    referenceSource: 'Matematika Kuantitatif & Analisis Pertidaksamaan',
  },

  // FIGURAL
  {
    id: 'tiu-figural-analogi',
    category: 'TIU',
    group: 'Figural',
    title: 'Figural: Analogi Gambar',
    estimatedMinutes: 10,
    summary:
      'Mengidentifikasi transformasi bentuk, rotasi, pencerminan, perubahan warna isi, dan jumlah elemen antara dua pasang gambar.',
    objectives: [
      'Melacak perubahan bentuk langkah demi langkah dari Gambar 1 ke Gambar 2.',
      'Menerapkan aturan transformasi yang identik pada Gambar 3 untuk menemukan Gambar 4.',
    ],
    concepts: [
      'Transformasi umum pada analogi gambar meliputi: rotasi (45°, 90°, 180° searah/berlawanan jarum jam), pencerminan (horizontal/vertikal), invers warna (hitam↔putih), serta penambahan/pengurangan sisi atau titik.',
    ],
    keyPoints: [
      'Periksa setiap komponen secara terpisah: (1) bentuk utama, (2) arah rotasi, (3) warna/arsiran, (4) elemen pendukung (titik/garis).',
    ],
    formulasOrStrategies: [
      'Eliminasi cepat: pilih satu elemen paling mencolok (misal warna isi atau rotasi) untuk mencoret 2–3 opsi yang pasti salah terlebih dahulu.',
    ],
    examples: [
      'Segitiga outline menghadap atas → segitiga solid menghadap kanan (rotasi 90° searah jarum jam + ubah isi). Maka persegi empat berpola sama harus mengalami rotasi 90° dan berubah isi menjadi solid.',
    ],
    sampleQuestion: {
      question:
        'Jika Gambar A (segitiga putih dengan 1 titik) berubah menjadi Gambar B (segitiga hijau terbalik 180° dengan 2 titik), maka Gambar C (panah putih menghadap kanan dengan 2 titik) akan berubah menjadi...',
      options: [
        'A. Panah putih menghadap kiri dengan 3 titik',
        'B. Panah hijau menghadap kiri dengan 3 titik',
        'C. Panah hijau menghadap atas dengan 1 titik',
        'D. Panah hijau menghadap kanan dengan 3 titik',
        'E. Panah bergaris menghadap kiri dengan 2 titik',
      ],
      answerLabel: 'B. Panah hijau menghadap kiri dengan 3 titik',
      explanation:
        'Aturan transformasi A→B: rotasi 180°, isi berubah dari putih menjadi hijau solid, dan jumlah titik bertambah +1. Diterapkan pada panah kanan putih 2 titik: menghadap kiri (180°), hijau solid, dan memiliki 3 titik.',
    },
    referenceSource: 'Modul Penalaran Spasial & Figural Standar',
  },
  {
    id: 'tiu-figural-ketidaksamaan',
    category: 'TIU',
    group: 'Figural',
    title: 'Figural: Ketidaksamaan Gambar (Odd One Out)',
    estimatedMinutes: 10,
    summary:
      'Menemukan satu gambar yang memiliki aturan berbeda dari empat gambar lainnya melalui analisis rotasi 2D, jumlah sisi, dan posisi relatif.',
    objectives: [
      'Membedakan gambar yang hanya diputar (kongruen melalui rotasi) dengan gambar yang dicerminkan (refleksi).',
      'Mendeteksi anomali jumlah sudut, garis simetri, atau warna isi.',
    ],
    concepts: [
      'Prinsip rotasi bidang datar: empat gambar yang merupakan hasil putaran dari objek yang sama adalah identik, sedangkan satu gambar yang dicerminkan menjadi pembeda.',
      'Kriteria pembeda lain: jumlah sisi bangun, jumlah elemen di dalam vs di luar bangun, atau arah panah/lengkung.',
    ],
    keyPoints: [
      'Bayangkan memutar kartu di atas meja dalam bidang 2D; jika suatu gambar tidak dapat dicocokkan tanpa membalik kartu, maka gambar tersebut hasil pencerminan.',
    ],
    formulasOrStrategies: [
      'Hitung jumlah sisi/titik terlebih dahulu sebelum mengecek arah rotasi karena penghitungan lebih cepat.',
    ],
    examples: [
      'Empat gambar memiliki jumlah titik sama dengan jumlah sisi bangun (segitiga-3 titik, persegi-4 titik, segilima-5 titik), sedangkan satu opsi memiliki persegi dengan 3 titik.',
    ],
    sampleQuestion: {
      question:
        'Dari lima bangun berikut: (A) Segitiga + 3 titik, (B) Persegi + 4 titik, (C) Segilima + 5 titik, (D) Segienam + 5 titik, (E) Belah ketupat + 4 titik. Manakah yang tidak mengikuti pola?',
      options: [
        'A. Gambar A',
        'B. Gambar B',
        'C. Gambar C',
        'D. Gambar D',
        'E. Gambar E',
      ],
      answerLabel: 'D. Gambar D',
      explanation:
        'Pada A, B, C, dan E, jumlah titik tepat sama dengan jumlah sisi bangun datar. Pada D (segienam), terdapat 6 sisi namun hanya 5 titik.',
    },
    referenceSource: 'Modul Klasifikasi Spasial & Geometri Dasar',
  },
  {
    id: 'tiu-figural-serial',
    category: 'TIU',
    group: 'Figural',
    title: 'Figural: Serial Gambar (Kelanjutan Pola)',
    estimatedMinutes: 11,
    summary:
      'Memprediksi gambar berikutnya dalam deret visual berdasarkan pergerakan posisi, sudut rotasi bertahap, atau penambahan jumlah objek.',
    objectives: [
      'Melacak pergerakan jarum/elemen sudut demi sudut secara berurutan.',
      'Menggabungkan dua pola berjalan simultan dalam satu rangkaian gambar.',
    ],
    concepts: [
      'Serial gambar bekerja seperti deret angka dalam bentuk visual: perubahan posisi atau sudut selalu konsisten atau bertingkat (misal +45°, +90°, +135°).',
      'Elemen di pojok kotak sering bergerak mengelilingi 4 sudut searah atau berlawanan arah jarum jam.',
    ],
    keyPoints: [
      'Lacak elemen satu per satu jika gambar memuat 2–3 simbol sekaligus.',
    ],
    formulasOrStrategies: [
      'Tandai posisi langkah 1 → 2 → 3 → 4 dengan angka jam (12, 3, 6, 9) untuk melihat pola putaran secara instan.',
    ],
    examples: [
      'Titik berada di sudut kiri atas → kanan atas → kanan bawah → kiri bawah → kembali ke kiri atas.',
    ],
    sampleQuestion: {
      question:
        'Sebuah jarum penunjuk pada bingkai persegi berturut-turut menunjuk arah: Utara (12) → Timur Laut (1.30) → Timur (3) → Tenggara (4.30). Arah berikutnya pada seri ke-5 adalah...',
      options: [
        'A. Selatan (6)',
        'B. Barat Daya (7.30)',
        'C. Barat (9)',
        'D. Utara (12)',
        'E. Barat Laut (10.30)',
      ],
      answerLabel: 'A. Selatan (6)',
      explanation:
        'Jarum berputar konstan +45° searah jarum jam pada setiap langkah. Setelah Tenggara (135°), putaran +45° berikutnya adalah 180° yaitu Selatan (pukul 6).',
    },
    referenceSource: 'Modul Penalaran Deret Spasial',
  },
  {
    id: 'tiu-figural-pola-visual',
    category: 'TIU',
    group: 'Figural',
    title: 'Figural: Pola Visual & Matriks Gambar',
    estimatedMinutes: 11,
    summary:
      'Mengidentifikasi aturan baris, kolom, dan overlay (penumpukan) gambar pada matriks 3×3 atau jaring-jaring ruang.',
    objectives: [
      'Menyelesaikan matriks gambar 3×3 dengan mengecek distribusi tiap baris dan kolom.',
      'Memahami aturan operasi logika visual (gabung, irisan, atau saling meniadakan / XOR).',
    ],
    concepts: [
      'Dalam matriks 3×3, setiap baris dan kolom umumnya memuat tepat satu dari tiga jenis bentuk, tiga jenis isi, atau tiga arah orientasi (aturan Sudoku visual).',
      'Aturan penumpukan (XOR visual): garis yang muncul di posisi sama pada gambar 1 dan 2 akan hilang di gambar 3 (atau tetap muncul pada penjumlahan visual).',
    ],
    keyPoints: [
      'Periksa konsistensi secara horizontal (baris 1 & 2) dan konfirmasi dengan vertikal (kolom 1 & 2) sebelum memilih gambar pengisi sudut kanan bawah.',
    ],
    formulasOrStrategies: [
      'Jika setiap baris sudah berisi Lingkaran, Segitiga, dan Persegi, langsung cari bentuk yang belum muncul di baris ke-3.',
    ],
    examples: [
      'Baris 1: Lingkaran + Segitiga + Persegi. Baris 2: Segitiga + Persegi + Lingkaran. Baris 3: Persegi + Lingkaran + [Segitiga].',
    ],
    sampleQuestion: {
      question:
        'Pada matriks pola 3×3, setiap baris memuat tiga bangun (Segitiga, Persegi, Segilima) dengan tiga arsiran berbeda (Putih, Bergaris, Hijau). Jika baris ke-3 sudah memiliki Segitiga Putih dan Persegi Hijau, maka sel ke-3 harus berisi...',
      options: [
        'A. Segilima Hijau',
        'B. Segilima Putih',
        'C. Segilima Bergaris',
        'D. Persegi Bergaris',
        'E. Segitiga Bergaris',
      ],
      answerLabel: 'C. Segilima Bergaris',
      explanation:
        'Bentuk yang belum ada pada baris ke-3 adalah Segilima, dan arsiran yang belum muncul adalah Bergaris. Maka jawabannya adalah Segilima Bergaris.',
    },
    referenceSource: 'Modul Matriks Spasial & Geometri Visual',
  },
];
