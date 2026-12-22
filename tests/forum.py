# BeigeBoard, the forum on the monitor. First the rules in Node (tests/forum.mjs), then the page:
# a phone with real taps from Kev's text to the answer, killed in the middle and again right after sending, then a Chromebook with keys only and with the mouse only,
# and every thread and page painted with the longest and the shortest names: nothing sticks out, nothing says undefined.
from lib import *
import subprocess
NODE=lambda *a: subprocess.run(['node','tools/run.mjs','tests/forum.mjs',*a],cwd=ROOT,capture_output=True,text=True)
JS="""
window.F=G.forum;window.A=G.arcade;window.T0=F.now();window.TT=0;F.now=()=>Math.floor(T0+TT);if(!G.tested){G.tested=1;const fr=G.frame.bind(G);G.frame=d=>{TT+=d;fr(d)}}
window.until=async(f,max)=>{const V=G.view,fr=V.draw;V.draw=()=>{};let ok=f();for(let t=0;t<max&&!ok;t+=1/30){G.frame(1/30);for(let i=0;i<4;i++)await 0;ok=f()}V.draw=fr;return !!ok};
// Where something is in the window. The glass is bent, so the way back from the picture is searched
window.spot=(X,Y)=>{const R=G.view.R;let x=R.x+X/440*R.w,y=R.y+Y/A.H*R.h;for(let i=0;i<12;i++){const p=A.pos(x,y);x+=(X-p[0])/440*R.w;y+=(Y-p[1])/A.H*R.h}return [x,y]};
window.at=id=>{const o=A.fo,q=o.tb&&o.tb.find(q=>q.id===id)||A.foHits().find(q=>q.id===id);if(!q)return null;const y=q.b?o.y0+q.b.yy-o.P.y+q.y+q.h/2:q.y+q.h/2;return [...spot(q.x+q.w/2,y),y,o.y0,o.y1,!!q.b]};
window.kept=()=>{const s=JSON.parse(localStorage.getItem('overclock')),a=x=>JSON.stringify([x.p.forum.n,x.p.forum.d,x.p.forum.gb,x.p.forum.th.map(h=>h.a?1:0),x.p.boxes,x.p.scrap,x.p.xp,x.p.lv]);return a(s)===a(G.s)};
// What an answer pays. Experience also comes from awards, so it is looked at only in the moment of sending
window.purse=()=>[F.f.n,F.f.th.filter(h=>h.a).length,G.s.p.boxes[0],G.s.p.scrap];window.xp=()=>G.s.p.lv*1e6+G.s.p.xp;
"""
FORUM="G.s.si.n=2;G.s.p.arc.on=1;G.s.tut.arc=G.s.tut.keys=G.s.tut.room=G.s.tut.beat=1;0"
class P(T):
    up=False
    def __init__(s,w,h,touch): super().__init__('clock',1,w,h,init="delete window.AudioContext;delete window.webkitAudioContext;",touch=touch)
    async def __aenter__(s): GL.append('--use-angle=null'); await super().__aenter__(); GL.remove('--use-angle=null'); await s.ev(JS+';0'); return s
    async def step(s,sec): await s.ev(f'until(()=>0,{sec})')
    async def until(s,js,sec=20): return await s.ev(f'until(()=>{js},{sec})')
    # No event, crash or fight in the way: then no program starts, and that is not what is tested here
    async def ready(s): await s.ev("G.play.evIn=G.play.callIn=1e9;G.s.gov=true;0"); check(await s.until("!(G.play.ev||G.core.down>0||G.stage.f||G.stage.rs||G.running||G.cine.on||G.s.virus)",60),'the PC never gets quiet')
    # Drawers and buttons slide in real time, slower on a busy machine: wait until the place stands still and nothing covers it. js gives [x, y, free]
    async def still(s,js,what):
        a=None
        for i in range(80):
            b=await s.ev(js)
            if b and b[2] and b==a: return b
            a=b; await s.g.wait_for_timeout(60)
        fail(f'{what} is covered or never stands still: {b}'); return b or [1,1]
    async def dom(s,sel):
        b=await s.still(f"(()=>{{const e=document.querySelector({sel!r});if(!e)return null;const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,z=document.elementFromPoint(x,y);return [x,y,!!z&&e.contains(z)]}})()",sel); await s.hit(b[0],b[1]); await s.step(.1)
    async def free(s): await s.still("(()=>{const [x,y]=spot(388,A.H-30),z=document.elementFromPoint(x,y);return [x,y,!!z&&z.id==='gl']})()",'the bottom of the monitor')
    async def hit(s,x,y): await (s.g.touchscreen.tap(x,y) if s.touch else s.g.mouse.click(x,y))
    async def swipe(s,dy):
        x,y=await s.ev("spot(220,A.fo.y0+(A.fo.y1-A.fo.y0)*(%s))"%('.8' if dy<0 else '.2')); c=await s.c.new_cdp_session(s.g)
        for i in range(6): await c.send('Input.dispatchTouchEvent',{'type':'touchStart' if not i else 'touchMove','touchPoints':[{'x':x,'y':y+dy*i/5}]}); await s.step(.034)
        await c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]}); await c.detach(); await s.step(.6)
    async def press(s,id): # brings something on the page into view the way a player does, then taps it
        for i in range(40):
            q=await s.ev(f"at({id!r})")
            if not q: return fail(f'{id} is not on the page')
            if not q[5] or q[3]+16<q[2]<q[4]-16: break
            if s.touch: await s.swipe(max(-260,min(260,(q[3]+q[4])/2-q[2])))
            else: await s.g.mouse.move(*(await s.ev("spot(220,A.fo.y0+90)"))); await s.g.mouse.wheel(0,max(-300,min(300,q[2]-(q[3]+q[4])/2))); await s.step(.6)
        await s.hit(q[0],q[1]); await s.step(.1)
    async def loaded(s,pg):
        ok=await s.until(f"A.fo&&A.fo.P&&A.fo.P.pg==={pg!r}&&A.fo.P.done",12)
        if ok and not s.up: s.up=True; await s.free()
        return ok
    async def hammer(s): # all over the keyboard until the sentence is there
        for i in range(60):
            x,y=await s.ev(f"spot({60+(i*97)%320},A.H-{40+(i*53)%130})"); await s.hit(x,y); await s.step(.05)
            if await s.ev("!A.fo.ty||A.fo.ty.done"): break
        await s.step(.5)
