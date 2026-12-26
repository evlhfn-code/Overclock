# Plays Overclock from a fresh save and follows every sticky note with real taps.
# python3 tests/tutorial.py 260          about 260 steps, 90 seconds
# python3 tests/tutorial.py 400 shots    also takes a picture of each note
from lib import *
# Plays Overclock 2 from a fresh save, following each sticky note with real taps.
LIM=ARG(1,260); SHOT=len(sys.argv)>2
async def main():
    async with T('clock',1) as t:
        g=t.g; seen=[]; stuck={}
        async def box(sel): return await t.ev(f"(()=>{{const e=document.querySelector('{sel}');if(!e)return null;const r=e.getBoundingClientRect();return r.width?[r.left+r.width/2,r.top+r.height/2,r.width,r.height]:null}})()")
        async def tapsel(sel):
            await t.ev(f"(()=>{{const e=document.querySelector('{sel}');e&&e.closest('.lcd')&&e.scrollIntoView({{block:'center'}})}})();0"); b=await box(sel)
            if not b: return False
            top=await t.ev(f"(()=>{{const e=document.elementFromPoint({b[0]},{b[1]});const q=document.querySelector('{sel}');return e&&(q.contains(e)||e.contains(q))?'':(e?e.tagName+'#'+e.id+'.'+e.className:'none')}})()")
            if top: print('   blocked',sel,'by',top)
            await g.touchscreen.tap(b[0],b[1]); await g.wait_for_timeout(30); return True
        async def chip(n=1,beat=0):
            for _ in range(n):
                a=await t.ev("G.at()"); await t.ev(f"window._q={beat};if(!G.beat._j){{G.beat._j=G.beat.judge;G.beat.judge=()=>window._q}};0"); await g.touchscreen.tap(a[0],a[1]); await t.step(.35,1/20)
        async def closeveil():
            for _ in range(40): # big packages take a few taps, and longer on a slow computer
                if not await t.ev("!!document.querySelector('.veil:not(.bye)')"): return
                k=await t.ev("(()=>{const v=[...document.querySelectorAll('.veil:not(.bye)')].pop();if(v.querySelector('.sk'))return '.sk';if(v.querySelector('.unbox:not(.flat)'))return 'tap';if(v.querySelector('.job.ok .lk'))return '.job.ok .lk';if(v.querySelector('.pk.end'))return '.pk.end';if(v.querySelector('.offer'))return '.offer';return '.btns .btn:last-child'})()")
                if k=='tap': await g.touchscreen.tap(195,330); await g.wait_for_timeout(350)
                else: await tapsel(k); await g.wait_for_timeout(560)
            fail('a window does not close: '+await t.ev("document.querySelector('.veil').innerText.slice(0,200)"))
        snaps=[2,8,16,30,48,70,95,120,150,185,225,270]; got=[]
        for it in range(LIM):
            now=await t.ev('G.s.t')
            if snaps and now>=snaps[0]:
                snaps.pop(0); n=f'n{len(got)}'; await t.shot(n); got.append(n)
            if not snaps: break
            await t.step(.5 if it<260 else 1.5, 1/20)
            if await t.ev('!!G.build'): print('   Build Day, on to the next thing'); await tapsel('#skip'); await t.step(6,1/20); continue
            if await t.ev("!!document.querySelector('.veil:not(.bye)')"): await closeveil(); continue
            c=await t.ev("(()=>{const c=G.coach.cur;return c?{id:c.id,text:c.text,btn:c.btn||null}:null})()")
            if c and c['id'] not in seen:
                seen.append(c['id']); print(f"{await t.ev('G.s.t'):7.1f}s", c['id'], '|', c['text'][:92]);
                if SHOT: await t.step(2.5,1/20); await t.shot('h_'+c['id'])
            if c:
                i=c['id']; stuck[i]=stuck.get(i,0)+1
                if stuck[i]==30: fail('stuck on the note '+i)
                if c['btn']:
                    r=await t.ev("(()=>{const b=document.querySelector('.coach .btn');const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()"); await g.touchscreen.tap(*r); await t.step(.6,1/20); continue
                if i=='tap': await chip(2)
                elif i=='sync': await chip(3,2)
                elif i in('app','shut'): await tapsel('nav [data-tab=apps]')
                elif i=='inst': await tapsel('#buy_p0')
                elif i=='lever':
                    b=await box('#lever'); await g.mouse.move(b[0]-b[2]*.2,b[1]); await g.mouse.down(); await g.mouse.move(b[0]+b[2]*.05,b[1],steps=6); await g.mouse.move(b[0]+b[2]*.2,b[1],steps=6); await g.mouse.up()
                elif i=='boxes': await tapsel('#boxb'); await g.wait_for_timeout(300); await tapsel('.bxr'); await g.wait_for_timeout(500)
                elif i=='parts':
                    if await t.ev("G.ui.tab!=='parts'"): await tapsel('nav [data-tab=parts]')
                    else: await tapsel('#buy_cool')
                elif i=='run': await chip(1); await t.step(4,1/20)
                elif i=='phone': await tapsel('#phoneb'); await g.wait_for_timeout(300)
                elif i=='level': await tapsel('#lvb'); await g.wait_for_timeout(500)
                elif i in('pkt','bug'):
                    p=await t.ev("G.world.pk[0]?[G.world.pk[0].sx,G.world.pk[0].sy]:null" if i=='pkt' else "(()=>{const q=G.world.tg.find(t=>t.tag==='bug');return q?[q.sx,q.sy]:null})()")
                    if p: await g.touchscreen.tap(*p)
                elif i=='ad': await tapsel('.ad .x')
                elif i=='turbo': await tapsel('#turbo')
                elif i=='crash': await g.touchscreen.tap(195,500)
                elif i=='cat': await t.ev("for(let k=0;k<6;k++)G.stage.pet(30);0")
                elif i=='bios': await tapsel('nav [data-tab=board]') if await t.ev("G.ui.tab!=='board'") else await tapsel('#subs .seg button:nth-child(3)')
                elif i=='chip': await tapsel('#buynode')
                elif i=='volt': await tapsel('#trung') if await t.ev("G.ui.tab!=='parts'") else await tapsel('#do_volt')
                continue
            if await t.ev("G.ui.tab"): await tapsel('nav [data-tab='+await t.ev("G.ui.tab")+']'); continue
            if 'hot' not in seen: await chip(1,0); continue
            await chip(2,2 if it%3 else 1)
            for _ in range(3):
                p=await t.ev("(()=>{const q=G.world.tg.find(t=>t.on&&t.sx&&t.tag!=='x'&&(t.spr!=='mine'));return q?[q.sx,q.sy]:null})()")
                if p: await g.touchscreen.tap(*p); await t.step(.2,1/20)
            p=await t.ev("G.world.pk[0]&&G.world.pk[0].sx?[G.world.pk[0].sx,G.world.pk[0].sy]:null")
            if p: await g.touchscreen.tap(*p)
            if await box('.ad .x'): await tapsel('.ad .x')
            if await t.ev("G.play.chg>=1&&!G.running"): await chip(1); await t.step(3,1/20)
            await t.ev("(()=>{const c=G.core,s=G.s;if(G.cine.on||s.p.st.tap<40)return;c.buyAllProgs();c.buyAllHW();if(s.si.n)c.buyAllNodes();})()")
            if await t.ev("G.s.p.jobs.some(j=>j.ok)") and it%5==0: await tapsel('#phoneb'); await g.wait_for_timeout(300); continue
            if await t.ev("G.play.boxN>0") and it%5==1: await tapsel('#boxb'); await g.wait_for_timeout(300); await tapsel('.bxr'); await g.wait_for_timeout(400); continue
            if await t.ev("G.s.p.picks>0") and it%5==2: await tapsel('#lvb'); await g.wait_for_timeout(500); continue
            if await t.ev("G.core.canSwap()&&!!G.s.tut.swap&&!G.cine.on&&!G.stage.f&&!G.running&&G.s.si.t>240"):
                print('   swapping at',await t.ev('G.s.t')); await t.ev("void G.doSwap()"); await t.step(8,1/20); await g.wait_for_timeout(500); await tapsel('.offer'); await g.wait_for_timeout(500); await t.step(8,1/20)
            if await t.ev("G.s.si.n>=2"): break
        if got: sheet(got[:6],'tutorial1',.8)
        if got[6:]: sheet(got[6:],'tutorial2',.8)
        check(len(seen)>=10,f'only {len(seen)} notes came up')
        print('seen',len(seen),seen,'\ntime',await t.ev('G.s.t'),'stage',await t.ev('G.s.stage'),'best',await t.ev('G.s.st.best'),'lv',await t.ev('G.s.p.lv'),'runs',await t.ev('G.s.p.runs'),'jobs',await t.ev('G.s.p.jobN'),'cards',await t.ev('Object.keys(G.s.cards).length'),'errs',len(t.errs))
run(main)
