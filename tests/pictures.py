# Pictures of every panel late in the game: shots/panels0.png and on.
from lib import *
async def main():
    tabs=[('parts',None),('apps','list'),('apps','arc'),('board','slots'),('board','swap'),('board','bios'),('board','coll'),('kern','format'),('kern','shop'),('kern','dmn'),('kern','vir'),('quan','leap'),('quan','gate'),('quan','arch'),('more','stick'),('more','looks'),('more','mus'),('more','ach')]
    async with T('clock',1) as t:
        await t.step(.5); await t.ev(LATE); await t.step(1.5); await t.ev("G.layer.hush();G.coach.hide();0"); n=[]; await t.shot('o_main'); n.append('o_main')
        for a,b in tabs:
            await t.ev(f"G.ui.open('{a}'{','+repr(b) if b else ''});0"); await t.g.wait_for_timeout(250); await t.step(.25); k=f'o_{a}_{b or 0}'; await t.shot(k); n.append(k)
        await t.ev("G.ui.close();0"); print('errors',len(t.errs),t.errs[:3],len(n))
    for i in range(0,len(n),7): sheet(n[i:i+7],f'panels{i//7}',.86)
run(main)