async def phone():
    async with P(375,667,True) as t:
        await t.ev(SET); await t.ev(QUIET); await t.ev("G.s.si.n=1;G.s.p.arc.on=1;0"); await t.step(1); check(not await t.ev("G.s.p.forum.on||G.ui.has('apps')&&[...document.querySelectorAll('#subs button')].some(b=>/Forum/.test(b.textContent))"),'the forum is there before the second swap')
        await t.ev(FORUM); check(await t.until("G.s.p.forum.on",70),'the forum does not open'); check(await t.ev("G.s.p.msgs.some(m=>/beigeboard/.test(JSON.stringify(m)))"),'no text from Kev'); check(await t.until("G.coach.cur&&/message board/.test(G.coach.cur.text)",60),'no note about it, but '+str(await t.ev("JSON.stringify([G.coach.cur&&G.coach.cur.text,G.ui.tab,!!document.querySelector('.veil'),G.play.ev,G.cine.on,G.s.boss])")))
        await t.ev(QUIET); await t.dom('.fo_b'); await t.dom('#subs button:nth-child(3)'); await t.step(.4)
        check(await t.ev("document.querySelector('#fo_go')&&/NEW/.test(document.querySelector('#fo_go').textContent)&&+G.ui.nb.apps.dataset.fo>0"),'the page in the drawer does not say what is new'); await t.ready(); await t.dom('#fo_go'); await t.step(.8); check(await t.ev("A.on&&!!A.fo&&!!A.fo.dial"),'the modem does not dial')
        for i in range(8): x,y=await t.ev(f"spot({120+i*20},400)"); await t.hit(x,y); await t.step(.06)
        check(await t.ev("A.fo.dial&&A.fo.dial.n>5||!!A.fo.P"),'taps do not speed it up'); check(await t.loaded('board'),'the board does not load')
        k=await t.ev("F.key(F.list()[1])"); await t.press(k); check(await t.loaded('th'),'a tap does not open a thread'); await t.swipe(-250); check(await t.ev("A.fo.P.y>40"),'the page does not scroll'); check(await t.ev(f"F.seen(F.find({k!r}))>0"),'a thread that was opened counts as unread')
        a=await t.ev("purse()"); await t.press('n1'); await t.step(.6)
        for i in range(3): x,y=await t.ev("spot(200,A.H-120)"); await t.hit(x,y); await t.step(.08)
        n=await t.ev("F.f.d&&F.f.d[2]"); check(n and n>3,f'taps do not type ({n})'); check(a==await t.ev("purse()"),'something was paid before it was sent')
        # Gone in the middle of the sentence, and back
        await t.g.reload(); await t.g.wait_for_function('window.G'); await t.ev(JS+';0'); await t.ev(QUIET); check(await t.ev("F.f.d&&F.f.d[2]")==n and a==await t.ev("purse()"),'the half written answer is gone after a reload'); t.up=False; await t.ready(); await t.ev("A.start('forum');0"); check(await t.until("A.fo&&!!A.fo.ty",20),'the half written answer is not picked up'); t.up=True; await t.free(); await t.step(.5)
        await t.hammer(); check(await t.ev("A.fo.ty&&A.fo.ty.done"),'the sentence does not get finished'); check(a==await t.ev("purse()"),'paid before Enter'); x,y=await t.ev("spot(388,A.H-90)"); e=await t.ev("xp()"); await t.hit(x,y); b=await t.ev("purse()"); check(b[0]==a[0]+1 and b[1]==a[1]+1 and b[2]==a[2]+1 and b[3]>a[3] and await t.ev("xp()")>e,f'not everything was paid: {a} {b}'); check(await t.ev("kept()"),'it was not saved in the same step')
        for i in range(5): await t.hit(x,y); await t.step(.12)
        check(b==await t.ev("purse()"),'paid twice'); await t.step(2); check(await t.until("F.posts(F.find(%r)).filter(q=>q.t<=F.now()).pop().k==='re'"%k,30),'nobody answers')
        await t.g.reload(); await t.g.wait_for_function('window.G'); await t.ev(JS+';0'); await t.ev(QUIET); check(b==await t.ev("purse()") and await t.ev(f"!F.options(F.find({k!r})).length&&!F.begin({k!r},0)"),'after a reload it can be answered again')
        # The other things that pay, and leaving in the middle of one
        t.up=False; await t.ready(); await t.ev("A.start('forum');0"); check(await t.loaded('board'),'the board does not load again'); mine=await t.ev("(window.mine=G.synth.song,!!mine)"); await t.press('t3'); check(await t.loaded('gb'),'no guestbook'); await t.press('n0'); await t.step(.6); await t.hammer(); x,y=await t.ev("spot(388,A.H-90)"); await t.hit(x,y); check(await t.ev("!!F.f.gb&&kept()"),'the guestbook is not signed and saved'); await t.step(2); check(await t.ev("!F.begin('gb',1)"),'the guestbook can be signed twice')
        await t.ev("{const h=F.list().find(h=>h!==F.pin&&F.options(h).length);window.k2=F.key(h);A.foGo('th',k2)};0"); await t.loaded('th'); await t.press('n2'); await t.step(.6); x,y=await t.ev("spot(200,A.H-120)"); await t.hit(x,y); await t.step(.1); await t.dom('#arcq'); await t.step(1.3); check(await t.ev("!A.on&&!A.raw&&!G.top&&!G.lock&&!G.world.quiet&&!/\\b(arc|cine|arcw)\\b/.test(document.body.className)&&G.view.u.full===0"),'leaving leaves something behind: '+await t.ev("JSON.stringify([A.on,!!A.raw,!!G.top,G.lock,G.world.quiet,document.body.className,G.view.u.full])")); check(mine and await t.ev("G.synth.next!==mine"),'the music does not come back'); check(await t.ev("F.f.d&&F.f.d[2]>0"),'the half written answer is gone after leaving'); await t.step(1)
