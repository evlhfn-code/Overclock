// Small WebGL2 toolkit: programs, targets, bloom, and a warping sprite batch.
export const VS_FULL = `#version 300 es
precision highp float; out vec2 uv; void main(){ vec2 p=vec2((gl_VertexID<<1)&2, gl_VertexID&2); uv=p; gl_Position=vec4(p*2.-1.,0.,1.); }`;
export const NOISE = `
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec2 hash2(vec2 p){ float n=hash(p); return vec2(n,hash(p+n+3.1)); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+vec2(17.1,9.2); a*=.5; } return s; }
`;
export class GL {
  constructor(canvas, opt = {}) {
    this.canvas = canvas;
    const gl = (this.gl = canvas.getContext('webgl2', { alpha: false, antialias: !!opt.aa, depth: !!opt.depth, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!opt.keep }));
    if (!gl) throw new Error('webgl2');
    this.vao = gl.createVertexArray(); gl.disable(gl.DITHER);
  }
  prog(vs, fs) {
    const gl = this.gl, mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const p = gl.createProgram(), a = mk(gl.VERTEX_SHADER, vs), b = mk(gl.FRAGMENT_SHADER, fs); gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { const e = gl.getShaderInfoLog(a) + '\n' + gl.getShaderInfoLog(b) + '\n' + gl.getProgramInfoLog(p); console.error(e); throw new Error('shader: ' + e.slice(0, 600)); }
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const f = gl.getActiveUniform(p, i), k = f.name.replace('[0]', ''); u[k] = gl.getUniformLocation(p, f.name); }
    gl.deleteShader(a); gl.deleteShader(b); return { p, u };
  }
  tex(w, h, { data = null, mip = false, wrap = false, nearest = false } = {}) {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    if (data && !(data instanceof Uint8Array)) { gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, data); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); }
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    const m = wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, m); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, m);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, nearest ? gl.NEAREST : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : nearest ? gl.NEAREST : gl.LINEAR); if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    return { t, w, h };
  }
  target(w, h, o = {}) {
    const gl = this.gl; w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h)); const x = this.tex(w, h, o); x.f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, x.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x.t, 0);
    if (o.depth) { x.d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, x.d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, x.d); }
    return x;
  }
  // Multisampled target that resolves into a texture.
  msTarget(w, h, samples = 4) {
    const gl = this.gl; w = Math.round(w); h = Math.round(h); const out = this.target(w, h), s = Math.min(samples, gl.getParameter(gl.MAX_SAMPLES)); out.ms = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, out.ms);
    out.rc = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, out.rc); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, s, gl.RGBA8, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, out.rc);
    out.rd = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, out.rd); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, s, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, out.rd);
    return out;
  }
  resolve(x) { const gl = this.gl; gl.bindFramebuffer(gl.READ_FRAMEBUFFER, x.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, x.f); gl.blitFramebuffer(0, 0, x.w, x.h, 0, 0, x.w, x.h, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]); }
  free(x) { if (!x) return; const gl = this.gl; gl.deleteTexture(x.t); x.f && gl.deleteFramebuffer(x.f); x.d && gl.deleteRenderbuffer(x.d); x.ms && gl.deleteFramebuffer(x.ms); x.rc && gl.deleteRenderbuffer(x.rc); x.rd && gl.deleteRenderbuffer(x.rd); }
  to(x, raw) { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, x ? (raw && x.ms) || x.f : null); gl.viewport(0, 0, x ? x.w : this.canvas.width, x ? x.h : this.canvas.height); }
  use(pr) { this.gl.useProgram(pr.p); return pr.u; }
  bind(unit, x, loc) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, x.t); if (loc) gl.uniform1i(loc, unit); }
  full() { const gl = this.gl; gl.bindVertexArray(this.vao); gl.drawArrays(gl.TRIANGLES, 0, 3); }
}

