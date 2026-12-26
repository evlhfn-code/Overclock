# The page for a computer, dist/Overclock.html, opened like a file from Downloads and played with a mouse and a keyboard.
#   python3 tests/chromebook.py            every part, one after another (about a minute)
#   python3 tests/chromebook.py save       real time: a new game, reload, a second tab, save files, no storage, no WebGL 2
#   python3 tests/chromebook.py keys       every key in the list the player sees, and none of them reaches the board from a window
#   python3 tests/chromebook.py games      the six games on the monitor from Play to the next round, once with keys and once with the mouse
#   python3 tests/chromebook.py sizes      seven window sizes, in the middle and late: nothing sticks out, nothing overlaps
from lib import *
import base64,fcntl,shutil,subprocess,tempfile
F='dist/Overclock.html'; FILE=pathlib.Path(ROOT,F)
# A test must never play an old file. Parts that run side by side wait for the one that builds
def fresh():
    os.makedirs(ROOT+'/build',exist_ok=True)
    with open(ROOT+'/build/html.lock','w') as k:
        fcntl.flock(k,fcntl.LOCK_EX); at=FILE.stat().st_mtime if FILE.exists() else 0
        if any(p.stat().st_mtime>at for d in ('clock','shared') for p in pathlib.Path(ROOT,d).rglob('*') if p.is_file()): subprocess.run(['node','tools/build.mjs','clock','html'],cwd=ROOT,check=True)
NULL='--use-angle=null' # a graphics driver that only pretends to draw. Nothing below looks at a picture, and this takes half the time
# T with what the parts share. Without sound the beat follows the stepped clock, so a player who taps on it always hits it
class P(T):
    def __init__(s,touch=False): super().__init__(F,1,1366,633,init="delete window.AudioContext;delete window.webkitAudioContext;",touch=touch)
    async def __aenter__(s):
        GL.append(NULL); await super().__aenter__(); GL.remove(NULL); s.K=s.g.keyboard; s.M=s.g.mouse
        await s.ev("window.until=async(f,max)=>{const V=G.view,fr=V.draw;V.draw=()=>{};let ok=f();for(let t=0;t<max&&!ok;t+=1/30){G.frame(1/30);for(let i=0;i<4;i++)await 0;ok=f()}V.draw=fr;return !!ok};0"); await s.draw(); return s
    async def draw(s): await super().step(.05)
    async def step(s,sec): await s.ev(f'until(()=>0,{sec})')
    async def go(s,js): await s.ev(js); await s.ev(QUIET); await s.ev("for(const k of ['keys','copy','room','beat','forum'])G.s.tut[k]=1;G.s.p.arc.on=1;0"); await s.step(.6)
    # Steps the game until something is true. wait() is for what takes real time: windows, a held button, a smooth scroll
    async def until(s,js,sec=20): return await s.ev(f'until(()=>{js},{sec})')
    async def wait(s,js,ms=9000):
        try: await s.g.wait_for_function(js,polling=30,timeout=ms); return True
        except Exception: return False

