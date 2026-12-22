// Screens that are wider than they are tall: Chromebooks and laptops. Phones and upright tablets keep the one column they always had.
// Three columns: monitor and controls, the PC, the drawer. In smaller windows two, and the drawer slides over the PC.
import { clamp } from '../shared/num.js';
import { isNative } from '../shared/native.js';
export const cols = (W, H) => {
  if (W < 600 || W < H * 0.95) return { col: 1, L: 0, D: 0 };
  if (W < 1060) { const L = Math.round(clamp(W * 0.47, 300, 480)); return { col: 2, L, D: W - L }; }
  const rest = W - H * 0.9; return { col: 3, L: Math.round(clamp(rest * 0.53, 344, 520)), D: Math.round(clamp(rest * 0.47, 336, 470)) };
};
// How tall the monitor may get. Below it there has to be room for the controls, and in a tall enough window for the mood, drinks and events
export const SHORT = 560, monH = (w, H) => Math.min((w - 30) * 0.549 + 40, H - (H < SHORT ? 216 : 316));
// Films and arcade games are upright pictures. On a wide screen they stand in the middle, a is height by width
export const upright = (W, H, a) => { a = a || (H / W >= 1.43 || (isNative && H > W) ? H / W : 1.45); const w = Math.min(W, H / a), h = w * a; return { x: (W - w) / 2, y: (H - h) / 2, w, h, a }; };
