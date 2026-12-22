# On a slow phone the monitor in Night Shift must switch to the smaller picture.
from lib import *
async def main():
    async with T('clock',1) as t:
        await t.step(0.5); await t.ev(SET); await t.ev("G.s.p.arc.on=1;0"); await t.step(.4); await t.ev("G.arcade.start('shift');0"); await t.step(1.5,1/60); J="JSON.stringify([G.arcade.K,G.view.crtC.width,G.arcade.H.toFixed(1),G.arcade.slow.toFixed(4)])"; print('start',await t.ev(J)); await t.step(8,1/60); print('60 fps',await t.ev(J)); await t.step(8,1/45); print('45 fps',await t.ev(J)); await t.step(9,1/30); print('30 fps',await t.ev(J)); await t.ev("G.arcade.quit();0"); await t.step(1.5); print('after',await t.ev("G.view.crtC.width"),'errors',len(t.errs))
run(main)
