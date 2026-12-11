import type { StudyModule } from '../../types';

export const tkpMaterials: StudyModule[] = [
  {
    id: 'tkp-pelayanan-publik',
    category: 'TKP',
    subcategory: 'Pelayanan Publik',
    group: 'Layanan & Core Values',
    title: 'Pelayanan Publik',
    estimatedMinutes: 13,
    summary:
      'Mengukur kapasitas ASN menghadirkan layanan publik yang inklusif, akurat, responsif, transparan, dan solutif sesuai UU No. 25 Tahun 2009 serta prinsip Berorientasi Pelayanan (BerAKHLAK).',
    objectives: [
      'Membedakan respons bernilai 5 (solutif menyeluruh dalam koridor SOP + empatik) dari respons bernilai 4 (patuh SOP namun pasif/kaku).',
      'Menyelesaikan dilema layanan bagi kelompok rentan, lonjakan antrean, gangguan sistem, dan komplain warga tanpa diskriminasi.',
      'Menjaga kepastian standar layanan (biaya resmi, waktu penyelesaian, jalur pengaduan) dalam tekanan lapangan.',
    ],
    concepts: [
      'Dalam soal TKP HOTS CAT BKN terbaru, nyaris seluruh opsi tampak sopan dan sesuai aturan; pembeda utama Skor 5 dengan Skor 4 adalah inisiatif menyelesaikan kebutuhan warga hingga tuntas tanpa melanggar SOP maupun melempar tanggung jawab.',
      'Pelayanan prima bukan berarti meloloskan berkas cacat demi iba (Skor 1–2), melainkan mendampingi warga memenuhi syarat melalui jalur resmi atau alternatif yang sah (pengiriman digital resmi, loket prioritas, loket pengaduan terintegrasi).',
      'Asas keadilan dan aksesibilitas (Pasal 4 UU No. 25 Tahun 2009) menuntut perlakuan setara tanpa memandang kedekatan, status sosial, maupun kondisi fisik pemohon.',
    ],
    keyPoints: [
      'Skor 5: Empatik, aktif memberi alternatif solusi sah sesuai SOP, tuntas hingga pemohon terbantu.',
      'Skor 4: Sopan dan taat prosedur, tetapi hanya berhenti pada penolakan halus atau menyuruh kembali tanpa pendampingan.',
      'Skor 3: Membantu setengah hati atau melimpahkan ke petugas lain tanpa memastikan tindak lanjut.',
      'Skor 2: Kaku menutup komunikasi atau menyalahkan ketidaktelitian pemohon.',
      'Skor 1: Melanggar SOP (meloloskan berkas tidak sah), diskriminatif, atau menerima imbalan.',
    ],
    formulasOrStrategies: [
      'Rumus Skor 5 Layanan Publik = Empati Aktif + Solusi Alternatif Resmi + Tetap Patuh SOP.',
      'Waspadai jebakan "iba tapi melanggar aturan": meloloskan berkas kurang syarat tanpa verifikasi selalu bernilai rendah karena merusak akuntabilitas.',
      'Jika ada dua opsi sama-sama patuh SOP, pilih yang paling menghemat waktu warga dan mencegah masalah berulang di antrean.',
    ],
    examples: [
      'Pemohon disabilitas netra datang mengurus layanan kependudukan seorang diri -> Skor 5: mendampingi di loket prioritas, membacakan formulir secara akurat, dan membantu pengisian sesuai pernyataan pemohon tanpa pungutan.',
      'Sistem antrean daring error saat loket sudah penuh -> Skor 5: menginformasikan kondisi secara terbuka, mengaktifkan pencatatan antrean cadangan yang tertib, serta berkoordinasi dengan tim teknis agar warga tetap terlayani adil.',
    ],
    sampleQuestion: {
      question:
        'Lima menit sebelum loket tutup, seorang petani lansia dari desa terpencil datang mengurus perpanjangan izin usaha tani dengan satu lampiran fotokopi KTP yang tertinggal, padahal berkas lain sudah lengkap. Sebagai petugas loket, sikap paling tepat adalah...',
      options: [
        'A. Meminta pemohon pulang dan datang kembali besok pagi dengan berkas lengkap sejak awal agar antrean tetap tertib',
        'B. Memeriksa serta memvalidasi kelengkapan yang ada, menjelaskan kekurangannya secara ramah, lalu menawarkan opsi pengiriman salinan digital melalui kanal resmi kantor atau layanan prioritas besok pagi tanpa mengulang verifikasi awal',
        'C. Menerima berkas apa adanya tanpa fotokopi KTP dan langsung memprosesnya karena kasihan melihat usianya',
        'D. Menyarankan pemohon mencari tempat fotokopi terdekat sekarang juga meskipun loket akan segera ditutup petugas keamanan',
        'E. Menjelaskan bahwa sistem antrean sudah otomatis terkunci menjelang jam tutup sehingga pengajuan baru hanya bisa dilakukan keesokan harinya',
      ],
      answerLabel:
        'B (Skor 5) · A (Skor 4) · D (Skor 3) · E (Skor 2) · C (Skor 1)',
      tkpWeights: [4, 5, 1, 3, 2],
      explanation:
        'B (Skor 5) memadukan empati, kepastian verifikasi yang sudah dilakukan, dan solusi alternatif resmi sesuai SOP. A (Skor 4) sopan dan patuh aturan, tetapi kurang memberi kemudahan lanjutan. D (Skor 3) membiarkan warga terburu-buru tanpa kepastian layanan. E (Skor 2) kaku dan birokratis. C (Skor 1) melanggar integritas verifikasi administrasi.',
    },
    referenceSource:
      'UU No. 25 Tahun 2009 tentang Pelayanan Publik & PermenPANRB No. 321 Tahun 2024',
  },
  {
    id: 'tkp-jejaring-kerja',
    category: 'TKP',
    subcategory: 'Jejaring Kerja',
    group: 'Kolaborasi',
    title: 'Jejaring Kerja (Networking)',
    estimatedMinutes: 12,
    summary:
      'Mengukur kemampuan membangun, merawat, dan mengoptimalkan hubungan kerja profesional lintas unit, lintas instansi, maupun dengan pemangku kepentingan eksternal demi kinerja organisasi.',
    objectives: [
      'Menginisiasi koordinasi lintas sektor secara formal, transparan, dan berorientasi tujuan bersama.',
      'Memisahkan jejaring kerja profesional dari praktik titip-menitip, kolusi, atau konflik kepentingan.',
      'Mengatasi kebuntuan komunikasi antarinstansi melalui mekanisme kerja yang jelas dan terukur.',
    ],
    concepts: [
      'ASN modern tidak bekerja dalam silo (kotak-kotak unit); keberhasilan program publik hampir selalu bergantung pada sinkronisasi data dan peran lintas instansi.',
      'Jejaring kerja bernilai 5 bukan sekadar "ramah saat diajak rapat", melainkan proaktif memetakan pemangku kepentingan, membangun kanal komunikasi resmi, dan memastikan pertukaran informasi akuntabel.',
      'Relasi yang dibangun dengan melonggarkan aturan demi "teman dekat" di instansi lain bukan jejaring kerja, melainkan pelanggaran integritas.',
    ],
    keyPoints: [
      'Skor 5: Proaktif membuka komunikasi formal, menyepakati mekanisme kerja bersama, dan mengutamakan hasil organisasi.',
      'Skor 4: Kooperatif dan komunikatif saat dihubungi atau dilibatkan oleh mitra kerja.',
      'Skor 3: Menunggu disposisi atasan sebelum berkomunikasi lintas unit.',
      'Skor 2: Bersikap pasif atau menyalahkan lambatnya respons unit lain.',
      'Skor 1: Bekerja eksklusif (ego sektoral) atau menyalahgunakan relasi demi keuntungan pribadi/kelompok.',
    ],
    formulasOrStrategies: [
      'Rumus Skor 5 Jejaring Kerja = Inisiatif Koordinasi Lintas Unit + Kanal Resmi + Berbasis Tata Kelola/Data.',
      'Bandingkan opsi yang meminta atasan mengambil alih vs opsi yang menyiapkan draf koordinasi lalu melapor/mengundang mitra: inisiatif staf yang tetap menghormati hierarki selalu menang atas sikap melempar beban ke pimpinan.',
      'Hindari opsi "jalan pintas informal" yang mengabaikan berita acara atau persetujuan pimpinan.',
    ],
    examples: [
      'Sinkronisasi data bansos antara Dinas Sosial dan Dukcapil terhambat format berbeda -> Skor 5: menghubungi narahubung resmi Dukcapil untuk menyepakati jadwal rekonsiliasi data rutin serta standar format bersama dengan persetujuan pimpinan.',
      'Mitra eksternal meminta percepatan layanan di luar antrean karena pernah membantu kegiatan kantor -> Skor 5: tetap menjaga hubungan baik secara profesional namun menjelaskan proses berjalan sesuai antrean resmi.',
    ],
    sampleQuestion: {
      question:
        'Program digitalisasi perizinan terpadu melambat karena dinas teknis terkait sering terlambat mengirim pembaruan data persyaratan ke unit layanan Anda. Agar sinergi membaik tanpa menimbulkan gesekan, tindakan Anda adalah...',
      options: [
        'A. Mengajukan nota dinas keluhan kepada pimpinan agar dinas teknis tersebut mendapat teguran administratif',
        'B. Menunggu kiriman data terbaru sambil tetap menayangkan informasi persyaratan versi bulan sebelumnya',
        'C. Menginisiasi pertemuan koordinasi teknis antar-narahubung kedua unit dengan izin pimpinan untuk menyepakati jadwal pemutakhiran rutin dan kanal berbagi data bersama',
        'D. Menghubungi kenalan di dinas teknis secara pribadi agar dokumen Anda didahulukan sebelum unit lain',
        'E. Mengirimkan surat permintaan data ulang setiap minggu secara formal tanpa berdialog langsung dengan petugas teknisnya',
      ],
      answerLabel:
        'C (Skor 5) · E (Skor 4) · A (Skor 3) · B (Skor 2) · D (Skor 1)',
      tkpWeights: [3, 2, 5, 1, 4],
      explanation:
        'C (Skor 5) proaktif membangun sistem jejaring kerja kolaboratif, solutif, dan tetap berada dalam koridor otoritas resmi. E (Skor 4) tertib administrasi tetapi kurang membangun komunikasi dua arah yang efektif. A (Skor 3) cenderung eskalatif sebelum berdialog. B (Skor 2) pasif dan berisiko menyajikan data kedaluwarsa. D (Skor 1) mengandalkan jalur pribadi yang tidak akuntabel.',
    },
    referenceSource:
      'PermenPANRB No. 38 Tahun 2017 tentang Standar Kompetensi Jabatan ASN (Kerja Sama & Jejaring)',
  },
  {
    id: 'tkp-sosial-budaya',
    category: 'TKP',
    subcategory: 'Sosial Budaya',
    group: 'Kebinekaan & Sosial',
    title: 'Sosial Budaya',
    estimatedMinutes: 12,
    summary:
      'Mengukur kepekaan, toleransi, sikap inklusif, serta kemampuan beradaptasi dan bekerja efektif di tengah masyarakat Indonesia yang majemuk secara suku, agama, bahasa, adat, dan kondisi sosial.',
    objectives: [
      'Menunjukkan peran ASN sebagai perekat dan pemersatu bangsa di seluruh wilayah NKRI.',
      'Menyelaraskan komunikasi program pemerintah dengan kearifan lokal tanpa mengorbankan aturan hukum nasional.',
      'Merespons gesekan bernuansa stereotip atau perbedaan kebiasaan secara adil, tenang, dan konstruktif.',
    ],
    concepts: [
      'Kompetensi Sosial Kultural (PermenPANRB) menuntut ASN aktif mempromosikan sikap toleransi, keterbukaan, dan empati terhadap keragaman.',
      'Menghargai budaya lokal berarti mencari titik temu antara nilai setempat dan tujuan pelayanan publik—bukan membiarkan pelanggaran hukum dengan alasan adat, dan bukan pula memaksakan gaya komunikasi tunggal.',
      'Dalam soal HOTS, Skor 5 memperlihatkan jembatan dialog aktif lintas latar belakang, sedangkan Skor 4 sering hanya "diam menghormati" tanpa bertindak menyatukan.',
    ],
    keyPoints: [
      'Skor 5: Aktif membangun dialog lintas budaya, menyesuaikan bahasa komunikasi agar inklusif, dan tetap netral.',
      'Skor 4: Menghormati perbedaan secara sopan namun kurang berinisiatif menjembatani kesalahpahaman.',
      'Skor 3: Menyerahkan seluruh interaksi warga kepada rekan putra daerah tanpa ikut belajar.',
      'Skor 2: Bersikap kaku menggunakan pendekatan seragam tanpa peduli konteks sosial warga.',
      'Skor 1: Merendahkan adat setempat, bersikap diskriminatif, atau memicu sentimen SARA.',
    ],
    formulasOrStrategies: [
      'Rumus Skor 5 Sosial Budaya = Respek Kearifan Lokal + Komunikasi Inklusif + Menjaga Persatuan & Hukum Nasional.',
      'Jika Anda ditempatkan di daerah baru, opsi terbaik adalah mempelajari adat/bahasa dasar setempat dan bermitra dengan tokoh masyarakat secara setara.',
      'Jika ada perbedaan kebiasaan di kantor (jam ibadah, perayaan hari besar, aksen daerah), pilih opsi yang memfasilitasi keadilan bersama.',
    ],
    examples: [
      'Warga desa adat enggan mengikuti pemeriksaan kesehatan karena merasa canggung dengan bahasa medis -> Skor 5: menggandeng tokoh adat dan kader lokal untuk menerjemahkan edukasi dengan istilah sederhana yang menghormati tata krama setempat.',
      'Rekan satu tim berbeda agama kesulitan mengatur jadwal rapat saat hari raya keagamaannya -> Skor 5: mengusulkan penyesuaian jadwal rapat atau opsi kehadiran fleksibel secara adil agar semua tetap terakomodasi.',
    ],
    sampleQuestion: {
      question:
        'Anda ditugaskan memimpin program penyuluhan sanitasi di wilayah yang masyarakatnya memegang kuat musyawarah adat dan sebagian warga lanjut usia hanya fasih berbahasa daerah. Langkah paling efektif adalah...',
      options: [
        'A. Berkoordinasi dengan tokoh adat serta perangkat desa setempat untuk menyelaraskan waktu penyuluhan dan menyiapkan pendamping penerjemah bahasa daerah agar pesan mudah diterima',
        'B. Melaksanakan penyuluhan sesuai jadwal dan materi standar pusat dengan bahasa Indonesia baku agar tertib administrasi',
        'C. Menyerahkan seluruh penyampaian materi di lapangan kepada staf putra daerah sementara Anda memantau dari posko',
        'D. Menunda kegiatan penyuluhan selama beberapa bulan sampai Anda benar-benar menguasai bahasa daerah setempat secara lancar',
        'E. Meminta kepala desa mewajibkan warga muda saja yang hadir agar penyuluhan lebih cepat dipahami dalam bahasa Indonesia',
      ],
      answerLabel:
        'A (Skor 5) · B (Skor 4) · C (Skor 3) · D (Skor 2) · E (Skor 1)',
      tkpWeights: [5, 4, 3, 2, 1],
      explanation:
        'A (Skor 5) menunjukkan kepekaan sosial budaya, penghargaan terhadap musyawarah lokal, dan solusi komunikasi inklusif bagi lansia. B (Skor 4) tertib aturan tetapi kurang menjangkau warga lansia. C (Skor 3) melepas peran kepemimpinan aktif. D (Skor 2) menunda layanan kesehatan masyarakat. E (Skor 1) bersikap eksklusif terhadap kelompok lansia.',
    },
    referenceSource:
      'Kompetensi Sosial Kultural ASN (Perekat Bangsa) & UU No. 20 Tahun 2023 tentang ASN',
  },
  {
    id: 'tkp-tik',
    category: 'TKP',
    subcategory: 'Teknologi Informasi dan Komunikasi',
    group: 'Transformasi Digital',
    title: 'Teknologi Informasi dan Komunikasi (TIK)',
    estimatedMinutes: 12,
    summary:
      'Mengukur kesiapan memanfaatkan teknologi digital secara efektif, produktif, etis, dan aman dalam penyelenggaraan Sistem Pemerintahan Berbasis Elektronik (SPBE).',
    objectives: [
      'Menunjukkan kemampuan belajar mandiri serta kolaboratif saat sistem aplikasi kerja mengalami pembaruan.',
      'Menerapkan prinsip keamanan siber, perlindungan data pribadi (UU PDP), dan kredensial akun dinas.',
      'Memilih pemanfaatan teknologi yang meningkatkan kecepatan layanan tanpa mengesampingkan keamanan informasi.',
    ],
    concepts: [
      'Transformasi digital ASN menuntut dua hal seimbang: adopsi teknologi yang lincah dan disiplin keamanan informasi.',
      'Berbagi kata sandi, memakai jaringan publik tanpa pengamanan untuk data rahasia warga, atau mengunggah dokumen dinas ke aplikasi pihak ketiga yang tidak terotorisasi merupakan pelanggaran fatal (Skor 1) meskipun niatnya mempercepat kerja.',
      'Skor 5 selalu memadukan kemauan belajar sistem baru, membantu rekan yang kesulitan secara aman, dan eskalasi bug ke tim TI resmi.',
    ],
    keyPoints: [
      'Skor 5: Cepat menguasai fitur baru, membuat panduan/berbagi ilmu ke tim, serta menjaga ketat kerahasiaan akun & data.',
      'Skor 4: Mengikuti pembaruan sistem digital untuk pekerjaan sendiri secara tertib namun pasif membantu tim.',
      'Skor 3: Mengandalkan staf TI untuk tugas operasional harian yang semestinya dikerjakan pengguna.',
      'Skor 2: Bersikeras mempertahankan alur manual/kertas saat sistem digital sudah resmi berlaku.',
      'Skor 1: Meminjamkan akun/OTP, mengabaikan kebocoran data pribadi, atau memakai alat tidak resmi untuk data sensitif.',
    ],
    formulasOrStrategies: [
      'Rumus Skor 5 TIK = Adaptif Aplikasi Baru + Berdayakan Rekan (Tanpa Berbagi Akun) + Patuh Keamanan Data.',
      'Waspadai jebakan "demi cepat, pinjamkan akun kepada rekan senior" — ini selalu Skor 1 karena melanggar audit trail dan keamanan siber.',
      'Jika aplikasi error massal, jangan memalsukan data di luar sistem; laporkan tiket gangguan ke tim TI sambil menyiapkan pencatatan darurat sesuai SOP.',
    ],
    examples: [
      'Tautan mencurigakan mengatasnamakan pembaruan portal kepegawaian masuk ke email dinas -> Skor 5: tidak mengeklik tautan maupun mengisi kredensial, lalu memverifikasi dan melaporkannya ke tim keamanan informasi instansi.',
      'Penerapan tanda tangan elektronik (TTE) membuat pegawai senior ragu -> Skor 5: menyusun panduan langkah demi langkah yang ringkas dan mendampingi simulasi menggunakan akun masing-masing.',
    ],
    sampleQuestion: {
      question:
        'Instansi mewajibkan penggunaan aplikasi persuratan berbasis Tanda Tangan Elektronik (TTE), namun seorang rekan senior kesulitan dan meminta Anda masuk menggunakan akun pribadinya agar surat dinas hari ini cepat terkirim. Sikap Anda adalah...',
      options: [
        'A. Membantu mengirimkan surat memakai akun milik Anda sendiri sementara waktu agar tenggat layanan tetap tercapai',
        'B. Menolak menggunakan akunnya secara langsung karena alasan keamanan, lalu mendampinginya langkah demi langkah mengirim surat memakai akunnya sendiri serta membuatkan panduan ringkas',
        'C. Memintanya menunggu jadwal pelatihan ulang dari bagian kepegawaian minggu depan agar lebih aman',
        'D. Menolak dengan tegas karena aturan keamanan melarang berbagi akun dan menyarankannya meminta bantuan staf TI',
        'E. Mencetak surat tersebut secara manual lalu meminta tanda tangan basah seperti prosedur lama demi mengejar waktu',
      ],
      answerLabel:
        'B (Skor 5) · D (Skor 4) · C (Skor 3) · A (Skor 2) · E (Skor 1)',
      tkpWeights: [2, 5, 3, 4, 1],
      explanation:
        'B (Skor 5) menjaga kepatuhan keamanan siber dan akuntabilitas TTE sekaligus membangun kapabilitas rekan secara nyata. D (Skor 4) patuh aturan keamanan namun kurang memberikan pendampingan langsung. C (Skor 3) menunda penyelesaian surat dinas hari ini. A (Skor 2) mengaburkan kewenangan pengirim dokumen. E (Skor 1) mundur dari kebijakan digitalisasi.',
    },
    referenceSource:
      'Perpres No. 95 Tahun 2018 tentang SPBE & UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi',
  },
  {
    id: 'tkp-profesionalisme',
    category: 'TKP',
    subcategory: 'Profesionalisme',
    group: 'Layanan & Core Values',
    title: 'Profesionalisme Kerja',
    estimatedMinutes: 12,
    summary:
      'Mengukur akuntabilitas, komitmen mutu, ketuntasan kerja, manajemen prioritas, serta ketegasan menjaga batas antara kewajiban dinas dan urusan pribadi.',
    objectives: [
      'Menyelesaikan amanah kerja tepat waktu dan teliti meskipun menghadapi gangguan atau tekanan tenggat.',
      'Mengakui kekeliruan teknis secara objektif dan segera melakukan koreksi terukur.',
      'Menjaga netralitas serta objektivitas profesional saat bekerja dengan kenalan atau keluarga.',
    ],
    concepts: [
      'Profesionalisme dalam kerangka Kompeten dan Akuntabel (BerAKHLAK) tidak hanya berarti bekerja keras, melainkan bekerja tepat sasaran, teliti, dan dapat dipertanggungjawabkan.',
      'Pada soal TKP HOTS, penguji kerap memadukan dilema waktu (tenggat rapat vs urusan keluarga/tamu pribadi) atau penemuan kesalahan pada dokumen yang hampir terbit.',
      'Skor 5 tidak menunda perbaikan kesalahan, tidak melimpahkan beban pribadi ke rekan, dan tetap santun saat menetapkan batas waktu.',
    ],
    keyPoints: [
      'Skor 5: Menjaga kualitas dan tenggat kerja, segera mengoreksi kekeliruan secara transparan, serta memisahkan urusan pribadi.',
      'Skor 4: Menyelesaikan pekerjaan tepat waktu tetapi kurang proaktif memperbaiki potensi risiko atau sekadar mengikuti instruksi minimal.',
      'Skor 3: Menunda pekerjaan karena gangguan non-dinas namun berniat menggantinya di luar jam kerja.',
      'Skor 2: Mengalihkan tugas pribadi kepada rekan kerja tanpa alasan mendesak.',
      'Skor 1: Membiarkan kesalahan data lolos, bersikap kasar, atau mencampuradukkan kepentingan pribadi dengan keputusan dinas.',
    ],
    formulasOrStrategies: [
      'Rumus Skor 5 Profesionalisme = Fokus Mutu + Tuntas Sesuai Tenggat + Transparan saat Koreksi + Santun Menjaga Batas.',
      'Bila menemukan kesalahan angka pada laporan yang sudah dicetak/dikirim, segera perbaiki, tarik/revisi versi resmi, dan beri tahu pimpinan—jangan diam berharap tidak terbaca.',
      'Saat urusan pribadi mendadak muncul bersamaan dengan tenggat kritis, atur komunikasi jelas dan tawarkan solusi agar tugas dinas tidak terbengkalai.',
    ],
    examples: [
      'Dua jam sebelum paparan pimpinan, ditemukan ketidaksesuaian angka pada lampiran -> Skor 5: langsung mengaudit sumber data, memperbaiki tabel paparan, lalu menginformasikan revisi tersebut sebelum rapat dimulai.',
      'Kerabat meminta dibuatkan surat rekomendasi di jam sibuk loket -> Skor 5: menyapa santun dan memintanya mengikuti alur serta jadwal layanan resmi setelah tugas mendesak selesai.',
    ],
    sampleQuestion: {
      question:
        'Sesaat setelah Anda mengunggah laporan realisasi anggaran triwulanan ke portal pimpinan, Anda menyadari terdapat selisih pencatatan pada satu pos kegiatan akibat kekeliruan penyalinan rumus. Langkah paling profesional adalah...',
      options: [
        'A. Segera memverifikasi angka yang benar, mengunggah perbaikan laporan beserta catatan koreksi resmi, dan melaporkannya kepada atasan langsung',
        'B. Menunggu apakah tim pemeriksa atau atasan menemukan selisih tersebut lalu menyiapkan revisi hanya jika diminta',
        'C. Memperbaiki file di komputer pribadi dan menyertakan penjelasannya secara lisan pada rapat evaluasi bulan depan',
        'D. Meminta staf junior menanggung penjelasannya karena penyalinan data awal dilakukan dari rekap miliknya',
        'E. Menghapus sementara laporan di portal tanpa memberi tahu atasan lalu mengunggah ulang diam-diam keesokan harinya',
      ],
      answerLabel:
        'A (Skor 5) · C (Skor 4) · E (Skor 3) · B (Skor 2) · D (Skor 1)',
      tkpWeights: [5, 2, 4, 1, 3],
      explanation:
        'A (Skor 5) menunjukkan akuntabilitas, kecepatan koreksi, dan transparansi profesional. C (Skor 4) berniat memperbaiki tetapi menunda koreksi resmi sehingga data keliru sempat beredar. E (Skor 3) memperbaiki namun tidak transparan dalam pelaporan berjenjang. B (Skor 2) pasif membiarkan risiko kesalahan. D (Skor 1) melempar tanggung jawab.',
    },
    referenceSource:
      'UU No. 20 Tahun 2023 tentang ASN & Panduan Nilai BerAKHLAK (Kompeten & Akuntabel)',
  },
  {
    id: 'tkp-anti-radikalisme',
    category: 'TKP',
    subcategory: 'Anti-Radikalisme',
    group: 'Kebinekaan & Sosial',
    title: 'Anti-Radikalisme',
    estimatedMinutes: 13,
    summary:
      'Menilai keteguhan wawasan kebangsaan ASN dalam mendeteksi dini, menolak, serta menangani paham intoleransi, ekstremisme kekerasan, dan penyebaran kebencian yang bertentangan dengan Pancasila dan UUD 1945.',
    objectives: [
      'Menolak ajakan, doktrin, maupun konten digital bernuansa radikalisme dan anti-NKRI secara tegas namun beradab.',
      'Menerapkan prinsip tabayyun/verifikasi fakta sebelum merespons isu provokatif di lingkungan kerja.',
      'Menggunakan jalur pembinaan internal dan mekanisme pelaporan resmi tanpa main hakim sendiri.',
    ],
    concepts: [
      'Anti-radikalisme merupakan bagian penting penyaringan ASN (PermenPANRB 321/2024). ASN wajib setia dan taat pada Pancasila, UUD 1945, NKRI, dan pemerintahan yang sah.',
      'Opsi Skor 5 selalu menyeimbangkan tiga hal: ketegasan menolak paham radikal/intoleran, komunikasi damai/edukatif tanpa ujaran kebencian balasan, dan pelaporan melalui saluran resmi bila ada indikasi terstruktur atau ancaman nyata.',
      'Sikap diam total (permisif) atau keluar grup tanpa menegur umumnya bernilai Skor 3–4 karena membiarkan narasi berbahaya terus berkembang, sedangkan main hakim sendiri atau ikut meneruskan pesan provokatif bernilai Skor 1–2.',
    ],
    keyPoints: [
      'Skor 5: Tegas menolak paham ekstrem/intoleran, mengedepankan klarifikasi faktual dan dialog santun, serta melapor lewat mekanisme resmi bila berpotensi mengancam.',
      'Skor 4: Menolak secara pribadi atau mengingatkan singkat tanpa eskalasi saat indikasi masih ringan, atau menjauhi ajakan tanpa berdebat.',
      'Skor 3: Memilih diam agar suasana tidak memanas meskipun melihat penyebaran hoaks/intoleransi.',
      'Skor 2: Membalas provokasi dengan caci maki atau menuduh tanpa verifikasi.',
      'Skor 1: Mendukung, membenarkan, atau ikut menyebarkan materi yang mendiskreditkan kelompok tertentu dan merongrong ideologi negara.',
    ],
    formulasOrStrategies: [
      'Rumus Skor 5 Anti-Radikalisme = Tolak Tegas & Santun + Verifikasi Fakta + Jaga Persatuan + Lapor Jalur Resmi Jika Terindikasi Serius.',
      'Jangan terkecoh oleh opsi "diam saja demi menjaga harmoni" bila kasusnya jelas menyebarkan kebencian atau menolak Pancasila.',
      'Hindari juga opsi "melabrak/mempermalukan di muka umum atau mengucilkan keluarga pelaku"; penanganan harus proporsional, manusiawi, dan taat hukum.',
    ],
    examples: [
      'Rekan kerja baru mengajak mengikuti kajian tertutup yang mengajarkan bahwa pegawai negeri haram mematuhi hukum positif negara -> Skor 5: menolak tegas dengan tenang, menegaskan sumpah setia ASN pada Pancasila/UUD 1945, serta menyampaikan indikasi tersebut kepada pejabat pembina/atasan secara objektif.',
      'Beredar video suntingan bernuansa provokasi SARA di grup alumni kantor -> Skor 5: memeriksa fakta melalui kanal resmi anti-hoaks, meluruskan dengan bahasa sejuk agar tidak diteruskan, dan mengingatkan etika bermedia digital.',
    ],
    sampleQuestion: {
      question:
        'Dalam beberapa minggu terakhir, seorang rekan satu bidang kerap membagikan tautan artikel yang meragukan legitimasi konstitusi negara dan mengajak pegawai muda memboikot upacara bendera bulanan dengan alasan ideologis. Tindakan paling tepat adalah...',
      options: [
        'A. Mengingatkannya secara pribadi dan santun tentang ikrar netralitas serta kewajiban ASN terhadap Pancasila dan UUD 1945, sekaligus melaporkan gejala penyebaran paham tersebut kepada atasan/pejabat pembina kepegawaian disertai bukti objektif',
        'B. Membiarkan saja pilihan pribadinya selama ia tetap menyelesaikan target pekerjaan rutin di kantor',
        'C. Menegurnya dengan nada keras di tengah ruang kerja agar rekan lain melihat ketegasan Anda menolak paham tersebut',
        'D. Menghindari segala bentuk komunikasi dengannya dan mengajak rekan lain mengucilkannya dari kegiatan kantor',
        'E. Menolak ajakannya secara halus dan tetap mengikuti upacara seperti biasa tanpa membicarakan hal tersebut kepada siapa pun',
      ],
      answerLabel:
        'A (Skor 5) · E (Skor 4) · B (Skor 3) · C (Skor 2) · D (Skor 1)',
      tkpWeights: [5, 3, 2, 1, 4],
      explanation:
        'A (Skor 5) memadukan pendekatan persuasif-santun, komitmen ideologi ASN, dan mekanisme pembinaan resmi berbasis bukti. E (Skor 4) menjaga integritas pribadi tetapi membiarkan ajakan boikot terus menyasar pegawai lain. B (Skor 3) permisif terhadap pelanggaran kewajiban ASN. C (Skor 2) memicu kegaduhan terbuka. D (Skor 1) mengucilkan secara emosional tanpa solusi pembinaan.',
    },
    referenceSource:
      'SKB 11 Menteri/Lembaga tentang Penanganan Radikalisme ASN & PermenPANRB No. 321 Tahun 2024',
  },
  {
    id: 'tkp-integritas',
    category: 'TKP',
    subcategory: 'Integritas',
    group: 'Layanan & Core Values',
    title: 'Integritas dan Kejujuran Kerja',
    estimatedMinutes: 12,
    summary:
      'Mengukur keteguhan memegang nilai moral, kejujuran pelaporan keuangan/kinerja, penolakan suap maupun gratifikasi, serta konsistensi antara ucapan dan tindakan tanpa pengawasan.',
    objectives: [
      'Menolak segala bentuk suap, uang terima kasih, mark-up kuitansi, dan penyalahgunaan aset dinas.',
      'Menjaga keberanian bersikap jujur meski menghadapi tekanan atasan, rekan sejawat, atau relasi sosial.',
      'Menerapkan prosedur pelaporan gratifikasi (UPG/KPK) secara tepat saat pemberian tidak dapat ditolak langsung.',
    ],
    concepts: [
      'Integritas berarti jujur meski tidak ada yang mengawasi dan berani berkata tidak meskipun menguntungkan secara finansial.',
      'Dalam praktik TKP modern, jebakan sering hadir dalam bentuk "gratifikasi halus": bingkisan hari raya dari vendor, sisa uang perjalanan dinas yang dihabiskan demi memenuhi pagu, atau absen titip rekan saat macet.',
      'Jika bingkisan/transfer sudah terlanjur dikirim tanpa sepengetahuan Anda, langkah Skor 5 bukan menyimpannya diam-diam atau membagikannya ke staf, melainkan mengembalikan atau melaporkannya kepada Unit Pengendalian Gratifikasi (UPG)/KPK.',
    ],
    keyPoints: [
      'Skor 5: Menolak tegas dengan santun, melaporkan sesuai mekanisme UPG/atasan berwenang, dan menjaga keadilan aturan.',
      'Skor 4: Menolak untuk diri sendiri namun kurang menegaskan aturan atau menunda pencatatan resmi.',
      'Skor 3: Mengalihkan pemberian ke kegiatan sosial kantor atau diam tanpa memberi edukasi aturan.',
      'Skor 2: Menerima karena sungkan lalu berniat membalas di lain waktu.',
      'Skor 1: Menerima suap/gratifikasi, memanipulasi bukti pertanggungjawaban, atau menutupi kecurangan.',
    ],
    formulasOrStrategies: [
      'Rumus Skor 5 Integritas = Tolak Santun + Lapor/Kembalikan ke Kas Negara/UPG + Jangan Kompromi meski "Sekali Saja".',
      'Waspadai opsi "uangnya dimasukkan ke kotak amal kantor" — secara regulasi antikorupsi, pengalihan sendiri atas pemberian terkait jabatan tetap berisiko gratifikasi.',
      'Untuk perjalanan dinas, pertanggungjawaban riil (at cost) mengharuskan pengembalian sisa dana ke kas negara.',
    ],
    examples: [
      'Rekanan pengadaan mengirim parsel ke rumah melalui kurir tanpa konfirmasi -> Skor 5: mendokumentasikan bukti pengiriman, tidak mengonsumsi/memakai barang tersebut, dan segera melaporkannya ke Unit Pengendalian Gratifikasi instansi.',
      'Rekan meminta Anda melakukan pemindaian wajah/presensi untuknya karena ban motornya bocor -> Skor 5: menolak titip presensi dan menyarankan rekan melapor langsung ke atasan/kepegawaian sesuai prosedur izin terlambat.',
    ],
    sampleQuestion: {
      question:
        'Setelah proyek pengadaan perangkat kantor selesai diaudit dan berjalan lancar, vendor pemenang mengirimkan parsel bernilai tinggi langsung ke rumah Anda melalui kurir saat Anda masih di kantor. Tindakan paling berintegritas adalah...',
      options: [
        'A. Mendokumentasikan paket tersebut, menjaga keutuhannya, lalu melaporkannya ke Unit Pengendalian Gratifikasi (UPG) instansi atau KPK sesuai tenggat aturan untuk penetapan statusnya',
        'B. Menyimpannya terlebih dahulu di rumah dan baru melapor jika pihak vendor meminta bantuan proyek berikutnya',
        'C. Mengirimkannya ke kantor esok hari lalu membagikannya kepada petugas keamanan dan petugas kebersihan agar tidak masuk rumah pribadi',
        'D. Menghubungi pihak vendor secara lisan untuk mengucapkan terima kasih sambil mengingatkan agar tidak mengirim lagi di masa depan',
        'E. Menjual parsel tersebut dan menyetorkan seluruh hasilnya ke kas kegiatan sosial pegawai',
      ],
      answerLabel:
        'A (Skor 5) · D (Skor 4) · C (Skor 3) · E (Skor 2) · B (Skor 1)',
      tkpWeights: [5, 1, 3, 4, 2],
      explanation:
        'A (Skor 5) mengikuti prosedur resmi pengendalian gratifikasi ketika pemberian tidak dapat ditolak langsung di tempat. D (Skor 4) memberi peringatan lisan tetapi tidak mengembalikan atau melaporkannya secara resmi. C (Skor 3) tetap menguasai/menyalurkan barang terkait jabatan secara pribadi. E (Skor 2) mengalihkan aset tanpa dasar kewenangan. B (Skor 1) membuka celah konflik kepentingan.',
    },
    referenceSource:
      'UU Tipikor, Panduan Pengendalian Gratifikasi KPK & Nilai Akuntabel BerAKHLAK',
  },
  {
    id: 'tkp-orientasi-pelayanan',
    category: 'TKP',
    subcategory: 'Orientasi Pelayanan',
    group: 'Layanan & Core Values',
    title: 'Orientasi pada Pelayanan dan Kualitas Hasil',
    estimatedMinutes: 12,
    summary:
      'Mengukur dorongan berkelanjutan untuk melampaui standar minimal, memperbaiki akar masalah keluhan pengguna, serta menjamin akurasi dan kualitas keluaran kerja.',
    objectives: [
      'Menjadikan kritik dan keluhan publik sebagai bahan perbaikan sistemik, bukan ancaman pribadi.',
      'Menerapkan kendali mutu (quality check) mandiri sebelum layanan atau dokumen diserahkan.',
      'Merancang inovasi sederhana namun berdampak nyata bagi kemudahan penerima layanan.',
    ],
    concepts: [
      'Berbeda dari sekadar "melayani di loket", fokus tema ini adalah kualitas hasil kerja dan perbaikan berkelanjutan (continuous improvement).',
      'Jika puluhan warga menanyakan hal yang sama setiap hari, melayani satu per satu dengan sabar hanya Skor 4; skor 5 hadir ketika petugas membuat papan informasi visual, daftar periksa sederhana, atau usulan penyederhanaan alur agar kebingungan berhenti di akarnya.',
      'Kualitas hasil juga menuntut ketelitian verifikasi sehingga output tidak memerlukan revisi berulang.',
    ],
    keyPoints: [
      'Skor 5: Menerima masukan terbuka, membenahi akar masalah di level sistem/prosedur, dan memastikan akurasi output.',
      'Skor 4: Memberi pelayanan/perbaikan kasus per kasus dengan sabar tanpa pembenahan sistem.',
      'Skor 3: Mengumpulkan keluhan hanya sebagai arsip rapat berkala tanpa tindak perbaikan cepat.',
      'Skor 2: Bersikap defensif dengan menyalahkan kurang telitinya pengguna.',
      'Skor 1: Mengabaikan kritik, bekerja asal selesai, atau menutup saluran masukan.',
    ],
    formulasOrStrategies: [
      'Rumus Skor 5 Orientasi Mutu = Terima Kritik Terbuka + Perbaiki Akar Masalah Sistemik + Cek Kualitas Sebelum Rilis.',
      'Bandingkan solusi reaktif ("menjawab pertanyaan setiap orang yang bingung") vs solusi preventif ("membuat infografis alur yang jelas di pintu masuk/kanal daring"). Solusi preventif hampir selalu Skor 5.',
    ],
    examples: [
      'Banyak pemohon salah mengunggah format berkas di portal layanan -> Skor 5: merangkum poin kesalahan tersering, mengusulkan penambahan contoh visual/validasi otomatis di portal, dan memasang panduan ringkas di halaman awal.',
      'Target penyelesaian berkas tercapai, tetapi tingkat kesalahan ketik masih tinggi -> Skor 5: menerapkan daftar periksa verifikasi dua langkah sebelum dokumen disahkan.',
    ],
    sampleQuestion: {
      question:
        'Survei kepuasan masyarakat triwulan ini menunjukkan skor tinggi pada keramahan petugas, namun skor rendah pada kejelasan informasi syarat pengajuan sehingga banyak berkas tertolak di loket verifikasi. Langkah perbaikan paling berdampak adalah...',
      options: [
        'A. Mengingatkan petugas loket agar lebih sering menjelaskan syarat secara lisan ketika warga menyerahkan berkas di antrean',
        'B. Menganalisis jenis syarat yang paling sering keliru, menyusun infografis daftar periksa sederhana di ruang tunggu dan portal resmi, serta mengusulkan penyederhanaan bahasa formulir',
        'C. Mencatat hasil survei tersebut sebagai bahan evaluasi rutin pada penyusunan rencana kerja tahun anggaran berikutnya',
        'D. Menyediakan stok formulir kosong lebih banyak di meja petugas agar warga yang salah mengisi dapat langsung menulis ulang',
        'E. Menegaskan di papan pengumuman bahwa berkas yang tidak memenuhi syarat otomatis dikembalikan tanpa pengecualian',
      ],
      answerLabel:
        'B (Skor 5) · A (Skor 4) · D (Skor 3) · C (Skor 2) · E (Skor 1)',
      tkpWeights: [4, 5, 2, 3, 1],
      explanation:
        'B (Skor 5) menyentuh akar masalah dengan perbaikan informasi preventif di hulu sebelum warga mengantre. A (Skor 4) tetap membantu namun bersifat reaktif saat warga sudah terlanjur datang ke loket. D (Skor 3) hanya mengurangi dampak teknis kecil. C (Skor 2) menunda perbaikan terlalu lama. E (Skor 1) kaku dan tidak solutif.',
    },
    referenceSource:
      'PermenPANRB tentang Pedoman Survei Kepuasan Masyarakat & Standar Pelayanan Publik',
  },
  {
    id: 'tkp-kerja-sama',
    category: 'TKP',
    subcategory: 'Kerja Sama',
    group: 'Kolaborasi',
    title: 'Kemampuan Bekerja Sama dalam Tim',
    estimatedMinutes: 12,
    summary:
      'Mengukur kontribusi aktif, saling percaya, keterbukaan terhadap masukan rekan, serta kedewasaan menjaga kekompakan tim di atas ego pribadi.',
    objectives: [
      'Mendukung penuh keputusan kolektif tim meskipun gagasan pribadi tidak terpilih.',
      'Menengahi perbedaan pendapat maupun ketimpangan beban kerja secara konstruktif.',
      'Menghindari perilaku saling menyalahkan atau bekerja sendiri tanpa koordinasi.',
    ],
    concepts: [
      'Dalam Core Values Harmonis dan Kolaboratif, kerja sama tim menuntut keberhasilan bersama, bukan menonjolkan keunggulan individu sambil membiarkan bagian rekan gagal.',
      'Ketika melihat rekan satu tim tertinggal karena kendala teknis nyata, membantu mendiskusikan hambatan dan berbagi strategi (tanpa mengambil alih secara merendahkan atau menutupi kemalasan) bernilai Skor 5.',
      'Apabila ide Anda kalah suara dalam rapat sah, sabotase pasif ("mengerjakan sebatas minimal") hanya bernilai Skor 3–4; komitmen penuh mengeksekusi keputusan tim adalah Skor 5.',
    ],
    keyPoints: [
      'Skor 5: Komitmen penuh pada keputusan bersama, proaktif membantu rekan sesuai porsi sehat, dan merajut komunikasi tim yang setara.',
      'Skor 4: Menjalankan bagian tugas sendiri dengan baik namun kurang peduli pada kendala tim secara keseluruhan.',
      'Skor 3: Bekerja sebatas kewajiban formal tanpa inisiatif kolaborasi.',
      'Skor 2: Mengajukan keluhan di belakang tim atau bekerja terpisah tanpa sinkronisasi.',
      'Skor 1: Memboikot keputusan rapat, menyebarkan konflik personal, atau menjatuhkan rekan di depan pimpinan.',
    ],
    formulasOrStrategies: [
      'Rumus Skor 5 Kerja Sama = Utamakan Target Bersama + Saling Dukung Secara Sehat + Lapang Dada atas Keputusan Tim.',
      'Jika dua anggota tim berselisih tajam dalam rapat, posisikan diri sebagai fasilitator objektif yang mengembalikan diskusi pada data dan tujuan proyek.',
      'Hindari opsi "langsung mengerjakan semua tugas rekan yang lambat sendirian" bila opsi diskusi pembagian ulang beban/pendampingan bersama tersedia—sebab kolaborasi memberdayakan tim.',
    ],
    examples: [
      'Dua anggota tim berdebat keras mengenai metode survei lapangan hingga rapat buntu -> Skor 5: merangkum kelebihan masing-masing metode, mengajak tim menguji kesesuaiannya dengan target anggaran dan waktu, lalu mengambil mufakat.',
      'Bagian Anda rampung lebih awal sementara rekan lain masih merapikan lampiran berat menjelang tenggat -> Skor 5: menawarkan bantuan pengecekan format atau kompilasi sesuai kesepakatan tim agar laporan tim selesai tepat waktu.',
    ],
    sampleQuestion: {
      question:
        'Dalam rapat penyusunan program kerja tahunan, dua anggota tim senior berselisih pendapat cukup tajam mengenai metode pelaksanaan sehingga diskusi tidak bergerak selama setengah jam. Sebagai anggota tim, sikap terbaik Anda adalah...',
      options: [
        'A. Mengamati perdebatan sampai salah satu pihak mengalah agar Anda tidak terkesan memihak siapa pun',
        'B. Meminta ketua tim segera memutus perdebatan melalui pemungutan suara tanpa perlu mendalami poin perbedaan lagi',
        'C. Menawarkan diri merangkum poin inti serta kelebihan masing-masing usulan di papan tulis, lalu mengajak tim membandingkannya dengan indikator target agar tercapai titik temu objektif',
        'D. Mendukung pendapat anggota tim yang paling berpengalaman agar rapat cepat selesai dan keharmonisan terjaga',
        'E. Mengusulkan penundaan rapat ke minggu depan agar kedua pihak mendinginkan suasana terlebih dahulu',
      ],
      answerLabel:
        'C (Skor 5) · B (Skor 4) · E (Skor 3) · D (Skor 2) · A (Skor 1)',
      tkpWeights: [1, 4, 5, 2, 3],
      explanation:
        'C (Skor 5) berperan konstruktif sebagai jembatan komunikasi berbasis data dan sasaran tim. B (Skor 4) mempercepat keputusan tetapi berisiko meninggalkan ketidakpuasan tanpa klarifikasi objektif. E (Skor 3) menunda penyelesaian kerja. D (Skor 2) memihak berdasar senioritas bukan substansi. A (Skor 1) pasif membiarkan rapat gagal menghasilkan solusi.',
    },
    referenceSource:
      'Core Values ASN BerAKHLAK (Harmonis & Kolaboratif) & PermenPANRB No. 38 Tahun 2017',
  },
  {
    id: 'tkp-adaptasi',
    category: 'TKP',
    subcategory: 'Adaptasi',
    group: 'Transformasi Digital',
    title: 'Kemampuan Beradaptasi dengan Perubahan',
    estimatedMinutes: 12,
    summary:
      'Mengukur kelincahan mental (agility), daya tahan, dan kemampuan menyesuaikan cara kerja secara cepat ketika menghadapi perubahan regulasi, pimpinan, lokasi penugasan, atau metode kerja baru.',
    objectives: [
      'Menyikapi mutasi, rotasi jabatan, atau perubahan kebijakan mendadak dengan sikap positif dan produktif.',
      'Menyusun penyesuaian alur kerja secara cepat tanpa terjebak pada kebiasaan lama yang tidak relevan.',
      'Membantu lingkungan kerja tetap kondusif saat masa transisi kebijakan berlangsung.',
    ],
    concepts: [
      'Nilai Adaptif dalam BerAKHLAK mengharuskan ASN terus berinovasi dan antusias dalam menggerakkan maupun menghadapi perubahan.',
      'Perubahan mendadak di birokrasi (peraturan teknis baru menjelang akhir triwulan, pergantian pimpinan, penugasan ke unit berbeda) sering menguji apakah pegawai tetap tenang mencari solusi atau justru menggerutu dan bertahan pada format lama.',
      'Skor 5 selalu menunjukkan tiga gerakan berurutan: menerima perubahan secara lapang, cepat mempelajari tuntutan baru, dan segera menyesuaikan rencana kerja nyata.',
    ],
    keyPoints: [
      'Skor 5: Cepat memahami aturan/situasi baru, menata ulang pola kerja dengan optimis, dan mengajak tim beradaptasi.',
      'Skor 4: Mengikuti perubahan sesuai kewajiban meski membutuhkan waktu dan masih merasa canggung.',
      'Skor 3: Tetap menjalankan sebagian cara lama berdampingan dengan aturan baru.',
      'Skor 2: Mengeluhkan perubahan di kalangan rekan kerja atau meminta pengecualian tanpa dasar darurat.',
      'Skor 1: Menolak perubahan kebijakan secara terbuka atau menurunkan kinerja.',
    ],
    formulasOrStrategies: [
      'Rumus Skor 5 Adaptasi = Terima Realitas Perubahan + Pelajari Cepat + Sesuaikan Aksi Nyata.',
      'Bila regulasi baru terasa masih memiliki celah teknis di lapangan, jangan menolaknya; jalankan transisi sesuai ketentuan sambil mencatat masukan konstruktif berbasis bukti melalui jalur evaluasi resmi.',
    ],
    examples: [
      'Format laporan triwulanan diubah total tiga hari sebelum batas pengumpulan -> Skor 5: segera membedah panduan format baru, membuat templat konversi agar data lama cepat masuk, dan membagikannya kepada tim.',
      'Dimutasi ke bidang yang belum pernah Anda tangani sebelumnya -> Skor 5: mempelajari dokumen SOP serta target bidang baru, berdiskusi dengan pejabat/staf sebelumnya untuk serah terima tuntas, dan menyusun target belajar 30 hari pertama.',
    ],
    sampleQuestion: {
      question:
        'Pertengahan triwulan ini, instansi pusat menerbitkan pedoman format pelaporan baru yang berbeda jauh dari templat yang sudah terlanjur Anda isi untuk separuh data unit. Sikap Anda yang paling adaptif adalah...',
      options: [
        'A. Mengeluhkan perubahan jadwal tersebut bersama tim lalu mengerjakannya perlahan mendekati tenggat',
        'B. Tetap mengirimkan laporan dalam format lama sambil melampirkan surat permohonan pengecualian karena data sudah setengah jalan',
        'C. Segera mempelajari struktur pedoman baru, memetakan kolom data yang sudah ada agar mudah dikonversi ke templat terbaru, dan membagikan caranya ke rekan tim',
        'D. Mengikuti format baru hanya untuk data baru sedangkan data lama dibiarkan memakai lampiran templat sebelumnya',
        'E. Mengerjakan ulang laporan Anda sendiri sesuai format baru secara diam-diam tanpa membahas kesulitan tim',
      ],
      answerLabel:
        'C (Skor 5) · E (Skor 4) · D (Skor 3) · B (Skor 2) · A (Skor 1)',
      tkpWeights: [1, 2, 5, 3, 4],
      explanation:
        'C (Skor 5) paling adaptif, sistematis mengonversi pekerjaan yang sudah berjalan, dan ikut membantu tim melewati masa transisi. E (Skor 4) mau beradaptasi secara individu namun kurang membangun daya adaptasi tim. D (Skor 3) tidak konsisten dengan standar baru. B (Skor 2) mencari pengecualian yang menghambat keseragaman data. A (Skor 1) menyebarkan keluhan negatif.',
    },
    referenceSource:
      'Core Values ASN BerAKHLAK (Adaptif) & Kompetensi Mengelola Perubahan ASN',
  },
  {
    id: 'tkp-pengambilan-keputusan',
    category: 'TKP',
    subcategory: 'Pengambilan Keputusan',
    group: 'Integritas & Kepemimpinan',
    title: 'Pengambilan Keputusan Efektif',
    estimatedMinutes: 13,
    summary:
      'Mengukur ketajaman analisis, keberanian bertindak terukur, penentuan skala prioritas berbasis urgensi-dampak, serta kepatuhan batas kewenangan saat menghadapi situasi mendesak maupun dilematis.',
    objectives: [
      'Mengambil keputusan berbasis fakta terverifikasi dan mitigasi risiko, bukan asumsi atau tekanan sesaat.',
      'Menentukan prioritas kerja menggunakan matriks mendesak vs penting saat dua tugas kritis berbenturan.',
      'Menghormati batas kewenangan: memutuskan cepat hal taktis di ruang lingkup sendiri dan menyiapkan opsi solusi terukur saat meminta persetujuan pimpinan.',
    ],
    concepts: [
      'Kesalahan umum peserta TKP saat menghadapi kondisi krisis (misalnya pimpinan tidak bisa dihubungi atau gangguan mendadak) adalah memilih opsi "menunggu pimpinan kembali" — padahal dampak layanan terus berjalan dan berisiko merugikan publik.',
      'Sebaliknya, mengambil kebijakan strategis permanen yang melampaui kewenangan jabatan tanpa laporan juga keliru.',
      'Skor 5 selalu menyeimbangkan tindakan darurat taktis dalam koridor kewenangan/SOP dengan penyampaian laporan cepat beserta opsi terukur kepada atasan.',
    ],
    keyPoints: [
      'Skor 5: Memetakan fakta cepat, menilai risiko & dampak luas, mengeksekusi solusi darurat sesuai wewenang, serta melapor akuntabel.',
      'Skor 4: Berkonsultasi ke pimpinan atau mengamankan prosedur dasar, namun tanpa menyiapkan alternatif solusi awal.',
      'Skor 3: Mengambil jalan aman sementara dengan menunda layanan sampai kondisi normal.',
      'Skor 2: Memutuskan tergesa-gesa tanpa verifikasi data atau melempar kesalahan ke tim pendukung.',
      'Skor 1: Lumpuh mengambil sikap di saat darurat atau melampaui wewenang secara sepihak dan merugikan warga.',
    ],
    formulasOrStrategies: [
      'Rumus Skor 5 Pengambilan Keputusan = Cek Fakta Cepat + Prioritas Dampak Publik + Eksekusi Sesuai Wewenang + Lapor Segera.',
      'Jika ada dua masalah bersamaan (satu menyangkut hak publik/risiko hukum langsung, satu lagi administratif internal), dahulukan masalah berdampak publik/risiko tinggi sambil menjadwalkan yang kedua secara jelas.',
      'Ketika meminta keputusan pimpinan, selalu bawa "masalah + analisis singkat + 2 opsi solusi", jangan datang dengan tangan kosong.',
    ],
    examples: [
      'Gangguan jaringan memutus layanan cetak kartu antrean tepat saat 80 warga menunggu -> Skor 5: segera mengaktifkan nomor antrean manual bernomor urut resmi, mengumumkan perkiraan waktu pemulihan secara transparan, serta mengirim tiket perbaikan prioritas ke tim TI.',
      'Atasan meminta rekomendasi alokasi anggaran kegiatan dari dua usulan sama-sama baik -> Skor 5: menyusun matriks perbandingan manfaat publik, biaya, dan risiko pelaksanaan sebagai dasar keputusan objektif.',
    ],
    sampleQuestion: {
      question:
        'Lima belas menit menjelang penutupan pengiriman data pelaporan nasional, server utama mengalami perlambatan parah sementara pimpinan unit sedang tidak berada di tempat dan sulit dihubungi. Sebagai koordinator teknis operasional, keputusan Anda adalah...',
      options: [
        'A. Menghentikan sementara proses unggah data dan menunggu arahan tertulis dari pimpinan esok pagi agar tidak terjadi kesalahan prosedur',
        'B. Memilih secara sepihak data sebagian unit saja untuk dikirimkan tanpa mencatat kendala teknis maupun memberi tahu pimpinan',
        'C. Memprioritaskan pengunggahan data inti terverifikasi melalui jalur cadangan resmi instansi, mendokumentasikan bukti kendala server, dan segera melaporkan langkah darurat tersebut kepada pimpinan',
        'D. Menghubungi terus-menerus pimpinan tanpa menyiapkan langkah cadangan sampai batas waktu sistem nasional berakhir',
        'E. Meminta staf operator membagi pengiriman data ke akun pribadi masing-masing agar trafik lebih ringan',
      ],
      answerLabel:
        'C (Skor 5) · A (Skor 4) · D (Skor 3) · B (Skor 2) · E (Skor 1)',
      tkpWeights: [4, 2, 5, 3, 1],
      explanation:
        'C (Skor 5) menunjukkan ketangkasan mengambil keputusan operasional berbasis prioritas risiko, tetap memakai kanal resmi instansi, terdokumentasi, dan akuntabel kepada pimpinan. A (Skor 4) berhati-hati pada prosedur namun kehilangan tenggat nasional tanpa ikhtiar cadangan. D (Skor 3) pasif menunggu tanpa mitigasi. B (Skor 2) sepihak dan tidak transparan. E (Skor 1) membahayakan keamanan data lewat akun pribadi.',
    },
    referenceSource:
      'Standar Kompetensi Manajerial ASN: Pengambilan Keputusan (PermenPANRB No. 38 Tahun 2017)',
  },
  {
    id: 'tkp-pengendalian-diri',
    category: 'TKP',
    subcategory: 'Pengendalian Diri',
    group: 'Integritas & Kepemimpinan',
    title: 'Pengendalian Diri dan Kecerdasan Emosi',
    estimatedMinutes: 12,
    summary:
      'Mengukur kematangan emosional, kesabaran menghadapi kritik keras atau pemohon yang marah, serta stabilitas kinerja dan objektivitas ketika berada dalam tekanan tinggi.',
    objectives: [
      'Menggunakan teknik komunikasi de-eskalasi saat menghadapi warga yang emosi, komplain di media sosial, atau kritik keras dalam rapat.',
      'Memisahkan evaluasi profesional atas pekerjaan dari perasaan tersinggung secara pribadi.',
      'Menjaga kualitas layanan dan etika kerja meski menghadapi beban kerja padat atau konflik antarpersonel.',
    ],
    concepts: [
      'Dalam situasi emosional, Skor 5 tidak berarti "diam membiarkan diri dimaki tanpa akhir" dan juga bukan "langsung memanggil satpam untuk mengusir" — melainkan menenangkan situasi lewat empati, mendengarkan aktif, memindahkan percakapan ke ruang yang lebih kondusif bila perlu, dan langsung fokus pada solusi faktual.',
      'Ketika menerima kritik tajam dari atasan atau rekan di forum rapat, respons matang adalah menyimak substansi perbaikan, mengklarifikasi data secara tenang bila ada kekeliruan fakta, serta menindaklanjutinya tanpa dendam.',
      'Menutup loket secara emosional akan merugikan warga lain yang sedang menunggu tertib.',
    ],
    keyPoints: [
      'Skor 5: Tenang, mendengarkan aktif tanpa memotong, memvalidasi perasaan lawan bicara, dan mengarahkan ke solusi objektif.',
      'Skor 4: Menahan emosi dengan diam sopan atau segera mengarahkan ke petugas keamanan/atasan bila situasi menegang, meski belum melakukan pendekatan persuasif.',
      'Skor 3: Meminta waktu jeda singkat yang masih mengganggu ritme antrean tanpa penjelasan memadai.',
      'Skor 2: Menunjukkan raut kesal, membela diri secara defensif, atau membalas dengan nada dingin/ketus.',
      'Skor 1: Membalas berteriak, menyalahkan pemohon di depan umum, atau meninggalkan tugas layanan karena marah.',
    ],
    formulasOrStrategies: [
      'Rumus Skor 5 Pengendalian Diri = Tarik Napas & Tenang + Dengarkan Tanpa Memotong + Ajak ke Area Konsultasi/Solusi Faktual.',
      'Untuk kasus konflik di grup chat atau kritik rapat: jangan membalas saat emosi memuncak; verifikasi fakta, jawab sopan fokus pada data, dan selesaikan hal sensitif secara empat mata bila perlu.',
    ],
    examples: [
      'Pemohon berteriak di loket karena mengira berkasnya sengaja dilangkahi -> Skor 5: menyimak keluhannya hingga selesai dengan tenang, mempersilakan duduk di meja konsultasi samping agar suasana kondusif, menunjukkan bukti urutan antrean sistem secara transparan, dan memastikan perkiraan waktu penyelesaian.',
      'Kinerja tim dikritik tajam pimpinan dalam rapat terbuka -> Skor 5: mencatat poin evaluasi secara objektif, menyampaikan klarifikasi data singkat dengan nada profesional, dan segera merancang rencana perbaikan setelah rapat.',
    ],
    sampleQuestion: {
      question:
        'Dalam rapat evaluasi lintas bagian, seorang kepala seksi lain mengkritik hasil kerja tim Anda dengan nada tinggi serta kalimat yang terasa menyudutkan di hadapan pimpinan. Sebagai perwakilan tim, respons paling matang secara emosional adalah...',
      options: [
        'A. Langsung memotong pembicaraannya dengan suara setara keras agar kehormatan tim Anda tidak jatuh di hadapan peserta rapat',
        'B. Memilih diam sepanjang rapat lalu membicarakan sikap kasar pejabat tersebut kepada rekan-rekan setelah rapat bubar',
        'C. Tetap tenang menyimak inti kritik yang disampaikan, mencatat poin yang perlu diperbaiki, lalu menyampaikan klarifikasi data secara objektif dan sopan ketika diberi kesempatan berbicara',
        'D. Meninggalkan ruang rapat sementara untuk menenangkan diri sebelum suasana semakin memanas',
        'E. Menahan diri sambil menyampaikan secara singkat bahwa seluruh laporan sudah dibuat sesuai arahan atasan langsung Anda',
      ],
      answerLabel:
        'C (Skor 5) · E (Skor 4) · B (Skor 3) · D (Skor 2) · A (Skor 1)',
      tkpWeights: [1, 3, 5, 2, 4],
      explanation:
        'C (Skor 5) menunjukkan kecerdasan emosi tinggi: tidak reaktif, mampu menyaring substansi perbaikan dari cara penyampaian yang keras, dan meluruskan fakta secara profesional. E (Skor 4) tetap sopan namun agak defensif dan belum mengurai fakta substantifnya. B (Skor 3) pasif di forum resmi lalu mengeluh di belakang. D (Skor 2) menghindar dari forum kerja. A (Skor 1) memperburuk konflik terbuka.',
    },
    referenceSource:
      'Modul Kecerdasan Emosional & Integritas ASN (Core Values Harmonis & Akuntabel)',
  },
];
