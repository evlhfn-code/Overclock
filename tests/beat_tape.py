# Beat Tape: the notes of every tape, robots that play it by touch and by keys, medals that pay once, and in real time whether picture, notes and sound stay together, also after every kind of break
from lib import *
A='G.arcade'; IDS=re.findall(r"\{ id: '(\w+)', from:",open(ROOT+'/clock/beats.js').read()); MUTE='delete window.AudioContext;delete window.webkitAudioContext;' # without sound a level runs on a plain clock, and that one can be stepped
OWN="for(const k of ['t_drive','t_lofi','t_chip','t_hold','t_polka','t_dub','t_trance','t_meow'])G.s.p.skins[k]=1;G.s.p.arc.on=1;0"
# fing: a finger on lane l. play: a robot plays for sec seconds. off: how many milliseconds late it is, jit: how unsteady, idle: it only listens
BOT="""window.IDS=IDS_;window.fing=(n,l)=>{const q=G.view.R;G.cv.dispatchEvent(new PointerEvent(n,{pointerId:100+l,clientX:q.x+(64+l*104)/440*q.w,clientY:q.y+q.h*.85,bubbles:true,pointerType:'touch'}))};
window.robot=(w,p,o)=>{for(const n of w.N){if(n.X>p+2)break;if(n.err===undefined)n.err=((o.off||0)+(Math.random()*2-1)*(o.jit||0))/1000/w.q;if(!n.dn&&p>=n.X+n.err-(o.early||0)){n.dn=1;n.up=n.n?n.X+n.n:p+.06/w.q;fing('pointerdown',n.l)}if(n.dn===1&&p>=n.up){n.dn=2;fing('pointerup',n.l)}}};
window.play=(sec,o={},to=1e9)=>{const w=G.arcade.w,V=G.view,fr=V.draw,dt=1/(o.fps||30);V.draw=()=>{};for(let t=0;t<sec&&w.ph==='Play'&&w.pos<to;t+=dt){G.frame(dt);if(!o.idle)robot(w,w.pos,{...o,early:.5*dt/w.q});if(w.fin===1&&!o.idle&&Math.random()<.1){fing('pointerdown',1);fing('pointerup',1)}}V.draw=fr;return w.ph};
G.view.draw=()=>{const A=G.arcade,V=G.view;if(A.on&&A.been)A.paint(V.crtC.getContext('2d'),V.crtC,V.t)};window.open_=(id,side)=>{const A=G.arcade,w=A.w;if(w.ph!=='Rack')A.btRack();w.i=w.at=IDS.indexOf(id);w.side=side;A.btOpen()};0""".replace('IDS_',json.dumps(IDS))
RES="JSON.stringify({r:G.arcade.w&&G.arcade.w.res,hi:G.s.p.tape.hi,fc:G.s.p.tape.fc,n:G.s.p.tape.n,box:G.s.p.boxes,arc:G.s.p.arc.hi.beat||0})"
CHARTS="""(()=>{const A=G.arcade,out=[],bad=[];for(const id of IDS)for(const side of [0,1]){A.btLoad(id,side);const w=A.w;w.t=.1;A.btLoadT(.01);const c=w.c,L=c.notes,s=c.q,no=m=>bad.push(id+' side '+'AB'[side]+': '+m),sec=c.end*s,per=L.length/sec;out.push(per);
  if(sec<58||sec>75)no('takes '+sec.toFixed(0)+' seconds');if(c.end%64)no('does not end with a phrase');if(per<(side?2.4:1.2)||per>(side?5:2.4))no(per.toFixed(2)+' notes a second');if(!L.some(n=>n.n))no('nothing to hold');if(side&&!L.some(n=>n.two))no('no chords');
  const last=[-99,-99,-99,-99],till=[-99,-99,-99,-99];let was=0;L.forEach((n,i)=>{const x=n.x*s,e=(n.x+n.n)*s;if(!(n.l>=0&&n.l<4)||!isFinite(n.x)||!isFinite(n.m))no('a broken note');if(i&&n.x<L[i-1].x)no('notes out of order');if((x-last[n.l])<.16)no('lane '+n.l+' twice within '+((x-last[n.l])*1000).toFixed(0)+' ms');if(x<till[n.l]+.08)no('a note under a long one');
    const hand=n.l<2?[0,1]:[2,3];if(hand.some(l=>till[l]>x+.01))no('one thumb has to be in two places');if(L.filter(m=>m.x===n.x).length>2)no('three at once');const o=L.find(m=>m!==n&&m.x===n.x);if(o&&(o.l<2)===(n.l<2))no('a chord for one thumb');if(x-was>(side?1.7:2.4))no('nothing to do for '+(x-was).toFixed(1)+' seconds');was=Math.max(x,e);last[n.l]=x;till[n.l]=n.n?e:till[n.l]});
  if(sec-was>1.8)no('ends '+(sec-was).toFixed(1)+' seconds early')}A.btRack();A.w.side=0;return [out.length,Math.min(...out.filter((_,i)=>!(i%2))),Math.max(...out.filter((_,i)=>!(i%2))),Math.min(...out.filter((_,i)=>i%2)),Math.max(...out.filter((_,i)=>i%2)),[...new Set(bad)]]})()"""
