import {
  QuestionCollector,
  rotateAligned,
  type RawQuestion,
} from './tiuUtils';
import type { Difficulty, FiguralVisual } from '../../types';

type ShapeConfig = FiguralVisual['optionShapes'][0];
type ShapeKind = ShapeConfig['shape'];
type FillKind = ShapeConfig['fill'];

const FILL_ID: Record<FillKind, string> = {
  outline: 'polos (outline)',
  striped: 'bergaris diagonal (arsir)',
  solid: 'penuh terisi (solid)',
};

const SHAPE_ID: Record<ShapeKind, string> = {
  circle: 'Lingkaran',
  square: 'Persegi',
  triangle: 'Segitiga',
  diamond: 'Belah Ketupat',
  pentagon: 'Segi Lima',
  hexagon: 'Segi Enam',
  star: 'Bintang',
  cross: 'Tanda Plus',
};

const INNER_ID: Record<NonNullable<ShapeConfig['inner']>, string> = {
  none: 'tanpa simbol dalam',
  dot: 'titik emas di pusat',
  line: 'garis penunjuk emas dari pusat ke tepi',
};

function normRot(r: number): number {
  return ((r % 360) + 360) % 360;
}

function effectiveVisualKey(s: ShapeConfig): string {
  const inner = s.inner ?? 'none';
  let rot = normRot(s.rotation);
  if (inner !== 'line') {
    if (s.shape === 'circle') rot = 0;
    else if (s.shape === 'square' || s.shape === 'diamond' || s.shape === 'cross') rot = rot % 90;
    else if (s.shape === 'hexagon') rot = rot % 60;
    else if (s.shape === 'pentagon' || s.shape === 'star') rot = rot % 72;
    else if (s.shape === 'triangle') rot = rot % 120;
  }
  return `${s.shape}|${s.fill}|${s.dots}|${inner}|${rot}`;
}

function describeShape(s: ShapeConfig): string {
  const inner = s.inner ?? 'none';
  const rot = normRot(s.rotation);
  return `${SHAPE_ID[s.shape]} ${FILL_ID[s.fill]}, ${s.dots} titik tepi, rotasi ${rot}°, dan ${INNER_ID[inner]}`;
}

function ensureDistinctOptions(
  correct: ShapeConfig,
  candidates: ShapeConfig[]
): [ShapeConfig, ShapeConfig, ShapeConfig, ShapeConfig, ShapeConfig] {
  const seen = new Set<string>([effectiveVisualKey(correct)]);
  const chosen: ShapeConfig[] = [correct];

  for (const cand of candidates) {
    const k = effectiveVisualKey(cand);
    if (!seen.has(k)) {
      seen.add(k);
      chosen.push(cand);
      if (chosen.length === 5) break;
    }
  }

  const fallbackShapes: ShapeKind[] = [
    'triangle',
    'square',
    'pentagon',
    'hexagon',
    'diamond',
    'star',
    'cross',
    'circle',
  ];
  const fallbackFills: FillKind[] = ['outline', 'striped', 'solid'];
  let idx = 0;
  while (chosen.length < 5) {
    const alt: ShapeConfig = {
      shape: fallbackShapes[(idx + 1) % fallbackShapes.length],
      fill: fallbackFills[(idx + 1) % fallbackFills.length],
      rotation: normRot(correct.rotation + ((idx % 3) + 1) * 90),
      dots: (correct.dots + idx + 1) % 6,
      inner: correct.inner ?? 'line',
    };
    const k = effectiveVisualKey(alt);
    if (!seen.has(k)) {
      seen.add(k);
      chosen.push(alt);
    }
    idx++;
  }

  return chosen as [ShapeConfig, ShapeConfig, ShapeConfig, ShapeConfig, ShapeConfig];
}

// Sebaran indeks acak tepat 60% (15 dari 25 per subtest = 60 dari 100 soal Figural) yang memuat spoiler ringan di soal
const SPOILER_SUBSET = new Set<number>([0, 1, 3, 5, 6, 8, 9, 11, 13, 14, 16, 18, 20, 22, 24]);

const STD_FIG_LABELS: [string, string, string, string, string] = [
  'Gambar A',
  'Gambar B',
  'Gambar C',
  'Gambar D',
  'Gambar E',
];

