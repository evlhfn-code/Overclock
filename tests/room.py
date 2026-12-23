# The Room: the way in and out, the first light, the jobs of the day (paid once, saved at once), calls, windows on top, keys. python3 tests/room.py
from lib import *
S=lambda js: f"JSON.stringify({js})"
CLEAN="[G.room.st,G.room.on,G.top===null,/\\b(rm|cine|arc)\\b/.test(document.body.className),!!document.querySelector('#room,#rmui'),Object.prototype.hasOwnProperty.call(G.view,'frame'),G.world.quiet,G.cv.style.cursor]"
SAVED="(()=>{const s=JSON.parse(localStorage.getItem('overclock')||'{}');return s.p?[s.p.room,s.p.scrap,s.p.boxes]:null})()"
async def js(t,e): return json.loads(await t.ev(S(e)))
async def fingers(t,frames):  # frames of [[x,y],...]: real touches, as many as each frame has
    c=await t.c.new_cdp_session(t.g); P=lambda f:[{'x':x,'y':y,'id':i} for i,(x,y) in enumerate(f)]
    await c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':P(frames[0][:1])})
    if len(frames[0])>1: await c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':P(frames[0])})
    for f in frames[1:]: await t.g.wait_for_timeout(30); await c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':P(f)}); await t.step(.034)
    await c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]}); await t.g.wait_for_timeout(40)
async def inside(t):  # all the way in, with whatever was still arriving
    for i in range(12):
        await t.step(.6)
        if await t.ev("G.room.st==='here'"): return
    fail('never got into the Room: '+str(await js(t,CLEAN)))
async def out(t,why):
    await t.step(1.2); q=await js(t,CLEAN); check(q==['out',False,True,False,False,False,False,''],f'{why}: left behind {q}')
async def touch(t,id,dx=.5,dy=.5):  # go there and put a real finger on it
    r=await js(t,f"(()=>{{const R=G.room,q=R.by['{id}'];R.cx=Math.max(R.lo,Math.min(R.hi,R.mid(q)[0]));R.to=null;R.v=0;R.camera(0);const b=R.rect(q);return [b.left+b.width*{dx},b.top+b.height*{dy}]}})()")
    if t.touch: await t.g.touchscreen.tap(*r)
    else: await t.g.mouse.click(*r)
    await t.g.wait_for_timeout(50)
