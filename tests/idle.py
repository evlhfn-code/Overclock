# Nobody touches the phone for hours: 5 game minutes per round, as many rounds as fit into 100 seconds.
# python3 tests/idle.py 100
from lib import *
async def main():
    async with T('clock',1) as t:
        await t.step(.5); await t.ev(SET); await t.ev("G.s.bios.p1=1;G.s.si.n=3;G.play.evIn=60;G.stage.cat.t=30;G.world.nextAd=40;G.core.spikeIn=20;G.play.jobT=5;for(const k of ['hold','van','call','super','pair','event','spike','quirk','level','soda','ad','bios','chip','burn','parts','boxes'])G.s.tut[k]=1;G.core.recalc();0")
        t0=tm.time(); hrs=0
        while tm.time()-t0<ARG(1,100):
            r=await t.ev("""(async()=>{const V=G.view,fr=V.draw;V.draw=()=>{};for(let i=0;i<6000;i++){G.frame(1/20);await 0;if(i%40===0){const C=V.crtC;w=G.world;w.paint&&w.paint(V.crt,C,V.t,0);await new Promise(r=>setTimeout(r,0))}}V.draw=fr;const s=G.s;return JSON.stringify([Math.round(s.t/60),s.p.runs,s.p.st.corner,!!G.sv,document.querySelectorAll('.toast').length,s.p.msgs.length,s.p.evN,G.world.fl.length,G.world.tg.length,G.world.pk.length,Object.keys(s.p.ev).join(' '),s.st.crash,s.p.boxes.join(''),!!document.querySelector('.veil'),s.p.calls,s.p.duo&&Object.keys(s.p.duo).length])})()"""); hrs+=1
        print('minutes, runs, corners, saver, toasts, msgs, events, floats, targets, packets, kinds, crashes, boxes, veil, calls, pairs'); print(r); print('errors',len(t.errs),t.errs[:3]); print('hours',round(json.loads(r)[0]/60,1)); await t.step(.2); await t.shot('idle')
run(main)
