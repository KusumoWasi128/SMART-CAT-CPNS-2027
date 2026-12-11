import type { Difficulty, QuestionTableData } from '../../types';
import { buildNumericDistractors, QuestionCollector, type RawQuestion } from './tiuUtils';

function pushTabel(
  c: QuestionCollector,
  diff: Difficulty,
  question: string,
  tablePrompt: QuestionTableData,
  correctVal: number,
  offsets: number[],
  explanation: string,
  tip: string,
  seed: number,
  formatFn: (n: number) => string = (n) => String(n)
) {
  const distractors = buildNumericDistractors(correctVal, offsets, formatFn);
  c.pushQ(
    'Deret Tabel',
    diff,
    question,
    formatFn(correctVal),
    distractors,
    explanation,
    'Deret Tabel',
    tip,
    seed,
    undefined,
    undefined,
    tablePrompt
  );
}

export function buildTiuDeretTabel(): RawQuestion[] {
  const c = new QuestionCollector();

  // ================= 10 MUDAH =================
  // 1. Deret aritmetika mendatar per baris
  pushTabel(
    c,
    'Mudah',
    'Amati pola penambahan angka di setiap baris pada Tabel 1. Bilangan yang tepat menggantikan tanda tanya (?) adalah ...',
    {
      caption: 'Tabel 1 — Deret Aritmetika Mendatar',
      headers: ['K1', 'K2', 'K3', 'K4'],
      rows: [
        ['5', '9', '13', '17'],
        ['8', '14', '20', '26'],
        ['11', '19', '27', '?'],
      ],
      highlightCells: [[2, 3]],
    },
    35,
    [-4, -2, 2, 4, 6],
    'Setiap baris merupakan deret aritmetika dengan beda tetap: Baris 1 (+4), Baris 2 (+6), dan Baris 3 (+8: 11 → 19 → 27). Maka ? = 27 + 8 = 35.',
    'Periksa selisih antar kolom secara mendatar pada tiap baris terlebih dahulu.',
    101
  );

  // 2. Deret aritmetika menurun per kolom
  pushTabel(
    c,
    'Mudah',
    'Perhatikan pertumbuhan bilangan dari atas ke bawah tiap kolom pada Tabel 2 untuk menentukan nilai sel (?).',
    {
      caption: 'Tabel 2 — Deret Vertikal Tiap Kolom',
      headers: ['A', 'B', 'C'],
      rows: [
        ['7', '12', '20'],
        ['12', '19', '29'],
        ['17', '26', '38'],
        ['22', '?', '47'],
      ],
      highlightCells: [[3, 1]],
    },
    33,
    [-3, -1, 2, 4, 5],
    'Setiap kolom bertambah konstan ke bawah: Kolom A (+5), Kolom B (+7: 12 → 19 → 26), Kolom C (+9). Jadi ? = 26 + 7 = 33.',
    'Jika pola mendatar tidak seragam, uji selisih vertikal dari baris ke baris.',
    102
  );

  // 3. Penjumlahan dua kolom
  pushTabel(
    c,
    'Mudah',
    'Pada Tabel 3, setiap bilangan di kolom Hasil diperoleh melalui aturan operasi sederhana dari Kolom 1 dan Kolom 2. Nilai (?) adalah ...',
    {
      caption: 'Tabel 3 — Penjumlahan Dua Kolom',
      headers: ['Kolom 1', 'Kolom 2', 'Hasil'],
      rows: [
        ['17', '28', '45'],
        ['24', '39', '63'],
        ['36', '47', '?'],
      ],
      highlightCells: [[2, 2]],
    },
    83,
    [-4, -2, 2, 4, 6],
    'Aturan tiap baris: Hasil = Kolom 1 + Kolom 2. Cek: 17 + 28 = 45, 24 + 39 = 63. Maka Baris 3: 36 + 47 = 83.',
    'Uji operasi paling sederhana (penjumlahan atau pengurangan antar kolom) sebelum operasi rumit.',
    103
  );

  // 4. Perkalian langsung dua kolom
  pushTabel(
    c,
    'Mudah',
    'Tentukan nilai tanda tanya (?) yang tepat berdasarkan hubungan perkalian antarkolom pada Tabel 4 berikut.',
    {
      caption: 'Tabel 4 — Hubungan Perkalian Baris',
      headers: ['P', 'Q', 'R'],
      rows: [
        ['7', '8', '56'],
        ['9', '6', '54'],
        ['12', '7', '?'],
      ],
      highlightCells: [[2, 2]],
    },
    84,
    [-6, -2, 2, 5, 7],
    'Aturan baris: R = P × Q. Baris 1: 7 × 8 = 56, Baris 2: 9 × 6 = 54. Maka Baris 3: 12 × 7 = 84.',
    'Angka hasil yang jauh lebih besar mengindikasikan operasi perkalian.',
    104
  );

  // 5. Dua kali jumlah dua kolom
  pushTabel(
    c,
    'Mudah',
    'Setiap baris pada Tabel 5 mengikuti aturan hitung yang sama untuk menghasilkan Kolom C. Nilai (?) adalah ...',
    {
      caption: 'Tabel 5 — Kelipatan Jumlah Dua Kolom',
      headers: ['A', 'B', 'C'],
      rows: [
        ['6', '8', '28'],
        ['9', '5', '28'],
        ['11', '7', '?'],
      ],
      highlightCells: [[2, 2]],
    },
    36,
    [-4, -2, 2, 4, 8],
    'Aturan baris: C = 2 × (A + B). Baris 1: 2 × (6 + 8) = 28; Baris 2: 2 × (9 + 5) = 28. Baris 3: 2 × (11 + 7) = 36.',
    'Coba jumlahkan dua angka kecil lalu cek perbandingan kelipatannya terhadap kolom hasil.',
    105
  );

  // 6. Deret geometri vertikal
  pushTabel(
    c,
    'Mudah',
    'Amati rasio kelipatan vertikal pada setiap kolom di Tabel 6. Nilai bilangan pengganti (?) adalah ...',
    {
      caption: 'Tabel 6 — Deret Geometri Vertikal',
      headers: ['K1', 'K2', 'K3'],
      rows: [
        ['2', '3', '5'],
        ['6', '6', '10'],
        ['18', '12', '20'],
        ['54', '?', '40'],
      ],
      highlightCells: [[3, 1]],
    },
    24,
    [-6, -3, 3, 6, 12],
    'Kolom K1 dikali 3 tiap turun (2, 6, 18, 54); Kolom K2 dan K3 masing-masing dikali 2 tiap turun (3, 6, 12, ...). Jadi ? = 12 × 2 = 24.',
    'Periksa rasio perkalian antarkolom ketika angka melonjak cepat dari baris ke baris.',
    106
  );

  // 7. Invarian jumlah baris
  pushTabel(
    c,
    'Mudah',
    'Jumlah keempat bilangan pada setiap baris di Tabel 7 bernilai tetap sama. Tentukan nilai pengganti X.',
    {
      caption: 'Tabel 7 — Hukum Invarian Jumlah Baris',
      headers: ['C1', 'C2', 'C3', 'C4'],
      rows: [
        ['14', '16', '12', '8'],
        ['19', '11', '13', '7'],
        ['15', '17', 'X', '9'],
      ],
      highlightCells: [[2, 2]],
    },
    9,
    [-3, -2, 2, 3, 5],
    'Jumlah Baris 1 = 14 + 16 + 12 + 8 = 50. Jumlah Baris 2 = 19 + 11 + 13 + 7 = 50. Maka pada Baris 3: 15 + 17 + X + 9 = 50 → X = 50 − 41 = 9.',
    'Jumlah baris konstan sangat cepat dideteksi dengan menjumlahkan 2 baris referensi.',
    107
  );

  // 8. Invarian jumlah kolom
  pushTabel(
    c,
    'Mudah',
    'Pada Tabel 8, jumlah seluruh bilangan dalam satu kolom selalu konstan. Nilai yang tepat menggantikan Y adalah ...',
    {
      caption: 'Tabel 8 — Invarian Jumlah Kolom',
      headers: ['Tim P', 'Tim Q', 'Tim R'],
      rows: [
        ['18', '25', '12'],
        ['22', '14', '19'],
        ['15', '16', 'Y'],
        ['15', '15', '21'],
      ],
      highlightCells: [[2, 2]],
    },
    18,
    [-4, -2, 2, 4, 6],
    'Total Kolom Tim P = 18 + 22 + 15 + 15 = 70. Total Kolom Tim Q = 25 + 14 + 16 + 15 = 70. Maka pada Tim R: 12 + 19 + Y + 21 = 70 → Y = 70 − 52 = 18.',
    'Jika tidak ada pola baris yang rapi, jumlahkan tiap kolom untuk mengecek kesamaan total.',
    108
  );

  // 9. Rata-rata dua kolom luar
  pushTabel(
    c,
    'Mudah',
    'Bilangan di kolom tengah pada Tabel 9 dibentuk dengan aturan yang sama dari angka kiri dan kanannya. Nilai (?) adalah ...',
    {
      caption: 'Tabel 9 — Nilai Tengah Rata-Rata',
      headers: ['Kiri', 'Tengah', 'Kanan'],
      rows: [
        ['14', '20', '26'],
        ['23', '30', '37'],
        ['19', '?', '45'],
      ],
      highlightCells: [[2, 1]],
    },
    32,
    [-4, -2, 2, 4, 6],
    'Aturan baris: Tengah = (Kiri + Kanan) ÷ 2. Baris 1: (14 + 26) ÷ 2 = 20; Baris 2: (23 + 37) ÷ 2 = 30. Baris 3: (19 + 45) ÷ 2 = 64 ÷ 2 = 32.',
    'Jika angka tengah tepat berada di antara angka kiri dan kanan, uji rumus rata-rata.',
    109
  );

  // 10. Tabel 2 baris pasangan atas-bawah
  pushTabel(
    c,
    'Mudah',
    'Perhatikan hubungan setiap bilangan di baris atas terhadap baris bawah pada Tabel 10. Nilai pengganti (?) adalah ...',
    {
      caption: 'Tabel 10 — Transformasi Atas ke Bawah',
      headers: ['K1', 'K2', 'K3', 'K4', 'K5'],
      rows: [
        ['4', '7', '10', '13', '16'],
        ['10', '19', '28', '37', '?'],
      ],
      highlightCells: [[1, 4]],
    },
    46,
    [-5, -3, 3, 5, 8],
    'Aturan baris bawah = (3 × baris atas) − 2 (sekaligus deret +9 di baris bawah): 3(4)−2=10, 3(7)−2=19, 3(10)−2=28, 3(13)−2=37. Maka ? = 3(16) − 2 = 46.',
    'Tabel 2×5 dapat diselesaikan baik melalui hubungan atas-bawah maupun selisih mendatar baris kedua.',
    110
  );

  // ================= 16 MENENGAH =================
  // 11. K3 = K1 * K2 + c
  pushTabel(
    c,
    'Menengah',
    'Analisislah pola kombinasi perkalian dan konstanta pada Tabel 11. Nilai tepat untuk (?) adalah ...',
    {
      caption: 'Tabel 11 — Pola A×B + Konstanta',
      headers: ['A', 'B', 'Hasil'],
      rows: [
        ['4', '7', '33'],
        ['6', '5', '35'],
        ['8', '9', '?'],
      ],
      highlightCells: [[2, 2]],
    },
    77,
    [-5, -3, 3, 5, 7],
    'Pola tiap baris: Hasil = (A × B) + 5. Cek Baris 1: 4×7 + 5 = 33; Baris 2: 6×5 + 5 = 35. Baris 3: 8×9 + 5 = 72 + 5 = 77.',
    'Bandingkan hasil perkalian langsung A×B dengan kolom Hasil untuk menemukan selisih tetapnya.',
    111
  );

  // 12. K3 = K1 * K2 - K1
  pushTabel(
    c,
    'Menengah',
    'Temukan pola operasi antarkolom yang berlaku konsisten di semua baris Tabel 12 untuk menentukan nilai (?).',
    {
      caption: 'Tabel 12 — Operasi Perkalian Terkoreksi',
      headers: ['X', 'Y', 'Z'],
      rows: [
        ['5', '6', '25'],
        ['7', '5', '28'],
        ['9', '8', '?'],
      ],
      highlightCells: [[2, 2]],
    },
    63,
    [-7, -2, 2, 5, 9],
    'Aturan baris: Z = X × (Y − 1) = X·Y − X. Baris 1: 5×(6−1) = 25; Baris 2: 7×(5−1) = 28. Baris 3: 9×(8−1) = 9 × 7 = 63.',
    'Jika A×B terlalu besar, cek apakah selisihnya sama persis dengan kolom pertama atau kedua.',
    112
  );

  // 13. 3x4: K4 = K1*K2 + K3
  pushTabel(
    c,
    'Menengah',
    'Pada Tabel 13, tiga kolom awal dioperasikan secara konsisten untuk membentuk kolom keempat. Tentukan nilai (?).',
    {
      caption: 'Tabel 13 — Operasi Tiga Variabel 3×4',
      headers: ['K1', 'K2', 'K3', 'K4'],
      rows: [
        ['4', '6', '5', '29'],
        ['7', '3', '8', '29'],
        ['9', '5', '12', '?'],
      ],
      highlightCells: [[2, 3]],
    },
    57,
    [-6, -3, 3, 6, 9],
    'Rumus baris: K4 = (K1 × K2) + K3. Cek Baris 1: 4×6 + 5 = 29; Baris 2: 7×3 + 8 = 29. Maka Baris 3: 9×5 + 12 = 45 + 12 = 57.',
    'Pada tabel 4 kolom, uji kombinasi perkalian dua kolom ditambah/dikurang kolom ketiga.',
    113
  );

  // 14. 3x4: K4 = (K1 + K2) * K3
  pushTabel(
    c,
    'Menengah',
    'Perhatikan hubungan matematis empat kolom pada Tabel 14 berikut. Bilangan pengganti (?) adalah ...',
    {
      caption: 'Tabel 14 — Perkalian Jumlah oleh Kolom Ketiga',
      headers: ['P', 'Q', 'R', 'S'],
      rows: [
        ['3', '5', '4', '32'],
        ['6', '2', '7', '56'],
        ['5', '7', '6', '?'],
      ],
      highlightCells: [[2, 3]],
    },
    72,
    [-8, -4, 4, 6, 10],
    'Rumus baris: S = (P + Q) × R. Cek Baris 1: (3 + 5)×4 = 32; Baris 2: (6 + 2)×7 = 56. Baris 3: (5 + 7)×6 = 12×6 = 72.',
    'Cek faktor pembagi kolom S terhadap R (32÷4=8 dan 56÷7=8) untuk cepat melihat pola (P+Q).',
    114
  );

  // 15. Kuadrat + K2: K3 = K1^2 + K2
  pushTabel(
    c,
    'Menengah',
    'Tabel 15 menggunakan operasi pangkat kuadrat pada salah satu kolomnya. Tentukan nilai yang tepat untuk X.',
    {
      caption: 'Tabel 15 — Pola Kuadrat & Penjumlahan',
      headers: ['A', 'B', 'C'],
      rows: [
        ['4', '9', '25'],
        ['6', '11', '47'],
        ['8', '15', 'X'],
      ],
      highlightCells: [[2, 2]],
    },
    79,
    [-6, -3, 3, 6, 10],
    'Pola baris: C = A² + B. Baris 1: 4² + 9 = 16 + 9 = 25; Baris 2: 6² + 11 = 36 + 11 = 47. Maka X = 8² + 15 = 64 + 15 = 79.',
    'Bila kenaikan di Kolom Hasil jauh lebih curam daripada A×B, uji A² atau B².',
    115
  );

  // 16. Selisih kuadrat: K3 = K1^2 - K2^2
  pushTabel(
    c,
    'Menengah',
    'Setiap baris pada Tabel 16 membentuk Kolom R melalui selisih kuadrat dua kolom sebelumnya. Nilai (?) adalah ...',
    {
      caption: 'Tabel 16 — Selisih Kuadrat Dua Kolom',
      headers: ['P', 'Q', 'R'],
      rows: [
        ['6', '2', '32'],
        ['8', '5', '39'],
        ['10', '7', '?'],
      ],
      highlightCells: [[2, 2]],
    },
    51,
    [-5, -2, 2, 4, 8],
    'Pola baris: R = P² − Q². Baris 1: 36 − 4 = 32; Baris 2: 64 − 25 = 39. Baris 3: 10² − 7² = 100 − 49 = 51.',
    'Gunakan identitas aljabar (P − Q)(P + Q) = (10 − 7)(10 + 7) = 3 × 17 = 51 agar lebih cepat.',
    116
  );

  // 17. Kuadrat selisih: K3 = (K1 - K2)^2
  pushTabel(
    c,
    'Menengah',
    'Amati bahwa seluruh angka di Kolom Hasil pada Tabel 17 merupakan bilangan kuadrat sempurna. Tentukan nilai (?).',
    {
      caption: 'Tabel 17 — Kuadrat Selisih Dua Kolom',
      headers: ['K1', 'K2', 'Hasil'],
      rows: [
        ['14', '9', '25'],
        ['21', '13', '64'],
        ['27', '16', '?'],
      ],
      highlightCells: [[2, 2]],
    },
    121,
    [-21, -11, 11, 23, 48],
    'Kolom Hasil adalah 5², 8², dst. Akarnya berasal dari K1 − K2: Baris 1 (14−9)² = 25; Baris 2 (21−13)² = 64. Maka Baris 3: (27 − 16)² = 11² = 121.',
    'Kenali deretan bilangan kuadrat sempurna (25, 64, ...) lalu tarik akarnya untuk melihat pola.',
    117
  );

  // 18. Deret bertingkat vertikal tiap kolom
  pushTabel(
    c,
    'Menengah',
    'Setiap kolom pada Tabel 18 membentuk deret bertingkat dari atas ke bawah. Tentukan bilangan untuk mengisi sel (?).',
    {
      caption: 'Tabel 18 — Deret Bertingkat Vertikal',
      headers: ['Kolom A', 'Kolom B', 'Kolom C'],
      rows: [
        ['3', '10', '5'],
        ['6', '15', '11'],
        ['11', '22', '19'],
        ['18', '31', '29'],
        ['?', '42', '41'],
      ],
      highlightCells: [[4, 0]],
    },
    27,
    [-4, -2, 2, 4, 6],
    'Selisih menurun di Kolom A adalah +3 (3→6), +5 (6→11), +7 (11→18), sehingga langkah berikutnya +9: ? = 18 + 9 = 27. (Kolom B & C juga berselisih ganjil berurutan +5,+7,+9,+11 dan +6,+8,+10,+12).',
    'Hitung beda tingkat pertama di kolom target saat beda antarbaris terus membesar konstan.',
    118
  );

  // 19. Operasi bergantian mendatar
  pushTabel(
    c,
    'Menengah',
    'Setiap baris pada Tabel 19 bergerak ke kanan dengan pola dua operasi bergantian yang sejenis. Tentukan nilai (?).',
    {
      caption: 'Tabel 19 — Pola Operasi Bergantian',
      headers: ['K1', 'K2', 'K3', 'K4', 'K5'],
      rows: [
        ['3', '6', '10', '20', '24'],
        ['5', '10', '14', '28', '32'],
        ['7', '14', '18', '36', '?'],
      ],
      highlightCells: [[2, 4]],
    },
    40,
    [-4, -2, 2, 4, 6],
    'Setiap baris mengikuti pola ×2 lalu +4 secara bergantian: 3×2=6 (+4)=10 (×2)=20 (+4)=24; 5×2=10 (+4)=14 (×2)=28 (+4)=32. Maka pada Baris 3: 36 + 4 = 40.',
    'Cek bergantian antara perkalian dan penjumlahan ketika lonjakan angka besar lalu kecil.',
    119
  );

  // 20. Invarian jumlah baris dengan target ganda X + Y
  pushTabel(
    c,
    'Menengah',
    'Jumlah keempat bilangan pada setiap baris di Tabel 20 bernilai sama besar. Berapakah nilai dari X + Y?',
    {
      caption: 'Tabel 20 — Invarian Baris Target X + Y',
      headers: ['C1', 'C2', 'C3', 'C4'],
      rows: [
        ['16', '24', '15', '25'],
        ['21', 'X', '18', '22'],
        ['14', '27', 'Y', '16'],
      ],
      highlightCells: [[1, 1], [2, 2]],
    },
    42,
    [-4, -2, 2, 4, 6],
    'Jumlah Baris 1 = 16 + 24 + 15 + 25 = 80. Baris 2: 21 + X + 18 + 22 = 80 → X = 80 − 61 = 19. Baris 3: 14 + 27 + Y + 16 = 80 → Y = 80 − 57 = 23. Jadi X + Y = 19 + 23 = 42.',
    'Cari jumlah konstan baris pertama, temukan X dan Y terpisah, lalu jumlahkan.',
    120
  );

  // 21. Invarian jumlah kolom target X - Y
  pushTabel(
    c,
    'Menengah',
    'Pada Tabel 21, total penjumlahan seluruh angka pada masing-masing kolom selalu bernilai konstan sama. Hitunglah nilai X − Y.',
    {
      caption: 'Tabel 21 — Invarian Kolom Target X − Y',
      headers: ['A', 'B', 'C'],
      rows: [
        ['28', '17', '24'],
        ['19', 'X', '21'],
        ['23', '26', 'Y'],
        ['20', '19', '26'],
      ],
      highlightCells: [[1, 1], [2, 2]],
    },
    9,
    [-4, -2, 2, 4, 6],
    'Total Kolom A = 28 + 19 + 23 + 20 = 90. Kolom B: 17 + X + 26 + 19 = 90 → X = 90 − 62 = 28. Kolom C: 24 + 21 + Y + 26 = 90 → Y = 90 − 71 = 19. Jadi X − Y = 28 − 19 = 9.',
    'Perhatikan tanda operasi yang diminta soal (X − Y, bukan X + Y).',
    121
  );

  // 22. Invarian hasil kali baris
  pushTabel(
    c,
    'Menengah',
    'Hasil perkalian ketiga bilangan pada setiap baris di Tabel 22 selalu menghasilkan bilangan yang sama. Nilai pengganti (?) adalah ...',
    {
      caption: 'Tabel 22 — Invarian Hasil Kali Baris',
      headers: ['K1', 'K2', 'K3'],
      rows: [
        ['4', '5', '9'],
        ['3', '6', '10'],
        ['2', '15', '?'],
      ],
      highlightCells: [[2, 2]],
    },
    6,
    [-3, -2, 2, 3, 4],
    'Hasil kali Baris 1 = 4 × 5 × 9 = 180. Hasil kali Baris 2 = 3 × 6 × 10 = 180. Maka pada Baris 3: 2 × 15 × ? = 180 → 30 × ? = 180 → ? = 6.',
    'Jika penjumlahan baris tidak konstan pada angka faktor kecil, uji hasil kali per baris.',
    122
  );

  // 23. Jumlah akar kuadrat: K3 = sqrt(K1) + sqrt(K2)
  pushTabel(
    c,
    'Menengah',
    'Bilangan di kolom kanan Tabel 23 merupakan hasil operasi akar kuadrat dua kolom di kirinya. Tentukan nilai pengganti (?).',
    {
      caption: 'Tabel 23 — Penjumlahan Akar Kuadrat',
      headers: ['A', 'B', 'Hasil'],
      rows: [
        ['16', '25', '9'],
        ['49', '36', '13'],
        ['81', '64', '?'],
      ],
      highlightCells: [[2, 2]],
    },
    17,
    [-4, -2, 2, 4, 6],
    'Semua angka di Kolom A dan B adalah bilangan kuadrat sempurna: Hasil = √A + √B. Cek: √16+√25 = 4+5 = 9; √49+√36 = 7+6 = 13. Maka Baris 3: √81 + √64 = 9 + 8 = 17.',
    'Begitu melihat angka seperti 16, 25, 36, 49, 64, 81, segera uji operasi akar kuadrat.',
    123
  );

  // 24. Perkalian lalu bagi 10
  pushTabel(
    c,
    'Menengah',
    'Tabel 24 menunjukkan hubungan aritmetika tetap antara Kolom P, Q, dan R di setiap baris. Nilai pengganti R pada baris ketiga adalah ...',
    {
      caption: 'Tabel 24 — Pola Rasio Kelipatan Sepuluh',
      headers: ['P', 'Q', 'R'],
      rows: [
        ['15', '12', '18'],
        ['25', '16', '40'],
        ['35', '24', '?'],
      ],
      highlightCells: [[2, 2]],
    },
    84,
    [-12, -6, 6, 12, 16],
    'Aturan baris: R = (P × Q) ÷ 10. Cek Baris 1: (15×12)÷10 = 180÷10 = 18; Baris 2: (25×16)÷10 = 400÷10 = 40. Baris 3: (35×24)÷10 = 840÷10 = 84.',
    'Untuk perkalian cepat 35 × 24, ubah jadi 70 × 12 = 840 lalu bagi 10 menjadi 84.',
    124
  );

  // 25. Matriks 3x3: sel tengah = jumlah 4 sel tepi ortogonal (Atas+Bawah+Kiri+Kanan) atau jumlah sudut
  pushTabel(
    c,
    'Menengah',
    'Pada matriks 3×3 di Tabel 25, bilangan pada setiap baris dan kolom membentuk kombinasi linear tetap sehingga sel tengah (?) sama dengan selisih jumlah empat sudut terhadap jumlah sel tepi ortogonal. Berapakah nilai (?) berdasarkan pola simetris matriksnya?',
    {
      caption: 'Tabel 25 — Matriks Simetris Baris & Kolom',
      headers: ['C1', 'C2', 'C3'],
      rows: [
        ['11', '18', '25'],
        ['19', '?', '33'],
        ['27', '34', '41'],
      ],
      highlightCells: [[1, 1]],
    },
    26,
    [-4, -2, 2, 4, 6],
    'Setiap baris bertambah +7 ke kanan (11→18→25; 27→34→41) dan setiap kolom bertambah +8 ke bawah (11→19→27; 25→33→41). Maka sel tengah: 19 + 7 = 26 (uji vertikal: 18 + 8 = 26, dan selisih 4 sudut (11+25+27+41=104) minus tepi selain tengah... cukup pakai uji silang baris-kolom = 26!).',
    'Pada matriks 3×3 teratur, lakukan uji silang dari kiri (baris 2) dan dari atas (kolom 2).',
    125
  );

  // 26. Tabel huruf-angka (A=1..Z=26)
  pushTabel(
    c,
    'Menengah',
    'Tabel 26 memasangkan huruf alfabet (dengan konversi A = 1, B = 2, ..., Z = 26) dan angka pengali untuk membentuk kolom Skor. Berapakah nilai (?) pada baris ketiga?',
    {
      caption: 'Tabel 26 — Deret Tabel Huruf dan Angka',
      headers: ['Huruf', 'Faktor', 'Skor'],
      rows: [
        ['D', '5', '20'],
        ['G', '4', '28'],
        ['K', '6', '?'],
      ],
      highlightCells: [[2, 2]],
    },
    66,
    [-12, -6, 6, 12, 18],
    'Konversi urutan huruf: D = 4, G = 7, K = 11. Aturan tiap baris: Skor = Posisi Huruf × Faktor. Cek: 4×5 = 20, 7×4 = 28. Maka untuk K (11) dan faktor 6: 11 × 6 = 66.',
    'Hafalkan titik jangkar posisi alfabet: E=5, J=10, O=15, T=20, Y=25 agar konversi instan.',
    126
  );

  // ================= 14 SULIT =================
  // 27. K4 = K1 * K3 - K2
  pushTabel(
    c,
    'Sulit',
    'Empat kolom pada Tabel 27 saling terhubung oleh satu aturan operasi aljabar yang tetap di semua baris. Nilai tepat pengganti (?) adalah ...',
    {
      caption: 'Tabel 27 — Kombinasi K1×K3 − K2',
      headers: ['K1', 'K2', 'K3', 'Hasil'],
      rows: [
        ['5', '7', '6', '23'],
        ['8', '9', '4', '23'],
        ['7', '11', '9', '?'],
      ],
      highlightCells: [[2, 3]],
    },
    52,
    [-7, -3, 3, 7, 11],
    'Perhatikan hubungan kolom ke-1, ke-2, dan ke-3: Hasil = (K1 × K3) − K2. Baris 1: (5×6) − 7 = 30 − 7 = 23. Baris 2: (8×4) − 9 = 32 − 9 = 23. Baris 3: (7×9) − 11 = 63 − 11 = 52.',
    'Jangan terpaku mengalikan K1 dengan K2 saja; coba kalikan K1 dengan K3 lalu kurangi K2.',
    127
  );

  // 28. K4 = (K1^2 - K2) / K3
  pushTabel(
    c,
    'Sulit',
    'Analisislah operasi campuran kuadrat dan pembagian antarkolom pada Tabel 28 untuk menentukan nilai (?).',
    {
      caption: 'Tabel 28 — Kuadrat Terbagi Kolom Ketiga',
      headers: ['A', 'B', 'C', 'D'],
      rows: [
        ['7', '9', '5', '8'],
        ['9', '11', '7', '10'],
        ['11', '13', '9', '?'],
      ],
      highlightCells: [[2, 3]],
    },
    12,
    [-4, -2, 2, 4, 6],
    'Pola baris: D = (A² − B) ÷ C. Cek Baris 1: (7² − 9)÷5 = 40÷5 = 8. Baris 2: (9² − 11)÷7 = 70÷7 = 10. Baris 3: (11² − 13)÷9 = (121 − 13)÷9 = 108÷9 = 12 (sekaligus Kolom D naik +2: 8, 10, 12!).',
    'Uji dua jalur sekaligus (hubungan antarkolom dan tren naik kolom hasil) untuk validasi ganda.',
    128
  );

  // 29. Penjumlahan digit: Hasil = sumDigits(A) * sumDigits(B)
  pushTabel(
    c,
    'Sulit',
    'Bilangan pada kolom Hasil di Tabel 29 dibentuk oleh perkalian jumlah digit masing-masing bilangan di kolom A dan kolom B. Nilai (?) adalah ...',
    {
      caption: 'Tabel 29 — Perkalian Jumlah Digit Bilangan',
      headers: ['Bilangan A', 'Bilangan B', 'Hasil'],
      rows: [
        ['25', '34', '49'],
        ['43', '18', '63'],
        ['54', '29', '?'],
      ],
      highlightCells: [[2, 2]],
    },
    99,
    [-18, -9, 9, 12, 21],
    'Jumlah digit Baris 1: (2+5) × (3+4) = 7 × 7 = 49. Baris 2: (4+3) × (1+8) = 7 × 9 = 63. Maka Baris 3: (5+4) × (2+9) = 9 × 11 = 99.',
    'Jika angka input dua digit besar namun hasil jauh di bawah perkalian langsungnya, uji operasi penjumlahan digit.',
    129
  );

  // 30. Operasi digit: sumDigits(A) + sumDigits(B) * 2
  pushTabel(
    c,
    'Sulit',
    'Temukan pola operasi digit bilangan di setiap baris pada Tabel 30 untuk menghitung bilangan pengganti (?).',
    {
      caption: 'Tabel 30 — Operasi Digit Terbobot',
      headers: ['P', 'Q', 'Kode'],
      rows: [
        ['36', '24', '21'],
        ['48', '17', '28'],
        ['67', '35', '?'],
      ],
      highlightCells: [[2, 2]],
    },
    29,
    [-5, -2, 2, 5, 8],
    'Hitung jumlah digit masing-masing kolom: Σdigit(P) dan Σdigit(Q). Rumus: Kode = Σdigit(P) + 2×Σdigit(Q). Baris 1: (3+6) + 2(2+4) = 9 + 12 = 21. Baris 2: (4+8) + 2(1+7) = 12 + 16 = 28. Baris 3: (6+7) + 2(3+5) = 13 + 16 = 29.',
    'Tulis jumlah digit P dan jumlah digit Q di samping baris untuk langsung melihat bobot pengalinya.',
    130
  );

  // 31. Determinan / perkalian silang: Hasil = (K1*K4) - (K2*K3)
  pushTabel(
    c,
    'Sulit',
    'Pada Tabel 31, setiap baris menyisakan sel Hasil dari selisih perkalian pasangan ujung (K1×K4) dan pasangan dalam (K2×K3). Tentukan nilai sel X.',
    {
      caption: 'Tabel 31 — Perkalian Silang Pasangan Kolom',
      headers: ['K1', 'K2', 'K3', 'K4', 'Hasil'],
      rows: [
        ['6', '3', '4', '5', '18'],
        ['8', '4', '5', '6', '28'],
        ['9', '5', '6', '7', 'X'],
      ],
      highlightCells: [[2, 4]],
    },
    33,
    [-6, -3, 3, 6, 9],
    'Rumus: Hasil = (K1 × K4) − (K2 × K3). Cek Baris 1: (6×5) − (3×4) = 30 − 12 = 18. Baris 2: (8×6) − (4×5) = 48 − 20 = 28. Baris 3: (9×7) − (5×6) = 63 − 30 = 33.',
    'Pada tabel 4 input + 1 output, sering muncul pola (ujung×ujung) − (tengah×tengah).',
    131
  );

  // 32. Fibonacci horizontal per baris mencari X + Y
  pushTabel(
    c,
    'Sulit',
    'Setiap baris pada Tabel 32 bergerak dari kiri ke kanan mengikuti aturan Fibonacci (tiap suku adalah jumlah dua suku sebelumnya). Berapakah nilai X + Y?',
    {
      caption: 'Tabel 32 — Deret Fibonacci Horizontal (Cari X + Y)',
      headers: ['S1', 'S2', 'S3', 'S4', 'S5'],
      rows: [
        ['2', '3', '5', '8', '13'],
        ['4', '5', '9', 'X', '23'],
        ['3', '7', '10', '17', 'Y'],
      ],
      highlightCells: [[1, 3], [2, 4]],
    },
    41,
    [-5, -2, 2, 4, 7],
    'Aturan Fibonacci mendatar (S_n = S_{n−2} + S_{n−1}): pada Baris 2, X = 5 + 9 = 14 (cek lanjut: 9 + 14 = 23 cocok!). Pada Baris 3, Y = 10 + 17 = 27. Maka X + Y = 14 + 27 = 41.',
    'Selalu verifikasi suku setelah X (9 + X = 23) untuk memastikan aturan Fibonacci 100% tepat.',
    132
  );

  // 33. Pangkat kubik dan kuadrat: K3 = K1^3 - K2^2
  pushTabel(
    c,
    'Sulit',
    'Kolom Z pada Tabel 33 dibentuk dari kombinasi pangkat tiga dan pangkat dua kolom sebelumnya. Tentukan nilai pengganti Z pada baris ketiga.',
    {
      caption: 'Tabel 33 — Operasi Pangkat Kubik dan Kuadrat',
      headers: ['X', 'Y', 'Z'],
      rows: [
        ['3', '4', '11'],
        ['4', '6', '28'],
        ['5', '9', '?'],
      ],
      highlightCells: [[2, 2]],
    },
    44,
    [-8, -4, 4, 8, 12],
    'Pola baris: Z = X³ − Y². Baris 1: 3³ − 4² = 27 − 16 = 11; Baris 2: 4³ − 6² = 64 − 36 = 28. Baris 3: 5³ − 9² = 125 − 81 = 44.',
    'Hafal kubik dasar 2³=8, 3³=27, 4³=64, 5³=125 untuk langsung mengenali selisih terhadap Y².',
    133
  );

  // 34. K3 = K1*K2 + offset bilangan prima berurutan (2, 3, 5, 7)
  pushTabel(
    c,
    'Sulit',
    'Pada Tabel 34, operasi perkalian tiap baris selalu ditambah faktor koreksi berupa deret bilangan prima berurutan ke bawah. Tentukan nilai pengganti (?).',
    {
      caption: 'Tabel 34 — Koreksi Deret Bilangan Prima',
      headers: ['A', 'B', 'Hasil'],
      rows: [
        ['3', '4', '14'],
        ['5', '6', '33'],
        ['4', '8', '37'],
        ['6', '7', '?'],
      ],
      highlightCells: [[3, 2]],
    },
    49,
    [-5, -2, 2, 4, 6],
    'Selisih Hasil terhadap A×B berturut-turut: Baris 1 (14 − 12 = +2), Baris 2 (33 − 30 = +3), Baris 3 (37 − 32 = +5). Penambahnya adalah deret bilangan prima (+2, +3, +5, maka berikutnya +7). Jadi Baris 4: 6×7 + 7 = 42 + 7 = 49.',
    'Bila selisih (Hasil − A×B) membentuk deret naik seperti +2, +3, +5, periksa kelanjutannya (+7).',
    134
  );

  // 35. Dual-target 2X - Y dari kombinasi tren kolom kuadratik & linear
  pushTabel(
    c,
    'Sulit',
    'Amati pola kuadrat sempurna di Kolom 1 dan pola linear berpasangan antarkolom pada Tabel 35 untuk menentukan nilai 2X − Y.',
    {
      caption: 'Tabel 35 — Pola Kuadratik & Linear (Cari 2X − Y)',
      headers: ['K1', 'K2', 'K3'],
      rows: [
        ['4', '6', '10'],
        ['9', '12', '21'],
        ['16', '20', '36'],
        ['25', 'X', 'Y'],
      ],
      highlightCells: [[3, 1], [3, 2]],
    },
    5,
    [-5, -3, 3, 5, 7],
    'Kolom K1 = 2², 3², 4², 5² (= 25). Kolom K2 = 2×3=6, 3×4=12, 4×5=20, maka X = 5×6 = 30 (atau deret bertingkat +6, +8, +10). Kolom K3 = K1 + K2 (4+6=10, 9+12=21, 16+20=36), maka Y = 25 + 30 = 55. Jadi 2X − Y = 2(30) − 55 = 60 − 55 = 5.',
    'Tentukan pola K2 dulu sebelum K3 karena K3 = K1 + K2.',
    135
  );

  // 36. Tabel Huruf-Angka dual target X + Y
  pushTabel(
    c,
    'Sulit',
    'Dalam Tabel 36, setiap huruf memiliki nilai numerik sesuai urutannya dalam alfabet (A=1, B=2, ..., Z=26), dan setiap baris memenuhi hubungan Aritmetika: Nilai Huruf + Kolom 2 = 2 × Kolom 3. Jika X dan Y menyatakan bilangan bulat (dengan X merupakan nilai numerik hurufnya), berapakah nilai X + Y?',
    {
      caption: 'Tabel 36 — Matriks Huruf & Persamaan Baris (Cari Nilai X + Y)',
      headers: ['Huruf (K1)', 'Kolom 2', 'Kolom 3'],
      rows: [
        ['F', '10', '8'],
        ['J', '14', '12'],
        ['P', 'Y', '17'],
        ['X', '22', '21'],
      ],
      highlightCells: [[2, 1], [3, 0]],
    },
    38,
    [-6, -3, 3, 6, 9],
    'Cek rumus baris: Nilai(K1) + K2 = 2×K3. Baris 1: F(6) + 10 = 16 = 2(8). Baris 2: J(10) + 14 = 24 = 2(12). Baris 3: P(16) + Y = 2(17) = 34 → Y = 18. Baris 4: Nilai(X) + 22 = 2(21) = 42 → Nilai(X) = 20 (huruf T). Jadi X + Y = 20 + 18 = 38.',
    'Konversikan huruf F=6, J=10, P=16 ke angka lalu selesaikan persamaannya secara terpisah.',
    136
  );

  // 37. (K1*K4) - (K2 + K3)
  pushTabel(
    c,
    'Sulit',
    'Pada Tabel 37, sel di kolom kanan dibentuk dari perkalian dua kolom terluar dikurangi jumlah dua kolom di tengahnya. Nilai (?) adalah ...',
    {
      caption: 'Tabel 37 — Perkalian Terluar Minus Jumlah Tengah',
      headers: ['K1', 'K2', 'K3', 'K4', 'Hasil'],
      rows: [
        ['4', '5', '7', '6', '12'],
        ['7', '9', '8', '5', '18'],
        ['8', '6', '11', '7', '?'],
      ],
      highlightCells: [[2, 4]],
    },
    39,
    [-6, -3, 3, 6, 9],
    'Pola: Hasil = (K1 × K4) − (K2 + K3). Baris 1: (4×6) − (5+7) = 24 − 12 = 12. Baris 2: (7×5) − (9+8) = 35 − 17 = 18. Baris 3: (8×7) − (6+11) = 56 − 17 = 39.',
    'Bila hasil kali K1×K4 terlalu besar, uji pengurangan oleh (K2 + K3) maupun (K2 × K3).',
    137
  );

  // 38. K4 = (K1 + K2)^2 - K3^2
  pushTabel(
    c,
    'Sulit',
    'Setiap baris Tabel 38 mengikuti aturan aljabar kuadrat gabungan untuk memperoleh Kolom D. Nilai tepat untuk (?) adalah ...',
    {
      caption: 'Tabel 38 — Selisih Kuadrat Gabungan',
      headers: ['A', 'B', 'C', 'D'],
      rows: [
        ['2', '3', '4', '9'],
        ['4', '2', '5', '11'],
        ['3', '5', '6', '?'],
      ],
      highlightCells: [[2, 3]],
    },
    28,
    [-6, -3, 3, 6, 9],
    'Rumus baris: D = (A + B)² − C². Cek Baris 1: (2 + 3)² − 4² = 25 − 16 = 9. Baris 2: (4 + 2)² − 5² = 36 − 25 = 11. Baris 3: (3 + 5)² − 6² = 64 − 36 = 28.',
    'Jumlahkan A + B terlebih dahulu lalu lihat kedekatan kuadratnya terhadap C².',
    138
  );

  // 39. Invarian berbobot: 2A + B + C = 60 mencari X + Y
  pushTabel(
    c,
    'Sulit',
    'Pada Tabel 39, hasil perhitungan terbobot (2 × K1) + K2 + K3 pada setiap baris selalu menghasilkan angka yang konstan sama. Berapakah nilai X + Y?',
    {
      caption: 'Tabel 39 — Invarian Penjumlahan Terbobot (Cari X + Y)',
      headers: ['K1', 'K2', 'K3'],
      rows: [
        ['12', '15', '21'],
        ['14', 'X', '19'],
        ['10', '22', 'Y'],
      ],
      highlightCells: [[1, 1], [2, 2]],
    },
    31,
    [-5, -2, 2, 4, 6],
    'Hitung nilai terbobot Baris 1: 2(12) + 15 + 21 = 24 + 36 = 60. Maka setiap baris memiliki 2(K1) + K2 + K3 = 60. Baris 2: 2(14) + X + 19 = 60 → 47 + X = 60 → X = 13. Baris 3: 2(10) + 22 + Y = 60 → 42 + Y = 60 → Y = 18. Jadi X + Y = 13 + 18 = 31.',
    'Substitusikan konstanta 60 hasil uji Baris 1 ke dalam persamaan Baris 2 dan Baris 3.',
    139
  );

  // 40. Matriks 4x4: pola diagonal + baris/kolom mencari X * Y
  pushTabel(
    c,
    'Sulit',
    'Dalam matriks 4×4 di Tabel 40, tiap kolom membentuk barisan kuadratik sekaligus nilai X dan Y dapat ditentukan dengan membaca aturan vertikal maupun horizontalnya. Berapakah hasil kali X × Y?',
    {
      caption: 'Tabel 40 — Matriks Pola 4×4 (Tentukan X × Y)',
      headers: ['C1', 'C2', 'C3', 'C4'],
      rows: [
        ['2', '5', '10', '17'],
        ['5', '8', '13', '20'],
        ['10', '13', 'X', '25'],
        ['17', '20', '25', 'Y'],
      ],
      highlightCells: [[2, 2], [3, 3]],
    },
    576,
    [-96, -32, 24, 48, 72],
    'Perhatikan selisih mendatar tiap baris sekaligus vertikal tiap kolom: +3, +5, +7! Baris 1: 2 (+3)→5 (+5)→10 (+7)→17. Baris 3: 10 (+3)→13 (+5)→ X = 18 (cek lanjut: 18+7=25 cocok!). Baris 4: 17 (+3)→20 (+5)→25 (+7)→ Y = 32 (cek vertikal C4: 17+3=20, 20+5=25, 25+7=32!). Jadi X × Y = 18 × 32 = 576.',
    'Verifikasi secara horizontal dan vertikal sekaligus memastikan nilai X=18 dan Y=32 tanpa keraguan.',
    140
  );

  return c.getItems();
}
