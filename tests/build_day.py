# Build Day, played with real fingers, a real mouse and real keys: every step ends clean, it pays once, and leaving it at any moment leaves nothing behind.
from lib import *
import math
KEY="localStorage.getItem('overclock')"
# Which steps come next, on a board of our choice. how: 0 the game decides, 1 always by hand, 2 never
def plan(steps,board='flea',how=1,seen=9): return f"""(()=>{{const s=G.s,c=G.core,d=s.p.bld,b=c.__b||(c.__b=c.bestOffer.bind(c));s.auto.board='best';s.stage=Math.max(s.stage,4);s.run=s.eon=s.top=new s.data.constructor('3e9');s.boss=-1;d.how={how};d.seen={seen};d.k={{}};for(const k of ['dust','screws','foil','paste','ram','cable','usb'])d.k[k]={json.dumps(steps)}.includes(k)?0:9;
c.bestOffer=()=>{{s.offers[0]={{...s.offers[0],id:'{board}'}};return 0}};void G.doSwap()}})();0"""
CUR="G.build&&G.build.cur"; SEE=lambda x,y,z: f"G.build.b.see({x},{y},{z}).slice(0,2)"
class Hand:
    """One finger, one mouse or no hand at all"""
    def __init__(s,t,by): s.t=t; s.by=by; s.at=(0,0)
    async def open(s): s.c=await s.t.c.new_cdp_session(s.t.g) if s.by=='touch' else None; return s
    async def send(s,k,x=0,y=0):
        if s.by=='touch': await s.c.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[] if k=='touchEnd' else [{'x':x,'y':y}]})
        elif k=='touchStart': await s.t.g.mouse.move(x,y); await s.t.g.mouse.down()
        elif k=='touchMove': await s.t.g.mouse.move(x,y)
        else: await s.t.g.mouse.up()
    async def down(s,p): await s.send('touchStart',*p)
    async def move(s,p): await s.send('touchMove',*p); await s.t.g.wait_for_timeout(4)
    async def up(s): await s.send('touchEnd')
    async def tap(s,p): await s.down(p); await s.t.step(.05,1/40); await s.up()
async def until(t,js,sec=14,dt=.1):
    for _ in range(int(sec/dt)):
        if await t.ev(f"!!({js})"): return True
        await t.step(dt,1/40)
    fail('never happened: '+js); return False
# Drawing is slow without a GPU, so only one frame per step gets drawn
async def quiet(t): await t.ev("window.DRAW=G.view.draw;G.view.draw=()=>{};0")
async def look(t): await t.ev("G.view.draw=DRAW;0"); await t.step(.03); await t.ev("G.view.draw=()=>{};0")
# What has to be touched, and every tool, must be free: not under the tape, not under Skip, not outside of the window
BOXES="""(()=>{const V=G.view,o=V.mesh.bind(V);V.mesh=a=>{const m=o(a),l=[9e9,9e9,9e9],h=[-9e9,-9e9,-9e9];for(let i=0;i<a.length;i+=14)for(let j=0;j<3;j++){l[j]=Math.min(l[j],a[i+j]);h[j]=Math.max(h[j],a[i+j])}m.bb=[l,h];return m};
window.covered=()=>{const B=G.build,b=B.b,w=G.world,T=B.sy.getBoundingClientRect().bottom,K=document.querySelector('#skip').getBoundingClientRect(),out=[],R=Math.round;for(let i=0;i<24;i++){const p=B.cur.ghost(i*.09);if(p[1]<T+4||p[1]>w.H-8||p[0]<w.x0+4||p[0]>w.x1-4||(p[0]>K.left-6&&p[1]>K.top-6&&K.width)){out.push(['hand',R(p[0]),R(p[1])]);break}}
for(const n of {screws:['driver'],paste:['syr','plu'],dust:['can'],ram:['stick','clip'],cable:['plug','sock'],usb:['usbp','duck']}[B.ids[B.i]]||[])for(const q of b.L){if(!b.made[n]||q.m!==b.made[n]||!q.on)continue;const [l,h]=q.m.bb,M=q.M;let x0=9e9,x1=-9e9,y0=9e9;for(let c=0;c<8;c++){const p=[c&1?h[0]:l[0],c&2?h[1]:l[1],c&4?h[2]:l[2]],s=b.see(...[0,1,2].map(i=>M[i]*p[0]+M[4+i]*p[1]+M[8+i]*p[2]+M[12+i]));x0=Math.min(x0,s[0]);x1=Math.max(x1,s[0]);y0=Math.min(y0,s[1])}if(y0<T-8||x0<w.x0-8||x1>w.x1+8)out.push([n,R(x0),R(x1),R(y0),'tape '+R(T)])}return out}})();0"""
async def ready(t,id):
    ok=await until(t,f"{CUR}&&G.build.cur.on&&G.build.ids[G.build.i]==='{id}'"); await t.step(.5); await look(t); r=await t.ev('covered()'); check(not r,f'{id}: covered or cut off: {r}'); return ok
