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

  const pushAlignedQ = (
    subcategory: string,
    difficulty: Difficulty,
    question: string,
    options: [string, string, string, string, string],
    correctIndex: number,
    explanation: string,
    materialRef: string,
    tip: string,
    figural: FiguralVisual
  ) => {
    const q = question.trim();
    if (usedQuestions.has(q)) return;
    usedQuestions.add(q);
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
      i < 15 ? 'Mudah' : 'Menengah',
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
      i < 10 ? 'Menengah' : 'Sulit',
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
      i < 8 ? 'Mudah' : 'Menengah',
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
      i < 2 ? 'Menengah' : 'Sulit',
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
      i < 4 ? 'Menengah' : 'Sulit',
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
      i < 6 ? 'Mudah' : 'Menengah',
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
      i < 4 ? 'Menengah' : 'Sulit',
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

  // 5. NUMERIK: ARITMETIKA (50 questions) - 100% mathematically computed & distinct!
  for (let i = 0; i < 50; i++) {
    if (i % 3 === 0) {
      const b = 12 + i * 2;
      const a = b + 15 + (i % 5) * 3;
      const c = 3 + (i % 7);
      const d = 10 + (i % 6) * 2;
      const ans = a * a - b * b + c * d;
      const dist = buildNumericDistractors(ans, [-200, -100, 100, 250, -50, 50], (n) =>
        n.toLocaleString('id-ID')
      );
      pushQ(
        'Aritmetika',
        Math.floor(i / 3) < 10 ? 'Menengah' : 'Sulit',
        `Hasil perhitungan dari ${a}² - ${b}² + ${c} × ${d} adalah...`,
        ans.toLocaleString('id-ID'),
        dist,
        `Gunakan identitas selisih kuadrat: ${a}² - ${b}² = (${a} + ${b})(${a} - ${b}) = ${a + b} × ${a - b} = ${(a + b) * (a - b)}. Lalu ${c} × ${d} = ${c * d}. Total = ${(a + b) * (a - b)} + ${c * d} = ${ans.toLocaleString('id-ID')}.`,
        'Aritmetika dan Operasi Bilangan Cepat',
        'Manfaatkan rumus a² - b² = (a+b)(a-b) agar tidak perlu menguadratkan manual.',
        i + 400
      );
    } else if (i % 3 === 1) {
      const k = 11 + i;
      const m = 40 + i;
      const n = 60 - (i % 9);
      const p = 15 + (i % 7);
      const ans = k * (m + n - p);
      const dist = buildNumericDistractors(ans, [-k, k, 2 * k, -2 * k, 10], (nVal) =>
        nVal.toLocaleString('id-ID')
      );
      pushQ(
        'Aritmetika',
        Math.floor(i / 3) < 14 ? 'Mudah' : 'Menengah',
        `Nilai dari (${k} × ${m}) + (${k} × ${n}) - (${k} × ${p}) adalah...`,
        ans.toLocaleString('id-ID'),
        dist,
        `Gunakan sifat distributif: ${k} × (${m} + ${n} - ${p}) = ${k} × ${m + n - p} = ${ans.toLocaleString('id-ID')}.`,
        'Aritmetika dan Operasi Bilangan Cepat',
        'Keluarkan faktor yang sama terlebih dahulu sebelum mengalikan.',
        i + 450
      );
    } else {
      const rootBase = 5 + i;
      const sq = rootBase * rootBase;
      const divisor = 3 + (i % 6);
      const quotient = 10 + i;
      const dividend = divisor * quotient;
      const mult = 4 + (i % 7);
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

  // 6. NUMERIK: DERET ANGKA (45 questions) - mathematically generated & strictly distinct!
  for (let i = 0; i < 45; i++) {
    const type = i % 4;
    if (type === 0) {
      const start = 2 + i;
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
        Math.floor(i / 4) < 7 ? 'Menengah' : 'Sulit',
        `Bilangan yang tepat untuk melengkapi deret berikut: ${shown}, ... adalah...`,
        String(nextVal),
        dist,
        `Selisih antar suku bertingkat: +${d0}, +${d0 + step}, +${d0 + 2 * step}, +${d0 + 3 * step}. Selisih berikutnya adalah +${d0 + 4 * step}, sehingga ${seq[4]} + ${d0 + 4 * step} = ${nextVal}.`,
        'Deret Angka dan Pola Bilangan',
        'Tuliskan selisih antar suku tepat di bawah barisan untuk melihat pola tingkat kedua.',
        i + 560
      );
    } else if (type === 1) {
      const a0 = 1 + i;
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
      const a0 = 8 + i;
      const b0 = 45 + i * 2;
      const da = 3 + (i % 4);
      const db = -(2 + (i % 3));
      const seq = [a0, b0, a0 + da, b0 + db, a0 + 2 * da, b0 + 2 * db];
      const nextVal = a0 + 3 * da;
      const shown = seq.join(', ');
      const dist = buildNumericDistractors(nextVal, [-da, da, -2, 3, 5], (n) => String(n));
      pushQ(
        'Deret Angka',
        Math.floor(i / 4) < 6 ? 'Menengah' : 'Sulit',
        `Lanjutkan pola dua larik berikut: ${shown}, ...`,
        String(nextVal),
        dist,
        `Larik ganjil (suku 1, 3, 5, 7): ${a0}, ${a0 + da}, ${a0 + 2 * da}, ... selalu bertambah +${da}. Maka suku ke-7 = ${a0 + 2 * da} + ${da} = ${nextVal}. (Larik genap berkurang ${Math.abs(db)}).`,
        'Deret Angka dan Pola Bilangan',
        'Bila deret naik lalu turun berulang, pisahkan suku posisi ganjil dan posisi genap.',
        i + 680
      );
    } else {
      const a0 = 1 + i;
      const a1 = 4 + i + (i % 3);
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

  // 7. NUMERIK: PERBANDINGAN (35 questions)
  const stoppedCombos: Array<[number, number, number, number]> = [
    [12, 30, 10, 4],
    [15, 24, 8, 4],
    [20, 25, 10, 3],
    [18, 22, 6, 4],
    [24, 20, 5, 3],
    [16, 26, 8, 6],
    [14, 28, 8, 6],
  ];
  for (let i = 0; i < 35; i++) {
    if (i % 2 === 0) {
      const j = i / 2; // 0..17
      const kScale = 1 + Math.floor(j / stoppedCombos.length); // 1, 2, 3
      const base = stoppedCombos[j % stoppedCombos.length];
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
      const j = (i - 1) / 2; // 0..16
      const fuel1 = 3 + j;
      const kmPerLiter = 11 + (j % 5);
      const dist1 = fuel1 * kmPerLiter;
      const fuel2 = fuel1 + 3 + (j % 4);
      const dist2 = fuel2 * kmPerLiter;
      const dist = buildNumericDistractors(dist2, [-kmPerLiter, kmPerLiter, 10, -10, 20], (n) => `${n} km`);
      pushQ(
        'Perbandingan',
        j < 12 ? 'Mudah' : 'Menengah',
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

  // 8. NUMERIK: PERSENTASE (30 questions)
  const doubleDiscounts: Array<[number, number]> = [
    [10, 5], [10, 15], [10, 20], [15, 10], [15, 20],
    [20, 5], [20, 10], [20, 15], [25, 10], [25, 20],
    [30, 10], [30, 15], [35, 10], [40, 15], [50, 10],
  ];
  for (let i = 0; i < 30; i++) {
    if (i % 2 === 0) {
      const j = i / 2; // 0..14
      const disc = [10, 15, 20, 25, 30][j % 5];
      const orig = (120 + j * 25) * 1000;
      const paid = (orig * (100 - disc)) / 100;
      const dist = buildNumericDistractors(orig, [-25000, 25000, -50000, 50000, 30000], formatRp);
      pushQ(
        'Persentase',
        j < 6 ? 'Mudah' : 'Menengah',
        `Setelah mendapatkan diskon ${disc}%, seorang pembeli membayar ${formatRp(paid)} untuk sebuah perangkat kerja. Berapakah harga awal perangkat tersebut sebelum diskon?`,
        formatRp(orig),
        dist,
        `Harga bayar setara (100% - ${disc}%) = ${100 - disc}% dari harga awal. Harga awal = ${formatRp(paid)} × 100 / ${100 - disc} = ${formatRp(orig)}.`,
        'Persentase, Diskon, Untung-Rugi, dan Bunga',
        'Jangan menambahkan persentase diskon ke harga bayar secara langsung; bagi harga bayar dengan (100% - diskon%).',
        i + 900
      );
    } else {
      const j = (i - 1) / 2; // 0..14
      const [d1, d2] = doubleDiscounts[j];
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

  // 9. NUMERIK: PECAHAN (35 questions)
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
  for (let i = 0; i < 35; i++) {
    const [pctLabel, num1, den1] = specialFracs[i % specialFracs.length];
    const mult1 = (2 + Math.floor(i / specialFracs.length)) * den1;
    const part1 = (mult1 / den1) * num1;

    const den2 = [3, 4, 5, 6][i % 4];
    const num2 = 1 + (i % (den2 - 1));
    const mult2 = (3 + (i % 5)) * den2;
    const part2 = (mult2 / den2) * num2;

    const total = part1 + part2;
    const dist = buildNumericDistractors(total, [-4, -2, 2, 4, 6], (n) => String(n));
    pushQ(
      'Pecahan',
      i < 12 ? 'Mudah' : i < 23 ? 'Menengah' : 'Sulit',
      `Nilai dari (${pctLabel} × ${mult1}) + (${num2}/${den2} × ${mult2}) adalah...`,
      String(total),
      dist,
      `Ubah ${pctLabel} menjadi pecahan ${num1}/${den1}. Maka (${num1}/${den1} × ${mult1}) = ${part1}, dan (${num2}/${den2} × ${mult2}) = ${part2}. Jumlahnya = ${part1} + ${part2} = ${total}.`,
      'Pecahan, Desimal, dan Persen',
      'Hafalkan pecahan perdelapan (12,5% = 1/8; 37,5% = 3/8; 62,5% = 5/8; 87,5% = 7/8).',
      i + 1000
    );
  }

  // 10. NUMERIK: SOAL CERITA MATEMATIKA (30 questions)
  for (let i = 0; i < 30; i++) {
    if (i % 2 === 0) {
      const j = i / 2; // 0..14
      const v1 = 35 + j * 3;
      const v2 = 45 + (j % 4) * 5;
      const hours = 1 + (j % 3);
      const distance = (v1 + v2) * hours;
      const startHour = 6 + (j % 3);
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
        j < 5 ? 'Mudah' : 'Menengah',
        `Jarak kota A dan B adalah ${distance} km. Pada pukul ${String(startHour).padStart(2, '0')}.00, mobil X berangkat dari kota A menuju B berkecepatan ${v1} km/jam. Pada waktu yang sama, mobil Y berangkat dari kota B menuju A berkecepatan ${v2} km/jam. Pukul berapakah keduanya berpapasan?`,
        ans,
        dist,
        `Waktu berpapasan = Jarak / (v1 + v2) = ${distance} / (${v1} + ${v2}) = ${distance} / ${v1 + v2} = ${hours} jam. Berangkat pukul ${String(startHour).padStart(2, '0')}.00 + ${hours} jam = pukul ${ans}.`,
        'Soal Cerita Matematika (Jarak, Kecepatan, Umur, & Peluang)',
        'Jika berangkat berlawanan arah, jumlahkan kedua kecepatan sebagai pembagi jarak.',
        i + 1060
      );
    } else {
      const j = (i - 1) / 2; // 0..14
      const sizePairs: Array<[number, number]> = [[10, 10], [15, 10], [12, 8], [16, 4], [15, 25]];
      const [n1, n2] = sizePairs[j % sizePairs.length];
      const x1 = 68 + j;
      const x2 = x1 + 6 + (j % 3) * 2;
      const totalScore = n1 * x1 + n2 * x2;
      const totalN = n1 + n2;
      const avg = totalScore / totalN;
      const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0$/, '').replace('.', ','));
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

  // 11. NUMERIK: KUANTITATIF X vs Y (25 questions)
  for (let i = 0; i < 25; i++) {
    const caseType = i % 4;
    const subIdx = Math.floor(i / 4);
    if (caseType === 0) {
      const k = 3 + subIdx; // 3..9 (7 questions)
      const y = k - 1;
      pushQ(
        'Kuantitatif',
        subIdx < 5 ? 'Menengah' : 'Sulit',
        `Diketahui x adalah bilangan bulat yang memenuhi x² = ${k * k}, sedangkan y = ${y}. Hubungan yang tepat antara x dan y adalah...`,
        'Hubungan x dan y tidak dapat ditentukan',
        ['x > y', 'x < y', 'x = y', 'x = 2y'],
        `Dari x² = ${k * k}, nilai x bisa +${k} atau -${k}. Jika x = +${k} maka x > y, namun jika x = -${k} maka x < y. Jadi hubungan tidak dapat ditentukan.`,
        'Penalaran Kuantitatif (Hubungan X dan Y)',
        'Persamaan kuadrat x² = a² selalu memiliki dua akar (+a dan -a) jika tanda x tidak dibatasi.',
        i + 1180
      );
    } else if (caseType === 1) {
      const a = 5 + subIdx; // 5..10 (6 questions)
      const b = 2 + (subIdx % 3);
      const pVal = a * b + a;
      const qVal = a * b + b;
      pushQ(
        'Kuantitatif',
        subIdx < 4 ? 'Mudah' : 'Menengah',
        `Diketahui P = ${a} × ${b} + ${a} dan Q = ${a} × ${b} + ${b}. Hubungan yang benar antara P dan Q adalah...`,
        'P > Q',
        ['P < Q', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
        `P = ${pVal} dan Q = ${qVal}. Karena ${a} > ${b}, jelas P > Q.`,
        'Penalaran Kuantitatif (Hubungan X dan Y)',
        'Coret suku yang identik di kedua sisi sebelum membandingkan sisanya.',
        i + 1230
      );
    } else if (caseType === 2) {
      const exp = 2 + subIdx; // x^2..x^7 (6 questions)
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
      const m = 3 + (subIdx % 4);
      const val = 5 + subIdx; // 5..10 (6 questions)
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

  // 12. FIGURAL (100 questions: 25 Analogi Gambar + 25 Ketidaksamaan Gambar + 25 Serial Gambar + 25 Pola Visual)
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
  const fills: Array<'outline' | 'solid' | 'striped'> = ['outline', 'solid', 'striped'];

  const rotateAligned = <T,>(items: [T, T, T, T, T], shift: number): { arr: [T, T, T, T, T]; zeroNewIdx: number } => {
    const s = ((shift % 5) + 5) % 5;
    const arr: [T, T, T, T, T] = [
      items[(0 + s) % 5],
      items[(1 + s) % 5],
      items[(2 + s) % 5],
      items[(3 + s) % 5],
      items[(4 + s) % 5],
    ];
    return { arr, zeroNewIdx: (5 - s) % 5 };
  };

  // 12A. ANALOGI GAMBAR (25 questions)
  for (let i = 0; i < 25; i++) {
    const s1 = shapes[i % 8];
    const s2 = shapes[(i + 1 + Math.floor(i / 8)) % 8];
    const rotStart = [0, 45, 90, 135][Math.floor(i / 8) % 4];
    const rotStep = [45, 90, 135, 180][i % 4];
    const rotTarget = (rotStart + rotStep) % 360;
    const f1 = fills[i % 3];
    const f2 = fills[(i + 1) % 3];
    const d1 = 1 + (i % 3);
    const dStep = i >= 12 ? 2 : 1;
    const d2 = d1 + dStep;
    const inner: 'none' | 'line' = i >= 16 ? 'line' : 'none';

    const correctOpt: FiguralVisual['optionShapes'][0] = {
      shape: s2,
      rotation: rotTarget,
      fill: f2,
      dots: d2,
      inner,
    };

    const rawOpts: [
      FiguralVisual['optionShapes'][0],
      FiguralVisual['optionShapes'][0],
      FiguralVisual['optionShapes'][0],
      FiguralVisual['optionShapes'][0],
      FiguralVisual['optionShapes'][0]
    ] = [
      correctOpt,
      { shape: s2, rotation: (rotTarget + 90) % 360, fill: f2, dots: d2, inner },
      { shape: s2, rotation: rotTarget, fill: f1, dots: d2, inner },
      { shape: s2, rotation: rotTarget, fill: f2, dots: d1, inner },
      { shape: s1, rotation: rotTarget, fill: f2, dots: d2, inner },
    ];

    const { arr: optionShapes, zeroNewIdx: correctIdx } = rotateAligned(rawOpts, i * 2 + 1);
    const options = optionShapes.map(
      (o) =>
        `${shapeIndo[o.shape]} (${fillIndo[o.fill]}, rotasi ${o.rotation}°, ${o.dots} titik${o.inner === 'line' ? ', bergaris dalam' : ''})`
    ) as [string, string, string, string, string];

    const innerDesc = inner === 'line' ? ' berpenunjuk garis' : '';
    pushAlignedQ(
      'Analogi Gambar',
      i < 6 ? 'Mudah' : i < 17 ? 'Menengah' : 'Sulit',
      `Perhatikan diagram transformasi: Gambar 1 (${shapeIndo[s1]}${innerDesc}, ${fillIndo[f1]}, rotasi ${rotStart}°, ${d1} titik) berubah menjadi Gambar 2 (${shapeIndo[s1]}${innerDesc}, ${fillIndo[f2]}, rotasi ${rotTarget}°, ${d2} titik). Jika pola yang sama diterapkan pada Gambar 3 (${shapeIndo[s2]}${innerDesc}, ${fillIndo[f1]}, rotasi ${rotStart}°, ${d1} titik), manakah Gambar 4 yang tepat?`,
      options,
      correctIdx,
      `Aturan Gambar 1 → 2: bentuk dasar tetap, rotasi bertambah +${rotStep}° (${rotStart}° → ${rotTarget}°), corak berubah dari ${fillIndo[f1]} menjadi ${fillIndo[f2]}, dan jumlah titik bertambah +${dStep} (${d1} → ${d2}). Diterapkan pada ${shapeIndo[s2]} menghasilkan opsi ${String.fromCharCode(65 + correctIdx)}: ${options[correctIdx]}.`,
      'Figural: Analogi Gambar',
      'Periksa tiga atribut berurutan: perubahan sudut rotasi, perubahan corak isi, dan selisih jumlah titik.',
      {
        type: 'analogy',
        promptShapes: [
          { shape: s1, rotation: rotStart, fill: f1, dots: d1, inner },
          { shape: s1, rotation: rotTarget, fill: f2, dots: d2, inner },
          { shape: s2, rotation: rotStart, fill: f1, dots: d1, inner },
        ],
        optionShapes,
      }
    );
  }

  // 12B. KETIDAKSAMAAN GAMBAR (25 questions across 3 distinct visual rules)
  const polyPool = [
    { shape: 'triangle' as const, sides: 3 },
    { shape: 'square' as const, sides: 4 },
    { shape: 'pentagon' as const, sides: 5 },
    { shape: 'hexagon' as const, sides: 6 },
    { shape: 'diamond' as const, sides: 4 },
    { shape: 'star' as const, sides: 5 },
  ];

  for (let i = 0; i < 25; i++) {
    const oddIdx = (i * 2 + 1) % 5;

    if (i < 9) {
      // Rule 1 (9 questions): Jumlah sisi/sudut = jumlah titik (kecuali 1 gambar)
      const skipIdx = i % 6;
      const selected = polyPool.filter((_, idxP) => idxP !== skipIdx); // 5 shapes
      const fill = fills[i % 3];
      const delta = i % 2 === 0 ? -1 : 1;
      const inner: 'none' | 'line' = i >= 5 ? 'line' : 'none';
      const optionShapes = selected.map((item, k) => ({
        shape: item.shape,
        rotation: (k * 45 + i * 15) % 180,
        fill,
        dots: k === oddIdx ? item.sides + delta : item.sides,
        inner,
      }));
      const options = optionShapes.map(
        (o, k) => `Gambar ${String.fromCharCode(65 + k)}: ${shapeIndo[o.shape]} (${o.dots} titik)`
      ) as [string, string, string, string, string];
      const setNames = selected.map((s) => shapeIndo[s.shape]).join(', ');

      pushAlignedQ(
        'Ketidaksamaan Gambar',
        i < 6 ? 'Mudah' : 'Menengah',
        `Amati kelima bangun datar bercorak ${fillIndo[fill]}${inner === 'line' ? ' dengan garis penunjuk dalam' : ''} (${setNames}). Empat gambar memiliki kesamaan hubungan antara jumlah sisi/sudut luar dan jumlah titik, sedangkan satu gambar menyimpang (${delta > 0 ? 'kelebihan' : 'kekurangan'} 1 titik). Manakah gambar yang tidak sepola?`,
        options,
        oddIdx,
        `Pada empat gambar lainnya, jumlah titik tepat sama dengan jumlah sisi/sudut bangunnya. Sedangkan pada ${options[oddIdx]}, jumlah titik tidak sesuai (${selected[oddIdx].sides + delta} titik untuk ${selected[oddIdx].sides} sisi/sudut).`,
        'Figural: Ketidaksamaan Gambar (Odd One Out)',
        'Hitung jumlah sisi/sudut tiap bangun lalu cocokkan dengan jumlah titik di sekitarnya.',
        {
          type: 'odd-one-out',
          promptShapes: [],
          optionShapes,
        }
      );
    } else if (i < 17) {
      // Rule 2 (8 questions): 4 gambar memiliki corak isi sama, 1 berbeda
      const sub = i - 9;
      const startShapeIdx = sub % shapes.length;
      const chosenShapes = Array.from({ length: 5 }, (_, k) => shapes[(startShapeIdx + k) % shapes.length]);
      const mainFill = fills[sub % 3];
      const oddFill = fills[(sub + 1) % 3];
      const dotCount = 1 + (sub % 3);
      const inner: 'none' | 'line' = sub >= 4 ? 'line' : 'none';

      const optionShapes = chosenShapes.map((sh, k) => ({
        shape: sh,
        rotation: (k * 45) % 360,
        fill: k === oddIdx ? oddFill : mainFill,
        dots: dotCount,
        inner,
      }));
      const options = optionShapes.map(
        (o, k) => `Gambar ${String.fromCharCode(65 + k)}: ${shapeIndo[o.shape]} (${fillIndo[o.fill]})`
      ) as [string, string, string, string, string];
      const setNames = chosenShapes.map((s) => shapeIndo[s]).join(', ');

      pushAlignedQ(
        'Ketidaksamaan Gambar',
        'Menengah',
        `Perhatikan lima simbol bertitik ${dotCount}${inner === 'line' ? ' bergaris dalam' : ''} berikut (${setNames}). Empat gambar mengikuti pola corak isi yang seragam, sedangkan satu gambar berbeda sendiri. Manakah yang berbeda?`,
        options,
        oddIdx,
        `Empat gambar lainnya sama-sama bercorak ${fillIndo[mainFill]}, sedangkan ${options[oddIdx]} bercorak ${fillIndo[oddFill]}.`,
        'Figural: Ketidaksamaan Gambar (Odd One Out)',
        'Bandingkan pola arsiran/isi bangun secara cepat sebelum melihat detail rotasi.',
        {
          type: 'odd-one-out',
          promptShapes: [],
          optionShapes,
        }
      );
    } else {
      // Rule 3 (8 questions): 4 gambar memiliki/tidak memiliki garis penunjuk dalam atau paritas titik berbeda
      const sub = i - 17;
      const startShapeIdx = (sub + 2) % shapes.length;
      const chosenShapes = Array.from({ length: 5 }, (_, k) => shapes[(startShapeIdx + k) % shapes.length]);
      const fill = fills[sub % 3];
      const mainInner: 'none' | 'line' = sub % 2 === 0 ? 'line' : 'none';
      const oddInner: 'none' | 'line' = mainInner === 'line' ? 'none' : 'line';
      const baseDots = 2 + (sub % 3);

      const optionShapes = chosenShapes.map((sh, k) => ({
        shape: sh,
        rotation: (k * 90 + sub * 45) % 360,
        fill,
        dots: baseDots,
        inner: k === oddIdx ? oddInner : mainInner,
      }));
      const options = optionShapes.map(
        (o, k) =>
          `Gambar ${String.fromCharCode(65 + k)}: ${shapeIndo[o.shape]} (${o.inner === 'line' ? 'ada garis dalam' : 'tanpa garis dalam'})`
      ) as [string, string, string, string, string];
      const setNames = chosenShapes.map((s) => shapeIndo[s]).join(', ');

      pushAlignedQ(
        'Ketidaksamaan Gambar',
        sub < 3 ? 'Menengah' : 'Sulit',
        `Dari lima figur ${fillIndo[fill]} dengan ${baseDots} titik berikut (${setNames}), empat figur memiliki kesamaan kelengkapan komponen internal, sementara satu figur berbeda. Pilih gambar yang tidak sekelompok!`,
        options,
        oddIdx,
        `Empat figur lainnya sama-sama ${mainInner === 'line' ? 'memiliki garis penunjuk di dalam bangun' : 'polos tanpa garis penunjuk di dalam bangun'}, sedangkan ${options[oddIdx]} justru ${oddInner === 'line' ? 'memiliki garis dalam' : 'tanpa garis dalam'}.`,
        'Figural: Ketidaksamaan Gambar (Odd One Out)',
        'Cek elemen internal (garis penunjuk/sumbu) selain bentuk luar bangun.',
        {
          type: 'odd-one-out',
          promptShapes: [],
          optionShapes,
        }
      );
    }
  }

  // 12C. SERIAL GAMBAR (25 questions - unique sequences & aligned options)
  for (let i = 0; i < 25; i++) {
    const s = shapes[i % shapes.length];
    const startRot = (Math.floor(i / shapes.length) * 90 + (i % 4) * 45) % 360;
    const stepRot = [45, 90, 135, 315][i % 4];
    const rotLabel = stepRot === 315 ? '-45° (315° searah jarum jam)' : `+${stepRot}°`;

    const fillMode = i % 3;
    const fillAt = (step: number): 'outline' | 'solid' | 'striped' => {
      if (fillMode === 0) return step % 2 === 0 ? 'outline' : 'solid';
      if (fillMode === 1) return step % 2 === 0 ? 'solid' : 'striped';
      return fills[step % 3];
    };
    const fillRuleDesc =
      fillMode === 0
        ? 'putih–penuh bergantian'
        : fillMode === 1
        ? 'penuh–bergaris bergantian'
        : 'putih → penuh → bergaris berulang';

    const dotMode = i % 2;
    const dotsAt = (step: number) => (dotMode === 0 ? step + 1 : 5 - step);
    const dotRuleDesc = dotMode === 0 ? 'titik bertambah +1' : 'titik berkurang -1';

    const promptShapes: FiguralVisual['promptShapes'] = [0, 1, 2, 3].map((step) => ({
      shape: s,
      rotation: (startRot + step * stepRot) % 360,
      fill: fillAt(step),
      dots: dotsAt(step),
      inner: 'line',
    }));

    const targetRot = (startRot + 4 * stepRot) % 360;
    const targetFill = fillAt(4);
    const targetDots = dotsAt(4);
    const altFill1 = fills[(fills.indexOf(targetFill) + 1) % 3];
    const altDots = dotMode === 0 ? targetDots - 1 : targetDots + 1;

    const correctOpt: FiguralVisual['optionShapes'][0] = {
      shape: s,
      rotation: targetRot,
      fill: targetFill,
      dots: targetDots,
      inner: 'line',
    };

    const rawOpts: [
      FiguralVisual['optionShapes'][0],
      FiguralVisual['optionShapes'][0],
      FiguralVisual['optionShapes'][0],
      FiguralVisual['optionShapes'][0],
      FiguralVisual['optionShapes'][0]
    ] = [
      correctOpt,
      { shape: s, rotation: (targetRot + 90) % 360, fill: targetFill, dots: targetDots, inner: 'line' },
      { shape: s, rotation: targetRot, fill: altFill1, dots: targetDots, inner: 'line' },
      { shape: s, rotation: targetRot, fill: targetFill, dots: altDots, inner: 'line' },
      { shape: s, rotation: (targetRot + 45) % 360, fill: altFill1, dots: targetDots, inner: 'line' },
    ];

    const { arr: optionShapes, zeroNewIdx: correctIdx } = rotateAligned(rawOpts, i * 3 + 2);
    const options = optionShapes.map(
      (o) => `${shapeIndo[o.shape]} (${fillIndo[o.fill]}, rotasi ${o.rotation}°, ${o.dots} titik)`
    ) as [string, string, string, string, string];

    pushAlignedQ(
      'Serial Gambar',
      i < 6 ? 'Mudah' : i < 18 ? 'Menengah' : 'Sulit',
      `Perhatikan seri ke-1 hingga ke-4 (awal rotasi ${startRot}°, ${shapeIndo[s]} berputar ${rotLabel} per langkah, corak ${fillRuleDesc}, dan ${dotRuleDesc}). Gambar manakah yang tepat mengisi posisi seri ke-5?`,
      options,
      correctIdx,
      `Pada langkah ke-5: sudut rotasi = (${startRot}° + 4 × ${stepRot}°) mod 360° = ${targetRot}°, corak isi menjadi ${fillIndo[targetFill]}, dan jumlah titik menjadi ${targetDots}. Jawaban tepat adalah ${String.fromCharCode(65 + correctIdx)}.`,
      'Figural: Serial Gambar (Kelanjutan Pola)',
      'Pisahkan analisis rotasi sudut, pergantian corak isi, dan perubahan jumlah titik satu per satu.',
      {
        type: 'sequence',
        promptShapes,
        optionShapes,
      }
    );
  }

  // 12D. POLA VISUAL / MATRIKS (25 questions - unique triples & non-spoiling prompt)
  const matrixTriples: Array<[typeof shapes[number], typeof shapes[number], typeof shapes[number]]> = [];
  for (let a = 0; a < shapes.length && matrixTriples.length < 25; a++) {
    for (let b = a + 1; b < shapes.length && matrixTriples.length < 25; b++) {
      for (let c = b + 1; c < shapes.length && matrixTriples.length < 25; c++) {
        matrixTriples.push([shapes[a], shapes[b], shapes[c]]);
      }
    }
  }

  for (let i = 0; i < 25; i++) {
    const [sh1, sh2, sh3] = matrixTriples[i];
    const f1 = fills[i % 3];
    const f2 = fills[(i + 1) % 3];
    const targetFill = fills[(i + 2) % 3];
    const dotStep = i % 2 === 0 ? 1 : 0; // 1->2->3 or 2->2->2
    const d1 = dotStep === 1 ? 1 : 2 + (i % 2);
    const d2 = d1 + dotStep;
    const targetDots = d2 + dotStep;
    const rot1 = (i % 4) * 45;
    const rotStep = i >= 12 ? 45 : 0;
    const rot2 = (rot1 + rotStep) % 360;
    const targetRot = (rot2 + rotStep) % 360;
    const inner: 'none' | 'line' = rotStep > 0 ? 'line' : 'none';

    const correctOpt: FiguralVisual['optionShapes'][0] = {
      shape: sh3,
      rotation: targetRot,
      fill: targetFill,
      dots: targetDots,
      inner,
    };

    const rawOpts: [
      FiguralVisual['optionShapes'][0],
      FiguralVisual['optionShapes'][0],
      FiguralVisual['optionShapes'][0],
      FiguralVisual['optionShapes'][0],
      FiguralVisual['optionShapes'][0]
    ] = [
      correctOpt,
      { shape: sh3, rotation: targetRot, fill: f2, dots: targetDots, inner },
      { shape: sh3, rotation: targetRot, fill: f1, dots: targetDots, inner },
      { shape: sh1, rotation: targetRot, fill: targetFill, dots: targetDots, inner },
      { shape: sh2, rotation: targetRot, fill: targetFill, dots: targetDots, inner },
    ];

    const { arr: optionShapes, zeroNewIdx: correctIdx } = rotateAligned(rawOpts, i + 1);
    const options = optionShapes.map(
      (o) =>
        `${shapeIndo[o.shape]} (${fillIndo[o.fill]}${rotStep > 0 ? `, rotasi ${o.rotation}°` : ''}, ${o.dots} titik)`
    ) as [string, string, string, string, string];

    pushAlignedQ(
      'Pola Visual',
      i < 4 ? 'Mudah' : i < 12 ? 'Menengah' : 'Sulit',
      `Pada baris ke-3 sebuah matriks 3×3 yang mewajibkan tiap baris berisi tepat satu ${shapeIndo[sh1]}, ${shapeIndo[sh2]}, dan ${shapeIndo[sh3]} dengan tiga corak berbeda (${fillIndo[f1]}, ${fillIndo[f2]}, ${fillIndo[targetFill]}): sel ke-1 berisi ${shapeIndo[sh1]} (${fillIndo[f1]}, ${d1} titik) dan sel ke-2 berisi ${shapeIndo[sh2]} (${fillIndo[f2]}, ${d2} titik)${rotStep > 0 ? ` dengan rotasi bertambah +${rotStep}° tiap kolom` : ''}. Sel ke-3 yang tepat untuk melengkapi tanda (?) adalah...`,
      options,
      correctIdx,
      `Bentuk yang belum muncul pada baris ke-3 adalah ${shapeIndo[sh3]}, corak yang belum muncul adalah ${fillIndo[targetFill]}, dan ${dotStep > 0 ? `jumlah titik bertambah +1 menjadi ${targetDots}` : `jumlah titik tetap ${targetDots}`}${rotStep > 0 ? ` dengan rotasi ${targetRot}°` : ''}. Jawaban tepat adalah ${String.fromCharCode(65 + correctIdx)}.`,
      'Figural: Pola Visual & Matriks Gambar',
      'Gunakan eliminasi baris/kolom layaknya Sudoku untuk menemukan bentuk dan corak yang hilang.',
      {
        type: 'analogy',
        promptShapes: [
          { shape: sh1, rotation: rot1, fill: f1, dots: d1, inner },
          { shape: sh2, rotation: rot2, fill: f2, dots: d2, inner },
        ],
        optionShapes,
      }
    );
  }

  // Safety guard: should already be exact 500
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
