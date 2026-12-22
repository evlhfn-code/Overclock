# Drag Race in real time: is the needle on the beat of the song that is playing?
from lib import *
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=GL); c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=1,has_touch=True); g=await c.new_page(); errs=[]
        g.on('pageerror',lambda e:(errs.append(str(e)),print('ERR',str(e)[:400]))); await g.goto(page()); await g.wait_for_function('window.G'); await g.wait_for_timeout(500); await g.touchscreen.tap(195,480); await g.wait_for_timeout(300);
        await g.evaluate(SET); await g.evaluate("G.s.p.arc.on=1;G.view.draw=()=>{};0"); print('ctx',await g.evaluate("G.synth.ctx&&G.synth.ctx.state"))
        await g.evaluate("""(()=>{window.LOG=[];G.arcade.start('drag');const S=G.synth;const T=setInterval(()=>{const r=G.arcade.r;if(!r||r.ph!=='race')return;const t=S.ctx.currentTime;const bs=S.beats;let b=bs[bs.length-1];for(const q of bs)if(q[0]<=t)b=q;const true_=(t-b[0])/b[1];LOG.push([r.pos,true_,b[2],S.song.bpm]);const k=r.me.on?4+4*r.k:4;const p=r.pos;if(!r.done)r.done={};if(p>=k-0.03&&r.k<=7&&!r.done[k]){r.done[k]=1;G.arcade.down(100,600)}else if(r.k>7&&Math.random()<.3)G.arcade.down(100,600)},8)})();0""")
        for i in range(60):
            await g.wait_for_timeout(500)
            if await g.evaluate("G.arcade.st")=='end': break
        L=await g.evaluate("LOG"); print('samples',len(L),'bpm',L[-1][3]); off=sorted(o if o<.5 else o-1 for o in ((a-tr)%1 for a,tr,_,_ in L)); q=lambda k:off[int((len(off)-1)*k)]; print('needle against song, in beats: 10%% %.3f half %.3f 90%% %.3f (a slow computer adds some lag)'%(q(.1),q(.5),q(.9)))
        bars=[(round(a,2),n) for a,tr,n,_ in L if abs(a-round(a))<.02 and round(a)%4==0]; print('bar starts (pos, beat number in song):',bars[:12])
        print(await g.evaluate("JSON.stringify([G.arcade.r.res,G.arcade.over.t,G.arcade.over.by,G.beat.cal])")); print('errors',len(errs)); await b.close(); check(not errs,'errors on the page'); check(abs(q(.5))<.15,'the needle is off the beat'); d={n-round(a) for a,n in bars}; check(len(bars)>=4 and len(d)==1 and d.pop()%4==0,'the race does not start its bars with the song')
run(main)
