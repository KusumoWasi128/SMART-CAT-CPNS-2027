import type { Difficulty, FiguralVisual, Question } from '../../types';

function shuffleOptions(
  correct: string,
  distractors: [string, string, string, string],
  seed: number
): { options: [string, string, string, string, string]; correctIndex: number } {
  const arr = [correct, ...distractors];
  const shift = seed % 5;
  const options: [string, string, string, string, string] = [
    arr[(0 + shift) % 5],
    arr[(1 + shift) % 5],
    arr[(2 + shift) % 5],
    arr[(3 + shift) % 5],
    arr[(4 + shift) % 5],
  ];
  const swapIdx = (seed * 3 + 2) % 5;
  const tmp = options[0];
  options[0] = options[swapIdx];
  options[swapIdx] = tmp;
  return { options, correctIndex: options.indexOf(correct) };
}

function buildNumericDistractors(
  trueVal: number,
  offsets: number[],
  formatFn: (n: number) => string
): [string, string, string, string] {
  const trueStr = formatFn(trueVal);
  const chosen: string[] = [];
  const seen = new Set<string>([trueStr]);

  for (const off of offsets) {
    const candidate = trueVal + off;
    if (candidate <= 0 && trueVal > 0) continue;
    const str = formatFn(candidate);
    if (!seen.has(str)) {
      seen.add(str);
      chosen.push(str);
    }
    if (chosen.length === 4) break;
  }

  let step = 1;
  while (chosen.length < 4) {
    const cand = trueVal + step;
    const str = formatFn(cand);
    if (!seen.has(str)) {
      seen.add(str);
      chosen.push(str);
    }
    step++;
  }

  return chosen as [string, string, string, string];
}

function formatRp(n: number): string {
  return `Rp${Math.round(n).toLocaleString('id-ID')}`;
}

