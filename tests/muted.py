# The game opens without a sound, every time. One tap on the key of the monitor turns it on, and the beat works either way
from lib import *
PEAK="""(async()=>{const S=G.synth,c=S.ctx;if(!window.an){window.an=c.createAnalyser();an.fftSize=2048;S.out.connect(an)}const b=new Float32Array(2048);let m=0;for(let i=0;i<30;i++){an.getFloatTimeDomainData(b);for(const x of b)m=Math.max(m,Math.abs(x));if(i===8)G.sfx.pass();await new Promise(r=>setTimeout(r,30))}return m})()"""
async def main():
    async with T('clock',1) as t:
        await t.step(.5); await t.ev(SET); await t.ev(QUIET); await t.g.touchscreen.tap(195,340); await t.g.wait_for_timeout(300); await t.step(.5)
        check(not await t.ev('G.snd') and await t.ev("G.ui.sndB.classList.contains('off')"),'a new game does not open muted'); check(await t.ev('G.synth.ctx.state')=='running','the synth is not running, so the beat would drift from the song')
        p=await t.ev(PEAK); check(p==0,f'muted, but there is a sound: {p}'); n=await t.ev('G.synth.beats.length'); check(n>0 and await t.ev('G.beat.now()[0]>0'),'no beat while muted'); print('muted: peak',p,', beats known',n)
        await t.tap('#snd'); await t.step(.3); p=await t.ev(PEAK); check(await t.ev('G.snd') and p>.01,f'no sound after the tap: {p}'); print('after one tap: peak',round(p,3))
        await t.ev('G.away=Date.now()-2e4;G.resume();0'); check(await t.ev('G.snd'),'a short look at another app should not mute it'); await t.ev('G.away=Date.now()-9e4;G.resume();0'); await t.step(.2); check(not await t.ev('G.snd'),'not muted when opened again after a while')
        await t.ev('G.sound(true);G.save();0'); await t.g.reload(); await t.g.wait_for_function('window.G'); await t.g.wait_for_timeout(300); check(not await t.ev('G.snd'),'not muted after a restart')
        await t.ev('G.s.set.hush=false;G.save();0'); await t.g.reload(); await t.g.wait_for_function('window.G'); await t.g.wait_for_timeout(300); check(await t.ev('G.snd'),'the setting to open with sound does nothing'); print('restart, away and the setting: checked')
run(main)
