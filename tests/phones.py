# The same build on other screens: real safe areas, with the island and the home bar drawn on top.
# python3 tests/phones.py se3,p16,pmax,ipad     pictures: shots/phone_se3.png and so on
from lib import *
P={'se1':(320,568,20,0),'se3':(375,667,20,0),'p13mini':(375,812,50,34),'p16':(393,852,59,34),'pmax':(440,956,62,34),'ipad':(820,1180,24,20)}
ISL="(()=>{const a=document.createElement('div');a.style='position:fixed;z-index:999;pointer-events:none;left:50%;top:11px;width:124px;height:36px;margin-left:-62px;border-radius:20px;background:#000;outline:1px solid #f0f';const b=document.createElement('div');b.style='position:fixed;z-index:999;pointer-events:none;left:50%;bottom:8px;width:140px;height:5px;margin-left:-70px;border-radius:3px;background:#f0f';document.body.append(a,b)})()"
CLOSE="document.querySelectorAll('.veil').forEach(e=>e.close());"
SHOTS_=[('main',"G.layer.hush();G.s.p.boxes=[2,1,0,0,0];G.play.startEvent('storm');G.core.flow=75;G.play.can.cola=30;G.play.can.mint=12"),('phone',"G.play.endEvent();G.layer.hush();G.play.can={};while(G.s.p.jobs.length<3)G.play.newJob();G.ui.phone.tab='jobs';G.ui.phone.open()"),
 ('box',CLOSE+"G.s.p.cans=[1,2,1,1,1,1];G.ui.box.panel()"),('pick',CLOSE+"G.s.p.picks=1;G.s.p.offer=['kev','airbag','parachute'];G.ui.box.pick()"),('fight',CLOSE+"G.s.p.picks=0;G.s.stage=6;G.s.st.best=6;G.s.boss=0;G.stage.begin(6)"),
 ('room',"G.stage.over(false);G.s.boss=-1;G.s.stage=4;G.s.p.arc.on=1;for(const k of ['rml','rmd','rmt','rmc','web'])G.s.tut[k]=1;G.s.p.room.on=1;G.layer.hush();G.room.enter()",5,"G.room.leave()"),('beat',"G.arcade.start('beat')",2.4,"G.arcade.quit()"),('forum',"G.s.p.forum.on||G.forum.open(G.forum.now());G.s.p.forum.v=3;G.arcade.start('forum')",7,"G.arcade.quit()"),
 ('night',"G.arcade.start('shift')",1.2,"G.arcade.quit()"),('build',"G.s.auto.board='best';G.s.p.bld.how=1;G.s.run=G.s.eon=G.s.top=new G.s.data.constructor('3e9');void G.doSwap()",9)] # name, how to get there, seconds until the picture, how to leave
def variant(game,name):
    w,h,t,b=P[name]; s=open(f'{ROOT}/build/{game}/index.html').read()
    s=re.sub(r'env\(safe-area-inset-top[^)]*\)',f'{t}px',s); s=re.sub(r'env\(safe-area-inset-bottom[^)]*\)',f'{b}px',s); s=re.sub(r'env\(safe-area-inset-(left|right)[^)]*\)','0px',s)
    d=f'{ROOT}/build/{game}_{name}'; os.makedirs(d,exist_ok=True); open(d+'/index.html','w').write(s); return w,h,t,b
async def main():
    page('clock')
    for n in ARG(1,'se3,p16,pmax').split(','):
        w,h,t,b=variant('clock',n); names=[]
        async with T('clock_'+n,2 if w<600 else 1,w,h) as q:
            if t>40: await q.ev(ISL)
            await q.ev(SET); await q.ev(QUIET); await q.step(2)
            for k,js,*o in SHOTS_:
                await q.ev(js+';0'); await q.step(.6); await q.g.wait_for_timeout(350); await q.step(o[0] if o else .3,1/30); nm=f'phone_{n}_{k}'; await q.shot(nm); names.append(nm)
                if len(o)>1: await q.ev(o[1]+';0'); await q.step(1.6)
        sheet(names,'phone_'+n,1,760)
run(main)
