// Build Day: at a board swap the new PC gets put together by hand. The film in cine.js waits here until it is done.
import { screws } from './cine.js';
export async function buildDay(g, k) { await screws(g, k, false); }
