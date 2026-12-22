# Pictures of Night Shift: shop, customer, Run, result, end. python3 tests/night_pictures.py 390 844 name
from lib import *
W=ARG(1,390); H=ARG(2,844); tag=ARG(3,'night')
async def main():
    async with T('clock',2,W,H) as t:
        await t.step(0.5); await t.ev(SET); await t.ev("G.s.p.arc.on=1;for(const k of ['scene','noise','thumb'])G.s.p.duo[k]=1;0"); await t.step(.4); A="G.arcade"; n=[]
        await t.ev(f"{A}.start('shift');0"); await t.step(1.6)
        st="""(()=>{const A=G.arcade,g=A.N;g.n=%d;g.cash=37;g.open=[1,2,5,6,0,4,9,10,3];g.cards={0:{id:'punch',lv:3,f:0},1:{id:'gfx',lv:2,f:1},2:{id:'sound',lv:4,f:2},3:{id:'sub',lv:1,f:0},4:{id:'lava',lv:1,f:3},5:{id:'water',lv:6,f:4},6:{id:'volt',lv:2,f:5},9:{id:'ram2',lv:2,f:0},10:{id:'usb',lv:1,f:0}};g.streak=5;g.pk=4;g.tape=1;g.stock();A.w.in=0;A.w.sun=g.n/24;A.w.cash=37;})();0"""
        await t.ev(st%11); await t.step(1.2); await t.shot(tag+'1'); n.append(tag+'1')
        await t.ev(f"{A}.w.sel={{k:'slot',i:5}};0"); await t.step(.2); await t.shot(tag+'2'); n.append(tag+'2')
        await t.ev(f"{A}.N.bag=['loose'];{A}.call();0"); await t.step(.25,1/60); await t.step(1.2,1/60); await t.shot(tag+'3'); n.append(tag+'3')
        await t.ev(f"{A}.go(2);0"); await t.step(1.7,1/60); await t.shot(tag+'4'); n.append(tag+'4')
        await t.ev(f"{A}.w.run.out.crash=true;{A}.w.run.out.burnt=9;{A}.N.job.burnt=[9];0")
        for i in range(90):
            if await t.ev(f"{A}.w.run&&{A}.w.run.ph==='fill'"): break
            await t.step(.05,1/60)
        await t.shot(tag+'5'); n.append(tag+'5'); await t.step(2)
        await t.ev(st%23); await t.ev(f"{A}.N.bag=['haunt'];{A}.N.sup=1;{A}.call();{A}.N.job.need=1;0"); await t.step(1.3,1/60); await t.ev(f"{A}.go(0);0"); await t.step(1.2,1/60); await t.shot(tag+'6'); n.append(tag+'6'); await t.step(14,1/40); print(await t.ev(f"JSON.stringify([{A}.N.ph,{A}.N.n,{A}.w.pay])"))
        a=await t.ev(f"[{A}.gx(200)*{A}.k,{A}.gy(300)*{A}.k]"); await t.ev(f"{A}.down({a[0]},{a[1]});{A}.up();0"); await t.step(.25,1/60); await t.shot(tag+'7'); n.append(tag+'7')
        await t.ev(f"(()=>{{const A={A},g=A.N;g.next();g.job.tries=1;g.job.need=1e30;A.w.got=0;A.go(0)}})();0"); await t.step(16,1/40); await t.shot(tag+'8'); n.append(tag+'8'); print('end',await t.ev(f"JSON.stringify([{A}.st,{A}.win,{A}.over,{A}.p.night,{A}.p.shifts,{A}.p.sun,G.s.p.arc.hi])")); print('errors',len(t.errs),t.errs[:4])
    k=.62 if W<500 else .36; sheet(n[:4],tag+'a',k); sheet(n[4:],tag+'b',k)
run(main)
