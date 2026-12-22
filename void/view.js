import { GL, VS_FULL, Bloom, Sprites, Atlas, GlyphFont, Scaler } from '../shared/gl.js';
import { SNACK, BOSS, BITS } from './art.js';
import { BG, MOOD } from './bg.js';
import { clamp, lerp, smooth } from '../shared/num.js';

const BGFS = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D A,B,nz; uniform vec2 res,off,c; uniform vec4 z; uniform float t,drift; // z: zoomA, zoomB, mix, brightness
vec3 pick(sampler2D s,float k){ vec2 p=vec2(uv.x,1.-uv.y)*res; vec2 q=(p-c)/k+c+off; vec2 u=q/(res*vec2(1.3,1.22))+vec2(.115,.09); vec2 m=smoothstep(vec2(-.02),vec2(.03),u)*smoothstep(vec2(1.02),vec2(.97),u); return texture(s,vec2(u.x,1.-u.y)).rgb*m.x*m.y; }
void main(){ vec3 a=z.z<1.?pick(A,z.x):vec3(0); vec3 k=z.z>0.?pick(B,z.y):vec3(0); vec3 col=mix(a,k,z.z)*z.w; if(drift>0.){ vec2 p=vec2(uv.x,1.-uv.y)*res/900.; float n=texture(nz,p+vec2(t*.011,t*.006)).r*.6+texture(nz,p*2.1-vec2(t*.008,0.)).g*.4; col*=1.-drift*.26*smoothstep(.46,.66,n); } o=vec4(col,1.); }`;

const COMP = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D sc,nz; uniform vec2 res; uniform float t,heat,light,cab,collapse,bang,frost,fade,jet; uniform vec4 H,H2,shock; uniform vec3 cA,cB,cC,dro; 
float n2(vec2 p){ return texture(nz,p).r; }
vec2 lens(vec2 q,vec4 h){ vec2 v=q-h.xy; float r=length(v)+.01; float te=h.z*1.2; float f=smoothstep(h.z*6.5,h.z*1.3,r)*h.w; return q-v*(te*te/(r*r+1.))*f; }
vec3 tap(vec2 q){ return texture(sc,vec2(q.x/res.x,1.-q.y/res.y)).rgb; }
vec4 disk(vec2 v,float R){ float rr=length(v)/R; if(rr>3.3) return vec4(0); float a=atan(v.y,v.x)/6.28318; float s=0.,w; float sp=.10+.2*heat;
 w=exp(-pow((rr-1.25)/.26,2.)); s+=w*texture(nz,vec2(a*2.+t*sp*1.7+rr*.35,rr*.32)).r; w=exp(-pow((rr-1.7)/.34,2.)); s+=w*texture(nz,vec2(a*3.+t*sp*1.1+rr*.42,rr*.27+.4)).g; w=exp(-pow((rr-2.3)/.45,2.)); s+=w*.85*texture(nz,vec2(a*3.+t*sp*.7+rr*.5,rr*.22+.7)).r;
 s=pow(s*1.35,1.7)*(1.1+heat*.9); float den=smoothstep(.98,1.12,rr)*smoothstep(3.1,1.2+.5*heat,rr); float dop=1.+.42*cos((a+.12)*6.28318); vec3 c=mix(cA,cB,smoothstep(1.08,1.6,rr)); c=mix(c,cC,smoothstep(1.5,2.6,rr)); float al=clamp(s*den*1.75*dop,0.,1.); return vec4(c*(1.+.35*dop*smoothstep(1.7,1.,rr)),al); }
vec3 plasma(float x){ return x<.25?mix(vec3(0.),vec3(.25,.03,.42),x*4.):x<.5?mix(vec3(.25,.03,.42),vec3(.95,.16,.4),x*4.-1.):x<.75?mix(vec3(.95,.16,.4),vec3(1.,.66,.2),x*4.-2.):mix(vec3(1.,.66,.2),vec3(1.,1.,.94),x*4.-3.); }
void main(){ vec2 p=vec2(uv.x,1.-uv.y)*res; vec2 q=p; vec2 C=H.xy;
 if(dro.x>0.){ vec2 z=(p-C)/(res.x*.62); float r=length(z)+1e-4,a=atan(z.y,z.x); float lr=log(r); float L=log(7.); float tw=dro.z; vec2 w=vec2(lr+a*L/6.28318*tw,a-lr*6.28318/L*tw*.0); w.x=mod(w.x-dro.y*L,L)-L; float rr=exp(w.x+L*.5); vec2 e=C+vec2(cos(w.y+dro.y*1.2*tw),sin(w.y+dro.y*1.2*tw))*rr*res.x*.5; q=mix(p,e,dro.x); }
 if(shock.w>0.){ vec2 v=q-shock.xy; float d=length(v)+.01; float w=exp(-pow((d-shock.z)/(16.+shock.z*.07),2.)); q-=v/d*w*shock.w; }
 if(collapse>0.){ vec2 v=q-C; float d=length(v)+.01; float a=collapse*collapse*2.4*exp(-d/260.); v=mat2(cos(a),sin(a),-sin(a),cos(a))*v; q=C+v*(1.+pow(collapse,3.)*46.); }
 vec2 q0=q; q=lens(q,H); if(H2.w>0.) q=lens(q,H2);
 vec3 c; if(cab>.001){ vec2 d=(p-res*.5)*cab; c=vec3(tap(q+d).r,tap(q).g,tap(q-d).b); } else c=tap(q);
 if(collapse>0.){ vec2 e=smoothstep(vec2(-30.),vec2(0.),q)*smoothstep(res+30.,res,q); c*=e.x*e.y; }
 vec2 v=p-C; if(collapse>0.||dro.x>0.){ v=p-C; } float rr=length(v)/H.z; float ao=mix(.8,.32,light); c*=mix(1.,mix(ao,1.,smoothstep(.95,2.9,rr)),H.w);
 if(jet>0.){ float w=5.+abs(v.y)*.045; float j=exp(-pow(v.x/w,2.))*smoothstep(1.,1.5,abs(v.y)/H.z)*exp(-abs(v.y)/520.); float n=n2(vec2(v.x*.01,abs(v.y)*.0045-t*1.3)); c+=mix(cB,vec3(.75,.93,1.),.6)*j*jet*(.5+1.1*n); }
 vec4 d=disk(v,H.z); c=mix(c,d.rgb,d.a*H.w); float aa=1.2/H.z; c=mix(c,vec3(0.),smoothstep(1.+aa,1.-aa,rr)*step(.001,H.w)); c+=mix(cA,vec3(1.),.55)*exp(-pow((rr-1.035)/(.026+.02*heat),2.))*(1.1+heat*.6)*H.w;
 if(H2.w>0.){ vec2 u=p-H2.xy; vec4 d=disk(u,H2.z); c=mix(c,d.rgb,d.a*H2.w); float r2=length(u)/H2.z; c=mix(c,vec3(0.),smoothstep(1.03,.98,r2)*H2.w); c+=cA*exp(-pow((r2-1.03)/.035,2.))*H2.w; }
 if(bang>=0.){ vec2 b=p-C; float r=length(b)/res.y; float gr=.06+bang*.9; vec2 u=b/(180.+bang*760.); float n=texture(nz,u*.8+.3).r*.55+texture(nz,u*2.1-bang*.02).g*.3+texture(nz,u*5.3).r*.15; float te=1.28-bang*.36-smoothstep(gr*.5,gr*1.4,r)*1.5+(n-.5)*(.5+bang*.72); float al=smoothstep(3.7,2.1,bang); vec3 pl=plasma(clamp(te,0.,1.)); c=mix(c,pl,al*smoothstep(gr*1.5,gr*.7,r)); c=mix(c,c+pl*.5,smoothstep(3.9,2.6,bang)*(1.-al)); }
 if(frost>0.){ vec2 u=p/62.; float d1=9.,d2=9.; vec2 id=floor(u),f=fract(u); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 h=vec2(textureLod(nz,(id+g+.5)/256.,0.).b,textureLod(nz,(id+g+vec2(71.5,33.5))/256.,0.).b); float k=length(g+h-f); if(k<d1){d2=d1;d1=k;}else if(k<d2)d2=k; } vec2 e=abs(uv-.5)*2.; float edge=max(e.x*.9,e.y); float m=smoothstep(1.25-frost*1.35,1.6-frost*1.35,edge+n2(p/300.)*.5-.2); float cr=smoothstep(.09,.0,d2-d1); vec3 ice=mix(vec3(.12,.24,.38),vec3(.7,.9,1.),n2(p/170.)*.55+d1*.3); c=mix(c,c*.35+ice*.62,m*.9); c+=vec3(.75,.93,1.)*cr*m*.55; }
 o=vec4(c*fade,1.); }`;

