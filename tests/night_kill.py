# Night Shift while the phone kills the app: a lost shift stays lost, a won one pays exactly once.
from lib import *
async def main():
    async with T('clock',1) as t:
        await t.step(0.5); await t.ev(SET); await t.ev("G.s.p.arc.on=1;0"); await t.step(.4); A="G.arcade"; S="JSON.stringify([G.arcade.st,G.arcade.N.n,G.arcade.N.ph,G.arcade.N.cash,!!G.s.p.arc.night,G.s.p.arc.shifts,G.s.p.arc.sun,G.s.p.arc.hi.shift||0,G.s.p.boxes,G.s.p.scrap])"
        async def killed():  # what a killed app leaves behind is the last save
            await t.ev("window.__n=JSON.stringify(G.s.p.arc.night);G.arcade.st='x';G.arcade.on=false;G.s.p.arc.night=JSON.parse(window.__n);G.arcade.start('shift');0"); await t.step(1.5)
        await t.ev(f"{A}.start('shift');0"); await t.step(1.5)
        await t.ev(f"{A}.N.n=6;{A}.call();{A}.N.job.need=1e30;{A}.N.job.tries=1;{A}.go(0);0"); await t.step(.3); print('in the last Run ',await t.ev(S)); await killed(); print('after the restart',await t.ev(S),await t.ev(f"JSON.stringify([{A}.win,{A}.over&&{A}.over.by])"))
        await t.step(1.5); await t.ev(f"{A}.down(100,100);{A}.up();0"); await t.step(.5); print('new shift       ',await t.ev(S))
        await t.ev(f"{A}.N.ph='shop';{A}.N.n=23;{A}.call();{A}.N.job.need=1;{A}.go(0);0"); await t.step(.2); print('winning Run     ',await t.ev(S)); await killed(); print('after the restart',await t.ev(S)); await t.step(1); await killed(); print('once more       ',await t.ev(S)); print('errors',len(t.errs),t.errs[:3])
run(main)
