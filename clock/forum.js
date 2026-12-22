// BeigeBoard, a forum from the nineties, on the monitor. The regulars write about what you just did.
import { h } from '../shared/ui.js';
export class Forum {
  constructor(g) { this.g = g; }
  // Something happened that people might talk about. k: what, d: the details
  tell(k, d) { void k; void d; }
  // The page in the Apps drawer
  menu(bd) { bd.append(h('p', { class: 'note' }, 'Dialing...')); }
}