async def phone():
    async with T('clock',1,390,844) as t:
        await t.ev(SET); await t.ev(QUIET); await t.ev("G.s.st.best=1;0"); await t.step(1); await t.ev("G.room.enter();0"); check(await js(t,"[G.room.st,G.room.btn.classList.contains('on')]")==['out',False],'the Room is open before the second fight')
        await t.ev("G.s.st.best=2;G.room.since=0;0"); await t.step(2); check(await t.ev("G.room.btn.classList.contains('on')&&!(G.coach.cur&&G.coach.cur.id==='room')"),'no button after the second fight, or the note came in the first second')
        await t.ev("G.room.since=26;G.play.evIn=9999;0"); await t.step(2); check(await t.ev("!!G.coach.cur&&G.coach.cur.id==='room'"),'Dale never mentions the Room')
        # in, with a drawer open, and the drawer is still open afterwards
        await t.ev("G.ui.open('parts');0"); await t.step(.6); before=await js(t,"[G.ui.tab,G.view.scaler.want,G.view.scaler.s,G.ui.over]"); await t.ev("G.ui.close();0"); await t.step(.8); await t.g.wait_for_timeout(300)
        await t.tap('#roomb'); check(await t.ev("G.room.st==='in'&&!!G.top"),'a tap on the button does nothing'); m=await t.ev("G.s.ever.toString()"); await inside(t)
        check(await t.ev("G.s.ever.toString()")!=m,'the PC stands still while somebody is in the Room'); check(await t.ev("G.s.p.room.on")==0,'the light is on before anybody pulled the cord')
        await touch(t,'lamp',.45,.7); await t.step(.2); q=await js(t,SAVED); check(q and q[0]['on']>0,'the first light is not saved at once'); await t.step(9); check(await t.ev("Object.keys(G.s.p.room.seen).length")>0,'nothing arrives'); check(await t.ev("!!G.room.coach.cur"),'Dale has no notes in the Room')
        for i in range(4): await t.ev("(()=>{const c=G.room.coach.cur;if(c)c.done=1;G.s.tut.rmd=G.s.tut.rmt=G.s.tut.rmc=1})();0"); await t.step(.4)
        # drag, then one finger on the wall and one on the floor
        a=await t.ev("G.room.cx"); await fingers(t,[[[300,430]],[[260,430]],[[200,430]],[[120,431]]]); await t.step(.5); check(await t.ev("G.room.cx")>a+90,'dragging does not move the Room')
        # jobs: each one pays and is in the save in the same moment, and only once
        await t.ev("G.s.p.room.done={};G.room.pipN=0;G.s.p.boxes=[0,0,0,0,0];G.s.p.jobs=[];G.s.p.list=null;0")
        for n,(id,job) in enumerate([('cal','cal'),('cuckoo','clock'),('duster','dust')]):
            s0=await t.ev("G.s.p.scrap"); await touch(t,id); a=await js(t,"[G.s.p.room,G.s.p.scrap,G.s.p.boxes]"); b=await js(t,SAVED); check(a[0]['done'].get(job)==1 and a[1]==s0+3,f'{job}: not paid, {s0} {a}'); check(a==b,f'{job}: the save knows something else: {a} {b}')
            await touch(t,id); check(await t.ev("G.s.p.scrap")==s0+3,f'{job} pays twice'); await t.step(.4 if n<2 else .05)
        check(a[2][0]==1 and a[0]['n']==1,f'three jobs, but the package is {a[2]}')
        await t.g.reload(); await t.g.wait_for_function('window.G',timeout=30000); await t.g.wait_for_timeout(200); await t.ev("G.layer.hush();G.play.evIn=9999;0"); await t.step(.5); b=await js(t,"[G.s.p.room,G.s.p.scrap,G.s.p.boxes]"); a[0].pop('seen'); b[0].pop('seen'); check(b==a,f'killed before the package landed: {a} became {b}')
        await t.ev(QUIET); await t.ev("G.room.enter();0"); await inside(t); await touch(t,'cal'); await touch(t,'cuckoo'); await touch(t,'duster'); await t.step(2); check(await js(t,"[G.s.p.scrap,G.s.p.boxes]")==a[1:],'a reload pays the same day again')
        # other days
        D="G.room.now=()=>new Date(Date.now()+864e5*%d);G.room.day();G.s.p.room"
        await t.ev(D%-1+";0"); check(await t.ev("G.s.p.room.done.cal")==1,'a clock set back opens the day again'); await t.ev(D%-9+";0"); check(await t.ev("G.s.p.room.done.cal")==1,'a clock set back nine days opens the day again'); await t.ev("G.s.p.room.day=1e6;0"); await t.ev(D%0+";0"); check(await t.ev("G.s.p.room.day")<1e5,'a clock that was wrong once locks the Room for years')
        await t.ev(D%1+";0"); check(await t.ev("Object.keys(G.s.p.room.done).length")==0,'no new day'); await t.ev("G.s.p.boxes=[0,0,0,0,0];G.s.p.room.n=6;0")
        for id in ['cal','cuckoo','duster']: await touch(t,id); await t.step(.1)
        check(await js(t,"G.s.p.boxes")==[1,1,0,0,0],'the seventh day has no second package')
        # out in the middle of everything: the package is on its way, the cat walks, the sound is soft
        await t.g.touchscreen.tap(44,30); await t.g.wait_for_timeout(60); check(await t.ev("G.room.st")=='back','Back does nothing'); await out(t,'Back'); check(await js(t,"[G.s.p.boxes,G.ui.tab]")==[[1,1,0,0,0],None],'leaving costs the package'); check(before[0]=='parts','drawer')
        await t.g.wait_for_timeout(900); q=await js(t,"[G.synth.music.gain.value/(G.synth.mv||1),G.synth.mrev.gain.value/(G.synth.mv||1),G.synth.tone.frequency.value]") if await t.ev("!!G.synth.ctx&&G.synth.ctx.state==='running'") else None
        if q: check(abs(q[0]-.8)<.12 and abs(q[1]-.55)<.12 and q[2]>2000,f'the music stays far away: {q}')
        else: print('no sound in this browser')
        # there and back again before it arrived, and the drawer that was open
        await t.ev("G.ui.open('parts');0"); await t.step(.6); b0=await js(t,"[G.ui.tab,G.ui.over,G.view.scaler.want]"); await t.ev("G.room.enter();0"); await t.step(1); await t.ev("G.room.leave();0"); await t.step(.3); await t.ev("G.room.enter();0"); await t.step(.2); await t.ev("G.room.leave();0"); await out(t,'half way'); check(await js(t,"[G.ui.tab,G.ui.over,G.view.scaler.want]")==b0,'the drawer or the size of the picture changed'); await t.ev("G.ui.close();0"); await t.step(.8)
        # two fingers
        await fingers(t,[[[90,300],[310,420]],[[120,320],[280,400]],[[150,340],[250,380]],[[175,350],[225,370]]]); check(await t.ev("G.room.st")=='in','two fingers together do nothing'); await inside(t); await fingers(t,[[[175,420],[225,430]],[[150,410],[250,440]],[[110,400],[290,450]],[[70,390],[330,460]]]); check(await t.ev("G.room.st")=='back','two fingers apart do nothing'); await out(t,'fingers')
        # a call while in there: it rings, the phone in the Room takes it, and nothing hangs afterwards. An event waits until the player is back
        await t.ev("G.room.now=()=>new Date();G.room.enter();0"); await inside(t); await t.ev("G.play.ring('truck');0"); await t.step(4); check(await t.ev("!!G.play.call&&G.play.call.t>25"),'a call runs out while nobody can hear it'); await touch(t,'phone'); await t.step(.6); check(await t.ev("!!document.querySelector('.veil')&&G.room.on"),'the phone in the Room does not take the call'); await t.ev("G.play.answer(0);document.querySelectorAll('.veil').forEach(e=>e.close());0"); await t.g.wait_for_timeout(400); await t.ev("G.play.evIn=0;0"); await t.step(2)
        check(await t.ev("!G.play.ev&&G.room.st==='here'"),'an event starts while nobody looks'); await touch(t,'mon'); await out(t,'the monitor'); await t.step(1); check(await t.ev("!!G.play.ev"),'the event from the call got lost'); await t.ev("G.room.enter();0"); check(await t.ev("G.room.st")=='out','the Room opens in the middle of an event'); await t.ev("G.play.ev&&G.play.endEvent&&G.play.endEvent();G.play.evIn=9999;G.layer.hush();0"); await t.step(1)
        # a fight that waits
        await t.ev("G.room.enter();0"); await inside(t); await t.ev("G.fightWait=undefined;G.s.boss=-1;0"); await t.step(1); await t.ev("G.room.leave();0"); await out(t,'after an event')