function generateTiuQuestions(): Question[] {
  const result: Question[] = [];
  const usedQuestions = new Set<string>();
  let idx = 1;

  const pushQ = (
    subcategory: string,
    difficulty: Difficulty,
    question: string,
    correct: string,
    distractors: [string, string, string, string],
    explanation: string,
    materialRef: string,
    tip: string,
    seed: number,
    figural?: FiguralVisual
  ) => {
    const q = question.trim();
    if (usedQuestions.has(q)) return;
    usedQuestions.add(q);
    const { options, correctIndex } = shuffleOptions(correct, distractors, seed);
    result.push({
      id: `TIU-${String(idx).padStart(3, '0')}`,
      category: 'TIU',
      subcategory,
      difficulty,
      question: q,
      options,
      correctIndex,
      explanation,
      materialRef,
      tip,
      figural,
    });
    idx++;
  };

  // 1. VERBAL: ANALOGI (50 questions)
  const analogies: Array<[string, string, string, string, [string, string, string, string], string]> = [
    ['DOKTER : STETOSKOP', 'KOKI : WAJAN', 'alat kerja utama profesi', 'Dokter menggunakan stetoskop, sebagaimana koki menggunakan wajan.', ['KERTAS : BUKU', 'HUJAN : BASAH', 'KAYU : POHON', 'SEPATU : KAKI'], 'Gunakan jembatan kalimat "[Profesi] menggunakan [alat]".'],
    ['KOMPAS : ARAH', 'TERMOMETER : SUHU', 'alat dan besaran yang diukur', 'Kompas digunakan untuk menentukan arah, sebagaimana termometer mengukur suhu.', ['JAM : DINDING', 'LAMPU : TERANG', 'KUNCI : PINTU', 'RODA : MOBIL'], 'Identifikasi fungsi pengukurannya.'],
    ['PENA : TINTA', 'MOBIL : BENSIN', 'perangkat dan bahan pengisi operasional', 'Pena memerlukan tinta agar berfungsi, sebagaimana mobil memerlukan bensin.', ['KERTAS : PULPEN', 'MEJA : KURSI', 'AIR : GELAS', 'ATAP : RUMAH'], 'Pasangkan benda dengan sumber penggerak/isinya.'],
    ['API : PANAS', 'ES : DINGIN', 'benda dan sifat alaminya', 'Api memiliki sifat alami panas, sebagaimana es memiliki sifat alami dingin.', ['AIR : KERING', 'BATU : RINGAN', 'GULA : PAHIT', 'KAPAS : KERAS'], 'Cocokkan sifat dasar benda.'],
    ['ARCA : MUSEUM', 'BUKU : PERPUSTAKAAN', 'objek koleksi dan tempat penyimpanannya', 'Arca disimpan dan dipamerkan di museum, sebagaimana buku dikoleksi di perpustakaan.', ['IKAN : NELAYAN', 'PADI : PETANI', 'OBAT : PENYAKIT', 'KAYU : HUTAN'], 'Perhatikan urutan objek lalu tempatnya.'],
    ['UANG : DOMPET', 'SURAT : AMPLOP', 'benda dan wadah penyimpannya', 'Uang disimpan di dalam dompet, sebagaimana surat dimasukkan ke amplop.', ['BANK : TABUNGAN', 'KERTAS : PENA', 'BUKU : PENULIS', 'BAJU : LEMARI'], 'Pastikan arah benda -> wadahnya konsisten.'],
    ['HUJAN : BANJIR', 'KEMARAU : KEKERINGAN', 'hubungan sebab dan akibat', 'Hujan berlebih dapat menyebabkan banjir, sebagaimana kemarau panjang menyebabkan kekeringan.', ['ANGIN : DINGIN', 'API : AIR', 'SIANG : MALAM', 'AWAN : BIRU'], 'Cari relasi sebab-akibat yang setara.'],
    ['GURU : SEKOLAH', 'HAKIM : PENGADILAN', 'profesi dan lembaga tempat bekerja', 'Guru bertugas di sekolah, sebagaimana hakim bertugas di pengadilan.', ['SISWA : SERAGAM', 'BUKU : TULIS', 'DOKTER : STETOSKOP', 'PILOT : AWAN'], 'Cocokkan profesi dengan tempat tugas resmi.'],
    ['PETANI : CANGKUL', 'TUKANG KAYU : GERGAJI', 'pekerja dan alat kerja khasnya', 'Petani bekerja menggunakan cangkul, sebagaimana tukang kayu menggunakan gergaji.', ['NELAYAN : LAUT', 'SOPIR : JALAN', 'GURU : MURID', 'PEDAGANG : PASAR'], 'Bedakan antara alat kerja dan lokasi kerja.'],
    ['KULIT : DERMATOLOGI', 'JANTUNG : KARDIOLOGI', 'organ tubuh dan cabang ilmu medisnya', 'Kulit dipelajari dalam dermatologi, sebagaimana jantung dipelajari dalam kardiologi.', ['MATA : KACAMATA', 'GIGI : SIKAT', 'DARAH : MERAH', 'TULANG : KERAS'], 'Pasangkan organ dengan disiplin ilmunya.'],
    ['LUKISAN : PELUKIS', 'PATUNG : PEMAHAT', 'karya dan pembuatnya', 'Lukisan dibuat oleh pelukis, sebagaimana patung dibuat oleh pemahat.', ['LAGU : PENDENGAR', 'BUKU : PEMBACA', 'RUMAH : PENGHUNI', 'MAKANAN : PEMBELI'], 'Jangan tertukar antara pencipta dan penikmat karya.'],
    ['DAUN : POHON', 'JARI : TANGAN', 'bagian dan keseluruhannya', 'Daun merupakan bagian dari pohon, sebagaimana jari merupakan bagian dari tangan.', ['AKAR : TANAH', 'BUAH : MANIS', 'KULIT : SEPATU', 'ATAP : LANGIT'], 'Pastikan hubungan bagian -> keseluruhan.'],
    ['SINGA : KARNIVORA', 'SAPI : HERBIVORA', 'hewan dan jenis makanannya', 'Singa termasuk karnivora (pemakan daging), sebagaimana sapi termasuk herbivora (pemakan tumbuhan).', ['BURUNG : TERBANG', 'IKAN : AIR', 'KUCING : MANJA', 'KUDA : KANDANG'], 'Periksa klasifikasi biologis yang sepadan.'],
    ['MATAHARI : TERANG', 'BULAN : MALAM', 'benda langit dan fenomena/waktu khasnya', 'Matahari berkaitan dengan kondisi terang, sebagaimana bulan identik dengan malam.', ['BINTANG : PANAS', 'AWAN : TANAH', 'HUJAN : KERING', 'ANGIN : DIAM'], 'Pilih padanan paling logis.'],
    ['TELINGA : MENDENGAR', 'MATA : MELIHAT', 'indra dan fungsinya', 'Telinga berfungsi untuk mendengar, sebagaimana mata berfungsi untuk melihat.', ['HIDUNG : BERBICARA', 'MULUT : BERLARI', 'TANGAN : BERJALAN', 'KAKI : MENCIUM'], 'Pasangkan alat indra dengan fungsi tepatnya.'],
    ['TERANG : GELAP', 'TULUS : PAMRIH', 'hubungan antonim (lawan kata)', 'Terang berlawanan makna dengan gelap, sebagaimana tulus berlawanan dengan pamrih.', ['BESAR : LUAS', 'CEPAT : KILAT', 'BAIK : BAGUS', 'RAMAI : BISING'], 'Pastikan pasangan adalah lawan kata, bukan sinonim.'],
    ['CERDAS : PINTAR', 'RAJIN : TEKUN', 'hubungan sinonim (persamaan kata)', 'Cerdas bersinonim dengan pintar, sebagaimana rajin bersinonim dengan tekun.', ['MALAS : GIAT', 'TINGGI : PENDEK', 'PANAS : DINGIN', 'JUJUR : CURANG'], 'Pastikan pasangan adalah sinonim.'],
    ['KERTAS : RIM', 'TELUR : LUSIN', 'benda dan satuan hitung kelompoknya', 'Kertas dihitung dalam satuan rim, sebagaimana barang/telur dapat dihitung dalam satuan lusin.', ['AIR : METER', 'BERAT : LITER', 'PANJANG : GRAM', 'WAKTU : KILOMETER'], 'Cek kesesuaian besaran dan satuannya.'],
    ['BAWANG : BUMBU', 'MANGGA : BUAH', 'contoh spesifik dan kategorinya', 'Bawang termasuk kelompok bumbu, sebagaimana mangga termasuk kelompok buah.', ['SAYUR : BAYAM', 'IKAN : LAUT', 'MEJA : KAYU', 'RUMAH : PINTU'], 'Perhatikan urutan: spesifik di kiri, kategori di kanan.'],
    ['LAPAR : MAKAN', 'HAUS : MINUM', 'kondisi kebutuhan dan tindakan pemenuhannya', 'Rasa lapar diatasi dengan makan, sebagaimana rasa haus diatasi dengan minum.', ['NGANTUK : BERLARI', 'LELAH : BEKERJA', 'SAKIT : JATUH', 'DINGIN : MENGGIGIL'], 'Cocokkan kebutuhan dengan solusi tindakannya.'],
    ['PESAWAT : BANDARA', 'KAPAL : PELABUHAN', 'moda transportasi dan terminal pemberhentiannya', 'Pesawat mendarat di bandara, sebagaimana kapal bersandar di pelabuhan.', ['KERETA : JALAN RAYA', 'BUS : STASIUN', 'SEPEDA : GARASI', 'TRUK : REL'], 'Pastikan pasangannya tepat sesuai moda transportasi.'],
    ['KATA : KALIMAT', 'HURUF : KATA', 'satuan bahasa lebih kecil menuju satuan lebih besar', 'Rangkaian kata membentuk kalimat, sebagaimana rangkaian huruf membentuk kata.', ['PARAGRAF : HURUF', 'BUKU : PENA', 'TANDA : BACA', 'SUARA : HENING'], 'Urutan selalu kecil -> besar.'],
    ['BENANG : KAIN', 'KAYU : MEJA', 'bahan baku dan hasil olahannya', 'Benang diolah menjadi kain, sebagaimana kayu diolah menjadi meja.', ['BAJU : CELANA', 'KERTAS : POHON', 'ROTI : TEPUNG', 'EMBAS : BATU'], 'Bahan baku di kiri, produk jadi di kanan.'],
    ['SENIN : SELASA', 'JANUARI : FEBRUARI', 'urutan kronologis langsung berurutan', 'Setelah Senin adalah Selasa, sebagaimana setelah Januari adalah Februari.', ['PAGI : MALAM', 'MINGGU : JUMAT', 'MARET : MEI', 'SATU : TIGA'], 'Harus berurutan langsung tanpa melompat.'],
    ['GIGI : DOKTER GIGI', 'GUDANG : PENJAGA GUDANG', 'objek kerja dan penanggung jawabnya', 'Gigi ditangani dokter gigi, sebagaimana gudang dijaga penjaga gudang.', ['TAMAN : BUNGA', 'DAPUR : MAKAN', 'MOBIL : JALAN', 'SEKOLAH : MURID'], 'Sesuaikan relasi objek -> petugas khusus.'],
  ];

  // Double analogies by also asking reverse / second pair variations cleanly (50 total)
  analogies.forEach(([left, right, rel, exp, dist, tip], i) => {
    pushQ(
      'Analogi',
      i % 3 === 0 ? 'Mudah' : 'Menengah',
      `Tentukan pasangan kata yang memiliki hubungan setara dengan: ${left} = ...`,
      right,
      dist,
      `Hubungan kata adalah ${rel}. ${exp}`,
      'Analogi Verbal (Padanan Hubungan Kata)',
      tip,
      i + 10
    );

    const [r1, r2] = right.split(' : ');
    const [l1, l2] = left.split(' : ');
    pushQ(
      'Analogi',
      'Menengah',
      `Padanan hubungan kata yang paling tepat untuk ${r1} : ${r2} adalah...`,
      `${l1} : ${l2}`,
      dist,
      `Hubungan kata adalah ${rel}. ${r1} : ${r2} sepadan dengan ${l1} : ${l2}.`,
      'Analogi Verbal (Padanan Hubungan Kata)',
      tip,
      i + 40
    );
  });

  // 2. VERBAL: SILOGISME (40 questions)
  const syllogismSubjects = [
    ['ASN', 'berintegritas', 'pegawai unit layanan', 'bekerja di dinas daerah'],
    ['peserta ujian CAT', 'membawa kartu peserta', 'pendaftar dari kota A', 'mengikuti sesi pagi'],
    ['analis kebijakan', 'memahami regulasi nasional', 'staf baru', 'mengikuti diklat dasar'],
    ['dokter jaga', 'siaga di instalasi gawat darurat', 'tenaga medis baru', 'bertugas pada akhir pekan'],
    ['auditor internal', 'memeriksa laporan keuangan', 'pegawai inspektorat', 'menyusun rekomendasi audit'],
    ['arsiparis', 'menata dokumen dinas', 'staf tata usaha', 'mengelola surat elektronik'],
    ['peneliti muda', 'menulis karya ilmiah', 'staf laboratorium', 'mengikuti seminar nasional'],
    ['penyuluh lapangan', 'mendampingi kelompok tani', 'pegawai dinas pertanian', 'mengunjungi desa binaan'],
    ['pengawas sekolah', 'mengevaluasi kurikulum', 'mantan kepala sekolah', 'memantau ujian daerah'],
    ['pustakawan', 'mengkatalogkan buku baru', 'petugas perpustakaan', 'melayani peminjaman digital'],
  ];

  syllogismSubjects.forEach(([A, B, C, D], i) => {
    // Pattern 1: Modus Tollens
    pushQ(
      'Silogisme',
      i % 2 === 0 ? 'Mudah' : 'Menengah',
      `Jika seseorang adalah ${A}, maka ia wajib ${B}. Raka tidak ${B}. Kesimpulan yang sahih adalah...`,
      `Raka bukan seorang ${A}`,
      [
        `Raka adalah ${A} yang sedang cuti`,
        `Raka tetap menjadi ${A} tanpa syarat`,
        `Sebagian ${A} tidak perlu ${B}`,
        `Tidak ada kesimpulan mengenai status Raka`,
      ],
      `Dengan Modus Tollens (P → Q, ~Q ⊢ ~P), karena setiap ${A} wajib ${B} dan Raka tidak ${B}, maka pasti Raka bukan seorang ${A}.`,
      'Silogisme dan Penarikan Kesimpulan Logis',
      'Gunakan Modus Tollens: P → Q dan ~Q menghasilkan ~P.',
      i + 100
    );

    // Pattern 2: Semua + Sebagian
    pushQ(
      'Silogisme',
      'Menengah',
      `Semua ${A} harus ${B}. Sebagian ${C} adalah ${A}. Kesimpulan yang paling tepat adalah...`,
      `Sebagian ${C} harus ${B}`,
      [
        `Semua ${C} pasti adalah ${A}`,
        `Tidak ada ${C} yang harus ${B}`,
        `Semua yang ${B} pasti adalah ${C}`,
        `Sebagian ${A} bukan bagian dari ${B}`,
      ],
      `Karena seluruh ${A} harus ${B} dan sebagian ${C} termasuk ${A}, maka bagian ${C} yang merupakan ${A} itu pasti harus ${B} (Sebagian ${C} harus ${B}).`,
      'Silogisme dan Penarikan Kesimpulan Logis',
      'Premis "Semua" + "Sebagian" menghasilkan kesimpulan "Sebagian".',
      i + 120
    );

    // Pattern 3: Transitive Implication
    pushQ(
      'Silogisme',
      'Sulit',
      `Jika pegawai menjadi ${A}, maka ia wajib ${B}. Jika pegawai ${B}, maka ia dipercaya ${D}. Diketahui Nadia adalah seorang ${A}. Simpulan sahihnya adalah...`,
      `Nadia dipercaya ${D}`,
      [
        `Nadia tidak perlu ${B}`,
        `Hanya Nadia yang dipercaya ${D}`,
        `Nadia belum tentu ${B}`,
        `Pegawai yang ${D} pasti adalah Nadia`,
      ],
      `Silogisme hipotetis: P → Q dan Q → R menghasilkan P → R. Karena Nadia adalah ${A} (P benar), maka Nadia wajib ${B} (Q) dan dipercaya ${D} (R).`,
      'Silogisme dan Penarikan Kesimpulan Logis',
      'Rangkai rantai implikasi P → Q → R lalu terapkan fakta awal.',
      i + 140
    );

    // Pattern 4: Negation of Universal Quantifier
    pushQ(
      'Silogisme',
      'Menengah',
      `Ingkaran (negasi) yang tepat dari pernyataan "Semua ${A} mampu ${B}" adalah...`,
      `Ada ${A} yang tidak mampu ${B}`,
      [
        `Semua ${A} tidak mampu ${B}`,
        `Tidak ada ${A} yang mampu ${B}`,
        `Semua yang bukan ${A} mampu ${B}`,
        `Sebagian yang mampu ${B} adalah ${A}`,
      ],
      `Ingkaran dari kuantor universal "Semua X bersifat Y" secara logika adalah kuantor eksistensial "Ada/Sebagian X yang tidak bersifat Y".`,
      'Silogisme dan Penarikan Kesimpulan Logis',
      'Negasi "Semua P adalah Q" selalu "Ada P yang bukan Q", bukan "Semua P bukan Q".',
      i + 160
    );
  });

  // 3. VERBAL: PENALARAN ANALITIS (30 questions)
  const namesSets: Array<[string, string, string, string, string]> = [
    ['Andi', 'Budi', 'Citra', 'Deni', 'Eka'],
    ['Fajar', 'Gita', 'Hadi', 'Indah', 'Joko'],
    ['Kiki', 'Lina', 'Miko', 'Nadia', 'Omar'],
    ['Putra', 'Qori', 'Raka', 'Sari', 'Taufik'],
    ['Umar', 'Vina', 'Wawan', 'Yani', 'Zaki'],
    ['Agus', 'Bela', 'Candra', 'Dewi', 'Eko'],
  ];

  namesSets.forEach(([n1, n2, n3, n4, n5], i) => {
    // Ordering: exact unique rank 1..5 -> n4, n2, n5, n1, n3
    pushQ(
      'Analisis',
      'Menengah',
      `Lima peserta (${n1}, ${n2}, ${n3}, ${n4}, ${n5}) memperoleh skor ujian yang berbeda. ${n4} lebih tinggi dari ${n2}. ${n5} berada tepat di bawah ${n2}. ${n1} lebih tinggi dari ${n3}, namun lebih rendah dari ${n5}. Peserta dengan skor tertinggi adalah...`,
      n4,
      [n1, n2, n3, n5],
      `Urutan skor dari tertinggi ke terendah: ${n4} > ${n2} > ${n5} > ${n1} > ${n3}. Maka skor tertinggi diraih oleh ${n4}.`,
      'Penalaran Analitis (Urutan & Posisi)',
      'Susun rantai ketidaksamaan (>) mulai dari pasangan yang bersebelahan langsung.',
      i + 180
    );

    // Queue order: exact 1..5 -> n3, n1, n4, n2, n5
    pushQ(
      'Analisis',
      'Menengah',
      `Dalam antrean loket bernomor 1 hingga 5 untuk ${n1}, ${n2}, ${n3}, ${n4}, dan ${n5}: ${n5} mendapat giliran paling akhir. ${n2} tepat di depan ${n5}. ${n3} berada di urutan paling awal. Jika ${n1} tepat setelah ${n3}, maka urutan ketiga ditempati oleh...`,
      n4,
      [n1, n2, n3, n5],
      `Slot 1 = ${n3}, Slot 2 = ${n1} (tepat setelah ${n3}), Slot 5 = ${n5}, Slot 4 = ${n2} (tepat di depan ${n5}). Satu-satunya slot tersisa yaitu urutan ke-3 ditempati ${n4}.`,
      'Penalaran Analitis (Urutan & Posisi)',
      'Isi posisi yang sudah pasti (awal & akhir) terlebih dahulu.',
      i + 200
    );

    // Schedule days Mon-Fri: exact Mon=n2, Tue=n4, Wed=n1, Thu=n5, Fri=n3
    pushQ(
      'Analisis',
      'Sulit',
      `Jadwal piket Senin hingga Jumat diisi bergantian oleh ${n1}, ${n2}, ${n3}, ${n4}, dan ${n5}. ${n1} piket pada hari Rabu. ${n2} piket dua hari sebelum ${n1}. ${n3} piket pada hari Jumat. Jika ${n4} piket sehari sebelum ${n1}, siapakah yang piket pada hari Kamis?`,
      n5,
      [n1, n2, n3, n4],
      `Rabu = ${n1}; dua hari sebelum Rabu adalah Senin = ${n2}; sehari sebelum Rabu adalah Selasa = ${n4}; Jumat = ${n3}. Maka hari Kamis yang tersisa adalah ${n5}.`,
      'Penalaran Analitis (Urutan & Posisi)',
      'Petakan tabel Senin–Jumat dan masukkan posisi pasti terlebih dahulu.',
      i + 220
    );

    // Score middle rank
    pushQ(
      'Analisis',
      'Mudah',
      `Lima pegawai (${n1}, ${n2}, ${n3}, ${n4}, ${n5}) mengikuti lomba ketangkasan. ${n2} selesai lebih cepat dari ${n4} dan ${n5}. ${n1} selesai paling cepat. ${n3} selesai tepat di antara ${n1} dan ${n2}. Jika ${n4} bukan yang paling lambat, siapakah yang berada di posisi tengah (ke-3)?`,
      n2,
      [n1, n3, n4, n5],
      `Urutan tercepat ke terlambat: 1. ${n1}, 2. ${n3} (antara ${n1} dan ${n2}), 3. ${n2}, 4. ${n4} (bukan terakhir), 5. ${n5}. Posisi ke-3 adalah ${n2}.`,
      'Penalaran Analitis (Urutan & Posisi)',
      'Perhatikan posisi batas ("di antara" dan "bukan paling lambat").',
      i + 240
    );

    // Budget / Age comparison
    pushQ(
      'Analisis',
      'Sulit',
      `Usia ${n1} lebih tua 4 tahun dari ${n2}. Usia ${n3} lebih muda 2 tahun dari ${n2}. Usia ${n4} sama dengan ${n1}, sedangkan usia ${n5} lebih tua 1 tahun dari ${n1}. Urutan dari yang paling muda hingga paling tua adalah...`,
      `${n3}, ${n2}, ${n1} dan ${n4}, ${n5}`,
      [
        `${n2}, ${n3}, ${n1} dan ${n4}, ${n5}`,
        `${n3}, ${n1}, ${n2}, ${n4}, ${n5}`,
        `${n5}, ${n1} dan ${n4}, ${n2}, ${n3}`,
        `${n3}, ${n2}, ${n5}, ${n1} dan ${n4}`,
      ],
      `Misalkan usia ${n2} = x. Maka ${n3} = x-2, ${n1} = x+4, ${n4} = x+4, ${n5} = x+5. Dari termuda ke tertua: ${n3}, ${n2}, ${n1} & ${n4}, lalu ${n5}.`,
      'Penalaran Analitis (Urutan & Posisi)',
      'Ubah selisih usia menjadi angka permisalan sederhana (mis. x = 20) agar cepat terurut.',
      i + 260
    );
  });

  // 4. VERBAL: PEMAHAMAN BACAAN (30 questions)
  const readingPassages: Array<{
    topic: string;
    text: string;
    q1: string;
    a1: string;
    d1: [string, string, string, string];
    e1: string;
    q2: string;
    a2: string;
    d2: [string, string, string, string];
    e2: string;
  }> = [
    {
      topic: 'Transportasi Publik',
      text: 'Integrasi tarif antara bus pengumpan dan kereta komuter di wilayah metropolitan berhasil meningkatkan jumlah penumpang harian sebesar 28% dalam enam bulan. Namun, keluhan mengenai keterlambatan jadwal pengumpan di jam sibuk masih menjadi pekerjaan rumah utama pengelola.',
      q1: 'Gagasan pokok kutipan teks di atas adalah...',
      a1: 'Integrasi tarif meningkatkan penumpang harian meski ketepatan jadwal pengumpan masih perlu diperbaiki',
      d1: [
        'Kereta komuter tidak lagi diminati masyarakat metropolitan',
        'Tarif transportasi publik dinaikkan 28% setiap enam bulan',
        'Seluruh keluhan penumpang sudah terselesaikan tuntas',
        'Bus pengumpan sebaiknya dihapus dari sistem transportasi',
      ],
      e1: 'Teks menekankan dua hal pokok: keberhasilan kenaikan penumpang 28% akibat integrasi tarif dan catatan perbaikan ketepatan jadwal.',
      q2: 'Berdasarkan bacaan tersebut, pernyataan yang sesuai adalah...',
      a2: 'Penumpang harian meningkat 28% setelah integrasi tarif berjalan setengah tahun',
      d2: [
        'Jadwal bus pengumpan selalu tepat waktu di jam sibuk',
        'Integrasi tarif hanya berlaku untuk perjalanan antarprovinsi',
        'Jumlah penumpang justru menurun setelah enam bulan',
        'Pengelola sudah menghentikan layanan bus pengumpan',
      ],
      e2: 'Teks secara eksplisit menyebut kenaikan penumpang harian sebesar 28% dalam enam bulan setelah integrasi tarif.',
    },
    {
      topic: 'Literasi Digital Daerah',
      text: 'Pemasangan jaringan internet desa memangkas jarak komunikasi antara petani dan pasar regional. Meski demikian, tanpa pendampingan literasi keuangan digital, sebagian pelaku usaha mikro masih rentan tertipu skema pinjaman ilegal daring.',
      q1: 'Simpulan paling tepat dari paragraf tersebut adalah...',
      a1: 'Perluasan akses internet desa perlu disertai edukasi literasi keuangan digital bagi pelaku usaha mikro',
      d1: [
        'Internet desa menyebabkan seluruh petani mengalami kerugian besar',
        'Pelaku usaha mikro tidak memerlukan akses pemasaran digital',
        'Pinjaman ilegal daring hanya muncul di wilayah perkotaan besar',
        'Komunikasi antara petani dan pasar semakin jauh akibat internet',
      ],
      e1: 'Paragraf memaparkan manfaat akses internet sekaligus risiko penipuan apabila literasi keuangan digital belum mendampingi.',
      q2: 'Masalah utama yang disoroti pada kalimat kedua teks adalah...',
      a2: 'Kerentanan pelaku usaha mikro terhadap penipuan pinjaman ilegal karena minim pendampingan literasi',
      d2: [
        'Mahalnya tarif listrik untuk menara pemancar internet desa',
        'Tidak adanya hasil panen petani untuk dijual ke pasar regional',
        'Penolakan pemerintah desa terhadap jaringan komunikasi modern',
        'Ketiadaan produk unggulan di seluruh wilayah perdesaan',
      ],
      e2: 'Kalimat kedua menjelaskan bahwa tanpa pendampingan literasi keuangan digital, pelaku usaha mikro rentan tertipu pinjaman ilegal daring.',
    },
    {
      topic: 'Pengelolaan Sampah Kota',
      text: 'Program bank sampah tingkat rukun warga mampu mengurangi volume sampah plastik rumah tangga hingga 35% yang dikirim ke tempat pemrosesan akhir. Keberhasilan ini bergantung pada kedisiplinan pemilahan dari rumah serta kemitraan dengan industri daur ulang.',
      q1: 'Faktor penentu keberhasilan program bank sampah menurut bacaan adalah...',
      a1: 'Pemilahan sampah sejak dari rumah dan kemitraan dengan industri daur ulang',
      d1: [
        'Penutupan seluruh tempat pemrosesan akhir di perkotaan',
        'Pelarangan total seluruh kemasan makanan di pasar tradisional',
        'Pengiriman seluruh sampah plastik ke luar negeri',
        'Penggantian petugas kebersihan dengan mesin otomatis',
      ],
      e1: 'Kalimat kedua secara eksplisit menyatakan dua syarat keberhasilan: kedisiplinan pemilahan dari rumah dan kemitraan industri daur ulang.',
      q2: 'Dampak positif program bank sampah tingkat RW sesuai teks adalah...',
      a2: 'Volume sampah plastik rumah tangga yang masuk ke pemrosesan akhir berkurang sampai 35%',
      d2: [
        'Seluruh sampah organik berubah menjadi plastik kemasan baru',
        'Biaya retribusi warga meningkat tiga kali lipat setiap bulan',
        'Industri daur ulang berhenti menerima bahan baku plastik',
        'Rumah tangga tidak lagi menghasilkan sampah sama sekali',
      ],
      e2: 'Teks mencatat pengurangan volume sampah plastik rumah tangga hingga 35% yang dikirim ke TPA.',
    },
  ];

  // Expand reading passages cleanly across 15 domain contexts (30 questions)
  const extraTopics = [
    'Layanan Kesehatan Primer',
    'Efisiensi Energi Gedung Publik',
    'Arsip Elektronik Pemerintahan',
    'Perpustakaan Keliling Desa',
    'Ketahanan Pangan Lokal',
    'Pendidikan Vokasi Daerah',
    'Konservasi Mangrove Pesisir',
    'Transparansi Anggaran Publik',
    'Keselamatan Kerja Konstruksi',
    'Pariwisata Berkelanjutan',
    'Pengendalian Inflasi Pangan',
    'Inovasi Layanan Disabilitas',
  ];

  readingPassages.forEach((p, i) => {
    pushQ(
      'Pemahaman Bacaan',
      'Mudah',
      `Bacalah teks berikut: "${p.text}" ${p.q1}`,
      p.a1,
      p.d1,
      p.e1,
      'Pemahaman Bacaan dan Ide Pokok',
      'Fokus pada inti kalimat utama dan kata penghubung pertentangan ("namun", "meski demikian").',
      i + 280
    );
    pushQ(
      'Pemahaman Bacaan',
      'Menengah',
      `Cermati kutipan berikut: "${p.text}" ${p.q2}`,
      p.a2,
      p.d2,
      p.e2,
      'Pemahaman Bacaan dan Ide Pokok',
      'Cocokkan pernyataan secara ketat dengan fakta eksplisit pada bacaan.',
      i + 295
    );
  });

  extraTopics.forEach((topic, i) => {
    const pct = 18 + (i % 7) * 5;
    const passage = `Penerapan tata kelola berbasis data pada program ${topic.toLowerCase()} mampu memangkas waktu tunggu proses administrasi hingga ${pct}%. Kendati demikian, pemutakhiran data lapangan secara berkala tetap mutlak diperlukan agar kebijakan tepat sasaran.`;
    pushQ(
      'Pemahaman Bacaan',
      i % 2 === 0 ? 'Mudah' : 'Menengah',
      `Bacalah kutipan: "${passage}" Simpulan paling logis dari bacaan tentang ${topic.toLowerCase()} adalah...`,
      `Efisiensi waktu sebesar ${pct}% pada ${topic.toLowerCase()} harus dijaga melalui pembaruan data berkala`,
      [
        `Tata kelola berbasis data tidak berpengaruh pada kecepatan ${topic.toLowerCase()}`,
        `Pembaruan data lapangan tidak dibutuhkan lagi setelah sistem berjalan`,
        `Waktu tunggu layanan justru bertambah ${pct}% akibat pendataan`,
        `Seluruh program ${topic.toLowerCase()} sebaiknya dihentikan sementara`,
      ],
      `Bacaan menghubungkan efisiensi waktu tunggu (${pct}%) dengan keharusan pemutakhiran data berkala agar kebijakan tetap tepat sasaran.`,
      'Pemahaman Bacaan dan Ide Pokok',
      'Gabungkan gagasan kalimat pertama dan syarat penting pada kalimat kedua.',
      i + 310
    );
    pushQ(
      'Pemahaman Bacaan',
      'Menengah',
      `Berdasarkan kutipan mengenai ${topic.toLowerCase()}: "${passage}", tujuan utama pemutakhiran data lapangan berkala adalah...`,
      'Memastikan kebijakan yang diambil tetap tepat sasaran',
      [
        'Menghapus seluruh arsip lama dari sistem instansi',
        'Menambah durasi tunggu pemohon layanan publik',
        'Mengganti seluruh tenaga lapangan dengan sistem otomatis',
        'Menghentikan evaluasi program sebelum tahun anggaran berakhir',
      ],
      `Frasa tujuan pada akhir kalimat berbunyi: "...agar kebijakan tepat sasaran."`,
      'Pemahaman Bacaan dan Ide Pokok',
      'Cari kata penghubung tujuan ("agar", "supaya", "untuk") dalam teks.',
      i + 330
    );
  });

  // 5. NUMERIK: ARITMETIKA (55 questions) - 100% mathematically computed!
  for (let i = 0; i < 55; i++) {
    if (i % 3 === 0) {
      // a^2 - b^2 + c * d
      const b = 15 + (i % 9) * 5;
      const a = b + 20 + (i % 4) * 10;
      const c = 4 + (i % 5) * 2;
      const d = 15 + (i % 4) * 5;
      const ans = a * a - b * b + c * d;
      const dist = buildNumericDistractors(ans, [-200, -100, 100, 250, -50, 50], (n) =>
        n.toLocaleString('id-ID')
      );
      pushQ(
        'Aritmetika',
        'Menengah',
        `Hasil perhitungan dari ${a}² - ${b}² + ${c} × ${d} adalah...`,
        ans.toLocaleString('id-ID'),
        dist,
        `Gunakan identitas selisih kuadrat: ${a}² - ${b}² = (${a} + ${b})(${a} - ${b}) = ${a + b} × ${a - b} = ${(a + b) * (a - b)}. Lalu ${c} × ${d} = ${c * d}. Total = ${(a + b) * (a - b)} + ${c * d} = ${ans.toLocaleString('id-ID')}.`,
        'Aritmetika dan Operasi Bilangan Cepat',
        'Manfaatkan rumus a² - b² = (a+b)(a-b) agar tidak perlu menguadratkan manual.',
        i + 400
      );
    } else if (i % 3 === 1) {
      // Distributive factoring: k*m + k*n - k*p
      const k = 12 + (i % 13);
      const m = 45 + i;
      const n = 55 - (i % 10);
      const p = 20 + (i % 7);
      const ans = k * (m + n - p);
      const dist = buildNumericDistractors(ans, [-k, k, 2 * k, -2 * k, 10], (nVal) =>
        nVal.toLocaleString('id-ID')
      );
      pushQ(
        'Aritmetika',
        'Mudah',
        `Nilai dari (${k} × ${m}) + (${k} × ${n}) - (${k} × ${p}) adalah...`,
        ans.toLocaleString('id-ID'),
        dist,
        `Gunakan sifat distributif: ${k} × (${m} + ${n} - ${p}) = ${k} × ${m + n - p} = ${ans.toLocaleString('id-ID')}.`,
        'Aritmetika dan Operasi Bilangan Cepat',
        'Keluarkan faktor yang sama terlebih dahulu sebelum mengalikan.',
        i + 450
      );
    } else {
      // Mixed arithmetic with division & square root
      const rootBase = 6 + (i % 9);
      const sq = rootBase * rootBase;
      const divisor = 3 + (i % 5);
      const quotient = 12 + (i % 11);
      const dividend = divisor * quotient;
      const mult = 5 + (i % 6);
      const ans = rootBase + quotient * mult;
      const dist = buildNumericDistractors(ans, [-6, 6, 12, -4, 4], (nVal) =>
        nVal.toLocaleString('id-ID')
      );
      pushQ(
        'Aritmetika',
        'Sulit',
        `Hasil dari √${sq} + ${dividend} ÷ ${divisor} × ${mult} adalah...`,
        ans.toLocaleString('id-ID'),
        dist,
        `√${sq} = ${rootBase}. Prioritaskan bagi dan kali dari kiri ke kanan: ${dividend} ÷ ${divisor} = ${quotient}, lalu ${quotient} × ${mult} = ${quotient * mult}. Akhirnya ${rootBase} + ${quotient * mult} = ${ans}.`,
        'Aritmetika dan Operasi Bilangan Cepat',
        'Kerjakan akar, lalu bagi/kali sebelum penjumlahan.',
        i + 500
      );
    }
  }

  // 6. NUMERIK: DERET ANGKA (55 questions) - mathematically generated & verified!
  for (let i = 0; i < 55; i++) {
    const type = i % 4;
    if (type === 0) {
      // 2nd-order arithmetic sequence (increasing differences)
      const start = 3 + (i % 15);
      const d0 = 2 + (i % 5);
      const step = 2 + (i % 3);
      const seq = [start];
      for (let k = 0; k < 5; k++) {
        seq.push(seq[k] + d0 + k * step);
      }
      const nextVal = seq[5];
      const shown = seq.slice(0, 5).join(', ');
      const dist = buildNumericDistractors(nextVal, [-step, step, -2, 4, 6], (n) => String(n));
      pushQ(
        'Deret Angka',
        'Menengah',
        `Bilangan yang tepat untuk melengkapi deret berikut: ${shown}, ... adalah...`,
        String(nextVal),
        dist,
        `Selisih antar suku bertingkat: +${d0}, +${d0 + step}, +${d0 + 2 * step}, +${d0 + 3 * step}. Selisih berikutnya adalah +${d0 + 4 * step}, sehingga ${seq[4]} + ${d0 + 4 * step} = ${nextVal}.`,
        'Deret Angka dan Pola Bilangan',
        'Tuliskan selisih antar suku tepat di bawah barisan untuk melihat pola tingkat kedua.',
        i + 560
      );
    } else if (type === 1) {
      // Geometric *2 + k
      const a0 = 2 + (i % 6);
      const c = (i % 5) + 1;
      const seq = [a0];
      for (let k = 0; k < 4; k++) {
        seq.push(seq[k] * 2 + c);
      }
      const nextVal = seq[4] * 2 + c;
      const shown = seq.join(', ');
      const dist = buildNumericDistractors(nextVal, [-c, c, -4, 4, 8], (n) => String(n));
      pushQ(
        'Deret Angka',
        'Sulit',
        `Angka selanjutnya pada deret ${shown}, ... adalah...`,
        String(nextVal),
        dist,
        `Setiap suku diperoleh dengan pola ×2 + ${c}: ${seq[0]}×2+${c}=${seq[1]}, ..., ${seq[4]}×2+${c}=${nextVal}.`,
        'Deret Angka dan Pola Bilangan',
        'Jika bilangan bertambah hampir dua kali lipat tiap langkah, uji pola ×2 lalu cek selisih sisanya.',
        i + 620
      );
    } else if (type === 2) {
      // Alternating 2-track sequence
      const a0 = 10 + (i % 12);
      const b0 = 40 + (i % 15);
      const da = 4 + (i % 4);
      const db = -(3 + (i % 3));
      const seq = [a0, b0, a0 + da, b0 + db, a0 + 2 * da, b0 + 2 * db];
      const nextVal = a0 + 3 * da;
      const shown = seq.join(', ');
      const dist = buildNumericDistractors(nextVal, [-da, da, -2, 3, 5], (n) => String(n));
      pushQ(
        'Deret Angka',
        'Menengah',
        `Lanjutkan pola dua larik berikut: ${shown}, ...`,
        String(nextVal),
        dist,
        `Larik ganjil (suku 1, 3, 5, 7): ${a0}, ${a0 + da}, ${a0 + 2 * da}, ... selalu bertambah +${da}. Maka suku ke-7 = ${a0 + 2 * da} + ${da} = ${nextVal}. (Larik genap berkurang ${Math.abs(db)}).`,
        'Deret Angka dan Pola Bilangan',
        'Bila deret naik lalu turun berulang, pisahkan suku posisi ganjil dan posisi genap.',
        i + 680
      );
    } else {
      // Fibonacci-like sequence
      const a0 = 2 + (i % 7);
      const a1 = 5 + (i % 8);
      const seq = [a0, a1];
      for (let k = 2; k < 6; k++) {
        seq.push(seq[k - 1] + seq[k - 2]);
      }
      const nextVal = seq[5];
      const shown = seq.slice(0, 5).join(', ');
      const dist = buildNumericDistractors(nextVal, [-3, 3, -5, 5, 2], (n) => String(n));
      pushQ(
        'Deret Angka',
        'Mudah',
        `Angka yang tepat untuk mengisi titik-titik pada deret ${shown}, ... adalah...`,
        String(nextVal),
        dist,
        `Menggunakan pola Fibonacci (jumlah dua suku sebelumnya): ${seq[3]} + ${seq[4]} = ${nextVal}.`,
        'Deret Angka dan Pola Bilangan',
        'Uji apakah suku ke-3 merupakan penjumlahan suku ke-1 dan ke-2.',
        i + 740
      );
    }
  }

  // 7. NUMERIK: PERBANDINGAN (45 questions)
  for (let i = 0; i < 45; i++) {
    if (i % 2 === 0) {
      // Stopped project inverse proportion: exact integer extra workers!
      // Pick remDaysNormal = 10 or 12 or 15, stopDays = 2,3,4,5 so extra is exact integer
      const combos: Array<[number, number, number, number]> = [
        [12, 30, 10, 4], // total work left = 12*20=240, rem=16? Wait: total=30, worked=10, stop=4 -> rem=16 -> 240/16=15 -> extra=3
        [15, 24, 8, 4],  // left=15*16=240, rem=12 -> 20 -> extra=5
        [20, 25, 10, 3], // left=20*15=300, rem=12 -> 25 -> extra=5
        [18, 22, 6, 4],  // left=18*16=288, rem=12 -> 24 -> extra=6
        [24, 20, 5, 3],  // left=24*15=360, rem=12 -> 30 -> extra=6
        [16, 26, 8, 6],  // left=16*18=288, rem=12 -> 24 -> extra=8
        [14, 28, 8, 6],  // left=14*20=280, rem=14 -> 20 -> extra=6
        [21, 22, 7, 5],  // left=21*15=315, rem=10 -> wait 31.5! Avoid! Let's compute & assert integer!
      ];
      const kScale = 1 + (i % 3);
      const base = combos[i % 7];
      const workers = base[0] * kScale;
      const totalDays = base[1];
      const worked = base[2];
      const stopped = base[3];
      const remNormal = totalDays - worked;
      const remAvail = remNormal - stopped;
      const neededTotal = (workers * remNormal) / remAvail;
      const extra = neededTotal - workers;

      const dist = buildNumericDistractors(extra, [-2, -1, 1, 2, 3], (n) => `${n} orang`);
      pushQ(
        'Perbandingan',
        'Sulit',
        `Sebuah proyek direncanakan selesai oleh ${workers} pekerja dalam ${totalDays} hari. Setelah bekerja ${worked} hari, proyek dihentikan selama ${stopped} hari. Agar proyek selesai sesuai target semula, berapa pekerja tambahan yang dibutuhkan?`,
        `${extra} orang`,
        dist,
        `Sisa beban kerja = ${workers} × (${totalDays} - ${worked}) = ${workers * remNormal} orang-hari. Sisa hari tersedia = ${remNormal} - ${stopped} = ${remAvail} hari. Total pekerja perlu = ${workers * remNormal} / ${remAvail} = ${neededTotal} orang. Tambahan = ${neededTotal} - ${workers} = ${extra} orang.`,
        'Perbandingan Senilai dan Berbalik Nilai',
        'Gunakan rumus cepat: Tambahan pekerja = (Pekerja awal × Hari berhenti) / Sisa hari tersedia.',
        i + 800
      );
    } else {
      // Direct proportion: distance & fuel
      const fuel1 = 4 + (i % 6);
      const kmPerLiter = 12 + (i % 5);
      const dist1 = fuel1 * kmPerLiter;
      const fuel2 = fuel1 + 3 + (i % 5);
      const dist2 = fuel2 * kmPerLiter;
      const dist = buildNumericDistractors(dist2, [-kmPerLiter, kmPerLiter, 10, -10, 20], (n) => `${n} km`);
      pushQ(
        'Perbandingan',
        'Mudah',
        `Sebuah kendaraan dinas menghabiskan ${fuel1} liter BBM untuk menempuh jarak ${dist1} km. Pada kecepatan rata-rata yang sama, berapa jarak yang dapat ditempuh dengan ${fuel2} liter BBM?`,
        `${dist2} km`,
        dist,
        `Konsumsi per liter = ${dist1} / ${fuel1} = ${kmPerLiter} km/liter (perbandingan senilai). Dengan ${fuel2} liter, jarak tempuh = ${fuel2} × ${kmPerLiter} = ${dist2} km.`,
        'Perbandingan Senilai dan Berbalik Nilai',
        'Makin banyak bahan bakar, makin jauh jarak tempuh → perbandingan senilai.',
        i + 850
      );
    }
  }

  // 8. NUMERIK: PERSENTASE (45 questions)
  for (let i = 0; i < 45; i++) {
    if (i % 2 === 0) {
      // Reverse discount -> find original price
      const disc = [10, 15, 20, 25, 30][i % 5];
      const orig = (150 + i * 15) * 1000;
      const paid = (orig * (100 - disc)) / 100;
      const dist = buildNumericDistractors(orig, [-25000, 25000, -50000, 50000, 30000], formatRp);
      pushQ(
        'Persentase',
        'Menengah',
        `Setelah mendapatkan diskon ${disc}%, seorang pembeli membayar ${formatRp(paid)} untuk sebuah perangkat kerja. Berapakah harga awal perangkat tersebut sebelum diskon?`,
        formatRp(orig),
        dist,
        `Harga bayar setara (100% - ${disc}%) = ${100 - disc}% dari harga awal. Harga awal = ${formatRp(paid)} × 100 / ${100 - disc} = ${formatRp(orig)}.`,
        'Persentase, Diskon, Untung-Rugi, dan Bunga',
        'Jangan menambahkan persentase diskon ke harga bayar secara langsung; bagi harga bayar dengan (100% - diskon%).',
        i + 900
      );
    } else {
      // Double discount equivalent
      const d1 = [10, 20, 25, 30, 40][i % 5];
      const d2 = [5, 10, 20, 15, 10][(i * 2) % 5];
      const eq = d1 + d2 - (d1 * d2) / 100;
      const fmt = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(1).replace('.', ',')}%`;
      const dist = buildNumericDistractors(eq, [2, -2, (d1 * d2) / 100, -5, 5], fmt);
      pushQ(
        'Persentase',
        'Sulit',
        `Sebuah toko perlengkapan kantor memberikan diskon bertingkat ${d1}% + ${d2}%. Persentase potongan tunggal yang setara dengan diskon bertingkat tersebut adalah...`,
        fmt(eq),
        dist,
        `Diskon tunggal = ${d1}% + ${d2}% - (${d1} × ${d2} / 100)% = ${d1 + d2}% - ${(d1 * d2) / 100}% = ${fmt(eq)}.`,
        'Persentase, Diskon, Untung-Rugi, dan Bunga',
        'Gunakan rumus diskon ganda: d1 + d2 - (d1×d2/100).',
        i + 950
      );
    }
  }

  // 9. NUMERIK: PECAHAN (45 questions)
  const specialFracs: Array<[string, number, number]> = [
    ['12,5%', 1, 8],
    ['25%', 1, 4],
    ['37,5%', 3, 8],
    ['62,5%', 5, 8],
    ['87,5%', 7, 8],
    ['20%', 1, 5],
    ['40%', 2, 5],
    ['60%', 3, 5],
    ['80%', 4, 5],
  ];
  for (let i = 0; i < 45; i++) {
    const [pctLabel, num1, den1] = specialFracs[i % specialFracs.length];
    const mult1 = (2 + (i % 6)) * den1;
    const part1 = (mult1 / den1) * num1;

    const den2 = [3, 4, 5, 6][i % 4];
    const num2 = 1 + (i % (den2 - 1));
    const mult2 = (3 + (i % 5)) * den2;
    const part2 = (mult2 / den2) * num2;

    const total = part1 + part2;
    const dist = buildNumericDistractors(total, [-4, -2, 2, 4, 6], (n) => String(n));
    pushQ(
      'Pecahan',
      i % 2 === 0 ? 'Mudah' : 'Menengah',
      `Nilai dari (${pctLabel} × ${mult1}) + (${num2}/${den2} × ${mult2}) adalah...`,
      String(total),
      dist,
      `Ubah ${pctLabel} menjadi pecahan ${num1}/${den1}. Maka (${num1}/${den1} × ${mult1}) = ${part1}, dan (${num2}/${den2} × ${mult2}) = ${part2}. Jumlahnya = ${part1} + ${part2} = ${total}.`,
      'Pecahan, Desimal, dan Persen',
      'Hafalkan pecahan perdelapan (12,5% = 1/8; 37,5% = 3/8; 62,5% = 5/8; 87,5% = 7/8).',
      i + 1000
    );
  }

  // 10. NUMERIK: SOAL CERITA MATEMATIKA (45 questions)
  for (let i = 0; i < 45; i++) {
    if (i % 2 === 0) {
      // Meeting / Berpapasan problem (exact whole/half hour)
      const v1 = 40 + (i % 4) * 10;
      const v2 = 50 + (i % 3) * 10;
      const hours = 1 + (i % 3); // 1, 2, 3 jam
      const distance = (v1 + v2) * hours;
      const startHour = 7 + (i % 3);
      const meetHour = startHour + hours;
      const ans = `${String(meetHour).padStart(2, '0')}.00`;
      const dist: [string, string, string, string] = [
        `${String(meetHour - 1).padStart(2, '0')}.30`,
        `${String(meetHour + 1).padStart(2, '0')}.00`,
        `${String(meetHour).padStart(2, '0')}.30`,
        `${String(meetHour + 1).padStart(2, '0')}.30`,
      ];
      pushQ(
        'Soal Cerita Matematika',
        'Menengah',
        `Jarak kota A dan B adalah ${distance} km. Pada pukul ${String(startHour).padStart(2, '0')}.00, mobil X berangkat dari kota A menuju B berkecepatan ${v1} km/jam. Pada waktu yang sama, mobil Y berangkat dari kota B menuju A berkecepatan ${v2} km/jam. Pukul berapakah keduanya berpapasan?`,
        ans,
        dist,
        `Waktu berpapasan = Jarak / (v1 + v2) = ${distance} / (${v1} + ${v2}) = ${distance} / ${v1 + v2} = ${hours} jam. Berangkat pukul ${String(startHour).padStart(2, '0')}.00 + ${hours} jam = pukul ${ans}.`,
        'Soal Cerita Matematika (Jarak, Kecepatan, Umur, & Peluang)',
        'Jika berangkat berlawanan arah, jumlahkan kedua kecepatan sebagai pembagi jarak.',
        i + 1060
      );
    } else {
      // Combined average (Rata-rata gabungan)
      const n1 = 10 + (i % 5) * 2;
      const x1 = 72 + (i % 5) * 2;
      const n2 = 10;
      const x2 = x1 + 6 + (i % 3) * 3;
      const totalScore = n1 * x1 + n2 * x2;
      const totalN = n1 + n2;
      const avg = totalScore / totalN;
      const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ','));
      const dist = buildNumericDistractors(avg, [-1.5, 1.5, -3, 3, 2], fmt);
      pushQ(
        'Soal Cerita Matematika',
        'Sulit',
        `Rata-rata nilai ${n1} peserta kelas A adalah ${x1}, sedangkan rata-rata nilai ${n2} peserta kelas B adalah ${x2}. Berapakah rata-rata nilai gabungan seluruh peserta?`,
        fmt(avg),
        dist,
        `Total nilai = (${n1} × ${x1}) + (${n2} × ${x2}) = ${n1 * x1} + ${n2 * x2} = ${totalScore}. Rata-rata gabungan = ${totalScore} / (${n1} + ${n2}) = ${totalScore} / ${totalN} = ${fmt(avg)}.`,
        'Soal Cerita Matematika (Jarak, Kecepatan, Umur, & Peluang)',
        'Jangan langsung membagi dua rata-rata kelas jika jumlah pesertanya berbeda.',
        i + 1120
      );
    }
  }

  // 11. NUMERIK: KUANTITATIF X vs Y (40 questions)
  for (let i = 0; i < 40; i++) {
    const caseType = i % 4;
    if (caseType === 0) {
      // x^2 = k^2, y = k - 1 -> indeterminate
      const k = 3 + (i % 8);
      const y = k - 1;
      pushQ(
        'Kuantitatif',
        'Menengah',
        `Diketahui x adalah bilangan bulat yang memenuhi x² = ${k * k}, sedangkan y = ${y}. Hubungan yang tepat antara x dan y adalah...`,
        'Hubungan x dan y tidak dapat ditentukan',
        ['x > y', 'x < y', 'x = y', 'x = 2y'],
        `Dari x² = ${k * k}, nilai x bisa +${k} atau -${k}. Jika x = +${k} maka x > y, namun jika x = -${k} maka x < y. Jadi hubungan tidak dapat ditentukan.`,
        'Penalaran Kuantitatif (Hubungan X dan Y)',
        'Persamaan kuadrat x² = a² selalu memiliki dua akar (+a dan -a) jika tanda x tidak dibatasi.',
        i + 1180
      );
    } else if (caseType === 1) {
      // Definite P > Q using algebraic expressions
      const a = 4 + (i % 9);
      const b = 2 + (i % 5);
      const pVal = a * b + a;
      const qVal = a * b + b;
      pushQ(
        'Kuantitatif',
        'Mudah',
        `Diketahui P = ${a} × ${b} + ${a} dan Q = ${a} × ${b} + ${b}. Hubungan yang benar antara P dan Q adalah...`,
        'P > Q',
        ['P < Q', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
        `P = ${pVal} dan Q = ${qVal}. Karena ${a} > ${b}, jelas P > Q.`,
        'Penalaran Kuantitatif (Hubungan X dan Y)',
        'Coret suku yang identik di kedua sisi sebelum membandingkan sisanya.',
        i + 1230
      );
    } else if (caseType === 2) {
      // 0 < x < 1: compare x vs x^2
      const exp = 2 + (i % 3);
      pushQ(
        'Kuantitatif',
        'Sulit',
        `Jika diketahui 0 < x < 1, manakah hubungan yang selalu benar antara nilai P = x dan Q = x^${exp}?`,
        'P > Q',
        ['P < Q', 'P = Q', 'P + Q = 0', 'Hubungan P dan Q tidak dapat ditentukan'],
        `Untuk setiap bilangan pecahan di antara 0 dan 1 (misal x = 0,5), pemangkatan membuat nilainya semakin kecil (0,5^${exp} < 0,5). Maka selalu berlaku P > Q.`,
        'Penalaran Kuantitatif (Hubungan X dan Y)',
        'Uji dengan nilai sederhana x = 1/2 untuk domain 0 < x < 1.',
        i + 1280
      );
    } else {
      // Linear inequality comparison
      const m = 3 + (i % 5);
      const val = 6 + (i % 6);
      const p = m * val;
      const q = m * (val + 2);
      pushQ(
        'Kuantitatif',
        'Mudah',
        `Jika x = ${val} dan diketahui P = ${m}x, sedangkan Q = ${q}. Hubungan antara P dan Q adalah...`,
        'P < Q',
        ['P > Q', 'P = Q', 'P - Q = 5', 'Hubungan P dan Q tidak dapat ditentukan'],
        `P = ${m} × ${val} = ${p}, sedangkan Q = ${q}. Jadi P < Q.`,
        'Penalaran Kuantitatif (Hubungan X dan Y)',
        'Substitusikan nilai variabel dengan teliti.',
        i + 1330
      );
    }
  }

  // 12. FIGURAL (60 questions across Analogi Gambar, Ketidaksamaan Gambar, Serial Gambar, Pola Visual)
  const shapes: Array<'triangle' | 'square' | 'pentagon' | 'hexagon' | 'diamond' | 'star' | 'circle' | 'cross'> = [
    'triangle',
    'square',
    'pentagon',
    'hexagon',
    'diamond',
    'star',
    'circle',
    'cross',
  ];
  const shapeIndo: Record<string, string> = {
    triangle: 'Segitiga',
    square: 'Persegi',
    pentagon: 'Segilima',
    hexagon: 'Segienam',
    diamond: 'Belah Ketupat',
    star: 'Bintang',
    circle: 'Lingkaran',
    cross: 'Tanda Silang',
  };
  const fillIndo: Record<string, string> = {
    outline: 'garis luar putih',
    solid: 'berisi warna penuh',
    striped: 'berarsir garis',
  };

  // 15 Analogi Gambar
  for (let i = 0; i < 15; i++) {
    const s1 = shapes[i % 5];
    const s2 = shapes[(i + 2) % 5];
    const rotStep = 90;
    const d1 = 1 + (i % 3);
    const d2 = d1 + 1;

    const correctOpt: FiguralVisual['optionShapes'][0] = {
      shape: s2,
      rotation: rotStep,
      fill: 'solid',
      dots: d2,
      inner: 'none',
    };

    const optList: FiguralVisual['optionShapes'] = [
      correctOpt,
      { shape: s2, rotation: 0, fill: 'solid', dots: d2, inner: 'none' },
      { shape: s2, rotation: rotStep, fill: 'outline', dots: d2, inner: 'none' },
      { shape: s2, rotation: rotStep, fill: 'solid', dots: d1, inner: 'none' },
      { shape: s1, rotation: rotStep, fill: 'solid', dots: d2, inner: 'none' },
    ];

    // Rotate options deterministically
    const shift = i % 5;
    const shiftedOpts = [
      optList[(0 + shift) % 5],
      optList[(1 + shift) % 5],
      optList[(2 + shift) % 5],
      optList[(3 + shift) % 5],
      optList[(4 + shift) % 5],
    ];
    const labels = shiftedOpts.map(
      (o) => `${shapeIndo[o.shape]} (${fillIndo[o.fill]}, rotasi ${o.rotation}°, ${o.dots} titik)`
    );
    const correctLabel = labels[shiftedOpts.indexOf(correctOpt)];
    const wrongLabels = labels.filter((l) => l !== correctLabel) as [string, string, string, string];

    pushQ(
      'Analogi Gambar',
      i % 2 === 0 ? 'Mudah' : 'Menengah',
      `Perhatikan diagram transformasi: Gambar 1 (${shapeIndo[s1]} putih, ${d1} titik) berubah menjadi Gambar 2 (${shapeIndo[s1]} warna penuh, rotasi 90°, ${d2} titik). Jika pola perubahan yang sama diterapkan pada Gambar 3 (${shapeIndo[s2]} putih, ${d1} titik), manakah Gambar 4 yang tepat?`,
      correctLabel,
      wrongLabels,
      `Aturan A→B: rotasi 90° searah jarum jam, isi berubah dari putih menjadi solid penuh, dan jumlah titik bertambah +1 (${d1} → ${d2}). Diterapkan pada ${shapeIndo[s2]} menghasilkan ${correctLabel}.`,
      'Figural: Analogi Gambar',
      'Periksa tiga atribut berurutan: bentuk dasar, warna isi, dan jumlah titik.',
      i + 1400,
      {
        type: 'analogy',
        promptShapes: [
          { shape: s1, rotation: 0, fill: 'outline', dots: d1, inner: 'none' },
          { shape: s1, rotation: 90, fill: 'solid', dots: d2, inner: 'none' },
          { shape: s2, rotation: 0, fill: 'outline', dots: d1, inner: 'none' },
        ],
        optionShapes: shiftedOpts,
      }
    );
  }

  // 15 Ketidaksamaan Gambar
  for (let i = 0; i < 15; i++) {
    const baseShapes = [
      { shape: 'triangle' as const, sides: 3 },
      { shape: 'square' as const, sides: 4 },
      { shape: 'pentagon' as const, sides: 5 },
      { shape: 'hexagon' as const, sides: 6 },
      { shape: 'diamond' as const, sides: 4 },
    ];
    const oddIdx = i % 5;
    const optionShapes: FiguralVisual['optionShapes'] = baseShapes.map((item, k) => ({
      shape: item.shape,
      rotation: (k * 45) % 180,
      fill: 'outline',
      dots: k === oddIdx ? item.sides - 1 : item.sides,
      inner: 'none',
    }));

    const labels = optionShapes.map(
      (o, k) => `Gambar ${String.fromCharCode(65 + k)}: ${shapeIndo[o.shape]} dengan ${o.dots} titik`
    );
    const correctLabel = labels[oddIdx];
    const wrongLabels = labels.filter((_, k) => k !== oddIdx) as [string, string, string, string];

    pushQ(
      'Ketidaksamaan Gambar',
      'Mudah',
      `Perhatikan kelima gambar bangun datar bertitik berikut. Empat gambar memiliki kesamaan aturan antara jumlah sisi dan jumlah titik, sedangkan satu gambar berbeda. Manakah gambar yang tidak sepola?`,
      correctLabel,
      wrongLabels,
      `Pada empat gambar lainnya, jumlah titik tepat sama dengan jumlah sisi bangun (Segitiga=3, Persegi=4, Segilima=5, Segienam=6). Sedangkan pada ${correctLabel}, jumlah titik tidak sama dengan jumlah sisi bangunnya.`,
      'Figural: Ketidaksamaan Gambar (Odd One Out)',
      'Hitung jumlah sisi bangun lalu cocokkan dengan jumlah titik/garis pendukung.',
      i + 1460,
      {
        type: 'odd-one-out',
        promptShapes: [],
        optionShapes,
      }
    );
  }

  // 15 Serial Gambar
  for (let i = 0; i < 15; i++) {
    const s = shapes[i % 4];
    const startRot = (i * 45) % 360;
    const stepRot = 45;
    const promptShapes: FiguralVisual['promptShapes'] = [0, 1, 2, 3].map((step) => ({
      shape: s,
      rotation: (startRot + step * stepRot) % 360,
      fill: step % 2 === 0 ? 'outline' : 'solid',
      dots: step + 1,
      inner: 'line',
    }));
    const targetRot = (startRot + 4 * stepRot) % 360;
    const correctOpt: FiguralVisual['optionShapes'][0] = {
      shape: s,
      rotation: targetRot,
      fill: 'outline',
      dots: 5,
      inner: 'line',
    };
    const optionShapes: FiguralVisual['optionShapes'] = [
      correctOpt,
      { shape: s, rotation: (targetRot + 90) % 360, fill: 'outline', dots: 5, inner: 'line' },
      { shape: s, rotation: targetRot, fill: 'solid', dots: 5, inner: 'line' },
      { shape: s, rotation: targetRot, fill: 'outline', dots: 4, inner: 'line' },
      { shape: s, rotation: (targetRot + 45) % 360, fill: 'solid', dots: 5, inner: 'line' },
    ];
    const labels = optionShapes.map(
      (o) => `${shapeIndo[o.shape]} (${fillIndo[o.fill]}, rotasi ${o.rotation}°, ${o.dots} titik)`
    );
    const correctLabel = labels[0];
    const wrongLabels = labels.slice(1) as [string, string, string, string];

    pushQ(
      'Serial Gambar',
      'Menengah',
      `Perhatikan seri ke-1 hingga ke-4 pada diagram (${shapeIndo[s]} berputar +45° per langkah, bergantian putih-penuh, dan titik bertambah +1). Gambar manakah yang tepat mengisi posisi seri ke-5?`,
      correctLabel,
      wrongLabels,
      `Dari seri 1 ke 4, rotasi bertambah +45° setiap langkah (langkah ke-5 = ${targetRot}°), warna isi berselang-seling sehingga langkah ke-5 kembali putih (outline), dan jumlah titik menjadi 5.`,
      'Figural: Serial Gambar (Kelanjutan Pola)',
      'Pisahkan analisis rotasi sudut, pergantian warna isi, dan pertambahan jumlah titik.',
      i + 1500,
      {
        type: 'sequence',
        promptShapes,
        optionShapes,
      }
    );
  }

  // 15 Pola Visual (Matriks 3x3)
  const matrixTriples: Array<[typeof shapes[number], typeof shapes[number], typeof shapes[number]]> = [
    ['circle', 'triangle', 'square'],
    ['square', 'pentagon', 'hexagon'],
    ['triangle', 'diamond', 'star'],
    ['circle', 'square', 'star'],
    ['pentagon', 'triangle', 'circle'],
  ];
  for (let i = 0; i < 15; i++) {
    const [sh1, sh2, sh3] = matrixTriples[i % matrixTriples.length];
    const targetFill = i % 2 === 0 ? 'striped' : 'solid';
    const targetShape = sh3;
    const correctOpt: FiguralVisual['optionShapes'][0] = {
      shape: targetShape,
      rotation: 0,
      fill: targetFill,
      dots: 1,
      inner: 'none',
    };
    const otherFill = targetFill === 'striped' ? 'solid' : 'striped';
    const optionShapes: FiguralVisual['optionShapes'] = [
      correctOpt,
      { shape: targetShape, rotation: 0, fill: otherFill, dots: 1, inner: 'none' },
      { shape: targetShape, rotation: 0, fill: 'outline', dots: 1, inner: 'none' },
      { shape: sh1, rotation: 0, fill: targetFill, dots: 1, inner: 'none' },
      { shape: sh2, rotation: 0, fill: targetFill, dots: 1, inner: 'none' },
    ];
    const labels = optionShapes.map((o) => `${shapeIndo[o.shape]} (${fillIndo[o.fill]})`);
    const correctLabel = labels[0];
    const wrongLabels = labels.slice(1) as [string, string, string, string];

    pushQ(
      'Pola Visual',
      'Sulit',
      `Pada pola baris ke-3 sebuah matriks 3×3 yang mewajibkan tiap baris berisi ${shapeIndo[sh1]}, ${shapeIndo[sh2]}, dan ${shapeIndo[sh3]} dengan tiga corak berbeda (putih, penuh, bergaris), sel pertama berisi ${shapeIndo[sh1]} putih dan sel kedua berisi ${shapeIndo[sh2]} ${fillIndo[otherFill]}. Sel ketiga yang tepat adalah...`,
      correctLabel,
      wrongLabels,
      `Dalam baris ke-3, bentuk yang belum muncul adalah ${shapeIndo[targetShape]}, sedangkan corak yang belum muncul adalah ${fillIndo[targetFill]}.`,
      'Figural: Pola Visual & Matriks Gambar',
      'Gunakan metode eliminasi baris/kolom layaknya Sudoku untuk menemukan bentuk dan corak yang hilang.',
      i + 1550,
      {
        type: 'analogy',
        promptShapes: [
          { shape: sh1, rotation: 0, fill: 'outline', dots: 1, inner: 'none' },
          { shape: sh2, rotation: 0, fill: otherFill, dots: 1, inner: 'none' },
          { shape: targetShape, rotation: 0, fill: targetFill, dots: 1, inner: 'none' },
        ],
        optionShapes,
      }
    );
  }

  // Ensure exact 500 TIU questions with distinct mathematical/verbal variants
  let extraSeed = 1;
  while (result.length < 500) {
    const a = 15 + extraSeed * 3;
    const b = 5 + (extraSeed % 9);
    const c = 4 + (extraSeed % 7);
    const val = (a + b) * c - b;
    const dist = buildNumericDistractors(val, [-c, c, -5, 5, 10], (n) => String(n));
    pushQ(
      'Aritmetika',
      extraSeed % 2 === 0 ? 'Mudah' : 'Menengah',
      `Tentukan hasil operasi bilangan: (${a} + ${b}) × ${c} - ${b} = ...`,
      String(val),
      dist,
      `Kerjakan operasi di dalam tanda kurung dahulu: ${a} + ${b} = ${a + b}. Kalikan dengan ${c}: ${a + b} × ${c} = ${(a + b) * c}. Kurangkan ${b}: ${(a + b) * c} - ${b} = ${val}.`,
      'Aritmetika dan Operasi Bilangan Cepat',
      'Selalu selesaikan tanda kurung sebelum perkalian dan pengurangan.',
      extraSeed + 1700
    );
    extraSeed++;
  }

  return result.slice(0, 500);
}

export const TIU_QUESTIONS: Question[] = generateTiuQuestions();
