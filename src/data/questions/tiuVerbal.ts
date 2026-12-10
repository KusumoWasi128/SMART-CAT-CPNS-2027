import { QuestionCollector, type RawQuestion } from './tiuUtils';

export function buildTiuVerbal(): RawQuestion[] {
  const c = new QuestionCollector();

  // 1. ANALOGI (50: 12 Mudah, 18 Menengah, 20 Sulit)
  const pairAnalogies: Array<[string, string, string, string, [string, string, string, string], string]> = [
    ['DOKTER : STETOSKOP', 'KOKI : WAJAN', 'alat kerja utama profesi', 'Dokter menggunakan stetoskop, sebagaimana koki menggunakan wajan.', ['KERTAS : BUKU', 'HUJAN : BASAH', 'KAYU : POHON', 'SEPATU : KAKI'], 'Gunakan jembatan kalimat "[Profesi] menggunakan [alat]".'],
    ['KOMPAS : ARAH', 'TERMOMETER : SUHU', 'alat dan besaran yang diukur', 'Kompas menentukan arah, sebagaimana termometer mengukur suhu.', ['JAM : DINDING', 'LAMPU : TERANG', 'KUNCI : PINTU', 'RODA : MOBIL'], 'Identifikasi fungsi pengukurannya.'],
    ['PENA : TINTA', 'MOBIL : BENSIN', 'perangkat dan bahan pengisi operasional', 'Pena memerlukan tinta agar berfungsi, sebagaimana mobil memerlukan bensin.', ['KERTAS : PULPEN', 'MEJA : KURSI', 'AIR : GELAS', 'ATAP : RUMAH'], 'Pasangkan benda dengan sumber penggerak/isinya.'],
    ['ARCA : MUSEUM', 'BUKU : PERPUSTAKAAN', 'objek koleksi dan tempat penyimpanannya', 'Arca dipamerkan di museum, sebagaimana buku dikoleksi di perpustakaan.', ['IKAN : NELAYAN', 'PADI : PETANI', 'OBAT : PENYAKIT', 'KAYU : HUTAN'], 'Perhatikan urutan objek lalu tempatnya.'],
    ['HUJAN : BANJIR', 'KEMARAU : KEKERINGAN', 'sebab dan akibat', 'Hujan berlebih dapat menyebabkan banjir, sebagaimana kemarau panjang menyebabkan kekeringan.', ['ANGIN : DINGIN', 'API : AIR', 'SIANG : MALAM', 'AWAN : BIRU'], 'Cari relasi sebab-akibat yang setara.'],
    ['GURU : SEKOLAH', 'HAKIM : PENGADILAN', 'profesi dan lembaga tempat bekerja', 'Guru bertugas di sekolah, sebagaimana hakim bertugas di pengadilan.', ['SISWA : SERAGAM', 'BUKU : TULIS', 'DOKTER : STETOSKOP', 'PILOT : AWAN'], 'Cocokkan profesi dengan tempat tugas resmi.'],
    ['KULIT : PIGMEN', 'RAMBUT : KERATIN', 'organ dan zat penyusun/pewarna alaminya', 'Pigmen adalah zat alami pembentuk warna kulit, sebagaimana keratin adalah protein penyusun utama rambut.', ['KAYU : PAPAN', 'RUMAH : CAT', 'MATA : CAHAYA', 'BUKU : BACA'], 'Gunakan hubungan "[zat B] menyusun/memberi sifat alami [A]".'],
    ['GEMPA : SEISMOGRAF', 'ANGIN : ANEMOMETER', 'fenomena alam dan instrumen pencatatnya', 'Gempa diukur dengan seismograf, sebagaimana kecepatan angin diukur dengan anemometer.', ['HUJAN : PAYUNG', 'GUNUNG : LAVA', 'SUHU : ES', 'BANJIR : TANGGUL'], 'Pastikan pasangannya adalah alat ukur ilmiah.'],
    ['OTOT : MIOGLOBIN', 'DARAH : HEMOGLOBIN', 'jaringan tubuh dan protein pengikat oksigennya', 'Mioglobin mengikat oksigen pada otot, sebagaimana hemoglobin mengikat oksigen pada darah.', ['TULANG : SENDI', 'KULIT : KERINGAT', 'PARU : UDARA', 'LAMBUNG : ASAM'], 'Cari kesetaraan fungsi biokimia spesifik.'],
    ['INFLASI : MONETER', 'STUNTING : GIZI', 'masalah dan bidang penyebab/penanganannya', 'Inflasi berkaitan erat dengan kebijakan moneter, sebagaimana stunting berkaitan dengan pemenuhan gizi.', ['PAJAK : JALAN', 'EKSPOR : LAUT', 'SEHAT : OLAHRAGA', 'SEKOLAH : GEDUNG'], 'Pasangkan fenomena masalah dengan ranah substansinya.'],
    ['KARYA : PLAGIARISME', 'UJIAN : KECURANGAN', 'aktivitas/produk dan bentuk pelanggaran etikanya', 'Menjiplak karya tanpa izin adalah plagiarisme, sebagaimana menyontek saat ujian adalah kecurangan.', ['BUKU : PENERBIT', 'NILAI : IJAZAH', 'PENULIS : PENA', 'SISWA : SERAGAM'], 'Hubungan objek/proses dengan penyimpangan etisnya.'],
    ['HUKUM : KODIFIKASI', 'KOSAKATA : KAMUS', 'himpunan aturan/entri dan pembukuan sistematisnya', 'Kumpulan aturan hukum dihimpun melalui kodifikasi, sebagaimana kosakata dihimpun dalam kamus.', ['HAKIM : PALU', 'PENULIS : KERTAS', 'PASAL : AYAT', 'BAHASA : SUARA'], 'Fokus pada proses/wadah pengumpulan sistematis.'],
    ['TULUS : PAMRIH', 'TERANG : GELAP', 'antonim (lawan kata)', 'Tulus berlawanan makna dengan pamrih, sebagaimana terang berlawanan dengan gelap.', ['BESAR : LUAS', 'CEPAT : KILAT', 'JUJUR : BERSIH', 'RAMAI : BISING'], 'Pastikan hubungan adalah antonim.'],
    ['PATUNG : PEMAHAT', 'LUKISAN : PELUKIS', 'karya dan penciptanya', 'Patung dibuat oleh pemahat, sebagaimana lukisan dibuat oleh pelukis.', ['LAGU : PENDENGAR', 'BUKU : PEMBACA', 'RUMAH : PENGHUNI', 'ROTI : PEMBELI'], 'Jangan tertukar antara pencipta dan penikmat karya.'],
    ['DAUN : POHON', 'BAIT : PUISI', 'bagian dan kesatuannya', 'Daun merupakan bagian dari pohon, sebagaimana bait merupakan bagian dari puisi.', ['AKAR : TANAH', 'KERTAS : PENA', 'BUKU : RAK', 'WARNA : KUAS'], 'Pastikan arah bagian -> keseluruhan.'],
    ['PESAWAT : HANGGAR', 'KERETA : DEPO', 'kendaraan dan tempat penyimpanan/perawatannya', 'Pesawat disimpan/dirawat di hanggar, sebagaimana kereta disimpan/dirawat di depo.', ['KAPAL : LAUT', 'BUS : ASPAL', 'MOBIL : BENSIN', 'SEPEDA : RANTAI'], 'Bedakan terminal penumpang dengan tempat penyimpanan/servis.'],
    ['DEMOKRASI : PEMILU', 'PERADILAN : VONIS', 'sistem/lembaga dan produk mekanisme utamanya', 'Pemilu merupakan mekanisme utama demokrasi, sebagaimana vonis merupakan putusan akhir mekanisme peradilan.', ['RAKYAT : DESA', 'HAKIM : RUANG', 'UNDANG : KERTAS', 'NEGARA : BENDERA'], 'Uji logika mekanisme utama.'],
    ['BAKTERI : ANTIBIOTIK', 'VIRUS : VAKSIN', 'agen penyakit dan instrumen medis penangkalnya', 'Infeksi bakteri ditangani dengan antibiotik, sebagaimana infeksi virus dicegah dengan vaksin.', ['LUKA : PERBAN', 'DEMAM : TERMOMETER', 'APOTEK : RESEP', 'DOKTER : KLINIK'], 'Cocokkan patogen dengan agen pengendali spesifiknya.'],
    ['AROMA : HIDUNG', 'FREKUENSI : TELINGA', 'rangsangan indrawi dan organ penerimanya', 'Aroma ditangkap oleh hidung, sebagaimana frekuensi bunyi ditangkap oleh telinga.', ['WARNA : KACAMATA', 'RASA : TANGAN', 'SUARA : MULUT', 'CAHAYA : LAMPU'], 'Pastikan sisi kanan adalah organ indra penerima.'],
    ['PASCASARJANA : MAGISTER', 'DIPLOMA : AHLI MADYA', 'jenjang pendidikan dan gelar lulusannya', 'Lulusan program pascasarjana S2 bergelar magister, sebagaimana lulusan D3 bergelar ahli madya.', ['SEKOLAH : MURID', 'DOSEN : KAMPUS', 'SKRIPSI : PERPUSTAKAAN', 'WISUDA : TOGA'], 'Pasangkan jenjang pendidikan dengan sebutan gelarnya.'],
  ];

  pairAnalogies.forEach(([left, right, rel, exp, dist, tip], i) => {
    c.pushQ(
      'Analogi',
      i < 12 ? 'Mudah' : 'Menengah',
      `Tentukan pasangan kata yang memiliki hubungan setara dengan: ${left} = ...`,
      right,
      dist,
      `Hubungan kata adalah ${rel}. ${exp}`,
      'Analogi Verbal (Padanan Hubungan Kata)',
      tip,
      i + 10
    );
  });

  // Reverse 10 conceptual pairs as Sulit/Menengah
  pairAnalogies.slice(6, 16).forEach(([left, right, rel, _exp, dist, tip], i) => {
    c.pushQ(
      'Analogi',
      i < 5 ? 'Menengah' : 'Sulit',
      `Padanan hubungan konsep yang paling tepat untuk ${right} adalah...`,
      left,
      dist,
      `Hubungan keduanya adalah ${rel}, sehingga ${right} sepadan dengan ${left}.`,
      'Analogi Verbal (Padanan Hubungan Kata)',
      tip,
      i + 45
    );
  });

  // 20 Sentence Analogies (HOTS format BKN 2023-2024: 5 Menengah, 15 Sulit)
  const sentenceAnalogies: Array<[string, string, [string, string, string, string], string, string]> = [
    [
      'Petani mengolah sawah menggunakan traktor agar hasil panen meningkat.',
      'Nelayan melaut menggunakan radar ikan agar tangkapan bertambah.',
      [
        'Pelukis menjual kanvas di galeri agar ruangannya luas.',
        'Pedagang menutup toko lebih awal karena hujan deras.',
        'Siswa membaca kamus di perpustakaan saat jam istirahat.',
        'Koki mencicipi sup tanpa menambahkan bumbu tambahan.',
      ],
      'Struktur kalimat acuan: [Subjek profesi] + [aktivitas kerja] + [alat modern] + agar [output kerja meningkat]. Hanya opsi nelayan-radar-tangkapan yang memenuhi seluruh pola.',
      'Petakan peran: Subjek -> Aktivitas -> Alat -> Tujuan peningkatan hasil.',
    ],
    [
      'Vaksinasi diberikan secara berkala untuk mencegah penyebaran wabah menular.',
      'Audit internal dilakukan secara rutin untuk mencegah penyimpangan anggaran.',
      [
        'Pembangunan jembatan dipercepat setelah terjadi tanah longsor.',
        'Obat pereda nyeri diminum hanya ketika sakit kepala muncul.',
        'Pengumuman kelulusan ditempel di papan informasi instansi.',
        'Pelatihan pegawai dihentikan karena keterbatasan ruang rapat.',
      ],
      'Pola kalimat: [Tindakan preventif] + [frekuensi teratur] + untuk mencegah [risiko negatif]. Audit rutin mencegah penyimpangan memiliki logika preventif yang identik.',
      'Bedakan tindakan preventif berkala dengan tindakan kuratif/reaktif sesudah kejadian.',
    ],
    [
      'Kekeringan panjang menurunkan debit waduk sehingga produksi listrik PLTA berkurang.',
      'Gangguan rantai pasok menaikkan harga bahan baku sehingga margin produksi menyusut.',
      [
        'Hujan deras menyuburkan tanaman padi di lereng pegunungan.',
        'Pemasangan panel surya di atap gedung menghemat biaya listrik.',
        'Peningkatan jumlah wisata menambah pendapatan asli daerah.',
        'Renovasi ruang kelas membuat suasana belajar lebih nyaman.',
      ],
      'Pola sebab-akibat berantai negatif: [Hambatan A] → [dampak antara B] → sehingga [penurunan hasil C].',
      'Periksa arah perubahan (turun/naik) dan rantai 2 tahap sebab-akibat.',
    ],
    [
      'Kamus memuat definisi kata, sedangkan ensiklopedia menguraikan informasi topik secara luas.',
      'Resep dokter mencantumkan komposisi obat, sedangkan brosur obat menjelaskan cara kerja dan efek sampingnya.',
      [
        'Koran terbit setiap pagi, sedangkan majalah dicetak dengan kertas tipis.',
        'Pena membutuhkan tinta, sedangkan pensil terbuat dari kayu.',
        'Kamera merekam gambar, sedangkan album menyimpan foto cetak.',
        'Peta menunjukkan rute perjalanan, sedangkan kompas terbuat dari magnet.',
      ],
      'Relasi kontras kedalaman/cakupan fungsi dua sumber informasi: sumber pertama bersifat ringkas/spesifik, sumber kedua bersifat uraian komprehensif.',
      'Bandingkan kedua klausa yang dihubungkan kata "sedangkan".',
    ],
    [
      'Karat merapuhkan struktur besi sebagaimana plagiarisme merusak integritas karya ilmiah.',
      'Korupsi menggerogoti kepercayaan publik sebagaimana hama merusak hasil pertanian.',
      [
        'Cat melindungi dinding kayu sebagaimana payung menahan air hujan.',
        'Pupuk menyuburkan tanaman sebagaimana air membasahi tanah kering.',
        'Lampu menerangi jalan malam sebagaimana kompas menunjukkan arah utara.',
        'Kunci mengamankan pintu rumah sebagaimana helm melindungi kepala.',
      ],
      'Keduanya memakai pola metafora/analogi kerusakan internal: [Agen perusak] merusak [kualitas/struktur utama].',
      'Perhatikan konotasi perusakan vs perlindungan.',
    ],
    [
      'Sebelum menandatangani kontrak kerja sama, direktur memverifikasi keabsahan dokumen hukum.',
      'Sebelum mengoperasikan mesin bertekanan tinggi, teknisi memeriksa katup pengaman.',
      [
        'Setelah menerima gaji bulanan, pegawai menyisihkan dana tabungan.',
        'Ketika alarm berbunyi nyaring, seluruh penghuni gedung berlari keluar.',
        'Karena jalan utama macet, pengendara memilih rute alternatif.',
        'Selama rapat berlangsung, notulis mencatat poin keputusan penting.',
      ],
      'Pola urutan syarat keselamatan/kehati-hatian: Sebelum [tindakan berisiko], [pelaku] melakukan [pemeriksaan pra-syarat].',
      'Fokus pada konjungsi waktu "sebelum" dan tindakan verifikasi preventif.',
    ],
    [
      'Semakin tinggi literasi keuangan masyarakat, semakin rendah risiko terjebak pinjaman ilegal.',
      'Semakin disiplin pengendara mematuhi rambu, semakin kecil angka kecelakaan lalu lintas.',
      [
        'Semakin mahal harga barang mewah, semakin banyak peminatnya di pusat kota.',
        'Semakin lama makanan disimpan di suhu ruang, semakin cepat basi.',
        'Semakin tinggi gedung pencakar langit, semakin luas lahan parkirnya.',
        'Semakin cepat kereta melaju, semakin singkat waktu tempuhnya.',
      ],
      'Keduanya menunjukkan korelasi terbalik yang positif: peningkatan [perilaku/kemampuan baik] menurunkan [risiko negatif].',
      'Pastikan dua variabel berbanding terbalik dalam konteks pengurangan risiko.',
    ],
    [
      'Hakim menjatuhkan putusan berdasarkan fakta persidangan, bukan berdasarkan opini publik.',
      'Ilmuwan menyimpulkan hipotesis berdasarkan data eksperimen, bukan berdasarkan asumsi pribadi.',
      [
        'Koki memasak hidangan spesial untuk tamu undangan yang hadir.',
        'Wartawan menulis berita setelah mewawancarai narasumber utama.',
        'Arsitek menggambar denah bangunan menggunakan perangkat lunak desain.',
        'Guru memberikan tugas rumah agar siswa berlatih mandiri.',
      ],
      'Pola objektivitas: [Profesi] mengambil [keputusan/kesimpulan] berbasis [bukti objektif], bukan [subjektivitas].',
      'Cari struktur kontras "berdasarkan X, bukan berdasarkan Y".',
    ],
    [
      'Jika jaringan server utama terputus, seluruh layanan daring beralih otomatis ke server cadangan.',
      'Jika pasokan listrik PLN padam, sistem rumah sakit beralih otomatis ke generator darurat.',
      [
        'Jika hujan turun di sore hari, pedagang kaki lima menutup tendanya.',
        'Jika pintu masuk dikunci rapat, tamu menunggu di lobi depan.',
        'Jika harga bahan bakar naik, tarif angkutan umum ikut disesuaikan.',
        'Jika baterai ponsel habis total, layar perangkat akan mati.',
      ],
      'Pola redundansi/pemulihan sistem: Jika [sumber utama gagal], [sistem layanan] beralih ke [sistem cadangan].',
      'Bedakan antara penghentian fungsi total dengan peralihan ke sistem cadangan.',
    ],
    [
      'Kopi mengandung kafein yang bersifat stimulan, sedangkan teh mengandung L-teanin yang menenangkan.',
      'Adrenalin memicu kewaspadaan tubuh, sedangkan melatonin membantu tubuh beristirahat.',
      [
        'Gula memberi rasa manis, sedangkan garam berasal dari air laut.',
        'Vitamin C banyak terdapat pada jeruk, sedangkan apel berwarna merah.',
        'Besi menghantarkan panas dengan baik, sedangkan kayu bersifat keras.',
        'Air mendidih pada seratus derajat, sedangkan es mencair di suhu ruang.',
      ],
      'Keduanya membandingkan dua zat/senyawa dengan efek fisiologis berlawanan (stimulan/waspada vs penenang/istirahat).',
      'Fokus pada efek fungsional yang saling berkebalikan.',
    ],
    [
      'Penghargaan diberikan kepada pegawai berprestasi untuk memicu motivasi kerja tim.',
      'Beasiswa diberikan kepada pelajar berpotensi untuk mendorong pemerataan prestasi akademik.',
      [
        'Sanksi denda dijatuhkan kepada pelanggar aturan parkir liar.',
        'Laporan tahunan dicetak sebelum rapat evaluasi anggaran dimulai.',
        'Pagar besi dipasang mengelilingi taman kota untuk keamanan.',
        'Tiket masuk dibeli pengunjung sebelum memasuki gerbang museum.',
      ],
      'Pola insentif positif: [Penghargaan/dukungan positif] diberikan kepada [penerima layak] untuk [dampak motivasi/kemajuan].',
      'Jangan tertukar dengan pola sanksi atau prosedur administratif biasa.',
    ],
    [
      'Akar menyerap air dari tanah lalu menyalurkannya melalui batang menuju daun.',
      'Pompa menyedot air dari sumur lalu mengalirkannya melalui pipa menuju tandon.',
      [
        'Awan menampung uap air sebelum turun sebagai hujan di pegunungan.',
        'Baterai menyimpan energi listrik di dalam wadah tertutup rapat.',
        'Jendela membiarkan cahaya matahari masuk ke ruang tamu.',
        'Kulkas mendinginkan bahan makanan agar tetap segar lebih lama.',
      ],
      'Pola alur distribusi tiga tahap: [Penyerap/pengisap] → [saluran penghubung] → [tujuan akhir].',
      'Periksa kesesuaian 3 komponen berurutan: sumber -> saluran -> tujuan.',
    ],
    [
      'Meskipun anggaran terbatas, tim riset berhasil menyelesaikan prototipe tepat waktu.',
      'Meskipun cuaca ekstrem melanda, petugas logistik berhasil menyalurkan bantuan sesuai jadwal.',
      [
        'Karena dana mencukupi, proyek pembangunan selesai lebih cepat.',
        'Sejak sistem digital diterapkan, antrean layanan berkurang drastis.',
        'Apabila bahan baku tersedia, pabrik akan menambah jam produksi.',
        'Selain memiliki kualitas bagus, produk lokal juga berharga terjangkau.',
      ],
      'Pola konsesif (pertentangan positif): Meskipun [kendala berat], [pelaku] berhasil mencapai [target tepat waktu].',
      'Konjungsi "meskipun" menuntut klausa kendala diikuti keberhasilan.',
    ],
    [
      'Bukan kurangnya aturan yang melemahkan disiplin, melainkan lemahnya pengawasan di lapangan.',
      'Bukan kurangnya ide yang menghambat inovasi, melainkan lambatnya eksekusi di tingkat operasional.',
      [
        'Aturan lalu lintas dibuat agar semua pengguna jalan merasa aman.',
        'Pengawasan ketat membuat pegawai datang lebih awal setiap pagi.',
        'Banyaknya ide kreatif membuat rapat perencanaan berlangsung lama.',
        'Eksekusi program memerlukan dukungan anggaran yang memadai.',
      ],
      'Pola koreksi penyebab masalah: Bukan kurangnya [unsur perancang/konsep], melainkan lemahnya [unsur implementasi/pengawasan].',
      'Cari struktur korektif "Bukan X, melainkan Y".',
    ],
    [
      'Katalis mempercepat reaksi kimia tanpa ikut habis bereaksi dalam proses tersebut.',
      'Moderator memperlancar diskusi panel tanpa ikut mendominasi pendapat narasumber.',
      [
        'Bahan bakar terbakar habis untuk menggerakkan mesin kendaraan.',
        'Pembicara utama memaparkan seluruh materi selama dua jam penuh.',
        'Garam larut sepenuhnya ketika diaduk di dalam air hangat.',
        'Peserta aktif mengajukan pertanyaan kritis kepada seluruh panelis.',
      ],
      'Pola fasilitator netral: [Agen] memperlancar/mempercepat [proses] tanpa ikut habis/mengambil alih substansi.',
      'Perhatikan syarat "tanpa ikut habis/mendominasi".',
    ],
    [
      'Museum merestorasi lukisan kuno agar nilai sejarahnya tetap terjaga bagi generasi mendatang.',
      'Balai bahasa mendokumentasikan bahasa daerah agar warisan budayanya tidak punah dimakan zaman.',
      [
        'Toko buku mendiskon novel baru untuk meningkatkan penjualan bulanan.',
        'Penerbit mencetak ulang buku populer karena stok gudang habis.',
        'Pelukis mengganti warna kanvas agar sesuai selera pembeli modern.',
        'Pemandu wisata menjelaskan rute perjalanan kepada rombongan tamu.',
      ],
      'Pola pelestarian budaya/sejarah: [Lembaga] merawat/mendokumentasikan [aset warisan] agar [terjaga lintas generasi].',
      'Cocokkan tujuan pelestarian jangka panjang, bukan motif komersial.',
    ],
    [
      'Data mentah harus diolah menjadi informasi sebelum dijadikan dasar pengambilan kebijakan.',
      'Bijih besi harus dimurnikan menjadi baja sebelum digunakan untuk rangka jembatan.',
      [
        'Air sungai langsung dialirkan ke sawah untuk mengairi tanaman.',
        'Buah segar dimakan langsung setelah dipetik dari kebun.',
        'Kertas kosong disimpan di lemari arsip sebelum digunakan mencetak.',
        'Sepatu baru disimpan di kotak agar terhindar dari debu.',
      ],
      'Pola pemurnian bertahap: [Bahan mentah] harus diproses menjadi [bentuk siap pakai] sebelum [dipakai untuk tujuan kritis].',
      'Pastikan ada proses transformasi bahan mentah sebelum pemakaian akhir.',
    ],
    [
      'Tanpa kalibrasi rutin, alat ukur laboratorium dapat menghasilkan simpangan data yang menyesatkan.',
      'Tanpa pembaruan basis data, sistem peringatan dini dapat mengeluarkan prediksi yang meleset.',
      [
        'Dengan kalibrasi baru, ruangan laboratorium terlihat lebih rapi.',
        'Semua alat ukur disimpan dalam lemari kaca setelah jam kerja.',
        'Basis data instansi dikelola oleh tim teknologi informasi daerah.',
        'Prediksi cuaca harian ditayangkan secara langsung setiap pagi.',
      ],
      'Pola syarat akurasi: Tanpa [pemeliharaan akurasi berkala], [sistem/alat] menghasilkan [kesalahan keluaran].',
      'Fokus pada hubungan kondisional negatif "Tanpa X -> kesalahan Y".',
    ],
    [
      'Efisiensi birokrasi bukan berarti memangkas prosedur pengawasan, melainkan menyederhanakan alur yang berbelit.',
      'Pola hidup hemat bukan berarti menahan kebutuhan pokok, melainkan memangkas pengeluaran yang tidak perlu.',
      [
        'Birokrasi modern selalu menuntut penambahan formulir di setiap loket.',
        'Pengeluaran rutin rumah tangga meningkat setiap menjelang hari raya.',
        'Prosedur pengawasan dihapus agar seluruh permohonan selesai seketika.',
        'Kebutuhan pokok dan barang mewah dibeli dalam jumlah yang sama.',
      ],
      'Pola klarifikasi definisi: [Konsep X] bukan berarti [tindakan ekstrem/keliru], melainkan [optimalisasi tepat sasaran].',
      'Perhatikan struktur "bukan berarti A, melainkan B".',
    ],
    [
      'Sebagaimana jangkar menjaga kapal tetap stabil di tengah ombak, integritas menjaga aparatur tetap teguh menghadapi godaan.',
      'Sebagaimana kompas memandu pendaki di tengah kabut, kode etik memandu profesional mengambil keputusan saat dilema.',
      [
        'Sebagaimana roda berputar cepat, jadwal rapat terus berubah setiap pekan.',
        'Sebagaimana layar menangkap angin, kapal berlayar mengikuti arus pasang.',
        'Sebagaimana lampu padam saat siang, kantor tutup pada hari libur.',
        'Sebagaimana pintu terkunci rapat, ruangan tetap dingin sepanjang malam.',
      ],
      'Pola perumpamaan penuntun/penjaga kestabilan saat situasi sulit ("di tengah kabut / saat dilema").',
      'Cocokkan fungsi alat navigasi/penstabil dalam kondisi krisis atau dilema.',
    ],
  ];

  sentenceAnalogies.forEach(([stem, ans, dist, exp, tip], i) => {
    c.pushQ(
      'Analogi',
      i < 5 ? 'Menengah' : 'Sulit',
      `Pilih kalimat yang memiliki pola hubungan paling sepadan dengan kalimat berikut:\n"${stem}"`,
      ans,
      dist,
      exp,
      'Analogi Verbal (Padanan Hubungan Kata)',
      tip,
      i + 70
    );
  });

  // 2. SILOGISME (40: 8 Mudah, 14 Menengah, 18 Sulit)
  const subjects = [
    ['ASN', 'berintegritas', 'pegawai unit layanan', 'bekerja di dinas daerah', 'mengikuti apel pagi'],
    ['peserta CAT', 'membawa kartu ujian', 'pendaftar dari kota A', 'mengikuti sesi pertama', 'menandatangani daftar hadir'],
    ['analis kebijakan', 'menguasai regulasi publik', 'staf perencanaan', 'menyusun naskah akademik', 'mengikuti diklat teknis'],
    ['dokter jaga', 'siaga di IGD', 'tenaga medis baru', 'bertugas akhir pekan', 'mencatat rekam medis'],
    ['auditor internal', 'memeriksa laporan kas', 'pegawai inspektorat', 'menyusun rekomendasi audit', 'menjaga kerahasiaan data'],
    ['arsiparis', 'menata dokumen dinas', 'staf tata usaha', 'mengelola persuratan digital', 'melakukan retensi arsip'],
    ['peneliti muda', 'menulis jurnal ilmiah', 'staf laboratorium', 'mengikuti seminar nasional', 'menguji validitas data'],
    ['penyuluh lapangan', 'mendampingi kelompok tani', 'pegawai dinas pertanian', 'mengunjungi desa binaan', 'melaporkan hasil panen'],
  ];

  subjects.forEach(([A, B, C, D, E], i) => {
    // Pattern 1 (8 Mudah): Modus Ponens / Tollens
    if (i % 2 === 0) {
      c.pushQ(
        'Silogisme',
        'Mudah',
        `Jika seseorang berstatus ${A}, maka ia wajib ${B}. Raka tidak ${B}. Kesimpulan yang sahih adalah...`,
        `Raka bukan berstatus ${A}`,
        [
          `Raka adalah ${A} yang sedang cuti`,
          `Raka tetap berstatus ${A} tanpa syarat`,
          `Sebagian ${A} tidak perlu ${B}`,
          `Tidak dapat disimpulkan mengenai status Raka`,
        ],
        `Berdasarkan Modus Tollens (P → Q, ~Q ⊢ ~P), karena setiap ${A} wajib ${B} dan Raka tidak ${B}, maka Raka bukan berstatus ${A}.`,
        'Silogisme dan Penarikan Kesimpulan Logis',
        'Gunakan Modus Tollens: P → Q dan ~Q menghasilkan ~P.',
        i + 120,
        undefined,
        {
          kind: 'logic-flow',
          title: 'Modus Tollens (P → Q, ~Q ⊢ ~P)',
          steps: [
            { label: `P: ${A}` },
            { label: `Q: Wajib ${B}` },
          ],
          contrapositive: [
            { label: `~Q: Raka tidak ${B}`, sub: 'Fakta premis 2' },
            { label: `~P: Raka bukan ${A}`, sub: 'Kontraposisi sah' },
          ],
          conclusion: `Karena akibat (~Q) tidak terpenuhi, syarat awal (P) gugur: Raka bukan ${A}.`,
        }
      );
    } else {
      c.pushQ(
        'Silogisme',
        'Mudah',
        `Semua ${A} wajib ${B} dan ${E}. Nadia adalah seorang ${A}. Simpulan yang tepat adalah...`,
        `Nadia wajib ${B} dan ${E}`,
        [
          `Nadia hanya wajib ${B} tanpa perlu ${E}`,
          `Nadia mungkin tidak ${E}`,
          `Hanya Nadia yang wajib ${B}`,
          `Tidak semua ${A} wajib ${E}`,
        ],
        `Dengan Modus Ponens dan konjungsi syarat: karena Nadia termasuk ${A}, kedua kewajiban (${B} dan ${E}) berlaku untuk Nadia.`,
        'Silogisme dan Penarikan Kesimpulan Logis',
        'Jika predikat berbentuk konjungsi (P dan Q), keduanya wajib dipenuhi.',
        i + 135,
        undefined,
        {
          kind: 'venn',
          title: 'Diagram Himpunan Modus Ponens',
          mode: 'subset-point',
          sets: [
            { label: `Himpunan ${A}` },
            { label: `Wajib ${B} & ${E}` },
          ],
          pointLabel: 'Nadia',
          conclusion: `Karena lingkaran "${A}" berada utuh di dalam syarat wajib "${B} & ${E}", Nadia otomatis memenuhi keduanya.`,
        }
      );
    }

    // Pattern 2 (8 Menengah): Kuantor 3 Premis (Model BKN Dinas X)
    c.pushQ(
      'Silogisme',
      'Menengah',
      `Premis 1: Semua ${A} berprestasi mendapatkan piagam penghargaan.\nPremis 2: Sebagian ${C} adalah ${A} berprestasi.\nPremis 3: Tidak ada ${C} penerima piagam penghargaan yang tidak ${B}.\nKesimpulan yang paling tepat adalah...`,
      `Sebagian ${C} mendapatkan piagam penghargaan dan ${B}`,
      [
        `Semua ${C} pasti adalah ${A} berprestasi`,
        `Tidak ada ${C} yang ${B}`,
        `Semua ${C} yang ${B} adalah ${A} berprestasi`,
        `Sebagian ${A} berprestasi tidak mendapat piagam`,
      ],
      `Dari Premis 1 & 2, sebagian ${C} mendapat piagam penghargaan. Premis 3 ("tidak ada penerima piagam yang tidak ${B}") berarti semua penerima piagam pasti ${B}. Jadi sebagian ${C} mendapat piagam dan ${B}.`,
      'Silogisme dan Penarikan Kesimpulan Logis',
      '"Tidak ada X yang tidak Y" bermakna "Semua X bersifat Y".',
      i + 155,
      undefined,
      {
        kind: 'venn',
        title: 'Diagram Venn Kuantor 3 Premis',
        mode: 'nested-overlap',
        sets: [
          { label: `${A} berprestasi` },
          { label: `Penerima piagam (⊂ ${B})` },
          { label: `${C}` },
        ],
        intersectionLabel: `Sebagian ${C} ∩ Piagam (${B})`,
        conclusion: `Irisan ${C} dengan ${A} berprestasi masuk ke lingkaran Penerima Piagam yang seluruhnya wajib ${B}.`,
      }
    );

    // Pattern 3 (6 Menengah + 2 Sulit): Disjungsi / Kontraposisi Langsung
    c.pushQ(
      'Silogisme',
      i < 6 ? 'Menengah' : 'Sulit',
      `Jika pegawai menjadi ${A}, maka ia wajib ${B}. Jika pegawai ${B}, maka ia ditugaskan ${D}. Diketahui Arman tidak ditugaskan ${D}. Simpulan yang sahih adalah...`,
      `Arman bukan seorang ${A}`,
      [
        `Arman adalah ${A} yang baru dilantik`,
        `Arman ${B} meskipun tidak ditugaskan ${D}`,
        `Semua yang ditugaskan ${D} pasti adalah ${A}`,
        `Tidak dapat ditarik kesimpulan`,
      ],
      `Rantai implikasi: ${A} → ${B} → ${D}. Kontraposisinya: tidak ${D} → tidak ${B} → bukan ${A}. Karena Arman tidak ditugaskan ${D}, pasti Arman bukan ${A}.`,
      'Silogisme dan Penarikan Kesimpulan Logis',
      'Gabungkan silogisme hipotetis lalu terapkan Modus Tollens dari belakang.',
      i + 175,
      undefined,
      {
        kind: 'logic-flow',
        title: 'Rantai Silogisme & Kontraposisi',
        steps: [
          { label: `${A}` },
          { label: `Wajib ${B}` },
          { label: `Ditugaskan ${D}` },
        ],
        contrapositive: [
          { label: `Tidak ${D}`, sub: 'Fakta Arman' },
          { label: `Tidak ${B}` },
          { label: `Bukan ${A}`, sub: 'Kesimpulan' },
        ],
        conclusion: `Menarik mundur lewat kontraposisi rantai membuktikan Arman bukan ${A}.`,
      }
    );

    // Pattern 4 (8 Sulit): Ekuivalensi & Negasi Implikasi / De Morgan
    c.pushQ(
      'Silogisme',
      'Sulit',
      `Pernyataan yang ekuivalen (bernilai logika sama) dengan "Jika seseorang adalah ${A}, maka ia wajib ${B} atau ${E}" adalah...`,
      `Jika seseorang tidak ${B} dan tidak ${E}, maka ia bukan ${A}`,
      [
        `Jika seseorang tidak ${B} atau tidak ${E}, maka ia bukan ${A}`,
        `Jika seseorang ${B} dan ${E}, maka ia pasti ${A}`,
        `Seseorang adalah ${A}, dan ia tidak ${B} maupun ${E}`,
        `Jika seseorang bukan ${A}, maka ia tidak ${B} dan tidak ${E}`,
      ],
      `Bentuk awal: P → (Q ∨ R). Ekuivalen kontraposisinya adalah ~(Q ∨ R) → ~P. Menurut Hukum De Morgan, ~(Q ∨ R) ≡ ~Q ∧ ~R. Jadi: "Jika tidak ${B} dan tidak ${E}, maka bukan ${A}".`,
      'Silogisme dan Penarikan Kesimpulan Logis',
      'Ingat kontraposisi + De Morgan: P → (Q ∨ R) ekuivalen dengan (~Q ∧ ~R) → ~P.',
      i + 195,
      undefined,
      {
        kind: 'logic-flow',
        title: 'Ekuivalensi Kontraposisi + Hukum De Morgan',
        steps: [
          { label: `P: ${A}` },
          { label: `(Q ∨ R): ${B} ATAU ${E}` },
        ],
        contrapositive: [
          { label: `~Q ∧ ~R: Tidak ${B} DAN tidak ${E}`, sub: 'De Morgan ~(Q ∨ R)' },
          { label: `~P: Bukan ${A}`, sub: 'Kontraposisi setara' },
        ],
        conclusion: `Kata hubung "atau (∨)" pada negasi berubah menjadi "dan (∧)".`,
      }
    );

    // Pattern 5 (8 Sulit): Negasi Implikasi Majemuk
    c.pushQ(
      'Silogisme',
      'Sulit',
      `Ingkaran (negasi) yang tepat dari pernyataan "Jika ${C} mengikuti diklat, maka ia ${B} dan mampu ${D}" adalah...`,
      `${C} mengikuti diklat, tetapi ia tidak ${B} atau tidak mampu ${D}`,
      [
        `Jika ${C} tidak mengikuti diklat, maka ia tidak ${B} dan tidak mampu ${D}`,
        `${C} tidak mengikuti diklat, tetapi ia ${B} dan mampu ${D}`,
        `Jika ${C} mengikuti diklat, maka ia tidak ${B} dan tidak mampu ${D}`,
        `${C} mengikuti diklat dan tidak mampu ${D} meskipun tetap ${B}`,
      ],
      `Negasi dari implikasi P → (Q ∧ R) adalah P ∧ ~(Q ∧ R). Dengan Hukum De Morgan, ~(Q ∧ R) ≡ ~Q ∨ ~R. Jadi: P terjadi, namun Q tidak terjadi ATAU R tidak terjadi.`,
      'Silogisme dan Penarikan Kesimpulan Logis',
      'Negasi "Jika P maka Q" adalah "P dan bukan Q" (bukan kalimat "Jika... maka...").',
      i + 215,
      undefined,
      {
        kind: 'logic-flow',
        title: 'Negasi Implikasi: ~(P → (Q ∧ R)) ≡ P ∧ (~Q ∨ ~R)',
        steps: [
          { label: `P: ${C} ikut diklat`, sub: 'Tetap benar' },
          { label: `Q ∧ R: ${B} DAN ${D}` },
        ],
        contrapositive: [
          { label: `P terjadi (${C} ikut diklat)` },
          { label: `~Q ∨ ~R: Tidak ${B} ATAU tidak mampu ${D}`, sub: 'De Morgan ~(Q ∧ R)' },
        ],
        conclusion: `Ingkaran implikasi bukan lagi kalimat "Jika–Maka", melainkan contoh penyangkal: P terjadi tetapi akibatnya gagal.`,
      }
    );
  });

  // 3. ANALISIS / PENALARAN ANALITIS (30: 6 Mudah, 10 Menengah, 14 Sulit)
  const namesSets: Array<[string, string, string, string, string, string]> = [
    ['Andi', 'Budi', 'Citra', 'Deni', 'Eka', 'Farah'],
    ['Gilang', 'Hana', 'Ilham', 'Jihan', 'Kamal', 'Laila'],
    ['Miko', 'Nadia', 'Omar', 'Putri', 'Qori', 'Raka'],
    ['Sari', 'Taufik', 'Umar', 'Vina', 'Wawan', 'Yani'],
    ['Agus', 'Bela', 'Candra', 'Dewi', 'Eko', 'Fajar'],
    ['Bagas', 'Cintya', 'Dimas', 'Elsa', 'Fikri', 'Gita'],
  ];

  namesSets.forEach(([n1, n2, n3, n4, n5, n6], i) => {
    // 1. Mudah: Ranking 5 orang (variasi cepat)
    c.pushQ(
      'Analisis',
      'Mudah',
      `Lima peserta (${n1}, ${n2}, ${n3}, ${n4}, ${n5}) mengikuti lomba lari cepat. ${n2} finis lebih cepat dari ${n4} dan ${n5}. ${n1} finis paling awal. ${n3} finis tepat di antara ${n1} dan ${n2}. Jika ${n4} bukan yang paling lambat, siapakah yang finis pada urutan ke-3?`,
      n2,
      [n1, n3, n4, n5],
      `Urutan tercepat ke terlambat: 1. ${n1}, 2. ${n3} (di antara ${n1} dan ${n2}), 3. ${n2}, 4. ${n4} (bukan paling lambat), 5. ${n5}. Urutan ke-3 adalah ${n2}.`,
      'Penalaran Analitis (Urutan & Posisi)',
      'Kunci posisi terawal dulu lalu sisipkan syarat "tepat di antara".',
      i + 240,
      undefined,
      {
        kind: 'order-slots',
        title: 'Bagan Urutan Finis (Tercepat 1 → 5)',
        orientation: 'horizontal',
        slots: [
          { pos: 'Ke-1', label: n1 },
          { pos: 'Ke-2', label: n3 },
          { pos: 'Ke-3', label: n2, highlight: true },
          { pos: 'Ke-4', label: n4 },
          { pos: 'Ke-5', label: n5 },
        ],
        constraints: [
          `${n1} paling awal`,
          `${n3} tepat di antara ${n1} & ${n2}`,
          `${n4} lebih cepat dari ${n5}`,
        ],
      }
    );

    // 2. Menengah: Jadwal / Antrean bersyarat
    if (i < 5) {
      c.pushQ(
        'Analisis',
        'Menengah',
        `Dalam antrean loket 1 hingga 5 untuk ${n1}, ${n2}, ${n3}, ${n4}, dan ${n5}: ${n5} berada paling belakang. ${n2} tepat di depan ${n5}. ${n3} berada di loket paling awal. Jika ${n1} tidak tepat di belakang ${n3}, maka urutan ke-2 ditempati oleh...`,
        n4,
        [n1, n2, n3, n5],
        `Slot 1 = ${n3}, Slot 5 = ${n5}, Slot 4 = ${n2}. Tersisa slot 2 dan 3 untuk ${n1} & ${n4}. Karena ${n1} tidak tepat di belakang ${n3} (bukan slot 2), maka ${n1} di slot 3 dan ${n4} di slot 2.`,
        'Penalaran Analitis (Urutan & Posisi)',
        'Gunakan syarat larangan ("tidak tepat di belakang") untuk mengisi slot tersisa.',
        i + 260,
        undefined,
        {
          kind: 'order-slots',
          title: 'Bagan Antrean Loket 1 → 5',
          orientation: 'horizontal',
          slots: [
            { pos: 'Loket 1', label: n3 },
            { pos: 'Loket 2', label: n4, highlight: true },
            { pos: 'Loket 3', label: n1 },
            { pos: 'Loket 4', label: n2 },
            { pos: 'Loket 5', label: n5 },
          ],
          constraints: [
            `${n3} paling awal`,
            `${n2} tepat di depan ${n5}`,
            `${n1} ≠ Loket 2 (tidak tepat di belakang ${n3})`,
          ],
        }
      );
      c.pushQ(
        'Analisis',
        'Menengah',
        `Lima berkas (${n1}, ${n2}, ${n3}, ${n4}, ${n5}) ditumpuk dari bawah (1) ke atas (5). Berkas ${n1} di posisi tengah (3). ${n2} tepat di bawah ${n1}. ${n3} berada di paling atas. Jika ${n4} berada tepat di bawah ${n3}, di posisi manakah berkas ${n5}?`,
        'Posisi ke-1 (paling bawah)',
        ['Posisi ke-2', 'Posisi ke-3', 'Posisi ke-4', 'Posisi ke-5 (paling atas)'],
        `Slot 3 = ${n1}, Slot 2 = ${n2}, Slot 5 = ${n3}, Slot 4 = ${n4}. Satu-satunya posisi tersisa adalah posisi ke-1 (paling bawah) untuk ${n5}.`,
        'Penalaran Analitis (Urutan & Posisi)',
        'Gambar 5 kotak vertikal 1–5 agar posisi atas/bawah tidak tertukar.',
        i + 280,
        undefined,
        {
          kind: 'order-slots',
          title: 'Tumpukan Berkas (Atas 5 → Bawah 1)',
          orientation: 'vertical',
          slots: [
            { pos: '5 (Atas)', label: n3 },
            { pos: '4', label: n4 },
            { pos: '3 (Tengah)', label: n1 },
            { pos: '2', label: n2 },
            { pos: '1 (Bawah)', label: n5, highlight: true },
          ],
          constraints: [
            `${n3} paling atas, ${n4} tepat di bawah ${n3}`,
            `${n1} di tengah (3), ${n2} tepat di bawah ${n1}`,
          ],
        }
      );
    }

    // 3. Sulit (Model BKN: Meja Melingkar 6 Orang - 6 soal)
    c.pushQ(
      'Analisis',
      'Sulit',
      `Enam pegawai (${n1}, ${n2}, ${n3}, ${n4}, ${n5}, ${n6}) duduk mengelilingi meja bundar dan semua menghadap ke pusat meja. ${n1} duduk tepat berhadapan dengan ${n2}. ${n3} duduk tepat di sebelah kiri ${n1}, sedangkan ${n4} duduk tepat di sebelah kanan ${n1}. Jika ${n5} tidak duduk bersebelahan dengan ${n4}, siapakah yang duduk di antara ${n2} dan ${n4}?`,
      n6,
      [n1, n3, n5, n2],
      `Kunci ${n1} di posisi jam 12, maka ${n2} di seberangnya (jam 6). Menghadap pusat meja: kiri ${n1} (searah jarum jam) = jam 2 ditempati ${n3}; kanan ${n1} = jam 10 ditempati ${n4}. Tersisa kursi jam 4 (antara ${n3}–${n2}) dan jam 8 (antara ${n2}–${n4}). Karena ${n5} tidak bersebelahan dengan ${n4}, ${n5} di jam 4, sehingga yang duduk di antara ${n2} dan ${n4} (jam 8) adalah ${n6}.`,
      'Penalaran Analitis (Urutan & Posisi)',
      'Pada meja bundar menghadap ke dalam: sebelah kiri = searah jarum jam, sebelah kanan = berlawanan jarum jam.',
      i + 300,
      undefined,
      {
        kind: 'round-table',
        title: 'Denah Meja Bundar 6 Kursi (Hadap Pusat)',
        seats: [
          { label: n1 },
          { label: n3 },
          { label: n5 },
          { label: n2 },
          { label: n6, highlight: true },
          { label: n4 },
        ],
        oppositePairs: [[0, 3]],
        note: `${n1} (jam 12) ↔ ${n2} (jam 6). Kiri ${n1} = ${n3} (jam 2), kanan ${n1} = ${n4} (jam 10). Karena ${n5} ≠ dekat ${n4}, ${n5} di jam 4 dan ${n6} tepat di antara ${n2} & ${n4} (jam 8).`,
      }
    );

    // 4. Sulit (Model BKN: Pemilihan Tim & Syarat Implikasi Bersyarat - 6 soal)
    c.pushQ(
      'Analisis',
      'Sulit',
      `Akan dipilih tepat 4 anggota tim audit dari 6 kandidat (${n1}, ${n2}, ${n3}, ${n4}, ${n5}, ${n6}) dengan ketentuan: (1) Jika ${n1} dipilih, maka ${n2} wajib ikut; (2) ${n3} dan ${n4} tidak dapat dipilih bersamaan; (3) Jika ${n5} dipilih, maka ${n6} tidak boleh ikut. Apabila ${n1} dan ${n5} dipastikan terpilih, siapakah kandidat yang PASTI tidak masuk tim dan kandidat yang PASTI ikut?`,
      `${n6} pasti tidak ikut, dan ${n2} pasti ikut`,
      [
        `${n3} pasti tidak ikut, dan ${n6} pasti ikut`,
        `${n2} pasti tidak ikut, dan ${n4} pasti ikut`,
        `${n4} pasti tidak ikut, dan ${n3} pasti ikut`,
        `${n6} pasti ikut, dan ${n2} belum tentu ikut`,
      ],
      `Karena ${n1} dipilih, syarat (1) mewajibkan ${n2} ikut. Karena ${n5} dipilih, syarat (3) melarang ${n6} ikut. Sudah ada 3 anggota (${n1}, ${n2}, ${n5}). Satu kursi tersisa harus diisi tepat satu orang dari ${n3} atau ${n4} (karena syarat 2 melarang keduanya bersama). Maka ${n6} pasti tidak ikut dan ${n2} pasti ikut.`,
      'Penalaran Analitis (Urutan & Posisi)',
      'Tuliskan daftar YA dan TIDAK dari syarat langsung (implikasi) sebelum mengisi slot sisa.',
      i + 320,
      undefined,
      {
        kind: 'selection-matrix',
        title: 'Matriks Seleksi 4 Anggota dari 6 Kandidat',
        candidates: [
          { name: n1, status: 'yes', reason: 'Dipastikan terpilih' },
          { name: n2, status: 'yes', reason: `Wajib karena ${n1} ikut` },
          { name: n5, status: 'yes', reason: 'Dipastikan terpilih' },
          { name: n6, status: 'no', reason: `Gugur karena ${n5} ikut` },
          { name: n3, status: 'either', reason: `Salah satu (${n3}/${n4})` },
          { name: n4, status: 'either', reason: `Salah satu (${n3}/${n4})` },
        ],
        rules: [
          `1) ${n1} → ${n2}`,
          `2) ${n3} & ${n4} tak bersamaan`,
          `3) ${n5} → ~${n6}`,
        ],
        conclusion: `3 kursi pasti: ${n1}, ${n2}, ${n5}; kursi ke-4 dari {${n3}, ${n4}}. Jadi ${n6} pasti tidak ikut & ${n2} pasti ikut.`,
      }
    );

    // 5. Sulit (2 soal tambahan gedung bertingkat / usia HOTS untuk genap 14 Sulit)
    if (i < 2) {
      c.pushQ(
        'Analisis',
        'Sulit',
        `Gedung layanan memiliki 5 lantai (1–5) untuk divisi ${n1}, ${n2}, ${n3}, ${n4}, dan ${n5}. Divisi ${n1} berada tepat di atas ${n2}, tetapi tidak di lantai 5. Divisi ${n3} di lantai paling bawah. Jika divisi ${n4} berada dua lantai di atas ${n1}, maka divisi yang menempati lantai 4 adalah...`,
        n5,
        [n1, n2, n3, n4],
        `Lantai 1 = ${n3}. Karena ${n1} tepat di atas ${n2} dan ${n4} berada 2 lantai di atas ${n1}, posisi ${n1} minimal lantai 3 (agar ${n2} di lantai 2) dan maksimal lantai 3 (agar ${n4} di lantai 5). Jadi: Lantai 1=${n3}, Lantai 2=${n2}, Lantai 3=${n1}, Lantai 5=${n4}. Maka Lantai 4 ditempati ${n5}.`,
        'Penalaran Analitis (Urutan & Posisi)',
        'Uji batas posisi yang mungkin untuk pasangan berjarak "2 lantai di atas".',
        i + 340,
        undefined,
        {
          kind: 'order-slots',
          title: 'Denah Gedung 5 Lantai (Atas 5 → Bawah 1)',
          orientation: 'vertical',
          slots: [
            { pos: 'Lantai 5', label: n4 },
            { pos: 'Lantai 4', label: n5, highlight: true },
            { pos: 'Lantai 3', label: n1 },
            { pos: 'Lantai 2', label: n2 },
            { pos: 'Lantai 1', label: n3 },
          ],
          constraints: [
            `${n3} di Lantai 1`,
            `Blok ${n1} tepat di atas ${n2}`,
            `${n4} = posisi ${n1} + 2 lantai`,
          ],
        }
      );
    }
  });

  // 4. PEMAHAMAN BACAAN (30: 12 Mudah, 10 Menengah, 8 Sulit)
  const passages: Array<{
    text: string;
    q1: string;
    a1: string;
    d1: [string, string, string, string];
    e1: string;
    q2: string;
    a2: string;
    d2: [string, string, string, string];
    e2: string;
    diff1: 'Mudah' | 'Menengah' | 'Sulit';
    diff2: 'Mudah' | 'Menengah' | 'Sulit';
  }> = [
    {
      text: 'Integrasi tarif antara bus pengumpan dan kereta komuter di wilayah metropolitan berhasil meningkatkan jumlah penumpang harian sebesar 28% dalam enam bulan. Namun, keluhan mengenai keterlambatan jadwal pengumpan di jam sibuk masih menjadi pekerjaan rumah utama pengelola.',
      q1: 'Gagasan pokok kutipan teks di atas adalah...',
      a1: 'Integrasi tarif meningkatkan penumpang harian meski ketepatan jadwal pengumpan masih perlu diperbaiki',
      d1: [
        'Kereta komuter tidak lagi diminati masyarakat metropolitan',
        'Tarif transportasi publik dinaikkan 28% setiap enam bulan',
        'Seluruh keluhan penumpang sudah terselesaikan tuntas',
        'Bus pengumpan sebaiknya dihapus dari sistem transportasi',
      ],
      e1: 'Teks menekankan dua hal pokok: kenaikan penumpang 28% akibat integrasi tarif dan catatan perbaikan ketepatan jadwal.',
      q2: 'Simpulan tersirat yang paling sesuai dengan paragraf tersebut adalah...',
      a2: 'Keberhasilan kebijakan tarif perlu diimbangi peningkatan kedisiplinan jadwal operasional',
      d2: [
        'Penumpang tidak mempermasalahkan keterlambatan selama tarif murah',
        'Integrasi tarif hanya menguntungkan pengelola kereta komuter',
        'Jumlah penumpang akan turun apabila bus pengumpan tepat waktu',
        'Masalah jam sibuk telah selesai enam bulan yang lalu',
      ],
      e2: 'Paragraf menunjukkan keberhasilan tarif belum optimal karena masih ada keluhan jadwal di jam sibuk, sehingga kedisiplinan jadwal perlu dibenahi.',
      diff1: 'Mudah',
      diff2: 'Sulit',
    },
    {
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
      q2: 'Pernyataan yang BERTENTANGAN dengan isi teks di atas adalah...',
      a2: 'Akses internet desa otomatis melindungi seluruh pelaku usaha mikro dari penipuan daring',
      d2: [
        'Jaringan internet desa mempermudah komunikasi petani dengan pasar regional',
        'Pelaku usaha mikro tetap berisiko tertipu pinjaman ilegal jika minim literasi digital',
        'Pendampingan literasi keuangan digital penting bagi masyarakat desa',
        'Sebagian pelaku usaha mikro rentan terhadap skema pinjaman ilegal daring',
      ],
      e2: 'Teks menegaskan bahwa tanpa pendampingan literasi, sebagian pelaku usaha masih rentan tertipu—artinya internet tidak otomatis melindungi.',
      diff1: 'Mudah',
      diff2: 'Menengah',
    },
    {
      text: 'Program bank sampah tingkat rukun warga mampu mengurangi volume sampah plastik rumah tangga hingga 35% yang dikirim ke tempat pemrosesan akhir. Keberhasilan ini bergantung pada kedisiplinan pemilahan dari rumah serta kemitraan dengan industri daur ulang.',
      q1: 'Faktor penentu keberhasilan program bank sampah menurut bacaan adalah...',
      a1: 'Pemilahan sampah sejak dari rumah dan kemitraan dengan industri daur ulang',
      d1: [
        'Penutupan seluruh tempat pemrosesan akhir di perkotaan',
        'Pelarangan total seluruh kemasan makanan di pasar tradisional',
        'Pengiriman seluruh sampah plastik ke luar negeri',
        'Penggantian petugas kebersihan dengan mesin otomatis',
      ],
      e1: 'Kalimat kedua menyebut dua syarat utama: kedisiplinan pemilahan dari rumah dan kemitraan dengan industri daur ulang.',
      q2: 'Jika kemitraan dengan industri daur ulang terhenti, dampak paling logis sesuai bacaan adalah...',
      a2: 'Efektivitas pengurangan volume sampah plastik menuju tempat pemrosesan akhir terancam menurun',
      d2: [
        'Seluruh sampah plastik akan terurai alami dalam semalam',
        'Produksi plastik rumah tangga otomatis berhenti total',
        'Kedisiplinan warga memilah sampah tidak lagi relevan dengan apa pun',
        'Kapasitas tempat pemrosesan akhir bertambah dua kali lipat',
      ],
      e2: 'Karena keberhasilan program bergantung pada kemitraan industri daur ulang, terhentinya kemitraan akan menurunkan efektivitas pengurangan sampah.',
      diff1: 'Mudah',
      diff2: 'Sulit',
    },
    {
      text: 'Transisi energi menuju pembangkit terbarukan tidak hanya menuntut pembangunan panel surya atau turbin angin, tetapi juga pembaruan jaringan transmisi listrik pintar. Jaringan ini diperlukan untuk menyeimbangkan pasokan listrik yang sangat dipengaruhi kondisi cuaca.',
      q1: 'Mengapa jaringan transmisi listrik pintar dibutuhkan dalam transisi energi?',
      a1: 'Untuk menyeimbangkan fluktuasi pasokan energi terbarukan yang bergantung pada cuaca',
      d1: [
        'Untuk menggantikan seluruh pembangkit listrik dengan baterai kecil',
        'Agar panel surya dapat beroperasi di malam hari tanpa penyimpanan',
        'Untuk menghapus kebutuhan tenaga teknis di sektor kelistrikan',
        'Agar tarif listrik industri menjadi gratis sepenuhnya',
      ],
      e1: 'Kalimat kedua menjelaskan fungsi jaringan transmisi pintar untuk menyeimbangkan pasokan listrik yang dipengaruhi cuaca.',
      q2: 'Ide pokok paragraf tersebut adalah...',
      a2: 'Transisi energi terbarukan memerlukan pembangunan pembangkit sekaligus pembaruan jaringan transmisi pintar',
      d2: [
        'Panel surya dan turbin angin tidak dapat digunakan di negara tropis',
        'Kondisi cuaca tidak pernah memengaruhi pasokan listrik terbarukan',
        'Pembangunan pembangkit fosil jauh lebih murah daripada jaringan pintar',
        'Transisi energi cukup dilakukan dengan mengganti meteran rumah tangga',
      ],
      e2: 'Kalimat pertama merangkum keseluruhan isi: transisi energi butuh pembangkit terbarukan dan pembaruan jaringan transmisi pintar.',
      diff1: 'Mudah',
      diff2: 'Menengah',
    },
    {
      text: 'Digitalisasi arsip kepegawaian memangkas waktu pencarian berkas pensiun dari hitungan hari menjadi kurang dari tiga menit. Kendati demikian, keamanan siber dan pencadangan data berlapis wajib diprioritaskan agar dokumen negara tidak rentan terhadap kebocoran.',
      q1: 'Sikap penulis dalam paragraf tersebut adalah...',
      a1: 'Mendukung efisiensi digitalisasi arsip dengan menekankan pentingnya perlindungan keamanan data',
      d1: [
        'Menolak seluruh bentuk digitalisasi karena berisiko bocor',
        'Menganggap pencarian berkas manual jauh lebih cepat dan aman',
        'Menilai pencadangan data berlapis sebagai pemborosan anggaran',
        'Tidak peduli terhadap waktu pelayanan pengurusan berkas pensiun',
      ],
      e1: 'Penulis mengapresiasi efisiensi waktu (< 3 menit) namun mengingatkan prioritas keamanan siber dan pencadangan berlapis.',
      q2: 'Makna kata "pencadangan" pada teks di atas paling tepat merujuk pada...',
      a2: 'Penyalinan dan penyimpanan salinan data pada media terpisah sebagai pengaman',
      d2: [
        'Penghapusan berkas lama yang sudah melewati masa simpan',
        'Penguncian ruangan arsip fisik menggunakan gembok ganda',
        'Pencetakan ulang seluruh dokumen ke dalam bentuk buku besar',
        'Pembatasan jam operasional layanan administrasi pegawai',
      ],
      e2: 'Dalam konteks sistem informasi/arsip digital, pencadangan (backup) adalah pembuatan salinan pengaman data berlapis.',
      diff1: 'Menengah',
      diff2: 'Sulit',
    },
  ];

  passages.forEach((p, i) => {
    c.pushQ(
      'Pemahaman Bacaan',
      p.diff1,
      `Bacalah teks berikut:\n"${p.text}"\n${p.q1}`,
      p.a1,
      p.d1,
      p.e1,
      'Pemahaman Bacaan dan Ide Pokok',
      'Fokus pada gagasan utama dan kata penghubung pertentangan atau tujuan.',
      i + 360
    );
    c.pushQ(
      'Pemahaman Bacaan',
      p.diff2,
      `Cermati kutipan berikut:\n"${p.text}"\n${p.q2}`,
      p.a2,
      p.d2,
      p.e2,
      'Pemahaman Bacaan dan Ide Pokok',
      'Uji setiap opsi terhadap fakta dan hubungan sebab-akibat dalam teks.',
      i + 380
    );
  });

  const extraContexts = [
    'Layanan Kesehatan Primer',
    'Efisiensi Energi Gedung Publik',
    'Perpustakaan Keliling Desa',
    'Ketahanan Pangan Lokal',
    'Pendidikan Vokasi Daerah',
    'Konservasi Mangrove Pesisir',
    'Transparansi Anggaran Publik',
    'Keselamatan Kerja Konstruksi',
    'Pariwisata Berkelanjutan',
    'Pengendalian Inflasi Daerah',
  ];

  extraContexts.forEach((topic, i) => {
    const pct = 18 + (i % 6) * 4;
    const passage = `Penerapan tata kelola berbasis data pada program ${topic.toLowerCase()} mampu memangkas waktu tunggu proses administrasi hingga ${pct}%. Kendati demikian, pemutakhiran data lapangan secara berkala tetap mutlak diperlukan agar kebijakan yang diambil tepat sasaran dan tidak bias oleh data usang.`;
    c.pushQ(
      'Pemahaman Bacaan',
      i < 8 ? 'Mudah' : 'Menengah',
      `Bacalah kutipan:\n"${passage}"\nSimpulan paling logis dari bacaan tentang ${topic.toLowerCase()} adalah...`,
      `Efisiensi waktu sebesar ${pct}% pada ${topic.toLowerCase()} perlu dijaga melalui pembaruan data berkala`,
      [
        `Tata kelola berbasis data tidak berpengaruh pada kecepatan ${topic.toLowerCase()}`,
        `Pembaruan data lapangan tidak dibutuhkan lagi setelah sistem berjalan`,
        `Waktu tunggu layanan justru bertambah ${pct}% akibat pendataan`,
        `Seluruh program ${topic.toLowerCase()} harus dihentikan sementara`,
      ],
      `Bacaan menghubungkan efisiensi waktu tunggu (${pct}%) dengan keharusan pemutakhiran data berkala agar kebijakan tepat sasaran.`,
      'Pemahaman Bacaan dan Ide Pokok',
      'Gabungkan fakta kalimat pertama dengan syarat pada kalimat kedua.',
      i + 400
    );

    c.pushQ(
      'Pemahaman Bacaan',
      i < 5 ? 'Menengah' : 'Sulit',
      `Berdasarkan kutipan mengenai ${topic.toLowerCase()}:\n"${passage}"\nRisiko apabila pemutakhiran data lapangan berkala diabaikan adalah...`,
      'Kebijakan yang diambil berpotensi tidak tepat sasaran karena bertumpu pada data usang',
      [
        `Waktu tunggu administrasi berkurang melebihi ${pct}% secara otomatis`,
        'Seluruh sistem tata kelola berbasis data menjadi kebal terhadap kesalahan',
        'Program pelayanan masyarakat tidak lagi memerlukan evaluasi lapangan',
        'Kualitas keputusan meningkat tanpa pembaruan data apa pun',
      ],
      `Teks menyebut pemutakhiran data mutlak diperlukan "agar kebijakan tepat sasaran dan tidak bias oleh data usang". Bila diabaikan, kebijakan berisiko meleset.`,
      'Pemahaman Bacaan dan Ide Pokok',
      'Balikkan klausa tujuan ("agar X") untuk menemukan risiko bila syarat tidak terpenuhi.',
      i + 420
    );
  });

  return c.getItems();
}