# Fingers and keys at random, in every place of the game. Every 400 steps a tape goes in, and whatever is played longer than 120 steps comes to its end
WILD="""(async()=>{const A=G.arcade,V=G.view,fr=V.draw,K=['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyT','KeyP','KeyR','KeyF','KeyJ'],seen={},R=Math.random;let n=0;const ptr=(n,x,y)=>G.cv.dispatchEvent(new PointerEvent(n,{pointerId:7,clientX:x,clientY:y,bubbles:true})),key=n=>window.dispatchEvent(new KeyboardEvent(n,{code:K[Math.floor(R()*K.length)],bubbles:true}));V.draw=()=>{};
  for(let i=0;i<2000;i++){const r=R(),q=V.R,x=q.x+R()*q.w,y=q.y+R()*q.h;if(r<.18){A.down(x,y);ptr('pointerdown',x,y)}else if(r<.3)A.move(x,y);else if(r<.44){A.up();ptr('pointerup',x,y)}else if(r<.6)key('keydown');else if(r<.7)key('keyup');else if(r<.703)A.halt(1,true);else if(r<.71)A.halt(1,false);
    if(i%400===399&&A.on&&A.st==='play'){A.halt(1,false);open_(IDS[i%IDS.length],0)}if(A.w&&A.w.ph==='Play'&&++n>120){n=0;A.halt(1,false);Object.assign(A.w,{menu:0,cut:0,fin:2,fint:1.3})}if(i%900===899)A.end();if(!A.on||A.st==='end')A.on?A.begin():A.start('beat');G.frame(1/20);if(!A.w)continue;seen[A.w.ph]=1+(seen[A.w.ph]||0);if(i%16===0&&A.on&&A.been){const C=V.crtC;A.paint(C.getContext('2d'),C,V.t)}if(!isFinite(A.w.pos)||!isFinite(A.w.at)||!isFinite(A.w.g))return 'broken numbers in '+A.w.ph;await 0}V.draw=fr;return seen})()"""
