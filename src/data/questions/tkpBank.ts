import type { Difficulty, Question } from '../../types';

// Permute 5 ranked options [score 5, score 4, score 3, score 2, score 1] deterministically
function buildTkpQuestion(
  id: string,
  subcategory: string,
  difficulty: Difficulty,
  question: string,
  rankedOptions: [string, string, string, string, string],
  rationaleSummary: string,
  materialRef: string,
  tip: string,
  seed: number
): Question {
  const baseWeights: [number, number, number, number, number] = [5, 4, 3, 2, 1];
  const shift = seed % 5;
  const swapA = (seed * 2 + 1) % 5;
  const swapB = (seed * 3 + 2) % 5;

  const indices = [0, 1, 2, 3, 4].map((k) => (k + shift) % 5);
  const tmp = indices[swapA];
  indices[swapA] = indices[swapB];
  indices[swapB] = tmp;

  const options = indices.map((origIdx) => rankedOptions[origIdx]) as [
    string,
    string,
    string,
    string,
    string,
  ];
  const tkpWeights = indices.map((origIdx) => baseWeights[origIdx]) as [
    number,
    number,
    number,
    number,
    number,
  ];

  const letters = ['A', 'B', 'C', 'D', 'E'];
  const breakdown = options
    .map((_, idx) => `${letters[idx]} (Skor ${tkpWeights[idx]})`)
    .join(' · ');

  return {
    id,
    category: 'TKP',
    subcategory,
    difficulty,
    question: question.trim(),
    options,
    tkpWeights,
    explanation: `${rationaleSummary} Distribusi bobot: ${breakdown}.`,
    tkpRationale: rationaleSummary,
    materialRef,
    tip,
  };
}

interface TkpTemplate {
  subcategory: string;
  materialRef: string;
  tip: string;
  scenarios: Array<{
    situation: string;
    r5: string;
    r4: string;
    r3: string;
    r2: string;
    r1: string;
    why: string;
  }>;
}

