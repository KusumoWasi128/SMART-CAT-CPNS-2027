import type { Difficulty, Question } from '../../types';

// Deterministic option shuffler so correct answer positions distribute evenly A-E
function buildShuffledQuestion(
  id: string,
  subcategory: string,
  difficulty: Difficulty,
  question: string,
  correctOption: string,
  distractors: [string, string, string, string],
  explanation: string,
  materialRef: string,
  tip: string,
  seed: number
): Question {
  const all = [correctOption, ...distractors];
  const shift = seed % 5;
  const options: [string, string, string, string, string] = [
    all[(0 + shift) % 5],
    all[(1 + shift) % 5],
    all[(2 + shift) % 5],
    all[(3 + shift) % 5],
    all[(4 + shift) % 5],
  ];
  // Rotate further with deterministic swap based on seed
  const swapIdx = (seed * 3 + 1) % 5;
  const tmp = options[0];
  options[0] = options[swapIdx];
  options[swapIdx] = tmp;

  const correctIndex = options.indexOf(correctOption);
  return {
    id,
    category: 'TWK',
    subcategory,
    difficulty,
    question,
    options,
    correctIndex,
    explanation,
    materialRef,
    tip,
  };
}

interface TwkFactItem {
  subcategory: string;
  difficulty: Difficulty;
  question: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
  materialRef: string;
  tip: string;
}

const curatedTwkFacts: TwkFactItem[] = [
  // PANCASILA
  {
    subcategory: 'Pancasila',
    difficulty: 'Mudah',
    question: 'Tanggal penetapan Pancasila secara yuridis sebagai dasar negara oleh PPKI bersamaan dengan pengesahan UUD 1945 adalah...',
    correct: '18 Agustus 1945',
    distractors: ['1 Juni 1945', '22 Juni 1945', '17 Agustus 1945', '19 Agustus 1945'],
    explanation: 'PPKI mengesahkan UUD 1945 beserta rumusan Pancasila dalam Pembukaan alinea keempat pada sidang tanggal 18 Agustus 1945.',
    materialRef: 'Pancasila sebagai Ideologi dan Dasar Negara',
    tip: 'Bedakan 1 Juni (hari lahir istilah Pancasila oleh Soekarno), 22 Juni (Piagam Jakarta), dan 18 Agustus (pengesahan konstitusional).',
  },
  {
    subcategory: 'Pancasila',
    difficulty: 'Menengah',
    question: 'Dimensi ideologi terbuka Pancasila yang menunjukkan bahwa nilai-nilai Pancasila mencerminkan kenyataan hidup yang berakar dalam budaya bangsa disebut dimensi...',
    correct: 'Realitas',
    distractors: ['Idealitas', 'Fleksibilitas', 'Normatif', 'Instrumental'],
    explanation: 'Dimensi realitas berarti nilai dasar Pancasila benar-benar hidup, berakar, dan berkembang dalam kenyataan masyarakat Indonesia.',
    materialRef: 'Pancasila sebagai Ideologi dan Dasar Negara',
    tip: 'Tiga dimensi ideologi terbuka: Realitas (nyata berakar), Idealitas (cita-cita luhur), Fleksibilitas (mampu berkembang).',
  },
  {
    subcategory: 'Pancasila',
    difficulty: 'Menengah',
    question: 'Hubungan antar-sila dalam Pancasila bersifat hierarkis-piramidal, yang artinya...',
    correct: 'Sila pertama menjiwai dan mendasari sila kedua hingga kelima secara berurutan',
    distractors: [
      'Setiap sila berdiri terpisah dan boleh diterapkan sebagian saja',
      'Sila kelima lebih tinggi kedudukannya daripada sila pertama',
      'Sila-sila Pancasila dapat diubah urutannya sesuai kebutuhan daerah',
      'Hanya sila keempat yang menjadi pedoman pengambilan keputusan publik',
    ],
    explanation: 'Susunan hierarkis-piramidal berarti sila di atas menjadi dasar dan menjiwai sila di bawahnya, membentuk kesatuan bulat dan utuh.',
    materialRef: 'Pancasila sebagai Ideologi dan Dasar Negara',
    tip: 'Ingat kata kunci "hierarkis-piramidal": berjenjang dari Sila 1 di puncak/dasar menjiwai sila berikutnya.',
  },
  {
    subcategory: 'Pancasila',
    difficulty: 'Mudah',
    question: 'Ketetapan MPR yang memuat 45 butir pedoman penghayatan dan pengamalan Pancasila yang berlaku sebagai acuan materi kebangsaan adalah...',
    correct: 'Tap MPR No. I/MPR/2003',
    distractors: ['Tap MPR No. XVIII/MPR/1998', 'Tap MPR No. III/MPR/2000', 'Tap MPR No. II/MPR/1978', 'Tap MPR No. IX/MPR/2001'],
    explanation: 'Tap MPR No. I/MPR/2003 meninjau materi dan status hukum Tap MPR sebelumnya serta memuat 45 butir pengamalan Pancasila.',
    materialRef: 'Pancasila sebagai Ideologi dan Dasar Negara',
    tip: 'Tap MPR II/1978 berisi 36 butir P4 lama; penyempurnaannya menjadi 45 butir ditetapkan melalui Tap MPR I/MPR/2003.',
  },
  // UUD 1945
  {
    subcategory: 'UUD 1945',
    difficulty: 'Mudah',
    question: 'Pasal 1 ayat (3) UUD NRI Tahun 1945 hasil amandemen ketiga menegaskan bahwa Negara Indonesia adalah...',
    correct: 'Negara hukum',
    distractors: ['Negara federal', 'Negara serikat', 'Negara parlementer', 'Negara kekuasaan mutlak'],
    explanation: 'Pasal 1 ayat (3) UUD 1945 secara singkat dan tegas menyatakan: "Negara Indonesia adalah negara hukum."',
    materialRef: 'Undang-Undang Dasar NRI Tahun 1945',
    tip: 'Pasal 1 memiliki 3 ayat: (1) Negara Kesatuan Republik, (2) Kedaulatan rakyat menurut UUD, (3) Negara hukum.',
  },
  {
    subcategory: 'UUD 1945',
    difficulty: 'Menengah',
    question: 'Ketentuan mengenai kebebasan memeluk agama dan beribadat menurut agama dan kepercayaannya masing-masing selain Pasal 29 ayat (2) juga dijamin sebagai hak asasi manusia dalam...',
    correct: 'Pasal 28E ayat (1) UUD 1945',
    distractors: ['Pasal 28A UUD 1945', 'Pasal 28B ayat (1) UUD 1945', 'Pasal 28G ayat (2) UUD 1945', 'Pasal 28H ayat (4) UUD 1945'],
    explanation: 'Pasal 28E ayat (1) menjamin setiap orang bebas memeluk agama dan beribadat menurut agamanya, memilih pendidikan, pekerjaan, dan kewarganegaraan.',
    materialRef: 'Undang-Undang Dasar NRI Tahun 1945',
    tip: 'Kaitkan huruf E pada Pasal 28E dengan "Ekspresi beragama, berserikat, dan berpendapat".',
  },
  {
    subcategory: 'UUD 1945',
    difficulty: 'Sulit',
    question: 'Menurut Pasal 28I ayat (1) UUD NRI Tahun 1945, hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun (non-derogable rights) meliputi hal berikut, KECUALI...',
    correct: 'Hak atas jaminan sosial dan perumahan layak',
    distractors: [
      'Hak untuk hidup',
      'Hak untuk tidak disiksa',
      'Hak kemerdekaan pikiran dan hati nurani',
      'Hak untuk tidak dituntut atas dasar hukum yang berlaku surut',
    ],
    explanation: 'Pasal 28I ayat (1) menyebutkan 7 hak non-derogable: hidup, tidak disiksa, kemerdekaan pikiran & hati nurani, beragama, tidak diperbudak, diakui sebagai pribadi di hadapan hukum, dan tidak dituntut hukum retroaktif. Jaminan sosial diatur dalam Pasal 28H.',
    materialRef: 'Undang-Undang Dasar NRI Tahun 1945',
    tip: 'Fokus pada daftar 7 hak mutlak Pasal 28I ayat (1); hak kesejahteraan/sosial berada pada Pasal 28H.',
  },
  {
    subcategory: 'UUD 1945',
    difficulty: 'Menengah',
    question: 'Syarat sah pengajuan usul perubahan pasal-pasal UUD NRI Tahun 1945 menurut Pasal 37 ayat (1) adalah diajukan oleh sekurang-kurangnya...',
    correct: '1/3 dari jumlah anggota MPR',
    distractors: [
      '1/2 dari jumlah anggota MPR',
      '2/3 dari jumlah anggota MPR',
      '1/4 dari jumlah anggota DPR',
      '50% + 1 anggota DPD dan DPR',
    ],
    explanation: 'Pasal 37 mengatur: usul diajukan minimal 1/3 anggota MPR, sidang dihadiri minimal 2/3 anggota MPR, dan putusan disetujui minimal 50% + 1 dari seluruh anggota MPR.',
    materialRef: 'Undang-Undang Dasar NRI Tahun 1945',
    tip: 'Rumus angka Pasal 37: Usul 1/3, Kuorum sidang 2/3, Putusan 50%+1 seluruh anggota MPR.',
  },
  // BHINNEKA TUNGGAL IKA
  {
    subcategory: 'Bhinneka Tunggal Ika',
    difficulty: 'Mudah',
    question: 'Semboyan "Bhinneka Tunggal Ika" dikutip dari kitab sastra masa Majapahit berjudul...',
    correct: 'Kakawin Sutasoma karya Mpu Tantular',
    distractors: [
      'Kakawin Negarakertagama karya Mpu Prapanca',
      'Kitab Pararaton karya Mpu Sedah',
      'Babad Tanah Jawi karya Mpu Panuluh',
      'Serat Centhini karya Yosodipuro',
    ],
    explanation: 'Ungkapan "Bhinneka Tunggal Ika Tan Hana Dharma Mangrwa" tertulis dalam Kakawin Sutasoma karangan Mpu Tantular pada abad ke-14.',
    materialRef: 'Bhinneka Tunggal Ika',
    tip: 'Ingat pasangan: Sutasoma = Mpu Tantular; Negarakertagama = Mpu Prapanca.',
  },
  {
    subcategory: 'Bhinneka Tunggal Ika',
    difficulty: 'Menengah',
    question: 'Pengaturan teknis mengenai warna, ukuran, penggunaan Lambang Negara Garuda Pancasila serta semboyan Bhinneka Tunggal Ika diatur lebih lanjut dalam...',
    correct: 'UU Nomor 24 Tahun 2009',
    distractors: [
      'UU Nomor 12 Tahun 2011',
      'UU Nomor 39 Tahun 1999',
      'UU Nomor 23 Tahun 2014',
      'UU Nomor 20 Tahun 2023',
    ],
    explanation: 'UU No. 24 Tahun 2009 mengatur Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan.',
    materialRef: 'Bhinneka Tunggal Ika',
    tip: 'UU 24/2009 adalah payung hukum pelaksanaan Pasal 35, 36, 36A, dan 36B UUD 1945.',
  },
  // NKRI
  {
    subcategory: 'NKRI',
    difficulty: 'Menengah',
    question: 'Deklarasi Djuanda tanggal 13 Desember 1957 memiliki arti strategis bagi keutuhan wilayah NKRI karena menyatakan...',
    correct: 'Laut di antara dan sekitar pulau-pulau Indonesia merupakan satu kesatuan wilayah kedaulatan NKRI',
    distractors: [
      'Batas laut teritorial Indonesia dibatasi hanya 3 mil dari garis pantai tiap pulau',
      'Selat-selat di Nusantara menjadi wilayah bebas lintas militer asing tanpa izin',
      'Indonesia berubah menjadi negara serikat kepulauan',
      'Pulau-pulau terluar dikelola bersama negara tetangga terdekat',
    ],
    explanation: 'Sebelum Deklarasi Djuanda, laut antar-pulau selebar >6 mil dianggap laut bebas sesuai Ordonansi 1939. Deklarasi Djuanda menyatukan darat dan laut Nusantara sebagai negara kepulauan.',
    materialRef: 'Negara Kesatuan Republik Indonesia (NKRI)',
    tip: 'Tanggal 13 Desember diperingati sebagai Hari Nusantara berkat Deklarasi Djuanda 1957.',
  },
  {
    subcategory: 'NKRI',
    difficulty: 'Sulit',
    question: 'Batas Zona Ekonomi Eksklusif (ZEE) Indonesia menurut Konvensi Hukum Laut PBB (UNCLOS 1982) diukur sejauh...',
    correct: '200 mil laut dari garis pangkal kepulauan',
    distractors: [
      '12 mil laut dari garis pantai surut terendah',
      '24 mil laut dari garis pangkal lurus',
      '350 mil laut dari batas laut teritorial',
      '100 mil laut dari pulau terluar',
    ],
    explanation: 'UNCLOS 1982 menetapkan laut teritorial 12 mil laut, zona tambahan 24 mil laut, dan Zona Ekonomi Eksklusif (ZEE) 200 mil laut.',
    materialRef: 'Negara Kesatuan Republik Indonesia (NKRI)',
    tip: 'Hafalkan tangga jarak laut: 12 mil (Teritorial) -> 24 mil (Tambahan) -> 200 mil (ZEE).',
  },
  // SEJARAH PERJUANGAN BANGSA
  {
    subcategory: 'Sejarah Perjuangan Bangsa',
    difficulty: 'Mudah',
    question: 'Peristiwa Rengasdengklok pada 16 Agustus 1945 bertujuan untuk...',
    correct: 'Menjauhkan Soekarno dan Hatta dari pengaruh Jepang agar segera memproklamasikan kemerdekaan',
    distractors: [
      'Menyusun naskah UUD 1945 bersama anggota PPKI',
      'Menandatangani perjanjian gencatan senjata dengan Sekutu',
      'Membentuk Tentara Keamanan Rakyat secara rahasia',
      'Membubarkan BPUPKI dan membentuk Komite Nasional',
    ],
    explanation: 'Golongan muda membawa Soekarno dan Hatta ke Rengasdengklok agar proklamasi kemerdekaan RI tidak dianggap sebagai hadiah dari Jepang.',
    materialRef: 'Sejarah Perjuangan Bangsa Indonesia',
    tip: 'Tokoh golongan muda antara lain Sukarni, Wikana, Chaerul Saleh, dan Aidit.',
  },
  {
    subcategory: 'Sejarah Perjuangan Bangsa',
    difficulty: 'Menengah',
    question: 'Perjanjian diplomasi tahun 1948 yang menghasilkan garis demarkasi Van Mook sehingga wilayah Republik Indonesia menyempit hanya meliputi sebagian Jawa dan Sumatera adalah...',
    correct: 'Perjanjian Renville',
    distractors: ['Perjanjian Linggarjati', 'Perjanjian Roem-Royen', 'Konferensi Meja Bundar', 'Perjanjian Kalijati'],
    explanation: 'Perjanjian Renville (17 Januari 1948 di atas kapal USS Renville) memaksa RI mengakui garis Van Mook yang mempersempit wilayah de facto RI.',
    materialRef: 'Sejarah Perjuangan Bangsa Indonesia',
    tip: 'Urutan 4 diplomasi utama: Linggarjati (1947) -> Renville (1948) -> Roem-Royen (1949) -> KMB (1949).',
  },
  {
    subcategory: 'Sejarah Perjuangan Bangsa',
    difficulty: 'Sulit',
    question: 'Isi Maklumat Wakil Presiden Nomor X tanggal 16 Oktober 1945 adalah...',
    correct: 'Memberikan kekuasaan legislatif kepada KNIP sebelum MPR dan DPR terbentuk',
    distractors: [
      'Mengubah sistem pemerintahan presidensial menjadi kabinet ministerial',
      'Menganjurkan pembentukan partai-partai politik di Indonesia',
      'Menetapkan pembagian delapan provinsi pertama Republik Indonesia',
      'Mengganti nama BKR menjadi Tentara Keamanan Rakyat',
    ],
    explanation: 'Maklumat Wapres No. X (16 Okt 1945) meningkatkan status KNIP dari pembantu presiden menjadi badan legislatif sementara.',
    materialRef: 'Sejarah Perjuangan Bangsa Indonesia',
    tip: 'Bedakan: 16 Okt (No. X = KNIP legislatif), 3 Nov (pembentukan parpol), 14 Nov (sistem kabinet parlementer).',
  },
  // LEMBAGA NEGARA & KETATANEGARAAN
  {
    subcategory: 'Lembaga Negara',
    difficulty: 'Menengah',
    question: 'Hak DPR untuk melakukan penyelidikan terhadap pelaksanaan suatu undang-undang atau kebijakan pemerintah yang penting, strategis, dan berdampak luas adalah hak...',
    correct: 'Angket',
    distractors: ['Interpelasi', 'Menyatakan pendapat', 'Budget', 'Inisiatif'],
    explanation: 'Pasal 20A ayat (2) UUD 1945 memberi DPR tiga hak: interpelasi (meminta keterangan), angket (menyelidiki), dan menyatakan pendapat.',
    materialRef: 'Lembaga-Lembaga Negara RI',
    tip: 'Interpelasi = bertanya/minta keterangan; Angket = menyelidiki; Menyatakan pendapat = tindak lanjut/keadaan luar biasa.',
  },
  {
    subcategory: 'Lembaga Negara',
    difficulty: 'Menengah',
    question: 'Lembaga negara independen yang berwenang mengusulkan pengangkatan hakim agung serta menjaga kehormatan, keluhuran martabat, dan perilaku hakim adalah...',
    correct: 'Komisi Yudisial',
    distractors: ['Mahkamah Konstitusi', 'Mahkamah Agung', 'Komisi Kejaksaan', 'Dewan Pertimbangan Presiden'],
    explanation: 'Pasal 24B ayat (1) UUD 1945 menetapkan Komisi Yudisial bersifat mandiri dengan wewenang mengusulkan calon hakim agung dan mengawasi perilaku hakim.',
    materialRef: 'Lembaga-Lembaga Negara RI',
    tip: 'Ingat pembagian Pasal 24: 24A (MA), 24B (KY), 24C (MK).',
  },
  {
    subcategory: 'Sistem Ketatanegaraan Indonesia',
    difficulty: 'Sulit',
    question: 'Dalam hal ihwal kegentingan yang memaksa, Presiden berhak menetapkan Peraturan Pemerintah Pengganti Undang-Undang (Perppu) yang harus diajukan ke DPR untuk mendapat persetujuan pada...',
    correct: 'Persidangan DPR yang berikut',
    distractors: [
      'Akhir masa jabatan Presiden',
      'Masa sidang tahunan MPR berikutnya',
      'Selambat-lambatnya 180 hari setelah ditetapkan',
      'Setelah mendapat fatwa Mahkamah Konstitusi',
    ],
    explanation: 'Pasal 22 ayat (2) UUD 1945 menyatakan Perppu harus mendapat persetujuan DPR dalam persidangan yang berikut; bila tidak disetujui, Perppu wajib dicabut.',
    materialRef: 'Sistem Ketatanegaraan Indonesia',
    tip: 'Pasal 22 UUD 1945 secara khusus mengatur Perppu.',
  },
];

