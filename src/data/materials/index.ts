import type { StudyModule } from '../../types';
import { twkMaterials } from './twkMaterials';
import { tiuMaterials } from './tiuMaterials';
import { tkpMaterials } from './tkpMaterials';

export const ALL_MATERIALS: StudyModule[] = [
  ...twkMaterials,
  ...tiuMaterials,
  ...tkpMaterials,
];

export { twkMaterials, tiuMaterials, tkpMaterials };
