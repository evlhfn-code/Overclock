# Plays Night Shift with taps for nine customers.
from lib import *
async def main():
    async with T('clock',2) as t:
        await t.step(0.5); await t.ev(SET); await t.ev("G.s.p.arc.on=1;0"); await t.step(.4); A="G.arcade"; n=[]
        await t.ev(f"{A}.start('shift');0"); await t.step(1.6); tm0=await t.ev(f"{A}.tt")
        async def at(x,y): return await t.ev(SPOT(f"{A}.gx({x})",f"{A}.gy({y})"))
        async def tap(x,y,s=.3):
            a=await at(x,y); await t.ev(f"{A}.down({a[0]},{a[1]});{A}.up();0"); await t.step(s,1/40)
        VH=await t.ev(f"{A}.VH"); log=[]
        for c in range(9):
            for k in range(5):
                j=json.loads(await t.ev(f"JSON.stringify((()=>{{const g={A}.N;for(let i=0;i<5;i++){{const o=g.shelf[i];if(!o||g.price(o)>g.cash)continue;if(o.k==='card'?(g.has(o.id)>=0||g.free().length):!['driver','polish','treat'].includes(o.id)&&g.cash>9)return i}}return -1}})())"))
                if j<0: break
                await tap(await t.ev(f"{A}.shelfAt({j})[0]+39"),230,.25); await tap(360,142,.5)
            if await t.ev(f"!{A}.N.free().length&&{A}.N.slotCost<={A}.N.cash"):
                q=await t.ev(f"[1,2,5,6,0,4,9,10,3,7,8,11][{A}.N.open.length]"); m=await t.ev(f"{A}.mid({q})"); await tap(m[0],m[1]); await tap(360,142,.6)
            if c in(2,5,7): await t.shot(f'g{len(n)}'); n.append(f'g{len(n)}')
            await tap(290,VH-70,1.6)
            for r in range(8):
                ph=await t.ev(f"{A}.N.ph")
                if ph!='job': break
                m=await t.ev(f"(()=>{{const g={A}.N;return g.rule.nosafe?1:g.risk(1)<.12?1:0}})()"); b=await t.ev(f"{A}.btn({m},3)"); await tap(b[0]+40,b[1]+50,.9)
                if r==0 and c in(1,4,7): await t.shot(f'g{len(n)}'); n.append(f'g{len(n)}')
                for z in range(80):
                    if not await t.ev(f"!!{A}.w.run"): break
                    await t.step(.1,1/40)
                await t.step(.3,1/40)
            log.append([c,await t.ev(f"[{A}.N.n,{A}.N.ph,{A}.N.cash,{A}.N.job&&{A}.N.job.rule,Object.values({A}.N.cards).map(c=>c.id+c.lv).join(' '),{A}.tt.toFixed(0)]")])
            if await t.ev(f"{A}.st!=='play'"): break
            if c==3: await t.step(1.5); await t.shot(f'g{len(n)}'); n.append(f'g{len(n)}')
            await t.step(1.4); await tap(200,500,.8)
        for l in log: print(l)
        await t.step(3); await t.shot(f'g{len(n)}'); n.append(f'g{len(n)}'); print('errors',len(t.errs),t.errs[:3])
    sheet(n[:4],'night_play1',.62); n[4:] and sheet(n[4:],'night_play2',.62) # a short night has fewer pictures
run(main)
