import type { Difficulty } from '../../types';
import { QuestionCollector, type RawQuestion } from './tiuUtils';

interface VerbalItemSpec {
  diff: Difficulty;
  q: string;
  correct: string;
  distractors: [string, string, string, string];
  exp: string;
  tip: string;
  visual?: Parameters<QuestionCollector['pushQ']>[10];
}

const ARGUMEN_ITEMS: VerbalItemSpec[] = [
  // 10 Mudah
  {
    diff: 'Mudah',
    q: 'Setelah Dinas Perhubungan memasang kamera tilang elektronik (ETLE) di 15 simpang utama, angka pelanggaran menerobos lampu merah turun 42% dalam tiga bulan. Kepala Dinas menyimpulkan kamera ETLE efektif menekan pelanggaran lampu merah. Pernyataan manakah yang PALING MEMPERKUAT simpulan tersebut?',
    correct:
      'Di lima simpang sejenis yang belum dipasangi kamera ETLE selama periode yang sama, angka pelanggaran lampu merah justru naik 6%.',
    distractors: [
      'Harga pengadaan kamera ETLE lebih mahal daripada pemasangan rambu lalu lintas konvensional.',
      'Sebagian pengendara motor mengeluhkan letak marka jalan yang mulai memudar.',
      'Kualitas resolusi kamera ETLE mampu menangkap pelat nomor pada malam hari.',
      'Jumlah kendaraan baru yang terdaftar di kota tersebut meningkat tipis tahun ini.',
    ],
    exp: 'Kehadiran kelompok pembanding (simpang tanpa ETLE yang pelanggarannya justru naik 6%) menyingkirkan kemungkinan bahwa penurunan pelanggaran terjadi secara umum di seluruh kota akibat faktor lain.',
    tip: 'Penguat argumen kebijakan paling ampuh adalah data kelompok kontrol tanpa kebijakan yang hasilnya tidak membaik.',
    visual: {
      kind: 'logic-flow',
      title: 'Validasi Kontrol Pembanding (ETLE)',
      steps: [
        { label: '15 Simpang + ETLE', sub: 'Pelanggaran turun 42%' },
        { label: '5 Simpang Tanpa ETLE', sub: 'Pelanggaran naik 6%' },
      ],
      conclusion: 'Perbedaan kontras pada kelompok pembanding memperkuat peran langsung kamera ETLE.',
    },
  },
  {
    diff: 'Mudah',
    q: 'Manajer pabrik melaporkan bahwa sejak jam istirahat siang diperpanjang 15 menit, jumlah produk cacat pada shift siang menurun drastis. Manajer menyimpulkan tambahan waktu istirahat menurunkan kecerobohan pekerja. Manakah yang PALING MEMPERLEMAH simpulan manajer?',
    correct:
      'Bersamaan dengan perubahan jam istirahat, seluruh mesin produksi lama diganti dengan mesin otomatis baru bersensor presisi tinggi.',
    distractors: [
      'Sebagian pekerja memanfaatkan tambahan 15 menit untuk makan siang di kantin pabrik.',
      'Target produksi harian pada shift pagi dan shift malam tetap sama.',
      'Biaya listrik pabrik meningkat sedikit karena mesin menyala lebih lama.',
      'Beberapa pekerja baru masih membutuhkan pelatihan pengoperasian alat keselamatan.',
    ],
    exp: 'Penggantian seluruh mesin lama dengan mesin otomatis presisi tinggi adalah sebab alternatif yang sangat kuat menjelaskan turunnya produk cacat tanpa bergantung pada tambahan waktu istirahat.',
    tip: 'Cari faktor perubahan besar lain yang terjadi pada waktu yang persis sama dengan kebijakan yang diklaim.',
  },
  {
    diff: 'Mudah',
    q: 'Sebuah perpustakaan daerah membuka layanan peminjaman buku digital gratis dan mencatat kunjungan fisik pembaca turun 28%. Pustakawan menyimpulkan minat membaca warga di daerah tersebut telah merosot. Manakah fakta yang PALING MEMPERLEMAH simpulan pustakawan?',
    correct:
      'Total unduhan dan peminjaman e-book oleh warga meningkat hingga tiga kali lipat melebihi jumlah penurunan kunjungan fisik.',
    distractors: [
      'Jam buka gedung perpustakaan tetap pukul 08.00 hingga 16.00 setiap hari kerja.',
      'Koleksi buku cetak sejarah lokal masih tersimpan rapi di lantai dua gedung.',
      'Biaya berlangganan server e-book ditanggung oleh anggaran pemerintah daerah.',
      'Sebagian pengunjung gedung perpustakaan datang untuk menggunakan ruang baca ber-AC.',
    ],
    exp: 'Penurunan kunjungan fisik tidak berarti minat baca turun jika warga justru beralih membaca jauh lebih banyak melalui layanan e-book yang baru dibuka.',
    tip: 'Perubahan saluran/medium konsumsi sering disalahartikan sebagai penurunan aktivitas total.',
  },
  {
    diff: 'Mudah',
    q: 'Survei internal perusahaan menunjukkan karyawan yang rutin berolahraga pagi memiliki skor produktivitas 20% lebih tinggi daripada karyawan yang tidak berolahraga pagi. Tim HR menyimpulkan olahraga pagi secara langsung meningkatkan produktivitas kerja. Pernyataan manakah yang PALING MEMPERKUAT klaim Tim HR?',
    correct:
      'Karyawan dengan beban kerja, jam tidur, dan jenjang jabatan serupa yang mengikuti program olahraga pagi mengalami lonjakan produktivitas dibanding bulan sebelumnya sebelum ikut program.',
    distractors: [
      'Perusahaan menyediakan fasilitas loker dan kamar mandi di dekat lapangan olahraga.',
      'Sebagian karyawan lebih menyukai olahraga bulu tangkis dibandingkan lari pagi.',
      'Karyawan divisi pemasaran memiliki target penjualan bulanan yang berbeda dengan divisi keuangan.',
      'Banyak artikel kesehatan di internet menyarankan olahraga minimal tiga kali sepekan.',
    ],
    exp: 'Membandingkan karyawan yang sama sebelum dan sesudah program dengan mengendalikan beban kerja, jam tidur, dan jabatan menutup variabel pengganggu serta membuktikan arah kausalitas.',
    tip: 'Penguat terbaik mengendalikan variabel perancu (confounder) seperti beban kerja dan pola tidur.',
  },
  {
    diff: 'Mudah',
    q: 'Kepala Sekolah mendapati siswa yang mengikuti bimbingan belajar tambahan di luar sekolah memperoleh nilai rata-rata ujian matematika lebih tinggi. Ia menyimpulkan bimbingan tambahan tersebut membuat pemahaman matematika siswa meningkat. Manakah yang PALING MEMPERLEMAH kesimpulan tersebut?',
    correct:
      'Siswa yang mendaftar ke bimbingan belajar tambahan sejak awal memang berasal dari kelompok peringkat sepuluh besar yang sudah menguasai materi dasar.',
    distractors: [
      'Biaya pendaftaran bimbingan belajar tambahan cukup terjangkau bagi orang tua murid.',
      'Jadwal bimbingan belajar dilaksanakan setiap hari Sabtu pagi selama dua jam.',
      'Sebagian guru sekolah juga mengajar mata pelajaran IPA di kelas yang sama.',
      'Buku latihan soal bimbingan belajar dicetak menggunakan kertas daur ulang.',
    ],
    exp: 'Adanya bias seleksi (peserta bimbel sejak awal adalah siswa peringkat atas) menjelaskan mengapa nilai rata-rata mereka tinggi tanpa membuktikan bimbel tersebut yang menaikkan kemampuan.',
    tip: 'Perbedaan kemampuan awal (selection bias) adalah pelemah klasik klaim efektivitas program.',
  },
  {
    diff: 'Mudah',
    q: 'Pemilik kafe menaikkan harga kopi susu sebesar 15% pada awal tahun dan pendapatan bulanannya tetap naik 12%. Ia menyimpulkan bahwa kenaikan harga tidak mengurangi jumlah pembeli. Asumsi manakah yang HARUS BENAR agar simpulan pemilik kafe sahih?',
    correct:
      'Tidak terjadi lonjakan penjualan produk nonkopi (seperti makanan berat atau kue) yang menutupi penurunan omzet kopi susu.',
    distractors: [
      'Harga biji kopi di pasar internasional diprediksi turun pada akhir tahun.',
      'Kafe tersebut memutar musik akustik setiap akhir pekan untuk menarik pengunjung.',
      'Sebagian pelanggan memesan kopi menggunakan aplikasi pesan-antar daring.',
      'Semua kafe pesaing di jalan yang sama buka hingga pukul sepuluh malam.',
    ],
    exp: 'Pendapatan bulanan total bisa naik meski pembeli kopi susu berkurang jika penjualan makanan atau menu lain melonjak. Maka asumsi tidak adanya kontribusi penutup dari menu lain wajib benar.',
    tip: 'Pendapatan total adalah agregat semua produk; cek kemungkinan kompensasi dari pos lain.',
  },
  {
    diff: 'Mudah',
    q: 'Data kepolisian menunjukkan jumlah kecelakaan lalu lintas di Jalan Raya K banyak terjadi pada pukul 13.00–15.00. Seorang pengamat menyimpulkan bahwa panas terik matahari siang hari adalah penyebab utama tingginya kecelakaan pada jam tersebut. Manakah pernyataan yang PALING MEMPERLEMAH simpulan pengamat?',
    correct:
      'Arus kendaraan niaga berat dan truk logistik baru diizinkan melintasi Jalan Raya K mulai pukul 13.00 sehingga kepadatan lalu lintas melonjak tiga kali lipat.',
    distractors: [
      'Suhu udara rata-rata di kota tersebut pada pukul 14.00 mencapai 33 derajat Celsius.',
      'Sebagian pengendara mobil pribadi menggunakan kaca film gelap untuk menahan sinar matahari.',
      'Trotoar di sepanjang Jalan Raya K telah dilengkapi pohon peneduh.',
      'Kecelakaan di jalan tol antarkota sering dipicu oleh pengemudi yang mengantuk.',
    ],
    exp: 'Lonjakan truk logistik dan kepadatan kendaraan sejak pukul 13.00 merupakan penyebab alternatif langsung yang menjelaskan naiknya angka kecelakaan dibanding sekadar suhu panas.',
    tip: 'Bandingkan faktor fisik (cuaca) dengan lonjakan paparan volume lalu lintas pada jam yang sama.',
  },
  {
    diff: 'Mudah',
    q: 'Setelah desa wisata menyediakan pembayaran QRIS di semua warung suvenir, pengeluaran rata-rata per wisatawan meningkat 25%. Kepala Desa menyatakan QRIS mempermudah transaksi sehingga wisatawan belanja lebih banyak. Manakah fakta yang PALING MEMPERKUAT pernyataan Kepala Desa?',
    correct:
      'Wisatawan yang membayar melalui QRIS tercatat membeli lebih banyak produk tambahan karena tidak dibatasi jumlah uang tunai di dompet mereka.',
    distractors: [
      'Spanduk petunjuk penggunaan QRIS dipasang di pintu masuk loket parkir desa wisata.',
      'Jumlah pedagang makanan tradisional di sekitar pantai bertambah lima kios.',
      'Koneksi internet seluler di wilayah kecamatan tersebut menggunakan menara pemancar baru.',
      'Sebagian pemilik warung suvenir juga menjual produknya melalui media sosial.',
    ],
    exp: 'Fakta ini menjelaskan mekanisme langsung bagaimana QRIS memicu kenaikan belanja (menghilangkan batas uang tunai yang dibawa), sehingga menjembatani premis ke kesimpulan.',
    tip: 'Bukti mekanisme kausal yang bekerja langsung di lapangan sangat memperkuat argumen.',
  },
  {
    diff: 'Mudah',
    q: 'Sebuah kota menerapkan denda tinggi bagi warga yang membuang sampah sembarangan, lalu menemukan jumlah sampah di sungai berkurang separuhnya dalam setahun. Aktivis berpendapat denda tersebut belum tentu menjadi penyebab berkurangnya sampah sungai. Fakta manakah yang PALING MENDUKUNG keraguan aktivis?',
    correct:
      'Pada tahun yang sama, pemerintah kota menambah 120 petugas kebersihan khusus sungai dan memasang jaring penahan sampah di seluruh hulu anak sungai.',
    distractors: [
      'Besaran denda yang ditetapkan dalam peraturan daerah tercantum pada papan pengumuman kelurahan.',
      'Beberapa warga masih memisahkan sampah plastik dan sampah organik di rumah.',
      'Sungai utama di kota tersebut digunakan sebagai sumber air baku perusahaan daerah air minum.',
      'Pengelolaan tempat pembuangan akhir membutuhkan anggaran operasional tahunan yang besar.',
    ],
    exp: 'Penambahan 120 petugas dan jaring penahan sampah menjelaskan mengapa volume sampah di sungai berkurang meskipun perilaku membuang sampah akibat denda belum tentu berubah.',
    tip: 'Keraguan atas efektivitas aturan hukum menguat bila ada intervensi teknis langsung di lapangan.',
  },
  {
    diff: 'Mudah',
    q: 'Seorang analis menyebut bahwa membaca berita melalui media sosial membuat generasi muda kurang memahami isu kebijakan publik. Manakah pernyataan yang PALING MEMPERLEMAH klaim analis tersebut?',
    correct:
      'Survei literasi nasional menunjukkan pembaca berita media sosial berusia muda memiliki skor pemahaman isu kebijakan publik setara atau lebih tinggi daripada pembaca surat kabar cetak.',
    distractors: [
      'Media sosial kerap menyajikan infografik berwarna yang menarik perhatian pengguna ponsel.',
      'Pelanggan surat kabar cetak sebagian besar berusia di atas empat puluh lima tahun.',
      'Banyak akun resmi kementerian yang rutin mengunggah siaran pers di media sosial.',
      'Durasi rata-rata pengguna media sosial menonton video pendek mencapai satu jam per hari.',
    ],
    exp: 'Bukti empiris langsung bahwa skor pemahaman generasi muda pembaca media sosial sama atau lebih tinggi daripada pembaca koran cetak langsung meruntuhkan klaim analis.',
    tip: 'Data perbandingan skor aktual antarkelompok adalah pematah paling telak terhadap generalisasi negatif.',
  },

  // 16 Menengah
  {
    diff: 'Menengah',
    q: 'Penelitian kesehatan menemukan bahwa penduduk pesisir yang mengonsumsi ikan laut minimal empat kali sepekan memiliki risiko penyakit jantung 30% lebih rendah. Peneliti menyimpulkan kandungan asam lemak omega-3 dalam ikan laut mencegah penyakit jantung. Manakah pernyataan yang PALING MEMPERLEMAH simpulan peneliti?',
    correct:
      'Penduduk pesisir yang gemar makan ikan laut tersebut juga hampir seluruhnya berprofesi sebagai pekerja fisik aktif dan jarang mengonsumsi makanan olahan tinggi gula dibanding penduduk kota.',
    distractors: [
      'Harga ikan laut segar di pasar pesisir jauh lebih murah daripada harga daging sapi.',
      'Beberapa jenis ikan laut dalam mengandung kadar merkuri jika perairannya tercemar limbah.',
      'Minyak ikan dalam bentuk kapsul suplemen banyak dijual di apotek perkotaan.',
      'Angka harapan hidup penduduk di pulau terpencil dipengaruhi pula oleh akses fasilitas kesehatan.',
    ],
    exp: 'Gaya hidup aktif fisik dan pola makan rendah gula olahan pada penduduk pesisir menjadi variabel pengganggu kuat yang bisa menjelaskan rendahnya risiko jantung, alih-alih semata-mata omega-3 ikan.',
    tip: 'Waspadai faktor gaya hidup penyerta (confounding lifestyle) dalam studi gizi observasional.',
    visual: {
      kind: 'logic-flow',
      title: 'Deteksi Variabel Pengganggu (Confounder)',
      steps: [
        { label: 'Korelasi Diamati', sub: 'Makan ikan 4×/pekan ↔ Risiko jantung −30%' },
        { label: 'Klaim Peneliti', sub: 'Omega-3 ikan laut adalah penyebab langsung' },
      ],
      contrapositive: [
        { label: 'Confounder', sub: 'Aktivitas fisik tinggi + rendah gula olahan pada kelompok sama' },
      ],
      conclusion: 'Efek protektif bisa berasal dari aktivitas fisik dan diet keseluruhan, bukan omega-3 semata.',
    },
  },
  {
    diff: 'Menengah',
    q: 'Sebuah maskapai menurunkan tarif bagasi tercatat menjadi gratis untuk menarik penumpang bisnis. Namun tiga bulan kemudian, tingkat ketepatan waktu keberangkatan pesawat turun dari 91% menjadi 74%. Direktur menyimpulkan kebijakan bagasi gratis memperlambat proses keberangkatan. Manakah fakta yang PALING MEMPERKUAT simpulan Direktur?',
    correct:
      'Jumlah koper yang masuk ruang kargo per penerbangan melonjak dua kali lipat sehingga petugas darat membutuhkan waktu muat-bongkar jauh lebih lama sebelum pintu pesawat ditutup.',
    distractors: [
      'Cuaca buruk dan kabut tebal melanda dua bandara penghubung utama selama dua pekan di bulan kedua.',
      'Penumpang kelas bisnis tetap memperoleh fasilitas ruang tunggu eksklusif di terminal keberangkatan.',
      'Maskapai pesaing justru menaikkan tarif bagasi berlebih pada rute penerbangan jarak jauh.',
      'Penjualan makanan di dalam kabin pesawat meningkat tipis selama periode promo.',
    ],
    exp: 'Fakta bahwa volume koper di ruang kargo naik 2× lipat dan memperlama proses muat-bongkar secara langsung membuktikan rantai sebab-akibat dari bagasi gratis menuju keterlambatan keberangkatan.',
    tip: 'Pilih opsi yang mengisi mata rantai mekanisme antara kebijakan dan dampak yang diamati.',
  },
  {
    diff: 'Menengah',
    q: 'Untuk mengurangi timbulan sampah plastik, supermarket mengganti kantong plastik gratis dengan kantong kertas berbayar. Pengamat lingkungan mengkritik kebijakan ini justru berpotensi memperburuk emisi karbon tahunan jika kantong kertas dipakai hanya sekali. Fakta manakah yang PALING MEMPERKUAT kritik pengamat?',
    correct:
      'Proses produksi dan transportasi satu kantong kertas menghasilkan emisi karbon tiga kali lebih besar daripada kantong plastik dan 85% pembelinya langsung membuang kantong kertas setelah sekali pakai.',
    distractors: [
      'Harga jual kantong kertas di kasir ditetapkan sebesar seribu rupiah per lembar.',
      'Kantong plastik tipis sering ditemukan menyumbat saluran drainase perkotaan saat hujan deras.',
      'Supermarket juga menyediakan tas belanja kain berukuran besar yang dijual terpisah.',
      'Sebagian konsumen memilih membawa kardus bekas sendiri dari area gudang supermarket.',
    ],
    exp: 'Dua angka kunci—jejak karbon produksi/distribusi 3× lebih besar dan tingkat pakai ulang sangat rendah (85% sekali buang)—langsung membenarkan prediksi naiknya emisi karbon total.',
    tip: 'Untuk argumen berbasis syarat ("jika dipakai sekali"), opsi yang membuktikan syarat itu benar-benar terjadi plus dampaknya adalah penguat terbaik.',
  },
  {
    diff: 'Menengah',
    q: 'Setelah jam operasional layanan tatap muka di kantor pajak daerah dibuka hingga hari Sabtu, total penerimaan pajak daerah kuartal itu naik 19%. Kepala Kantor menyimpulkan pembukaan layanan hari Sabtu memicu warga lebih rajin membayar pajak. Manakah yang PALING MEMPERLEMAH simpulan tersebut?',
    correct:
      'Pada kuartal tersebut pemerintah memberlakukan program pemutihan denda keterlambatan pajak yang hanya berlangsung selama sembilan puluh hari dan menarik ribuan wajib pajak membayar via transfer bank.',
    distractors: [
      'Jumlah petugas loket yang berjaga pada hari Sabtu lebih sedikit daripada hari Senin hingga Jumat.',
      'Banyak wajib pajak menanyakan prosedur balik nama kendaraan melalui pusat panggilan telepon.',
      'Gedung kantor pajak baru saja merenovasi ruang tunggu agar lebih ramah penyandang disabilitas.',
      'Tarif pajak kendaraan bermotor tidak mengalami perubahan persentase dibandingkan tahun sebelumnya.',
    ],
    exp: 'Program pemutihan denda terbatas waktu yang mendorong ribuan pembayar melalui transfer bank (tanpa datang hari Sabtu) menjadi penyebab alternatif jauh lebih kuat bagi lonjakan penerimaan kuartal itu.',
    tip: 'Cari kebijakan insentif paralel yang berlangsung pada kuartal yang sama dan tidak bergantung pada layanan tatap muka Sabtu.',
  },
  {
    diff: 'Menengah',
    q: 'Kota X mewajibkan pembangunan gedung baru menyediakan minimal 30% ruang terbuka hijau di lahannya untuk menurunkan suhu kawasan pusat kota. Setelah lima tahun, suhu siang hari pusat kota justru naik 0,7°C. Penentang aturan berkata aturan ruang hijau gagal menahan pemanasan mikro. Manakah fakta yang PALING MEMPERLEMAH argumen penentang aturan tersebut?',
    correct:
      'Model simulasi termal menunjukkan tanpa aturan 30% ruang hijau tersebut, suhu pusat Kota X akan naik sebesar 2,4°C akibat lonjakan kepadatan kendaraan dan AC gedung.',
    distractors: [
      'Beberapa gedung perkantoran menanam pohon palem hias di sepanjang trotoar depan lobi.',
      'Suhu rata-rata wilayah pegunungan di luar Kota X juga mengalami kenaikan tipis sebesar 0,2°C.',
      'Izin mendirikan bangunan untuk pusat perbelanjaan baru tetap memerlukan analisis dampak lalu lintas.',
      'Sebagian warga lebih memilih berolahraga di taman kota pada pagi hari dibandingkan sore hari.',
    ],
    exp: 'Argumen penentang mengabaikan kondisi kontrafaktual: aturan 30% ruang hijau berhasil menahan kenaikan suhu dari +2,4°C menjadi hanya +0,7°C, sehingga aturannya terbukti berdampak positif menahan pemanasan.',
    tip: 'Fakta pembanding kontrafaktual ("tanpa kebijakan ini kondisinya bakal jauh lebih buruk") ampuh membantah tuduhan kegagalan kebijakan.',
  },
  {
    diff: 'Menengah',
    q: 'Sebuah universitas menghapus syarat tes masuk terstandar (SAT/TPA) dengan alasan nilai rapor SMA sudah cukup memprediksi keberhasilan mahasiswa tahun pertama. Manakah asumsi yang HARUS BENAR agar alasan universitas tersebut dapat dipertanggungjawabkan secara objektif?',
    correct:
      'Standar penilaian dan integritas pemberian nilai rapor di berbagai SMA pengirim relatif konsisten sehingga angka rapor yang sama mencerminkan penguasaan akademik setara.',
    distractors: [
      'Biaya penyelenggaraan tes masuk terstandar setiap tahun memerlukan anggaran percetakan yang tinggi.',
      'Sebagian calon mahasiswa berasal dari keluarga berpenghasilan menengah ke bawah.',
      'Universitas tetap mewajibkan mahasiswa baru mengikuti orientasi pengenalan kampus selama tiga hari.',
      'Jumlah program studi sains dan teknik di universitas tersebut lebih banyak daripada program humaniora.',
    ],
    exp: 'Uji negasi: jika nilai rapor antar-SMA mengalami inflasi nilai atau ketimpangan standar yang parah, maka rapor dari dua sekolah berbeda tidak dapat dibandingkan secara adil untuk memprediksi kesiapan kuliah.',
    tip: 'Gunakan Tes Negasi: bila standar rapor antar sekolah tidak setara, klaim universitas langsung runtuh.',
  },
  {
    diff: 'Menengah',
    q: 'Data sebuah platform lokapasar menunjukkan penjual yang membalas pesan pembeli dalam waktu kurang dari lima menit memiliki tingkat konversi transaksi dua kali lebih tinggi. Tim edukasi menyarankan seluruh penjual memasang bot balas otomatis agar omzet langsung berlipat ganda. Manakah fakta yang PALING MEMPERLEMAH saran Tim edukasi?',
    correct:
      'Tingginya konversi transaksi pada penjual responsif terjadi karena mereka memberi solusi personal terkait kecocokan ukuran dan stok nyata, sedangkan bot otomatis hanya mengirim salam standar yang justru membuat pembeli membatalkan pesanan.',
    distractors: [
      'Beberapa penjual kecil mengelola toko daring sendirian sambil bekerja di kantor lain.',
      'Fitur bot balas otomatis tersedia gratis pada paket keanggotaan dasar penjual.',
      'Pembeli paling sering mengirimkan pertanyaan produk pada malam hari pukul 19.00–22.00.',
      'Lokapasar memberikan lencana khusus bagi toko yang memiliki tingkat pembatalan di bawah satu persen.',
    ],
    exp: 'Saran bot otomatis berasumsi kecepatan balasan semata yang menaikkan penjualan. Fakta ini mematahkan asumsi itu: faktor pendorong sebenarnya adalah jawaban personal substantif, bukan sekadar balasan cepat dari bot.',
    tip: 'Serang argumen rekomendasi alat dengan menunjukkan bahwa alat tersebut hanya meniru gejala permukaan, bukan substansi penyebabnya.',
  },
  {
    diff: 'Menengah',
    q: 'Laporan daerah menunjukkan desa-desa yang menerima dana pembangunan jalan beton mengalami peningkatan pendapatan petani sebesar 34%, sementara desa tanpa jalan beton hanya naik 5%. Penulis menyimpulkan pembangunan jalan beton menaikkan pendapatan petani. Manakah fakta yang PALING MEMPERLEMAH simpulan penulis?',
    correct:
      'Pemerintah daerah memprioritaskan pembangunan jalan beton hanya ke desa-desa yang sejak awal memiliki lahan perkebunan komoditas ekspor berharga tinggi.',
    distractors: [
      'Pengerjaan pengecoran jalan desa berlangsung selama empat bulan pada musim kemarau.',
      'Sebagian petani menggunakan sepeda motor beroda tiga untuk mengangkut pupuk ke sawah.',
      'Lebar badan jalan beton desa rata-rata dibangun empat meter sesuai standar teknis.',
      'Desa-desa di kawasan perbukitan membutuhkan biaya pengangkutan material semen lebih tinggi.',
    ],
    exp: 'Prioritas pembangunan jalan diberikan justru kepada desa yang sudah kaya komoditas ekspor menciptakan bias seleksi terbalik: bukan jalan beton yang menciptakan pendapatan tinggi, melainkan potensi pendapatan tinggi yang menarik proyek jalan.',
    tip: 'Kenali bias seleksi kebijakan: jika perlakuan diberikan khusus ke lokasi yang sejak awal unggul, dampaknya tidak bisa diklaim murni dari perlakuan.',
  },
  {
    diff: 'Menengah',
    q: 'Perusahaan logistik mengklaim penggantian armada kurir motor bensin ke motor listrik telah memangkas biaya energi per kilometer sebesar 65%. Namun seorang auditor keuangan menilai total biaya pengiriman per paket perusahaan itu tetap tidak turun signifikan. Fakta manakah yang PALING MENJELASKAN penilaian auditor tersebut?',
    correct:
      'Harga beli awal serta biaya sewa baterai motor listrik berikut penggantian suku cadang khususnya menaikkan biaya penyusutan bulanan sebesar angka yang hampir menyamai penghematan biaya bahan bakarnya.',
    distractors: [
      'Kecepatan maksimum motor listrik di jalan perkotaan dibatasi hingga enam puluh kilometer per jam.',
      'Armada truk antarkota berukuran besar milik perusahaan masih menggunakan bahan bakar solar.',
      'Stasiun pengisian daya di gudang cabang beroperasi mulai pukul 22.00 hingga subuh.',
      'Sebagian kurir menyukai motor listrik karena suara mesinnya lebih senyap saat mengantar paket malam.',
    ],
    exp: 'Biaya pengiriman per paket mencakup total biaya operasional termasuk penyusutan kendaraan dan sewa baterai, bukan hanya biaya energi listrik vs bensin per kilometer.',
    tip: 'Ketika dua angka tampak bertentangan (energi turun 65% vs biaya total tidak turun), cari pos biaya lain yang melonjak sebagai kompensasinya.',
  },
  {
    diff: 'Menengah',
    q: 'Sebuah klinik gigi mencatat pasien yang rutin menggunakan benang gigi (flossing) mengalami jauh lebih sedikit radang gusi. Dokter klinik itu menyimpulkan bahwa penggunaan benang gigi mencegah seluruh infeksi mulut. Apa kelemahan paling serius dalam kesimpulan dokter tersebut?',
    correct:
      'Dokter menggeneralisasi temuan khusus tentang "radang gusi" menjadi klaim luas atas "seluruh infeksi mulut", padahal benang gigi hanya menjangkau sela gusi dan bukan infeksi virus atau bakteri di tenggorokan serta lidah.',
    distractors: [
      'Dokter tidak mencantumkan merek benang gigi yang dijual di apotek sekitar klinik.',
      'Pasien anak-anak di bawah lima tahun biasanya belum mampu menggunakan benang gigi secara mandiri.',
      'Menyikat gigi dua kali sehari tetap disarankan oleh organisasi dokter gigi nasional.',
      'Biaya perawatan tambal gigi berlubang lebih tinggi daripada pemeriksaan rutin enam bulan.',
    ],
    exp: 'Kesalahan logika argumen berada pada lompatan cakupan: bukti hanya mencakup satu kondisi spesifik (radang gusi), tetapi simpulan melompat ke "seluruh infeksi mulut".',
    tip: 'Periksa selalu apakah kata ruang lingkup di simpulan lebih lebar secara tak berdasar daripada ruang lingkup di premis.',
  },
  {
    diff: 'Menengah',
    q: 'Setelah kantor kementerian menerapkan sistem kerja fleksibel dari mana saja (WFA) dua hari seminggu, tagihan listrik gedung kantor turun 32% dan indeks kepuasan pegawai naik menjadi 88%. Sekretaris Jenderal berargumen sistem WFA harus dipermanenkan karena jelas menghemat anggaran negara sekaligus menjaga kinerja. Manakah pernyataan yang PALING MEMPERLEMAH argumen Sekretaris Jenderal?',
    correct:
      'Selama uji coba WFA, waktu penyelesaian dokumen layanan lintas unit yang memerlukan koordinasi fisik meningkat dua kali lipat dan memicu penalti keterlambatan proyek.',
    distractors: [
      'Sebagian pegawai memilih bekerja dari kedai kopi atau ruang kerja bersama terdekat.',
      'Gedung kantor masih menggunakan sistem pendingin udara terpusat untuk tiga lantai utama.',
      'Tagihan air bulanan gedung juga mengalami penurunan sebesar 14% selama uji coba.',
      'Pegawai diwajibkan mengisi presensi lokasi melalui aplikasi kepegawaian setiap pagi.',
    ],
    exp: 'Argumen Sekjen mengklaim WFA "menjaga kinerja". Bukti bahwa waktu layanan lintas unit melambat 2× lipat hingga memicu penalti keterlambatan langsung meruntuhkan klaim terjaganya kinerja dan penghematan anggaran bersih.',
    tip: 'Identifikasi unsur ganda dalam simpulan (hemat + kinerja terjaga) dan pilih bukti yang memukul langsung sisi yang tidak terbukti.',
  },
  {
    diff: 'Menengah',
    q: 'Peneliti energi menemukan bahwa daerah yang memasang panel surya atap berskala rumah tangga mengalami puncak beban listrik malam hari yang hampir sama tingginya dengan sebelum pemasangan panel surya. Manakah fakta yang PALING TEPAT menjelaskan temuan paradoks tersebut?',
    correct:
      'Panel surya hanya memproduksi listrik pada siang hari saat matahari terik dan sebagian besar rumah tangga belum memiliki baterai penyimpan daya, sehingga pemakaian malam hari tetap bergantung penuh pada jaringan listrik PLN.',
    distractors: [
      'Biaya pemasangan panel surya atap mengalami penurunan dalam lima tahun terakhir.',
      'Pembersihan debu pada permukaan panel surya dianjurkan setiap dua minggu sekali.',
      'Penggunaan lampu LED di ruang keluarga mengonsumsi daya lebih kecil daripada pendingin udara.',
      'Wilayah yang memiliki curah hujan tinggi cenderung menghasilkan radiasi surya tahunan lebih rendah.',
    ],
    exp: 'Tanpa baterai penyimpanan, produksi surya siang hari tidak bisa digeser ke beban puncak malam hari, sehingga beban puncak malam tidak berubah.',
    tip: 'Dalam soal "menjelaskan paradoks", cari mekanisme teknis yang membuat kedua fakta benar bersamaan.',
  },
  {
    diff: 'Menengah',
    q: 'Seorang pakar pendidikan mengklaim bahwa memperpanjang durasi belajar di sekolah selama 90 menit setiap hari akan otomatis meningkatkan kemampuan literasi siswa. Pernyataan manakah yang PALING MEMPERKUAT efektivitas kebijakan perpanjangan waktu tersebut jika diterapkan?',
    correct:
      'Uji coba di 20 sekolah percontohan yang mengalokasikan tambahan 90 menit khusus untuk diskusi bacaan terbimbing menunjukkan kenaikan skor literasi 24% lebih tinggi daripada sekolah tanpa tambahan waktu dengan kualitas guru setara.',
    distractors: [
      'Sekolah yang memperpanjang jam belajar perlu menyediakan waktu istirahat tambahan bagi siswa.',
      'Beberapa negara maju memiliki total jam sekolah tahunan yang lebih pendek dengan hasil literasi tinggi.',
      'Orang tua siswa menyambut baik jadwal pulang sore karena bertepatan dengan jam pulang kerja.',
      'Kurikulum nasional terbaru menekankan pentingnya penguasaan keterampilan numerasi dan literasi.',
    ],
    exp: 'Hasil uji coba terkontrol di 20 sekolah (kualitas guru setara, ada pembanding tanpa tambahan waktu, dan kenaikan literasi nyata 24%) secara empiris memperkuat klaim manfaat perpanjangan jam.',
    tip: 'Bukti eksperimen lapangan berpembanding setara selalu lebih kuat daripada opini atau kecocokan jadwal.',
  },
  {
    diff: 'Menengah',
    q: 'Kepala Dinas Pariwisata berpendapat bahwa penggratisan tiket masuk museum daerah selama satu bulan akan meningkatkan pendapatan pedagang kuliner di sekitar museum karena jumlah pengunjung museum diperkirakan naik tiga kali lipat. Manakah asumsi terpenting yang mendasari pendapat Kepala Dinas?',
    correct:
      'Pengunjung tambahan yang datang karena tiket museum gratis bersedia membelanjakan uangnya di lapak kuliner sekitar museum dan tidak sekadar melihat museum lalu langsung pulang.',
    distractors: [
      'Museum daerah memiliki koleksi benda bersejarah dari abad ketujuh belas yang terawat baik.',
      'Jam buka lapak kuliner di sekitar museum dimulai sejak pukul sepuluh pagi hingga malam.',
      'Biaya kebersihan halaman museum ditanggung oleh anggaran rutin Dinas Pariwisata.',
      'Pengunjung museum pada hari kerja didominasi oleh rombongan pelajar sekolah dasar.',
    ],
    exp: 'Jika pengunjung pemburu tiket gratis datang membawa bekal sendiri atau langsung pulang tanpa jajan (negasi opsi benar), kenaikan pengunjung 3× lipat tidak akan menaikkan omzet pedagang kuliner.',
    tip: 'Hubungkan target akibat ("pendapatan kuliner naik") dengan perilaku spesifik aktor penyebabnya ("pengunjung gratis berbelanja").',
  },
  {
    diff: 'Menengah',
    q: 'Sebuah kota menerapkan sistem satu arah di pusat kota untuk mengurangi kemacetan. Sebulan kemudian, kecepatan rata-rata kendaraan di ruas jalan pusat kota naik dari 14 km/jam menjadi 26 km/jam. Manakah fakta yang PALING MEMPERLEMAH klaim bahwa sistem satu arah berhasil menuntaskan kemacetan kota?',
    correct:
      'Volume antrean kendaraan yang memutar arah berpindah menumpuk di seluruh jalan lingkar penyangga sehingga rata-rata waktu tempuh perjalanan total warga dari asal ke tujuan justru bertambah 15 menit.',
    distractors: [
      'Rambu petunjuk sistem satu arah telah dipasang dengan ukuran huruf besar di setiap persimpangan.',
      'Pengemudi taksi daring membutuhkan pembaruan peta navigasi dalam minggu pertama penerapan.',
      'Jumlah pejalan kaki yang melintasi trotoar pusat kota tetap ramai pada sore hari.',
      'Penerangan jalan umum di ruas satu arah baru saja diganti menjadi lampu hemat energi.',
    ],
    exp: 'Meskipun kecepatan di segmen jalan satu arah meningkat, memindahkan kemacetan ke jalan lingkar dan menambah total waktu perjalanan 15 menit membuktikan kemacetan kota secara keseluruhan justru memburuk.',
    tip: 'Periksa efek pemindahan masalah (spillover): perbaikan di satu ruas lokal bisa merusak kinerja sistem total.',
  },
  {
    diff: 'Menengah',
    q: 'Analisis statistik menunjukkan toko roti yang memajang daftar kalori di setiap kemasan mencatat penurunan penjualan kue tinggi gula sebesar 18%. Ahli gizi menyimpulkan transparansi label kalori efektif mendorong konsumen memilih makanan lebih sehat. Manakah fakta yang PALING MEMPERKUAT simpulan ahli gizi?',
    correct:
      'Di toko yang sama, penjualan roti gandum utuh dan varian rendah gula yang turut dipasangi label kalori meningkat sebesar 22% sementara total seluruh pelanggan toko tetap stabil.',
    distractors: [
      'Pencetakan stiker informasi kalori pada plastik kemasan membutuhkan tambahan biaya cetak tipis.',
      'Sebagian pembeli tidak membaca keterangan komposisi bahan pengawet di bagian belakang bungkus.',
      'Toko roti pesaing belum menerapkan kebijakan pencantuman angka kalori pada produknya.',
      'Harga jual kue cokelat krim tidak mengalami kenaikan sejak tahun lalu.',
    ],
    exp: 'Jika penjualan kue tinggi gula turun 18% sekaligus roti gandum rendah gula naik 22% dengan jumlah pelanggan total stabil, artinya konsumen benar-benar bergeser ke opsi lebih sehat, bukan sekadar berhenti belanja di toko itu.',
    tip: 'Efek substitusi ke alternatif sehat saat jumlah pelanggan konstan membuktikan perubahan perilaku pilihan konsumen.',
  },

  // 14 Sulit
  {
    diff: 'Sulit',
    q: 'Kementerian Kesehatan mencatat bahwa kabupaten yang memiliki jumlah dokter spesialis terbanyak justru melaporkan angka kejadian kanker stadium awal paling tinggi secara nasional. Seorang komentator menyimpulkan tingginya jumlah dokter spesialis di suatu daerah tidak membantu menekan kasus kanker. Manakah pernyataan yang PALING TEPAT membantah kesimpulan komentator tersebut?',
    correct:
      'Ketersediaan dokter spesialis dan alat skrining lengkap membuat kasus kanker stadium awal lebih cepat terdeteksi dan tercatat secara medis, sedangkan di daerah minim spesialis kasus baru terdeteksi saat sudah terlambat.',
    distractors: [
      'Pendapatan asli daerah kabupaten dengan banyak dokter spesialis umumnya lebih tinggi.',
      'Sebagian warga dari kabupaten terpencil memilih berobat menggunakan transportasi darat ke ibu kota provinsi.',
      'Biaya operasi pengobatan kanker stadium lanjut jauh lebih mahal daripada pencegahan dini.',
      'Program jaminan kesehatan nasional menanggung seluruh tindakan kemoterapi sesuai kelas kepesertaan.',
    ],
    exp: 'Tingginya "kasus stadium awal yang dilaporkan" bukanlah kegagalan kesehatan, melainkan keberhasilan deteksi dini (ascertainment bias) berkat hadirnya dokter spesialis, berlawanan dengan kesimpulan komentator.',
    tip: 'Bedakan antara "peningkatan kejadian penyakit nyata" dan "peningkatan angka deteksi/pelaporan kasus".',
    visual: {
      kind: 'logic-flow',
      title: 'Deteksi Bias Pelaporan (Detection Bias)',
      steps: [
        { label: 'Fakta Data', sub: 'Dokter spesialis banyak ↔ Angka temuan stadium awal tinggi' },
        { label: 'Keliru Tafsir', sub: 'Komentator mengira dokter tidak menekan kasus' },
      ],
      contrapositive: [
        { label: 'Mekanisme Nyata', sub: 'Banyak spesialis = skrining & diagnosis dini berjalan optimal' },
      ],
      conclusion: 'Temuan stadium awal yang tinggi justru indikator keberhasilan deteksi dini, bukan kegagalan.',
    },
  },
  {
    diff: 'Sulit',
    q: 'Sebuah studi menyimpulkan bahwa pekerja yang membalas email kerja di luar jam kantor mengalami tingkat stres 35% lebih tinggi. Penulis artikel menyarankan perusahaan memblokir akses server email di malam hari untuk menjamin stres kerja pegawai turun drastis. Manakah fakta yang PALING MEMPERLEMAH efektivitas saran penulis?',
    correct:
      'Pekerja yang paling sering membalas email malam hari adalah mereka yang memang memegang tenggat beban kerja harian berlebih; jika server email diblokir tanpa mengurangi beban tugasnya, kecemasan mereka terhadap pekerjaan terbengkalai keesokan paginya justru melonjak.',
    distractors: [
      'Sebagian pekerja menggunakan ponsel pribadi untuk mengakses aplikasi perbankan di malam hari.',
      'Pemblokiran akses server email secara teknis hanya memerlukan pengaturan jadwal pada sistem TI kantor.',
      'Beberapa negara Eropa telah menerbitkan undang-undang mengenai hak pekerja untuk memutus koneksi digital.',
      'Pekerja paruh waktu jarang menerima email koordinasi mendadak pada akhir pekan.',
    ],
    exp: 'Akar masalahnya bukan akses email malam itu sendiri, melainkan beban tugas berlebihan yang memaksa email dibalas malam hari. Memblokir gejalanya tanpa memangkas beban kerja tidak menurunkan stres—justru bisa menaikkan kecemasan.',
    tip: 'Saran kebijakan lemah apabila hanya melarang perilaku gejala sementara pemicu strukturalnya dibiarkan utuh.',
  },
  {
    diff: 'Sulit',
    q: 'Pemerintah menerapkan subsidi bunga 0% bagi kredit kendaraan bermotor listrik dengan target mengurangi konsumsi BBM nasional dalam dua tahun. Namun pengamat transportasi berpendapat kebijakan ini hanya akan sedikit menurunkan konsumsi BBM kecuali diiringi kebijakan tambahan. Fakta manakah yang PALING MENDUKUNG pendapat pengamat?',
    correct:
      'Sekitar 82% pembeli kendaraan listrik bersubsidi tersebut tetap mempertahankan mobil bensin lamanya untuk perjalanan luar kota dan hanya memakai kendaraan listrik sebagai kendaraan cadangan jarak pendek.',
    distractors: [
      'Harga listrik untuk pengisian baterai di rumah tangga golongan daya tinggi tidak disubsidi.',
      'Desain interior kendaraan listrik keluaran terbaru dilengkapi layar navigasi sentuh berukuran lebar.',
      'Bengkel resmi kendaraan listrik saat ini baru terkonsentrasi di sepuluh kota besar.',
      'Subsidi bunga kredit kendaraan listrik berlaku bagi pembeli perorangan maupun badan usaha.',
    ],
    exp: 'Jika 82% pembeli sekadar menambah kendaraan baru tanpa memensiunkan atau mengganti porsi kilometer mobil bensinnya (terutama jarak jauh), substitusi konsumsi BBM menjadi sangat kecil.',
    tip: 'Efek substitusi gagal apabila produk baru menjadi barang tambahan (komplementer), bukan pengganti barang lama.',
  },
  {
    diff: 'Sulit',
    q: 'Dalam dua tahun terakhir, tingkat kelulusan mahasiswa tepat waktu di Fakultas Teknik naik dari 62% menjadi 81% setelah diberlakukan penghapusan kewajiban skripsi dan diganti proyek kelompok. Dekan menyimpulkan sistem proyek kelompok membuat mahasiswa lebih cepat menguasai kompetensi teknik secara setara dengan kualitas lulusan sebelumnya. Manakah yang PALING MEMPERLEMAH klaim "kualitas kompetensi setara" dari Dekan?',
    correct:
      'Dalam proyek kelompok beranggotakan lima orang tanpa ujian lisan individual, banyak anggota pasif dapat lulus hanya dengan menumpang kontribusi rekan satu timnya dan gagal lolos uji kompetensi teknis saat rekrutmen industri.',
    distractors: [
      'Masa pengerjaan proyek kelompok ditetapkan maksimal satu semester pada tahun keempat perkuliahan.',
      'Biaya bimbingan tugas akhir dosen menurun karena jumlah berkas yang diperiksa lebih ringkas.',
      'Beberapa fakultas non-teknik di universitas yang sama masih mempertahankan format skripsi tertulis.',
      'Mahasiswa tingkat akhir kini memiliki lebih banyak waktu luang untuk mengikuti kegiatan organisasi kampus.',
    ],
    exp: 'Bukti masalah penunggang gratis (free-rider) tanpa evaluasi individu dan kegagalan uji teknis saat rekrutmen industri langsung meruntuhkan klaim bahwa tingkat kelulusan tinggi mencerminkan penguasaan kompetensi setara.',
    tip: 'Jika simpulan mengandung dua klaim (kecepatan lulus DAN kesetaraan mutu), uji apakah kenaikan angka justru mengorbankan standar mutu.',
  },
  {
    diff: 'Sulit',
    q: 'Sebuah lembaga survei membandingkan dua kelompok petani kopi: kelompok A menjual langsung ke eksportir lewat aplikasi digital dan memperoleh harga jual 22% lebih tinggi dibanding kelompok B yang menjual lewat tengkulak desa. Lembaga tersebut menyimpulkan setiap petani kopi akan meningkatkan keuntungan bersih 22% bila langsung beralih ke aplikasi digital. Kesalahan logika terbesar apa yang mengancam simpulan tersebut?',
    correct:
      'Lembaga mengabaikan biaya penyortiran standar ekspor, pengemasan khusus, risiko gagal bayar/retur barang ditolak eksportir, dan bunga pinjaman modal yang selama ini ditanggung tengkulak sehingga selisih harga jual kotor tidak otomatis sama dengan keuntungan bersih.',
    distractors: [
      'Aplikasi digital penjualan komoditas perkebunan membutuhkan ponsel pintar dengan sistem operasi terbaru.',
      'Sebagian eksportir kopi menginginkan pasokan biji kopi jenis arabika dari dataran tinggi.',
      'Tengkulak desa telah beroperasi selama puluhan tahun di wilayah sentra perkebunan tersebut.',
      'Harga kopi berjangka di bursa komoditas dunia berfluktuasi setiap kuartal.',
    ],
    exp: 'Argumen mencampuradukkan "harga jual kotor (+22%)" dengan "keuntungan bersih (+22%)" dan mengabaikan fungsi biaya logistik, sortir, dan risiko yang sebelumnya diserap perantara.',
    tip: 'Perbedaan Kenaikan Pendapatan Kotor vs Keuntungan Bersih (Net Profit) adalah jebakan analitis paling sering muncul.',
  },
  {
    diff: 'Sulit',
    q: 'Ketika bank sentral menaikkan suku bunga acuan untuk meredam inflasi, data kuartal pertama masih menunjukkan harga barang konsumsi naik 0,8%. Sejumlah pengamat langsung menyimpulkan kenaikan suku bunga tidak mampu mengendalikan inflasi. Manakah kritik paling tepat terhadap kesimpulan pengamat tersebut?',
    correct:
      'Transmisi kebijakan moneter ke sektor riil lazimnya memiliki jeda waktu (time lag) tiga hingga enam kuartal, dan tanpa kenaikan suku bunga tersebut laju inflasi kuartal pertama diproyeksikan dapat melampaui 2%.',
    distractors: [
      'Rapat dewan gubernur bank sentral dilaksanakan secara rutin setiap bulan untuk meninjau kondisi likuiditas.',
      'Sebagian bank umum menawarkan promo bunga deposito berjangka bagi nasabah prioritas.',
      'Kenaikan harga pangan musiman sering terjadi menjelang hari besar keagamaan nasional.',
      'Nilai tukar mata uang regional turut dipengaruhi oleh pergerakan arus modal portofolio asing.',
    ],
    exp: 'Kritik tersebut menunjukkan dua cacat sekaligus: mengabaikan jeda transmisi kebijakan moneter dan mengabaikan laju inflasi kontrafaktual seandainya bunga tidak dinaikkan.',
    tip: 'Perhatikan jeda waktu efek kebijakan (policy lag) saat menilai hasil jangka sangat pendek.',
  },
  {
    diff: 'Sulit',
    q: 'Penelitian psikologi menunjukkan anak-anak yang memiliki lebih dari 100 buku di rumah rata-rata meraih skor tes membaca lebih tinggi di sekolah dasar. Sebagian pembuat kebijakan mengusulkan program pembagian 100 buku gratis ke setiap rumah tangga sebagai cara paling menentukan untuk mendongkrak skor membaca anak. Manakah pernyataan yang PALING MEMPERLEMAH keyakinan atas efektivitas tunggal program tersebut?',
    correct:
      'Jumlah buku di rumah hanyalah penanda dari kebiasaan orang tua yang berpendidikan tinggi dan rutin meluangkan waktu membacakan cerita sejak balita; sekadar menaruh 100 buku di rumah tanpa pendampingan budaya baca keluarga terbukti tidak mengubah skor membaca.',
    distractors: [
      'Biaya pencetakan dan distribusi seratus buku per rumah tangga memerlukan anggaran logistik yang besar.',
      'Banyak rumah tangga di perkotaan berukuran sempit sehingga tidak memiliki rak buku besar.',
      'Toko buku daring memberikan potongan ongkos kirim untuk pembelian paket buku anak.',
      'Penerbit buku anak sering menyertakan ilustrasi penuh warna pada setiap halaman cerita.',
    ],
    exp: 'Menjelaskan bahwa jumlah buku hanyalah variabel proksi (indikator) budaya baca orang tua—ditambah bukti bahwa menaruh buku tanpa pendampingan tidak menaikkan skor—secara telak meruntuhkan kebijakan bagi buku semata.',
    tip: 'Bedakan variabel penyebab sejati dari sekadar variabel proksi (proxy indicator) lingkungan keluarga.',
  },
  {
    diff: 'Sulit',
    q: 'Kota W membangun jalan tol lingkar luar untuk mengurangi kemacetan jalan arteri kota. Pada bulan ke-12 setelah tol beroperasi, volume kendaraan di jalan arteri ternyata kembali sama padatnya seperti sebelum ada jalan tol. Pakar tata kota menyatakan fenomena ini BUKAN bukti bahwa jalan tol tidak terpakai oleh pengguna lama, melainkan akibat "permintaan terinduksi" (induced demand). Manakah fakta yang PALING MENDUKUNG penjelasan pakar?',
    correct:
      'Data gerbang tol menunjukkan puluhan ribu kendaraan benar-benar berpindah ke jalan tol, namun lancarnya jalan arteri pada bulan-bulan awal langsung mendorong warga yang sebelumnya naik kereta komuter atau bekerja dari rumah kembali membawa mobil pribadi lewat arteri.',
    distractors: [
      'Tarif tol lingkar luar ditetapkan berdasarkan jarak tempuh dan golongan kendaraan.',
      'Sebagian rambu petunjuk arah menuju pintu masuk tol masih tertutup dahan pohon rindang.',
      'Proyek pembangunan jalan tol lingkar luar memakan waktu pengerjaan konstruksi selama tiga tahun.',
      'Pemerintah daerah berencana mengecat ulang jembatan layang di pusat kota.',
    ],
    exp: 'Fakta perpindahan nyata ke tol diikuti masuknya pengguna baru (latent commuters yang sebelumnya naik kereta) ke jalan arteri tepat membuktikan mekanisme induced demand.',
    tip: 'Dalam menjelaskan mekanisme sistem dinamis, pilih bukti yang melacak arus keluar sekaligus arus masuk pengganti.',
  },
  {
    diff: 'Sulit',
    q: 'Data klaim asuransi kesehatan perusahaan menunjukkan peserta program skrining kesehatan tahunan justru mengeluarkan total biaya rawat inap 12% lebih rendah selama lima tahun berikutnya dibanding peserta yang menolak skrining, sekalipun biaya awal program skrining cukup besar. Direktur Keuangan tetap menolak mendanai program skrining wajib dengan alasan penghematan biaya klaim itu hanya ilusi. Argumen manakah yang PALING KUAT membenarkan keraguan Direktur Keuangan?',
    correct:
      'Kelompok yang bersedia ikut skrining sukarela adalah karyawan yang sejak awal sadar kesehatan, rutin berolahraga, dan tidak merokok; jadi bukan program skriningnya yang menurunkan biaya rawat inap, melainkan gaya hidup sehat peserta sukarela tersebut.',
    distractors: [
      'Pelaksanaan skrining kesehatan tahunan memakan waktu setengah hari kerja bagi setiap karyawan.',
      'Beberapa klinik mitra asuransi terletak agak jauh dari kawasan pergudangan cabang.',
      'Hasil laboratorium skrining kesehatan dikirimkan langsung ke alamat email pribadi peserta.',
      'Premi asuransi kesehatan perusahaan direnegosiasi ulang setiap dua tahun sekali.',
    ],
    exp: 'Ini adalah jebakan klasik Healthy User Bias dalam studi sukarela: peserta yang sukarela ikut skrining memang kelompok berisiko rendah sejak awal, sehingga mewajibkan skrining ke seluruh karyawan belum tentu menghasilkan penghematan klaim serupa.',
    tip: 'Healthy-user bias menjelaskan mengapa partisipan sukarela program preventif tampak selalu lebih sehat.',
  },
  {
    diff: 'Sulit',
    q: 'Sebuah daerah menetapkan tarif parkir progresif lima kali lipat di kawasan pusat bisnis dan dalam dua pekan tingkat keterisian gedung parkir turun 45%. Dinas Pendapatan khawatir kebijakan tersebut gagal karena jumlah mobil yang parkir anjlok tajam, sedangkan Dinas Perhubungan justru mengklaim kebijakan berhasil mencapai tujuannya. Asumsi apa yang membedakan tolok ukur keberhasilan Dinas Perhubungan?',
    correct:
      'Tujuan utama tarif parkir progresif bagi Dinas Perhubungan adalah menekan volume kendaraan pribadi yang masuk dan meningkatkan perputaran ruang parkir jangka pendek, bukan memaksimalkan jumlah pendapatan retribusi parkir.',
    distractors: [
      'Petugas parkir resmi menggunakan mesin cetak karcis elektronik bertenaga baterai.',
      'Sebagian pemilik gedung perkantoran menyediakan fasilitas parkir bawah tanah khusus direksi.',
      'Tarif parkir sepeda motor di kawasan yang sama juga dinaikkan sebesar seribu rupiah per jam.',
      'Penurunan keterisian parkir terjadi paling mencolok pada hari kerja Senin sampai Kamis.',
    ],
    exp: 'Pertentangan penilaian terjadi karena tolok ukur berbeda: Dinas Pendapatan mengukur volume/retribusi, sedangkan Dinas Perhubungan mengukur pengurangan arus mobil pribadi dan perputaran slot parkir.',
    tip: 'Saat dua pihak menafsirkan angka yang sama secara bertolak belakang, cari perbedaan definisi tujuan/indikator keberhasilan mereka.',
  },
  {
    diff: 'Sulit',
    q: 'Produsen baterai ponsel mempromosikan teknologi pengisian supercepat 15 menit yang menurut uji laboratorium internal mempertahankan 85% kapasitas baterai setelah 1.000 kali pengisian. Namun forum pengguna mengeluhkan banyak baterai ponsel mereka menurun di bawah 75% hanya dalam 400 kali pengisian. Fakta manakah yang PALING BAIK menjelaskan perbedaan hasil lab dan pengalaman pengguna?',
    correct:
      'Uji laboratorium dilakukan di ruang berpendingin bersuhu stabil 22°C tanpa aplikasi berjalan, sedangkan pengguna sering melakukan pengisian supercepat di iklim tropis bersuhu ruang 32°C sambil bermain gim berat yang memicu panas ekstrem perusak sel baterai.',
    distractors: [
      'Kabel pengisi daya resmi dijual dalam panjang satu meter dengan balutan bahan nilon.',
      'Produsen memberikan garansi penggantian baterai selama dua belas bulan sejak tanggal pembelian.',
      'Sebagian besar pengguna memilih warna casing ponsel gelap dibandingkan warna terang.',
      'Kapasitas penyimpanan memori internal ponsel terbaru meningkat menjadi dua ratus lima puluh enam gigabita.',
    ],
    exp: 'Perbedaan kondisi suhu (22°C diam vs 32°C + gim berat) menjelaskan secara teknis mengapa degradasi kimiawi sel lithium-ion di lapangan terjadi jauh lebih cepat tanpa harus menuduh data lab dipalsukan.',
    tip: 'Cek perbedaan kondisi lingkungan terkendali laboratorium vs penggunaan aktual di lapangan.',
  },
  {
    diff: 'Sulit',
    q: 'Badan Pengawas Obat meneliti laporan bahwa desa dengan cakupan vaksinasi flu lansia tertinggi justru mencatat jumlah kunjungan lansia ke puskesmas lebih banyak selama musim hujan dibanding desa dengan cakupan vaksinasi rendah. Manakah penjelasan yang PALING MASUK AKAL tanpa menyimpulkan bahwa vaksin memperparah penyakit?',
    correct:
      'Desa dengan cakupan vaksinasi tinggi adalah desa yang memiliki puskesmas paling dekat, kader kesehatan paling aktif, dan kesadaran lansia tertinggi untuk memeriksakan keluhan medis ringan apa pun dibandingkan desa yang akses kesehatannya minim.',
    distractors: [
      'Penyimpanan vaksin flu memerlukan lemari pendingin dengan rentang suhu dua hingga delapan derajat Celsius.',
      'Sebagian lansia di desa menerima bantuan tunai langsung setiap awal kuartal tahun anggaran.',
      'Jenis virus flu musiman mengalami mutasi ringan setiap pergantian tahun di belahan bumi selatan.',
      'Biaya administrasi pendaftaran pasien lansia di puskesmas digratiskan bagi pemegang kartu penduduk lokal.',
    ],
    exp: 'Faktor akses dan kesadaran mencari layanan kesehatan (health-seeking behavior) menjelaskan keduanya sekaligus: lansia di desa tersebut lebih rajin datang vaksinasi DAN lebih rajin periksa ke puskesmas.',
    tip: 'Faktor ketiga berupa akses & perilaku mencari layanan kesehatan kerap memicu korelasi positif palsu antar kunjungan medis.',
  },
  {
    diff: 'Sulit',
    q: 'Seorang konsultan menganjurkan seluruh cabang toko ritel memangkas jumlah variasi merek di rak hingga separuhnya karena satu cabang percontohan mencatat kenaikan penjualan 14% setelah memangkas variasi produk ("paradoks pilihan"). Agar anjuran ke seluruh cabang tidak keliru, pertanyaan verifikasi kritis manakah yang PALING PENTING diajukan terlebih dahulu?',
    correct:
      'Apakah di cabang percontohan tersebut pemangkasan variasi produk juga dibarengi renovasi pencahayaan rak, potongan harga besar-besaran, atau penutupan toko pesaing di dekatnya pada bulan yang sama?',
    distractors: [
      'Apakah seluruh karyawan kasir di cabang lain sudah mengenakan seragam baru yang ditentukan pusat?',
      'Berapakah jumlah rata-rata kotak kardus bekas yang dihasilkan gudang cabang setiap akhir pekan?',
      'Apakah sistem pendingin ruangan di cabang pusat menggunakan merek yang sama dengan cabang daerah?',
      'Bagaimana warna cat dinding bagian luar seluruh gedung cabang ritel di wilayah barat?',
    ],
    exp: 'Sebelum menggulirkan kebijakan dari satu studi kasus percontohan ke seluruh jaringan, verifikasi terpenting adalah menyingkirkan faktor pengganggu bersamaan (renovasi, promo harga, atau tutupnya pesaing) di cabang uji tersebut.',
    tip: 'Dalam mengevaluasi argumen rencana ekspansi berbasis uji coba, tanyakan potensi confounder atau kekhasan lokasi uji coba.',
  },
  {
    diff: 'Sulit',
    q: 'Data menunjukkan sekolah yang memiliki laboratorium komputer modern menghasilkan lulusan dengan rata-rata gaji awal 18% lebih tinggi lima tahun setelah lulus. Seorang pejabat menyatakan pembangunan laboratorium komputer di sekolah tertinggal adalah cara paling pasti untuk menyamakan gaji awal lulusan kelak. Manakah fakta yang PALING MEMPERLEMAH keyakinan pejabat tersebut?',
    correct:
      'Sekolah-sekolah yang memiliki laboratorium komputer modern tersebut berlokasi di kawasan industri dan metropolitan dengan jejaring magang perusahaan besar serta rata-rata tingkat ekonomi orang tua di kuartil teratas yang mempermudah akses kerja awal lulusannya.',
    distractors: [
      'Komputer di laboratorium sekolah perlu diperbarui sistem operasinya setiap tiga tahun sekali.',
      'Sebagian siswa menggunakan laboratorium komputer untuk mengerjakan tugas presentasi mata pelajaran sejarah.',
      'Harga perangkat proyektor kelas mengalami penurunan harga dibandingkan lima tahun sebelumnya.',
      'Pelatihan guru pengelola laboratorium komputer dijadwalkan selama lima hari pada masa libur semester.',
    ],
    exp: 'Keunggulan lokasi kawasan metropolitan, jaringan magang industri, dan modal sosial/ekonomi keluarga adalah penentu dominan gaji awal lulusan yang menyertai keberadaan lab komputer, sehingga memasang lab saja di daerah tertinggal tidak otomatis menyamakan gaji awal.',
    tip: 'Selalu uji apakah fasilitas fisik hanyalah gejala dari keunggulan ekosistem ekonomi-sosial di sekitarnya.',
  },
];

