# Draws the app icons again: python3 tools/icons.py clock   or   python3 tools/icons.py void   (needs node tools/build.mjs void)
from gt import *
async def clock():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=GL); g=await b.new_page(viewport={'width':1024,'height':1024}); await g.goto(pathlib.Path(ROOT,'tools/icon_clock.html').as_uri()); await g.wait_for_function("document.title==='ok'"); await g.screenshot(path=ROOT+'/icons/clock.png'); await b.close()
async def void():
    async with T('void',8,128,128) as t:
        await t.ev("Object.defineProperty(G,'teach',{value:()=>{}});G.coach.hide();const st=document.createElement('style');st.textContent='nav,#hud,#acts,#layer,#toasts,#sheet{display:none!important}';document.head.append(st);const S=G.view.scaler;S.max=S.s=S.want=8;G.view.resize();")
        await t.ev("""(()=>{const w=G.world,f=w.step.bind(w),v=G.view,face=v.face.bind(v);v.face=(h,R,tt,k)=>face({...h,y:h.y+R*.02},R*1.3,tt,k);
          w.step=dt=>{w.idle=0;w.objs.length=0;f(dt);w.objs.length=0;w.fl&&(w.fl.length=0);w.floats&&(w.floats.length=0);w.pend=null;const h=w.h;h.x=h.tx=64;h.y=h.ty=65;h.vx=h.vy=0;h.r=h.R=27;h.lx=.3;h.ly=-.35;h.blink=0;h.nb=9;h.mouth=.62;h.joy=0;h.sq=0};w.touch=null;})()""")
        await t.step(float(sys.argv[2]) if len(sys.argv)>2 else 3.1); await t.g.wait_for_timeout(400); await t.g.screenshot(path=ROOT+'/icons/void.png')
run({'clock':clock,'void':void}[sys.argv[1] if len(sys.argv)>1 else 'clock'])
