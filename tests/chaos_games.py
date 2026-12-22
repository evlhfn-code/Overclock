# Random touches in Phishing, Drag Race, Beat Tape and the forum. python3 tests/chaos_games.py 21   (seconds for each round)
from lib import *
async def main():
    async with T('clock',1) as t:
        await t.step(0.5); await t.ev(SET); await t.ev("G.s.p.arc.on=1;for(const k of ['hold','van','call','super','pair','event','spike','level','soda','holdb'])G.s.tut[k]=1;0"); await t.step(.4)
        for gme in ['phish','drag','beat','forum']:
            await t.ev(f"G.s.p.arc.cab=['usb','cat5','xmas','phone','ear','hdmi','ext','fiber','under','gold'][Math.floor(Math.random()*10)];G.s.p.arc.bait={{cookie:900,pass:900,pixel:900,gift:900,mail:900}};G.s.p.arc.hook=['cookie','pass','pixel','gift','mail'][Math.floor(Math.random()*5)];G.arcade.start('{gme}');0"); await t.step(1.2); t0=tm.time(); n=0
            while tm.time()-t0<ARG(1,21):
                await t.ev("""(async()=>{const V=G.view,fr=V.draw,A=G.arcade;V.draw=()=>{};for(let i=0;i<100;i++){const r=Math.random();if(r<.3)A.down(Math.random()*390,Math.random()*844);else if(r<.45)A.move(Math.random()*390,Math.random()*844);else if(r<.6)A.up();G.frame(1/30);await 0;if(i%25===0){const C=V.crtC;A.paint(C.getContext('2d'),C,V.t)}if(A.w&&A.G.id==='phish'){const w=A.w;for(const k of ['d','x','v','ten'])if(w[k]!==undefined&&!isFinite(w[k]))throw new Error('bad '+k)}}V.draw=fr})()"""); n+=100
                if t.errs: break
            print(gme,'frames',n,await t.ev("JSON.stringify([G.arcade.st,G.arcade.score,G.s.p.arc.hi,Object.keys(G.s.p.arc.fish).length,G.s.p.boxes.join(),G.s.p.scrap])")); await t.ev("G.arcade.quit();0"); await t.step(1.2)
        print('off',await t.ev("!G.arcade.on"),'errors',len(t.errs),t.errs[:3])
run(main)