async def foil(t,h):
    a=await t.ev("G.build.cur.end().slice(0,2)"); z=await t.ev(SEE(-1.9,.36,-4.2)); await h.down(a)
    for i in range(1,25): await h.move([a[j]+(z[j]-a[j])*i/24 for j in (0,1)]); await t.step(.05,1/40)
    await h.up()
async def paste(t,h):
    p=await t.ev(SEE(-.2,.36,-2.3)); await h.down(p); await until(t,"G.build.cur.V>.96",4,1/40); await h.up(); await until(t,"G.build.cur.ph===3"); await h.down(p); await until(t,"G.build.cur.ph===4",4); await h.up()
async def ram(t,h):
    for _ in range(12):
        if not await t.ev(f"{CUR}&&G.build.cur.turn&&!G.build.got[G.build.i]"): return
        if await t.ev("G.build.cur.ph===1&&G.build.cur.on"): await h.down(await t.ev("(()=>{const c=G.build.cur;return G.build.b.see(c.x(),1,-3+(c.turn()?-1.8:1.8)).slice(0,2)})()")); await t.step(.22,1/40); await h.up()
        else: await t.step(.1,1/40)
async def screws(t,h):
    n=await t.ev("G.build.cur.n")
    for i in range(n):
        if i==n-1:
            await until(t,"G.build.cur.ph===6"); await t.step(.4)
            for _ in range(20):
                if await t.ev("G.build.cur.ph!==6"): break
                await h.down(await t.ev("G.build.cur.r.p.slice(0,2)")); await h.up(); await t.step(.1)
        await until(t,f"G.build.cur.ph===1&&G.build.cur.i==={i}"); c=await t.ev("(()=>{const q=G.build.cur,[x,z]=q.spotOf(q.i);return G.build.b.see(x,.4,z).slice(0,2)})()"); at=lambda a: (c[0]+80*math.cos(a),c[1]+80*math.sin(a)); a=0; await h.down(at(0))
        for _ in range(70): # a finger that goes round
            if await t.ev("G.build.cur.T>.98"): break
            a+=.4; await h.move(at(a)); await t.step(.05,1/40)
        await h.up(); await until(t,"G.build.cur.ph===2",2)
async def cable(t,h):
    P="(()=>{const c=G.build.cur;return G.build.b.see(c.x,c.y,c.z).slice(0,2)})()"
    for _ in range(4):
        if await t.ev("G.build.cur.right()"): break
        await h.tap(await t.ev(P)); await t.step(.3)
    a=await t.ev(P); z=await t.ev(SEE(4.6,1.5,-.3)); await h.down(a)
    for i in range(1,11): await h.move([a[j]+(z[j]-a[j])*i/10 for j in (0,1)]); await t.step(.05,1/40)
    await t.step(.2); await h.up()
async def usb(t,h):
    for _ in range(5): await until(t,"G.build.cur.on&&(G.build.cur.ph===1||G.build.cur.ph===2)"); await h.tap(await t.ev("G.build.b.see(...G.build.b.panel.to(-2.9,.2,-.6)).slice(0,2)")); await t.step(.1)
async def dust(t,h):
    dn=False
    for k in range(160):
        if not await t.ev(f"{CUR}&&G.build.cur.on&&G.build.cur.L"): break
        p=await t.ev("(()=>{const c=G.build.cur,o=c.L.filter(o=>!o.off).sort((a,b)=>Math.hypot(a.x-c.X,a.z-c.Z)-Math.hypot(b.x-c.X,b.z-c.Z))[0];return o?G.build.b.see(o.x,.3,o.z).slice(0,2):null})()")
        if p: await (h.move(p) if dn else h.down(p)); dn=True
        await t.step(.075,1/40)
    await h.up()
