# Presses random buttons for a while, pushes the game through all its stages and stops at the first error or broken number.
# python3 tests/chaos.py 60 1            seconds, seed
# python3 tests/chaos.py 60 1 events     mostly touches on the board while events run
# python3 tests/chaos.py 60 1 all release    the page inside dist/Overclock.ipa instead of the test page
# python3 tests/chaos.py 60 1 void       Voidmunch
from lib import *
secs=ARG(1,60.); seed=ARG(2,1); mode=ARG(3,'all'); game='void' if mode=='void' else 'clock'; EV=mode=='events'; path=game
if ARG(4,'')=='release': path=release()
JS=r"""
(()=>{ let a=SEED; const rnd=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff}; window.__acts=[]; window.__bad=[]; window.__cnt={};
 const skip=/erase|wipe|reset everything|start over|load|paste|import|sell it|do it again|new game|copy/i;
 const press=(e,x,y)=>{const o={pointerId:1,bubbles:true,cancelable:true,clientX:x,clientY:y,isPrimary:true};e.dispatchEvent(new PointerEvent('pointerdown',o));e.dispatchEvent(new PointerEvent('pointerup',o));};
 const D=x=>new G.s.data0(x);
 window.__mk=async(n,dt)=>{ for(let i=0;i<n;i++){ const V=G.view,fr=V.draw;V.draw=()=>{}; for(let k=0;k<FRAMES;k++){G.frame(dt);for(let q=0;q<4;q++)await 0} V.draw=fr;
   const r=rnd(); for(const t of G.world.tg||[]){const q=V.proj(t.x,t.y,t.h);t.sx=q[0];t.sy=q[1]} for(const k of G.world.pk||[]){const q=V.proj(k.x,k.y);k.sx=q[0];k.sy=q[1]} if(window.EXTRA)EXTRA(rnd); if(r<TOUCH){const T=(G.world.tg||[]).filter(t=>t.on),k=T.length&&rnd()<AIM?T[Math.floor(rnd()*T.length)]:null;const x=k?k.sx:rnd()*innerWidth,y=k?k.sy:innerHeight*(.05+.65*rnd());const e=document.elementFromPoint(x,y);if(e&&e.id==='gl'){press(e,x,y);__acts.push(k?'target':'canvas');window.dispatchEvent(new PointerEvent('pointermove',{pointerId:1,clientX:x+40,clientY:y-30}))}} else if(r<.301){const x=rnd()*innerWidth,y=innerHeight*(.25+.45*rnd());const e=document.elementFromPoint(x,y);if(e&&e.id==='gl'){press(e,x,y);__acts.push('canvas')}}
   else { const b=[...document.querySelectorAll('button,.tn,.sw,.offer,.cell,[role=button],.slot,.unbox,.loot,.lid .on,.lcd .fl,#lever')].filter(e=>{if(skip.test(e.textContent)||(e.id==='skip'&&!(G.top&&G.top.skip)))return false;const q=e.getBoundingClientRect();return q.width>0&&q.top<innerHeight&&q.bottom>0&&getComputedStyle(e).visibility!=='hidden'}); if(b.length){const e=b[Math.floor(rnd()*b.length)],q=e.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2;const nm=(e.id||e.className||e.tagName)+':'+e.textContent.slice(0,22);__acts.push(nm);__cnt[nm.slice(0,16)]=(__cnt[nm.slice(0,16)]||0)+1;press(e,x,y);} }
   if(__acts.length>40)__acts.splice(0,20); if(rnd()<.02&&!G.cine.on)BOOST(rnd); CHECK(); if(__bad.length>3)return; } };
})()"""
BOOST={'clock':"((r)=>{const s=G.s,c=G.core,X=s.data.constructor,p=Math.floor(r()*6);const k=1+r()*3;s.data=s.data.add(new X(10).pow(5+r()*6)).mul(new X(10).pow(k*3));s.run=s.run.add(s.data);if(r()<.4){s.si.cur=s.si.cur.add(100).mul(20)};if(s.ker.n&&r()<.4)s.ker.cur=s.ker.cur.add(5).mul(8);if(s.qb.n&&r()<.4)s.qb.cur=s.qb.cur.add(2).mul(3);if(r()<.5){s.si.t=9999;s.ker.t=99999;s.qb.t=99999;s.age=9999}if(r()<.25){s.boss=-1;s.stage=Math.min(11,s.stage+1)}if(r()<.2)c.T=c.crit+2;c.recalc();if(r()<.12&&c.canSwap())void G.doSwap();else if(r()<.1&&c.canFormat()){s.ker.n=s.ker.n||1;void G.doFormat()}else if(r()<.1&&c.canLeap()){s.qb.n=s.qb.n||1;void G.doLeap()}})",
'void':"((r)=>{const s=G.s,c=G.core;try{G.__boost&&G.__boost(r)}catch(e){}})"}
CHECK="(()=>{const walk=(o,p,d)=>{if(d>4||!o)return;for(const k in o){const v=o[k];if(typeof v==='number'&&!Number.isFinite(v)&&v!==-Infinity){__bad.push(p+k+'='+v)}else if(v&&typeof v==='object'){if('mantissa' in v){if(!Number.isFinite(v.mantissa)||!Number.isFinite(v.exponent)||v.mantissa<0)__bad.push(p+k+'='+v.mantissa+'e'+v.exponent)}else walk(v,p+k+'.',d+1)}}};walk(G.s,'s.',0)})"
VOIDB='''window.G.__boost=(r)=>{const s=G.s,c=G.core,X=s.mass.constructor,p=x=>new X(10).pow(x);
 s.mass=s.mass.add(p(3+r()*5)).mul(p(r()*8));s.uni=s.uni.add(s.mass);s.eon=s.eon.add(s.mass);s.top=X.max(s.top,s.uni);
 if(s.bb.n&&r()<.4)s.bb.dust=s.bb.dust.add(50).mul(20); if(s.hd.n&&r()<.4)s.hd.dm=s.hd.dm.add(5).mul(8); if(s.ob.n&&r()<.4)s.ob.str=s.ob.str.add(2).mul(3);
 if(r()<.5){s.bb.t=9999;s.hd.t=99999;s.ob.t=99999;s.age=9999} if(r()<.25){s.boss=-1;s.stage=Math.min(11,s.stage+1)}
 c.recalc(); if(r()<.25&&c.canBang())void G.doBang(); else if(r()<.12&&c.canHD()){s.hd.n=s.hd.n||1;void G.doHD()} else if(r()<.12&&c.canOB()){s.ob.n=s.ob.n||1;void G.doOB()} };
;0''' if game=='void' else ''
STAT={'clock':'''JSON.stringify({stage:G.s.stage,swaps:G.s.si.n,formats:G.s.ker.n,leaps:G.s.qb.n,crash:G.s.st.crash,pops:G.s.st.pop,ach:Object.keys(G.s.ach).length,virus:G.s.virus,cine:G.cine.on,done:G.s.done,runs:G.s.p.runs,ev:G.s.p.ev,arc:G.s.p.arc,fights:G.s.p.fights,melt:G.s.p.st.melt,lv:G.s.p.lv,pet:G.s.p.cat.pet,sq:G.s.p.st.bug,msgs:G.s.p.msgs.length,run:!!G.running,arcOn:G.arcade.on,rs:!!G.stage.rs,body:document.body.className})''','void':'''JSON.stringify({stage:G.s.stage,bangs:G.s.bb.n,hd:G.s.hd.n,ob:G.s.ob.n,ach:Object.keys(G.s.ach).length,curse:G.s.curse,ling:Object.keys(G.s.ling).length,forms:Object.keys(G.s.forms).length,cine:G.cine.on,done:G.s.done,munch:G.s.st.munch})'''}
EXTRA='''window.EXTRA=r=>{const s=G.s,P=G.play,S=G.stage,p=s.p;if(r()<.006)P.box(Math.floor(r()*5));if(r()<.05)P.xp(40+r()*200);if(r()<.05)P.chg=1;if(r()<.02)G.core.flow=99.5;if(r()<.03&&!P.ev&&s.boss<0&&!P.busy&&!G.cine.on&&!G.arcade.on)P.startEvent(['storm','swarm','flood','heat','cold','dark','live','flare','gold','haunt','zoom','van','update','disco','sleigh'][Math.floor(r()*15)]);if(r()<.03){p.cat.got=1;S.cat.t=-1}if(r()<.05){P.newJob();const j=p.jobs[Math.floor(r()*p.jobs.length)];if(j){j.ok=1;j.got=j.goal}}if(r()<.02)p.cans[Math.floor(r()*6)]++;if(r()<.02){p.arc.on=1;G.arcade.on||G.arcade.start(['bug','frag','cable','drag','phish','shift','beat','forum'][Math.floor(r()*8)])}if(r()<.01&&!G.arcade.on)G.arcade.stress();if(r()<.012&&!G.top&&!G.cine.on&&!G.arcade.on)G.room.enter();if(G.room.on&&r()<.06)G.room.leave();if(G.arcade.on&&r()<.12)G.arcade.quit();if(G.arcade.on&&r()<.05&&G.arcade.st==='play')G.arcade.end();if(r()<.03)p.scrap+=400;if(r()<.02&&!document.querySelector('.veil')){s.si.n=s.si.n||1;G.ui.phone.open('van')}if(r()<.03)G.ui.buyAll(r()<.5?'parts':'apps');if(r()<.004)G.idleT=100;if(r()<.05&&!P.call&&!G.cine.on&&!G.arcade.on&&!document.querySelector('.veil')){P.ring();if(r()<.7)G.ui.phone.talk()}if(r()<.02)p.look.hat=['bow','duck','crown','bare'][Math.floor(r()*4)];if(r()<.02)p.file=Math.min(24,p.file+1);if(r()<.02)G.popup(Math.floor(r()*32));if(r()<.01)G.finaleTest=1;if(r()<.02){s.tut={}}}'''
EXTRA_EV='''window.EXTRA=r=>{const s=G.s,P=G.play,S=G.stage,p=s.p;if(r()<.0005)P.box(Math.floor(r()*5));if(r()<.05)P.xp(40+r()*200);if(r()<.05)P.chg=1;if(r()<.02)G.core.flow=99.5;if(r()<.5&&!P.ev&&s.boss<0&&!P.busy&&!G.cine.on&&!G.arcade.on)P.startEvent(['storm','van','update','disco','sleigh','van','update','disco','sleigh','dark','zoom'][Math.floor(r()*11)]);if(r()<.03){p.cat.got=1;S.cat.t=-1}if(r()<.004){P.newJob();const j=p.jobs[Math.floor(r()*p.jobs.length)];if(j){j.ok=1;j.got=j.goal}}if(r()<.02)p.cans[Math.floor(r()*6)]++;if(r()<.02){p.arc.on=1;G.arcade.on||G.arcade.start(['bug','frag','cable','drag','phish','shift','beat','forum'][Math.floor(r()*8)])}if(r()<.01&&!G.arcade.on)G.arcade.stress();if(r()<.012&&!G.top&&!G.cine.on&&!G.arcade.on)G.room.enter();if(G.room.on&&r()<.06)G.room.leave();if(G.arcade.on&&r()<.12)G.arcade.quit();if(G.arcade.on&&r()<.05&&G.arcade.st==='play')G.arcade.end();if(r()<.03)p.scrap+=400;if(r()<.02)p.file=Math.min(24,p.file+1);if(r()<.02)G.popup(Math.floor(r()*32));if(r()<.01)G.finaleTest=1;if(r()<.02){s.tut={}}}'''
async def main():
    async with T(path,1) as t:
        if game=='clock': await t.ev((EXTRA_EV if EV else EXTRA)+';0')
        await t.ev(JS.replace('SEED',str(seed*7919)).replace('FRAMES','4' if EV else '10').replace('TOUCH','.9' if EV else '.3').replace('AIM','.95' if EV else '.6').replace('BOOST',BOOST[game]).replace('CHECK',CHECK)); 
        if VOIDB: await t.ev(VOIDB)
        t0=tm.time(); n=0
        while tm.time()-t0<secs:
            await t.g.evaluate("__mk(40,1/20)"); n+=40
            bad=await t.ev("__bad.splice(0)")
            if bad: fail(f'broken numbers {bad[:6]} after '+str(await t.ev("__acts.slice(-8)"))); break
            if t.errs: print('after',await t.ev("__acts.slice(-10)")); break
        print(game,'presses',n,'game time',round(await t.ev('G.s.t')),'errors',len(t.errs)); print(await t.ev("JSON.stringify(Object.entries(__cnt).sort((a,b)=>b[1]-a[1]).slice(0,60).map(x=>x.join(' x')))"))
        print(await t.ev(STAT[game]))
run(main)
