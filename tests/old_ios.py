# Pretends to be iOS 15: removes what that version does not have, then plays a little.
from lib import *
GONE="delete CanvasRenderingContext2D.prototype.roundRect;delete Path2D.prototype.roundRect;delete Array.prototype.at;delete Object.hasOwn;delete window.structuredClone;delete Array.prototype.findLast;delete Array.prototype.toSorted"
async def main():
    async with T('clock',2,init=GONE) as t:
        await t.ev(SET); await t.step(.5); check(await t.ev("G.ui.open('board','slots');!Object.hasOwn"),'the newer functions are still there'); await t.step(.3)
        for js in ["G.ui.close();G.play.startEvent('van')","G.play.endEvent();G.play.chg=1;G.run()","G.s.p.arc.on=1;G.arcade.start('shift')","G.arcade.quit()","G.arcade.start('phish')","G.arcade.quit()","G.arcade.start('beat')","G.arcade.quit()","G.arcade.start('forum')","G.arcade.quit()","G.s.p.room.on=1;G.room.enter()","G.room.leave()","G.s.p.boxes=[0,0,0,1,0];G.ui.box.unbox(3)"]: await t.ev(js+';0'); await t.step(2)
        await t.shot('old_ios'); print('played without the newer functions, errors',len(t.errs))
run(main)