# ---------- keys
async def keys():
    async with P() as t:
        K=t.K; did=set(); await t.go(LATE); await t.ev("G.s.p.boxes=[2,1,0,0,0];G.s.p.cans=[1,1,0,0,0,0];0"); await t.step(.2)
        async def key(k,js,ok,pre='0'): # one press: what it changes
            a=await t.ev(f'(()=>{{{pre};return {js}}})()'); await K.press(k); await t.step(.1); b=await t.ev(js); check(ok(a,b),f'key {k}: {js} was {a} and is {b}'); did.add(k)
        async def opens(k,sel,shut='Escape'): # a key that opens a window, and one that closes it
            await K.press(k); did.add(k); check(await t.wait(f"document.querySelector('.veil:not(.bye) {sel}')"),f'key {k} does not open {sel}')
            if shut: await K.press(shut); check(await t.wait("!document.querySelector('.veil')"),f'{shut} does not close {sel}')
        up=lambda a,b:b>a; more=lambda a,b:b and not a
        # the list in the game is the list that gets tested
        await opens('k','.keyl',''); rows=json.loads(await t.ev("JSON.stringify([...document.querySelectorAll('.keyl>div')].map(d=>[d.lastChild.textContent,[...d.querySelectorAll('kbd')].map(e=>e.textContent)]))")); await K.press('Enter'); did.add('Enter'); check(await t.wait("!document.querySelector('.veil')"),'Enter does not close the list of keys')
        await key('Space','G.s.p.st.tap',lambda a,b:b==a+1); a=await t.ev('G.s.p.st.tap'); await K.down('Space'); await t.step(1.6); await K.up('Space'); b=await t.ev('G.s.p.st.tap'); await t.step(1); check(b>a+4,f'Space held for 1.6 seconds taps {b-a} times'); check(await t.ev('G.s.p.st.tap')==b,'Space is up again and the chip still gets tapped')
        await key('r','!!G.running',lambda a,b:not b,'G.play.chg=.5'); await key('r','!!G.running',more,'G.play.chg=1'); await key('r','G.running.sp',lambda a,b:b==3.2 and a!=b); check(await t.until('!G.running',30),'a Run does not end')
        await key('Space','!!G.running',more,'G.play.chg=1'); await key('Escape','G.running.sp',lambda a,b:b==3.2 and a!=b); await t.until('!G.running',30)
        await key('t','G.core.turbo>0',more,'G.core.charge=1;G.core.turbo=0'); await key('c','G.core.flushCd>0',more,'G.core.flushCd=0')
        await key('a','G.s.gov',lambda a,b:a and not b,'G.s.gov=true;G.s.target=60'); await key('ArrowRight','G.s.lever',up,'G.s.lever=.5'); await key('ArrowLeft','-G.s.lever',up); await key('a','G.s.gov',more); await key('ArrowRight','G.s.target',lambda a,b:b==a+1); await key('ArrowLeft','G.s.target',lambda a,b:b==a-1)
        for i,n in enumerate(['parts','apps','board','kern','quan','more'],1): await key(str(i),'G.ui.tab',lambda a,b:b==n); await key(str(i),'G.ui.tab',lambda a,b:a==n and b is None)
        for k,q in (('1','hw'),('2','prog')): # held for a moment they buy everything
            a=await t.ev(f'(()=>{{G.s.data=G.s.data.mul(1e90);return JSON.stringify(G.s.{q})}})()'); await K.down(k); check(await t.wait(f'JSON.stringify(G.s.{q})!=={json.dumps(a)}'),f'key {k} held buys nothing'); await K.up(k); check(await t.ev('G.ui.tab')is None,f'key {k} held also opens the drawer')
        await key('1','G.ui.tab',more); S="document.querySelector('#sheet .bd').scrollTop"; await K.press('ArrowDown'); check(await t.wait(S+'>100'),'ArrowDown does not scroll the drawer'); await K.press('ArrowUp'); check(await t.wait(S+'<5'),'ArrowUp does not scroll the drawer back'); await key('Escape','G.ui.tab',lambda a,b:a and b is None)
        await t.ev("G.ui.open('board','bios');0"); await key('ArrowDown','-G.ui.tree.y',up); await key('ArrowUp','G.ui.tree.y',up); await key('+','G.ui.tree.z',up); await key('-','-G.ui.tree.z',up); await key('Escape','G.ui.tab',lambda a,b:b is None)
        await opens('p','.phone'); await opens('o','.cup'); await opens('k','.keyl','k'); await opens('p','.phone','p'); await opens('o','.cup','o'); await key('q','G.core.coh<1',more,'G.core.coh=1')
        await t.ev("G.coach.show({id:'x',text:'x',btn:'Got it'});0"); await t.step(.6); await K.press('Enter'); await t.step(.6); check(await t.ev('G.coach.cur===null'),'Enter does not answer a note')
        await key('h','G.room.on',more); check(await t.until("G.room.st==='here'"),'H does not reach the Room'); await K.press('Escape'); check(await t.until('!G.room.on&&!G.top'),'Esc does not leave the Room')
        await key('m','G.snd',more,'G.sound(false)'); await key('m','G.snd',lambda a,b:a and not b)
        await K.press('f'); did.add('f'); check(await t.wait('document.fullscreenElement'),'key f does not fill the screen'); await K.press('f'); check(await t.wait('!document.fullscreenElement&&G.view.W===1366&&G.view.H===633'),'key f does not leave full screen')
        # Tab walks over the buttons, Enter presses the one it is on
        S2='JSON.stringify([G.snd,G.s.set.calm])'; await t.ev("G.ui.open('more','set');0"); await t.step(.2); a=await t.ev(S2)
        for _ in range(60):
            await K.press('Tab')
            if await t.ev("document.activeElement.classList.contains('sw')"): break
        await K.press('Enter'); did.add('Tab'); check(await t.ev(S2)!=a,'Tab and Enter do not press a switch'); await t.ev('G.ui.close();0'); await t.step(.3)
        # a window that comes up while Space is tapping the chip stays until the player has stopped. And no key but Esc answers the ending
        OPEN="!!document.querySelector('.veil:not(.bye)')"; await K.press('Space'); await t.ev("G.layer.modal({body:'x',buttons:[['Fine',null,'go']]});0"); await K.press('Space'); await t.g.wait_for_timeout(60); check(await t.ev(OPEN),'Space closes a window nobody has read'); await t.g.wait_for_timeout(1000); await K.press('Space'); check(await t.wait('!'+OPEN),'Space does not close a window after a pause')
        await t.ev("G.sure('x','x','x').then(v=>window.said=v);0"); await K.press('2'); await t.g.wait_for_timeout(60); check(await t.ev(OPEN+'&&window.said===undefined'),'a number says yes to a red button'); await K.press('Escape'); check(await t.wait('window.said===false'),'Esc does not say no')
        await t.ev("void G.finale();0"); await t.step(.2); await t.ev('G.cine.fast=30;0'); check(await t.until("document.querySelector('.modal.end')",60),'the ending has no window')
        for k in ('Space','Enter','1','2','Escape'): await t.g.wait_for_timeout(1000 if k=='Space' else 60); await K.press(k)
        await t.g.wait_for_timeout(400); check(await t.ev(OPEN+'&&!G.dead'),'a key answers the ending'); await K.press('Tab'); await K.press('Enter'); check(await t.wait('!'+OPEN) and not await t.ev('G.dead'),'Tab and Enter do not wake the PC up again'); await t.go(LATE)
        # numbers pick in a window
        await t.ev("G.s.p.picks=1;0"); await t.step(.2); n=await t.ev('G.s.p.lid.length'); await opens('l','.sk',''); await K.press('2'); check(await t.wait(f"G.s.p.lid.length==={n+1}&&G.s.p.picks===0&&!document.querySelector('.veil')"),'a number does not pick a sticker')
        await t.ev("G.s.offers=G.core.dealBoards();G.ui.offers(i=>{window.took=i;G.s.offers=[]});0"); await t.g.wait_for_timeout(700); await K.press('3'); check(await t.wait('window.took===2'),'a number does not pick a board'); await t.wait("!document.querySelector('.veil')")
        await opens('o','.bxr',''); await K.press('1'); check(await t.wait("document.querySelector('.unbox .bx')"),'a number does not open a package')
        for _ in range(60): # Space cuts it open and puts it away
            if not await t.ev("G.play.boxN||document.querySelector('.veil:not(.bye)')?1:0"): break
            await K.press('Space'); await t.g.wait_for_timeout(120)
        check(await t.wait("G.play.boxN===0&&!document.querySelector('.veil')"),'Space does not unpack everything')
        # keys the game does not use belong to the browser, also while a window is open. Enter collects a finished job before it hangs up
        await t.ev("window.kept=[];window.addEventListener('keydown',e=>e.defaultPrevented&&kept.push(e.code));G.s.p.jobs=[];G.play.newJob&&G.play.newJob();0")
        if await t.ev('G.s.p.jobs.length>0'):
            await t.ev("(()=>{const j=G.s.p.jobs[0];j.ok=1;j.got=j.goal;return 0})()"); n=await t.ev('G.s.p.jobN'); await opens('p','.job.ok',''); await t.ev('kept.length=0;0'); await K.press('F9'); check(not await t.ev('kept.length'),'a key of the browser gets swallowed'); await K.press('Enter'); check(await t.wait(f'G.s.p.jobN==={n+1}'),'Enter does not collect a finished job'); await t.g.wait_for_timeout(600); await K.press('Escape'); await t.wait("!document.querySelector('.veil')")
        # a mouse that hammers the chip does not close a window it has not seen, and the upper edge of a button counts
        for i in range(8):
            if i==2: await t.ev("G.layer.modal({body:'x',buttons:[['Fine',null,'go']]});0")
            await t.M.click(20,300); await t.g.wait_for_timeout(120)
        check(await t.ev(OPEN),'fast clicks beside a window close it'); await t.g.wait_for_timeout(900); await t.M.click(20,300); check(await t.wait('!'+OPEN),'a click beside a window does not close it')
        x,y,z=await t.ev("(()=>{const r=document.querySelector('nav [data-tab=parts]').getBoundingClientRect();return [r.x+r.width/2,r.y,r.height]})()"); await t.wait("!document.querySelector('.veil')")
        for q in (1,z-1):
            await t.ev('G.ui.close();0'); await t.M.move(x,y+q); await t.g.wait_for_timeout(150); await t.M.down(); await t.M.move(x+1,y+q); await t.g.wait_for_timeout(60); await t.M.up(); check(await t.ev('G.ui.tab')=='parts',f'a button does not take a click {q:.0f} px below its upper edge')
        await t.ev('G.ui.close();0')
        # marking text may end beside the window, and marked text cannot be dragged out of it
        await t.ev("G.ui.io();0"); await t.g.wait_for_timeout(900); x,y,z=await t.ev("(()=>{const r=document.querySelector('.veil textarea').getBoundingClientRect(),m=document.querySelector('.veil .modal').getBoundingClientRect();return [r.x+30,r.y+20,m.x-60]})()")
        await t.M.move(x,y); await t.M.down(); await t.M.move(z,y,steps=5); await t.M.up(); await t.g.wait_for_timeout(100); check(await t.ev("document.querySelectorAll('.veil:not(.bye)').length===1&&!!document.querySelector('.veil textarea')"),'marking text closes the window or opens another one'); await t.g.wait_for_timeout(900); await t.M.click(z,y); check(await t.wait("!document.querySelector('.veil')"),'a click beside the save text does not close it')
        # page keys scroll the drawer, and a keyboard with other letters works by the place of its keys
        await t.ev("G.ui.sub.more='set';G.ui.open('more');0"); await t.step(.4); await K.press('PageDown'); check(await t.wait("document.querySelector('#sheet .bd').scrollTop>40"),'Page Down does not scroll the drawer'); await K.press('PageUp'); await t.ev('G.ui.close();0')
        KEY=lambda key,c: t.ev(f"for(const k of ['keydown','keyup'])window.dispatchEvent(new KeyboardEvent(k,{{key:'{key}',code:'{c}',bubbles:true,cancelable:true}}));0")
        await KEY('з','KeyP'); check(await t.wait("document.querySelector('.veil .phone')"),'a Russian keyboard does not open the phone'); await KEY('з','KeyP'); check(await t.wait("!document.querySelector('.veil:not(.bye)')"),'a Russian keyboard does not close the phone'); await KEY('p','KeyR'); check(await t.wait("document.querySelector('.veil .phone')"),'P in another place does not open the phone'); await K.press('Escape'); await t.wait("!document.querySelector('.veil')")
        # the map of the BIOS lets go of the mouse, also when that happens outside of it
        await t.ev("G.ui.sub.board='bios';G.ui.open('board');0"); await t.step(.6); await t.g.wait_for_timeout(500); x,y,z=await t.ev("(()=>{const r=document.querySelector('.tview').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.left]})()"); MAP="[Math.round(G.ui.tree.x),Math.round(G.ui.tree.y)].join()"
        a=await t.ev(MAP); await t.M.move(x,y); await t.M.down(); await t.M.move(x-50,y+20,steps=4); b=await t.ev(MAP); check(a!=b,'the mouse does not drag the map of the BIOS'); await t.M.move(z-90,y,steps=4); await t.M.up(); a=await t.ev(MAP); await t.M.move(x,y+40,steps=4); check(await t.ev(MAP)==a,'the map of the BIOS sticks to the mouse'); await t.ev('G.ui.close();0')
        # no key may reach the PC while a window is open
        LOOK="JSON.stringify([G.s.p.st.tap,G.core.turbo>0,G.core.flushCd>0,G.s.gov,G.s.target,G.s.lever,G.ui.tab,!!G.running,G.core.coh,document.querySelectorAll('.veil').length])"
        await t.ev("G.play.chg=1;G.core.charge=1;G.core.turbo=0;G.core.flushCd=0;G.core.coh=1;0"); await opens('p','.phone',''); a=await t.ev(LOOK)
        for k in ['Space','r','t','c','ArrowLeft','ArrowRight','a','1','2','3','4','5','6','o','l','q','k','+','-']:
            await K.press(k); b=await t.ev(LOOK); check(a==b,f'key {k} goes through the phone to the PC: {a} {b}'); a=b
        await K.press('Escape'); await t.wait("!document.querySelector('.veil')")
        # Esc quits a game and skips a film
        await t.ev("G.arcade.start('frag');0"); await t.until("G.arcade.st==='play'"); await K.press('Escape'); check(await t.until('!G.arcade.on',3),'Esc does not quit a game')
        await t.ev("void G.doFormat();0"); check(await t.until("G.skipB.classList.contains('ok')",9),'the film of the second format has no Skip'); await key('Escape','G.cine.fast',lambda a,b:b==7); check(await t.until('!G.cine.on',60),'the film does not end')
        names={'Esc':'Escape','←':'ArrowLeft','→':'ArrowRight','↑':'ArrowUp','↓':'ArrowDown'}; did|={'ArrowDown','ArrowUp'}|set('7890yuge'); # deep.py presses the keys of the long game
        listed=[names.get(k,k if len(k)>1 else k.lower()) for _,q in rows for k in q if k!='...']; check(set(listed)<=did,f'in the list, but not tested: {set(listed)-did}'); print('keys'.ljust(8),len(rows),'lines in the list,',len(did),'keys work, errors',len(t.errs))
    # a Chromebook with a touch screen: the map of the BIOS stays where it is under a finger, and the texts talk about fingers
    async with P(True) as t:
        await t.go(LATE); await t.ev("G.ui.sub.board='bios';G.ui.open('board');0"); await t.step(.6); await t.g.wait_for_timeout(500)
        L=await t.ev("(()=>{const v=document.querySelector('.tview').getBoundingClientRect();return [...document.querySelectorAll('.tn')].map(e=>{const r=e.getBoundingClientRect();return [e._n.id,r.x+r.width/2,r.y+r.height/2]}).filter(q=>Math.abs(q[1]-v.x-v.width/2)>50&&q[1]>v.x+30&&q[1]<v.right-30&&q[2]>v.y+30&&q[2]<v.bottom-60).slice(0,3)})()"); check(len(L)==3,f'the map of the BIOS shows {len(L)} chips')
        a=await t.ev(MAP)
        for i,x,y in L:
            await t.g.touchscreen.tap(x,y); await t.g.wait_for_timeout(80); b=await t.ev(MAP); check(b==a,f'the map of the BIOS runs away from a finger: {a} {b}'); check(await t.ev("document.querySelector('.tn.sel')._n.id")==i,'a finger marks another chip than the one it is on')
        await t.g.wait_for_timeout(800)
        for _ in range(3): await t.K.press('Tab')
        check(await t.ev(MAP)!=a,'Tab does not bring a chip into view'); await t.g.touchscreen.tap(700,20); check(await t.ev("G.by")=='touch','a finger does not count as one')

