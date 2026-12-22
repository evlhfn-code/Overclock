# Draws docs/preview.jpg, the picture in the README.
from lib import *
B="""(()=>{const A=G.arcade,g=A.N;g.n=%d;g.cash=37;g.open=[1,2,5,6,0,4,9,10,3];g.cards={0:{id:'punch',lv:3,f:0},1:{id:'gfx',lv:2,f:1},2:{id:'sound',lv:4,f:2},3:{id:'sub',lv:1,f:0},4:{id:'plant',lv:1,f:0},5:{id:'water',lv:5,f:4},6:{id:'volt',lv:2,f:0},9:{id:'ram2',lv:2,f:0},10:{id:'usb',lv:1,f:0}};g.streak=5;g.pk=4;g.cat=3;g.shelf=[{k:'card',id:'dice',f:2},{k:'card',id:'laser',f:0},{k:'card',id:'usb',f:0},{k:'tool',id:'soda'},{k:'tool',id:'driver'}];A.w.in=0;A.w.first=0;A.w.nt=0;A.w.cash=37;A.w.sun=g.n/24})();0"""
Q="G.layer.hush();G.coach.hide();for(const k of ['hold','van','call','super','pair','event','spike','level','soda','holdb','ad','up'])G.s.tut[k]=1;0"
async def main():
    async with T('clock',2) as t:
        await t.step(0.5); await t.ev(SET); await t.ev(Q); await t.ev("G.s.p.arc.on=1;G.s.p.arc.shifts=3;G.s.p.picks=0;G.s.p.offer=[];G.play.jobT=999;for(const k of ['spam','cookie','link','pop','carp','perch','horse','ray','capt','bass','buff','prawn','lag','jelly'])G.s.p.arc.fish[k]=[3,1.4,0];0"); await t.step(6); A="G.arcade"
        await t.ev("G.core.flow=99;G.play.evIn=999;G.play.callIn=999;G.core.T=88;0"); await t.step(1.2,1/60); await t.ev("G.play.chg=1;G.play.p.runs=9;G.run();0"); await t.step(1.5,1/60); await t.shot('v1'); await t.step(9)
        await t.ev(f"{A}.start('shift');0"); await t.step(1.6,1/60); await t.ev(f"{A}.N.ph='shop';0"); await t.ev(B%10); 
        for i in range(30): await t.step(.04,1/60); await t.ev("(()=>{const C=G.view.crtC;G.arcade.paint(C.getContext('2d'),C,G.view.t)})();0")
        await t.shot('v2'); await t.ev(f"{A}.N.n=11;{A}.N.bag=['haunt'];{A}.call();0"); await t.step(1.2,1/60); await t.ev(f"{A}.go(1);0"); await t.step(2.1,1/60); await t.shot('v3'); await t.ev(f"{A}.quit();0"); await t.step(1.4,1/60)
        await t.ev(f"{A}.start('phish');0"); await t.step(1.4,1/60); await t.ev(f"(()=>{{const w={A}.w;w.sky={{q:{{id:'aurora',name:'Northern Lights',say:'Rare, strange and worth double. Hurry.',bite:1.3,rare:2.5,luck:3,pay:2}},left:420000}};}})();0"); await t.step(1.1,1/60); await t.shot('v4'); await t.ev(f"{A}.quit();0"); await t.step(1.4,1/60)
        await t.ev(f"{A}.start('drag');0"); await t.step(8.2,1/60); await t.shot('v5'); await t.ev(f"{A}.quit();0"); await t.step(1.4,1/60)
        await t.ev("G.s.p.boxes=[0,0,0,1,0];G.core.flow=30;G.layer.hush();0"); await t.step(4); await t.ev("G.layer.hush();G.ui.box.unbox(3);0"); await t.g.wait_for_timeout(500); await t.ev("(()=>{const S=[...document.querySelectorAll('.veil')].pop().safe;S.s.got=2;S.s.glow=[0,.5,0];S.s.a=1.9;S.draw()})();0"); await t.shot('v6'); print('errors',len(t.errs),t.errs[:2])
    from PIL import Image
    a=[Image.open(f'{SHOTS}/v{i}.png').convert('RGB').resize((468,1013),Image.LANCZOS) for i in range(1,7)]; g=14; o=Image.new('RGB',(468*3+g*4,1013*2+g*3),'#14110d')
    for i,im in enumerate(a): o.paste(im,(g+(i%3)*(468+g),g+(i//3)*(1013+g)))
    o.save(ROOT+'/docs/preview.jpg',quality=88); print(o.size)
run(main)