async def stepped(t):
    ev=t.ev; key=t.g.keyboard.press
    t0=tm.time()
    async def res(): return json.loads(await ev(RES))
    async def level(id,side,o): # a whole level by the robot
        await ev(f"open_('{id}',{side});0"); await t.step(1.7); check(await ev(A+'.w.ph')=='Play',f'{id} does not start'); check(await ev(f"play(95,{o})")=='End','the level does not end'); return await res()
    await t.step(.4); await ev(SET); await ev(OWN); await ev(QUIET); await ev(BOT); await ev(A+".start('beat');0"); await t.step(1.6)
    c=await ev(CHARTS); print(f'{c[0]} charts, notes a second: side A {c[1]:.2f} to {c[2]:.2f}, side B {c[3]:.2f} to {c[4]:.2f}'); check(c[0]==2*len(IDS)>=38,'not every tape has two sides'); [fail(m) for m in c[5][:12]]
    await ev(f"{A}.w.i={A}.w.at=0;0"); await ev(f"{A}.btFlip(1);0"); check(await ev(A+'.w.side')==0,'side B is open without silver on A')
    # every note on time, and then the phone kills the app while the result still counts up
    b0=await ev('G.s.p.boxes.join()'); r=await level('t_beige',0,'{jit:12}'); print('on time ',r['r']['pct'],'%',r['r']['cnt'],r['r']['win'],'boxes',b0,'>',r['box']); check(r['r']['pct']==100 and r['r']['full']==1,f"a perfect robot gets {r['r']['pct']}%"); check(r['hi']['t_beige']==[100,0] and r['fc'].get('t_beige')==1 and r['arc']==3,'the result is not in the save'); check(sum(r['box'])>sum(map(int,b0.split(','))),'the first medal pays nothing')
    check(await ev(A+'.w.shown')<100 and not await ev(A+'.w.told'),'the result is there before its animation'); await t.g.reload(); await t.g.wait_for_function('window.G'); await t.step(.5); await ev(BOT); k=await res(); check(k['hi']==r['hi'] and k['box']==r['box'] and k['arc']==3 and k['n']==r['n'],f'a reload loses the result: {k}')
    await ev(QUIET); await ev(A+".start('beat');0"); await t.step(1.6); check(await ev(A+'.w.i')==0,'the rack forgets the last tape')
    r2=await level('t_beige',0,'{jit:10,fps:20}'); print('again   ',r2['r']['pct'],'%',r2['r']['win']); check(r2['r']['c']==3 and r2['box']==r['box'] and r2['arc']==3,f"the same medals pay twice: {r['box']} > {r2['box']}")
    for _ in range(6): await key('Space'); await t.step(.1)
    check(await ev(A+'.w.ph')=='End','hammering Space skips the result'); await t.step(6); await key('ArrowLeft'); await t.step(1); await key('Space'); await t.step(.2); check(await ev(A+'.w.ph') in('Load','Rack'),'Space does not press a button at the end')
    # the last note is played, the band still makes noise, and somebody leaves: the result counts, and only once
    await ev("window.kept=JSON.stringify(G.s.p.tape);0")
    for how,js in (('Quit',"document.querySelector('#arcq')"),('Esc',None),('the phone goes away','G.pause()'),('something else needs the screen',A+'.quit()')):
        await ev(f"if(!{A}.on)G.arcade.start('beat');0"); await t.step(1.6); await ev("G.s.p.tape.hi={};G.s.p.tape.n=0;open_('t_beige',0);0"); await t.step(1.7); await ev(f"play(95,{{}},{A}.w.end+3)"); check(await ev(f"[{A}.w.ph,{A}.w.fin].join()")=='Play,1',f'{how}: not in the ending'); m0=await ev('G.s.data.log10()')
        if how=='Quit': await t.tap('#arcq')
        elif how=='Esc': await key('Escape')
        else: await ev(js+';0')
        k=await ev("(()=>{const s=JSON.parse(localStorage.getItem('overclock'));return [s.p.tape.hi.t_beige,s.p.tape.n]})()"); check(k[0] and k[0][0]>=95 and k[1]==1,f'{how} in the ending: the result is gone ({k})')
        if how in('Quit','Esc'): check(await ev(f"{A}.w.ph==='End'&&{A}.on"),f'{how} in the ending does not show the result'); await t.step(3); await (t.tap('#arcq') if how=='Quit' else key('Escape'))
        if how!='the phone goes away': await t.step(1.2); check(await ev(f"!{A}.on"),f'{how} does not leave the game')
        else: await ev('G.resume();0')
        check(await ev('G.s.p.tape.n')==1,f'{how}: counted twice')
    await ev("Object.assign(G.s.p.tape,JSON.parse(kept));0"); await ev(f"if(!{A}.on)G.arcade.start('beat');0"); await t.step(1.6); print('ending   counts, however it is left')
    # 60 ms late, and somebody who only listens
    r=await level('t_chip',0,'{off:60,fps:50}'); q=r['r']['cnt']; print('60 late ',r['r']['pct'],'%',q); check(q[2]>=.9*sum(q) and 86<=r['r']['pct']<=93 and r['r']['c']==2,f'60 ms late should be GREAT and silver: {q}'); check(0<await ev('G.s.p.tape.tap')<=45,'the game does not learn from hits that are always late')
    await ev('G.s.p.tape.tap=0;0'); r1=r; r=await level('t_drive',0,'{idle:1,fps:20}'); print('nobody  ',r['r']['pct'],'%',r['r']['cnt']); check(r['r']['pct']==0 and r['r']['c']==0 and max(r['hi'].get('t_drive',[0]))==0 and r['box']==r1['box'],'doing nothing pays'); await t.step(4)
    # real fingers, two at once and staying on a long note: the clock stands still between two steps
    cdp=await t.c.new_cdp_session(t.g)
    async def fingers(L,sec):
        P=[]
        for l in L: x,y=await ev(f"(()=>{{const q=G.view.R;return [q.x+(64+{l}*104)/440*q.w,q.y+q.h*(.6+.3*({l}%2))]}})()"); P.append({'x':x,'y':y,'id':l})
        await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':P}); await t.step(sec,1/60); await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    nxt=lambda long: ev(f"(()=>{{const w={A}.w,n=w.N.find(n=>n.r<0&&{'1' if long else '!n.n'}&&n.X>w.pos+1);if(!n)return null;play(9,{{idle:1}},n.X-.055/w.q);return {{i:w.N.indexOf(n),L:w.N.filter(m=>m.X===n.X).map(m=>m.l),sec:n.n*w.q}}}})()")
    await ev("G.s.p.tape.hi.t_polka=[90,0];open_('t_polka',1);0"); await t.step(1.6); one=two=hold=0
    while one<3 or two<2 or hold<1:
        n=await nxt(True)
        if not n: break
        await fingers(n['L'],n['sec']+.06 if n['sec'] else .05); g=await ev(f"{A}.w.N.filter(m=>m.X==={A}.w.N[{n['i']}].X).map(m=>[m.r,m.done,m.h/(m.n||1)])"); check(all(x[0]>0 for x in g),f'a real finger misses: {n} {g}'); one+=len(n['L'])==1; two+=len(n['L'])==2
        if n['sec']: hold+=1; check(g[0][1]==1 and g[0][2]>.8,f'a finger that stays on a long note is not counted: {g}')
    print('real fingers:',one,'single notes,',two,'chords,',hold,'long ones'); check(two>1 and hold>0,'no chord or no long note to try'); check(await ev(A+'.w.stray')==0,'a finger counts twice')
    # keys, and P in the middle
    for ks in ('dfjk',('ArrowLeft','ArrowDown','ArrowUp','ArrowRight')):
        for _ in range(3):
            n=await nxt(False)
            for l in n['L']: await t.g.keyboard.down(ks[l])
            await t.step(.05,1/60)
            for l in n['L']: await t.g.keyboard.up(ks[l])
            check(await ev(f"{A}.w.N[{n['i']}].r")>0,f"the key {ks[n['L'][0]]} misses")
    check(not await ev("!!document.querySelector('.keym')"),'K opens the list of keys in the middle of a song'); p0=await ev(A+'.w.pos'); await key('p'); await t.step(1); p1=await ev(A+'.w.pos'); check(await ev(A+'.w.menu')==1 and p1-p0<1,'P does not stop the tape'); await t.step(.7); await key('Space'); await t.step(.1); check(await ev(A+'.w.menu')==0 and await ev(A+'.w.pos')<p1,'the tape does not run back after a stop')
    s0=await ev(f"{A}.w.cnt.reduce((a,b)=>a+b)"); await ev('play(6,{})'); s1=await ev(f"[{A}.w.cnt.reduce((a,b)=>a+b),{A}.w.N.filter(n=>n.r>=0).length]"); check(s1[0]==s1[1] and s1[0]>s0,f'after a stop notes count twice: {s0} {s1}')
    # a stop in the middle of a long note costs nothing
    n=await ev(f"(()=>{{const w={A}.w,n=w.N.find(n=>n.r<0&&n.n&&n.X>w.pos+1);if(!n)return -1;play(30,{{}},n.X+n.n*.4);return w.N.indexOf(n)}})()"); check(n>=0,'no long note left to stop on'); m0=await ev(A+'.w.cnt[0]'); await key('p'); await t.step(1); await key('p'); await ev('play(9,{})'); x=await ev(f"[{A}.w.N[{n}].done,{A}.w.N[{n}].h/{A}.w.N[{n}].n,{A}.w.cnt[0],{A}.w.fcb]"); print('stopped on a long note',x); check(x[0]==1 and x[1]>=.99 and x[2]==m0,f'a stop costs the long note: {x}')
    # leaving in the middle
    b=await ev('G.s.p.boxes.join()'); await key('Escape'); await t.step(1.2); x=await ev(f"[{A}.on,!!G.top,!!{A}.btOn,document.body.className,G.s.p.boxes.join(),G.synth.next===G.tape()]"); print('after leaving',x); check(x[:3]==[False]*3 and not {'btape','arc','cine'}&set(x[3].split()) and x[4]==b and x[5],f'leaving leaves something behind: {x}'); check(await ev(f"(()=>{{const w={A}.w,a=w.stray+w.cnt.join();fing('pointerdown',1);fing('pointerup',1);return a===w.stray+w.cnt.join()}})()"),'the level still hears fingers')
    await ev(A+".start('beat');0"); await t.step(1.5); bad=await ev(WILD); print('at random:',bad); check(isinstance(bad,dict) and len(bad)>=5,f'random touches: {bad}'); await ev(f"{A}.halt(7,false);{A}.on&&{A}.quit();0"); await t.step(1.2); check(await ev(f"!{A}.on&&!{A}.btOn&&!document.body.classList.contains('btape')"),'something is left after random touches'); print(f'played by the clock: {tm.time()-t0:.0f} s')
