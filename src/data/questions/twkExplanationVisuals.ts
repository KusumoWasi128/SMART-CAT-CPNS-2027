import type { ExplanationVisual } from '../../types';

/**
 * Targeted visual diagrams for TWK questions where spatial/structural/procedural
 * relationships genuinely clarify the answer key (maritime zones, hierarchy of laws,
 * judicial review MK vs MA, checks & balances, legislative/impeachment/Perppu/RAPBN flows,
 * Sishankamrata, and vertical decentralization). Pure factual, historical, EYD, and
 * value-case TWK questions intentionally stay clean text-only.
 */
export const TWK_EXPLANATION_VISUALS: Record<string, ExplanationVisual> = {
  'TWK-011': {
    kind: 'civics-diagram',
    title: 'Konsep Negara Kepulauan & Zona Maritim Indonesia',
    variant: 'maritime-zones',
    highlight: 'Teritorial',
    conclusion:
      'Deklarasi Djuanda 1957 menyatukan perairan antarpulau dalam satu garis pangkal kepulauan sebagai kesatuan kedaulatan NKRI.',
  },
  'TWK-012': {
    kind: 'civics-diagram',
    title: 'Batas Zona Laut Indonesia (UNCLOS 1982)',
    variant: 'maritime-zones',
    highlight: 'ZEE',
    conclusion:
      'ZEE Indonesia diukur sejauh 200 mil laut dari garis pangkal kepulauan dengan hak berdaulat atas sumber daya alam.',
  },
  'TWK-018': {
    kind: 'civics-diagram',
    title: 'Alur Konstitusional Penerbitan Perppu (Pasal 22 UUD 1945)',
    variant: 'flow-steps',
    steps: [
      { label: 'Kegentingan Memaksa', detail: 'Kondisi darurat hukum' },
      { label: 'Presiden Tetapkan Perppu', detail: 'Berlaku langsung sementara' },
      { label: 'Sidang DPR Berikut', detail: 'Wajib diajukan untuk disetujui' },
      { label: 'Disetujui → UU | Ditolak → Cabut', detail: 'Kepastian legislasi' },
    ],
    conclusion:
      'Perppu ditetapkan Presiden saat kegentingan memaksa dan wajib dimintakan persetujuan pada persidangan DPR berikutnya.',
  },
  'TWK-039': {
    kind: 'civics-diagram',
    title: 'Pembagian Kewenangan Uji Materiil: MA vs MK',
    variant: 'judicial-review',
    highlight: 'MA',
    conclusion:
      'Pasal 24A ayat (1) UUD 1945 menegaskan Mahkamah Agung menguji peraturan di bawah UU terhadap UU serta mengadili kasasi.',
  },
  'TWK-040': {
    kind: 'civics-diagram',
    title: 'Pembagian Kewenangan Uji Materiil: MA vs MK',
    variant: 'judicial-review',
    highlight: 'MA',
    conclusion:
      'Pasal 24A ayat (1) mengatur wewenang kasasi dan uji materiil peraturan di bawah undang-undang oleh Mahkamah Agung.',
  },
  'TWK-041': {
    kind: 'civics-diagram',
    title: 'Pembagian Kewenangan Uji Materiil: MA vs MK',
    variant: 'judicial-review',
    highlight: 'MK',
    conclusion:
      'Pasal 24C ayat (1) UUD 1945 memberikan kewenangan kepada Mahkamah Konstitusi menguji UU terhadap UUD dan memutus PHPU.',
  },
  'TWK-042': {
    kind: 'civics-diagram',
    title: 'Pembagian Kewenangan Uji Materiil: MA vs MK',
    variant: 'judicial-review',
    highlight: 'MK',
    conclusion:
      'Pasal 24C ayat (1) merupakan dasar konstitusional kewenangan Mahkamah Konstitusi dalam pengujian UU terhadap UUD.',
  },
  'TWK-143': {
    kind: 'civics-diagram',
    title: 'Paradigma Negara Kepulauan Deklarasi Djuanda 1957',
    variant: 'maritime-zones',
    highlight: 'Teritorial',
    conclusion:
      'Deklarasi Djuanda 13 Desember 1957 menghubungkan pulau-pulau Nusantara dengan laut di antaranya sebagai satu kesatuan NKRI.',
  },
  'TWK-144': {
    kind: 'civics-diagram',
    title: 'Makna Wilayah Laut Negara Kepulauan (Deklarasi Djuanda)',
    variant: 'maritime-zones',
    highlight: 'Teritorial',
    conclusion:
      'Laut di antara pulau-pulau Indonesia bukan pemisah perairan bebas, melainkan pemersatu wilayah kedaulatan NKRI.',
  },
  'TWK-184': {
    kind: 'civics-diagram',
    title: 'Posisi MPR dalam Struktur Lembaga Negara UUD 1945',
    variant: 'state-branches',
    highlight: 'MPR',
    conclusion:
      'Pasal 3 UUD 1945 menetapkan wewenang MPR mengubah/menetapkan UUD serta melantik Presiden/Wapres sejajar dengan lembaga negara lain.',
  },
  'TWK-185': {
    kind: 'civics-diagram',
    title: 'Kewenangan MPR Pasca-Amandemen UUD 1945',
    variant: 'state-branches',
    highlight: 'MPR',
    conclusion:
      'MPR tidak lagi menjadi lembaga tertinggi negara, tetapi tetap berwenang mengubah/menetapkan UUD dan melantik Presiden/Wapres.',
  },
  'TWK-188': {
    kind: 'civics-diagram',
    title: 'Peran DPD dalam Siklus Legislasi RUU Otonomi Daerah',
    variant: 'flow-steps',
    steps: [
      { label: 'Usul RUU Daerah', detail: 'DPD (Pasal 22D ayat 1)' },
      { label: 'Pembahasan Tripartit', detail: 'DPR + Presiden + DPD (ayat 2)' },
      { label: 'Pertimbangan DPD', detail: 'APBN, pajak, pendidikan, agama' },
      { label: 'Persetujuan Akhir', detail: 'DPR & Presiden (Pasal 20)' },
    ],
    conclusion:
      'DPD berwenang mengajukan dan ikut membahas RUU terkait otonomi daerah serta hubungan pusat-daerah sesuai Pasal 22D UUD 1945.',
  },
  'TWK-189': {
    kind: 'civics-diagram',
    title: 'Kewenangan Legislasi & Pengawasan Daerah oleh DPD',
    variant: 'flow-steps',
    steps: [
      { label: 'Ajukan RUU Daerah', detail: 'Otonomi & pusat-daerah' },
      { label: 'Ikut Bahas RUU', detail: 'Bersama DPR & Presiden' },
      { label: 'Awasi Pelaksanaan UU', detail: 'Laporan disampaikan ke DPR' },
    ],
    conclusion:
      'Sesuai Pasal 22D UUD 1945, DPD menjadi representasi daerah yang mengajukan, membahas, dan mengawasi pelaksanaan UU terkait daerah.',
  },
  'TWK-194': {
    kind: 'civics-diagram',
    title: 'Peta Yurisdiksi Peradilan: Mahkamah Agung vs Mahkamah Konstitusi',
    variant: 'judicial-review',
    highlight: 'MA',
    conclusion:
      'Mahkamah Agung berwenang mengadili pada tingkat kasasi dan menguji peraturan di bawah undang-undang terhadap undang-undang.',
  },
  'TWK-195': {
    kind: 'civics-diagram',
    title: 'Peta Yurisdiksi Peradilan: Mahkamah Agung vs Mahkamah Konstitusi',
    variant: 'judicial-review',
    highlight: 'MA',
    conclusion:
      'Pasal 24A UUD 1945 menempatkan Mahkamah Agung sebagai puncak peradilan umum/kasasi dan penguji peraturan di bawah UU.',
  },
  'TWK-196': {
    kind: 'civics-diagram',
    title: 'Peta Yurisdiksi Peradilan: Mahkamah Konstitusi vs Mahkamah Agung',
    variant: 'judicial-review',
    highlight: 'MK',
    conclusion:
      'Mahkamah Konstitusi (Pasal 24C) menguji UU terhadap UUD, memutus sengketa lembaga, pembubaran parpol, dan sengketa hasil pemilu.',
  },
  'TWK-197': {
    kind: 'civics-diagram',
    title: 'Peta Yurisdiksi Peradilan: Mahkamah Konstitusi vs Mahkamah Agung',
    variant: 'judicial-review',
    highlight: 'MK',
    conclusion:
      'Wewenang MK terfokus pada pengawalan konstitusi: uji UU terhadap UUD, sengketa kewenangan lembaga negara, parpol, dan PHPU.',
  },
  'TWK-204': {
    kind: 'civics-diagram',
    title: 'Piramida Hierarki Peraturan Perundang-Undangan (UU No. 12/2011)',
    variant: 'hierarchy-pyramid',
    highlight: 'UU / Perppu',
    conclusion:
      'Urutan ke-3 tepat di bawah Ketetapan MPR adalah Undang-Undang (UU) / Peraturan Pemerintah Pengganti Undang-Undang (Perppu).',
  },
  'TWK-207': {
    kind: 'civics-diagram',
    title: 'Struktur Sishankamrata (Pasal 30 ayat 2 UUD 1945)',
    variant: 'sishankamrata',
    conclusion:
      'TNI dan Polri berperan sebagai kekuatan utama, sedangkan seluruh rakyat berperan sebagai kekuatan pendukung.',
  },
  'TWK-209': {
    kind: 'civics-diagram',
    title: 'Tiga Asas Pembagian Kekuasaan Vertikal Pusat–Daerah',
    variant: 'center-region',
    conclusion:
      'UU Pemda menjalankan relasi vertikal NKRI melalui desentralisasi, dekonsentrasi, dan tugas pembantuan.',
  },
  'TWK-335': {
    kind: 'civics-diagram',
    title: 'Komponen Kekuatan Utama & Pendukung Sishankamrata',
    variant: 'sishankamrata',
    conclusion:
      'Rakyat berkedudukan sebagai kekuatan pendukung dalam Sistem Pertahanan dan Keamanan Rakyat Semesta.',
  },
  'TWK-376': {
    kind: 'civics-diagram',
    title: 'Zona Laut UNCLOS 1982 (Teritorial 12 mil — ZEE 200 mil)',
    variant: 'maritime-zones',
    highlight: 'ZEE',
    conclusion:
      'Hak berdaulat Indonesia untuk eksplorasi dan eksploitasi sumber daya alam laut berlaku hingga 200 mil laut sebagai ZEE.',
  },
  'TWK-381': {
    kind: 'civics-diagram',
    title: 'Kesejajaran Lembaga Negara & Checks and Balances',
    variant: 'state-branches',
    highlight: 'Presiden',
    conclusion:
      'Pasca-amandemen UUD 1945, MPR sejajar dengan lembaga tinggi lain dan Presiden dipilih langsung rakyat (bukan mandataris MPR).',
  },
  'TWK-384': {
    kind: 'civics-diagram',
    title: 'Alur Pembentukan & Pengesahan UU Berkaitan dengan Daerah',
    variant: 'flow-steps',
    steps: [
      { label: 'RUU Daerah Masuk', detail: 'Inisiatif DPR / DPD / Presiden' },
      { label: 'Pembahasan Tingkat I', detail: 'DPR, Pemerintah, & DPD' },
      { label: 'Persetujuan Bersama', detail: 'DPR & Presiden (Pasal 20)' },
      { label: 'Pengundangan', detail: 'Lembaran Negara RI' },
    ],
    conclusion:
      'DPD terlibat pada tahap pengajuan dan pembahasan awal, tetapi persetujuan akhir pengesahan UU tetap di tangan DPR dan Presiden.',
  },
  'TWK-386': {
    kind: 'civics-diagram',
    title: 'Mekanisme Persetujuan atau Pencabutan Perppu (Pasal 22 UUD 1945)',
    variant: 'flow-steps',
    steps: [
      { label: 'Perppu Terbit', detail: 'Ditetapkan Presiden' },
      { label: 'Diuji DPR Sidang Berikut', detail: 'Setuju atau Tolak' },
      { label: 'Jika DPR Menolak', detail: 'Wajib dicabut (Pasal 22 ayat 3)' },
    ],
    conclusion:
      'Apabila DPR menolak Perppu pada masa sidang berikutnya, Perppu tersebut wajib dicabut dan tidak lagi mengikat ke depan.',
  },
  'TWK-388': {
    kind: 'civics-diagram',
    title: 'Alur Konstitusional Pemberhentian Presiden / Wapres (Pasal 7B)',
    variant: 'flow-steps',
    steps: [
      { label: 'Usul DPR', detail: 'Kuorum 2/3, setuju ≥2/3 hadir' },
      { label: 'MK Periksa & Putus', detail: 'Pembuktian hukum ≤90 hari' },
      { label: 'Sidang Paripurna MPR', detail: 'Kuorum 3/4, setuju ≥2/3 hadir' },
    ],
    conclusion:
      'DPR tidak dapat langsung memakzulkan Presiden ke MPR tanpa terlebih dahulu melalui pembuktian hukum oleh Mahkamah Konstitusi.',
  },
  'TWK-390': {
    kind: 'civics-diagram',
    title: 'Kesatuan Wilayah Darat–Laut Pasca-Deklarasi Djuanda 1957',
    variant: 'maritime-zones',
    highlight: 'Teritorial',
    conclusion:
      'Laut di antara pulau-pulau Indonesia dipandang sebagai penghubung satu kesatuan kedaulatan NKRI, bukan pemisah perairan bebas.',
  },
  'TWK-395': {
    kind: 'civics-diagram',
    title: 'Pembeda Tiga Hak Konstitusional DPR (Pasal 20A ayat 2)',
    variant: 'flow-steps',
    steps: [
      { label: 'Hak Interpelasi', detail: 'Meminta keterangan kebijakan penting' },
      { label: 'Hak Angket', detail: 'Menyelidiki dugaan penyimpangan UU' },
      { label: 'Hak Menyatakan Pendapat', detail: 'Menyikapi hasil angket/kejadian luar biasa' },
    ],
    conclusion:
      'Untuk menyelidiki dugaan penyimpangan pelaksanaan undang-undang/kebijakan pemerintah secara formal, DPR menggunakan Hak Angket.',
  },
  'TWK-396': {
    kind: 'civics-diagram',
    title: 'Sifat Putusan MK: Final & Mengikat (Tingkat Pertama dan Terakhir)',
    variant: 'judicial-review',
    highlight: 'MK',
    conclusion:
      'Putusan MK langsung berkekuatan hukum tetap sejak diucapkan dalam sidang pleno tanpa upaya hukum banding atau kasasi.',
  },
  'TWK-404': {
    kind: 'civics-diagram',
    title: '3 Syarat Kumulatif "Kegentingan Memaksa" (Putusan MK No. 138/PUU-VII/2009)',
    variant: 'flow-steps',
    steps: [
      { label: '1. Kebutuhan Mendesak', detail: 'Selesaikan masalah cepat via UU' },
      { label: '2. Kekosongan Hukum', detail: 'UU belum ada atau tidak memadai' },
      { label: '3. Tidak Terkejar RUU Biasa', detail: 'Prosedur DPR butuh waktu lama' },
    ],
    conclusion:
      'Kebijakan rutin yang sudah masuk prolegnas tanpa kekosongan hukum mendesak tidak memenuhi tiga syarat materiil penerbitan Perppu.',
  },
  'TWK-407': {
    kind: 'civics-diagram',
    title: 'Kewenangan Laut Provinsi (0–12 mil) dalam Bingkai NKRI',
    variant: 'maritime-zones',
    highlight: 'Teritorial',
    conclusion:
      'Otonomi pengelolaan laut provinsi tetap tunduk pada satu kedaulatan nasional NKRI dan tidak boleh mendiskriminasi WNI provinsi lain.',
  },
  'TWK-410': {
    kind: 'civics-diagram',
    title: 'Kedudukan Peraturan Menteri/Lembaga di Bawah Hierarki Pasal 7 (Pasal 8 UU 12/2011)',
    variant: 'hierarchy-pyramid',
    highlight: 'Peraturan Presiden',
    conclusion:
      'Peraturan Menteri/Lembaga diakui sepanjang diperintahkan aturan lebih tinggi atau berdasarkan kewenangan sah serta tunduk pada asas lex superior.',
  },
  'TWK-412': {
    kind: 'civics-diagram',
    title: 'Batas Pengawasan Eksternal KY vs Kemandirian Putusan Hakim (MA/MK)',
    variant: 'flow-steps',
    steps: [
      { label: 'Kewenangan KY', detail: 'Usul Hakim Agung & jaga kode etik/perilaku hakim' },
      { label: 'Batas Konstitusi', detail: 'Dilarang intervensi substansi putusan' },
      { label: 'Upaya Hukum Putusan', detail: 'Hanya lewat banding / kasasi / PK di peradilan' },
    ],
    conclusion:
      'KY mengawasi perilaku dan etik hakim, sedangkan koreksi substansi putusan hanya melalui mekanisme hukum peradilan (MA).',
  },
  'TWK-416': {
    kind: 'civics-diagram',
    title: 'Mekanisme Konstitusional Jika RAPBN Ditolak DPR (Pasal 23 ayat 3)',
    variant: 'flow-steps',
    steps: [
      { label: 'Presiden Ajukan RAPBN', detail: 'Dibahas bersama DPR & pertimbangan DPD' },
      { label: 'Jika DPR Tidak Setuju', detail: 'Cegah kebuntuan anggaran negara' },
      { label: 'Gunakan APBN Tahun Lalu', detail: 'Pemerintah tetap berjalan normal' },
    ],
    conclusion:
      'Apabila DPR tidak menyetujui RAPBN yang diajukan Presiden, Pemerintah menjalankan APBN tahun anggaran sebelumnya.',
  },
  'TWK-417': {
    kind: 'civics-diagram',
    title: 'Desentralisasi Asimetris / Otonomi Khusus dalam Negara Kesatuan',
    variant: 'center-region',
    conclusion:
      'Otonomi khusus (Aceh, Papua, DKI, DIY) tetap berada di bawah satu kedaulatan nasional & UUD 1945, bukan negara bagian federal.',
  },
  'TWK-420': {
    kind: 'civics-diagram',
    title: 'Batas Limitatif Pengujian Norma: MK vs MA vs Tap MPR',
    variant: 'judicial-review',
    highlight: 'MK',
    conclusion:
      'MK hanya menguji UU terhadap UUD 1945; peraturan di bawah UU diuji MA, sedangkan Tap MPR berada di atas UU (di luar objek uji MK).',
  },
  'TWK-425': {
    kind: 'civics-diagram',
    title: 'Dinamika Presidensial Multipartai Pasca-Amandemen UUD 1945',
    variant: 'state-branches',
    highlight: 'DPR',
    conclusion:
      'Presiden memiliki legitimasi langsung rakyat (tak bisa dibubarkan/membubarkan DPR), namun pengesahan UU & RAPBN menuntut koalisi bersama DPR.',
  },
};
