import type { SimulationConfig } from '../types';

export const APP_VERSION = '2027.1.0';

export const DEFAULT_EXAM_CONFIG: SimulationConfig = {
  mode: 'SKD',
  twkCount: 30,
  tiuCount: 35,
  tkpCount: 45,
  durationMinutes: 100,
  passingGradeTWK: 65,
  passingGradeTIU: 80,
  passingGradeTKP: 166,
  twkCorrectPoints: 5,
  tiuCorrectPoints: 5,
  ruleLabel: 'Acuan Regulasi Sebelumnya (KepmenPANRB No. 321/2024)',
};

export const EXAM_RULE_PRESETS: Array<{
  id: string;
  label: string;
  description: string;
  config: SimulationConfig;
}> = [
  {
    id: 'kepmenpanrb-2024',
    label: 'Acuan SKD Sebelumnya (110 Soal · 100 Menit)',
    description:
      'Mengacu pada ketentuan ambang batas SKD periode sebelumnya: TWK 30 soal (Skor Min. PG 65), TIU 35 soal (Skor Min. PG 80), TKP 45 soal (Skor Min. PG 166). Dapat berubah mengikuti aturan resmi CPNS 2027.',
    config: DEFAULT_EXAM_CONFIG,
  },
  {
    id: 'latihan-ringkas',
    label: 'Simulasi Ringkas (55 Soal · 50 Menit)',
    description:
      'Setengah porsi SKD untuk latihan cepat harian: TWK 15 soal (Skor Min. PG 35), TIU 18 soal (Skor Min. PG 45), TKP 22 soal (Skor Min. PG 82).',
    config: {
      mode: 'SKD',
      twkCount: 15,
      tiuCount: 18,
      tkpCount: 22,
      durationMinutes: 50,
      passingGradeTWK: 35,
      passingGradeTIU: 45,
      passingGradeTKP: 82,
      twkCorrectPoints: 5,
      tiuCorrectPoints: 5,
      ruleLabel: 'Simulasi Ringkas Kustom',
    },
  },
  {
    id: 'sprint-20',
    label: 'Uji Cepat 20 Soal (20 Soal · 20 Menit)',
    description:
      'Format pemanasan cepat manajemen waktu CAT: TWK 6 soal (Skor Min. PG 15), TIU 7 soal (Skor Min. PG 20), TKP 7 soal (Skor Min. PG 28).',
    config: {
      mode: 'SKD',
      twkCount: 6,
      tiuCount: 7,
      tkpCount: 7,
      durationMinutes: 20,
      passingGradeTWK: 15,
      passingGradeTIU: 20,
      passingGradeTKP: 28,
      twkCorrectPoints: 5,
      tiuCorrectPoints: 5,
      ruleLabel: 'Uji Cepat 20 Soal',
    },
  },
];

export const OFFICIAL_DISCLAIMER =
  'Catatan Validitas CPNS 2027: Ketentuan teknis resmi (jumlah soal, durasi, bobot, dan nilai ambang batas) untuk seleksi CPNS 2027 menunggu pengumuman resmi Kementerian PANRB dan BKN. Angka bawaan pada aplikasi ini mengacu pada regulasi SKD periode sebelumnya sebagai simulasi acuan dan dapat disesuaikan kapan saja di menu Simulasi atau Pengaturan.';

export const VERIFIED_REFERENCES = [
  {
    title: 'UUD Negara Republik Indonesia Tahun 1945 (Naskah Perubahan I–IV)',
    publisher: 'Majelis Permusyawaratan Rakyat RI',
    scope: 'Materi TWK: Konstitusi, Sistem Ketatanegaraan, Lembaga Negara',
  },
  {
    title: 'Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara',
    publisher: 'Pemerintah Republik Indonesia',
    scope: 'Materi TWK & TKP: Nilai Dasar ASN BerAKHLAK, Profesionalisme, Integritas',
  },
  {
    title: 'Ketetapan MPR & Pedoman Pembinaan Ideologi Pancasila',
    publisher: 'Badan Pembinaan Ideologi Pancasila (BPIP)',
    scope: 'Materi TWK: Pengamalan Pancasila & Pilar Kebangsaan',
  },
  {
    title: 'Ejaan Bahasa Indonesia yang Disempurnakan (EYD V) & KBBI VI',
    publisher: 'Badan Pengembangan dan Pembinaan Bahasa Kemendikbudristek',
    scope: 'Materi TIU Verbal & TWK Bahasa Persatuan',
  },
  {
    title: 'KepmenPANRB No. 321 Tahun 2024 tentang Nilai Ambang Batas SKD (Acuan Sebelumnya)',
    publisher: 'Kementerian PANRB RI',
    scope: 'Konfigurasi Simulasi CAT Acuan Sebelumnya (Dapat Disesuaikan untuk 2027)',
  },
];
