# Drives a built game in Chromium: steps its clock by hand and draws only the frames we look at.
#   async with T('clock') as t: await t.step(2); await t.ev('G.s.t'); await t.shot('name')
# Pictures go to shots/. End a script for ev() with ;0 when its result is not needed.
import asyncio,sys,json,os,re,math,time,pathlib
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SHOTS=ROOT+'/shots'; os.makedirs(SHOTS,exist_ok=True); FAILED=[]
GL=['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
# 'clock' is the page in build/, 'dist/Overclock.html' the one for a computer
def page(game='clock'):
    f=pathlib.Path(ROOT,game) if game.endswith('.html') else pathlib.Path(ROOT,'build',game,'index.html')
    if not f.exists(): sys.exit(f'{f} is missing. Build it first: node tools/build.mjs clock dev (or html)')
    return f.as_uri()
def fail(msg): FAILED.append(msg); print('FAIL',msg,flush=True)
def check(ok,msg): ok or fail(msg)
def run(main): asyncio.run(main()); sys.stdout.flush(); sys.exit(1 if FAILED else 0)
class T:
    def __init__(s,game='clock',dpr=2,w=390,h=844,init='',touch=True): s.touch=touch; s.game=game; s.dpr=dpr; s.w=w; s.h=h; s.init=init; s.errs=[]
    async def __aenter__(s):
        s.p=await async_playwright().start(); s.b=await s.p.chromium.launch(args=GL)
        s.c=await s.b.new_context(viewport={'width':s.w,'height':s.h},device_scale_factor=s.dpr,has_touch=s.touch); s.g=await s.c.new_page()
        s.g.on('console',lambda m: (s.errs.append(m.text),print('console:',m.text[:1200])) if m.type=='error' else None); s.g.on('pageerror',lambda e:(s.errs.append(str(e)),print('ERR',str(e)[:1500],(e.stack or '')[:600])))
        await s.g.add_init_script(s.init+";window.__raf=[];window.requestAnimationFrame=f=>{window.__raf=[f];return 1};window.step=async(sec,dt=1/30)=>{const G=window.G,V=G.view,fr=V.draw;V.draw=()=>{};for(let t=0;t<sec-dt;t+=dt){G.frame(dt);for(let i=0;i<4;i++)await 0}V.draw=fr;V.crtT=0;G.frame(dt);await 0};window.stepDraw=async(sec,dt=1/30)=>{for(let t=0;t<sec;t+=dt){window.G.frame(dt);for(let i=0;i<4;i++)await 0}};")
        await s.g.goto(page(s.game)); await s.g.wait_for_function('window.G',timeout=30000); await s.g.add_style_tag(content='nav,#sheet,.veil,#panel,#front{opacity:.995}'); await s.g.wait_for_timeout(300); return s
    async def __aexit__(s,*a):
        if s.errs: fail(f'{len(s.errs)} errors on the page, first: {s.errs[0][:200]}')
        await s.b.close(); await s.p.stop()
    async def ev(s,js): return await s.g.evaluate(js)
    async def step(s,sec,dt=1/30): await s.g.evaluate(f'step({sec},{dt})')
    async def shot(s,name): await s.g.wait_for_timeout(420); await s.g.screenshot(path=f'{SHOTS}/{name}.png')
    async def tap(s,sel): await s.g.tap(sel); await s.g.wait_for_timeout(60)
# Puts pictures side by side: sheet(['a','b'],'both') writes shots/both.png
def sheet(names,out,scale=0.6,height=0):
    from PIL import Image
    a=[Image.open(f'{SHOTS}/{n}.png').convert('RGB') for n in names]
    if height: a=[i.resize((int(i.width*height/i.height),height)) for i in a]
    w=sum(x.width for x in a)+8*(len(a)-1); o=Image.new('RGB',(w,a[0].height),'#888'); x=0
    for i in a: o.paste(i,(x,0)); x+=i.width+8
    o.resize((int(w*scale),int(a[0].height*scale)),Image.LANCZOS).save(f'{SHOTS}/{out}.png'); print('picture: shots/'+out+'.png')