const BLOOM_DOWN = `#version 300 es
precision mediump float; in vec2 uv; out vec4 o; uniform sampler2D t; uniform vec2 px; uniform float th;
void main(){ vec3 c=texture(t,uv).rgb*4.; c+=texture(t,uv+px*vec2(-1,-1)).rgb+texture(t,uv+px*vec2(1,-1)).rgb+texture(t,uv+px*vec2(-1,1)).rgb+texture(t,uv+px*vec2(1,1)).rgb; c/=8.;
 if(th>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(th,1.,l); } o=vec4(c,1.); }`;
const BLOOM_UP = `#version 300 es
precision mediump float; in vec2 uv; out vec4 o; uniform sampler2D t; uniform sampler2D b; uniform vec2 px; uniform float k;
void main(){ vec3 c=(texture(t,uv+px*vec2(-2,0)).rgb+texture(t,uv+px*vec2(2,0)).rgb+texture(t,uv+px*vec2(0,2)).rgb+texture(t,uv+px*vec2(0,-2)).rgb+2.*(texture(t,uv+px*vec2(-1,1)).rgb+texture(t,uv+px*vec2(1,1)).rgb+texture(t,uv+px*vec2(1,-1)).rgb+texture(t,uv+px*vec2(-1,-1)).rgb))/12.;
 o=vec4(c*k+texture(b,uv).rgb,1.); }`;
export class Bloom {
  constructor(g, w, h) { this.g = g; this.d = g.prog(VS_FULL, BLOOM_DOWN); this.u = g.prog(VS_FULL, BLOOM_UP); this.size(w, h); }
  size(w, h) { const g = this.g; (this.l || []).forEach(x => g.free(x)); (this.v || []).forEach(x => g.free(x)); this.l = []; this.v = []; for (let i = 0, k = 4; i < 4; i++, k *= 2) { this.l.push(g.target(w / k, h / k)); if (i < 3) this.v.push(g.target(w / k, h / k)); } }
  run(src, th = 0.6, k = 0.85) {
    const g = this.g, gl = g.gl; gl.disable(gl.BLEND); let u = g.use(this.d), s = src;
    for (let i = 0; i < 4; i++) { g.to(this.l[i]); g.bind(0, s, u.t); gl.uniform2f(u.px, 1 / s.w * (i ? 1 : 1.5), 1 / s.h * (i ? 1 : 1.5)); gl.uniform1f(u.th, i ? 0 : th); g.full(); s = this.l[i]; }
    u = g.use(this.u); for (let i = 2; i >= 0; i--) { g.to(this.v[i]); g.bind(0, s, u.t); g.bind(1, this.l[i], u.b); gl.uniform2f(u.px, 0.5 / s.w, 0.5 / s.h); gl.uniform1f(u.k, k); g.full(); s = this.v[i]; }
    return s;
  }
}

// Sprite batch. Each sprite is a small grid, so it can bend and stretch as it falls toward a pull point.
const SP_VS = `#version 300 es
precision highp float; layout(location=0) in vec2 q; layout(location=1) in vec4 a; layout(location=2) in vec4 b; layout(location=3) in vec4 c; layout(location=4) in vec4 d;
uniform vec2 res; uniform vec2 atlas; uniform vec3 cam; out vec2 uv; out vec4 col; out float add;
void main(){ // a: x y w h  b: u v uw vh (px)  c: rgba  d: rot, additive, pullIndexStrength, flash
 float s=sin(d.x), k=cos(d.x); vec2 l=(q-.5)*a.zw; vec2 p=a.xy+vec2(l.x*k-l.y*s,l.x*s+l.y*k);
 PULL
 uv=(b.xy+q*b.zw)/atlas; col=c; add=d.y; p=(p-cam.xy)*cam.z+cam.xy; gl_Position=vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,0.,1.); }`;
