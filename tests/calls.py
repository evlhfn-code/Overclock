# Every phone call in the game, answered both ways.
from lib import *
async def main():
    ids=re.findall(r"^  C\('([a-z]+)', '(?:dale|ruth|kev|karen|lim|nul|cat)'",open(ROOT+'/clock/more.js').read(),re.M); print(len(ids),'calls',len(set(ids)),'unique')
    async with T('clock',2) as t:
        await t.step(0.5); await t.ev(SET); await t.ev("G.layer.hush();G.coach.hide();G.s.p.arc.on=1;for(const k of ['hold','van','call','super','pair','event','spike','level','soda','holdb'])G.s.tut[k]=1;0"); await t.step(.4); n=[]; kinds={}
        for i in ids:
            for k in (0,1):
                await t.ev(f"(()=>{{const P=G.play;P.ev=null;P.later=null;P.race=0;P.ring('{i}')}})();0"); await t.step(.1); await t.ev("G.ui.phone.talk();0"); await t.g.wait_for_timeout(30)
                ok=await t.ev(f"(()=>{{const r=G.play.answer({k});return r&&r.t?JSON.stringify(r.out.map(o=>o[0])):'NO TEXT'}})()"); 
                for q in (json.loads(ok) if ok.startswith('[') else [ok]): kinds[q]=kinds.get(q,0)+1
                await t.ev("document.querySelectorAll('.veil').forEach(e=>e.close());G.play.ev=null;G.play.later=null;G.play.race=0;0")
        print(kinds); check('NO TEXT' not in kinds,'a call has no answer'); check(len(ids)==len(set(ids))>=24,'calls are missing or doubled')
        await t.g.wait_for_timeout(500); await t.ev("G.play.ring('snack');0"); await t.step(.2); await t.ev("G.ui.phone.talk();0"); await t.g.wait_for_timeout(3500); await t.shot('ca1'); n.append('ca1')
        await t.g.evaluate("(()=>{const b=[...document.querySelectorAll('.veil button')].find(b=>/Cookies/.test(b.textContent));b&&(b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:1})),b.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:1})),b.click())})();0"); await t.g.wait_for_timeout(3500); await t.shot('ca2'); n.append('ca2'); print('bait',await t.ev("JSON.stringify(G.s.p.arc.bait)"),'errors',len(t.errs),t.errs[:3])
    sheet(n,'CA',.62)
run(main)
