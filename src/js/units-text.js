// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// A metric value written in the unit the visitor chose.
import { convert } from './units.js';
import { number } from './format.js';

export { convert };
export function measure(v, unit, dec = 0) {
  const c = convert(v, unit);
  return `${number(c.v, dec)} ${c.unit}`;
}