const PULL = `if(d.z>0.){ vec2 v=p-pull.xy; float r=length(v)+.001; float rh=pull.z; float x=rh/r; float tw=d.z*min(2.6,1.5*x*x*x); float sn=sin(tw), cs=cos(tw); v=vec2(v.x*cs-v.y*sn,v.x*sn+v.y*cs); float sq=1.-d.z*.62*clamp(x*x-.12,0.,1.); p=pull.xy+v*max(sq,.05); }`;
const SP_FS = `#version 300 es
precision mediump float; in vec2 uv; in vec4 col; in float add; out vec4 o; uniform sampler2D t;
void main(){ vec4 c=texture(t,uv); c*=vec4(col.rgb*col.a,col.a); o=vec4(c.rgb,c.a*(1.-add)); }`;
export class Sprites {
  constructor(g, max = 4096, grid = 1, pull = false) {
    const gl = g.gl; this.g = g; this.max = max; this.data = new Float32Array(max * 16); this.n = 0;
    this.pr = g.prog(SP_VS.replace('PULL', pull ? PULL : '').replace('uniform vec3 cam;', 'uniform vec3 cam; uniform vec3 pull;'), SP_FS);
    const v = []; for (let y = 0; y < grid; y++) for (let x = 0; x < grid; x++) { const a = x / grid, b = y / grid, c = (x + 1) / grid, d = (y + 1) / grid; v.push(a, b, c, b, a, d, c, b, c, d, a, d); }
    this.vc = v.length / 2; this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao);
    const q = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.buf); gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW);
    for (let i = 0; i < 4; i++) { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, 64, i * 16); gl.vertexAttribDivisor(i + 1, 1); } gl.bindVertexArray(null);
  }
  // f: atlas frame {x,y,w,h}
  add(f, x, y, w, h, rot = 0, r = 1, g = 1, b = 1, a = 1, add = 0, pull = 0) {
    if (this.n >= this.max) return; const d = this.data, i = this.n++ * 16;
    d[i] = x; d[i + 1] = y; d[i + 2] = w; d[i + 3] = h; d[i + 4] = f.x; d[i + 5] = f.y; d[i + 6] = f.w; d[i + 7] = f.h; d[i + 8] = r; d[i + 9] = g; d[i + 10] = b; d[i + 11] = a; d[i + 12] = rot; d[i + 13] = add; d[i + 14] = pull; d[i + 15] = 0;
  }
  flush(tex, rw, rh, cx = 0, cy = 0, cz = 1, pull) {
    if (!this.n) return; const g = this.g, gl = g.gl, u = g.use(this.pr); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); g.bind(0, tex, u.t); gl.uniform2f(u.res, rw, rh); gl.uniform2f(u.atlas, tex.w, tex.h); gl.uniform3f(u.cam, cx, cy, cz); if (u.pull && pull) gl.uniform3f(u.pull, pull[0], pull[1], pull[2]);
    gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.data, 0, this.n * 16); gl.drawArraysInstanced(gl.TRIANGLES, 0, this.vc, this.n); gl.bindVertexArray(null); this.n = 0;
  }
}