STEP=dict(foil=foil,paste=paste,ram=ram,screws=screws,cable=cable,usb=usb,dust=dust)
# The same steps on the keyboard
async def keys(t,id):
    K=t.g.keyboard
    if id=='foil': await K.down('Space'); await until(t,"G.build.cur.done",5); await K.up('Space')
    elif id=='paste': await K.down('Space'); await until(t,"G.build.cur.V>.96",4,1/40); await K.up('Space'); await until(t,"G.build.cur.ph===3"); await K.down('Space'); await until(t,"G.build.cur.ph===4",4); await K.up('Space')
    elif id=='ram':
        for _ in range(14):
            if not await t.ev(f"{CUR}&&G.build.cur.turn&&!G.build.got[G.build.i]"): return
            await K.down('Space'); await t.step(.22,1/40); await K.up('Space'); await t.step(.03,1/40)
    elif id=='screws':
        n=await t.ev("G.build.cur.n")
        for i in range(n):
            if i==n-1:
                for _ in range(80):
                    if await t.ev("G.build.cur.ph===6&&G.build.cur.r.v<1.1&&G.build.cur.r.h<.4"): await K.press('Space')
                    if await t.ev("G.build.cur.ph===1"): break
                    await t.step(.1)
            await until(t,f"G.build.cur.ph===1&&G.build.cur.i==={i}"); await K.down('Space'); await until(t,"G.build.cur.T>.97",6,1/40); await K.up('Space'); await until(t,"G.build.cur.ph===2",2)
    elif id=='cable':
        for _ in range(4):
            if await t.ev("G.build.cur.right()"): break
            await K.press('Space'); await t.step(.3)
        for key,js in (('ArrowRight','G.build.cur.x>4.3'),('ArrowUp','G.build.cur.over()')): await K.down(key); await until(t,js,3,.05); await K.up(key)
        await t.step(.1); await K.press('Enter')
    elif id=='usb':
        for _ in range(5): await until(t,"G.build.cur.on&&(G.build.cur.ph===1||G.build.cur.ph===2)"); await K.press('Space'); await t.step(.1)
    elif id=='dust': await K.down('Space'); await until(t,"!G.build.cur.on",9); await K.up('Space')
async def clean(t,what):
    r=await t.ev("({top:G.top===null,build:!G.build,film:!G.cine.on,cam:!G.view.cam&&!G.view.more,dom:!document.querySelector('#bld:not(.out)'),skip:!document.querySelector('.cine #skip.ok'),song:!G.synth.song||G.synth.song.bpm!==116,cur:G.cv.style.cursor!=='grab',run:!G.running,w:G.s.board.w,best:G.s.p.bld.best})"); bad=[k for k,v in r.items() if v is False]; check(not bad,f'{what}: left behind {bad}'); return r
async def finish(t,press):
    await until(t,"G.build.paid"); print('  steps took',await t.ev("G.build.b.t.toFixed(1)"),'s'); r=json.loads(await t.ev(KEY)); await ready_button(t); await press(); await until(t,"G.build&&G.build.tag",12); return r