// Parametric verified factual banks so every single question is 100% distinct, accurate, and non-duplicate
const pasalList: Array<[string, string, string]> = [
  ['Pasal 1 ayat (1)', 'Negara Indonesia ialah Negara Kesatuan, yang berbentuk Republik', 'Bentuk negara dan pemerintahan'],
  ['Pasal 1 ayat (2)', 'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD', 'Prinsip kedaulatan rakyat'],
  ['Pasal 2 ayat (1)', 'MPR terdiri atas anggota DPR dan anggota DPD yang dipilih melalui pemilu', 'Susunan keanggotaan MPR'],
  ['Pasal 6A ayat (1)', 'Presiden dan Wakil Presiden dipilih dalam satu pasangan secara langsung oleh rakyat', 'Pemilihan Presiden langsung'],
  ['Pasal 7', 'Presiden dan Wakil Presiden memegang jabatan selama lima tahun dan sesudahnya dapat dipilih kembali untuk satu kali masa jabatan', 'Pembatasan masa jabatan Presiden'],
  ['Pasal 18 ayat (1)', 'NKRI dibagi atas daerah-daerah provinsi dan daerah provinsi dibagi atas kabupaten dan kota', 'Pembagian wilayah otonomi daerah'],
  ['Pasal 19 ayat (1)', 'Anggota Dewan Perwakilan Rakyat dipilih melalui pemilihan umum', 'Pemilihan anggota DPR'],
  ['Pasal 20 ayat (1)', 'Dewan Perwakilan Rakyat memegang kekuasaan membentuk undang-undang', 'Fungsi legislasi DPR'],
  ['Pasal 23E ayat (1)', 'Untuk memeriksa pengelolaan dan tanggung jawab tentang keuangan negara diadakan satu Badan Pemeriksa Keuangan', 'Kewenangan eksaminatif BPK'],
  ['Pasal 24 ayat (1)', 'Kekuasaan kehakiman merupakan kekuasaan yang merdeka untuk menyelenggarakan peradilan guna menegakkan hukum dan keadilan', 'Kemandirian kekuasaan kehakiman'],
  ['Pasal 24A ayat (1)', 'Mahkamah Agung berwenang mengadili pada tingkat kasasi dan menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang', 'Wewenang kasasi dan uji materiil MA'],
  ['Pasal 24C ayat (1)', 'Mahkamah Konstitusi berwenang menguji undang-undang terhadap UUD dan memutus perselisihan hasil pemilu', 'Wewenang Mahkamah Konstitusi'],
  ['Pasal 25A', 'NKRI adalah sebuah negara kepulauan yang berciri Nusantara dengan wilayah yang batas-batas dan hak-haknya ditetapkan dengan undang-undang', 'Pengakuan negara kepulauan Nusantara'],
  ['Pasal 27 ayat (1)', 'Segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan', 'Persamaan di hadapan hukum'],
  ['Pasal 27 ayat (2)', 'Tiap-tiap warga negara berhak atas pekerjaan dan penghidupan yang layak bagi kemanusiaan', 'Hak atas pekerjaan layak'],
  ['Pasal 27 ayat (3)', 'Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara', 'Kewajiban bela negara'],
  ['Pasal 28D ayat (1)', 'Setiap orang berhak atas pengakuan, jaminan, perlindungan, dan kepastian hukum yang adil serta perlakuan yang sama di hadapan hukum', 'Kepastian hukum yang adil'],
  ['Pasal 28J ayat (1)', 'Setiap orang wajib menghormati hak asasi manusia orang lain dalam tertib kehidupan bermasyarakat, berbangsa, dan bernegara', 'Kewajiban menghormati HAM sesama'],
  ['Pasal 29 ayat (1)', 'Negara berdasar atas Ketuhanan Yang Maha Esa', 'Dasar ketuhanan dalam kehidupan negara'],
  ['Pasal 30 ayat (1)', 'Tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara', 'Usaha pertahanan dan keamanan'],
  ['Pasal 31 ayat (1)', 'Setiap warga negara berhak mendapat pendidikan', 'Hak memperoleh pendidikan'],
  ['Pasal 31 ayat (4)', 'Negara memprioritaskan anggaran pendidikan sekurang-kurangnya dua puluh persen dari APBN serta dari APBD', 'Mandat minimal 20% anggaran pendidikan'],
  ['Pasal 32 ayat (1)', 'Negara memajukan kebudayaan nasional Indonesia di tengah peradaban dunia dengan menjamin kebebasan masyarakat memelihara nilai budayanya', 'Pemajuan kebudayaan nasional'],
  ['Pasal 33 ayat (3)', 'Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat', 'Penguasaan sumber daya alam oleh negara'],
  ['Pasal 34 ayat (1)', 'Fakir miskin dan anak-anak yang terlantar dipelihara oleh negara', 'Tanggung jawab sosial negara'],
  ['Pasal 35', 'Bendera Negara Indonesia ialah Sang Merah Putih', 'Bendera negara'],
  ['Pasal 36', 'Bahasa Negara ialah Bahasa Indonesia', 'Bahasa negara'],
  ['Pasal 36A', 'Lambang Negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika', 'Lambang negara dan semboyan'],
  ['Pasal 36B', 'Lagu Kebangsaan ialah Indonesia Raya', 'Lagu kebangsaan'],
  ['Pasal 37 ayat (5)', 'Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan', 'Batas mutlak amandemen UUD'],
];