async def everything():
    # every single thing answers with a sound and with haptics, also the empty places, the wall and the floor
    async with T('clock',1,390,844,init="window.__h=0;window.__v=0;window.webkit={messageHandlers:{n:{postMessage(s){if('hnat'.includes(s[0]))window.__h++}}}};") as t:
        for late in (0,1):
            await t.ev(LATE if late else SET); await t.ev(QUIET); await t.ev("G.s.st.best=%d;G.s.p.room.on=1;G.s.tut.rmd=G.s.tut.rmt=G.s.tut.rmc=G.s.tut.rml=1;G.s.set.fuss=0;G.play.evIn=9999;0"%(12 if late else 3))
            if late: await t.ev("G.s.p.boxes=[3,2,1,0,0];G.s.p.plant=60;G.s.p.arc.fish={sock:[1,1],spam:[3,2],blue:[1,900]};for(const k of ['bow','cap','crown'])G.s.p.skins[k]=1;0")
            await t.step(1); await t.g.touchscreen.tap(195,120); await t.g.wait_for_timeout(200); await t.ev("(()=>{const S=G.synth;if(!S.__w){S.__w=1;for(const k of ['v','n']){const f=S[k].bind(S);S[k]=o=>{window.__v++;return S.ctx&&f(o)}}}for(const k in G.sfx){const f=G.sfx[k];if(typeof f==='function'&&!f.w){const w=(...a)=>{window.__v++;return f.apply(G.sfx,a)};w.w=1;try{G.sfx[k]=w}catch{}}}G.room.enter()})();0"); await inside(t); await t.step(3)
            bad=await t.ev("""(async()=>{const R=G.room,bad=[],D=G.view.draw;G.view.draw=()=>{};const L=R.front.filter(q=>R.there(q)&&!q.exit&&q.id!=='gift').map(q=>q.id);for(const id of [...L,'wall','floor','top'])for(let n=0;n<%d;n++){const q=R.by[id];R.pcQ.length=0;R.talkT=99;R.nT=99;R.glT=99;window.__v=window.__h=0;try{if(id==='wall')R.use(null,1300,480);else if(id==='floor')R.use(null,700,960);else if(id==='top')R.use(null,900,20);else{const [x,y]=R.mid(q);R.cx=Math.max(R.lo,Math.min(R.hi,x));R.use(q,x-(q.L?0:R.shift),y)}}catch(e){bad.push(id+' throws '+e.message);break}await step(.1);if(!n)R.paint();const v=window.__v,h=window.__h;document.querySelectorAll('.veil').forEach(e=>e.close());if(!v||!h)bad.push(id+' tap '+(n+1)+(v?'':' no sound')+(h?'':' no haptics'));if(R.st!=='here'){bad.push(id+' leaves');break}}G.view.draw=D;return [L.length,bad]})()"""%(3 if late else 1))
            print('things that answer:',bad[0]); check(not bad[1],'silent: '+', '.join(bad[1][:14])); await t.ev("document.querySelectorAll('.veil').forEach(e=>e.close());0"); await t.g.wait_for_timeout(400); await t.step(6); await t.ev("G.room.leave();0"); await out(t,'after touching everything'); check(await t.ev("Object.keys(G.s.p.room.sec).length")>0 or not late,'no secret found by touching everything three times')
