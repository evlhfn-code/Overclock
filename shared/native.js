// Everything that talks to the phone. In a plain browser these fall back to nothing or to localStorage.
const port = typeof window !== 'undefined' && window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.n;
const post = s => { if (port) try { port.postMessage(s); } catch {} };
export const isNative = !!port;
export const haptic = { on: true, level: 1 };
let lastH = 0;
// style: 0 light, 1 medium, 2 heavy, 3 soft, 4 rigid
export function hap(style = 0, power = 0.7, gap = 28) {
  if (!haptic.on) return; const t = performance.now(); if (t - lastH < gap) return; lastH = t;
  post('h' + style + Math.min(1, power * haptic.level).toFixed(2));
}
export const hapTick = () => { if (!haptic.on) return; const t = performance.now(); if (t - lastH < 22) return; lastH = t; post('t'); };
export const hapNote = n => haptic.on && post('n' + n); // 0 success, 1 warning, 2 error
// Custom patterns. Events: [time, power, sharpness, duration?]; curve: [[time, power], ...]
export function hapPattern(events, curve) {
  if (!haptic.on) return;
  const P = events.map(([t, i, s, d]) => ({ Event: { Time: t, EventType: d ? 'HapticContinuous' : 'HapticTransient', ...(d ? { EventDuration: d } : {}), EventParameters: [{ ParameterID: 'HapticIntensity', ParameterValue: Math.min(1, i * haptic.level) }, { ParameterID: 'HapticSharpness', ParameterValue: s }] } }));
  if (curve) P.push({ ParameterCurve: { ParameterID: 'HapticIntensityControl', Time: 0, ParameterCurveControlPoints: curve.slice(0, 16).map(([t, v]) => ({ Time: t, ParameterValue: v })) } });
  lastH = performance.now();
  post('a' + JSON.stringify({ Version: 1, Pattern: P }));
}
export const copyText = s => { if (port) post('c' + s); else if (navigator.clipboard) navigator.clipboard.writeText(s).catch(() => {}); };
export const askPaste = cb => { window.__paste = cb; if (port) post('p'); };
export const keepAwake = b => post('k' + (b ? 1 : 0));
export const hardReload = () => { if (port) post('r'); else location.reload(); };
export function readSave(key) {
  if (typeof window !== 'undefined' && window.__NATIVE && window.__NATIVE.save) return window.__NATIVE.save;
  try { return localStorage.getItem(key); } catch { return null; }
}
export function writeSave(key, str) { post('s' + str); if (!port) try { localStorage.setItem(key, str); } catch {} }
export const packSave = (tag, json) => tag + btoa(unescape(encodeURIComponent(json)));
export function unpackSave(tag, s) { s = (s || '').trim().replace(/\s+/g, ''); if (!s.startsWith(tag)) return null; try { const o = JSON.parse(decodeURIComponent(escape(atob(s.slice(tag.length))))); return o && typeof o === 'object' ? o : null; } catch { return null; } }