const pancasilaSilaCases: Array<[number, string, string, string]> = [
  [1, 'Ketuhanan Yang Maha Esa', 'Menghormati rekan kerja yang menjalankan ibadah sesuai keyakinannya tanpa mengganggu', 'Toleransi dan kebebasan beragama'],
  [1, 'Ketuhanan Yang Maha Esa', 'Membina kerukunan antarumat beragama di lingkungan pelayanan publik', 'Kerukunan lintas agama'],
  [1, 'Ketuhanan Yang Maha Esa', 'Tidak memaksakan suatu agama atau kepercayaan kepada warga penerima layanan', 'Larangan pemaksaan agama'],
  [2, 'Kemanusiaan yang Adil dan Beradab', 'Memberikan antrean prioritas dan akses ramah disabilitas tanpa membedakan status sosial', 'Persamaan derajat dan martabat manusia'],
  [2, 'Kemanusiaan yang Adil dan Beradab', 'Menolak segala bentuk perundungan dan perlakuan sewenang-wenang terhadap staf baru', 'Sikap tidak semena-mena'],
  [2, 'Kemanusiaan yang Adil dan Beradab', 'Menyalurkan bantuan kemanusiaan bagi korban bencana alam secara transparan', 'Kepedulian kemanusiaan'],
  [3, 'Persatuan Indonesia', 'Mengutamakan kepentingan keselamatan bangsa di atas kepentingan kelompok atau golongan', 'Kepentingan nasional di atas golongan'],
  [3, 'Persatuan Indonesia', 'Menggunakan produk karya UMKM dalam negeri untuk pengadaan perlengkapan unit kerja', 'Cinta tanah air dan produk lokal'],
  [3, 'Persatuan Indonesia', 'Menjaga nama baik bangsa dan memperkuat solidaritas antar-daerah penempatan', 'Persatuan dan kesatuan bangsa'],
  [4, 'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan', 'Mengutamakan musyawarah mufakat saat menentukan jadwal kerja tim dan menerima hasil bersama', 'Musyawarah mufakat'],
  [4, 'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan', 'Tidak memaksakan pendapat pribadi dalam rapat perencanaan anggaran daerah', 'Anti-pemaksaan kehendak'],
  [4, 'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan', 'Melaksanakan keputusan rapat secara bertanggung jawab walaupun berbeda dari usulan pribadi', 'Tanggung jawab atas hasil musyawarah'],
  [5, 'Keadilan Sosial bagi Seluruh Rakyat Indonesia', 'Membagi beban kerja dan penghargaan secara adil sesuai kontribusi objektif', 'Sikap adil dan seimbang hak-kewajiban'],
  [5, 'Keadilan Sosial bagi Seluruh Rakyat Indonesia', 'Menjaga fasilitas umum kantor agar tidak rusak dan menghindari gaya hidup boros', 'Menghindari pemborosan dan menghargai karya publik'],
  [5, 'Keadilan Sosial bagi Seluruh Rakyat Indonesia', 'Memastikan program bantuan sosial tepat sasaran bagi kelompok masyarakat prasejahtera', 'Pemerataan kesejahteraan rakyat'],
];

const eydPairs: Array<[string, string, string]> = [
  ['analisis', 'analisa', 'Kata serapan berakhiran -sis tetap ditulis "-sis" sesuai KBBI VI (analisis).'],
  ['risiko', 'resiko', 'Bentuk baku dalam KBBI adalah "risiko", bukan "resiko".'],
  ['praktik', 'praktek', 'Kata benda baku adalah "praktik" (sejalan dengan "praktikum").'],
  ['sistem', 'sistim', 'Bentuk baku serapan dari "system" adalah "sistem".'],
  ['jadwal', 'jadual', 'Penulisan baku sesuai KBBI menggunakan huruf w: "jadwal".'],
  ['kualitas', 'kwalitas', 'Unsur serapan "qu-" diindonesiakan menjadi "ku-", sehingga baku "kualitas".'],
  ['kuantitas', 'kwantitas', 'Penulisan baku menggunakan "ku-" yaitu "kuantitas".'],
  ['hakikat', 'hakekat', 'Bentuk baku serapan bahasa Arab dalam KBBI adalah "hakikat".'],
  ['nasihat', 'nasehat', 'Penulisan baku adalah "nasihat" (berasal dari kata dasar yang sama dengan "menasihati").'],
  ['apotek', 'apotik', 'Kata baku sesuai KBBI adalah "apotek" (seperti "apoteker").'],
  ['atlet', 'atlit', 'Bentuk baku dalam bahasa Indonesia adalah "atlet" (bukan "atlit").'],
  ['izin', 'ijin', 'Huruf z dipertahankan pada kata baku "izin" dan "perizinan".'],
  ['asas', 'azas', 'Penulisan baku sesuai KBBI adalah "asas" menggunakan huruf s.'],
  ['objektif', 'obyektif', 'Gabungan huruf j pada kata serapan dipertahankan menjadi "objektif".'],
  ['subjek', 'subyek', 'Penulisan baku sesuai EYD V adalah "subjek".'],
  ['teknologi', 'tekhnologi', 'Tidak menggunakan huruf h setelah k: baku "teknologi".'],
  ['diagnosis', 'diagnosa', 'Kata serapan medis berakhiran -sis yang baku adalah "diagnosis".'],
  ['hipotesis', 'hipotesa', 'Bentuk baku kata ilmiah adalah "hipotesis".'],
  ['provinsi', 'propinsi', 'Bentuk baku administrasi pemerintahan adalah "provinsi".'],
  ['karier', 'karir', 'Penulisan baku sesuai KBBI adalah "karier" (menggunakan ie).'],
  ['efektif', 'efektip', 'Konsonan akhir serapan menggunakan f: "efektif" dan "efektivitas".'],
  ['kreativitas', 'kreatifitas', 'Kata sifat "kreatif" berubah menjadi "kreativitas" saat mendapat akhiran -itas.'],
  ['aktivitas', 'aktifitas', 'Kata benda baku dari "aktif" adalah "aktivitas".'],
  ['produktivitas', 'produktifitas', 'Akhiran -itas mengubah f menjadi v: "produktivitas".'],
  ['ekstrem', 'ekstrim', 'Penulisan baku sesuai KBBI adalah "ekstrem" (bukan "ekstrim").'],
  ['hierarki', 'hirarki', 'Penulisan baku mempertahankan e: "hierarki".'],
  ['cenderamata', 'cindramata', 'Gabungan kata baku dalam KBBI ditulis serangkai "cenderamata".'],
  ['sekadar', 'sekedar', 'Bentuk baku dari kata dasar "kadar" adalah "sekadar".'],
  ['mengubah', 'merubah', 'Kata dasar "ubah" + meN- menjadi "mengubah" (bukan "merubah").'],
  ['memengaruhi', 'mempengaruhi', 'Konsonan p pada "pengaruh" luluh setelah awalan meN- menjadi "memengaruhi".'],
  ['menerapkan', 'menterapkan', 'Konsonan t pada "terap" luluh setelah awalan meN- menjadi "menerapkan".'],
  ['menyukseskan', 'mensukseskan', 'Konsonan s pada "sukses" luluh setelah awalan meN- menjadi "menyukseskan".'],
  ['terpercaya', 'tepercaya', 'Catatan khusus KBBI: bentuk baku adalah "tepercaya" untuk makna dapat dipercaya.',],
  ['kompleks', 'komplek', 'Huruf s di akhir kata serapan dipertahankan: "kompleks".'],
  ['standardisasi', 'standarisasi', 'Bentuk baku serapan dari "standardization" adalah "standardisasi".'],
];
// Note: fix index 32 in eydPairs so [0] is baku ("tepercaya") and [1] is tidak baku ("terpercaya" in passive/adj context or swap)
eydPairs[32] = ['tepercaya', 'terpercaya', 'Dalam pembentukan kata baku KBBI, awalan ter- pada kata "percaya" meluluhkan r menjadi "tepercaya".'];

const historyMilestones: Array<[string, string, string, string]> = [
  ['20 Mei 1908', 'Berdirinya Budi Utomo', 'Kebangkitan Nasional', 'Organisasi modern pertama yang dipelopori dr. Sutomo dan dr. Wahidin Sudirohusodo di Jakarta.'],
  ['25 Desember 1912', 'Berdirinya Indische Partij', 'Pergerakan Politik Pertama', 'Didirikan Douwes Dekker, Tjipto Mangunkusumo, dan Ki Hajar Dewantara dengan tujuan Indonesia merdeka.'],
  ['28 Oktober 1928', 'Sumpah Pemuda (Kongres Pemuda II)', 'Persatuan Pemuda Nusantara', 'Mengikrarkan satu tanah air, satu bangsa, dan menjunjung bahasa persatuan Bahasa Indonesia.'],
  ['29 Mei – 1 Juni 1945', 'Sidang Pertama BPUPKI', 'Perumusan Dasar Negara', 'Membahas rumusan dasar negara Indonesia merdeka oleh Moh. Yamin, Soepomo, dan Soekarno.'],
  ['22 Juni 1945', 'Penandatanganan Piagam Jakarta', 'Panitia Sembilan', 'Menghasilkan rancangan Pembukaan hukum dasar negara yang menjadi cikal bakal Pembukaan UUD 1945.'],
  ['10 – 17 Juli 1945', 'Sidang Kedua BPUPKI', 'Perancangan Batang Tubuh UUD', 'Membahas rancangan undang-undang dasar, bentuk negara republik, dan wilayah negara.'],
  ['17 Agustus 1945', 'Proklamasi Kemerdekaan RI', 'Puncak Perjuangan Bangsa', 'Dibacakan oleh Soekarno didampingi Moh. Hatta di Jalan Pegangsaan Timur No. 56 Jakarta.'],
  ['18 Agustus 1945', 'Sidang Pertama PPKI', 'Pengesahan UUD 1945 & Pemimpin Negara', 'Mengesahkan UUD 1945, memilih Soekarno-Hatta sebagai Presiden-Wapres, serta membentuk KNIP.'],
  ['19 Agustus 1945', 'Sidang Kedua PPKI', 'Pembentukan Provinsi & Kementerian', 'Membagi Indonesia menjadi 8 provinsi awal dan menetapkan 12 departemen kabinet.'],
  ['10 November 1945', 'Pertempuran Surabaya', 'Hari Pahlawan', 'Perlawanan heroik rakyat Surabaya dan Bung Tomo menolak ultimatum pasukan Sekutu.'],
  ['25 Maret 1947', 'Penandatanganan Perjanjian Linggarjati', 'Diplomasi Pengakuan De Facto', 'Belanda mengakui kekuasaan de facto RI atas Jawa, Madura, dan Sumatera.'],
  ['17 Januari 1948', 'Perjanjian Renville', 'Garis Demarkasi Van Mook', 'Perundingan di atas kapal USS Renville yang ditengahi Komisi Tiga Negara.'],
  ['19 Desember 1948', 'Pembentukan PDRI di Bukittinggi', 'Agresi Militer Belanda II', 'Syafruddin Prawiranegara memimpin Pemerintah Darurat RI ketika pimpinan pusat ditawan di Yogyakarta.'],
  ['7 Mei 1949', 'Perjanjian Roem-Royen', 'Persiapan KMB', 'Menyepakati penghentian tembak-menembak dan pengembalian pemerintahan RI ke Yogyakarta.'],
  ['27 Desember 1949', 'Pengakuan Kedaulatan Hasil KMB', 'Berakhirnya Sengketa Kedaulatan', 'Penyerahan pengakuan kedaulatan dari Kerajaan Belanda kepada Indonesia di Den Haag dan Jakarta.'],
  ['17 Agustus 1950', 'Kembali ke Negara Kesatuan RI (NKRI)', 'Pembubaran RIS', 'Indonesia kembali dari bentuk Republik Indonesia Serikat ke Negara Kesatuan Republik Indonesia.'],
  ['18 – 24 April 1955', 'Konferensi Asia-Afrika di Bandung', 'Politik Luar Negeri Bebas Aktif', 'Menghasilkan Dasasila Bandung yang menginspirasi kemerdekaan bangsa-bangsa Asia dan Afrika.'],
  ['13 Desember 1957', 'Deklarasi Djuanda', 'Negara Kepulauan', 'Menegaskan laut di antara pulau-pulau Indonesia sebagai pemersatu wilayah kedaulatan NKRI.'],
  ['5 Juli 1959', 'Dekrit Presiden 5 Juli 1959', 'Kembali ke UUD 1945', 'Membubarkan Konstituante dan memberlakukan kembali UUD 1945 sebagai konstitusi negara.'],
  ['1 Mei 1963', 'Kembalinya Irian Barat ke Pangkuan RI', 'Integrasi Wilayah Timur', 'Penyerahan administrasi Irian Barat dari UNTEA kepada Pemerintah Republik Indonesia.'],
];

