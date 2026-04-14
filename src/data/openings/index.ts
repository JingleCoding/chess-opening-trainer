export { ruyLopez } from './ruyLopez';
export { italian } from './italian';
export { scotch } from './scotch';
export { kingsGambit } from './kingsGambit';
export { london } from './london';
export { queensGambit } from './queensGambit';
export { sicilian } from './sicilian';
export { french } from './french';
export { caroKann } from './caroKann';
export { kingsIndian } from './kingsIndian';
export { nimzoIndian } from './nimzoIndian';

import { ruyLopez } from './ruyLopez';
import { italian } from './italian';
import { scotch } from './scotch';
import { kingsGambit } from './kingsGambit';
import { london } from './london';
import { queensGambit } from './queensGambit';
import { sicilian } from './sicilian';
import { french } from './french';
import { caroKann } from './caroKann';
import { kingsIndian } from './kingsIndian';
import { nimzoIndian } from './nimzoIndian';
import type { Opening } from '../../types/opening';

export const ALL_OPENINGS: Opening[] = [
  ruyLopez,
  italian,
  scotch,
  kingsGambit,
  london,
  queensGambit,
  sicilian,
  french,
  caroKann,
  kingsIndian,
  nimzoIndian,
];