// Shelf packer that draws cells into one canvas.
export class Atlas {
  constructor(size = 2048) { this.c = document.createElement('canvas'); this.c.width = this.c.height = size; this.x = this.c.getContext('2d'); this.size = size; this.cx = 0; this.cy = 0; this.rh = 0; this.f = {}; }
  put(name, w, h, draw) { const p = 2; if (this.cx + w + p > this.size) { this.cx = 0; this.cy += this.rh + p; this.rh = 0; } if (this.cy + h > this.size) throw new Error('atlas full at ' + name); const c = this.x; c.save(); c.beginPath(); c.rect(this.cx, this.cy, w, h); c.clip(); c.translate(this.cx, this.cy); draw(c, w, h); c.restore(); const f = (this.f[name] = { x: this.cx, y: this.cy, w, h }); this.cx += w + p; this.rh = Math.max(this.rh, h); return f; }
}
// Bitmap text drawn through the sprite batch.
export class GlyphFont {
  constructor(atlas, font, px, chars, key) { this.g = {}; this.px = px; const m = atlas.x; for (const ch of chars) { m.font = `${px}px ${font}`; const w = m.measureText(ch).width; this.g[ch] = { f: atlas.put(key + ch, Math.ceil(w + px * 0.3), Math.ceil(px * 1.25), (c, W, H) => { c.font = `${px}px ${font}`; c.textBaseline = 'alphabetic'; c.lineJoin = 'round'; c.lineWidth = px * 0.2; c.strokeStyle = 'rgba(10,4,20,.92)'; c.strokeText(ch, px * 0.15, px * 0.98); c.fillStyle = '#fff'; c.fillText(ch, px * 0.15, px * 0.98); }), w }; } }
  width(s) { let w = 0; for (const c of s) w += this.g[c] ? this.g[c].w : this.px * 0.3; return w; }
  draw(sp, s, x, y, size, r, g, b, a) { const k = size / this.px; x -= (this.width(s) * k) / 2; for (const ch of s) { const q = this.g[ch]; if (!q) { x += size * 0.3; continue; } sp.add(q.f, x + (q.w * k) / 2, y, q.f.w * k, q.f.h * k, 0, r, g, b, a); x += q.w * k; } }
}
// Keeps the frame rate up by trading resolution for speed on slower phones. If going all the way down
// changes nothing, something else sets the pace (Low Power Mode caps at 30), so it goes back to sharp and stays there.
export class Scaler {
  constructor(max) { this.max = max; this.s = max; this.t = 0; this.n = 0; this.cool = 2; this.want = null; this.min = 1; this.fresh(); }
  // Forget what was learned, for example because the window has another size now
  fresh() { this.up = this.tries = this.capped = this.was = this.top = this.dull = this.nope = this.fast = 0; this.from = null; this.locked = false; }
  set(s, cool = 2) { this.s = s; this.cool = cool; this.up = 0; return true; }
  tick(dt) {
    if (this.want) return this.want !== this.s ? this.set(this.want) : false; if (this.hold) { this.t = this.n = 0; this.cool = 2; return false; } if (dt > 0.1) return false;
    this.t += dt; this.n++; if (this.t < 1.2) return false; const fps = this.n / this.t; this.t = this.n = 0; if (this.cool > 0) { this.cool--; return false; } if (this.min < 1) return this.seek(fps);
    if (this.capped) { if (fps > this.capped * 1.5) { this.capped = 0; this.from = null; } else if (fps < this.capped * 0.85 && this.s > 1) return this.set(Math.max(1, this.s - 0.5)); return false; }
    if (fps < 50) {
      if (!this.from) this.from = { fps, s: this.s };
      if (this.s > 1.3) return this.set(Math.max(1, this.s - 0.35));
      if (this.s > 1 && fps > this.from.fps * 1.15 && fps < 28) return this.set(1);
      this.capped = fps; return this.set(fps < this.from.fps * 1.15 ? this.from.s : Math.max(1, (1 + this.from.s) / 2));
    }
    this.from = null;
    if (fps > 57 && this.s < this.max && !this.locked && ++this.up > 20) { if (++this.tries > 2) this.locked = true; return this.set(Math.min(this.max, this.s + 0.25)); }
    return false;
  }
  // A computer: anything between a weak chip that needs far fewer dots and a slow processor that would not care. Try the lowest level once. If that is no faster, dots are not the problem.
  // If it is, climb until a step is too much, and stay on the one before
  seek(fps) {
    const { was: b, from: f } = this; if (fps < 50) {
      this.up = 0; if (b) { this.was = this.age = 0; this.top = this.s; return this.set(b); }
      if (f) { this.from = null; if (fps < f.fps * 1.15) { this.nope = Math.min(5, this.nope + 1); this.dull = 60 << this.nope; return this.set(f.s); } this.top = f.s; return false; }
      if (this.dull > 0 || this.s <= this.min) { this.dull--; return false; } this.from = { fps, s: this.s }; return this.set(this.min);
    }
    if (f) { this.top = f.s; this.from = null; this.age = 0; this.fast = 1; } if (b && ++this.ok > 8) this.was = 0; if (this.top && ++this.age > 150 && this.tries < 3) { this.top = 0; this.tries++; }
    const n = Math.min(this.max, this.s + 0.15); if (fps > 57 && n > this.s && n < (this.top || 9) && ++this.up > (this.fast ? 4 : 20)) { this.up = this.ok = 0; this.was = this.s; return this.set(n); }
    return false;
  }
}
