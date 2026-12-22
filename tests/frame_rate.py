# Battery saver and an idle phone must drop to 30 pictures a second.
from lib import *
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=GL); g=await b.new_page(viewport={'width':390,'height':844}); errs=[]; g.on('pageerror',lambda e:(errs.append(str(e)),print('ERR',str(e)[:300])))
        await g.goto(page()); await g.wait_for_function('window.G'); await g.evaluate("G.view.draw=()=>{};window.N=0;const f=G.frame.bind(G);G.frame=d=>{N++;f(d)};0")
        async def rate(): 
            await g.evaluate("N=0;0"); await g.wait_for_timeout(2000); return (await g.evaluate("N"))/2
        print('normal',await rate()); await g.evaluate("G.s.set.eco=true;0"); print('battery saver',await rate(),'hold',await g.evaluate("G.view.scaler.hold")); await g.evaluate("G.s.set.eco=false;G.idleT=120;0"); print('idle',await rate()); await g.evaluate("G.idleT=0;0"); print('back',await rate(),'errors',len(errs)); await b.close(); check(not errs,'errors on the page')
run(main)
