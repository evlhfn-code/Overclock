# Opens every panel and window early, in the middle and late, and looks for null, NaN, undefined and the like in the text.
from lib import *
async def main():
    async with T('clock',1) as t:
        for mode in ['fresh','mid','late']:
            if mode!='fresh': await t.ev(SET)
            if mode=='late': await t.ev("(()=>{const s=G.s,X=s.data.constructor;s.ker.n=30;s.qb.n=6;s.qb.cur=new X(900);s.qb.tot=new X(900);s.ker.cur=new X('1e9');s.ker.tot=new X('1e9');s.threads=9;s.dm={run:2,tap:1};s.p.arc.on=1;s.st.best=11;s.board.q='haunted';s.stage=9;for(const k of ['kev','hot','eyes'])G.play.choose(k);s.p.file=9;G.core.recalc()})();0")
            await t.step(.5); out=[]
            for tab,subs in [('parts',[None]),('apps',['list','arc']),('board',['slots','swap','bios','coll']),('kern',['format','shop','dmn','vir']),('quan',['leap','gate','arch']),('more',['stick','looks','mus','ach','stats','set'])]:
                for sb in subs:
                    if tab in('kern','quan') and mode!='late': continue
                    if sb=='arc' and mode!='late': continue
                    r=await t.ev(f"(()=>{{G.ui.open('{tab}',{json.dumps(sb)});G.frame(.05);const x=document.querySelector('#sheet').innerText;return (x.match(/null|undefined|NaN|Infinity|\\[object|\\bfalse\\b|\\btrue\\b/g)||[]).join()}})()")
                    if r: out.append((tab,sb,r))
            for js in ["G.ui.phone.open('jobs')","G.ui.phone.open('texts')","G.ui.phone.open('files')","G.ui.box.panel()","G.s.p.picks=1;G.s.p.offer=[];G.ui.box.pick()","G.ui.close();G.back(9999)","G.hello('one')","G.hello('two')","G.hello('five')"]:
                await t.ev(js+";0"); r=await t.ev("(()=>{const v=[...document.querySelectorAll('.veil')].pop();const x=v?v.innerText:'';document.querySelectorAll('.veil').forEach(e=>e.close());return (x.match(/null|undefined|NaN|Infinity|\\[object/g)||[]).join()})()"); await t.g.wait_for_timeout(300)
                if r: out.append((js,r))
            print(mode,'stray words:',out or 'none','errors',len(t.errs)); check(not out,'stray words '+mode)
run(main)