async def ready_button(t): await until(t,f"{CUR}&&G.build.cur.on&&G.build.i===G.build.ids.length"); await look(t)
async def main():
    T0=tm.time()
    async with T('clock',1,375,667) as t: # a finger on the smallest phone, and the very first time
        h=await Hand(t,'touch').open(); await t.ev(SET); await t.ev(QUIET); await t.ev(BOXES); await quiet(t); await t.ev("document.querySelector('div[style*=\"safe-area-inset-top\"]').style.height='20px';document.documentElement.style.setProperty('--st','20px');window.dispatchEvent(new Event('resize'));0"); await t.step(1); check(await t.ev('G.world.st')==20,'no status bar'); await t.ev("G.s.p.bld.seen=0;G.s.auto.board='ask';window.v0=null;void G.doSwap();0"); await until(t,"document.querySelector('.offer')",20); await t.g.wait_for_timeout(800); await t.tap('.offer'); await t.g.wait_for_timeout(500); await until(t,"G.build"); g0=await t.ev("G.s.st.t||G.s.t")
        check(await t.ev("G.build.ids.join()")=='foil,paste,ram','the first build has other steps'); s=json.loads(await t.ev(KEY)); check(s['board']['id']==await t.ev("G.s.board.id") and s['board']['w']==0 and not s['offers'],'the new board is not saved when Build Day starts'); check(await t.ev("document.querySelector('#skip').classList.contains('ok')"),'no Skip in the first build')
        for i,id in enumerate(('foil','paste','ram')): await ready(t,id); await STEP[id](t,h); await until(t,f"G.build.got[{i}]>0"); w=await t.ev(f"JSON.parse({KEY}).board.w"); check(abs(w-round((i+1)/3,2))<.011,f'the phone closes the game after {i+1} of 3 steps, and {w} of the work is left')
        s=await finish(t,lambda: press(t,h)); print('finger',await t.ev("[G.build.got,JSON.stringify(G.s.p.bld)]"),round(tm.time()-T0,1),'s'); check(s['board']['w']==1 and s['p']['bld']['n']==1 and s['p']['bld']['clean']==1 and s['p']['bld']['best']==1,'not paid and saved before the button: '+str(s['p']['bld'])+str(s['board']['w']))
        f=await t.ev("(()=>{const c=G.core,s=G.s,a=[c.E.v.data,c.E.v.si];s.board.w=0;c.recalc();const b=[c.E.v.data,c.E.v.si];s.board.w=1;c.recalc();return [10**(a[0]-b[0]),10**(a[1]-b[1])]})()"); check(abs(f[0]-2)<.01 and abs(f[1]-1.25)<.01,f'a clean board gives x{f}')
        await t.step(1.4); await t.g.wait_for_timeout(1100); await look(t); check(await t.ev("document.querySelector('.bl-tag .pc b').textContent")=='100%','the tag says something else'); await h.tap((188,330)); await until(t,"!G.cine.on",6); await clean(t,'after the tag'); check(await t.ev("G.s.p.bld.n===1&&G.s.board.w===1"),'paid twice')
        # Closed in the middle: the new board is there, without a bonus, and a damaged save gets repaired
        await t.ev(plan(['usb','cable','screws'],'beige')); await until(t,"G.build",20); await ready(t,'screws'); await t.ev("(()=>{const o=JSON.parse("+KEY+");o.p.bld.k={evil:1,ram:2};o.p.bld.how=7;localStorage.setItem('overclock',JSON.stringify(o));window.name='';window.onbeforeunload=null;G.save=()=>{}})();0")
        await t.g.reload(); await t.g.wait_for_function('window.G',timeout=30000); await t.step(1); r=await t.ev("({id:G.s.board.id,w:G.s.board.w,film:G.cine.on,top:!!G.top,b:G.s.p.bld})"); check(r['id']=='beige' and r['w']==0 and not r['film'] and not r['top'] and r['b']['n']==1 and r['b']['how']==0 and r['b']['k']=={'ram':2},'after a reload in the middle: '+str(r)); print('reload',round(tm.time()-T0,1),'s')
    async with T('clock',1,1366,633,touch=False) as t: # a computer
        K=t.g.keyboard; h=await Hand(t,'mouse').open(); await t.ev(SET); await t.ev(QUIET); await t.ev(BOXES); await quiet(t); await t.step(1)
        await t.ev(plan(['screws','ram','cable','usb'],'server')); await until(t,"G.build",20); check(await t.ev("G.build.ids.join()")=='screws,ram,cable,usb','other steps than planned')
        for id in ('screws','ram','cable','usb'): await ready(t,id); await keys(t,id)
        check(await t.ev("(()=>{const b=G.build.b,L=b.L.filter(q=>q.on&&q.m===b.made.screw);return L.length===6&&L.every(q=>q.M[13]<.1)})()"),'the screws are not in their holes')
        await finish(t,lambda: K.press('Enter')); print('keys',await t.ev("[G.build.got,G.s.board.w]"),round(tm.time()-T0,1),'s'); check(await t.ev("G.s.board.w===1&&G.s.p.bld.clean===1"),'not clean with the keyboard'); await t.step(1.4); await K.press('Escape'); await until(t,"!G.cine.on",6); await clean(t,'keyboard')
        await t.ev(plan(['dust','foil','paste','cable'],'gamer')); await until(t,"G.build",20)
        for id in ('dust','foil','paste'):
            await ready(t,id)
            if id=='foil': await t.ev("G.play.ring();G.play.startEvent('cold');G.pause();G.away-=72e5;G.resume();0"); await t.step(1); check(await t.ev("G.top===G.build&&!document.querySelector('.veil')&&G.build.cur.on"),'a call, an event and two hours away end the build') # the phone rings, the weather turns, and the player looks at something else for two hours
            await (keys(t,id) if id!='paste' else paste(t,h))
        await ready(t,'cable'); n=await t.ev("[G.build.got,G.s.p.bld.n]"); print('mouse',n,round(tm.time()-T0,1),'s'); await K.press('Escape'); await until(t,"!G.cine.on",14); r=await clean(t,'Esc in the middle'); check(abs(r['w']-round(sum(n[0])/4,2))<.011 and r['w']>.6 and await t.ev("G.s.p.bld.n")==n[1],f'Esc keeps something else: {r} {n}')
        await t.ev(plan(['ram','cable','usb'],'beige')); await until(t,"G.build",20); await ready(t,'ram'); await t.ev("G.build.cur.tick=()=>{throw Error('boom')};0"); await until(t,"!G.cine.on",14); await clean(t,'a step that breaks'); check(any('boom' in e for e in t.errs),'the broken step says nothing'); t.errs[:]=[e for e in t.errs if 'boom' not in e]
        # From the fourth time on it is a question, and Dale can do it
        await t.ev(plan(['ram'],'beige',0,3)); await until(t,"document.querySelector('.bldq')",20); await t.step(.3); await K.press('Digit1'); await until(t,"!G.cine.on",12); check(await t.ev("G.s.board.w===0&&G.s.p.bld.seen===3&&!G.build"),'Dale builds something else'); await clean(t,'snapped')
        await t.ev(plan(['ram'],'beige',2,3)); await until(t,"!G.cine.on",20); check(await t.ev("!G.build&&!document.querySelector('.bldq')&&G.s.p.bld.seen===3"),'Dale always: still asks')
        await t.ev("G.core.swap();G.core.takeBoard(0);0"); await t.step(1); check(await t.ev("!G.build&&!G.cine.on"),'a swap by itself starts Build Day')
    async with T('clock',1) as t: # closed at a bad moment, once with the boards lying there and once with the question open
        async def again(): await t.ev("G.save=()=>{};window.name='';window.onbeforeunload=null;0"); await t.g.reload(); await t.g.wait_for_function('window.G',timeout=30000); await quiet(t); await t.g.wait_for_timeout(900)
        await t.ev(SET); await t.ev(QUIET); await t.ev("G.s.p.bld.seen=1;G.s.auto.board='ask';G.s.offers=G.core.dealBoards();G.save();0"); await again(); await until(t,"document.querySelector('.offer')",4); await t.g.wait_for_timeout(700); n=await t.ev("G.s.offers[1].id"); await t.ev("document.querySelectorAll('.offer')[1].scrollIntoView();0"); await t.tap('.offer:nth-child(2)'); await t.g.wait_for_timeout(700); await until(t,"G.build&&G.build.cur",12); check(await t.ev("G.s.board.id")==n,'another board than the one that was picked'); await t.ev("G.build.skip();0"); await until(t,"!G.cine.on",14); await clean(t,'boards after a restart')
        await t.ev(plan(['ram'],'beige',0,3)); await until(t,"document.querySelector('.bldq')",20); check(await t.ev(f"JSON.parse({KEY}).p.bld.due===1"),'nobody remembers the question'); await again(); await until(t,"document.querySelector('.bldq')",12); check(await t.ev("G.s.board.id==='beige'"),'another board after the restart'); await t.step(.3); await t.g.keyboard.press('Digit2'); await until(t,"G.build&&G.build.cur",12); check(await t.ev("G.s.p.bld.due===0&&G.s.p.bld.seen===4"),'the question comes again'); await t.ev("G.build.skip();0"); await until(t,"!G.cine.on",14); await clean(t,'the question after a restart'); await t.step(2); check(await t.ev("!G.cine.on&&!document.querySelector('.bldq')"),'and once more')
    print(round(tm.time()-T0,1),'s')
async def press(t,h): await h.down(await t.ev("G.build.cur.ghost(0).slice(0,2)")); await t.step(.25,1/40); await h.up()
run(main)