const FINAL = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D sc,bl; uniform float bk,vig,sat,t,frz; uniform vec4 flash;
void main(){ vec3 c=texture(sc,uv).rgb; c+=texture(bl,uv).rgb*bk; float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat); vec2 v=uv-.5; c*=1.-vig*smoothstep(.28,.86,length(v*vec2(.92,1.)));
 if(frz>0.) c+=vec3(1.,.42,.12)*frz*smoothstep(.36,.78,length(v*vec2(1.05,1.)))*(.55+.25*sin(t*9.));
 c=mix(c,flash.rgb,flash.a); float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5); o=vec4(c+(n-.5)*.012,1.); }`;
const NZ = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; float h(vec2 p,float s){ p=mod(p,s); p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 u,float s){ vec2 p=u*s,i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i,s),h(i+vec2(1,0),s),f.x),mix(h(i+vec2(0,1),s),h(i+vec2(1,1),s),f.x),f.y); }
void main(){ float a=0.,b=0.,k=.5; for(int i=0;i<5;i++){ float s=8.*pow(2.,float(i)); a+=k*n(uv,s); b+=k*n(uv+.37,s); k*=.5; } o=vec4(a,b,h(uv*256.,256.),1.); }`;

export const RINGS = { single: [[1, 0.97, 0.86], [1, 0.66, 0.22], [0.98, 0.24, 0.5]], kerr: [[0.9, 1, 1], [0.3, 0.86, 1], [0.42, 0.32, 1]], binary: [[1, 1, 0.92], [0.62, 1, 0.4], [0.1, 0.72, 0.62]], quasar: [[1, 1, 1], [0.6, 0.8, 1], [0.35, 0.4, 1]], worm: [[1, 0.94, 1], [0.94, 0.42, 1], [0.38, 0.12, 0.92]] };