# ---------- games
# Players inside the page know the rules. What they decide is done with the real keyboard or the real mouse
SEE="""Object.assign(window,{A:G.arcade,
 big:()=>{const d=A.d;let b=[0];for(let c=0;c<d.n;c++)for(let r=0;r<d.rows;r++){const n=A.group(c,r).length;if(n>b[0])b=[n,c,r]}return b},
 way:()=>{const s=A.s,[x,y]=s.b[0],[u,v]=s.d,f=s.food[0],dx=f[0]-x,dy=f[1]-y;let d=dx?[Math.sign(dx),0]:[0,Math.sign(dy)];if(d[0]===-u&&d[1]===-v)d=u?[0,dy<0?-1:1]:[dx<0?-1:1,0];return d},
 bite:()=>{const [u,v]=A.s.d;return [[v,-u],[-u,-v],[-v,u]]},
 card:()=>A.N.shelf.findIndex(o=>o&&o.k==='card'&&A.N.price(o)<=A.N.cash)});0"""
async def games():
    async with P() as t:
        K,M=t.K,t.M; await t.go(SET); await t.ev(SEE); await t.ev('G.s.p.arc.hi.shift=4;0') # enough for a second kit in Night Shift
        J=lambda js: t.g.evaluate(js); ARROW={(-1,0):'ArrowLeft',(1,0):'ArrowRight',(0,-1):'ArrowUp',(0,1):'ArrowDown'}
        async def at(x,y): return await J(f"(()=>{{const R=G.view.R,k=R.w/440;return [R.x+({x})*k,R.y+({y})*k]}})()")
        async def point(x,y): await M.move(*await at(x,y))
        async def click(x=220,y=400): await point(x,y); await M.down(); await M.up()
        # Esc while a game is still loading: the monitor goes back and the race engine is quiet
        await J("G.sfx.engine=(f=>(...a)=>{window.rpm=a[0];return f.apply(G.sfx,a)})(G.sfx.engine);0")
        for id in ('drag','shift','bug','beat','forum'):
            for sec in (.03,.45): await J(f"G.arcade.start('{id}');0"); await t.step(sec); await K.press('Escape'); await t.step(1.2); check(await J("!A.on&&G.view.u.full===0&&!window.rpm&&!/\\b(arc|cine)\\b/.test(document.body.className)"),f'{id}: Esc after {sec} s leaves something behind')
        # Night Shift with the keyboard alone: another slot, a tool on the second card, a card one slot further
        await J("G.arcade.start('shift');0"); await t.until("A.st==='play'",3); await K.press('Space'); await J("A.N.cash=99;A.N.shelf[3]={k:'tool',id:'driver'};0"); n=await J('A.N.open.length'); await K.press('6'); await K.press('Enter'); check(await J('A.N.open.length')==n+1,'shift: 6 and Enter do not open a slot')
        i=await J('Object.keys(A.N.cards)[1]'); a=await J(f'A.N.cards[{i}].lv'); await K.press('4'); await K.press('Enter'); await K.press('ArrowRight'); await K.press('Enter'); check(await J(f'A.N.cards[{i}].lv')==a+1,'shift: the arrows and Enter do not use a tool'); a=await J('Object.keys(A.N.cards).join()'); await K.press('Shift+ArrowDown'); check(await J('Object.keys(A.N.cards).join()')!=a,'shift: Shift and an arrow do not move a card'); await K.press('Escape'); await t.until('!A.on',3); await J('G.s.p.arc.night=null;0')
        # another window has the focus, or the list of keys is open: the game waits. And whoever hammers a key does not start the next round with it
        await J("G.arcade.start('drag');0"); await t.until("A.st==='play'&&A.r.ph==='race'",9); await J("window.dispatchEvent(new Event('blur'));0"); a=await J('A.r.pos'); await t.step(1); check(await J('A.r.pos')==a,'without the focus the race goes on'); await J("window.dispatchEvent(new Event('focus'));0"); check(await t.wait('A.wait===0'),'with the focus the race does not go on'); await t.step(.2); check(await J('A.r.pos')>a,'the race stands still')
        await K.press('k'); check(await t.wait("document.querySelector('.modal.how')&&A.wait"),'K does not show the keys of the game'); await K.press('k'); check(await t.wait("!document.querySelector('.veil')&&!A.wait"),'K does not close them again')
        await J("G.layer.modal({body:'x',buttons:[['Fine',null,'go']]});0"); await t.step(.1); a=await J('A.r.pos'); await t.step(1); check(await J('A.r.pos')==a,'the race goes on under a window'); await t.g.wait_for_timeout(500); await K.press('Enter'); check(await t.wait("!document.querySelector('.veil')"),'Enter does not close a window over a race'); await t.step(.3); check(await J('A.r.pos')>a,'the race stands still after the window')
        await J("A.score=0;A.over={t:'x',by:'x',big:'x',sub:'a: b'};A.end();0")
        for _ in range(10): await K.press('Space'); await t.step(.2)
        check(await J("A.st==='end'"),'hammering Space starts the next race'); await t.step(.8); await K.press('Space'); check(await J("A.st==='play'"),'Space after a pause does not start the next race'); await K.press('Escape'); await t.until('!A.on',3)
        for by in ('keys','mouse'):
            key=by=='keys'
            async def go(): await (K.press('Space') if key else click()) # start, launch, shift, next round
            async def bug():
                if key: await K.down('ArrowLeft'); await t.step(.6); await K.up('ArrowLeft'); a=await J('A.b.x'); await K.down('ArrowRight'); await t.step(.3); await K.up('ArrowRight'); check(a<100 and await J('A.b.x')>a+50,'bug: the arrows do not move the cursor')
                else:
                    for x in (120,310): await point(x,500); check(abs(await J('A.b.x')-x)<2,f'bug: the mouse is at {x} and the cursor at {await J("A.b.x")}')
                for _ in range(3): # the first bug it hits can need two
                    await go(); await t.step(.1); await t.until('A.score>0||A.b.balls.every(b=>b.on)',9)
                    if await J('A.score>0'): break
                check(await J('A.score>0'),f'bug, {by}: no bug broke'); await (K.down('ArrowLeft') if key else point(0,500)) # out of the way, so that the lives go quickly
                for _ in range(12):
                    if await t.until("A.st==='end'||A.b.balls.every(b=>b.on)",40) and await J("A.st==='end'"): break
                    await (go() if key else click(0,500))
                if key: await K.up('ArrowLeft')
            async def frag():
                await t.until('A.d.g.every(a=>a.every(e=>e.o>=0))'); n,c,r=await J('big()')
                if key:
                    for _ in range(30):
                        x,y=await J('A.d.cur||[A.d.n>>1,A.d.rows>>1]')
                        if (x,y)==(c,r) and await J('!!A.d.cur'): break
                        await K.press('ArrowLeft' if x>c else 'ArrowRight' if x<c else 'ArrowUp' if y>r or (y==r and r) else 'ArrowDown')
                    await K.press('Space')
                else: await click(*await J(f'[A.d.x0+({c}+.5)*A.d.z,A.d.y0+({r}+.5)*A.d.z]'))
                check(await J('A.score')>=n*n*4,f'frag, {by}: a group of {n} paid {await J("A.score")}'); await t.until("A.st==='end'",70)
            async def cable():
                async def turn(d):
                    if key: await K.press(ARROW[tuple(d)])
                    else: x,y=await at(220,400); await M.move(x,y); await M.down(); await M.move(x+d[0]*40,y+d[1]*40,steps=3); await M.up()
                for _ in range(80):
                    d=await J('way()')
                    if d!=await J('A.s.d'): await turn(d)
                    if await t.until(f"A.score>0||A.st==='end'||A.s.b[0].join()!=='{','.join(map(str,await J('A.s.b[0]')))}'") and await J('A.score>0'): break
                for d in await J('bite()'): await turn(d)
                await t.until("A.st==='end'",5)
            async def drag():
                await t.until("A.r.ph==='race'",5)
                for k in range(8): await t.until(f'A.r.pos>={4+4*k}-.03'); await go()
                check(await J('A.r.res.join()')=='3,3,3,3,3,3,3,3',f'drag, {by}: perfect shifts count as {await J("A.r.res.join()")}')
                for _ in range(90):
                    if await J("A.r.me.end||A.st!=='play'"): break
                    await go(); await t.step(.07)
                await t.until("A.st==='end'",9)
            async def phish():
                for _ in range(4):
                    await point(220,400); await (K.down('Space') if key else M.down()); await t.until('A.w.d>8'); a=await J('A.w.tx')
                    if key: await K.down('ArrowRight'); await t.step(.2); await K.up('ArrowRight')
                    else: await point(300,400)
                    check(await J('A.w.tx')>a+50,f'phish, {by}: the hook does not steer'); await (K.up('Space') if key else M.up()); await t.until("A.w.ph==='reel'",40)
                    for _ in range(150):
                        await t.until('G.beat.phase()>.5'); await t.until('G.beat.phase()<.5')
                        if await J("A.w.ph!=='reel'"): break
                        if await J('A.w.thr<=0'): await go()
                    if await J("A.w.ph==='card'"): break
                    await t.until("A.w.ph==='wait'",5)
            async def shift():
                sheet=lambda js: J(f'(()=>{{const q={js};return [A.gx(q[0]+q[2]/2),A.gy(q[1]+q[3]/2)]}})()')
                for _ in range(8): # a bad night can end before the first customer is happy
                    await (K.press('2') if key else click(*await sheet('A.kitAt(1)'))); check(await J("A.N.kit==='ice'"),f'shift, {by}: picking a kit does not work'); await (K.press('Space') if key else click(*await sheet('A.btn2(1)'))); check(await J("A.N.ph==='shop'"),f'shift, {by}: the night does not start')
                    i=await J('card()'); a=await J('A.N.cash')
                    if i>=0:
                        if key: await K.press(str(i+1)); await K.press('Enter')
                        else: await click(*await sheet(f'A.shelfAt({i})')); await click(*await sheet('[302,116,126,54]'))
                        check(await J('A.N.cash')<a,f'shift, {by}: buying a card does not work')
                    while await J("A.st==='play'"):
                        ph=await J("A.w.pay?'pay':A.w.run?'run':A.N.ph")
                        if ph=='run': await go(); await t.until('!A.w.run',30)
                        elif ph=='job': m=2 if await J('A.N.n>0') else 0; await (K.press(str(m+1)) if key else click(*await sheet(f'A.btn({m},3)'))); check(await J("!!A.w.run"),f'shift, {by}: the Run does not start') # careful first, then red until something burns
                        else: await t.step(.7); await (K.press('Space') if key else click(*await sheet('A.btn2(1)')))
                    if await J('A.score>0'): break
                    await t.step(1); await go()
            for id,play in (('bug',bug),('frag',frag),('cable',cable),('drag',drag),('phish',phish),('shift',shift)):
                await J("G.ui.open('apps','arc');0"); await t.g.click('#play_'+id); check(await t.until("A.st==='play'",3),f'{id}: Play does not start it'); await play(); end=await J("A.w&&A.w.ph==='card'&&A.G.id==='phish'?'card':A.st"); sc=await J('A.score'); hi=await J(f"G.s.p.arc.hi.{id}||0")
                check(end==('card' if id=='phish' else 'end'),f'{id}, {by}: the round does not end, it is {end}'); check(sc>0 and hi>=int(sc),f'{id}, {by}: score {sc}, best {hi}')
                await t.step(1); await go(); check(await J("A.st==='play'&&(A.G.id==='phish'?A.w.ph==='wait':A.G.id==='shift'?A.N.n===0:A.G.id==='drag'?A.r.ph==='hi':A.score===0)"),f'{id}, {by}: no second round'); await t.step(.3)
                await (K.press('Escape') if key else t.g.click('#arcq')); check(await t.until('!A.on',3),f'{id}, {by}: it does not quit'); check(await J("G.ui.tab==='apps'&&G.ui.sub.apps==='arc'&&!!document.querySelector('#play_bug')&&!/\\b(arc|cine)\\b/.test(document.body.className)"),f'{id}, {by}: the drawer does not come back'); print(id.ljust(8),by.ljust(6),'score',round(sc,1),flush=True)

