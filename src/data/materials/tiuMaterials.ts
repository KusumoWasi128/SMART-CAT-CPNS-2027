import type { StudyModule } from '../../types';

export const tiuMaterials: StudyModule[] = [
  // VERBAL
  {
    id: 'tiu-analogi',
    category: 'TIU',
    subcategory: 'Analogi',
    group: 'Verbal',
    title: 'Analogi Verbal (Padanan Hubungan Kata & Kalimat)',
    estimatedMinutes: 14,
    summary:
      'Menemukan pola hubungan logis yang setara pada analogi pasangan kata, analogi tiga kata bertingkat, hingga analogi kalimat utuh berstandar HOTS CAT BKN terbaru.',
    objectives: [
      'Mengidentifikasi jenis relasi kata (sebab-akibat, alat-fungsi, bagian-keseluruhan, bahan-produk, profesi-objek, sifat-intensitas, wadah-isi).',
      'Memecahkan soal analogi kalimat panjang dengan memetakan subjek, predikat, objek, instrumen, dan keterangan secara sejajar.',
      'Menjaga konsistensi arah hubungan (kiri ke kanan) dan kelas kata agar tidak terjebak opsi yang maknanya bertukar posisi.',
    ],
    concepts: [
      'Prinsip Utama Analogi: Anda tidak sedang mencari arti kata semata, melainkan menyalin JEMBATAN HUBUNGAN yang paling presisi antara pasangan acuan ke pasangan sasaran. Semakin spesifik jembatan kalimatnya, semakin mudah mencoret pengecoh.',
      'Klasifikasi 8 Relasi Terbanyak di CAT BKN: (1) Alat & Fungsi (Kompas : Arah); (2) Bahan Baku & Produk (Tebu : Gula); (3) Profesi & Objek/Karya (Arsitek : Cetak Biru); (4) Sebab & Akibat (Kemarau : Kekeringan); (5) Bagian & Keseluruhan (Bait : Puisi); (6) Tingkat Intensitas (Sejuk : Dingin : Beku); (7) Antonim/Lawan Karakter (Fana : Abadi); (8) Pengendali/Wadah & Yang Dikendalikan (Nakhoda : Kapal).',
      'Analogi Kalimat Utuh (Tren SKD Terkini): Soal BKN terbaru sering menyajikan satu kalimat lengkap, lalu meminta kalimat lain yang struktur perannya setara. Pecah kalimat menjadi pola kerangka seperti: [Profesi] + [mengolah/menggunakan] + [dokumen acuan/alat] + [untuk tujuan penerima].',
      'Jebakan Arah Terbalik & Kelas Kata: Pasangan "LAPAR : MAKAN" (keadaan → tindakan mengatasinya) TIDAK setara dengan "MINUM : HAUS" (terbalik arahnya) maupun "NGANTUK : KASUR" (keadaan → benda, bukan tindakan). Pastikan kelas kata dan arah sebab-akibat identik.',
    ],
    keyPoints: [
      'Uji urutan arah relasi: Kiri → Tengah → Kanan pada acuan harus persis searah dengan Kiri → Tengah → Kanan pada opsi jawaban.',
      'Samakan kelas kata antar-pasangan: Kata Kerja (verba) dipasangkan dengan Kata Kerja, Kata Benda (nomina) dengan Kata Benda, Kata Sifat (adjektiva) dengan Kata Sifat.',
      'Jika ada dua opsi yang sama-sama mirip, persempit jembatan kalimat dengan kata kerja lebih tajam ("digerakkan oleh", "merupakan satuan terkecil dari", "mengukur tingkat").',
      'Untuk analogi terbalik (A : ... = ... : D), kunci posisi ke-1 dan ke-4 lalu uji kedua arah sekaligus.',
    ],
    formulasOrStrategies: [
      'Teknik Jembatan Kalimat Spesifik: Hindari kalimat terlalu umum seperti "berhubungan dengan". Ganti dengan kalimat tepat sasaran: "BAROMETER digunakan untuk mengukur TEKANAN UDARA" → cocok dengan "ANEMOMETER digunakan untuk mengukur KECEPATAN ANGIN".',
      'Teknik Pemetaan Slot S-P-O-K (Analogi Kalimat): Misal acuan berbunyi "Hakim memutuskan perkara berdasarkan bukti persidangan demi keadilan". Petakan: [Pengambil Keputusan] menetapkan [Hasil] berdasarkan [Dasar Objektif] demi [Nilai Tujuan].',
      'Teknik Spektrum 3 Kata (A : B : C): Selalu cek apakah progresinya naik (HANGAT → PANAS → MENDIDIH) atau turun (DERAS → RINTIK → KERING), lalu tolak opsi yang urutannya melompat atau terbalik.',
    ],
    examples: [
      'ES : DINGIN = API : PANAS (hubungan sifat khas hakiki; bukan ES : CAIR karena cair adalah perubahan wujud).',
      'BAIT : PUISI = ADEGAN : DRAMA (bagian penyusun langsung dari suatu karya utuh).',
      'BISIKAN : TERIAKAN = GERIMIS : BADAI (intensitas kecil ke intensitas ekstrem dalam satu ranah: suara dan hujan).',
      'Analogi kalimat: "Nelayan menebar jaring saat fajar untuk menangkap ikan di laut" sejajar dengan "Petani menabur benih saat musim hujan untuk memanen padi di sawah".',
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
        'Kerangka peran kalimat acuan adalah [Profesi] + [memerlukan] + [dokumen rancangan/panduan] + [sebagai acuan mengeksekusi karya] + [di tempat kerja]. Opsi B paling presisi: Arsitek (profesi) memerlukan cetak biru (dokumen rancangan) sebagai acuan membangun gedung di lokasi proyek.',
    },
    extraSampleQuestions: [
      {
        question:
          'Apoteker meracik obat berdasarkan resep dokter untuk kesembuhan pasien. Kalimat yang memiliki pola hubungan paling sejajar adalah ....',
        options: [
          'A. Pustakawan menyusun katalog buku sesuai abjad judul agar mudah dicari pengunjung',
          'B. Kurir mengantarkan paket ke alamat tujuan sebelum waktu operasional berakhir',
          'C. Kontraktor membangun gedung berdasarkan gambar kerja arsitek demi keselamatan penghuni',
          'D. Pelajar membaca buku catatan menjelang ujian tengah semester di ruang kelas',
          'E. Wartawan mewawancarai narasumber di lokasi kejadian untuk menyusun berita',
        ],
        answerLabel:
          'C. Kontraktor membangun gedung berdasarkan gambar kerja arsitek demi keselamatan penghuni',
        correctIndex: 2,
        explanation:
          'Pola acuan terdiri dari [Pelaksana teknis] + [mengolah/mewujudkan hasil] + [berdasarkan instruksi/rancangan profesi ahli lain] + [demi manfaat penerima]. Pada opsi C, Kontraktor (pelaksana teknis) membangun gedung berdasarkan gambar kerja arsitek (rancangan profesi ahli lain) demi keselamatan penghuni.',
      },
      {
        question:
          'KERING : LEMBAP : BASAH memiliki padanan tingkat hubungan yang sama dengan ....',
        options: [
          'A. GELAP : REMANG : TERANG',
          'B. DINGIN : BEKU : PANAS',
          'C. RAMAI : SUNYI : SEPI',
          'D. MAHAL : MURAH : GRATIS',
          'E. KERAS : PADAT : CAIR',
        ],
        answerLabel: 'A. GELAP : REMANG : TERANG',
        correctIndex: 0,
        explanation:
          'Pola acuan menunjukkan gradasi kadar air dari kondisi nol/kosong (kering) → kondisi tengah/setengah (lembap) → kondisi penuh/tinggi (basah). Gradasi kadar cahaya yang identik arahnya adalah gelap (tanpa cahaya) → remang (setengah cahaya) → terang (penuh cahaya) pada opsi A.',
      },
    ],
    referenceSource: 'Modul Penalaran Verbal BKN & KBBI VI (Badan Bahasa)',
  },
  {
    id: 'tiu-silogisme',
    category: 'TIU',
    subcategory: 'Silogisme',
    group: 'Verbal',
    title: 'Silogisme dan Penarikan Kesimpulan Logis',
    estimatedMinutes: 16,
    summary:
      'Menarik kesimpulan deduktif yang sahih dari implikasi berantai (2–3 premis), kontraposisi, penalaran disjungtif, gabungan kuantor ("Semua/Sebagian/Tidak ada"), serta Hukum De Morgan.',
    objectives: [
      'Menguasai Modus Ponens, Modus Tollens, Silogisme Hipotetis berantai, Penalaran Disjungtif, dan Ekuivalensi Kontraposisi.',
      'Menarik kesimpulan dari kombinasi kuantor universal dan partikular tanpa terjebak over-generalisasi.',
      'Menggunakan Hukum De Morgan untuk menegasi kalimat majemuk konjungsi ("dan") maupun disjungsi ("atau"), serta menghindari sesat pikir membalik implikasi.',
    ],
    concepts: [
      'Aturan Dasar Implikasi (Jika P maka Q): (1) Modus Ponens: P → Q dan P ⟹ Q (sahih); (2) Modus Tollens: P → Q dan ~Q ⟹ ~P (sahih); (3) Kontraposisi: P → Q ≡ ~Q → ~P (selalu bernilai sama); (4) Silogisme Hipotetis: (P → Q) dan (Q → R) ⟹ (P → R).',
      'Dua Sesat Pikir Paling Sering Menjebak Peserta: Pertama, menganggap P → Q berarti Q → P ("Jika hujan maka jalan basah; jalan basah" TIDAK berarti pasti hujan—bisa saja disiram). Kedua, menganggap P → Q berarti ~P → ~Q ("Tidak hujan" TIDAK berarti jalan pasti kering).',
      'Hukum De Morgan & Negasi Implikasi: ~(P ∧ Q) ≡ ~P ∨ ~Q ("Tidak benar lulus tertulis dan wawancara" = "Tidak lulus tertulis ATAU tidak lulus wawancara"). Sebaliknya ~(P ∨ Q) ≡ ~P ∧ ~Q ("Tidak benar hadir atau izin" = "Tidak hadir DAN tidak izin"). Negasi dari "Jika P maka Q" adalah "P tetapi tidak Q" (P ∧ ~Q).',
      'Silogisme Kuantor Bertingkat: Jika "Semua A adalah B", "Sebagian A adalah C", dan "Tidak ada C yang D": maka irisan antara A dan C (yaitu sebagian A sekaligus sebagian B) pasti termasuk C, sehingga PASTI bukan D. Namun Anda dilarang menyimpulkan "Semua A bukan D" karena sebagian A yang lain mungkin tidak berada di C.',
    ],
    conceptVisuals: [
      {
        caption:
          'Ilustrasi 1 — Kontraposisi & Modus Tollens Berantai: Pengingkaran pada akibat terakhir membalik seluruh rantai implikasi ke belakang:',
        visual: {
          kind: 'logic-flow',
          title: 'Alur Implikasi Berantai & Kontraposisinya',
          steps: [
            { label: 'Lulus SKD (P)', sub: 'Syarat awal' },
            { label: 'Ikut SKB (Q)', sub: 'Jika P maka Q' },
            { label: 'Diangkat ASN (R)', sub: 'Jika Q maka R' },
          ],
          contrapositive: [
            { label: 'Tidak Diangkat ASN (~R)', sub: 'Fakta lapangan' },
            { label: 'Tidak Ikut SKB (~Q)', sub: 'Tollens tahap 1' },
            { label: 'Tidak Lulus SKD (~P)', sub: 'Kesimpulan pasti' },
          ],
          conclusion:
            'Pernyataan P → Q → R selalu ekuivalen dengan ~R → ~Q → ~P. Jika fakta berbunyi ~Q atau ~R, kesimpulan bergerak mundur secara pasti ke ~P.',
        },
      },
      {
        caption:
          'Ilustrasi 2 — Peta Diagram Venn Kuantor ("Semua A adalah B", "Sebagian A adalah C", "Tidak ada C yang D"):',
        visual: {
          kind: 'venn',
          title: 'Irisan Kuantor Universal + Partikular',
          mode: 'nested-overlap',
          sets: [
            { label: 'A (Analis)' },
            { label: 'B (Melek Statistik)' },
            { label: 'C (Pelatihan Makro, ≠ D)' },
          ],
          intersectionLabel: 'Sebagian A ∩ C (pasti ⊆ B dan pasti ∉ D)',
          conclusion:
            'Lingkaran A berada di dalam B, dan beririsan dengan C (yang bebas dari D). Titik irisan membuktikan: Sebagian A (dan sebagian B) berada di C dan bukan D.',
        },
      },
    ],
    keyPoints: [
      'Ingkaran "Semua A adalah B" adalah "Ada/Sebagian A bukan B" (BUKAN "Semua A bukan B").',
      'Ingkaran "Ada/Sebagian A adalah B" adalah "Semua A bukan B" (atau "Tidak ada A yang B").',
      'Penalaran Disjungtif: (P ∨ Q) dan ~P ⟹ Q. Jika kalimat berbunyi "A atau B" dan fakta memastikan "~A", maka B PASTI terjadi.',
      'Dalam soal berantai panjang, abaikan informasi tambahan yang tidak terhubung dengan premis utama.',
    ],
    formulasOrStrategies: [
      'Ubah kalimat verbal panjang menjadi simbol huruf tunggal (P → Q ∧ R) dalam 5 detik agar pola De Morgan atau Modus Tollens langsung terlihat tanpa bias bahasa.',
      'Untuk soal kuantor ("Semua... Sebagian... Tidak ada..."), gambar cepat 2–3 lingkaran Venn di kertas buram lalu uji setiap opsi: pilih hanya kesimpulan yang BENAR di seluruh gambar yang mungkin.',
      'Jika soal meminta "ingkaran/negasi" dari kalimat "Semua siswa wajib hadir jika pengumuman terbit", ubah dulu ke bentuk P → Q lalu negasikan menjadi P ∧ ~Q ("Pengumuman terbit dan ada siswa tidak hadir").',
    ],
    examples: [
      'Premis: Jika proyek rampung (P), bonus cair (Q) dan tim libur (R). Fakta: Tim tidak libur (~R). Karena ~R membuat (Q ∧ R) salah, maka menurut Modus Tollens: Proyek tidak rampung (~P).',
      'Premis: Semua pegawai wajib apel pagi. Sebagian pegawai tidak mengikuti apel pagi karena tugas luar. Kesimpulan sahih: Tidak mungkin premis salah; tunggu—jika Semua A wajib B namun Ada A tidak B, itu berarti pernyataan "Semua pegawai wajib apel" telah diingkari atau "Sebagian pegawai yang tugas luar tidak mengikuti apel" menjadi pengecualian.',
      'Premis valid: Semua dokter adalah sarjana. Sebagian dokter bekerja di daerah 3T. Tidak ada peneliti lepas di daerah 3T yang bekerja di puskesmas. Kesimpulan sahih: Sebagian sarjana bekerja di daerah 3T.',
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
        'Dari disjungsi (~Lancar ∨ Membengkak) dan fakta (~Membengkak), penalaran disjungtif memaksa ~Lancar benar. Dengan Modus Tollens berantai pada rantai Anggaran Disetujui → Proyek Dibangun → Akses Lancar, fakta ~Lancar menghasilkan kesimpulan sahih: Anggaran tidak disetujui.',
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
        conclusion:
          'Karena biaya tidak membengkak (~S), disjungsi (~R ∨ S) memastikan akses desa tidak lancar (~R), lalu Modus Tollens menyimpulkan anggaran tidak disetujui.',
      },
    },
    extraSampleQuestions: [
      {
        question:
          'Jika laporan audit selesai tepat waktu, maka evaluasi kinerja berjalan lancar dan tunjangan kinerja cair serentak. Pada kenyataannya, evaluasi kinerja tidak berjalan lancar atau tunjangan kinerja tidak cair serentak. Kesimpulan yang paling sahih adalah ....',
        options: [
          'A. Laporan audit selesai tepat waktu meskipun tunjangan tertunda',
          'B. Evaluasi kinerja berjalan lancar namun laporan audit terlambat',
          'C. Laporan audit tidak selesai tepat waktu',
          'D. Tunjangan kinerja tetap cair meskipun evaluasi kinerja gagal',
          'E. Evaluasi kinerja dan tunjangan keduanya pasti tidak berjalan',
        ],
        answerLabel: 'C. Laporan audit tidak selesai tepat waktu',
        correctIndex: 2,
        explanation:
          'Misalkan P = laporan audit selesai tepat waktu, Q = evaluasi lancar, dan R = tunjangan cair. Premis 1 berbunyi P → (Q ∧ R). Premis 2 berbunyi ~Q ∨ ~R, yang menurut Hukum De Morgan ekuivalen dengan ~(Q ∧ R). Dengan Modus Tollens pada P → (Q ∧ R) dan ~(Q ∧ R), disimpulkan ~P (laporan audit tidak selesai tepat waktu).',
        explanationVisual: {
          kind: 'logic-flow',
          title: 'Kombinasi Hukum De Morgan & Modus Tollens',
          steps: [
            { label: 'Audit Tepat Waktu (P)', sub: 'Sebab' },
            { label: 'Evaluasi Lancar ∧ Tunjangan Cair (Q ∧ R)', sub: 'Akibat majemuk' },
          ],
          contrapositive: [
            { label: '~Q ∨ ~R ≡ ~(Q ∧ R)', sub: 'Hukum De Morgan' },
            { label: 'Audit Tidak Tepat Waktu (~P)', sub: 'Modus Tollens (Kunci C)' },
          ],
          conclusion:
            'Kegagalan salah satu dari dua syarat konjungsi (~Q atau ~R) sudah cukup membuktikan syarat awal P tidak terpenuhi.',
        },
      },
      {
        question:
          'Semua analis kebijakan menguasai statistik dasar. Sebagian analis kebijakan mengikuti pelatihan ekonomi makro. Tidak ada peserta pelatihan ekonomi makro yang menolak penggunaan data terbuka. Simpulan yang PASTI benar adalah ....',
        options: [
          'A. Semua penguasa statistik dasar mengikuti pelatihan ekonomi makro',
          'B. Sebagian analis kebijakan menolak penggunaan data terbuka',
          'C. Sebagian penguasa statistik dasar tidak menolak penggunaan data terbuka',
          'D. Tidak ada analis kebijakan yang menolak penggunaan data terbuka',
          'E. Semua peserta pelatihan ekonomi makro adalah analis kebijakan',
        ],
        answerLabel: 'C. Sebagian penguasa statistik dasar tidak menolak penggunaan data terbuka',
        correctIndex: 2,
        explanation:
          'Karena semua analis kebijakan menguasai statistik dasar, dan sebagian analis kebijakan mengikuti pelatihan ekonomi makro, maka kelompok "sebagian analis" tersebut otomatis merupakan penguasa statistik dasar sekaligus peserta pelatihan ekonomi makro. Padahal tidak ada peserta pelatihan ekonomi makro yang menolak data terbuka, sehingga irisan itu pasti tidak menolak penggunaan data terbuka (Opsi C).',
        explanationVisual: {
          kind: 'venn',
          title: 'Pembuktian Irisan Tiga Himpunan (Kunci C)',
          mode: 'nested-overlap',
          sets: [
            { label: 'Analis Kebijakan' },
            { label: 'Menguasai Statistik Dasar' },
            { label: 'Pelatihan Makro (≠ Tolak Data)' },
          ],
          intersectionLabel: 'Sebagian Analis ∩ Pelatihan Makro',
          conclusion:
            'Kelompok irisan berada di dalam himpunan Penguasa Statistik Dasar sekaligus bebas dari penolak data terbuka.',
        },
      },
    ],
    referenceSource: 'Logika Deduktif Standar CAT BKN & Matematika Logika',
  },
  {
    id: 'tiu-analisis',
    category: 'TIU',
    subcategory: 'Analisis',
    group: 'Verbal',
    title: 'Penalaran Analitis (Urutan, Meja Bundar & Seleksi Tim)',
    estimatedMinutes: 16,
    summary:
      'Memecahkan teka-teki peringkat bertingkat, posisi duduk melingkar (meja bundar), penjadwalan antrean ruang/loket, dan seleksi tim bersyarat tingkat HOTS.',
    objectives: [
      'Memodelkan urutan linier dan pemblokiran posisi ([X–Y] berdampingan, jeda kursi, kiri/kanan) tanpa kebingungan arah.',
      'Menyelesaikan posisi meja bundar genap (6–8 kursi) dengan menentukan pasangan berhadapan serta syarat ketetanggaan.',
      'Menangani seleksi anggota tim bersyarat implikasi ("jika A maka B", "A ↛ B", "minimal k orang") dan membedakan kepastian vs kemungkinan.',
    ],
    concepts: [
      'Tiga Jenis Soal Analitis HOTS di CAT BKN: (1) Penentuan Peringkat/Antrean Linier (kiri-kanan atau tinggi-rendah); (2) Posisi Meja Bundar (simetri melingkar); (3) Seleksi & Penjadwalan Bersyarat (pembentukan panitia, shift kerja, kombinasi objek).',
      'Strategi Urutan Linier: Buat kotak bernomor 1 s.d. N. Isi terlebih dahulu syarat MUTLAK (misal "D di tengah", "A di ujung kiri"), kemudian petakan blok tokoh yang harus bersebelahan (sebagai 1 unit ikatan), baru cek syarat larangan ("X tidak boleh di sebelah Y").',
      'Strategi Meja Bundar N Kursi (Menghadap Pusat): Gunakan analogi arah jam (misal 6 kursi = jam 12, 2, 4, 6, 8, 10). Dua kursi saling berhadapan tepat berselisih N/2 langkah (12↔6, 2↔8, 4↔10). Jika dua tokoh simetris punya dua opsi pencerminan (sisi kanan vs sisi kiri), pastikan jawaban pertanyaan tetap sama di kedua pencerminan.',
      'Strategi Seleksi Bersyarat: Tulis seluruh kandidat lalu terjemahkan syarat ke notasi logika: "Jika P ikut maka Q gugur" (P ↛ Q); "T hanya ikut jika U ikut" (T → U dan kontraposisinya ~U → ~T); "R dan S tidak bisa terpisah" (R ↔ S).',
    ],
    conceptVisuals: [
      {
        caption:
          'Ilustrasi 1 — Pemetaan Slot Linier dengan Blok Bersebelahan & Larangan Posisi:',
        visual: {
          kind: 'order-slots',
          title: 'Contoh Penempatan 5 Loket (Kunci Mutlak Dulu, Baru Blok)',
          orientation: 'horizontal',
          slots: [
            { pos: 'Loket 1', label: 'Arsip' },
            { pos: 'Loket 2', label: 'Bea', highlight: true },
            { pos: 'Loket 3', label: 'Data' },
            { pos: 'Loket 4', label: 'Cukai' },
            { pos: 'Loket 5', label: 'Ekonomi' },
          ],
          constraints: [
            'Kunci mutlak: Data = Loket 3, Arsip = ujung (1/5)',
            'Blok wajib: [Cukai → Ekonomi] dan Cukai bernomor genap ⇒ Loket 4–5',
            'Tersisa Loket 1 untuk Arsip dan Loket 2 untuk Bea',
          ],
        },
      },
      {
        caption:
          'Ilustrasi 2 — Matriks Seleksi Tim Bersyarat (Eliminasi Kandidat dari Syarat Implikasi):',
        visual: {
          kind: 'selection-matrix',
          title: 'Seleksi 4 dari 6 Kandidat (Jika P & T Sudah Pasti Terpilih)',
          candidates: [
            { name: 'P', status: 'yes', reason: 'Syarat awal soal' },
            { name: 'Q', status: 'no', reason: 'Gugur karena P ikut (P ↛ Q)' },
            { name: 'R', status: 'no', reason: 'Bila R ikut, S wajib ikut (jadi 5 orang)' },
            { name: 'S', status: 'yes', reason: 'Mengisi kursi ke-4 yang tersisa' },
            { name: 'T', status: 'yes', reason: 'Syarat awal soal' },
            { name: 'U', status: 'yes', reason: 'Wajib ikut karena T ikut (T → U)' },
          ],
          rules: ['P ↛ Q (larangan bersama)', 'R → S (implikasi searah)', 'T → U (syarat ikut)'],
          conclusion:
            'Tim final yang memenuhi seluruh syarat adalah {P, S, T, U} berjumlah tepat 4 orang.',
        },
      },
    ],
    keyPoints: [
      'Gunakan simbol ringkas di kertas buram: X > Y (di atas/lebih tinggi), [X–Y] (berdampingan, urutan bebas), [X → Y] (Y tepat di kanan X), X ↔ Y (berhadapan di meja bundar), A ↛ B (tidak boleh bersamaan).',
      'Bedakan soal "PASTI benar" (harus berlaku pada SEMUA kemungkinan susunan valid) dengan soal "MUNGKIN benar" (cukup ada satu contoh susunan yang sah).',
      'Jika soal meja bundar tidak menetapkan kiri/kanan pada semua tokoh, cek apakah pencerminan mengubah jawaban yang ditanyakan.',
    ],
    formulasOrStrategies: [
      'Urutan Prioritas Mengisi Syarat: (1) Posisi absolut ("nomor 3", "paling ujung"); (2) Posisi relatif berpasangan ("tepat di antara", "tepat di kanan"); (3) Posisi negatif ("tidak bersebelahan dengan").',
      'Pada seleksi tim, hati-hati membedakan "R hanya ikut jika S ikut" (R → S, artinya S boleh masuk sendirian tanpa R!) dengan "R dan S harus selalu bersama" (R ↔ S).',
    ],
    examples: [
      'Urutan skor: A lebih tinggi dari B, C lebih rendah dari B, D di antara A dan B → urutan pasti dari tertinggi ke terendah adalah A > D > B > C.',
      'Meja bundar 6 kursi: A berhadapan dengan D (jam 12 & jam 6), B tepat di antara A dan E (membentuk blok A–B–E di jam 12–2–4), C tidak bersebelahan dengan D → C wajib di jam 10 (berhadapan dengan E di jam 4).',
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
        'Misalkan A di jam 12, maka D di jam 6. Karena B tepat di antara A dan E, urutan bersebelahan di satu sisi adalah A–B–E (misal jam 12, 2, 4). Tersisa kursi jam 8 dan 10 untuk C dan F. Karena C tidak bersebelahan dengan D (jam 6), C tidak bisa di jam 8, sehingga C wajib di jam 10 dan F di jam 8. Kursi yang berhadapan dengan C (jam 10) adalah jam 4, yaitu E (dan tetap E pada posisi pencerminannya).',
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
    extraSampleQuestions: [
      {
        question:
          'Dari enam kandidat (P, Q, R, S, T, U) akan dipilih tepat 4 anggota tim audit dengan ketentuan: (1) Jika P dipilih, Q tidak boleh dipilih; (2) R hanya dapat dipilih jika S juga dipilih; (3) Jika T dipilih, U wajib dipilih. Apabila P dan T dipastikan masuk ke dalam tim, siapakah dua anggota lain yang PASTI melengkapi tim tersebut?',
        options: [
          'A. Q dan U',
          'B. R dan S',
          'C. R dan U',
          'D. S dan U',
          'E. Q dan S',
        ],
        answerLabel: 'D. S dan U',
        correctIndex: 3,
        explanation:
          'Karena P masuk, aturan (1) menggugurkan Q. Karena T masuk, aturan (3) mewajibkan U masuk sehingga sementara sudah ada 3 anggota: {P, T, U}. Dari sisa kandidat {R, S}, tim tinggal membutuhkan 1 orang lagi. Jika R dimasukkan, aturan (2) memaksa S juga harus ikut sehingga anggota menjadi 5 orang (melebihi kuota 4). Karena itu R tidak bisa dipilih dan satu-satunya pelengkap sahih adalah S. Tim pasti terdiri atas {P, T, U, S}.',
        explanationVisual: {
          kind: 'selection-matrix',
          title: 'Pemetaan Syarat Seleksi Tim 4 Orang (Kunci D)',
          candidates: [
            { name: 'P', status: 'yes', reason: 'Ditetapkan masuk' },
            { name: 'Q', status: 'no', reason: 'Gugur oleh P (P ↛ Q)' },
            { name: 'R', status: 'no', reason: 'Jika masuk, S ikut (total > 4)' },
            { name: 'S', status: 'yes', reason: 'Mengisi kuota ke-4' },
            { name: 'T', status: 'yes', reason: 'Ditetapkan masuk' },
            { name: 'U', status: 'yes', reason: 'Wajib karena T ikut' },
          ],
          rules: ['Kuota tepat 4 orang', 'P ↛ Q', 'R → S', 'T → U'],
          conclusion: 'Dua anggota pelengkap yang pasti masuk bersama P dan T adalah S dan U.',
        },
      },
      {
        question:
          'Lima layanan publik (Arsip, Bea, Cukai, Data, dan Ekonomi) menempati Loket 1 hingga Loket 5 berjajar dari kiri ke kanan. Diketahui: (1) Data berada tepat di tengah (Loket 3); (2) Ekonomi berada tepat di sebelah kanan Cukai; (3) Cukai menempati loket bernomor genap; (4) Arsip menempati salah satu loket paling ujung; (5) Bea tidak bersebelahan dengan Ekonomi dan bukan di Loket 5. Layanan apakah yang berada di Loket 2?',
        options: [
          'A. Arsip',
          'B. Bea',
          'C. Cukai',
          'D. Data',
          'E. Ekonomi',
        ],
        answerLabel: 'B. Bea',
        correctIndex: 1,
        explanation:
          'Data berada di Loket 3, sehingga blok berpasangan [Cukai → Ekonomi] hanya bisa mengisi {1, 2} atau {4, 5}. Karena Cukai bernomor genap, Cukai tidak mungkin di Loket 1 (ganjil), maka blok [Cukai → Ekonomi] wajib mengisi Loket 4 (Cukai) dan Loket 5 (Ekonomi). Tersisa Loket 1 dan 2 untuk Arsip dan Bea. Karena Arsip berada di salah satu ujung, Arsip wajib di Loket 1, sehingga Loket 2 pasti ditempati Bea (memenuhi syarat tidak bersebelahan dengan Ekonomi).',
        explanationVisual: {
          kind: 'order-slots',
          title: 'Susunan Tunggal Loket 1–5 (Kunci B)',
          orientation: 'horizontal',
          slots: [
            { pos: 'Loket 1', label: 'Arsip' },
            { pos: 'Loket 2', label: 'Bea', highlight: true },
            { pos: 'Loket 3', label: 'Data' },
            { pos: 'Loket 4', label: 'Cukai' },
            { pos: 'Loket 5', label: 'Ekonomi' },
          ],
          constraints: [
            'Data = Loket 3',
            '[Cukai (genap) → Ekonomi] = Loket 4 & 5',
            'Arsip di ujung = Loket 1 ⇒ Bea = Loket 2',
          ],
        },
      },
    ],
    referenceSource: 'Modul Penalaran Analitis Kuantitatif-Verbal CAT BKN',
  },
  {
    id: 'tiu-pemahaman-bacaan',
    category: 'TIU',
    subcategory: 'Pemahaman Bacaan',
    group: 'Verbal',
    title: 'Pemahaman Bacaan, Ide Pokok & Inferensi Teks',
    estimatedMinutes: 14,
    summary:
      'Menentukan gagasan utama, simpulan tersirat yang sahih, sikap/nada penulis, makna istilah dalam konteks, serta pernyataan yang menguatkan atau melemahkan argumen bacaan.',
    objectives: [
      'Menemukan kalimat utama dan ide pokok paragraf deduktif, induktif, maupun campuran tanpa membaca berulang.',
      'Menarik inferensi logis berbasis teks sekaligus mendeteksi sikap penulis (optimistis, kritis-konstruktif, persuasif, skeptis, netral).',
      'Mengevaluasi opsi pengecoh yang menyisipkan asumsi luar, distorsi fakta, atau generalisasi berlebihan ("selalu", "seluruhnya", "hanya").',
    ],
    concepts: [
      'Empat Kompetensi Inti Pemahaman Bacaan CAT BKN: (1) Ide pokok/gagasan utama (payung makna seluruh kalimat penjelas, bukan rincian contoh); (2) Simpulan/inferensi paling tepat (pernyataan yang logis diturunkan dari gabungan informasi teks); (3) Pernyataan yang TIDAK sesuai atau paling melemahkan argumen penulis; (4) Makna kata/frasa dalam konteks dan sikap penulis terhadap isu.',
      'Hukum Kepatuhan Mutlak pada Teks: Anggap teks soal sebagai satu-satunya dunia kebenaran. Meskipun sebuah opsi benar secara faktual di berita nyata, opsi itu SALAH jika tidak didukung atau tidak dapat diturunkan dari paragraf soal.',
      'Membedakan Gagasan Utama vs Kalimat Penjelas: Jika kalimat kedua dan seterusnya berisi angka contoh, rincian dampak, atau kata "misalnya/oleh karena itu", kalimat pertama biasanya memuat ide pokok (deduktif). Jika kalimat awal menyajikan fakta-fakta terpisah lalu kalimat terakhir dimulai dengan "Dengan demikian," atau "Oleh sebab itu,", ide pokok terletak di akhir (induktif).',
      'Analisis Sikap/Nada Penulis: Perhatikan diksi penilaian dan konjungsi kontras. Jika penulis mengakui manfaat kebijakan sekaligus menyoroti celah perbaikan secara objektif ("Efisiensi naik, namun kesiapan SDM perlu dibenahi"), sikapnya adalah kritis-konstruktif—bukan menolak total maupun memuja tanpa catatan.',
    ],
    keyPoints: [
      'Waspadai kata ekstrem penanda opsi jebakan: "selalu", "semua", "seluruhnya", "mustahil", "hanya satu-satunya", "paling buruk", padahal teks menggunakan kata "sebagian", "cenderung", atau "berpotensi".',
      'Untuk soal "pernyataan yang paling melemahkan kekhawatiran/argumen penulis", temukan dulu hubungan sebab → akibat yang dikhawatirkan penulis, lalu cari opsi yang memutus sebab atau membuktikan risiko tersebut sudah tertangani.',
      'Untuk soal "makna istilah kontekstual", substitusikan opsi ke dalam kalimat aslinya lalu uji kelogisan maknanya.',
    ],
    formulasOrStrategies: [
      'Teknik Baca Terbalik 20 Detik: Baca PERTANYAAN lebih dulu selama 2–3 detik agar otak langsung mengincar target (apakah mencari ide pokok, pelemah argumen, atau fakta tersurat), baru pindai teks sambil menandai kata hubung kontras ("namun", "padahal", "meskipun", "sebaliknya").',
      'Eliminasi 3 Jebakan Klasik: (1) Terlalu sempit (hanya mengulang satu contoh kecil); (2) Terlalu luas (melebihi ruang lingkup subjek teks); (3) Memutarbalikkan sebab-akibat.',
    ],
    examples: [
      'Jika paragraf menyatakan "Digitalisasi layanan perizinan memangkas waktu tunggu hingga 40%, namun warga lansia di wilayah pinggiran kerap kesulitan akibat antarmuka yang rumit", maka simpulan sahihnya adalah percepatan digital tetap perlu disertai pendampingan/antarmuka ramah lansia—bukan menghentikan digitalisasi.',
      'Kata "portabilitas data" dalam kalimat "...tanpa klausul portabilitas data berisiko mengunci instansi pada satu vendor" bermakna kemudahan memindahkan arsip data antarpenyedia layanan tanpa hambatan format.',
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
        'Inti kekhawatiran penulis terletak pada risiko ketergantungan/terkunci (vendor lock-in) akibat ketiadaan portabilitas data saat kontrak berakhir. Opsi C langsung mematahkan kekhawatiran tersebut karena adanya standar format ekspor terbuka yang menjamin migrasi antarvendor berjalan lancar.',
    },
    extraSampleQuestions: [
      {
        question:
          'Cermati paragraf berikut: "Penambahan jalur bus listrik di koridor utama kota berhasil menurunkan waktu tempuh jam sibuk sebesar 18%. Meski demikian, survei penumpang menunjukkan separuh pengguna kendaraan pribadi masih enggan beralih karena jarak halte pengumpan dari kawasan permukiman rata-rata melampaui satu kilometer." Simpulan yang PALING TEPAT berdasarkan paragraf tersebut adalah ....',
        options: [
          'A. Bus listrik terbukti gagal mengurangi kemacetan lalu lintas di seluruh wilayah kota',
          'B. Seluruh warga kota memilih kendaraan pribadi karena tarif angkutan umum terlalu mahal',
          'C. Peningkatan minat pengguna kendaraan pribadi untuk beralih ke bus listrik sangat dipengaruhi keterjangkauan jarak halte pengumpan',
          'D. Waktu tempuh seluruh kendaraan pribadi otomatis membaik setelah koridor bus listrik dibangun',
          'E. Pengurangan jalur bus listrik diperlukan agar tidak mengganggu ruas jalan kendaraan pribadi',
        ],
        answerLabel:
          'C. Peningkatan minat pengguna kendaraan pribadi untuk beralih ke bus listrik sangat dipengaruhi keterjangkauan jarak halte pengumpan',
        correctIndex: 2,
        explanation:
          'Teks menyebutkan dua fakta utama: (1) waktu tempuh koridor utama sudah turun 18%, (2) separuh pengguna kendaraan pribadi tetap enggan beralih akibat jarak halte pengumpan > 1 km. Dengan demikian, hambatan utama peralihan moda adalah aksesibilitas/jarak halte pengumpan (Opsi C). Opsi A dan B bertentangan/berlebihan, D tidak dibahas untuk kendaraan pribadi, dan E justru kontradiktif.',
      },
      {
        question:
          'Bacalah teks singkat: "Penerapan tarif tunggal transportasi daring memang menawarkan kepastian harga di atas kertas. Akan tetapi, tanpa skema insentif bagi pengemudi di jam sepi dan wilayah pinggiran, kebijakan tersebut berpotensi menciptakan kelangkaan armada pada rute nonkomersial." Sikap penulis terhadap kebijakan tarif tunggal dalam kutipan tersebut adalah ....',
        options: [
          'A. Menolak secara mutlak karena menganggap seluruh regulasi tarif merugikan warga',
          'B. Mendukung penuh tanpa syarat demi menjaga kepastian pengeluaran penumpang',
          'C. Kritis-konstruktif dengan menyoroti perlunya insentif pelengkap untuk rute pinggiran dan jam sepi',
          'D. Apatis karena menilai permasalahan transportasi daring tidak mungkin diselesaikan aturan',
          'E. Pesimistis terhadap seluruh perkembangan teknologi transportasi di perkotaan',
        ],
        answerLabel:
          'C. Kritis-konstruktif dengan menyoroti perlunya insentif pelengkap untuk rute pinggiran dan jam sepi',
        correctIndex: 2,
        explanation:
          'Penulis membuka paragraf dengan mengakui sisi positif ("menawarkan kepastian harga"), lalu memberikan catatan perbaikan spesifik ("tanpa skema insentif..., berpotensi menciptakan kelangkaan..."). Pola pengakuan manfaat disertai peringatan risiko dan solusi komplementer mencerminkan sikap kritis-konstruktif (Opsi C).',
      },
    ],
    referenceSource: 'Pedoman Literasi Membaca & EYD V (Badan Bahasa)',
  },
  {
    id: 'tiu-argumen',
    category: 'TIU',
    subcategory: 'Memperkuat dan Memperlemah Argumen',
    group: 'Verbal',
    title: 'Memperkuat & Memperlemah Argumen serta Asumsi Kritis',
    estimatedMinutes: 16,
    summary:
      'Membedah anatomi argumen (premis, asumsi tersembunyi, dan simpulan klaim) untuk menentukan bukti empiris yang paling memperkuat, paling melemahkan, atau menjadi prasyarat mutlak berlakunya simpulan.',
    objectives: [
      'Memisahkan kalimat premis/fakta dari kalimat simpulan/klaim dalam satu paragraf argumentasi.',
      'Mengidentifikasi jembatan asumsi tersembunyi (hidden assumption) yang menghubungkan bukti dengan kesimpulan.',
      'Menilai secara objektif opsi yang memperkuat (menutup celah kausal/menyingkirkan faktor pengganggu) atau melemahkan (menunjukkan sebab alternatif, korelasi palsu, atau kondisi pembalik).',
    ],
    concepts: [
      'Anatomi Argumen CAT BKN: Setiap argumen terdiri atas tiga unsur: (1) Premis/Bukti (fakta yang diakui benar dalam soal); (2) Asumsi Tersembunyi (jembatan logika tak tertulis yang dianggap benar oleh penulis); dan (3) Klaim/Simpulan (pendapat atau rekomendasi akhir yang disimpulkan dari premis).',
      'Kunci Memperkuat Argumen (Strengthen): Jangan memilih opsi yang sekadar mengulang kata-kata premis atau terlalu lemah cakupannya. Bukti yang paling memperkuat argumen adalah fakta baru yang: (a) Menutup celah antara premis dan simpulan; (b) Menyingkirkan faktor pengganggu (confounding variable); atau (c) Membuktikan kelompok pembanding yang tidak menerima perlakuan memang tidak mengalami dampak serupa.',
      'Kunci Memperlemah Argumen (Weaken): Untuk meruntuhkan argumen, serang jembatan kausal antara premis dan simpulan—bukan memperdebatkan kebenaran data premisnya. Tiga teknik melemahkan paling ampuh: (a) Menunjukkan sebab alternatif lain yang sebenarnya memicu akibat tersebut; (b) Membuktikan hubungan sebab-akibat terbalik (reverse causality); atau (c) Menunjukkan bahwa pada kondisi pembanding tanpa kebijakan X, hasil serupa tetap terjadi.',
      'Mengidentifikasi Asumsi Tersembunyi (Assumption): Asumsi adalah premis tak tertulis yang WAJIB benar agar simpulan bertahan. Gunakan Tes Negasi: ingkarkan kandidat opsi—jika pengingkaran opsi tersebut langsung membuat simpulan runtuh berkeping-keping, maka itulah asumsi kuncinya.',
    ],
    conceptVisuals: [
      {
        caption: 'Struktur Serangan Logis: Peta Premis, Jembatan Asumsi, dan Titik Memperkuat vs Memperlemah:',
        visual: {
          kind: 'logic-flow',
          title: 'Anatomi Penguatan & Pelemahan Argumen Kausal',
          steps: [
            { label: 'Premis / Fakta', sub: 'Kebijakan X diterapkan di Kota A → Angka Y turun 30%' },
            { label: 'Jembatan Asumsi', sub: 'Tidak ada faktor lain yang menurunkan Y selain X' },
            { label: 'Klaim / Simpulan', sub: 'Jadi, Kebijakan X efektif menurunkan Y secara nasional' },
          ],
          contrapositive: [
            { label: 'Memperkuat (+)', sub: 'Di Kota B tanpa X (kondisi mirip), Y tetap naik' },
            { label: 'Memperlemah (−)', sub: 'Penurunan Y di Kota A dipicu proyek infrastruktur baru (faktor lain)' },
          ],
          conclusion:
            'Argumen terkuat selalu membandingkan dampak faktor utama vs variabel pembanding/pengganggu.',
        },
      },
    ],
    keyPoints: [
      'Bedakan opini luar lingkup (out of scope) dari opsi penguat/pelemah sejati: isu biaya, etika, atau topik baru yang tidak memengaruhi kebenaran klaim utama adalah pengecoh.',
      'Korelasi ≠ Kausalitas: dua kejadian yang berlangsung bersamaan belum tentu saling menyebabkan sebelum faktor ketiga disingkirkan.',
      'Pada soal "paling memperlemah", cari bukti bahwa akibat terjadi TANPA sebab yang diklaim, atau sebab terjadi TANPA menghasilkan akibat tersebut.',
    ],
    formulasOrStrategies: [
      'Langkah 1 (Tandai Simpulan): Cari kata penanda simpulan ("oleh karena itu", "artinya", "sehingga", "dapat disimpulkan bahwa").',
      'Langkah 2 (Rumuskan Celah Logika): Tanyakan "Dari premis ke simpulan, lompatan asumsi apa yang diambil penulis tanpa bukti?"',
      'Langkah 3 (Uji Dampak Opsi): Opsi tepat harus langsung menguatkan atau mematahkan lompatan asumsi tersebut, bukan sekadar relevan topiknya.',
    ],
    examples: [
      'Contoh Memperlemah: Klaim "Pembatasan ganjil-genap menurunkan kemacetan karena volume kendaraan pagi hari turun." Pelemah terkuat: "Pada bulan yang sama, kebijakan kerja dari rumah (WFH) diterapkan secara luas di sektor perkantoran." (Sebab alternatif).',
      'Contoh Memperkuat: Klaim "Suplemen Z meningkatkan daya ingat siswa." Penguat terkuat: "Siswa kelompok kontrol yang menerima plasebo dengan jadwal belajar identik tidak mengalami kenaikan skor memori." (Menyingkirkan faktor luar).',
    ],
    sampleQuestion: {
      question:
        'Pemerintah Kota M mencatat bahwa enam bulan setelah jalur khusus sepeda dibangun di sepanjang jalan protokol, volume emisi karbon di kawasan tersebut turun 18%. Kepala Dinas menyimpulkan bahwa peralihan warga ke sepeda adalah faktor utama penurunan emisi tersebut. Manakah pernyataan berikut yang PALING MEMPERLEMAH simpulan Kepala Dinas?',
      options: [
        'A. Biaya pembangunan jalur sepeda di Kota M lebih rendah dibandingkan pembangunan jembatan penyeberangan baru.',
        'B. Sebagian pengendara sepeda mengeluhkan kurangnya tempat parkir sepeda di area pusat perbelanjaan.',
        'C. Selama enam bulan tersebut, dua pembangkit listrik berbahan bakar batu bara di pinggiran Kota M resmi dipindahkan ke luar wilayah.',
        'D. Jalur khusus sepeda di Kota M telah sesuai dengan standar keselamatan lalu lintas yang berlaku.',
        'E. Jumlah toko penjual perlengkapan sepeda di Kota M meningkat dua kali lipat dalam setahun terakhir.',
      ],
      answerLabel:
        'C. Selama enam bulan tersebut, dua pembangkit listrik berbahan bakar batu bara di pinggiran Kota M resmi dipindahkan ke luar wilayah.',
      correctIndex: 2,
      explanation:
        'Klaim Kepala Dinas menyatakan peralihan warga ke sepeda sebagai faktor utama penurunan emisi 18%. Opsi C menghadirkan sebab alternatif lain yang sangat besar pengaruhnya pada periode yang persis sama (pemindahan dua pembangkit batu bara), sehingga meruntuhkan klaim bahwa jalur sepeda adalah penyebab utama. Opsi A, B, D, dan E tidak menyentuh penyebab penurunan emisi.',
      explanationVisual: {
        kind: 'logic-flow',
        title: 'Analisis Pelemahan Sebab Alternatif (Kunci C)',
        steps: [
          { label: 'Fakta', sub: 'Jalur sepeda dibangun → Emisi turun 18%' },
          { label: 'Klaim Dinas', sub: 'Penurunan 18% disebabkan utama oleh sepeda' },
        ],
        contrapositive: [
          { label: 'Fakta C (Sebab Alternatif)', sub: '2 PLTU batu bara dipindahkan pada periode sama' },
        ],
        conclusion: 'Karena ada penyumbang emisi masif yang keluar, peran utama jalur sepeda terbantahkan.',
      },
    },
    extraSampleQuestions: [
      {
        question:
          'Sebuah rumah sakit daerah mengganti sistem antrean manual dengan aplikasi pendaftaran daring dan menemukan bahwa rata-rata waktu tunggu pasien di lobi berkurang dari 75 menit menjadi 25 menit. Direktur menyimpulkan aplikasi daring membuat pelayanan medis dokter menjadi jauh lebih cepat. Manakah pernyataan yang PALING MEMPERKUAT efektivitas aplikasi tersebut terhadap penurunan waktu tunggu lobi?',
        options: [
          'A. Rumah sakit tidak menambah jumlah loket pendaftaran maupun jumlah dokter jaga selama periode penerapan aplikasi.',
          'B. Aplikasi pendaftaran daring mendapat ulasan bintang lima di toko aplikasi ponsel.',
          'C. Pasien yang datang tanpa ponsel pintar masih dibantu oleh petugas keamanan lobi.',
          'D. Biaya pemeliharaan server aplikasi pendaftaran tergolong sangat terjangkau.',
          'E. Beberapa rumah sakit swasta di kota lain juga sedang berencana membeli aplikasi serupa.',
        ],
        answerLabel:
          'A. Rumah sakit tidak menambah jumlah loket pendaftaran maupun jumlah dokter jaga selama periode penerapan aplikasi.',
        correctIndex: 0,
        explanation:
          'Opsi A menutup kemungkinan faktor pengganggu lain (seperti penambahan dokter atau loket fisik) yang dapat menurunkan waktu tunggu. Dengan membuktikan kapasitas layanan lain tetap konstan, penurunan waktu tunggu dari 75 menit menjadi 25 menit makin kuat terhubung langsung dengan aplikasi daring.',
      },
      {
        question:
          'Manajer toko buku menyatakan: "Penjualan buku fiksi tercetak turun 22% tahun ini. Hal ini membuktikan bahwa minat baca masyarakat terhadap karya fiksi sedang merosot tajam." Asumsi manakah yang HARUS BENAR agar kesimpulan manajer dapat dipertahankan?',
        options: [
          'A. Harga kertas cetak buku mengalami kenaikan akibat biaya impor bahan baku.',
          'B. Masyarakat tidak sekadar berpindah membaca karya fiksi melalui format buku elektronik (e-book) atau langganan digital.',
          'C. Toko buku pesaing juga menjual alat tulis kantor untuk menambah pemasukan.',
          'D. Jumlah penulis novel fiksi baru pada tahun ini lebih sedikit dibandingkan tahun lalu.',
          'E. Pembeli buku nonfiksi di toko tersebut sebagian besar adalah pelajar dan mahasiswa.',
        ],
        answerLabel:
          'B. Masyarakat tidak sekadar berpindah membaca karya fiksi melalui format buku elektronik (e-book) atau langganan digital.',
        correctIndex: 1,
        explanation:
          'Gunakan Tes Negasi: jika masyarakat sebenarnya berpindah membaca fiksi dalam format e-book atau platform digital (negasi opsi B), maka penurunan penjualan buku fiksi cetak sama sekali TIDAK membuktikan minat baca fiksi merosot—melainkan hanya perpindahan medium. Jadi asumsi B wajib benar agar argumen manajer bertahan.',
      },
    ],
    referenceSource: 'Modul Penalaran Kritis & Evaluasi Argumen CAT BKN',
  },
  {
    id: 'tiu-penalaran-induktif',
    category: 'TIU',
    subcategory: 'Penalaran Induktif',
    group: 'Verbal',
    title: 'Penalaran Induktif (Generalisasi, Analogi, & Kausalitas Empiris)',
    estimatedMinutes: 15,
    summary:
      'Menarik kesimpulan probabilistik yang paling didukung oleh serangkaian fakta empiris menggunakan generalisasi representatif, analogi fungsional, dan Metode Mill tanpa terjebak overgeneralisasi.',
    objectives: [
      'Membedakan karakter penalaran deduktif (kepastian mutlak dari aturan umum) dengan penalaran induktif (generalisasi probabilistik dari kasus khusus/observasi).',
      'Menguji keabsahan generalisasi dan analogi induktif berdasarkan kecukupan ukuran sampel dan keterwakilan sifat relevan.',
      'Menerapkan Metode Persamaan, Metode Perbedaan, dan Variasi Seiring untuk menyimpulkan hubungan kausal paling akurat.',
    ],
    concepts: [
      'Hakikat Penalaran Induktif: Penalaran induktif bergerak dari fakta-fakta khusus/empiris di lapangan menuju simpulan umum atau prediksi probabilistik. Berbeda dari silogisme deduktif yang harus 100% pasti mutlak, pada soal penalaran induktif Anda mencari simpulan yang PALING DIDUKUNG atau PALING WAJAR berdasarkan bukti yang tersedia.',
      'Tiga Pola Utama Penalaran Induktif di CAT BKN: (1) Generalisasi Induktif — mengamati sejumlah anggota sampel yang representatif lalu menyimpulkan kecenderungan populasinya; (2) Analogi Induktif — karena sistem A dan B memiliki kesamaan ciri-ciri relevan yang kuat, hasil/perilaku pada A diperkirakan terjadi pula pada B; (3) Kausalitas Induktif (Metode Mill) — mengidentifikasi faktor pembeda yang selalu hadir saat akibat muncul dan selalu hilang saat akibat lenyap.',
      'Metode Perbedaan & Variasi Seiring (Mill): Jika kasus 1 memiliki faktor (P, Q, R) dan memicu akibat Y, sedangkan kasus 2 memiliki faktor (P, Q, tanpa R) dan tidak memicu akibat Y, maka faktor R adalah kandidat terkuat penyebab Y. Sementara jika kenaikan intensitas R selalu diikuti kenaikan tingkat Y secara sebanding, berlaku variasi seiring.',
      'Jebakan Khas Penalaran Induktif: (a) Generalisasi Tergesa-gesa (hasty generalization) dari sampel sangat kecil atau bias seleksi; (b) Mengubah kata kunci probabilistik ("cenderung", "sebagian besar") menjadi mutlak absolut ("selalu", "seluruhnya tanpa kecuali"); (c) Analogi palsu yang menyamakan hal secara permukaan padahal mekanisme kausalnya berbeda.',
    ],
    conceptVisuals: [
      {
        caption: 'Perbandingan Penarikan Simpulan Induktif vs Jebakan Mutlak & Bias Sampel:',
        visual: {
          kind: 'logic-flow',
          title: 'Validasi Simpulan Induktif Berdasarkan Bukti Empiris',
          steps: [
            { label: 'Observasi Berulang', sub: 'Sampel acak 1.200 UMKM di 10 kota menunjukkan QRIS menaikkan omzet 18%' },
            { label: 'Filter Kualitas Bukti', sub: 'Sampel cukup besar + beragam daerah + tidak bias satu sektor' },
            { label: 'Simpulan Induktif Sahih', sub: 'Penggunaan QRIS cenderung berkontribusi positif terhadap omzet UMKM' },
          ],
          contrapositive: [
            { label: 'Jebakan Overclaim', sub: '"Semua UMKM di Indonesia pasti bangkrut jika tidak memakai QRIS"' },
          ],
          conclusion:
            'Induksi yang akurat selalu menjaga takaran kepastian ("cenderung/berpotensi"), bukan klaim mutlak.',
        },
      },
    ],
    keyPoints: [
      'Hindari opsi dengan kata absolut ("semua", "pasti", "tidak mungkin ada") ketika bukti soal hanya berupa survei atau pengamatan beberapa kasus.',
      'Kualitas generalisasi ditentukan oleh dua syarat: ukuran sampel memadai dan sampel dipilih secara representatif (tidak bias lokasi/kelompok).',
      'Dalam Metode Perbedaan Mill, cari tepat satu faktor yang berubah bersamaan dengan berubahnya hasil pengamatan.',
    ],
    formulasOrStrategies: [
      'Cek Takaran Bahasa: Cocokkan kekuatan kata simpulan ("sebagian besar", "cenderung", "berpotensi") dengan cakupan bukti di teks.',
      'Uji Bias Sampel: Tanyakan "Apakah sampel pengamatan sudah mewakili keseluruhan kelompok yang disimpulkan, atau hanya kelompok tertentu?"',
      'Bila data berbentuk beberapa percobaan berpasangan, tandai faktor yang tetap sama vs faktor yang berubah.',
    ],
    examples: [
      'Contoh Metode Perbedaan: Tanaman di Pot A (tanah subur + air cukup + pupuk X → tumbuh cepat) vs Pot B (tanah subur + air cukup + tanpa pupuk X → tumbuh lambat). Simpulan induktif: pupuk X berperan mempercepat pertumbuhan pada kondisi percobaan tersebut.',
      'Contoh Bias Sampel: Survei di loket bandara internasional menyimpulkan "90% warga Indonesia bepergian dengan pesawat minimal 3 kali setahun." Tidak sah secara induktif karena lokasi survei sudah menyaring hanya pengguna pesawat.',
    ],
    sampleQuestion: {
      question:
        'Peneliti pertanian mengamati empat petak sawah dengan jenis bibit dan curah hujan yang sama. Petak 1 dan 2 diberi pupuk organik cair serta panen rata-rata 7,4 ton/hektare. Petak 3 dan 4 tidak diberi pupuk organik cair dan hanya panen 5,1 ton/hektare. Berdasarkan prinsip penalaran induktif Metode Perbedaan, simpulan yang PALING DIDUKUNG oleh data tersebut adalah ...',
      options: [
        'A. Semua petani di seluruh provinsi wajib mengganti pupuk kimia dengan pupuk organik cair agar tidak gagal panen.',
        'B. Curah hujan merupakan satu-satunya faktor penentu tingginya hasil panen padi di keempat petak tersebut.',
        'C. Pemberian pupuk organik cair berkorelasi kuat dengan peningkatan hasil panen padi pada kondisi bibit dan curah hujan yang setara.',
        'D. Petak 3 dan 4 pasti mengalami serangan hama berat akibat tidak menggunakan pupuk organik cair.',
        'E. Penggunaan pupuk organik cair menjamin hasil panen di semua jenis tanah selalu melampaui 7,4 ton/hektare.',
      ],
      answerLabel:
        'C. Pemberian pupuk organik cair berkorelasi kuat dengan peningkatan hasil panen padi pada kondisi bibit dan curah hujan yang setara.',
      correctIndex: 2,
      explanation:
        'Keempat petak dikendalikan pada bibit dan curah hujan yang sama; satu-satunya pembeda yang muncul adalah pemberian pupuk organik cair yang diikuti selisih panen 7,4 vs 5,1 ton/hektare. Simpulan induktif yang tepat menjaga batasan cakupan kondisi ("pada kondisi bibit dan curah hujan yang setara") tanpa mengklaim secara mutlak ke seluruh jenis tanah atau mewajibkan kebijakan (A, D, E).',
      explanationVisual: {
        kind: 'selection-matrix',
        title: 'Aplikasi Metode Perbedaan Mill (Kunci C)',
        candidates: [
          { name: 'Petak 1 & 2 (+ Pupuk Organik)', status: 'yes', reason: 'Panen 7,4 ton/ha' },
          { name: 'Petak 3 & 4 (Tanpa Pupuk)', status: 'no', reason: 'Panen 5,1 ton/ha' },
        ],
        rules: [
          'Jenis bibit dan curah hujan dibuat identik pada keempat petak',
          'Hanya perlakuan pupuk organik cair yang membedakan kedua kelompok',
        ],
        conclusion: 'Perbedaan hasil panen secara induktif menunjuk pada kontribusi pupuk organik cair.',
      },
    },
    extraSampleQuestions: [
      {
        question:
          'Untuk mengetahui minat olahraga warga kota, panitia menyebarkan kuesioner hanya kepada 400 anggota yang keluar dari pusat kebugaran komersial di kawasan bisnis, lalu menyimpulkan bahwa 94% warga kota rutin berolahraga lima kali seminggu. Mengapa simpulan induktif panitia tersebut cacat secara metodologis?',
        options: [
          'A. Jumlah responden sebanyak 400 orang terlalu sedikit untuk dianalisis secara statistik.',
          'B. Sampel mengalami bias seleksi karena diambil secara eksklusif dari pengunjung pusat kebugaran yang memang aktif berolahraga.',
          'C. Olahraga lima kali seminggu dinilai terlalu berat bagi pekerja kantoran di kawasan bisnis.',
          'D. Kuesioner seharusnya hanya diisi oleh warga yang memiliki sertifikat pelatih olahraga.',
          'E. Pengambilan data dilakukan tanpa membandingkan harga keanggotaan antar pusat kebugaran.',
        ],
        answerLabel:
          'B. Sampel mengalami bias seleksi karena diambil secara eksklusif dari pengunjung pusat kebugaran yang memang aktif berolahraga.',
        correctIndex: 1,
        explanation:
          'Generalisasi induktif hanya sah jika sampel representatif terhadap populasi target ("warga kota"). Mengambil sampel hanya dari pengunjung pusat kebugaran jelas menyebabkan bias seleksi ekstrem sehingga persentase rutin berolahraga terdistorsi jauh lebih tinggi daripada kondisi populasi umum.',
      },
      {
        question:
          'Data lima kota metropolitan menunjukkan bahwa setiap kenaikan cakupan angkutan umum massal sebesar 10% diikuti penurunan rata-rata waktu tempuh komuter sebesar 8% hingga 11%. Kota S memiliki struktur jaringan jalan dan kepadatan komuter serupa dengan kelima kota tersebut dan baru saja memperluas cakupan bus rapid transit sebesar 20%. Prediksi induktif yang PALING WAJAR untuk Kota S adalah ...',
        options: [
          'A. Kemacetan di Kota S akan lenyap seratus persen dalam waktu kurang dari satu bulan.',
          'B. Seluruh pemilik kendaraan pribadi di Kota S pasti menjual mobil mereka karena tarif bus lebih murah.',
          'C. Rata-rata waktu tempuh komuter di Kota S berpotensi menurun secara signifikan seiring perluasan layanan angkutan massal tersebut.',
          'D. Kota S tidak perlu lagi membangun trotoar bagi pejalan kaki karena semua warga naik bus.',
          'E. Tingkat polusi udara di Kota S akan meningkat akibat bertambahnya jumlah armada bus.',
        ],
        answerLabel:
          'C. Rata-rata waktu tempuh komuter di Kota S berpotensi menurun secara signifikan seiring perluasan layanan angkutan massal tersebut.',
        correctIndex: 2,
        explanation:
          'Analogi induktif dan variasi seiring dari 5 kota dengan karakteristik struktur lalu lintas serupa mendukung prediksi probabilistik bahwa perluasan cakupan angkutan massal di Kota S berpotensi menurunkan waktu tempuh komuter secara berarti (Opsi C). Opsi A dan B mengandung klaim absolut yang melampaui bukti.',
      },
    ],
    referenceSource: 'Logika Ilmiah, Metode Mill, & Penalaran Induktif CAT BKN',
  },

  // NUMERIK
  {
    id: 'tiu-aritmetika',
    category: 'TIU',
    subcategory: 'Aritmetika',
    group: 'Numerik',
    title: 'Aritmetika, Bentuk Akar (Surds) & Operasi Cepat',
    estimatedMinutes: 17,
    summary:
      'Menguasai penuh operasi bentuk akar (penyederhanaan, desimal dalam akar, akar bersarang, rasionalisasi konjugat, deret teleskopik akar, akar tak hingga), eksponen, identitas aljabar cepat, dan trik angka satuan/sisa bagi.',
    objectives: [
      'Menyederhanakan penjumlahan/pengurangan bentuk akar tak sejenis, akar bilangan desimal, dan kombinasi pecahan akar.',
      'Menyelesaikan bentuk akar bersarang √((a+b) ± 2√ab), rasionalisasi sekawan ganda, deret teleskopik akar, dan persamaan akar bertumpuk tak hingga.',
      'Menerapkan identitas aljabar selisih kuadrat, kubik, sifat distributif, dan trik pangkat besar tanpa kalkulator.',
    ],
    concepts: [
      'Dasar Bentuk Akar & Desimal: Pecah bilangan di dalam akar menjadi perkalian kuadrat sempurna terbesar: √75 = √(25×3) = 5√3. Untuk bilangan desimal, setiap 2 angka di belakang koma di dalam √ keluar menjadi 1 angka di belakang koma: √0,0064 = 0,08 dan √0,0144 = 0,12 (waspada: √0,4 ≠ 0,2 melainkan 2/√10). Untuk akar pangkat tiga ∛0,000027 = 0,03 (setiap 3 digit koma menjadi 1 digit).',
      'Akar Bersarang (Nested Radical): Bentuk √((a + b) ± 2√(a·b)) = √a ± √b dengan syarat a > b pada tanda kurang. Jika koefisien di depan akar bukan angka 2, WAJIB paksa menjadi angka 2 lebih dulu dengan memasukkan sisanya ke dalam akar (ingat k = √k²): contoh 8√3 = 2·4√3 = 2√(16×3) = 2√48.',
      'Rasionalisasi Penyebut Sekawan & Pasangan Resiprok: Untuk pecahan k/(√a − √b), kalikan pembilang dan penyebut dengan sekawan (√a + √b) sehingga penyebut menjadi (a − b). Khusus jika x = (√a − √b)/(√a + √b) dan y = (√a + √b)/(√a − √b), perhatikan bahwa x·y = 1, sehingga x² + y² = (x + y)² − 2 dan x² + y² + xy = (x + y)² − 1.',
      'Deret Teleskopik Bentuk Akar: Bentuk 1/(√n + √(n+1)) jika dirasionalkan menjadi (√(n+1) − √n) / ((n+1) − n) = √(n+1) − √n. Ketika dijumlahkan berurutan dari suku awal sampai akhir, suku-suku tengah otomatis saling meniadakan (teleskopik) dan hanya menyisakan √akhir − √awal.',
      'Bentuk Akar Bersusun Tak Hingga: Jika √(x + √(x + √(x + ...))) = k (atau x berupa angka tetap seperti √(12 + √(12 + ...))), kuadratkan kedua sisi menjadi x + k = k², atau untuk angka N yang bisa difaktorkan berurutan n(n+1): tanda (+) menghasilkan faktor lebih besar (n+1), sedangkan tanda (−) menghasilkan faktor lebih kecil (n).',
    ],
    keyPoints: [
      'Identitas Aljabar Wajib Hafal: a² − b² = (a+b)(a−b); (a+b)² − (a−b)² = 4ab; a³ + b³ = (a+b)(a² − ab + b²); a³ − b³ = (a−b)(a² + ab + b²).',
      'Rumus cepat x + 1/x = k ⟹ x² + 1/x² = k² − 2 dan x³ + 1/x³ = k³ − 3k.',
      'Sifat Eksponen: a^(m/n) = (ⁿ√a)^m dan a^(−p) = 1/a^p. Selalu samakan bilangan pokok terkecil (2, 3, 5) pada soal persamaan pangkat.',
      'Siklus Digit Satuan Pangkat: pangkat kelipatan 4 mengulang angka satuan (cukup bagi pangkat dengan 4; jika bersisa 0 gunakan pangkat 4).',
    ],
    formulasOrStrategies: [
      'Langkah Baku Akar Bersarang √(M ± K√N): (1) Ubah K√N menjadi 2√P dengan memindahkan K/2 masuk ke dalam akar; (2) Cari dua bilangan a > b yang memenuhi a + b = M dan a × b = P; (3) Hasil langsung = √a ± √b.',
      'Trik Penjumlahan Desimal Berpola (Distributif): Jika melihat angka kembar seperti 37,5 × 4,8 + 37,5 × 5,2, JANGAN dikali satu per satu! Faktorkan 37,5 × (4,8 + 5,2) = 37,5 × 10 = 375.',
      'Trik Selisih Kuadrat di Bawah Akar: √(65² − 56²) = √((65+56)(65−56)) = √(121 × 9) = 11 × 3 = 33 dalam 3 detik.',
    ],
    examples: [
      'Penjumlahan akar tak sejenis + desimal: √75 + √48 − √0,0009 × 100 = 5√3 + 4√3 − 0,03×100 = 9√3 − 3.',
      'Akar bersarang koefisien ganjil: √(7 + √40) = √(7 + 2√10) = √5 + √2 (karena 5 + 2 = 7 dan 5 × 2 = 10).',
      'Akar tak hingga: √(30 + √(30 + √(30 + ...))) = 6 karena 30 = 5 × 6 dan tandanya penjumlahan (+). Jika tandanya minus (−), hasilnya 5.',
      'Identitas kubik cepat: (27³ − 17³) / (27² + 27×17 + 17²) = 27 − 17 = 10.',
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
        'Perhatikan x·y = 1. Rasionalkan masing-masing dengan sekawannya: x = (√5 − √3)² / (5 − 3) = (8 − 2√15)/2 = 4 − √15, dan y = 4 + √15. Jumlahkan sehingga akar saling hapus: x + y = 8. Karena x² + y² + xy = (x + y)² − xy, maka nilainya = 8² − 1 = 63.',
    },
    extraSampleQuestions: [
      {
        question:
          'Nilai dari √(19 − 8√3) + √(28 + 10√3) adalah ....',
        options: [
          'A. 7',
          'B. 8',
          'C. 9',
          'D. 9 + 2√3',
          'E. 10 − √3',
        ],
        answerLabel: 'C. 9',
        correctIndex: 2,
        explanation:
          'Ubah dulu koefisien di depan √3 menjadi angka 2: pada suku pertama 8√3 = 2·4√3 = 2√(16×3) = 2√48. Cari dua bilangan yang jumlahnya 19 dan hasil kalinya 48, yaitu 16 dan 3, sehingga √(19 − 2√48) = √16 − √3 = 4 − √3. Pada suku kedua 10√3 = 2·5√3 = 2√(25×3) = 2√75. Cari dua bilangan yang jumlahnya 28 dan hasil kalinya 75, yaitu 25 dan 3, sehingga √(28 + 2√75) = √25 + √3 = 5 + √3. Jumlah keduanya = (4 − √3) + (5 + √3) = 9.',
      },
      {
        question:
          'Jika S = 1/(√4 + √5) + 1/(√5 + √6) + 1/(√6 + √7) + ... + 1/(√35 + √36), maka nilai S adalah ....',
        options: [
          'A. 2',
          'B. 3',
          'C. 4',
          'D. 5',
          'E. 6',
        ],
        answerLabel: 'C. 4',
        correctIndex: 2,
        explanation:
          'Rasionalkan tiap suku umum 1/(√k + √(k+1)) dengan mengali sekawan (√(k+1) − √k), sehingga diperoleh √(k+1) − √k (karena penyebutnya (k+1) − k = 1). Maka S = (√5 − √4) + (√6 − √5) + (√7 − √6) + ... + (√36 − √35). Semua suku tengah saling meniadakan (teleskopik), menyisakan √36 − √4 = 6 − 2 = 4.',
      },
    ],
    referenceSource: 'Aljabar Elementer, Bentuk Akar (Surds), & Bank Soal TIU BKN',
  },
  {
    id: 'tiu-deret-angka',
    category: 'TIU',
    subcategory: 'Deret Angka',
    group: 'Numerik',
    title: 'Deret Angka, Huruf & Pola Bilangan Bertingkat',
    estimatedMinutes: 15,
    summary:
      'Mengenali pola deret bertingkat 2–3, deret 2 dan 3 larik, Fibonacci/Tribonacci, deret prima/kuadrat/kubik, deret pecahan tak sejenis, serta deret huruf dan kombinasi huruf-angka dengan konversi modulo 26.',
    objectives: [
      'Mendeteksi pola deret bertingkat dua/tiga serta operasi ganda bergantian (×n + m).',
      'Memisahkan deret 2 larik dan 3 larik secara cepat saat barisan terlihat naik-turun atau meloncat.',
      'Menyelesaikan deret huruf, kombinasi huruf-angka modulo 26 (berputar melewati Z ke A), dan deret pecahan.',
    ],
    concepts: [
      'Peta 6 Keluarga Pola Deret CAT BKN: (1) Bertingkat (selisih tingkat 1 belum tetap, cek selisih tingkat 2 dan 3); (2) Multilarik (2 larik untuk ≥7 suku, 3 larik untuk ≥9 suku yang naik-turun); (3) Operasi Campuran (×2 + 1, ×2 − 1, dst.); (4) Bilangan Khusus (Fibonacci, Tribonacci, Prima, Kuadrat, Kubik); (5) Pecahan (pisahkan pola pembilang & penyebut); (6) Huruf-Angka (konversi A=1..Z=26).',
      'Aturan Emas Deret Pecahan: JANGAN langsung menyederhanakan pecahan! Misalnya 1/2, 3/5, 6/9, 10/14 terlihat acak jika 6/9 disederhanakan menjadi 2/3. Biarkan apa adanya agar pola pembilang (+2,+3,+4) dan penyebut (+3,+4,+5) terlihat seketika.',
      'Aturan Modulo 26 pada Deret Huruf: Hafalkan patokan posisi huruf kelipatan 5: E=5, J=10, O=15, T=20, Y=25. Apabila penjumlahan melewati 26 (Z), kurangi 26 untuk kembali ke awal abjad (misal W=23 ditambah +6 menjadi 29 ≡ 29 − 26 = 3 = C). Sebaliknya jika hasil pengurangan ≤ 0, tambahkan 26.',
      'Kapan Cek Larik Terpisah? Jika suku-suku berdekatan tidak membentuk selisih halus (naik lalu turun drastis, atau ada dua titik tanya berurutan di ujung), langsung uji lompat-1 (indeks ganjil vs genap) atau lompat-2 (3 larik: posisi 1-4-7, 2-5-8, 3-6-9).',
    ],
    conceptVisuals: [
      {
        caption:
          'Ilustrasi 1 — Deret Bertingkat Dua/Tiga (Lapisan Atas = Selisih Tingkat 1, Lapisan Bawah = Selisih Tingkat 2):',
        visual: {
          kind: 'series-arcs',
          title: 'Contoh Deret Bertingkat: 3, 7, 15, 29, 51, 83, 127',
          mode: 'single',
          terms: ['3', '7', '15', '29', '51', '83', '127'],
          answerIndices: [6],
          arcs: [
            { from: 0, to: 1, label: '+4', lane: 'top' },
            { from: 1, to: 2, label: '+8', lane: 'top' },
            { from: 2, to: 3, label: '+14', lane: 'top' },
            { from: 3, to: 4, label: '+22', lane: 'top' },
            { from: 4, to: 5, label: '+32', lane: 'top' },
            { from: 5, to: 6, label: '+44', lane: 'top' },
          ],
          secondTier: [
            { from: 0, to: 1, label: 'Δ2: +4' },
            { from: 1, to: 2, label: '+6' },
            { from: 2, to: 3, label: '+8' },
            { from: 3, to: 4, label: '+10' },
            { from: 4, to: 5, label: '+12' },
          ],
          note: 'Lapisan selisih pertama (+4, +8, +14, +22, +32) membentuk selisih tingkat kedua (+4, +6, +8, +10) yang selalu bertambah +2 sehingga berikutnya +12 → +44 → 127.',
        },
      },
      {
        caption:
          'Ilustrasi 2 — Deret Kombinasi Huruf & Angka Dua Larik (Modulo 26 saat Melewati Huruf Z):',
        visual: {
          kind: 'series-arcs',
          title: 'Larik Huruf (+6, Modulo 26) & Larik Angka (Bertingkat +2)',
          mode: 'interleaved',
          terms: ['E₅', '2', 'K₁₁', '6', 'Q₁₇', '12', 'W₂₃', '20', 'C₃', '30'],
          answerIndices: [8, 9],
          arcs: [
            { from: 0, to: 2, label: '+6', lane: 'top' },
            { from: 2, to: 4, label: '+6', lane: 'top' },
            { from: 4, to: 6, label: '+6', lane: 'top' },
            { from: 6, to: 8, label: '+6 (mod 26)', lane: 'top' },
            { from: 1, to: 3, label: '+4', lane: 'bottom' },
            { from: 3, to: 5, label: '+6', lane: 'bottom' },
            { from: 5, to: 7, label: '+8', lane: 'bottom' },
            { from: 7, to: 9, label: '+10', lane: 'bottom' },
          ],
          note: 'Pada larik huruf: W(23) + 6 = 29; karena melewati Z(26), kurangi 26 menjadi 3 = C. Larik angka bertambah +4, +6, +8, lalu +10 → 30.',
        },
      },
    ],
    keyPoints: [
      'Bedakan selisih bilangan ganjil (+3, +5, +7, +9, +11) dengan selisih bilangan prima (+2, +3, +5, +7, +11, +13). Kesalahan di suku ke-5 sering terjadi antara +9 vs +11!',
      'Waspadai selisih kuadrat sempurna (+1, +4, +9, +16, +25) atau kubik (1, 8, 27, 64, 125).',
      'Untuk pola lonjakan besar (misal 4 → 10 → 28 → 82), langsung uji pola perkalian berdekatan (×3 − 2).',
    ],
    formulasOrStrategies: [
      'Patokan Huruf Kelipatan 5 (EJOTY): E=5, J=10, O=15, T=20, Y=25 agar konversi huruf ↔ angka memakan waktu di bawah 1 detik per huruf.',
      'Jika ada dua tanda tanya di akhir, langsung uji pemisahan 2 larik terlebih dahulu sebelum mencoba pola berdekatan.',
    ],
    examples: [
      'Tribonacci: 1, 1, 2, 4, 7, 13, 24, ... → suku berikutnya = 7 + 13 + 24 = 44.',
      'Deret 3 larik: 5, 20, 100, 8, 18, 90, 11, 16, 80 → larik 1 (+3) = 14; larik 2 (−2) = 14; larik 3 (−10) = 70.',
      'Operasi bergantian: 3, 7, 13, 27, 53, 107 → (×2 + 1), (×2 − 1), (×2 + 1), (×2 − 1), (×2 + 1), berikutnya ×2 − 1 = 213.',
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
        note: 'Larik atas (posisi ganjil) menggeser huruf +3 pada abjad (J=10 → 13=M), sedangkan larik bawah menambah bilangan ganjil berurutan (+3, +5, +7, +9).',
      },
    },
    extraSampleQuestions: [
      {
        question:
          'Tentukan angka pelengkap pada deret bertingkat berikut: 3, 7, 15, 29, 51, 83, ...',
        options: [
          'A. 119',
          'B. 123',
          'C. 127',
          'D. 131',
          'E. 135',
        ],
        answerLabel: 'C. 127',
        correctIndex: 2,
        explanation:
          'Hitung selisih tingkat pertama: 7−3 = +4, 15−7 = +8, 29−15 = +14, 51−29 = +22, 83−51 = +32. Selisih tingkat kedua: +4, +6, +8, +10 (selalu +2). Maka selisih tingkat kedua berikutnya = +12, sehingga selisih tingkat pertama = 32 + 12 = +44, dan suku berikutnya = 83 + 44 = 127.',
        explanationVisual: {
          kind: 'series-arcs',
          title: 'Analisis Deret Bertingkat Tiga (Kunci C)',
          mode: 'single',
          terms: ['3', '7', '15', '29', '51', '83', '127'],
          answerIndices: [6],
          arcs: [
            { from: 0, to: 1, label: '+4', lane: 'top' },
            { from: 1, to: 2, label: '+8', lane: 'top' },
            { from: 2, to: 3, label: '+14', lane: 'top' },
            { from: 3, to: 4, label: '+22', lane: 'top' },
            { from: 4, to: 5, label: '+32', lane: 'top' },
            { from: 5, to: 6, label: '+44', lane: 'top' },
          ],
          secondTier: [
            { from: 0, to: 1, label: 'Δ2:+4' },
            { from: 1, to: 2, label: '+6' },
            { from: 2, to: 3, label: '+8' },
            { from: 3, to: 4, label: '+10' },
            { from: 4, to: 5, label: '+12' },
          ],
          note: 'Setiap langkah tingkat kedua naik +2 konstan (+4, +6, +8, +10, +12).',
        },
      },
      {
        question:
          'Lanjutkan deret huruf-angka berikut: E, 2, K, 6, Q, 12, W, 20, ..., ...',
        options: [
          'A. B, 28',
          'B. C, 28',
          'C. C, 30',
          'D. D, 30',
          'E. C, 32',
        ],
        answerLabel: 'C. C, 30',
        correctIndex: 2,
        explanation:
          'Larik huruf (posisi ganjil): E(5), K(11), Q(17), W(23) selalu bertambah +6. Setelah W(23), 23 + 6 = 29; karena melebihi Z(26), lakukan modulo 26: 29 − 26 = 3 = C. Larik angka (posisi genap): 2, 6, 12, 20 berselisih +4, +6, +8, sehingga langkah berikutnya +10 menjadi 20 + 10 = 30. Jadi pelengkapnya adalah C, 30.',
        explanationVisual: {
          kind: 'series-arcs',
          title: 'Deret Kombinasi dengan Putaran Abjad Modulo 26 (Kunci C)',
          mode: 'interleaved',
          terms: ['E₅', '2', 'K₁₁', '6', 'Q₁₇', '12', 'W₂₃', '20', 'C₃', '30'],
          answerIndices: [8, 9],
          arcs: [
            { from: 0, to: 2, label: '+6', lane: 'top' },
            { from: 2, to: 4, label: '+6', lane: 'top' },
            { from: 4, to: 6, label: '+6', lane: 'top' },
            { from: 6, to: 8, label: '+6→29≡3', lane: 'top' },
            { from: 1, to: 3, label: '+4', lane: 'bottom' },
            { from: 3, to: 5, label: '+6', lane: 'bottom' },
            { from: 5, to: 7, label: '+8', lane: 'bottom' },
            { from: 7, to: 9, label: '+10', lane: 'bottom' },
          ],
          note: 'Setelah W(23), posisi ke-29 berputar kembali ke C(3).',
        },
      },
    ],
    referenceSource: 'Barisan, Deret Bilangan, & Pola Huruf-Angka CAT BKN',
  },
  {
    id: 'tiu-perbandingan',
    category: 'TIU',
    subcategory: 'Perbandingan',
    group: 'Numerik',
    title: 'Perbandingan Senilai, Berbalik Nilai & Laju Kerja',
    estimatedMinutes: 15,
    summary:
      'Menguasai perbandingan senilai dan berbalik nilai, laju kerja gabungan beberapa pekerja/pipa pengisi-penguras, kasus proyek terhenti dengan pengurangan pekerja, transfer rasio, kadar campuran, serta skala luas peta.',
    objectives: [
      'Membedakan kasus senilai vs berbalik nilai dalam konteks multi-variabel (pekerja, jam/hari, unit hasil).',
      'Menghitung waktu penyelesaian bersama untuk 2–3 pekerja, pipa pengisi + penguras, serta kerja bergantian.',
      'Menangani variasi proyek terhenti disertai pekerja sakit/berhenti, kadar campuran larutan, dan konversi luas berskala kuadrat.',
    ],
    concepts: [
      'Senilai vs Berbalik Nilai & Perbandingan Majemuk: Rumus terpadu untuk semua kasus pekerja-waktu-hasil adalah (P₁ × W₁ × J₁) / H₁ = (P₂ × W₂ × J₂) / H₂, di mana P = jumlah pekerja/mesin, W = jumlah hari, J = jam kerja per hari, dan H = unit hasil kerja. Jika hasil H sama, rumus otomatis menciut menjadi perbandingan berbalik nilai P₁·W₁ = P₂·W₂.',
      'Laju Kerja Gabungan (Pipa & Pekerja): Jangan pernah merata-ratakan waktu! Jumlahkan kecepatannya (laju bagian per satuan waktu): 1/T_total = 1/t₁ + 1/t₂ − 1/t_penguras. Jika mereka bekerja bersama selama k hari lalu hanya B yang melanjutkan sisa pekerjaan, kurangkan dulu porsi selesai = k × (1/t₁ + 1/t₂), lalu sisa pekerjaan dibagi laju B (1/t₂).',
      'Proyek Terhenti & Pengurangan Pekerja: Hitung Sisa Beban = pekerja awal × sisa hari rencana saat mulai ada gangguan. Hitung Sisa Hari Efektif = sisa hari rencana − lama libur/terhenti. Total pekerja dibutuhkan = Sisa Beban / Sisa Hari Efektif. Penting: jika ada pekerja sakit/berhenti, kurangi pekerja aktif lebih dulu sebelum menghitung TAMBAHAN pekerja baru!',
      'Skala Luas Peta (Jebakan Kuadrat!) & Campuran Larutan: Skala 1 : S berlaku untuk panjang satu dimensi; untuk LUAS peta, faktor pengalinya adalah S² (karena panjang × lebar sama-sama dikali S). Pada campuran larutan, total zat murni = V₁×%₁ + V₂×%₂; jika ditambah air murni, massa zat terlarutnya TETAP (0%).',
    ],
    conceptVisuals: [
      {
        caption:
          'Ilustrasi — Jebakan Dimensi Dua pada Skala Peta (Panjang × S, Lebar × S ⇒ Luas × S²):',
        visual: {
          kind: 'geometry',
          title: 'Konversi Luas Peta Skala 1 : 500 ke Meter Persegi',
          shape: 'rect',
          labels: {
            top: 'p_peta = 8 cm → 8 × 500 cm = 40 m',
            right: 'l_peta = 6 cm → 30 m',
            center: 'Luas = 40 m × 30 m = 1.200 m²',
            bottom: 'Atau: 48 cm² × 500² = 12.000.000 cm² ÷ 10.000 = 1.200 m²',
          },
          formula: '1 m² = 10.000 cm² (bukan 100!). Jadi kalikan skala masing-masing sisi atau pakai S² lalu bagi 10.000.',
        },
      },
    ],
    keyPoints: [
      'Transfer Antar Rasio: Bila A memberi sejumlah uang kepada B sehingga rasio berubah, TOTAL uang A + B sebelum dan sesudah transfer selalu TETAP—samakan jumlah rasio awal dan akhir lewat KPK!',
      'Pada kasus proyek terhenti tanpa pengurangan pekerja, tambahan pekerja juga bisa dihitung cepat: Tambahan = (Pekerja Awal × Hari Terhenti) / Sisa Hari Efektif.',
      'Ingat konversi wajib: 1 m² = 10.000 cm², 1 hektare = 10.000 m², 1 liter = 1.000 cm³.',
    ],
    formulasOrStrategies: [
      'Rumus Cepat Gabungan 2 Pekerja/Pipa: T = (t₁ × t₂) / (t₁ + t₂). Untuk 1 pengisi (t₁) + 1 penguras (t₂): T = (t₁ × t₂) / (t₂ − t₁).',
      'Rumus Cepat Tambahan Pekerja (bila sebagian pekerja sakit k orang): Tambahan = (P_awal × Sisa_Hari_Rencana / Sisa_Hari_Efektif) − (P_awal − k).',
    ],
    examples: [
      'A selesai 12 hari, B selesai 18 hari → bersama = (12×18)/(12+18) = 216/30 = 7,2 hari.',
      '40 liter larutan garam 25% (= 10 L garam murni) diencerkan menjadi 20%: volume akhir = 10 / 0,20 = 50 L → tambahkan 50 − 40 = 10 liter air.',
      'Rasio uang Ali : Budi = 3 : 5 (total 8 bagian). Jika Budi memberi Rp50.000 ke Ali rasionya menjadi 5 : 3 (total 8 bagian). Selisih Ali = 5 − 3 = 2 bagian = Rp50.000 → 1 bagian = Rp25.000 → total uang = 8 × 25.000 = Rp200.000.',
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
    extraSampleQuestions: [
      {
        question:
          'Sebuah tangki air dapat diisi penuh oleh Pipa A dalam waktu 12 menit atau Pipa B dalam waktu 15 menit. Sementara itu, Pipa pembuangan C di dasar tangki dapat mengosongkan tangki penuh dalam waktu 20 menit. Jika ketiga pipa dibuka bersamaan sejak tangki kosong, berapa menit waktu hingga tangki terisi penuh?',
        options: [
          'A. 8 menit',
          'B. 9 menit',
          'C. 10 menit',
          'D. 12 menit',
          'E. 15 menit',
        ],
        answerLabel: 'C. 10 menit',
        correctIndex: 2,
        explanation:
          'Jumlahkan laju pengisian dan kurangkan laju pembuangan per menit: Laju total = 1/12 + 1/15 − 1/20. Dengan KPK penyebut 60, diperoleh (5 + 4 − 3) / 60 = 6/60 = 1/10 bagian per menit. Artinya tangki akan terisi penuh dalam 10 menit.',
      },
      {
        question:
          'Sebidang lahan berbentuk persegi panjang digambar pada peta berskala 1 : 500 dengan ukuran panjang 8 cm dan lebar 6 cm. Jika setengah dari luas lahan tersebut ditanami padi dan sisanya ditanami jagung, berapakah luas sebenarnya lahan jagung?',
        options: [
          'A. 120 m²',
          'B. 240 m²',
          'C. 600 m²',
          'D. 1.200 m²',
          'E. 2.400 m²',
        ],
        answerLabel: 'C. 600 m²',
        correctIndex: 2,
        explanation:
          'Panjang sebenarnya = 8 cm × 500 = 4.000 cm = 40 m. Lebar sebenarnya = 6 cm × 500 = 3.000 cm = 30 m. Total luas lahan = 40 m × 30 m = 1.200 m². Karena setengah lahan ditanami jagung, luas lahan jagung = 1/2 × 1.200 = 600 m².',
        explanationVisual: {
          kind: 'geometry',
          title: 'Skala Lahan Persegi Panjang & Pembagian Tanaman (Kunci C)',
          shape: 'rect',
          labels: {
            top: 'Panjang asli = 40 m (8 cm × 500)',
            right: 'Lebar = 30 m',
            center: 'Total 1.200 m² → Jagung 600 m²',
            bottom: 'Setengah lahan = 1/2 × 1.200 m² = 600 m²',
          },
          formula: 'Luas Jagung = 1/2 × (8 × 500 cm) × (6 × 500 cm) = 1/2 × 40 m × 30 m = 600 m²',
        },
      },
    ],
    referenceSource: 'Matematika Rasio, Laju Kerja, & Proporsi Terapan',
  },
  {
    id: 'tiu-persentase',
    category: 'TIU',
    subcategory: 'Persentase',
    group: 'Numerik',
    title: 'Persentase, Diskon, Untung-Rugi & Bunga',
    estimatedMinutes: 15,
    summary:
      'Menghitung diskon bertingkat plus PPN, harga banderol, kasus dua barang berharga jual sama, bruto-tara-neto, bunga tunggal-majemuk beserta pajak bunga, dan efek perubahan persen pada luas bangun.',
    objectives: [
      'Menyelesaikan kombinasi diskon ganda, PPN, serta mencari modal atau harga label (banderol) dari harga akhir.',
      'Menghitung hasil transaksi bersih ketika dua barang terjual dengan harga sama tetapi persentase untung dan ruginya sama besar.',
      'Menentukan neto dagang, bunga tabungan bersih setelah pajak, dan perubahan persentase luas dua dimensi.',
    ],
    concepts: [
      'Diskon Bertingkat & PPN: Diskon beruntun d₁% lalu d₂% TIDAK dijumlahkan langsung (50% + 20% bukan 70%!), melainkan dikalikan faktor bayarnya: Faktor Akhir = (1 − d₁)(1 − d₂) = 0,5 × 0,8 = 0,40 (diskon efektif 60%). Jika ada PPN t%, hitung harga sesudah diskon terlebih dulu baru kalikan (1 + t/100).',
      'Jual Dua Barang Harga Sama (Untung p% dan Rugi p%): Karena modal barang yang untung lebih kecil daripada modal barang yang rugi, transaksi keseluruhan TIDAK PERNAH impas, melainkan selalu RUGI sebesar (p/10)² % dari total modal (atau hitung modal masing-masing: Modal = Harga Jual / faktor).',
      'Bruto-Tara-Neto: Neto = Bruto − Tara. Saat pedagang menimbang ulang untuk dijual eceran, total hasil jual dihitung dari Neto (berat bersih tanpa kemasan), sedangkan total modal tetap meliputi pembelian Bruto.',
      'Perubahan Persentase Berdimensi Dua (Luas): Jika sisi persegi atau jari-jari lingkaran bertambah p%, maka faktor luas menjadi (1 + p/100)² = 1 + 2p/100 + (p/100)². Contoh: jari-jari naik 30% (×1,3) membuat luas naik menjadi 1,3² = 1,69 (+69%).',
    ],
    conceptVisuals: [
      {
        caption:
          'Ilustrasi — Dampak Kuadrat pada Perubahan Persentase Luas (Jari-jari +30% → Luas +69%):',
        visual: {
          kind: 'geometry',
          title: 'Perbandingan Lingkaran Sebelum vs Sesudah r Naik 30%',
          shape: 'circle-compare',
          labels: {
            left: 'Awal: r = 100% (L = 1)',
            right: 'Baru: r = 130% (L = 1,3² = 1,69)',
          },
          formula: 'Kenaikan Luas = (1,30)² − 1 = 1,69 − 1 = +0,69 = +69% (bukan +30% atau +60%)',
        },
      },
    ],
    keyPoints: [
      'Harga Banderol agar untung u% sesudah diskon d%: Banderol = Modal × (100 + u) / (100 − d).',
      'Bunga Tunggal Bersih setelah pajak t%: Bunga Bersih = Pokok × (i%/tahun) × (bulan/12) × (1 − t/100).',
      'Perubahan luas persegi panjang (+p% panjang, −q% lebar): Faktor Akhir = (1 + p/100)(1 − q/100).',
    ],
    formulasOrStrategies: [
      'Jebakan Pembalik Persen: Jika harga naik 25% (×5/4), agar anggaran belanja tetap sama, volume pembelian harus dikurangi menjadi 4/5-nya → turun 1/5 = 20% (rumus: p/(100+p) × 100%).',
      'Selalu nyatakan kenaikan/penurunan sebagai PENGALI DESIMAL (naik 20% = ×1,2; turun 15% = ×0,85) agar perhitungan multi-tahap berantai selesai dalam satu baris.',
    ],
    examples: [
      'Harga Rp500.000 diskon 20% + 10% lalu PPN 11%: 500.000 × 0,8 × 0,9 × 1,11 = 360.000 × 1,11 = Rp399.600.',
      'Modal sekarung beras bruto 50 kg tara 2% dibeli Rp600.000 → Neto = 49 kg; agar untung 22,5%, target jual = Rp735.000 → harga jual/kg = 735.000 / 49 = Rp15.000.',
      'Panjang naik 20% (×1,2) dan lebar turun 25% (×0,75) → faktor luas = 1,2 × 0,75 = 0,90 → luas menyusut 10%.',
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
    extraSampleQuestions: [
      {
        question:
          'Seorang pedagang membeli barang seharga Rp360.000. Ia ingin memberikan diskon 20% kepada pembeli dan tetap memperoleh keuntungan 25% dari harga belinya. Berapakah harga banderol (label) yang harus dipasang?',
        options: [
          'A. Rp520.000',
          'B. Rp540.000',
          'C. Rp562.500',
          'D. Rp576.000',
          'E. Rp600.000',
        ],
        answerLabel: 'C. Rp562.500',
        correctIndex: 2,
        explanation:
          'Target harga jual setelah diskon untuk memperoleh untung 25% = 1,25 × Rp360.000 = Rp450.000. Karena pembeli membayar 80% (100% − 20%) dari harga banderol, maka 0,80 × Banderol = Rp450.000 → Banderol = 450.000 / 0,8 = Rp562.500.',
      },
      {
        question:
          'Jika jari-jari sebuah taman berbentuk lingkaran diperbesar 30%, maka luas taman tersebut bertambah sebesar ....',
        options: [
          'A. 30%',
          'B. 59%',
          'C. 60%',
          'D. 69%',
          'E. 90%',
        ],
        answerLabel: 'D. 69%',
        correctIndex: 3,
        explanation:
          'Luas lingkaran sebanding dengan kuadrat jari-jarinya (L = π·r²). Ketika r menjadi 1,30 kali semula, luasnya menjadi (1,30)² = 1,69 kali luas awal, sehingga mengalami pertambahan sebesar 1,69 − 1 = 0,69 atau 69%.',
        explanationVisual: {
          kind: 'geometry',
          title: 'Efek Kuadrat Jari-Jari pada Luas Taman (Kunci D)',
          shape: 'circle-compare',
          labels: {
            left: 'r awal = 100%',
            right: 'r baru = 130% → L = 169%',
          },
          formula: 'ΔL = (1,3)² − 1 = 1,69 − 1 = +69%',
        },
      },
    ],
    referenceSource: 'Aritmetika Sosial HOTS & Persentase Terapan BKN',
  },
  {
    id: 'tiu-pecahan',
    category: 'TIU',
    subcategory: 'Pecahan',
    group: 'Numerik',
    title: 'Pecahan, Desimal Berulang, Teleskopik & Sisa Bertahap',
    estimatedMinutes: 14,
    summary:
      'Mengonversi pecahan istimewa dan desimal berulang secara instan, menyelesaikan pecahan bersusun (continued fractions), menyederhanakan deret pecahan teleskopik, membandingkan pecahan cepat, dan menghitung sisa berantai.',
    objectives: [
      'Mengonversi desimal berulang murni (0,abab...) dan campuran (0,abbb...) menjadi pecahan paling sederhana dalam hitungan detik.',
      'Menyelesaikan pecahan bersusun bertingkat dari bagian terbawah ke atas tanpa salah hitung.',
      'Menerapkan penyederhanaan teleskopik serta perkalian faktor sisa berantai pada soal cerita pecahan.',
    ],
    concepts: [
      'Desimal Berulang Murni: Banyaknya angka 9 pada penyebut sama dengan panjang blok digit berulang. Jadi 0,aaa... = a/9; 0,ababab... = ab/99; dan 0,abcabc... = abc/999. Faktorisasi kunci yang sangat sering muncul di CAT BKN adalah 999 = 27 × 37 (sehingga 0,148148... = 148/999 = 4/27 dan 0,037037... = 1/27).',
      'Desimal Berulang Campuran (tidak semua digit di belakang koma berulang): Pembilang = (seluruh angka − angka yang tidak berulang), sedangkan penyebut = (angka 9 sebanyak digit berulang diikuti angka 0 sebanyak digit tidak berulang). Contoh: 0,2777... = (27 − 2) / 90 = 25/90 = 5/18.',
      'Pecahan Bertingkat (Continued Fractions): Selalu mulai menyederhanakan dari penyebut terdalam/terbawah. Setiap kali menemukan bentuk 1 / (p/q), langsung balikkan menjadi q/p, lalu lanjutkan naik satu tingkat.',
      'Deret Pecahan Teleskopik (Penjumlahan & Perkalian): Untuk penjumlahan, faktorkan 1/(n(n+1)) = 1/n − 1/(n+1) agar suku tengah lenyap. Untuk perkalian seperti (1 − 1/k²), uraikan menjadi ((k−1)(k+1))/k² atau pisahkan bagian (k−1)/k dan (k+1)/k sehingga hampir semua pembilang dan penyebut saling coret.',
    ],
    keyPoints: [
      'Tabel Pecahan Istimewa Wajib Hafal: 1/8 = 12,5% (0,125); 3/8 = 37,5%; 5/8 = 62,5%; 7/8 = 87,5%; 1/6 = 16⅔% (16,67%); 5/6 = 83⅓%; 1/7 = 14,28%; 1/11 = 0,0909...; 1/9 = 0,111...',
      'Frasa "dari sisanya" (misal terpakai 25% lalu 1/3 dari sisanya): kalikan faktor sisa berantai (1 − 0,25) × (1 − 1/3) = 3/4 × 2/3 = 1/2.',
      'Membandingkan dua pecahan berselisih sama (seperti 13/15 vs 17/19): untuk pecahan kurang dari 1, semakin besar angka pembilang-penyebutnya, nilainya semakin besar karena semakin mendekati 1.',
    ],
    formulasOrStrategies: [
      'Trik Perkalian Silang Membandingkan Pecahan a/b vs c/d (penyebut positif): bandingkan (a × d) di sisi kiri dengan (b × c) di sisi kanan—jauh lebih cepat daripada mencari KPK.',
      'Jika soal meminta persentase terhadap desimal rumit (misal 37,5% × 0,888... × 24), ubah semuanya ke pecahan istimewa sekaligus: 3/8 × 8/9 × 24 = 8!',
    ],
    examples: [
      '0,363636... = 36/99 = 4/11; 0,41666... = (416 − 41)/900 = 375/900 = 5/12.',
      '1/(1×2) + 1/(2×3) + 1/(3×4) + ... + 1/(24×25) = 1 − 1/25 = 24/25.',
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
        '0,148148... memiliki 3 angka berulang → 148/999 = (4×37)/(27×37) = 4/27. Sementara 0,6363... memiliki 2 angka berulang → 63/99 = 7/11. Maka (4/27)×27 + (7/11)×11 = 4 + 7 = 11.',
    },
    extraSampleQuestions: [
      {
        question:
          'Nilai dari 2 + 1 / (1 + 1 / (2 + 1/3)) adalah ....',
        options: [
          'A. 2,3',
          'B. 2,5',
          'C. 2,6',
          'D. 2,7',
          'E. 2,9',
        ],
        answerLabel: 'D. 2,7',
        correctIndex: 3,
        explanation:
          'Kerjakan bertahap dari bagian terbawah: (1) 2 + 1/3 = 7/3; (2) 1 / (7/3) = 3/7; (3) 1 + 3/7 = 10/7; (4) 1 / (10/7) = 7/10 = 0,7; (5) 2 + 0,7 = 2,7 (atau 27/10).',
      },
      {
        question:
          'Nilai dari (1 − 1/2²) × (1 − 1/3²) × (1 − 1/4²) × ... × (1 − 1/10²) adalah ....',
        options: [
          'A. 9/20',
          'B. 1/2',
          'C. 11/20',
          'D. 3/5',
          'E. 11/10',
        ],
        answerLabel: 'C. 11/20',
        correctIndex: 2,
        explanation:
          'Gunakan identitas selisih kuadrat 1 − 1/k² = (k − 1)(k + 1) / k² = ((k − 1)/k) × ((k + 1)/k). Maka perkalian terpecah menjadi dua deret teleskopik: [(1/2)(2/3)...(9/10)] × [(3/2)(4/3)...(11/10)] = (1/10) × (11/2) = 11/20.',
      },
    ],
    referenceSource: 'Bilangan Rasional, Desimal Berulang, & Pecahan Istimewa',
  },
  {
    id: 'tiu-soal-cerita',
    category: 'TIU',
    subcategory: 'Soal Cerita Matematika',
    group: 'Numerik',
    title: 'Soal Cerita (Kinematika, Venn, Rata-Rata, & Peluang)',
    estimatedMinutes: 16,
    summary:
      'Menyelesaikan soal cerita kecepatan rata-rata harmonik, berpapasan & menyusul beda jam berangkat, diagram Venn dua himpunan, rata-rata gabungan/susulan, umur, permutasi siklik bersyarat, dan kombinasi peluang.',
    objectives: [
      'Menghitung kecepatan rata-rata pulang-pergi menggunakan rata-rata harmonik serta waktu bertemu/menyusul untuk dua kendaraan.',
      'Menyelesaikan diagram Venn aljabar (irisan, hanya A, luar himpunan) dan soal rata-rata gabungan tanpa salah bobot.',
      'Menghitung permutasi linier/melingkar (siklik) dengan unsur berdampingan serta kombinasi bersyarat dan peluang pengambilan sekaligus.',
    ],
    concepts: [
      'Kinematika Berpapasan vs Menyusul vs Kecepatan Rata-rata: (1) Berpapasan jam sama: t = Jarak / (v₁ + v₂); jika A berangkat lebih awal Δt, kurangi dulu jarak dengan v₁·Δt sebelum dibagi (v₁ + v₂). (2) Menyusul: t_susul = Jarak unggul awal / (v_penyusul − v_awal). (3) Pulang-pergi rute sama: v_rata = (2·v₁·v₂) / (v₁ + v₂), bukan (v₁+v₂)/2!',
      'Diagram Venn Dua Himpunan: Semesta S = n(A) + n(B) − n(A ∩ B) + n(Luar). Waspadai kalimat pertanyaan: "suka A" berarti n(A), sedangkan "HANYA suka A" berarti n(A) − n(A ∩ B).',
      'Kombinasi vs Permutasi & Meja Bundar: Bila urutan/jabatan tidak penting → Kombinasi C(n,r) = n! / (r!(n−r)!). Bila posisi/jabatan penting → Permutasi P(n,r) = n! / (n−r)!. Untuk n orang duduk melingkar = (n − 1)!; bila k orang wajib berdampingan, ikat mereka sebagai 1 blok sehingga total unsur menjadi (n − k + 1), kalikan dengan k! cara bertukar di dalam blok.',
      'Rata-rata Gabungan & Usia: Gunakan konsep keseimbangan selisih rata-rata (metode aligasi) atau Total = n × Rata-rata. Pada soal umur, selisih umur dua orang SELALU KONSTAN sepanjang waktu—yang berubah hanya perbandingannya!',
    ],
    conceptVisuals: [
      {
        caption:
          'Ilustrasi 1 — Lintasan Berpapasan dengan Beda Jam Berangkat (Hitung Dulu Jarak Tempuh Pendahulu):',
        visual: {
          kind: 'motion-track',
          title: 'Pola Berpapasan Kota A ↔ Kota B (Beda Waktu Berangkat)',
          mode: 'meet',
          leftLabel: 'A (berangkat lebih dulu Δt)',
          rightLabel: 'B (berangkat belakangan)',
          totalDist: 'S_total = S_awal + S_sisa',
          segments: [
            { label: 'Langkah 1: S_awal = v₁ × Δt', detail: 'A jalan sendirian dulu' },
            { label: 'Langkah 2: t_papas = (S_total − S_awal) / (v₁ + v₂)', detail: 'Saat mulai jalan bersamaan' },
          ],
          meetLabel: 'Jam bertemu = Jam berangkat B + t_papas',
        },
      },
      {
        caption:
          'Ilustrasi 2 — Diagram Venn Dua Himpunan (Membedakan "Suka A" vs "Hanya Suka A"):',
        visual: {
          kind: 'venn',
          title: 'Contoh 42 Peserta Diklat (25 Excel, 22 SQL, 7 Tidak Keduanya)',
          mode: 'two-set',
          universalLabel: 'Semesta S = 42',
          sets: [
            { label: 'Excel', count: '25' },
            { label: 'SQL', count: '22' },
          ],
          onlyLeft: '13',
          intersectionLabel: '12',
          onlyRight: '10',
          outside: '7',
          conclusion:
            'Aktif minimal satu = 42 − 7 = 35. Irisan = (25 + 22) − 35 = 12. Hanya SQL = 22 − 12 = 10 orang.',
        },
      },
    ],
    keyPoints: [
      'Selalu konversikan menit ke pecahan jam (20 menit = 1/3 jam; 40 menit = 2/3 jam; 45 menit = 3/4 jam) sebelum mengalikan kecepatan km/jam.',
      'Peluang pengambilan sekaligus k bola/kartu dari total N = C(terpilih) / C(semesta). Syarat "minimal 1" lebih cepat dihitung lewat komplemen: 1 − P(tidak ada sama sekali).',
      'Nilai peserta susulan = Rata-rata akhir + (n_awal / n_susulan) × kenaikan rata-rata.',
    ],
    formulasOrStrategies: [
      'Jarak titik temu dari kota A saat berpapasan = kecepatan A × total waktu tempuh A (ingat tambahkan Δt jika A berangkat lebih awal!).',
      'Untuk soal peluang kata kunci "sekurang-kurangnya 1", langsung hitung 1 − Peluang(semuanya bukan). Misal peluang minimal 1 pria terpilih dari panitia 3 orang = 1 − C(wanita, 3)/C(total, 3).',
    ],
    examples: [
      'Kecepatan pergi 60 km/jam dan pulang 40 km/jam pada rute sama → v_rata = (2×60×40)/(60+40) = 4.800/100 = 48 km/jam (bukan 50 km/jam!).',
      'Rata-rata 19 siswa = 74; setelah 1 siswa susulan masuk, rata-rata menjadi 75 (+1) → nilai susulan = 75 + (19/1)×1 = 94.',
      'Dari 5 pria dan 4 wanita dipilih 3 panitia dengan minimal 2 pria: kasus (2P,1W) + (3P,0W) = C(5,2)·C(4,1) + C(5,3) = 10×4 + 10 = 50 cara.',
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
    extraSampleQuestions: [
      {
        question:
          'Dari 42 peserta diklat analis data, 25 orang mahir Excel, 22 orang mahir SQL, dan 7 orang belum mahir keduanya. Banyaknya peserta yang HANYA mahir SQL adalah ....',
        options: [
          'A. 7 orang',
          'B. 10 orang',
          'C. 12 orang',
          'D. 13 orang',
          'E. 15 orang',
        ],
        answerLabel: 'B. 10 orang',
        correctIndex: 1,
        explanation:
          'Peserta yang mahir minimal salah satu = 42 − 7 = 35 orang. Banyak peserta yang mahir keduanya (irisan) = (25 + 22) − 35 = 12 orang. Maka peserta yang HANYA mahir SQL = total SQL − irisan = 22 − 12 = 10 orang.',
        explanationVisual: {
          kind: 'venn',
          title: 'Pemetaan Diagram Venn Peserta Diklat (Kunci B)',
          mode: 'two-set',
          universalLabel: 'Semesta = 42',
          sets: [
            { label: 'Excel', count: '25' },
            { label: 'SQL', count: '22' },
          ],
          onlyLeft: '13',
          intersectionLabel: '12',
          onlyRight: '10',
          outside: '7',
          conclusion: 'Irisan 12 orang, sehingga peserta yang hanya mahir SQL = 22 − 12 = 10 orang.',
        },
      },
      {
        question:
          'Enam orang staf (termasuk Andi dan Budi) akan duduk mengelilingi sebuah meja bundar untuk rapat koordinasi. Jika Andi dan Budi harus selalu duduk berdampingan, banyaknya susunan tempat duduk melingkar yang mungkin adalah ....',
        options: [
          'A. 24 cara',
          'B. 48 cara',
          'C. 96 cara',
          'D. 120 cara',
          'E. 240 cara',
        ],
        answerLabel: 'B. 48 cara',
        correctIndex: 1,
        explanation:
          'Ikat {Andi, Budi} menjadi 1 blok tunggal sehingga terdapat 5 unsur (4 staf lainnya + 1 blok) mengelilingi meja bundar. Permutasi siklik 5 unsur = (5 − 1)! = 4! = 24. Di dalam bloknya sendiri, Andi dan Budi dapat bertukar posisi (AB atau BA) sebanyak 2! = 2 cara. Jadi total susunan = 24 × 2 = 48 cara.',
      },
    ],
    referenceSource: 'Matematika Terapan: Kinematika, Kombinatorika, & Peluang',
  },
  {
    id: 'tiu-kuantitatif',
    category: 'TIU',
    subcategory: 'Kuantitatif',
    group: 'Numerik',
    title: 'Penalaran Kuantitatif (Perbandingan X dan Y / P dan Q)',
    estimatedMinutes: 15,
    summary:
      'Menganalisis hubungan dua kuantitas P dan Q (atau X dan Y) berbasis bentuk akar, domain pecahan 0 < x < 1, tanda bilangan negatif, pangkat genap vs ganjil, nilai mutlak, serta interval rentang nilai.',
    objectives: [
      'Membandingkan dua ekspresi bentuk akar tanpa taksiran desimal kasar melalui penyederhanaan, penguadratan, dan rasionalisasi.',
      'Menguji perilaku aljabar pada domain khusus (0 < x < 1 dan bilangan negatif) agar tidak terkecoh asumsi bilangan bulat positif.',
      'Menentukan batas maksimum-minimum interval operasi pertidaksamaan serta kapan hubungan P dan Q tidak dapat ditentukan.',
    ],
    concepts: [
      'Tiga Jurus Membandingkan Bentuk Akar Positif: (1) Samakan akar sejenis (√45 − √20 = 3√5 − 2√5 = √5); (2) Jika berbentuk penjumlahan √a + √b vs √c + √d dengan a + b = c + d, langsung kuadratkan kedua ekspresi—nilai lebih besar milik pasangan yang hasil kalinya a·b lebih besar; (3) Jika berbentuk selisih √(n+k) − √n dengan selisih dalam akar k sama, rasionalkan menjadi k / (√(n+k) + √n)—semakin besar n justru nilainya semakin KECIL.',
      'Perilaku Domain Khusus 0 < x < 1 & Bilangan Negatif: Pada pecahan positif 0 < x < 1, memangkatkan justru MEMPERKECIL bilangan (0 < x³ < x² < x < √x < 1 < 1/x < 1/x²). Waspadai pula pangkat genap x² = 49 yang memiliki DUA solusi (+7 atau −7), berbeda dengan pangkat ganjil x³ = −27 yang hanya punya SATU solusi (−3).',
      'Aturan Interval Operasi Pengurangan & Perkalian: Jika a < x < b dan c < y < d, maka batas bawah x − y adalah (a − d) dan batas atasnya (b − c) — yaitu silangkan minimum dikurang maksimum, bukan minimum dikurang minimum! Jika nilai Q berada di tengah interval [batas bawah, batas atas], pilih "Hubungan tidak dapat ditentukan".',
      'Uji Tanda P − Q untuk Ekspresi Rasional/Pecahan: Sebelum memilih "tidak dapat ditentukan", faktorkan selisih P − Q. Terkadang walaupun nilai pasti x tidak diketahui, tanda (P − Q) tetap pasti positif atau pasti negatif di seluruh domain yang diizinkan.',
    ],
    conceptVisuals: [
      {
        caption:
          'Ilustrasi — Peta Perbandingan Pangkat & Kebalikan pada Domain Khusus 0 < x < 1 (Contoh x = 1/4):',
        visual: {
          kind: 'number-line',
          title: 'Urutan Nilai pada Domain Pecahan Positif 0 < x < 1',
          rows: [
            {
              label: 'Pangkat (makin kecil)',
              minLabel: 'x² = 1/16',
              maxLabel: 'x = 1/4',
              leftClosed: false,
              rightClosed: false,
              spanText: 'x³ < x² < x < √x < 1',
            },
            {
              label: 'Kebalikan (makin besar)',
              minLabel: '1/x = 4',
              maxLabel: '1/x² = 16',
              leftClosed: false,
              rightClosed: false,
              spanText: '1 < 1/x < 1/x²',
            },
          ],
          conclusion:
            'Pada 0 < x < 1, x² + 1/x² selalu lebih besar daripada x + 1/x karena selisih positif (1/x² − 1/x) jauh melampaui selisih kecil (x − x²).',
        },
      },
    ],
    keyPoints: [
      'Nilai mutlak: |A| ≤ k ⟺ −k ≤ A ≤ k; sedangkan |A| ≥ k ⟺ A ≤ −k atau A ≥ k.',
      'Jangan hanya menguji 1 angka uji positif (seperti x = 2)! Selalu uji 4 wilayah kunci bila domain tidak dibatasi: bilangan negatif besar (−2), pecahan negatif (−1/2), nol (0), pecahan positif (1/2), dan positif > 1 (2).',
      'Akar kuadrat utama √(a²) selalu bernilai non-negatif |a|, bukan ±a.',
    ],
    formulasOrStrategies: [
      'Untuk P dan Q sama-sama positif, menguji P² vs Q² jauh lebih aman dan bebas galat taksiran daripada mengira-ngira nilai √.',
      'Jika soal memuat kalimat "Hubungan P dan Q tidak dapat ditentukan", verifikasi apakah benar ada DUA angka uji sah yang satu membuat P > Q dan satunya membuat P < Q (atau P = Q).',
    ],
    examples: [
      'P = √7 + √2 vs Q = √8 + 1 → P² = 9 + 2√14 = 9 + √56 > Q² = 9 + 2√8 = 9 + √32 → P > Q.',
      'P = √11 − √7 vs Q = √13 − √9 → rasionalkan: P = 4/(√11+√7) > Q = 4/(√13+√9) karena penyebut P lebih kecil.',
      'Jika x² = 25 dan y = 5: karena x bisa +5 (= y) atau −5 (< y), hubungan x dan y tidak dapat ditentukan.',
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
    extraSampleQuestions: [
      {
        question:
          'Diketahui bilangan real x memenuhi 0 < x < 1. Manakah hubungan yang paling tepat antara kuantitas P = x² + 1/x² dan Q = x + 1/x?',
        options: [
          'A. P > Q',
          'B. Q > P',
          'C. P = Q',
          'D. P = 2Q',
          'E. Hubungan P dan Q tidak dapat ditentukan',
        ],
        answerLabel: 'A. P > Q',
        correctIndex: 0,
        explanation:
          'Jangan terkecoh menganggap x² selalu lebih kecil dari x! Hitung selisih P − Q = (x² − x) + (1/x² − 1/x) = (1 − x)(1/x² − x) = (1 − x)(1 − x³) / x². Karena 0 < x < 1, maka (1 − x) > 0, (1 − x³) > 0, dan x² > 0, sehingga P − Q selalu positif (P > Q). Uji cepat x = 1/2: P = 1/4 + 4 = 4,25 > Q = 1/2 + 2 = 2,5.',
        explanationVisual: {
          kind: 'number-line',
          title: 'Perilaku Pangkat & Kebalikan pada Domain 0 < x < 1 (Kunci A)',
          rows: [
            {
              label: 'Suku x (contoh x = 1/2)',
              minLabel: 'x² = 0,25',
              maxLabel: 'x = 0,5',
              leftClosed: false,
              rightClosed: false,
              spanText: 'x − x² = 0,25 (selisih kecil)',
            },
            {
              label: 'Suku 1/x (contoh 1/x = 2)',
              minLabel: '1/x = 2',
              maxLabel: '1/x² = 4',
              leftClosed: false,
              rightClosed: false,
              spanText: '1/x² − 1/x = 2,00 (selisih besar)',
            },
          ],
          conclusion: 'Pada seluruh 0 < x < 1, selisih (1−x)(1−x³)/x² pasti bernilai > 0 sehingga P > Q.',
        },
      },
      {
        question:
          'Diketahui P = √15 − √11 dan Q = √19 − √15. Manakah hubungan yang benar antara P dan Q?',
        options: [
          'A. P > Q',
          'B. Q > P',
          'C. P = Q',
          'D. P + Q = 1',
          'E. Hubungan P dan Q tidak dapat ditentukan',
        ],
        answerLabel: 'A. P > Q',
        correctIndex: 0,
        explanation:
          'Rasionalkan masing-masing selisih akar dengan bentuk sekawannya: P = (15 − 11) / (√15 + √11) = 4 / (√15 + √11), dan Q = (19 − 15) / (√19 + √15) = 4 / (√19 + √15). Karena pembilang sama-sama 4 dan penyebut P lebih kecil (√15 + √11 < √19 + √15), maka nilai pecahan P lebih besar daripada Q (P > Q).',
      },
    ],
    referenceSource: 'Matematika Kuantitatif HOTS & Analisis Pertidaksamaan BKN',
  },
  {
    id: 'tiu-deret-tabel',
    category: 'TIU',
    subcategory: 'Deret Tabel',
    group: 'Numerik',
    title: 'Deret Tabel & Matriks Pola Bilangan Terstruktur',
    estimatedMinutes: 16,
    summary:
      'Mengungkap aturan operasi aritmetika antarbaris, antarkolom, diagonal, penjumlahan digit, maupun deret huruf-angka dalam tabel matriks 2D untuk menentukan nilai sel ?, X, dan Y.',
    objectives: [
      'Membedakan arah pembacaan pola dalam tabel: horizontal per baris, vertikal per kolom, hubungan dua kolom menjadi kolom ketiga, dan pola keliling/diagonal.',
      'Mendeteksi operasi tersembunyi seperti perkalian lalu pengurangan (A×B − C), kuadrat/akar selisih, invarian jumlah baris/kolom, hingga penjumlahan digit.',
      'Menyelesaikan variasi HOTS mencari nilai kombinasi dua sel kosong seperti X + Y atau 2X − Y dengan presisi tinggi.',
    ],
    concepts: [
      'Apa Itu Deret Tabel CAT BKN?: Jika deret angka biasa tersusun satu dimensi memanjang ke kanan, Deret Tabel menyusun angka (atau huruf-angka) ke dalam kotak matriks 2D berukuran 3×3, 3×4, 4×3, atau 2×5. Anda harus menemukan aturan matematis konsisten yang berlaku pada baris/kolom lengkap untuk mengisi sel bertanda ?, X, atau Y.',
      'Empat Arah Pola Tercepat yang Harus Diuji Berurutan: (1) Hubungan Kolom dalam Satu Baris — misalnya K₃ = K₁×K₂ + k atau K₃ = (K₁ + K₂) × 2; (2) Deret Vertikal Tiap Kolom — setiap kolom merupakan deret aritmetika, geometri, atau bertingkat secara independen; (3) Hukum Invarian Jumlah/Hasil Kali — total setiap baris (atau total setiap kolom) selalu konstan sama; (4) Operasi Non-Linear HOTS — melibatkan kuadrat (a² − b²), akar kuadrat, atau jumlah digit bilangan dua angka.',
      'Pola Deret Tabel Campuran Huruf-Angka: Terkadang tabel berisi huruf A–Z (konversi ke posisi alfabet A=1, B=2, ..., Z=26) yang dipasangkan dengan bilangan untuk membentuk sel hasil, misalnya nilai huruf + angka baris = kolom hasil.',
      'Jebakan Umum & Cara Mengatasinya: Jangan berhenti menguji pola setelah hanya cocok di Baris 1! Satu aturan sah dalam tabel WAJIB berlaku tanpa pengecualian di semua baris/kolom referensi lain sebelum diterapkan pada sel target.',
    ],
    conceptVisuals: [
      {
        caption: 'Contoh Pola Deret Tabel 1 — Operasi Kombinasi Dua Kolom Menuju Kolom Hasil (K₃ = K₁ × K₂ − K₁):',
        tablePrompt: {
          caption: 'Perhatikan hubungan angka pada setiap baris untuk menentukan sel (?)',
          headers: ['Kolom 1', 'Kolom 2', 'Kolom 3'],
          rows: [
            ['4', '5', '16'],
            ['6', '4', '18'],
            ['7', '6', '?'],
          ],
          highlightCells: [[2, 2]],
        },
        visual: {
          kind: 'series-arcs',
          title: 'Verifikasi Rumus Konsisten di Semua Baris: K₃ = K₁ × (K₂ − 1)',
          mode: 'formula',
          terms: ['Baris 1: 4×(5−1)=16', 'Baris 2: 6×(4−1)=18', 'Baris 3: 7×(6−1)=35'],
          answerIndices: [2],
          note: 'Uji pada Baris 1 dan Baris 2 sama-sama cocok 100%, maka sel (?) = 35.',
        },
      },
      {
        caption: 'Contoh Pola Deret Tabel 2 — Invarian Jumlah Baris & Sel Ganda (X dan Y):',
        tablePrompt: {
          caption: 'Setiap baris memiliki jumlah yang sama konstan. Tentukan X + Y.',
          headers: ['A', 'B', 'C', 'D'],
          rows: [
            ['12', '18', '9', '11'],
            ['15', 'X', '14', '8'],
            ['7', '19', 'Y', '16'],
          ],
          highlightCells: [[1, 1], [2, 2]],
        },
      },
    ],
    keyPoints: [
      'Selalu uji hipotesis rumus pada minimal DUA baris atau DUA kolom referensi sebelum menghitung sel target.',
      'Jika angka di salah satu kolom jauh lebih besar daripada dua kolom lainnya, curigai operasi perkalian, kuadrat, atau pangkat.',
      'Jika angka tampak acak dan tidak bisa dikali/dibagi rapi, segera uji hukum penjumlahan konstan (jumlah baris = konstan) atau penjumlahan digit.',
    ],
    formulasOrStrategies: [
      'Checklist 15 Detik Deret Tabel: (1) Cek jumlah tiap baris/kolom → (2) Cek selisih/rasio tiap kolom → (3) Uji K₁±K₂, K₁×K₂±c, atau (K₁±K₂)×c → (4) Uji kuadrat & jumlah digit.',
      'Jika soal menanyakan nilai gabungan seperti X + Y atau 2X − Y, tulis nilai X dan Y terlebih dahulu di kertas buram lalu hitung ekspresi akhirnya agar tidak keliru.',
    ],
    examples: [
      'Contoh 1 (Kuadrat Selisih): Baris (8, 3 → 25), (11, 5 → 36), (13, 6 → ?). Pola: (K₁ − K₂)² → (13 − 6)² = 49.',
      'Contoh 2 (Jumlah Digit): Baris (24, 35 → 14), (41, 28 → 15), (53, 19 → ?). Pola: (2+4)+(3+5)=14; maka (5+3)+(1+9)=18.',
    ],
    sampleQuestion: {
      question:
        'Perhatikan pola bilangan pada tabel berikut secara saksama. Bilangan yang paling tepat untuk menggantikan tanda tanya (?) adalah ...',
      tablePrompt: {
        caption: 'Matriks Pola Bilangan 3×4',
        headers: ['Kolom 1', 'Kolom 2', 'Kolom 3', 'Hasil'],
        rows: [
          ['3', '5', '4', '19'],
          ['6', '4', '7', '31'],
          ['5', '7', '9', '?'],
        ],
        highlightCells: [[2, 3]],
      },
      options: ['A. 38', 'B. 41', 'C. 44', 'D. 46', 'E. 49'],
      answerLabel: 'C. 44',
      correctIndex: 2,
      explanation:
        'Uji pola antarkolom pada Baris 1 dan 2: Hasil = (Kolom 1 × Kolom 2) + Kolom 3. Cek Baris 1: (3 × 5) + 4 = 15 + 4 = 19 (cocok). Cek Baris 2: (6 × 4) + 7 = 24 + 7 = 31 (cocok). Maka pada Baris 3: (5 × 7) + 9 = 35 + 9 = 44.',
    },
    extraSampleQuestions: [
      {
        question:
          'Dalam tabel berikut, setiap baris mengikuti aturan aljabar yang sama terhadap kuadrat kolom pertama dan kedua. Tentukan nilai pengganti X.',
        tablePrompt: {
          caption: 'Tabel Operasi Kuadrat & Selisih',
          headers: ['P', 'Q', 'R'],
          rows: [
            ['5', '3', '16'],
            ['7', '4', '33'],
            ['9', '6', 'X'],
          ],
          highlightCells: [[2, 2]],
        },
        options: ['A. 39', 'B. 42', 'C. 45', 'D. 48', 'E. 54'],
        answerLabel: 'C. 45',
        correctIndex: 2,
        explanation:
          'Pola tiap baris adalah R = P² − Q² = (P − Q)(P + Q). Baris 1: 5² − 3² = 25 − 9 = 16. Baris 2: 7² − 4² = 49 − 16 = 33. Maka untuk Baris 3: X = 9² − 6² = 81 − 36 = 45.',
      },
      {
        question:
          'Amati pola pertumbuhan angka di setiap kolom maupun baris tabel berikut untuk menemukan nilai X + Y.',
        tablePrompt: {
          caption: 'Tabel Deret Ganda (Tentukan X + Y)',
          headers: ['C1', 'C2', 'C3', 'C4'],
          rows: [
            ['4', '7', '10', '13'],
            ['8', '14', '20', 'X'],
            ['12', 'Y', '30', '39'],
          ],
          highlightCells: [[1, 3], [2, 1]],
        },
        options: ['A. 45', 'B. 47', 'C. 49', 'D. 51', 'E. 53'],
        answerLabel: 'B. 47',
        correctIndex: 1,
        explanation:
          'Perhatikan kelipatan per baris maupun beda konstan: Baris 2 adalah 2× Baris 1 (8, 14, 20, 26 → X = 26) dan sekaligus deret +6 per kolom. Baris 3 adalah 3× Baris 1 (12, 21, 30, 39 → Y = 21) dan sekaligus deret +9 per kolom. Jadi X + Y = 26 + 21 = 47.',
      },
    ],
    referenceSource: 'Kisi-Kisi Penalaran Numerik & Matriks Pola BKN',
  },
  {
    id: 'tiu-kecukupan-data',
    category: 'TIU',
    subcategory: 'Kecukupan Data',
    group: 'Numerik',
    title: 'Kecukupan Data (Data Sufficiency) Standar CAT BKN',
    estimatedMinutes: 18,
    summary:
      'Menguji apakah informasi pada Pernyataan (1) dan Pernyataan (2)—secara terpisah maupun bersama-sama—sudah cukup menghasilkan tepat satu jawaban tunggal tanpa harus menghitung hingga tuntas.',
    objectives: [
      'Menguasai aturan 5 opsi baku (A, B, C, D, E) dan alur pengujian sistematis 1–2–12 tanpa mencampur kedua pernyataan sejak awal.',
      'Membedakan pertanyaan "nilai tunggal" (berapa nilai x?) dengan pertanyaan "ya/tidak" (apakah x > 0?) dan memahami definisi "cukup".',
      'Menghindari 5 jebakan HOTS klasik: akar kembar (x² = 16), nilai mutlak, kondisi tanda negatif/nol/pecahan, bentuk aljabar tersamar, dan soal geometri bertumpu asumsi visual.',
    ],
    concepts: [
      'Prinsip Dasar Kecukupan Data: Anda TIDAK diminta menebak nilai akhir jika memang tidak diperlukan—tugas Anda adalah menentukan apakah data yang diberikan menghasilkan SATU JAWABAN TUNGGAL yang pasti (entah berupa angka tunggal untuk pertanyaan "Berapa...", atau konsisten selalu "Ya" / selalu "Tidak" untuk pertanyaan "Apakah..."). Jika satu pernyataan masih menghasilkan dua jawaban berbeda (misal x = 4 atau x = −4; atau kadang Ya, kadang Tidak), maka pernyataan tersebut TIDAK CUKUP.',
      'Algoritma Wajib Uji 1–2–12: (Langkah 1) Uji Pernyataan (1) SENDIRIAN dengan melupakan Pernyataan (2). Jika CUKUP → kandidat jawaban tinggal A atau D. Jika TIDAK CUKUP → kandidat tinggal B, C, atau E; (Langkah 2) Uji Pernyataan (2) SENDIRIAN dengan melupakan Pernyataan (1)! Ini bagian paling sering dilanggar peserta; (Langkah 3) HANYA JIKA keduanya sama-sama gagal sendiri, gabungkan (1) + (2) untuk menentukan C atau E.',
      'Makna Baku 5 Opsi Standar (A–E): (A) hanya (1) cukup; (B) hanya (2) cukup; (C) harus digabung (1) & (2) bersama; (D) masing-masing (1) saja cukup DAN (2) saja cukup; (E) digabung pun tetap tidak cukup.',
      'Jebakan Mematikan: (1) Persamaan kuadrat seperti x² = 25 memberi dua nilai (+5 dan −5) → tidak cukup kecuali ada syarat x > 0; (2) Pertanyaan "Apakah ab > 0?" menghasilkan Ya jika a,b bertanda sama, Tidak jika berbeda tanda → selalu uji kasus negatif dan nol; (3) Dua persamaan tidak selalu cukup jika salah satunya hanyalah kelipatan persamaan lain (misal 2x + 4y = 10 dan x + 2y = 5); (4) Sebaliknya, satu persamaan cukup jika target soal memanipulasi langsung kombinasi (misal ditanya nilai 3x + 6y dan diketahui x + 2y = 7 → 21!).',
    ],
    conceptVisuals: [
      {
        caption: 'Pohon Keputusan Cepat 1–2–12 untuk Mengunci Opsi A, B, C, D, atau E:',
        tablePrompt: {
          variant: 'statements',
          caption: 'Contoh Kerangka Soal — Berapakah nilai bilangan bulat positif x?',
          rows: [
            ['(1)', 'x² − 5x + 6 = 0 (menghasilkan x = 2 atau x = 3 → TIDAK TUNGGAL)'],
            ['(2)', 'x adalah bilangan prima genap (hanya x = 2 → TUNGGAL)'],
          ],
        },
        visual: {
          kind: 'logic-flow',
          title: 'Alur Keputusan 1–2–12',
          steps: [
            { label: 'Uji (1) Saja', sub: 'Cukup → sisa [A, D] | Tidak Cukup → sisa [B, C, E]' },
            { label: 'Uji (2) Saja (Lupakan 1!)', sub: 'Jika (1) gagal & (2) berhasil → Langsung B' },
            { label: 'Gabung (1) + (2)', sub: 'Hanya jika keduanya gagal sendiri → C (cukup) / E (gagal)' },
          ],
          conclusion: 'Pada contoh di atas: (1) gagal (dua akar), (2) tunggal x=2 → Kunci B.',
        },
      },
    ],
    keyPoints: [
      'JANGAN PERNAH membawa informasi dari Pernyataan (1) saat sedang menguji Pernyataan (2) sendirian.',
      'Untuk pertanyaan "Apakah ... ?", jawaban "Pasti TIDAK" juga berarti CUKUP! Yang tidak cukup adalah jika jawabannya bisa "Ya" dan bisa juga "Tidak".',
      'Waspadai syarat tersembunyi pada konteks soal (misal "panjang sisi", "jumlah siswa", atau "bilangan bulat positif" otomatis membuang nilai negatif dan pecahan).',
    ],
    formulasOrStrategies: [
      'Kotak Eliminasi BD vs ACE: Jika (1) cukup, langsung coret B, C, E. Jika (1) gagal, langsung coret A dan D!',
      'Uji Kontra-Contoh (Counterexample): Untuk membuktikan suatu pernyataan TIDAK CUKUP, cukup temukan dua nilai uji berbeda yang sama-sama memenuhi syarat pernyataan tetapi memberi jawaban soal yang berlainan.',
      'Jangan anggap 2 variabel selalu butuh 2 persamaan jika yang ditanya adalah rasio (x/y), kelipatan kombinasi linear, atau bentuk bersyarat bilangan bulat.',
    ],
    examples: [
      'Contoh Aljabar Menjebak: Ditanya nilai x − y. (1) x² − y² = 21 dan (2) x + y = 7. Sendiri-sendiri keduanya tak tunggal, tetapi bersama-sama (x−y)(x+y)=21 → (x−y)(7)=21 → x−y = 3 → Kunci C.',
      'Contoh Ya/Tidak: Apakah bilangan bulat n habis dibagi 6? (1) n habis dibagi 2; (2) n habis dibagi 3. Gabungan (1) & (2) berarti n habis dibagi KPK(2,3)=6 → selalu Ya → Kunci C.',
    ],
    sampleQuestion: {
      question: 'Apakah bilangan bulat x bernilai positif (x > 0)?',
      tablePrompt: {
        variant: 'statements',
        caption: 'Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:',
        rows: [
          ['(1)', 'x² = 16'],
          ['(2)', 'x³ + 64 = 0'],
        ],
      },
      options: [
        'A. Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
        'B. Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
        'C. DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.',
        'D. Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
        'E. Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
      ],
      answerLabel:
        'B. Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
      correctIndex: 1,
      explanation:
        'Uji (1) saja: x² = 16 memberi x = 4 (x > 0 → Ya) atau x = −4 (x > 0 → Tidak). Karena masih bisa Ya atau Tidak, (1) TIDAK CUKUP. Uji (2) saja: x³ = −64 memberi satu-satunya akar real x = −4, sehingga jawaban atas pertanyaan "Apakah x > 0?" pasti TIDAK secara tunggal dan konsisten. Maka (2) SAJA cukup (Kunci B).',
    },
    extraSampleQuestions: [
      {
        question: 'Berapakah harga 1 buku tulis dan 1 pulpen di Koperasi Pegawai?',
        tablePrompt: {
          variant: 'statements',
          caption: 'Putuskan kecukupan pernyataan (1) dan (2):',
          rows: [
            ['(1)', 'Harga 3 buku tulis dan 3 pulpen adalah Rp36.000'],
            ['(2)', 'Harga 1 buku tulis adalah Rp4.000 lebih mahal daripada 1 pulpen'],
          ],
        },
        options: [
          'A. Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
          'B. Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
          'C. DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.',
          'D. Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
          'E. Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
        ],
        answerLabel:
          'A. Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
        correctIndex: 0,
        explanation:
          'Perhatikan target soal: BUKAN harga masing-masing, melainkan jumlah 1 buku + 1 pulpen (b + p)! Uji (1): 3b + 3p = 36.000 → bagi 3 langsung didapat b + p = Rp12.000 secara tunggal → (1) SAJA CUKUP! Uji (2): hanya diketahui b − p = 4.000, nilai b + p tidak dapat ditentukan → tidak cukup. Jadi kunci A.',
      },
      {
        question:
          'Sebuah persegi panjang ABCD memiliki keliling 40 cm. Berapakah luas persegi panjang ABCD tersebut?',
        tablePrompt: {
          variant: 'statements',
          caption: 'Putuskan kecukupan pernyataan (1) dan (2):',
          rows: [
            ['(1)', 'Panjang salah satu sisinya adalah 12 cm'],
            ['(2)', 'Selisih antara panjang dan lebarnya adalah 4 cm'],
          ],
        },
        options: [
          'A. Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
          'B. Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
          'C. DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.',
          'D. Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
          'E. Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
        ],
        answerLabel:
          'D. Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
        correctIndex: 3,
        explanation:
          'Dari soal utama: 2(p + l) = 40 → p + l = 20. Uji (1) saja: jika salah satu sisi 12 cm, maka sisi lainnya 20 − 12 = 8 cm, sehingga luasnya tunggal = 12 × 8 = 96 cm² (cukup). Uji (2) saja: p + l = 20 dan p − l = 4 → 2p = 24 → p = 12 dan l = 8, luas juga tunggal = 96 cm² (cukup). Jadi masing-masing pernyataan saja sudah cukup (Kunci D).',
      },
    ],
    referenceSource: 'Modul Penalaran Kuantitatif & Kecukupan Data HOTS BKN',
  },
  {
    id: 'tiu-perbandingan-biaya',
    category: 'TIU',
    subcategory: 'Analisis Perbandingan Biaya',
    group: 'Numerik',
    title: 'Analisis Perbandingan Biaya, Tarif Bertingkat & Efisiensi Paket',
    estimatedMinutes: 17,
    summary:
      'Mengevaluasi alternatif tarif multi-komponen (biaya tetap + variabel, diskon bertingkat, PPN, biaya lembur/ongkir, harga per satuan efektif, dan titik impas) untuk menentukan pilihan paling hemat.',
    objectives: [
      'Menghitung total biaya sebenarnya dari tabel tarif yang mencampurkan biaya tetap (abonemen/admin/sewa dasar) dan biaya variabel (per unit/kg/km/jam).',
      'Membandingkan diskon tunggal, diskon bertingkat (d₁ + d₂), cashback terbatas kuota maksimal, serta penambahan pajak PPN dengan urutan hitung yang benar.',
      'Menentukan opsi paling efisien berdasarkan harga per unit efektif (Rp/kg, Rp/lembar, Rp/peserta) dan menghitung titik impas (break-even point) antar skema.',
    ],
    concepts: [
      'Anatomi Soal Analisis Perbandingan Biaya BKN: Soal menyajikan tabel berisi 3 hingga 5 vendor, paket langganan, rute pengiriman, atau jasa sewa dengan komponen harga berbeda-beda. Jebakan utamanya terletak pada harga pokok yang terlihat murah di awal, tetapi membengkak saat ditambah biaya tersembunyi (ongkir, biaya admin, lembur, PPN, atau batas kuota gratis).',
      'Lima Komponen Biaya yang Wajib Dijumlahkan: Total Biaya = (1) Biaya Tetap / Dasar + (2) Biaya Variabel × Kuantitas Kebutuhan + (3) Biaya Kelebihan Kuota / Lembur + (4) Ongkos Kirim / Administrasi − (5) Potongan Diskon / Cashback (perhatikan batas maksimum potongan!). Jika ada pajak PPN, kenakan PPN pada harga setelah diskon kecuali dinyatakan lain.',
      'Harga Satuan Efektif untuk Paket Berbeda Isi: Jika Vendor A menjual paket 800 gram seharga Rp24.000 sedangkan Vendor B menjual 1,2 kg seharga Rp33.000, jangan bandingkan harga per bungkus—samakan ke harga per satuan standar (A = Rp30.000/kg vs B = Rp27.500/kg → B lebih hemat).',
      'Titik Impas (Break-Even) Antar Paket: Saat membandingkan Paket A (biaya awal F_A lebih tinggi, tarif per unit V_A lebih rendah) melawan Paket B (F_B lebih rendah, V_B lebih mahal), ambang batas jumlah pemakaian n adalah n = (F_A − F_B) / (V_B − V_A). Di atas n, Paket A otomatis lebih murah.',
    ],
    conceptVisuals: [
      {
        caption: 'Simulasi Perbandingan 3 Vendor Pengadaan Perlengkapan (Kebutuhan: 40 Paket):',
        tablePrompt: {
          caption: 'Perbandingan Komponen Biaya Total untuk Pesanan 40 Unit',
          headers: ['Vendor', 'Harga/Unit', 'Diskon', 'Ongkir/Admin', 'Total Bayar'],
          rows: [
            ['Vendor A', 'Rp50.000', '10% (min 30 unit)', 'Rp120.000', 'Rp1.920.000'],
            ['Vendor B', 'Rp48.000', 'Tidak ada', 'Gratis ongkir', 'Rp1.920.000'],
            ['Vendor C', 'Rp52.000', '15% (semua unit)', 'Rp80.000', 'Rp1.848.000'],
          ],
          highlightCells: [[2, 4]],
        },
        visual: {
          kind: 'order-slots',
          title: 'Urutan Efisiensi Biaya dari Termurah ke Termahal (40 Unit)',
          orientation: 'horizontal',
          slots: [
            { pos: '#1 Hemat', label: 'Vendor C (Rp1.848.000)', highlight: true },
            { pos: '#2 Seri', label: 'Vendor A & B (Rp1.920.000)' },
          ],
          constraints: [
            'Harga satuan awal Vendor C tampak paling mahal (Rp52.000), tetapi diskon 15% menjadikannya termurah.',
            'Selisih hemat Vendor C terhadap A dan B sebesar Rp72.000.',
          ],
        },
      },
    ],
    keyPoints: [
      'Jangan terkecoh oleh "Gratis Ongkir" atau "Harga Satuan Paling Rendah" sebelum seluruh diskon, pajak, dan batas maksimal kuota dihitung tuntas.',
      'Untuk diskon bertingkat seperti 20% + 10%, persentase total efektif BUKAN 30%, melainkan sisa bayar 0,8 × 0,9 = 0,72 (diskon efektif 28%).',
      'Saat menghitung biaya kelebihan jam/berat/peserta, kurangi dulu kebutuhan total dengan kuota paket dasar (sisanya saja yang dikali tarif tambahan).',
    ],
    formulasOrStrategies: [
      'Diskon bertingkat d₁ lalu d₂: Harga Akhir = Harga Awal × (1 − d₁) × (1 − d₂).',
      'Jika ada batas maksimum potongan ("diskon 30% maks. Rp50.000"), selalu hitung min(persen × belanja, plafon maksimal).',
      'Gunakan pembulatan kasar terlebih dulu untuk mencoret vendor yang jelas jauh lebih mahal, lalu hitung tepat 2 vendor terketat.',
    ],
    examples: [
      'Contoh Diskon Terplafon: Belanja Rp400.000 dengan promo "Diskon 25% maks. Rp70.000". Nilai 25% × 400.000 = Rp100.000 melebihi plafon, sehingga potongan tetap Rp70.000 (bayar Rp330.000).',
      'Contoh Tarif Bertingkat: Sewa aula 4 jam pertama Rp1.500.000, lembur Rp300.000/jam. Pemakaian 7 jam membayar Rp1.500.000 + (7 − 4) × Rp300.000 = Rp2.400.000.',
    ],
    sampleQuestion: {
      question:
        'Panitia diklat membutuhkan 100 paket konsumsi rapat selama 1 hari. Berdasarkan tabel penawaran empat katering berikut, katering manakah yang memberikan total biaya PALING HEMAT untuk tepat 100 paket?',
      tablePrompt: {
        caption: 'Penawaran Harga Paket Konsumsi (Kebutuhan = 100 Paket)',
        headers: ['Katering', 'Harga/Paket', 'Promo / Diskon', 'Biaya Antar'],
        rows: [
          ['Katering Prima', 'Rp35.000', 'Diskon 10% semua paket', 'Rp150.000'],
          ['Katering Segar', 'Rp34.000', 'Beli 4 gratis 1', 'Rp180.000'],
          ['Katering Harmoni', 'Rp32.000', 'Tidak ada diskon', 'Gratis antar'],
          ['Katering Nusantara', 'Rp36.000', 'Diskon 15% (maks. Rp400.000)', 'Rp100.000'],
        ],
      },
      options: [
        'A. Katering Prima',
        'B. Katering Segar',
        'C. Katering Harmoni',
        'D. Katering Nusantara',
        'E. Prima dan Harmoni sama murahnya',
      ],
      answerLabel: 'B. Katering Segar',
      correctIndex: 1,
      explanation:
        'Hitung total biaya tepat 100 paket: (1) Prima: 100 × 35.000 × 0,9 + 150.000 = 3.150.000 + 150.000 = Rp3.300.000; (2) Segar ("beli 4 gratis 1" artinya tiap 5 paket cukup bayar 4 → untuk 100 paket bayar 80 paket): 80 × 34.000 + 180.000 = 2.720.000 + 180.000 = Rp2.900.000; (3) Harmoni: 100 × 32.000 + 0 = Rp3.200.000; (4) Nusantara: 15% × 3.600.000 = 540.000 tetapi plafon maks Rp400.000 → 3.600.000 − 400.000 + 100.000 = Rp3.300.000. Paling hemat adalah Katering Segar (Rp2.900.000).',
    },
    extraSampleQuestions: [
      {
        question:
          'Sebuah instansi akan menyewa mobil operasional selama 10 jam dengan estimasi jarak tempuh 120 km. Dari empat paket rental berikut, berapakah selisih biaya antara paket PALING HEMAT dan paket PALING MAHAL?',
        tablePrompt: {
          caption: 'Tabel Tarif Rental Mobil (Kebutuhan: 10 Jam, 120 Km)',
          headers: ['Rental', 'Tarif Dasar (6 Jam)', 'Lembur / Jam (>6 Jam)', 'Tambahan BBM'],
          rows: [
            ['Rental A', 'Rp400.000', 'Rp60.000/jam', 'Sudah termasuk (all-in)'],
            ['Rental B', 'Rp350.000', 'Rp50.000/jam', 'Rp1.500/km'],
            ['Rental C', 'Rp500.000 (kuota 10 jam)', 'Rp75.000/jam', 'Rp100.000 flat'],
            ['Rental D', 'Rp380.000', 'Rp45.000/jam', 'Rp150.000 flat'],
          ],
        },
        options: ['A. Rp90.000', 'B. Rp110.000', 'C. Rp130.000', 'D. Rp150.000', 'E. Rp170.000'],
        answerLabel: 'C. Rp130.000',
        correctIndex: 2,
        explanation:
          'Kelebihan waktu untuk paket 6 jam adalah 10 − 6 = 4 jam. Total tiap rental: (A) 400.000 + 4(60.000) + 0 = Rp640.000; (B) 350.000 + 4(50.000) + 120(1.500) = 550.000 + 180.000 = Rp730.000; (C) karena kuota dasar sudah 10 jam, lembur = 0 → 500.000 + 100.000 = Rp600.000; (D) 380.000 + 4(45.000) + 150.000 = 380.000 + 180.000 + 150.000 = Rp710.000. Termurah = Rental C (Rp600.000), Termahal = Rental B (Rp730.000). Selisih = 730.000 − 600.000 = Rp130.000.',
      },
      {
        question:
          'Perusahaan memilih paket berlangganan internet kantor. Paket Hemat mematok biaya tetap Rp200.000/bulan plus Rp5.000 per GB pemakaian tambahan, sedangkan Paket Bisnis mematok biaya tetap Rp380.000/bulan plus Rp2.000 per GB pemakaian tambahan. Mulai pemakaian berapa GB keduanya tepat memiliki total tagihan yang SAMA (titik impas)?',
        tablePrompt: {
          caption: 'Perbandingan Skema Biaya Tetap vs Variabel',
          headers: ['Skema Paket', 'Biaya Tetap / Bulan', 'Biaya Tambahan / GB'],
          rows: [
            ['Paket Hemat', 'Rp200.000', 'Rp5.000 / GB'],
            ['Paket Bisnis', 'Rp380.000', 'Rp2.000 / GB'],
          ],
        },
        options: ['A. 45 GB', 'B. 50 GB', 'C. 60 GB', 'D. 75 GB', 'E. 90 GB'],
        answerLabel: 'C. 60 GB',
        correctIndex: 2,
        explanation:
          'Samakan total biaya kedua paket pada pemakaian x GB: 200.000 + 5.000x = 380.000 + 2.000x → 3.000x = 180.000 → x = 60 GB. Pada 60 GB, keduanya tepat menagih Rp500.000; di atas 60 GB, Paket Bisnis lebih murah.',
      },
    ],
    referenceSource: 'Modul Analisis Biaya, Tarif Bertingkat, & Optimasi Anggaran CAT BKN',
  },

  // FIGURAL
  {
    id: 'tiu-figural-analogi',
    category: 'TIU',
    subcategory: 'Analogi Gambar',
    group: 'Figural',
    title: 'Figural: Analogi Gambar',
    estimatedMinutes: 14,
    summary:
      'Mengidentifikasi transformasi serentak 2–4 atribut (bentuk poligon, rotasi jarum penunjuk emas, siklus corak arsiran, elemen pusat, dan aritmetika titik tepi) antara pasangan gambar 1 → 2 :: 3 → ?.',
    objectives: [
      'Melacak perubahan sudut rotasi searah maupun berlawanan jarum jam (kelipatan 45°, 90°, 135°, 180°, 225°) melalui posisi jarum penunjuk emas.',
      'Memetakan siklus perubahan corak isian (polos → bergaris diagonal → penuh/solid → polos), perubahan elemen pusat (garis ↔ titik ↔ kosong), serta penambahan/pengurangan sisi atau titik tepi.',
      'Menerapkan teknik eliminasi cepat atribut paling mencolok agar pengerjaan satu soal figural cukup di bawah 25 detik.',
    ],
    concepts: [
      'Prinsip Dasar Analogi Gambar (1 → 2 :: 3 → ?): Gambar 1 mengalami sekumpulan aturan transformasi hingga menjadi Gambar 2. Tugas Anda adalah mengekstrak aturan tersebut secara terpisah per atribut, lalu menerapkan aturan identik pada Gambar 3 untuk menghasilkan Gambar 4.',
      'Lapisan 1 — Bentuk & Jumlah Sisi Poligon: Amati apakah bentuk berubah mengikuti urutan jumlah sisi (Segitiga 3 → Persegi 4 → Segilima 5 → Segienam 6), berganti ke bangun simetris (Lingkaran, Belah Ketupat, Bintang, Tanda Plus), atau justru tetap mempertahankan bentuk yang sama sambil mengubah atribut lain.',
      'Lapisan 2 — Orientasi Sudut Jarum Penunjuk (Arah Jam): Anggap posisi tegak ke atas (jam 12) sebagai 0°. Putaran searah jarum jam bernilai positif: 45° (kanan-atas), 90° (kanan/jam 3), 135° (kanan-bawah), 180° (bawah/jam 6), 225° (kiri-bawah), 270° (kiri/jam 9), dan 315° (kiri-atas). Jika sudut melewati 360°, kurangi dengan 360° (misal 270° + 135° = 405° ≡ 45°). Untuk putaran berlawanan jarum jam (negatif), kurangkan sudutnya atau tambahkan 360° jika hasil negatif.',
      'Lapisan 3 — Siklus Corak Arsiran & Elemen Pusat: Corak bangun biasanya berputar dalam siklus 3 langkah: Polos (outline) → Bergaris diagonal (striped) → Penuh (solid) → kembali ke Polos. Periksa juga pusat bangun apakah garis emas berganti menjadi titik pusat emas atau menghilang.',
      'Lapisan 4 — Aritmetika Titik Tepi: Hitung titik hitam di sudut luar bingkai. Aturan tersering adalah penambahan konstan (+1, +2), pengurangan (−1, −2), atau pengali (×2). Dalam soal HOTS CAT BKN, ke-4 lapisan ini berubah bersamaan, sementara opsi pilihan tampil murni sebagai gambar tanpa keterangan teks.',
    ],
    conceptVisuals: [
      {
        caption:
          'Ilustrasi 1 — Analogi 4 Atribut Berubah Bersamaan (+1 sisi, +90° searah jarum jam, corak maju 1 tingkat, +1 titik tepi):',
        figural: {
          type: 'analogy',
          promptShapes: [
            { shape: 'square', rotation: 0, fill: 'outline', dots: 1, inner: 'line' },
            { shape: 'pentagon', rotation: 90, fill: 'striped', dots: 2, inner: 'line' },
            { shape: 'triangle', rotation: 180, fill: 'striped', dots: 3, inner: 'line' },
          ],
          optionShapes: [
            { shape: 'square', rotation: 270, fill: 'solid', dots: 4, inner: 'line' },
          ],
        },
        correctIndex: 0,
        visual: {
          kind: 'figural-breakdown',
          title: 'Bedah Transformasi: Persegi 0° Polos 1 Titik → Segilima 90° Bergaris 2 Titik',
          deltas: [
            'Bentuk +1 sisi: Segitiga (3) → Persegi (4)',
            'Sudut +90°: 180° (bawah) → 270° (kiri)',
            'Corak maju: Bergaris → Penuh',
            'Titik +1: 3 titik → 4 titik',
          ],
        },
      },
      {
        caption:
          'Ilustrasi 2 — Analogi Rotasi Berlawanan Jarum Jam (−90°), Pengurangan Titik (−2), dan Siklus Corak Mundur:',
        figural: {
          type: 'analogy',
          promptShapes: [
            { shape: 'hexagon', rotation: 180, fill: 'solid', dots: 5, inner: 'line' },
            { shape: 'pentagon', rotation: 90, fill: 'striped', dots: 3, inner: 'line' },
            { shape: 'pentagon', rotation: 45, fill: 'striped', dots: 4, inner: 'line' },
          ],
          optionShapes: [
            { shape: 'square', rotation: 315, fill: 'outline', dots: 2, inner: 'line' },
          ],
        },
        correctIndex: 0,
        visual: {
          kind: 'figural-breakdown',
          title: 'Bedah Rotasi Negatif (45° − 90° = −45° ≡ 315° Kiri-Atas)',
          deltas: [
            'Sisi −1: Segilima → Persegi',
            'Sudut −90°: 45° − 90° ≡ 315° (kiri-atas)',
            'Corak mundur: Bergaris → Polos',
            'Titik −2: 4 → 2 titik',
          ],
        },
      },
    ],
    keyPoints: [
      'Cek berurutan 4 atribut: (1) Bentuk/jumlah sisi bangun, (2) Arah sudut jarum penunjuk, (3) Corak arsiran + elemen pusat, (4) Jumlah titik tepi.',
      'Patokan sudut cepat: 0° (atas), 90° (kanan), 180° (bawah), 270° (kiri), sedangkan kelipatan ganjil 45° (45°, 135°, 225°, 315°) menunjuk posisi diagonal.',
      'Semua opsi tampil sebagai gambar visual murni tanpa label deskripsi teks, sehingga membiasakan mata memisahkan atribut adalah kunci kecepatan.',
    ],
    formulasOrStrategies: [
      'Strategi Eliminasi 3 Detik: Cek dulu atribut paling kontras (corak arsiran atau jumlah titik) untuk langsung mencoret 3 opsi pengecoh, baru pastikan bentuk bangun dan arah jarum penunjuk di 2 opsi tersisa.',
      'Jika bangun pada Gambar 1 dan 2 simetris (Lingkaran/Tanda Plus/Belah Ketupat), fokuskan perhatian pada jarum penunjuk emas atau titik tepi sebagai penentu rotasi.',
      'Jika sudut hasil penjumlahan ≥ 360°, kurangi 360°. Jika hasil pengurangan < 0°, tambahkan 360°.',
    ],
    examples: [
      'Contoh 1: Segitiga polos, 0°, 2 titik → Persegi bergaris, 135°, 4 titik. Polanya: sisi +1, sudut +135°, corak maju 1 tingkat, titik +2.',
      'Contoh 2: Lingkaran penuh, 270°, 6 titik → Lingkaran bergaris, 45°, 3 titik. Polanya: bentuk tetap, sudut +135° (270+135=405≡45°), corak mundur 1 tingkat, titik dibagi 2.',
      'Contoh 3: Segilima polos berpusat titik, 0°, 2 titik → Segienam polos berpusat garis, 180°, 4 titik. Polanya: sisi +1, elemen pusat bertukar titik → garis, sudut +180°, titik ×2.',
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
      options: ['A. Figur A', 'B. Figur B', 'C. Figur C', 'D. Figur D', 'E. Figur E'],
      correctIndex: 1,
      answerLabel: 'B. Figur B',
      explanation:
        'Dari gambar 1 ke gambar 2: jumlah sisi poligon +1, jarum penunjuk emas berputar +135°, siklus corak maju 1 tahap (polos → bergaris → penuh → polos), dan titik tepi +2. Diterapkan pada gambar 3 (Segilima penuh, 90°, 3 titik) menghasilkan Segienam polos bersudut 225° dengan 5 titik tepi (Figur B).',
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
    extraSampleQuestions: [
      {
        question:
          'Perhatikan pasangan acuan 1 → 2 yang memiliki arah putaran berlawanan jarum jam dan pengurangan titik tepi. Pilih figur yang tepat untuk 3 → ?.',
        figural: {
          type: 'analogy',
          promptShapes: [
            { shape: 'hexagon', rotation: 270, fill: 'solid', dots: 5, inner: 'line' },
            { shape: 'pentagon', rotation: 135, fill: 'striped', dots: 3, inner: 'line' },
            { shape: 'pentagon', rotation: 45, fill: 'striped', dots: 4, inner: 'line' },
          ],
          optionShapes: [
            { shape: 'square', rotation: 270, fill: 'outline', dots: 2, inner: 'line' },
            { shape: 'square', rotation: 180, fill: 'outline', dots: 2, inner: 'line' },
            { shape: 'square', rotation: 270, fill: 'solid', dots: 2, inner: 'line' },
            { shape: 'triangle', rotation: 270, fill: 'outline', dots: 2, inner: 'line' },
            { shape: 'square', rotation: 270, fill: 'outline', dots: 1, inner: 'line' },
          ],
        },
        options: ['A. Figur A', 'B. Figur B', 'C. Figur C', 'D. Figur D', 'E. Figur E'],
        correctIndex: 0,
        answerLabel: 'A. Figur A',
        explanation:
          'Dari 1 ke 2: sisi berkurang −1 (6→5), sudut berputar −135° berlawanan jarum jam (270°→135°), corak mundur (penuh → bergaris), titik −2 (5→3). Diterapkan pada gambar 3 (Segilima, 45°, bergaris, 4 titik): sisi menjadi Persegi (4), sudut 45° − 135° = −90° ≡ 270° (kiri), corak mundur menjadi polos, dan titik 4 − 2 = 2 (Figur A).',
        explanationVisual: {
          kind: 'figural-breakdown',
          title: 'Rotasi Berlawanan Jarum Jam & Mundur Corak (Kunci A)',
          deltas: [
            'Sisi poligon −1 (Segilima → Persegi)',
            'Sudut −135° (45° − 135° ≡ 270°)',
            'Corak mundur 1 tingkat (Bergaris → Polos)',
            'Titik tepi −2 (4 → 2 titik)',
          ],
        },
      },
      {
        question:
          'Pada pasangan berikut, perhatikan pertambahan sisi poligon, lompatan siklus corak, kelipatan titik tepi, dan pertukaran elemen pusat. Pilih figur pelengkap 3 → ?.',
        figural: {
          type: 'analogy',
          promptShapes: [
            { shape: 'triangle', rotation: 0, fill: 'outline', dots: 2, inner: 'dot' },
            { shape: 'pentagon', rotation: 0, fill: 'solid', dots: 4, inner: 'line' },
            { shape: 'square', rotation: 90, fill: 'striped', dots: 3, inner: 'dot' },
          ],
          optionShapes: [
            { shape: 'pentagon', rotation: 90, fill: 'outline', dots: 6, inner: 'line' },
            { shape: 'hexagon', rotation: 90, fill: 'outline', dots: 6, inner: 'line' },
            { shape: 'hexagon', rotation: 90, fill: 'solid', dots: 6, inner: 'line' },
            { shape: 'hexagon', rotation: 90, fill: 'outline', dots: 5, inner: 'line' },
            { shape: 'hexagon', rotation: 90, fill: 'outline', dots: 6, inner: 'dot' },
          ],
        },
        options: ['A. Figur A', 'B. Figur B', 'C. Figur C', 'D. Figur D', 'E. Figur E'],
        correctIndex: 1,
        answerLabel: 'B. Figur B',
        explanation:
          'Dari gambar 1 ke gambar 2: (1) jumlah sisi poligon bertambah +2 (Segitiga 3 → Segilima 5); (2) siklus corak maju 2 tingkat (polos → bergaris → penuh); (3) elemen pusat bertukar dari titik emas menjadi garis penunjuk emas dengan arah tetap; (4) jumlah titik tepi dikali 2 (2 → 4). Diterapkan pada gambar 3 (Persegi 4 sisi, bergaris, pusat titik, arah 90°, 3 titik): sisi menjadi 4 + 2 = 6 (Segienam), corak maju 2 tingkat (bergaris → penuh → polos), pusat menjadi garis penunjuk 90°, dan titik menjadi 3 × 2 = 6 titik (Figur B).',
        explanationVisual: {
          kind: 'figural-breakdown',
          title: 'Pertambahan +2 Sisi, Lompat Corak +2, & 2× Titik (Kunci B)',
          deltas: [
            'Sisi poligon +2 (Persegi 4 → Segienam 6)',
            'Corak maju 2 tingkat (Bergaris → Penuh → Polos)',
            'Elemen pusat bertukar (Titik → Garis emas 90°)',
            'Titik tepi ×2 (3 → 6 titik)',
          ],
        },
      },
    ],
    referenceSource: 'Modul Penalaran Spasial & Figural Standar CAT BKN',
  },
  {
    id: 'tiu-figural-ketidaksamaan',
    category: 'TIU',
    subcategory: 'Ketidaksamaan Gambar',
    group: 'Figural',
    title: 'Figural: Ketidaksamaan Gambar (Odd One Out)',
    estimatedMinutes: 14,
    summary:
      'Menemukan satu figur anomali dari lima pilihan gambar melalui analisis arah rotasi, paritas ganjil-genap, kesesuaian jumlah sisi–titik, aturan sudut terikat, hingga invarian bobot arsiran.',
    objectives: [
      'Menguji hipotesis aturan visual yang berlaku seragam pada tepat empat gambar sekaligus dan gagal tepat pada satu gambar anomali.',
      'Mendeteksi pola hubungan matematis tersembunyi di dalam masing-masing gambar (jumlah titik vs jumlah sisi, sudut vs sisi/titik, dan bobot corak + titik = konstan).',
      'Menghindari jebakan perbedaan permukaan (seperti bentuk bangun yang memang sengaja dibuat berbeda-beda di semua opsi).',
    ],
    concepts: [
      'Prinsip Ketidaksamaan Gambar (Odd One Out): Dari lima figur (A–E), Anda TIDAK sedang mencari figur yang paling "aneh" secara subjektif, melainkan mencari satu figur yang melanggar aturan objektif yang dipenuhi bersama oleh keempat figur lainnya.',
      'Jenis 1 — Kesamaan Atribut Tunggal atau Paritas: Pada tingkat dasar–menengah, keempat figur memiliki jumlah titik genap (2, 4, 6) atau sama-sama menunjuk arah rotasi diagonal (45°, 135°, 225°, 315°), sementara satu figur ganjil atau menunjuk arah sumbu utama (0°, 90°, 180°, 270°).',
      'Jenis 2 — Korespondensi Sisi & Titik: Pada tingkat menengah, seluruh bangun sengaja berbeda (misal Segitiga, Persegi, Segilima, Segienam, Belah Ketupat) agar Anda memeriksa hubungan internal seperti: jumlah titik = jumlah sisi bangun, atau jumlah titik = jumlah sisi − 1.',
      'Jenis 3 — Aturan Sudut Terikat (Rotasi = Fungsi Sisi atau Titik): Jarum penunjuk emas berputar sebanding dengan jumlah sisi atau titiknya, misalnya sudut = jumlah sisi × 45° (3→135°, 4→180°, 5→225°, 6→270°) atau sudut = jumlah titik × 90°.',
      'Jenis 4 — Hukum Invarian Bobot (Level Sulit HOTS): Tiap corak arsiran diberi nilai bobot tersembunyi: Polos = 1, Bergaris = 2, Penuh/Solid = 3. Pada empat figur, jumlah (bobot corak + jumlah titik tepi) selalu bernilai konstan yang sama (misal selalu = 6 atau selalu = 7), sementara tepat satu figur menghasilkan jumlah berbeda.',
    ],
    conceptVisuals: [
      {
        caption:
          'Ilustrasi 1 — Hukum Invarian Bobot (Polos=1, Bergaris=2, Penuh=3): Empat figur memenuhi Bobot + Titik = 6, sedangkan Figur E gagal (3 + 1 = 4):',
        figural: {
          type: 'odd-one-out',
          promptShapes: [],
          optionShapes: [
            { shape: 'triangle', rotation: 0, fill: 'outline', dots: 5, inner: 'line' },
            { shape: 'square', rotation: 90, fill: 'striped', dots: 4, inner: 'line' },
            { shape: 'pentagon', rotation: 180, fill: 'solid', dots: 3, inner: 'line' },
            { shape: 'hexagon', rotation: 270, fill: 'striped', dots: 4, inner: 'line' },
            { shape: 'star', rotation: 0, fill: 'solid', dots: 1, inner: 'line' },
          ],
        },
        correctIndex: 4,
        visual: {
          kind: 'figural-breakdown',
          title: 'Bedah Invarian Bobot: Polos(1) + 5 = 6 | Bergaris(2) + 4 = 6 | Penuh(3) + 3 = 6',
          sharedRule: 'Bobot Corak + Jumlah Titik = 6',
          anomalyReason:
            'Bintang penuh berbobot 3 dengan 1 titik hanya berjumlah 3 + 1 = 4 (bukan 6).',
        },
      },
      {
        caption:
          'Ilustrasi 2 — Aturan Sudut Terikat Jumlah Titik (Sudut = Titik × 90° mod 360°):',
        figural: {
          type: 'odd-one-out',
          promptShapes: [],
          optionShapes: [
            { shape: 'circle', rotation: 90, fill: 'outline', dots: 1, inner: 'line' },
            { shape: 'triangle', rotation: 180, fill: 'striped', dots: 2, inner: 'line' },
            { shape: 'square', rotation: 270, fill: 'solid', dots: 3, inner: 'line' },
            { shape: 'pentagon', rotation: 0, fill: 'outline', dots: 4, inner: 'line' },
            { shape: 'diamond', rotation: 180, fill: 'striped', dots: 3, inner: 'line' },
          ],
        },
        correctIndex: 4,
        visual: {
          kind: 'figural-breakdown',
          title: 'Bedah Sudut Terikat Titik (1→90°, 2→180°, 3→270°, 4→360°≡0°)',
          sharedRule: 'Sudut = Titik × 90°',
          anomalyReason:
            'Belah ketupat memiliki 3 titik (seharusnya 3×90° = 270° kiri), tetapi jarum menunjuk 180°.',
        },
      },
    ],
    keyPoints: [
      'Jika kelima gambar berbeda bentuk dan coraknya semua, JANGAN mencari perbedaan bentuk—hampir pasti aturannya adalah relasi matematis internal di dalam tiap figur.',
      'Hafal bobot standar corak untuk uji invarian: Polos = 1, Bergaris = 2, Penuh/Solid = 3.',
      'Pastikan aturan yang kamu temukan berlaku 100% pada keempat figur lainnya (tanpa pengecualian) sebelum mengunci jawaban.',
    ],
    formulasOrStrategies: [
      'Checklist Uji Cepat 4 Langkah: (1) Cek paritas & keseragaman arah jarum/elemen pusat → (2) Cek hubungan titik vs jumlah sisi → (3) Cek rumus sudut terhadap sisi/titik → (4) Uji invarian bobot corak (1/2/3) + jumlah titik.',
      'Hitung sisi dengan teliti: Segitiga (3), Persegi & Belah Ketupat (4), Segilima (5), Segienam (6).',
    ],
    examples: [
      'Contoh 1 (Sudut Terikat Sisi): Segitiga 135° (3×45°), Persegi 180° (4×45°), Segilima 225° (5×45°), Segienam 270° (6×45°), dan Belah Ketupat 90° (salah, 4×45° seharusnya 180°).',
      'Contoh 2 (Invarian Bobot): Empat figur memenuhi Bobot + Titik = 6 (Polos+5, Bergaris+4, Penuh+3), sedangkan figur ke-5 Penuh + 1 titik hanya berjumlah 4.',
      'Contoh 3 (Paritas Titik + Elemen Pusat): Empat figur bertitik genap memiliki elemen pusat garis emas, sedangkan satu figur bertitik ganjil justru memiliki elemen pusat garis emas atau sebaliknya.',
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
      options: ['A. Figur A', 'B. Figur B', 'C. Figur C', 'D. Figur D', 'E. Figur E'],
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
    extraSampleQuestions: [
      {
        question:
          'Uji hukum invarian bobot corak (Polos = 1, Bergaris = 2, Penuh = 3) terhadap jumlah titik tepi pada lima figur berikut. Manakah yang menyimpang?',
        figural: {
          type: 'odd-one-out',
          promptShapes: [],
          optionShapes: [
            { shape: 'triangle', rotation: 45, fill: 'outline', dots: 6, inner: 'line' },
            { shape: 'square', rotation: 135, fill: 'striped', dots: 5, inner: 'line' },
            { shape: 'pentagon', rotation: 225, fill: 'solid', dots: 4, inner: 'line' },
            { shape: 'circle', rotation: 315, fill: 'striped', dots: 5, inner: 'line' },
            { shape: 'hexagon', rotation: 45, fill: 'solid', dots: 2, inner: 'line' },
          ],
        },
        options: ['A. Figur A', 'B. Figur B', 'C. Figur C', 'D. Figur D', 'E. Figur E'],
        correctIndex: 4,
        answerLabel: 'E. Figur E',
        explanation:
          'Gunakan bobot Polos=1, Bergaris=2, Penuh=3 dan periksa (Bobot + Titik): A (1+6=7), B (2+5=7), C (3+4=7), D (2+5=7). Semua A–D berjumlah tepat 7 dan jarumnya menunjuk arah diagonal (45°, 135°, 225°, 315°). Sedangkan E (Penuh=3 + 2 titik = 5 ≠ 7) melanggar hukum invarian tersebut.',
        explanationVisual: {
          kind: 'figural-breakdown',
          title: 'Hukum Invarian Bobot Corak + Titik = 7 (Kunci E)',
          sharedRule: 'Polos(1)/Bergaris(2)/Penuh(3) + Titik = 7',
          anomalyReason:
            'Segienam penuh berbobot 3 dengan 2 titik hanya berjumlah 3 + 2 = 5 (seharusnya 4 titik agar = 7).',
        },
      },
      {
        question:
          'Perhatikan hubungan antara paritas jumlah titik (ganjil/genap) dan elemen pusat (titik emas vs garis emas) pada lima figur berikut. Pilih figur yang melanggar kesepakatan kelompok.',
        figural: {
          type: 'odd-one-out',
          promptShapes: [],
          optionShapes: [
            { shape: 'triangle', rotation: 0, fill: 'outline', dots: 2, inner: 'dot' },
            { shape: 'square', rotation: 90, fill: 'striped', dots: 3, inner: 'line' },
            { shape: 'pentagon', rotation: 0, fill: 'solid', dots: 4, inner: 'dot' },
            { shape: 'hexagon', rotation: 180, fill: 'outline', dots: 5, inner: 'line' },
            { shape: 'diamond', rotation: 90, fill: 'striped', dots: 4, inner: 'line' },
          ],
        },
        options: ['A. Figur A', 'B. Figur B', 'C. Figur C', 'D. Figur D', 'E. Figur E'],
        correctIndex: 4,
        answerLabel: 'E. Figur E',
        explanation:
          'Pada A–D berlaku aturan korespondensi: figur bertitik GENAP (2, 4) memiliki pusat TITIK emas, sedangkan figur bertitik GANJIL (3, 5) memiliki pusat GARIS emas. Figur E memiliki 4 titik (genap) tetapi justru memakai pusat GARIS emas.',
        explanationVisual: {
          kind: 'figural-breakdown',
          title: 'Korespondensi Paritas Titik & Elemen Pusat (Kunci E)',
          sharedRule: 'Titik Genap → Pusat Titik | Titik Ganjil → Pusat Garis',
          anomalyReason:
            'Belah ketupat memiliki 4 titik (genap) namun memakai elemen pusat garis, bukan titik.',
        },
      },
    ],
    referenceSource: 'Modul Klasifikasi Spasial & Invarian Figural HOTS',
  },
  {
    id: 'tiu-figural-serial',
    category: 'TIU',
    subcategory: 'Serial Gambar',
    group: 'Figural',
    title: 'Figural: Serial Gambar (Kelanjutan Pola)',
    estimatedMinutes: 14,
    summary:
      'Memprediksi gambar ke-5 dari deret visual 4 langkah melalui pelacakan siklus poligon, rotasi konstan maupun berakselerasi (+45°, +90°, +135°, +180°), siklus arsiran, dan deret titik Fibonacci maupun selang-seling.',
    objectives: [
      'Memisahkan pelacakan empat atribut sekaligus dari gambar 1 hingga gambar 4 secara sistematis tanpa tercampur.',
      'Menghitung rotasi berakselerasi (+45°, +90°, +135°, +180°, +225°) dan putaran berbalik arah (mod 360°).',
      'Mengenali pola titik non-monoton (selang-seling +2, −1) dan deret Fibonacci titik tepi (1, 1, 2, 3, 5).',
    ],
    concepts: [
      'Prinsip Serial Gambar (1 → 2 → 3 → 4 → ?): Berbeda dari Analogi yang hanya membandingkan 1 pasang, Serial menuntut pelacakan tren pertumbuhan atau perubahan antarlompatan sepanjang 4 bingkai berturut-turut untuk memprediksi bingkai ke-5.',
      'Pola 1 — Siklus Poligon Tertutup: Bangun sering bergerak bertambah +1 sisi (Segitiga 3 → Persegi 4 → Segilima 5 → Segienam 6) lalu kembali ke awal (Segitiga 3). Bisa juga bergantian antara dua bentuk tetap (A → B → A → B → A) atau bersiklus 3 bentuk (Lingkaran → Segitiga → Persegi → Lingkaran).',
      'Pola 2 — Rotasi Konstan vs Rotasi Berakselerasi: Jika selisih sudut antar langkah selalu sama (misal selalu −90°), cukup tambahkan langkah ke-4 dengan −90°. Namun pada soal HOTS BKN, loncatan sudutnya MEMBESAR bertingkat: misalnya +45° (1→2), +90° (2→3), +135° (3→4), maka langkah 4→5 wajib +180°! Ingat operasi modulo 360° (misal 270° + 180° = 450° ≡ 90°).',
      'Pola 3 — Pola Titik Non-Monoton & Fibonacci: Jangan mengira titik selalu +1 terus-menerus. Dua pola HOTS paling sering muncul: (a) Pola osilasi dua langkah seperti +2, −1, +2, −1 (contoh: 1 → 3 → 2 → 4 → 3); dan (b) Pola Fibonacci di mana banyak titik bingkai berikutnya adalah jumlah titik 2 bingkai sebelumnya (contoh: 1, 1, 2, 3 → 2+3 = 5 titik).',
      'Pola 4 — Teknik Sapuan Tunggal (One-Attribute-Per-Scan): Jangan pernah mencoba memprediksi keempat atribut sekaligus dalam satu tatapan. Lakukan 4 sapuan cepat 2 detik: sapuan bangun → sapuan corak → sapuan titik → sapuan sudut jarum emas.',
    ],
    conceptVisuals: [
      {
        caption:
          'Ilustrasi 1 — Deret Akselerasi Sudut (+45°, +90°, +135°, +180° mod 360°) & Siklus Corak 3 Tingkat:',
        figural: {
          type: 'sequence',
          promptShapes: [
            { shape: 'circle', rotation: 0, fill: 'outline', dots: 1, inner: 'line' },
            { shape: 'circle', rotation: 45, fill: 'striped', dots: 2, inner: 'line' },
            { shape: 'circle', rotation: 135, fill: 'solid', dots: 3, inner: 'line' },
            { shape: 'circle', rotation: 270, fill: 'outline', dots: 4, inner: 'line' },
          ],
          optionShapes: [
            { shape: 'circle', rotation: 90, fill: 'striped', dots: 5, inner: 'line' },
          ],
        },
        correctIndex: 0,
        visual: {
          kind: 'figural-breakdown',
          title: 'Pelacakan Akselerasi Sudut: 270° + 180° = 450° ≡ 90° (Kanan)',
          stepLabels: ['+45°, +1 titik', '+90°, +1 titik', '+135°, +1 titik', '+180° (90°), +1 titik'],
        },
      },
      {
        caption:
          'Ilustrasi 2 — Deret Fibonacci Titik (1, 1, 2, 3 → 5) & Rotasi Mundur Konstan (−90°):',
        figural: {
          type: 'sequence',
          promptShapes: [
            { shape: 'triangle', rotation: 0, fill: 'solid', dots: 1, inner: 'line' },
            { shape: 'square', rotation: 270, fill: 'outline', dots: 1, inner: 'line' },
            { shape: 'pentagon', rotation: 180, fill: 'striped', dots: 2, inner: 'line' },
            { shape: 'hexagon', rotation: 90, fill: 'solid', dots: 3, inner: 'line' },
          ],
          optionShapes: [
            { shape: 'triangle', rotation: 0, fill: 'outline', dots: 5, inner: 'line' },
          ],
        },
        correctIndex: 0,
        visual: {
          kind: 'figural-breakdown',
          title: 'Bedah Fibonacci Titik & Siklus Poligon Kembali ke Segitiga',
          stepLabels: ['−90°, 1 titik', '−90°, 1+1=2 titik', '−90°, 1+2=3 titik', '↺ Segitiga, −90°, 2+3=5 titik'],
        },
      },
    ],
    keyPoints: [
      'Catat sudut tiap bingkai dalam derajat standar searah jarum jam (0°, 45°, 90°, 135°, 180°, 225°, 270°, 315°) lalu hitung selisihnya sebelum menebak langkah ke-5.',
      'Jika bentuk poligon sudah mencapai Segienam (6 sisi), langkah berikutnya sering kembali bersiklus ke Segitiga (3 sisi).',
      'Jika jumlah titik melambat lalu naik cepat (1, 1, 2, 3), uji penjumlahan Fibonacci (n₋₂ + n₋₁).',
    ],
    formulasOrStrategies: [
      'Uji atribut tercepat (bentuk bangun & corak arsiran) untuk menyaring 3 opsi pengecoh dalam 5 detik, lalu verifikasi presisi sudut modulo 360° dan pola titik tepi.',
      'Untuk rotasi berlawanan jarum jam (−90° atau −45°), urutannya: 0° → 315° → 270° → 225° → 180° → 135° → 90° → 45°.',
    ],
    examples: [
      'Contoh 1 (Akselerasi +45°): Sudut 0° → 45° (+45°) → 135° (+90°) → 270° (+135°) → 90° (+180°, karena 270+180 = 450 ≡ 90°).',
      'Contoh 2 (Osilasi Titik): Titik 2 → 4 (+2) → 3 (−1) → 5 (+2) → 4 (−1).',
      'Contoh 3 (Fibonacci Titik): Titik 1 → 1 → 2 → 3 → 5 (suku ke-5 = 2 + 3).',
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
      options: ['A. Figur A', 'B. Figur B', 'C. Figur C', 'D. Figur D', 'E. Figur E'],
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
    extraSampleQuestions: [
      {
        question:
          'Amati pola Fibonacci pada jumlah titik tepi dan putaran konstan jarum emas berikut. Figur manakah yang melengkapi urutan ke-5?',
        figural: {
          type: 'sequence',
          promptShapes: [
            { shape: 'circle', rotation: 45, fill: 'outline', dots: 1, inner: 'line' },
            { shape: 'triangle', rotation: 315, fill: 'striped', dots: 1, inner: 'line' },
            { shape: 'square', rotation: 225, fill: 'solid', dots: 2, inner: 'line' },
            { shape: 'circle', rotation: 135, fill: 'outline', dots: 3, inner: 'line' },
          ],
          optionShapes: [
            { shape: 'triangle', rotation: 45, fill: 'striped', dots: 4, inner: 'line' },
            { shape: 'triangle', rotation: 45, fill: 'striped', dots: 5, inner: 'line' },
            { shape: 'triangle', rotation: 90, fill: 'striped', dots: 5, inner: 'line' },
            { shape: 'triangle', rotation: 45, fill: 'solid', dots: 5, inner: 'line' },
            { shape: 'square', rotation: 45, fill: 'striped', dots: 5, inner: 'line' },
          ],
        },
        options: ['A. Figur A', 'B. Figur B', 'C. Figur C', 'D. Figur D', 'E. Figur E'],
        correctIndex: 1,
        answerLabel: 'B. Figur B',
        explanation:
          '(1) Siklus 3 bangun: Lingkaran → Segitiga → Persegi → Lingkaran → kembali ke Segitiga; (2) Sudut konstan −90° berlawanan jarum jam: 45° → 315° → 225° → 135° → 45°; (3) Arsiran berputar polos → bergaris → penuh → polos → bergaris; (4) Jumlah titik mengikuti Fibonacci: 1, 1, 2, 3 → 2 + 3 = 5 titik. Jadi jawaban tepat adalah Figur B.',
        explanationVisual: {
          kind: 'figural-breakdown',
          title: 'Serial Siklus 3 Bangun + Fibonacci Titik (Kunci B)',
          stepLabels: [
            '−90°, 1 titik',
            '−90°, 1+1=2 titik',
            '−90°, 1+2=3 titik',
            '↺∆, −90°, 2+3=5 titik',
          ],
        },
      },
      {
        question:
          'Pada deret gambar berikut, perhatikan pertukaran dua arah rotasi bergantian (+135° lalu −45°) dan pergeseran bentuk bangunnya. Pilih figur ke-5.',
        figural: {
          type: 'sequence',
          promptShapes: [
            { shape: 'square', rotation: 0, fill: 'solid', dots: 6, inner: 'line' },
            { shape: 'diamond', rotation: 135, fill: 'solid', dots: 5, inner: 'line' },
            { shape: 'square', rotation: 90, fill: 'striped', dots: 4, inner: 'line' },
            { shape: 'diamond', rotation: 225, fill: 'striped', dots: 3, inner: 'line' },
          ],
          optionShapes: [
            { shape: 'square', rotation: 180, fill: 'outline', dots: 2, inner: 'line' },
            { shape: 'square', rotation: 0, fill: 'outline', dots: 2, inner: 'line' },
            { shape: 'square', rotation: 180, fill: 'striped', dots: 2, inner: 'line' },
            { shape: 'diamond', rotation: 180, fill: 'outline', dots: 2, inner: 'line' },
            { shape: 'square', rotation: 180, fill: 'outline', dots: 1, inner: 'line' },
          ],
        },
        options: ['A. Figur A', 'B. Figur B', 'C. Figur C', 'D. Figur D', 'E. Figur E'],
        correctIndex: 0,
        answerLabel: 'A. Figur A',
        explanation:
          '(1) Bangun bergantian Persegi ↔ Belah Ketupat → ke-5 adalah Persegi; (2) Sudut bergantian +135° lalu −45°: 0° (+135°) → 135° (−45°) → 90° (+135°) → 225° (−45°) → 180°; (3) Corak berubah tiap 2 langkah (Penuh, Penuh, Bergaris, Bergaris → Polos); (4) Titik berkurang −1 tiap langkah (6 → 5 → 4 → 3 → 2). Figur tepat adalah A.',
        explanationVisual: {
          kind: 'figural-breakdown',
          title: 'Pola Rotasi Bergantian (+135°, −45°) & Corak Berpasangan (Kunci A)',
          stepLabels: [
            '+135°, −1 titik',
            '−45°, −1 titik',
            '+135°, −1 titik',
            '−45° (180°), Polos, 2 titik',
          ],
        },
      },
    ],
    referenceSource: 'Modul Penalaran Deret Spasial CAT BKN',
  },
  {
    id: 'tiu-figural-pola-visual',
    category: 'TIU',
    subcategory: 'Pola Visual',
    group: 'Figural',
    title: 'Figural: Pola Visual & Matriks Gambar',
    estimatedMinutes: 15,
    summary:
      'Menyelesaikan matriks figur 3×3 yang menggabungkan hukum Latin-Square bentuk & corak, pergeseran sudut 2 arah (baris dan kolom), perubahan elemen pusat, serta operasi aritmetika titik tepi.',
    objectives: [
      'Membaca distribusi Latin-Square (setiap baris dan setiap kolom memuat himpunan tepat 3 bentuk dan 3 corak tanpa pengulangan).',
      'Memverifikasi aturan rotasi 2-arah (pergeseran horizontal antarkolom sekaligus pergeseran vertikal antarbaris) secara silang.',
      'Mendeteksi hukum aritmetika titik antarkolom (K₃ = K₁ + K₂, K₃ = K₁ − K₂, atau permutasi jumlah tetap = 6).',
    ],
    concepts: [
      'Anatomi Matriks Figur 3×3: Disediakan 8 kotak berisi gambar (Baris 1: K1–K3, Baris 2: K1–K3, Baris 3: K1–K2) dan 1 kotak kosong (?) di pojok kanan bawah (Baris 3 Kolom 3). Anda harus memadukan pembacaan horizontal (kiri → kanan) dan vertikal (atas → bawah).',
      'Hukum 1 — Latin-Square Bentuk, Corak, & Elemen Pusat: Dalam satu baris maupun satu kolom, tiga atribut kategori (misalnya Lingkaran–Segitiga–Persegi, Polos–Bergaris–Penuh, atau pusat Garis–Titik–Kosong) masing-masing muncul tepat satu kali. Dengan mengecek Baris 3 sekaligus Kolom 3, bentuk dan corak kotak (?) langsung terkunci dalam 2 detik.',
      'Hukum 2 — Rotasi 2-Arah (Uji Silang Baris & Kolom): Sudut jarum penunjuk berubah dengan selisih Δx tiap bergeser satu kolom ke kanan, dan selisih Δy tiap turun satu baris. Keuntungan besar matriks 3×3 adalah Anda bisa mengecek dua jalur sekaligus menuju kotak (?): dari B3K2 + Δx HARUS sama persis hasilnya dengan dari B2K3 + Δy.',
      'Hukum 3 — Aritmetika Titik Tepi Antarkolom: Jangan mengira jumlah titik selalu bertambah +1. Tiga hukum paling sering muncul di CAT BKN adalah: (a) Penjumlahan K₃ = K₁ + K₂; (b) Pengurangan K₃ = K₁ − K₂; atau (c) Permutasi Latin-Square angka titik {1, 2, 3} sehingga jumlah titik setiap baris dan kolom selalu = 6.',
    ],
    conceptVisuals: [
      {
        caption:
          'Ilustrasi 1 — Matriks 3×3 dengan Latin-Square Bentuk/Arsiran, Penjumlahan Titik (K₃ = K₁ + K₂), dan Rotasi (+90° Kanan, +45° Bawah):',
        figural: {
          type: 'matrix',
          promptShapes: [
            { shape: 'circle', rotation: 0, fill: 'outline', dots: 1, inner: 'line' },
            { shape: 'square', rotation: 90, fill: 'striped', dots: 2, inner: 'line' },
            { shape: 'triangle', rotation: 180, fill: 'solid', dots: 3, inner: 'line' },
            { shape: 'square', rotation: 45, fill: 'striped', dots: 2, inner: 'line' },
            { shape: 'triangle', rotation: 135, fill: 'solid', dots: 3, inner: 'line' },
            { shape: 'circle', rotation: 225, fill: 'outline', dots: 5, inner: 'line' },
            { shape: 'triangle', rotation: 90, fill: 'solid', dots: 1, inner: 'line' },
            { shape: 'circle', rotation: 180, fill: 'outline', dots: 4, inner: 'line' },
          ],
          optionShapes: [
            { shape: 'square', rotation: 270, fill: 'striped', dots: 5, inner: 'line' },
          ],
        },
        correctIndex: 0,
        visual: {
          kind: 'figural-breakdown',
          title: 'Bedah Matriks 3×3 Terisi Penuh (K₃ = K₁ + K₂ & Uji Silang Sudut)',
          matrixNotes: [
            'Latin-Square B3 (Segitiga, Lingkaran) & K3 (Segitiga, Lingkaran) → pasti Persegi Bergaris.',
            'Uji silang sudut: ke kanan +90° (180° + 90° = 270°) = ke bawah +45° (225° + 45° = 270°).',
            'Titik memenuhi K₃ = K₁ + K₂: B1 (1+2=3), B2 (2+3=5), B3 (1+4 = 5 titik).',
          ],
        },
      },
      {
        caption:
          'Ilustrasi 2 — Matriks 3×3 dengan Permutasi Titik Latin-Square {1, 2, 3} (Jumlah = 6) dan Pertukaran Elemen Pusat (Garis / Titik / Kosong):',
        figural: {
          type: 'matrix',
          promptShapes: [
            { shape: 'triangle', rotation: 0, fill: 'outline', dots: 1, inner: 'line' },
            { shape: 'pentagon', rotation: 90, fill: 'striped', dots: 2, inner: 'dot' },
            { shape: 'hexagon', rotation: 180, fill: 'solid', dots: 3, inner: 'none' },
            { shape: 'pentagon', rotation: 135, fill: 'striped', dots: 3, inner: 'dot' },
            { shape: 'hexagon', rotation: 225, fill: 'solid', dots: 1, inner: 'none' },
            { shape: 'triangle', rotation: 315, fill: 'outline', dots: 2, inner: 'line' },
            { shape: 'hexagon', rotation: 270, fill: 'solid', dots: 2, inner: 'none' },
            { shape: 'triangle', rotation: 0, fill: 'outline', dots: 3, inner: 'line' },
          ],
          optionShapes: [
            { shape: 'pentagon', rotation: 90, fill: 'striped', dots: 1, inner: 'dot' },
          ],
        },
        correctIndex: 0,
        visual: {
          kind: 'figural-breakdown',
          title: 'Bedah Latin-Square 4 Lapis (Bentuk, Corak, Titik {1,2,3}, & Elemen Pusat)',
          matrixNotes: [
            'Baris 3 sudah memuat (Segienam, Segitiga) → menyisakan Segilima Bergaris berpusat Titik Emas.',
            'Permutasi titik {1, 2, 3}: Baris 3 memuat (2, 3) dan Kolom 3 memuat (3, 2) → wajib 1 titik.',
            'Sudut +90° kanan & +135° bawah: 0° + 90° = 90° dan 315° + 135° = 450° ≡ 90°.',
          ],
        },
      },
    ],
    keyPoints: [
      'Prinsip Latin-Square membuat baris ke-3 dan kolom ke-3 langsung mengunci bentuk, corak arsiran, dan elemen pusat yang hilang.',
      'Selalu lakukan Uji Silang sudut: hasil hitung dari kiri (B3K2 + Δkolom) harus sama dengan hasil hitung dari atas (B2K3 + Δbaris).',
      'Untuk jumlah titik kolom ke-3, cek 3 pola tercepat: K₁ + K₂, |K₁ − K₂|, atau himpunan lengkap {1, 2, 3} (jumlah 6).',
    ],
    formulasOrStrategies: [
      'Langkah 1 (3 detik): Cari bentuk & corak yang belum ada di Baris 3 lalu coret opsi salah.',
      'Langkah 2 (5 detik): Bandingkan K1, K2, K3 di Baris 1 dan Baris 2 untuk mengunci rumus titik B3K3.',
      'Langkah 3 (5 detik): Hitung sudut dari B3K2 ke kanan dan cocokkan dari B2K3 ke bawah.',
    ],
    examples: [
      'Contoh 1 (Pengurangan Titik): Baris 1 (4, 2 → 2), Baris 2 (5, 2 → 3), Baris 3 (6, 1 → ?). Rumus K₃ = K₁ − K₂ memberi 6 − 1 = 5 titik.',
      'Contoh 2 (Penjumlahan Titik): Baris 1 (2, 1 → 3), Baris 2 (3, 2 → 5), Baris 3 (4, 2 → ?). Rumus K₃ = K₁ + K₂ memberi 4 + 2 = 6 titik.',
      'Contoh 3 (Latin-Square Titik): Setiap baris memuat {1, 2, 3}. Jika B3K1 = 3 dan B3K2 = 1, maka B3K3 wajib = 2 titik.',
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
      options: ['A. Figur A', 'B. Figur B', 'C. Figur C', 'D. Figur D', 'E. Figur E'],
      correctIndex: 1,
      answerLabel: 'B. Figur B',
      explanation:
        'Pada baris ke-3 dan kolom ke-3 (Latin-Square), bentuk yang tersisa adalah Segitiga dengan arsiran bergaris. Sudut garis penunjuk bertambah +135° ke kanan dan +90° ke bawah (315° + 135° = 450° ≡ 90°; uji silang dari atas: 0° + 90° = 90°). Sementara jumlah titik memenuhi K₃ = K₁ − K₂ → 6 − 1 = 5 titik. Jadi jawaban tepat adalah Figur B.',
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
    extraSampleQuestions: [
      {
        question:
          'Perhatikan matriks figur 3×3 di bawah ini yang menggabungkan penjumlahan titik antarkolom (K₃ = K₁ + K₂) dan rotasi 2 arah. Figur manakah yang melengkapi kotak (?)?',
        figural: {
          type: 'matrix',
          promptShapes: [
            { shape: 'square', rotation: 0, fill: 'outline', dots: 2, inner: 'line' },
            { shape: 'pentagon', rotation: 90, fill: 'striped', dots: 1, inner: 'line' },
            { shape: 'triangle', rotation: 180, fill: 'solid', dots: 3, inner: 'line' },
            { shape: 'pentagon', rotation: 90, fill: 'striped', dots: 3, inner: 'line' },
            { shape: 'triangle', rotation: 180, fill: 'solid', dots: 2, inner: 'line' },
            { shape: 'square', rotation: 270, fill: 'outline', dots: 5, inner: 'line' },
            { shape: 'triangle', rotation: 180, fill: 'solid', dots: 2, inner: 'line' },
            { shape: 'square', rotation: 270, fill: 'outline', dots: 4, inner: 'line' },
          ],
          optionShapes: [
            { shape: 'pentagon', rotation: 0, fill: 'striped', dots: 5, inner: 'line' },
            { shape: 'pentagon', rotation: 0, fill: 'solid', dots: 6, inner: 'line' },
            { shape: 'pentagon', rotation: 0, fill: 'striped', dots: 6, inner: 'line' },
            { shape: 'pentagon', rotation: 90, fill: 'striped', dots: 6, inner: 'line' },
            { shape: 'triangle', rotation: 0, fill: 'striped', dots: 6, inner: 'line' },
          ],
        },
        options: ['A. Figur A', 'B. Figur B', 'C. Figur C', 'D. Figur D', 'E. Figur E'],
        correctIndex: 2,
        answerLabel: 'C. Figur C',
        explanation:
          'Latin-Square Baris 3 (Segitiga, Persegi) & Kolom 3 (Segitiga, Persegi) menyisakan Segilima bercorak bergaris. Sudut rotasi bertambah +90° ke kanan maupun +90° ke bawah (270° + 90° = 360° ≡ 0°). Jumlah titik memenuhi K₃ = K₁ + K₂ (B1: 2+1=3, B2: 3+2=5, B3: 2+4 = 6 titik). Jawaban tepat adalah Figur C.',
        explanationVisual: {
          kind: 'figural-breakdown',
          title: 'Matriks Penjumlahan Titik & Rotasi +90° Dua Arah (Kunci C)',
          matrixNotes: [
            'Latin-Square B3 & K3 mengunci bangun Segilima bercorak bergaris.',
            'Sudut +90° kanan & bawah: 270° + 90° = 360° ≡ 0° (atas).',
            'Titik K₃ = K₁ + K₂ → 2 + 4 = 6 titik.',
          ],
        },
      },
      {
        question:
          'Pada matriks 3×3 berikut, perhatikan hukum Latin-Square pada bangun, corak, jumlah titik {1, 2, 3}, serta elemen pusatnya. Pilih figur yang tepat.',
        figural: {
          type: 'matrix',
          promptShapes: [
            { shape: 'circle', rotation: 45, fill: 'outline', dots: 1, inner: 'line' },
            { shape: 'triangle', rotation: 0, fill: 'striped', dots: 2, inner: 'dot' },
            { shape: 'square', rotation: 315, fill: 'solid', dots: 3, inner: 'none' },
            { shape: 'triangle', rotation: 180, fill: 'striped', dots: 3, inner: 'dot' },
            { shape: 'square', rotation: 135, fill: 'solid', dots: 1, inner: 'none' },
            { shape: 'circle', rotation: 90, fill: 'outline', dots: 2, inner: 'line' },
            { shape: 'square', rotation: 315, fill: 'solid', dots: 2, inner: 'none' },
            { shape: 'circle', rotation: 270, fill: 'outline', dots: 3, inner: 'line' },
          ],
          optionShapes: [
            { shape: 'triangle', rotation: 225, fill: 'striped', dots: 1, inner: 'dot' },
            { shape: 'triangle', rotation: 225, fill: 'striped', dots: 2, inner: 'dot' },
            { shape: 'triangle', rotation: 225, fill: 'outline', dots: 1, inner: 'dot' },
            { shape: 'triangle', rotation: 180, fill: 'striped', dots: 1, inner: 'dot' },
            { shape: 'triangle', rotation: 225, fill: 'striped', dots: 1, inner: 'line' },
          ],
        },
        options: ['A. Figur A', 'B. Figur B', 'C. Figur C', 'D. Figur D', 'E. Figur E'],
        correctIndex: 0,
        answerLabel: 'A. Figur A',
        explanation:
          'Setiap baris dan kolom memuat tepat 1 set: bangun (Lingkaran, Segitiga, Persegi), corak (Polos, Bergaris, Penuh), elemen pusat (Garis, Titik, Kosong), dan titik {1, 2, 3}. Baris 3 & Kolom 3 menyisakan Segitiga bergaris berpusat titik emas dengan 1 titik tepi. Cek rotasi: ke kanan −45° (270° − 45° = 225°), dan ke bawah +135° (90° + 135° = 225°). Figur tepat adalah A.',
        explanationVisual: {
          kind: 'figural-breakdown',
          title: 'Matriks Latin-Square Penuh + Uji Silang Sudut 225° (Kunci A)',
          matrixNotes: [
            'B3 & K3 sama-sama menyisakan Segitiga bergaris dengan elemen pusat titik emas.',
            'Permutasi titik {1, 2, 3} pada B3 (2, 3 → 1) & K3 (3, 2 → 1) mengunci tepat 1 titik tepi.',
            'Sudut orientasi: 270° − 45° = 225° (cocok dari atas: 90° + 135° = 225°).',
          ],
        },
      },
    ],
    referenceSource: 'Modul Matriks Spasial 3×3 & Geometri Visual HOTS',
  },
];