const stateInstitutions: Array<[string, string, string]> = [
  ['Majelis Permusyawaratan Rakyat (MPR)', 'Mengubah dan menetapkan UUD serta melantik Presiden dan Wakil Presiden berdasarkan hasil pemilu', 'Pasal 3 UUD 1945'],
  ['Dewan Perwakilan Rakyat (DPR)', 'Memegang kekuasaan membentuk undang-undang serta menjalankan fungsi legislasi, anggaran, dan pengawasan', 'Pasal 20 dan 20A UUD 1945'],
  ['Dewan Perwakilan Daerah (DPD)', 'Mengajukan dan ikut membahas RUU yang berkaitan dengan otonomi daerah serta hubungan pusat dan daerah', 'Pasal 22D UUD 1945'],
  ['Presiden Republik Indonesia', 'Memegang kekuasaan pemerintahan menurut UUD dan memegang kekuasaan tertinggi atas AD, AL, dan AU', 'Pasal 4 dan Pasal 10 UUD 1945'],
  ['Badan Pemeriksa Keuangan (BPK)', 'Memeriksa pengelolaan dan tanggung jawab keuangan negara secara bebas dan mandiri lalu menyerahkan hasil ke DPR, DPD, DPRD', 'Pasal 23E UUD 1945'],
  ['Mahkamah Agung (MA)', 'Mengadili pada tingkat kasasi dan menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang', 'Pasal 24A UUD 1945'],
  ['Mahkamah Konstitusi (MK)', 'Menguji undang-undang terhadap UUD, memutus sengketa kewenangan lembaga negara, pembubaran parpol, dan sengketa hasil pemilu', 'Pasal 24C UUD 1945'],
  ['Komisi Yudisial (KY)', 'Mengusulkan pengangkatan hakim agung serta menjaga kehormatan, keluhuran martabat, dan perilaku hakim', 'Pasal 24B UUD 1945'],
  ['Bank Sentral (Bank Indonesia)', 'Menjaga stabilitas nilai rupiah secara independen sesuai susunan, kedudukan, dan kewenangan yang diatur undang-undang', 'Pasal 23D UUD 1945'],
  ['Komisi Pemilihan Umum (KPU)', 'Menyelenggarakan pemilihan umum secara nasional, tetap, dan mandiri untuk memilih DPR, DPD, Presiden, dan DPRD', 'Pasal 22E ayat (5) UUD 1945'],
];

const integrityScenarios: Array<{
  subcategory: string;
  difficulty: Difficulty;
  actor: string;
  dilemma: string;
  bestAction: string;
  badActions: [string, string, string, string];
  why: string;
}> = [
  {
    subcategory: 'Integritas',
    difficulty: 'Mudah',
    actor: 'Pegawai bagian pengadaan barang/jasa',
    dilemma: 'mendapati salah satu peserta tender merupakan perusahaan milik iparnya sendiri',
    bestAction: 'Melaporkan potensi benturan kepentingan secara tertulis kepada pimpinan dan mengundurkan diri dari tim evaluasi tender tersebut',
    badActions: [
      'Tetap menilai secara diam-diam sambil berusaha objektif tanpa melapor',
      'Membocorkan kriteria penilaian rahasia agar perusahaan kerabat berpeluang menang',
      'Meminta komisi kecil setelah tender dimenangkan karena merasa wajar',
      'Menyuruh staf junior menandatangani berita acara agar namanya tidak tercatat',
    ],
    why: 'Menghindari benturan kepentingan (conflict of interest) wajib dilakukan secara terbuka dengan melapor dan menarik diri dari proses pengambilan keputusan.',
  },
  {
    subcategory: 'Integritas',
    difficulty: 'Menengah',
    actor: 'Bendahara kegiatan pelatihan instansi',
    dilemma: 'menemukan sisa dana perjalanan dinas sebesar Rp850.000 karena biaya penginapan riil lebih rendah dari pagu maksimal',
    bestAction: 'Menyetorkan kembali seluruh sisa dana sesuai bukti kuitansi riil ke kas negara dengan berita acara resmi',
    badActions: [
      'Membuat kuitansi pengeluaran tambahan fiktif agar pagu anggaran habis terpakai',
      'Membagikan sisa dana sebagai uang lelah tambahan tanpa dasar aturan',
      'Menyimpan sisa uang di rekening pribadi untuk keperluan darurat kantor lain',
      'Membeli oleh-oleh kantor menggunakan sisa anggaran perjalanan dinas',
    ],
    why: 'Pertanggungjawaban keuangan negara menggunakan asas at cost (sesuai pengeluaran riil); sisa anggaran wajib dikembalikan ke kas negara.',
  },
  {
    subcategory: 'Integritas',
    difficulty: 'Sulit',
    actor: 'Analis kebijakan perizinan daerah',
    dilemma: 'diminta oleh pejabat senior untuk meloloskan izin usaha yang belum memenuhi dokumen analisis dampak lingkungan',
    bestAction: 'Menolak dengan santun berlandaskan peraturan yang berlaku, mendokumentasikan kekurangan berkas, dan menyarankan pemohon melengkapi syarat AMDAL terlebih dahulu',
    badActions: [
      'Langsung menandatangani persetujuan karena takut dimutasi oleh atasan',
      'Menandatangani izin dengan catatan lisan agar dilengkapi tahun depan',
      'Menunda berkas tanpa kejelasan alasan agar atasan melupakan permintaannya',
      'Meminta rekan lain yang menggantikan posisi penandatangan',
    ],
    why: 'Integritas menuntut kepatuhan pada hukum dan keselamatan publik di atas tekanan jabatan, disampaikan secara profesional dan terdokumentasi.',
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'Mudah',
    actor: 'ASN pengelola komunikasi publik',
    dilemma: 'menemukan poster informasi resmi instansi yang memuat istilah asing tidak baku padahal padanan Bahasa Indonesia telah tersedia',
    bestAction: 'Mengoreksi poster menggunakan padanan Bahasa Indonesia baku sesuai EYD V agar memperkuat identitas bahasa negara',
    badActions: [
      'Membiarkan istilah asing karena dianggap lebih bergengsi di media sosial',
      'Menggantinya dengan bahasa gaul setempat agar terlihat santai',
      'Menghapus seluruh informasi tanpa menerbitkan pembaruan',
      'Mewajibkan penggunaan bahasa asing pada seluruh surat edaran dinas',
    ],
    why: 'UU No. 24 Tahun 2009 mewajibkan penggunaan Bahasa Indonesia pada informasi layanan publik sebagai wujud nasionalisme dan kebanggaan berbangsa.',
  },
  {
    subcategory: 'Nasionalisme',
    difficulty: 'Menengah',
    actor: 'Pejabat pembuat komitmen pengadaan peralatan kantor',
    dilemma: 'memilih antara peralatan produksi industri dalam negeri bersertifikat TKDN yang memenuhi spesifikasi teknis atau produk impor bermerek luar negeri',
    bestAction: 'Memilih produk dalam negeri bersertifikat TKDN yang memenuhi standar mutu guna menggerakkan ekonomi nasional',
    badActions: [
      'Memilih produk impor semata karena alasan prestise merek luar negeri',
      'Memecah paket pengadaan agar terhindar dari kewajiban TKDN',
      'Menetapkan spesifikasi yang mengunci hanya merek impor tertentu',
      'Menunda pengadaan hingga batas tahun anggaran berakhir tanpa alasan jelas',
    ],
    why: 'Nasionalisme ekonomi ASN diwujudkan melalui keberpihakan terhadap produk dalam negeri dan UMKM yang memenuhi standar mutu.',
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'Menengah',
    actor: 'Administrator jaringan sistem informasi pemerintahan',
    dilemma: 'mendeteksi tautan phising yang menyamar sebagai pengumuman kepegawaian dan mulai disebarkan di grup kantor',
    bestAction: 'Segera memperingatkan rekan kerja agar tidak mengeklik tautan, melaporkan insiden ke tim keamanan siber, dan membantu mengamankan akun terdampak',
    badActions: [
      'Ikut mengeklik tautan tersebut untuk melihat isi pengumumannya',
      'Diam saja karena bukan tugas langsung bagian layanan umum',
      'Menyebarkan ulang tautan ke grup lain dengan pertanyaan apakah tautan asli',
      'Mematikan seluruh server layanan warga selama sebulan tanpa koordinasi',
    ],
    why: 'Menjaga ketahanan ruang siber dan data negara merupakan bentuk bela negara modern sesuai kompetensi awal bela negara.',
  },
  {
    subcategory: 'Bela Negara',
    difficulty: 'Mudah',
    actor: 'Pegawai baru di wilayah perbatasan terluar',
    dilemma: 'menghadapi keterbatasan fasilitas komunikasi dan akses transportasi saat awal penugasan',
    bestAction: 'Tetap berkomitmen melayani warga perbatasan dengan penuh dedikasi dan mencari solusi kreatif agar layanan negara hadir merata',
    badActions: [
      'Mengajukan pengunduran diri di minggu pertama penugasan',
      'Meninggalkan pos tugas lebih awal setiap pekan untuk kembali ke kota asal',
      'Menolak melayani warga sebelum fasilitas gedung diperbarui sepenuhnya',
      'Menggunakan jam kerja untuk berjualan daring agar memperoleh penghasilan tambahan',
    ],
    why: 'Kesediaan mengabdi dan menjaga kehadiran negara di wilayah perbatasan mencerminkan nilai bela negara rela berkorban untuk bangsa.',
  },
  {
    subcategory: 'Bhinneka Tunggal Ika',
    difficulty: 'Menengah',
    actor: 'Kepala subbagian kepegawaian',
    dilemma: 'menyusun jadwal piket layanan hari besar keagamaan di kantor yang memiliki pegawai lintas agama',
    bestAction: 'Mengatur jadwal piket secara proporsional dan adil sehingga pegawai yang merayakan hari besarnya tetap dapat beribadah dengan tenang',
    badActions: [
      'Menunjuk pegawai tertentu saja secara berulang tanpa musyawarah',
      'Menyamakan seluruh jadwal tanpa mempertimbangkan hari ibadah pegawai',
      'Menutup total layanan darurat sepanjang minggu tanpa petugas jaga',
      'Hanya memberi kelonggaran kepada pegawai yang dikenal dekat secara pribadi',
    ],
    why: 'Penghargaan terhadap keragaman keyakinan sekaligus pemeliharaan layanan publik mencerminkan semangat Bhinneka Tunggal Ika.',
  },
  {
    subcategory: 'Pilar Kebangsaan',
    difficulty: 'Sulit',
    actor: 'Perancang peraturan daerah di pemerintah kota',
    dilemma: 'menemukan rancangan pasal aturan daerah yang berpotensi mendiskriminasi kelompok pendatang dalam akses layanan kesehatan',
    bestAction: 'Merevisi rancangan pasal tersebut agar selaras dengan Pancasila, UUD 1945, prinsip NKRI, dan Bhinneka Tunggal Ika',
    badActions: [
      'Meloloskan pasal tersebut karena sudah disetujui sebagian kecil kelompok lokal',
      'Menghapus seluruh layanan kesehatan bagi seluruh warga agar tidak ada perbedaan',
      'Menunda revisi hingga peraturan tersebut digugat ke Mahkamah Agung',
      'Menyembunyikan naskah rancangan dari konsultasi publik',
    ],
    why: 'Keempat pilar kebangsaan menuntut seluruh produk hukum daerah tetap menjunjung persamaan hak warga negara dalam bingkai NKRI.',
  },
  {
    subcategory: 'NKRI',
    difficulty: 'Menengah',
    actor: 'Analis perencanaan pembangunan daerah',
    dilemma: 'melihat kebijakan retribusi daerah baru tumpang tindih dengan ketentuan fiskal nasional pemerintah pusat',
    bestAction: 'Menyelaraskan rancangan kebijakan daerah dengan regulasi pemerintah pusat karena urusan moneter-fiskal nasional merupakan kewenangan absolut pusat',
    badActions: [
      'Tetap memberlakukan retribusi tersebut demi mendongkrak pendapatan asli daerah',
      'Mengabaikan teguran kementerian terkait dengan alasan otonomi daerah mutlak',
      'Mengalihkan pungutan menjadi sumbangan sukarela wajib bagi pelaku usaha',
      'Membekukan seluruh izin usaha lokal tanpa dasar peraturan daerah',
    ],
    why: 'Otonomi daerah dalam NKRI berjalan dalam koridor hukum nasional dan menghormati enam urusan pemerintahan absolut pusat.',
  },
];

