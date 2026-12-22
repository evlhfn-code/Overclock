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
export const copyText = (s, ok, no) => {
  if (port) { post('c' + s); ok && ok(); return; } const old = () => { const t = document.createElement('textarea'), a = document.activeElement; t.value = s; t.style.cssText = 'position:fixed;left:-999px'; document.body.append(t); t.select(); let r = false; try { r = document.execCommand('copy'); } catch {} t.remove(); if (a && a.focus) a.focus(); if (r) ok && ok(); else no && no(); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(() => ok && ok(), old); else old();
};
// A browser asks the player first, and may say no
export const askPaste = (cb, no) => { window.__paste = cb; if (port) return post('p'); const c = navigator.clipboard; if (c && c.readText) c.readText().then(cb).catch(() => no && no()); else if (no) no(); };
let wake = null, awake = false, asks = false;
const stayUp = () => { if (!awake || asks || document.hidden || (wake && !wake.released) || !navigator.wakeLock) return; asks = true; navigator.wakeLock.request('screen').then(l => { asks = false; if (awake) wake = l; else l.release(); }).catch(() => (asks = false)); };
export const keepAwake = b => { awake = !!b; if (port) return post('k' + (b ? 1 : 0)); if (b) stayUp(); else if (wake) { wake.release().catch(() => {}); wake = null; } };
if (!port && typeof document !== 'undefined') document.addEventListener('visibilitychange', stayUp); // a hidden page loses it
export const going = { on: false }; // the game itself starts the page again, so nobody has to be asked
export const hardReload = () => { if (port) return post('r'); going.on = true; location.reload(); setTimeout(() => { going.on = false; if (window.__stuck) window.__stuck(); }, 4000); };
// The name of the window carries the save over a reload as well. Some browsers keep nothing for a page that was opened as a file,
// and Chrome now and then reloads such a page with an old copy of its storage. The newer of the two counts. Behind a line break comes the PC before
const word = key => (typeof window !== 'undefined' && !port && String(window.name).startsWith(key + ':') ? window.name.slice(key.length + 1).split('\n') : []);
const say = (key, s, old = word(key)[1]) => { window.name = key + ':' + s + (old ? '\n' + old : ''); }, ls = k => { try { return localStorage.getItem(k); } catch { return null; } };
const newer = (n, l) => { const at = q => { try { return JSON.parse(q).seen || 0; } catch { return -1; } }; return !n || !l ? n || l || null : at(l) > at(n) ? l : n; }; // another tab may have played on, so the storage can be newer, too
export function readSave(key) {
  if (typeof window !== 'undefined' && window.__NATIVE && window.__NATIVE.save) return window.__NATIVE.save;
  const s = newer(word(key)[0], ls(key)); return s && s.startsWith('{"gone"') ? null : s;
}
export const readOld = key => newer(word(key)[1], ls(key + '.before'));
export function writeOld(key, s) { say(key, word(key)[0] || '', s || ''); try { if (s) localStorage.setItem(key + '.before', s); else localStorage.removeItem(key + '.before'); } catch {} }
export function dropSave(key) { try { localStorage.removeItem(key); } catch {} if (!port) say(key, `{"gone":1,"seen":${Date.now()}}`); }
// Says whether it worked. The phone always can, a browser may not be allowed to
export function writeSave(key, str) { if (port) { post('s' + str); return true; } say(key, str); try { localStorage.setItem(key, str); return localStorage.getItem(key) === str; } catch { return false; } }
export const packSave = (tag, json) => tag + btoa(unescape(encodeURIComponent(json)));
export function unpackSave(tag, s) { s = (s || '').trim().replace(/\s+/g, ''); if (!s.startsWith(tag)) return null; try { const o = JSON.parse(decodeURIComponent(escape(atob(s.slice(tag.length))))); return o && typeof o === 'object' ? o : null; } catch { return null; } }
