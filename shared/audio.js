// A small synth: voices, drums, reverb and echo, plus a step sequencer that plays written songs with moving parts.
export const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
export class Synth {
  constructor() { this.on = false; this.mv = 0.7; this.sv = 0.8; this.voices = 0; this.song = null; this.step = 0; this.int = 0; this.chord = [60, 64, 67, 71]; this.scale = [0, 2, 4, 7, 9]; this.root = 60; this.heat = 0; }
  start() {
    this.woke = true; if (this.hold) return; // somebody has touched the page, so from now on there may be sound
    if (this.ctx) { if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {}); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; let c; try { c = new A({ latencyHint: 'interactive' }); } catch { return; } this.build(c); this.ctx.resume && this.ctx.resume().catch(() => {}); this.timer = setInterval(() => this.pump(), 40);
  }
  build(ctx) {
    this.ctx = ctx; const g = v => { const n = ctx.createGain(); n.gain.value = v; return n; };
    this.lim = ctx.createDynamicsCompressor(); this.lim.threshold.value = -12; this.lim.knee.value = 8; this.lim.ratio.value = 10; this.lim.attack.value = 0.003; this.lim.release.value = 0.16; this.out = g(this.quiet ? 0 : 0.8); this.out.connect(this.lim);
    // The limiter is a moment late, and a drum on top of a full chord could still clip. What is left over 0.8 gets rounded off, nothing gets past 0.99
    { const pre = g(0.5), sh = ctx.createWaveShaper(), n = 2048, cv = new Float32Array(n + 1); for (let i = 0; i <= n; i++) { const x = (i / n) * 4 - 2, a = Math.abs(x); cv[i] = Math.sign(x) * (a < 0.8 ? a : 0.8 + 0.19 * Math.tanh((a - 0.8) / 0.19)); } sh.curve = cv; this.lim.connect(pre); pre.connect(sh); sh.connect(ctx.destination); }
    this.music = g(this.mv); this.duck = g(1); this.tone = ctx.createBiquadFilter(); this.tone.type = 'lowpass'; this.tone.frequency.value = 18000; this.music.connect(this.duck);
    // A phone speaker cannot play the low notes. Their overtones can be heard, and the ear fills in the rest
    { const f = (type, hz) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = hz; return b; }, lo = f('lowpass', 200), sh = ctx.createWaveShaper(), n = 1024, cv = new Float32Array(n + 1), up = f('highpass', 210), top = f('lowpass', 1900), air = f('highshelf', 4200); for (let i = 0; i <= n; i++) cv[i] = Math.tanh(6 * (i / n * 2 - 1) + 0.45) - Math.tanh(0.45); sh.curve = cv; this.warm = g(0.5); air.gain.value = 5; this.music.connect(lo); lo.connect(sh); sh.connect(up); up.connect(top); top.connect(this.warm); this.warm.connect(this.duck); this.duck.connect(air); air.connect(this.tone); }
     this.tone.connect(this.out); this.sfx = g(this.sv); this.sfx.connect(this.out);
    const len = Math.floor(ctx.sampleRate * 2.6), ir = ctx.createBuffer(2, len, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < len; i++) { const t = i / len, k = 0.55 - 0.42 * t; lp += ((Math.random() * 2 - 1) - lp) * k; d[i] = lp * Math.pow(1 - t, 2.6) * (i < 400 ? i / 400 : 1); } }
    this.rev = ctx.createConvolver(); this.rev.buffer = ir; const rg = g(1.5); this.rev.connect(rg); rg.connect(this.out);
    this.del = ctx.createDelay(1.5); this.del.delayTime.value = 0.36; const fb = g(0.38), lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600; this.del.connect(lp); lp.connect(fb); fb.connect(this.del); const dg = g(0.7); lp.connect(dg); dg.connect(this.out);
    this.mrev = g(0.5); this.mrev.connect(this.rev); this.mdel = g(0.5); this.mdel.connect(this.del); this.srev = g(0.5); this.srev.connect(this.rev); this.sync();
    const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), n = nb.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1; this.nb = nb;
  }
  sync() { if (!this.ctx) return; const t = this.ctx.currentTime; this.music.gain.setTargetAtTime(this.mv * 0.8, t, 0.05); this.sfx.gain.setTargetAtTime(this.sv, t, 0.02); this.mrev.gain.setTargetAtTime(this.mv * 0.55, t, 0.05); this.mdel.gain.setTargetAtTime(this.mv * 0.5, t, 0.05); this.srev.gain.setTargetAtTime(this.sv * 0.45, t, 0.05); }
  volume(m, s) { this.mv = m; this.sv = s; this.sync(); }
  // The master switch. Songs and the beat keep going without a sound, so tapping on the beat still works
  hush(v) { this.quiet = !!v; if (this.out) this.out.gain.setTargetAtTime(v ? 0 : 0.8, this.ctx.currentTime, 0.03); }
  // One pitched voice. w: wave, a/d/s/r envelope, c: filter cutoff, ce: cutoff at the end, det: second oscillator offset in cents
  // A bad note must never stop the game.
  v(o) { try { this.tone1(o); } catch (e) { if (this.offline) throw e; } }
  n(o) { try { this.noise1(o); } catch (e) { if (this.offline) throw e; } }
  tone1(o) {
    const c = this.ctx; if (!c || c.state !== 'running' && !this.offline) return; if (!this.offline && (this.voices > 64 || !(o.m ? this.mv : this.sv))) return; // a voice nobody hears would cost as much as a loud one
    const t = Math.max(c.currentTime, o.t ?? c.currentTime), d = o.d ?? 0.2, a = o.a ?? 0.004, r = o.r ?? 0.08, bus = o.m ? this.music : this.sfx, vol = (o.v ?? 0.2) * (o.m && this.song ? this.song.gain || 1 : 1); if (vol <= 0.0005) return;
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + a); if (o.s !== undefined) { g.gain.setTargetAtTime(vol * o.s, t + a, d * 0.3); g.gain.setTargetAtTime(0, t + d, r / 3); } else g.gain.setTargetAtTime(0, t + a, d / 3.2);
    const end = t + a + d + (o.s !== undefined ? r * 2 : d * 0.9); let last = g; if (o.c) { const f = c.createBiquadFilter(); f.type = o.ft || 'lowpass'; f.Q.value = o.q ?? 0.8; f.frequency.setValueAtTime(o.c, t); if (o.ce) f.frequency.exponentialRampToValueAtTime(Math.max(30, o.ce), t + (o.ct ?? d)); f.connect(g); last = f; }
    const mk = (det, w) => { const s = c.createOscillator(); s.type = w; s.frequency.setValueAtTime(o.f, t); if (o.fe) s.frequency.exponentialRampToValueAtTime(Math.max(10, o.fe), t + (o.ft2 ?? d)); if (det) s.detune.value = det; if (o.vib) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = o.vib[0]; lg.gain.value = o.vib[1]; l.connect(lg); lg.connect(s.detune); l.start(t); l.stop(end); } s.connect(last); s.start(t); s.stop(end); return s; };
    const s = mk(o.det ? -o.det : 0, o.w || 'triangle'); if (o.det) mk(o.det, o.w2 || o.w || 'triangle'); if (o.fm) { const m = c.createOscillator(), mg = c.createGain(); m.frequency.value = o.f * o.fm[0]; mg.gain.setValueAtTime(o.f * o.fm[1], t); mg.gain.exponentialRampToValueAtTime(0.01, t + (o.fm[2] ?? d)); m.connect(mg); mg.connect(s.frequency); m.start(t); m.stop(end); }
    this.route(g, o, bus); this.voices++; s.onended = () => { this.voices--; g.disconnect(); };
  }
  route(g, o, bus) { let x = g; if (o.p && this.ctx.createStereoPanner) { const p = this.ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, o.p)); g.connect(p); x = p; } x.connect(bus); if (o.rv) { const k = this.ctx.createGain(); k.gain.value = o.rv; x.connect(k); k.connect(o.m ? this.mrev : this.srev); } if (o.dl) { const k = this.ctx.createGain(); k.gain.value = o.dl; x.connect(k); k.connect(this.mdel); } }
  noise1(o) {
    const c = this.ctx; if (!c || c.state !== 'running' && !this.offline) return; if (!this.offline && (this.voices > 64 || !(o.m ? this.mv : this.sv))) return; const t = Math.max(c.currentTime, o.t ?? c.currentTime), d = o.d ?? 0.1, s = c.createBufferSource(); s.buffer = this.nb; s.loop = true; const f = c.createBiquadFilter(); f.type = o.ft || 'highpass'; f.Q.value = o.q ?? 0.7; f.frequency.setValueAtTime(o.f ?? 6000, t); if (o.fe) f.frequency.exponentialRampToValueAtTime(Math.max(30, o.fe), t + d);
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime((o.v ?? 0.1) * (o.m && this.song ? this.song.gain || 1 : 1), t + (o.a ?? 0.002)); g.gain.setTargetAtTime(0, t + (o.a ?? 0.002) + (o.h ?? 0), d / 3.2); s.connect(f); f.connect(g); this.route(g, o, o.m ? this.music : this.sfx); s.start(t, Math.random()); s.stop(t + d * 1.9 + (o.a ?? 0) + (o.h ?? 0)); this.voices++; s.onended = () => { this.voices--; g.disconnect(); };
  }
  kick(t, v = 0.5, f = 118) { this.v({ t, f, fe: 42, ft2: 0.09, w: 'sine', d: 0.3, v, m: 1, a: 0.002 }); this.n({ t, d: 0.018, v: v * 0.16, f: 2600, m: 1 }); if (this.pumpK) { const g = this.duck.gain; g.setValueAtTime(1 - this.pumpK, t); g.linearRampToValueAtTime(1, t + 0.2); } }
  snare(t, v = 0.2) { this.n({ t, d: 0.15, v, f: 1700, ft: 'bandpass', q: 0.6, m: 1, rv: 0.25 }); this.v({ t, f: 205, fe: 150, d: 0.09, v: v * 0.8, w: 'triangle', m: 1 }); }
  clap(t, v = 0.2) { for (let i = 0; i < 3; i++) this.n({ t: t + i * 0.011, d: i === 2 ? 0.13 : 0.02, v, f: 1500, ft: 'bandpass', q: 1.1, m: 1, rv: 0.3 }); }
  hat(t, v = 0.07, open) { this.n({ t, d: open ? 0.2 : 0.035, v, f: 8200, m: 1, p: 0.2 }); }
  tick(t, v = 0.1, f = 1900) { this.v({ t, f, fe: f * 0.6, d: 0.03, v, w: 'square', c: 4500, m: 1, p: -0.2 }); }

  // Pull the music down for a moment so a big hit has room
  dip(v, t) { if (!this.ctx) return; const g = this.duck.gain, n = this.ctx.currentTime; try { g.cancelScheduledValues(n); g.setTargetAtTime(v, n, 0.03); g.setTargetAtTime(1, n + t, 0.18); } catch {} }
  play(song, soft) { if (this.song === song) { this.next = song; return; } this.next = song; if (!this.song || !soft) { this.song = song; this.step = 0; if (this.ctx) this.nt = this.ctx.currentTime + 0.12; } }
  stop(t = 0.4) { this.next = null; this.song = null; }
  pump() {
    const c = this.ctx; if (!c || c.state !== 'running') return;
    // Running on paper, but its clock stands still: off and on again
    if (c.currentTime !== this.ct) { this.ct = c.currentTime; this.cn = 0; } else if (!this.hold && ++this.cn > 12) { this.cn = 0; c.suspend().then(() => c.resume()).catch(() => {}); return; }
    if (this.nt === undefined || this.nt < c.currentTime - 0.4) this.nt = c.currentTime + 0.06; while (this.nt < c.currentTime + 0.18) { this.tickSong(this.nt); } }
  tickSong(t) {
    if (this.next && this.next !== this.song && this.step % 16 === 0) { this.song = this.next; this.step = 0; } const s = this.song; if (!s) { this.nt = t + 0.1; return; }
    const spb = 60 / (s.bpm * (this.rate || 1)) / 4, i = this.step % 16, bar = Math.floor(this.step / 16), sw = i % 2 ? (s.swing || 0) * spb : 0; const ch = s.prog[bar % s.prog.length]; if (i % 4 === 0) { (this.beats ||= []).push([t, spb * 4, Math.floor(this.step / 4)]); if (this.beats.length > 8) this.beats.shift(); } this.chord = ch[1]; this.bass = ch[0]; this.scale = s.scale; this.root = s.root; this.del.delayTime.setTargetAtTime(spb * (s.echo || 3), t, 0.05); try { s.play(this, t + sw, i, bar, ch, spb); } catch (e) { console.error(e); } this.step++; this.nt = t + spb;
  }
  // The nth note up a scale from a base, so effects always land in key.
  deg(n, base = this.root) { const L = this.scale.length, o = Math.floor(n / L); return base + o * 12 + this.scale[((n % L) + L) % L]; }
}
// Repeatable little melodies: a phrase is written once from a seed, then repeats with a turn at the end.
export function phrase(seed, len = 16, density = 0.4, range = 7) {
  let a = seed; const r = () => ((a = (a * 16807) % 2147483647) / 2147483647); const out = Array(len).fill(null); let n = 2 + Math.floor(r() * 3); for (let i = 0; i < len; i++) { const strong = i % 4 === 0 ? 0.32 : i % 2 === 0 ? 0.12 : -0.14; if (r() < density + strong) { const st = r(); n += st < 0.38 ? 1 : st < 0.74 ? -1 : st < 0.87 ? 2 : -2; if (n < 0) n = 1; if (n > range) n = range - 1; out[i] = n; } } return out;
}
export const hits = s => [...s.replace(/\s/g, '')].map(c => (c === '.' ? 0 : c === 'x' ? 0.7 : c === 'X' ? 1 : +c / 9));
