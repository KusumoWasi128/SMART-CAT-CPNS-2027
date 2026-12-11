import type { RawQuestion } from './tiuUtils';
import { buildTiuArgumenInduktif } from './tiuLatestHotsVerbal';
import { buildTiuDeretTabel } from './tiuLatestHotsTabel';
import { buildTiuSufficiencyAndCost } from './tiuLatestHotsDataBiaya';

export function buildTiuLatestHots(): RawQuestion[] {
  return [
    ...buildTiuArgumenInduktif(),
    ...buildTiuDeretTabel(),
    ...buildTiuSufficiencyAndCost(),
  ];
}
