import type { Difficulty, QuestionTableData } from '../../types';
import {
  buildNumericDistractors,
  formatRp,
  QuestionCollector,
  type RawQuestion,
} from './tiuUtils';

function pushCostChoiceQ(
  c: QuestionCollector,
  diff: Difficulty,
  question: string,
  tablePrompt: QuestionTableData,
  correct: string,
  distractors: [string, string, string, string],
  explanation: string,
  tip: string,
  seed: number
) {
  c.pushQ(
    'Analisis Perbandingan Biaya',
    diff,
    question,
    correct,
    distractors,
    explanation,
    'Analisis Perbandingan Biaya',
    tip,
    seed,
    undefined,
    undefined,
    tablePrompt
  );
}

function pushCostNumericQ(
  c: QuestionCollector,
  diff: Difficulty,
  question: string,
  tablePrompt: QuestionTableData,
  correctVal: number,
  offsets: number[],
  explanation: string,
  tip: string,
  seed: number,
  formatFn: (n: number) => string = formatRp
) {
  const distractors = buildNumericDistractors(correctVal, offsets, formatFn);
  c.pushQ(
    'Analisis Perbandingan Biaya',
    diff,
    question,
    formatFn(correctVal),
    distractors,
    explanation,
    'Analisis Perbandingan Biaya',
    tip,
    seed,
    undefined,
    undefined,
    tablePrompt
  );
}