# With sound, in real time. The robot follows the clock of the sound card, so its hits say how well the game knows that clock. V: every note of the tune the synth was asked for, LOG: how far picture and judge are from the clock
LISTEN="""(()=>{const A=G.arcade,S=G.synth;window.V=[];window.LOG=[];const v=S.v;S.v=o=>{if(o.m&&A.w.ph==='Play')V.push([o.t,69+12*Math.log2(o.f/440)]);v.call(S,o)};window.unhook=()=>{delete S.v};open_('t_chip',0);
  window.ear_=setInterval(()=>{const w=A.w,c=S.ctx;if(w.ph!=='Play'||!w.live||A.wait||w.cut||w.menu||w.re!==undefined)return;const p=(c.currentTime-w.lat-w.base)/w.q,n0=performance.now();if(n0-(window.lt||n0)>90)for(const n of w.N)if(n.r<=0&&!n.dn&&n.X>window.lp-1&&n.X<p+1)n.skip=1;window.lt=n0;window.lp=p;if(!window.l0||n0-l0>25){window.l0=n0;LOG.push([(w.see-p)*w.q*1000,(A.btAt(n0)-p)*w.q*1000])}robot(w,p,{});},3)})();0"""
# A busy computer can stop the whole page for a moment. What passes the bar then is nobody's fault (skip) and does not count here
# clock and picture in ms (5%, half, 95%). far: how far a note on the road is from the sound it stands for, lost: notes without a sound
STAT="""(()=>{const w=G.arcade.w,S=G.synth,q=(L,k)=>{L=L.slice().sort((a,b)=>a-b);return Math.round(L[Math.floor((L.length-1)*k)]*10)/10},till=(S.nt-w.base)/w.q-1,L=w.N.filter(n=>n.s==='lead'&&n.X>=w.hush&&n.X<till);let far=0,lost=0;for(const n of L){const t=w.base+n.X*w.q,d=Math.min(9,...V.filter(v=>Math.abs(v[1]-n.m)<.2).map(v=>Math.abs(v[0]-t)));d>.02?lost++:far=Math.max(far,d)}const P=[.05,.5,.95];return {n:LOG.length,see:P.map(k=>q(LOG.map(a=>a[0]),k)),at:P.map(k=>q(LOG.map(a=>a[1]),k)),notes:L.length,far:Math.round(far*1e4)/10,lost,cnt:[0,1,2,3].map(k=>w.N.filter(n=>!n.skip&&n.r===k).length),skip:w.N.filter(n=>n.skip).length,off:G.s.p.tape.off,pos:w.pos,hush:w.hush}})()"""
async def live(b):
    t0=tm.time(); c=await b.new_context(viewport={'width':1366,'height':633},device_scale_factor=1); g=await c.new_page(); errs=[]; ev=g.evaluate; wait=g.wait_for_timeout
    g.on('pageerror',lambda e:(errs.append(str(e)),print('ERR',str(e)[:400]))); await g.goto(page()); await g.wait_for_function('window.G'); await wait(400); await g.mouse.click(683,300); await wait(200); await ev(SET); await ev(OWN); await ev(QUIET); await ev(BOT); await ev('G.view.draw=()=>{};0')
    def judge(s,what):
        print(f"{what}: clock {s['at']} ms, picture {s['see']} ms (5%, half, 95%), {s['notes']} notes at most {s['far']} ms from their sound, {s['lost']} without one, hits {s['cnt']}"+(f", {s['skip']} while the page stood still" if s['skip'] else ''))
        check(s['n']>25,f'{what}: the song does not run'); check(abs(s['at'][1])<8 and s['at'][2]-s['at'][0]<40,f"{what}: the clock is off, {s['at']} ms"); check(abs(s['see'][1])<22,f"{what}: the picture is off, {s['see']} ms"); check(s['notes']>1 and s['lost']==0 and s['far']<4,f"{what}: the notes are not where the music is, {s['far']} ms, {s['lost']} lost"); check(s['cnt'][3]>=.85*sum(s['cnt']) and s['off']==0,f"{what}: a robot that follows the sound gets {s['cnt']}, {s['off']}")
    await ev(A+".start('beat');0"); await g.wait_for_function("G.arcade.w&&G.arcade.w.ph==='Rack'"); await wait(200); await ev(LISTEN); await g.wait_for_function("G.arcade.w.cnt&&G.arcade.w.cnt[3]>6",timeout=25000); judge(await ev(STAT),'in real time')
    # every way the music can stop, and how it goes on
    async def blur(): await ev("window.dispatchEvent(new Event('blur'));0"); await wait(300); x=await still(); await ev("window.dispatchEvent(new Event('focus'));0"); return x
    async def keys(): await ev(A+'.howto();0'); await wait(300); x=await still(); await g.click('.veil .btns button'); return x
    async def away(): await ev('G.pause();0'); await wait(300); x=await still(); await ev("document.dispatchEvent(new Event('visibilitychange'));0"); return x
    async def call(): await ev('G.synth.ctx.suspend();0'); await wait(500); x=await still(); await g.wait_for_function("G.arcade.w.menu===1",timeout=6000); await wait(100); await g.keyboard.press('p'); return x
    async def still(): a=await ev(f'[{A}.w.pos,G.synth.ctx.currentTime]'); await wait(250); return a[0] if a==await ev(f'[{A}.w.pos,G.synth.ctx.currentTime]') else -1
    for f,what in ((blur,'after another window'),(keys,'after the list of keys'),(away,'after the background'),(call,'after a phone call')):
        s0=await ev(STAT); at=await f(); check(at>0,f'{what}: something did not stop'); await ev('V.length=LOG.length=0;0'); await g.wait_for_function(f"!{A}.wait&&!{A}.w.menu&&{A}.w.re===undefined&&!{A}.w.cut&&{A}.w.pos>{A}.w.hush+6&&G.synth.nt>{A}.w.base+{A}.w.q*({A}.w.hush+11)",timeout=15000); s=await ev(STAT); judge(s,what); check(s['cnt'][0]<=s0['cnt'][0]+1,f'{what}: it costs notes'); check(at-17<=s['hush']<=at+1,f"{what}: it stopped at {at:.0f} and goes on at {s['hush']}")
    n=(await ev(STAT))['cnt']; await g.wait_for_function(f"{A}.w.cnt[3]>{n[3]+2}",timeout=15000); n=(await ev(STAT))['cnt']; print('and on it goes, hits',n); check(n[3]>=sum(n)-2,f'after all the breaks the robot misses: {n}')
    await ev(f"clearInterval(ear_);unhook();{A}.quit();0"); await wait(1700); x=await ev(f"[{A}.on,!!{A}.btKn,!!{A}.btOn,G.synth.hold,G.synth.ctx.state,G.synth.song===G.tape()]"); print('after leaving',x); check(x==[False]*4+['running',True],f'the music of the game does not come back: {x}'); check(not errs,'errors on the page'); await c.close(); print(f'in real time: {tm.time()-t0:.0f} s')
async def main():
    async with T('clock',1,390,844,MUTE) as t: await asyncio.gather(stepped(t),live(t.b)) # two pages of one browser, side by side
run(main)
