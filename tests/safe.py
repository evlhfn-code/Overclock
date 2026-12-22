# Cracks the Borrowed Safe with a real finger on the dial, then kicks the next one open.
from lib import *
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=GL); c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2); g=await c.new_page(); errs=[]
        g.on('pageerror',lambda e:(errs.append(str(e)),print('ERR',str(e)[:400])))
        await g.goto(page()); await g.wait_for_function('window.G',timeout=30000); await g.wait_for_timeout(500); await g.evaluate(SET+";G.s.tut.hold=1;G.layer.hush();G.coach.hide();G.s.p.boxes=[0,0,0,2,0];G.view.draw=()=>{};0"); await g.wait_for_timeout(300)
        n0=await g.evaluate("Object.values(G.s.cards).reduce((a,b)=>a+b,0)"); await g.evaluate("G.ui.box.unbox(3);0"); await g.wait_for_timeout(500); await g.screenshot(path=SHOTS+'/sf1.png')
        r=await g.evaluate("(()=>{const c=document.querySelector('.safe').getBoundingClientRect();return [c.left,c.top,c.width,c.height]})()"); cx=r[0]+158*r[2]/316; cy=r[1]+178*r[3]/372; print('canvas',r)
        S="[...document.querySelectorAll('.veil')].pop().safe"; a=-1.2; R=80
        await g.mouse.move(cx+R*math.cos(a),cy+R*math.sin(a)); await g.mouse.down()
        for k in range(3):
            for i in range(400):
                st=await g.evaluate(f"(()=>{{const s={S};if(!s)return null;const d=((s.goal[Math.min(2,s.s.got)]-s.val())%60+60)%60;return [d>30?d-60:d,s.s.got,s.s.hold]}})()")
                if not st or st[1]>k: break
                d=st[0]
                if abs(d)<.35: await g.wait_for_timeout(120); continue
                step=max(-5,min(5,d)); a-=step/60*2*math.pi*.9 if abs(d)<3 else step/60*2*math.pi; await g.mouse.move(cx+R*math.cos(a),cy+R*math.sin(a)); await g.wait_for_timeout(16)
            print('stage',k,'after',i,'moves',st)
            if k==1: await g.screenshot(path=SHOTS+'/sf2.png')
        await g.mouse.up(); await g.wait_for_timeout(700); await g.screenshot(path=SHOTS+'/sf3.png'); await g.wait_for_timeout(1100); await g.screenshot(path=SHOTS+'/sf4.png'); await g.wait_for_timeout(5200); await g.screenshot(path=SHOTS+'/sf5.png')
        print('items',await g.evaluate("document.querySelectorAll('.loot').length"),'tip',await g.evaluate("(document.querySelector('.unbox .tip')||{}).textContent"))
        await g.mouse.click(195,300); await g.wait_for_timeout(700); print('second safe',await g.evaluate(f"!!{S}")); await g.get_by_text('Kick it open').click(); await g.wait_for_timeout(5500); print('kicked items',await g.evaluate("document.querySelectorAll('.loot').length"),'boxes',await g.evaluate("G.s.p.boxes.join()"),'errors',len(errs)); await b.close()
    from PIL import Image
    a=[Image.open(f'{SHOTS}/sf{i}.png').convert('RGB') for i in range(1,6)]; w=sum(i.width+8 for i in a); o=Image.new('RGB',(w,a[0].height),'#888'); x=0
    for i in a: o.paste(i,(x,0)); x+=i.width+8
    o.resize((int(w*.62),int(a[0].height*.62)),Image.LANCZOS).save(SHOTS+'/SF.png')
run(main)