async def late():
    async with P(1366,633,False) as t:
        K=t.g.keyboard; await t.ev(LATE); await t.ev(QUIET); await t.ev("G.s.p.arc.on=1;G.s.tut.keys=G.s.tut.copy=1;G.s.made=Date.now()-3e9;0"); check(await t.until("F.f.on",70),'a late save gets no forum'); await t.ev(QUIET); check(await t.ev("F.list().length>=10&&F.un>2&&F.f.st.length===3&&F.f.th.every(h=>h.t<=F.now())"),'a late save has no history')
        # Keys only
        await K.press('Digit2'); await t.step(.5)
        async def focus(js):
            for i in range(70):
                await K.press('Tab')
                if await t.ev(f"(e=>e&&({js}))(document.activeElement)"): return await K.press('Enter')
            fail('Tab never gets to '+js)
        await focus("/Forum/.test(e.textContent)&&!!e.closest('#subs')"); await t.step(.4); await t.ready(); await focus("e.id==='fo_go'"); await t.step(.8); check(await t.ev("A.on&&!!A.fo"),'keys do not start the forum')
        for i in range(6): await K.press('KeyG'); await t.step(.06)
        check(await t.loaded('board'),'keys: no board'); await t.step(.7)
        for i in range(3): await K.press('ArrowDown'); await t.step(.1)
        check(await t.ev("A.fo.sel&&!!A.fo.sel.b"),'arrows do not pick a link'); await K.press('Enter'); check(await t.until("A.fo.P.pg!=='board'",3),'Enter does not follow a link'); await K.press('KeyB'); await t.loaded('board'); await K.press('KeyN'); check(await t.loaded('th'),'N does not open the next new thread')
        a=await t.ev("(async()=>{for(const h of F.list())if(h!==F.pin&&F.options(h).length){A.foGo('th',F.key(h));break}return purse()})()"); await t.loaded('th'); await K.press('Digit3'); await t.step(.6); check(await t.ev("!!A.fo.ty"),'3 does not pick an answer')
        for i in range(60):
            await K.press('Key'+'FMKSDALE'[i%8]); await t.step(.05)
            if await t.ev("!A.fo.ty||A.fo.ty.done"): break
        check(await t.ev("A.on&&!document.fullscreenElement&&!document.querySelector('.veil')"),'letters did something else'); await t.step(.5); await K.press('Enter'); b=await t.ev("purse()"); check(b[0]==a[0]+1 and await t.ev("kept()"),f'keys: not sent, paid and saved {a} {b}')
        for i in range(4): await K.press('Enter'); await t.step(.1)
        check(b==await t.ev("purse()"),'keys: paid twice'); await t.step(4); await K.press('Enter'); await t.step(1); await t.ev("A.foGo('run');0"); await t.loaded('run'); await t.step(.7); await K.press('Space'); await t.step(.4); check(await t.ev("A.fo.P.g.st===1"),'Space does not start BISCUIT.EXE'); await K.press('Space'); await t.step(.1); check(await t.ev("A.fo.P.g.y<0"),'BISCUIT does not jump')
        for i in range(12):
            if not await t.ev("A.on"): break
            await K.press('Escape'); await t.step(.8)
        check(await t.ev("!A.on&&!A.raw"),'Esc does not lead out of the forum')
        # Mouse only
        await t.step(1); await t.ev("G.ui.open('apps','web');0"); await t.step(.4); await t.ready(); await t.dom('#fo_go'); await t.step(.8)
        for i in range(5): x,y=await t.ev("spot(200,300)"); await t.hit(x,y); await t.step(.06)
        check(await t.loaded('board'),'mouse: no board'); await t.g.mouse.move(*(await t.ev("spot(220,300)"))); await t.g.mouse.wheel(0,400); await t.step(.7); check(await t.ev("A.fo.P.y>150"),'the wheel does nothing'); await t.g.mouse.move(*(await t.ev("spot(100,A.fo.tb[0].y+20)"))); await t.step(.05); check(await t.ev("G.cv.style.cursor==='pointer'"),'no pointer over a button')
        await t.ev("{const h=F.list().find(h=>h!==F.pin&&F.options(h).length);A.foGo('th',F.key(h))};0"); await t.loaded('th'); a=await t.ev("purse()"); await t.press('n0'); await t.step(.6); await t.hammer(); x,y=await t.ev("spot(388,A.H-90)"); await t.hit(x,y); b=await t.ev("purse()"); check(b[0]==a[0]+1 and await t.ev("kept()"),f'mouse: not sent, paid and saved {a} {b}'); await t.step(4)
        await paint(t)
