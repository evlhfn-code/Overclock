# The December sleigh and the last ten seconds of the year.
from lib import *
async def main():
    async with T('clock',2) as t:
        await t.step(0.5); await t.ev(SET); await t.step(.4); n=[]; await t.ev("G.layer.hush();G.coach.hide();for(const k of ['hold','van','call','super','pair','event','spike','level','soda','holdb'])G.s.tut[k]=1;0")
        print('atlas',await t.ev("(()=>{const a=G.view.at||G.view.atlas;return a?JSON.stringify([a.cx,a.cy,a.rh,a.size]):'?'})()"))
        await t.ev("G.play.startEvent('sleigh');0"); await t.step(2.6,1/60); await t.shot('x1'); n.append('x1'); await t.step(1.0,1/60)
        for i in range(6):
            p=await t.ev("(()=>{const q=G.world.tg.filter(t=>t.on&&t.sx&&t.spr==='i_box').pop();return q?[q.sx,q.sy]:null})()")
            if p: await t.g.touchscreen.tap(p[0],p[1]); await t.step(.12,1/60)
        await t.shot('x2'); n.append('x2'); p=await t.ev("(()=>{const q=G.world.tg.find(t=>t.spr==='sleigh');return q?[q.sx,q.sy]:null})()"); print('sleigh at',p)
        if p: await t.g.touchscreen.tap(p[0],p[1]); await t.step(.15,1/60)
        print('score',await t.ev("G.play.ev&&G.play.ev.score")); await t.step(26); print('event over',await t.ev("!G.play.ev"),'errors',len(t.errs),t.errs[:3])
        await t.ev("G.world.pk.length=0;(()=>{const at=+new Date(new Date().getFullYear()+1,0,1)-11500,t0=G.view.t;Date.now=()=>at+(G.view.t-t0)*1000})();0"); await t.ev("window.__b=G.s.p.boxes[4];0")
        await t.step(5.2,1/60); await t.shot('x3'); n.append('x3'); await t.step(7.5,1/60); await t.shot('x4'); n.append('x4'); print('box',await t.ev("G.s.p.boxes[4]-window.__b"),await t.ev("G.nyB")); await t.step(14,1/30); print('done',await t.ev("JSON.stringify([G.nyN,G.nyB])"),'errors',len(t.errs),t.errs[:3])
    sheet(n,'december',.62)
run(main)