const tkpTemplates: TkpTemplate[] = [
  {
    subcategory: 'Pelayanan Publik',
    materialRef: 'Pelayanan Publik',
    tip: 'Prioritaskan respons bernilai 5: ramah, solutif, cepat, adil, dan tetap taat prosedur resmi.',
    scenarios: [
      {
        situation: 'seorang warga lansia tampak kebingungan mengisi formulir layanan elektronik di ruang tunggu',
        r5: 'Menghampiri dengan ramah, mendampingi pengisian langkah demi langkah hingga tuntas, serta menjelaskan alur layanan dengan bahasa sederhana',
        r4: 'Memberikan panduan tertulis langkah pengisian dan mempersilakan warga tersebut mencobanya di loket bantuan',
        r3: 'Meminta petugas keamanan mengarahkan warga tersebut ke meja informasi umum',
        r2: 'Menyarankan warga pulang dulu untuk meminta bantuan anggota keluarganya mengisi dari rumah',
        r1: 'Tetap fokus di meja sendiri karena antrean lain juga sedang menunggu dilayani',
        why: 'Skor 5 menunjukkan pelayanan prima yang aktif dan empatik tanpa melanggar prosedur antrean.',
      },
      {
        situation: 'sistem pencetakan dokumen mengalami gangguan teknis sementara ketika puluhan pemohon sudah mengantre',
        r5: 'Segera menginformasikan kondisi secara terbuka kepada pemohon, berkoordinasi dengan tim teknis, dan menyiapkan mekanisme pencatatan manual/pengiriman digital agar layanan tetap berjalan',
        r4: 'Meminta maaf kepada pemohon dan menyampaikan perkiraan waktu perbaikan sambil menghubungi tim IT',
        r3: 'Memasang pengumuman gangguan di papan informasi depan loket dan menunggu perbaikan selesai',
        r2: 'Meminta pemohon datang kembali keesokan harinya tanpa mencatat kontak mereka',
        r1: 'Menutup tirai loket sementara agar tidak terus ditanyai oleh warga yang mengantre',
        why: 'Skor 5 memadukan transparansi informasi, koordinasi cepat, dan solusi alternatif bagi masyarakat.',
      },
      {
        situation: 'seorang warga penyandang disabilitas datang mengurus surat keterangan di gedung yang tangga utamanya cukup curam',
        r5: 'Segera menemui warga di area akses ramah disabilitas lantai dasar untuk memproses berkasnya langsung secara penuh dan sopan',
        r4: 'Meminta bantuan rekan petugas mendampingi warga menuju loket khusus layanan prioritas',
        r3: 'Menjelaskan letak jalur landai samping gedung agar warga dapat menuju loket lantai atas',
        r2: 'Menyarankan warga mewakilkan pengurusannya kepada pendamping keluarga lain kali',
        r1: 'Meminta warga menunggu di luar hingga jam antrean umum benar-benar sepi',
        why: 'Pelayanan publik wajib menjamin akses setara dan inklusif bagi kelompok rentan dan penyandang disabilitas.',
      },
      {
        situation: 'berkas seorang pemohon dari daerah jauh kurang satu salinan lampiran menjelang loket tutup',
        r5: 'Memeriksa kelengkapan berkas utama, menjelaskan kekurangan secara santun, dan memfasilitasi pengiriman salinan digital resmi atau prioritas lanjutan keesokan paginya',
        r4: 'Menjelaskan dokumen yang kurang secara ramah dan menjadwalkan penyerahan ulang besok pagi',
        r3: 'Meminta warga mencari tempat fotokopi terdekat sebelum jam loket berakhir',
        r2: 'Menolak berkas secara singkat karena jam pelayanan tinggal lima menit lagi',
        r1: 'Meloloskan berkas tidak lengkap tersebut agar tidak perlu berdebat dengan pemohon',
        why: 'Solusi yang baik tetap patuh syarat administrasi (skor 1 jika meloloskan berkas cacat) sekaligus meringankan beban warga.',
      },
    ],
  },
  {
    subcategory: 'Jejaring Kerja',
    materialRef: 'Jejaring Kerja (Networking)',
    tip: 'Pilih tindakan yang membangun komunikasi lintas unit secara profesional, terbuka, dan terstruktur.',
    scenarios: [
      {
        situation: 'proyek lintas bidang tersendat karena dua unit kerja memiliki format laporan yang berbeda',
        r5: 'Menginisiasi pertemuan koordinasi singkat antarnarahubung kedua unit untuk menyepakati templat standar bersama yang disetujui pimpinan',
        r4: 'Mengirimkan usulan format penyelarasan melalui surat dinas resmi kepada kepala unit mitra',
        r3: 'Menyesuaikan format bagian sendiri secara sepihak lalu melampirkan catatan penjelas',
        r2: 'Menunggu arahan rapat pimpinan bulanan sebelum melanjutkan penyusunan bagian laporan',
        r1: 'Menyalahkan unit mitra karena dianggap memperlambat target pekerjaan tim Anda',
        why: 'Jejaring kerja efektif dibangun lewat komunikasi proaktif dan kesepakatan standar bersama.',
      },
      {
        situation: 'Anda baru ditugaskan menjadi penghubung kerja sama dengan instansi daerah lain yang belum pernah bekerja sama sebelumnya',
        r5: 'Mempelajari profil instansi mitra, menghubungi narahubung resmi dengan sopan, dan menyusun agenda koordinasi awal yang jelas tujuannya',
        r4: 'Mengirimkan surat perkenalan resmi dan menunggu jadwal balasan dari instansi mitra',
        r3: 'Meminta rekan yang lebih senior membuka percakapan awal agar lebih mudah diterima',
        r2: 'Langsung mengirim daftar permintaan data tanpa dialog perkenalan terlebih dahulu',
        r1: 'Mengandalkan data lama tanpa menjalin komunikasi baru dengan instansi mitra',
        why: 'Skor 5 menonjolkan inisiatif, persiapan matang, dan etika membangun relasi antarinstansi.',
      },
      {
        situation: 'seorang rekan dari divisi berbeda kesulitan memahami alur data dari divisi Anda untuk bahan rapat pimpinan',
        r5: 'Menyediakan waktu menjelaskan struktur data secara ramah serta mengirimkan ringkasan panduan yang mudah dipahami lintas divisi',
        r4: 'Mengirimkan berkas data beserta tautan pedoman teknis agar rekan tersebut mempelajarinya sendiri',
        r3: 'Menjawab seperlunya apabila rekan tersebut menanyakan bagian tertentu secara langsung',
        r2: 'Meminta rekan tersebut mengajukan permohonan tertulis terlebih dahulu sebelum dibantu',
        r1: 'Menolak membantu karena menilai setiap divisi harus menguasai urusannya masing-masing',
        why: 'Sinergi internal organisasi tercipta ketika tiap unit saling mendukung kebutuhan informasi kerja secara konstruktif.',
      },
      {
        situation: 'tim Anda membutuhkan masukan ahli dari perguruan tinggi atau komunitas profesi guna menyempurnakan layanan publik',
        r5: 'Memetakan pakar atau komunitas relevan, mengajukan kolaborasi resmi melalui pimpinan, dan memfasilitasi diskusi terbuka yang saling menguntungkan',
        r4: 'Mengundang beberapa praktisi dikenal secara informal untuk memberi masukan ringkas',
        r3: 'Mengumpulkan referensi artikel daring tanpa menjalin kerja sama langsung',
        r2: 'Menunda pelibatan pihak eksternal karena khawatir proses koordinasinya memakan waktu',
        r1: 'Menganggap tim internal sudah paling memahami seluruh kebutuhan masyarakat tanpa masukan luar',
        why: 'Kolaborasi multipihak secara formal meningkatkan mutu kebijakan sekaligus memperluas jejaring kerja.',
      },
    ],
  },
  {
    subcategory: 'Sosial Budaya',
    materialRef: 'Sosial Budaya',
    tip: 'Utamakan sikap inklusif, menghormati tradisi lokal, netral, dan menjaga keharmonisan lintas latar belakang.',
    scenarios: [
      {
        situation: 'Anda ditempatkan di wilayah baru yang mayoritas warganya menggunakan bahasa dan adat istiadat berbeda dari daerah asal Anda',
        r5: 'Berinisiatif mempelajari bahasa sapaan lokal serta tata krama setempat agar komunikasi layanan lebih hangat tanpa mengurangi profesionalisme',
        r4: 'Bersikap ramah, menghormati tradisi warga, dan tetap menggunakan Bahasa Indonesia yang jelas saat melayani',
        r3: 'Mengamati kebiasaan warga dari jauh dan berinteraksi sebatas urusan formal kantor',
        r2: 'Berharap rekan putra daerah selalu mendampingi setiap kali berhadapan dengan masyarakat',
        r1: 'Meminta warga menyesuaikan cara berkomunikasi dengan kebiasaan daerah asal Anda',
        why: 'Adaptasi budaya yang aktif membangun kepercayaan publik sekaligus merawat persatuan dalam keberagaman.',
      },
      {
        situation: 'muncul kesalahpahaman antara dua kelompok pegawai akibat perbedaan gaya komunikasi daerah yang satu lugas dan yang lain halus',
        r5: 'Menjembatani dialog santai di antara keduanya untuk saling memahami gaya komunikasi masing-masing dan memfokuskan kembali kerja sama tim',
        r4: 'Menjelaskan kepada masing-masing pihak secara terpisah bahwa perbedaan gaya bicara bukan bentuk ketidaksopanan',
        r3: 'Menyarankan keduanya mengurangi interaksi langsung kecuali melalui surat tertulis',
        r2: 'Memihak rekan yang gaya komunikasinya lebih mirip dengan kebiasaan Anda sendiri',
        r1: 'Membiarkan ketegangan berlanjut karena menganggap hal tersebut urusan karakter pribadi',
        why: 'ASN berperan sebagai perekat sosial yang mampu meredakan gesekan lintas budaya secara bijak.',
      },
      {
        situation: 'kegiatan sosialisasi program pemerintah daerah bertepatan dengan tradisi hari besar budaya setempat',
        r5: 'Berkonsultasi dengan tokoh masyarakat untuk menyesuaikan jadwal atau memadukan penyampaian informasi secara santun tanpa mengganggu kekhidmatan acara adat',
        r4: 'Menggeser jadwal sosialisasi ke hari lain setelah berkoordinasi dengan perangkat wilayah',
        r3: 'Tetap menyelenggarakan sosialisasi di kantor sesuai jadwal sambil memaklumi jika peserta sedikit',
        r2: 'Mewajibkan perwakilan warga tetap hadir tepat waktu sesuai jadwal awal instansi',
        r1: 'Membatalkan program sosialisasi di wilayah tersebut karena dianggap kurang mendukung',
        why: 'Menghargai kearifan lokal sekaligus mencari titik temu jadwal menjaga efektivitas program negara.',
      },
      {
        situation: 'di ruang kerja terbuka, seorang rekan baru tampak canggung karena menjadi satu-satunya pegawai dari latar belakang daerah minoritas',
        r5: 'Menyambutnya dengan hangat, memperkenalkannya kepada rekan tim secara inklusif, dan mengajaknya berdiskusi dalam tugas bersama',
        r4: 'Menyapa dengan ramah saat berpapasan dan membantunya bila ia bertanya mengenai pekerjaan',
        r3: 'Bersikap biasa saja seperti kepada pegawai lama tanpa perlakuan khusus',
        r2: 'Membatasi obrolan hanya pada topik pekerjaan resmi agar tidak salah ucap',
        r1: 'Membentuk kelompok makan siang tertutup hanya dengan rekan sedaerah saja',
        why: 'Lingkungan kerja yang inklusif dan bebas eksklusivisme memperkuat solidaritas organisasi.',
      },
    ],
  },
  {
    subcategory: 'Teknologi Informasi dan Komunikasi',
    materialRef: 'Teknologi Informasi dan Komunikasi (TIK)',
    tip: 'Pilih sikap antusias menguasai sistem digital, membantu tim beradaptasi, dan ketat menjaga keamanan data/akun.',
    scenarios: [
      {
        situation: 'instansi meluncurkan sistem persuratan elektronik baru untuk menggantikan pencatatan kertas manual',
        r5: 'Segera mempelajari panduan sistem hingga terampil, menerapkannya dalam tugas harian, dan membantu rekan yang masih kesulitan beradaptasi',
        r4: 'Mengikuti pelatihan resmi dan menggunakan sistem elektronik untuk seluruh surat yang menjadi tugas pribadi',
        r3: 'Memakai sistem elektronik secara bertahap sambil tetap menyimpan salinan kertas cadangan',
        r2: 'Meminta staf muda menginputkan surat Anda ke sistem sementara Anda fokus menyusun konsep',
        r1: 'Mengusulkan penundaan sistem elektronik karena menganggap cara manual lebih nyaman',
        why: 'Skor 5 menunjukkan kesiapan transformasi digital sekaligus semangat berbagi pengetahuan dengan tim.',
      },
      {
        situation: 'seorang rekan meminta Anda mengirimkan kata sandi akun administrator aplikasi layanan karena ia lupa kata sandinya saat tenggat laporan',
        r5: 'Menolak membagikan kata sandi dengan sopan demi keamanan informasi, lalu mengarahkannya menghubungi tim IT atau menggunakan fitur pemulihan akun resmi',
        r4: 'Menolak memberikan kata sandi dan menyarankan ia melaporkan laporannya melalui atasan terlebih dahulu',
        r3: 'Membantunya memasukkan data menggunakan akun Anda sendiri sambil diawasi bersama',
        r2: 'Meminjamkan akun sementara dengan syarat langsung diganti keesokan harinya',
        r1: 'Memberikan kata sandi lewat pesan singkat agar pekerjaan cepat selesai',
        why: 'Keamanan siber dan tata kelola akun pribadi adalah prinsip mutlak dalam pemanfaatan TIK pemerintahan.',
      },
      {
        situation: 'Anda menemukan tautan mencurigakan mengatasnamakan pembaruan data kepegawaian beredar di grup percakapan kantor',
        r5: 'Tidak mengeklik tautan, segera memberi peringatan di grup agar rekan berhati-hati, memverifikasi ke kanal resmi, dan melapor ke tim keamanan informasi',
        r4: 'Mengabaikan tautan tersebut dan menanyakan kebenarannya kepada bagian kepegawaian',
        r3: 'Menghapus pesan tersebut dari ponsel pribadi tanpa memberi tahu rekan lain',
        r2: 'Membuka tautan sekilas untuk memastikan apakah halaman tersebut benar milik instansi',
        r1: 'Meneruskan tautan ke grup lain agar lebih banyak orang ikut mengecek keasliannya',
        why: 'Kesadaran keamanan siber mencegah kebocoran data instansi dan melindungi seluruh pegawai.',
      },
      {
        situation: 'dokumen kerja masih tersebar di berbagai perangkat pribadi sehingga tim sering salah memakai versi terbaru',
        r5: 'Mengusulkan dan menata penyimpanan bersama berbasis sistem resmi instansi dengan penamaan versi yang rapi dan hak akses terkendali',
        r4: 'Membuat folder rapi di komputer kerja dan mengirim pembaruan berkala ke grup tim',
        r3: 'Menandai nama berkas dengan tanggal setiap kali mengirim lampiran lewat surel',
        r2: 'Meminta satu staf khusus mencatat siapa saja yang memegang berkas terbaru',
        r1: 'Membiarkan cara kerja lama berjalan selama tidak ada teguran dari pimpinan',
        why: 'Optimalisasi teknologi kolaborasi yang aman meningkatkan akurasi dan efisiensi tim.',
      },
    ],
  },
  {
    subcategory: 'Profesionalisme',
    materialRef: 'Profesionalisme Kerja',
    tip: 'Tunjukkan tanggung jawab penuh, ketepatan waktu, ketelitian mutu, dan pemisahan urusan pribadi dari dinas.',
    scenarios: [
      {
        situation: 'Anda menemukan kekeliruan hitungan pada laporan tim yang telah Anda kirimkan sejam sebelumnya kepada pimpinan',
        r5: 'Segera mengakui kekeliruan secara jujur kepada pimpinan, menyampaikan versi perbaikan yang telah diverifikasi ulang, dan mengevaluasi penyebabnya',
        r4: 'Langsung memperbaiki angka laporan dan mengirimkannya ulang dengan catatan revisi',
        r3: 'Menunggu tanggapan pimpinan terlebih dahulu sebelum menyampaikan hasil revisi',
        r2: 'Memperbaiki laporan secara diam-diam tanpa memberitahukan perubahan kepada tim maupun pimpinan',
        r1: 'Menyalahkan sumber data rekan lain apabila kesalahan tersebut kelak ditemukan pimpinan',
        why: 'Akuntabilitas profesional menuntut keberanian memperbaiki kesalahan secara cepat dan transparan.',
      },
      {
        situation: 'tiga tugas mendesak dengan tenggat berdekatan diberikan kepada Anda pada hari yang sama',
        r5: 'Memetakan skala prioritas berdasarkan urgensi dan dampak, menyusun jadwal kerja terstruktur, serta berkoordinasi dengan atasan bila perlu penyesuaian dukungan',
        r4: 'Mengerjakan tugas dengan tenggat paling dekat terlebih dahulu sambil menambah jam fokus kerja',
        r3: 'Mengerjakan seluruh tugas secara bergantian agar semua terlihat bergerak maju',
        r2: 'Memilih tugas yang paling mudah dikerjakan dahulu agar cepat selesai satu per satu',
        r1: 'Mengeluhkan beban kerja kepada seluruh rekan sebelum mulai mengerjakannya',
        why: 'Manajemen prioritas berbasis urgensi-dampak dan komunikasi terukur menjaga mutu seluruh output.',
      },
      {
        situation: 'saat fokus memeriksa berkas penting, seorang teman lama datang berkunjung ke kantor untuk mengobrol santai',
        r5: 'Menyambut dengan sopan, menjelaskan tugas mendesak yang sedang ditangani, dan menjadwalkan berbincang saat jam istirahat atau usai jam kerja',
        r4: 'Berbincang singkat lima menit di area tamu lalu kembali menyelesaikan berkas dengan cepat',
        r3: 'Melayani obrolan sebentar sambil sesekali melihat layar komputer',
        r2: 'Meminta rekan meja sebelah menemani tamu mengobrol agar Anda bisa bekerja',
        r1: 'Mengabaikan kedatangan tamu tanpa menyapa agar ia pergi dengan sendirinya',
        why: 'Menjaga batas profesional antara urusan pribadi dan jam layanan publik dengan sikap santun bernilai 5.',
      },
      {
        situation: 'hasil pekerjaan Anda sudah selesai dua jam lebih cepat dari tenggat resmi instansi',
        r5: 'Memeriksa kembali ketelitian dan kelengkapan hasil kerja sebelum menyerahkannya, lalu menawarkan bantuan produktif kepada tim jika diperlukan',
        r4: 'Meninjau ulang pekerjaan sekali lagi lalu menyerahkannya lebih awal kepada atasan',
        r3: 'Langsung menyerahkan hasil pekerjaan dan beristirahat di meja hingga tugas berikutnya datang',
        r2: 'Menyimpan hasil kerja hingga mendekati batas waktu agar tidak langsung diberi tugas tambahan',
        r1: 'Mengisi sisa jam kerja dengan urusan hiburan pribadi di meja kerja',
        why: 'Komitmen mutu dan inisiatif kontribusi tim mencerminkan profesionalisme unggul.',
      },
    ],
  },
  {
    subcategory: 'Anti-Radikalisme',
    materialRef: 'Anti-Radikalisme',
    tip: 'Tolak tegas intoleransi & ekstremisme dengan cara beradab, verifikasi fakta, dialog damai, dan jalur pelaporan resmi.',
    scenarios: [
      {
        situation: 'seorang rekan membagikan pesan bernada kebencian terhadap kelompok masyarakat tertentu di grup komunikasi resmi unit',
        r5: 'Menegur secara santun di grup agar menjaga netralitas dan toleransi, menghentikan penyebaran narasi intoleran, dan melapor ke atasan/pembina kepegawaian jika berulang',
        r4: 'Menghubungi rekan tersebut secara pribadi untuk mengingatkan agar tidak menyebarkan pesan bernuansa kebencian',
        r3: 'Memilih tidak menanggapi pesan di grup dan segera menghapusnya dari riwayat pribadi',
        r2: 'Keluar dari grup komunikasi unit tanpa menjelaskan alasannya kepada pimpinan',
        r1: 'Ikut meneruskan pesan tersebut ke grup lain untuk melihat reaksi rekan-rekan lainnya',
        why: 'Ketegasan etis menolak ujaran kebencian sekaligus menjaga mekanisme pembinaan resmi ASN adalah kunci skor 5.',
      },
      {
        situation: 'Anda diajak mengikuti diskusi tertutup di luar jam kantor yang ternyata menyudutkan ideologi Pancasila dan mengajak menolak aturan negara yang sah',
        r5: 'Menolak ajakan dan pandangan tersebut secara tegas dan tenang, menegaskan komitmen kesetiaan ASN pada Pancasila dan NKRI, serta melaporkan potensi paparan kepada pejabat berwenang',
        r4: 'Menyampaikan ketidaksetujuan dengan sopan lalu meninggalkan forum tersebut',
        r3: 'Mendengarkan hingga selesai tanpa berkomentar lalu memutus komunikasi dengan penyelenggara',
        r2: 'Menghindari pertemuan berikutnya tanpa berani menyampaikan sikap penolakan',
        r1: 'Mengikuti diskusi serupa lagi karena merasa penasaran dengan argumen mereka',
        why: 'ASN wajib menjaga kesetiaan penuh pada konstitusi dan mencegah berkembangnya paham anti-Pancasila.',
      },
      {
        situation: 'beredar isu provokatif yang menuduh instansi memihak golongan tertentu dalam seleksi bantuan sosial warga',
        r5: 'Mengajak warga dan rekan memeriksa data penyaluran yang transparan, menyampaikan klarifikasi berbasis fakta objektif, dan meredam provokasi secara damai',
        r4: 'Melaporkan munculnya isu provokatif kepada humas instansi agar diterbitkan rilis resmi',
        r3: 'Menunggu isu tersebut mereda dengan sendirinya tanpa ikut berkomentar',
        r2: 'Membantah isu secara emosional di kolom komentar media sosial pribadi',
        r1: 'Membagikan ulang isu provokatif tanpa penjelasan agar masyarakat ikut menilai',
        why: 'Transparansi data dan komunikasi publik yang menenangkan memutus rantai disinformasi pemicu radikalisme.',
      },
      {
        situation: 'seorang pegawai baru menunjukkan sikap memisahkan diri dan menolak bekerja sama dengan rekan yang berbeda keyakinan',
        r5: 'Mengajak berdialog secara empatik, menekankan nilai kerja sama profesional tanpa diskriminasi, dan berkoordinasi dengan pembina kepegawaian bila sikap eksklusif berlanjut',
        r4: 'Mengingatkan bahwa pembagian tugas tim didasarkan pada kompetensi, bukan latar belakang pribadi',
        r3: 'Mengatur pembagian tugas sedemikian rupa agar mereka jarang berinteraksi langsung',
        r2: 'Membiarkan sikap tersebut selama pekerjaan pribadinya masih selesai',
        r1: 'Mengucilkan pegawai baru tersebut dari seluruh kegiatan tim agar ia berubah sendiri',
        why: 'Pendekatan dialogis, tegas pada prinsip anti-diskriminasi, dan pembinaan berjenjang bernilai tertinggi.',
      },
    ],
  },
  {
    subcategory: 'Integritas',
    materialRef: 'Integritas dan Kejujuran Kerja',
    tip: 'Jujur, tolak suap/gratifikasi/titipan, laporkan sesuai aturan, dan jaga penggunaan aset negara.',
    scenarios: [
      {
        situation: 'seorang pengusaha menawarkan bingkisan bernilai tinggi ke rumah Anda setelah berkas izin usahanya selesai diproses secara sah',
        r5: 'Menolak pemberian tersebut secara santun dengan menjelaskan bahwa layanan tidak dipungut imbalan; jika terlanjur dikirim, segera melaporkan ke UPG/KPK sesuai ketentuan',
        r4: 'Mengembalikan bingkisan tersebut langsung ke kantor perusahaan pengirim disertai tanda terima',
        r3: 'Menyerahkan bingkisan kepada bagian umum kantor tanpa membuat catatan pelaporan',
        r2: 'Membagikan isi bingkisan kepada seluruh pegawai loket agar tidak dinikmati sendiri',
        r1: 'Menerimanya sebagai bentuk penghargaan pribadi karena proses izin memang sesuai aturan',
        why: 'Menolak gratifikasi yang berhubungan dengan jabatan atau melaporkannya ke UPG/KPK menjaga kebersihan birokrasi.',
      },
      {
        situation: 'rekan dekat Anda meminta bantuan untuk mengisi daftar hadirnya karena ia terlambat akibat urusan pribadi',
        r5: 'Menolak dengan sopan dan mengingatkan untuk mengisi presensi sesuai waktu kedatangan riil serta mengurus izin keterlambatan sesuai prosedur',
        r4: 'Menolak mengisi daftar hadirnya dan menyarankan ia langsung melapor ke atasan setibanya di kantor',
        r3: 'Menyarankannya meminta izin tertulis terlebih dahulu sebelum jam masuk berakhir',
        r2: 'Mengisi kehadirannya sekali saja dengan janji tidak akan diulang lagi',
        r1: 'Langsung mengisikan presensi sebagai wujud solidaritas pertemanan di kantor',
        why: 'Kejujuran disiplin kerja tidak boleh dikompromikan demi kedekatan pribadi.',
      },
      {
        situation: 'kendaraan dinas yang menjadi tanggung jawab Anda diminta oleh anggota keluarga untuk keperluan acara liburan akhir pekan',
        r5: 'Menolak dengan baik dan menjelaskan bahwa kendaraan dinas hanya boleh digunakan untuk kepentingan tugas kedinasan negara',
        r4: 'Menawarkan mengantar keluarga menggunakan kendaraan pribadi atau transportasi umum',
        r3: 'Mengizinkan penggunaan hanya untuk jarak sangat dekat jika mendesak sekali',
        r2: 'Menggunakan kendaraan dinas dengan mengganti bahan bakar dari uang pribadi',
        r1: 'Meminjamkan kendaraan dinas selama tidak ada jadwal tugas resmi pada akhir pekan',
        why: 'Aset negara hanya diperuntukkan bagi pelaksanaan tugas kedinasan.',
      },
      {
        situation: 'dalam tim evaluasi bantuan sosial, Anda melihat data kerabat pejabat setempat diusulkan masuk daftar penerima padahal kondisi ekonominya sangat mampu',
        r5: 'Mencatat hasil verifikasi lapangan apa adanya secara objektif dan mempertahankannya sesuai kriteria resmi dalam rapat penetapan',
        r4: 'Menyampaikan temuan verifikasi tersebut kepada ketua tim agar dievaluasi ulang sesuai kriteria',
        r3: 'Meminta petugas lain yang melakukan verifikasi ulang agar keputusan lebih netral',
        r2: 'Mengikuti daftar usulan yang sudah ada supaya tidak terjadi ketegangan dengan atasan',
        r1: 'Meloloskan nama tersebut selama kuota penerima bantuan di wilayah lain masih cukup',
        why: 'Integritas menjamin keadilan sasaran program negara di atas tekanan relasi kuasa.',
      },
    ],
  },
  {
    subcategory: 'Orientasi Pelayanan',
    materialRef: 'Orientasi pada Pelayanan dan Kualitas Hasil',
    tip: 'Berorientasi pada kepuasan warga, terbuka terhadap kritik, dan proaktif memperbaiki kualitas sistem.',
    scenarios: [
      {
        situation: 'masyarakat sering mengeluhkan lamanya waktu menunggu karena petunjuk syarat berkas kurang dipahami pemohon baru',
        r5: 'Menyusun infografis alur dan daftar periksa syarat yang mudah dibaca di ruang tunggu serta laman resmi, lalu mengevaluasi dampaknya bersama tim',
        r4: 'Mengusulkan kepada atasan untuk mencetak brosur panduan syarat layanan bagi pengunjung',
        r3: 'Menjelaskan syarat secara lebih rinci kepada setiap warga yang bertanya di loket',
        r2: 'Meminta petugas keamanan menyaring kelengkapan warga sebelum mengambil nomor antrean',
        r1: 'Menganggap pemohon seharusnya membaca aturan di papan pengumuman secara lebih teliti',
        why: 'Perbaikan sistemik mencegah keluhan berulang dan meningkatkan kualitas pelayanan secara menyeluruh.',
      },
      {
        situation: 'seorang pengguna layanan memberi kritik pedas mengenai lambatnya balasan surel pengaduan di unit Anda',
        r5: 'Berterima kasih atas masukan tersebut, segera menindaklanjuti pengaduannya hingga tuntas, dan mengevaluasi standar waktu respons kanal surel',
        r4: 'Meminta maaf atas keterlambatan dan segera memproses aduan tersebut pada hari yang sama',
        r3: 'Menjelaskan bahwa jumlah aduan masuk memang sedang sangat tinggi bulan ini',
        r2: 'Mengarahkan pengadu untuk datang langsung ke kantor bila ingin ditangani lebih cepat',
        r1: 'Mengabaikan kritik bernada keras dan hanya memproses pengaduan yang disampaikan dengan halus',
        why: 'Kritik publik adalah umpan balik berharga untuk membenahi mutu layanan.',
      },
      {
        situation: 'standar waktu penyelesaian dokumen resmi adalah 3 hari kerja, namun pada hari kedua berkas telah selesai diperiksa secara akurat',
        r5: 'Melakukan pengecekan akhir akurasi dokumen, lalu segera menghubungi pemohon bahwa dokumen telah siap diambil lebih cepat',
        r4: 'Menyerahkan dokumen ke loket pengambilan agar pemohon menerima notifikasi sesuai sistem',
        r3: 'Menyimpan dokumen hingga hari ketiga sesuai jadwal standar agar tidak membingungkan alur',
        r2: 'Menunggu pemohon datang menanyakan sendiri di loket informasi',
        r1: 'Menunda penandatanganan hingga hari ketiga karena batas waktunya masih panjang',
        why: 'Melampaui ekspektasi kecepatan layanan tanpa mengorbankan ketelitian adalah ciri orientasi pelayanan prima.',
      },
      {
        situation: 'jam operasional loket hampir berakhir namun masih ada beberapa pemohon yang telah memegang nomor antrean resmi hari itu',
        r5: 'Menyelesaikan pelayanan bagi seluruh pemohon yang telah memiliki nomor antrean resmi hari itu dengan tetap menjaga keramahan dan ketelitian',
        r4: 'Melayani pemohon tersisa dengan mempercepat proses verifikasi agar selesai tepat waktu',
        r3: 'Meminta sebagian pemohon memindahkan jadwal pengambilannya ke keesokan hari',
        r2: 'Hanya melayani pemohon yang berkasnya paling singkat dan menunda sisanya',
        r1: 'Menutup loket tepat pada menit pergantian jam meski pemegang nomor antrean masih menunggu',
        why: 'Komitmen menyelesaikan antrean resmi hari berjalan menjaga kepastian dan kepercayaan masyarakat.',
      },
    ],
  },
  {
    subcategory: 'Kerja Sama',
    materialRef: 'Kemampuan Bekerja Sama dalam Tim',
    tip: 'Dukung keputusan bersama, bantu rekan yang kesulitan tanpa merendahkan, dan dahulukan tujuan tim.',
    scenarios: [
      {
        situation: 'ide program kerja Anda tidak disetujui dalam rapat tim karena mayoritas anggota memilih alternatif lain',
        r5: 'Menerima keputusan tim dengan lapang dada dan berkomitmen penuh menyukseskan rencana terpilih sesuai peran masing-masing',
        r4: 'Mengikuti pelaksanaan rencana terpilih sesuai porsi tugas yang dibagikan kepada Anda',
        r3: 'Meminta notulensi rapat mencatat usulan awal Anda sebagai bahan evaluasi di masa depan',
        r2: 'Bekerja sekadarnya tanpa antusiasme karena merasa gagasan terbaik tidak dipakai',
        r1: 'Terus memengaruhi anggota lain di luar rapat agar rencana yang sudah disepakati dibatalkan',
        why: 'Kedewasaan berorganisasi tampak ketika seseorang tetap totalitas mendukung keputusan kolektif.',
      },
      {
        situation: 'salah satu anggota tim sakit mendadak dua hari sebelum paparan proyek besar berlangsung',
        r5: 'Berkoordinasi dengan ketua tim dan rekan lain untuk membagi sementara tugas anggota yang sakit agar proyek tetap tuntas tepat waktu',
        r4: 'Menawarkan diri mengambil alih sebagian pekerjaan mendesak dari rekan yang sakit tersebut',
        r3: 'Menunggu pembagian ulang tugas dari pimpinan tim sebelum bertindak',
        r2: 'Fokus menuntaskan bagian pribadi terlebih dahulu tanpa menyentuh bagian rekan yang sakit',
        r1: 'Mengusulkan penundaan paparan karena tim tidak lengkap',
        why: 'Solidaritas dan koordinasi cepat menjaga keberhasilan bersama tim saat menghadapi kendala tak terduga.',
      },
      {
        situation: 'terjadi perbedaan pandangan tajam antara dua anggota tim mengenai metode analisis data laporan',
        r5: 'Mengajak keduanya membandingkan kelebihan dan risiko tiap metode berdasarkan data objektif untuk mencari kesepakatan terbaik bagi kualitas laporan',
        r4: 'Menyarankan tim melakukan pemungutan suara agar perdebatan segera berakhir',
        r3: 'Meminta atasan langsung menentukan metode mana yang harus dipakai',
        r2: 'Menarik diri dari diskusi agar tidak terlibat perselisihan',
        r1: 'Mendukung pendapat rekan yang paling akrab tanpa meninjau argumen teknisnya',
        why: 'Penyelesaian perbedaan berbasis objektivitas data memperkuat kinerja sekaligus kekompakan tim.',
      },
      {
        situation: 'Anda menyelesaikan bagian tugas tim lebih awal sementara seorang rekan junior tampak kewalahan merapikan lampiran grafik',
        r5: 'Menawarkan bantuan secara ramah dan membimbingnya cara merapikan grafik agar ia juga belajar sekaligus laporan tim cepat selesai',
        r4: 'Membantu langsung mengerjakan sebagian lampiran grafik agar tenggat tidak terlewati',
        r3: 'Mengirimkan contoh format grafik lama agar ia dapat menirunya sendiri',
        r2: 'Mengingatkannya untuk bekerja lebih cepat karena tenggat semakin dekat',
        r1: 'Membiarkannya menyelesaikan sendiri sebagai latihan kemandirian kerja',
        why: 'Membantu sambil membimbing rekan junior menghasilkan output lebih cepat sekaligus meningkatkan kapasitas tim.',
      },
    ],
  },
  {
    subcategory: 'Adaptasi',
    materialRef: 'Kemampuan Beradaptasi dengan Perubahan',
    tip: 'Respon perubahan kebijakan, mutasi, atau metode kerja baru dengan sikap terbuka, cepat belajar, dan konstruktif.',
    scenarios: [
      {
        situation: 'kebijakan baru mengharuskan penyesuaian format pelaporan anggaran di tengah tahun berjalan',
        r5: 'Segera mempelajari pedoman format baru, mengonversi draf yang ada secara teliti, dan berbagi catatan praktis agar tim cepat menyesuaikan diri',
        r4: 'Mempelajari ketentuan baru dan menyusun ulang format laporan bagian Anda tepat waktu',
        r3: 'Mengikuti format baru sembari tetap melampirkan format lama sebagai pembanding',
        r2: 'Mengeluhkan perubahan aturan di tengah tahun karena menambah beban kerja tim',
        r1: 'Tetap mengirimkan format lama dengan alasan penyesuaian sebaiknya dimulai tahun depan',
        why: 'Pegawai adaptif bergerak cepat memahami aturan baru dan tetap menjaga ketepatan waktu.',
      },
      {
        situation: 'Anda dimutasi ke bidang tugas yang sama sekali berbeda dari latar belakang pengalaman kerja sebelumnya',
        r5: 'Menyambut tantangan baru dengan antusias, mempelajari regulasi serta SOP bidang baru, dan aktif berdiskusi dengan rekan berpengalaman',
        r4: 'Membaca dokumen tugas pokok bidang baru dan belajar secara bertahap sambil bekerja',
        r3: 'Menjalankan tugas rutin sederhana sambil menunggu jadwal pelatihan resmi',
        r2: 'Merasa canggung dan membandingkan kenyamanan bidang kerja lama dengan bidang baru',
        r1: 'Segera mengajukan permohonan pindah kembali ke unit sebelumnya pada bulan pertama',
        why: 'Kesiapan belajar lintas bidang membuat ASN tangguh menghadapi rotasi organisasi.',
      },
      {
        situation: 'pimpinan baru mengubah pola rapat koordinasi dari seminggu sekali menjadi pemantauan singkat setiap pagi',
        r5: 'Menyesuaikan jadwal pribadi agar hadir tepat waktu setiap pagi dan menyiapkan ringkasan progres yang padat serta informatif',
        r4: 'Mengikuti jadwal rapat pagi secara disiplin meskipun masih menyesuaikan ritme kerja',
        r3: 'Hadir dalam rapat pagi tetapi jarang menyampaikan pembaruan progres kerja',
        r2: 'Mengusulkan kembali ke pola mingguan sebelum mencoba pola baru selama satu bulan',
        r1: 'Sering terlambat mengikuti rapat pagi karena menganggap pertemuan terlalu sering',
        why: 'Fleksibilitas mengikuti gaya kepemimpinan yang sah menjaga efektivitas koordinasi tim.',
      },
      {
        situation: 'anggaran operasional kegiatan lapangan dipangkas sehingga beberapa agenda tatap muka harus diubah menjadi pertemuan daring',
        r5: 'Merancang ulang format pertemuan daring agar tetap interaktif, hemat biaya, dan tetap mencapai sasaran peserta daerah',
        r4: 'Mengalihkan kegiatan menjadi rapat daring standar sesuai pagu anggaran tersedia',
        r3: 'Mengurangi jumlah peserta dan durasi acara agar tetap dapat digelar tatap muka terbatas',
        r2: 'Menunda seluruh kegiatan sampai ada tambahan anggaran perubahan',
        r1: 'Membatalkan program karena menganggap pertemuan daring tidak akan efektif',
        why: 'Kreativitas beradaptasi di tengah keterbatasan sumber daya memastikan layanan publik tetap berjalan.',
      },
    ],
  },
  {
    subcategory: 'Pengambilan Keputusan',
    materialRef: 'Pengambilan Keputusan Efektif',
    tip: 'Berbasis data terverifikasi, mempertimbangkan risiko & dampak luas, cepat dalam situasi darurat, dan sesuai wewenang.',
    scenarios: [
      {
        situation: 'satu jam sebelum sosialisasi resmi dimulai, pemateri utama berhalangan hadir karena kondisi darurat keluarga',
        r5: 'Segera menghubungi narasumber cadangan yang kompeten sekaligus menyiapkan bahan presentasi inti dan berkoordinasi dengan pimpinan agar acara tetap berkualitas',
        r4: 'Melaporkan situasi kepada pimpinan dan mengusulkan pengisian sesi oleh pejabat struktural terkait',
        r3: 'Memulai acara dengan memperpanjang sesi tanya jawab pembuka sambil menunggu pengganti',
        r2: 'Menunda acara secara mendadak ketika peserta sudah mulai berdatangan',
        r1: 'Membatalkan acara sepihak tanpa menyiapkan solusi atau penjelasan memadai',
        why: 'Keputusan cepat yang disertai rencana cadangan menjaga kualitas pelayanan bagi peserta.',
      },
      {
        situation: 'Anda harus memilih salah satu dari dua usulan program kerja dengan anggaran terbatas untuk masyarakat desa',
        r5: 'Menganalisis data kebutuhan warga, membandingkan dampak jangka panjang dan kelayakan biaya kedua program, lalu memilih opsi paling bermanfaat bagi masyarakat luas',
        r4: 'Mengadakan rapat dengar pendapat singkat bersama tim sebelum menentukan pilihan',
        r3: 'Memilih program yang proses administrasinya paling mudah dipertanggungjawabkan',
        r2: 'Membagi anggaran sama rata sehingga kedua program berjalan setengah kapasitas',
        r1: 'Memilih program berdasarkan usulan tokoh yang paling sering berkunjung ke kantor',
        why: 'Keputusan berbasis data kebutuhan dan analisis dampak menghasilkan alokasi anggaran paling tepat guna.',
      },
      {
        situation: 'ditemukan dua versi data kependudukan yang berbeda menjelang batas waktu penetapan penerima manfaat program daerah',
        r5: 'Melakukan verifikasi silang cepat terhadap sumber data resmi primer sebelum menetapkan keputusan agar bantuan tidak salah sasaran',
        r4: 'Melaporkan perbedaan data kepada atasan dan meminta perpanjangan waktu singkat untuk pengecekan',
        r3: 'Menggunakan data dengan tanggal pembaruan paling akhir tanpa verifikasi lapangan',
        r2: 'Menggabungkan kedua data secara langsung meski berisiko terdapat data ganda',
        r1: 'Menetapkan daftar secara acak agar tenggat waktu tercapai',
        why: 'Verifikasi fakta sebelum keputusan krusial mencegah kesalahan penyaluran hak masyarakat.',
      },
      {
        situation: 'terjadi gangguan listrik di gedung layanan saat masih ada belasan pemohon menunggu tanda tangan administrasi',
        r5: 'Segera memindahkan pelayanan ke jalur cadangan daya darurat/manual yang sah, memberi kepastian estimasi waktu kepada warga, dan mengatur ulang alur antrean',
        r4: 'Mengecek kesiapan genset bersama bagian umum dan menenangkan warga di ruang tunggu',
        r3: 'Meminta warga menunggu hingga listrik menyala kembali tanpa memperkirakan durasi',
        r2: 'Menyarankan warga meninggalkan berkas saja tanpa bukti tanda terima yang jelas',
        r1: 'Menghentikan seluruh aktivitas layanan hingga keesokan harinya',
        why: 'Pengambilan keputusan taktis saat kondisi darurat menjaga kesinambungan layanan publik.',
      },
    ],
  },
  {
    subcategory: 'Pengendalian Diri',
    materialRef: 'Pengendalian Diri dan Kecerdasan Emosi',
    tip: 'Tetap tenang, dengarkan dengan empati, hindari reaksi defensif/emosional, dan fokus pada penyelesaian masalah.',
    scenarios: [
      {
        situation: 'seorang pemohon berbicara dengan nada tinggi dan menuduh Anda memperlambat berkasnya di depan warga lain',
        r5: 'Tetap tenang, mendengarkan keluhannya tanpa memotong, menyampaikan empati atas lamanya menunggu, dan menunjukkan status antrean berkas secara transparan',
        r4: 'Menjelaskan dengan suara tenang dan sopan bahwa berkas diproses berurutan sesuai sistem',
        r3: 'Mempersilakan pemohon menunggu di kursi sambil Anda memanggil petugas pengawas ruang layanan',
        r2: 'Membalas dengan nada tegas dan tinggi agar pengunjung lain tahu Anda bekerja sesuai aturan',
        r1: 'Menutup loket sementara karena merasa tersinggung oleh tuduhan tersebut',
        why: 'De-eskalasi tenang, empati, dan transparansi informasi meredakan emosi tanpa menghentikan layanan.',
      },
      {
        situation: 'hasil kerja Anda dikritik cukup tajam oleh pimpinan dalam rapat evaluasi di hadapan rekan kerja lain',
        r5: 'Menahan emosi, mencatat poin masukan yang membangun, mengucapkan terima kasih, dan segera menyusun langkah perbaikan terukur',
        r4: 'Menerima masukan dengan tenang dan meminta kesempatan berdiskusi usai rapat untuk rincian perbaikan',
        r3: 'Mendengarkan seluruh kritik dalam diam agar rapat cepat berlanjut ke agenda berikutnya',
        r2: 'Langsung memotong pembicaraan pimpinan untuk membela diri bahwa kendala berasal dari pihak lain',
        r1: 'Menunjukkan raut kesal sepanjang rapat dan enggan berkomunikasi dengan tim setelahnya',
        why: 'Kecerdasan emosi membuat seseorang mampu menyerap masukan keras sebagai bahan peningkatan kinerja.',
      },
      {
        situation: 'di penghujung pekan dengan beban kerja sangat padat, komputer Anda mengalami gangguan sehingga sebagian draf yang belum tersimpan hilang',
        r5: 'Menarik napas menenangkan diri, segera memulihkan versi cadangan yang ada, dan menyusun ulang bagian tertinggal secara fokus tanpa melampiaskan emosi',
        r4: 'Beristirahat dua menit untuk menenangkan pikiran lalu mulai mengetik ulang bagian yang hilang',
        r3: 'Meminta bantuan tim teknis memeriksa kemungkinan pemulihan berkas sementara waktu',
        r2: 'Mengungkapkan kekesalan dengan suara keras sehingga mengganggu konsentrasi rekan di ruangan',
        r1: 'Menunda seluruh pekerjaan hari itu karena suasana hati sudah terganggu',
        why: 'Ketenangan menghadapi kendala teknis menjaga produktivitas serta ketenteraman suasana kerja.',
      },
      {
        situation: 'seorang rekan kerja melontarkan komentar sindiran yang kurang menyenangkan mengenai cara kerja Anda yang teliti',
        r5: 'Tetap bersikap tenang dan profesional, tidak terpancing sindiran, serta mengajak komunikasi terbuka jika menyangkut koordinasi pekerjaan',
        r4: 'Mengabaikan sindiran tersebut dan tetap berfokus menjaga kualitas hasil pekerjaan',
        r3: 'Menjauhi interaksi informal dengan rekan tersebut untuk menghindari perdebatan',
        r2: 'Membalas dengan sindiran halus serupa di hadapan rekan kerja lain',
        r1: 'Menegurnya dengan emosi di ruang kerja terbuka sehingga memicu pertengkaran',
        why: 'Pengendalian diri melindungi profesionalisme kerja dan mencegah konflik interpersonal berkembang.',
      },
    ],
  },
];

