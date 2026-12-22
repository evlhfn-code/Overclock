# Opens and closes everything 56 times and prints memory, page elements and graphics objects. The numbers should level off.
from lib import *
HOOK="""(()=>{const gl=G.view.g.gl,c=window.__n={};for(const k of ['Texture','Buffer','Framebuffer','VertexArray','Program','Shader','Renderbuffer']){c[k]=0;const a=gl['create'+k].bind(gl),d=gl['delete'+k].bind(gl);gl['create'+k]=(...q)=>{c[k]++;return a(...q)};gl['delete'+k]=q=>{if(q)c[k]--;return d(q)}}})()"""
async def heap(t):
    s=await t.c.new_cdp_session(t.g); await s.send('HeapProfiler.collectGarbage'); m=await s.send('Runtime.getHeapUsage'); return round(m['usedSize']/1e6,1)
async def main():
    async with T('clock',1) as t:
        await t.ev(SET); await t.ev("Object.defineProperty(G,'teach',{value:()=>{}});G.coach.hide();G.layer.toast=()=>{};0"); await t.step(2); await t.ev(HOOK); print('start heap',await heap(t),'dom',await t.ev("document.querySelectorAll('*').length"),flush=True)
        for r in range(4):
            await t.ev("""(async()=>{const V=G.view,fr=V.draw;for(let i=0;i<14;i++){const s=G.s,p=s.p;p.boxes[i%5]++;G.ui.box.panel();document.querySelectorAll('.veil').forEach(e=>e.close());G.ui.box.unboxAll();await new Promise(r=>setTimeout(r,20));document.querySelectorAll('.veil').forEach(e=>e.close());p.picks=1;G.ui.box.pick();document.querySelectorAll('.veil').forEach(e=>e.close());p.picks=0;p.offer=[];G.ui.phone.open(['jobs','texts','files'][i%3]);document.querySelectorAll('.veil').forEach(e=>e.close());G.ui.open('more',['stick','looks'][i%2]);G.ui.close();G.ui.open('board','slots');G.ui.close();G.play.startEvent(['storm','swarm','flood','haunt'][i%4]);V.draw=()=>{};for(let k=0;k<40;k++){G.frame(1/20);await 0}V.draw=fr;G.frame(.03);G.play.endEvent();s.stage=i%12;s.boss=0;G.stage.begin(i%12);V.draw=()=>{};for(let k=0;k<30;k++){G.frame(1/20);await 0}V.draw=fr;G.frame(.03);G.stage.over(false);s.boss=-1;G.play.chg=1;G.run(true);V.draw=()=>{};for(let k=0;k<60;k++){G.frame(1/20);await 0;await 0;await 0}V.draw=fr;s.p.look={crt:['amber','green','ice'][i%3],case:['putty','char','teal'][i%3],tap:'ring'};G.dress();G.frame(.03)}})()"""); await t.g.wait_for_timeout(900); print('  after',(r+1)*14,'rounds heap',await heap(t),'dom',await t.ev("document.querySelectorAll('*').length"),await t.ev("JSON.stringify(__n)"),await t.ev("[G.world.tg.length,G.world.bolts.length,G.world.fl.length,G.cine.a.length,G.s.p.lid.length,G.synth.voices].join()"),flush=True)
        # arcade in and out
        for gme in ['bug','frag','cable']:
            await t.ev(f"G.arcade.start('{gme}');0"); await t.ev("(async()=>{const V=G.view,fr=V.draw;V.draw=()=>{};for(let k=0;k<200;k++){G.frame(1/20);await 0;await 0}V.draw=fr;G.frame(.03);G.arcade.quit();for(let k=0;k<30;k++){G.frame(1/20);await 0;await 0}})()")
        print('  after arcade heap',await heap(t),await t.ev("JSON.stringify(__n)"),'arcade on',await t.ev("G.arcade.on"),'errors',len(t.errs))
run(main)