# ---------- sizes
SIZES=[(1366,633,3),(1366,768,3),(1536,730,3),(1920,950,3),(1093,506,3),(911,422,2),(683,633,2)] # and how many columns fit
STILL="*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition-duration:0s!important;transition-delay:0s!important}"
EYE="""Object.assign(window,{
 tell:e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+[...e.classList].map(c=>'.'+c).join('')+' "'+e.textContent.trim().slice(0,22)+'"', box:e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]},
 seen:e=>{for(let q=e;q&&q!==document;q=q.parentNode){const c=getComputedStyle(q);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.05)return false}const r=e.getBoundingClientRect();return r.width>0&&r.height>0},
 // everything a player can see: is it inside the window, and is it cut off by something that does not scroll? A line of text is taller than its letters.
 // The map, stickers, a closed disc tray and a label that waits for its event may hang over
 out:()=>{const W=innerWidth,H=innerHeight,L=[],T=1.6,say=(e,w,q)=>L.push(w+' '+tell(e)+' at '+q.map(Math.round));
  const walk=(e,cut,sx,sy)=>{const c=getComputedStyle(e);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.05||e.matches('.tmap,.stk,.lid>.on,.tray:not(.out)>*,#ev:not(.on)'))return;const b=e.getBoundingClientRect(),R=[],own=/^(CANVAS|BUTTON|IMG)$/.test(e.tagName)||c.backgroundImage!=='none'||c.backgroundColor!=='rgba(0, 0, 0, 0)';if(own&&b.width&&b.height)R.push(box(e));
   for(const n of e.childNodes)if(n.nodeType===3&&n.textContent.trim()){const g=document.createRange();g.selectNodeContents(n);for(const q of g.getClientRects())R.push([q.left,q.top+q.height*.15,q.right,q.bottom-q.height*.15])}
   for(const q of R){const x0=Math.max(q[0],cut[0]),y0=Math.max(q[1],cut[1]),x1=Math.min(q[2],cut[2]),y1=Math.min(q[3],cut[3]);if(x1<=x0||y1<=y0){if(!e.closest('.cfr')&&(x1<=x0?!sx:!sy))say(e,'gone:',q);continue}if(x0<-T||y0<-T||x1>W+T||y1>H+T)say(e,'out of the window:',q);else if(!sx&&(q[0]<cut[0]-T||q[2]>cut[2]+T)||!sy&&(q[1]<cut[1]-T||q[3]>cut[3]+T))say(e,'cut off:',q)}
   if(c.overflowX!=='visible'){cut=[Math.max(cut[0],b.left),Math.max(cut[1],b.top),Math.min(cut[2],b.right),Math.min(cut[3],b.bottom)];if(/auto|scroll/.test(c.overflowX)&&c.overflowY==='hidden')sx=1;if(/auto|scroll/.test(c.overflowY))sy=1}for(const q of e.children)walk(q,cut,sx,sy)};
  walk(document.body,[-1e5,-1e5,1e5,1e5],0,0);return L},
 // parts that must leave each other alone
 hit:(B,ok)=>{const L=[],K=Object.keys(B);K.forEach((a,i)=>K.slice(i+1).forEach(b=>{const p=B[a],q=B[b],w=Math.min(p[2],q[2])-Math.max(p[0],q[0]),h=Math.min(p[3],q[3])-Math.max(p[1],q[1]);if(w>3&&h>3&&!(ok&&ok.test(a+'/'+b)))L.push(a+' over '+b+' by '+Math.round(w)+'x'+Math.round(h))}));return L},
 // the bar with the drawers lies on the foot of its drawer and the round buttons float over the PC, that is how it is meant
 over:()=>{const w=G.world,m=w.mon,B={monitor:[m.x,m.y,m.x+m.w,m.y+m.h]};if(!G.ui.over)B.PC=[w.x0,w.y0,w.x1,w.y1];for(const e of document.querySelectorAll('#case,nav,#acts>*,#sheet'))if(seen(e))B[tell(e)]=box(e);return hit(B,/#sheet.*nav|^PC.button/)},
 // the main screen, then every page of every drawer, scrolled to its end
 tour:async()=>{const L=[];let n=0;for(const k of ['','parts','apps','board','kern','quan','more']){if(k&&!G.ui.has(k))continue;k?G.ui.open(k):G.ui.close();const m=document.querySelectorAll('#subs button').length;for(let i=0;i<Math.max(1,k?m:1);i++){const b=k&&document.querySelectorAll('#subs button')[i];if(b){const r=b.getBoundingClientRect();for(const e of ['pointerdown','pointerup'])b.dispatchEvent(new PointerEvent(e,{bubbles:true,pointerId:9,isPrimary:true,clientX:r.x+9,clientY:r.y+9}))}await until(()=>0,.1);n++;const P=[...out(),...over()],d=k&&document.querySelector('#sheet .bd');
  if(d){if(d.scrollWidth>d.clientWidth+1)P.push('it scrolls sideways');d.scrollTop=1e6;const e=[...d.children].filter(seen).pop();if(e&&box(e)[3]>box(document.querySelector('nav'))[1]+2)P.push('its end stays under the bar: '+tell(e));d.scrollTop=0}for(const q of P)L.push((k||'main screen')+(b?' '+b.textContent:'')+': '+q)}}return [n,L]},
 // an event with a long text while the mood is at its best and four drinks work
 party:async()=>{const L=[];for(const id of ['van','disco','storm']){if(G.play.ev)G.play.endEvent();G.layer.hush();G.play.startEvent(id);G.core.flow=99;Object.assign(G.play.can,{cola:60,mint:60,grape:60,lemon:60});await until(()=>0,.2);const B={};for(const q of ['#ev','#flow','#cans'])B[q]=box(document.querySelector(q));L.push(...[...hit(B,/^#flow/),...out()].map(q=>id+': '+q))}G.play.endEvent();for(const k in G.play.can)G.play.can[k]=0;G.core.flow=0;G.layer.hush();return L},
 // windows: every button can be brought into sight and pressed
 wins:()=>{const L=[],s=G.s;for(const [n,f] of Object.entries({keys:()=>G.keys.help(),files:()=>G.web.files(),text:()=>G.ui.io(),phone:()=>G.ui.phone.open('jobs'),van:()=>G.ui.phone.open('van'),drinks:()=>G.ui.box.panel(),stickers:()=>{s.p.picks=1;G.ui.box.pick()},boards:()=>{s.offers=G.core.dealBoards();G.ui.offers(()=>{})}})){f();const v=[...document.querySelectorAll('.veil')].pop();if(!v){L.push(n+' does not open');continue}for(const q of out())L.push(n+': '+q);for(const b of v.querySelectorAll('button'))if(seen(b)){b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect(),e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);if(!e||!b.contains(e))L.push(n+': nobody can press '+tell(b))}v.remove()}s.offers=[];s.p.picks=0;G.layer.hush();return L},
 // where everything is, without what moves by itself or has another width with every number
 snap:()=>{const o={};[...document.querySelectorAll('div,button,canvas')].filter(e=>!e.closest('#toasts,.now')).forEach((e,i)=>{if(seen(e))o[i+' '+tell(e).split(' ')[0]+' in '+(e.parentNode===document.body?'body':tell(e.parentNode).split(' ')[0])]=box(e).map(Math.round).join()});const w=G.world;o.world=[w.W,w.H,w.x0,w.y0,w.x1,w.y1,w.L,w.DW,w.D,w.col].join();o.mon=JSON.stringify([w.mon,G.view.R]);o.css=document.documentElement.style.cssText;o.cls=[...document.body.classList].sort().join();return o}});0"""