async def keys():
    async with T('clock',1,1366,633,touch=False) as t:
        await t.ev(LATE); await t.ev(QUIET); await t.ev("G.s.p.room.on=1;G.s.tut.room=G.s.tut.rmd=G.s.tut.rmt=G.s.tut.rmc=G.s.tut.rml=1;G.play.evIn=9999;0"); await t.step(1); k=t.g.keyboard
        await k.press('h'); check(await t.ev("G.room.st")=='in','H does nothing'); await inside(t); await t.step(1); await k.press('Tab'); a=await t.ev("G.room.mark&&G.room.mark.id"); check(a,'Tab marks nothing'); seen=set()
        for i in range(30): await k.press('Tab'); seen.add(await t.ev("G.room.mark.id"))
        check(len(seen)>=28,'Tab goes in circles'); seen=set()
        for d in ['ArrowLeft']*9+['ArrowUp']*3+['ArrowRight']*14+['ArrowDown']*3: await k.press(d); await t.step(.05); seen.add(await t.ev("G.room.mark.id"))
        check(len(seen)>=12,f'the arrows only reach {seen}'); await t.ev("G.room.mark=G.room.by.cal;0"); s0=await t.ev("G.s.p.scrap"); await k.press('Enter'); check(await t.ev("G.s.p.room.done.cal")==1,'Enter does not use what is marked'); await k.press('Enter'); check(await t.ev("G.s.p.scrap")==s0+3,'Enter pays twice')
        # the mouse lifts things and changes the cursor
        r=await js(t,"(()=>{const b=G.room.rect(G.room.by.mug);return [b.left+b.width/2,b.top+b.height/2]})()"); await t.g.mouse.move(*r); await t.step(.3); check(await js(t,"[G.room.hot&&G.room.hot.id,G.cv.style.cursor]")==['mug','pointer'],'the mouse lifts nothing')
        # a smaller window in the middle, a window on top, and out with Esc
        await t.g.set_viewport_size({'width':900,'height':600})
        for i in range(80): # nothing gets drawn in here, so the browser says it when it likes
            await t.g.wait_for_timeout(100)
            if await t.ev("G.view.W")==900: break
        await t.step(.5); check(await js(t,"[G.room.W,G.room.cv.width>800&&G.room.cv.width<=2048]")==[900,True],'the Room keeps the old size'); await t.ev("G.ui.box.panel();0"); await t.step(.3); await k.press('Escape'); await t.g.wait_for_timeout(350); await t.step(.3); check(await t.ev("G.room.st")=='here','Esc closes the window and the Room at once')
        await k.press('Escape'); await out(t,'Esc'); await k.press('h'); await inside(t); await k.press('h'); await out(t,'H')
async def main():
    for f in [phone,everything,keys]:
        if len(sys.argv)<2 or sys.argv[1]==f.__name__: t0=tm.time(); await f(); print(f.__name__,round(tm.time()-t0),'s',flush=True)
run(main)