export class View {
  constructor(canvas, world, set) {
    this.w = world; this.set = set; const g = (this.g = new GL(canvas, {})); this.cv = canvas; this.t = 0; this.dpr = Math.min(3, window.devicePixelRatio || 1); this.scaler = new Scaler(Math.min(2, this.dpr));
    this.fl = [1, 1, 1, 0]; this.u = { collapse: 0, bang: -1, frost: 0, dro: [0, 0, 0], fade: 1, holeA: 1, sat: 1, cab: 0, dim: 1 }; this.par = [0, 0];
    this.atlas = new Atlas(2048); SNACK.forEach((f, i) => this.atlas.put('s' + i, 160, 160, c => { c.translate(80, 80); c.scale(1.5, 1.5); f(c); })); BOSS.forEach((f, i) => this.atlas.put('b' + i, 320, 320, c => { c.translate(160, 160); c.scale(3, 3); f(c); }));
    for (const k in BITS) { const [s, f] = BITS[k]; this.atlas.put(k, s, s, c => { c.translate(s / 2, s / 2); c.scale(s / 104, s / 104); f(c); }); } this.atlas.put('disc', 96, 96, c => { c.fillStyle = '#000'; c.beginPath(); c.arc(48, 48, 45, 0, 7); c.fill(); });
    this.font = new GlyphFont(this.atlas, '"Bagel Fat One", sans-serif', 46, '0123456789.,+×-abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!%/', 'g_'); this.F = this.atlas.f;
    this.tex = g.tex(0, 0, { data: this.atlas.c, mip: true }); this.tex.w = this.tex.h = 2048; this.atlas.c.width = 1;
    this.pBg = g.prog(VS_FULL, BGFS); this.pComp = g.prog(VS_FULL, COMP); this.pFin = g.prog(VS_FULL, FINAL);
    const nz = g.prog(VS_FULL, NZ); this.nz = g.target(256, 256, { wrap: true, mip: true }); g.to(this.nz); g.use(nz); g.full(); g.gl.bindTexture(g.gl.TEXTURE_2D, this.nz.t); g.gl.generateMipmap(g.gl.TEXTURE_2D);
    this.sp = new Sprites(g, 900, 4, true); this.fxs = new Sprites(g, 2400); this.top = new Sprites(g, 160); this.cache = {}; this.resize();
  }
  resize() {
    const W = this.cv.clientWidth || innerWidth, H = this.cv.clientHeight || innerHeight, s = this.scaler.s, g = this.g; this.W = W; this.H = H; this.w.size(W, H); this.cv.width = Math.round(W * s); this.cv.height = Math.round(H * s);
    for (const k of ['sc', 'co']) { g.free(this[k]); this[k] = g.target(W * s, H * s); } if (!this.bloom) this.bloom = new Bloom(g, W * s, H * s); else this.bloom.size(W * s, H * s);
    if (this.bw !== W || this.bh !== H) { for (const k in this.cache) g.free(this.cache[k]); this.cache = {}; this.bw = W; this.bh = H; this.A = this.B = null; }
  }
  back(i) { // baked backdrop, kept for the two most recent scales
    if (this.cache[i]) return this.cache[i]; const g = this.g, q = Math.min(2, this.dpr) * 0.82, w = this.W * 1.3 * q, h = this.H * 1.22 * q, keys = Object.keys(this.cache); if (keys.length > 2) { const old = keys.find(k => +k !== this.stageA && +k !== this.stageB); if (old !== undefined) { g.free(this.cache[old]); delete this.cache[old]; } }
    const pr = g.prog(VS_FULL, BG[i]), x = g.target(w, h, { mip: true }); g.gl.disable(g.gl.BLEND); g.to(x); const u = g.use(pr); g.gl.uniform2f(u.S, (this.W * 1.3) / 100, (this.H * 1.22) / 100); g.full(); g.gl.bindTexture(g.gl.TEXTURE_2D, x.t); g.gl.generateMipmap(g.gl.TEXTURE_2D); g.gl.deleteProgram(pr.p); return (this.cache[i] = x);
  }
  stage(i) { this.stageB = i; this.stageA = i; this.mood = MOOD[i]; this.w.cols = this.pal(i); }
  pal(i) { const r = RINGS[this.w.core.s.form], h = c => (Math.round(c[0] * 255) << 16) | (Math.round(c[1] * 255) << 8) | Math.round(c[2] * 255); return [h(r[0]), h(r[1]), h(r[2]), 0xffffff]; }
  zoomTo(i) { this.stageA = this.stageB; this.stageB = i; this.back(i); this.zt = 0; this.w.zoom = true; }