// Additional realistic workplace contexts to vary scenarios authentically across 500 unique TKP items
const placePrefixes = [
  'Saat bertugas di loket pelayanan terpadu,',
  'Ketika menangani administrasi di unit pelayanan kecamatan,',
  'Dalam pelaksanaan tugas harian di dinas daerah,',
  'Pada situasi kerja padat di kantor layanan publik,',
  'Ketika menjalankan amanah di unit pelaksana teknis,',
  'Di tengah masa evaluasi kinerja triwulan instansi,',
  'Pada saat mendampingi program layanan masyarakat desa,',
  'Ketika bertugas pada tim lintas bidang kementerian/daerah,',
  'Dalam kegiatan operasional rutin balai pelayanan,',
  'Saat menghadapi lonjakan permohonan layanan masyarakat,',
  'Pada momentum transformasi sistem kerja instansi,',
];

function generateTkpQuestions(): Question[] {
  const result: Question[] = [];
  const usedQuestions = new Set<string>();
  let idx = 1;

  // Generate ~41-42 unique questions per subcategory (12 x 42 = 504 -> slice 500)
  for (let round = 0; round < placePrefixes.length; round++) {
    const prefix = placePrefixes[round];
    for (let tIdx = 0; tIdx < tkpTemplates.length; tIdx++) {
      const tpl = tkpTemplates[tIdx];
      for (let sIdx = 0; sIdx < tpl.scenarios.length; sIdx++) {
        if (result.length >= 500) break;
        const sc = tpl.scenarios[sIdx];
        const qText = `${prefix} ${sc.situation}. Tindakan yang paling tepat Anda lakukan adalah...`;
        if (usedQuestions.has(qText)) continue;
        usedQuestions.add(qText);

        const diff: Difficulty =
          (round + tIdx + sIdx) % 3 === 0
            ? 'Mudah'
            : (round + tIdx + sIdx) % 3 === 1
            ? 'Menengah'
            : 'Sulit';

        const id = `TKP-${String(idx).padStart(3, '0')}`;
        result.push(
          buildTkpQuestion(
            id,
            tpl.subcategory,
            diff,
            qText,
            [sc.r5, sc.r4, sc.r3, sc.r2, sc.r1],
            sc.why,
            tpl.materialRef,
            tpl.tip,
            idx * 7 + round * 3 + sIdx
          )
        );
        idx++;
      }
      if (result.length >= 500) break;
    }
    if (result.length >= 500) break;
  }

  return result.slice(0, 500);
}

export const TKP_QUESTIONS: Question[] = generateTkpQuestions();