async def sizes():
    async with P() as t:
        await t.g.add_style_tag(content=STILL); await t.ev(EYE); n=0
        async def size(w,h,step=.3):
            await t.g.set_viewport_size({'width':w,'height':h}); check(await t.wait(f'G.view.W==={w}&&G.view.H==={h}',20000),f'{w}x{h}: the picture does not follow the window')
            if step: await t.step(step)
            await t.draw()
        for part,js in (('mid',SET),('late',LATE)):
            await t.go(js); await t.ev("G.s.p.boxes=[2,1,0,1,0];G.s.p.cans=[1,2,1,1,1,1];0")
            for w,h,col in SIZES:
                bad=len(FAILED); await t.ev('G.ui.close();G.s.p.picks=1;0'); await size(w,h); at=f'{part} {w}x{h}'; a=await t.ev("[G.world.col,G.at(),G.world.x0,G.world.x1,G.world.y0,G.world.y1]"); check(a[0]==col,f'{at}: {a[0]} columns instead of {col}'); x,y,r=a[1]; check(a[2]<=x-r and x+r<=a[3] and a[4]<=y-r and y+r<=a[5],f'{at}: the chip at {x:.0f},{y:.0f} is not inside {a[2:]}')
                k,L=await t.ev('tour()'); n+=k; check(not L,f'{at}: {len(L)} problems. '+'; '.join(L[:6]))
                if part=='late': await t.ev('G.ui.close();0'); L=await t.ev('party()'); check(not L,f'{at}, event, mood and drinks: '+'; '.join(L[:6])); L=await t.ev('wins()'); check(not L,f'{at}, windows: '+'; '.join(L[:6]))
                print(at.ljust(14),'ok' if len(FAILED)==bad else 'see above',flush=True)
        # as narrow as a phone it is the page of the phone, and back again nothing has moved
        for k in ('','parts','more'):
            await t.ev(f"'{k}'?G.ui.open('{k}'):G.ui.close();0"); await size(1366,633,1.5); a=await t.ev('snap()'); at=await t.ev('G.at()'); await size(390,844,0); check(not await t.ev("/wide|three|short/.test(document.body.className)||!!G.world.L"),'390x844 is not the page of the phone: '+await t.ev('document.body.className')); await size(1366,633,0); b=await t.ev('snap()'); D=[f'{q} was {a.get(q)} and is {b.get(q)}' for q in {**a,**b} if a.get(q)!=b.get(q)]; check(not D,f'{k or "main screen"}: after a visit to the size of a phone {len(D)} things are somewhere else: '+'; '.join(D[:5])); await t.step(1.5); await t.draw(); q=await t.ev('G.at()'); check(math.dist(q,at)<12,f'{k or "main screen"}: the chip was at {at} and is at {q}')
        # pop-ups make room for the drawer
        await t.ev("G.ui.close();(()=>{const R=Math.random;for(const q of [.999,.5,.01]){Math.random=()=>q;G.popup(3)}Math.random=R})();G.ui.open('parts');0"); await t.g.wait_for_timeout(400); a=await t.ev("[...document.querySelectorAll('.ad')].map(e=>e.getBoundingClientRect().right-G.world.x1)"); check(len(a)==3 and max(a)<0,f'pop-ups lie on the drawer: {a}'); await t.ev('G.closeAds();0')
        # a wide window only draws what moves. The picture has to be the same as without that
        await size(1366,633,1.5); await t.go(LATE); await t.ev('G.s.set.shake=0;0')
        await t.ev("""window.CUT=()=>{const V=G.view,gl=V.g.gl,w=V.w,c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true}),sc=gl.scissor;let n=0;gl.scissor=(...a)=>{n++;sc.apply(gl,a)};const take=on=>{V.ct=on?9:-1e9;V.crtT=9;const r=Math.random;Math.random=()=>.5;V.draw(0);Math.random=r;c.width=V.cv.width;c.height=V.cv.height;x.drawImage(V.cv,0,0);return x.getImageData(0,0,c.width,c.height).data},a=take(0),m=n,b=take(1);gl.scissor=sc;
          const s=V.scaler.s,q=V.mon;let d=0;for(const [X0,Y0,X1,Y1] of [[w.x0,0,w.x1,w.H],[q.x,q.y,q.x+q.w,q.y+q.h]])for(let j=Math.floor(Y0*s);j<Math.floor(Y1*s)&&j<c.height;j++)for(let i=Math.floor(X0*s);i<Math.floor(X1*s)&&i<c.width;i++){const k=(j*c.width+i)*4;if(Math.abs(a[k]-b[k])>3||Math.abs(a[k+1]-b[k+1])>3||Math.abs(a[k+2]-b[k+2])>3)d++}return [m,n,d]};0""")
        for k,js in (('closed','0'),('drawer',"G.ui.open('parts');0"),('disco',"G.ui.close();G.play.ev=null;G.play.startEvent('disco');0"),('dark',"G.play.ev=null;G.play.startEvent('dark');0"),('melting','G.play.ev=null;G.view.u.glitch=.8;G.view.u.melt=1;G.view.u.flame=1;0')):
            await t.ev(js); await t.step(0 if k=='melting' else 2); a,b,d=await t.ev('CUT()'); check(a==0 and b>0,f'{k}: the wide window draws everything all the time ({a}, {b})'); check(not d,f'{k}: {d} dots look different when only the moving part is drawn'); n+=1
        print('sizes'.ljust(8),n,'screens')