  frame(dt) { this.anim(dt); this.draw(dt); }
  anim(dt) { this.t += dt; if (w0(this).zoom) { this.zt += dt / 1.9; this.mood = this.zt > 0.5 ? MOOD[this.stageB] : MOOD[this.stageA]; if (this.zt >= 1) { this.w.zoom = false; this.stage(this.stageB); } } if (this.fl[3] > 0) this.fl[3] = Math.max(0, this.fl[3] - dt * (this.flR || 2.2)); const h = this.w.h; this.par[0] += ((h.x - this.W / 2) * 0.1 - this.par[0]) * Math.min(1, dt * 5); this.par[1] += ((h.y - this.H / 2) * 0.08 - this.par[1]) * Math.min(1, dt * 5); }
  draw(dt) {
    if (this.scaler.tick(dt)) this.resize(); const g = this.g, gl = g.gl, w = this.w, h = w.h, W = this.W, H = this.H, U = this.u, F = this.F, sp = this.sp, fx = this.fxs; const t = this.t;
    let zA = 1, zB = 1, mx = 1, oz = 1; if (w.zoom) { const k = clamp(this.zt, 0, 1), e = k * k * (3 - 2 * k); zA = Math.exp(-4.2 * e); zB = Math.exp(3.6 * (1 - e)); mx = smooth(0.32, 0.62, k); oz = zA; }
    const shx = w.shake ? (Math.random() - 0.5) * 14 * w.shake : 0, shy = w.shake ? (Math.random() - 0.5) * 14 * w.shake : 0;
    gl.disable(gl.BLEND); const bB = this.back(this.stageB), bA = this.back(this.stageA); g.to(this.sc); let u = g.use(this.pBg); g.bind(0, bA, u.A); g.bind(1, bB, u.B); g.bind(2, this.nz, u.nz); gl.uniform2f(u.res, W, H); gl.uniform2f(u.off, this.par[0] + shx, this.par[1] + shy); gl.uniform2f(u.c, h.x, h.y); gl.uniform4f(u.z, zA, zB, this.stageA === this.stageB ? 1 : mx, U.dim); gl.uniform1f(u.t, t); gl.uniform1f(u.drift, this.mood.drift); g.full();

    // snacks
    const st = this.stageA * 6, dark = this.mood.light < 0.5; const ox = -shx, oy = -shy;
    if (!U.hideObj) { if (U.objA < 0.6) fx.n = 0;
      const b = w.boss; if (b) { const f = F['b' + b.i], d = b.dying || 0, s = b.s * 1.12 * (1 - d) * (w.zoom ? oz : 1); if (!dark) fx.add(F.dot, b.x + ox, b.y + b.s * 0.42 + oy, b.s * 1.3, b.s * 0.42, 0, 0, 0, 0, 0.4); else fx.add(F.dot, b.x + ox, b.y + oy, b.s * 2.1, b.s * 2.1, 0, 1, 0.9, 0.8, 0.16, 1); fx.flush(this.tex, W, H); sp.add(f, b.x + ox, b.y + oy, s, s, b.a, 1, 1, 1, 1, 0, b.on || d ? 0.35 + 0.65 * Math.max(d, w.core.s.boss) : 0.12); }
      for (const o of w.objs) { if (o.t < 0) continue; const a = Math.min(1, o.t * 5), k = a < 1 ? a * (1 + 0.7 * (1 - a)) : 1, s = o.s * 1.42 * k * oz; let x = o.x, y = o.y; if (oz < 1) { x = h.x + (x - h.x) * oz; y = h.y + (y - h.y) * oz; } if (!dark) fx.add(F.dot, x + ox + 2, y + oy + s * 0.34, s * 0.95, s * 0.42, 0, 0, 0, 0, 0.3 * a); if (o.g) { fx.add(F.dot, x + ox, y + oy, s * 2.1, s * 2.1, 0, 1, 0.74, 0.12, 0.75 + 0.2 * Math.sin(t * 6 + o.a), dark ? 1 : 0.25); fx.add(F.spark, x + ox + s * 0.3, y + oy - s * 0.3, s * 0.7, s * 0.7, t * 2, 1, 0.95, 0.6, 0.5 + 0.5 * Math.sin(t * 5 + o.x), 1); } }
      fx.flush(this.tex, W, H);
      for (const o of w.objs) { if (o.t < 0) continue; const a = Math.min(1, o.t * 5), k = a < 1 ? a * (1 + 0.7 * (1 - a)) : 1, s = o.s * 1.42 * k * oz * (o.hp < CH[o.k] && CH[o.k] ? 0.72 + 0.28 * clamp(o.hp / CH[o.k], 0, 1) : 1); let x = o.x, y = o.y; if (oz < 1) { x = h.x + (x - h.x) * oz; y = h.y + (y - h.y) * oz; } const f = F['s' + (st + o.k)]; if (o.g) sp.add(f, x + ox, y + oy, s, s, o.a, 1, 0.82, 0.28, U.objA ?? 1, 0, 1); else sp.add(f, x + ox, y + oy, s, s, o.a, 1, 1, 1, U.objA ?? 1, 0, 1); }
      sp.flush(this.tex, W, H, 0, 0, 1, [h.x, h.y, h.r]);
      const c = w.comet; if (c) { const a = Math.atan2(c.vy, c.vx); fx.add(F.dot, c.x, c.y, 120, 120, 0, 0.4, 0.8, 1, 0.6, 1); fx.add(F.streak, c.x - Math.cos(a) * 48, c.y - Math.sin(a) * 48, 150, 60, a, 0.6, 0.92, 1, 0.9, 1); fx.add(F.s42 || F.dot, c.x, c.y, 44, 44, a - 0.78, 1, 1, 1, 1); }
    }
    if (U.stars) for (const q of U.stars) if (q.k > 0.01) { const a = q.k * (0.75 + 0.25 * Math.sin(t * 4 + q.p)), cr = (q.c >> 16) / 255, cg = ((q.c >> 8) & 255) / 255, cb = (q.c & 255) / 255; fx.add(F.dot, q.x, q.y, q.s, q.s, 0, cr, cg, cb, a * 0.9, 1); fx.add(F.spark, q.x, q.y, q.s * 1.5, q.s * 1.5, 0, cr, cg, cb, a, 1); }
    this.parts(fx);
    if (!U.hideObj && !(U.objA < 0.5)) { for (const l of w.lings) this.mini(fx, l.x, l.y, 11.5 * (1 + l.sq * 0.28), l.col, l.lx, l.ly, t + l.bl * 7); const r = w.rival; if (r) { const s = r.r * (0.75 + 0.25 * r.hp) + (r.hit ? Math.random() * 3 : 0); this.mini(fx, r.x, r.y, s, '#ff3b57', r.lx, r.ly, t, true); if (r.hp < 1) { fx.add(F.dot, r.x, r.y - s - 14, 46, 9, 0, 0, 0, 0, 0.9); fx.add(F.streak, r.x, r.y - s - 14, 44 * r.hp, 26, 0, 1, 0.3, 0.4, 1); } } }
    fx.flush(this.tex, W, H);

    // light bending, disk, plasma, frost
    gl.disable(gl.BLEND); g.to(this.co); u = g.use(this.pComp); g.bind(0, this.sc, u.sc); g.bind(1, this.nz, u.nz); const rg = RINGS[w.core.s.form], ang = w.core.fren > 0 ? 1 : 0; gl.uniform2f(u.res, W, H); gl.uniform1f(u.t, t); gl.uniform1f(u.heat, h.heat); gl.uniform1f(u.light, this.mood.light); gl.uniform1f(u.cab, U.cab + (w.zoom ? 0.02 * Math.sin(Math.min(1, this.zt) * 3.14) : 0)); gl.uniform1f(u.collapse, U.collapse); gl.uniform1f(u.bang, U.bang); gl.uniform1f(u.frost, U.frost); gl.uniform1f(u.fade, U.fade); gl.uniform1f(u.jet, w.core.s.form === 'quasar' ? U.holeA : 0);
    const R = h.r * (1 + h.sq * 0.1), sx = w.shock; gl.uniform4f(u.H, h.x, h.y, Math.max(0.5, R), U.holeA); const h2 = w.h2; gl.uniform4f(u.H2, h2 ? h2.x : 0, h2 ? h2.y : 0, h2 ? h2.r : 1, h2 ? U.holeA : 0); gl.uniform4f(u.shock, sx.x, sx.y, sx.r, sx.a); gl.uniform3f(u.dro, ...U.dro);
    gl.uniform3f(u.cA, ...rg[0]); gl.uniform3f(u.cB, lerp(rg[1][0], 1, ang), lerp(rg[1][1], 0.45, ang), lerp(rg[1][2], 0.08, ang)); gl.uniform3f(u.cC, lerp(rg[2][0], 1, ang), lerp(rg[2][1], 0.1, ang), lerp(rg[2][2], 0.05, ang)); g.full();
    const bl = this.bloom.run(this.co, this.mood.light > 0.5 ? 0.9 : 0.55, 0.9);
    g.to(null); u = g.use(this.pFin); g.bind(0, this.co, u.sc); g.bind(1, bl, u.bl); gl.uniform1f(u.bk, this.mood.light > 0.5 ? 0.28 : 0.62); gl.uniform1f(u.vig, this.mood.light > 0.5 ? 0.34 : 0.5); gl.uniform1f(u.sat, U.sat); gl.uniform1f(u.t, t); gl.uniform1f(u.frz, clamp(w.core.fren, 0, 1) * 0.5); gl.uniform4f(u.flash, ...this.fl); g.full();
    if (U.holeA > 0.3 && !U.noFace) this.face(h, R, t); if (h2 && U.holeA > 0.3) { const k = h2.r / h.r; this.face({ ...h, x: h2.x, y: h2.y }, h2.r, t + 1.3, k); }
    for (const f of w.fl) { const k = f.t / f.m, a = k > 0.6 ? 1 - (k - 0.6) / 0.4 : 1, p = Math.min(1, f.t * 9), z = f.z * (p < 1 ? 0.5 + 0.7 * p : 1 + 0.2 * Math.max(0, 1 - (f.t - 0.11) * 8)); this.font.draw(this.top, f.s, f.x, f.y, z, (f.c >> 16) / 255, ((f.c >> 8) & 255) / 255, (f.c & 255) / 255, a); if (this.top.n > 120) this.top.flush(this.tex, W, H); }
    this.top.flush(this.tex, W, H);
  }
  flash(r, g, b, a, rate = 2.2) { const k = this.set.calm ? 0.35 : 1; this.fl = [r, g, b, a * k]; this.flR = rate; }
  parts(fx) { const p = this.w.p, F = this.F, K = [F.dot, F.streak, F.spark, F.shard, F.puff, F.ring]; for (let i = 0; i < p.n; i++) { const k = p.k[i], q = p.t[i] / p.m[i], a = q < 0.12 ? q / 0.12 : 1 - (q - 0.12) / 0.88, s = p.s[i] * (k === 4 || k === 5 ? 0.5 + q * 1.4 : 1 - q * 0.45), c = p.c[i], rot = k === 1 ? Math.atan2(p.vy[i], p.vx[i]) : k > 1 ? p.t[i] * 5 + i : 0; fx.add(K[k], p.x[i], p.y[i], k === 1 ? s * 3.2 : s, s, rot, (c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255, a, k === 3 || k === 4 ? 0 : 0.85); } }
  mini(fx, x, y, r, col, lx = 0, ly = 0, t, evil) { const F = this.F, c = parseInt(col.slice(1), 16), R = (c >> 16) / 255, G = ((c >> 8) & 255) / 255, B = (c & 255) / 255; fx.add(F.dot, x, y, r * 5, r * 5, 0, R, G, B, 0.55, 1); fx.add(F.ring, x, y, r * 2.75, r * 2.75, t, R, G, B, 1, 0.5); fx.add(F.disc, x, y, r * 2.1, r * 2.1); const bl = (t * 0.31) % 1 < 0.035 ? 0.1 : 1; for (const s of [-1, 1]) { fx.add(evil ? F.angry : F.eye, x + s * r * 0.36 + lx * r * 0.18, y - r * 0.08 + ly * r * 0.16, r * 0.56 * (evil && s > 0 ? -1 : 1), r * 0.72 * bl, 0, 1, evil ? 0.86 : 1, evil ? 0.3 : 1); if (bl === 1) fx.add(F.pupil, x + s * r * 0.36 + lx * r * 0.27, y - r * 0.06 + ly * r * 0.24, r * 0.32, r * 0.42); } }
  face(h, R, t, k = 1) {
    const T = this.top, F = this.F, fr = this.w.core.fren > 0, w = this.w, joy = h.joy > 0.25 && !fr, ex = h.x + h.lx * R * 0.17, ey = h.y - R * 0.12 + h.ly * R * 0.13, sq = 1 + h.sq * 0.1, bl = h.blink > 0 ? Math.abs(h.blink - 0.5) * 2 : 1, gone = this.u.sad;
    for (const s of [-1, 1]) { const x = ex + s * R * 0.35, y = ey; if (gone) { T.add(F.eye, x, y, R * 0.54, R * 0.6 * bl); T.add(F.pupil, x + h.lx * R * 0.1, y + h.ly * R * 0.1 + R * 0.06, R * 0.36, R * 0.42); continue; } if (joy) T.add(F.happy, x, y, R * 0.62, R * 0.62); else if (fr || (w.boss && w.boss.on)) { T.add(F.angry, x, y, R * 0.62 * -s, R * 0.62, 0, 1, fr ? 0.85 : 1, fr ? 0.3 : 1); T.add(F.pupil, x + h.lx * R * 0.09, y + h.ly * R * 0.07 + R * 0.03, R * 0.28, R * 0.32); } else { T.add(F.eye, x, y, R * 0.6, R * 0.72 * Math.max(0.08, bl) * sq); if (bl > 0.4) T.add(F.pupil, x + h.lx * R * 0.11, y + h.ly * R * 0.12, R * 0.4, R * 0.48 * bl); } }
    const m = h.mouth, my = h.y + R * 0.44 + h.ly * R * 0.1; if (gone) T.add(F.o, ex, my, R * 0.4, R * 0.4); else if (m > 0.14 || fr) { const o = Math.max(m, fr ? 0.55 : 0); T.add(F.mouth, ex, my, R * (0.62 + 0.2 * o), R * (0.24 + 0.62 * o)); } else T.add(F.smile, ex, my, R * 0.5, R * (joy ? 0.62 : 0.46));
  }
}
const w0 = v => v.w;
const CH = [0, 0, 0.05, 0.16, 0.3, 0.5];