const INDUKTIF_ITEMS: VerbalItemSpec[] = [
  // 10 Mudah
  {
    diff: 'Mudah',
    q: 'Selama enam bulan pengamatan terhadap 300 kedai kopi di lima kota, seluruh kedai yang mulai memisahkan ampas kopi untuk kompos dan mengganti sedotan plastik dengan bahan kertas mengalami peningkatan kepuasan pelanggan muda sebesar 15% hingga 22%. Simpulan induktif yang PALING DIDUKUNG data adalah ...',
    correct:
      'Penerapan praktik ramah lingkungan pada kedai kopi perkotaan cenderung berkorelasi positif dengan peningkatan kepuasan pelanggan muda.',
    distractors: [
      'Semua kedai kopi di dunia yang tidak menggunakan sedotan kertas pasti akan bangkrut dalam enam bulan.',
      'Ampas kopi tidak memiliki kegunaan ekonomi lain selain dijadikan pupuk kompos tanaman hias.',
      'Pelanggan berusia di atas lima puluh tahun tidak peduli terhadap pengurangan sampah plastik.',
      'Mengganti sedotan kertas menjamin omzet penjualan seluruh restoran cepat saji naik minimal 22%.',
    ],
    exp: 'Pengamatan terhadap 300 kedai di lima kota mendukung generalisasi probabilistik ("cenderung berkorelasi positif") bagi segmen kedai kopi perkotaan dan pelanggan muda, tanpa klaim mutlak ("semua/pasti bangkrut/seluruh restoran").',
    tip: 'Dalam penalaran induktif, hindari kata absolut seperti "semua pasti" dan pilih takaran bahasa yang sepadan dengan bukti.',
  },
  {
    diff: 'Mudah',
    q: 'Percobaan pertumbuhan kacang hijau menggunakan media kapas basah dilakukan pada empat cawan: Cawan 1 (air + cahaya + suhu 25°C → berkecambah sehat), Cawan 2 (air + gelap + suhu 25°C → tumbuh memanjang pucat), Cawan 3 (air + cahaya + suhu 5°C → tidak berkecambah), dan Cawan 4 (tanpa air + cahaya + suhu 25°C → tidak berkecambah). Berdasarkan Metode Perbedaan induktif, syarat apa yang terbukti mutlak diperlukan agar benih berkecambah?',
    correct:
      'Ketersediaan air dan kisaran suhu hangat yang memadai (seperti 25°C), bukan suhu dingin ekstrem 5°C atau kondisi kering.',
    distractors: [
      'Cahaya matahari langsung adalah syarat mutlak agar biji dapat mulai berkecambah sama sekali.',
      'Media tanam tanah liat lebih baik daripada kapas basah untuk seluruh jenis tanaman pangan.',
      'Suhu 5°C mempercepat pertumbuhan batang kecambah dibanding suhu 25°C.',
      'Biji kacang hijau hanya dapat tumbuh jika disiram dua kali sehari menggunakan pupuk cair.',
    ],
    exp: 'Bandingkan Cawan 1 dan 2 (tetap berkecambah walau tanpa cahaya), lalu Cawan 1 vs 3 (gagal di suhu 5°C) dan Cawan 1 vs 4 (gagal tanpa air). Maka air dan suhu cukup terbukti krusial untuk perkecambahan.',
    tip: 'Metode Perbedaan membandingkan dua kasus identik yang hanya berbeda pada satu faktor penyebab.',
    visual: {
      kind: 'selection-matrix',
      title: 'Perbandingan Eksperimen Perkecambahan (Metode Perbedaan)',
      candidates: [
        { name: 'Cawan 1 (Air, Terang, 25°C)', status: 'yes', reason: 'Berkecambah sehat' },
        { name: 'Cawan 2 (Air, Gelap, 25°C)', status: 'yes', reason: 'Berkecambah memanjang' },
        { name: 'Cawan 3 (Air, Terang, 5°C)', status: 'no', reason: 'Gagal berkecambah' },
        { name: 'Cawan 4 (Kering, Terang, 25°C)', status: 'no', reason: 'Gagal berkecambah' },
      ],
      rules: [
        'Tanpa cahaya (Cawan 2) tetap berkecambah; tanpa air (Cawan 4) atau suhu 5°C (Cawan 3) gagal total',
      ],
      conclusion: 'Air dan suhu hangat merupakan syarat esensial perkecambahan pada percobaan.',
    },
  },
  {
    diff: 'Mudah',
    q: 'Setiap kali sistem irigasi tersier di Kecamatan A, B, dan C direhabilitasi menjelang musim tanam kedua, indeks pertanaman padi naik dari sekali setahun menjadi dua kali setahun. Kecamatan D memiliki topografi persawahan datar dan debit sungai sumber yang serupa dengan ketiga kecamatan tersebut serta baru menyelesaikan rehabilitasi irigasi tersiernya. Prediksi induktif yang PALING WAJAR untuk Kecamatan D adalah ...',
    correct:
      'Kecamatan D berpeluang besar meningkatkan indeks pertanaman padinya hingga dua kali setahun pada musim tanam mendatang.',
    distractors: [
      'Harga jual gabah kering panen di Kecamatan D pasti naik dua kali lipat dibanding tahun lalu.',
      'Petani di Kecamatan D tidak akan pernah lagi membutuhkan bantuan benih atau pupuk dari pemerintah.',
      'Seluruh wilayah pegunungan di provinsi tersebut juga otomatis dapat menanam padi dua kali setahun.',
      'Produksi ikan air tawar di sungai Kecamatan D akan berkurang separuhnya akibat irigasi.',
    ],
    exp: 'Dengan kesamaan ciri relevan (topografi datar dan debit sungai sejenis) antara Kecamatan A–C dan Kecamatan D, analogi induktif mendukung prediksi naiknya indeks pertanaman di Kecamatan D.',
    tip: 'Analogi induktif berlaku kuat apabila entitas pembanding memiliki kesamaan kondisi teknis yang relevan.',
  },
  {
    diff: 'Mudah',
    q: 'Untuk menilai tingkat kepuasan masyarakat terhadap layanan puskesmas di sebuah kabupaten yang terdiri dari 15 kecamatan, seorang peneliti hanya mewawancarai 30 pasien yang berobat di satu puskesmas perkotaan terdekat dari kantornya. Kelemahan induktif utama dari kesimpulan peneliti tersebut adalah ...',
    correct:
      'Ukuran sampel sangat kecil dan pemilihannya bias lokasi karena tidak mewakili puskesmas di 14 kecamatan lain, terutama wilayah pedesaan dan terpencil.',
    distractors: [
      'Peneliti tidak menanyakan tingkat pendidikan terakhir seluruh petugas administrasi loket.',
      'Wawancara seharusnya dilakukan hanya pada hari Jumat agar seluruh poli spesialis sedang buka.',
      'Kuesioner tidak mencantumkan pertanyaan mengenai merek alat pengukur tekanan darah.',
      'Jumlah kecamatan di kabupaten tersebut terlalu banyak untuk dibuatkan peta digital.',
    ],
    exp: 'Generalisasi dari 30 pasien di satu puskesmas pusat kota ke seluruh 15 kecamatan melanggar dua syarat induksi: keterwakilan sampel (bias lokasi kota vs desa) dan kecukupan jumlah sampel.',
    tip: 'Generalisasi tergesa-gesa (hasty generalization) terjadi akibat sampel terlalu kecil atau tidak representatif.',
  },
  {
    diff: 'Mudah',
    q: 'Lima gelombang uji coba menunjukkan pola konsisten: setiap kali ukuran layar papan iklan digital diperbesar dan durasi animasi diperpendek dari 15 detik menjadi 5 detik, persentase pejalan kaki yang mengingat pesan iklan naik berturut-turut dari 28% menjadi 36%, lalu 44%. Simpulan induktif yang paling akurat dari pola Variasi Seiring ini adalah ...',
    correct:
      'Pesan visual yang singkat dengan ukuran tampilan lebih besar cenderung lebih mudah diingat oleh pejalan kaki yang melintas.',
    distractors: [
      'Animasi iklan berdurasi 15 detik sama sekali tidak dapat dilihat oleh pengendara kendaraan bermotor.',
      'Semua iklan cetak koran dan majalah sebaiknya dihentikan karena kalah efektif dari papan digital.',
      'Jika animasi diperpendek menjadi 0,1 detik, seratus persen pejalan kaki pasti mengingat isi iklan.',
      'Biaya pemasangan iklan luar ruang selalu lebih menguntungkan dibandingkan promosi media sosial.',
    ],
    exp: 'Variasi seiring menunjukkan kenaikan daya ingat sejalan penyederhanaan durasi dan pembesaran ukuran tampilan dalam rentang uji, tanpa membenarkan ekstrapolasi ekstrem seperti 0,1 detik = 100%.',
    tip: 'Jangan mengekstrapolasi pola induktif hingga titik ekstrem yang tidak masuk akal.',
  },
  {
    diff: 'Mudah',
    q: 'Dalam 8 pertandingan kandang terakhir, tim futsal X selalu menang ketika dua pemain kuncinya (Raka dan Bimo) turun bersama sejak menit awal, dan hanya menang 1 kali dari 6 pertandingan saat salah satu dari mereka absen cedera. Simpulan induktif yang PALING DIDUKUNG catatan tersebut adalah ...',
    correct:
      'Kehadiran duet Raka dan Bimo sejak awal laga memiliki kontribusi besar terhadap peluang kemenangan kandang tim futsal X.',
    distractors: [
      'Tim futsal X mustahil mencetak gol sama sekali apabila Raka atau Bimo duduk di bangku cadangan.',
      'Raka dan Bimo pasti akan direkrut oleh tim nasional pada turnamen bulan depan.',
      'Wasit pertandingan kandang selalu memberikan keuntungan tendangan penalti bagi tim tuan rumah.',
      'Pemain lain di tim futsal X tidak memiliki kemampuan bertahan maupun menyerang yang memadai.',
    ],
    exp: 'Perbandingan performa 8/8 menang vs 1/6 menang menunjukkan hubungan empiris kuat antara turunnya duet tersebut dan kemenangan kandang, tetap menyisakan peluang 1 kemenangan tanpa duet (bukan mustahil).',
    tip: 'Perhatikan pengecualian 1 kemenangan pada data: itu langsung mematahkan kata mutlak "mustahil".',
  },
  {
    diff: 'Mudah',
    q: 'Dari pengamatan acak atas 600 transaksi di loket layanan terpadu satu pintu selama empat pekan, 84% antrean yang memakan waktu lebih dari 45 menit ternyata berasal dari pemohon yang belum melengkapi dokumen fotokopi identitas dan surat pengantar RT. Simpulan induktif paling tepat adalah ...',
    correct:
      'Ketidaklengkapan dokumen persyaratan pemohon kemungkinan besar merupakan penyebab dominan lamanya waktu layanan di loket tersebut.',
    distractors: [
      'Seluruh petugas loket bekerja lamban karena perangkat komputer sering mengalami gangguan jaringan.',
      'Tidak ada satu pun pemohon dengan dokumen lengkap yang pernah menunggu lebih dari 45 menit.',
      'Layanan daring sepenuhnya tidak memerlukan verifikasi identitas kependudukan pemohon.',
      'Persyaratan surat pengantar RT harus dihapuskan karena selalu menghambat seluruh jenis perizinan.',
    ],
    exp: 'Data 84% dari 600 transaksi acak kuat mendukung simpulan bahwa kelengkapan berkas adalah faktor dominan keterlambatan, sementara 16% sisanya membuktikan klaim "tidak ada satu pun" (B) salah.',
    tip: 'Ingat sisa persentase (100% − 84% = 16%) selalu menggugurkan pilihan bernada "tidak ada satu pun".',
  },
  {
    diff: 'Mudah',
    q: 'Peneliti mencatat empat jenis bahan atap di daerah beriklim tropis lembap. Atap A, B, dan C berbahan dasar logam tipis dan mencatat suhu ruang dalam mencapai 36°C pada siang terik tanpa insulasi. Atap D berbahan tanah liat berpori dengan rongga udara dan mencatat suhu ruang dalam hanya 30°C. Simpulan induktif yang paling didukung observasi ini adalah ...',
    correct:
      'Material atap tanah liat berongga cenderung memberikan insulasi termal siang hari lebih baik dibanding atap logam tipis tanpa insulasi di iklim tropis lembap.',
    distractors: [
      'Atap berbahan logam dilarang keras digunakan untuk seluruh bangunan gudang industri.',
      'Atap tanah liat selalu lebih tahan terhadap gempa bumi berkekuatan besar dibanding semua atap lain.',
      'Penggunaan pendingin udara di rumah beratap logam pasti merusak struktur rangka atap.',
      'Semua bahan bangunan selain tanah liat akan mencapai suhu tepat 36°C pada setiap musim.',
    ],
    exp: 'Metode Persamaan & Perbedaan di iklim tropis lembap menyoroti selisih suhu 36°C vs 30°C antar tipe material tersebut pada siang hari, sehingga simpulan terukur (Opsi benar) paling akurat.',
    tip: 'Pertahankan konteks kondisi pengamatan ("siang hari di iklim tropis lembap") dalam simpulan induktif.',
  },
  {
    diff: 'Mudah',
    q: 'Seorang guru mengamati bahwa pada tiga ulangan harian terakhir, siswa yang mengerjakan latihan soal mandiri di buku kerja selalu mendapat nilai di atas 80, sedangkan sebagian besar siswa yang hanya membaca ringkasan materi memperoleh nilai di bawah 75. Simpulan induktif yang paling wajar adalah ...',
    correct:
      'Latihan soal aktif cenderung lebih efektif membantu penguasaan materi ulangan dibanding sekadar membaca ringkasan secara pasif.',
    distractors: [
      'Membaca ringkasan materi sama sekali tidak berguna bagi seluruh mata pelajaran di sekolah.',
      'Setiap siswa yang mengerjakan buku kerja pasti akan diterima di perguruan tinggi negeri favorit.',
      'Guru seharusnya berhenti menjelaskan teori di kelas dan hanya membagikan lembar soal ujian.',
      'Nilai ulangan harian di atas 80 menunjukkan soal ujian yang dibuat guru terlalu mudah.',
    ],
    exp: 'Konsistensi hasil di tiga ulangan harian mendukung simpulan probabilistik mengenai efektivitas latihan soal aktif dibanding membaca pasif.',
    tip: 'Hindari ekstrapolasi berlebih ke hal yang tidak diuji (seperti penerimaan perguruan tinggi).',
  },
  {
    diff: 'Mudah',
    q: 'Data cuaca sepuluh tahun di Kota H memperlihatkan bahwa sembilan dari sepuluh kejadian banjir genangan terjadi ketika curah hujan harian melampaui 100 mm dan bertepatan dengan pasang air laut maksimum. Simpulan induktif paling tepat adalah ...',
    correct:
      'Kombinasi hujan lebat di atas 100 mm/hari dan pasang air laut maksimum merupakan faktor pemicu utama banjir genangan di Kota H.',
    distractors: [
      'Kota H tidak akan pernah mengalami genangan air apabila curah hujan di bawah 100 mm/hari.',
      'Pasang air laut di Kota H disebabkan langsung oleh tingginya intensitas curah hujan harian.',
      'Warga Kota H harus seluruhnya direlokasi ke wilayah pegunungan dalam waktu satu tahun.',
      'Hanya sepuluh hari hujan yang terjadi di Kota H selama kurun waktu sepuluh tahun terakhir.',
    ],
    exp: 'Angka 9 dari 10 kejadian (90%) mengidentifikasi faktor pemicu utama tanpa menafikan 1 dari 10 kejadian di luar pola tersebut ("tidak akan pernah" salah).',
    tip: 'Jika ada 9 dari 10 kasus cocok, masih ada 1 kasus pengecualian sehingga klaim "tidak pernah" gugur.',
  },

  // 16 Menengah
  {
    diff: 'Menengah',
    q: 'Empat produk pembersih lantai diuji pada ruangan bertipe keramik yang sama. Produk 1 (surfaktan + pewangi + zat aktif X → noda minyak hilang sempurna); Produk 2 (surfaktan + tanpa pewangi + zat aktif X → noda minyak hilang sempurna); Produk 3 (surfaktan + pewangi + tanpa zat aktif X → noda minyak tetap membandel); Produk 4 (tanpa surfaktan + pewangi + tanpa zat aktif X → noda minyak tetap membandel). Berdasarkan gabungan Metode Persamaan dan Perbedaan Mill, unsur manakah yang bertanggung jawab menghilangkan noda minyak?',
    correct: 'Zat aktif X, karena setiap produk yang mengandungnya berhasil menghilangkan noda minyak dan produk tanpanya selalu gagal.',
    distractors: [
      'Pewangi sintetis, karena hadir pada Produk 1, 3, dan 4.',
      'Surfaktan saja tanpa perlu kandungan zat aktif X maupun pewangi.',
      'Kombinasi wajib antara pewangi dan surfaktan tanpa keberadaan zat aktif X.',
      'Jenis keramik ruangan yang digunakan selama pengujian berlangsung.',
    ],
    exp: 'Cek tabel faktor: Pewangi ada di Produk 3 & 4 tetapi tetap gagal → bukan pewangi. Surfaktan ada di Produk 3 tetapi tanpa zat aktif X tetap gagal → bukan surfaktan sendiri. Zat aktif X persis hadir pada Produk 1 & 2 (berhasil) dan absen pada Produk 3 & 4 (gagal).',
    tip: 'Coret komponen yang hadir saat hasil gagal, atau tidak hadir saat hasil berhasil.',
    visual: {
      kind: 'selection-matrix',
      title: 'Matriks Eliminasi Metode Persamaan & Perbedaan Mill',
      candidates: [
        { name: 'Produk 1 (+Surf, +Wangi, +X)', status: 'yes', reason: 'Noda hilang' },
        { name: 'Produk 2 (+Surf, −Wangi, +X)', status: 'yes', reason: 'Noda hilang' },
        { name: 'Produk 3 (+Surf, +Wangi, −X)', status: 'no', reason: 'Noda membandel' },
        { name: 'Produk 4 (−Surf, +Wangi, −X)', status: 'no', reason: 'Noda membandel' },
      ],
      rules: [
        'Bandingkan Produk 1 vs 3: hanya keberadaan Zat Aktif X yang berbeda sementara hasilnya berbalik total',
      ],
      conclusion: 'Zat aktif X adalah penentu hilangnya noda minyak.',
    },
  },
  {
    diff: 'Menengah',
    q: 'Sebuah tim audit mengamati 12 kantor cabang yang menerapkan rotasi jabatan tiap dua tahun dan 12 kantor cabang yang tidak melakukan rotasi. Seluruh 12 cabang berotasi mencatat nol temuan pelanggaran administrasi berulang, sedangkan 9 dari 12 cabang tanpa rotasi memiliki temuan pelanggaran berulang. Simpulan induktif yang PALING SAHIH adalah ...',
    correct:
      'Kebijakan rotasi jabatan berkala cenderung berkontribusi menurunkan risiko terjadinya pelanggaran administrasi yang berulang di unit layanan.',
    distractors: [
      'Rotasi jabatan menjamin tidak akan pernah ada kesalahan manusia dalam jenis pekerjaan apa pun.',
      'Tiga cabang tanpa rotasi yang bersih pasti menyembunyikan dokumen pelanggaran dari tim audit.',
      'Seluruh pegawai yang bekerja lebih dari dua tahun di satu posisi pasti melakukan kecurangan.',
      'Durasi rotasi jabatan satu minggu sekali akan menghasilkan efisiensi kerja paling maksimal.',
    ],
    exp: 'Bukti komparatif 0/12 vs 9/12 sangat kuat mendukung kecenderungan rotasi menekan pelanggaran berulang, sekaligus tetap menghormati adanya 3 cabang tanpa rotasi yang juga bersih (sehingga opsi C salah besar).',
    tip: 'Hati-hati terhadap opsi yang memfitnah atau menyimpulkan secara absolut kelompok minoritas yang bersih.',
  },
  {
    diff: 'Menengah',
    q: 'Seorang peneliti keamanan siber membandingkan dua bank daerah dengan skala nasabah serupa. Bank A mengirim notifikasi transaksi real-time ke aplikasi sekaligus mengedukasi nasabah tiap bulan; keluhan penipuan phishing turun 60%. Bank B menerapkan struktur sistem mirip tetapi baru mewajibkan autentikasi ganda tanpa notifikasi real-time. Analogi induktif paling tepat apa yang perlu diperhatikan Bank B?',
    correct:
      'Bank B memiliki peluang menurunkan kasus phishing lebih lanjut bila mengadopsi notifikasi transaksi real-time dan edukasi berkala serupa Bank A, meski hasil persisnya masih perlu diuji mengingat kontrol autentikasinya berbeda.',
    distractors: [
      'Bank B pasti mengalami lonjakan penipuan phishing 60% jika tidak menghapus sistem autentikasi ganda.',
      'Nasabah Bank A tidak mungkin pernah tertipu tautan palsu apa pun selama sisa hidup mereka.',
      'Edukasi bulanan tanpa sistem perbankan digital sudah cukup menghentikan semua kejahatan siber.',
      'Seluruh bank daerah wajib menggabungkan server aplikasinya dengan sistem milik Bank A.',
    ],
    exp: 'Analogi induktif yang matang menilai relevansi kesamaan skala nasabah sambil tetap mengakui adanya perbedaan kontrol (autentikasi ganda), menghasilkan prediksi bersyarat yang hati-hati.',
    tip: 'Analogi induktif yang baik selalu mengakui perbedaan relevan di antara kedua objek yang dibandingkan.',
  },
  {
    diff: 'Menengah',
    q: 'Dalam survei daring berhadiah voucer belanja yang dibagikan di forum pecinta mobil sport, 91% responden menjawab bahwa mereka sangat menyukai suara knalpot bising di jalan raya. Pembuat konten menyimpulkan "mayoritas mutlak warga perkotaan menyukai suara knalpot bising." Mengapa penarikan simpulan induktif ini tidak sah?',
    correct:
      'Populasi sampel diambil dari komunitas khusus penggemar mobil sport yang memang menyukai modifikasi suara mesin, sehingga tidak mencerminkan preferensi warga perkotaan secara umum.',
    distractors: [
      'Hadiah voucer belanja membuat responden berbohong tentang jenis bahan bakar mobil mereka.',
      'Pertanyaan survei seharusnya menggunakan skala angka satu sampai seratus, bukan persentase.',
      'Forum daring hanya dapat diakses pada jam malam oleh pengguna komputer meja.',
      'Jumlah mobil sport di Indonesia kalah banyak dibandingkan jumlah sepeda motor bebek.',
    ],
    exp: 'Generalisasi dari komunitas sangat spesifik (bias seleksi/self-selection bias) ke populasi umum warga kota adalah cacat induktif fatal.',
    tip: 'Cek kecocokan antara "siapa yang disurvei" dan "siapa yang diklaim dalam simpulan".',
  },
  {
    diff: 'Menengah',
    q: 'Studi lima tahun di kota pesisir menemukan bahwa tiap perluasan kawasan hutan bakau sebesar 100 hektare diikuti penurunan kerusakan tambak akibat gelombang pasang sebesar 14% dan kenaikan tangkapan kepiting bakau sebesar 19%. Jika tahun depan kota lain di pesisir landai memulihkan 200 hektare bakau yang sempat rusak, prediksi induktif manakah yang paling berdasar?',
    correct:
      'Kota tersebut berpotensi merasakan penurunan kerusakan tambak akibat pasang laut sekaligus peningkatan hasil tangkapan kepiting bakau dalam beberapa tahun ke depan.',
    distractors: [
      'Kota tersebut akan terhindar sepenuhnya dari bencana gempa bumi bawah laut dan tsunami.',
      'Seluruh tambak udang di provinsi itu harus ditutup agar digantikan penanaman bakau seratus persen.',
      'Hasil tangkapan ikan tuna di laut lepas akan naik persis sebesar 38% pada bulan pertama penanaman.',
      'Kerusakan tambak akan berkurang hingga angka minus sehingga tidak perlu tanggul pembatas sama sekali.',
    ],
    exp: 'Kesamaan konteks pesisir landai mendukung prediksi induktif dua dampak ekologi-ekonomi sejenis (kerusakan tambak turun & kepiting naik) dalam jangka beberapa tahun, tanpa klaim mutlak 100% atau jenis ikan laut lepas (tuna).',
    tip: 'Jaga konsistensi objek dalam simpulan (kepiting bakau ≠ tuna laut lepas; gelombang pasang ≠ gempa tektonik).',
  },
  {
    diff: 'Menengah',
    q: 'Pada sebuah survei kelayakan produk minuman herbal, 4 dari 5 penguji rasa mengatakan minuman versi A terlalu pahit, sedangkan seluruh 5 penguji menyukai versi B setelah ditambah sedikit madu alami. Peneliti segera mencetak 500.000 botol versi B dan meyakini 100% masyarakat nasional akan menyukainya. Cacat induktif apa yang dilakukan peneliti?',
    correct:
      'Melakukan generalisasi tergesa-gesa dari hanya 5 orang penguji rasa menjadi kepastian penerimaan 100% bagi populasi konsumen nasional yang jauh lebih beragam.',
    distractors: [
      'Tidak menggunakan botol kaca berwarna hijau agar madu alami tidak terpapar cahaya lampu.',
      'Membandingkan minuman versi A yang pahit dengan versi B yang terlalu manis bagi penderita diabetes.',
      'Mencetak kemasan botol sebelum mendaftarkan logo merek ke kantor kekayaan intelektual.',
      'Hanya menguji rasa minuman dalam kondisi dingin tanpa menguji rasa pada suhu ruang.',
    ],
    exp: 'Mengambil sampel sekecil 5 orang lalu menyimpulkan 100% penerimaan pasar nasional adalah contoh klasik hasty generalization.',
    tip: 'Ukuran sampel sangat kecil + klaim persentase 100% ke populasi luas hampir selalu menandai cacat generalisasi tergesa-gesa.',
  },
  {
    diff: 'Menengah',
    q: 'Data historis lima proyek konstruksi jembatan menunjukkan bahwa proyek dengan waktu perencanaan geoteknik minimal 4 bulan rata-rata hanya mengalami pembengkakan biaya 3%, sedangkan proyek yang memangkas tahap geoteknik menjadi kurang dari 1 bulan mengalami pembengkakan biaya 28% hingga 45%. Simpulan induktif yang PALING TEPAT adalah ...',
    correct:
      'Tahap perencanaan geoteknik yang memadai cenderung menekan risiko pembengkakan biaya tak terduga selama tahap konstruksi jembatan.',
    distractors: [
      'Jika tahap geoteknik diperpanjang menjadi dua puluh tahun, biaya konstruksi jembatan menjadi nol rupiah.',
      'Semua kontraktor jembatan yang mengalami pembengkakan biaya pasti melakukan korupsi material baja.',
      'Faktor harga semen dan upah pekerja tidak pernah memengaruhi total anggaran proyek jembatan.',
      'Setiap proyek gedung bertingkat tinggi yang dikerjakan di gurun pasir selalu membengkak 45%.',
    ],
    exp: 'Perbandingan historis menunjukkan korelasi kuat antara kecukupan durasi perencanaan geoteknik dan rendahnya eskalasi biaya selama pembangunan jembatan.',
    tip: 'Pilih simpulan yang mencerminkan fungsi mitigasi risiko tanpa menuduh motif tak terbukti atau melebih-lebihkan domain lain.',
  },
  {
    diff: 'Menengah',
    q: 'Lima pelari maraton amatir yang mengganti sepatunya setiap 600 km tidak mengalami cedera lutut selama dua musim lomba, sementara empat dari lima pelari berjadwal latihan serupa yang terus memakai sepatu hingga 1.400 km mengalami nyeri lutut. Berdasarkan prinsip penalaran induktif, kesimpulan mana yang paling sahih?',
    correct:
      'Penggantian sepatu lari secara berkala sebelum terlalu aus berpotensi membantu menurunkan risiko nyeri lutut pada pelari maraton dengan beban latihan sebanding.',
    distractors: [
      'Nyeri lutut hanya dialami oleh pelari maraton dan tidak pernah terjadi pada pemain sepak bola.',
      'Sepatu lari berharga paling mahal tidak akan pernah rusak walaupun digunakan sejauh 5.000 kilometer.',
      'Satu pelari yang tidak cedera meski memakai sepatu 1.400 km membuktikan kualitas sepatu tidak berpengaruh sama sekali.',
      'Setiap warga yang berjalan kaki ke pasar wajib mengganti sepatunya setiap enam bulan.',
    ],
    exp: 'Meskipun ada 1 pengecualian (1 dari 5 tidak nyeri di 1.400 km), proporsi kontras 0/5 vs 4/5 tetap kuat mendukung manfaat penggantian sepatu secara probabilistik ("berpotensi menurunkan risiko").',
    tip: 'Satu pengecualian menggugurkan kata "pasti/selalu", tetapi TIDAK menggugurkan kecenderungan induktif ("berpotensi").',
  },
  {
    diff: 'Menengah',
    q: 'Pengamatan terhadap 40 rapat dinas memperlihatkan rapat yang mengirimkan bahan bacaan 48 jam sebelum pertemuan selalu selesai sesuai jadwal dan menghasilkan keputusan operasional jelas, sementara 80% rapat tanpa pengiriman bahan awal molor lebih dari satu jam. Simpulan induktif paling akurat adalah ...',
    correct:
      'Distribusi bahan rapat lebih awal cenderung meningkatkan efisiensi waktu rapat dan kejelasan keputusan yang dihasilkan.',
    distractors: [
      'Rapat tanpa bahan bacaan sebaiknya dilarang oleh peraturan pemerintah di semua tingkatan.',
      'Seluruh pegawai pemerintah selalu membaca setiap dokumen lampiran setebal seratus halaman dalam satu malam.',
      'Semua rapat yang molor lebih dari satu jam disebabkan oleh kerusakan alat pendingin ruang rapat.',
      'Jika bahan rapat dikirim satu bulan sebelumnya, durasi rapat pasti cukup lima menit saja.',
    ],
    exp: 'Fakta empiris atas 40 rapat mendukung kesimpulan umum tentang kontribusi positif pengiriman bahan awal terhadap efisiensi durasi dan kejelasan keputusan.',
    tip: 'Evaluasi simpulan hanya berdasarkan pola yang teramati dalam 40 kasus rapat tersebut.',
  },
  {
    diff: 'Menengah',
    q: 'Dalam uji coba lima kelompok kerja pabrik: Kelompok 1 & 2 (rotasi tugas tiap 2 jam + musik latar + pencahayaan 500 lux → kelelahan rendah); Kelompok 3 (rotasi tugas tiap 2 jam + tanpa musik + 500 lux → kelelahan rendah); Kelompok 4 (tanpa rotasi + musik latar + 500 lux → kelelahan tinggi); Kelompok 5 (tanpa rotasi + musik latar + 300 lux → kelelahan tinggi). Faktor penentu rendahnya kelelahan kerja menurut Metode Perbedaan adalah ...',
    correct: 'Penerapan rotasi tugas tiap 2 jam.',
    distractors: [
      'Pemutaran musik latar sepanjang jam kerja.',
      'Penggunaan tingkat pencahayaan tepat 500 lux tanpa rotasi tugas.',
      'Kombinasi musik latar dan pencahayaan 300 lux.',
      'Durasi istirahat makan siang yang seragam.',
    ],
    exp: 'Bandingkan Kelompok 3 dan Kelompok 4: keduanya sama-sama berpencahayaan 500 lux; Kelompok 3 tanpa musik tetapi ada rotasi tugas tetap rendah kelelahannya, sementara Kelompok 4 ada musik tanpa rotasi langsung tinggi kelelahannya.',
    tip: 'Pasangkan dua baris percobaan yang hanya berbeda satu faktor (Kelompok 1 vs 4 dan 3 vs 4) untuk mengunci faktor kausalnya.',
  },
  {
    diff: 'Menengah',
    q: 'Laporan pertanian organik menunjukkan selama empat tahun berturut-turut, tanaman tumpangsari jagung-kacang tanah di 25 lahan percontohan mengalami serangan hama 50% lebih rendah dibanding lahan monokultur jagung yang bersebelahan. Peneliti meyakini hal ini berkaitan dengan keragaman serangga predator alami. Manakah simpulan induktif paling tepat?',
    correct:
      'Pola tanam tumpangsari jagung dan kacang tanah cenderung menekan intensitas serangan hama dibanding monokultur jagung pada kondisi lahan bersebelahan.',
    distractors: [
      'Petani jagung monokultur tidak memiliki pengetahuan sama sekali mengenai cara menyemprot hama.',
      'Penanaman kacang tanah tunggal tanpa jagung pasti menghasilkan panen bebas hama selamanya.',
      'Semua hama tanaman pangan dapat diberantas tuntas tanpa menyisakan satu ekor serangga pun.',
      'Lahan percontohan selama empat tahun selalu memiliki keuntungan finansial tiga kali lipat lebih besar.',
    ],
    exp: 'Konsistensi hasil empat tahun di 25 lahan yang berdampingan mendukung penuh simpulan keunggulan pola tumpangsari jagung-kacang tanah terhadap tekanan hama.',
    tip: 'Pastikan simpulan tidak menambahkan klaim baru (seperti keuntungan finansial 3× lipat) yang tidak dilaporkan dalam data.',
  },
  {
    diff: 'Menengah',
    q: 'Sebuah daerah melacak kinerja 18 BUMDes yang dikelola oleh manajer berpengalaman akuntansi dan 18 BUMDes tanpa manajer berlatar akuntansi. Setelah tiga tahun, 16 dari 18 BUMDes kelompok pertama membukukan laba bersih positif, sedangkan hanya 5 dari 18 di kelompok kedua yang untung. Simpulan induktif paling beralasan adalah ...',
    correct:
      'Keterlibatan pengelola berlatar kompetensi akuntansi berhubungan kuat dengan peluang pencapaian laba positif pada BUMDes tersebut.',
    distractors: [
      'BUMDes yang tidak memiliki akuntan mustahil memperoleh laba dalam jangka waktu berapa pun.',
      'Seluruh lulusan akuntansi di Indonesia wajib ditempatkan sebagai direktur BUMDes.',
      'Dua BUMDes kelompok pertama yang merugi pasti menjadi korban pencurian kas oleh pengurusnya.',
      'Jenis bidang usaha kedua kelompok BUMDes tidak berpengaruh sedikit pun terhadap pendapatan.',
    ],
    exp: 'Rasio keberhasilan 16/18 (88,9%) vs 5/18 (27,8%) sangat kuat menunjukkan hubungan positif kompetensi akuntansi dengan kinerja laba, sambil mengakui masih ada pengecualian di kedua kelompok.',
    tip: 'Keberadaan 5 BUMDes untung di kelompok kedua menggugurkan kata "mustahil" (A), dan 2 rugi di kelompok pertama menggugurkan tuduhan tanpa bukti (C).',
  },
  {
    diff: 'Menengah',
    q: 'Selama tiga tahun berturut-turut, angka keluhan gangguan pernapasan anak di sekitar tiga kawasan industri menurun sekitar 25% setiap bulan Agustus–September—bertepatan dengan musim angin timur yang membawa polutan ke arah laut lepas. Simpulan induktif paling masuk akal adalah ...',
    correct:
      'Arah angin musiman pada bulan Agustus–September kemungkinan besar memengaruhi paparan polutan udara dan penurunan keluhan pernapasan warga di kawasan tersebut.',
    distractors: [
      'Pabrik-pabrik di ketiga kawasan industri selalu menghentikan produksi total sepanjang bulan Agustus.',
      'Angin laut pada bulan Desember merupakan satu-satunya penyebab semua penyakit infeksi anak.',
      'Anak-anak tidak memerlukan masker atau layanan kesehatan sama sekali selama bulan September.',
      'Seluruh wilayah Indonesia mengalami penurunan keluhan pernapasan pada bulan Agustus–September.',
    ],
    exp: 'Pola berulang tiga tahun yang sinkron dengan pergeseran arah angin laut lepas mendukung keterkaitan arah angin musiman terhadap kadar paparan polutan lokal.',
    tip: 'Pola siklikal berulang tahunan yang cocok dengan siklus meteorologis lokal mendukung hipotesis pengaruh cuaca/angin lokal.',
  },
  {
    diff: 'Menengah',
    q: 'Survei kesehatan kerja pada 500 pengemudi bus antarkota menemukan bahwa pengemudi yang mengambil jeda peregangan 10 menit tiap 3 jam mengemudi mengalami insiden hampir-tabrak (near-miss) 48% lebih sedikit dibanding yang mengemudi non-stop 6 jam. Simpulan induktif paling tepat adalah ...',
    correct:
      'Pengambilan jeda istirahat singkat secara berkala cenderung menjaga kewaspadaan pengemudi jarak jauh dan mengurangi risiko insiden jalan raya.',
    distractors: [
      'Pengemudi yang beristirahat tiap 3 jam tidak akan pernah mengalami kecelakaan lalu lintas jenis apa pun.',
      'Seluruh bus antarkota tidak perlu lagi menjalani uji kelayakan rem karena jeda peregangan sudah cukup.',
      'Mengemudi non-stop selama 6 jam terbukti aman asalkan pengemudi meminum dua cangkir kopi.',
      'Pengemudi kendaraan penumpang kecil tidak merasakan kelelahan sama sekali setelah 6 jam menyetir.',
    ],
    exp: 'Sampel 500 pengemudi antarkota dan selisih insiden 48% memberi dukungan induktif kokoh terhadap manfaat jeda berkala bagi kewaspadaan berkendara.',
    tip: 'Tolak opsi ekstrem yang menghapus kebutuhan keselamatan teknis lain seperti uji kelayakan rem.',
  },
  {
    diff: 'Menengah',
    q: 'Lima startup teknologi kesehatan gagal bertahan di kota kecil X dalam dua tahun terakhir, meskipun keempatnya berhasil berkembang pesat di ibu kota negara. Di kota X, 70% warga masih memilih berobat langsung ke mantri lokal dan pembayaran asuransi swasta sangat jarang. Berdasarkan analogi induktif, risiko utama apa yang dihadapi startup kesehatan ke-6 yang berencana masuk ke kota kecil Y dengan profil warga mirip kota X?',
    correct:
      'Startup ke-6 berisiko tinggi menghadapi rendahnya adopsi pasar karena kebiasaan berobat tatap muka lokal dan rendahnya penetrasi asuransi serupa dengan kota X.',
    distractors: [
      'Startup ke-6 pasti akan berkembang pesat seperti di ibu kota karena sudah mempelajari desain aplikasi baru.',
      'Seluruh mantri lokal di kota kecil Y akan menutup praktiknya dalam enam bulan begitu aplikasi diluncurkan.',
      'Startup teknologi hanya dapat dijalankan secara legal di ibu kota negara menurut aturan perdagangan.',
      'Kegagalan lima startup sebelumnya membuktikan masyarakat kota kecil tidak peduli terhadap kesehatannya.',
    ],
    exp: 'Karena kota kecil Y memiliki struktur perilaku pasar dan penetrasi asuransi serupa kota X, analogi induktif memprediksi hambatan adopsi serupa menanti startup ke-6.',
    tip: 'Analogi pasar regional memindahkan pelajaran risiko ketika karakteristik perilaku konsumen kedua kota sejalan.',
  },
  {
    diff: 'Menengah',
    q: 'Pada empat gelombang pelatihan ASN, kelompok yang belajar memakai studi kasus nyata memperoleh nilai aplikasi kerja rata-rata 87, sedangkan kelompok yang memakai paparan slide teori penuh memperoleh nilai 69—padahal pengajar, materi pokok, dan lama jam pelatihan dibuat persis sama. Simpulan induktif yang paling kuat adalah ...',
    correct:
      'Metode pembelajaran berbasis studi kasus nyata lebih efektif meningkatkan kemampuan aplikasi kerja peserta pelatihan dibanding paparan teori satu arah.',
    distractors: [
      'Penguasaan teori dasar tidak memiliki nilai guna apa pun dalam pelaksanaan tugas sehari-hari ASN.',
      'Durasi jam pelatihan yang lebih panjang dari empat hari pasti menurunkan nilai peserta.',
      'Setiap peserta yang mendapat nilai di bawah 70 tidak memiliki motivasi kerja yang baik.',
      'Pengajar pada kelompok teori bekerja kurang profesional dibanding pengajar kelompok studi kasus.',
    ],
    exp: 'Karena pengajar, materi pokok, dan durasi dikontrol identik di keempat gelombang, selisih skor 87 vs 69 dengan kuat menunjuk efektivitas metode studi kasus terhadap kemampuan aplikasi.',
    tip: 'Ketika pengajar, materi, dan durasi sudah disamakan, perbedaan hasil menunjuk langsung pada metode penyampaian.',
  },

  // 14 Sulit
  {
    diff: 'Sulit',
    q: 'Analisis atas 10 tahun data gempa bumi di suatu zona patahan memperlihatkan 14 kali gempa besar semuanya diawali oleh anomali penurunan tinggi muka air sumur warga 3 hari sebelumnya. Namun arsip catatan sumur menunjukkan pula bahwa dari 120 kejadian penurunan muka air sumur warga dalam 10 tahun itu, 106 di antaranya terjadi saat kemarau panjang tanpa diikuti gempa. Simpulan induktif yang PALING AKURAT dari gabungan kedua fakta tersebut adalah ...',
    correct:
      'Meskipun hampir setiap gempa besar didahului penurunan air sumur, penurunan air sumur sendirian BUKAN prediktor spesifik yang andal karena sebagian besar kasus dipicu oleh faktor kemarau tanpa gempa.',
    distractors: [
      'Setiap kali tinggi muka air sumur warga turun pada musim kemarau, dapat dipastikan gempa besar terjadi dalam 3 hari.',
      'Data 14 kejadian gempa besar membuktikan kemarau panjang tidak ada hubungannya sama sekali dengan sumur warga.',
      'Penurunan air sumur terjadi akibat warga memompa air secara berlebihan untuk memicu pergeseran patahan bumi.',
      'Karena 106 kasus tanpa gempa, maka tidak pernah ada hubungan fisik antara pergerakan kerak bumi dan air tanah.',
    ],
    exp: 'Peluang P(Penurunan Air | Gempa) = 14/14 = 100%, tetapi P(Gempa | Penurunan Air) hanya 14/120 ≈ 11,7% (nilai prediksi positif sangat rendah karena 106 alarm palsu akibat kemarau). Jadi penurunan air sumur saja bukan indikator peringatan dini yang spesifik.',
    tip: 'Jangan membalik arah probabilitas kondisional: A selalu mendahului B TIDAK berarti munculnya A pasti menyebabkan B.',
    visual: {
      kind: 'venn',
      title: 'Asimetri Prediksi: Gempa vs Penurunan Air Sumur',
      mode: 'nested-overlap',
      sets: [
        { label: 'Semua Penurunan Air Sumur (120 kejadian)' },
        { label: 'Diikuti Gempa Besar (14)' },
      ],
      onlyLeft: '106 kejadian murni kemarau (tanpa gempa)',
      onlyRight: '0 gempa tanpa penurunan air',
      conclusion: '14/14 gempa didahului turunnya air, tetapi hanya 14/120 penurunan air berujung gempa (tingkat alarm palsu 88%).',
    },
  },
  {
    diff: 'Sulit',
    q: 'Empat eksperimen kimia menghasilkan endapan putih apabila memenuhi profil berikut: Exp 1 (Suhu 60°C, pH 7, Katalis K, Pengadukan cepat → Ada endapan); Exp 2 (Suhu 60°C, pH 5, Katalis K, Pengadukan lambat → Ada endapan); Exp 3 (Suhu 30°C, pH 7, Katalis K, Pengadukan cepat → Tidak ada endapan); Exp 4 (Suhu 60°C, pH 7, Tanpa Katalis K, Pengadukan cepat → Tidak ada endapan). Berdasarkan induksi kausal Mill, kondisi minimum apakah yang diperlukan agar endapan putih terbentuk?',
    correct:
      'Kehadiran bersama antara suhu tinggi (60°C) DAN Katalis K, terlepas dari perbedaan pH (5 atau 7) maupun kecepatan pengadukan.',
    distractors: [
      'pH netral tepat 7 disertai pengadukan cepat tanpa perlu pemanasan suhu 60°C.',
      'Katalis K saja sudah cukup memicu endapan walaupun dilakukan pada suhu ruang 30°C.',
      'Suhu 60°C dengan pengadukan cepat sudah cukup membentuk endapan meski tanpa Katalis K.',
      'Keempat faktor (suhu 60°C, pH 7, Katalis K, dan pengadukan cepat) wajib terpenuhi bersamaan tanpa pengecualian.',
    ],
    exp: 'Exp 2 berhasil meski pH = 5 dan pengadukan lambat → pH 7 dan pengadukan cepat bukan syarat perlu. Exp 3 gagal saat suhu 30°C walau ada Katalis K → suhu 60°C perlu. Exp 4 gagal tanpa Katalis K walau suhu 60°C → Katalis K juga perlu. Jadi syarat perlu minimumnya adalah kombinasi Suhu 60°C + Katalis K.',
    tip: 'Uji tiap faktor satu per satu: faktor yang bisa berubah tanpa menggagalkan hasil berarti bukan syarat perlu.',
  },
  {
    diff: 'Sulit',
    q: 'Sebuah kota mengamati selama delapan tahun berturut-turut bahwa setiap musim liburan akhir tahun penjualan es krim dan angka kasus tenggelam di kolam renang sama-sama melonjak tajam. Analisis lebih lanjut memperlihatkan pada hari-hari suhu udara dingin namun diskon es krim besar-besaran tetap ada, penjualan es krim tetap naik sementara angka kasus tenggelam tidak naik. Simpulan induktif kausal apa yang paling sahih?',
    correct:
      'Kenaikan penjualan es krim tidak menyebabkan kasus tenggelam; keduanya hanya meningkat bersamaan saat musim panas/liburan akibat faktor ketiga yaitu suhu hangat dan tingginya aktivitas renang.',
    distractors: [
      'Penjualan es krim diskon murah mampu melindungi perenang dari risiko tenggelam di kolam.',
      'Larangan menjual es krim di sekitar kolam renang akan menghapus seluruh insiden tenggelam.',
      'Suhu udara dingin menyebabkan masyarakat berhenti menyukai es krim meskipun diberi potongan harga.',
      'Jumlah kolam renang di suatu kota selalu berbanding lurus dengan jumlah toko es krim.',
    ],
    exp: 'Uji manipulasi alami (diskon es krim di hari dingin menaikkan penjualan es krim TANPA menaikkan kasus tenggelam) memutus hubungan kausal langsung dan membuktikan korelasi sebelumnya adalah korelasi palsu akibat variabel ketiga (cuaca/aktivitas berenang).',
    tip: 'Jika menaikkan X secara terpisah tidak menaikkan Y, maka hubungan X dan Y sebelumnya disebabkan oleh faktor ketiga.',
  },
  {
    diff: 'Sulit',
    q: 'Dalam survei 2.000 perusahaan manufaktur selama satu dekade, 80% perusahaan yang kini menguasai pangsa pasar terbesar ternyata menghabiskan anggaran riset dan desain (R&D) di atas rata-rata industri. Seorang penasihat bisnis langsung menarik induksi bahwa setiap perusahaan kecil yang meningkatkan anggaran R&D-nya pasti akan menjadi penguasa pasar dalam satu dekade. Apa kekeliruan logika induktif utama dari penasihat tersebut?',
    correct:
      'Mengalami bias penyintas (survivorship bias) karena mengabaikan banyaknya perusahaan yang juga mengeluarkan anggaran R&D besar namun akhirnya tetap gagal atau bangkrut, serta mengabaikan arah terbalik bahwa perusahaan kaya memang mampu mendanai R&D besar.',
    distractors: [
      'Jumlah sampel 2.000 perusahaan manufaktur masih kurang dari satu juta responden individu.',
      'Anggaran pemasaran dan iklan televisi tidak dihitung ke dalam kategori biaya riset produk.',
      'Jangka waktu satu dekade terlalu singkat untuk mengamati perubahan tren konsumen ritel.',
      'Perusahaan teknologi perangkat lunak tidak selalu memiliki pabrik manufaktur fisik.',
    ],
    exp: 'Hanya menengok pemenang yang bertahan ("80% penguasa pasar punya R&D besar") tanpa menghitung laju kegagalan semua perusahaan ber-R&D besar (denominator yang hilang) adalah survivorship bias klasik.',
    tip: 'Kenali survivorship bias: mengamati ciri kelompok sukses tidak memberi tahu berapa persen kelompok berciri sama yang gagal.',
  },
  {
    diff: 'Sulit',
    q: 'Data empat pabrik tekstil identik dari grup yang sama menunjukkan: Pabrik 1 & 2 memasang sensor kelembapan otomatis dan mengalami penurunan benang putus sebesar 31% serta penurunan limbah kain 19%; Pabrik 3 memasang lampu LED baru saja dan tidak mengalami perubahan; Pabrik 4 memasang sensor kelembapan otomatis sekaligus melatih ulang operator mesin dan mengalami penurunan benang putus 47%. Simpulan induktif paling tepat adalah ...',
    correct:
      'Sensor kelembapan otomatis berkontribusi nyata menekan angka benang putus (~31%), dan penambahan pelatihan ulang operator berpotensi memberi efek tambahan yang lebih besar lagi (~47%).',
    distractors: [
      'Pemasangan lampu LED di Pabrik 3 merupakan penyebab utama putusnya benang di seluruh pabrik tekstil.',
      'Pelatihan ulang operator tanpa sensor kelembapan sudah pasti menghasilkan penurunan benang putus tepat 47%.',
      'Penurunan limbah kain di Pabrik 1 disebabkan oleh kualitas bahan pewarna benang yang berbeda.',
      'Pabrik 4 harus mencabut sensor kelembapan karena pelatihan operator saja cukup untuk segala masalah.',
    ],
    exp: 'Pabrik 1 & 2 mengisolasi dampak sensor kelembapan (−31%), sedangkan Pabrik 4 memperlihatkan kombinasi sensor + pelatihan menghasilkan efek lebih tinggi (−47%), namun tidak mengisolasi efek pelatihan sendirian.',
    tip: 'Jika dua perlakuan digabung pada Pabrik 4, jangan mengklaim efek gabungan (47%) sebagai hasil satu perlakuan sendirian.',
  },
  {
    diff: 'Sulit',
    q: 'Pengamat kebijakan membandingkan rasio keberhasilan layanan kesehatan jarak jauh (telemedisin) di 10 daerah terpencil dengan di 10 kota besar. Di kota besar, 88% pasien puas dengan konsultasi video; di daerah terpencil hanya 31% pasien yang puas, padahal dokter yang bertugas sama. Berdasarkan penelusuran lanjutan, keterbatasan sinyal seluler 4G memutus panggilan video di tengah diagnosis dan apotek setempat sering kehabisan obat resep. Simpulan induktif yang PALING TEPAT mengenai batas analogi ini adalah ...',
    correct:
      'Keberhasilan model telemedisin dari kota besar tidak dapat langsung dianalogikan ke daerah terpencil sebelum infrastruktur konektivitas jaringan dan rantai pasok obat lokal setara tersedia.',
    distractors: [
      'Dokter di daerah terpencil memiliki kompetensi medis lebih rendah dibanding dokter kota besar.',
      'Pasien di daerah terpencil menolak seluruh bentuk teknologi kesehatan modern secara permanen.',
      'Layanan telemedisin sebaiknya dihentikan total di kota besar karena gagal di daerah terpencil.',
      'Kualitas kamera ponsel pasien kota besar lebih berpengaruh terhadap kesembuhan penyakit dibanding obat.',
    ],
    exp: 'Analogi gagal apabila kondisi prasyarat penopang (sinyal jaringan & ketersediaan obat lokal) sangat berbeda di kedua konteks meskipun tenaga dokternya sama.',
    tip: 'Analogi antarwilayah menuntut kesetaraan infrastruktur pendukung yang relevan agar hasilnya dapat diprediksi serupa.',
  },
  {
    diff: 'Sulit',
    q: 'Lima studi terpisah selama dua puluh tahun meneliti efektivitas jam malam bagi remaja di kota-kota berbeda. Dua kota dengan tingkat pengawasan patroli komunitas aktif mencatat penurunan kenakalan jalanan malam hari sebesar 29%; dua kota tanpa patroli aktif tidak mengalami perubahan; satu kota bahkan mengalami kenaikan pelanggaran di jalan-jalan tikus yang tidak terawasi. Simpulan induktif paling matang dari sintesis kelima studi tersebut adalah ...',
    correct:
      'Aturan jam malam remaja tidak efektif secara otomatis hanya dari bunyi peraturan; keberhasilannya cenderung bergantung pada kekuatan pengawasan komunitas dan antisipasi pergeseran lokasi pelanggaran.',
    distractors: [
      'Aturan jam malam di kota mana pun dijamin gagal total sehingga tidak perlu diterapkan.',
      'Satu-satunya penyebab kenakalan remaja adalah keberadaan jalan tikus di permukiman padat.',
      'Dua kota dengan patroli aktif pasti berhasil menurunkan angka putus sekolah remaja sebesar 29%.',
      'Lima studi selama dua puluh tahun tidak memberikan petunjuk apa pun bagi perancang kebijakan kota.',
    ],
    exp: 'Sintesis lima studi membedakan aturan + patroli aktif (berhasil), tanpa patroli (tidak berubah), dan efek perpindahan ke area tak terawasi, menunjuk peran krusial kapasitas implementasi.',
    tip: 'Sintesis beberapa studi harus merangkum kondisi pembeda antara kasus yang berhasil dan kasus yang gagal.',
  },
  {
    diff: 'Sulit',
    q: 'Dalam audit kualitas air sumur warga di sekitar kawasan TPA sampah, data 30 sampel menunjukkan bahwa jarak sumur < 200 meter dari TPA berkorelasi kuat dengan tingginya kadar bakteri E. coli, KECUALI pada 4 sumur yang berjarak hanya 120 meter namun seluruhnya terletak di dataran lebih tinggi (hulu arah aliran air tanah) daripada TPA. Simpulan induktif paling akurat adalah ...',
    correct:
      'Kontaminasi air sumur oleh kawasan TPA lebih ditentukan oleh keterhubungan arah aliran air tanah dari TPA menuju sumur daripada sekadar jarak horizontal garis lurus semata.',
    distractors: [
      'Bakteri E. coli tidak mampu bergerak di dalam tanah lebih jauh dari jarak 150 meter.',
      'Empat sumur di dataran lebih tinggi membuktikan TPA tidak pernah mencemari air tanah sekitar.',
      'Semua sumur yang berjarak lebih dari 200 meter di bagian hilir aliran air pasti bebas bakteri.',
      'Kedalaman pengeboran sumur tidak memengaruhi kualitas kebersihan air minum warga desa.',
    ],
    exp: 'Keempat sumur pengecualian di jarak sangat dekat (120 m) yang berada di posisi hulu aliran tanah membongkar mekanisme kausal sebenarnya: bukan jarak meter garis lurus, melainkan posisi relatif terhadap arah aliran air tanah.',
    tip: 'Kasus pengecualian yang teratur sering menjadi kunci menemukan mekanisme kausal induktif yang lebih presisi.',
  },
  {
    diff: 'Sulit',
    q: 'Observasi atas 16 unit pelayanan publik memperlihatkan bahwa seluruh unit yang melampaui target kepuasan masyarakat ternyata menggabungkan dua hal sekaligus: digitalisasi antrean DAN evaluasi rutin mingguan atas keluhan warga. Sementara unit yang hanya melakukan digitalisasi antrean tanpa evaluasi keluhan mingguan hanya mengalami kenaikan kepuasan yang sangat kecil. Simpulan induktif paling tepat adalah ...',
    correct:
      'Digitalisasi antrean kemungkinan berperan sebagai alat bantu, tetapi umpan balik perbaikan berkelanjutan melalui evaluasi keluhan rutin sangat krusial untuk melampaui target kepuasan.',
    distractors: [
      'Digitalisasi antrean justru menghambat kepuasan masyarakat apabila tidak dipadukan dengan kuesioner kertas.',
      'Evaluasi rutin keluhan warga tanpa perangkat komputer apa pun pasti melampaui seluruh target layanan.',
      'Unit layanan yang belum melampaui target pasti kekurangan jumlah pegawai loket depan.',
      'Kepuasan masyarakat hanya ditentukan oleh kecepatan nomor antrean di ruang tunggu.',
    ],
    exp: 'Perbandingan dua kelompok mengungkapkan digitalisasi sendirian memberi kenaikan kecil, sedangkan kombinasi digitalisasi + evaluasi keluhan rutin consistently menghasilkan capaian tinggi (tidak ada uji evaluasi rutin tanpa digitalisasi, jadi opsi B keliru).',
    tip: 'Jangan menyimpulkan kecukupan tunggal komponen kedua jika belum pernah diamati terpisah dari komponen pertama.',
  },
  {
    diff: 'Sulit',
    q: 'Catatan historis panen mangga selama 12 tahun di sebuah kebun memperlihatkan bahwa pembungaan lebat yang terjadi setelah periode kering tegas minimal 45 hari diikuti panen berkualitas tinggi pada 10 tahun di antaranya. Adapun pada 2 tahun ketika bulan kemarau tetap sering turun hujan gerimis pendek, pohon hanya menumbuhkan banyak daun baru dan hasil buah turun 60%. Simpulan induktif paling berdasar adalah ...',
    correct:
      'Periode cekaman kering yang cukup panjang dan tegas sebelum masa berbunga tampak berperan penting memicu fase pembungaan optimal dibanding kemarau yang terus diselingi hujan.',
    distractors: [
      'Pohon mangga tidak membutuhkan air sama sekali sepanjang tahun mulai dari tanam hingga panen.',
      'Hujan gerimis selama dua hari setelah buah matang akan langsung membunuh seluruh pohon mangga.',
      'Pemupukan nitrogen dosis tinggi adalah penyebab tunggal turunnya hasil panen 60% pada 2 tahun basah.',
      'Semua tanaman buah tropis di dunia wajib tidak disiram selama tepat 45 hari setiap tahun.',
    ],
    exp: 'Metode Perbedaan sepanjang 12 tahun jelas membedakan periode kering tegas (10/12 tahun panen bagus) melawan kemarau basah (2 tahun gagal bunga), mendukung simpulan peran cekaman kering prabunga bagi kebun mangga tersebut.',
    tip: 'Pertahankan batas subjek ("pohon mangga pada pola kebun tersebut") dan hindari generalisasi ke "semua buah di dunia".',
  },
  {
    diff: 'Sulit',
    q: 'Sebuah daerah meneliti 24 jembatan tua berbahan baja. Sebanyak 9 jembatan yang berada di pesisir berudara garam dan jarang dicat ulang mengalami korosi struktural berat dalam 12 tahun. Sebaliknya, 7 jembatan di pesisir yang rutin dilapisi cat pelindung antikarat setiap 3 tahun serta 8 jembatan di pedalaman tanpa udara garam sama sekali tidak mengalami korosi berat. Simpulan induktif yang paling komprehensif dari seluruh data adalah ...',
    correct:
      'Paparan udara pesisir bergaram berisiko memicu korosi berat pada jembatan baja dalam 12 tahun apabila tidak diimbangi perawatan pelapisan antikarat secara berkala.',
    distractors: [
      'Jembatan baja yang berada di pedalaman sama sekali tidak dapat berkarat sampai kapan pun.',
      'Pengecatan ulang satu kali pada tahun pertama sudah cukup melindungi jembatan pesisir selama 50 tahun.',
      'Semua jembatan di daerah pesisir harus segera dibongkar sebelum berumur 12 tahun.',
      'Kualitas baja dari pabrik pembuat adalah satu-satunya faktor penentu munculnya karat jembatan.',
    ],
    exp: 'Tiga subkelompok sekaligus menunjukkan interaksi dua kondisi: risiko korosi berat muncul jika ada kombinasi paparan garam pesisir DAN absennya perawatan antikarat berkala.',
    tip: 'Pada data yang menunjukkan interaksi faktor lingkungan + proteksi, rumuskan simpulan kondisional ("berisiko apabila tidak diimbangi ...").',
  },
  {
    diff: 'Sulit',
    q: 'Peneliti ekonomi menyimpulkan dari data 40 koperasi desa bahwa koperasi yang membatasi pinjaman produktif hanya untuk usaha sudah berjalan minimal 1 tahun memiliki rasio kredit macet di bawah 2%, sedangkan koperasi yang bebas membiayai usaha rintisan baru tanpa riwayat usaha mencatat kredit macet rata-rata 17%. Bila koperasi desa ke-41 yang didominasi anggota petani musiman ingin menekan kredit macet dari 15% menjadi rendah, rekomendasi induktif paling beralasan adalah ...',
    correct:
      'Koperasi ke-41 dapat mempertimbangkan syarat rekam jejak usaha berjalan dan analisis kelayakan historis sebagai salah satu penyaring pinjaman produktifnya, sambil menyesuaikan dengan karakter arus kas musiman petani.',
    distractors: [
      'Koperasi ke-41 wajib menolak seluruh pengajuan pinjaman petani musiman karena petani musiman selalu macet.',
      'Pembatasan pinjaman bagi usaha berjalan 1 tahun dijamin menurunkan kredit macet menjadi tepat 0,0% di bulan pertama.',
      'Koperasi yang memiliki rasio kredit macet 17% pasti melakukan penggelapan dana simpanan wajib anggota.',
      'Tidak ada perbedaan risiko antara pembiayaan usaha yang telah berjalan dan usaha rintisan baru.',
    ],
    exp: 'Penerapan temuan induktif dari 40 koperasi ke koperasi ke-41 yang memiliki kekhasan petani musiman harus mengadopsi prinsip kehati-hatian penyaringan rekam jejak sambil menyesuaikan karakter arus kas musiman anggotanya.',
    tip: 'Penerapan kebijakan induktif selalu mengadaptasi prinsip yang terbukti berhasil terhadap konteks khas unit sasaran.',
  },
  {
    diff: 'Sulit',
    q: 'Selama tiga semester di empat program studi berbeda, mahasiswa yang mengambil mata kuliah prasyarat dan lulus dengan nilai minimal B memperoleh rata-rata nilai mata kuliah lanjutan sebesar 3,6 dari 4,0; sedangkan mahasiswa yang diizinkan mengambil mata kuliah lanjutan tanpa lulus prasyarat minimal B hanya meraih rata-rata 2,1. Simpulan induktif yang paling didukung bukti adalah ...',
    correct:
      'Penguasaan kuat atas materi prasyarat (minimal nilai B) cenderung menjadi fondasi krusial bagi keberhasilan akademik di mata kuliah lanjutan.',
    distractors: [
      'Mahasiswa yang mendapat nilai C pada mata kuliah prasyarat tidak berhak meneruskan kuliah di perguruan tinggi.',
      'Dosen mata kuliah lanjutan sengaja memberikan nilai rendah kepada mahasiswa yang belum lulus prasyarat.',
      'Seluruh mahasiswa yang meraih nilai A pada prasyarat pasti meraih nilai sempurna 4,0 pada semua mata kuliah.',
      'Keempat program studi tersebut memiliki tingkat kesulitan soal ujian yang rendah.',
    ],
    exp: 'Konsistensi pada empat program studi selama tiga semester (3,6 vs 2,1) menunjukkan penguasaan prasyarat minimal B mendukung kesiapan dan capaian di tingkat lanjutan.',
    tip: 'Jangan memunculkan motif negatif sepihak ("dosen sengaja memberi nilai rendah") tanpa bukti pendukung.',
  },
  {
    diff: 'Sulit',
    q: 'Empat kali pengujian prototipe turbin angin mikro di puncak bukit menghasilkan data berurutan: saat kecepatan angin 4 m/s menghasilkan 120 Watt; 6 m/s menghasilkan 405 Watt; 8 m/s menghasilkan 960 Watt; dan 10 m/s menghasilkan 1.875 Watt. Berdasarkan pola pertumbuhan empiris dan variasi seiring tersebut, kecenderungan induktif mana yang PALING AKURAT?',
    correct:
      'Daya keluaran turbin tumbuh jauh lebih cepat daripada kenaikan linear kecepatan angin (mendekati pola pangkat kubik), sehingga perubahan kecil kecepatan angin berdampak besar pada daya.',
    distractors: [
      'Setiap kenaikan kecepatan angin 2 m/s selalu menambah daya keluaran turbin dengan angka tetap sebesar 285 Watt.',
      'Jika kecepatan angin mencapai 100 m/s, turbin mikro tersebut pasti tetap berputar aman dan menghasilkan listrik stabil.',
      'Kecepatan angin 2 m/s pasti menghasilkan tepat separuh dari daya keluaran saat 4 m/s yakni 60 Watt.',
      'Penambahan sudut bilah turbin tidak berpengaruh sama sekali terhadap efisiensi penangkapan angin.',
    ],
    exp: 'Perhatikan rasio data: 4→8 m/s (kecepatan ×2) menaikkan daya dari 120 ke 960 Watt (×8 = 2³)! Dan 4→6 m/s (×1,5) menaikkan 120 ke 405 (×3,375 = 1,5³). Ini membuktikan pertumbuhan non-linear jauh lebih cepat dari linear (kubik).',
    tip: 'Cek rasio kelipatan input vs kelipatan output: saat input ×2 membuat output ×8, hubungannya kubik bukan linear.',
  },
];

export function buildTiuArgumenInduktif(): RawQuestion[] {
  const c = new QuestionCollector();
  ARGUMEN_ITEMS.forEach((item, idx) => {
    c.pushQ(
      'Memperkuat dan Memperlemah Argumen',
      item.diff,
      item.q,
      item.correct,
      item.distractors,
      item.exp,
      'Memperkuat dan Memperlemah Argumen',
      item.tip,
      idx * 7 + 3,
      undefined,
      item.visual
    );
  });
  INDUKTIF_ITEMS.forEach((item, idx) => {
    c.pushQ(
      'Penalaran Induktif',
      item.diff,
      item.q,
      item.correct,
      item.distractors,
      item.exp,
      'Penalaran Induktif',
      item.tip,
      idx * 11 + 5,
      undefined,
      item.visual
    );
  });
  return c.getItems();
}