export function buildTiuFigural(): RawQuestion[] {
  const c = new QuestionCollector();

  const SHAPES_ALL: ShapeKind[] = [
    'triangle',
    'square',
    'pentagon',
    'hexagon',
    'diamond',
    'star',
    'cross',
    'circle',
  ];
  const POLYGONS: ShapeKind[] = ['triangle', 'square', 'pentagon', 'hexagon'];
  const POLY_SIDES: Record<ShapeKind, number> = {
    triangle: 3,
    square: 4,
    diamond: 4,
    pentagon: 5,
    hexagon: 6,
    star: 5,
    cross: 4,
    circle: 0,
  };
  const FILLS: FillKind[] = ['outline', 'striped', 'solid'];

  // =========================================================================
  // 1. ANALOGI GAMBAR (25: 6 Mudah, 9 Menengah, 10 Sulit)
  // =========================================================================
  const anaMat = 'Figural: Analogi Gambar';
  const anaSub = 'Analogi Gambar';

  const anaNeutralStems = [
    'Amati hubungan perubahan dari gambar 1 ke gambar 2, lalu terapkan pola yang sama dari gambar 3 ke (?)',
    'Gambar 1 bertransformasi menjadi gambar 2 dengan aturan tertentu. Figur manakah yang sepadan melanjutkan gambar 3?',
    'Tentukan figur yang tepat untuk menggantikan tanda tanya (?) agar analogi 1 → 2 :: 3 → ? terpenuhi secara konsisten.',
    'Berdasarkan pola pasangan acuan pertama (1 → 2), pilihlah figur hasil transformasi yang tepat untuk gambar 3.',
    'Analogi visual: temukan gambar pilihan (A–E) yang memiliki hubungan sebanding terhadap gambar 3 sebagaimana gambar 2 terhadap gambar 1.',
  ];

  interface AnalogyRule {
    diff: Difficulty;
    s1: ShapeConfig;
    s2: ShapeConfig;
    s3: ShapeConfig;
    ans: ShapeConfig;
    cueHint: string;
    ruleDesc: string;
    deltas: string[];
  }

  const analogyRules: AnalogyRule[] = [];

  for (let i = 0; i < 25; i++) {
    const diff: Difficulty = i < 6 ? 'Mudah' : i < 15 ? 'Menengah' : 'Sulit';
    const baseShape1 = SHAPES_ALL[i % SHAPES_ALL.length];
    const baseShape3 = SHAPES_ALL[(i + 3) % SHAPES_ALL.length];
    const baseRot1 = ((i * 45) % 360);
    const baseRot3 = (((i + 2) * 90) % 360);
    const baseFill1 = FILLS[i % 3];
    const baseFill3 = FILLS[(i + 1) % 3];
    const dots1 = (i % 4) + 1;
    const dots3 = ((i + 1) % 4) + 1;

    if (diff === 'Mudah') {
      const rotDelta = i % 2 === 0 ? 90 : 180;
      const dotDelta = i % 2 === 0 ? 1 : 0;
      const fillShift = 1;
      const s1: ShapeConfig = { shape: baseShape1, rotation: baseRot1, fill: baseFill1, dots: dots1, inner: 'line' };
      const s2: ShapeConfig = {
        shape: baseShape1,
        rotation: normRot(baseRot1 + rotDelta),
        fill: FILLS[(FILLS.indexOf(baseFill1) + fillShift) % 3],
        dots: dots1 + dotDelta,
        inner: 'line',
      };
      const s3: ShapeConfig = { shape: baseShape3, rotation: baseRot3, fill: baseFill3, dots: dots3, inner: 'line' };
      const ans: ShapeConfig = {
        shape: baseShape3,
        rotation: normRot(baseRot3 + rotDelta),
        fill: FILLS[(FILLS.indexOf(baseFill3) + fillShift) % 3],
        dots: dots3 + dotDelta,
        inner: 'line',
      };
      analogyRules.push({
        diff,
        s1,
        s2,
        s3,
        ans,
        cueHint: 'amati pergerakan arah garis penunjuk serta pergeseran corak isiannya',
        deltas: [
          `Bentuk tetap (${SHAPE_ID[baseShape3]})`,
          `Rotasi +${rotDelta}° (${baseRot3}° → ${ans.rotation}°)`,
          `Isian: ${FILL_ID[baseFill3]} → ${FILL_ID[ans.fill]}`,
          dotDelta > 0 ? `Titik +1 (${dots3} → ${ans.dots})` : `Titik tetap (${ans.dots})`,
        ],
        ruleDesc: `Bentuk bangun tetap sama (${SHAPE_ID[baseShape3]}), garis penunjuk berputar +${rotDelta}° searah jarum jam (dari ${baseRot3}° menjadi ${ans.rotation}°), corak isian bergeser 1 tingkat dari ${FILL_ID[baseFill3]} menjadi ${FILL_ID[ans.fill]}, dan jumlah titik tepi ${dotDelta > 0 ? `bertambah 1 (menjadi ${ans.dots})` : `tetap ${ans.dots}`}.`,
      });
    } else if (diff === 'Menengah') {
      const p1 = POLYGONS[i % 3];
      const p2 = POLYGONS[(i % 3) + 1];
      const p3 = POLYGONS[(i + 1) % 3];
      const p4 = POLYGONS[((i + 1) % 3) + 1];
      const usePolyShift = i % 2 === 1;
      const rotDelta = i % 3 === 0 ? 135 : i % 3 === 1 ? 270 : 90;
      const dotDelta = i % 2 === 0 ? 2 : -1;
      const fShift = 2;

      const sh1 = usePolyShift ? p1 : baseShape1;
      const sh2 = usePolyShift ? p2 : baseShape1;
      const sh3 = usePolyShift ? p3 : baseShape3;
      const sh4 = usePolyShift ? p4 : baseShape3;
      const d1 = dotDelta < 0 ? 4 : 1;
      const d3 = dotDelta < 0 ? 3 : 2;

      const s1: ShapeConfig = { shape: sh1, rotation: baseRot1, fill: baseFill1, dots: d1, inner: 'line' };
      const s2: ShapeConfig = {
        shape: sh2,
        rotation: normRot(baseRot1 + rotDelta),
        fill: FILLS[(FILLS.indexOf(baseFill1) + fShift) % 3],
        dots: d1 + dotDelta,
        inner: 'line',
      };
      const s3: ShapeConfig = { shape: sh3, rotation: baseRot3, fill: baseFill3, dots: d3, inner: 'line' };
      const ans: ShapeConfig = {
        shape: sh4,
        rotation: normRot(baseRot3 + rotDelta),
        fill: FILLS[(FILLS.indexOf(baseFill3) + fShift) % 3],
        dots: d3 + dotDelta,
        inner: 'line',
      };
      analogyRules.push({
        diff,
        s1,
        s2,
        s3,
        ans,
        cueHint: `periksa keterkaitan antara ${usePolyShift ? 'perubahan sisi poligon, ' : ''}perubahan arah garis penunjuk, dan jumlah titik tepinya`,
        deltas: [
          usePolyShift ? `Sisi +1 (${SHAPE_ID[sh3]} → ${SHAPE_ID[sh4]})` : `Bentuk tetap (${SHAPE_ID[sh4]})`,
          `Rotasi +${rotDelta}° (${baseRot3}° → ${ans.rotation}°)`,
          `Isian: ${FILL_ID[baseFill3]} → ${FILL_ID[ans.fill]}`,
          `Titik ${dotDelta > 0 ? `+${dotDelta}` : dotDelta} (${d3} → ${ans.dots})`,
        ],
        ruleDesc: `${
          usePolyShift
            ? `Jumlah sisi bangun bertambah 1 (${SHAPE_ID[sh3]} → ${SHAPE_ID[sh4]}), `
            : `Bentuk bangun tetap (${SHAPE_ID[sh4]}), `
        }rotasi garis penunjuk bertambah +${rotDelta}° (menjadi ${ans.rotation}°), corak isian bergeser dari ${FILL_ID[baseFill3]} menjadi ${FILL_ID[ans.fill]}, dan jumlah titik tepi ${
          dotDelta > 0 ? `bertambah ${dotDelta}` : `berkurang ${Math.abs(dotDelta)}`
        } menjadi ${ans.dots}.`,
      });
    } else {
      const p1 = POLYGONS[i % 3];
      const p2 = POLYGONS[(i % 3) + 1];
      const p3 = POLYGONS[((i + 1) % 3)];
      const p4 = POLYGONS[((i + 1) % 3) + 1];
      const rotDelta = i % 2 === 0 ? 135 : 225;
      const d1 = (i % 3) + 1;
      const d3 = ((i + 1) % 3) + 2;
      const dotDelta = i % 2 === 0 ? 2 : -1;

      const s1: ShapeConfig = { shape: p1, rotation: baseRot1, fill: baseFill1, dots: d1, inner: 'line' };
      const s2: ShapeConfig = {
        shape: p2,
        rotation: normRot(baseRot1 + rotDelta),
        fill: FILLS[(FILLS.indexOf(baseFill1) + 1) % 3],
        dots: d1 + dotDelta,
        inner: 'line',
      };
      const s3: ShapeConfig = { shape: p3, rotation: baseRot3, fill: baseFill3, dots: d3, inner: 'line' };
      const ans: ShapeConfig = {
        shape: p4,
        rotation: normRot(baseRot3 + rotDelta),
        fill: FILLS[(FILLS.indexOf(baseFill3) + 1) % 3],
        dots: d3 + dotDelta,
        inner: 'line',
      };
      analogyRules.push({
        diff,
        s1,
        s2,
        s3,
        ans,
        cueHint: 'lacak empat unsur yang berubah serentak: sisi bangun, arah garis, corak isian, dan titik tepi',
        deltas: [
          `Sisi +1 (${SHAPE_ID[p3]} → ${SHAPE_ID[p4]})`,
          `Rotasi +${rotDelta}° (${baseRot3}° → ${ans.rotation}°)`,
          `Isian: ${FILL_ID[baseFill3]} → ${FILL_ID[ans.fill]}`,
          `Titik ${dotDelta > 0 ? '+2' : '-1'} (${d3} → ${ans.dots})`,
        ],
        ruleDesc: `Empat aturan serentak: (1) poligon bertambah 1 sisi dari ${SHAPE_ID[p3]} menjadi ${SHAPE_ID[p4]}; (2) garis penunjuk emas berputar +${rotDelta}° dari ${baseRot3}° menjadi ${ans.rotation}°; (3) corak isian berubah dari ${FILL_ID[baseFill3]} menjadi ${FILL_ID[ans.fill]}; (4) titik tepi ${
          dotDelta > 0 ? 'bertambah 2' : 'berkurang 1'
        } menjadi ${ans.dots} buah.`,
      });
    }
  }

  analogyRules.forEach((rule, i) => {
    const rawCands: ShapeConfig[] = [
      rule.ans,
      { ...rule.ans, rotation: normRot(rule.ans.rotation + 90) },
      { ...rule.ans, fill: FILLS[(FILLS.indexOf(rule.ans.fill) + 1) % 3] },
      { ...rule.ans, dots: (rule.ans.dots + 1) % 6 },
      { ...rule.ans, shape: SHAPES_ALL[(SHAPES_ALL.indexOf(rule.ans.shape) + 2) % SHAPES_ALL.length], rotation: normRot(rule.ans.rotation + 180) },
    ];
    const unique5 = ensureDistinctOptions(rule.ans, rawCands);
    const { arr, zeroNewIdx } = rotateAligned(unique5, i + 1);
    const ansLetter = String.fromCharCode(65 + zeroNewIdx);
    const hasCue = SPOILER_SUBSET.has(i);
    const qText = hasCue
      ? `[F-A${String(i + 1).padStart(2, '0')}] Tentukan figur yang tepat untuk mengisi tanda tanya (?) pada analogi di atas. (Petunjuk ringan: ${rule.cueHint}).`
      : `[F-A${String(i + 1).padStart(2, '0')}] ${anaNeutralStems[i % anaNeutralStems.length]}`;

    const exp = `Jawaban benar adalah Gambar ${ansLetter} (${describeShape(rule.ans)}). Analisis pola transformasi (1 → 2 diterapkan ke 3 → ?): ${rule.ruleDesc} Opsi pengecoh lainnya melanggar salah satu komponen rotasi, jumlah titik, isian, atau bentuk bangun.`;

    c.pushAlignedQ(
      anaSub,
      rule.diff,
      qText,
      STD_FIG_LABELS,
      zeroNewIdx,
      exp,
      anaMat,
      'Pecah transformasi figural per atribut (bentuk, isian, rotasi garis emas, jumlah titik) agar tidak terkecoh distraktor yang mirip sebagian.',
      {
        type: 'analogy',
        promptShapes: [rule.s1, rule.s2, rule.s3],
        optionShapes: arr,
      },
      {
        kind: 'figural-breakdown',
        title: 'Bedah Transformasi Analogi (1 → 2 :: 3 → ?)',
        deltas: rule.deltas,
      }
    );
  });

  // =========================================================================
  // 2. KETIDAKSAMAAN GAMBAR (25: 6 Mudah, 10 Menengah, 9 Sulit)
  // =========================================================================
  const oddMat = 'Figural: Ketidaksamaan Gambar (Odd One Out)';
  const oddSub = 'Ketidaksamaan Gambar';

  const oddNeutralStems = [
    'Empat dari lima figur di bawah ini memiliki kesamaan pola tertentu. Pilih satu figur yang TIDAK mengikuti kesamaan kelompok tersebut.',
    'Identifikasi satu figur yang ganjil atau menyimpang dari kesamaan prinsip empat figur lainnya.',
    'Dari kelima gambar berikut, manakah satu gambar yang berbeda karakteristiknya secara prinsip?',
    'Tentukan satu figur pengecualian yang tidak memenuhi aturan bersama keempat figur lain.',
  ];

  for (let i = 0; i < 25; i++) {
    const diff: Difficulty = i < 6 ? 'Mudah' : i < 16 ? 'Menengah' : 'Sulit';
    let anomaly: ShapeConfig;
    let normals: [ShapeConfig, ShapeConfig, ShapeConfig, ShapeConfig];
    let cueHint = '';
    let ruleDesc = '';
    let sharedRule = '';
    let anomalyReason = '';

    if (diff === 'Mudah') {
      if (i % 3 === 0) {
        const targetRot = ((i * 90) % 360);
        const badRot = normRot(targetRot + 180);
        anomaly = { shape: SHAPES_ALL[i % 5], rotation: badRot, fill: 'striped', dots: 2, inner: 'line' };
        normals = [
          { shape: SHAPES_ALL[(i + 1) % 5], rotation: targetRot, fill: 'outline', dots: 1, inner: 'line' },
          { shape: SHAPES_ALL[(i + 2) % 5], rotation: targetRot, fill: 'solid', dots: 3, inner: 'line' },
          { shape: SHAPES_ALL[(i + 3) % 5], rotation: targetRot, fill: 'striped', dots: 4, inner: 'line' },
          { shape: SHAPES_ALL[(i + 4) % 5], rotation: targetRot, fill: 'outline', dots: 2, inner: 'line' },
        ];
        cueHint = 'amati keseragaman arah garis penunjuk emas di dalam setiap figur';
        sharedRule = `Arah garis penunjuk sama: ${targetRot}°`;
        anomalyReason = `Sudut berbeda: ${badRot}°`;
        ruleDesc = `Keempat figur lainnya memiliki garis penunjuk emas tepat mengarah ke sudut ${targetRot}°, sedangkan figur anomali mengarah ke ${badRot}° (berlawanan 180°).`;
      } else if (i % 3 === 1) {
        const goodFill = FILLS[i % 3];
        const badFill = FILLS[(i + 1) % 3];
        anomaly = { shape: SHAPES_ALL[i % 6], rotation: 0, fill: badFill, dots: 3, inner: 'line' };
        normals = [
          { shape: SHAPES_ALL[(i + 1) % 6], rotation: 90, fill: goodFill, dots: 1, inner: 'line' },
          { shape: SHAPES_ALL[(i + 2) % 6], rotation: 180, fill: goodFill, dots: 2, inner: 'line' },
          { shape: SHAPES_ALL[(i + 3) % 6], rotation: 270, fill: goodFill, dots: 4, inner: 'line' },
          { shape: SHAPES_ALL[(i + 4) % 6], rotation: 45, fill: goodFill, dots: 5, inner: 'line' },
        ];
        cueHint = 'perhatikan keseragaman corak arsiran atau isian bidangnya';
        sharedRule = `Corak seragam: ${FILL_ID[goodFill]}`;
        anomalyReason = `Corak berbeda: ${FILL_ID[badFill]}`;
        ruleDesc = `Keempat figur lainnya konsisten menggunakan corak ${FILL_ID[goodFill]}, sedangkan satu figur menyimpang karena bercorak ${FILL_ID[badFill]}.`;
      } else {
        anomaly = { shape: 'pentagon', rotation: 0, fill: 'outline', dots: 3, inner: 'line' };
        normals = [
          { shape: 'triangle', rotation: 90, fill: 'striped', dots: 2, inner: 'line' },
          { shape: 'square', rotation: 180, fill: 'solid', dots: 4, inner: 'line' },
          { shape: 'hexagon', rotation: 270, fill: 'outline', dots: 2, inner: 'line' },
          { shape: 'diamond', rotation: 45, fill: 'solid', dots: 4, inner: 'line' },
        ];
        cueHint = 'periksa sifat genap atau ganjil dari jumlah titik di tepi bangun';
        sharedRule = 'Titik tepi berjumlah genap (2 atau 4)';
        anomalyReason = 'Titik tepi ganjil (3)';
        ruleDesc = `Keempat figur lainnya memiliki titik tepi berjumlah genap (2 atau 4 titik), sedangkan figur pengecualian memiliki 3 titik (ganjil).`;
      }
    } else if (diff === 'Menengah') {
      if (i % 2 === 0) {
        const badShape = POLYGONS[i % 4];
        const badDots = (POLY_SIDES[badShape] % 5) + 1 === POLY_SIDES[badShape] ? 1 : (POLY_SIDES[badShape] % 5) + 1;
        anomaly = { shape: badShape, rotation: 90, fill: FILLS[i % 3], dots: badDots, inner: 'line' };
        normals = [
          { shape: 'triangle', rotation: 0, fill: 'outline', dots: 3, inner: 'line' },
          { shape: 'square', rotation: 90, fill: 'striped', dots: 4, inner: 'line' },
          { shape: 'pentagon', rotation: 180, fill: 'solid', dots: 5, inner: 'line' },
          { shape: 'hexagon', rotation: 270, fill: 'outline', dots: 6, inner: 'line' },
        ];
        normals = normals.map((n, idx) =>
          n.shape === badShape ? { ...n, shape: 'diamond', dots: 4, rotation: idx * 45 } : n
        ) as [ShapeConfig, ShapeConfig, ShapeConfig, ShapeConfig];
        cueHint = 'bandingkan jumlah sisi bangun dengan banyaknya titik tepi pada tiap figur';
        sharedRule = 'Jumlah titik = Jumlah sisi bangun';
        anomalyReason = `${POLY_SIDES[badShape]} sisi, tetapi ${badDots} titik`;
        ruleDesc = `Keempat figur lainnya memenuhi aturan: jumlah titik tepi SAMA DENGAN jumlah sisi bangunnya (Segitiga=3, Persegi/Belah Ketupat=4, Segi Lima=5, Segi Enam=6). Figur pengecualian adalah ${SHAPE_ID[badShape]} (${POLY_SIDES[badShape]} sisi) namun hanya memiliki ${badDots} titik.`;
      } else {
        anomaly = { shape: 'hexagon', rotation: 180, fill: 'solid', dots: 1, inner: 'line' };
        normals = [
          { shape: 'triangle', rotation: 90, fill: 'outline', dots: 1, inner: 'line' },
          { shape: 'square', rotation: 180, fill: 'striped', dots: 2, inner: 'line' },
          { shape: 'pentagon', rotation: 270, fill: 'solid', dots: 3, inner: 'line' },
          { shape: 'diamond', rotation: 0, fill: 'outline', dots: 4, inner: 'line' },
        ];
        cueHint = 'uji hubungan antara jumlah titik tepi dan arah rotasi garis penunjuknya';
        sharedRule = 'Sudut = (Titik × 90°) mod 360°';
        anomalyReason = '1 titik bersudut 180° (harusnya 90°)';
        ruleDesc = `Keempat figur memenuhi rumus sudut rotasi = (jumlah titik × 90°) mod 360° (1 titik → 90°, 2 titik → 180°, 3 titik → 270°, 4 titik → 0°). Figur yang menyimpang memiliki 1 titik tetapi rotasi garis penunjuknya 180° (seharusnya 90°).`;
      }
    } else {
      if (i % 2 === 0) {
        anomaly = { shape: 'star', rotation: 90, fill: 'solid', dots: 1, inner: 'line' };
        normals = [
          { shape: 'triangle', rotation: 0, fill: 'outline', dots: 5, inner: 'line' },
          { shape: 'square', rotation: 90, fill: 'striped', dots: 4, inner: 'line' },
          { shape: 'pentagon', rotation: 180, fill: 'solid', dots: 3, inner: 'line' },
          { shape: 'hexagon', rotation: 270, fill: 'striped', dots: 4, inner: 'line' },
        ];
        cueHint = 'cari nilai tetap yang menghubungkan tingkat kepekatan corak isian dan banyaknya titik tepi';
        sharedRule = 'Bobot corak (1/2/3) + Titik = 6';
        anomalyReason = 'Solid (3) + 1 titik = 4 ≠ 6';
        ruleDesc = `Invarian tersembunyi: jika bobot corak dihitung (polos = 1, bergaris = 2, solid = 3), maka pada keempat figur lain berlaku (bobot corak + jumlah titik = 6). Figur pengecualian bertipe solid (bobot 3) dengan 1 titik tepi (3 + 1 = 4 ≠ 6).`;
      } else {
        anomaly = { shape: 'cross', rotation: 45, fill: 'striped', dots: 3, inner: 'line' };
        normals = [
          { shape: 'triangle', rotation: 135, fill: 'solid', dots: 2, inner: 'line' },
          { shape: 'square', rotation: 180, fill: 'outline', dots: 4, inner: 'line' },
          { shape: 'pentagon', rotation: 225, fill: 'striped', dots: 1, inner: 'line' },
          { shape: 'hexagon', rotation: 270, fill: 'solid', dots: 3, inner: 'line' },
        ];
        cueHint = 'hubungkan banyaknya sisi luar figur dengan arah sudut garis penunjuknya';
        sharedRule = 'Sudut = Jumlah sisi × 45°';
        anomalyReason = '4 sisi bersudut 45° (harusnya 180°)';
        ruleDesc = `Keempat figur lain memenuhi aturan sudut garis penunjuk = jumlah sisi × 45° (Segitiga=135°, Persegi=180°, Segi Lima=225°, Segi Enam=270°). Figur Tanda Plus (4 sisi siku terluar) menyimpang karena bersudut 45° (seharusnya 180°).`;
      }
    }

    const unique5 = ensureDistinctOptions(anomaly, [anomaly, ...normals]);
    const { arr, zeroNewIdx } = rotateAligned(unique5, i * 2 + 1);
    const ansLetter = String.fromCharCode(65 + zeroNewIdx);
    const hasCue = SPOILER_SUBSET.has(i);
    const qText = hasCue
      ? `[F-K${String(i + 1).padStart(2, '0')}] Pilihlah satu figur yang tidak sekelompok dengan empat figur lainnya. (Petunjuk ringan: ${cueHint}).`
      : `[F-K${String(i + 1).padStart(2, '0')}] ${oddNeutralStems[i % oddNeutralStems.length]}`;

    const exp = `Jawaban benar adalah Gambar ${ansLetter} (${describeShape(anomaly)}). ${ruleDesc}`;

    c.pushAlignedQ(
      oddSub,
      diff,
      qText,
      STD_FIG_LABELS,
      zeroNewIdx,
      exp,
      oddMat,
      'Jika perbedaan tidak langsung tampak pada bentuk luar, uji hubungan matematis antarelemen (titik vs sisi, sudut vs indeks, atau bobot arsiran).',
      {
        type: 'odd-one-out',
        promptShapes: [],
        optionShapes: arr,
      },
      {
        kind: 'figural-breakdown',
        title: 'Pengelompokan Ketidaksamaan Figur',
        sharedRule,
        anomalyReason,
      }
    );
  }

  // =========================================================================
  // 3. SERIAL GAMBAR (25: 6 Mudah, 10 Menengah, 9 Sulit)
  // =========================================================================
  const serMat = 'Figural: Serial Gambar (Kelanjutan Pola)';
  const serSub = 'Serial Gambar';

  const serNeutralStems = [
    'Tentukan figur kelima yang paling tepat melanjutkan barisan gambar (1 → 2 → 3 → 4 → ?) di atas.',
    'Berdasarkan pola perubahan beruntun pada empat gambar awal, figur manakah yang seharusnya menempati kotak tanda tanya?',
    'Amati pergerakan tiap elemen dari gambar 1 hingga gambar 4, lalu pilih lanjutan gambar ke-5 yang konsisten.',
    'Lanjutkan deret figur berikut secara logis dengan memilih satu dari lima opsi gambar A–E.',
  ];

  for (let i = 0; i < 25; i++) {
    const diff: Difficulty = i < 6 ? 'Mudah' : i < 16 ? 'Menengah' : 'Sulit';
    const promptShapes: ShapeConfig[] = [];
    let ans: ShapeConfig;
    let cueHint = '';
    let ruleDesc = '';
    let stepLabels: string[] = [];

    if (diff === 'Mudah') {
      const sh = SHAPES_ALL[i % SHAPES_ALL.length];
      const stepRot = i % 2 === 0 ? 90 : 45;
      const startRot = (i * 45) % 360;
      const dotStart = i % 2 === 0 ? 1 : 5;
      const dotDir = i % 2 === 0 ? 1 : -1;

      for (let k = 0; k < 5; k++) {
        const cfg: ShapeConfig = {
          shape: sh,
          rotation: normRot(startRot + k * stepRot),
          fill: FILLS[(i + k) % 3],
          dots: dotStart + k * dotDir,
          inner: 'line',
        };
        if (k < 4) promptShapes.push(cfg);
        else ans = cfg;
      }
      stepLabels = Array.from({ length: 4 }, () => `+${stepRot}°, ${dotDir > 0 ? '+1' : '-1'} ttk`);
      cueHint = 'amati pergeseran sudut tetap garis penunjuk beserta urutan titik tepinya';
      ruleDesc = `Bentuk tetap ${SHAPE_ID[sh]}, garis penunjuk berputar +${stepRot}° tiap langkah (menjadi ${ans!.rotation}°), isian berulang 3 tahap (${FILL_ID[ans!.fill]}), dan jumlah titik ${dotDir > 0 ? 'naik 1' : 'turun 1'} tiap langkah menjadi ${ans!.dots}.`;
    } else if (diff === 'Menengah') {
      const sA = POLYGONS[i % 4];
      const sB = POLYGONS[(i + 2) % 4];
      const accAngles = [0, 45, 135, 270, 90];
      const baseOff = (i * 45) % 360;
      const dotPattern = i % 2 === 0 ? [1, 3, 2, 4, 3] : [5, 3, 4, 2, 3];

      for (let k = 0; k < 5; k++) {
        const cfg: ShapeConfig = {
          shape: k % 2 === 0 ? sA : sB,
          rotation: normRot(baseOff + accAngles[k]),
          fill: FILLS[(i + k * 2) % 3],
          dots: dotPattern[k],
          inner: 'line',
        };
        if (k < 4) promptShapes.push(cfg);
        else ans = cfg;
      }
      const rotDeltas = ['+45°', '+90°', '+135°', '+180°'];
      stepLabels = rotDeltas.map((r, idx) => {
        const dDiff = dotPattern[idx + 1] - dotPattern[idx];
        return `${r}, ${dDiff > 0 ? `+${dDiff}` : dDiff} ttk`;
      });
      cueHint = 'perhatikan perubahan selisih sudut rotasi yang bertingkat dan pergantian dua bentuknya';
      ruleDesc = `Empat pola serentak: (1) bentuk berselang-seling ${SHAPE_ID[sA]} dan ${SHAPE_ID[sB]} (langkah ke-5 kembali ke ${SHAPE_ID[sA]}); (2) sudut garis penunjuk bertambah bertingkat +45°, +90°, +135°, +180° sehingga berakhir di ${ans!.rotation}°; (3) corak isian mundur 1 tahap menjadi ${FILL_ID[ans!.fill]}; (4) titik mengikuti pola ${dotPattern.slice(0, 4).join(',')} → ${ans!.dots}.`;
    } else {
      const polySeq: ShapeKind[] =
        i % 2 === 0
          ? ['triangle', 'square', 'pentagon', 'hexagon', 'triangle']
          : ['hexagon', 'pentagon', 'square', 'triangle', 'hexagon'];
      const rotSteps = [0, 90, 225, 45, 270];
      const baseOff = (i * 45) % 360;
      const dotsSeq = i % 2 === 0 ? [1, 2, 4, 3, 5] : [6, 5, 3, 4, 2];

      for (let k = 0; k < 5; k++) {
        const cfg: ShapeConfig = {
          shape: polySeq[k],
          rotation: normRot(baseOff + rotSteps[k]),
          fill: FILLS[(i + k) % 3],
          dots: dotsSeq[k],
          inner: 'line',
        };
        if (k < 4) promptShapes.push(cfg);
        else ans = cfg;
      }
      const rotDeltas = ['+90°', '+135°', '+180°', '+225°'];
      stepLabels = rotDeltas.map((r, idx) => {
        const dDiff = dotsSeq[idx + 1] - dotsSeq[idx];
        return `${r}, ${dDiff > 0 ? `+${dDiff}` : dDiff} ttk`;
      });
      cueHint = 'pisahkan pelacakan siklus sisi poligon, percepatan sudut putar, dan pola naik-turun titik tepinya';
      ruleDesc = `Deret HOTS 4 unsur: (1) bentuk mengikuti siklus poligon ${polySeq.slice(0, 4).map((p) => SHAPE_ID[p]).join(' → ')} → ${SHAPE_ID[ans!.shape]}; (2) rotasi bertambah +90°, +135°, +180°, +225° menuju ${ans!.rotation}°; (3) corak bergeser menjadi ${FILL_ID[ans!.fill]}; (4) titik tepi mengikuti pola (${dotsSeq.slice(0, 4).join(', ')}) dengan selisih ${i % 2 === 0 ? '+1, +2, −1, +2' : '−1, −2, +1, −2'} menghasilkan ${ans!.dots} titik.`;
    }

    const ansShape = ans!;
    const rawCands: ShapeConfig[] = [
      ansShape,
      { ...ansShape, rotation: normRot(ansShape.rotation + 90) },
      { ...ansShape, fill: FILLS[(FILLS.indexOf(ansShape.fill) + 1) % 3] },
      { ...ansShape, dots: (ansShape.dots + 1) % 6 },
      {
        ...ansShape,
        shape: POLYGONS[(POLYGONS.indexOf(ansShape.shape as ShapeKind) + 1 + 4) % 4],
        rotation: normRot(ansShape.rotation + 180),
      },
    ];
    const unique5 = ensureDistinctOptions(ansShape, rawCands);
    const { arr, zeroNewIdx } = rotateAligned(unique5, i * 3 + 2);
    const ansLetter = String.fromCharCode(65 + zeroNewIdx);
    const hasCue = SPOILER_SUBSET.has(i);
    const qText = hasCue
      ? `[F-S${String(i + 1).padStart(2, '0')}] Figur kelima yang melanjutkan deret gambar di atas adalah .... (Petunjuk ringan: ${cueHint}).`
      : `[F-S${String(i + 1).padStart(2, '0')}] ${serNeutralStems[i % serNeutralStems.length]}`;

    const exp = `Jawaban benar adalah Gambar ${ansLetter} (${describeShape(ansShape)}). Pembahasan lengkap: ${ruleDesc}`;

    c.pushAlignedQ(
      serSub,
      diff,
      qText,
      STD_FIG_LABELS,
      zeroNewIdx,
      exp,
      serMat,
      'Catat perubahan antara gambar ke-1→2, ke-2→3, dan ke-3→4 untuk mendeteksi deret bertingkat maupun selang-seling.',
      {
        type: 'sequence',
        promptShapes,
        optionShapes: arr,
      },
      {
        kind: 'figural-breakdown',
        title: 'Alur Langkah Deret Figur (1 → 5)',
        stepLabels,
      }
    );
  }

  // =========================================================================
  // 4. POLA VISUAL / MATRIKS 3×3 (25: 4 Mudah, 9 Menengah, 12 Sulit)
  // =========================================================================
  const matMat = 'Figural: Pola Visual & Matriks Gambar';
  const matSub = 'Pola Visual';

  const matNeutralStems = [
    'Perhatikan keteraturan baris dan kolom pada matriks 3×3 di atas. Figur manakah yang paling tepat mengisi kotak tanda tanya (?)?',
    'Tentukan gambar yang tepat melengkapi sudut kanan bawah matriks 3×3 berikut sesuai hukum baris maupun kolomnya.',
    'Analisis distribusi bentuk, corak, rotasi, dan titik pada delapan sel matriks 3×3, lalu tentukan isi sel ke-9 (?).',
    'Manakah dari gambar A–E yang melengkapi matriks figur 3×3 secara konsisten?',
  ];

  for (let i = 0; i < 25; i++) {
    const diff: Difficulty = i < 4 ? 'Mudah' : i < 13 ? 'Menengah' : 'Sulit';
    // Pilih 3 bentuk unik & 3 fill unik sebagai basis Latin-square
    const rowShapes: [ShapeKind, ShapeKind, ShapeKind] = [
      SHAPES_ALL[i % 8],
      SHAPES_ALL[(i + 2) % 8],
      SHAPES_ALL[(i + 5) % 8],
    ];
    const rowFills: [FillKind, FillKind, FillKind] = [
      FILLS[i % 3],
      FILLS[(i + 1) % 3],
      FILLS[(i + 2) % 3],
    ];

    const cells: ShapeConfig[] = [];
    let cueHint = '';
    let ruleDesc = '';
    let matrixNotes: string[] = [];

    if (diff === 'Mudah') {
      const baseRot = (i * 90) % 360;
      for (let r = 0; r < 3; r++) {
        for (let col = 0; col < 3; col++) {
          cells.push({
            shape: rowShapes[(r + col) % 3],
            fill: rowFills[(r + 2 * col) % 3],
            rotation: normRot(baseRot + col * 90),
            dots: r + 1,
            inner: 'line',
          });
        }
      }
      cueHint = 'pastikan kelengkapan ragam bentuk bangun dan corak isian pada setiap baris maupun kolom';
      matrixNotes = [
        `Latin-Square: tiap baris memuat tepat 1 ${rowShapes.map((s) => SHAPE_ID[s]).join(', ')} dan 3 corak berbeda.`,
        `Rotasi +90° per kolom ke kanan → sel ke-9 bersudut ${cells[8].rotation}°.`,
        `Titik konstan per baris (baris 3 = 3 titik).`,
      ];
      ruleDesc = `Pada setiap baris dan kolom berlaku prinsip Latin-Square: tepat satu ${rowShapes.map((s) => SHAPE_ID[s]).join(', ')} dan satu dari tiap corak isian. Selain itu, arah garis penunjuk bergerak +90° per kolom ke kanan (kolom 3 = ${cells[8].rotation}°), dan titik tiap baris konstan (baris 3 = 3 titik).`;
    } else if (diff === 'Menengah') {
      const dotGrid = [
        [1, 2, 3],
        [2, 3, 5],
        [1, 4, 5],
      ];
      const dRows = i % 2 === 0 ? dotGrid : [
        [2, 1, 3],
        [1, 3, 4],
        [2, 4, 6],
      ];
      const baseRot = (i * 45) % 360;
      for (let r = 0; r < 3; r++) {
        for (let col = 0; col < 3; col++) {
          cells.push({
            shape: rowShapes[(r + col) % 3],
            fill: rowFills[(r + col * 2) % 3],
            rotation: normRot(baseRot + r * 90 + col * 90),
            dots: dRows[r][col],
            inner: 'line',
          });
        }
      }
      cueHint = 'amati hubungan banyaknya titik antara kolom pertama, kedua, dan ketiga pada tiap baris';
      matrixNotes = [
        `Latin-Square: 3 bentuk (${rowShapes.map((s) => SHAPE_ID[s]).join(', ')}) dan 3 corak lengkap tiap baris.`,
        `Titik Kolom 3 = Kolom 1 + Kolom 2 (${dRows[2][0]} + ${dRows[2][1]} = ${dRows[2][2]}).`,
        `Rotasi +90° ke kanan & ke bawah → sel ke-9 bersudut ${cells[8].rotation}°.`,
      ];
      ruleDesc = `Setiap baris memuat 3 bentuk dan 3 corak berbeda. Jumlah titik kolom 3 merupakan penjumlahan titik kolom 1 + kolom 2 (baris ke-3: ${dRows[2][0]} + ${dRows[2][1]} = ${dRows[2][2]} titik), serta garis penunjuk berputar +90° baik ke kanan maupun ke bawah menuju ${cells[8].rotation}°.`;
    } else {
      const colRotStep = i % 2 === 0 ? 135 : 45;
      const rowRotStep = i % 2 === 0 ? 90 : 135;
      const baseRot = (i * 45) % 360;
      const dotGrid =
        i % 2 === 0
          ? [
              [1, 2, 3],
              [3, 1, 2],
              [2, 3, 1],
            ]
          : [
              [4, 2, 2],
              [5, 2, 3],
              [6, 1, 5],
            ];

      for (let r = 0; r < 3; r++) {
        for (let col = 0; col < 3; col++) {
          cells.push({
            shape: rowShapes[(r * 2 + col) % 3],
            fill: rowFills[(r + col) % 3],
            rotation: normRot(baseRot + r * rowRotStep + col * colRotStep),
            dots: dotGrid[r][col],
            inner: 'line',
          });
        }
      }
      cueHint =
        i % 2 === 0
          ? 'periksa pergeseran arah garis penunjuk mendatar-menurun serta penyebaran jumlah titik tiap baris'
          : 'perhatikan pergeseran rotasi antarbaris-kolom serta keterkaitan hitung titik antarkolom';
      matrixNotes = [
        `Latin-Square: bentuk (${SHAPE_ID[cells[8].shape]}) & corak (${FILL_ID[cells[8].fill]}) melengkapi baris 3.`,
        `Rotasi +${rowRotStep}°/baris dan +${colRotStep}°/kolom → sudut ${cells[8].rotation}°.`,
        i % 2 === 0
          ? `Titik tiap baris/kolom berjumlah 6 (kombinasi 1, 2, 3) → ${cells[8].dots} titik.`
          : `Titik Kolom 3 = Kolom 1 − Kolom 2 (${dotGrid[2][0]} − ${dotGrid[2][1]} = ${dotGrid[2][2]} titik).`,
      ];
      ruleDesc =
        i % 2 === 0
          ? `Matriks HOTS 4 syarat: (1) bentuk dan corak tiap baris/kolom muncul tepat sekali (Latin-Square); (2) rotasi garis penunjuk bergeser +${rowRotStep}° per baris dan +${colRotStep}° per kolom sehingga sel ke-9 bersudut ${cells[8].rotation}°; (3) titik tiap baris & kolom berjumlah total 6 (kombinasi 1, 2, 3), menyisakan ${cells[8].dots} titik.`
          : `Matriks HOTS 4 syarat: (1) bentuk & corak mengikuti Latin-Square; (2) rotasi bergeser +${rowRotStep}° per baris dan +${colRotStep}° per kolom menuju ${cells[8].rotation}°; (3) jumlah titik memenuhi operasi kolom 3 = kolom 1 − kolom 2 (${dotGrid[2][0]} − ${dotGrid[2][1]} = ${dotGrid[2][2]} titik).`;
    }

    const promptShapes = cells.slice(0, 8);
    const ansShape = cells[8];
    const rawCands: ShapeConfig[] = [
      ansShape,
      { ...ansShape, rotation: normRot(ansShape.rotation + 90) },
      { ...ansShape, fill: FILLS[(FILLS.indexOf(ansShape.fill) + 1) % 3] },
      { ...ansShape, dots: (ansShape.dots + 1) % 6 },
      { ...ansShape, shape: rowShapes[(rowShapes.indexOf(ansShape.shape) + 1) % 3], rotation: normRot(ansShape.rotation + 180) },
    ];
    const unique5 = ensureDistinctOptions(ansShape, rawCands);
    const { arr, zeroNewIdx } = rotateAligned(unique5, i * 4 + 3);
    const ansLetter = String.fromCharCode(65 + zeroNewIdx);
    const hasCue = SPOILER_SUBSET.has(i);
    const qText = hasCue
      ? `[F-M${String(i + 1).padStart(2, '0')}] Figur yang paling tepat mengisi sel kosong (?) pada matriks 3×3 di atas adalah .... (Petunjuk ringan: ${cueHint}).`
      : `[F-M${String(i + 1).padStart(2, '0')}] ${matNeutralStems[i % matNeutralStems.length]}`;

    const exp = `Jawaban benar adalah Gambar ${ansLetter} (${describeShape(ansShape)}). Pembahasan lengkap matriks 3×3: ${ruleDesc}`;

    c.pushAlignedQ(
      matSub,
      diff,
      qText,
      STD_FIG_LABELS,
      zeroNewIdx,
      exp,
      matMat,
      'Pada matriks 3×3, cek terlebih dahulu apakah bentuk & arsiran tersebar unik per baris/kolom (Latin-Square), baru hitung aturan rotasi dan titik.',
      {
        type: 'matrix',
        promptShapes,
        optionShapes: arr,
      },
      {
        kind: 'figural-breakdown',
        title: 'Matriks 3×3 Terisi Lengkap & Aturan Pola',
        matrixNotes,
      }
    );
  }

  return c.getItems();
}