function generateAllTwkQuestions(): Question[] {
  const result: Question[] = [];
  const usedQuestions = new Set<string>();
  let idx = 1;

  const pushUnique = (item: TwkFactItem, seed: number) => {
    const cleanQ = item.question.trim();
    if (usedQuestions.has(cleanQ)) return;
    usedQuestions.add(cleanQ);
    const id = `TWK-${String(idx).padStart(3, '0')}`;
    idx++;
    result.push(
      buildShuffledQuestion(
        id,
        item.subcategory,
        item.difficulty,
        cleanQ,
        item.correct,
        item.distractors,
        item.explanation,
        item.materialRef,
        item.tip,
        seed
      )
    );
  };

  // 1. Curated facts
  curatedTwkFacts.forEach((f, i) => pushUnique(f, i + 7));

  // 2. UUD 1945 Pasal matching (30 x 2 framing variants = 60 questions: 18 Mudah, 19 Menengah, 23 Sulit)
  pasalList.forEach(([pasal, isi, tema], i) => {
    const otherPasals = pasalList
      .filter(([p]) => p !== pasal)
      .slice(0, 12);
    const d1 = otherPasals[(i * 3) % otherPasals.length][0];
    const d2 = otherPasals[(i * 3 + 2) % otherPasals.length][0];
    const d3 = otherPasals[(i * 3 + 5) % otherPasals.length][0];
    const d4 = otherPasals[(i * 3 + 7) % otherPasals.length][0];

    pushUnique(
      {
        subcategory: 'UUD 1945',
        difficulty: i < 12 ? 'Mudah' : i < 21 ? 'Menengah' : 'Sulit',
        question: `Ketentuan konstitusional yang berbunyi "${isi}" tercantum secara resmi dalam UUD NRI Tahun 1945 pada...`,
        correct: `${pasal} UUD 1945`,
        distractors: [`${d1} UUD 1945`, `${d2} UUD 1945`, `${d3} UUD 1945`, `${d4} UUD 1945`],
        explanation: `${pasal} UUD NRI Tahun 1945 secara tegas mengatur tentang ${tema.toLowerCase()}: "${isi}".`,
        materialRef: 'Undang-Undang Dasar NRI Tahun 1945',
        tip: `Catat kata kunci "${tema}" sebagai pengingat isi ${pasal}.`,
      },
      i + 19
    );

    const oTemas = pasalList.filter(([, , t]) => t !== tema);
    pushUnique(
      {
        subcategory: 'UUD 1945',
        difficulty: i < 6 ? 'Mudah' : i < 16 ? 'Menengah' : 'Sulit',
        question: `Pokok pengaturan utama yang ditegaskan dalam ${pasal} UUD NRI Tahun 1945 berkaitan dengan...`,
        correct: tema,
        distractors: [
          oTemas[(i * 2) % oTemas.length][2],
          oTemas[(i * 2 + 3) % oTemas.length][2],
          oTemas[(i * 2 + 6) % oTemas.length][2],
          oTemas[(i * 2 + 9) % oTemas.length][2],
        ],
        explanation: `${pasal} UUD 1945 mengatur ${tema}, yaitu: "${isi}".`,
        materialRef: 'Undang-Undang Dasar NRI Tahun 1945',
        tip: `Pahami tema besar setiap kelompok pasal UUD 1945 agar cepat membedakannya.`,
      },
      i + 41
    );
  });

  // 3. Pancasila sila & kasus penerapan (15 x 2 = 30 questions: 9 Mudah, 10 Menengah, 11 Sulit)
  const silaNames = [
    'Sila ke-1 (Ketuhanan Yang Maha Esa)',
    'Sila ke-2 (Kemanusiaan yang Adil dan Beradab)',
    'Sila ke-3 (Persatuan Indonesia)',
    'Sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan)',
    'Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia)',
  ];
  const contexts = ['di unit pelayanan publik', 'dalam rapat koordinasi instansi', 'di lingkungan masyarakat multikultural'];
  pancasilaSilaCases.forEach(([silaNum, silaTitle, behavior, principle], i) => {
    const correctSila = silaNames[silaNum - 1];
    const wrongSilas = silaNames.filter((_, sIdx) => sIdx !== silaNum - 1) as [string, string, string, string];
    const ctx = contexts[i % contexts.length];

    pushUnique(
      {
        subcategory: 'Pancasila',
        difficulty: i < 6 ? 'Mudah' : i < 10 ? 'Menengah' : 'Sulit',
        question: `Perilaku ${ctx} berupa tindakan "${behavior.toLowerCase()}" merupakan pengamalan nilai utama Pancasila pada...`,
        correct: correctSila,
        distractors: wrongSilas,
        explanation: `Prinsip "${principle}" yang tercermin dalam perilaku tersebut adalah inti pengamalan ${silaTitle}.`,
        materialRef: 'Pancasila sebagai Ideologi dan Dasar Negara',
        tip: `Identifikasi kata kunci perilaku: "${principle}" merujuk langsung pada Sila ke-${silaNum}.`,
      },
      i + 73
    );

    pushUnique(
      {
        subcategory: 'Pilar Kebangsaan',
        difficulty: i < 3 ? 'Mudah' : i < 9 ? 'Menengah' : 'Sulit',
        question: `Nilai luhur "${principle}" dalam kehidupan bernegara bersumber dari ${silaTitle} yang paling tepat diwujudkan melalui tindakan...`,
        correct: behavior,
        distractors: [
          'Mendahulukan kenalan pribadi dalam antrean pelayanan karena faktor kedekatan',
          'Mengabaikan hasil kesepakatan musyawarah apabila tidak sesuai keinginan pribadi',
          'Menggunakan fasilitas dinas untuk kepentingan keluarga di luar jam operasional',
          'Memaksakan kebiasaan kelompok sendiri kepada warga yang berbeda latar belakang',
        ],
        explanation: `${behavior} merupakan implementasi konkret nilai ${principle} dalam ${silaTitle}.`,
        materialRef: 'Empat Pilar Kebangsaan',
        tip: 'Pilih tindakan yang paling selaras dengan asas persamaan, musyawarah, atau persatuan.',
      },
      i + 97
    );
  });

  // 4. Sejarah Perjuangan Bangsa (20 milestones x 2 angles = 40 questions: 10 Mudah, 14 Menengah, 16 Sulit)
  historyMilestones.forEach(([date, event, theme, desc], i) => {
    const others = historyMilestones.filter(([d]) => d !== date);
    pushUnique(
      {
        subcategory: 'Sejarah Perjuangan Bangsa',
        difficulty: i < 8 ? 'Mudah' : i < 15 ? 'Menengah' : 'Sulit',
        question: `Peristiwa penting pada ${date} yang menandai babak ${theme.toLowerCase()} dalam sejarah Indonesia adalah...`,
        correct: event,
        distractors: [
          others[(i * 3) % others.length][1],
          others[(i * 3 + 4) % others.length][1],
          others[(i * 3 + 8) % others.length][1],
          others[(i * 3 + 12) % others.length][1],
        ],
        explanation: `Pada ${date} terjadi ${event}: ${desc}`,
        materialRef: 'Sejarah Perjuangan Bangsa Indonesia',
        tip: 'Kelompokkan peristiwa sejarah ke dalam era pergerakan (1908–1942), proklamasi (1945), dan revolusi diplomasi (1945–1949).',
      },
      i + 121
    );

    pushUnique(
      {
        subcategory: 'Sejarah Perjuangan Bangsa',
        difficulty: i < 2 ? 'Mudah' : i < 9 ? 'Menengah' : 'Sulit',
        question: `Manakah pernyataan historis yang paling tepat menggambarkan makna "${event}" bagi kedaulatan Indonesia?`,
        correct: desc,
        distractors: [
          'Menyerahkan seluruh kewenangan pemerintahan sipil kembali kepada pemerintah kolonial Belanda',
          'Membubarkan seluruh organisasi pemuda dan melarang penggunaan Bahasa Indonesia',
          'Mengubah bentuk negara Indonesia menjadi kerajaan konstitusional di bawah persemakmuran asing',
          'Menghapus pembukaan UUD 1945 dan menggantinya dengan piagam ekonomi perdagangan',
        ],
        explanation: `${event} (${date}) berperan penting dalam ${theme}: ${desc}`,
        materialRef: 'Sejarah Perjuangan Bangsa Indonesia',
        tip: 'Cocokkan nama peristiwa dengan dampak historisnya terhadap kemerdekaan dan persatuan bangsa.',
      },
      i + 151
    );
  });

  // 5. EYD V & Kata Baku (Wawasan Kebangsaan - 35 unique contexts: 14 Mudah, 12 Menengah, 9 Sulit)
  const docContexts = [
    'surat dinas kepegawaian',
    'nota dinas pimpinan',
    'laporan pertanggungjawaban kegiatan',
    'siaran pers instansi resmi',
    'pedoman teknis layanan publik',
    'berita acara pemeriksaan berkas',
    'dokumen perencanaan anggaran daerah',
    'naskah perjanjian kerja sama',
    'surat edaran kedisiplinan aparatur',
    'modul pelatihan dasar pegawai',
    'pengumuman seleksi terbuka jabatan',
    'ringkasan eksekutif kebijakan publik',
    'dokumen evaluasi kinerja tahunan',
    'risalah rapat koordinasi lintas unit',
    'panduan standar pelayanan minimal',
    'surat tugas perjalanan dinas',
    'laporan hasil pengawasan internal',
    'naskah akademik rancangan peraturan',
    'formulir layanan terpadu satu pintu',
    'buku saku orientasi pegawai baru',
    'dokumen tata kelola administrasi',
    'makalah inovasi pelayanan masyarakat',
    'laporan pemantauan program harian',
    'rencana kerja operasional bulanan',
    'pedoman etika komunikasi perkantoran',
    'arsip korespondensi antarlembaga',
    'daftar periksa mutu layanan digital',
    'kajian pengembangan kompetensi staf',
    'prosedur operasional baku unit kerja',
    'laporan tindak lanjut aduan warga',
    'panduan pelaksanaan kegiatan lapangan',
    'catatan resmi rapat pimpinan daerah',
    'dokumen verifikasi keabsahan data',
    'petunjuk teknis pengelolaan arsip',
    'standar penulisan dokumen pemerintah',
  ];

  eydPairs.forEach(([baku, tidakBaku, note], i) => {
    const otherBakus = eydPairs.filter(([b]) => b !== baku);
    const nb1 = otherBakus[(i * 2) % otherBakus.length][1];
    const nb2 = otherBakus[(i * 2 + 5) % otherBakus.length][1];
    const nb3 = otherBakus[(i * 2 + 9) % otherBakus.length][1];
    const diff: Difficulty =
      i < 10 ? 'Mudah' : i < 16 ? 'Menengah' : i < 20 ? 'Sulit' : i < 24 ? 'Mudah' : i < 30 ? 'Menengah' : 'Sulit';

    pushUnique(
      {
        subcategory: 'Wawasan Kebangsaan',
        difficulty: diff,
        question: `Dalam penyusunan ${docContexts[i]} sesuai EYD V dan KBBI VI, manakah kata yang ditulis secara BAKU?`,
        correct: baku,
        distractors: [tidakBaku, nb1, nb2, nb3],
        explanation: `${note} Oleh karena itu bentuk baku adalah "${baku}", sedangkan "${tidakBaku}" dan bentuk lainnya tidak baku.`,
        materialRef: 'Wawasan Kebangsaan & Bahasa Persatuan',
        tip: 'Periksa peluluhan K-T-S-P setelah meN- serta akhiran serapan -sis / -itas.',
      },
      i + 181
    );
  });

  // 6. Lembaga Negara (10 institutions x 2 formats = 20 questions: 7 Mudah, 6 Menengah, 7 Sulit)
  stateInstitutions.forEach(([inst, role, pasal], i) => {
    const others = stateInstitutions.filter(([name]) => name !== inst);
    pushUnique(
      {
        subcategory: 'Lembaga Negara',
        difficulty: i < 5 ? 'Mudah' : i < 8 ? 'Menengah' : 'Sulit',
        question: `Berdasarkan ${pasal}, lembaga negara yang menjalankan kewenangan utama berupa "${role.toLowerCase()}" adalah...`,
        correct: inst,
        distractors: [
          others[(i + 1) % others.length][0],
          others[(i + 3) % others.length][0],
          others[(i + 5) % others.length][0],
          others[(i + 7) % others.length][0],
        ],
        explanation: `${inst} memiliki kewenangan konstitusional sesuai ${pasal}: ${role}.`,
        materialRef: 'Lembaga-Lembaga Negara RI',
        tip: `Kaitkan langsung ${pasal} dengan tugas pokok ${inst}.`,
      },
      i + 241
    );

    pushUnique(
      {
        subcategory: 'Sistem Ketatanegaraan Indonesia',
        difficulty: i < 2 ? 'Mudah' : i < 5 ? 'Menengah' : 'Sulit',
        question: `Tugas dan wewenang konstitusional ${inst} dalam sistem ketatanegaraan Indonesia setelah amandemen UUD 1945 adalah...`,
        correct: role,
        distractors: [
          others[(i + 2) % others.length][1],
          others[(i + 4) % others.length][1],
          others[(i + 6) % others.length][1],
          others[(i + 8) % others.length][1],
        ],
        explanation: `Berdasarkan ${pasal}, ${inst} berfungsi untuk ${role.toLowerCase()}.`,
        materialRef: 'Sistem Ketatanegaraan Indonesia',
        tip: 'Pastikan membedakan peran legislatif (DPR), eksekutif (Presiden), eksaminatif (BPK), dan yudikatif (MA/MK/KY).',
      },
      i + 269
    );
  });

  // 7. Scenario-based TWK (10 x 10 = 100 questions: 30 Mudah, 30 Menengah, 40 Sulit)
  const officeContexts = [
    'dinas kependudukan dan pencatatan sipil',
    'unit layanan terpadu satu pintu kecamatan',
    'rumah sakit umum daerah',
    'badan perencanaan pembangunan daerah',
    'kantor pelayanan perbendaharaan',
    'balai pelatihan kerja daerah',
    'inspektorat pengawasan internal pemerintah',
    'dinas pendidikan dan kebudayaan kabupaten',
    'kantor pengawasan perbatasan lintas negara',
    'pusat data dan informasi kementerian',
  ];

  integrityScenarios.forEach((sc, sIdx) => {
    officeContexts.forEach((office, oIdx) => {
      const k = sIdx * 10 + oIdx;
      const diff: Difficulty = k < 30 ? 'Mudah' : k < 60 ? 'Menengah' : 'Sulit';
      pushUnique(
        {
          subcategory: sc.subcategory,
          difficulty: diff,
          question: `Di ${office}, seorang ${sc.actor} menghadapi kondisi ketika ${sc.dilemma}. Sikap yang paling mencerminkan nilai ${sc.subcategory.toLowerCase()} adalah...`,
          correct: sc.bestAction,
          distractors: sc.badActions,
          explanation: `${sc.why} Pada konteks ${office}, langkah "${sc.bestAction.toLowerCase()}" adalah pilihan paling tepat secara hukum dan etika kebangsaan.`,
          materialRef: sc.subcategory === 'NKRI' ? 'Negara Kesatuan Republik Indonesia (NKRI)' : sc.subcategory,
          tip: `Utamakan integritas hukum, transparansi, dan kepentingan publik di atas kepentingan pribadi maupun tekanan sosial.`,
        },
        sIdx * 31 + oIdx * 13 + 300
      );
    });
  });

  // 8. Additional rich constitutional & civic reasoning questions until exact 500
  const extraTopics: Array<{
    sub: string;
    diff: Difficulty;
    q: string;
    c: string;
    d: [string, string, string, string];
    e: string;
    r: string;
    t: string;
  }> = [
    {
      sub: 'Sistem Ketatanegaraan Indonesia',
      diff: 'Mudah',
      q: 'Urutan ketiga dalam hierarki peraturan perundang-undangan Indonesia menurut UU No. 12 Tahun 2011 tepat di bawah Ketetapan MPR adalah...',
      c: 'Undang-Undang / Peraturan Pemerintah Pengganti Undang-Undang',
      d: ['Peraturan Pemerintah', 'Peraturan Presiden', 'Peraturan Daerah Provinsi', 'Peraturan Menteri'],
      e: 'Pasal 7 ayat (1) UU No. 12 Tahun 2011 menetapkan urutan: UUD 1945, Tap MPR, UU/Perppu, PP, Perpres, Perda Provinsi, Perda Kabupaten/Kota.',
      r: 'Sistem Ketatanegaraan Indonesia',
      t: 'Ingat singkatan U-T-U-P-P-P-P: UUD, Tap MPR, UU/Perppu, PP, Perpres, Perda Prov, Perda Kab/Kota.',
    },
    {
      sub: 'Sistem Ketatanegaraan Indonesia',
      diff: 'Menengah',
      q: 'Asas hukum "lex superior derogat legi inferiori" dalam pembentukan peraturan di Indonesia bermakna...',
      c: 'Peraturan yang lebih tinggi kedudukannya mengesampingkan peraturan yang lebih rendah',
      d: [
        'Peraturan daerah berlaku lebih kuat daripada undang-undang nasional',
        'Peraturan lama selalu berlaku walaupun sudah ada peraturan baru yang setara',
        'Peraturan yang bersifat umum mengalahkan aturan yang bersifat khusus',
        'Setiap peraturan menteri dapat mengubah pasal dalam UUD 1945',
      ],
      e: 'Asas lex superior derogat legi inferiori menjamin tidak ada peraturan di bawah yang boleh bertentangan dengan peraturan di atasnya.',
      r: 'Sistem Ketatanegaraan Indonesia',
      t: 'Superior = lebih tinggi; inferiori = lebih rendah.',
    },
    {
      sub: 'Sistem Ketatanegaraan Indonesia',
      diff: 'Sulit',
      q: 'Asas hukum "lex specialis derogat legi generali" memiliki arti bahwa...',
      c: 'Ketentuan peraturan yang bersifat khusus mengesampingkan ketentuan peraturan yang bersifat umum',
      d: [
        'Peraturan lama otomatis menghapus seluruh aturan yang lebih baru',
        'Peraturan kepala daerah mengalahkan peraturan pemerintah pusat',
        'Aturan pidana umum selalu lebih utama daripada undang-undang khusus',
        'Putusan pengadilan tingkat pertama mengalahkan putusan kasasi MA',
      ],
      e: 'Lex specialis derogat legi generali berarti aturan yang mengatur hal spesifik didahulukan penerapannya atas aturan yang bersifat umum pada derajat setara.',
      r: 'Sistem Ketatanegaraan Indonesia',
      t: 'Specialis = khusus; generali = umum.',
    },
    {
      sub: 'Bela Negara',
      diff: 'Menengah',
      q: 'Dalam sistem pertahanan dan keamanan rakyat semesta (Sishankamrata) menurut Pasal 30 ayat (2) UUD 1945, kekuatan utama pertahanan dan keamanan negara adalah...',
      c: 'TNI dan Kepolisian Negara Republik Indonesia',
      d: [
        'Rakyat terlatih dan satuan pengamanan swasta',
        'Aparatur sipil negara di seluruh kementerian',
        'Organisasi kemasyarakatan tingkat daerah',
        'Pasukan cadangan sipil pemerintah provinsi',
      ],
      e: 'Pasal 30 ayat (2) UUD 1945 menegaskan TNI dan Polri sebagai kekuatan utama, sedangkan rakyat sebagai kekuatan pendukung.',
      r: 'Bela Negara dan Ketahanan Nasional',
      t: 'Bedakan kekuatan utama (TNI-Polri) dan kekuatan pendukung (rakyat).',
    },
    {
      sub: 'Bela Negara',
      diff: 'Sulit',
      q: 'Lima aspek sosial dinamis dalam konsep Ketahanan Nasional Astagatra yang dikenal sebagai Pancagatra meliputi...',
      c: 'Ideologi, politik, ekonomi, sosial budaya, serta pertahanan dan keamanan',
      d: [
        'Geografi, demografi, sumber daya alam, iklim, dan batas laut',
        'Eksekutif, legislatif, yudikatif, eksaminatif, dan moneter',
        'Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika, dan Sumpah Pemuda',
        'Pendidikan, kesehatan, infrastruktur, energi, dan pangan',
      ],
      e: 'Astagatra terdiri dari Trigatra (geografi, demografi, kekayaan alam) dan Pancagatra (ipoleksosbudhankam).',
      r: 'Bela Negara dan Ketahanan Nasional',
      t: 'Gunakan akronim klasik IPOLEKSOSBUDHANKAM untuk Pancagatra.',
    },
    {
      sub: 'NKRI',
      diff: 'Menengah',
      q: 'Prinsip pembagian kekuasaan secara vertikal antara pemerintah pusat dan daerah di Indonesia dalam NKRI diwujudkan melalui asas...',
      c: 'Desentralisasi, dekonsentrasi, dan tugas pembantuan',
      d: [
        'Sentralisasi mutlak seluruh anggaran di kementerian',
        'Federasi negara bagian dengan konstitusi masing-masing',
        'Konfederasi wilayah otonom penuh tanpa pemerintah pusat',
        'Pemisahan kedaulatan luar negeri tiap provinsi',
      ],
      e: 'UU No. 23 Tahun 2014 menjalankan otonomi daerah melalui tiga asas: desentralisasi, dekonsentrasi, dan tugas pembantuan.',
      r: 'Negara Kesatuan Republik Indonesia (NKRI)',
      t: 'NKRI menggunakan negara kesatuan terdesentralisasi, bukan negara serikat/federal.',
    },
    {
      sub: 'Nasionalisme',
      diff: 'Menengah',
      q: 'Cinta tanah air yang berlandaskan kemanusiaan, menghargai kedaulatan bangsa lain, dan mengutamakan persatuan tanpa merendahkan bangsa lain disebut...',
      c: 'Nasionalisme Pancasila (patriotisme konstruktif)',
      d: ['Chauvinisme ekstrem', 'Etnosentrisme sempit', 'Primordialisme golongan', 'Separatisme wilayah'],
      e: 'Nasionalisme Indonesia berwawasan kemanusiaan sesuai Sila ke-2 dan Pembukaan UUD 1945 yang menentang penjajahan dan chauvinisme.',
      r: 'Nasionalisme dan Cinta Tanah Air',
      t: 'Hindari jebakan istilah chauvinisme karena bermakna negatif (fanatisme sempit).',
    },
    {
      sub: 'Bhinneka Tunggal Ika',
      diff: 'Mudah',
      q: 'Sikap merasa budaya daerah atau kelompoknya sendiri paling tinggi dan memandang rendah budaya kelompok lain yang berpotensi memecah persatuan disebut...',
      c: 'Etnosentrisme',
      d: ['Pluralisme', 'Toleransi', 'Inklusivitas', 'Asimilasi konstruktif'],
      e: 'Etnosentrisme adalah kecenderungan menilai budaya lain menggunakan standar budaya sendiri secara merendahkan.',
      r: 'Bhinneka Tunggal Ika',
      t: 'Etno = suku/etnis; sentris = berpusat pada diri sendiri.',
    },
    {
      sub: 'Integritas',
      diff: 'Mudah',
      q: 'Batas waktu paling lambat bagi penyelenggara negara untuk melaporkan penerimaan gratifikasi kepada KPK agar terbebas dari ancaman pidana suap adalah...',
      c: '30 hari kerja sejak tanggal gratifikasi diterima',
      d: [
        '7 hari kalender sejak tanggal penerimaan',
        '14 hari kerja setelah rapat evaluasi kantor',
        '60 hari kalender di akhir tahun anggaran',
        '90 hari kerja setelah serah terima jabatan',
      ],
      e: 'Pasal 12C ayat (2) UU No. 20 Tahun 2001 menetapkan pelaporan gratifikasi wajib dilakukan paling lambat 30 hari kerja.',
      r: 'Integritas dan Antikorupsi',
      t: 'Angka kunci pelaporan gratifikasi ke KPK adalah 30 hari kerja.',
    },
    {
      sub: 'Integritas',
      diff: 'Menengah',
      q: 'Perbedaan mendasar antara tindak pidana suap dengan gratifikasi dalam aturan pemberantasan korupsi terletak pada...',
      c: 'Adanya kesepakatan timbal balik (meeting of minds) untuk memengaruhi keputusan jabatan pada suap',
      d: [
        'Suap hanya dilakukan oleh pegawai swasta sedangkan gratifikasi oleh mahasiswa',
        'Gratifikasi selalu berupa uang tunai sedangkan suap hanya berupa barang',
        'Suap diperbolehkan jika nilainya di bawah satu juta rupiah',
        'Gratifikasi tidak pernah berhubungan dengan jabatan penerima',
      ],
      e: 'Suap melibatkan kesepakatan transaksional antara pemberi dan penerima, sedangkan gratifikasi merupakan pemberian yang berhubungan dengan jabatan tanpa kesepakatan langsung sebelumnya.',
      r: 'Integritas dan Antikorupsi',
      t: 'Kata kunci suap = ada kesepakatan transaksional; pemerasan = ada paksaan sepihak.',
    },
  ];

  extraTopics.forEach((item, i) => {
    pushUnique(
      {
        subcategory: item.sub,
        difficulty: item.diff,
        question: item.q,
        correct: item.c,
        distractors: item.d,
        explanation: item.e,
        materialRef: item.r,
        tip: item.t,
      },
      i + 400
    );
  });

  // 9. Systematic verified expansion for remaining slots up to exact 500 TWK questions
  // Uses verified UUD amendments, kalimat efektif, lembaga negara checks-and-balances, & pilar kebangsaan
  const effectiveSentences: Array<[string, string, string]> = [
    ['Hadirin dimohon berdiri sejenak untuk menyanyikan lagu Indonesia Raya.', 'Para hadirin sekalian dimohon berdiri sejenak untuk menyanyikan lagu Indonesia Raya.', 'Kata "hadirin" sudah bermakna jamak sehingga tidak perlu "para" maupun "sekalian".'],
    ['Rapat koordinasi itu membahas peningkatan kualitas layanan masyarakat.', 'Dalam rapat koordinasi itu membahas tentang peningkatan kualitas layanan masyarakat.', 'Hindari preposisi "dalam" sebelum subjek dan "tentang" setelah kata kerja transitif "membahas".'],
    ['Semua pegawai wajib menaati tata tertib instansi secara konsisten.', 'Semua pegawai-pegawai wajib menaati tata tertib instansi secara konsisten.', 'Kata "semua" sudah menyatakan jamak sehingga tidak perlu pengulangan kata "pegawai-pegawai".'],
    ['Agar layanan cepat, petugas menginput data pemohon langsung ke sistem.', 'Supaya agar layanan cepat, petugas menginput data pemohon langsung ke sistem.', 'Penggunaan dua konjungsi bermakna sama ("supaya agar") bersifat mubazir atau pleonastis.'],
    ['Banyak warga datang ke balai desa untuk mengurus dokumen kependudukan.', 'Banyak warga-warga datang ke balai desa untuk mengurus dokumen kependudukan.', 'Kata "banyak" tidak boleh diikuti kata ulang jamak "warga-warga".'],
    ['Surat tugas tersebut ditandatangani oleh kepala kantor pada Senin pagi.', 'Surat tugas tersebut di tandatangani oleh kepala kantor pada Senin pagi.', 'Imbuhan pasif "di-" harus ditulis serangkai ("ditandatangani"), bukan dipisah.'],
    ['Seluruh arsip kegiatan disimpan di lemari arsip lantai dua.', 'Seluruh arsip kegiatan disimpan dilemari arsip lantai dua.', 'Kata depan penunjuk tempat "di" harus ditulis terpisah dari kata benda tempat ("di lemari").'],
    ['Ia menjelaskan bahwa proses verifikasi berkas memakan waktu dua hari.', 'Dia menjelaskan bahwa proses verifikasi berkas di mana memakan waktu dua hari.', 'Penghubung "di mana" tidak tepat dipakai sebagai kata sambung penjelas di tengah kalimat resmi.'],
    ['Para peserta seleksi duduk sesuai dengan nomor urut yang tertera.', 'Para peserta-peserta seleksi duduk sesuai dengan nomor urut yang tertera.', 'Penjamakan ganda ("para peserta-peserta") tidak efektif menurut EYD V.'],
    ['Sejak kemarin pagi, loket pelayanan telah beroperasi secara normal.', 'Dari sejak kemarin pagi, loket pelayanan telah beroperasi secara normal.', 'Penggunaan "dari sejak" bermakna ganda; cukup gunakan "sejak" atau "mulai".'],
    ['Buku panduan ini sangat bermanfaat bagi calon aparatur sipil negara.', 'Buku panduan ini sangat bermanfaat sekali bagi calon aparatur sipil negara.', 'Gabungan "sangat ... sekali" merupakan pengulangan makna tingkat yang tidak hemat.'],
    ['Pegawai yang berprestasi memperoleh penghargaan tahunan dari instansi.', 'Bagi pegawai yang berprestasi memperoleh penghargaan tahunan dari instansi.', 'Kata depan "bagi" di awal kalimat menghilangkan kejelasan subjek.'],
  ];

  const effectiveContexts = [
    'pembukaan upacara resmi instansi',
    'notula rapat koordinasi daerah',
    'tata tertib kedisiplinan pegawai',
    'prosedur percepatan layanan warga',
    'laporan layanan kependudukan desa',
    'redaksi surat tugas lapangan',
    'ketentuan pengelolaan arsip kantor',
    'berita acara verifikasi berkas',
    'pengumuman tata tertib peserta seleksi',
    'kronologi operasional loket layanan',
    'kata pengantar buku panduan aparatur',
    'piagam penghargaan pegawai berprestasi',
  ];

  effectiveSentences.forEach(([efektif, tidakEfektif, reason], i) => {
    const others = effectiveSentences.filter(([e]) => e !== efektif);
    pushUnique(
      {
        subcategory: 'Wawasan Kebangsaan',
        difficulty: i < 4 ? 'Mudah' : i < 8 ? 'Menengah' : 'Sulit',
        question: `Pada penulisan ${effectiveContexts[i]} sesuai kaidah kalimat efektif Bahasa Indonesia (EYD V), manakah kalimat resmi yang paling tepat strukturnya?`,
        correct: efektif,
        distractors: [
          tidakEfektif,
          others[(i + 1) % others.length][1],
          others[(i + 3) % others.length][1],
          others[(i + 5) % others.length][1],
        ],
        explanation: `"${efektif}" memenuhi syarat kehematan dan ketepatan struktur. ${reason}`,
        materialRef: 'Wawasan Kebangsaan & Bahasa Persatuan',
        tip: 'Waspadai penjamakan ganda (para hadirin sekalian), kata depan di/di-, dan konjungsi mubazir.',
      },
      i + 500
    );
  });

  // Additional Pancasila & UUD & Lembaga checks (10 questions: 3 Mudah, 3 Menengah, 4 Sulit)
  const citizenshipRights: Array<[string, string, string]> = [
    ['Setiap warga negara berhak mendapatkan perlindungan hukum yang adil', 'Pasal 28D ayat (1) UUD 1945', 'Jaminan kepastian hukum yang adil'],
    ['Setiap warga negara wajib membayar pajak dan pungutan resmi lain untuk keperluan negara', 'Pasal 23A UUD 1945', 'Kewajiban perpajakan berdasarkan undang-undang'],
    ['Setiap anak berhak atas kelangsungan hidup, tumbuh, dan berkembang serta perlindungan dari kekerasan', 'Pasal 28B ayat (2) UUD 1945', 'Perlindungan hak konstitusional anak'],
    ['Setiap orang berhak berkomunikasi dan memperoleh informasi untuk mengembangkan pribadi dan lingkungan sosialnya', 'Pasal 28F UUD 1945', 'Hak komunikasi dan keterbukaan informasi'],
    ['Setiap orang berhak hidup sejahtera lahir dan batin, bertempat tinggal, dan mendapatkan lingkungan hidup yang baik dan sehat', 'Pasal 28H ayat (1) UUD 1945', 'Hak lingkungan hidup sehat'],
    ['Setiap warga negara wajib mengikuti pendidikan dasar dan pemerintah wajib membiayainya', 'Pasal 31 ayat (2) UUD 1945', 'Wajib belajar pendidikan dasar'],
    ['Negara menghormati dan memelihara bahasa daerah sebagai kekayaan budaya nasional', 'Pasal 32 ayat (2) UUD 1945', 'Pelestarian bahasa daerah'],
    ['Perekonomian nasional diselenggarakan berdasar atas demokrasi ekonomi dengan prinsip kebersamaan dan efisiensi berkeadilan', 'Pasal 33 ayat (4) UUD 1945', 'Prinsip demokrasi ekonomi nasional'],
    ['Negara mengembangkan sistem jaminan sosial bagi seluruh rakyat dan memberdayakan masyarakat yang lemah', 'Pasal 34 ayat (2) UUD 1945', 'Sistem jaminan sosial nasional'],
    ['Pemilihan umum dilaksanakan secara langsung, umum, bebas, rahasia, jujur, dan adil setiap lima tahun sekali', 'Pasal 22E ayat (1) UUD 1945', 'Asas Luber Jurdil pemilu'],
  ];

  citizenshipRights.forEach(([stmt, pasal, label], i) => {
    const others = citizenshipRights.filter(([, p]) => p !== pasal);
    pushUnique(
      {
        subcategory: 'UUD 1945',
        difficulty: i < 3 ? 'Mudah' : i < 6 ? 'Menengah' : 'Sulit',
        question: `Pernyataan konstitusional "${stmt}" merupakan amanat UUD NRI Tahun 1945 yang tertuang pada...`,
        correct: pasal,
        distractors: [
          others[(i + 1) % others.length][1],
          others[(i + 3) % others.length][1],
          others[(i + 5) % others.length][1],
          others[(i + 7) % others.length][1],
        ],
        explanation: `${pasal} mengatur mengenai ${label.toLowerCase()}: "${stmt}".`,
        materialRef: 'Undang-Undang Dasar NRI Tahun 1945',
        tip: `Hubungkan kata kunci "${label}" dengan pasal konstitusi terkait.`,
      },
      i + 600
    );
  });

  // Fill remaining up to 500 with distinct verified combinations of Pilar Kebangsaan, Lembaga, Nasionalisme, & Sejarah
  const nationalPillarsPairs: Array<[string, string, string, string]> = [
    ['Pancasila', 'Dasar dan ideologi negara yang memandu arah moral penyelenggaraan pemerintahan', 'Bhinneka Tunggal Ika', 'UUD 1945'],
    ['UUD NRI Tahun 1945', 'Konstitusi tertulis tertinggi yang membatasi kekuasaan lembaga negara dan menjamin hak warga', 'Pancasila', 'NKRI'],
    ['NKRI', 'Bentuk negara kesatuan kepulauan yang melindungi segenap bangsa dan seluruh tumpah darah', 'UUD 1945', 'Bhinneka Tunggal Ika'],
    ['Bhinneka Tunggal Ika', 'Semboyan pemersatu bangsa yang merawat keberagaman suku, agama, ras, dan budaya', 'NKRI', 'Pancasila'],
  ];

  const publicIssues = [
    'hoaks pemecah belah di media sosial daerah',
    'ketimpangan akses layanan digital di wilayah terpencil',
    'gesekan antarwarga akibat perbedaan tradisi lokal',
    'praktik pungutan liar di loket administrasi',
    'rendahnya partisipasi warga dalam musyawarah desa',
    'ancaman perusakan kelestarian alam oleh tambang ilegal',
    'penyebaran paham intoleran di kalangan remaja',
    'pelanggaran netralitas pegawai menjelang pemilu daerah',
    'ketidakpatuhan terhadap standar keamanan arsip negara',
    'kesenjangan pemahaman tata cara hukum warga perdesaan',
    'rendahnya penggunaan Bahasa Indonesia baku pada papan publik',
    'dualisme aturan teknis antarunit layanan daerah',
    'kurangnya akses fasilitas publik bagi penyandang disabilitas',
    'maraknya penipuan daring mengatasnamakan instansi resmi',
    'minimnya pelaporan kinerja anggaran secara transparan',
    'kurangnya pemahaman generasi muda terhadap sejarah kemerdekaan',
    'penurunan minat terhadap produk kerajinan lokal Nusantara',
    'konflik batas wilayah administratif antarkecamatan',
    'kurangnya kesiapsiagaan masyarakat menghadapi bencana alam',
    'sikap apatis terhadap kewajiban membayar pajak daerah',
    'penyalahgunaan kendaraan dinas untuk kepentingan pribadi',
    'penolakan mutasi tugas lintas provinsi oleh pegawai baru',
    'rendahnya kesadaran verifikasi informasi sebelum dibagikan',
    'kurangnya koordinasi lintas sektor dalam penanganan stunting',
    'diskriminasi tidak langsung dalam rekrutmen tenaga lokal',
    'ketidakseimbangan alokasi anggaran pendidikan dasar daerah',
    'lemahnya pengawasan terhadap peredaran barang tanpa izin',
    'kurangnya penghormatan terhadap simbol-simbol negara di upacara',
    'munculnya sikap primordialisme sempit di organisasi kerja',
    'keterlambatan penyerahan laporan pertanggungjawaban kegiatan',
  ];

  // Expand cleanly with distinct issue contexts until exact 500 (remaining 165: 42 Mudah, 43 Menengah, 80 Sulit)
  let pIdx = 0;
  while (result.length < 500 && pIdx < 240) {
    const issue = publicIssues[pIdx % publicIssues.length];
    const subList = [
      'Pancasila',
      'UUD 1945',
      'Bhinneka Tunggal Ika',
      'NKRI',
      'Nasionalisme',
      'Integritas',
      'Bela Negara',
      'Pilar Kebangsaan',
      'Wawasan Kebangsaan',
    ];
    const sub = subList[pIdx % subList.length];
    const pillar = nationalPillarsPairs[pIdx % nationalPillarsPairs.length];
    const round = Math.floor(pIdx / publicIssues.length) + 1;
    const diff: Difficulty = pIdx < 42 ? 'Mudah' : pIdx < 85 ? 'Menengah' : 'Sulit';

    if (round === 1) {
      pushUnique(
        {
          subcategory: sub,
          difficulty: diff,
          question: `Dalam menghadapi tantangan "${issue}", pendekatan paling tepat yang sejalan dengan nilai ${sub} dan pilar ${pillar[0]} adalah...`,
          correct: `Menyelesaikan persoalan melalui penegakan aturan yang adil, dialog inklusif, dan penguatan ${pillar[1].toLowerCase()}`,
          distractors: [
            'Membiarkan persoalan berlarut selama tidak mengganggu target pribadi unit',
            'Menyelesaikan masalah secara tertutup tanpa melibatkan pemangku kepentingan terkait',
            'Menggunakan pendekatan emosional dan pemaksaan kehendak kelompok mayoritas',
            'Menunda penanganan hingga terjadi pengaduan massal dari masyarakat',
          ],
          explanation: `Tantangan berupa ${issue} menuntut penerapan prinsip ${sub} serta ${pillar[0]} sebagai ${pillar[1].toLowerCase()} secara adil, transparan, dan taat hukum.`,
          materialRef: sub === 'NKRI' ? 'Negara Kesatuan Republik Indonesia (NKRI)' : sub,
          tip: `Cari solusi yang memadukan kepatuhan konstitusi, transparansi, dan persatuan bangsa.`,
        },
        pIdx + 700
      );
    } else if (round === 2) {
      pushUnique(
        {
          subcategory: sub,
          difficulty: diff,
          question: `Apabila ditemukan kasus "${issue}" di lingkungan pemerintahan, peran strategis aparatur negara untuk menjaga wibawa ${pillar[0]} adalah...`,
          correct: `Mengambil langkah preventif, mengedukasi masyarakat secara persuasif, dan menegakkan prosedur sesuai peraturan perundang-undangan`,
          distractors: [
            'Menyembunyikan temuan agar citra unit kerja tetap terlihat sempurna',
            'Mengalihkan seluruh tanggung jawab penyelesaian kepada pihak luar tanpa koordinasi',
            'Memberi perlakuan khusus kepada pihak tertentu yang memiliki relasi jabatan',
            'Mengabaikan prosedur resmi demi mempercepat penyelesaian secara informal',
          ],
          explanation: `Penanganan ${issue} secara edukatif dan taat prosedur mencerminkan pengamalan ${sub} sekaligus memperkuat fungsi ${pillar[0]}.`,
          materialRef: sub === 'NKRI' ? 'Negara Kesatuan Republik Indonesia (NKRI)' : sub,
          tip: 'Aparatur negara selalu mengutamakan pencegahan, edukasi publik, dan prosedur hukum.',
        },
        pIdx + 800
      );
    } else if (round === 3) {
      pushUnique(
        {
          subcategory: sub,
          difficulty: diff,
          question: `Dampak positif jangka panjang apabila seluruh warga dan aparatur bersama-sama mengatasi "${issue}" berlandaskan nilai ${sub} adalah...`,
          correct: `Terwujudnya tata kelola pemerintahan yang bersih, dipercaya publik, dan memperkokoh ketahanan nasional`,
          distractors: [
            'Meningkatnya ketergantungan masyarakat pada prosedur informal tanpa aturan',
            'Terbentuknya kelompok kerja eksklusif yang tertutup bagi masukan warga',
            'Berkurangnya transparansi pengawasan publik terhadap kebijakan daerah',
            'Menguatnya persaingan antargolongan dalam memperebutkan fasilitas negara',
          ],
          explanation: `Penanggulangan ${issue} dengan fondasi ${sub} akan memperkuat kepercayaan publik, keadilan sosial, dan ketahanan NKRI.`,
          materialRef: sub === 'NKRI' ? 'Negara Kesatuan Republik Indonesia (NKRI)' : sub,
          tip: 'Pilih dampak yang mengarah pada tata kelola bersih (good governance) dan ketahanan nasional.',
        },
        pIdx + 900
      );
    } else if (round === 4) {
      pushUnique(
        {
          subcategory: sub,
          difficulty: diff,
          question: `Indikator utama keberhasilan unit kerja dalam mencegah terjadinya "${issue}" berdasarkan prinsip ${sub} adalah...`,
          correct: `Berjalannya pengawasan partisipatif, kepatuhan standar operasional, dan meningkatnya kepuasan serta kepercayaan masyarakat`,
          distractors: [
            'Menurunnya jumlah laporan masyarakat karena saluran aduan dinonaktifkan',
            'Terpusatnya seluruh kewenangan tanpa mekanisme evaluasi berkala',
            'Tidak adanya pembaruan pedoman kerja selama bertahun-tahun',
            'Berkurangnya keterlibatan warga dalam forum konsultasi publik',
          ],
          explanation: `Keberhasilan pencegahan ${issue} diukur dari berjalannya pengawasan terbuka, kepatuhan hukum, dan meningkatnya kepercayaan publik.`,
          materialRef: sub === 'NKRI' ? 'Negara Kesatuan Republik Indonesia (NKRI)' : sub,
          tip: 'Ukuran keberhasilan birokrasi berintegritas selalu menyangkut transparansi dan kepercayaan publik.',
        },
        pIdx + 1000
      );
    } else if (round === 5) {
      pushUnique(
        {
          subcategory: sub,
          difficulty: diff,
          question: `Dalam konteks penguatan ${pillar[0]} melalui aksi nyata daerah, langkah kolaboratif yang paling efektif untuk meminimalkan "${issue}" adalah...`,
          correct: `Membangun sinergi antarinstansi dan tokoh masyarakat melalui edukasi berkelanjutan serta kanal pelaporan yang akuntabel`,
          distractors: [
            'Membatasi akses informasi publik agar isu tidak diketahui masyarakat luas',
            'Menyerahkan sepenuhnya penyelesaian masalah kepada masing-masing individu tanpa regulasi',
            'Mengutamakan sanksi sosial tidak resmi daripada prosedur hukum berlaku',
            'Menunda koordinasi lintas sektor hingga masa jabatan pimpinan berakhir',
          ],
          explanation: `Sinergi multipihak, edukasi berkelanjutan, dan kanal akuntabel memperkuat ${pillar[0]} sekaligus mencegah ${issue}.`,
          materialRef: sub === 'NKRI' ? 'Negara Kesatuan Republik Indonesia (NKRI)' : sub,
          tip: 'Pilih sinergi lintas pihak yang akuntabel dan taat regulasi.',
        },
        pIdx + 1100
      );
    } else {
      pushUnique(
        {
          subcategory: sub,
          difficulty: diff,
          question: `Strategi evaluasi berkelanjutan agar persoalan "${issue}" tidak terulang kembali dan tetap selaras dengan nilai ${sub} adalah...`,
          correct: `Melakukan audit kinerja berkala, memperbaiki celah regulasi, dan melibatkan pengawasan publik secara transparan`,
          distractors: [
            'Menghapus pencatatan aduan masyarakat agar laporan tahunan terlihat bersih',
            'Memindahkan penanggung jawab tanpa memperbaiki sistem kerja yang bermasalah',
            'Menghentikan seluruh layanan terkait sampai ada perintah khusus dari luar instansi',
            'Membatasi akses evaluasi hanya untuk pejabat tertentu tanpa tindak lanjut tertulis',
          ],
          explanation: `Evaluasi berkelanjutan berbasis audit berkala dan pengawasan publik mencegah pengulangan ${issue} sekaligus menjaga nilai ${sub}.`,
          materialRef: sub === 'NKRI' ? 'Negara Kesatuan Republik Indonesia (NKRI)' : sub,
          tip: 'Utamakan perbaikan sistemik, audit berkala, dan keterlibatan publik.',
        },
        pIdx + 1200
      );
    }
    pIdx++;
  }

  return result.slice(0, 500);
}

export const TWK_QUESTIONS: Question[] = generateAllTwkQuestions();
