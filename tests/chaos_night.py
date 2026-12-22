# Random touches in Night Shift, with the app closed and opened in between. Also reads every word that is drawn.
# python3 tests/chaos_night.py 80   (seconds)
from lib import *
SEC=ARG(1,80.)
async def main():
    async with T('clock',1) as t:
        await t.step(0.5); await t.ev(SET); await t.ev("G.s.p.arc.on=1;G.s.p.arc.hi.shift=30;for(const k of ['hold','van','call','super','pair','event','spike','level','soda','holdb'])G.s.tut[k]=1;window.__st={over:0,max:0,q:0};0"); await t.step(.4); t0=tm.time(); n=0; k=0
        await t.ev("(()=>{const P=CanvasRenderingContext2D.prototype,o=P.fillText;window.__bad=new Set();P.fillText=function(s,...a){if(/undefined|NaN|null|\\[object|Infinity/.test(String(s))||s===undefined)__bad.add(String(s).slice(0,60));return o.call(this,s,...a)}})();G.arcade.start('shift');0"); await t.step(1.2)
        while tm.time()-t0<SEC:
            k+=1
            await t.ev("""(async()=>{const V=G.view,fr=V.draw,A=G.arcade;V.draw=()=>{};const rp=(x,y)=>{const R=V.R,k=R.w/440;return[R.x+A.gx(x)*k,R.y+A.gy(y)*k]};for(let i=0;i<400;i++){const r=Math.random(),g=A.N;let p=[Math.random()*390,Math.random()*844];if(A.st==='play'&&g){const z=Math.random();if(z<.35){const c=A.cell(Math.floor(Math.random()*12));p=rp(c[0]+40,c[1]+40)}else if(z<.5){const c=A.shelfAt(Math.floor(Math.random()*5));p=rp(c[0]+40,c[1]+40)}else if(z<.8){const b=g.ph==='shop'?A.btn2(Math.random()<.3?0:1):A.btn(Math.floor(Math.random()*3),3);p=rp(b[0]+50,b[1]+50)}else if(z<.86)p=rp(360,140)}
              if(g&&g.ph==='kit'&&A.st==='play'){const c=Math.random()<.5?A.kitAt(Math.floor(Math.random()*6)):[100,A.VH-100];p=rp(c[0]+50,c[1]+40)}if(r<.35){A.down(...p)}else if(r<.6)A.move(...p);else if(r<.85)A.up();G.frame(1/12);await 0;if(A.st==='end'&&A.tt>1&&Math.random()<.05){__st.over++;A.down(200,400);A.up()}
              if(i%5===0){const C=V.crtC;A.paint(C.getContext('2d'),C,V.t+i)}
              if(g){__st.max=Math.max(__st.max,g.n);if(!isFinite(g.cash)||g.cash<0||!isFinite(g.flow)||(g.job&&(!isFinite(g.job.got)||!isFinite(g.job.need))))throw new Error('bad number '+JSON.stringify(g.save()));const ids=Object.values(g.cards).map(c=>c.id);if(new Set(ids).size!==ids.length)throw new Error('two of the same');for(const j in g.cards)if(!g.open.includes(+j))throw new Error('card in a closed slot')}}V.draw=fr})()"""); n+=400
            if t.errs: break
            if k%6==0:
                b=await t.ev("JSON.stringify([G.arcade.N.n,G.arcade.N.cash,G.arcade.N.cards,G.arcade.N.ph])"); st=await t.ev("G.arcade.st"); await t.ev("G.arcade.up();G.arcade.quit();__st.q++;0"); await t.step(1.2); await t.ev("G.s.p.arc.night=JSON.parse(JSON.stringify(G.s.p.arc.night));G.arcade.start('shift');0"); await t.step(1.3); a=await t.ev("JSON.stringify([G.arcade.N.n,G.arcade.N.cash,G.arcade.N.cards,G.arcade.N.ph])")
                if st=='play' and a!=b and '"pay"' not in b and '"over"' not in b: fail('the shift changed while the app was closed: '+b[:200]+' '+a[:200])
        print('frames',n,await t.ev("JSON.stringify([__st,G.s.p.arc.hi,G.s.p.arc.shifts,G.s.p.boxes,G.s.p.scrap,Object.keys(G.s.p.duo).length])"),'errors',len(t.errs),t.errs[:3]); await t.ev("G.arcade.quit();0"); await t.step(1.2); await t.step(5); bw=await t.ev('JSON.stringify([...(window.__bad||[])])'); print('stray words',bw); check(bw=='[]','stray words '+bw); print('off',await t.ev("!G.arcade.on"),len(t.errs))
run(main)
