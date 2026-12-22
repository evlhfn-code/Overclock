# Plays the Format, the Leap and the finale from start to end and checks that the game is awake again afterwards.
from lib import *
ADV="window.adv=async(sec,dt=1/30)=>{const V=G.view,fr=V.draw;V.draw=()=>{};for(let t=0;t<sec;t+=dt){G.frame(dt);for(let i=0;i<5;i++)await 0}V.draw=fr;V.crtT=0;G.frame(.02)};0"
async def main():
    async with T('clock',1) as t:
        await t.step(0.5); await t.ev(SET); await t.ev(ADV); await t.ev("G.s.st.best=12;0")
        await t.ev("(()=>{const s=G.s,X=s.data.constructor;s.stage=8;s.run=s.eon=s.top=s.ever=new X('1e75');s.ker.t=9e4;s.ker.n=1;s.st.best=8;G.core.recalc();void G.doFormat()})();0"); await t.ev("adv(3)"); await t.shot('l1'); await t.ev("adv(4)"); await t.shot('l2'); await t.ev("adv(14)"); print('format',await t.ev("JSON.stringify([G.s.ker.n,G.s.ker.tot.toString(),G.cine.on,G.lock,G.view.u.full,G.view.crtC.width])"))
        await t.ev("(()=>{const s=G.s,X=s.data.constructor;s.stage=10;s.run=s.eon=s.top=s.ever=new X('1e150');s.qb.t=9e5;s.qb.n=1;G.core.recalc();void G.doLeap()})();0"); await t.ev("adv(5.6)"); await t.shot('l3'); await t.ev("adv(12)"); print('leap',await t.ev("JSON.stringify([G.s.qb.n,G.s.qb.tot.toString(),G.cine.on,G.lock,G.view.u.full,G.s.ker.tot.toString()])"))
        await t.ev("(()=>{const s=G.s,X=s.data.constructor;s.stage=11;s.st.best=11;s.run=new X('1e466');s.boss=0;G.core.recalc();G.stage.begin(11)})();0"); await t.ev("adv(3)"); await t.shot('l4'); await t.ev("G.play.chg=1;G.run();G.s.boss=.9999;G.core.pass(false);0"); await t.ev("adv(30)"); await t.shot('l5'); await t.ev("adv(75)"); await t.g.wait_for_timeout(300); print('finale',await t.ev("JSON.stringify([G.s.done,G.cine.on,!!document.querySelector('.veil'),G.film!==null])")); await t.shot('l6')
        print(await t.ev("document.querySelector('.veil')?document.querySelector('.veil').innerText.replace(/\\n+/g,' | '):'no modal'"))
        await t.tap('.veil .btns .btn:nth-child(1)'); await t.g.wait_for_timeout(300); await t.ev("adv(2)"); await t.shot('l7'); a=await t.ev("JSON.stringify([G.cine.on,G.film,G.running,G.lock,G.stage.f])"); print('awake',a,'errors',len(t.errs)); check(json.loads(a)[0] is False and not json.loads(a)[1] and not json.loads(a)[3],'still in a film: '+a); check(await t.ev('G.s.done'),'the finale did not count')
    sheet(['l1','l2','l3','l4','l5','l6','l7'],'films',.6)
run(main)