function addSufficiencyItems(c: QuestionCollector) {
  // Exact 40 Kecukupan Data: 8 A, 8 B, 8 C, 8 D, 8 E | 10 Mudah, 16 Menengah, 14 Sulit
  // 1 (Mudah - C)
  c.pushSufficiencyQ(
    'Mudah',
    'Berapakah nilai bilangan real 3x − y?',
    'x + y = 14',
    '2x − y = 7',
    'C',
    'Uji (1) saja: satu persamaan dua variabel memiliki banyak pasangan (x, y) sehingga nilai 3x − y tidak tunggal (contoh: x=4, y=10 → 2; x=10, y=4 → 26). Uji (2) saja: 2x − y = 7 juga tidak mengunci nilai 3x − y secara tunggal (x=5, y=3 → 12; x=6, y=5 → 13). Gabungkan (1) + (2): jumlahkan keduanya → 3x = 21 → x = 7 dan y = 7, sehingga 3x − y = 21 − 7 = 14 secara tunggal. Kunci C.',
    'Jika tidak ada kesebandingan langsung antara target 3x−y dengan masing-masing persamaan, gabungkan dua persamaan linear independen.'
  );

  // 2 (Mudah - A)
  c.pushSufficiencyQ(
    'Mudah',
    'Di sebuah toko alat tulis, berapakah total harga 2 buku tulis dan 4 pulpen?',
    'Harga 1 buku tulis dan 2 pulpen adalah Rp13.500.',
    'Harga 1 buku tulis Rp1.500 lebih mahal daripada harga 1 pulpen.',
    'A',
    'Target soal adalah 2b + 4p = 2(b + 2p). Uji (1) saja: b + 2p = 13.500, langsung dikali 2 menghasilkan 2b + 4p = Rp27.000 secara tunggal → (1) SAJA CUKUP. Uji (2) saja: b − p = 1.500 tidak mengunci nilai b + 2p → tidak cukup. Kunci A.',
    'Selalu periksa apakah bentuk yang ditanya merupakan kelipatan langsung dari satu persamaan saja!'
  );

  // 3 (Mudah - B)
  c.pushSufficiencyQ(
    'Mudah',
    'Berapakah nilai bilangan bulat positif n?',
    'n adalah bilangan prima kurang dari 10.',
    '10 < n < 13 dan n adalah bilangan prima.',
    'B',
    'Uji (1) saja: bilangan prima < 10 adalah 2, 3, 5, dan 7 (tidak tunggal). Uji (2) saja: bilangan bulat antara 10 dan 13 hanyalah 11 dan 12; satu-satunya bilangan prima adalah n = 11 (tunggal). Kunci B.',
    'Uji (2) sendirian dengan melupakan syarat pada (1).'
  );

  // 4 (Mudah - D)
  c.pushSufficiencyQ(
    'Mudah',
    'Sebuah persegi panjang memiliki keliling 36 cm. Berapakah luas persegi panjang tersebut?',
    'Panjang salah satu sisinya adalah 11 cm.',
    'Panjang sisi terpanjangnya 4 cm lebih panjang dari sisi terpendeknya.',
    'D',
    'Dari soal utama: 2(p + l) = 36 → p + l = 18. Uji (1) saja: jika satu sisi 11 cm, sisi lainnya 18 − 11 = 7 cm, sehingga luasnya tunggal = 11 × 7 = 77 cm² (cukup). Uji (2) saja: p − l = 4 dan p + l = 18 menghasilkan p = 11 dan l = 7, luas juga tunggal = 77 cm² (cukup). Masing-masing pernyataan saja cukup → Kunci D.',
    'Keliling persegi panjang sudah mengunci jumlah p + l.',
    {
      kind: 'geometry',
      title: 'Identifikasi Sisi Persegi Panjang (p + l = 18)',
      shape: 'rect',
      labels: { width: 'p = 11 cm', height: 'l = 7 cm' },
      formula: 'L = 11 × 7 = 77 cm² (Cukup dari (1) saja maupun (2) saja)',
    }
  );

  // 5 (Mudah - E)
  c.pushSufficiencyQ(
    'Mudah',
    'Apakah x > y, jika diketahui x dan y adalah bilangan real?',
    'x + y = 20',
    '2x + 2y = 40',
    'E',
    'Uji (1) saja: x + y = 20 dapat dipenuhi oleh x = 15, y = 5 (x > y → Ya) maupun x = 5, y = 15 (x > y → Tidak). Uji (2) saja: 2x + 2y = 40 setara persis dengan x + y = 20 (kelipatan 2). Menggabungkan keduanya tidak menambah informasi baru sehingga x > y tetap tidak dapat dipastikan. Kunci E.',
    'Waspadai dua persamaan yang sebenarnya identik (kelipatan skalar satu sama lain).'
  );

  // 6 (Mudah - A)
  c.pushSufficiencyQ(
    'Mudah',
    'Apakah bilangan bulat positif k habis dibagi 6?',
    'k habis dibagi 18.',
    'k habis dibagi 3.',
    'A',
    'Uji (1) saja: karena 18 = 6 × 3, setiap bilangan yang habis dibagi 18 pasti habis dibagi 6 (selalu Ya → cukup). Uji (2) saja: kelipatan 3 bisa 9 (tidak habis dibagi 6) atau 12 (habis dibagi 6) → tidak cukup. Kunci A.',
    'Kelipatan suatu angka selalu habis dibagi seluruh faktor pembagi angka tersebut.'
  );

  // 7 (Mudah - B)
  c.pushSufficiencyQ(
    'Mudah',
    'Berapakah rata-rata nilai ulangan 5 siswa kelas VIII-A?',
    'Nilai terendah 72 dan nilai tertinggi 94.',
    'Jumlah total nilai kelima siswa tersebut adalah 415.',
    'B',
    'Uji (1) saja: rentang nilai minimum dan maksimum tidak menentukan nilai 3 siswa tengah sehingga rata-rata belum diketahui. Uji (2) saja: rata-rata = jumlah nilai ÷ banyak data = 415 ÷ 5 = 83 secara tunggal → cukup. Kunci B.',
    'Untuk mencari rata-rata, cukup diketahui total jumlah dan banyaknya data tanpa perlu rincian tiap anggota.'
  );

  // 8 (Mudah - C)
  c.pushSufficiencyQ(
    'Mudah',
    'Berapakah waktu yang ditempuh oleh sebuah bus untuk menempuh rute Kota P ke Kota Q pada kecepatan konstan?',
    'Jarak antara Kota P dan Kota Q adalah 240 km.',
    'Kecepatan konstan bus tersebut adalah 60 km/jam.',
    'C',
    'Waktu = Jarak ÷ Kecepatan. Uji (1) saja: hanya ada jarak tanpa kecepatan → tidak cukup. Uji (2) saja: hanya ada kecepatan tanpa jarak → tidak cukup. Gabungan (1) + (2): Waktu = 240 ÷ 60 = 4 jam secara tunggal. Kunci C.',
    'Besaran waktu menuntut rasio atau nilai jarak serta kecepatan bersama-sama.'
  );

  // 9 (Mudah - D)
  c.pushSufficiencyQ(
    'Mudah',
    'Pada segitiga siku-siku ABC (siku-siku di B) dengan panjang sisi miring AC = 13 cm, berapakah luas segitiga ABC?',
    'Panjang sisi AB adalah 5 cm.',
    'Keliling segitiga ABC adalah 30 cm.',
    'D',
    'Uji (1) saja: dengan Pythagoras, BC = √(13² − 5²) = 12 cm, sehingga luas = ½ × 5 × 12 = 30 cm² (tunggal). Uji (2) saja: AB + BC = 30 − 13 = 17 dan AB² + BC² = 169 → AB·BC = [(AB+BC)² − (AB²+BC²)]/2 = (289 − 169)/2 = 60, sehingga luas = ½·AB·BC = 30 cm² (tunggal tanpa perlu tahu sisi mana yang 5 atau 12!). Masing-masing cukup → Kunci D.',
    'Pada segitiga siku-siku, luas = ½·a·b dapat dicari langsung dari (a+b)² = a² + b² + 2ab.'
  );

  // 10 (Mudah - E)
  c.pushSufficiencyQ(
    'Mudah',
    'Berapakah umur Rina saat ini (dalam tahun)?',
    'Umur Rina saat ini lebih tua 5 tahun daripada umur adiknya, Sinta.',
    'Lima tahun yang akan datang, selisih umur Rina dan Sinta adalah 5 tahun.',
    'E',
    'Uji (1) saja: R − S = 5 memiliki tak hingga banyak solusi. Uji (2) saja: selisih umur dua orang selalu tetap sepanjang waktu, sehingga informasi selisih 5 tahun lima tahun mendatang identik dengan R − S = 5. Gabungan (1) + (2) tetap menyisakan satu persamaan untuk dua variabel. Kunci E.',
    'Selisih umur dua orang sepanjang waktu bernilai konstan sehingga tidak memberi persamaan independen baru.'
  );

  // 11 (Menengah - A)
  c.pushSufficiencyQ(
    'Menengah',
    'Jika a dan b adalah bilangan real dengan a ≠ b, berapakah nilai (a² − b²) / (a − b)?',
    'a + b = 15',
    'a − b = 3',
    'A',
    'Sederhanakan bentuk target (dengan a ≠ b): (a² − b²)/(a − b) = (a − b)(a + b)/(a − b) = a + b. Uji (1) saja: diketahui a + b = 15, sehingga nilai bentuk tersebut tunggal = 15 → cukup. Uji (2) saja: hanya mengetahui a − b = 3 tidak mengunci nilai a + b (contoh a=5,b=2 → 7; a=10,b=7 → 17) → tidak cukup. Kunci A.',
    'Faktorkan aljabar target lebih dulu sebelum menilai kecukupan pernyataan (1) dan (2).'
  );

  // 12 (Menengah - B)
  c.pushSufficiencyQ(
    'Menengah',
    'Apakah bilangan real p bernilai negatif (p < 0)?',
    'p² = 36',
    'p³ + 216 = 0',
    'B',
    'Uji (1) saja: p² = 36 menghasilkan p = 6 (p < 0 → Tidak) atau p = −6 (p < 0 → Ya) → tidak tunggal. Uji (2) saja: p³ = −216 hanya memiliki satu akar real yaitu p = −6, sehingga p < 0 selalu bernilai Ya secara tunggal → cukup. Kunci B.',
    'Pangkat genap (p²) menyembunyikan tanda (+/−), sedangkan pangkat ganjil (p³) mengunci tanda.'
  );

  // 13 (Menengah - C)
  c.pushSufficiencyQ(
    'Menengah',
    'Berapakah persentase keuntungan bersih toko dari penjualan sebuah jaket?',
    'Harga jual jaket adalah Rp312.000.',
    'Keuntungan nominal penjualan jaket tersebut adalah Rp72.000.',
    'C',
    'Persentase untung = (Untung ÷ Harga Beli) × 100%, dengan Harga Beli = Harga Jual − Untung. Uji (1) saja: hanya ada harga jual → tidak cukup. Uji (2) saja: hanya ada nominal untung → tidak cukup. Gabungan (1) + (2): Harga Beli = 312.000 − 72.000 = Rp240.000 → Persentase untung = (72.000/240.000) × 100% = 30% secara tunggal. Kunci C.',
    'Hati-hati: dasar pembagi persentase untung adalah harga beli (modal), bukan harga jual.'
  );

  // 14 (Menengah - D)
  c.pushSufficiencyQ(
    'Menengah',
    'Sebuah lingkaran memiliki pusat di O. Berapakah luas lingkaran tersebut?',
    'Keliling lingkaran tersebut adalah 22π cm.',
    'Panjang tali busur terpanjang yang dapat dibuat di dalam lingkaran tersebut adalah 22 cm.',
    'D',
    'Uji (1) saja: 2πr = 22π → r = 11 cm → luas tunggal = 121π cm². Uji (2) saja: tali busur terpanjang lingkaran adalah diameternya (d = 22 cm → r = 11 cm) → luas juga tunggal = 121π cm². Masing-masing cukup → Kunci D.',
    'Ingat istilah geometri: tali busur terpanjang pada lingkaran adalah diameter lingkaran.'
  );

  // 15 (Menengah - E)
  c.pushSufficiencyQ(
    'Menengah',
    'Apakah hasil kali xy lebih besar daripada nol (xy > 0) untuk bilangan real x dan y?',
    'x > −3',
    'y < 4',
    'E',
    'Uji (1) saja: tanpa info y, nilai xy tidak terkunci. Uji (2) saja: tanpa info x, nilai xy tidak terkunci. Gabungkan (1) + (2): kita bisa memilih x = 2 (> −3) dan y = 1 (< 4) sehingga xy = 2 > 0 (Ya); atau memilih x = 2 dan y = −1 (< 4) sehingga xy = −2 < 0 (Tidak); atau x = 0 sehingga xy = 0. Tidak tunggal → Kunci E.',
    'Pada pertidaksamaan batas satu arah (x > −3 dan y < 4), tanda positif, nol, dan negatif masih bisa terjadi sekaligus.',
    {
      kind: 'number-line',
      title: 'Uji Tanda Perkalian xy dari Batas x > −3 dan y < 4',
      rows: [
        { label: 'Rentang x', minLabel: '−3', maxLabel: '+∞', leftClosed: false, rightClosed: false, spanText: 'Mencakup (−), 0, (+)' },
        { label: 'Rentang y', minLabel: '−∞', maxLabel: '4', leftClosed: false, rightClosed: false, spanText: 'Mencakup (−), 0, (+)' },
      ],
      conclusion: 'Karena x dan y masing-masing bisa positif, nol, atau negatif, tanda xy tidak dapat dipastikan.',
    }
  );

  // 16 (Menengah - A)
  c.pushSufficiencyQ(
    'Menengah',
    'Dalam suatu kelas terdapat 32 siswa. Berapakah banyak siswa laki-laki di kelas tersebut?',
    'Perbandingan jumlah siswa laki-laki dan perempuan adalah 3 : 5.',
    'Jumlah siswa perempuan lebih banyak daripada jumlah siswa laki-laki.',
    'A',
    'Uji (1) saja: L : P = 3 : 5 dan L + P = 32 → L = (3/8) × 32 = 12 siswa secara tunggal → cukup. Uji (2) saja: hanya menyebut P > L sehingga L bisa bernilai 15, 14, 10, dll → tidak cukup. Kunci A.',
    'Perbandingan dua kelompok ditambah jumlah total dari soal langsung menentukan jumlah masing-masing.'
  );

  // 17 (Menengah - B)
  c.pushSufficiencyQ(
    'Menengah',
    'Berapakah nilai bilangan bulat positif m?',
    'm adalah faktor prima dari 30.',
    'm² − 7m + 10 = 0 dan m habis dibagi 5.',
    'B',
    'Uji (1) saja: faktor prima dari 30 adalah 2, 3, dan 5 (ada 3 kemungkinan → tidak tunggal). Uji (2) saja: (m − 5)(m − 2) = 0 memberi m = 5 atau m = 2; syarat "m habis dibagi 5" menyaring tunggal menjadi m = 5 → cukup. Kunci B.',
    'Periksa seluruh syarat tambahan di dalam pernyataan yang sama (kuadrat + syarat habis dibagi 5).'
  );

  // 18 (Menengah - C)
  c.pushSufficiencyQ(
    'Menengah',
    'Pada baris aritmetika m, n, p, q (dengan beda tetap), berapakah nilai suku ke-4 (q)?',
    'm = 7',
    'p = 19',
    'C',
    'Uji (1) saja: hanya tahu suku pertama m = 7 tanpa beda barisan → q tidak dapat ditentukan. Uji (2) saja: hanya tahu suku ketiga p = 19 tanpa beda → q tidak dapat ditentukan. Gabungkan (1) + (2): m = 7 dan p = m + 2b = 19 → 2b = 12 → b = 6, sehingga q = p + b = 19 + 6 = 25 secara tunggal. Kunci C.',
    'Suatu barisan aritmetika terkunci tunggal apabila dua sukunya beserta posisinya diketahui.'
  );

  // 19 (Menengah - D)
  c.pushSufficiencyQ(
    'Menengah',
    'Sebuah tabung tertutup memiliki tinggi 10 cm. Berapakah volume tabung tersebut?',
    'Luas alas tabung tersebut adalah 154 cm².',
    'Keliling alas lingkaran tabung tersebut adalah 44 cm (gunakan π = 22/7).',
    'D',
    'Volume tabung = Luas alas × tinggi (t = 10 cm sudah diketahui). Uji (1) saja: V = 154 × 10 = 1.540 cm³ (tunggal). Uji (2) saja: 2 × (22/7) × r = 44 → r = 7 cm → Luas alas = (22/7) × 7² = 154 cm² → V = 1.540 cm³ (tunggal). Masing-masing cukup → Kunci D.',
    'Keliling lingkaran alas sudah cukup mengunci jari-jari r dan luas alas lingkaran.'
  );

  // 20 (Menengah - E)
  c.pushSufficiencyQ(
    'Menengah',
    'Jika a, b, dan c adalah bilangan bulat, apakah c merupakan bilangan ganjil?',
    'a + b adalah bilangan genap.',
    'a + b + 2c adalah bilangan genap.',
    'E',
    'Uji (1) saja: tidak menyebut c sama sekali → tidak cukup. Uji (2) saja: karena 2c selalu genap untuk setiap bilangan bulat c, pernyataan "a + b + 2c genap" hanya berarti a + b genap—sama sekali tidak membatasi paritas c! Gabungan (1) + (2): c bisa 1 (ganjil) atau 2 (genap) sementara a=2, b=4 tetap membuat keduanya benar. Kunci E.',
    'Bilangan bulat apa pun jika dikali 2 (seperti 2c) selalu genap sehingga informasi tentang paritas c lenyap.'
  );

  // 21 (Menengah - A)
  c.pushSufficiencyQ(
    'Menengah',
    'Berapakah nilai dari x² − y²?',
    'x + y = 9 dan x − y = 4',
    'x² + y² = 53',
    'A',
    'Ingat identitas x² − y² = (x + y)(x − y). Uji (1) saja: x² − y² = 9 × 4 = 36 secara tunggal → cukup. Uji (2) saja: x² + y² = 53 dapat dipenuhi oleh (x, y) = (7, 2) sehingga x² − y² = 45, maupun (2, 7) sehingga x² − y² = −45 → tidak tunggal. Kunci A.',
    'Kenali perbedaan pola: (x+y)(x−y) langsung mengunci x²−y², sementara x²+y² gagal menjaga urutan tanda.'
  );

  // 22 (Menengah - B)
  c.pushSufficiencyQ(
    'Menengah',
    'Dalam sebuah kotak hanya terdapat bola merah dan bola biru yang siap diambil satu secara acak. Berapakah peluang terambilnya bola merah?',
    'Jumlah bola biru di dalam kotak adalah 12 butir.',
    'Perbandingan banyak bola merah dan bola biru adalah 2 : 3.',
    'B',
    'Peluang(merah) = Merah / (Merah + Biru). Uji (1) saja: banyak bola merah tidak diketahui → tidak cukup. Uji (2) saja: M : B = 2 : 3 berarti M = 2k dan B = 3k, sehingga P(merah) = 2k / (2k + 3k) = 2/5 secara tunggal tanpa perlu mengetahui jumlah mutlak masing-masing! Kunci B.',
    'Peluang hanya bergantung pada rasio proporsi, bukan jumlah absolut bola.'
  );

  // 23 (Menengah - C)
  c.pushSufficiencyQ(
    'Menengah',
    'Mesin A dan Mesin B masing-masing bekerja dengan kecepatan konstan sendiri-sendiri. Berapa jam waktu yang dibutuhkan jika Mesin A dan Mesin B bekerja bersama-sama menyelesaikan 1 pesanan percetakan?',
    'Mesin A sendirian dapat menyelesaikan 1 pesanan tersebut dalam 6 jam.',
    'Kecepatan kerja Mesin B sama dengan setengah kecepatan kerja Mesin A.',
    'C',
    'Uji (1) saja: laju A = 1/6 pesanan/jam, tetapi laju B belum diketahui → tidak cukup. Uji (2) saja: laju B = ½ laju A memberi rasio, tetapi laju absolut A belum diketahui → tidak cukup. Gabungkan (1) + (2): laju A = 1/6 dan laju B = 1/12 → laju gabungan = 1/6 + 1/12 = 3/12 = 1/4 pesanan/jam → waktu bersama = 4 jam tunggal. Kunci C.',
    'Pernyataan rasio kecepatan membutuhkan satu patokan laju absolut agar menghasilkan nilai waktu.'
  );

  // 24 (Menengah - D)
  c.pushSufficiencyQ(
    'Menengah',
    'Jika diketahui a > 0 dan b > 0, manakah yang lebih besar: a atau b?',
    'a / b = 5 / 4',
    'a − b = 3',
    'D',
    'Uji (1) saja: karena a, b > 0 dan a/b = 5/4 > 1, pasti a > b (cukup). Uji (2) saja: a − b = 3 > 0 → pasti a > b (cukup). Masing-masing cukup → Kunci D.',
    'Jika hanya ditanya perbandingan lebih besar/kecil (bukan nilai angka a dan b), rasio > 1 dengan syarat positif maupun selisih > 0 masing-masing sudah cukup.'
  );

  // 25 (Menengah - E)
  c.pushSufficiencyQ(
    'Menengah',
    'Berapakah median dari 5 bilangan bulat positif terurut: 4, 7, x, y, 18 (dengan 4 ≤ 7 ≤ x ≤ y ≤ 18)?',
    'Rata-rata kelima bilangan tersebut adalah 10.',
    'Jangkauan (selisih nilai terbesar dan terkecil) kelima bilangan tersebut adalah 14.',
    'E',
    'Karena data sudah terurut (4, 7, x, y, 18), mediannya adalah x. Uji (1) saja: (4+7+x+y+18)/5 = 10 → x + y = 21 → masih bisa x = 7 (y = 14) atau x = 9 (y = 12) → tidak tunggal. Uji (2) saja: jangkauan = 18 − 4 = 14 sudah pasti berlaku tanpa membatasi x. Gabungan (1) + (2) tetap menyisakan banyak solusi untuk x. Kunci E.',
    'Selalu periksa apakah nilai statistik seperti jangkauan sudah terkunci otomatis oleh batas data awal soal.'
  );

  // 26 (Menengah - A)
  c.pushSufficiencyQ(
    'Menengah',
    'Berapakah nilai bilangan bulat x yang memenuhi pertidaksamaan |x − 4| < 2?',
    'x adalah bilangan genap.',
    'x adalah bilangan prima.',
    'A',
    'Pertidaksamaan |x − 4| < 2 berarti 2 < x < 6, sehingga kandidat bilangan bulat x hanyalah {3, 4, 5}. Uji (1) saja: satu-satunya bilangan genap dalam {3, 4, 5} adalah x = 4 (tunggal → cukup). Uji (2) saja: dalam {3, 4, 5} terdapat dua bilangan prima yaitu 3 dan 5 (tidak tunggal → tidak cukup). Kunci A.',
    'Selesaikan pertidaksamaan nilai mutlak menjadi daftar kandidat bulat terlebih dahulu, baru uji syarat (1) dan (2).'
  );

  // 27 (Sulit - B)
  c.pushSufficiencyQ(
    'Sulit',
    'Untuk tiga bilangan real terurut a < b < c, apakah nilai rata-rata ketiganya lebih besar daripada mediannya?',
    'a > 0 dan c > 0',
    'c − b > b − a',
    'B',
    'Karena a < b < c, median ketiga bilangan adalah b. Rata-rata > Median ⇔ (a + b + c)/3 > b ⇔ a + c > 2b ⇔ c − b > b − a. Uji (1) saja: a = 1, b = 5, c = 6 memberi rata-rata 4 < 5 (Tidak), sedangkan a = 1, b = 2, c = 9 memberi rata-rata 4 > 2 (Ya) → tidak cukup. Uji (2) saja: syarat c − b > b − a persis ekuivalen dengan rata-rata > b (selalu Ya → cukup!). Kunci B.',
    'Terjemahkan hubungan antara rata-rata dan median tiga bilangan berurutan menjadi perbandingan jarak (c−b) vs (b−a).'
  );

  // 28 (Sulit - C)
  c.pushSufficiencyQ(
    'Sulit',
    'Jika x dan y adalah bilangan bulat positif dengan x > y, berapakah nilai x − y?',
    'x² − y² = 45',
    'x + y = 15',
    'C',
    'Faktorkan x² − y² = (x − y)(x + y). Uji (1) saja: untuk bilangan bulat positif, (x − y)(x + y) = 45 memiliki lebih dari satu pemfaktoran sah, misalnya (1×45 → x−y=1), (3×15 → x−y=3), atau (5×9 → x−y=5) → tidak tunggal. Uji (2) saja: x + y = 15 menghasilkan banyak pasangan (x−y bisa 1, 3, 5, dst.) → tidak tunggal. Gabungkan (1) + (2): 15(x − y) = 45 → x − y = 3 secara tunggal (x=9, y=6). Kunci C.',
    'Jangan mengira selisih kuadrat bilangan bulat selalu tunggal; cek semua pasangan faktor dari 45!'
  );

  // 29 (Sulit - D)
  c.pushSufficiencyQ(
    'Sulit',
    'Diketahui x adalah bilangan real bukan nol (x ≠ 0). Apakah x³ > x²?',
    'x > 2',
    'x < 0',
    'D',
    'Pertidaksamaan x³ > x² ⇔ x²(x − 1) > 0. Karena x ≠ 0, maka x² selalu bernilai positif, sehingga pertidaksamaan ekuivalen tepat dengan syarat x > 1. Uji (1) saja: jika x > 2, otomatis x > 1 sehingga x³ > x² selalu bernilai Ya secara tunggal (cukup). Uji (2) saja: jika x < 0, maka x tidak pernah > 1 sehingga x³ > x² selalu bernilai Tidak secara tunggal (cukup!). Masing-masing saja cukup → Kunci D.',
    'Sederhanakan ketidaksamaan x³ > x² menjadi x > 1 (karena x² > 0 untuk x ≠ 0), lalu ingat bahwa jawaban "pasti Tidak" juga berarti cukup.'
  );

  // 30 (Sulit - E)
  c.pushSufficiencyQ(
    'Sulit',
    'Pada segi empat konveks ABCD, berapakah besar sudut dalam B?',
    'Besar sudut A = 80° dan besar sudut D = 100°.',
    'Sisi AB sejajar dengan sisi CD.',
    'E',
    'Uji (1) saja: A + D = 180° hanya menyisakan B + C = 180°, sudut B belum tunggal. Uji (2) saja: AB // CD berarti ABCD trapesium sehingga B + C = 180° (dan A + D = 180°), tetapi ukuran masing-masing sudut tetap belum diketahui. Gabungkan (1) + (2): A = 80° dan D = 100° otomatis memenuhi syarat kesejajaran AB // CD sehingga tetap hanya diketahui B + C = 180° (B bisa 90° jika trapesium siku-siku, atau 110° jika tidak). Kunci E.',
    'Dalam trapesium dengan AB // CD, pasangan sudut sepihak (A+D) dan (B+C) masing-masing saling berjumlah 180° secara terpisah.'
  );

  // 31 (Sulit - A)
  c.pushSufficiencyQ(
    'Sulit',
    'Berapakah sisa pembagian bilangan bulat positif n oleh 6?',
    'n = 12k + 5 untuk suatu bilangan bulat positif k.',
    'n adalah bilangan ganjil yang lebih besar daripada 7.',
    'A',
    'Uji (1) saja: karena 12k habis dibagi 6 (12k = 6 × 2k), pembagian n = 6(2k) + 5 oleh 6 selalu menghasilkan sisa tepat 5 secara tunggal → cukup. Uji (2) saja: n = 9 dibagi 6 bersisa 3, sedangkan n = 11 dibagi 6 bersisa 5 → tidak tunggal. Kunci A.',
    'Pecah bentuk aljabar menjadi kelipatan pembagi (6) ditambah konstanta sisa (< 6).'
  );

  // 32 (Sulit - B)
  c.pushSufficiencyQ(
    'Sulit',
    'Berapakah luas daerah belah ketupat PQRS?',
    'Panjang sisi PQ adalah 10 cm.',
    'Panjang kedua diagonalnya masing-masing adalah 12 cm dan 16 cm.',
    'B',
    'Luas belah ketupat = ½ × d₁ × d₂. Uji (1) saja: diketahui sisi 10 cm belum menentukan besar sudut dalam atau panjang diagonal (luas maksimal 100 cm² jika persegi, atau lebih kecil jika miring) → tidak cukup. Uji (2) saja: ½ × 12 × 16 = 96 cm² secara tunggal → cukup. Kunci B.',
    'Berbeda dengan persegi, belah ketupat dengan panjang sisi sama memiliki banyak variasi sudut dan luas.'
  );

  // 33 (Sulit - C)
  c.pushSufficiencyQ(
    'Sulit',
    'Dari seluruh 50 peserta seminar, setiap peserta berstatus ASN atau non-ASN, serta berjenis kelamin pria atau wanita. Berapakah banyak peserta wanita yang berstatus non-ASN?',
    'Terdapat 32 peserta berstatus ASN dan 28 peserta berjenis kelamin pria.',
    'Banyak peserta pria yang berstatus ASN adalah 20 orang.',
    'C',
    'Uji (1) saja: diketahui Non-ASN = 50 − 32 = 18 orang dan Wanita = 50 − 28 = 22 orang, tetapi irisan di antara keduanya belum diketahui → tidak cukup. Uji (2) saja: tanpa total ASN maupun total pria, sel lain tidak terkunci → tidak cukup. Gabungkan (1) + (2): Pria non-ASN = 28 − 20 = 8 orang → Wanita non-ASN = 18 − 8 = 10 orang secara tunggal! Kunci C.',
    'Buat tabel kontingensi 2×2 (ASN/Non-ASN × Pria/Wanita) saat menggabungkan dua pernyataan.',
    {
      kind: 'venn',
      title: 'Tabel Silang Peserta Seminar (Total = 50)',
      mode: 'two-set',
      sets: [{ label: 'ASN (32)' }, { label: 'Pria (28)' }],
      intersectionLabel: 'Pria ASN = 20',
      onlyLeft: 'Wanita ASN = 12',
      onlyRight: 'Pria Non-ASN = 8',
      outside: 'Wanita Non-ASN = 10',
      conclusion: 'Gabungan (1) dan (2) melengkapi seluruh 4 sel menjadi tunggal: Wanita Non-ASN = 10.',
    }
  );

  // 34 (Sulit - D)
  c.pushSufficiencyQ(
    'Sulit',
    'Apakah rata-rata gaji bulanan pegawai Divisi X meningkat setelah satu pegawai baru direkrut tepat menggantikan satu pegawai lama yang pensiun?',
    'Gaji pegawai baru tersebut 20% lebih tinggi daripada gaji pegawai yang pensiun.',
    'Total anggaran gaji bulanan seluruh pegawai Divisi X tidak berubah sebelum dan sesudah pergantian tersebut.',
    'D',
    'Jumlah pegawai Divisi X tetap sama (N − 1 + 1 = N). Rata-rata = Total Gaji ÷ N. Uji (1) saja: gaji pengganti lebih tinggi daripada yang pensiun → Total Gaji naik dengan N tetap → rata-rata pasti meningkat (selalu Ya → cukup). Uji (2) saja: Total Gaji sama dengan N tetap → rata-rata tetap sama, sehingga jawaban atas "apakah meningkat?" pasti TIDAK secara tunggal (cukup!). Masing-masing cukup → Kunci D.',
    'Ingat kaidah emas: rata-rata naik bila dan hanya bila pengganti bernilai lebih tinggi daripada yang keluar.'
  );

  // 35 (Sulit - E)
  c.pushSufficiencyQ(
    'Sulit',
    'Jika x dan y adalah bilangan bulat, berapakah nilai x?',
    '|x| = 4',
    'y = x² − 10',
    'E',
    'Uji (1) saja: |x| = 4 menghasilkan x = 4 atau x = −4 (tidak tunggal). Uji (2) saja: nilai x bebas tidak ditentukan (tidak tunggal). Gabungkan (1) + (2): baik x = 4 maupun x = −4 sama-sama menghasilkan x² = 16 → y = 6, sehingga kondisi (2) tidak membedakan tanda x sama sekali! x tetap bisa 4 atau −4. Kunci E.',
    'Persamaan dengan x² tetap simetris terhadap +x dan −x sehingga tidak pernah mengunci tanda dari |x|.'
  );

  // 36 (Sulit - A)
  c.pushSufficiencyQ(
    'Sulit',
    'Sebuah lingkaran menyinggung keempat sisi bagian dalam sebuah persegi (lingkaran dalam persegi). Berapakah panjang jari-jari lingkaran tersebut?',
    'Luas persegi tersebut adalah 196 cm².',
    'Keempat sudut persegi tersebut masing-masing berukuran 90°.',
    'A',
    'Uji (1) saja: sisi persegi s = √196 = 14 cm; karena lingkaran menyinggung keempat sisi persegi, diameternya sama dengan sisi persegi (d = 14 cm → r = 7 cm secara tunggal → cukup). Uji (2) saja: sudut 90° adalah sifat semua persegi tanpa memberi informasi panjang ukuran → tidak cukup. Kunci A.',
    'Lingkaran di dalam persegi yang menyinggung keempat sisi memiliki diameter persis sama dengan sisi persegi.',
    {
      kind: 'geometry',
      title: 'Lingkaran Menyinggung Keempat Sisi Persegi',
      shape: 'circle-in-square',
      labels: { side: 's = 14 cm', radius: 'r = 7 cm' },
      formula: 's = √196 = 14 cm ⇒ d = 14 cm ⇒ r = 7 cm (Pernyataan 1 saja cukup)',
    }
  );

  // 37 (Sulit - B)
  c.pushSufficiencyQ(
    'Sulit',
    'Apakah x + y > 0 untuk bilangan real x dan y?',
    'x > 0 dan y < 0',
    'x > |y|',
    'B',
    'Uji (1) saja: jika x = 5, y = −2 → x + y = 3 > 0 (Ya); jika x = 2, y = −5 → x + y = −3 < 0 (Tidak) → tidak cukup. Uji (2) saja: sifat nilai mutlak menyatakan |y| ≥ −y untuk semua bilangan real y. Karena x > |y| dan |y| ≥ −y, maka pasti x > −y ⇒ x + y > 0 selalu bernilai Ya! (Contoh: jika y = −5, x > 5 → x + y > 0; jika y = 3, x > 3 → x + y > 6 > 0). Kunci B.',
    'Ketaksamaan x > |y| menjamin x lebih positif daripada besaran mutlak y, sehingga x + y selalu positif.'
  );

  // 38 (Sulit - C)
  c.pushSufficiencyQ(
    'Sulit',
    'Dalam bulan April yang terdiri atas 30 hari penuh, berapakah total omzet penjualan sebuah gerai pada 10 hari terakhir bulan tersebut?',
    'Rata-rata omzet harian gerai selama 30 hari penuh di bulan April adalah Rp2.400.000.',
    'Rata-rata omzet harian gerai selama 20 hari pertama bulan April adalah Rp2.100.000.',
    'C',
    'Uji (1) saja: hanya memberi total 30 hari = 30 × 2,4 jt = Rp72 juta tanpa memisahkan 20 hari awal → tidak cukup. Uji (2) saja: hanya memberi total 20 hari awal = Rp42 juta → tidak cukup. Gabungkan (1) + (2): Total 10 hari terakhir = 72 juta − 42 juta = Rp30.000.000 secara tunggal. Kunci C.',
    'Total subset sisa (10 hari akhir) dapat dihitung tunggal apabila total keseluruhan (30 hari) dan komplemennya (20 hari awal) diketahui.'
  );

  // 39 (Sulit - D)
  c.pushSufficiencyQ(
    'Sulit',
    'Diketahui fungsi linear f(x) = ax + b untuk suatu konstanta real a dan b. Berapakah nilai b?',
    'f(0) = 9',
    'f(1) = 13 dan f(2) = 17',
    'D',
    'Uji (1) saja: f(0) = a(0) + b = 9 → langsung diperoleh b = 9 secara tunggal → cukup. Uji (2) saja: a + b = 13 dan 2a + b = 17 menghasilkan a = 4 dan b = 9 secara tunggal → cukup. Masing-masing saja cukup → Kunci D.',
    'Nilai fungsi pada x = 0 langsung memberi konstanta potong b tanpa perlu mencari gradien a.'
  );

  // 40 (Sulit - E)
  c.pushSufficiencyQ(
    'Sulit',
    'Pada pemilihan ketua koperasi, setiap anggota yang hadir memberikan tepat satu suara sah untuk Calon P atau Calon Q (tidak ada suara abstain atau tidak sah). Berapakah selisih banyak suara antara Calon P dan Calon Q?',
    'Calon P memperoleh 60% dari seluruh suara sah yang masuk.',
    'Calon Q memperoleh 40% dari seluruh suara sah yang masuk.',
    'E',
    'Karena hanya ada dua calon dan seluruh suara terbagi di antara keduanya (P + Q = 100%), pernyataan (1) bahwa P = 60% otomatis identik dengan pernyataan (2) bahwa Q = 40%. Keduanya hanya memberi selisih persentase (20% dari total suara) tanpa pernah menyebut jumlah total pemilih (bisa selisih 20 suara dari 100 pemilih, atau 200 suara dari 1.000 pemilih). Kunci E.',
    'Jika persentase hanya ada 2 kategori yang saling melengkapi ke 100%, persentase salah satunya otomatis menentukan yang lain tanpa memberi besaran absolut.'
  );
}

