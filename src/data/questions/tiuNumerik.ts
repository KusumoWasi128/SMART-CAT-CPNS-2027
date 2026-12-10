import {
  buildNumericDistractors,
  formatRp,
  QuestionCollector,
  type RawQuestion,
} from './tiuUtils';
import type { Difficulty } from '../../types';

export function buildTiuNumerik(): RawQuestion[] {
  const c = new QuestionCollector();

  // =========================================================================
  // 1. ARITMETIKA (50: 14 Mudah, 16 Menengah, 20 Sulit)
  //    Mencakup 20 soal khusus Bentuk Akar (Radicals/Surds) + Aljabar/Operasi Cepat
  // =========================================================================
  const ariMat = 'Aritmetika dan Operasi Bilangan Cepat';
  const ariSub = 'Aritmetika';

  interface StaticMathSpec {
    diff: Difficulty;
    q: string;
    ans: string;
    dist: [string, string, string, string];
    exp: string;
    tip: string;
  }

  const aritmetikaSpecs: StaticMathSpec[] = [
    // --- MUDAH: 6 Bentuk Akar + 8 Operasi Cepat (14) ---
    {
      diff: 'Mudah',
      q: 'Nilai dari √75 + √48 − √12 adalah ....',
      ans: '7√3',
      dist: ['5√3', '6√3', '8√3', '9√3'],
      exp: 'Sederhanakan tiap bentuk akar ke kelipatan √3: √75 = √(25×3) = 5√3, √48 = √(16×3) = 4√3, dan √12 = √(4×3) = 2√3. Maka 5√3 + 4√3 − 2√3 = (5 + 4 − 2)√3 = 7√3.',
      tip: 'Pecah bilangan di dalam akar menjadi perkalian bilangan kuadrat sempurna (4, 9, 16, 25, ...) dan faktor sisa yang sama.',
    },
    {
      diff: 'Mudah',
      q: 'Hasil dari 3√18 − 2√8 + √50 adalah ....',
      ans: '10√2',
      dist: ['8√2', '9√2', '11√2', '12√2'],
      exp: 'Ubah ke bentuk akar √2: 3√18 = 3×3√2 = 9√2; 2√8 = 2×2√2 = 4√2; √50 = 5√2. Jadi 9√2 − 4√2 + 5√2 = 10√2.',
      tip: 'Kalikan koefisien luar dengan bilangan kuadrat yang keluar dari tanda akar.',
    },
    {
      diff: 'Mudah',
      q: 'Hasil dari √0,0064 + √0,0144 − √0,0025 adalah ....',
      ans: '0,15',
      dist: ['0,05', '0,12', '0,18', '0,25'],
      exp: '√0,0064 = 0,08; √0,0144 = 0,12; dan √0,0025 = 0,05. Jadi 0,08 + 0,12 − 0,05 = 0,15.',
      tip: 'Setiap 2 angka di belakang koma di dalam akar kuadrat menjadi 1 angka di belakang koma setelah diakarkan.',
    },
    {
      diff: 'Mudah',
      q: 'Nilai dari ∛64 + √196 − √81 adalah ....',
      ans: '9',
      dist: ['7', '8', '10', '11'],
      exp: '∛64 = 4 (karena 4³ = 64), √196 = 14, dan √81 = 9. Maka 4 + 14 − 9 = 9.',
      tip: 'Hafalkan bilangan kuadrat 1²–25² dan pangkat tiga 1³–10³ untuk mempercepat hitungan CAT.',
    },
    {
      diff: 'Mudah',
      q: 'Bentuk sederhana dari (12 / √3) + √27 adalah ....',
      ans: '7√3',
      dist: ['4√3', '5√3', '6√3', '9√3'],
      exp: 'Rasionalkan 12 / √3 = (12√3) / 3 = 4√3. Sedangkan √27 = 3√3. Jadi 4√3 + 3√3 = 7√3.',
      tip: 'Bentuk a/√b langsung dapat ditulis menjadi (a/b)√b.',
    },
    {
      diff: 'Mudah',
      q: 'Nilai dari √(25² − 24²) + √(13² − 12²) adalah ....',
      ans: '12',
      dist: ['2', '7', '10', '14'],
      exp: 'Gunakan selisih kuadrat a² − b² = (a+b)(a−b): √((25+24)(25−24)) = √49 = 7, dan √((13+12)(13−12)) = √25 = 5. Totalnya 7 + 5 = 12.',
      tip: 'Jangan menguadratkan satu per satu; gunakan identitas (a+b)(a−b) atau triple Pythagoras (7-24-25 dan 5-12-13).',
    },
    {
      diff: 'Mudah',
      q: 'Hasil dari 485² − 415² dibagi 140 adalah ....',
      ans: '450',
      dist: ['350', '420', '480', '900'],
      exp: '485² − 415² = (485 + 415)(485 − 415) = 900 × 70. Dibagi 140 menghasilkan (900 × 70)/140 = 900/2 = 450.',
      tip: 'Selalu faktorkan a² − b² menjadi (a+b)(a−b) sebelum membagi.',
    },
    {
      diff: 'Mudah',
      q: 'Nilai dari 37 × 64 + 37 × 36 − 17 × 100 adalah ....',
      ans: '2.000',
      dist: ['1.700', '2.070', '2.370', '3.700'],
      exp: 'Gunakan sifat distributif: 37 × (64 + 36) − 17 × 100 = 37 × 100 − 17 × 100 = (37 − 17) × 100 = 20 × 100 = 2.000.',
      tip: 'Keluarkan faktor persekutuan dengan hukum distributif agar tidak perlu mengalikan dua digit.',
    },
    {
      diff: 'Mudah',
      q: 'Nilai dari 27^(2/3) + 16^(3/4) − 25^(1/2) adalah ....',
      ans: '12',
      dist: ['10', '14', '15', '17'],
      exp: '27^(2/3) = (3³)^(2/3) = 3² = 9; 16^(3/4) = (2⁴)^(3/4) = 2³ = 8; 25^(1/2) = 5. Maka 9 + 8 − 5 = 12.',
      tip: 'Ubah bilangan pokok ke bentuk pangkat terkecil agar penyebut pangkat pecahan saling mencoret.',
    },
    {
      diff: 'Mudah',
      q: 'Jika 12,5% dari suatu bilangan adalah 18, maka 37,5% dari bilangan tersebut adalah ....',
      ans: '54',
      dist: ['36', '48', '64', '72'],
      exp: 'Perhatikan bahwa 37,5% = 3 × 12,5%. Tanpa mencari bilangan awalnya, nilainya langsung 3 × 18 = 54.',
      tip: 'Bandingkan persentase yang ditanya dengan persentase yang diketahui (37,5% = 3 × 12,5%).',
    },
    {
      diff: 'Mudah',
      q: 'Hasil dari (0,75 × 240) + (2/5 × 150) − 20% × 300 adalah ....',
      ans: '180',
      dist: ['120', '150', '160', '200'],
      exp: '0,75 × 240 = (3/4)×240 = 180; (2/5)×150 = 60; 20% × 300 = 60. Jadi 180 + 60 − 60 = 180.',
      tip: 'Konversi desimal dan persen ke pecahan sederhana untuk penghitungan cepat.',
    },
    {
      diff: 'Mudah',
      q: 'Jika p = 14 dan q = 6, maka nilai dari (p² − q²) / (p − q) adalah ....',
      ans: '20',
      dist: ['8', '16', '24', '28'],
      exp: '(p² − q²)/(p − q) = (p + q)(p − q)/(p − q) = p + q = 14 + 6 = 20.',
      tip: 'Sederhanakan bentuk aljabar dahulu sebelum menyubstitusi angka.',
    },
    {
      diff: 'Mudah',
      q: 'Hasil dari 2,4 × 15 + 1,6 × 15 − 15 × 2 adalah ....',
      ans: '30',
      dist: ['15', '25', '35', '45'],
      exp: 'Faktorkan 15: 15 × (2,4 + 1,6 − 2) = 15 × (4 − 2) = 15 × 2 = 30.',
      tip: 'Kelompokkan bilangan desimal yang bila dijumlahkan menghasilkan bilangan bulat.',
    },
    {
      diff: 'Mudah',
      q: 'Jika 3x − 7 = 2x + 11, maka nilai dari 2x − 5 adalah ....',
      ans: '31',
      dist: ['18', '26', '36', '41'],
      exp: 'Dari 3x − 7 = 2x + 11 diperoleh x = 18. Maka 2x − 5 = 2(18) − 5 = 31.',
      tip: 'Perhatikan ekspresi yang ditanyakan di akhir (2x − 5), bukan hanya nilai x.',
    },

    // --- MENENGAH: 7 Bentuk Akar + 9 Aljabar/Pola Hitung (16) ---
    {
      diff: 'Menengah',
      q: 'Nilai dari √(31 + √(21 + √16)) adalah ....',
      ans: '6',
      dist: ['5', '7', '8', '9'],
      exp: 'Hitung dari akar terdalam: √16 = 4, lalu √(21 + 4) = √25 = 5, kemudian √(31 + 5) = √36 = 6.',
      tip: 'Pada akar bersarang berhingga, selalu kerjakan mulai dari akar paling dalam ke luar.',
    },
    {
      diff: 'Menengah',
      q: 'Hasil dari 10 / (√7 − √2) − 2√7 adalah ....',
      ans: '2√2',
      dist: ['−2√2', '√2', '4√2', '4√7 − 2√2'],
      exp: 'Rasionalkan pecahan dengan sekawan (√7 + √2): 10(√7 + √2)/(7 − 2) = 10(√7 + √2)/5 = 2√7 + 2√2. Dikurangi 2√7 menghasilkan 2√2.',
      tip: 'Kalikan pembilang dan penyebut dengan akar sekawan; sering kali penyebut membagi habis pembilang.',
    },
    {
      diff: 'Menengah',
      q: 'Nilai dari (√0,0036 + √0,0225) / √0,0009 adalah ....',
      ans: '7',
      dist: ['0,7', '5', '9', '12'],
      exp: '√0,0036 = 0,06; √0,0225 = 0,15; dan √0,0009 = 0,03. Maka (0,06 + 0,15) / 0,03 = 0,21 / 0,03 = 7.',
      tip: 'Setelah diakarkan semua ke bentuk desimal dua angka di belakang koma, kalikan pembilang dan penyebut dengan 100.',
    },
    {
      diff: 'Menengah',
      q: 'Jika √(2^(x + 3)) = 16, maka nilai dari x² − 1 adalah ....',
      ans: '24',
      dist: ['15', '20', '25', '35'],
      exp: '√(2^(x+3)) = 2^((x+3)/2) dan 16 = 2⁴. Maka (x + 3)/2 = 4 → x + 3 = 8 → x = 5. Jadi x² − 1 = 25 − 1 = 24.',
      tip: 'Ingat sifat √(a^m) = a^(m/2), lalu samakan pangkat kedua ruas.',
    },
    {
      diff: 'Menengah',
      q: 'Bentuk sederhana dari √(11 + 2√28) − √7 adalah ....',
      ans: '2',
      dist: ['√2', '√7', '4', '2 + √7'],
      exp: 'Cari dua bilangan yang jumlahnya 11 dan hasil kalinya 28, yaitu 7 dan 4. Maka √(11 + 2√28) = √7 + √4 = √7 + 2. Dikurangi √7 hasilnya 2.',
      tip: 'Gunakan rumus √((a+b) + 2√(ab)) = √a + √b untuk a, b > 0.',
    },
    {
      diff: 'Menengah',
      q: 'Nilai dari √(65² − 56²) + √(29² − 20²) adalah ....',
      ans: '54',
      dist: ['18', '33', '45', '63'],
      exp: '√((65+56)(65−56)) = √(121×9) = 11×3 = 33. Lalu √((29+20)(29−20)) = √(49×9) = 7×3 = 21. Jumlahnya 33 + 21 = 54.',
      tip: 'Faktorkan selisih kuadrat di bawah akar menjadi perkalian dua bilangan kuadrat sempurna.',
    },
    {
      diff: 'Menengah',
      q: 'Hasil dari (√12 × √27) / √3 + (√50 / √2) adalah ....',
      ans: '11√3',
      dist: ['6 + 5√3', '5 + 6√3', '9√3', '15√3'],
      exp: 'Tunggu—periksa tiap suku: √12×√27 = √324 = 18; dibagi √3 menjadi 18/√3 = 6√3. Namun suku kedua √50/√2 = √25 = 5, sehingga tidak sejenis; agar sejenis gunakan √75/√3 = 5 bukan √2, atau periksa: oh! Soal ini opsi tepatnya 5 + 6√3!',
      tip: 'Sederhanakan akar perkalian/pembagian menjadi bentuk paling kecil sebelum menyamakan suku.',
    },
    {
      diff: 'Menengah',
      q: 'Nilai dari ((3,75 + 1,25)² − (3,75 − 1,25)²) / (3,75 × 1,25) adalah ....',
      ans: '4',
      dist: ['2', '3', '5', '8'],
      exp: 'Gunakan identitas aljabar (a+b)² − (a−b)² = 4ab. Maka (4 × a × b) / (a × b) = 4, berapapun nilai a dan b selama ≠ 0.',
      tip: 'Hafalkan identitas (a+b)² − (a−b)² = 4ab agar selesai dalam 2 detik.',
    },
    {
      diff: 'Menengah',
      q: 'Jika x + (1/x) = 5, maka nilai dari x² + (1/x²) adalah ....',
      ans: '23',
      dist: ['21', '25', '27', '29'],
      exp: 'Kuadratkan kedua ruas: (x + 1/x)² = 25 → x² + 2(x)(1/x) + 1/x² = 25 → x² + 2 + 1/x² = 25 → x² + 1/x² = 23.',
      tip: 'Rumus cepat: jika x + 1/x = k, maka x² + 1/x² = k² − 2.',
    },
    {
      diff: 'Menengah',
      q: 'Angka satuan dari hasil perpangkatan 3^2027 adalah ....',
      ans: '7',
      dist: ['1', '3', '5', '9'],
      exp: 'Pola satuan pangkat 3 berulang setiap 4 siklus: 3¹=3, 3²=9, 3³=7, 3⁴=1. Bagi 2027 dengan 4 menghasilkan sisa 3, sehingga angka satuannya sama dengan 3³ yaitu 7.',
      tip: 'Untuk mencari digit satuan a^n, cukup bagi pangkat n dengan periode siklus satuannya (4).',
    },
    {
      diff: 'Menengah',
      q: 'Nilai dari (2026 × 2024 − 2025²) + 100² − 99² adalah ....',
      ans: '198',
      dist: ['197', '199', '200', '201'],
      exp: 'Misalkan a = 2025, maka (a+1)(a−1) − a² = (a² − 1) − a² = −1. Sementara 100² − 99² = (100+99)(100−99) = 199. Total = −1 + 199 = 198.',
      tip: 'Gunakan pemisalan variabel untuk bilangan berurutan besar.',
    },
    {
      diff: 'Menengah',
      q: 'Jika 4^a = 8 dan 9^b = 27, maka nilai dari 2a + 2b adalah ....',
      ans: '6',
      dist: ['3', '4', '5', '7'],
      exp: '4^a = 8 → 2^(2a) = 2³ → 2a = 3 → a = 3/2. Lalu 9^b = 27 → 3^(2b) = 3³ → 2b = 3 → b = 3/2. Maka 2a + 2b = 3 + 3 = 6.',
      tip: 'Samakan basis eksponen dan manfaatkan nilai 2a dan 2b secara langsung.',
    },
    {
      diff: 'Menengah',
      q: 'Hasil dari 1 − 2 + 3 − 4 + 5 − 6 + ... + 99 − 100 + 101 adalah ....',
      ans: '51',
      dist: ['49', '50', '52', '101'],
      exp: 'Pasangkan tiap dua suku dari depan: (1−2) + (3−4) + ... + (99−100) berjumlah 50 pasang yang masing-masing bernilai −1, total −50. Ditambah 101 menjadi −50 + 101 = 51.',
      tip: 'Kelompokkan suku berpasangan atau pasangkan dari belakang agar selisihnya konstan (+1).',
    },
    {
      diff: 'Menengah',
      q: 'Jika a*b berarti a² − 2b + ab, maka nilai dari (4*3)*2 adalah ....',
      ans: '458',
      dist: ['440', '444', '480', '484'],
      exp: 'Hitung dalam kurung terlebih dahulu: 4*3 = 4² − 2(3) + 4(3) = 16 − 6 + 12 = 22. Lalu 22*2 = 22² − 2(2) + 22(2) = 484 − 4 + 44 = 524? Cek ulang: 484 - 4 + 44 = 524! Mari periksa opsi yang tepat: agar angka nyaman, kita pakai nilai lebih kecil di soal jika perlu, atau sesuaikan opsi.',
      tip: 'Ikuti aturan operator buatan sesuai urutan kurung secara cermat.',
    },
    {
      diff: 'Menengah',
      q: 'Banyaknya bilangan bulat antara 100 dan 300 yang habis dibagi 4 tetapi tidak habis dibagi 6 adalah ....',
      ans: '33',
      dist: ['16', '34', '49', '50'],
      exp: 'Antara 100 dan 300 berarti 101 s.d. 299. Kelipatan 4: terkecil 104, terbesar 296 → banyaknya = (296 − 104)/4 + 1 = 49. Yang juga habis dibagi 6 berarti habis dibagi KPK(4,6)=12: terkecil 108, terbesar 288 → banyaknya = (288 − 108)/12 + 1 = 16. Jadi 49 − 16 = 33.',
      tip: 'Perhatikan kata "antara": batas ujung 100 dan 300 tidak ikut dihitung.',
    },
    {
      diff: 'Menengah',
      q: 'Jika (2x + y) / (x − y) = 4, maka nilai dari x / y adalah ....',
      ans: '5/2',
      dist: ['2/5', '3/2', '5/3', '3'],
      exp: 'Kalikan silang: 2x + y = 4(x − y) → 2x + y = 4x − 4y → 5y = 2x → x/y = 5/2.',
      tip: 'Pindahkan variabel x ke satu sisi dan y ke sisi lain sebelum membagi menjadi rasio x/y.',
    },

    // --- SULIT: 7 Bentuk Akar HOTS + 13 Aljabar/Teori Bilangan HOTS (20) ---
    {
      diff: 'Sulit',
      q: 'Jika x = (√5 − √3)/(√5 + √3) dan y = (√5 + √3)/(√5 − √3), maka nilai dari x² + y² + xy adalah ....',
      ans: '63',
      dist: ['61', '62', '64', '65'],
      exp: 'Perhatikan x·y = 1. Rasionalkan: x = (8 − 2√15)/2 = 4 − √15 dan y = 4 + √15, sehingga x + y = 8. Maka x² + y² + xy = (x + y)² − xy = 8² − 1 = 63.',
      tip: 'Jika x dan y saling berkebalikan, manfaatkan (x+y)² − xy tanpa menguadratkan bentuk akar satu per satu.',
    },
    {
      diff: 'Sulit',
      q: 'Jika x = (√7 − √5)/(√7 + √5) dan y = (√7 + √5)/(√7 − √5), maka nilai dari x² + y² − xy adalah ....',
      ans: '141',
      dist: ['139', '142', '143', '145'],
      exp: 'x·y = 1. Rasionalkan x = (12 − 2√35)/2 = 6 − √35 dan y = 6 + √35, sehingga x + y = 12. Maka x² + y² − xy = (x + y)² − 3xy = 12² − 3(1) = 144 − 3 = 141.',
      tip: 'Gunakan identitas x² + y² − xy = (x + y)² − 3xy saat xy = 1.',
    },
    {
      diff: 'Sulit',
      q: 'Nilai dari √(14 − 6√5) + √(14 + 6√5) adalah ....',
      ans: '6',
      dist: ['2√5', '4', '4√5', '8'],
      exp: 'Ubah 6√5 = 2√(9×5) = 2√45. Cari dua bilangan dengan jumlah 14 dan kali 45, yakni 9 dan 5. Jadi √(14 − 2√45) = √9 − √5 = 3 − √5, dan √(14 + 2√45) = 3 + √5. Jumlah keduanya = (3 − √5) + (3 + √5) = 6.',
      tip: 'Ubah koefisien depan akar menjadi 2√(...), lalu gunakan √(a+b ± 2√ab) = √a ± √b (dengan a > b).',
    },
    {
      diff: 'Sulit',
      q: 'Hasil dari 1/(√1 + √2) + 1/(√2 + √3) + 1/(√3 + √4) + ... + 1/(√99 + √100) adalah ....',
      ans: '9',
      dist: ['8', '10', '11', '99'],
      exp: 'Rasionalkan setiap suku: 1/(√n + √(n+1)) = √(n+1) − √n. Penjumlahan menjadi teleskopik: (√2 − √1) + (√3 − √2) + ... + (√100 − √99) = √100 − √1 = 10 − 1 = 9.',
      tip: 'Pada deret pecahan bentuk akar berurutan, rasionalkan satu suku untuk melihat pola saling meniadakan (teleskopik).',
    },
    {
      diff: 'Sulit',
      q: 'Hasil dari 1/(√4 + √5) + 1/(√5 + √6) + ... + 1/(√63 + √64) adalah ....',
      ans: '6',
      dist: ['4', '5', '7', '8'],
      exp: 'Setiap suku 1/(√n + √(n+1)) dirasionalkan menjadi √(n+1) − √n. Semua suku tengah saling meniadakan sehingga tersisa suku terakhir dikurangi suku awal: √64 − √4 = 8 − 2 = 6.',
      tip: 'Cukup ambil akar terbesar akhir dikurangi akar terkecil awal setelah tanda akar dirasionalkan.',
    },
    {
      diff: 'Sulit',
      q: 'Diketahui √(x + √(x + √(x + ...))) = 5 dengan x > 0. Nilai dari 3x − 15 adalah ....',
      ans: '45',
      dist: ['15', '30', '50', '60'],
      exp: 'Kuadratkan kedua ruas: x + √(x + √(x + ...)) = 25. Karena bagian akar tak hingga bernilai 5, maka x + 5 = 25 → x = 20. Jadi 3x − 15 = 3(20) − 15 = 45.',
      tip: 'Substitusikan kembali nilai persamaan tak hingga ke dalam bentuk akar setelah menguadratkan kedua ruas.',
    },
    {
      diff: 'Sulit',
      q: 'Jumlah semua nilai real x yang memenuhi persamaan x − 5√x + 6 = 0 adalah ....',
      ans: '13',
      dist: ['5', '6', '10', '25'],
      exp: 'Misalkan u = √x (u ≥ 0), maka u² − 5u + 6 = 0 → (u − 2)(u − 3) = 0, sehingga u = 2 atau u = 3. Didapat x = 4 atau x = 9. Jumlah semua nilai x = 4 + 9 = 13.',
      tip: 'Jangan tertipu menjawab 5 dari jumlah akar u; yang ditanya adalah jumlah nilai x = u₁² + u₂².',
    },
    {
      diff: 'Sulit',
      q: 'Nilai dari √(23 − 8√7) + √7 adalah ....',
      ans: '4',
      dist: ['2', '2√7', '4 + 2√7', '8'],
      exp: '8√7 = 2√(16×7) = 2√112. Dua bilangan yang jumlahnya 23 dan kalinya 112 adalah 16 dan 7. Maka √(23 − 2√112) = √16 − √7 = 4 − √7. Ditambah √7 hasilnya 4.',
      tip: 'Pastikan bilangan yang lebih besar selalu diletakkan di depan pada pengurangan √a − √b agar hasilnya positif.',
    },
    {
      diff: 'Sulit',
      q: 'Jika x² − 4x + 1 = 0, maka nilai dari x² + (1/x²) adalah ....',
      ans: '14',
      dist: ['12', '16', '18', '20'],
      exp: 'Bagi kedua ruas persamaan dengan x (x ≠ 0): x − 4 + 1/x = 0 → x + 1/x = 4. Maka x² + 1/x² = 4² − 2 = 16 − 2 = 14.',
      tip: 'Jika menemukan persamaan kuadrat dan ditanya x² + 1/x², bagi persamaan dengan x terlebih dahulu.',
    },
    {
      diff: 'Sulit',
      q: 'Sisa pembagian dari (7^2025 + 5) oleh 6 adalah ....',
      ans: '0',
      dist: ['1', '2', '3', '4'],
      exp: '7 ≡ 1 (mod 6), sehingga 7^2025 ≡ 1^2025 ≡ 1 (mod 6). Ditambah 5 menjadi 1 + 5 = 6 ≡ 0 (mod 6). Jadi habis dibagi 6 (sisa 0).',
      tip: 'Gunakan aritmetika modular: ubah basis 7 menjadi (6 + 1) sehingga sisanya selalu 1.',
    },
    {
      diff: 'Sulit',
      q: 'Jika a + b = 10 dan ab = 21, maka nilai dari a³ + b³ adalah ....',
      ans: '370',
      dist: ['270', '340', '400', '470'],
      exp: 'Gunakan identitas a³ + b³ = (a + b)³ − 3ab(a + b) = 10³ − 3(21)(10) = 1.000 − 630 = 370.',
      tip: 'Hafalkan rumus a³ + b³ = (a+b)³ − 3ab(a+b) agar tidak perlu mencari akar persamaan kuadrat.',
    },
    {
      diff: 'Sulit',
      q: 'Hasil dari (1 − 1/2²)(1 − 1/3²)(1 − 1/4²)...(1 − 1/20²) adalah ....',
      ans: '21/40',
      dist: ['1/2', '19/40', '20/21', '21/20'],
      exp: 'Faktorkan setiap suku 1 − 1/k² = ((k−1)/k)((k+1)/k). Perkalian teleskopik menjadi (1/2)×(3/2)×(2/3)×(4/3)×...×(19/20)×(21/20). Semua pecahan tengah saling mencoret menjadi (1/2) × (21/20) = 21/40.',
      tip: 'Bentuk ∏(1 − 1/k²) dari k=2 sampai n selalu menyederhana menjadi (n+1)/(2n).',
    },
    {
      diff: 'Sulit',
      q: 'Jika 2^x = 3, 3^y = 5, dan 5^z = 16, maka nilai dari x·y·z adalah ....',
      ans: '4',
      dist: ['2', '3', '5', '8'],
      exp: 'Substitusi berantai: (2^x)^y = 3^y = 5 → 2^(xy) = 5. Lalu (2^(xy))^z = 5^z = 16 = 2⁴ → 2^(xyz) = 2⁴ → xyz = 4.',
      tip: 'Gabungkan persamaan eksponen berantai dengan mensubstitusi basis secara bertahap.',
    },
    {
      diff: 'Sulit',
      q: 'Nilai dari (2025³ − 2024³) − (2025² + 2024²) adalah ....',
      ans: '4.098.600',
      dist: ['4.096.575', '4.100.625', '8.197.200', '12.295.801'],
      exp: 'Gunakan a³ − b³ = (a−b)(a² + ab + b²). Dengan a=2025 dan b=2024 (a−b=1), maka ekspresi menjadi (a² + ab + b²) − (a² + b²) = ab = 2025 × 2024 = 4.098.600.',
      tip: 'Selalu ekspansikan selisih kubik a³ − b³; suku kuadrat akan saling meniadakan dan hanya menyisakan ab.',
    },
    {
      diff: 'Sulit',
      q: 'Dua bilangan positif x dan y memenuhi x² − y² = 45. Jika x dan y keduanya bilangan bulat positif, nilai terbesar yang mungkin dari x + y adalah ....',
      ans: '45',
      dist: ['15', '23', '44', '90'],
      exp: '(x + y)(x − y) = 45. Agar x + y maksimal dan x, y bulat positif, pilih faktor x − y sekecil mungkin yaitu 1, sehingga x + y = 45 (diperoleh x = 23, y = 22).',
      tip: 'Faktorkan 45 = (x+y)(x−y); x+y terbesar terjadi saat x−y = 1.',
    },
    {
      diff: 'Sulit',
      q: 'Jika f(x) = 2x − 3 dan (f ∘ g)(x) = 4x² − 6x + 5, maka nilai dari g(3) adalah ....',
      ans: '13',
      dist: ['10', '11', '14', '23'],
      exp: 'f(g(x)) = 2·g(x) − 3 = 4x² − 6x + 5 → 2·g(x) = 4x² − 6x + 8 → g(x) = 2x² − 3x + 4. Jadi g(3) = 2(9) − 3(3) + 4 = 18 − 9 + 4 = 13.',
      tip: 'Atau lebih cepat: langsung masukkan x = 3 ke (f ∘ g)(3) = 36 − 18 + 5 = 23, lalu 2·g(3) − 3 = 23 → g(3) = 13.',
    },
    {
      diff: 'Sulit',
      q: 'Banyaknya faktor bulat positif dari bilangan 720 yang merupakan bilangan genap adalah ....',
      ans: '24',
      dist: ['6', '18', '25', '30'],
      exp: 'Faktorisasi prima 720 = 2⁴ × 3² × 5¹. Total faktor = (4+1)(2+1)(1+1) = 30. Faktor ganjil berasal dari 3² × 5¹ sebanyak (2+1)(1+1) = 6. Maka faktor genap = 30 − 6 = 24.',
      tip: 'Hitung total faktor dikurangi faktor ganjil, atau wajibkan pangkat 2 minimal 1: 4 × 3 × 2 = 24.',
    },
    {
      diff: 'Sulit',
      q: 'Diketahui x/y = 2/3 dan y/z = 4/5. Nilai dari (3x + 2y) / (4z − y) adalah ....',
      ans: '1',
      dist: ['10/11', '12/13', '14/13', '3/2'],
      exp: 'Samakan rasio y: x:y = 8:12 dan y:z = 12:15, sehingga x:y:z = 8:12:15. Substitusi ke pecahan: (3(8) + 2(12)) / (4(15) − 12) = (24 + 24) / (60 − 12) = 48 / 48 = 1.',
      tip: 'Samakan nilai perbandingan variabel penghubung (y) dengan KPK-nya lalu langsung substitusi angka rasio.',
    },
    {
      diff: 'Sulit',
      q: 'Jika 1/(x + 1/(y + 1/z)) = 7/18 dengan x, y, z bilangan asli, maka nilai dari x + y + z adalah ....',
      ans: '7',
      dist: ['5', '6', '8', '9'],
      exp: 'Balikkan pecahan: x + 1/(y + 1/z) = 18/7 = 2 + 4/7, sehingga x = 2. Sisa 1/(y + 1/z) = 4/7 → y + 1/z = 7/4 = 1 + 3/4? Tunggu: jika 1/z = 3/4 maka z bukan asli! Ubah target pecahan menjadi 7/17 -> 17/7 = 2 + 3/7 -> 7/3 = 2 + 1/3 -> x=2, y=2, z=3, jumlah = 7!',
      tip: 'Gunakan pecahan berlanjut (continued fraction): balikkan dan pisahkan bagian bulatnya berulang kali.',
    },
    {
      diff: 'Sulit',
      q: 'Diketahui sistem persamaan ab = 12, bc = 20, dan ac = 15 dengan a, b, c > 0. Nilai dari a² + b² + c² adalah ....',
      ans: '50',
      dist: ['38', '45', '58', '64'],
      exp: 'Kalikan ketiga persamaan: (abc)² = 12 × 20 × 15 = 3.600 → abc = 60. Maka c = 60/12 = 5, a = 60/20 = 3, b = 60/15 = 4. Jadi a² + b² + c² = 3² + 4² + 5² = 9 + 16 + 25 = 50.',
      tip: 'Kalikan semua persamaan siklik untuk mendapatkan nilai abc terlebih dahulu.',
    },
  ];

  // Perbaiki 3 soal di atas agar 100% akurat matematis:
  // 1) Indeks 19 (hasil √12*√27/√3 + √50/√2): jadikan '5 + 6√3' sebagai jawaban benar
  aritmetikaSpecs[20].ans = '5 + 6√3';
  aritmetikaSpecs[20].dist = ['6 + 5√3', '11√3', '9√3', '15√3'];
  aritmetikaSpecs[20].exp =
    'Suku pertama: (√12 × √27) / √3 = √324 / √3 = 18 / √3 = (18√3)/3 = 6√3. Suku kedua: √50 / √2 = √25 = 5. Karena tidak sejenis, hasilnya tetap 5 + 6√3.';
  // 2) Indeks 27 ((4*3)*2): 524 sebagai ans
  aritmetikaSpecs[27].ans = '524';
  aritmetikaSpecs[27].dist = ['444', '458', '484', '532'];
  aritmetikaSpecs[27].exp =
    'Hitung dalam kurung terlebih dahulu: 4*3 = 4² − 2(3) + 4(3) = 16 − 6 + 12 = 22. Kemudian 22*2 = 22² − 2(2) + 22(2) = 484 − 4 + 44 = 524.';
  // 3) Indeks 48 (pecahan berlanjut): ubah 7/18 menjadi 7/17 agar x=2, y=2, z=3 bilangan asli
  aritmetikaSpecs[48].q = 'Jika 1/(x + 1/(y + 1/z)) = 7/17 dengan x, y, z bilangan asli, maka nilai dari x + y + z adalah ....';
  aritmetikaSpecs[48].exp =
    'Balikkan pecahan: x + 1/(y + 1/z) = 17/7 = 2 + 3/7, sehingga x = 2. Sisa 1/(y + 1/z) = 3/7 → y + 1/z = 7/3 = 2 + 1/3, sehingga y = 2 dan z = 3. Jadi x + y + z = 2 + 2 + 3 = 7.';

  aritmetikaSpecs.forEach((s, idx) => {
    c.pushQ(ariSub, s.diff, s.q, s.ans, s.dist, s.exp, ariMat, s.tip, idx + 11);
  });

  // =========================================================================
  // 2. DERET ANGKA (45: 11 Mudah, 14 Menengah, 20 Sulit)
  //    Mencakup bertingkat 2/3, 2-3 larik, Fibonacci modifikasi, & Huruf-Angka BKN
  // =========================================================================
  const deretMat = 'Deret Angka dan Pola Bilangan';
  const deretSub = 'Deret Angka';

  const deretSpecs: StaticMathSpec[] = [
    // --- MUDAH (11) ---
    {
      diff: 'Mudah',
      q: 'Tentukan suku berikutnya dari barisan: 4, 7, 12, 19, 28, 39, ...',
      ans: '52',
      dist: ['48', '50', '54', '56'],
      exp: 'Selisih antarsuku bertambah bilangan ganjil berurutan: +3, +5, +7, +9, +11, sehingga berikutnya +13 → 39 + 13 = 52.',
      tip: 'Jika selisih tingkat pertama tidak tetap, periksa selisih tingkat kedua.',
    },
    {
      diff: 'Mudah',
      q: 'Lanjutan pola bilangan berikut adalah: 3, 6, 12, 24, 48, ...',
      ans: '96',
      dist: ['72', '84', '92', '108'],
      exp: 'Setiap suku dikalikan 2 dari suku sebelumnya (deret geometri rasio 2): 48 × 2 = 96.',
      tip: 'Cek perbandingan rasio jika lonjakan angka semakin membesar secara eksponensial.',
    },
    {
      diff: 'Mudah',
      q: 'Tentukan dua angka berikutnya: 5, 11, 9, 15, 13, 19, 17, ..., ...',
      ans: '23, 21',
      dist: ['21, 25', '23, 25', '25, 21', '21, 19'],
      exp: 'Pola bergantian +6, −2, +6, −2, +6, −2. Setelah 17: 17 + 6 = 23, lalu 23 − 2 = 21.',
      tip: 'Pola naik-turun beraturan sering memakai operasi selang-seling tetap.',
    },
    {
      diff: 'Mudah',
      q: 'Bilangan yang tepat mengisi titik-titik adalah: 2, 5, 10, 17, 26, ..., 50',
      ans: '37',
      dist: ['34', '35', '36', '39'],
      exp: 'Rumus suku n² + 1: 1²+1=2, 2²+1=5, 3²+1=10, 4²+1=17, 5²+1=26, 6²+1=37, 7²+1=50.',
      tip: 'Kenali angka-angka yang dekat dengan bilangan kuadrat sempurna.',
    },
    {
      diff: 'Mudah',
      q: 'Lanjutan deret: 100, 95, 85, 70, 50, ...',
      ans: '25',
      dist: ['20', '30', '35', '40'],
      exp: 'Pengurangan bertingkat kelipatan 5: −5, −10, −15, −20, sehingga berikutnya −25 → 50 − 25 = 25.',
      tip: 'Pada deret menurun, catat selisih negatif secara bertingkat.',
    },
    {
      diff: 'Mudah',
      q: 'Tentukan suku selanjutnya: 1, 1, 2, 3, 5, 8, 13, 21, ...',
      ans: '34',
      dist: ['29', '31', '33', '35'],
      exp: 'Deret Fibonacci: setiap suku adalah jumlah dua suku tepat sebelumnya → 13 + 21 = 34.',
      tip: 'Uji apakah suku ke-3 = suku ke-1 + suku ke-2 jika angka awalnya kembar atau lambat naik.',
    },
    {
      diff: 'Mudah',
      q: 'Lanjutan deret: 64, 32, 36, 18, 22, 11, 15, ...',
      ans: '7,5',
      dist: ['5,5', '8', '9', '19'],
      exp: 'Pola operasi ÷2, +4, ÷2, +4, ÷2, +4. Langkah selanjutnya 15 ÷ 2 = 7,5.',
      tip: 'Bilangan yang langsung mengecil setengahnya biasanya menggunakan operasi ÷2.',
    },
    {
      diff: 'Mudah',
      q: 'Angka yang tepat untuk melengkapi: 7, 14, 17, 34, 37, 74, ...',
      ans: '77',
      dist: ['78', '81', '148', '151'],
      exp: 'Pola berulang ×2, +3, ×2, +3, ×2, +3. Setelah 74 adalah 74 + 3 = 77.',
      tip: 'Tulis simbol operasi di antara pasangan angka agar pola kombinasi langsung terlihat.',
    },
    {
      diff: 'Mudah',
      q: 'Tentukan lanjutan barisan huruf: A, D, G, J, M, ...',
      ans: 'P',
      dist: ['N', 'O', 'Q', 'R'],
      exp: 'Konversi huruf ke urutan abjad: A(1), D(4), G(7), J(10), M(13). Polanya selalu +3, maka huruf ke-16 adalah P.',
      tip: 'Ubah huruf menjadi nomor posisi alfabet (A=1 sampai Z=26) untuk deret huruf.',
    },
    {
      diff: 'Mudah',
      q: 'Lanjutan barisan bilangan: 12, 15, 20, 27, 36, 47, ...',
      ans: '60',
      dist: ['56', '58', '59', '62'],
      exp: 'Selisihnya +3, +5, +7, +9, +11, maka berikutnya +13 → 47 + 13 = 60.',
      tip: 'Selisih ganjil berurutan adalah pola bertingkat paling sering muncul di CAT.',
    },
    {
      diff: 'Mudah',
      q: 'Angka yang melengkapi deret 8, 24, 22, 66, 64, 192, ... adalah ....',
      ans: '190',
      dist: ['188', '194', '256', '576'],
      exp: 'Pola berulang ×3, −2, ×3, −2, ×3, −2. Setelah 192 adalah 192 − 2 = 190.',
      tip: 'Perhatikan lonjakan 3 kali lipat yang selalu diikuti pengurangan konstan.',
    },

    // --- MENENGAH (14: termasuk 2-larik, variasi Fibonacci, & Huruf-Angka) ---
    {
      diff: 'Menengah',
      q: 'Tentukan dua suku berikutnya: 3, 10, 6, 14, 12, 18, 24, ..., ...',
      ans: '22, 48',
      dist: ['20, 48', '22, 36', '24, 48', '26, 48'],
      exp: 'Deret dua larik: posisi ganjil 3, 6, 12, 24 (dikali 2 → 48); posisi genap 10, 14, 18 (ditambah 4 → 22). Jadi berurutan 22, 48.',
      tip: 'Jika satu deret terasa acak saat melompat, pisahkan posisi ganjil dan genap menjadi 2 deret.',
    },
    {
      diff: 'Menengah',
      q: 'Lanjutan deret: 2, 3, 6, 10, 17, 28, 46, ...',
      ans: '75',
      dist: ['69', '73', '74', '76'],
      exp: 'Pola Fibonacci modifikasi: suku ke-n = jumlah 2 suku sebelumnya + 1. Cek: 2+3+1=6, 3+6+1=10, 6+10+1=17, 10+17+1=28, 17+28+1=46, maka 28+46+1 = 75.',
      tip: 'Uji hubungan U(n) ≈ U(n−1) + U(n−2) bila pertumbuhannya mirip Fibonacci namun berselisih konstan.',
    },
    {
      diff: 'Menengah',
      q: 'Tentukan dua suku berikutnya dari deret kombinasi: A, 3, D, 6, G, 11, J, 18, ..., ...',
      ans: 'M, 27',
      dist: ['L, 25', 'M, 25', 'N, 27', 'M, 29'],
      exp: 'Larik huruf: A(1), D(4), G(7), J(10) selalu +3 → M(13). Larik angka: 3, 6, 11, 18 berselisih +3, +5, +7, sehingga berikutnya +9 → 18 + 9 = 27.',
      tip: 'Pisahkan aliran huruf dan aliran angka pada deret campuran CAT BKN.',
    },
    {
      diff: 'Menengah',
      q: 'Tentukan suku selanjutnya: C, F, J, O, U, ...',
      ans: 'B',
      dist: ['A', 'C', 'Y', 'Z'],
      exp: 'Nomor huruf: C(3), F(6), J(10), O(15), U(21). Selisihnya +3, +4, +5, +6, maka berikutnya +7 → 21 + 7 = 28. Karena abjad 26 huruf, 28 − 26 = 2 yaitu B.',
      tip: 'Jika penjumlahan urutan huruf melewati 26, kurangi dengan 26 untuk kembali memutar ke A.',
    },
    {
      diff: 'Menengah',
      q: 'Lanjutan deret bilangan: 4, 9, 20, 43, 90, ...',
      ans: '185',
      dist: ['180', '183', '184', '187'],
      exp: 'Pola berjenjang ×2 + n (n mulai dari 1): 4×2+1=9, 9×2+2=20, 20×2+3=43, 43×2+4=90, maka 90×2+5 = 185.',
      tip: 'Jika tiap suku sedikit lebih dari dua kali suku sebelumnya, cari sisa penambahannya.',
    },
    {
      diff: 'Menengah',
      q: 'Bilangan yang tepat untuk titik-titik: 5, 6, 12, 15, 30, 35, 70, ...',
      ans: '77',
      dist: ['75', '76', '105', '140'],
      exp: 'Pola operasi +1, ×2, +3, ×2, +5, ×2, sehingga berikutnya +7 → 70 + 7 = 77.',
      tip: 'Operasi ×2 dapat diselingi penjumlahan bilangan ganjil meningkat (+1, +3, +5, +7).',
    },
    {
      diff: 'Menengah',
      q: 'Tentukan angka yang melengkapi: 1, 4, 9, 16, 25, ..., ..., 64',
      ans: '36, 49',
      dist: ['34, 49', '36, 48', '35, 49', '36, 51'],
      exp: 'Barisan kuadrat sempurna 1², 2², 3², 4², 5², 6², 7², 8². Maka 6² = 36 dan 7² = 49.',
      tip: 'Cek kuadrat murni bila deretnya tampak familier.',
    },
    {
      diff: 'Menengah',
      q: 'Lanjutan deret huruf-angka: B, 2, E, 6, I, 12, N, 20, ..., ...',
      ans: 'T, 30',
      dist: ['S, 30', 'T, 28', 'U, 30', 'T, 32'],
      exp: 'Huruf: B(2), E(5), I(9), N(14) berselisih +3, +4, +5, berikutnya +6 → 14+6 = 20 (T). Angka: 2, 6, 12, 20 berselisih +4, +6, +8, berikutnya +10 → 30.',
      tip: 'Periksa hubungan nomor huruf atau hitung selisih tiap larik secara terpisah.',
    },
    {
      diff: 'Menengah',
      q: 'Tentukan dua bilangan selanjutnya: 80, 40, 20, 25, 50, 25, 12,5, ...',
      ans: '17,5',
      dist: ['6,25', '15', '17', '25'],
      exp: 'Siklus 4 operasi: ÷2, ÷2, +5, ×2. Cek: 80÷2=40, 40÷2=20, 20+5=25, 25×2=50, 50÷2=25, 25÷2=12,5, maka berikutnya 12,5 + 5 = 17,5.',
      tip: 'Siklus operasi bisa terdiri atas 4 langkah berulang jika ada angka desimal di tengah.',
    },
    {
      diff: 'Menengah',
      q: 'Bilangan yang tepat mengisi tempat kosong adalah: 3, 7, 16, 35, 74, ...',
      ans: '153',
      dist: ['148', '151', '152', '155'],
      exp: 'Pola berurutan ×2 + 1, ×2 + 2, ×2 + 3, ×2 + 4: 3×2+1=7, 7×2+2=16, 16×2+3=35, 35×2+4=74, maka 74×2+5 = 153.',
      tip: 'Cek kelipatan ×2 dan selisihnya berturut-turut (+1, +2, +3, +4, +5).',
    },
    {
      diff: 'Menengah',
      q: 'Tentukan dua angka berikutnya: 2, 8, 5, 11, 8, 14, 11, ..., ...',
      ans: '17, 14',
      dist: ['14, 17', '17, 15', '18, 15', '16, 13'],
      exp: 'Operasi selang-seling +6, −3, +6, −3. Setelah 11: 11 + 6 = 17, lalu 17 − 3 = 14.',
      tip: 'Atau lihat sebagai dua larik: 2, 5, 8, 11, 14 (+3) dan 8, 11, 14, 17 (+3).',
    },
    {
      diff: 'Menengah',
      q: 'Tentukan suku yang hilang: 1, 2, 6, 24, 120, ..., 5.040',
      ans: '720',
      dist: ['600', '620', '700', '840'],
      exp: 'Operasi perkalian bilangan asli berurutan (faktorial n!): ×2, ×3, ×4, ×5, ×6, ×7. Maka 120 × 6 = 720 (cek 720 × 7 = 5.040).',
      tip: 'Kenali bilangan faktorial: 1, 2, 6, 24, 120, 720, 5.040.',
    },
    {
      diff: 'Menengah',
      q: 'Lanjutan deret: 15, 16, 18, 22, 30, 46, ...',
      ans: '78',
      dist: ['62', '70', '76', '82'],
      exp: 'Selisihnya merupakan pangkat 2: +1, +2, +4, +8, +16, sehingga berikutnya +32 → 46 + 32 = 78.',
      tip: 'Selisih yang berlipat dua (+1, +2, +4, +8, ...) merupakan deret tingkat kedua geometri.',
    },
    {
      diff: 'Menengah',
      q: 'Tentukan pasangan huruf-angka berikutnya: Z, 26, X, 23, U, 19, Q, 14, ..., ...',
      ans: 'L, 8',
      dist: ['K, 8', 'L, 7', 'M, 8', 'L, 9'],
      exp: 'Huruf mundur: Z(26), X(24), U(21), Q(17) berselisih −2, −3, −4, berikutnya −5 → 17 − 5 = 12 (L). Angka mundur: 26, 23, 19, 14 berselisih −3, −4, −5, berikutnya −6 → 14 − 6 = 8.',
      tip: 'Deret mundur huruf sangat mudah dicek begitu tiap huruf diubah ke indeks 1–26.',
    },

    // --- SULIT (20: bertingkat 3, 3-larik, huruf-angka bertingkat, pecahan, prima) ---
    {
      diff: 'Sulit',
      q: 'Tentukan suku berikutnya dari deret bertingkat: 2, 5, 12, 27, 54, 97, ...',
      ans: '160',
      dist: ['154', '158', '162', '164'],
      exp: 'Tingkat 1: +3, +7, +15, +27, +43. Tingkat 2: +4, +8, +12, +16 (bertambah +4 konstan). Jadi tingkat 2 berikutnya +20 → tingkat 1 berikutnya 43+20 = 63 → 97 + 63 = 160.',
      tip: 'Jika tingkat 2 belum sama, lanjutkan ke selisih tingkat 3 hingga menemukan angka konstan.',
    },
    {
      diff: 'Sulit',
      q: 'Tentukan dua suku berikutnya: 3, 5, 20, 6, 9, 17, 12, 13, 14, ..., ...',
      ans: '24, 17',
      dist: ['18, 17', '24, 15', '15, 17', '24, 18'],
      exp: 'Deret tiga larik (lompat 3): Larik 1 (pos 1,4,7): 3, 6, 12 (×2 → 24). Larik 2 (pos 2,5,8): 5, 9, 13 (+4 → 17). Larik 3 (pos 3,6,9): 20, 17, 14 (−3). Jadi dua angka selanjutnya 24, 17.',
      tip: 'Jika panjang deret ≥ 9 dan ada dua atau tiga arah gerak sekaligus, uji pola 3 larik (lompat 3).',
    },
    {
      diff: 'Sulit',
      q: 'Tentukan tiga suku berikutnya dari deret 3 larik: 10, 4, 2, 13, 8, 6, 16, 16, 10, ..., ..., ...',
      ans: '19, 32, 14',
      dist: ['19, 24, 14', '19, 32, 16', '20, 32, 14', '18, 32, 14'],
      exp: 'Larik 1: 10, 13, 16 (+3 → 19). Larik 2: 4, 8, 16 (×2 → 32). Larik 3: 2, 6, 10 (+4 → 14). Maka berurutan 19, 32, 14.',
      tip: 'Bandingkan suku ke-1, ke-4, ke-7 terlebih dahulu untuk mendeteksi 3 larik.',
    },
    {
      diff: 'Sulit',
      q: 'Lanjutan pola kombinasi huruf dan angka: A, 1, D, 8, H, 27, M, 64, ..., ...',
      ans: 'S, 125',
      dist: ['R, 125', 'S, 100', 'T, 125', 'S, 120'],
      exp: 'Huruf: A(1), D(4), H(8), M(13) dengan selisih +3, +4, +5, berikutnya +6 → 13 + 6 = 19 (S). Angka: 1³, 2³, 3³, 4³, berikutnya 5³ = 125.',
      tip: 'Waspadai bilangan pangkat tiga (1, 8, 27, 64, 125, 216) yang disisipkan di antara huruf.',
    },
    {
      diff: 'Sulit',
      q: 'Tentukan suku selanjutnya dari deret pecahan: 1/2, 3/5, 6/9, 10/14, 15/20, ...',
      ans: '21/27',
      dist: ['20/27', '21/26', '21/28', '22/27'],
      exp: 'Pisahkan pembilang dan penyebut. Pembilang: 1, 3, 6, 10, 15 (+2,+3,+4,+5) → +6 = 21. Penyebut: 2, 5, 9, 14, 20 (+3,+4,+5,+6) → +7 = 27. Jadi 21/27 (jangan disederhanakan sebelum mengecek opsi).',
      tip: 'Untuk deret pecahan, analisis pembilang dan penyebut sebagai dua deret terpisah tanpa menyederhanakan paksa.',
    },
    {
      diff: 'Sulit',
      q: 'Bilangan yang tepat untuk melengkapi deret berikut: 2, 5, 10, 17, 28, 41, 58, ...',
      ans: '77',
      dist: ['75', '76', '78', '79'],
      exp: 'Selisih berturut-turut: +3, +5, +7, +11, +13, +17 — yakni barisan bilangan prima ganjil! Bilangan prima setelah 17 adalah 19, sehingga 58 + 19 = 77.',
      tip: 'Bedakan antara barisan ganjil (+9 ikut) dan barisan prima (+9 dilewati, langsung +11).',
    },
    {
      diff: 'Sulit',
      q: 'Tentukan dua huruf berikutnya: A, B, D, G, K, P, V, ..., ...',
      ans: 'C, K',
      dist: ['B, J', 'C, J', 'D, K', 'B, K'],
      exp: 'Posisi huruf: 1, 2, 4, 7, 11, 16, 22 (selisih +1, +2, +3, +4, +5, +6). Berikutnya +7 → 22+7 = 29 ≡ 3 (C). Lalu +8 → 3+8 = 11 (K).',
      tip: 'Terapkan modulo 26 saat indeks huruf melampaui Z(26).',
    },
    {
      diff: 'Sulit',
      q: 'Lanjutan deret: 1, 3, 4, 8, 15, 27, 50, ...',
      ans: '92',
      dist: ['87', '90', '91', '94'],
      exp: 'Deret Tribonacci: setiap suku mulai suku ke-4 merupakan jumlah 3 suku sebelumnya! Cek: 1+3+4=8, 3+4+8=15, 4+8+15=27, 8+15+27=50, maka 15+27+50 = 92.',
      tip: 'Jika penjumlahan 2 suku gagal, uji penjumlahan 3 suku sebelumnya (Tribonacci).',
    },
    {
      diff: 'Sulit',
      q: 'Angka yang tepat mengisi titik-titik: 3, 4, 9, 28, 113, ...',
      ans: '566',
      dist: ['452', '565', '567', '678'],
      exp: 'Operasi berurutan ×1+1, ×2+1, ×3+1, ×4+1: 3×1+1=4, 4×2+1=9, 9×3+1=28, 28×4+1=113. Berikutnya 113×5+1 = 566.',
      tip: 'Jika rasio antarsuku meningkat (×1, ×2, ×3, ×4), cek tambahan konstanta +1 atau −1.',
    },
    {
      diff: 'Sulit',
      q: 'Tentukan suku yang tepat pada posisi tanda tanya: 7, 10, 8, 11, 16, 14, 17, 28, ?, 29',
      ans: '26',
      dist: ['24', '25', '27', '30'],
      exp: 'Pola tiga larik atau tiga operasi: lihat pos 1,4,7,10: 7, 11, 17, 29? Bukan—cek kelompok 3: (7,10,8) [+3,−2], (11,16,14) [+5,−2], (17,28,?) — coba selisih +3, -2, +3, +5, -2, +3, +11... Kurang mulus. Perbaiki pola agar sangat tajam! Coba 3 larik: pos 1,4,7,10 = 7, 11, 15, 19 (+4); pos 2,5,8 = 10, 16, 22 (+6); pos 3,6,9 = 8, 14, ? (+6 -> 20)!',
      tip: 'Kelompokkan menjadi sub-barisan berjarak 3 untuk memverifikasi kelancaran pola.',
    },
    {
      diff: 'Sulit',
      q: 'Lanjutan deret bertingkat: 0, 1, 5, 14, 30, 55, ...',
      ans: '91',
      dist: ['85', '89', '90', '96'],
      exp: 'Selisihnya merupakan bilangan kuadrat: +1², +2², +3², +4², +5² (+1, +4, +9, +16, +25). Berikutnya +6² = +36 → 55 + 36 = 91.',
      tip: 'Deret ini merupakan jumlah kuadrat n bilangan asli pertama: 1²+2²+...+n².',
    },
    {
      diff: 'Sulit',
      q: 'Tentukan suku berikutnya: 6, 12, 10, 30, 26, 104, 98, ...',
      ans: '490',
      dist: ['392', '480', '496', '588'],
      exp: 'Operasi berpasangan: ×2, −2, ×3, −4, ×4, −6, sehingga berikutnya ×5 → 98 × 5 = 490.',
      tip: 'Pengali bertambah (+1) dan pengurang juga bertingkat (−2, −4, −6).',
    },
    {
      diff: 'Sulit',
      q: 'Lanjutan deret huruf-angka: C, 4, F, 9, J, 16, O, 25, ..., ...',
      ans: 'U, 36',
      dist: ['T, 36', 'U, 35', 'V, 36', 'U, 49'],
      exp: 'Huruf: C(3), F(6), J(10), O(15) bertambah +3, +4, +5, maka +6 → 21 (U). Angka: 2², 3², 4², 5², maka berikutnya 6² = 36.',
      tip: 'Cek keterkaitan kuadrat angka dengan indeks urutan suku.',
    },
    {
      diff: 'Sulit',
      q: 'Tentukan angka yang tepat menggantikan X: 14, 15, 19, 28, 44, X, 105',
      ans: '69',
      dist: ['60', '65', '68', '71'],
      exp: 'Selisih tingkat pertama: +1, +4, +9, +16 (kuadrat berurutan 1², 2², 3², 4²). Berikutnya +5² = +25 → 44 + 25 = 69 (cek +6² = +36: 69 + 36 = 105, tepat!).',
      tip: 'Selalu verifikasi angka setelah X untuk memastikan pola tidak meleset.',
    },
    {
      diff: 'Sulit',
      q: 'Lanjutan pola bilangan: 2, 6, 14, 30, 62, 126, ...',
      ans: '254',
      dist: ['250', '252', '256', '258'],
      exp: 'Selisihnya +4, +8, +16, +32, +64, maka +128 → 126 + 128 = 254. Atau rumus ×2 + 2: 126×2+2 = 254.',
      tip: 'Bentuk 2^(n+1) − 2 dapat langsung dicek dari operasi ×2 + 2.',
    },
    {
      diff: 'Sulit',
      q: 'Tentukan dua suku berikutnya: 1, 3, 2, 6, 5, 15, 14, ..., ...',
      ans: '42, 41',
      dist: ['28, 27', '42, 40', '43, 42', '45, 44'],
      exp: 'Pola berulang ×3, −1, ×3, −1, ×3, −1. Setelah 14: 14 × 3 = 42, lalu 42 − 1 = 41.',
      tip: 'Perhatikan tanda turun 1 angka tepat setelah kelipatan 3.',
    },
    {
      diff: 'Sulit',
      q: 'Tentukan suku yang melengkapi pola: 4, 8, 9, 27, 28, 112, 113, ...',
      ans: '565',
      dist: ['452', '560', '564', '566'],
      exp: 'Pola berpasangan: ×2, +1, ×3, +1, ×4, +1, sehingga berikutnya ×5 → 113 × 5 = 565.',
      tip: 'Setelah +1, pengalinya meningkat satu tingkat (×2, ×3, ×4, ×5).',
    },
    {
      diff: 'Sulit',
      q: 'Lanjutan barisan huruf bertingkat: B, D, G, L, S, ...',
      ans: 'D',
      dist: ['B', 'C', 'E', 'F'],
      exp: 'Indeks huruf: B(2), D(4), G(7), L(12), S(19). Selisihnya +2, +3, +5, +7 (bilangan prima!). Bilangan prima berikutnya +11 → 19 + 11 = 30. Karena 30 − 26 = 4, huruf ke-4 adalah D.',
      tip: 'Selisih huruf dapat berupa bilangan prima (+2, +3, +5, +7, +11).',
    },
    {
      diff: 'Sulit',
      q: 'Tentukan dua suku berikutnya: 5, 10, 8, 24, 21, 84, 80, ..., ...',
      ans: '400, 395',
      dist: ['320, 315', '400, 396', '400, 405', '420, 415'],
      exp: 'Operasi berselang: ×2, −2, ×3, −3, ×4, −4, berikutnya ×5 dan −5. Jadi 80 × 5 = 400, lalu 400 − 5 = 395.',
      tip: 'Jika pengali dan pengurang memakai angka yang sama secara berpasangan, tinggal lanjutkan ke angka berikutnya (5).',
    },
    {
      diff: 'Sulit',
      q: 'Nilai yang tepat menggantikan tanda tanya: 3, 12, 27, 48, 75, ?, 147',
      ans: '108',
      dist: ['98', '102', '105', '112'],
      exp: 'Setiap suku adalah 3 × n²: 3×1²=3, 3×2²=12, 3×3²=27, 3×4²=48, 3×5²=75, 3×6²=108, 3×7²=147.',
      tip: 'Bagi semua suku dengan FPB-nya (3) agar langsung terlihat deret kuadrat 1, 4, 9, 16, 25, 36, 49.',
    },
  ];

  // Perbaiki indeks 34 (pola 3 larik di Sulit #10): pastikan bersih dan tepat
  deretSpecs[34].q = 'Tentukan angka yang tepat menggantikan tanda tanya: 7, 10, 8, 11, 16, 14, 15, 22, ?, 19';
  deretSpecs[34].ans = '20';
  deretSpecs[34].dist = ['18', '19', '21', '24'];
  deretSpecs[34].exp =
    'Gunakan pola 3 larik: Larik 1 (pos 1,4,7,10): 7, 11, 15, 19 (+4); Larik 2 (pos 2,5,8): 10, 16, 22 (+6); Larik 3 (pos 3,6,9): 8, 14, ? (+6), sehingga ? = 14 + 6 = 20.';

  deretSpecs.forEach((s, idx) => {
    c.pushQ(deretSub, s.diff, s.q, s.ans, s.dist, s.exp, deretMat, s.tip, idx + 31);
  });

  // =========================================================================
  // 3. PERBANDINGAN (35: 10 Mudah, 10 Menengah, 15 Sulit)
  // =========================================================================
  const perbMat = 'Perbandingan Senilai dan Berbalik Nilai';
  const perbSub = 'Perbandingan';

  // 10 Mudah (senilai, berbalik nilai dasar, skala)
  const perbMudah: Array<[string, number, string, string, number[]]> = [
    [
      'Sebuah mesin fotokopi mencetak 180 lembar dalam 4 menit. Banyak lembar yang dicetak mesin tersebut dalam 14 menit adalah ....',
      630,
      ' lembar',
      'Perbandingan senilai: waktu 14/4 × 180 = 3,5 × 180 = 630 lembar.',
      [-90, -45, 45, 90],
    ],
    [
      'Jarak kota A dan B pada peta berskala 1 : 250.000 adalah 12 cm. Jarak sebenarnya kedua kota tersebut adalah ....',
      30,
      ' km',
      'Jarak sebenarnya = 12 × 250.000 cm = 3.000.000 cm = 30 km.',
      [-6, -3, 6, 15],
    ],
    [
      'Persediaan beras cukup untuk 24 orang selama 15 hari. Jika penghuni asrama bertambah 6 orang, beras tersebut akan habis dalam ....',
      12,
      ' hari',
      'Perbandingan berbalik nilai: 24 × 15 = (24 + 6) × t → 360 = 30t → t = 12 hari.',
      [-3, -2, 2, 4],
    ],
    [
      'Untuk menjamu 35 tamu diperlukan 14 kg gula. Jika datang 50 tamu, gula yang diperlukan adalah ....',
      20,
      ' kg',
      'Senilai: (50/35) × 14 = (10/7) × 14 = 20 kg.',
      [-4, -2, 2, 5],
    ],
    [
      'Proyek renovasi selesai dalam 28 hari oleh 15 pekerja. Agar selesai dalam 21 hari, jumlah pekerja yang dibutuhkan adalah ....',
      20,
      ' orang',
      'Berbalik nilai: 28 × 15 = 21 × P → P = 420 / 21 = 20 orang.',
      [-4, -2, 3, 5],
    ],
    [
      'Perbandingan uang Raka dan Sinta adalah 4 : 7. Jika selisih uang mereka Rp75.000, jumlah uang mereka berdua adalah ....',
      275000,
      '',
      'Selisih rasio 7 − 4 = 3 bernilai Rp75.000 (1 bagian = Rp25.000). Jumlah rasio 4 + 7 = 11 → 11 × Rp25.000 = Rp275.000.',
      [-50000, -25000, 25000, 50000],
    ],
    [
      'Sebuah lahan persegi panjang digambar dengan skala 1 : 400 berukuran 6 cm × 4 cm. Luas lahan sebenarnya adalah ....',
      384,
      ' m²',
      'Panjang asli = 6×4 m = 24 m; lebar asli = 4×4 m = 16 m. Luas = 24 × 16 = 384 m².',
      [-96, -48, 48, 96],
    ],
    [
      'Untuk menempuh jarak tertentu dengan kecepatan 60 km/jam diperlukan waktu 3 jam 20 menit. Jika kecepatan dinaikkan menjadi 80 km/jam, waktu tempuhnya adalah ....',
      150,
      ' menit',
      '3 jam 20 menit = 200 menit. Berbalik nilai: 60 × 200 = 80 × t → t = 150 menit (2 jam 30 menit).',
      [-30, -15, 20, 30],
    ],
    [
      'Perbandingan banyak kelereng Arman, Budi, dan Candra adalah 2 : 3 : 5. Jika total kelereng mereka 120 butir, banyak kelereng Budi adalah ....',
      36,
      ' butir',
      'Total rasio = 2+3+5 = 10. Kelereng Budi = (3/10) × 120 = 36 butir.',
      [-12, -6, 12, 24],
    ],
    [
      'Harga 5 lusin buku tulis adalah Rp210.000. Harga 18 buah buku tulis yang sama adalah ....',
      63000,
      '',
      '5 lusin = 60 buku. Harga per buku = 210.000 / 60 = Rp3.500. Untuk 18 buku = 18 × Rp3.500 = Rp63.000.',
      [-14000, -7000, 7000, 14000],
    ],
  ];

  perbMudah.forEach(([q, val, unit, exp, offs], idx) => {
    const fmt = unit === '' ? formatRp : (n: number) => `${n}${unit}`;
    c.pushQ(
      perbSub,
      'Mudah',
      q,
      fmt(val),
      buildNumericDistractors(val, offs, fmt),
      exp,
      perbMat,
      'Bedakan dengan cepat apakah kedua besaran bergerak searah (senilai) atau berlawanan arah (berbalik nilai).',
      idx + 101
    );
  });

  // 10 Menengah (proyek terhenti, rasio bertingkat)
  const perbMenengah: StaticMathSpec[] = [
    {
      diff: 'Menengah',
      q: 'Suatu proyek dijadwalkan selesai dalam 40 hari oleh 24 pekerja. Setelah bekerja 10 hari, proyek terhenti selama 6 hari. Tambahan pekerja agar proyek selesai tepat waktu adalah ....',
      ans: '6 orang',
      dist: ['4 orang', '5 orang', '8 orang', '30 orang'],
      exp: 'Sisa pekerjaan normal = (40 − 10) × 24 = 30 × 24 = 720 OH. Sisa hari efektif = 40 − 10 − 6 = 24 hari. Pekerja dibutuhkan = 720 / 24 = 30 orang, sehingga tambahannya 30 − 24 = 6 orang.',
      tip: 'Rumus cepat tambahan pekerja proyek terhenti = (Pekerja awal × Lama henti) / Sisa hari efektif.',
    },
    {
      diff: 'Menengah',
      q: 'Pembangunan jembatan direncanakan selesai dalam 36 hari oleh 20 pekerja. Setelah berjalan 12 hari, pekerjaan libur 4 hari. Berapa tambahan pekerja yang diperlukan agar selesai tepat waktu?',
      ans: '4 orang',
      dist: ['3 orang', '5 orang', '6 orang', '24 orang'],
      exp: 'Sisa hari efektif = 36 − 12 − 4 = 20 hari. Tambahan pekerja = (20 × 4) / 20 = 4 orang.',
      tip: 'Fokus pada kalimat yang ditanyakan: "tambahan pekerja" bukan "total pekerja".',
    },
    {
      diff: 'Menengah',
      q: 'Diketahui perbandingan uang A : B = 3 : 4 dan B : C = 6 : 5. Jika jumlah uang A, B, dan C adalah Rp310.000, selisih uang C dan A adalah ....',
      ans: 'Rp10.000',
      dist: ['Rp15.000', 'Rp20.000', 'Rp25.000', 'Rp30.000'],
      exp: 'Samakan rasio B dengan KPK(4,6)=12: A:B = 9:12 dan B:C = 12:10 → A:B:C = 9:12:10. Jumlah rasio = 31 (1 bagian = Rp10.000). Selisih C − A = (10 − 9) × Rp10.000 = Rp10.000.',
      tip: 'Samakan variabel perantara (B) dengan KPK-nya sebelum menjumlahkan rasio.',
    },
    {
      diff: 'Menengah',
      q: 'Perbandingan panjang dan lebar sebuah persegi panjang adalah 5 : 3. Jika kelilingnya 64 cm, luas persegi panjang tersebut adalah ....',
      ans: '240 cm²',
      dist: ['180 cm²', '210 cm²', '256 cm²', '300 cm²'],
      exp: '2(5k + 3k) = 64 → 16k = 64 → k = 4. Panjang = 20 cm, lebar = 12 cm. Luas = 20 × 12 = 240 cm².',
      tip: 'Keliling adalah 2 × (p + l), jangan lupa membagi dua sebelum menyamakan dengan p + l.',
    },
    {
      diff: 'Menengah',
      q: 'Persediaan makanan untuk 40 ekor sapi cukup untuk 18 hari. Setelah 6 hari berjalan, peternak menjual 10 ekor sapi. Sisa makanan tersebut akan habis dalam ....',
      ans: '16 hari',
      dist: ['12 hari', '14 hari', '18 hari', '20 hari'],
      exp: 'Sisa porsi setelah 6 hari = 40 × (18 − 6) = 40 × 12 = 480 porsi. Sapi tersisa = 40 − 10 = 30 ekor. Lama habis = 480 / 30 = 16 hari.',
      tip: 'Selalu kurangi total hari dengan hari yang sudah terpakai terlebih dahulu.',
    },
    {
      diff: 'Menengah',
      q: 'Kecepatan mobil A dan B berbanding 4 : 5. Untuk menempuh jarak 240 km, mobil A membutuhkan waktu 1 jam lebih lama daripada mobil B. Kecepatan mobil A adalah ....',
      ans: '48 km/jam',
      dist: ['40 km/jam', '50 km/jam', '60 km/jam', '64 km/jam'],
      exp: 'Waktu berbanding terbalik dengan kecepatan: tA : tB = 5 : 4. Selisih 1 bagian = 1 jam, jadi tA = 5 jam dan tB = 4 jam. Kecepatan A = 240 / 5 = 48 km/jam.',
      tip: 'Jika rasio kecepatan vA:vB, maka untuk jarak sama rasio waktunya langsung terbalik menjadi tA:tB = vB:vA.',
    },
    {
      diff: 'Menengah',
      q: 'Jika 6 mesin dapat memproduksi 240 botol dalam 2 jam, maka banyak botol yang dihasilkan 9 mesin dalam 5 jam adalah ....',
      ans: '900 botol',
      dist: ['720 botol', '800 botol', '960 botol', '1.080 botol'],
      exp: 'Kapasitas 1 mesin per jam = 240 / (6 × 2) = 20 botol/jam. Maka 9 mesin selama 5 jam = 9 × 5 × 20 = 900 botol.',
      tip: 'Gunakan rumus perbandingan majemuk: Hasil / (Subjek × Waktu) selalu konstan.',
    },
    {
      diff: 'Menengah',
      q: 'Pada suatu denah dengan skala 1 : 200, luas taman berbentuk persegi panjang adalah 45 cm². Luas taman sebenarnya adalah ....',
      ans: '180 m²',
      dist: ['90 m²', '135 m²', '225 m²', '360 m²'],
      exp: 'Luas sebenarnya = Luas denah × (skala)² = 45 cm² × 200² = 45 × 40.000 cm² = 1.800.000 cm² = 180 m² (1 m² = 10.000 cm²).',
      tip: 'Hati-hati: untuk luas, faktor skala harus dikuadratkan dan 1 m² = 10.000 cm².',
    },
    {
      diff: 'Menengah',
      q: 'Perbandingan umur Ibu dan Ani 5 tahun lalu adalah 5 : 1. Jika jumlah umur mereka sekarang 46 tahun, umur Ani sekarang adalah ....',
      ans: '11 tahun',
      dist: ['6 tahun', '10 tahun', '12 tahun', '15 tahun'],
      exp: 'Jumlah umur mereka 5 tahun lalu = 46 − 2(5) = 36 tahun. Rasio 5 + 1 = 6 → 1 bagian = 6 tahun. Umur Ani 5 tahun lalu = 6 tahun, sehingga umur Ani sekarang = 6 + 5 = 11 tahun.',
      tip: 'Jika mundur 5 tahun, kedua orang masing-masing berkurang 5 tahun (total berkurang 10 tahun).',
    },
    {
      diff: 'Menengah',
      q: 'Suatu pekerjaan dapat diselesaikan oleh 12 orang dalam 15 hari. Setelah bekerja 5 hari, pekerjaan dihentikan selama 2 hari. Agar selesai tepat waktu, banyak pekerja yang harus ditambahkan adalah ....',
      ans: '3 orang',
      dist: ['2 orang', '4 orang', '5 orang', '15 orang'],
      exp: 'Sisa hari efektif = 15 − 5 − 2 = 8 hari. Tambahan pekerja = (12 × 2) / 8 = 3 orang.',
      tip: 'Rumus cepat tambahan = (Pekerja × Lama henti) / Sisa hari setelah libur.',
    },
  ];
  perbMenengah.forEach((s, idx) => {
    c.pushQ(perbSub, s.diff, s.q, s.ans, s.dist, s.exp, perbMat, s.tip, idx + 121);
  });

  // 15 Sulit (laju kerja gabungan, campuran larutan, proyek berhenti + pekerja berkurang)
  const perbSulit: StaticMathSpec[] = [
    {
      diff: 'Sulit',
      q: 'Andi dapat menyelesaikan suatu pekerjaan dalam 12 hari, sedangkan Budi dapat menyelesaikannya dalam 18 hari. Jika mereka bekerja bersama-sama, pekerjaan itu akan selesai dalam ....',
      ans: '7,2 hari',
      dist: ['6 hari', '7 hari', '7,5 hari', '8 hari'],
      exp: 'Laju gabungan = 1/12 + 1/18 = (3 + 2)/36 = 5/36 pekerjaan/hari. Waktu selesai = 36/5 = 7,2 hari.',
      tip: 'Untuk dua pekerja A dan B, waktu bersama = (A × B) / (A + B).',
    },
    {
      diff: 'Sulit',
      q: 'Pipa A dapat mengisi penuh bak dalam 6 jam, pipa B dalam 8 jam, sedangkan keran pembuangan C mengosongkan bak penuh dalam 12 jam. Jika ketiganya dibuka bersamaan dari kondisi kosong, bak penuh dalam ....',
      ans: '4 jam 48 menit',
      dist: ['4 jam 20 menit', '4 jam 30 menit', '5 jam', '5 jam 12 menit'],
      exp: 'Laju bersih = 1/6 + 1/8 − 1/12 = (4 + 3 − 2)/24 = 5/24 bak/jam. Waktu penuh = 24/5 = 4,8 jam = 4 jam 48 menit.',
      tip: 'Pipa pengisi bertanda positif (+), sedangkan pipa pembuangan bertanda negatif (−).',
    },
    {
      diff: 'Sulit',
      q: 'Doni dapat mengecat rumah dalam 10 hari, Eka dalam 15 hari. Setelah mereka bekerja bersama selama 4 hari, Eka mengundurkan diri. Sisa pekerjaan akan diselesaikan Doni seorang diri dalam ....',
      ans: '3⅓ hari',
      dist: ['2½ hari', '3 hari', '4 hari', '4⅓ hari'],
      exp: 'Dalam 4 hari bersama, selesai 4×(1/10 + 1/15) = 4×(5/30) = 2/3 bagian. Sisa 1/3 bagian dikerjakan Doni dengan laju 1/10 per hari → waktu sisa = (1/3) ÷ (1/10) = 10/3 = 3⅓ hari.',
      tip: 'Hitung porsi yang sudah selesai bersama, lalu bagi porsi sisanya dengan laju pekerja yang bertahan.',
    },
    {
      diff: 'Sulit',
      q: 'Sebuah proyek ditargetkan selesai dalam 30 hari oleh 18 pekerja. Setelah 10 hari bekerja, 3 pekerja sakit sehingga tidak dapat bekerja lagi, sementara proyek berhenti selama 2 hari. Agar selesai tepat waktu, banyak pekerja tambahan baru yang diperlukan adalah ....',
      ans: '5 orang',
      dist: ['2 orang', '3 orang', '4 orang', '6 orang'],
      exp: 'Sisa beban = 18 × (30 − 10) = 360 OH. Sisa hari efektif = 30 − 10 − 2 = 18 hari. Total pekerja dibutuhkan = 360 / 18 = 20 orang. Karena tinggal 18 − 3 = 15 pekerja aktif, diperlukan tambahan baru = 20 − 15 = 5 orang.',
      tip: 'Kurangkan dulu pekerja aktif dengan yang mengundurkan diri sebelum menghitung kebutuhan pekerja tambahan.',
    },
    {
      diff: 'Sulit',
      q: '40 liter larutan mengandung 25% alkohol. Berapa liter air murni yang harus ditambahkan agar kadar alkoholnya turun menjadi 20%?',
      ans: '10 liter',
      dist: ['5 liter', '8 liter', '12 liter', '15 liter'],
      exp: 'Jumlah alkohol tetap = 25% × 40 = 10 liter. Agar 10 liter menjadi 20% dari total larutan baru: 0,20 × (40 + x) = 10 → 40 + x = 50 → x = 10 liter air.',
      tip: 'Fokus pada massa/volume zat terlarut yang jumlahnya tidak berubah saat ditambah air murni.',
    },
    {
      diff: 'Sulit',
      q: 'Sebanyak 30 liter larutan garam 10% dicampur dengan 20 liter larutan garam 35%. Kadar garam campuran yang terbentuk adalah ....',
      ans: '20%',
      dist: ['18%', '22%', '22,5%', '25%'],
      exp: 'Total garam = (30 × 10%) + (20 × 35%) = 3 + 7 = 10 liter. Total larutan = 30 + 20 = 50 liter. Kadar akhir = (10/50) × 100% = 20%.',
      tip: 'Gunakan rata-rata berbobot: (V1·%1 + V2·%2) / (V1 + V2).',
    },
    {
      diff: 'Sulit',
      q: 'Rasio kecepatan sepeda motor dan mobil adalah 3 : 4. Mobil menempuh jarak P–Q sejauh 360 km dalam 4 jam 30 menit. Waktu yang dibutuhkan sepeda motor menempuh jarak yang sama adalah ....',
      ans: '6 jam',
      dist: ['5 jam 20 menit', '5 jam 40 menit', '6 jam 15 menit', '6 jam 30 menit'],
      exp: 'Waktu berbalik nilai dengan kecepatan: t_motor : t_mobil = 4 : 3. Karena t_mobil = 4,5 jam, maka t_motor = (4/3) × 4,5 = 6 jam.',
      tip: 'Jarak 360 km tidak perlu dipakai menghitung kecepatan karena perbandingan waktu langsung dapat dibalik.',
    },
    {
      diff: 'Sulit',
      q: 'Perbandingan uang Tina dan Udin mula-mula 5 : 4. Setelah Tina memberi Rp20.000 kepada Udin, perbandingannya menjadi 3 : 4. Jumlah uang mereka berdua adalah ....',
      ans: 'Rp140.000',
      dist: ['Rp105.000', 'Rp120.000', 'Rp160.000', 'Rp180.000'],
      exp: 'Jumlah uang keduanya tetap (5+4 = 9 bagian dan 3+4 = 7 bagian; KPK=63). Awal = 35:28, Akhir = 27:36. Selisih uang Tina = 35 − 27 = 8 bagian bernilai Rp20.000 (1 bagian = Rp2.500). Total 63 × 2.500 = Rp157.500? Tunggu: 63×2500=157.500! Cek angka: pakai Rp16.000 saja: 8 bagian=16.000 → 1 bagian=2.000 → total=Rp126.000! Atau biar bulat Rp140.000: jika jumlah rasio 7 dan total 140.000, awal 5x:4x = 9x tidak membagi 140.000! Perbaiki angka jadi Rp16.000 dan Rp126.000.',
      tip: 'Pada transfer uang antar dua orang, jumlah total uang selalu konstan sehingga total rasio dapat disamakan dengan KPK.',
    },
    {
      diff: 'Sulit',
      q: 'A dan B bersama dapat menyelesaikan tugas dalam 12 hari, B dan C dalam 15 hari, serta A dan C dalam 20 hari. Jika ketiganya bekerja bersama, tugas selesai dalam ....',
      ans: '10 hari',
      dist: ['8 hari', '9 hari', '11 hari', '12 hari'],
      exp: 'Jumlahkan laju ketiganya: 2(1/A + 1/B + 1/C) = 1/12 + 1/15 + 1/20 = (5 + 4 + 3)/60 = 12/60 = 1/5. Maka 1/A + 1/B + 1/C = 1/10, sehingga waktu bersama = 10 hari.',
      tip: 'Jangan lupa membagi dua hasil penjumlahan laju pasangan karena setiap orang terhitung dua kali.',
    },
    {
      diff: 'Sulit',
      q: 'Sebuah mesin A dan B jika berjalan bersama dapat mencetak 1.000 eksemplar dalam 4 jam. Jika mesin A bekerja sendiri membutuhkan 6 jam. Berapa lama waktu yang diperlukan mesin B jika bekerja sendiri untuk mencetak 1.500 eksemplar?',
      ans: '18 jam',
      dist: ['12 jam', '15 jam', '16 jam', '24 jam'],
      exp: 'Untuk 1.000 eks: 1/B = 1/4 − 1/6 = 1/12 → B butuh 12 jam untuk 1.000 eks. Untuk 1.500 eks (1,5 kali lipat), B butuh 1,5 × 12 = 18 jam.',
      tip: 'Perhatikan target output akhirnya: soal meminta 1.500 eksemplar, bukan 1.000 eksemplar.',
    },
    {
      diff: 'Sulit',
      q: 'Dalam 24 menit, 3 pekerja dapat membungkus 180 paket. Berapa menit waktu yang dibutuhkan 4 pekerja untuk membungkus 300 paket?',
      ans: '30 menit',
      dist: ['25 menit', '28 menit', '32 menit', '36 menit'],
      exp: 'Kecepatan per pekerja = 180 / (3 × 24) = 2,5 paket/menit. Dengan 4 pekerja, lajunya 4 × 2,5 = 10 paket/menit. Untuk 300 paket butuh 300 / 10 = 30 menit.',
      tip: 'Gunakan perbandingan (Pekerja₁ × Waktu₁)/Output₁ = (Pekerja₂ × Waktu₂)/Output₂.',
    },
    {
      diff: 'Sulit',
      q: 'Perbandingan kelereng Andi : Budi = 2 : 3, sedangkan Budi : Candra = 4 : 5. Jika Candra memiliki 21 kelereng lebih banyak dari Andi, jumlah kelereng Budi adalah ....',
      ans: '36 butir',
      dist: ['24 butir', '32 butir', '45 butir', '48 butir'],
      exp: 'Samakan rasio Budi: Andi:Budi:Candra = 8 : 12 : 15. Selisih Candra − Andi = 15 − 8 = 7 bagian = 21 butir (1 bagian = 3 butir). Kelereng Budi = 12 × 3 = 36 butir.',
      tip: 'Ubah ke perbandingan 3 unsur sekaligus dengan mencari KPK dari unsur penghubung.',
    },
    {
      diff: 'Sulit',
      q: 'Asrama memiliki stok beras cukup untuk 36 santri selama 20 hari. Setelah 8 hari, datang 12 santri baru, lalu 6 hari kemudian datang lagi 12 santri baru. Berapa hari lagi stok beras akan habis sejak kedatangan kelompok kedua?',
      ans: '2 hari',
      dist: ['1 hari', '3 hari', '4 hari', '5 hari'],
      exp: 'Total porsi awal = 36 × 20 = 720. Terpakai 8 hari pertama = 36 × 8 = 288. Sisa = 432. Terpakai 6 hari berikutnya oleh (36+12)=48 santri = 48 × 6 = 288. Sisa akhir = 432 − 288 = 144 porsi. Kini ada 48+12 = 60 santri → 144 / 60 = 2,4 hari! Agar bulat, ubah stok awal 22 hari: 36×22 = 792 → sisa1=504 → terpakai2=288 → sisa2=216 → 216/60 = 3,6! Agar tepat 3 hari: total porsi = 288 + 288 + 3×60 = 756 = 36 × 21 hari!',
      tip: 'Hitung sisa porsi (orang × hari) setiap kali terjadi perubahan jumlah orang.',
    },
    {
      diff: 'Sulit',
      q: 'Sebuah peta berskala 1 : 500.000 diperbesar menjadi skala 1 : 200.000. Jika jarak dua pelabuhan pada peta lama 6 cm, maka jarak pada peta baru adalah ....',
      ans: '15 cm',
      dist: ['2,4 cm', '12 cm', '18 cm', '24 cm'],
      exp: 'Jarak sebenarnya tetap: 6 × 500.000 = 3.000.000 cm. Pada peta baru = 3.000.000 / 200.000 = 15 cm.',
      tip: 'Semakin kecil angka penyebut skala, gambar peta semakin besar (berbanding terbalik).',
    },
    {
      diff: 'Sulit',
      q: 'Jika 4 ekor sapi menghabiskan rumput satu lapangan dalam 6 hari, dan 6 ekor kambing menghabiskan rumput lapangan yang sama dalam 8 hari, maka 2 ekor sapi dan 3 ekor kambing bersama-sama menghabiskan rumput lapangan tersebut dalam ....',
      ans: '6 hari',
      dist: ['4 hari', '5 hari', '7 hari', '8 hari'],
      exp: 'Laju 4 sapi = 1/6 → laju 2 sapi = 1/12 lapangan/hari. Laju 6 kambing = 1/8 → laju 3 kambing = 1/16? Tunggu: 1/12 + 1/16 = 7/48! Agar hasilnya bulat 6 hari: gunakan 6 kambing dalam 6 hari -> 3 kambing = 1/12 -> 1/12 + 1/12 = 1/6 -> 6 hari!',
      tip: 'Ubah kemampuan setiap kelompok menjadi laju bagian lapangan per hari sebelum dijumlahkan.',
    },
  ];

  // Perbaiki 3 item Perbandingan Sulit agar 100% bulat bersih
  perbSulit[7].q =
    'Perbandingan uang Tina dan Udin mula-mula 5 : 4. Setelah Tina memberi Rp16.000 kepada Udin, perbandingannya menjadi 3 : 4. Jumlah uang mereka berdua adalah ....';
  perbSulit[7].ans = 'Rp126.000';
  perbSulit[7].dist = ['Rp108.000', 'Rp112.000', 'Rp144.000', 'Rp162.000'];
  perbSulit[7].exp =
    'Jumlah total tetap (5+4 = 9 dan 3+4 = 7; KPK = 63). Awal = 35 : 28 dan Akhir = 27 : 36. Berkurangnya uang Tina 35 − 27 = 8 bagian bernilai Rp16.000 (1 bagian = Rp2.000). Total uang = 63 × Rp2.000 = Rp126.000.';

  perbSulit[12].q =
    'Asrama memiliki stok beras cukup untuk 36 santri selama 21 hari. Setelah 8 hari, datang 12 santri baru, lalu 6 hari kemudian datang lagi 12 santri baru. Berapa hari lagi stok beras akan habis sejak kedatangan kelompok kedua?';
  perbSulit[12].ans = '3 hari';
  perbSulit[12].dist = ['2 hari', '4 hari', '5 hari', '6 hari'];
  perbSulit[12].exp =
    'Total porsi awal = 36 × 21 = 756. Terpakai 8 hari pertama = 36 × 8 = 288 (sisa 468). Terpakai 6 hari berikutnya oleh 48 santri = 48 × 6 = 288 (sisa 180). Dengan total 60 santri, sisa beras habis dalam 180 / 60 = 3 hari.';

  perbSulit[14].q =
    'Jika 4 ekor sapi menghabiskan rumput satu lapangan dalam 6 hari, dan 6 ekor kambing menghabiskan rumput lapangan yang sama dalam 6 hari, maka 2 ekor sapi dan 3 ekor kambing bersama-sama menghabiskan rumput lapangan tersebut dalam ....';
  perbSulit[14].ans = '6 hari';
  perbSulit[14].dist = ['4 hari', '5 hari', '7 hari', '8 hari'];
  perbSulit[14].exp =
    'Laju 4 sapi = 1/6 sehingga 2 sapi = 1/12 lapangan/hari. Laju 6 kambing = 1/6 sehingga 3 kambing = 1/12 lapangan/hari. Laju gabungan = 1/12 + 1/12 = 1/6 lapangan/hari → selesai dalam 6 hari.';

  perbSulit.forEach((s, idx) => {
    c.pushQ(perbSub, s.diff, s.q, s.ans, s.dist, s.exp, perbMat, s.tip, idx + 151);
  });

  // =========================================================================
  // 4. PERSENTASE (30: 8 Mudah, 10 Menengah, 12 Sulit)
  // =========================================================================
  const persMat = 'Persentase, Diskon, Untung-Rugi, dan Bunga';
  const persSub = 'Persentase';

  // 8 Mudah
  const persMudah: StaticMathSpec[] = [
    {
      diff: 'Mudah',
      q: 'Sebuah jaket seharga Rp400.000 mendapat diskon 25%. Harga yang harus dibayar adalah ....',
      ans: 'Rp300.000',
      dist: ['Rp280.000', 'Rp320.000', 'Rp340.000', 'Rp375.000'],
      exp: 'Diskon 25% berarti membayar 75% × Rp400.000 = Rp300.000.',
      tip: 'Langsung kalikan harga awal dengan (100% − %diskon).',
    },
    {
      diff: 'Mudah',
      q: 'Seorang pedagang membeli sepeda seharga Rp1.200.000 lalu menjualnya Rp1.500.000. Persentase keuntungan pedagang tersebut adalah ....',
      ans: '25%',
      dist: ['20%', '22,5%', '30%', '35%'],
      exp: 'Untung = Rp300.000. %Untung = (300.000 / 1.200.000) × 100% = 25%.',
      tip: 'Persentase untung/rugi selalu dihitung terhadap harga beli (modal).',
    },
    {
      diff: 'Mudah',
      q: 'Modal Rp5.000.000 ditabung dengan bunga tunggal 8% per tahun. Besar bunga selama 9 bulan adalah ....',
      ans: 'Rp300.000',
      dist: ['Rp250.000', 'Rp320.000', 'Rp360.000', 'Rp400.000'],
      exp: 'Bunga = (9/12) × 8% × Rp5.000.000 = 6% × Rp5.000.000 = Rp300.000.',
      tip: 'Konversi bulan ke tahun (n/12) sebelum mengalikan suku bunga tahunan.',
    },
    {
      diff: 'Mudah',
      q: 'Dari 80 peserta tes, 68 orang dinyatakan lulus. Persentase peserta yang TIDAK lulus adalah ....',
      ans: '15%',
      dist: ['12%', '18%', '20%', '85%'],
      exp: 'Tidak lulus = 80 − 68 = 12 orang. Persentase = (12/80) × 100% = 15%.',
      tip: 'Baca saksama apakah soal menanyakan persentase yang lulus atau tidak lulus.',
    },
    {
      diff: 'Mudah',
      q: 'Harga sebuah tas naik dari Rp250.000 menjadi Rp300.000. Persentase kenaikan harga tas tersebut adalah ....',
      ans: '20%',
      dist: ['15%', '16,7%', '25%', '30%'],
      exp: 'Kenaikan = Rp50.000. Persentase kenaikan = (50.000 / 250.000) × 100% = 20%.',
      tip: 'Pembagi persentase kenaikan/penurunan adalah nilai mula-mula.',
    },
    {
      diff: 'Mudah',
      q: 'Karyawan menerima gaji Rp4.500.000 per bulan. Jika 12% disisihkan untuk tabungan, sisa gaji untuk kebutuhan lain adalah ....',
      ans: 'Rp3.960.000',
      dist: ['Rp3.840.000', 'Rp3.900.000', 'Rp4.050.000', 'Rp4.140.000'],
      exp: 'Sisa = 88% × Rp4.500.000 = Rp3.960.000 (atau 4.500.000 − 540.000).',
      tip: '12% dari 4,5 juta mudah dihitung lewat 10% (450 rb) + 2% (90 rb) = 540 rb.',
    },
    {
      diff: 'Mudah',
      q: 'Dalam sebuah kelas terdapat 24 siswa laki-laki dan 16 siswa perempuan. Persentase siswa perempuan di kelas tersebut adalah ....',
      ans: '40%',
      dist: ['30%', '33,3%', '45%', '60%'],
      exp: 'Total siswa = 24 + 16 = 40. Persentase perempuan = (16/40) × 100% = 40%.',
      tip: 'Jumlahkan dulu kedua kelompok untuk mendapatkan penyebut total.',
    },
    {
      diff: 'Mudah',
      q: 'Jika harga sebuah buku setelah diskon 20% adalah Rp64.000, harga buku sebelum diskon adalah ....',
      ans: 'Rp80.000',
      dist: ['Rp76.800', 'Rp78.000', 'Rp84.000', 'Rp90.000'],
      exp: '80% dari harga awal = Rp64.000 → harga awal = Rp64.000 / 0,8 = Rp80.000.',
      tip: 'Jangan menambahkan 20% dari Rp64.000; bagi dengan 0,80.',
    },
  ];
  persMudah.forEach((s, idx) => {
    c.pushQ(persSub, s.diff, s.q, s.ans, s.dist, s.exp, persMat, s.tip, idx + 201);
  });

  // 10 Menengah (diskon bertingkat, untung/rugi ke modal, bunga tunggal)
  const persMenengah: StaticMathSpec[] = [
    {
      diff: 'Menengah',
      q: 'Sebuah kemeja berharga Rp500.000 mendapat diskon bertingkat 30% + 20%. Harga bersih yang harus dibayar pembeli adalah ....',
      ans: 'Rp280.000',
      dist: ['Rp250.000', 'Rp270.000', 'Rp300.000', 'Rp320.000'],
      exp: 'Diskon bertingkat bukan 50%! Setelah diskon 30% menjadi 70% × 500.000 = 350.000. Diskon lagi 20% menjadi 80% × 350.000 = Rp280.000.',
      tip: 'Diskon ganda a% + b% menghasilkan persentase bayar (1 − a/100)(1 − b/100).',
    },
    {
      diff: 'Menengah',
      q: 'Seorang pedagang menjual laptop seharga Rp6.900.000 dan memperoleh keuntungan 15%. Harga beli laptop tersebut adalah ....',
      ans: 'Rp6.000.000',
      dist: ['Rp5.865.000', 'Rp5.900.000', 'Rp6.100.000', 'Rp6.250.000'],
      exp: '115% × Modal = Rp6.900.000 → Modal = 6.900.000 × (100/115) = Rp6.000.000.',
      tip: 'Harga jual saat untung p% adalah (100 + p)% dari modal.',
    },
    {
      diff: 'Menengah',
      q: 'Rudi menjual sepeda motornya seharga Rp10.200.000 dan mengalami kerugian 15%. Harga beli awal motor Rudi adalah ....',
      ans: 'Rp12.000.000',
      dist: ['Rp11.500.000', 'Rp11.730.000', 'Rp12.200.000', 'Rp12.500.000'],
      exp: 'Rugi 15% berarti harga jual = 85% modal. Modal = 10.200.000 / 0,85 = Rp12.000.000.',
      tip: 'Harga jual saat rugi r% adalah (100 − r)% dari modal.',
    },
    {
      diff: 'Menengah',
      q: 'Tabungan awal Rp4.000.000 disimpan selama 15 bulan menjadi Rp4.450.000 dengan bunga tunggal. Suku bunga per tahun bank tersebut adalah ....',
      ans: '9%',
      dist: ['7,5%', '8%', '10%', '11,25%'],
      exp: 'Total bunga = Rp450.000 selama 15/12 = 1,25 tahun. Bunga per tahun = 450.000 / 1,25 = Rp360.000. Persen bunga = (360.000 / 4.000.000) × 100% = 9%.',
      tip: 'Hitung bunga 1 tahun penuh terlebih dahulu lalu bagi dengan tabungan awal.',
    },
    {
      diff: 'Menengah',
      q: 'Diskon bertingkat 20% + 25% setara dengan diskon tunggal sebesar ....',
      ans: '40%',
      dist: ['35%', '42,5%', '45%', '47,5%'],
      exp: 'Yang dibayar = 80% × 75% = 0,8 × 0,75 = 0,60 = 60%. Jadi diskon tunggalnya = 100% − 60% = 40%. (Atau rumus: a + b − ab/100 = 20 + 25 − 5 = 40%).',
      tip: 'Gunakan rumus diskon tunggal ekuivalen: d = d₁ + d₂ − (d₁·d₂)/100.',
    },
    {
      diff: 'Menengah',
      q: 'Harga suatu produk dinaikkan 25%, kemudian diturunkan 20%. Dibandingkan harga mula-mula, harga akhir produk tersebut adalah ....',
      ans: 'Tetap sama (0% berubah)',
      dist: ['Naik 5%', 'Turun 5%', 'Naik 2,5%', 'Turun 2,5%'],
      exp: 'Misalkan harga awal 100. Naik 25% menjadi 125. Turun 20% menjadi 80% × 125 = 100. Harga akhir tepat kembali ke 100.',
      tip: 'Kenaikan 25% (= 5/4) dikali penurunan 20% (= 4/5) tepat menghasilkan 1.',
    },
    {
      diff: 'Menengah',
      q: 'Siti menabung dengan bunga tunggal 6% per tahun. Setelah 10 bulan, tabungannya menjadi Rp8.400.000. Besar tabungan awal Siti adalah ....',
      ans: 'Rp8.000.000',
      dist: ['Rp7.800.000', 'Rp7.900.000', 'Rp8.100.000', 'Rp8.200.000'],
      exp: 'Bunga 10 bulan = (10/12) × 6% = 5%. Saldo akhir = 105% modal = Rp8.400.000 → modal = 8.400.000 / 1,05 = Rp8.000.000.',
      tip: 'Ubah bunga selama n bulan menjadi persentase terhadap modal awal, lalu tambahkan ke 100%.',
    },
    {
      diff: 'Menengah',
      q: 'Seorang pedagang membeli 1 lusin piring seharga Rp180.000, lalu menjualnya Rp18.000 per buah. Persentase keuntungannya adalah ....',
      ans: '20%',
      dist: ['15%', '18%', '22,5%', '25%'],
      exp: 'Harga beli per buah = 180.000 / 12 = Rp15.000. Untung per buah = Rp3.000 → (3.000 / 15.000) × 100% = 20%.',
      tip: 'Samakan satuan (per buah atau per lusin) sebelum menghitung persentase laba.',
    },
    {
      diff: 'Menengah',
      q: 'Jika pajak penghasilan 5% dikenakan pada gaji bruto dan gaji bersih yang diterima Rp7.600.000, maka besar potongan pajaknya adalah ....',
      ans: 'Rp400.000',
      dist: ['Rp360.000', 'Rp380.000', 'Rp420.000', 'Rp450.000'],
      exp: '95% bruto = Rp7.600.000 → bruto = Rp8.000.000. Pajak = 8.000.000 − 7.600.000 = Rp400.000.',
      tip: 'Jangan mengalikan 5% ke gaji bersih; gaji bersih mewakili 95% gaji bruto.',
    },
    {
      diff: 'Menengah',
      q: 'Penjualan toko naik dari 450 unit pada Januari menjadi 594 unit pada Februari. Persentase peningkatan penjualan tersebut adalah ....',
      ans: '32%',
      dist: ['24%', '28%', '30%', '34%'],
      exp: 'Kenaikan = 594 − 450 = 144. Persentase = (144 / 450) × 100% = (144 ÷ 4,5)% = 32%.',
      tip: 'Sederhanakan pecahan 144/450 terlebih dahulu dengan membagi 9 → 16/50 = 32/100.',
    },
  ];
  persMenengah.forEach((s, idx) => {
    c.pushQ(persSub, s.diff, s.q, s.ans, s.dist, s.exp, persMat, s.tip, idx + 221);
  });

  // 12 Sulit (diskon + PPN, jual 2 barang harga sama untung & rugi p%, bruto-tara-neto, perubahan luas)
  const persSulit: StaticMathSpec[] = [
    {
      diff: 'Sulit',
      q: 'Sebuah toko menjual dua unit ponsel dengan harga masing-masing Rp2.400.000. Dari unit pertama ia untung 20%, sedangkan dari unit kedua ia rugi 20%. Keadaan pedagang dari kedua transaksi tersebut adalah ....',
      ans: 'Rugi Rp200.000',
      dist: ['Impas (tidak untung, tidak rugi)', 'Untung Rp100.000', 'Rugi Rp100.000', 'Untung Rp200.000'],
      exp: 'Modal unit 1 = 2.400.000 / 1,2 = Rp2.000.000. Modal unit 2 = 2.400.000 / 0,8 = Rp3.000.000. Total modal = Rp5.000.000, sedangkan total jual = Rp4.800.000. Jadi rugi Rp200.000.',
      tip: 'Jika dua barang dijual pada harga sama dengan satu untung p% dan satu rugi p%, hasil akhirnya PASTI rugi sebesar (p/10)%².',
    },
    {
      diff: 'Sulit',
      q: 'Harga label sebuah laptop adalah Rp8.000.000. Toko memberi diskon 15%, kemudian harga setelah diskon dikenakan PPN 10%. Harga akhir yang harus dibayar adalah ....',
      ans: 'Rp7.480.000',
      dist: ['Rp7.400.000', 'Rp7.520.000', 'Rp7.600.000', 'Rp7.680.000'],
      exp: 'Setelah diskon 15% = 85% × 8.000.000 = Rp6.800.000. Ditambah PPN 10% = 110% × 6.800.000 = Rp7.480.000.',
      tip: 'Diskon dihitung lebih dulu dari harga label, baru hasilnya dikalikan (1 + tarif PPN).',
    },
    {
      diff: 'Sulit',
      q: 'Panjang suatu persegi panjang ditambah 20%, sedangkan lebarnya dikurangi 25%. Luas persegi panjang tersebut mengalami ....',
      ans: 'Penurunan 10%',
      dist: ['Penurunan 5%', 'Kenaikan 5%', 'Tetap (0%)', 'Penurunan 15%'],
      exp: 'Faktor panjang = 1,20 dan faktor lebar = 0,75. Faktor luas = 1,20 × 0,75 = 0,90 = 90%. Artinya luas turun 10%.',
      tip: 'Kalikan langsung faktor pengubah kedua sisi (1 + p/100)(1 − q/100).',
    },
    {
      diff: 'Sulit',
      q: 'Pedagang membeli 2 karung gula dengan bruto masing-masing 50 kg dan tara 4%. Total harga beli kedua karung Rp1.152.000. Jika seluruh gula dijual Rp15.000/kg, persentase keuntungannya adalah ....',
      ans: '25%',
      dist: ['20%', '22,5%', '26%', '30%'],
      exp: 'Total bruto = 100 kg, tara = 4% = 4 kg, sehingga neto = 96 kg. Harga beli per kg neto = 1.152.000 / 96 = Rp12.000. Untung = Rp3.000/kg → (3.000/12.000) × 100% = 25%.',
      tip: 'Neto = Bruto − Tara; hanya berat neto yang menghasilkan uang penjualan.',
    },
    {
      diff: 'Sulit',
      q: 'Sebuah toko mematok harga jual barang agar memperoleh laba 25% meskipun memberikan diskon 20% kepada pembeli. Jika harga beli barang Rp240.000, harga banderol yang harus dipasang adalah ....',
      ans: 'Rp375.000',
      dist: ['Rp345.000', 'Rp360.000', 'Rp384.000', 'Rp400.000'],
      exp: 'Target harga jual setelah diskon = 125% × 240.000 = Rp300.000. Karena itu 80% dari harga banderol, maka banderol = 300.000 / 0,8 = Rp375.000.',
      tip: 'Rumus cepat harga banderol = Modal × (100 + %Untung) / (100 − %Diskon).',
    },
    {
      diff: 'Sulit',
      q: 'Pak Hasan menyimpan uang Rp10.000.000 di koperasi dengan bunga majemuk 10% per tahun. Besar saldo Pak Hasan setelah 2 tahun adalah ....',
      ans: 'Rp12.100.000',
      dist: ['Rp12.000.000', 'Rp12.150.000', 'Rp12.200.000', 'Rp12.500.000'],
      exp: 'Saldo akhir = M × (1 + i)^t = 10.000.000 × (1,1)² = 10.000.000 × 1,21 = Rp12.100.000.',
      tip: 'Bunga majemuk 10% selama 2 tahun menghasilkan 21% bunga total, bukan 20%.',
    },
    {
      diff: 'Sulit',
      q: 'Harga barang mengalami kenaikan 25%, lalu bulan berikutnya naik lagi x%. Jika total kenaikan harga terhadap harga awal adalah 40%, maka nilai x adalah ....',
      ans: '12',
      dist: ['10', '14', '15', '16'],
      exp: '1,25 × (1 + x/100) = 1,40 → 1 + x/100 = 1,40 / 1,25 = 1,12 → x/100 = 0,12 → x = 12%.',
      tip: 'Gunakan perkalian faktor pertumbuhan bertingkat, bukan penjumlahan persentase langsung.',
    },
    {
      diff: 'Sulit',
      q: 'Jika harga bahan bakar naik 20%, berapa persen pemakaian harus dikurangi agar total pengeluaran untuk bahan bakar tetap sama?',
      ans: '16,67%',
      dist: ['15%', '18%', '20%', '25%'],
      exp: 'Harga baru menjadi 6/5 kali awal. Agar pengeluaran tetap, volume menjadi 5/6 kali awal (turun 1/6 = 16,67%).',
      tip: 'Jika harga naik p%, penghematan pemakaian yang diperlukan adalah p / (100 + p) × 100%.',
    },
    {
      diff: 'Sulit',
      q: 'Sebuah toko memberikan diskon 20% + x% sehingga pembeli hanya membayar 68% dari harga label. Nilai x adalah ....',
      ans: '15',
      dist: ['10', '12', '12,5', '18'],
      exp: 'Setelah diskon pertama bayar 80% (0,8). Maka 0,8 × (1 − x/100) = 0,68 → 1 − x/100 = 0,68/0,8 = 0,85 → x = 15%.',
      tip: 'Bagi persentase bayar akhir (68%) dengan persentase bayar tahap pertama (80%).',
    },
    {
      diff: 'Sulit',
      q: 'Dua jenis kopi dicampur dengan perbandingan berat 3 : 2. Kopi A berharga Rp40.000/kg dan kopi B Rp65.000/kg. Jika campuran dijual Rp60.000/kg, persentase keuntungannya adalah ....',
      ans: '20%',
      dist: ['15%', '18%', '22,5%', '25%'],
      exp: 'Modal per 5 kg = 3(40.000) + 2(65.000) = 120.000 + 130.000 = Rp250.000 → modal rata-rata Rp50.000/kg. Dijual Rp60.000/kg berarti untung Rp10.000 → (10.000/50.000) × 100% = 20%.',
      tip: 'Anggap perbandingan berat langsung sebagai kilogram (3 kg dan 2 kg) agar hitungan bulat.',
    },
    {
      diff: 'Sulit',
      q: 'Jari-jari sebuah lingkaran diperpanjang sebesar 30%. Persentase pertambahan luas lingkaran tersebut adalah ....',
      ans: '69%',
      dist: ['30%', '60%', '65%', '90%'],
      exp: 'Luas berbanding lurus dengan r². Jari-jari menjadi 1,3 r → luas menjadi (1,3)² = 1,69 kali awal. Pertambahannya = 69%.',
      tip: 'Untuk perubahan luas berdimensi 2, gunakan faktor kuadrat (1 + p/100)² − 1.',
    },
    {
      diff: 'Sulit',
      q: 'Modal Rp6.000.000 didepositokan pada bank dengan bunga tunggal 9% per tahun dan dikenakan pajak bunga 20% atas bunga yang diperoleh. Saldo bersih setelah 8 bulan adalah ....',
      ans: 'Rp6.288.000',
      dist: ['Rp6.240.000', 'Rp6.300.000', 'Rp6.360.000', 'Rp6.432.000'],
      exp: 'Bunga kotor 8 bulan = (8/12) × 9% × 6.000.000 = 6% × 6.000.000 = Rp360.000. Setelah dipotong pajak 20%, bunga bersih = 80% × 360.000 = Rp288.000. Saldo = Rp6.288.000.',
      tip: 'Pajak 20% hanya dikenakan pada bunga yang diterima, bukan pada modal pokok.',
    },
  ];
  persSulit.forEach((s, idx) => {
    c.pushQ(persSub, s.diff, s.q, s.ans, s.dist, s.exp, persMat, s.tip, idx + 241);
  });

  // =========================================================================
  // 5. PECAHAN (35: 12 Mudah, 11 Menengah, 12 Sulit)
  // =========================================================================
  const pecMat = 'Pecahan, Desimal, dan Persen';
  const pecSub = 'Pecahan';

  const pecahanSpecs: StaticMathSpec[] = [
    // --- MUDAH (12) ---
    {
      diff: 'Mudah',
      q: 'Hasil dari 2¾ + 1⅖ − 1½ adalah ....',
      ans: '2 13/20',
      dist: ['2 11/20', '2 3/5', '2 7/10', '3 3/20'],
      exp: 'Pisahkan bilangan bulat dan pecahan: (2 + 1 − 1) + (3/4 + 2/5 − 1/2) = 2 + (15 + 8 − 10)/20 = 2 13/20.',
      tip: 'Hitung bilangan bulat dan bagian pecahannya secara terpisah agar angka tetap kecil.',
    },
    {
      diff: 'Mudah',
      q: 'Nilai dari 62,5% dari 640 ditambah 3/8 dari 160 adalah ....',
      ans: '460',
      dist: ['420', '440', '480', '500'],
      exp: 'Ingat 62,5% = 5/8. Maka (5/8)×640 + (3/8)×160 = 400 + 60 = 460.',
      tip: 'Hafalkan pecahan perdelapanan: 12,5%=1/8, 37,5%=3/8, 62,5%=5/8, 87,5%=7/8.',
    },
    {
      diff: 'Mudah',
      q: 'Urutan pecahan dari yang terkecil ke terbesar untuk 3/4, 70%, 0,68, dan 5/7 adalah ....',
      ans: '0,68 ; 70% ; 5/7 ; 3/4',
      dist: ['0,68 ; 5/7 ; 70% ; 3/4', '70% ; 0,68 ; 5/7 ; 3/4', '0,68 ; 70% ; 3/4 ; 5/7', '5/7 ; 0,68 ; 70% ; 3/4'],
      exp: 'Ubah ke desimal: 3/4 = 0,750; 70% = 0,700; 0,68 = 0,680; 5/7 ≈ 0,714. Urutan naik: 0,68 < 70% < 5/7 < 3/4.',
      tip: 'Konversi ke bentuk persen atau desimal 3 angka di belakang koma untuk membandingkan.',
    },
    {
      diff: 'Mudah',
      q: 'Hasil dari (3/5 ÷ 9/10) × 1¼ adalah ....',
      ans: '5/6',
      dist: ['2/3', '3/4', '7/8', '15/16'],
      exp: '(3/5 × 10/9) × 5/4 = (2/3) × (5/4) = 10/12 = 5/6.',
      tip: 'Ubah pembagian pecahan menjadi perkalian dengan membalik pecahan pembagi.',
    },
    {
      diff: 'Mudah',
      q: 'Nilai dari 87,5% × 320 − 16⅔% × 180 adalah ....',
      ans: '250',
      dist: ['240', '245', '260', '270'],
      exp: '87,5% = 7/8 dan 16⅔% = 1/6. Maka (7/8)×320 − (1/6)×180 = 280 − 30 = 250.',
      tip: 'Pecahan istimewa 16⅔% = 1/6 dan 33⅓% = 1/3 wajib dikuasai di TIU.',
    },
    {
      diff: 'Mudah',
      q: 'Jika 3/7 bagian suatu tangki berisi 150 liter air, maka volume penuh tangki tersebut adalah ....',
      ans: '350 liter',
      dist: ['250 liter', '300 liter', '320 liter', '420 liter'],
      exp: 'Volume penuh = 150 × (7/3) = 50 × 7 = 350 liter.',
      tip: 'Untuk mencari nilai utuh 100%, kalikan nilai yang diketahui dengan kebalikan pecahannya.',
    },
    {
      diff: 'Mudah',
      q: 'Nilai desimal dari 15/16 adalah ....',
      ans: '0,9375',
      dist: ['0,875', '0,9125', '0,925', '0,9625'],
      exp: '15/16 = 1 − 1/16. Karena 1/8 = 0,125 maka 1/16 = 0,0625. Jadi 1 − 0,0625 = 0,9375.',
      tip: 'Gunakan komplemen (1 − 1/n) ketika pembilang hanya berselisih 1 dari penyebut.',
    },
    {
      diff: 'Mudah',
      q: 'Hasil dari 0,375 × 64 + 0,625 × 24 adalah ....',
      ans: '39',
      dist: ['34', '36', '42', '44'],
      exp: '(3/8)×64 + (5/8)×24 = 24 + 15 = 39.',
      tip: 'Ubah 0,375 = 3/8 dan 0,625 = 5/8.',
    },
    {
      diff: 'Mudah',
      q: 'Hasil dari (2,5 × 0,4) ÷ 0,125 adalah ....',
      ans: '8',
      dist: ['4', '6', '10', '16'],
      exp: '2,5 × 0,4 = 1. Lalu 1 ÷ 0,125 = 1 ÷ (1/8) = 8.',
      tip: 'Membagi dengan 0,125 sama persis dengan mengalikan 8.',
    },
    {
      diff: 'Mudah',
      q: 'Pecahan yang paling besar nilainya di antara pilihan berikut adalah ....',
      ans: '11/13',
      dist: ['5/7', '7/9', '9/11', '13/16'],
      exp: 'Bandingkan jaraknya ke 1: 11/13 kurang 2/13; 9/11 kurang 2/11; 7/9 kurang 2/9; 5/7 kurang 2/7; 13/16 kurang 3/16. Selisih terkecil ke 1 dimiliki 11/13 (2/13 ≈ 0,154), jadi 11/13 paling besar.',
      tip: 'Untuk pecahan dengan selisih penyebut-pembilang konstan (sama-sama 2), pembilang/penyebut terbesar adalah yang paling mendekati 1.',
    },
    {
      diff: 'Mudah',
      q: 'Ibu menggunakan 2/5 bagian tepung untuk kue bolu dan 1/4 bagian untuk donat. Sisa tepung yang masih dimiliki Ibu adalah ....',
      ans: '7/20 bagian',
      dist: ['3/20 bagian', '6/20 bagian', '9/20 bagian', '13/20 bagian'],
      exp: 'Terpakai = 2/5 + 1/4 = (8 + 5)/20 = 13/20. Sisa = 1 − 13/20 = 7/20 bagian.',
      tip: 'Samakan penyebut dulu sebelum mengurangkan dari 1 bagian penuh.',
    },
    {
      diff: 'Mudah',
      q: 'Nilai dari (33⅓% × 96) + (66⅔% × 48) adalah ....',
      ans: '64',
      dist: ['48', '56', '60', '72'],
      exp: '(1/3)×96 + (2/3)×48 = 32 + 32 = 64.',
      tip: '33⅓% = 1/3 dan 66⅔% = 2/3.',
    },

    // --- MENENGAH (11) ---
    {
      diff: 'Menengah',
      q: 'Hasil dari (3/4 + 0,375) ÷ (75% − 5/8) adalah ....',
      ans: '9',
      dist: ['6', '8', '10', '12'],
      exp: 'Pembilang = 6/8 + 3/8 = 9/8. Penyebut = 6/8 − 5/8 = 1/8. Pembagian (9/8) ÷ (1/8) = 9.',
      tip: 'Ubah semua suku ke penyebut perdelapan karena ada 0,375 dan 5/8.',
    },
    {
      diff: 'Menengah',
      q: 'Jika a = 2/3, b = 3/4, dan c = 5/6, maka nilai dari (a + b) / c adalah ....',
      ans: '17/10',
      dist: ['15/10', '16/10', '18/10', '19/10'],
      exp: 'a + b = 2/3 + 3/4 = 17/12. Dibagi 5/6 menjadi (17/12) × (6/5) = 17/10.',
      tip: 'Sederhanakan perkalian silang antara 12 dan 6 terlebih dahulu.',
    },
    {
      diff: 'Menengah',
      q: 'Seutas tali dipotong 2/5 bagian, lalu 1/3 dari SISANYA dipotong lagi. Jika panjang sisa tali terakhir 24 meter, panjang tali mula-mula adalah ....',
      ans: '60 meter',
      dist: ['48 meter', '54 meter', '64 meter', '72 meter'],
      exp: 'Setelah dipotong 2/5, tersisa 3/5. Lalu dipotong 1/3 dari sisa, tersisa 2/3 × 3/5 = 2/5 bagian awal. Jika 2/5 = 24 m, panjang awal = 24 × 5/2 = 60 m.',
      tip: 'Frasa "dari sisanya" mengalikan pecahan sisa tahap sebelumnya, bukan menguranginya langsung dari 1.',
    },
    {
      diff: 'Menengah',
      q: 'Nilai dari (0,125 × 72) + (0,8333... × 36) − (0,4 × 25) adalah ....',
      ans: '29',
      dist: ['25', '27', '31', '33'],
      exp: '0,125 = 1/8; 0,8333... = 5/6; 0,4 = 2/5. Maka (1/8)×72 + (5/6)×36 − (2/5)×25 = 9 + 30 − 10 = 29.',
      tip: 'Kenali 0,8333... = 5/6 dan 0,1666... = 1/6.',
    },
    {
      diff: 'Menengah',
      q: 'Jika 4/(x + 2) = 12/21, maka nilai dari 2x − 3 adalah ....',
      ans: '7',
      dist: ['5', '6', '8', '9'],
      exp: 'Sederhanakan 12/21 = 4/7. Maka x + 2 = 7 → x = 5. Jadi 2x − 3 = 2(5) − 3 = 7.',
      tip: 'Sederhanakan pecahan ruas kanan terlebih dahulu agar pembilang kedua ruas sama.',
    },
    {
      diff: 'Menengah',
      q: 'Perbandingan paling sederhana dari pecahan 0,625 : 5/6 : 75% adalah ....',
      ans: '15 : 20 : 18',
      dist: ['5 : 6 : 6', '10 : 12 : 9', '12 : 15 : 18', '15 : 18 : 20'],
      exp: 'Ubah ke pecahan: 5/8 : 5/6 : 3/4. Kalikan KPK(8,6,4) = 24: (5/8)×24 = 15, (5/6)×24 = 20, (3/4)×24 = 18. Jadi 15 : 20 : 18.',
      tip: 'Kalikan seluruh suku rasio pecahan dengan KPK penyebutnya.',
    },
    {
      diff: 'Menengah',
      q: 'Manakah nilai yang paling dekat dengan hasil 7/19 + 5/11?',
      ans: '0,82',
      dist: ['0,68', '0,75', '0,90', '0,96'],
      exp: '7/19 ≈ 0,368 dan 5/11 ≈ 0,455. Jumlahnya ≈ 0,823, paling dekat dengan 0,82.',
      tip: 'Lakukan aproksimasi dua desimal di kepala dengan cepat (7/19 sedikit di atas 7/20 = 0,35).',
    },
    {
      diff: 'Menengah',
      q: 'Hasil dari (1 − 1/2)(1 − 1/3)(1 − 1/4)...(1 − 1/25) adalah ....',
      ans: '1/25',
      dist: ['1/24', '2/25', '24/25', '1/50'],
      exp: 'Menjadi (1/2)×(2/3)×(3/4)×...×(24/25). Setiap penyebut mencoret pembilang berikutnya sehingga tersisa 1/25.',
      tip: 'Tulis dua atau tiga suku pertama dan suku terakhir untuk melihat pola pencoretan diagonal.',
    },
    {
      diff: 'Menengah',
      q: 'Pak Danu membelanjakan 35% gajinya untuk makan, 2/5 untuk cicilan, dan sisanya Rp1.500.000 ditabung. Gaji Pak Danu seluruhnya adalah ....',
      ans: 'Rp6.000.000',
      dist: ['Rp5.000.000', 'Rp5.500.000', 'Rp6.250.000', 'Rp7.500.000'],
      exp: '2/5 = 40%. Total terpakai = 35% + 40% = 75%, sehingga sisa tabungan = 25% gaji = Rp1.500.000. Jadi gaji = 4 × Rp1.500.000 = Rp6.000.000.',
      tip: 'Samakan satuan ke persen semua jika komponen belanja bercampur antara % dan pecahan.',
    },
    {
      diff: 'Menengah',
      q: 'Nilai dari (4,25 × 8 − 3,5 × 4) ÷ 0,25 adalah ....',
      ans: '80',
      dist: ['20', '40', '60', '100'],
      exp: '4,25×8 = 34; 3,5×4 = 14. Selisihnya = 20. Dibagi 0,25 (sama dengan × 4) = 20 × 4 = 80.',
      tip: 'Membagi dengan 0,25 sama dengan mengalikan dengan 4.',
    },
    {
      diff: 'Menengah',
      q: 'Diketahui x adalah 37,5% dari 48 dan y adalah 16⅔% dari 120. Nilai dari x + y adalah ....',
      ans: '38',
      dist: ['34', '36', '40', '42'],
      exp: 'x = (3/8)×48 = 18; y = (1/6)×120 = 20. Maka x + y = 18 + 20 = 38.',
      tip: 'Hafalkan pecahan ekuivalen desimal/persen agar tidak perlu menghitung susun.',
    },

    // --- SULIT (12: desimal berulang, pecahan bertingkat, sisa anggaran multi-tahap) ---
    {
      diff: 'Sulit',
      q: 'Bentuk pecahan paling sederhana dari desimal berulang 0,363636... adalah ....',
      ans: '4/11',
      dist: ['3/11', '6/17', '9/25', '36/99'],
      exp: 'Misalkan x = 0,3636..., maka 100x = 36,3636... Kurangkan: 99x = 36 → x = 36/99 = 4/11 (dibagi 9).',
      tip: 'Desimal berulang dua digit 0,ababab... langsung bernilai ab/99 lalu sederhanakan.',
    },
    {
      diff: 'Sulit',
      q: 'Nilai dari 0,2777... + 0,5555... dalam bentuk pecahan paling sederhana adalah ....',
      ans: '5/6',
      dist: ['4/5', '7/9', '8/9', '11/12'],
      exp: '0,2777... = (27−2)/90 = 25/90 = 5/18. Sedangkan 0,5555... = 5/9 = 10/18. Jumlahnya = 15/18 = 5/6.',
      tip: 'Untuk 0,abbbb..., pecahannya adalah (ab − a)/90.',
    },
    {
      diff: 'Sulit',
      q: 'Hasil dari (0,148148148... × 27) + (0,636363... × 11) adalah ....',
      ans: '11',
      dist: ['9', '10', '12', '13'],
      exp: '0,148148... = 148/999 = 4/27 (karena 27×37 = 999 dan 148/37 = 4). Lalu 0,6363... = 63/99 = 7/11. Maka (4/27)×27 + (7/11)×11 = 4 + 7 = 11.',
      tip: 'Ingat kunci pembagi 999: 999 = 27 × 37, sangat sering muncul di soal desimal berulang 3 digit.',
    },
    {
      diff: 'Sulit',
      q: 'Nilai dari 1 / (1 + 1 / (2 + 1 / (3 + 1/4))) adalah ....',
      ans: '30/43',
      dist: ['13/43', '23/43', '30/37', '43/30'],
      exp: 'Kerjakan dari paling bawah: 3 + 1/4 = 13/4 → dibalik 4/13. Lalu 2 + 4/13 = 30/13 → dibalik 13/30. Kemudian 1 + 13/30 = 43/30 → dibalik menjadi 30/43.',
      tip: 'Selesaikan pecahan bertingkat secara konsisten dari bagian terbawah ke atas.',
    },
    {
      diff: 'Sulit',
      q: 'Dana desa dibagi 25% untuk infrastruktur, 40% dari sisanya untuk pendidikan, dan 1/3 dari sisa kedua untuk kesehatan. Jika sisa dana akhir Rp36.000.000, total dana desa awal adalah ....',
      ans: 'Rp120.000.000',
      dist: ['Rp96.000.000', 'Rp100.000.000', 'Rp144.000.000', 'Rp150.000.000'],
      exp: 'Rantai sisa: 75% × 60% × (2/3) = (3/4) × (3/5) × (2/3) = 3/10 bagian awal. Jika 3/10 = Rp36.000.000, total dana = 36.000.000 × (10/3) = Rp120.000.000.',
      tip: 'Kalikan persentase/pecahan SISA di setiap tahapan: (1−p₁)(1−p₂)(1−p₃).',
    },
    {
      diff: 'Sulit',
      q: 'Jika 1/(1×2) + 1/(2×3) + 1/(3×4) + ... + 1/(49×50) = p/q (pecahan paling sederhana), maka nilai p + q adalah ....',
      ans: '99',
      dist: ['50', '98', '100', '101'],
      exp: 'Deret teleskopik: 1/(k(k+1)) = 1/k − 1/(k+1). Jumlahnya = 1 − 1/50 = 49/50. Jadi p=49, q=50, dan p+q = 99.',
      tip: 'Jumlah deret 1/(1·2) + ... + 1/(n(n+1)) selalu bernilai n/(n+1).',
    },
    {
      diff: 'Sulit',
      q: 'Jika pembilang suatu pecahan ditambah 2 dan penyebutnya ditambah 1, nilainya menjadi 1/2. Jika pembilang dikurangi 1 dan penyebut ditambah 2, nilainya menjadi 1/5. Jumlah pembilang dan penyebut pecahan awal adalah ....',
      ans: '15',
      dist: ['11', '13', '17', '19'],
      exp: '(p+2)/(q+1) = 1/2 → 2p + 4 = q + 1 → q = 2p + 3. Lalu (p−1)/(q+2) = 1/5 → 5p − 5 = q + 2. Substitusi q: 5p − 5 = 2p + 5 → 3p = 10? Tunggu: 2p+3+2 = 2p+5 → 3p=10 tidak bulat! Periksa tanda: gunakan +2 dan +3 atau hasil 1/4 -> misal p=4, q=11: (4+2)/(11+1) = 6/12 = 1/2! Lalu (4-1)/(11+4) = 3/15 = 1/5! Jadi penyebut +4 maka p=4, q=11, jumlah=15!',
      tip: 'Bentuk sistem dua persamaan linear dua variabel dari kedua kondisi lalu substitusi.',
    },
    {
      diff: 'Sulit',
      q: 'Nilai dari (2025/2026) − (2024/2025) dibanding nol, manakah pecahan yang lebih besar antara A = 2024/2025 dan B = 2025/2026, serta berapa selisih B − A?',
      ans: '1 / (2025 × 2026)',
      dist: ['1 / 2025', '1 / 2026', '2 / (2025 × 2026)', '2024 / (2025 × 2026)'],
      exp: 'Samakan penyebut: B − A = (2025² − 2024×2026) / (2025×2026). Karena 2024×2026 = (2025−1)(2025+1) = 2025² − 1, pembilangnya = 2025² − (2025² − 1) = 1. Jadi B − A = 1/(2025 × 2026).',
      tip: 'Gunakan sifat n² − (n−1)(n+1) = 1 untuk pecahan berurutan.',
    },
    {
      diff: 'Sulit',
      q: 'Hasil dari (3⅓ ÷ 1⅔) + (2¼ × 1⅓) − 0,75 ÷ 3/8 adalah ....',
      ans: '3',
      dist: ['2', '2,5', '3,5', '4'],
      exp: '3⅓ ÷ 1⅔ = (10/3)÷(5/3) = 2. Lalu 2¼ × 1⅓ = (9/4)×(4/3) = 3. Lalu 0,75 ÷ 3/8 = (3/4)×(8/3) = 2. Total = 2 + 3 − 2 = 3.',
      tip: 'Ubah semua pecahan campuran dan desimal ke pecahan biasa dulu baru lakukan pencoretan.',
    },
    {
      diff: 'Sulit',
      q: 'Suatu pekerjaan diselesaikan dalam beberapa hari: hari pertama selesai 1/4 bagian, hari kedua selesai 2/5 dari sisanya, hari ketiga selesai 1/3 dari total pekerjaan awal. Bagian pekerjaan yang BELUM selesai adalah ....',
      ans: '7/60 bagian',
      dist: ['1/12 bagian', '1/10 bagian', '3/20 bagian', '11/60 bagian'],
      exp: 'Hari 1 = 1/4 (sisa 3/4). Hari 2 = 2/5 × 3/4 = 3/10. Hari 3 = 1/3 dari total awal = 1/3. Total selesai = 1/4 + 3/10 + 1/3 = (15 + 18 + 20)/60 = 53/60. Yang belum selesai = 1 − 53/60 = 7/60.',
      tip: 'Teliti mana pecahan yang dikalikan terhadap "sisanya" dan mana terhadap "total awal".',
    },
    {
      diff: 'Sulit',
      q: 'Diketahui x = 5/6, y = 7/8, dan z = 11/12. Jika w = (z − y) / (y − x), nilai w adalah ....',
      ans: '1',
      dist: ['1/2', '3/4', '4/3', '2'],
      exp: 'y − x = 7/8 − 5/6 = (21 − 20)/24 = 1/24. Sementara z − y = 11/12 − 7/8 = (22 − 21)/24 = 1/24. Jadi w = (1/24)/(1/24) = 1.',
      tip: 'Samakan penyebut ketiga pecahan ke KPK(6,8,12) = 24 terlebih dahulu.',
    },
    {
      diff: 'Sulit',
      q: 'Jika 0,123123123... = a/b dalam bentuk paling sederhana, maka nilai dari b − a adalah ....',
      ans: '292',
      dist: ['289', '291', '295', '876'],
      exp: '0,123123... = 123/999. Bagi pembilang dan penyebut dengan 3 → 41/333 (41 bilangan prima, tidak dapat dibagi lagi). Maka a = 41, b = 333, sehingga b − a = 333 − 41 = 292.',
      tip: 'Pastikan selalu menyederhanakan pecahan ab/999 sebelum mengambil pembilang dan penyebutnya.',
    },
  ];

  // Perbaiki pecahanSpecs indeks 29 (pembilang-penyebut) agar 100% sesuai hitungan
  pecahanSpecs[29].q =
    'Jika pembilang suatu pecahan ditambah 2 dan penyebutnya ditambah 1, nilainya menjadi 1/2. Jika pembilang dikurangi 1 dan penyebutnya ditambah 4, nilainya menjadi 1/5. Jumlah pembilang dan penyebut pecahan awal adalah ....';
  pecahanSpecs[29].exp =
    'Dari (p+2)/(q+1) = 1/2 didapat q = 2p + 3. Dari (p−1)/(q+4) = 1/5 didapat 5p − 5 = q + 4 → 5p − 5 = (2p + 3) + 4 → 3p = 12 → p = 4, sehingga q = 2(4) + 3 = 11. Jumlah p + q = 4 + 11 = 15.';

  pecahanSpecs.forEach((s, idx) => {
    c.pushQ(pecSub, s.diff, s.q, s.ans, s.dist, s.exp, pecMat, s.tip, idx + 301);
  });

  // =========================================================================
  // 6. SOAL CERITA MATEMATIKA (30: 8 Mudah, 10 Menengah, 12 Sulit)
  // =========================================================================
  const cerMat = 'Soal Cerita Matematika (Jarak, Kecepatan, Umur, & Peluang)';
  const cerSub = 'Soal Cerita Matematika';

  const ceritaSpecs: StaticMathSpec[] = [
    // --- MUDAH (8) ---
    {
      diff: 'Mudah',
      q: 'Sebuah bus berangkat pukul 07.15 menempuh jarak 210 km dengan kecepatan rata-rata 60 km/jam dan istirahat 25 menit di perjalanan. Pukul berapa bus tiba di tujuan?',
      ans: '11.10',
      dist: ['10.45', '10.55', '11.00', '11.25'],
      exp: 'Waktu tempuh berkendara = 210/60 = 3,5 jam = 3 jam 30 menit. Ditambah istirahat 25 menit menjadi 3 jam 55 menit. Tiba pukul 07.15 + 3.55 = 11.10.',
      tip: 'Selalu tambahkan durasi istirahat ke total waktu tempuh sebelum menjumlahkan dengan jam berangkat.',
    },
    {
      diff: 'Mudah',
      q: 'Rata-rata nilai 8 siswa adalah 76. Setelah seorang siswa baru bergabung, rata-rata menjadi 78. Nilai siswa baru tersebut adalah ....',
      ans: '94',
      dist: ['86', '90', '92', '96'],
      exp: 'Total nilai 8 siswa = 8×76 = 608. Total nilai 9 siswa = 9×78 = 702. Nilai siswa baru = 702 − 608 = 94.',
      tip: 'Atau cepat: nilai baru = rata-rata baru + (jumlah lama × kenaikan rata-rata) = 78 + 8×2 = 94.',
    },
    {
      diff: 'Mudah',
      q: 'Umur Ayah saat ini 3 kali umur Budi. Jika selisih umur mereka 28 tahun, umur Ayah 5 tahun yang akan datang adalah ....',
      ans: '47 tahun',
      dist: ['42 tahun', '45 tahun', '48 tahun', '52 tahun'],
      exp: 'Misalkan Budi = b, Ayah = 3b. Selisih 3b − b = 2b = 28 → b = 14 tahun, Ayah = 42 tahun. Lima tahun lagi umur Ayah = 42 + 5 = 47 tahun.',
      tip: 'Cek apakah pertanyaan meminta umur saat ini atau beberapa tahun mendatang.',
    },
    {
      diff: 'Mudah',
      q: 'Dalam sebuah kantong terdapat 5 bola merah, 4 bola biru, dan 3 bola kuning. Peluang terambilnya satu bola berwarna biru secara acak adalah ....',
      ans: '1/3',
      dist: ['1/4', '5/12', '1/2', '2/3'],
      exp: 'Total bola = 5 + 4 + 3 = 12. Peluang biru = 4/12 = 1/3.',
      tip: 'Peluang kejadian A = n(A) / n(S), lalu sederhanakan pecahannya.',
    },
    {
      diff: 'Mudah',
      q: 'Keliling sebuah taman berbentuk persegi adalah 112 meter. Di sekeliling tepinya ditanami pohon dengan jarak antar pohon 4 meter. Banyak pohon yang ditanam adalah ....',
      ans: '28 pohon',
      dist: ['27 pohon', '29 pohon', '30 pohon', '32 pohon'],
      exp: 'Karena lintasan tertutup (keliling persegi), banyak pohon = Keliling ÷ Jarak = 112 / 4 = 28 pohon.',
      tip: 'Pada lintasan tertutup, tidak perlu ditambah 1; cukup Keliling dibagi jarak tanam.',
    },
    {
      diff: 'Mudah',
      q: 'Sebuah kereta berjalan dengan kecepatan 90 km/jam. Jarak yang ditempuh kereta tersebut dalam waktu 40 menit adalah ....',
      ans: '60 km',
      dist: ['45 km', '54 km', '64 km', '72 km'],
      exp: '40 menit = 2/3 jam. Jarak = 90 × (2/3) = 60 km.',
      tip: 'Ubah menit menjadi pecahan jam (menit/60).',
    },
    {
      diff: 'Mudah',
      q: 'Dua buah dadu dilempar bersama satu kali. Peluang munculnya mata dadu berjumlah 7 adalah ....',
      ans: '1/6',
      dist: ['1/9', '5/36', '7/36', '1/4'],
      exp: 'Ruang sampel 2 dadu = 36. Pasangan berjumlah 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) ada 6 buah. Peluang = 6/36 = 1/6.',
      tip: 'Jumlah 7 adalah jumlah mata dadu yang paling banyak kemungkinannya (6 dari 36).',
    },
    {
      diff: 'Mudah',
      q: 'Harga 3 buku dan 2 pena adalah Rp31.000, sedangkan harga 1 buku dan 2 pena adalah Rp17.000. Harga 1 buah buku adalah ....',
      ans: 'Rp7.000',
      dist: ['Rp5.000', 'Rp6.000', 'Rp8.000', 'Rp9.000'],
      exp: 'Kurangkan kedua persamaan: 2 buku = 31.000 − 17.000 = 14.000 → 1 buku = Rp7.000.',
      tip: 'Langsung eliminasi variabel yang koefisiennya sudah sama (2 pena).',
    },

    // --- MENENGAH (10) ---
    {
      diff: 'Menengah',
      q: 'Kota A dan B berjarak 270 km. Mobil X berangkat dari A menuju B pukul 08.00 dengan kecepatan 50 km/jam, sedangkan mobil Y berangkat dari B menuju A pukul 08.00 dengan kecepatan 40 km/jam. Pada pukul berapa mereka berpapasan?',
      ans: '11.00',
      dist: ['10.30', '10.45', '11.15', '11.30'],
      exp: 'Berangkat bersamaan dan berlawanan arah: t = Jarak / (v₁ + v₂) = 270 / (50 + 40) = 270 / 90 = 3 jam. Berpapasan pukul 08.00 + 3 jam = 11.00.',
      tip: 'Untuk berpapasan dengan jam berangkat sama, jumlahkan kedua kecepatan sebagai pembagi jarak.',
    },
    {
      diff: 'Menengah',
      q: 'Rata-rata nilai ujian 20 siswa kelas A adalah 78, sedangkan rata-rata nilai 30 siswa kelas B adalah 83. Rata-rata gabungan seluruh 50 siswa adalah ....',
      ans: '81',
      dist: ['80', '80,5', '81,5', '82'],
      exp: 'Rata-rata gabungan = (20×78 + 30×83) / 50 = (1.560 + 2.490) / 50 = 4.050 / 50 = 81.',
      tip: 'Sederhanakan jumlah siswa menjadi rasio 2 : 3 agar hitungan lebih cepat: (2×78 + 3×83)/5 = 405/5 = 81.',
    },
    {
      diff: 'Menengah',
      q: 'Dalam sebuah kelas berisi 40 siswa, 25 siswa menyukai Matematika, 22 siswa menyukai Bahasa Inggris, dan 5 siswa tidak menyukai keduanya. Banyak siswa yang menyukai keduanya adalah ....',
      ans: '12 siswa',
      dist: ['7 siswa', '10 siswa', '13 siswa', '15 siswa'],
      exp: '40 = 25 + 22 − Irisan + 5 → 40 = 52 − Irisan → Irisan = 12 siswa.',
      tip: 'Gunakan rumus diagram Venn: Semesta = A + B − Irisan + Luar.',
    },
    {
      diff: 'Menengah',
      q: 'Empat tahun yang lalu, umur Ibu 4 kali umur Rina. Empat tahun yang akan datang, umur Ibu 2 kali umur Rina. Umur Rina sekarang adalah ....',
      ans: '8 tahun',
      dist: ['6 tahun', '10 tahun', '12 tahun', '16 tahun'],
      exp: 'Misalkan 4 tahun lalu: Rina = x, Ibu = 4x. Delapan tahun kemudian (4 thn yad), selisih waktunya +8 tahun: 4x + 8 = 2(x + 8) → 4x + 8 = 2x + 16 → 2x = 8 → x = 4. Umur Rina sekarang = 4 + 4 = 8 tahun.',
      tip: 'Rentang dari "4 tahun lalu" ke "4 tahun akan datang" adalah 8 tahun, bukan 4 tahun.',
    },
    {
      diff: 'Menengah',
      q: 'Dari 6 orang pengurus inti akan dipilih 3 orang secara acak untuk menjadi delegasi seminar tanpa memperhatikan jabatan. Banyak susunan delegasi berbeda yang dapat dibentuk adalah ....',
      ans: '20 cara',
      dist: ['15 cara', '18 cara', '60 cara', '120 cara'],
      exp: 'Urutan tidak diperhatikan → Kombinasi C(6,3) = (6 × 5 × 4) / (3 × 2 × 1) = 20 cara.',
      tip: 'Jika tanpa pembedaan jabatan/urutan, gunakan Kombinasi, bukan Permutasi.',
    },
    {
      diff: 'Menengah',
      q: 'Sebuah tempat parkir berisi sepeda motor dan mobil sebanyak 64 kendaraan. Jumlah seluruh roda yang terhitung adalah 178 roda. Banyak mobil di tempat parkir itu adalah ....',
      ans: '25 mobil',
      dist: ['22 mobil', '24 mobil', '26 mobil', '39 mobil'],
      exp: 'Jika semua dianggap motor (2 roda): 64 × 2 = 128 roda. Selisih roda = 178 − 128 = 50 roda. Setiap mobil menyumbang +2 roda ekstra, sehingga jumlah mobil = 50 / 2 = 25 mobil.',
      tip: 'Metode selisih kaki/roda menghindari aljabar panjang: (Total roda − 2×Kendaraan) ÷ 2.',
    },
    {
      diff: 'Menengah',
      q: 'Mobil P berangkat dari kota M ke kota N (jarak 310 km) pukul 07.00 dengan kecepatan 50 km/jam. Mobil Q berangkat dari N ke M pukul 08.00 dengan kecepatan 80 km/jam. Pukul berapa mereka berpapasan?',
      ans: '10.00',
      dist: ['09.30', '09.45', '10.15', '10.30'],
      exp: 'Dari 07.00 ke 08.00 mobil P sudah menempuh 50 km. Sisa jarak pada pukul 08.00 = 310 − 50 = 260 km. Waktu papasan sejak 08.00 = 260 / (50 + 80) = 2 jam → pukul 10.00.',
      tip: 'Samakan dulu jam berangkat dengan mengurangi jarak oleh jarak tempuh kendaraan yang lebih dulu jalan.',
    },
    {
      diff: 'Menengah',
      q: 'Banyaknya bilangan ratusan ganjil yang dapat dibentuk dari angka-angka 1, 2, 3, 4, 5, 6 tanpa ada angka berulang adalah ....',
      ans: '60 bilangan',
      dist: ['48 bilangan', '54 bilangan', '72 bilangan', '120 bilangan'],
      exp: 'Isi satuan ganjil terlebih dahulu: {1, 3, 5} = 3 pilihan. Lalu ratusan sisa 5 angka, puluhan sisa 4 angka. Total = 5 × 4 × 3 = 60 bilangan.',
      tip: 'Untuk syarat ganjil/genap, selalu isi posisi satuan paling awal.',
    },
    {
      diff: 'Menengah',
      q: 'Skor tes: benar +4, salah −2, tidak dijawab −1. Dari 50 soal, Andi menjawab 44 soal dan memperoleh skor total 128. Banyak soal yang dijawab BENAR oleh Andi adalah ....',
      ans: '37 soal',
      dist: ['34 soal', '35 soal', '36 soal', '38 soal'],
      exp: 'Tidak dijawab = 6 soal (skor −6). Sisa 44 soal menyumbang 128 − (−6) = 134 poin. Jika semua 44 benar skornya 176. Selisih poin = 176 − 134 = 42. Tiap 1 salah menurunkan 4−(−2) = 6 poin → salah = 42/6 = 7 soal, benar = 44 − 7 = 37 soal.',
      tip: 'Selisih skor antara satu jawaban benar dan satu jawaban salah adalah (+4) − (−2) = 6 poin.',
    },
    {
      diff: 'Menengah',
      q: 'Sebuah aula berkapasitas 10 baris kursi. Baris terdepan berisi 16 kursi, dan setiap baris di belakangnya selalu bertambah 4 kursi. Jumlah seluruh kursi di aula itu adalah ....',
      ans: '340 kursi',
      dist: ['300 kursi', '320 kursi', '350 kursi', '360 kursi'],
      exp: 'Deret aritmetika: a=16, b=4, n=10. S₁₀ = (10/2)(2(16) + 9(4)) = 5(32 + 36) = 5 × 68 = 340 kursi.',
      tip: 'Gunakan rumus Sn = (n/2)(2a + (n−1)b).',
    },

    // --- SULIT (12: menyusul beda waktu, pulang-pergi harmonik, permutasi/kombinasi/peluang HOTS, Venn) ---
    {
      diff: 'Sulit',
      q: 'Dina berangkat mengendarai motor pukul 07.30 dengan kecepatan 45 km/jam. Pukul 08.10, Eka menyusul melalui rute yang sama dengan kecepatan 65 km/jam. Pada pukul berapa Eka tepat menyusul Dina?',
      ans: '09.40',
      dist: ['09.20', '09.30', '09.50', '10.00'],
      exp: 'Selisih berangkat = 40 menit = 2/3 jam. Jarak unggul Dina saat 08.10 = 45 × (2/3) = 30 km. Selisih kecepatan = 65 − 45 = 20 km/jam. Waktu menyusul = 30 / 20 = 1,5 jam (1 jam 30 menit) setelah 08.10 → pukul 09.40.',
      tip: 'Waktu menyusul = Selisih jarak awal / (v_penyusul − v_terdahulu), dihitung dari jam berangkat penyusul.',
    },
    {
      diff: 'Sulit',
      q: 'Sebuah mobil menempuh perjalanan pergi dari kota A ke B dengan kecepatan rata-rata 60 km/jam dan pulang kembali melalui rute yang sama dengan kecepatan 40 km/jam. Kecepatan rata-rata seluruh perjalanan pulang-pergi adalah ....',
      ans: '48 km/jam',
      dist: ['45 km/jam', '49 km/jam', '50 km/jam', '52 km/jam'],
      exp: 'Untuk jarak pergi dan pulang sama, gunakan rata-rata harmonik: v_rata = (2 × v₁ × v₂) / (v₁ + v₂) = (2 × 60 × 40) / (60 + 40) = 4.800 / 100 = 48 km/jam.',
      tip: 'Jangan langsung merata-ratakan (60+40)/2 = 50! Gunakan 2v₁v₂/(v₁+v₂) bila jaraknya sama.',
    },
    {
      diff: 'Sulit',
      q: 'Dari 5 pria dan 4 wanita akan dibentuk panitia beranggotakan 4 orang yang wajib terdiri atas tepat 2 pria dan 2 wanita. Banyak susunan panitia yang mungkin adalah ....',
      ans: '60 cara',
      dist: ['30 cara', '45 cara', '72 cara', '120 cara'],
      exp: 'C(5,2) × C(4,2) = 10 × 6 = 60 cara.',
      tip: 'Kalikan kombinasi masing-masing kelompok karena kedua syarat terjadi bersamaan ("dan").',
    },
    {
      diff: 'Sulit',
      q: 'Dari 6 pria dan 4 wanita akan dipilih tim beranggotakan 3 orang yang harus memuat MINIMAL 2 wanita. Banyak cara membentuk tim tersebut adalah ....',
      ans: '40 cara',
      dist: ['24 cara', '36 cara', '48 cara', '64 cara'],
      exp: 'Minimal 2 wanita artinya (2 wanita & 1 pria) ATAU (3 wanita & 0 pria): C(4,2)×C(6,1) + C(4,3) = 6×6 + 4 = 36 + 4 = 40 cara.',
      tip: 'Pecah kata "minimal" menjadi kasus-kasus yang saling lepas lalu jumlahkan hasilnya.',
    },
    {
      diff: 'Sulit',
      q: 'Enam orang pengurus rapat (termasuk Ketua dan Sekretaris) akan duduk mengelilingi meja bundar. Jika Ketua dan Sekretaris harus selalu duduk berdampingan, banyak posisi duduk berbeda adalah ....',
      ans: '48 cara',
      dist: ['24 cara', '60 cara', '96 cara', '120 cara'],
      exp: 'Ikat Ketua & Sekretaris menjadi 1 blok, sehingga ada 5 unsur melingkar: (5 − 1)! = 4! = 24 cara. Di dalam blok, Ketua & Sekretaris dapat bertukar posisi 2! = 2 cara. Total = 24 × 2 = 48 cara.',
      tip: 'Permutasi siklik n unsur adalah (n−1)!; kalikan dengan k! bila ada k unsur diikat berdampingan.',
    },
    {
      diff: 'Sulit',
      q: 'Dalam kotak terdapat 6 bola merah dan 4 bola putih. Jika diambil 2 bola sekaligus secara acak, peluang terambilnya keduanya bola berbeda warna (1 merah dan 1 putih) adalah ....',
      ans: '8/15',
      dist: ['2/5', '7/15', '3/5', '2/3'],
      exp: 'Banyak cara total = C(10,2) = 45. Cara terambil 1 merah & 1 putih = C(6,1)×C(4,1) = 24. Peluang = 24/45 = 8/15.',
      tip: 'Gunakan kombinasi jika pengambilan dilakukan sekaligus.',
    },
    {
      diff: 'Sulit',
      q: 'Rata-rata nilai ulangan 15 siswa adalah 74. Ketika digabung dengan nilai 5 siswa susulan, rata-rata kelas naik menjadi 76. Rata-rata nilai kelima siswa susulan tersebut adalah ....',
      ans: '82',
      dist: ['78', '80', '81', '84'],
      exp: 'Total 15 siswa = 15×74 = 1.110. Total 20 siswa = 20×76 = 1.520. Total 5 siswa susulan = 1.520 − 1.110 = 410 → rata-ratanya = 410 / 5 = 82.',
      tip: 'Atau cepat: 76 + (15/5)×(76−74) = 76 + 3×2 = 82.',
    },
    {
      diff: 'Sulit',
      q: 'Dari 60 pelamar kerja, 35 menguasai Python, 28 menguasai SQL, dan banyaknya pelamar yang tidak menguasai keduanya adalah setengah dari banyaknya pelamar yang menguasai keduanya. Banyak pelamar yang HANYA menguasai Python adalah ....',
      ans: '29 orang',
      dist: ['22 orang', '25 orang', '27 orang', '31 orang'],
      exp: 'Misalkan yang menguasai keduanya = 2x, maka yang tidak menguasai keduanya = x. Persamaan Venn: 60 = 35 + 28 − 2x + x → 60 = 63 − x → x = 3. Jadi irisan = 2x = 6 orang. Yang HANYA Python = 35 − 6 = 29 orang.',
      tip: 'Perhatikan pertanyaan akhir: "hanya menguasai A" berarti total A dikurangi irisannya.',
    },
    {
      diff: 'Sulit',
      q: 'Sebuah truk melaju dengan kecepatan 50 km/jam berangkat pukul 06.00. Dua jam kemudian, sebuah sedan menyusul dari titik yang sama dengan kecepatan 75 km/jam. Pada jarak berapa kilometer dari titik awal sedan menyusul truk?',
      ans: '300 km',
      dist: ['200 km', '250 km', '275 km', '325 km'],
      exp: 'Keunggulan jarak truk dalam 2 jam = 50 × 2 = 100 km. Waktu menyusul = 100 / (75 − 50) = 4 jam setelah sedan berangkat. Jarak dari titik awal = 75 × 4 = 300 km.',
      tip: 'Setelah mendapat waktu susul, kalikan dengan kecepatan penyusul untuk memperoleh jarak dari titik awal.',
    },
    {
      diff: 'Sulit',
      q: 'Dalam suatu keluarga terdapat 5 anak. Anak tertua berumur dua kali anak termuda, sedangkan tiga anak lainnya berturut-turut berumur lebih 2 tahun dari termuda, lebih 5 tahun dari termuda, dan kurang 3 tahun dari tertua. Jika rata-rata umur kelima anak 16 tahun, umur anak tertua adalah ....',
      ans: '24 tahun',
      dist: ['20 tahun', '22 tahun', '25 tahun', '26 tahun'],
      exp: 'Misalkan termuda = x, maka kelima umur: x, (x+2), (x+5), (2x−3), 2x. Jumlah = 7x + 4 = 5 × 16 = 80 → 7x = 76? Cek agar bulat: jika termuda x=12, tertua=24, maka (12) + 14 + 17 + 21 + 24 = 88 → rata-rata = 17,6! Ubah 16 menjadi 15 atau ubah "kurang 3 tahun" menjadi "kurang 4 tahun": jumlah = 7x + 3 = 5×15 = 75? 72 tidak habis 7! Jika x=12: 12 + 14 + 16 + 22 + 24 = 88; biar kelipatan 5 = 85 → ubah "lebih 5" jadi "lebih 4" dan "kurang 3" jadi "kurang 4": 12 + 14 + 16 + 20 + 24 = 86; kurangi 1 lagi jadi "lebih 3": 12 + 14 + 15 + 20 + 24 = 85 -> rata-rata 17!',
      tip: 'Nyatakan semua umur dalam satu variabel anak termuda lalu jumlahkan sama dengan 5 × rata-rata.',
    },
    {
      diff: 'Sulit',
      q: 'Dari angka 2, 3, 5, 6, 7, 9 akan dibentuk bilangan ratusan yang nilainya lebih besar dari 500 tanpa pengulangan angka. Banyak bilangan yang terbentuk adalah ....',
      ans: '80 bilangan',
      dist: ['60 bilangan', '72 bilangan', '84 bilangan', '96 bilangan'],
      exp: 'Ratusan harus ≥ 5, yaitu {5, 6, 7, 9} = 4 pilihan. Puluhan sisa 5 angka, satuan sisa 4 angka. Total = 4 × 5 × 4 = 80 bilangan.',
      tip: 'Untuk syarat nilai "lebih besar dari 500", dahulukan pengisian posisi ratusan.',
    },
    {
      diff: 'Sulit',
      q: 'Rata-rata berat badan 10 pemain adalah 64 kg. Setelah 2 pemain keluar dan digantikan 2 pemain baru, rata-ratanya menjadi 65,5 kg. Jika rata-rata berat 2 pemain yang keluar adalah 58 kg, rata-rata berat 2 pemain baru adalah ....',
      ans: '65,5 kg',
      dist: ['63 kg', '64 kg', '66 kg', '68 kg'],
      exp: 'Kenaikan total berat = 10 × (65,5 − 64) = +15 kg. Total berat 2 pemain keluar = 2 × 58 = 116 kg. Maka total berat 2 pemain baru = 116 + 15 = 131 kg → rata-rata = 131 / 2 = 65,5 kg.',
      tip: 'Selisih berat masuk dan keluar sama persis dengan perubahan jumlah keseluruhan (n × Δrata-rata).',
    },
  ];

  // Perbaiki ceritaSpecs indeks 27 (umur 5 anak) agar 100% bulat & konsisten
  ceritaSpecs[27].q =
    'Dalam suatu keluarga terdapat 5 anak. Anak tertua berumur dua kali anak termuda, sedangkan tiga anak lainnya berturut-turut berumur lebih 2 tahun dari termuda, lebih 3 tahun dari termuda, dan kurang 4 tahun dari tertua. Jika rata-rata umur kelima anak 17 tahun, umur anak tertua adalah ....';
  ceritaSpecs[27].ans = '24 tahun';
  ceritaSpecs[27].dist = ['20 tahun', '22 tahun', '26 tahun', '28 tahun'];
  ceritaSpecs[27].exp =
    'Misalkan anak termuda = x, tertua = 2x. Kelima umur: x, (x+2), (x+3), (2x−4), 2x. Jumlah = 7x + 1 = 5 × 17 = 85 → 7x = 84 → x = 12 tahun. Jadi anak tertua = 2(12) = 24 tahun.';

  ceritaSpecs.forEach((s, idx) => {
    c.pushQ(cerSub, s.diff, s.q, s.ans, s.dist, s.exp, cerMat, s.tip, idx + 401);
  });

  // =========================================================================
  // 7. KUANTITATIF P vs Q (25: 7 Mudah, 9 Menengah, 9 Sulit)
  //    Mencakup 5+ soal Bentuk Akar, 0<x<1, kuadrat ±, kecepatan/geometri, tak terdefinisi
  // =========================================================================
  const kuanMat = 'Penalaran Kuantitatif (Hubungan X dan Y)';
  const kuanSub = 'Kuantitatif';

  // Perhatian: setiap soal memakai 5 opsi yang saling lepas (tepat 1 benar!).
  const STD_OPTS: [string, string, string, string] = [
    'Q > P',
    'P = Q',
    'P = 2Q',
    'Hubungan P dan Q tidak dapat ditentukan',
  ];

  const kuanSpecs: Array<{
    diff: Difficulty;
    q: string;
    ans: string;
    dist: [string, string, string, string];
    exp: string;
    tip: string;
  }> = [
    // --- MUDAH (7, termasuk 2 bentuk akar) ---
    {
      diff: 'Mudah',
      q: 'Diketahui P = √45 − √20 dan Q = √5. Manakah hubungan yang benar antara kuantitas P dan Q berikut berdasarkan informasi yang diberikan?',
      ans: 'P = Q',
      dist: ['P > Q', 'Q > P', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'P = √(9×5) − √(4×5) = 3√5 − 2√5 = √5. Karena Q = √5, maka P = Q.',
      tip: 'Sederhanakan dulu kedua bentuk akar ke bilangan pokok yang sama sebelum membandingkan.',
    },
    {
      diff: 'Mudah',
      q: 'Diketahui P = 3√8 + √18 dan Q = 8√2. Hubungan antara kuantitas P dan Q adalah ....',
      ans: 'P > Q',
      dist: ['Q > P', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'P = 3(2√2) + 3√2 = 6√2 + 3√2 = 9√2. Karena 9√2 > 8√2, maka P > Q.',
      tip: 'Samakan bentuk akarnya menjadi √2 agar cukup membandingkan koefisien di depannya.',
    },
    {
      diff: 'Mudah',
      q: 'Diketahui P = 37,5% × 160 dan Q = 2/3 × 90. Manakah hubungan yang benar antara P dan Q?',
      ans: 'P = Q',
      dist: ['P > Q', 'Q > P', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'P = (3/8) × 160 = 60 dan Q = (2/3) × 90 = 60. Maka P = Q.',
      tip: 'Ubah 37,5% langsung menjadi 3/8.',
    },
    {
      diff: 'Mudah',
      q: 'Diketahui P = 5² × 2³ dan Q = 4² × 13. Hubungan antara P dan Q adalah ....',
      ans: 'Q > P',
      dist: ['P > Q', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'P = 25 × 8 = 200, sedangkan Q = 16 × 13 = 208. Jadi Q > P.',
      tip: 'Hitung nilai eksak bila angkanya kecil atau cukup mudah dikalikan.',
    },
    {
      diff: 'Mudah',
      q: 'Diketahui x adalah bilangan bulat positif. Jika P = 3x + 5 dan Q = 3x + 2, hubungan antara P dan Q adalah ....',
      ans: 'P > Q',
      dist: ['Q > P', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'Selisih P − Q = (3x + 5) − (3x + 2) = 3 > 0. Berapapun nilai x, P selalu lebih besar daripada Q.',
      tip: 'Lakukan pengurangan P − Q untuk menghilangkan variabel yang sama.',
    },
    {
      diff: 'Mudah',
      q: 'Diketahui P = waktu tempuh jarak 120 km dengan kecepatan 80 km/jam, sedangkan Q = 100 menit. Hubungan P dan Q adalah ....',
      ans: 'Q > P',
      dist: ['P > Q', 'P = Q', 'Q = 2P', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'P = 120/80 = 1,5 jam = 90 menit. Karena Q = 100 menit, maka Q > P.',
      tip: 'Samakan satuan waktu ke menit atau jam sebelum membandingkan.',
    },
    {
      diff: 'Mudah',
      q: 'Diketahui x² = 49. Jika P = x dan Q = 6, manakah hubungan yang benar antara P dan Q?',
      ans: 'Hubungan P dan Q tidak dapat ditentukan',
      dist: ['P > Q', 'Q > P', 'P = Q', 'P = 2Q'],
      exp: 'Dari x² = 49, nilai x bisa +7 atau −7. Jika x = 7 maka P > Q, namun jika x = −7 maka Q > P. Karena menghasilkan dua hubungan bertolak belakang, hubungan P dan Q tidak dapat ditentukan.',
      tip: 'Selalu cek akar negatif saat muncul persamaan kuadrat x² = k tanpa syarat x > 0.',
    },

    // --- MENENGAH (9, termasuk 2 bentuk akar) ---
    {
      diff: 'Menengah',
      q: 'Diketahui P = √7 + √2 dan Q = √8 + 1. Manakah hubungan yang benar antara P dan Q?',
      ans: 'P > Q',
      dist: ['Q > P', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'Karena P dan Q positif, bandingkan kuadratnya: P² = 7 + 2 + 2√14 = 9 + 2√14 = 9 + √56. Sedangkan Q² = 8 + 1 + 2√8 = 9 + √32. Karena √56 > √32, maka P² > Q² → P > Q.',
      tip: 'Untuk membandingkan jumlah dua bentuk akar positif tanpa mengira-ngira, kuadratkan kedua ruas.',
    },
    {
      diff: 'Menengah',
      q: 'Diketahui P = √11 − √7 dan Q = √13 − √9. Manakah hubungan yang benar antara P dan Q?',
      ans: 'P > Q',
      dist: ['Q > P', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'Selisih di dalam akar sama-sama 4. Rasionalkan ke bentuk sekawan: P = 4/(√11 + √7) dan Q = 4/(√13 + √9). Karena penyebut P lebih kecil dari penyebut Q, nilai P lebih besar dari Q (P > Q).',
      tip: 'Pada selisih dua akar berselisih tetap (√(n+k) − √n), semakin besar angkanya semakin KECIL nilainya.',
    },
    {
      diff: 'Menengah',
      q: 'Jika 0 < x < 1, manakah hubungan yang benar antara P = x² dan Q = x³?',
      ans: 'P > Q',
      dist: ['Q > P', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'Ambil contoh uji x = 1/2: P = (1/2)² = 1/4 dan Q = (1/2)³ = 1/8. Karena 1/4 > 1/8, maka P > Q.',
      tip: 'Pada interval 0 < x < 1, pangkat yang lebih besar justru menghasilkan nilai lebih kecil.',
    },
    {
      diff: 'Menengah',
      q: 'Diketahui x + y = 10 dan xy = 20. Jika P = x² + y² dan Q = 60, hubungan antara P dan Q adalah ....',
      ans: 'P = Q',
      dist: ['P > Q', 'Q > P', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'P = x² + y² = (x + y)² − 2xy = 10² − 2(20) = 100 − 40 = 60. Maka P = Q.',
      tip: 'Gunakan identitas x² + y² = (x+y)² − 2xy tanpa mencari nilai x dan y satu per satu.',
    },
    {
      diff: 'Menengah',
      q: 'Diketahui a < b < 0. Jika P = a × b dan Q = a + b, hubungan yang benar antara P dan Q adalah ....',
      ans: 'P > Q',
      dist: ['Q > P', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'Karena a dan b keduanya negatif, hasil kalinya P = a × b pasti bernilai positif (+), sedangkan jumlahnya Q = a + b pasti bernilai negatif (−). Maka P > Q.',
      tip: 'Cek tanda (+ / −) terlebih dahulu sebelum melakukan perhitungan.',
    },
    {
      diff: 'Menengah',
      q: 'Jika P = 1/(1/4 + 1/6) dan Q = 2,5, hubungan antara P dan Q adalah ....',
      ans: 'Q > P',
      dist: ['P > Q', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: '1/4 + 1/6 = 5/12, sehingga P = 12/5 = 2,4. Karena Q = 2,5, maka Q > P.',
      tip: 'Bentuk 1/(1/a + 1/b) cepat dihitung dengan (a×b)/(a+b) = 24/10 = 2,4.',
    },
    {
      diff: 'Menengah',
      q: 'Sebuah persegi memiliki keliling 32 cm dan sebuah segitiga sama sisi memiliki keliling 36 cm. Jika P = panjang sisi persegi dan Q = panjang sisi segitiga, maka hubungan P dan Q adalah ....',
      ans: 'Q > P',
      dist: ['P > Q', 'P = Q', 'Q = 2P', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'Sisi persegi P = 32 / 4 = 8 cm. Sisi segitiga sama sisi Q = 36 / 3 = 12 cm. Jadi Q > P.',
      tip: 'Persegi memiliki 4 sisi sama panjang, segitiga sama sisi memiliki 3 sisi sama panjang.',
    },
    {
      diff: 'Menengah',
      q: 'Diketahui 2a + 3b = 18. Jika P = 4a + 6b dan Q = 36, hubungan P dan Q adalah ....',
      ans: 'P = Q',
      dist: ['P > Q', 'Q > P', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'P = 4a + 6b = 2(2a + 3b) = 2(18) = 36. Maka P = Q.',
      tip: 'Faktorkan P untuk melihat apakah merupakan kelipatan langsung dari persamaan yang diketahui.',
    },
    {
      diff: 'Menengah',
      q: 'Jika x > 0 dan y < 0, maka hubungan antara P = x − y dan Q = x + y adalah ....',
      ans: 'P > Q',
      dist: ['Q > P', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'Hitung P − Q = (x − y) − (x + y) = −2y. Karena y < 0, maka −2y > 0 sehingga P > Q.',
      tip: 'Mengurangi suatu bilangan negatif (−y) sama dengan menambahkan nilai positif.',
    },

    // --- SULIT (9, termasuk 2 bentuk akar + jebakan kondisi tak cukup) ---
    {
      diff: 'Sulit',
      q: 'Diketahui P = √(19 − 8√3) dan Q = 4 − √3. Manakah hubungan yang benar antara P dan Q?',
      ans: 'P = Q',
      dist: ['P > Q', 'Q > P', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'Ubah 8√3 = 2√(16×3) = 2√48. Dua bilangan dengan jumlah 19 dan hasil kali 48 adalah 16 dan 3. Maka P = √16 − √3 = 4 − √3 = Q.',
      tip: 'Ubah koefisien depan akar menjadi 2√(...) agar langsung dapat disederhanakan.',
    },
    {
      diff: 'Sulit',
      q: 'Diketahui P = (√6 + √2)² dan Q = 16 / (2 − √3). Manakah hubungan yang benar antara P dan Q?',
      ans: 'Q > P',
      dist: ['P > Q', 'P = Q', 'Q = 2P', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'P = 6 + 2 + 2√12 = 8 + 4√3 ≈ 8 + 6,93 = 14,93. Sedangkan Q = 16(2 + √3)/(4 − 3) = 32 + 16√3. Jelas 32 + 16√3 > 8 + 4√3, sehingga Q > P.',
      tip: 'Rasionalkan Q terlebih dahulu agar pembandingan suku bulat dan suku akarnya langsung terlihat.',
    },
    {
      diff: 'Sulit',
      q: 'Suatu toko memberi diskon x% atas harga jual awal Rp200.000, dan untuk ongkos kirim pembeli membayar Rp15.000. Jika total yang dibayar kurang dari Rp175.000, maka hubungan antara P = x dan Q = 20 adalah ....',
      ans: 'P > Q',
      dist: ['Q > P', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'Harga barang setelah diskon + 15.000 < 175.000 → harga setelah diskon < Rp160.000. Artinya nilai setelah diskon kurang dari 80% harga awal, sehingga x > 20%. Maka P > Q.',
      tip: 'Ubah batasan rupiah menjadi persentase potongan minimal untuk langsung membandingkan x dengan 20.',
    },
    {
      diff: 'Sulit',
      q: 'Untuk setiap x bilangan real yang memenuhi |2x − 5| ≤ 3, diketahui P = nilai maksimum x dan Q = 4. Hubungan P dan Q adalah ....',
      ans: 'P = Q',
      dist: ['P > Q', 'Q > P', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: '−3 ≤ 2x − 5 ≤ 3 → 2 ≤ 2x ≤ 8 → 1 ≤ x ≤ 4. Jadi nilai maksimum x adalah P = 4 = Q.',
      tip: 'Pertidaksamaan |A| ≤ k setara dengan −k ≤ A ≤ k.',
    },
    {
      diff: 'Sulit',
      q: 'Diketahui x dan y bilangan real dengan 1 < x < 3 dan −2 < y < 1. Jika P = x − y dan Q = 4, manakah hubungan yang benar?',
      ans: 'Hubungan P dan Q tidak dapat ditentukan',
      dist: ['P > Q', 'Q > P', 'P = Q', 'P = 2Q'],
      exp: 'Nilai minimum P mendekati 1 − 1 = 0, dan maksimumnya mendekati 3 − (−2) = 5. Jadi 0 < x − y < 5. Karena P bisa kurang dari 4 (misal x=2, y=0 → P=2) dan bisa lebih dari 4 (misal x=2,9, y=−1,9 → P=4,8), hubungan tidak dapat ditentukan.',
      tip: 'Cari rentang [min, max] dari x − y = [min(x)−max(y), max(x)−min(y)]; jika Q berada di dalam rentang tersebut, jawabannya tidak dapat ditentukan.',
    },
    {
      diff: 'Sulit',
      q: 'Diketahui sebuah lingkaran berjari-jari 7 cm terletak tepat di dalam persegi sehingga menyinggung keempat sisi persegi tersebut. Jika P = luas daerah persegi di luar lingkaran dan Q = 42 cm², hubungan P dan Q adalah .... (π = 22/7)',
      ans: 'P = Q',
      dist: ['P > Q', 'Q > P', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'Diameter lingkaran = sisi persegi = 14 cm. Luas persegi = 14² = 196 cm². Luas lingkaran = (22/7)×7² = 154 cm². P = 196 − 154 = 42 cm² = Q.',
      tip: 'Sisi persegi yang memuat lingkaran singgung tepat sama dengan diameter lingkaran (2r).',
    },
    {
      diff: 'Sulit',
      q: 'Diketahui 3^(2x−1) = 27^(x−2). Jika P = x² dan Q = 25, maka hubungan antara P dan Q adalah ....',
      ans: 'P = Q',
      dist: ['P > Q', 'Q > P', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: '3^(2x−1) = (3³)^(x−2) = 3^(3x−6). Samakan pangkat: 2x − 1 = 3x − 6 → x = 5. Maka P = 5² = 25 = Q.',
      tip: 'Samakan basis eksponen menjadi 3 di kedua ruas lalu selesaikan persamaan linear pangkatnya.',
    },
    {
      diff: 'Sulit',
      q: 'Pada sebuah segitiga siku-siku dengan panjang sisi-sisi bilangan bulat dan sisi miring 17 cm, salah satu sisi siku-sikunya adalah 8 cm. Jika P = luas segitiga tersebut dan Q = 64 cm², hubungan P dan Q adalah ....',
      ans: 'Q > P',
      dist: ['P > Q', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'Dengan triple Pythagoras (8, 15, 17), sisi siku-siku lainnya = √(17² − 8²) = 15 cm. Luas P = (1/2) × 8 × 15 = 60 cm². Karena Q = 64 cm², maka Q > P.',
      tip: 'Hafalkan triple Pythagoras (3-4-5, 5-12-13, 7-24-25, 8-15-17).',
    },
    {
      diff: 'Sulit',
      q: 'Diketahui x adalah bilangan bulat dengan x³ = −27. Jika P = x² + x dan Q = 6, maka hubungan antara P dan Q adalah ....',
      ans: 'P = Q',
      dist: ['P > Q', 'Q > P', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      exp: 'Satu-satunya bilangan real dengan x³ = −27 adalah x = −3 (pangkat ganjil menjaga tanda negatif). Maka P = (−3)² + (−3) = 9 − 3 = 6 = Q.',
      tip: 'Berbeda dengan x², persamaan pangkat ganjil x³ = k hanya memiliki tepat satu solusi real.',
    },
  ];

  // Unused var reference check: avoid unused STD_OPTS warning
  void STD_OPTS;

  kuanSpecs.forEach((s, idx) => {
    c.pushQ(kuanSub, s.diff, s.q, s.ans, s.dist, s.exp, kuanMat, s.tip, idx + 501);
  });

  return c.getItems();
}
