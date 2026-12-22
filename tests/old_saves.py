# Saves from older versions must open in the new one with nothing lost. Add a file to tests/saves with every version that goes to a phone:
# python3 tests/old_saves.py keep 2.1-build-6     writes tests/saves/2.1-build-6.json from the current build, in the middle and late
import glob
from lib import *
MORE="""(()=>{const a=G.s.p.arc;a.on=1;Object.assign(a.fish,{cookie:[3,1.4,0],spam:[2,1,0],perch:[1,9,1]});a.cab='xmas';a.own.xmas=1;a.hi.drag=5;G.s.p.runs=140;G.s.p.scrap=777;G.s.p.stick.kev=2;G.s.p.boxes=[1,2,0,1,0]})();0"""
LOOK="""JSON.stringify((s=>({t:Math.round(s.t),stage:s.stage,si:s.si.tot.toString(),siN:s.si.n,ker:s.ker.tot.toString(),qb:s.qb.tot.toString(),cards:s.cards,board:s.board.id,bios:s.bios,runs:s.p&&s.p.runs,scrap:s.p&&s.p.scrap,stick:s.p&&s.p.stick,fin:s.p&&s.p.fin,fish:s.p&&s.p.arc.fish,cab:s.p&&s.p.arc.cab,night:s.p&&s.p.arc.night&&[s.p.arc.night.n,s.p.arc.night.cash]}))(G.s))"""
async def keep(name):
    for part,js in (('mid',SET),('late',LATE)):
        async with T('clock',1) as t:
            await t.step(.5); await t.ev(js); await t.ev(MORE); await t.step(1)
            if part=='late':
                await t.ev("G.arcade.start('shift');0"); await t.step(1.5); await t.ev("(()=>{const A=G.arcade;A.N.ph='shop';A.N.n=6;A.N.cash=21;A.N.stock()})();0"); await t.step(.5); await t.ev("G.arcade.quit();0"); await t.step(1.5)
            o=json.loads(await t.ev('G.json()')); json.dump(o,open(f'{ROOT}/tests/saves/{name}-{part}.json','w'),ensure_ascii=False,separators=(',',':')); print('wrote',f'tests/saves/{name}-{part}.json')
async def main():
    if ARG(1,'')=='keep': await keep(ARG(2,'new')); return
    for f in sorted(glob.glob(ROOT+'/tests/saves/*.json')):
        old=json.load(open(f)); old['seen']=int(tm.time()*1000)-5000; n=os.path.basename(f)[:-5]
        async with T('clock',1,init="if(!sessionStorage.put){sessionStorage.put=1;localStorage.setItem('overclock',"+json.dumps(json.dumps(old))+")}") as t:
            new=json.loads(await t.ev(LOOK)); lost=[]
            def same(k,a,b):
                if a is None: return
                if isinstance(a,dict): [same(k+'.'+i,v,(b or {}).get(i)) for i,v in a.items()]
                elif isinstance(a,(int,float)) and not isinstance(a,bool): (b is not None and b>=a-1e-6) or lost.append((k,a,b))
                elif a!=b: lost.append((k,a,b))
            same('stage',old['stage'],new['stage']); same('t',int(old['t']),new['t']+1); same('silicon',float(old['si']['tot']),float(new['si'])); same('swaps',old['si']['n'],new['siN']); same('kernels',float(old['ker']['tot']),float(new['ker'])); same('qubits',float(old['qb']['tot']),float(new['qb'])); same('board',old['board']['id'],new['board']); same('cards',old['cards'],new['cards']); same('bios',old['bios'],new['bios'])
            p=old.get('p')
            if p: same('runs',p['runs'],new['runs']); same('scraps',p['scrap'],new['scrap']); same('stickers',p['stick'],new['stick']); same('finishes',p['fin'],new['fin']); same('fish',{k:v[0] for k,v in p['arc'].get('fish',{}).items()},{k:v[0] for k,v in new['fish'].items()}); same('cable',p['arc'].get('cab'),new['cab'])
            if p and p['arc'].get('night'): check(new['night']==[p['arc']['night']['n'],p['arc']['night']['cash']],f"{n}: the open Night Shift changed {new['night']}")
            await t.step(3); await t.ev("G.save();0"); await t.g.reload(); await t.g.wait_for_function('window.G'); await t.g.wait_for_timeout(400); again=json.loads(await t.ev(LOOK))
            check(again['runs'] is not None and again['siN']==new['siN'] and again['cards']==new['cards'],n+': changed after saving and opening again'); check(not lost,f'{n}: lost {lost[:5]}'); print(n.ljust(24),'opens, time',new['t'],'s, swaps',new['siN'],', cards',len(new['cards']),', errors',len(t.errs))
run(main)