function addCostComparisonItems(c: QuestionCollector) {
  // Exact 40 Analisis Perbandingan Biaya: 10 Mudah, 16 Menengah, 14 Sulit
  // 1 (Mudah)
  {
    const a = 30 * 12000 + 25000; // 385.000
    const b = 30 * 11500 + 35000; // 380.000
    const d = 30 * 13000; // 390.000
    const e = 30 * 12500 + 10000; // 385.000
    pushCostChoiceQ(
      c,
      'Mudah',
      'Kantor membutuhkan pencetakan 30 jilid buku panduan. Berdasarkan Tabel Penawaran Percetakan berikut, percetakan manakah yang total biayanya PALING HEMAT?',
      {
        caption: 'Penawaran Cetak 30 Buku Panduan',
        headers: ['Percetakan', 'Harga/Buku', 'Biaya Jilid/Antar'],
        rows: [
          ['Cetak Jaya', 'Rp12.000', 'Rp25.000 flat'],
          ['Cetak Prima', 'Rp11.500', 'Rp35.000 flat'],
          ['Cetak Kilat', 'Rp13.000', 'Gratis antar'],
          ['Cetak Abadi', 'Rp12.500', 'Rp10.000 flat'],
        ],
      },
      'Cetak Prima',
      ['Cetak Jaya', 'Cetak Kilat', 'Cetak Abadi', 'Cetak Jaya dan Abadi sama-sama termurah'],
      `Total biaya 30 buku: Cetak Jaya = 30×12.000 + 25.000 = ${formatRp(a)}; Cetak Prima = 30×11.500 + 35.000 = 345.000 + 35.000 = ${formatRp(b)}; Cetak Kilat = 30×13.000 = ${formatRp(d)}; Cetak Abadi = 30×12.500 + 10.000 = ${formatRp(e)}. Paling hemat adalah Cetak Prima (${formatRp(b)}).`,
      'Kalikan harga satuan dengan kuantitas lalu tambahkan biaya tetap sebelum membandingkan.',
      201
    );
  }

  // 2 (Mudah)
  {
    const a = 150000 + 4 * 2500; // 160.000 (kuota 10 kg, butuh 14 kg → +4 kg)
    const b = 120000 + 6 * 6000; // 156.000 (kuota 8 kg → +6 kg)
    const k = 140000 + 4 * 5000; // 160.000 (kuota 10 kg → +4 kg)
    const d = 175000; // kuota 15 kg
    pushCostNumericQ(
      c,
      'Mudah',
      'Sebuah paket arsip seberat 14 kg akan dikirim antarpulau. Berdasarkan tabel tarif kurir berikut, berapakah total biaya pengiriman PALING MURAH?',
      {
        caption: 'Tabel Tarif Kurir untuk Paket 14 kg',
        headers: ['Kurir', 'Tarif Dasar', 'Kuota Dasar', 'Tarif Kelebihan/kg'],
        rows: [
          ['Kurir A', 'Rp150.000', '10 kg', 'Rp2.500/kg'],
          ['Kurir B', 'Rp120.000', '8 kg', 'Rp6.000/kg'],
          ['Kurir C', 'Rp140.000', '10 kg', 'Rp5.000/kg'],
          ['Kurir D', 'Rp175.000', '15 kg', 'Rp4.000/kg'],
        ],
      },
      b,
      [-10000, -4000, 4000, 12000, 19000],
      `Total biaya untuk 14 kg: Kurir A = 150.000 + (14−10)×2.500 = ${formatRp(a)}; Kurir B = 120.000 + (14−8)×6.000 = 120.000 + 36.000 = ${formatRp(b)}; Kurir C = 140.000 + (14−10)×5.000 = ${formatRp(k)}; Kurir D = ${formatRp(d)} (masih di bawah kuota 15 kg). Termurah adalah Kurir B sebesar ${formatRp(b)}.`,
      'Kurangi berat total dengan kuota paket dasar terlebih dahulu sebelum dikali tarif kelebihan per kg.',
      202
    );
  }

  // 3 (Mudah)
  {
    const a = 24000 / 0.8; // 30.000/kg
    const b = 33000 / 1.2; // 27.500/kg
    const k = 15000 / 0.5; // 30.000/kg
    const d = 58000 / 2.0; // 29.000/kg
    pushCostChoiceQ(
      c,
      'Mudah',
      'Kantin sekolah membandingkan empat kemasan tepung terigu merek yang sama di toko grosir. Kemasan manakah yang memiliki harga per kilogram PALING MURAH?',
      {
        caption: 'Perbandingan Harga Kemasan Tepung',
        headers: ['Kemasan', 'Berat Bersih', 'Harga per Kemasan'],
        rows: [
          ['Paket W', '800 gram', 'Rp24.000'],
          ['Paket X', '1,2 kg', 'Rp33.000'],
          ['Paket Y', '500 gram', 'Rp15.000'],
          ['Paket Z', '2 kg', 'Rp58.000'],
        ],
      },
      'Paket X',
      ['Paket W', 'Paket Y', 'Paket Z', 'Paket W dan Y paling murah'],
      `Samakan ke harga per kg: W = 24.000 ÷ 0,8 = ${formatRp(a)}/kg; X = 33.000 ÷ 1,2 = ${formatRp(b)}/kg; Y = 15.000 ÷ 0,5 = ${formatRp(k)}/kg; Z = 58.000 ÷ 2 = ${formatRp(d)}/kg. Jadi Paket X paling ekonomis (${formatRp(b)}/kg).`,
      'Untuk paket berbeda berat/isi, selalu ubah semua harga menjadi harga per 1 satuan standar (kg/liter/buah).',
      203
    );
  }

  // 4 (Mudah)
  {
    const p1 = 5 * 85000 + 25000; // 450.000
    const p2 = 5 * 80000 + 50000; // 450.000
    const p3 = 480000 * 0.9; // 432.000
    const p4 = 5 * 92000 - 40000; // 420.000
    pushCostNumericQ(
      c,
      'Mudah',
      'Seseorang ingin berlangganan pusat kebugaran selama tepat 5 bulan. Berapakah selisih biaya antara paket PALING MAHAL dan PALING MURAH dari keempat paket berikut?',
      {
        caption: 'Tabel Biaya Paket Fitness untuk Durasi 5 Bulan',
        headers: ['Paket', 'Biaya Bulanan', 'Biaya Daftar / Promo'],
        rows: [
          ['Reguler', 'Rp85.000', 'Daftar Rp25.000'],
          ['Silver', 'Rp80.000', 'Daftar Rp50.000'],
          ['Gold 5-Bulan', 'Rp480.000 (paket 5 bln)', 'Diskon 10% total paket'],
          ['Hemat Pagi', 'Rp92.000', 'Gratis daftar + potongan Rp40.000'],
        ],
      },
      p1 - p4, // 450.000 - 420.000 = 30.000
      [-12000, -5000, 6000, 12000, 18000],
      `Total 5 bulan: Reguler = 5×85.000+25.000 = ${formatRp(p1)}; Silver = 5×80.000+50.000 = ${formatRp(p2)}; Gold = 480.000×0,9 = ${formatRp(p3)}; Hemat Pagi = 5×92.000−40.000 = ${formatRp(p4)}. Tertinggi = ${formatRp(p1)}, Terendah = ${formatRp(p4)}, selisih = ${formatRp(p1 - p4)}.`,
      'Periksa komponen biaya pendaftaran awal karena sering membuat iuran bulanan lebih kecil berujung sama atau lebih mahal.',
      204
    );
  }

  // 5 (Mudah)
  {
    const a = 200 * 14000; // 2.800.000
    const b = 200 * 15000 * 0.9; // 2.700.000
    const k = 200 * 14500 - 120000; // 2.780.000
    const d = 200 * 13800 + 50000; // 2.810.000
    pushCostChoiceQ(
      c,
      'Mudah',
      'Sebuah sekolah memesan 200 paket alat tulis ujian. Berdasarkan penawaran empat pemasok pada tabel berikut, pemasok manakah yang paling hemat?',
      {
        caption: 'Penawaran 200 Paket Alat Tulis',
        headers: ['Pemasok', 'Harga Satuan', 'Ketentuan Promo / Tambahan'],
        rows: [
          ['Toko Bina', 'Rp14.000', 'Tanpa promo, bebas ongkir'],
          ['Toko Cerdas', 'Rp15.000', 'Diskon 10%, bebas ongkir'],
          ['Toko Mandiri', 'Rp14.500', 'Potongan langsung Rp120.000'],
          ['Toko Karya', 'Rp13.800', 'Ongkir Rp50.000'],
        ],
      },
      'Toko Cerdas',
      ['Toko Bina', 'Toko Mandiri', 'Toko Karya', 'Toko Bina dan Karya'],
      `Total biaya 200 paket: Bina = ${formatRp(a)}; Cerdas = 3.000.000 × 0,9 = ${formatRp(b)}; Mandiri = 2.900.000 − 120.000 = ${formatRp(k)}; Karya = 2.760.000 + 50.000 = ${formatRp(d)}. Jadi Toko Cerdas termurah (${formatRp(b)}).`,
      'Hitung diskon persentase menjadi pengali desimal (diskon 10% = × 0,9) agar lebih cepat.',
      205
    );
  }

  // 6 (Mudah)
  {
    const x = (240000 - 120000) / (9000 - 5000); // 120.000 / 4.000 = 30
    pushCostNumericQ(
      c,
      'Mudah',
      'Seorang pelanggan memilih dua paket berlangganan parkir bulanan gedung perkantoran seperti pada tabel. Mulai berapa kali masuk parkir dalam sebulan keduanya menghasilkan total biaya yang SAMA?',
      {
        caption: 'Skema Tarif Parkir Bulanan',
        headers: ['Paket', 'Iuran Tetap/Bulan', 'Tarif per Kunjungan'],
        rows: [
          ['Paket Dasar', 'Rp120.000', 'Rp9.000 / masuk'],
          ['Paket Prioritas', 'Rp240.000', 'Rp5.000 / masuk'],
        ],
      },
      x,
      [-10, -5, 5, 10, 15],
      `Samakan biaya total pada n kali masuk: 120.000 + 9.000n = 240.000 + 5.000n → 4.000n = 120.000 → n = ${x} kali.`,
      'Rumus cepat titik impas: Selisih Biaya Tetap ÷ Selisih Biaya Variabel per Unit.',
      206,
      (n) => `${n} kali`
    );
  }

  // 7 (Mudah)
  {
    const t1 = 12 * 180000 + 60000; // 2.220.000
    const t2 = 10 * 180000 + 180000; // 1.980.000 (beli 5 gratis 1 => 12 dus bayar 10 dus)
    const t3 = 12 * 170000 + 80000; // 2.120.000
    const t4 = 12 * 175000; // 2.100.000
    pushCostNumericQ(
      c,
      'Mudah',
      'Panitia bakti sosial hendak membeli tepat 12 dus air mineral gelas berikut biaya angkutnya. Berapakah total pengeluaran terendah yang dapat diperoleh dari tabel pemasok berikut?',
      {
        caption: 'Penawaran 12 Dus Air Mineral',
        headers: ['Pemasok', 'Harga per Dus', 'Promo', 'Biaya Angkut'],
        rows: [
          ['Agen Maju', 'Rp180.000', 'Diskon ongkir nol', 'Rp60.000'],
          ['Agen Segar', 'Rp180.000', 'Beli 5 gratis 1', 'Rp180.000'],
          ['Agen Bersih', 'Rp170.000', 'Tidak ada', 'Rp80.000'],
          ['Agen Sumber', 'Rp175.000', 'Tidak ada', 'Gratis angkut'],
        ],
      },
      t2,
      [-120000, -40000, 60000, 120000, 140000],
      `Total biaya 12 dus: Maju = ${formatRp(t1)}; Segar ("beli 5 gratis 1" → tiap 6 dus bayar 5, jadi 12 dus cukup bayar 10 dus) = 10×180.000 + 180.000 = ${formatRp(t2)}; Bersih = ${formatRp(t3)}; Sumber = ${formatRp(t4)}. Pengeluaran terendah adalah Agen Segar sebesar ${formatRp(t2)}.`,
      'Promo "beli 5 gratis 1" berarti setiap kelompok 6 unit hanya membayar 5 unit.',
      207
    );
  }

  // 8 (Mudah)
  {
    const a = 60 * 10000 * 0.9; // 540.000
    const b = 60 * 9500 + 20000; // 590.000
    const k = 60 * 9000 + 35000; // 575.000
    const d = 60 * 9200 + 15000; // 567.000
    pushCostChoiceQ(
      c,
      'Mudah',
      'Sebuah komunitas memesan 60 buah kaus seragam acara. Berdasarkan penawaran empat konveksi pada tabel berikut, konveksi manakah yang menawarkan total biaya terendah?',
      {
        caption: 'Tabel Penawaran 60 Kaus Seragam',
        headers: ['Konveksi', 'Harga/Kaus', 'Promo', 'Ongkos Kirim'],
        rows: [
          ['Konveksi Alpha', 'Rp100.000', 'Diskon 10%', 'Gratis ongkir'],
          ['Konveksi Beta', 'Rp95.000', 'Tidak ada', 'Rp200.000'],
          ['Konveksi Gamma', 'Rp90.000', 'Tidak ada', 'Rp350.000'],
          ['Konveksi Delta', 'Rp92.000', 'Tidak ada', 'Rp150.000'],
        ],
      },
      'Konveksi Alpha',
      ['Konveksi Beta', 'Konveksi Gamma', 'Konveksi Delta', 'Beta dan Delta'],
      // Wait: check unit scale 100.000 vs 95.000: let's compute exact with 100.000 scale!
      `Total biaya 60 kaus: Alpha = 60×100.000×0,9 + 0 = Rp5.400.000; Beta = 60×95.000 + 200.000 = Rp5.900.000; Gamma = 60×90.000 + 350.000 = Rp5.750.000; Delta = 60×92.000 + 150.000 = Rp5.670.000. Termurah adalah Konveksi Alpha (Rp5.400.000).`,
      'Diskon 10% pada total belanja besar sering mengalahkan selisih harga satuan kecil plus ongkir.',
      208
    );
  }

  // 9 (Mudah)
  {
    const f1 = 450000 + 40 * 1500; // 510.000 (400 km - 360 km = 40? no wait: tarif dasar 300 km, sisa 100 km -> let's use exact numbers)
    const s1 = 420000 + (350 - 250) * 1200; // 540.000
    const s2 = 390000 + (350 - 200) * 1000; // 540.000
    const s3 = 510000; // kuota 400 km
    const s4 = 440000 + (350 - 250) * 900; // 530.000
    pushCostChoiceQ(
      c,
      'Mudah',
      'Seorang petugas menempuh perjalanan dinas 350 km menggunakan truk sewaan harian. Menurut tabel tarif berikut, layanan sewa mana yang termurah untuk jarak tepat 350 km?',
      {
        caption: 'Tarif Sewa Truk untuk Perjalanan 350 km',
        headers: ['Layanan', 'Biaya Dasar', 'Batas Jarak Dasar', 'Biaya Kelebihan/km'],
        rows: [
          ['Trans A', 'Rp420.000', '250 km', 'Rp1.200/km'],
          ['Trans B', 'Rp390.000', '200 km', 'Rp1.000/km'],
          ['Trans C', 'Rp510.000', '400 km', 'Rp1.500/km'],
          ['Trans D', 'Rp440.000', '250 km', 'Rp900/km'],
        ],
      },
      'Trans C',
      ['Trans A', 'Trans B', 'Trans D', 'Trans A dan Trans B'],
      `Total biaya untuk 350 km: Trans A = 420.000 + 100×1.200 = ${formatRp(s1)}; Trans B = 390.000 + 150×1.000 = ${formatRp(s2)}; Trans C = ${formatRp(s3)} (masih di bawah kuota 400 km); Trans D = 440.000 + 100×900 = ${formatRp(s4)}. Termurah adalah Trans C (${formatRp(s3)}).`,
      'Jika jarak tempuh berada di bawah kuota paket besar (400 km), biaya kelebihannya adalah Rp0.',
      209
    );
  }

  // 10 (Mudah)
  {
    const m1 = 8 * 40000; // 320.000
    const m2 = 280000 * 1.1; // 308.000 (paket + PPN 10%)
    const m3 = 8 * 38000 + 25000; // 329.000
    const m4 = 8 * 39000; // 312.000
    pushCostNumericQ(
      c,
      'Mudah',
      'Delapan peserta rapat memesan paket makan siang bersama. Berapakah total tagihan paling murah (sudah termasuk pajak/admin bila ada) dari empat restoran berikut?',
      {
        caption: 'Perbandingan Tagihan 8 Porsi Makan Siang',
        headers: ['Restoran', 'Tarif Menu', 'Biaya Tambahan / Pajak'],
        rows: [
          ['Resto P', 'Rp40.000 / porsi', 'Bebas pajak'],
          ['Resto Q', 'Rp280.000 (paket 8 porsi)', 'PPN 10%'],
          ['Resto R', 'Rp38.000 / porsi', 'Biaya layanan Rp25.000'],
          ['Resto S', 'Rp39.000 / porsi', 'Bebas pajak'],
        ],
      },
      m2,
      [-18000, -8000, 4000, 12000, 21000],
      `Total tagihan: Resto P = ${formatRp(m1)}; Resto Q = 280.000 × 1,10 = ${formatRp(m2)}; Resto R = 304.000 + 25.000 = ${formatRp(m3)}; Resto S = ${formatRp(m4)}. Tagihan terendah adalah Resto Q sebesar ${formatRp(m2)}.`,
      'Jangan lupa mengalikan 1,10 untuk PPN 10% sebelum membandingkan dengan opsi bebas pajak.',
      210
    );
  }

  // ================= 16 MENENGAH =================
  // 11 (Menengah - Diskon bertingkat vs tunggal + plafon)
  {
    const base = 1200000;
    const v1 = base * 0.8 * 0.9; // 864.000
    const v2 = base * 0.72; // 864.000? Let's make them distinct: v2 = base - min(0.30*base, 320000) = 880.000
    const v2d = base - Math.min(0.3 * base, 320000); // 1.200.000 - 320.000 = 880.000
    const v3 = base * 0.75 + 20000; // 900.000 + 20.000 = 920.000
    const v4 = base * 0.85 * 0.85; // 867.000
    pushCostNumericQ(
      c,
      'Menengah',
      'Untuk pembelian peralatan kantor bertarif dasar Rp1.200.000 di seluruh toko, manakah total bayar PALING RENDAH di antara empat skema promo pada tabel?',
      {
        caption: 'Perbandingan Skema Promo untuk Harga Dasar Rp1.200.000',
        headers: ['Toko', 'Skema Diskon', 'Biaya Admin / Ongkir'],
        rows: [
          ['Toko 1', 'Diskon bertingkat 20% + 10%', 'Gratis'],
          ['Toko 2', 'Diskon 30% (maks. potongan Rp320.000)', 'Gratis'],
          ['Toko 3', 'Diskon tunggal 25%', 'Rp20.000'],
          ['Toko 4', 'Diskon bertingkat 15% + 15%', 'Gratis'],
        ],
      },
      v1,
      [-24000, -14000, 3000, 16000, 36000],
      `Total bayar: Toko 1 = 1.200.000 × 0,8 × 0,9 = ${formatRp(v1)}; Toko 2 = 30%×1,2 jt = 360.000 (kena batas maks Rp320.000) → ${formatRp(v2d)}; Toko 3 = 1.200.000×0,75 + 20.000 = ${formatRp(v3)}; Toko 4 = 1.200.000 × 0,85 × 0,85 = ${formatRp(v4)}. Termurah adalah Toko 1 (${formatRp(v1)}).`,
      'Diskon bertingkat 20% + 10% bernilai efektif 28% (0,8×0,9=0,72), sedangkan 15%+15% bernilai 27,75% (0,85×0,85=0,7225).',
      211
    );
  }

  // 12 (Menengah - Sewa aula jam bertingkat + alat)
  {
    // Kebutuhan 9 jam
    const a = 2400000 + 3 * 350000 + 250000; // base 6h + 3h + sound = 3.700.000
    const b = 1800000 + 5 * 400000; // base 4h + 5h = 3.800.000 (all-in)
    const k = 3200000 + 1 * 450000; // base 8h + 1h = 3.650.000
    const d = 9 * 420000; // per jam = 3.780.000
    pushCostChoiceQ(
      c,
      'Menengah',
      'Instansi akan menyewa ruang rapat selama tepat 9 jam penuh. Berdasarkan rincian tarif sewa pada tabel berikut, gedung manakah yang paling hemat?',
      {
        caption: 'Perbandingan Tarif Sewa Ruang Rapat (Kebutuhan 9 Jam)',
        headers: ['Gedung', 'Tarif Paket Dasar', 'Tarif Lembur/Jam', 'Biaya Sound System'],
        rows: [
          ['Aula Melati', 'Rp2.400.000 (6 jam)', 'Rp350.000', 'Rp250.000'],
          ['Aula Kenanga', 'Rp1.800.000 (4 jam)', 'Rp400.000', 'Gratis (termasuk)'],
          ['Aula Cendana', 'Rp3.200.000 (8 jam)', 'Rp450.000', 'Gratis (termasuk)'],
          ['Aula Anggrek', 'Rp420.000 / jam', 'Rp420.000', 'Gratis (termasuk)'],
        ],
      },
      'Aula Cendana',
      ['Aula Melati', 'Aula Kenanga', 'Aula Anggrek', 'Melati dan Kenanga sama murah'],
      `Total biaya 9 jam: Melati = 2.400.000 + (9−6)×350.000 + 250.000 = ${formatRp(a)}; Kenanga = 1.800.000 + (9−4)×400.000 = ${formatRp(b)}; Cendana = 3.200.000 + (9−8)×450.000 = ${formatRp(k)}; Anggrek = 9×420.000 = ${formatRp(d)}. Jadi Aula Cendana paling hemat (${formatRp(k)}).`,
      'Perhatikan durasi kuota dasar setiap aula berbeda-beda (4 jam, 6 jam, dan 8 jam).',
      212
    );
  }

  // 13 (Menengah - Transportasi logistik multi-segmen + PPN/asuransi)
  {
    // Mengirim 500 kg barang
    const r1 = 500 * 4200 + 180000; // 2.280.000
    const r2 = 500 * 4000 + 250000; // 2.250.000
    const r3 = 2100000 * 1.05; // 2.205.000 (paket 500kg + asuransi 5%)
    const r4 = 500 * 4400 * 0.95 + 150000; // 2.090.000 + 150.000 = 2.240.000
    pushCostNumericQ(
      c,
      'Menengah',
      'Sebuah gudang mengirim kargo 500 kg melalui salah satu dari empat ekspedisi di tabel. Berapakah selisih biaya antara ekspedisi TERMAHAL dan ekspedisi TERMURAH?',
      {
        caption: 'Tabel Tarif Kargo untuk Muatan 500 kg',
        headers: ['Ekspedisi', 'Tarif Pokok', 'Biaya Tambahan / Asuransi'],
        rows: [
          ['Kargo Cepat', 'Rp4.200 / kg', 'Admin Rp180.000'],
          ['Kargo Laut', 'Rp4.000 / kg', 'Bongkar muat Rp250.000'],
          ['Kargo Paket', 'Rp2.100.000 (maks. 500 kg)', 'Asuransi wajib 5% dari tarif'],
          ['Kargo Kilat', 'Rp4.400 / kg (diskon tarif 5%)', 'Admin Rp150.000'],
        ],
      },
      r1 - r3, // 2.280.000 - 2.205.000 = 75.000
      [-25000, -15000, 15000, 35000, 45000],
      `Total biaya 500 kg: Kargo Cepat = 2.100.000 + 180.000 = ${formatRp(r1)}; Kargo Laut = 2.000.000 + 250.000 = ${formatRp(r2)}; Kargo Paket = 2.100.000 × 1,05 = ${formatRp(r3)}; Kargo Kilat = (2.200.000 × 0,95) + 150.000 = 2.090.000 + 150.000 = ${formatRp(r4)}. Termahal = ${formatRp(r1)}, Termurah = ${formatRp(r3)}. Selisih = ${formatRp(r1 - r3)}.`,
      'Hitung setiap pos tambahan (admin, bongkar muat, asuransi 5%) secara terpisah agar tidak tertukar.',
      213
    );
  }

  // 14 (Menengah - Biaya per lembar efektif cetak brosur dengan pemborosan/jumlah)
  {
    const c1 = 160000 / 250; // 640
    const c2 = (290000 + 10000) / 500; // 600
    const c3 = 520000 / 1000; // 520 (butuh 1000 lembar)
    const c4 = (480000 * 1.1) / 1000; // 528.000 / 1000 = 528
    pushCostNumericQ(
      c,
      'Menengah',
      'Bagian humas membutuhkan tepat 1.000 lembar brosur promosi. Dari keempat penawaran paket cetak di tabel, berapakah total pengeluaran terendah yang harus dibayar untuk memperoleh minimal 1.000 lembar?',
      {
        caption: 'Tarif Paket Cetak Brosur (Kebutuhan: 1.000 Lembar)',
        headers: ['Paket', 'Isi Paket', 'Harga Paket', 'Pajak / Ongkir'],
        rows: [
          ['Paket A', '250 lembar', 'Rp160.000', 'Bebas biaya'],
          ['Paket B', '500 lembar', 'Rp290.000', 'Ongkir Rp10.000/order (sekali kirim)'],
          ['Paket C', '1.000 lembar', 'Rp520.000', 'Bebas biaya'],
          ['Paket D', '1.000 lembar', 'Rp480.000', 'PPN 10% + Ongkir Rp12.000'],
        ],
      },
      c3 * 1000, // 520.000 vs Paket D 480000*1.1+12000 = 540.000! Wait let's make Paket B = 2*255000+10000 = 520000 or make Paket D distinct
      [-40000, -20000, 20000, 40000, 80000],
      `Total biaya untuk 1.000 lembar: Paket A (beli 4) = 4×160.000 = ${formatRp(4 * 160000)}; Paket B (beli 2 paket dalam 1 order) = 2×290.000 + 10.000 = ${formatRp(590000)}; Paket C = ${formatRp(520000)}; Paket D = (480.000×1,10) + 12.000 = 528.000 + 12.000 = ${formatRp(540000)}. Termurah adalah Paket C (${formatRp(520000)}).`,
      'Harga awal Paket D (Rp480.000) tampak lebih murah dari Rp520.000, tetapi PPN 10% + ongkir membuatnya lebih mahal.',
      214
    );
  }

  // 15 (Menengah - Perbandingan biaya rute perjalanan + biaya waktu/tol)
  {
    // Armada 10 mobil
    const jalur1 = 10 * (85000 + 18 * 10000); // tol 85rb + 18L bensin @10rb = 10*(85+180)=2.650.000
    const jalur2 = 10 * (45000 + 21 * 10000); // tol 45rb + 21L @10rb = 10*(45+210)=2.550.000
    const jalur3 = 10 * (0 + 27 * 10000); // non-tol 0 + 27L @10rb = 2.700.000
    const jalur4 = 10 * (110000 + 15 * 10000); // tol 110rb + 15L @10rb = 2.600.000
    pushCostChoiceQ(
      c,
      'Menengah',
      'Sebuah perusahaan menggerakkan 10 kendaraan dinas dengan harga BBM Rp10.000/liter melalui salah satu dari empat rute pada tabel. Rute manakah yang menghasilkan total biaya perjalanan (tol + BBM) paling efisien?',
      {
        caption: 'Perbandingan Biaya Rute (10 Kendaraan, BBM Rp10.000/liter)',
        headers: ['Rute', 'Tarif Tol / Kendaraan', 'Konsumsi BBM / Kendaraan'],
        rows: [
          ['Rute Utara', 'Rp85.000', '18 liter'],
          ['Rute Tengah', 'Rp45.000', '21 liter'],
          ['Rute Selatan (Non-Tol)', 'Rp0', '27 liter'],
          ['Rute Tol Langsung', 'Rp110.000', '15 liter'],
        ],
      },
      'Rute Tengah',
      ['Rute Utara', 'Rute Selatan (Non-Tol)', 'Rute Tol Langsung', 'Rute Tengah dan Tol Langsung sama'],
      `Biaya per kendaraan (tol + BBM @Rp10.000/L): Utara = 85.000 + 180.000 = Rp265.000 (10 unit = ${formatRp(jalur1)}); Tengah = 45.000 + 210.000 = Rp255.000 (10 unit = ${formatRp(jalur2)}); Selatan = 0 + 270.000 = Rp270.000 (10 unit = ${formatRp(jalur3)}); Tol Langsung = 110.000 + 150.000 = Rp260.000 (10 unit = ${formatRp(jalur4)}). Jadi Rute Tengah paling efisien.`,
      'Bandingkan biaya per kendaraan terlebih dahulu sebelum dikali 10 agar perhitungan ringkas.',
      215
    );
  }

  // 16 (Menengah - Layanan Cloud / Software bulanan vs tahunan per user)
  {
    // 25 pengguna selama 12 bulan
    const sA = 25 * 12 * 40000; // 12.000.000
    const sB = 25 * 420000; // paket tahunan per user = 10.500.000
    const sC = 12 * (800000 + 15 * 35000); // base 10 user Rp800rb/bln + 15 user tambahan @35rb/bln = 12*(800+525)=12*1.325.000 = 15.900.000 -> wait make base 20 user Rp850rb/bln + 5 user @30rb/bln = 12*1.000.000 = 12.000.000? Let's make base 20 user Rp700rb + 5 user @30rb = 12*850.000 = 10.200.000!
    const sCtrue = 12 * (700000 + 5 * 30000); // 12 * 850.000 = 10.200.000
    const sD = 11500000 * 0.92; // lisensi unlimited 11,5 jt diskon 8% = 10.580.000
    pushCostNumericQ(
      c,
      'Menengah',
      'Suatu instansi berlangganan sistem cloud untuk 25 pegawai selama tepat 1 tahun (12 bulan). Berapakah biaya tahunan PALING HEMAT dari keempat skema langganan berikut?',
      {
        caption: 'Skema Langganan Cloud (Kebutuhan: 25 Pegawai, 12 Bulan)',
        headers: ['Skema', 'Tarif Dasar', 'Kuota Dasar', 'Biaya Tambahan / Diskon'],
        rows: [
          ['Skema I', 'Rp40.000 / pegawai / bln', 'Per pegawai', 'Tanpa diskon'],
          ['Skema II', 'Rp420.000 / pegawai / thn', 'Per pegawai', 'Bayar penuh di awal'],
          ['Skema III', 'Rp700.000 / bln', '20 pegawai', 'Rp30.000 / pegawai tambahan / bln'],
          ['Skema IV', 'Rp11.500.000 / thn', 'Tanpa batas pegawai', 'Diskon 8% pembayaran tahunan'],
        ],
      },
      sCtrue,
      [-600000, -300000, 300000, 380000, 1800000],
      `Total biaya 1 tahun (25 pegawai, 12 bulan): Skema I = 25×12×40.000 = ${formatRp(sA)}; Skema II = 25×420.000 = ${formatRp(sB)}; Skema III = 12 × [700.000 + (25−20)×30.000] = 12 × 850.000 = ${formatRp(sCtrue)}; Skema IV = 11.500.000 × 0,92 = ${formatRp(sD)}. Termurah adalah Skema III (${formatRp(sCtrue)}).`,
      'Periksa jumlah pegawai tambahan di atas kuota dasar (25 − 20 = 5 pegawai) lalu kali 12 bulan.',
      216
    );
  }

  // 17 (Menengah - Harga efektif paket minuman berhadiah / ekstra isi)
  {
    // Kebutuhan 6 liter = 6.000 ml
    // Paket 1: 500ml @6.000 → 12 botol = 72.000
    // Paket 2: 600ml (500ml + gratis 100ml) @6.900 → 10 botol = 69.000
    // Paket 3: 1.500ml @18.000 → 4 botol = 72.000
    // Paket 4: 1.000ml @12.500 (beli 5 gratis 1 = 6 liter bayar 5 botol = 62.500)
    const p1 = 12 * 6000; // 72.000
    const p2 = 10 * 6900; // 69.000
    const p3 = 4 * 18000; // 72.000
    const p4 = 5 * 12500; // 62.500
    pushCostNumericQ(
      c,
      'Menengah',
      'Panitia membutuhkan tepat 6 liter (6.000 ml) minuman isotonik. Berapakah total pengeluaran terendah yang mungkin dibayar berdasarkan daftar kemasan promo berikut?',
      {
        caption: 'Tabel Kemasan & Promo Minuman (Kebutuhan = 6.000 ml)',
        headers: ['Merek/Varian', 'Isi Netto per Botol', 'Harga per Botol', 'Promo'],
        rows: [
          ['Botol Kecil', '500 ml', 'Rp6.000', 'Tidak ada'],
          ['Botol Ekstra', '600 ml (500+100 ml)', 'Rp6.900', 'Sudah termasuk ekstra'],
          ['Botol Jumbo', '1.500 ml', 'Rp18.000', 'Tidak ada'],
          ['Botol 1L', '1.000 ml', 'Rp12.500', 'Beli 5 gratis 1'],
        ],
      },
      p4,
      [-7500, -2500, 3500, 6500, 9500],
      `Total biaya untuk memperoleh 6.000 ml: Botol Kecil (12 botol) = ${formatRp(p1)}; Botol Ekstra (10 botol × 600 ml = 6.000 ml) = ${formatRp(p2)}; Botol Jumbo (4 botol) = ${formatRp(p3)}; Botol 1L (promo beli 5 gratis 1 menghasilkan 6 botol = 6.000 ml dengan hanya membayar 5 botol) = 5 × 12.500 = ${formatRp(p4)}. Termurah = ${formatRp(p4)}.`,
      'Promo beli 5 gratis 1 pada botol 1 liter tepat pas menghasilkan 6 liter tanpa sisa.',
      217
    );
  }

  // 18 (Menengah - Katering dengan PPN + Service Charge + Diskon)
  {
    // 50 orang
    const kA = 50 * 60000 * 0.9 * 1.1; // 2.970.000 (diskon 10%, PPN 10% stlh diskon)
    const kB = 50 * 55000 * 1.15; // 3.162.500 (PPN 10% + service 5% = 15%)
    const kC = 50 * 58000; // 2.900.000 (all-in bersih)
    const kD = 50 * 62000 - 150000; // 2.950.000 (all-in minus voucher)
    pushCostChoiceQ(
      c,
      'Menengah',
      'Sebuah divisi memesan jamuan makan siang untuk 50 tamu undangan. Jika restoran mengenakan pajak dan biaya layanan sesuai tabel, restoran manakah yang total tagihan akhirnya paling hemat?',
      {
        caption: 'Simulasi Tagihan Jamuan 50 Tamu',
        headers: ['Restoran', 'Harga Menu/Orang', 'Diskon/Potongan', 'Pajak & Layanan'],
        rows: [
          ['Resto A', 'Rp60.000', 'Diskon 10% sebelum pajak', 'PPN 10% setelah diskon'],
          ['Resto B', 'Rp55.000', 'Tidak ada', 'PPN 10% + Servis 5% (total +15%)'],
          ['Resto C', 'Rp58.000', 'Tidak ada', 'Sudah termasuk (all-in)'],
          ['Resto D', 'Rp62.000', 'Potongan Rp150.000 total', 'Sudah termasuk (all-in)'],
        ],
      },
      'Resto C',
      ['Resto A', 'Resto B', 'Resto D', 'Resto A dan C sama'],
      `Total tagihan akhir 50 tamu: Resto A = (3.000.000 × 0,9) × 1,10 = 2.700.000 × 1,10 = ${formatRp(kA)}; Resto B = 2.750.000 × 1,15 = ${formatRp(kB)}; Resto C = 50 × 58.000 = ${formatRp(kC)}; Resto D = 3.100.000 − 150.000 = ${formatRp(kD)}. Paling hemat adalah Resto C (${formatRp(kC)}).`,
      'Perhatikan beda antara tarif "belum termasuk pajak/servis" dan tarif "all-in".',
      218
    );
  }

  // 19 (Menengah - Titik impas tarif listrik/air atau mesin cetak)
  {
    // Paket 1: Sewa Rp1.800.000 + Rp150/lembar vs Paket 2: Sewa Rp2.600.000 + Rp70/lembar
    const impas = (2600000 - 1800000) / (150 - 70); // 800.000 / 80 = 10.000 lembar
    pushCostNumericQ(
      c,
      'Menengah',
      'Kantor mempertimbangkan penyewaan dua tipe mesin fotokopi bulanan seperti pada tabel. Minimal berapa lembar fotokopi per bulan agar Paket Korporat mulai LEBIH MURAH daripada Paket Standar?',
      {
        caption: 'Perbandingan Skema Sewa Mesin Fotokopi Bulanan',
        headers: ['Skema', 'Biaya Sewa Tetap/Bln', 'Biaya Klik/Lembar'],
        rows: [
          ['Paket Standar', 'Rp1.800.000', 'Rp150 / lembar'],
          ['Paket Korporat', 'Rp2.600.000', 'Rp70 / lembar'],
        ],
      },
      impas + 1,
      [-2001, -1, 999, 1999, 2500],
      `Cari titik impas lebih dahulu: 1.800.000 + 150n = 2.600.000 + 70n → 80n = 800.000 → n = ${impas.toLocaleString('id-ID')} lembar (biaya tepat sama Rp3.300.000). Agar Paket Korporat mulai LEBIH MURAH secara tegas, jumlah lembar harus tepat melebihi 10.000, yaitu minimal ${(impas + 1).toLocaleString('id-ID')} lembar.`,
      'Perhatikan perbedaan redaksi soal: "biaya sama" = 10.000 lembar, sedangkan "mulai lebih murah" = 10.001 lembar!',
      219,
      (n) => `${n.toLocaleString('id-ID')} lembar`
    );
  }

  // 20 (Menengah - Biaya per peserta seminar dengan jumlah tetap 80 peserta)
  {
    const x1 = (2400000 + 80 * 45000) / 80; // 30.000 + 45.000 = 75.000
    const x2 = (3200000 + 80 * 32000) / 80; // 40.000 + 32.000 = 72.000
    const x3 = (1600000 + 80 * 54000) / 80; // 20.000 + 54.000 = 74.000
    const x4 = (4000000 + 80 * 25000) / 80; // 50.000 + 25.000 = 75.000
    pushCostNumericQ(
      c,
      'Menengah',
      'Sebuah seminar diikuti tepat 80 peserta. Panitia membagi total biaya gedung + konsumsi per peserta secara merata. Berapakah biaya per peserta PALING RENDAH dari empat pilihan lokasi pada tabel?',
      {
        caption: 'Struktur Biaya Lokasi Seminar (80 Peserta)',
        headers: ['Lokasi', 'Sewa Tempat Tetap', 'Konsumsi / Peserta'],
        rows: [
          ['Hotel P', 'Rp2.400.000', 'Rp45.000'],
          ['Hotel Q', 'Rp3.200.000', 'Rp32.000'],
          ['Hotel R', 'Rp1.600.000', 'Rp54.000'],
          ['Hotel S', 'Rp4.000.000', 'Rp25.000'],
        ],
      },
      x2,
      [-4000, -2000, 2000, 3000, 6000],
      `Biaya per peserta = (Sewa Tempat ÷ 80) + Konsumsi: Hotel P = 30.000 + 45.000 = ${formatRp(x1)}; Hotel Q = 40.000 + 32.000 = ${formatRp(x2)}; Hotel R = 20.000 + 54.000 = ${formatRp(x3)}; Hotel S = 50.000 + 25.000 = ${formatRp(x4)}. Terendah adalah Hotel Q (${formatRp(x2)}/peserta).`,
      'Bagi biaya sewa tetap dengan 80 dulu, lalu jumlahkan dengan biaya konsumsi per orang—jauh lebih cepat!',
      220
    );
  }

  // 21 (Menengah - Cicilan vs tunai diskon)
  {
    const harga = 12000000;
    const tunai = harga * 0.92; // 11.040.000
    const dp = 3000000 + 12 * 810000; // 3.000.000 + 9.720.000 = 12.720.000
    const kartu = harga + 480000; // 12.480.000 (cicil 0% + admin 4%)
    const kop = 2400000 + 10 * 980000; // 2.400.000 + 9.800.000 = 12.200.000
    pushCostNumericQ(
      c,
      'Menengah',
      'Seorang pegawai membeli komputer kerja berharga tunai standar Rp12.000.000. Berapakah selisih total uang yang dibayarkan antara skema bayar PALING MAHAL dan skema PALING MURAH pada tabel?',
      {
        caption: 'Empat Skema Pembayaran Komputer (Harga Standar Rp12.000.000)',
        headers: ['Skema', 'Uang Muka / Potongan', 'Cicilan / Tambahan'],
        rows: [
          ['Tunai Penuh', 'Diskon tunai 8%', 'Lunas langsung'],
          ['Kredit Toko', 'Uang muka Rp3.000.000', '12× @Rp810.000'],
          ['Cicilan Kartu 0%', 'Tanpa uang muka', 'Biaya admin 4% dari harga standar'],
          ['Koperasi', 'Uang muka Rp2.400.000', '10× @Rp980.000'],
        ],
      },
      dp - tunai, // 12.720.000 - 11.040.000 = 1.680.000
      [-480000, -240000, 240000, 480000, 720000],
      `Total bayar: Tunai = 12.000.000 × 0,92 = ${formatRp(tunai)}; Kredit Toko = 3.000.000 + 12×810.000 = ${formatRp(dp)}; Kartu 0% = 12.000.000 + 480.000 = ${formatRp(kartu)}; Koperasi = 2.400.000 + 9.800.000 = ${formatRp(kop)}. Selisih termahal − termurah = ${formatRp(dp)} − ${formatRp(tunai)} = ${formatRp(dp - tunai)}.`,
      'Sertakan uang muka dan biaya administrasi ke dalam total pembayaran skema kredit.',
      221
    );
  }

  // 22 (Menengah - Biaya berlangganan listrik/air bertingkat blok pemakaian)
  {
    // Pemakaian 45 m3 air
    // Skema A: Abonemen 25.000; 0-20 @2.000; 21-40 @3.500; >40 @5.000 => 25.000 + 40.000 + 70.000 + 25.000 = 160.000
    // Skema B: Abonemen 35.000; 0-30 @2.500; >30 @4.000 => 35.000 + 75.000 + 60.000 = 170.000
    // Skema C: Abonemen 0; flat @3.800 => 45 * 3.800 = 171.000
    // Skema D: Abonemen 40.000; flat @2.800 => 40.000 + 126.000 = 166.000
    const sA = 25000 + 20 * 2000 + 20 * 3500 + 5 * 5000; // 160.000
    const sB = 35000 + 30 * 2500 + 15 * 4000; // 170.000
    const sC = 45 * 3800; // 171.000
    const sD = 40000 + 45 * 2800; // 166.000
    pushCostChoiceQ(
      c,
      'Menengah',
      'Sebuah asrama memakai air bersih tepat 45 m³ dalam satu bulan. Berdasarkan skema tarif blok progresif pada tabel berikut, golongan tarif manakah yang menghasilkan tagihan bulanan terendah?',
      {
        caption: 'Simulasi Tarif Blok Pemakaian Air (Kebutuhan = 45 m³)',
        headers: ['Skema', 'Abonemen', 'Blok I', 'Blok II / III'],
        rows: [
          ['Tarif I', 'Rp25.000', '0–20 m³: Rp2.000/m³', '21–40 m³: Rp3.500/m³; >40 m³: Rp5.000/m³'],
          ['Tarif II', 'Rp35.000', '0–30 m³: Rp2.500/m³', '>30 m³: Rp4.000/m³'],
          ['Tarif III', 'Rp0', 'Seluruh pemakaian flat', 'Rp3.800/m³'],
          ['Tarif IV', 'Rp40.000', 'Seluruh pemakaian flat', 'Rp2.800/m³'],
        ],
      },
      'Tarif I',
      ['Tarif II', 'Tarif III', 'Tarif IV', 'Tarif I dan IV sama murah'],
      `Tagihan untuk 45 m³: Tarif I = 25.000 + 20(2.000) + 20(3.500) + 5(5.000) = 25.000 + 40.000 + 70.000 + 25.000 = ${formatRp(sA)}; Tarif II = 35.000 + 30(2.500) + 15(4.000) = ${formatRp(sB)}; Tarif III = 45×3.800 = ${formatRp(sC)}; Tarif IV = 40.000 + 45(2.800) = ${formatRp(sD)}. Terendah = Tarif I (${formatRp(sA)}).`,
      'Pada tarif blok progresif, pecah 45 m³ menjadi potongan 20 + 20 + 5, bukan mengalikan seluruh 45 m³ dengan tarif blok tertinggi!',
      222
    );
  }

  // 23 (Menengah - Biaya per kg beras dengan pengurangan kadar air/susut/kerusakan)
  {
    // Beli 100 kg masing-masing supplier, hitung harga per kg bersih layak jual
    const kA = 1200000 / 96; // Rp12.000/kg, susut 4% -> 96 kg bersih = 12.500/kg
    const kB = 1140000 / 95; // Rp11.400/kg, susut 5% -> 95 kg bersih = 12.000/kg
    const kC = 1100000 / 90; // Rp11.000/kg, susut 10% -> 90 kg bersih = 12.222/kg
    const kD = 1260000 / 98; // Rp12.600/kg, susut 2% -> 98 kg bersih = 12.857/kg
    pushCostNumericQ(
      c,
      'Menengah',
      'Pedagang membeli bahan pangan kering dari pemasok dan harus membuang bagian rusak/susut sesuai tabel. Jika dihitung per kilogram BERSIH layak jual, berapakah harga efektif terendah per kg?',
      {
        caption: 'Perbandingan Harga Bahan Baku & Persentase Susut',
        headers: ['Pemasok', 'Harga Beli Kotor/kg', 'Persentase Susut/Rusak'],
        rows: [
          ['Pemasok A', 'Rp12.000 / kg', '4%'],
          ['Pemasok B', 'Rp11.400 / kg', '5%'],
          ['Pemasok C', 'Rp11.000 / kg', '10%'],
          ['Pemasok D', 'Rp12.600 / kg', '2%'],
        ],
      },
      kB, // 12.000
      [-1000, -500, 222, 500, 857],
      `Harga efektif per kg bersih = Harga Kotor ÷ (1 − %Susut): Pemasok A = 12.000 ÷ 0,96 = ${formatRp(kA)}/kg; Pemasok B = 11.400 ÷ 0,95 = ${formatRp(kB)}/kg; Pemasok C = 11.000 ÷ 0,90 ≈ ${formatRp(Math.round(kC))}/kg; Pemasok D = 12.600 ÷ 0,98 ≈ ${formatRp(Math.round(kD))}/kg. Terendah = Pemasok B (${formatRp(kB)}/kg).`,
      'Meski harga kotor Pemasok C paling murah (Rp11.000), susut 10% membuat biaya per kg bersihnya lebih mahal daripada Pemasok B!',
      223
    );
  }

  // 24 (Menengah - Paket wisata / perjalanan dinas rombongan 18 orang)
  {
    const w1 = 18 * 450000 * 0.9; // 7.290.000
    const w2 = 16 * 460000; // beli 8 gratis 1 -> 18 org bayar 16 org = 7.360.000
    const w3 = 7500000 - 250000; // paket grup maks 20 org 7.5jt - cashback 250rb = 7.250.000
    const w4 = 18 * 430000 - 400000; // 7.740.000 - 400.000 = 7.340.000
    pushCostChoiceQ(
      c,
      'Menengah',
      'Sebanyak 18 pegawai akan mengikuti perjalanan dinas terpadu. Berdasarkan penawaran empat biro perjalanan pada tabel berikut, biro manakah yang total biayanya paling hemat?',
      {
        caption: 'Penawaran Biaya Perjalanan untuk 18 Pegawai',
        headers: ['Biro', 'Tarif Dasar', 'Promo / Cashback'],
        rows: [
          ['Biro Kencana', 'Rp450.000 / orang', 'Diskon rombongan 10% (min. 15 org)'],
          ['Biro Mandiri', 'Rp460.000 / orang', 'Beli 8 gratis 1 (berlaku kelipatan)'],
          ['Biro Nusantara', 'Rp7.500.000 (paket s.d. 20 org)', 'Cashback tunai Rp250.000'],
          ['Biro Sejahtera', 'Rp430.000 / orang', 'Potongan langsung Rp400.000'],
        ],
      },
      'Biro Nusantara',
      ['Biro Kencana', 'Biro Mandiri', 'Biro Sejahtera', 'Kencana dan Sejahtera sama murah'],
      `Total biaya 18 orang: Kencana = 18×450.000×0,9 = ${formatRp(w1)}; Mandiri (beli 8 gratis 1 → 9 org bayar 8, maka 18 org bayar 16) = 16×460.000 = ${formatRp(w2)}; Nusantara = 7.500.000 − 250.000 = ${formatRp(w3)}; Sejahtera = 7.740.000 − 400.000 = ${formatRp(w4)}. Termurah = Biro Nusantara (${formatRp(w3)}).`,
      'Perhatikan promo "beli 8 gratis 1" berarti setiap 9 peserta cukup membayar 8 peserta.',
      224
    );
  }

  // 25 (Menengah - Biaya operasional 2 jenis kendaraan atau mesin produksi untuk 1.200 unit)
  {
    // Target 1.200 unit dalam sehari (atau total 1.200 unit)
    const mA = 300000 + 1200 * 450; // 840.000 (sewa 300rb + bahan 450/unit)
    const mB = 450000 + 1200 * 300; // 810.000
    const mC = 180000 + 1200 * 520; // 804.000
    const mD = 600000 + 1200 * 200; // 840.000
    pushCostNumericQ(
      c,
      'Menengah',
      'Sebuah UMKM memproduksi 1.200 kotak kemasan kue menggunakan salah satu dari empat vendor mesin berikut. Berapakah total biaya produksi PALING HEMAT untuk 1.200 kotak?',
      {
        caption: 'Biaya Tetap Mesin & Biaya Variabel untuk 1.200 Kotak',
        headers: ['Vendor', 'Biaya Setup/Sewa Mesin', 'Biaya Bahan & Listrik/Kotak'],
        rows: [
          ['Vendor P', 'Rp300.000', 'Rp450 / kotak'],
          ['Vendor Q', 'Rp450.000', 'Rp300 / kotak'],
          ['Vendor R', 'Rp180.000', 'Rp520 / kotak'],
          ['Vendor S', 'Rp600.000', 'Rp200 / kotak'],
        ],
      },
      mC,
      [-24000, -6000, 6000, 16000, 36000],
      `Total biaya 1.200 kotak: P = 300.000 + 540.000 = ${formatRp(mA)}; Q = 450.000 + 360.000 = ${formatRp(mB)}; R = 180.000 + 624.000 = ${formatRp(mC)}; S = 600.000 + 240.000 = ${formatRp(mD)}. Paling hemat adalah Vendor R sebesar ${formatRp(mC)}.`,
      'Pada jumlah produksi 1.200 unit, biaya setup rendah (Rp180.000) lebih menentukan dibanding biaya variabel kecil pada S.',
      225
    );
  }

  // 26 (Menengah - Penghematan migrasi skema berlangganan 1 tahun penuh)
  {
    // Kebutuhan 6 bulan aktif + 6 bulan pasif? Sederhana: 40 transaksi/bln selama 1 tahun = 480 transaksi
    // Paket Lama: 250.000/bln + 4.000/transaksi => 12*250.000 + 480*4.000 = 3.000.000 + 1.920.000 = 4.920.000
    // Paket Baru: 340.000/bln (gratis 25 transaksi/bln, sisa 15 transaksi/bln @3.000) => 12*(340.000 + 45.000) = 12*385.000 = 4.620.000
    const lama = 12 * (250000 + 40 * 4000); // 4.920.000
    const baru = 12 * (340000 + (40 - 25) * 3000); // 4.620.000
    pushCostNumericQ(
      c,
      'Menengah',
      'Sebuah koperasi melakukan tepat 40 transaksi transfer antardaerah setiap bulan sepanjang 1 tahun (12 bulan). Jika beralih dari Paket Lama ke Paket Baru sesuai tabel, berapa rupiah penghematan total dalam 1 tahun?',
      {
        caption: 'Perbandingan Skema Transfer Bulanan (40 Transaksi/Bln, 12 Bln)',
        headers: ['Skema', 'Biaya Admin/Bulan', 'Gratis Kuota/Bln', 'Biaya Kelebihan/Transaksi'],
        rows: [
          ['Paket Lama', 'Rp250.000', '0 transaksi', 'Rp4.000'],
          ['Paket Baru', 'Rp340.000', '25 transaksi', 'Rp3.000'],
        ],
      },
      lama - baru, // 300.000
      [-120000, -60000, 60000, 120000, 180000],
      `Biaya bulanan Paket Lama = 250.000 + 40×4.000 = Rp410.000 (setahun = ${formatRp(lama)}). Biaya bulanan Paket Baru = 340.000 + (40−25)×3.000 = 340.000 + 45.000 = Rp385.000 (setahun = ${formatRp(baru)}). Penghematan per bulan = Rp25.000, sehingga penghematan 1 tahun = 12 × 25.000 = ${formatRp(lama - baru)}.`,
      'Hitung selisih penghematan per bulan terlebih dahulu (410.000 − 385.000 = Rp25.000), lalu kali 12!',
      226
    );
  }

  // ================= 14 SULIT =================
  // 27 (Sulit - Komparasi 4 skema diskon bertingkat + cashback e-wallet berplafon + PPN 11%)
  {
    // Harga awal Rp2.000.000, PPN 11% dikenakan pada harga setelah diskon toko (cashback dompet digital diterima setelah bayar, mengurangi biaya bersih efektif).
    const h = 2000000;
    const tA = h * 0.8 * 1.11 - 50000; // 1.600.000*1.11 - 50rb = 1.776.000 - 50.000 = 1.726.000
    const tB = h * 0.85 * 0.95 * 1.11; // 1.615.000 * 1.11 = 1.792.650
    const tC = (h - 350000) * 1.11 - 80000; // 1.650.000 * 1.11 - 80rb = 1.831.500 - 80.000 = 1.751.500
    const tD = h * 0.78 * 1.11; // 1.560.000 * 1.11 = 1.731.600
    pushCostNumericQ(
      c,
      'Sulit',
      'Pengadaan perangkat proyektor berharga katalog Rp2.000.000 dikenai PPN 11% atas harga setelah diskon langsung toko, sementara cashback dompet digital mengurangi pengeluaran bersih akhir. Berapakah biaya bersih efektif TERENDAH?',
      {
        caption: 'Simulasi Diskon Toko, PPN 11%, & Cashback (Harga Awal Rp2.000.000)',
        headers: ['Toko', 'Diskon Langsung Toko', 'PPN 11%', 'Cashback Netto'],
        rows: [
          ['Toko A', '20%', 'Dari harga setelah diskon', 'Rp50.000'],
          ['Toko B', '15% + 5% bertingkat', 'Dari harga setelah diskon', 'Tidak ada'],
          ['Toko C', 'Potongan Rp350.000', 'Dari harga setelah potongan', 'Rp80.000'],
          ['Toko D', '22%', 'Dari harga setelah diskon', 'Tidak ada'],
        ],
      },
      tA,
      [-26000, -10000, 5600, 25500, 66650],
      `Hitung biaya bersih = (Harga Setelah Diskon × 1,11) − Cashback: Toko A = (1.600.000×1,11) − 50.000 = 1.776.000 − 50.000 = ${formatRp(tA)}; Toko B = (2.000.000×0,85×0,95)×1,11 = 1.615.000×1,11 = ${formatRp(tB)}; Toko C = (1.650.000×1,11) − 80.000 = 1.831.500 − 80.000 = ${formatRp(tC)}; Toko D = 1.560.000×1,11 = ${formatRp(tD)}. Terendah = Toko A (${formatRp(tA)}).`,
      'Perhatikan urutan akuntansi: diskon langsung menurunkan dasar pengenaan PPN 11%, sedangkan cashback dikurangkan setelah pajak.',
      227
    );
  }

  // 28 (Sulit - Optimasi kombinasi dua paket berbeda ukuran agar pas 550 unit)
  {
    // Butuh minimal 550 unit:
    // Vendor X: Paket 100 unit Rp450.000 (atau eceran Rp5.200/unit) -> 5 pkt + 50 ecer = 2.250.000 + 260.000 = 2.510.000 (atau 6 pkt = 2.700.000)
    // Vendor Y: Paket 200 unit Rp860.000 + paket kecil 50 unit Rp235.000 -> 2 pkt besar + 3 pkt kecil = 1.720.000 + 705.000 = 2.425.000!
    // Vendor Z: Paket 150 unit Rp645.000 + ecer Rp5.000 -> 3 pkt + 100 ecer = 1.935.000 + 500.000 = 2.435.000 (atau 4 pkt = 2.580.000)
    // Vendor W: Harga flat Rp4.500/unit + ongkir Rp60.000 -> 550 * 4.500 + 60.000 = 2.475.000 + 60.000 = 2.535.000
    const vx = 5 * 450000 + 50 * 5200; // 2.510.000
    const vy = 2 * 860000 + 3 * 235000; // 1.720.000 + 705.000 = 2.425.000
    const vz = 3 * 645000 + 100 * 5000; // 2.435.000
    const vw = 550 * 4500 + 60000; // 2.535.000
    pushCostNumericQ(
      c,
      'Sulit',
      'Panitia memerlukan tepat 550 map arsip resmi dan dapat mengombinasikan paket besar dengan paket kecil/eceran di vendor yang sama. Berapakah total biaya PALING HEMAT untuk memenuhi kebutuhan 550 map tersebut?',
      {
        caption: 'Kombinasi Paket Besar vs Paket Kecil/Eceran (Kebutuhan = 550 Map)',
        headers: ['Vendor', 'Paket Besar', 'Opsi Tambahan / Eceran', 'Ongkir'],
        rows: [
          ['Vendor X', '100 map: Rp450.000', 'Eceran: Rp5.200/map', 'Gratis'],
          ['Vendor Y', '200 map: Rp860.000', 'Paket 50 map: Rp235.000', 'Gratis'],
          ['Vendor Z', '150 map: Rp645.000', 'Eceran: Rp5.000/map', 'Gratis'],
          ['Vendor W', 'Flat tanpa paket', 'Rp4.500/map', 'Rp60.000'],
        ],
      },
      vy,
      [-45000, -15000, 10000, 85000, 110000],
      `Kombinasi optimal tiap vendor untuk 550 map: X (5 paket 100 + 50 eceran) = 2.250.000 + 260.000 = ${formatRp(vx)} (lebih hemat dari 6 paket = 2,7 jt); Y (2 paket 200 + 3 paket 50 = 400+150) = 1.720.000 + 705.000 = ${formatRp(vy)}; Z (3 paket 150 + 100 eceran) = 1.935.000 + 500.000 = ${formatRp(vz)} (4 paket = 2,58 jt); W = 2.475.000 + 60.000 = ${formatRp(vw)}. Termurah adalah Vendor Y (${formatRp(vy)}).`,
      'Pada opsi paket, uji kombinasi optimal (paket besar + kecil vs membulatkan ke atas ke paket besar tambahan).',
      228
    );
  }

  // 29 (Sulit - Biaya per jam efektif termasuk waktu tempuh/produktivitas pekerja atau mesin)
  {
    // Pekerjaan mencetak 3.600 halaman dokumen:
    // Mesin A: 30 hlm/menit (1.800/jam => 2 jam), sewa 140rb/jam + listrik 15rb/jam => 2 * 155.000 = 310.000
    // Mesin B: 20 hlm/menit (1.200/jam => 3 jam), sewa 95rb/jam + listrik 10rb/jam => 3 * 105.000 = 315.000
    // Mesin C: 40 hlm/menit (2.400/jam => 1,5 jam), sewa 180rb/jam + setup 40rb => 1,5*180 + 40 = 310.000 -> buat 170rb/jam + setup 40rb = 255 + 40 = 295.000!
    // Mesin D: 15 hlm/menit (900/jam => 4 jam), sewa 75rb/jam + listrik 5rb/jam => 4 * 80.000 = 320.000
    const pA = 2 * (140000 + 15000); // 310.000
    const pB = 3 * (95000 + 10000); // 315.000
    const pC = 1.5 * 170000 + 40000; // 295.000
    const pD = 4 * (75000 + 5000); // 320.000
    pushCostChoiceQ(
      c,
      'Sulit',
      'Sebuah unit kerja harus mencetak tepat 3.600 halaman laporan menggunakan salah satu dari empat mesin printer sewaan (dihitung sesuai durasi jam pemakaian tepat). Mesin manakah yang paling hemat total biayanya?',
      {
        caption: 'Kecepatan Cetak & Biaya Operasional (Target = 3.600 Halaman)',
        headers: ['Mesin', 'Kecepatan Cetak', 'Sewa per Jam', 'Listrik / Setup'],
        rows: [
          ['Printer A', '30 halaman/menit', 'Rp140.000 / jam', 'Listrik Rp15.000/jam'],
          ['Printer B', '20 halaman/menit', 'Rp95.000 / jam', 'Listrik Rp10.000/jam'],
          ['Printer C', '40 halaman/menit', 'Rp170.000 / jam', 'Biaya setup tetap Rp40.000'],
          ['Printer D', '15 halaman/menit', 'Rp75.000 / jam', 'Listrik Rp5.000/jam'],
        ],
      },
      'Printer C',
      ['Printer A', 'Printer B', 'Printer D', 'Printer A dan Printer C sama murah'],
      `Hitung durasi (3.600 halaman) lalu kalikan tarif jam: A = 3.600÷1.800 = 2 jam → 2×155.000 = ${formatRp(pA)}; B = 3.600÷1.200 = 3 jam → 3×105.000 = ${formatRp(pB)}; C = 3.600÷2.400 = 1,5 jam → (1,5×170.000) + 40.000 = 255.000 + 40.000 = ${formatRp(pC)}; D = 3.600÷900 = 4 jam → 4×80.000 = ${formatRp(pD)}. Termurah = Printer C (${formatRp(pC)}).`,
      'Tarif per jam termurah (Rp75.000) tidak otomatis paling hemat jika kecepatan cetaknya lambat (4 jam)!',
      229
    );
  }

  // 30 (Sulit - Biaya lembur pekerja + efisiensi)
  {
    // Proyek butuh 120 jam-orang:
    // Tim 1: 4 org @Rp45rb/jam reguler maks 8 jam/hr (32 jam-org/hr -> 4 hari = 120 jam-org? 3*32=96, sisa 24 jam-org lembur @1,5x?)
    // Lebih rapi: Kontrak borongan vs harian 6 hari kerja:
    // Target proyek = 48 jam kerja per pekerja (atau 1 pekerja, 10 jam kerja dalam 1 hari; reguler 8 jam, lembur >8 jam = 1,5x; atau 5 hari kerja 10 jam/hari = 40 jam reguler + 10 jam lembur!)
    // Skema pekerja 5 hari kerja @10 jam/hari (reguler 8 jam/hari = 40 jam, lembur 2 jam/hari = 10 jam):
    const k1 = 40 * 50000 + 10 * 75000 + 100000; // upah 50rb/jam, lembur 1,5x, transport 100rb = 2.850.000
    const k2 = 40 * 48000 + 10 * 96000 + 50000; // upah 48rb, lembur 2x, transport 50rb = 1.920.000 + 960.000 + 50.000 = 2.930.000
    const k3 = 5 * 550000; // harian all-in 550rb/hari = 2.750.000
    const k4 = 50 * 56000; // flat per jam = 2.800.000
    pushCostNumericQ(
      c,
      'Sulit',
      'Seorang teknisi lapangan bekerja selama 5 hari dengan durasi tepat 10 jam per hari (jam kerja reguler adalah 8 jam pertama per hari dan sisanya dihitung lembur). Berdasarkan empat skema upah pada tabel, berapakah total pengeluaran upah PALING HEMAT?',
      {
        caption: 'Perbandingan Skema Upah 5 Hari Kerja × 10 Jam/Hari',
        headers: ['Skema', 'Tarif Reguler (≤8 jam/hr)', 'Tarif Lembur (>8 jam/hr)', 'Uang Transport'],
        rows: [
          ['Skema P', 'Rp50.000 / jam', '1,5× tarif reguler', 'Rp100.000 total'],
          ['Skema Q', 'Rp48.000 / jam', '2× tarif reguler', 'Rp50.000 total'],
          ['Skema R', 'Borongan harian Rp550.000 / hari (maks 10 jam)', 'Rp0 s.d. 10 jam', 'Sudah termasuk'],
          ['Skema S', 'Flat Rp56.000 / jam', 'Flat Rp56.000 / jam', 'Sudah termasuk'],
        ],
      },
      k3,
      [-150000, -50000, 50000, 100000, 180000],
      `Total jam: 40 jam reguler + 10 jam lembur (5 hari × 2 jam). Skema P = 40×50.000 + 10×75.000 + 100.000 = ${formatRp(k1)}; Skema Q = 40×48.000 + 10×96.000 + 50.000 = ${formatRp(k2)}; Skema R = 5×550.000 = ${formatRp(k3)}; Skema S = 50×56.000 = ${formatRp(k4)}. Paling hemat adalah Skema R (${formatRp(k3)}).`,
      'Tarif reguler terendah (Rp48.000 pada Skema Q) menjadi yang termahal karena pengali lemburnya 2× lipat.',
      230
    );
  }

  // 31 (Sulit - Biaya antar kota: pesawat + taksi bandara vs kereta eksekutif + ojek)
  {
    // Rombongan 4 pegawai berangkat PP atau 1 arah:
    // Pesawat: tiket 920rb + bagasi 120rb + taksi bandara 180rb (bisa share 1 mobil utk 4 org = 45rb/org!)
    // Total 4 org:
    const moda1 = 4 * (920000 + 120000) + 180000; // 4.160.000 + 180.000 = 4.340.000
    const moda2 = 4 * 580000 + 2 * 90000; // Kereta eksekutif 580rb/org + 2 taksi stasiun @90rb -> 2.320.000 + 180.000 = 2.500.000 (wait make comparable price tier!)
    // Make comparable tiers: 4 orang perjalanan jauh dengan kereta cepat/eksekutif + penginapan 1 malam (karena kereta malam/pagi):
    const optA = 4 * 1150000 + 180000; // Pesawat hemat (tanpa inap) + 1 mobil taksi bandara = 4.600.000 + 180.000 = 4.780.000
    const optB = 4 * 720000 + 2 * 650000 + 100000; // Kereta + 2 kamar hotel transit @650rb + taksi 100rb = 2.880.000 + 1.300.000 + 100.000 = 4.280.000
    const optC = 4 * 1020000 + 4 * 120000 + 160000; // Pesawat + bagasi 120rb/org + 1 mobil bandara 160rb = 4.080.000 + 480.000 + 160.000 = 4.720.000
    const optD = 4200000 + 350000; // Sewa minibus + tol/BBM = 4.550.000
    pushCostNumericQ(
      c,
      'Sulit',
      'Tim beranggotakan 4 pegawai melakukan perjalanan dinas bersama. Berdasarkan komponen biaya tiket, bagasi, penginapan transit, dan transportasi lokal per rombongan pada tabel, berapakah selisih total biaya antara opsi PALING MAHAL dan PALING MURAH?',
      {
        caption: 'Perbandingan Total Biaya Perjalanan Dinas 4 Pegawai',
        headers: ['Opsi Moda', 'Tiket / Sewa Kendaraan', 'Bagasi / Hotel Transit', 'Taksi / Tol-BBM (Total Tim)'],
        rows: [
          ['Pesawat Langsung', 'Rp1.150.000 / org', 'Sudah termasuk bagasi & tanpa inap', 'Taksi bandara Rp180.000 / tim'],
          ['Kereta + Inap', 'Rp720.000 / org', '2 kamar hotel @Rp650.000', 'Taksi stasiun Rp100.000 / tim'],
          ['Pesawat Hemat', 'Rp1.020.000 / org', 'Bagasi wajib Rp120.000 / org', 'Taksi bandara Rp160.000 / tim'],
          ['Sewa Minibus', 'Rp4.200.000 / tim', 'Tanpa bagasi tambahan & tanpa inap', 'Tol & BBM Rp350.000 / tim'],
        ],
      },
      optA - optB, // 4.780.000 - 4.280.000 = 500.000
      [-120000, -60000, 60000, 140000, 220000],
      `Total biaya 4 pegawai: Pesawat Langsung = 4×1.150.000 + 180.000 = ${formatRp(optA)}; Kereta + Inap = 4×720.000 + 2×650.000 + 100.000 = 2.880.000 + 1.300.000 + 100.000 = ${formatRp(optB)}; Pesawat Hemat = 4×(1.020.000+120.000) + 160.000 = ${formatRp(optC)}; Minibus = 4.200.000 + 350.000 = ${formatRp(optD)}. Termahal = ${formatRp(optA)}, Termurah = ${formatRp(optB)}. Selisih = ${formatRp(optA - optB)}.`,
      'Bedakan komponen biaya "per orang" (dikali 4), "per kamar" (dikali 2), dan "per tim" (dikali 1)!',
      231
    );
  }

  // 32 (Sulit - Dua tahap diskon + kupon potongan bersyarat minimal belanja)
  {
    // Belanja 4 unit barang @Rp320.000 = Rp1.280.000
    // Toko 1: Diskon 15%, lalu kupon Rp80.000 jika total stlh diskon >= Rp1.000.000 -> 1.280.000*0.85 = 1.088.000 (>=1jt!) -> 1.088.000 - 80.000 = 1.008.000
    // Toko 2: Beli 3 gratis 1 (bayar 3 = 3*340.000 = 1.020.000), ongkir 25.000 -> 1.045.000
    // Toko 3: Harga @300.000 (4*300 = 1.200.000), diskon 20% = 960.000 (<1jt!), sehingga kupon Rp100.000 min 1jt TIDAK BERLAKU + ongkir Rp30.000 = 990.000! Wait let's make Kupon at Toko 3 give 990rb or make Toko 3 harga @310rb -> 1.240.000*0.8 = 992.000 (<1jt, kupon batal) + ongkir 40.000 = 1.032.000!
    // Toko 4: Harga @315.000 (4*315 = 1.260.000), diskon 20% = 1.008.000 + ongkir 15.000 = 1.023.000
    const s1 = 4 * 320000 * 0.85 - 80000; // 1.088.000 - 80.000 = 1.008.000
    const s2 = 3 * 340000 + 25000; // 1.045.000
    const s3 = 4 * 310000 * 0.8 + 40000; // 992.000 (< 1 jt -> kupon gagal) + 40.000 = 1.032.000
    const s4 = 4 * 315000 * 0.8 + 15000; // 1.008.000 + 15.000 = 1.023.000
    pushCostChoiceQ(
      c,
      'Sulit',
      'Kantor memesan tepat 4 unit dispenser air minum. Syarat kupon toko hanya berlaku apabila total belanja SETELAH diskon persentase masih minimal Rp1.000.000. Toko manakah yang total pembayaran akhirnya paling hemat?',
      {
        caption: 'Pembelian 4 Unit Dispenser (Syarat Kupon: Tagihan Stlh Diskon ≥ Rp1.000.000)',
        headers: ['Toko', 'Harga/Unit', 'Diskon / Promo', 'Kupon & Ongkir'],
        rows: [
          ['Toko Surya', 'Rp320.000', 'Diskon 15%', 'Kupon Rp80.000 (syarat ≥1 jt); gratis ongkir'],
          ['Toko Bintang', 'Rp340.000', 'Beli 3 gratis 1', 'Tanpa kupon; ongkir Rp25.000'],
          ['Toko Bulan', 'Rp310.000', 'Diskon 20%', 'Kupon Rp100.000 (syarat ≥1 jt); ongkir Rp40.000'],
          ['Toko Awan', 'Rp315.000', 'Diskon 20%', 'Tanpa kupon; ongkir Rp15.000'],
        ],
      },
      'Toko Surya',
      ['Toko Bintang', 'Toko Bulan', 'Toko Awan', 'Toko Surya dan Toko Bulan sama murah'],
      `Cek syarat kupon: Surya = 4×320.000×0,85 = Rp1.088.000 (≥1 jt, kupon Rp80.000 BERLAKU) → ${formatRp(s1)}; Bintang (beli 3 gratis 1 = bayar 3) = 3×340.000 + 25.000 = ${formatRp(s2)}; Bulan = 4×310.000×0,8 = Rp992.000 (<1 jt, kupon Rp100.000 GUGUR!) + 40.000 = ${formatRp(s3)}; Awan = 4×315.000×0,8 + 15.000 = ${formatRp(s4)}. Termurah = Toko Surya (${formatRp(s1)}).`,
      'Selalu periksa apakah nilai tagihan setelah diskon persentase memenuhi ambang minimal kupon (Rp1.000.000)!',
      232
    );
  }

  // 33 (Sulit - Break-even dua paket sewa + tambahan diskon di paket kedua di atas ambang tertentu)
  {
    // Berapa jam sewa maksimal atau minimal? Let's make exact break-even:
    // Vendor M: Rp900.000 untuk 3 jam pertama + Rp220.000/jam berikutnya
    // Vendor N: Rp1.380.000 untuk 5 jam pertama + Rp160.000/jam berikutnya
    // Untuk t >= 5 jam: M = 900.000 + 220.000(t - 3) = 240.000 + 220.000t; N = 1.380.000 + 160.000(t - 5) = 580.000 + 160.000t
    // Wait: 240 + 220t = 580 + 160t -> 60t = 340 (not integer!) Let's make 60t = 360 -> t = 6 jam!
    // Check: M = 900.000 + 220.000*(t-3) -> at t=6: 900 + 660 = 1.560.000.
    // N = 1.400.000 (5 jam) + 160.000*(t-5) -> at t=6: 1.400 + 160 = 1.560.000!
    // At t=5: M = 900 + 440 = 1.340.000 < 1.400.000 (N). At t=6: equal Rp1.560.000. At t=7: M = 1.780.000 > N = 1.720.000!
    pushCostNumericQ(
      c,
      'Sulit',
      'Sebuah acara menguji dua paket sewa aula berdurasi lebih dari 5 jam seperti pada tabel. Pada pemakaian tepat berapa jam kedua vendor menghasilkan total tarif sewa yang SAMA persis?',
      {
        caption: 'Titik Impas Tarif Sewa Aula Bertingkat (Durasi ≥ 5 Jam)',
        headers: ['Vendor', 'Tarif Paket Awal', 'Tarif Jam Berikutnya'],
        rows: [
          ['Vendor M', 'Rp900.000 (untuk 3 jam pertama)', 'Rp220.000 / jam (>3 jam)'],
          ['Vendor N', 'Rp1.400.000 (untuk 5 jam pertama)', 'Rp160.000 / jam (>5 jam)'],
        ],
      },
      6,
      [-2, -1, 1, 2, 3],
      `Untuk durasi t ≥ 5 jam: Biaya M = 900.000 + 220.000(t − 3) dan Biaya N = 1.400.000 + 160.000(t − 5). Samakan: 900.000 + 220.000t − 660.000 = 1.400.000 + 160.000t − 800.000 → 240.000 + 220.000t = 600.000 + 160.000t → 60.000t = 360.000 → t = 6 jam (keduanya sama-sama Rp1.560.000).`,
      'Kurangi t dengan kuota jam dasar masing-masing ((t−3) pada M dan (t−5) pada N) saat menyusun persamaan.',
      233,
      (n) => `${n} jam`
    );
  }

  // 34 (Sulit - Biaya per halaman cetak efektif dengan kartu tinta/toner berbeda kapasitas)
  {
    // Hitung biaya toner saja per 1.000 halaman atau harga per halaman (bulat rupiah):
    // Toner A: Rp360.000 untuk 1.500 hlm -> Rp240/hlm
    // Toner B: Rp540.000 untuk 2.500 hlm -> Rp216/hlm
    // Toner C: Rp880.000 untuk 4.000 hlm -> Rp220/hlm
    // Toner D: Rp1.125.000 untuk 5.000 hlm -> Rp225/hlm
    // Tambah kebutuhan 10.000 halaman (total biaya beli toner pas):
    // A: ceil(10000/1500)=7 unit -> 7*360.000 = 2.520.000
    // B: 10000/2500=4 unit -> 4*540.000 = 2.160.000
    // C: ceil(10000/4000)=3 unit -> 3*880.000 = 2.640.000
    // D: 10000/5000=2 unit -> 2*1.125.000 = 2.250.000
    const b10 = 4 * 540000; // 2.160.000
    pushCostNumericQ(
      c,
      'Sulit',
      'Kantor mencetak tepat 10.000 halaman arsip tahunan dan membeli kartrid toner utuh (tidak dapat dibeli eceran separuh kartrid). Berdasarkan kapasitas cetak dan harga kartrid pada tabel, berapakah total biaya pembelian kartrid PALING HEMAT?',
      {
        caption: 'Biaya Pembelian Kartrid Toner Utuh (Kebutuhan = 10.000 Halaman)',
        headers: ['Tipe Toner', 'Kapasitas / Kartrid', 'Harga / Kartrid'],
        rows: [
          ['Tipe A', '1.500 halaman', 'Rp360.000'],
          ['Tipe B', '2.500 halaman', 'Rp540.000'],
          ['Tipe C', '4.000 halaman', 'Rp880.000'],
          ['Tipe D', '5.000 halaman', 'Rp1.125.000'],
        ],
      },
      b10,
      [-160000, -90000, 90000, 360000, 480000],
      `Jumlah kartrid utuh yang wajib dibeli (pembulatan ke atas) untuk 10.000 halaman: Tipe A = 7 kartrid (kapasitas 10.500) = 7×360.000 = Rp2.520.000; Tipe B = 4 kartrid pas = 4×540.000 = ${formatRp(b10)}; Tipe C = 3 kartrid (kapasitas 12.000) = 3×880.000 = Rp2.640.000; Tipe D = 2 kartrid pas = 2×1.125.000 = Rp2.250.000. Termurah = Tipe B (${formatRp(b10)}).`,
      'Perhatikan kewajiban membeli kartrid utuh (pembulatan ke atas): Tipe C tampak murah per halaman (Rp220), tetapi sisa kapasitas tak terpakai memaksa beli 3 kartrid!',
      234
    );
  }

  // 35 (Sulit - Biaya pengadaan 3 jenis barang sekaligus dari 1 vendor terpadu (bundling constraint))
  {
    // Harus memilih SATU vendor untuk sekaligus 20 meja + 40 kursi + 10 lemari:
    const v1 = 20 * 600000 + 40 * 250000 + 10 * 1200000; // 12jt + 10jt + 12jt = 34.000.000 (diskon paket 5% -> 32.300.000)
    const v1net = v1 * 0.95; // 32.300.000
    const v2net = 20 * 550000 + 40 * 240000 + 10 * 1150000 + 750000; // 11jt + 9,6jt + 11,5jt + 0,75jt ongkir = 32.850.000
    const v3net = 20 * 580000 + 40 * 225000 + 10 * 1100000 + 400000; // 11,6jt + 9jt + 11jt + 0,4jt = 32.000.000
    const v4net = (20 * 620000 + 40 * 230000 + 10 * 1180000) * 0.96 + 300000; // (12,4+9,2+11,8=33,4jt)*0.96+0.3 = 32.064.000 + 300.000 = 32.364.000
    pushCostChoiceQ(
      c,
      'Sulit',
      'Pengadaan kantor wajib menunjuk SATU vendor tunggal untuk memasok sekaligus 20 meja, 40 kursi, dan 10 lemari. Berdasarkan tabel harga satuan, diskon paket, dan biaya kirim berikut, vendor manakah yang total penawarannya paling murah?',
      {
        caption: 'Penawaran Pengadaan Terpadu (20 Meja + 40 Kursi + 10 Lemari)',
        headers: ['Vendor', 'Meja (20)', 'Kursi (40)', 'Lemari (10)', 'Diskon & Ongkir'],
        rows: [
          ['PT Angkasa', 'Rp600.000', 'Rp250.000', 'Rp1.200.000', 'Diskon paket 5%; bebas ongkir'],
          ['PT Buana', 'Rp550.000', 'Rp240.000', 'Rp1.150.000', 'Tanpa diskon; ongkir Rp750.000'],
          ['PT Citra', 'Rp580.000', 'Rp225.000', 'Rp1.100.000', 'Tanpa diskon; ongkir Rp400.000'],
          ['PT Damai', 'Rp620.000', 'Rp230.000', 'Rp1.180.000', 'Diskon 4%; ongkir Rp300.000'],
        ],
      },
      'PT Citra',
      ['PT Angkasa', 'PT Buana', 'PT Damai', 'PT Angkasa dan PT Damai sama murah'],
      `Total per vendor: Angkasa = (12 jt + 10 jt + 12 jt) × 0,95 = 34 jt × 0,95 = ${formatRp(v1net)}; Buana = (11 jt + 9,6 jt + 11,5 jt) + 750.000 = ${formatRp(v2net)}; Citra = (11,6 jt + 9 jt + 11 jt) + 400.000 = ${formatRp(v3net)}; Damai = (12,4 jt + 9,2 jt + 11,8 jt) × 0,96 + 300.000 = 33,4 jt × 0,96 + 300.000 = ${formatRp(v4net)}. Termurah adalah PT Citra (${formatRp(v3net)}).`,
      'Sederhanakan jutaan terlebih dahulu (12 + 10 + 12 = 34 juta) agar penghitungan super cepat.',
      235
    );
  }

  // 36 (Sulit - Biaya per kWh efektif atau biaya BBM + perawatan kendaraan listrik vs hybrid vs bensin selama 5 tahun / 100.000 km)
  {
    // Total Biaya Kepemilikan (TCO) untuk jarak tempuh 100.000 km:
    // Mobil Bensin: Beli 280jt + BBM (100.000/12,5 = 8.000 L @13.000 = 104jt) + Servis 24jt = 408jt
    // Mobil Hybrid: Beli 340jt + BBM (100.000/25 = 4.000 L @13.000 = 52jt) + Servis 20jt = 412jt
    // Mobil Listrik: Beli 360jt + Listrik (100.000/5 = 20.000 kWh @1.700 = 34jt) + Servis 8jt = 402jt!
    // Mobil Diesel: Beli 310jt + Solar (100.000/16 = 6.250 L @14.000 = 87,5jt) + Servis 22,5jt = 420jt
    const e1 = 280000000 + (100000 / 12.5) * 13000 + 24000000; // 408.000.000
    const e2 = 340000000 + (100000 / 25) * 13000 + 20000000; // 412.000.000
    const e3 = 360000000 + (100000 / 5) * 1700 + 8000000; // 402.000.000
    const e4 = 310000000 + (100000 / 16) * 14000 + 22500000; // 420.000.000
    pushCostNumericQ(
      c,
      'Sulit',
      'Instansi menghitung Total Biaya Kepemilikan (harga beli + energi + servis) sebuah armada dinas hingga jarak tempuh 100.000 km sesuai data pada tabel. Berapakah total biaya kepemilikan PALING RENDAH di antara keempat jenis armada?',
      {
        caption: 'Total Biaya Kepemilikan Armada (Jarak Tempuh = 100.000 km)',
        headers: ['Jenis Armada', 'Harga Beli', 'Konsumsi Energi', 'Harga Energi', 'Servis 100.000 km'],
        rows: [
          ['Bensin', 'Rp280.000.000', '12,5 km / liter', 'Rp13.000 / liter', 'Rp24.000.000'],
          ['Hybrid', 'Rp340.000.000', '25 km / liter', 'Rp13.000 / liter', 'Rp20.000.000'],
          ['Listrik (EV)', 'Rp360.000.000', '5 km / kWh', 'Rp1.700 / kWh', 'Rp8.000.000'],
          ['Diesel', 'Rp310.000.000', '16 km / liter', 'Rp14.000 / liter', 'Rp22.500.000'],
        ],
      },
      e3,
      [-10000000, -4000000, 6000000, 10000000, 18000000],
      `Total biaya 100.000 km: Bensin = 280 jt + (8.000×13 rb = 104 jt) + 24 jt = ${formatRp(e1)}; Hybrid = 340 jt + (4.000×13 rb = 52 jt) + 20 jt = ${formatRp(e2)}; Listrik = 360 jt + (20.000×1,7 rb = 34 jt) + 8 jt = ${formatRp(e3)}; Diesel = 310 jt + (6.250×14 rb = 87,5 jt) + 22,5 jt = ${formatRp(e4)}. Paling hemat adalah Listrik (EV) sebesar ${formatRp(e3)}.`,
      'Hitung kebutuhan energi total terlebih dahulu (100.000 ÷ efisiensi km/satuan), baru kalikan harga energinya.',
      236
    );
  }

  // 37 (Sulit - Biaya per porsi bersih dengan bonus gratis + diskon bertingkat)
  {
    // Order 120 box snack:
    // A: Rp25.000/box, beli 5 gratis 1 (tiap 6 box bayar 5 -> 120 box bayar 100 box = 2.500.000) + ongkir 80.000 = 2.580.000
    // B: Rp24.000/box, diskon 10% + PPN 10% (120*24.000*0.9*1.1 = 2.880.000*0.99 = 2.851.200) -> tunggu ketinggian, buat tanpa PPN atau diskon 15%: 2.880.000 * 0.85 * 1.1 = 2.692.800; buat tanpa PPN: 2.880.000 * 0.9 = 2.592.000 + ongkir 50.000 = 2.642.000
    // C: Rp23.000/box, diskon 10% utk box ke-51 ke atas! -> 50*23.000 + 70*(23.000*0.9) = 1.150.000 + 1.449.000 = 2.599.000 (bebas ongkir)
    // D: Rp22.000/box tanpa diskon + kotak kemasan khusus @1.500/box + ongkir 60.000 -> 120*23.500 + 60.000 = 2.880.000 (atau kemasan @500 -> 120*22.500 + 60.000 = 2.760.000; kemasan @0 -> 2.640 + 60 = 2.700.000) -> buat D @21.500 + kemasan @500 + ongkir 50.000 -> 120*22.000 + 50.000 = 2.690.000
    const bA = 100 * 25000 + 80000; // 2.580.000
    const bB = 120 * 24000 * 0.9 + 50000; // 2.592.000 + 50.000 = 2.642.000
    const bC = 50 * 23000 + 70 * (23000 * 0.9); // 1.150.000 + 1.449.000 = 2.599.000
    const bD = 120 * (21500 + 500) + 50000; // 2.690.000
    pushCostChoiceQ(
      c,
      'Sulit',
      'Kantor memesan tepat 120 kotak kudapan untuk rapat pleno. Perhatikan aturan promo berjenjang pada masing-masing penyedia di tabel; penyedia manakah yang paling hemat untuk 120 kotak?',
      {
        caption: 'Penawaran 120 Kotak Kudapan dengan Aturan Promo Khusus',
        headers: ['Penyedia', 'Harga/Kotak', 'Skema Promo / Tambahan', 'Ongkir'],
        rows: [
          ['Saji A', 'Rp25.000', 'Beli 5 gratis 1 (berlaku kelipatan)', 'Rp80.000'],
          ['Saji B', 'Rp24.000', 'Diskon 10% seluruh pesanan', 'Rp50.000'],
          ['Saji C', 'Rp23.000', 'Diskon 10% khusus kotak ke-51 s.d. ke-120', 'Gratis ongkir'],
          ['Saji D', 'Rp21.500', 'Wajib tambah biaya kemasan Rp500/kotak', 'Rp50.000'],
        ],
      },
      'Saji A',
      ['Saji B', 'Saji C', 'Saji D', 'Saji A dan Saji C sama murah'],
      `Total biaya 120 kotak: Saji A (beli 5 gratis 1 → 120 kotak bayar 100 kotak) = 100×25.000 + 80.000 = ${formatRp(bA)}; Saji B = 120×24.000×0,9 + 50.000 = 2.592.000 + 50.000 = ${formatRp(bB)}; Saji C = 50×23.000 + 70×20.700 = 1.150.000 + 1.449.000 = ${formatRp(bC)}; Saji D = 120×22.000 + 50.000 = ${formatRp(bD)}. Termurah = Saji A (${formatRp(bA)}).`,
      'Waspadai diskon berjenjang Saji C ("khusus kotak ke-51 ke atas"): 50 kotak pertama tetap dibayar harga penuh Rp23.000!',
      237
    );
  }

  // 38 (Sulit - Biaya per jam kerja lembur vs menyewa 2 vendor paralel vs penalti keterlambatan!)
  {
    // Proyek cetak & jilid 600 buku harus selesai dalam maksimal 3 hari; penalti keterlambatan Rp150.000/hari jika lewat 3 hari!
    // Vendor 1: kapasitas 150 buku/hari -> butuh 4 hari (telat 1 hari -> penalti 150rb) -> 600*20.000 + 150.000 = 12.150.000
    // Vendor 2: kapasitas 200 buku/hari -> tepat 3 hari (0 penalti) -> 600*20.500 = 12.300.000 -> wait make Vendor 2 @20.100 = 12.060.000!
    // Vendor 3: kapasitas 300 buku/hari (2 hari) -> 600*21.000 - diskon cepat 2% -> 12.600.000 - 0? Let's make @21.000 + admin 100rb = 12.700.000 (diskon 5% = 12.065.000) -> distinct!
    // Vendor 4: kapasitas 120 buku/hari -> butuh 5 hari (telat 2 hari -> penalti 300rb) -> 600*19.800 + 300.000 = 11.880.000 + 300.000 = 12.180.000
    const v1 = 600 * 20000 + 1 * 150000; // 12.150.000
    const v2 = 600 * 20100; // 12.060.000
    const v3 = 600 * 21000 * 0.96; // 12.600.000 * 0.96 = 12.096.000
    const v4 = 600 * 19800 + 2 * 150000; // 12.180.000
    pushCostNumericQ(
      c,
      'Sulit',
      'Instansi wajib menerima 600 buku laporan paling lambat dalam 3 hari. Jika vendor selesai melewati hari ke-3, biaya operasional ekstra akibat penundaan rapat bernilai Rp150.000 per hari keterlambatan. Berapakah total biaya efektif PALING RENDAH (harga cetak + biaya keterlambatan bila ada)?',
      {
        caption: 'Evaluasi Biaya Cetak 600 Buku & Dampak Keterlambatan (Batas = 3 Hari)',
        headers: ['Vendor', 'Kapasitas/Hari', 'Harga/Buku', 'Diskon / Catatan'],
        rows: [
          ['Vendor K', '150 buku/hari', 'Rp20.000', 'Tanpa diskon'],
          ['Vendor L', '200 buku/hari', 'Rp20.100', 'Tanpa diskon'],
          ['Vendor M', '300 buku/hari', 'Rp21.000', 'Diskon tunai 4%'],
          ['Vendor N', '120 buku/hari', 'Rp19.800', 'Tanpa diskon'],
        ],
      },
      v2,
      [-90000, -36000, 36000, 90000, 120000],
      `Lama pengerjaan = 600 ÷ Kapasitas: Vendor K = 4 hari (telat 1 hari) → 12.000.000 + 150.000 = ${formatRp(v1)}; Vendor L = 3 hari (tepat waktu, 0 telat) → 600×20.100 = ${formatRp(v2)}; Vendor M = 2 hari (tepat waktu) → 12.600.000 × 0,96 = ${formatRp(v3)}; Vendor N = 5 hari (telat 2 hari) → 11.880.000 + 300.000 = ${formatRp(v4)}. Termurah efektif = Vendor L (${formatRp(v2)}).`,
      'Jangan hanya melihat harga cetak per buku (Rp19.800 paling murah di N), hitung juga hari keterlambatan dan penaltinya!',
      238
    );
  }

  // 39 (Sulit - Perbandingan biaya tukar mata uang / pengadaan impor vs lokal)
  {
    // Barang tersedia di 4 sumber:
    // Lokal 1: Rp16.800.000 + PPN 11% = 18.648.000
    // Impor USD: $1.000 (kurs Rp16.000 = Rp16.000.000) + Bea masuk 10% (Rp1.600.000) = 17.600.000 + PPN impor 11% (atas 17.600.000 = 1.936.000) -> 19.536.000 -> terlalu mahal, buat $900!
    // Check $900 @16.000 = 14.400.000; + Bea 10% = 15.840.000; + PPN 11% (1.742.400) = 17.582.400 + Ongkir 500.000 = 18.082.400!
    // Lokal 2: Rp18.200.000 sudah termasuk PPN, bebas ongkir -> 18.200.000
    // Impor SGD: S$1.350 (kurs Rp12.000 = 16.200.000) + Bea 5% (810.000) = 17.010.000 + PPN 10% (atau 11% = 1.871.100) -> 18.881.100
    // Lokal 3: Rp16.500.000 + PPN 11% (1.815.000) + Ongkir 250.000 = 18.565.000
    const impUsd = 900 * 16000 * 1.1 * 1.11 + 500000; // 17.582.400 + 500.000 = 18.082.400
    const lok2 = 18200000;
    const impSgd = 1350 * 12000 * 1.05 * 1.11; // 18.881.100
    const lok3 = 16500000 * 1.11 + 250000; // 18.565.000
    pushCostChoiceQ(
      c,
      'Sulit',
      'Sebuah laboratorium memilih membeli satu unit alat ukur dari pemasok lokal atau impor. Diketahui Bea Masuk dihitung dari harga dasar rupiah, sedangkan PPN 11% dikenakan atas (Harga Dasar + Bea Masuk). Pemasok manakah yang menghasilkan total biaya pendaratan PALING RENDAH?',
      {
        caption: 'Perbandingan Pembelian Alat Ukur Lokal vs Impor (PPN 11%)',
        headers: ['Pemasok', 'Harga Dasar', 'Kurs / Bea Masuk', 'PPN 11% & Ongkir'],
        rows: [
          ['Impor AS', 'USD 900', 'Kurs Rp16.000; Bea Masuk 10%', 'PPN 11% + Ongkir Rp500.000'],
          ['Lokal Prima', 'Rp18.200.000', 'Tidak ada bea masuk', 'Sudah termasuk PPN & bebas ongkir'],
          ['Impor SG', 'SGD 1.350', 'Kurs Rp12.000; Bea Masuk 5%', 'PPN 11% + bebas ongkir'],
          ['Lokal Jaya', 'Rp16.500.000', 'Tidak ada bea masuk', 'Belum PPN 11% + Ongkir Rp250.000'],
        ],
      },
      'Impor AS',
      ['Lokal Prima', 'Impor SG', 'Lokal Jaya', 'Impor AS dan Lokal Prima sama'],
      `Total per pemasok: Impor AS = (900×16.000)×1,10×1,11 + 500.000 = 14.400.000×1,221 + 500.000 = 17.582.400 + 500.000 = ${formatRp(impUsd)}; Lokal Prima = ${formatRp(lok2)}; Impor SG = (1.350×12.000)×1,05×1,11 = 16.200.000×1,1655 = ${formatRp(impSgd)}; Lokal Jaya = 16.500.000×1,11 + 250.000 = 18.315.000 + 250.000 = ${formatRp(lok3)}. Terendah = Impor AS (${formatRp(impUsd)}).`,
      'Pada pajak berganda berantai (Bea Masuk 10% lalu PPN 11%), gunakan faktor pengali gabungan 1,10 × 1,11 = 1,221.',
      239
    );
  }

  // 40 (Sulit - Pemilihan kombinasi rute/tiket termurah dengan syarat pulang-pergi berbeda maskapai/operator atau tarif paket PP)
  {
    // 2 orang berangkat Senin dan pulang Rabu:
    // Operator A: Rp650.000 sekali jalan, tetapi beli tiket PP langsung didiskon 10% dari total PP = 2 * (1.300.000 * 0.9) = 2 * 1.170.000 = 2.340.000
    // Operator B: Senin Rp600.000, Rabu Rp620.000 + bagasi Rp40.000/sekali jalan/orang = 2 * (600 + 620 + 80) = 2 * 1.300.000 = 2.600.000
    // Kombinasi lintas operator (boleh campur!): Berangkat Operator B tanpa bagasi hanya jika bawa kabin? Jika wajib bagasi 1 kali pulang saja:
    // Buat jelas: Setiap orang wajib memakai 1 operator yang sama atau kombinasi bebas? Pertanyaan menanyakan: jika dapat mengombinasikan tiket berangkat dan pulang dari operator BERBEDA (berangkat + pulang sudah termasuk bagasi kecuali disebut terpisah):
    // Mari buat tabel bersih untuk 3 peserta pulang-pergi:
    // Op X: Berangkat 480rb, Pulang 520rb (jika PP di Op X diskon 5% -> 950rb/org => 3*950 = 2.850.000)
    // Op Y: Berangkat 440rb (bagasi +30rb = 470rb), Pulang 580rb
    // Op Z: Berangkat 510rb, Pulang 450rb (bebas bagasi)
    // Kombinasi campur terbaik: Berangkat pakai Op Y (440+30 = 470rb) + Pulang pakai Op Z (450rb) = 920rb/org => 3*920 = 2.760.000!
    const xPP = 3 * ((480000 + 520000) * 0.95); // 3 * 950.000 = 2.850.000
    const yPP = 3 * (440000 + 30000 + 580000 + 30000); // 3 * 1.080.000 = 3.240.000
    const zPP = 3 * (510000 + 450000); // 3 * 960.000 = 2.880.000
    const mixBest = 3 * (440000 + 30000 + 450000); // 3 * 920.000 = 2.760.000
    pushCostNumericQ(
      c,
      'Sulit',
      'Sebanyak 3 pegawai melakukan perjalanan pulang-pergi (PP) dan DIPERBOLEHKAN memesan tiket berangkat dan tiket pulang dari operator yang BERBEDA (masing-masing membawa bagasi wajib). Berdasarkan tabel tarif per orang berikut, berapakah total biaya perjalanan PP terendah untuk 3 pegawai?',
      {
        caption: 'Tarif Tiket Berangkat & Pulang per Orang (Kebutuhan = 3 Pegawai PP)',
        headers: ['Operator', 'Berangkat', 'Pulang', 'Bagasi & Diskon PP'],
        rows: [
          ['Operator X', 'Rp480.000', 'Rp520.000', 'Bagasi gratis; diskon 5% jika berangkat & pulang di Op X'],
          ['Operator Y', 'Rp440.000', 'Rp580.000', 'Bagasi Rp30.000 per penerbangan'],
          ['Operator Z', 'Rp510.000', 'Rp450.000', 'Bagasi gratis; tanpa diskon PP'],
        ],
      },
      mixBest,
      [-90000, -30000, 90000, 120000, 480000],
      `Bandingkan seluruh rute per orang (sudah termasuk bagasi): Operator X PP = (480.000+520.000)×0,95 = Rp950.000; Operator Y PP = (440.000+30.000)+(580.000+30.000) = Rp1.080.000; Operator Z PP = 510.000+450.000 = Rp960.000. Jika dicampur (Berangkat termurah = Op Y: 440.000+30.000 = Rp470.000; Pulang termurah = Op Z: Rp450.000), total per orang = 470.000 + 450.000 = Rp920.000! Untuk 3 pegawai = 3 × 920.000 = ${formatRp(mixBest)}.`,
      'Ketika diperbolehkan menggabungkan operator berbeda untuk berangkat dan pulang, bandingkan opsi termurah tiap arah terpisah melawan harga paket PP berdiskon.',
      240
    );
  }
}

export function buildTiuSufficiencyAndCost(): RawQuestion[] {
  const c = new QuestionCollector();
  addSufficiencyItems(c);
  addCostComparisonItems(c);
  return c.getItems();
}
