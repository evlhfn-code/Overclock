# Phishing in all six kinds of weather, bait, and the bait shop.
from lib import *
async def main():
    async with T('clock',2) as t:
        await t.step(0.5); await t.ev(SET); await t.ev("G.s.p.arc.on=1;for(const k of ['sock','boot','flop','spam','cookie','link','pop','carp','perch','horse','ray','capt','bass'])G.s.p.arc.fish[k]=[3,1.4,0];G.s.p.scrap=300;0"); await t.step(.4); n=[]; A='G.arcade'
        await t.ev("window.__D=Date.now;0")
        for id in ['clear','rain','fog','storm','wind','aurora']:
            await t.ev(f"{A}.start('phish');0"); await t.step(1.4); await t.ev(f"(()=>{{const w={A}.w;w.sky={{q:{A}.skies.find(q=>q.id==='{id}'),left:320000}};if('{id}'==='storm')w.zap=.9}})();0") if False else None
            ok=await t.ev(f"""(()=>{{let now=__D();const f={A};for(let i=0;i<4000;i++){{const t=now+i*600000;Date.now=()=>t;f.i_phish();if(f.w.sky.q.id==='{id}')return i}}return -1}})()"""); await t.step(.6)
            if id=='storm': await t.ev(f"{A}.w.zap=.95;0")
            await t.shot('w_'+id); n.append('w_'+id); check(ok>=0,'never saw '+id); print(id,'found after',ok,'slots',await t.ev(f"JSON.stringify({A}.mood)")); 
            if id in('fog','aurora'):
                await t.ev(f"{A}.down(195,500);0"); await t.step(1.2,1/60); await t.shot('w2_'+id); n.append('w2_'+id); print('bait',await t.ev(f"JSON.stringify([{A}.p.bait,{A}.p.hook,{A}.w.bait&&{A}.w.bait.id,{A}.p.baits,{A}.mood])")); await t.ev(f"{A}.up();0")
            await t.ev(f"{A}.quit();Date.now=__D;0"); await t.step(1.3)
        await t.ev("G.arcade.showDex('bait');0"); await t.g.wait_for_timeout(500); await t.shot('w_bait'); n.append('w_bait'); b=t.g.locator('.dex.cbl .btn').nth(2+2); await b.click(); await t.g.wait_for_timeout(200); print('bought',await t.ev("JSON.stringify([G.s.p.arc.bait,G.s.p.arc.hook,G.s.p.scrap])")); print('errors',len(t.errs),t.errs[:3])
    sheet(n[:5],'weather1',.5); sheet(n[5:],'weather2',.5)
run(main)
