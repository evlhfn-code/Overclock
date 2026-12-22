# Time per frame of the game code alone (drawing calls are counted, not run), in milliseconds.
from lib import *
M="""(()=>{const t={},wrap=(o,k,n)=>{const f=o[k].bind(o);t[n]=0;o[k]=(...a)=>{const s=performance.now(),r=f(...a);t[n]+=performance.now()-s;return r}};wrap(G.core,'tick','core');wrap(G.play,'tick','play');wrap(G.stage,'tick','stage');wrap(G.world,'step','world');wrap(G.view,'draw','draw');wrap(G,'paint','crt');wrap(G.view.sp,'flush','sprites');wrap(G.ui,'tick','ui');let gl=G.view.g.gl,dc=0;const old={};for(const k of ['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced']){old[k]=gl[k];gl[k]=()=>{dc++}};let mx=0;const N=NN,s=performance.now();for(let i=0;i<N;i++){const a=performance.now();EACH;G.frame(1/60);mx=Math.max(mx,performance.now()-a)}const T=performance.now()-s;for(const k in old)gl[k]=old[k];const o={total:(T/N).toFixed(2),worst:mx.toFixed(1),draws:(dc/N).toFixed(1),spr:G.view.sp.n0||''};for(const k in t)o[k]=(t[k]/N).toFixed(2);return JSON.stringify(o)})()"""
async def case(name,js,each='',n=500,dpr=3):
    async with T('clock',dpr,393,852) as t:
        await t.step(0.4); await t.ev(SET); await t.step(.6); await t.ev("G.layer.toast=()=>{};G.s.tut.hold=1;G.coach.hide();0"); await t.ev(js+';0'); await t.step(.4); print(name.ljust(22),await t.ev(M.replace('NN',str(n)).replace('EACH',each)))
async def main():
    await case('calm','')
    await case('tapping + flow 90',"G.core.flow=90;G.beat.judge=()=>2","if(i%24===0){const A=G.at();G.tapAt(A[0],A[1])}if(i%60===0)G.core.flow=90")
    await case('meltdown + swarm',"G.core.flow=99.6;G.play.startEvent('swarm')","if(i%12===0){const A=G.at();G.tapAt(A[0],A[1])}G.play.fever=9")
    await case('packet flood',"G.play.startEvent('flood')","if(i%100===0&&G.play.ev)G.play.ev.t=0")
    await case('big Run',"G.play.chg=1;G.run()","if(!G.running){G.play.chg=1;G.run()}")
    await case('cat napping',"G.stage.cat.t=-1","")
run(main)
