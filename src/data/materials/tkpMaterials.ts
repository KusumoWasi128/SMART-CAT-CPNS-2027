import type { StudyModule } from '../../types';

export const tkpMaterials: StudyModule[] = [
  {
    id: 'tkp-pelayanan-publik',
    category: 'TKP',
    group: 'Layanan & Core Values',
    title: 'Pelayanan Publik',
    estimatedMinutes: 11,
    summary:
      'Menilai kemampuan memberikan layanan yang ramah, cekatan, solutif, transparan, dan adil kepada masyarakat tanpa diskriminasi.',
    objectives: [
      'Memahami prinsip pelayanan prima sesuai UU No. 25 Tahun 2009 dan nilai BerAKHLAK (Berorientasi Pelayanan).',
      'Memilih respons bernilai poin 5 yang memprioritaskan kebutuhan pemohon sesuai prosedur.',
    ],
    concepts: [
      'ASN sebagai pelayan masyarakat wajib bersikap responsif, ramah, akurat, dan memberikan kepastian waktu serta prosedur.',
      'Respons bernilai maksimal (5) selalu memadukan empati terhadap warga dengan kepatuhan pada aturan resmi (tidak melanggar SOP dan tidak melempar tanggung jawab).',
    ],
    keyPoints: [
      'Skor 5: Aktif mencari solusi dalam koridor prosedur, ramah, dan tuntas.',
      'Skor 4: Melayani sesuai prosedur standar namun kurang inisiatif solusi lanjutan.',
      'Skor 3: Meminta menunggu atau mengarahkan seadanya tanpa pendampingan.',
      'Skor 1–2: Acuh, menunda tanpa alasan, bersikap kasar, atau memungut imbalan tidak resmi.',
    ],
    examples: [
      'Ketika pemohon lansia kesulitan mengisi formulir daring, petugas mendampingi pengisian di pojok layanan prioritas tanpa meminta imbalan.',
    ],
    sampleQuestion: {
      question:
        'Menjelang jam tutup loket, seorang warga dari kecamatan terpencil datang mengurus surat keterangan penting dengan satu dokumen fotokopi yang tertinggal. Sikap Anda sebagai petugas loket adalah...',
      options: [
        'A. Memeriksa kelengkapan yang sudah ada, menjelaskan secara ramah dokumen kurangnya, dan memberi opsi pengiriman digital resmi atau layanan esok pagi tanpa antre ulang',
        'B. Meminta warga tersebut datang kembali besok pagi membawa berkas lengkap sejak awal',
        'C. Menolak berkas karena jam operasional loket tinggal beberapa menit lagi',
        'D. Menerima berkas tanpa kelengkapan dan meloloskannya agar warga tidak kecewa',
        'E. Menyuruh warga mencari tempat fotokopi sendiri lalu segera pulang jika terlambat',
      ],
      answerLabel: 'A (Skor 5) · B (Skor 4) · E (Skor 3) · C (Skor 2) · D (Skor 1)',
      explanation:
        'A (Skor 5) solutif, empatik, dan tetap patuh SOP. B (Skor 4) sopan sesuai prosedur namun kurang memberi solusi alternatif. E (Skor 3) kaku dan kurang membantu. C (Skor 2) menutup ruang komunikasi. D (Skor 1) melanggar integritas dan prosedur resmi.',
    },
    referenceSource: 'UU No. 25 Tahun 2009 tentang Pelayanan Publik & Nilai BerAKHLAK ASN',
  },
  {
    id: 'tkp-jejaring-kerja',
    category: 'TKP',
    group: 'Kolaborasi',
    title: 'Jejaring Kerja (Networking)',
    estimatedMinutes: 10,
    summary:
      'Mengukur kemampuan membangun, memelihara, dan memperluas hubungan kerja produktif lintas unit maupun antarinstansi.',
    objectives: [
      'Menunjukkan sikap terbuka, komunikatif, dan proaktif dalam berkolaborasi lintas divisi.',
      'Membedakan jejaring kerja profesional dengan praktik kolusi/nepotisme.',
    ],
    concepts: [
      'Jejaring kerja efektif dibangun atas dasar kepercayaan, saling menghargai peran, dan pertukaran informasi yang mendukung target organisasi.',
      'ASN perlu aktif menjalin koordinasi dengan pemangku kepentingan secara transparan dan etis.',
    ],
    keyPoints: [
      'Skor 5: Proaktif membuka komunikasi, berbagi informasi relevan, dan membangun sinergi formal.',
      'Skor 4: Kooperatif ketika diajak bekerja sama lintas tim.',
      'Skor 1–2: Bekerja eksklusif/ego sektoral, menolak koordinasi, atau membangun relasi demi kepentingan pribadi.',
    ],
    examples: [
      'Menginisiasi forum koordinasi bulanan antara tim data kependudukan dan dinas sosial agar pembaruan data penerima bantuan akurat.',
    ],
    sampleQuestion: {
      question:
        'Unit Anda membutuhkan data terpadu dari instansi mitra agar program bantuan berjalan tepat waktu, namun komunikasi antarunit selama ini berjalan lambat. Tindakan terbaik Anda adalah...',
      options: [
        'A. Menghubungi narahubung resmi instansi mitra untuk menyepakati jadwal koordinasi rutin dan kanal berbagi data yang disetujui pimpinan',
        'B. Menunggu surat balasan resmi tiba tanpa melakukan tindak lanjut',
        'C. Meminta atasan mengambil alih seluruh komunikasi karena bukan tugas staf',
        'D. Menggunakan data perkiraan lama agar laporan unit tetap selesai cepat',
        'E. Mengeluhkan lambatnya kinerja instansi mitra dalam rapat internal',
      ],
      answerLabel: 'A (Skor 5) · C (Skor 4) · B (Skor 3) · E (Skor 2) · D (Skor 1)',
      explanation:
        'A (Skor 5) proaktif membangun jejaring kerja formal yang efektif. C (Skor 4) mengikuti jalur struktural namun kurang inisiatif. B (Skor 3) pasif. E (Skor 2) tidak solutif. D (Skor 1) menggunakan data tidak valid yang merugikan publik.',
    },
    referenceSource: 'Standar Kompetensi Manajerial & Sosial Kultural ASN (PermenPANRB)',
  },
  {
    id: 'tkp-sosial-budaya',
    category: 'TKP',
    group: 'Kebinekaan & Sosial',
    title: 'Sosial Budaya',
    estimatedMinutes: 10,
    summary:
      'Mengukur kepekaan, toleransi, dan kemampuan beradaptasi terhadap keragaman adat, bahasa, agama, dan latar belakang masyarakat.',
    objectives: [
      'Menerapkan komunikasi lintas budaya yang menghormati kearifan lokal tanpa mengorbankan standar profesional.',
      'Mencegah konflik sosial akibat miskomunikasi budaya.',
    ],
    concepts: [
      'ASN siap ditempatkan di seluruh wilayah NKRI dan melayani masyarakat multikultural.',
      'Perbedaan kebiasaan setempat harus disikapi dengan rasa ingin tahu yang hormat, bukan prasangka atau pemaksaan standar pribadi.',
    ],
    keyPoints: [
      'Skor 5: Menghormati adat setempat, menyesuaikan komunikasi secara inklusif, dan tetap netral.',
      'Skor 3–4: Menghormati secara pasif tanpa berupaya memahami konteks lokal.',
      'Skor 1–2: Merendahkan tradisi lokal, memilih teman kerja berdasarkan kesamaan suku/agama, atau memicu sentimen SARA.',
    ],
    examples: [
      'Mempelajari sapaan sopan daerah penempatan baru agar masyarakat merasa nyaman saat berkonsultasi.',
    ],
    sampleQuestion: {
      question:
        'Anda baru dimutasi ke daerah dengan tradisi musyawarah adat yang sangat dihormati warga. Program sosialisasi instansi perlu segera dijalankan. Langkah Anda adalah...',
      options: [
        'A. Berdialog dengan tokoh masyarakat dan perangkat setempat untuk menyelaraskan jadwal serta pendekatan komunikasi sosialisasi yang menghormati adat',
        'B. Menjalankan sosialisasi sesuai panduan pusat tanpa mempertimbangkan kebiasaan warga',
        'C. Menyerahkan sepenuhnya kegiatan sosialisasi kepada rekan pegawai putra daerah',
        'D. Menunda seluruh program hingga Anda benar-benar fasih berbahasa daerah',
        'E. Meminta warga mengubah kebiasaan berkumpulnya agar sesuai jadwal kantor Anda',
      ],
      answerLabel: 'A (Skor 5) · C (Skor 4) · B (Skor 3) · D (Skor 2) · E (Skor 1)',
      explanation:
        'A (Skor 5) menunjukkan kepekaan sosial budaya dan kolaborasi partisipatif. C (Skor 4) memanfaatkan rekan lokal tetapi mengurangi peran aktif sendiri. B (Skor 3) kaku. D (Skor 2) menunda layanan. E (Skor 1) arogan terhadap budaya setempat.',
    },
    referenceSource: 'Kompetensi Sosial Kultural ASN (Perekat Bangsa)',
  },
  {
    id: 'tkp-tik',
    category: 'TKP',
    group: 'Transformasi Digital',
    title: 'Teknologi Informasi dan Komunikasi (TIK)',
    estimatedMinutes: 10,
    summary:
      'Mengukur kesiapan memanfaatkan perangkat digital, keamanan informasi, serta sikap adaptif dalam pembaruan sistem kerja elektronik.',
    objectives: [
      'Menunjukkan kemauan belajar cepat saat sistem kerja beralih ke aplikasi digital.',
      'Menjaga kerahasiaan kata sandi, data pribadi warga, dan etika bermedia digital.',
    ],
    concepts: [
      'Sistem Pemerintahan Berbasis Elektronik (SPBE) menuntut ASN melek teknologi, efisien, sekaligus waspada terhadap risiko keamanan siber.',
      'Penolakan terhadap teknologi baru menghambat transparansi dan kecepatan layanan publik.',
    ],
    keyPoints: [
      'Skor 5: Antusias mempelajari sistem baru, membantu rekan yang kesulitan, dan menjaga keamanan data.',
      'Skor 3–4: Mengikuti pelatihan wajib namun terbatas pada fitur dasar saja.',
      'Skor 1–2: Menolak sistem digital, membagikan kata sandi akun dinas, atau menyebar data rahasia.',
    ],
    examples: [
      'Membuat panduan ringkas penggunaan aplikasi persuratan elektronik untuk membantu rekan senior beradaptasi.',
    ],
    sampleQuestion: {
      question:
        'Instansi menerapkan aplikasi pelaporan kinerja baru yang belum dikuasai sebagian rekan tim senior sehingga alur pelaporan melambat. Sikap Anda adalah...',
      options: [
        'A. Mempelajari panduan aplikasi hingga mahir lalu mengadakan sesi berbagi praktis bersama tim sambil menjaga keamanan akun masing-masing',
        'B. Menggunakan aplikasi baru hanya untuk laporan pribadi tanpa mencampuri kesulitan rekan lain',
        'C. Meminta bagian IT mengisi seluruh laporan tim sampai pegawai senior terbiasa',
        'D. Mengusulkan kembali ke pencatatan manual karena lebih cepat untuk semua orang',
        'E. Meminjamkan akun dan kata sandi Anda kepada rekan senior agar laporan segera masuk',
      ],
      answerLabel: 'A (Skor 5) · B (Skor 4) · C (Skor 3) · D (Skor 2) · E (Skor 1)',
      explanation:
        'A (Skor 5) adaptif, kolaboratif, dan sadar keamanan siber. B (Skor 4) patuh namun kurang peduli tim. C (Skor 3) melempar tanggung jawab ke IT. D (Skor 2) menghambat modernisasi. E (Skor 1) melanggar keamanan informasi secara fatal.',
    },
    referenceSource: 'Perpres No. 95 Tahun 2018 tentang SPBE & Literasi Digital ASN',
  },
  {
    id: 'tkp-profesionalisme',
    category: 'TKP',
    group: 'Layanan & Core Values',
    title: 'Profesionalisme Kerja',
    estimatedMinutes: 10,
    summary:
      'Mengukur tanggung jawab, kompetensi, ketuntasan kerja, dan kemampuan memisahkan urusan pribadi dari kewajiban dinas.',
    objectives: [
      'Menyelesaikan tugas tepat waktu dengan standar kualitas tinggi meski di bawah tekanan.',
      'Menjaga objektivitas keputusan kerja tanpa campur aduk masalah pribadi.',
    ],
    concepts: [
      'Profesionalisme ASN tampak dari akuntabilitas, komitmen mutu, serta konsistensi menyelesaikan amanah hingga tuntas.',
      'Ketika terjadi kesalahan teknis, profesionalisme menuntut pengakuan jujur dan perbaikan segera.',
    ],
    keyPoints: [
      'Skor 5: Bertanggung jawab penuh, menuntaskan pekerjaan sesuai target mutu, dan menjaga fokus kerja.',
      'Skor 3–4: Menyelesaikan tugas dasar tetapi kurang mengecek ketelitian atau menunda bagian sulit.',
      'Skor 1–2: Melimpahkan kesalahan kepada rekan, menunda demi urusan pribadi, atau bekerja asal selesai.',
    ],
    examples: [
      'Menemukan kekeliruan angka sebelum laporan dicetak, lalu segera mengoreksi dan menginformasikan pembaruannya kepada pimpinan.',
    ],
    sampleQuestion: {
      question:
        'Saat Anda sedang menangani berkas tenggat hari ini, seorang kenalan lama datang mengajak berbincang santai di ruang kerja. Sikap Anda yang paling profesional adalah...',
      options: [
        'A. Menyapa dengan sopan, menjelaskan Anda sedang menyelesaikan tugas mendesak, dan menawarkan bertemu saat jam istirahat atau setelah jam kerja',
        'B. Melayaninya berbincang sebentar sambil tetap mengetik agar tidak menyinggung perasaan',
        'C. Meminta rekan sebelah melayani obrolan kenalan Anda agar Anda bisa bekerja',
        'D. Menunda pekerjaan sejenak dan melanjutkan lembur setelah tamu pulang',
        'E. Mengabaikannya dan terus menatap layar tanpa menyapa sama sekali',
      ],
      answerLabel: 'A (Skor 5) · B (Skor 4) · D (Skor 3) · C (Skor 2) · E (Skor 1)',
      explanation:
        'A (Skor 5) santun sekaligus tegas menjaga prioritas kerja. B (Skor 4) berisiko mengurangi ketelitian kerja. D (Skor 3) mengganggu manajemen waktu. C (Skor 2) mengganggu konsentrasi rekan lain. E (Skor 1) tidak ramah.',
    },
    referenceSource: 'UU No. 20 Tahun 2023 tentang ASN (Nilai Akuntabel & Kompeten)',
  },
  {
    id: 'tkp-anti-radikalisme',
    category: 'TKP',
    group: 'Kebinekaan & Sosial',
    title: 'Anti-Radikalisme',
    estimatedMinutes: 11,
    summary:
      'Menilai keteguhan sikap dalam menolak paham ekstremisme kekerasan, intoleransi, ujaran kebencian, dan upaya perongrongan ideologi Pancasila.',
    objectives: [
      'Mendeteksi secara dini gejala intoleransi atau penyebaran paham anti-Pancasila di lingkungan kerja.',
      'Merespons ajakan eksklusif secara bijak, tegas, berlandaskan hukum, dan tidak main hakim sendiri.',
    ],
    concepts: [
      'ASN merupakan perekat dan pemersatu bangsa yang wajib setia kepada Pancasila, UUD 1945, NKRI, dan pemerintah yang sah.',
      'Sikap anti-radikalisme diwujudkan dengan verifikasi informasi (anti-hoaks), dialog damai, penolakan tegas terhadap ajakan intoleran, dan pelaporan melalui saluran resmi bila ditemukan ancaman nyata.',
    ],
    keyPoints: [
      'Skor 5: Menolak tegas paham radikal/intoleran, mengedepankan tabayyun/klarifikasi, serta melapor melalui mekanisme resmi bila berpotensi membahayakan.',
      'Skor 3–4: Menghindari keterlibatan secara pasif tanpa mengingatkan atau melapor.',
      'Skor 1–2: Membiarkan penyebaran kebencian di grup kantor, ikut meneruskan pesan provokatif, atau main hakim sendiri.',
    ],
    examples: [
      'Menegur secara etis dan menghentikan penyebaran pesan provokatif bernuansa kebencian di grup komunikasi kerja resmi.',
    ],
    sampleQuestion: {
      question:
        'Di grup percakapan informal kantor, seorang rekan membagikan artikel yang merendahkan kelompok agama tertentu dan mengajak memboikot rekan kerja yang berbeda pandangan. Tindakan Anda adalah...',
      options: [
        'A. Menolak narasi tersebut dengan santun di grup, mengingatkan pentingnya toleransi dan netralitas ASN, serta melaporkan ke atasan/pejabat pembina kepegawaian jika berlanjut',
        'B. Menghapus grup atau keluar dari percakapan tanpa memberi penjelasan',
        'C. Diam saja karena menganggap itu urusan pribadi pengirim',
        'D. Membalas dengan kemarahan dan kata-kata kasar agar ia jera',
        'E. Meneruskan pesan tersebut ke grup lain untuk menanyakan kebenarannya',
      ],
      answerLabel: 'A (Skor 5) · B (Skor 4) · C (Skor 3) · D (Skor 2) · E (Skor 1)',
      explanation:
        'A (Skor 5) tegas menolak intoleransi dengan cara beradab dan sesuai jalur pembinaan ASN. B (Skor 4) menjaga diri namun membiarkan narasi beredar. C (Skor 3) pasif. D (Skor 2) memicu konflik baru. E (Skor 1) justru memperluas penyebaran ujaran kebencian.',
    },
    referenceSource: 'SKB Menteri tentang Penanganan Radikalisme ASN & BPIP',
  },
  {
    id: 'tkp-integritas',
    category: 'TKP',
    group: 'Layanan & Core Values',
    title: 'Integritas dan Kejujuran Kerja',
    estimatedMinutes: 10,
    summary:
      'Mengukur keteguhan memegang prinsip moral, kejujuran pelaporan, penolakan suap/gratifikasi, dan keberanian bersikap benar meski tidak populer.',
    objectives: [
      'Menolak segala bentuk kompromi terhadap kecurangan administrasi, pemalsuan presensi, atau imbalan tidak sah.',
      'Menjaga akurasi laporan meski terdapat tekanan sosial.',
    ],
    concepts: [
      'Integritas diuji justru ketika tidak ada pengawas atau saat ada tawaran keuntungan pribadi.',
      'Kejujuran mencakup penggunaan fasilitas negara secara tepat guna dan pelaporan anggaran sesuai bukti nyata.',
    ],
    keyPoints: [
      'Skor 5: Konsisten menolak pelanggaran dengan tegas dan sopan serta melapor/memperbaiki sesuai prosedur.',
      'Skor 1–2: Memaklumi kecurangan kecil ("sekali saja"), memanipulasi kuitansi, atau menerima uang pelicin.',
    ],
    examples: [
      'Mengembalikan sisa dana perjalanan dinas sesuai bukti pengeluaran riil ke kas negara.',
    ],
    sampleQuestion: {
      question:
        'Seorang pemohon izin menawarkan sejumlah uang terima kasih secara diam-diam agar berkasnya diprioritaskan melewati antrean. Respons Anda adalah...',
      options: [
        'A. Menolak dengan sopan, menjelaskan bahwa seluruh layanan gratis dan diproses adil sesuai antrean resmi',
        'B. Menolak uang tersebut tetapi tetap mendahulukan berkasnya karena merasa iba',
        'C. Meminta pemohon memasukkan uang ke kotak sumbangan kantor saja',
        'D. Menerima uangnya lalu melaporkannya minggu depan jika sempat',
        'E. Membiarkan rekan lain yang menerima agar Anda tidak terlibat langsung',
      ],
      answerLabel: 'A (Skor 5) · C (Skor 4) · B (Skor 3) · D (Skor 2) · E (Skor 1)',
      explanation:
        'A (Skor 5) menjaga integritas sekaligus keadilan antrean. C (Skor 4) masih berisiko dianggap pungutan tidak resmi meski niatnya sosial. B (Skor 3) tetap melanggar keadilan antrean. D (Skor 2) dan E (Skor 1) melanggar etika antikorupsi.',
    },
    referenceSource: 'Panduan Perilaku Nilai Akuntabel BerAKHLAK & KPK',
  },
  {
    id: 'tkp-orientasi-pelayanan',
    category: 'TKP',
    group: 'Layanan & Core Values',
    title: 'Orientasi pada Pelayanan dan Kualitas Hasil',
    estimatedMinutes: 10,
    summary:
      'Mengukur dorongan internal untuk terus memperbaiki mutu kerja, melampaui standar minimal, dan mengutamakan kepuasan penerima manfaat.',
    objectives: [
      'Membangun kebiasaan evaluasi berkelanjutan atas keluhan dan masukan pengguna layanan.',
      'Memberikan hasil kerja teliti tanpa menunggu ditegur.',
    ],
    concepts: [
      'Berorientasi pelayanan berarti tidak cepat puas dengan "asal jalan", melainkan meninjau kembali apakah prosedur sudah memudahkan masyarakat.',
      'Kritik dari pengguna layanan dipandang sebagai umpan balik berharga untuk perbaikan sistem.',
    ],
    keyPoints: [
      'Skor 5: Terbuka pada kritik, cepat memperbaiki kekurangan layanan, dan proaktif menyederhanakan alur.',
      'Skor 1–2: Defensif saat dikritik, menyalahkan pemohon, atau bertahan pada cara lambat.',
    ],
    examples: [
      'Menyediakan papan alur persyaratan visual yang jelas di ruang tunggu setelah banyak warga bertanya hal yang sama.',
    ],
    sampleQuestion: {
      question:
        'Kotak saran unit Anda menerima banyak keluhan mengenai alur loket yang membingungkan pengunjung baru. Langkah paling tepat adalah...',
      options: [
        'A. Merangkum keluhan, membuat peta alur layanan yang mudah dibaca, dan mengusulkan penyederhanaan tahapan kepada pimpinan',
        'B. Menjelaskan kepada setiap pengunjung yang bingung secara lisan saat mereka bertanya',
        'C. Menyimpan saran tersebut untuk dibahas pada rapat evaluasi akhir tahun',
        'D. Menganggap pengunjung kurang teliti membaca pengumuman yang sudah ditempel',
        'E. Menutup kotak saran sementara karena keluhan terlalu berulang',
      ],
      answerLabel: 'A (Skor 5) · B (Skor 4) · C (Skor 3) · D (Skor 2) · E (Skor 1)',
      explanation:
        'A (Skor 5) proaktif menyelesaikan akar masalah untuk semua pengunjung. B (Skor 4) membantu kasus per kasus tetapi belum memperbaiki sistem. C (Skor 3) terlalu lambat. D (Skor 2) menyalahkan pengguna. E (Skor 1) anti-kritik.',
    },
    referenceSource: 'PermenPANRB tentang Standar Pelayanan Publik',
  },
  {
    id: 'tkp-kerja-sama',
    category: 'TKP',
    group: 'Kolaborasi',
    title: 'Kemampuan Bekerja Sama dalam Tim',
    estimatedMinutes: 10,
    summary:
      'Mengukur kontribusi aktif dalam kelompok, kesediaan mendengarkan anggota lain, serta kemampuan menyelesaikan perbedaan pendapat secara konstruktif.',
    objectives: [
      'Menjaga kekompakan tim di atas ego pribadi.',
      'Membantu anggota tim yang tertinggal tanpa mengambil alih secara merendahkan.',
    ],
    concepts: [
      'Kolaborasi sukses membutuhkan pembagian peran yang jelas, komunikasi terbuka, dan saling mendukung saat beban kerja melonjak.',
      'Keputusan tim yang telah disepakati bersama harus didukung penuh meski usulan pribadi tidak terpilih.',
    ],
    keyPoints: [
      'Skor 5: Mendukung keputusan tim, proaktif membantu rekan, dan menjaga suasana kerja harmonis.',
      'Skor 1–2: Memboikot keputusan tim, bekerja sendiri tanpa koordinasi, atau menyebarkan gosip antarrekan.',
    ],
    examples: [
      'Membantu memeriksa lampiran rekan satu tim setelah bagian tugas pribadi selesai agar laporan tim rampung tepat waktu.',
    ],
    sampleQuestion: {
      question:
        'Usulan teknis Anda tidak dipilih oleh mayoritas anggota tim dalam rapat proyek. Sikap Anda selanjutnya adalah...',
      options: [
        'A. Menerima keputusan bersama dengan lapang dada dan berkontribusi penuh menyukseskan rencana yang disepakati',
        'B. Tetap mengerjakan bagian Anda sesuai tugas tetapi hanya sebatas kewajiban minimal',
        'C. Meminta catatan keberatan tertulis untuk membuktikan Anda tidak bertanggung jawab jika gagal',
        'D. Mengajukan ulang usulan Anda di luar rapat kepada pimpinan tanpa sepengetahuan tim',
        'E. Menarik diri dari tim karena merasa ide Anda tidak dihargai',
      ],
      answerLabel: 'A (Skor 5) · B (Skor 4) · C (Skor 3) · D (Skor 2) · E (Skor 1)',
      explanation:
        'A (Skor 5) mencerminkan kedewasaan berorganisasi dan komitmen tim. B (Skor 4) patuh namun setengah hati. C (Skor 3) defensif. D (Skor 2) merusak kepercayaan tim. E (Skor 1) tidak kooperatif.',
    },
    referenceSource: 'Core Values ASN BerAKHLAK (Harmonis & Kolaboratif)',
  },
  {
    id: 'tkp-adaptasi',
    category: 'TKP',
    group: 'Transformasi Digital',
    title: 'Kemampuan Beradaptasi dengan Perubahan',
    estimatedMinutes: 10,
    summary:
      'Mengukur fleksibilitas mental, ketangguhan saat terjadi mutasi, perubahan kebijakan mendadak, maupun pembaruan target kerja.',
    objectives: [
      'Menyesuaikan diri secara cepat pada aturan baru, pimpinan baru, atau lokasi tugas baru.',
      'Tetap produktif ketika metode kerja berubah.',
    ],
    concepts: [
      'Perubahan regulasi dan rotasi tugas adalah hal lumrah dalam birokrasi modern.',
      'Pegawai adaptif tidak terjebak nostalgia cara lama, melainkan mencari cara agar standar kinerja tetap terjaga di situasi baru.',
    ],
    keyPoints: [
      'Skor 5: Segera mempelajari situasi baru, menyusun penyesuaian kerja, dan mengajak tim tetap optimis.',
      'Skor 1–2: Mengeluh berkepanjangan, menolak aturan baru, atau menurunkan kinerja.',
    ],
    examples: [
      'Saat aturan pelaporan diubah mendadak di pertengahan triwulan, segera memetakan format baru dan mengonversinya tanpa mengeluh.',
    ],
    sampleQuestion: {
      question:
        'Pimpinan baru menerapkan jam rapat koordinasi pagi serta format ringkasan kerja harian yang berbeda dari kebiasaan sebelumnya. Respons Anda adalah...',
      options: [
        'A. Menyesuaikan rutinitas pribadi agar hadir tepat waktu dan segera mempelajari format ringkasan baru tersebut',
        'B. Mengikuti aturan baru selama masa percobaan sambil berharap format lama dikembalikan',
        'C. Mengikuti rapat pagi namun tetap memakai format laporan lama karena lebih rinci',
        'D. Mengeluhkan kebijakan baru tersebut bersama rekan sejawat sebelum rapat dimulai',
        'E. Mengusulkan pengecualian khusus bagi Anda dengan alasan tugas lapangan',
      ],
      answerLabel: 'A (Skor 5) · B (Skor 4) · C (Skor 3) · E (Skor 2) · D (Skor 1)',
      explanation:
        'A (Skor 5) sigap beradaptasi secara positif. B (Skor 4) mau mengikuti meski masih ragu. C (Skor 3) tidak konsisten mengikuti standar baru. E (Skor 2) meminta perlakuan khusus tanpa dasar kuat. D (Skor 1) membangun iklim kerja negatif.',
    },
    referenceSource: 'Core Values ASN BerAKHLAK (Adaptif)',
  },
  {
    id: 'tkp-pengambilan-keputusan',
    category: 'TKP',
    group: 'Integritas & Kepemimpinan',
    title: 'Pengambilan Keputusan Efektif',
    estimatedMinutes: 11,
    summary:
      'Mengukur ketepatan memilih solusi berbasis data, pertimbangan risiko, prioritas urgensi, dan kepatuhan regulasi dalam situasi genting.',
    objectives: [
      'Membedakan masalah mendesak-penting dari hal rutin saat mengambil keputusan cepat.',
      'Mengambil keputusan objektif yang mempertimbangkan dampak luas bagi organisasi dan warga.',
    ],
    concepts: [
      'Keputusan yang baik bertumpu pada fakta terverifikasi, bukan asumsi atau tekanan emosional.',
      'Jika keputusan berada di luar kewenangan pribadi, tindakan tepat adalah menyiapkan opsi solusi terukur lalu berkonsultasi cepat kepada atasan.',
    ],
    keyPoints: [
      'Skor 5: Memetakan fakta secara cepat, menilai risiko, mengambil keputusan taktis sesuai wewenang, dan bertanggung jawab.',
      'Skor 1–2: Gegabah tanpa cek fakta, menunda keputusan darurat hingga terlambat, atau menghindari tanggung jawab.',
    ],
    examples: [
      'Saat listrik gedung padam ketika antrean cetak dokumen menumpuk, segera mengaktifkan jalur layanan manual darurat atau memindahkan antrean ke perangkat cadangan sambil menginformasikan perkiraan waktu tunggu.',
    ],
    sampleQuestion: {
      question:
        'Satu jam sebelum acara layanan publik dimulai, narasumber utama mengabarkan berhalangan hadir karena kondisi darurat. Anda adalah ketua panitia. Keputusan paling tepat adalah...',
      options: [
        'A. Segera menghubungi narasumber cadangan yang kompeten di bidang sama sekaligus menyiapkan materi inti agar acara tetap berjalan berkualitas',
        'B. Meminta pimpinan memutuskan pembatalan atau penundaan acara tanpa menyiapkan alternatif',
        'C. Memulai acara sesuai jadwal dengan memperpanjang sesi sambutan sambil berharap narasumber datang',
        'D. Membatalkan acara secara sepihak dan meminta peserta pulang',
        'E. Menyalahkan sekretariat panitia karena tidak memastikan ulang sejak kemarin',
      ],
      answerLabel: 'A (Skor 5) · B (Skor 4) · C (Skor 3) · D (Skor 2) · E (Skor 1)',
      explanation:
        'A (Skor 5) menunjukkan pengambilan keputusan cepat, berbasis solusi, dan menjaga layanan kepada peserta. B (Skor 4) berkoordinasi namun tanpa opsi solusi awal. C (Skor 3) tidak pasti. D (Skor 2) merugikan peserta tanpa ikhtiar. E (Skor 1) fokus menyalahkan.',
    },
    referenceSource: 'Kompetensi Manajerial ASN: Pengambilan Keputusan',
  },
  {
    id: 'tkp-pengendalian-diri',
    category: 'TKP',
    group: 'Integritas & Kepemimpinan',
    title: 'Pengendalian Diri dan Kecerdasan Emosi',
    estimatedMinutes: 10,
    summary:
      'Mengukur ketenangan emosi, kesabaran menghadapi keluhan keras, serta ketahanan kerja di bawah tekanan tinggi.',
    objectives: [
      'Merespons kemarahan pengguna layanan atau kritik tajam dengan sikap tenang dan empatik.',
      'Mengelola stres kerja agar tidak berdampak pada kualitas layanan maupun hubungan antarkaryawan.',
    ],
    concepts: [
      'Pengendalian diri bukan berarti pasif, melainkan mengarahkan energi emosional menjadi komunikasi yang tenang, jernih, dan terukur.',
      'Saat berhadapan dengan pemohon yang emosional, dengarkan keluhannya terlebih dahulu tanpa memotong pembicaraan, lalu jelaskan solusi secara tenang.',
    ],
    keyPoints: [
      'Skor 5: Tetap tenang, mendengarkan aktif, meredakan ketegangan, dan memfokuskan pembicaraan pada solusi.',
      'Skor 1–2: Membalas nada tinggi, tersinggung secara pribadi, atau meninggalkan meja layanan karena marah.',
    ],
    examples: [
      'Mempersilakan warga yang marah duduk di ruang konsultasi agar suara lebih tenang dan masalahnya dapat diverifikasi bersama.',
    ],
    sampleQuestion: {
      question:
        'Seorang pemohon memarahi Anda dengan nada tinggi di depan umum karena mengira berkasnya sengaja diperlambat, padahal antrean memang padat. Sikap Anda adalah...',
      options: [
        'A. Tetap tenang, mendengarkan keluhannya dengan empati, meminta maaf atas ketidaknyamanan antrean, dan menjelaskan posisi antrean serta perkiraan waktu penyelesaian',
        'B. Meminta petugas keamanan langsung membawa pemohon keluar dari ruangan',
        'C. Membalas dengan nada tegas dan keras agar pengunjung lain tahu Anda tidak bersalah',
        'D. Diam menunduk tanpa menjawab hingga pemohon pergi sendiri',
        'E. Menutup loket sementara untuk menenangkan diri di ruang belakang',
      ],
      answerLabel: 'A (Skor 5) · B (Skor 4) · E (Skor 3) · D (Skor 2) · C (Skor 1)',
      explanation:
        'A (Skor 5) menunjukkan pengendalian emosi matang, komunikasi de-eskalasi, dan kejelasan informasi. B (Skor 4) mengamankan situasi tetapi kurang persuasif bila masalah masih bisa diselesaikan secara lisan. E (Skor 3) menghentikan layanan bagi warga lain. D (Skor 2) terkesan mengabaikan. C (Skor 1) memperkeruh konflik.',
    },
    referenceSource: 'Modul Kecerdasan Emosional & Pelayanan Prima ASN',
  },
];