# ---------- save: nothing here steps the clock, the page runs like it does for a player
OLD=sorted(pathlib.Path(ROOT,'tests/saves').glob('*.json')); CODE=lambda text: 'CLOCK1.'+base64.b64encode(text.encode()).decode()
async def save():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=GL); keep=tempfile.TemporaryDirectory(); tmp=pathlib.Path(keep.name); errs=[]; U=FILE.as_uri()
        TOP="[...document.querySelectorAll('.veil:not(.bye)')].pop()"; HEAD=TOP+"?.querySelector('h2')?.textContent"; ASK=HEAD+"==='Load this save?'"; WARN=HEAD+"==='This page cannot save'"; TOAST=lambda s: f"document.querySelector('#toasts')?.textContent.includes({json.dumps(s)})"; taps=lambda g: g.evaluate('G.s.p.st.tap')
        async def new(init=''): c=await b.new_context(viewport={'width':1366,'height':633},accept_downloads=True); await c.add_init_script(init); return c
        async def tab(ctx,url,init=''):
            g=await ctx.new_page(); g.on('pageerror',lambda e:errs.append(str(e))); g.on('console',lambda m:errs.append(m.text) if m.type=='error' else None); g.on('dialog',lambda d:d.accept()); await g.add_init_script(init); await g.goto(url); return g
        async def wait(g,js,what,ms=9000):
            try:
                await g.wait_for_function(js,polling=40,timeout=ms)
                if TOP in js: await g.wait_for_timeout(400) # it drops in. Nobody presses faster than that
                return True
            except Exception: fail(what); return False
        up=lambda g,what,js='true': wait(g,f'window.G&&!G.dead&&!G.cine.on&&!!G.view.cpuAt&&{js}',what,40000)
        async def drop(g,text): # a file from the Files app, let go over the page
            await g.evaluate("t=>{const d=new DataTransfer();d.items.add(new File([t],'x.txt'));document.body.dispatchEvent(new DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer:d}))}",text)
        async def shut(g): await g.evaluate("document.querySelectorAll('.veil').forEach(e=>{e.close&&e.close();e.remove()});G.layer.hush();0")
        same=lambda o: f"JSON.stringify([G.s.cards,G.s.si.n,G.s.board.id])==={json.dumps(json.dumps([o['cards'],o['si']['n'],o['board']['id']],separators=(',',':')))}&&G.s.t>={int(o['t'])}"
        # a new game counts what the hands do, and still knows it after a reload. This one is drawn for real
        c=await new(); a=await tab(c,U); await up(a,'the game does not start'); check(await a.evaluate('G.isNew&&G.web.ok'),'a new browser does not get a new game'); x,y,_=await a.evaluate('G.at()')
        for _ in range(4): await a.keyboard.press('Space'); await a.mouse.click(x,y)
        await wait(a,'G.s.p.st.tap>=8','four times Space and four clicks are fewer than eight taps'); n=await taps(a); await a.reload(); await up(a,'the game does not come back'); check(await taps(a)==n,f'{n} taps before a reload, {await taps(a)} after it'); await b.close()
        # from here on it is about saves, one picture for every start is enough
        ONCE="{let q;Object.defineProperty(window,'G',{configurable:true,get:()=>q,set(g){q=g;const V=g.view,f=V.draw;V.draw=function(...a){V.draw=()=>{};return f.apply(V,a)}}})}"; b=await p.chromium.launch(args=GL+[NULL]); c=await new(ONCE); a=await tab(c,U); await up(a,'the game does not start')
        # the same file under another name has the same save, and only the newest tab plays. The other one is quiet and writes nothing
        shutil.copy(FILE,tmp/'Overclock (1).html'); await a.keyboard.press('Space'); await wait(a,"G.synth.ctx.state==='running'",'a key does not start the sound'); n=await taps(a); await a.evaluate('G.save();0')
        d=await tab(c,(tmp/'Overclock (1).html').as_uri()); await up(d,'the copy does not start'); check(await taps(d)==n,f'the copy has {await taps(d)} taps and not {n}'); await wait(a,'G.dead&&'+HEAD+"==='Open in another tab'&&G.synth.ctx.state==='suspended'",'the first tab does not stop')
        for k in ('Space','1','k'): await a.keyboard.press(k)
        q=await a.evaluate("new Promise(r=>setTimeout(()=>r([G.s.p.st.tap,G.ui.tab,document.querySelectorAll('.veil').length,G.synth.ctx.state]),200))"); check(q==[n,None,1,'suspended'],f'keys still play in the tab that stopped: taps, drawer, windows, sound are {q}')
        await a.evaluate('G.s.p.st.tap=9999;G.save();0'); await d.keyboard.press('Space'); await d.evaluate('G.save();0'); n=await taps(d); await a.click('.veil .btn.go >> nth=-1'); await up(a,'Play here instead does not start again'); check(await taps(a)==n,f'the tab that took over has {await taps(a)} taps and not {n}'); await wait(d,'G.dead','the second tab goes on')
        await d.keyboard.press('Enter'); q=await wait(d,'window.G&&!G.dead','Enter does not say yes to Play here instead',4000); await (a if q else d).close(); a=d if q else a; await up(a,'no tab goes on')
        # every save from the phone is one, as a file and as text. No is no, and yes loads it
        for i,f in enumerate(OLD):
            text=(f.read_text(),CODE(f.read_text())); await drop(a,text[i%2]); await wait(a,ASK,f'{f.name} is not a save'); await a.keyboard.press('Escape'); await wait(a,'!'+TOP,'Esc does not keep the old save'); await drop(a,text[1-i%2]); await wait(a,ASK,f'{f.name} is not a save'); await a.click('.veil .btn.go'); await up(a,f'{f.name} is not what the game goes on with',same(json.loads(text[0]))); await shut(a)
        # the way to a save file and back, with the buttons in Settings
        async def files(): await a.evaluate("G.ui.open('more','set');0"); await a.click('text="Save files"'); await wait(a,HEAD+"==='Save files'",'no window for save files')
        await files()
        async with a.expect_download() as dl: await a.click('text="Download a save file"')
        f=await dl.value; await f.save_as(tmp/'save.txt'); text=(tmp/'save.txt').read_text(); check(re.fullmatch(r'Overclock save \d{4}-\d\d-\d\d\.txt',f.suggested_filename) and text.startswith('CLOCK1.'),f'the download is {f.suggested_filename}: {text[:20]}'); o=json.loads(base64.b64decode(text[7:])); await a.evaluate('G.s.si.n+=5;G.save();0')
        async with a.expect_file_chooser() as fc: await a.click('text="Load a save file"')
        await (await fc.value).set_files(tmp/'save.txt'); await wait(a,ASK,'the save file does not load again'); await a.click('.veil .btn.go >> nth=-1'); await up(a,'the save file loads something else',same(o)); await shut(a)
        await files(); await a.click('text="Copy or paste as text"'); await a.wait_for_selector('textarea'); check((await a.input_value('textarea')).startswith('CLOCK1.'),'no text to copy'); f=OLD[-2].read_text(); await a.wait_for_timeout(400); await a.click('.veil .btn.red'); await wait(a,TOAST('That is the PC you are playing'),'loading the text that is already there does something'); await a.evaluate('G.layer.hush();0')
        MAIL='Hi me,\n\nmy PC:\n'+re.sub('(.{76})','\\1\n',CODE(f))+'\n\nSent from my phone' # what comes out of a mail
        n=await a.evaluate('JSON.stringify([G.s.cards,G.s.si.n,G.s.board.id])'); await a.fill('textarea',MAIL); await a.wait_for_timeout(400); await a.click('.veil .btn.red'); await wait(a,ASK,'a save inside a mail is not found'); await a.click('.veil .btn.go >> nth=-1'); await up(a,'a pasted save does not load',same(json.loads(f))); await shut(a)
        # it was the wrong one: the PC from before is still there
        await files(); await a.click('text="Back to the PC before"'); await wait(a,ASK,'no way back to the PC before'); await a.click('.veil .btn.go >> nth=-1'); await up(a,'the PC before does not come back','JSON.stringify([G.s.cards,G.s.si.n,G.s.board.id])==='+json.dumps(n)); await shut(a)
        # everything else is refused and changes nothing
        LOOK="JSON.stringify([G.s.si.n,G.s.cards,!!G.dead])"; was=await a.evaluate(LOOK)
        for bad in ('','hello','{}','{"st":1}','[1,2]','CLOCK1.','CLOCK1.abc',text[:len(text)//2],text.replace('CLOCK1.','VOID1.'),'\0\1\2\3','x'*4100000):
            await a.evaluate('G.layer.hush();0'); await drop(a,bad); await wait(a,"document.querySelector('.toast.bad')?.textContent.includes('not an Overclock save')",f'nobody says that {bad[:12]!r} is not a save'); check(not await a.evaluate('!!'+TOP) and await a.evaluate(LOOK)==was,f'{bad[:12]!r} got into the game')
        # a browser that stops saving in the middle of the game
        await a.evaluate("window.put=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw new Error('full')};G.s.p.st.tap=4321;G.save();0"); await wait(a,HEAD+"==='The browser is full'",'nobody says that saving stopped working'); check(await a.evaluate("JSON.parse(window.name.split('\\n')[0].replace('overclock:','')).p.st.tap")==4321,'the save that did not fit is lost')
        await a.evaluate('Storage.prototype.setItem=put;0'); await wait(a,TOAST('It saves again'),'nobody says that it saves again'); check(await a.evaluate("G.web.ok&&JSON.parse(localStorage.getItem('overclock')).p.st.tap")==4321,'it says it saves again and does not'); await shut(a)
        # the lid was closed for an hour, and the page never heard of it
        await a.evaluate("G.s.gov=true;G.save();window.D0=G.s.run.n!==undefined?JSON.stringify(G.s.run):'';window.now=Date.now;const o=3600e3;Date.now=()=>now.call(Date)+o;0"); await wait(a,HEAD+"==='It kept running'",'after an hour asleep nobody says what the PC did'); await a.evaluate('Date.now=now;0'); await shut(a)
        # a save from a newer version, with things this one has never heard of: the rest still plays
        o=json.loads(OLD[-2].read_text()); n=[k for k in o['cards']][:3]; o['board']['cards'][0]='zz'; o['cards']['zz']=3; o['virus']='zz'; o['arch']='zz'; o['board']['q']='zz'; o['p']['look']={k:'zz' for k in o['p']['look']}; o['p']['jobs']=[{'id':'zz','n':1}]; o['p']['lid']=[['zz',.5,.5,0]]; o['p']['msgs']=[{'w':'zz','t':'x'}]; o['offers']=[{'id':'zz'}]; o['p']['arc']['hook']=o['p']['arc']['cab']=o['p']['arc']['kit']='zz'
        await drop(a,json.dumps(o)); await wait(a,ASK,'a save from a newer version is refused'); await a.click('.veil .btn.go >> nth=-1'); await up(a,'a save from a newer version does not start',f"{json.dumps(n)}.every(k=>G.s.cards[k])&&G.s.virus===null"); await shut(a)
        q=await a.evaluate("(()=>{const E=[];for(const k of ['parts','apps','board','kern','more'])try{G.ui.has(k)&&G.ui.open(k);for(let i=0;i<9;i++)G.frame(1/30)}catch(e){E.push(k+' '+e.message)}G.ui.close();return E})()"); check(not q,f'a save from a newer version breaks: {q}'); await c.close()
        # Chrome now and then reloads a page from a file with an old copy of its storage. The save in the name of the window is newer then
        c=await new(); a=await tab(c,U); await up(a,'a new page does not start'); await a.keyboard.press('Space'); await a.evaluate('G.save();G.was=G.json();0'); n=await taps(a)
        for _ in range(3): await a.keyboard.press('Space')
        await a.evaluate("G.save();G.dead=true;localStorage.setItem('overclock',G.was);0"); await a.wait_for_timeout(300); await a.reload(); await up(a,'the page does not come back'); check(await taps(a)>n,f'an old copy of the storage wins: {await taps(a)} taps, it was {n} and three more'); await c.close()
        # a page that may keep nothing at all: it says so, and the window carries the save over a reload. The browser hands its name on before the page hears of the reload, so it has to be there all the time
        c=await new(ONCE); a=await tab(c,U,"Object.defineProperty(window,'localStorage',{get(){throw new DOMException('denied','SecurityError')}})"); await up(a,'without storage the game does not start'); await wait(a,WARN,'without storage nobody says so'); await a.click('text="Play on"'); await wait(a,'!'+TOP,'Play on does not close the window')
        for _ in range(3): await a.keyboard.press('Space')
        if not await wait(a,"window.name&&JSON.parse(window.name.split('\\n')[0].replace('overclock:','')).p.st.tap>=3",'without storage a reload loses more than the last three seconds',3000): await a.evaluate('G.save();0')
        n=await taps(a); await a.reload(); await up(a,'without storage the game does not come back'); check(await taps(a)==n>=3,f'without storage {n} taps are {await taps(a)} after a reload'); await wait(a,WARN,'after a reload nobody says that the page cannot save'); await c.close()
        # it does not start: the save is untouched, comes out as a file, and there are ways on
        BREAK="if(!location.hash){const f=CanvasRenderingContext2D.prototype.measureText;CanvasRenderingContext2D.prototype.measureText=()=>{throw new Error('broken on purpose')};void f}"; s=OLD[-2].read_text(); PUT=f"if(!location.hash){{localStorage.setItem('overclock',{json.dumps(s)})}}"
        c=await new(PUT+BREAK); a=await tab(c,U); await wait(a,"/It did not start.*Your save is untouched/s.test(document.body.innerText)",'no word when it does not start')
        async with a.expect_download() as dl: await a.click('text="Download my save"')
        f=await dl.value; await f.save_as(tmp/'raw.txt'); q=json.loads(base64.b64decode((tmp/'raw.txt').read_text()[7:])); check(q['cards']==json.loads(s)['cards'],'the start page gives out another save'); await a.wait_for_timeout(400); await a.click('text="Start over"'); check(await a.evaluate("!!localStorage.getItem('overclock')"),'Start over does not ask'); await a.evaluate("history.replaceState(null,'','#fixed');0"); await a.wait_for_timeout(400); await a.click('text="Really? Press again"'); await up(a,'Start over does not start','G.isNew'); await shut(a)
        await files(); await a.click('text="Back to the PC before"'); await wait(a,ASK,'Start over keeps nothing of the PC before'); await a.click('.veil .btn.go >> nth=-1'); await up(a,'the PC before does not come back',same(json.loads(s))); errs[:]=[x for x in errs if 'on purpose' not in x]; await c.close()
        # no WebGL 2: words instead of a black page
        check(not errs,f'{len(errs)} errors: {errs[:2]}'); print('save'.ljust(8),len(OLD),'saves from the phone, errors',len(errs)); c=await new(); a=await tab(c,U,"{const f=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...q){return t==='webgl2'?null:f.call(this,t,...q)}}"); await wait(a,"/No graphics.*Chromebook/s.test(document.body.innerText)",'no word about missing graphics'); await b.close()

async def main():
    part=ARG(1,'all'); parts=(save,keys,games,sizes)
    if part not in ['all']+[f.__name__ for f in parts]: sys.exit(f'no part called {part}. There are: '+' '.join(f.__name__ for f in parts))
    fresh()
    for f in parts:
        if part in ('all',f.__name__): a=tm.time(); await f(); print(f.__name__.ljust(8),f'{tm.time()-a:.0f} s',flush=True)
run(main)