# Every thread with the longest and the shortest names, and every page, painted from top to bottom. What is written is looked at: words, and where they end
async def paint(t):
    d=NODE('names').stdout.strip().split('\n')[-1]; bad=await t.ev("""(D=>{const o=A.fo,c=document.createElement('canvas').getContext('2d'),bad=new Set();o.up=o.ty=o.run=null;o.next=0;o.caps=[];o.tags=[];let where='',n=0;c.canvas.width=440;c.canvas.height=1000;const ft=c.fillText.bind(c);
      c.fillText=(s,x,y)=>{s=String(s);n++;if(/undefined|NaN|\\[object|[{}—–…]/.test(s))bad.add(where+': '+s);const m=c.getTransform(),z=parseFloat(c.font),w=s.length*z*.4*m.a,X=m.e+x*m.a-(c.textAlign==='center'?w/2:c.textAlign==='right'?w:0);if(!m.b&&s.length>1&&!/^(marq|run|none)/.test(kk)&&(X<1||X+w>439))bad.add(where+' '+kk+' ends at '+Math.round(X+w)+': '+s);ft(s,x,y)};let kk='';
      const all=()=>{o.sel=o.hov=o.bub=null;const P=o.P;P.load=1e5;P.done=1;for(const b of P.B){b.yy=b.y;b.t0=-9;b.nw=undefined;b.slam=undefined;const p=b.p;b.p=(...a)=>{kk=String(b.k);p(...a)}}const vh=o.y1-o.y0;for(let y=0;y<=A.foMax+vh;y+=vh-40){P.y=Math.min(y,A.foMax);A.foPage(c,P,7.3,1e5)}kk=''};
      const now=F.now(),keep=F.f.th.slice();D.L.forEach(([id,need,an],i)=>{for(const k of [0,1]){const p={};for(const q of need)p[q]=D.ALL[k][q];const h={i:id,s:k*4096+i*37%4096,p,t:now-8000,n:0,z:1};if(k)h.a=[i%an,now-4000];F.f.th=[h,...keep.slice(0,5)];F.lst=null;where=id;A.foGo('th',F.key(h));all();if(i%9===0){A.foGo('board');all()}}});F.f.th=keep;F.lst=null;
      for(const n0 of [0,3,8]){F.f.n=n0*20;F.f.gb=n0?[1,now]:null;F.f.rg=n0?31:0;F.f.st=[0,1,2,3,4,5,6,7,8].slice(0,n0+1).map(i=>now-9e5+i*9e4);F.f.sa={4:[1,now-5e5],6:[0,now-3e5]};F.f.sn=n0?999:0;for(const pg of ['board','ring','ruth','kev','lim','dog','none','gb','me','run']){where=pg;A.foGo(pg);if(pg==='none')o.P.tt=99;all()}where='story';A.foGo('th','story');all();for(let i=2;i<9;i++){where='rank '+i;o.up={i,t:3};kk='rank';A.foRankP(c,3);o.up=null}}
      return [n,[...bad].slice(0,14)]})(DATA)""".replace('DATA',d)); print('painted',bad[0],'texts'); check(not bad[1],'odd or too wide: '+' / '.join(bad[1])); check(bad[0]>20000,'hardly anything was painted')
    # And a monkey
    await t.ev("""(async()=>{let a=5;const r=()=>(a=(a*1103515245+12345)&0x7fffffff)/0x7fffffff,V=G.view.draw;G.view.draw=()=>{};F.f.rg=0;for(let i=0;i<900&&A.on;i++){const q=r(),R=G.view.R,x=R.x+r()*R.w,y=R.y+r()*R.h;if(q<.55){A.down(x,y);if(r()<.4)for(let k=0;k<4;k++)A.move(x+(r()-.5)*40,y+(r()-.5)*300);A.up()}else if(q<.8)A.raw(['Enter','Space','ArrowDown','ArrowUp','Digit1','Digit2','Digit3','KeyN','KeyB','KeyQ','PageDown','Tab'][Math.floor(r()*12)],r()<.2);else if(q<.86)A.foGo(['board','ring','ruth','kev','lim','dog','none','gb','me','run'][Math.floor(r()*10)]);for(let k=0;k<4;k++){G.frame(1/20);for(let z=0;z<3;z++)await 0}if(i%5===0){const c=A.fo&&!A.fo.dial&&document.createElement('canvas').getContext('2d');if(c)A.p_forum(c,i)}}G.view.draw=V})()"""); check(await t.ev("/null|NaN/.test(JSON.stringify([F.f.n,F.f.w,F.f.dog,F.f.hm,F.f.sn,F.f.sr,F.f.nx,G.s.p.scrap,G.s.p.xp]))===false&&F.f.th.length<=24"),'broken numbers after a lot of random keys')
async def main():
    r=NODE(); print('\n'.join(l for l in r.stdout.split('\n') if l[:2]!='ok')); check(r.returncode==0,'tests/forum.mjs'); which=ARG(1,'all')
    if which in ('all','phone'): await phone()
    if which in ('all','late'): await late()
t0=tm.time(); import atexit; atexit.register(lambda: print(f'{tm.time()-t0:.0f} s')); run(main)
