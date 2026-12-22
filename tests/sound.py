# Renders every song and every sound effect: nothing may be far too loud, silent by accident or broken. Levels are in dB, a peak over 1 clips.
import subprocess
from lib import *
GIVE={'shift':[[0],[2],[3]],'lamp':[[0],[1]],'pair':[[0],[1]],'engine':[[0.5,0.09]],'honk':[[0],[1]],'tap':[[0,0,0],[5,1,0],[40,2,0],[3,0,1]],'sync':[[25],[75]],'card':[[0],[14]],'cardX':[[2,.5],[12,5]],'slam':[[0],[3],[7]],'rank':[[1],[6]],'squash':[[0],[1]],'orb':[[1],[9]],'ghost':[[2]],'crank':[[.1],[.9]],'hit':[[1],[9]],'simon':[[0],[3]],'slice':[[1],[3]],'burst':[[0],[5]],'reveal':[[0],[2],[5]],'flip':[[1],[0]],'blip':[[3]],'pop':[[3],[14]],'buy':[[3]],'notch':[[.5]],'drawer':[[1]],'got':[[0],[1]],'drill':[[1]],'voice':[[65]],'bite':[[0],[5]],'reel':[[2,0],[8,1]],'creak':[[0],[1]],'sonar':[[0],[5]],'dial':[[9],[30]]} # effects that need a value
TOOL={'ratch':[[0],[1],[.5,1]],'snug':[[0],[3]],'creak':[[1]],'tink':[[1],[.7]],'ping':[[0],[9]],'crackle':[[0,0],[1,1]],'puff':[[0],[9]],'blub':[[0],[1]],'squish':[[0],[1]],'klack':[[0],[1,1]],'hum':[[0],[1]],'good':[[0,0],[3,1]]} # the same for Build Day
async def main():
    os.makedirs(ROOT+'/build/sound',exist_ok=True); subprocess.run(['npx','esbuild','tests/sound_page.mjs','--bundle','--format=iife','--outfile=build/sound/page.js','--log-level=error'],cwd=ROOT,check=True); open(ROOT+'/build/sound/index.html','w').write('<script src="page.js"></script>')
    async with async_playwright() as p:
        b=await p.chromium.launch(args=GL); pg=await b.new_page(); pg.on('pageerror',lambda e:fail(str(e)[:300])); await pg.goto(page('sound')); await pg.wait_for_function("document.title==='ok'")
        for id in await pg.evaluate('songs'):
            for h,f,fe,nz in [(.5,.3,0,0)]+([(.95,.95,1,1)] if id in('1','4','6','boss','boss2','night') else []):
                r=await pg.evaluate(f"window.__nz={nz};song('{id}',{h},{f},{fe},{fe})"); print('song',id.ljust(9),'calm ' if not fe else 'loud ',r); check(r['nan']==0 and r['peak']<=1.0 and r['rms']>-40,f'song {id}: {r}')
        for id in ('t_beige','t_rave','t_meow','t_wave','boss'): # Beat Tape in its hot phase, the five loudest of its 19 tapes. Rounding off more than a few peaks would sound harsh
            r=await pg.evaluate(f"tape('{id}',1)"); print('tape',id.ljust(9),'hot  ',r); check(r['nan']==0 and r['over']<.3 and r['peak']<1.6,f'tape {id}: {r}')
        N=await pg.evaluate('names'); out=[]
        for k in N:
            for a in GIVE.get(k,[[]]):
                try: r=await pg.evaluate("([k,a])=>fx(k,a)",[k,a])
                except Exception as e: fail(f'effect {k}{a} breaks, does it need a value in GIVE? '+str(e)[:160]); continue
                out.append((r['loud'],k,a,r['peak'])); check(r['nan']==0 and r['peak']<=1.0,f'effect {k}{a}: {r}')
        for k in await pg.evaluate('tools'):
            for a in TOOL.get(k,[[]]):
                try: r=await pg.evaluate("([k,a])=>tool(k,a)",[k,a])
                except Exception as e: fail(f'Build Day {k}{a} breaks, does it need a value in TOOL? '+str(e)[:160]); continue
                out.append((r['loud'],'bd '+k,a,r['peak'])); check(r['nan']==0 and r['peak']<=1.0 and r['loud']>-60,f'Build Day {k}{a}: {r}')
        for n in (0,2,5): r=await pg.evaluate(f'shop({n})'); print('shop',n,'players',r); check(r['nan']==0 and r['peak']<=1.0 and r['rms']>-40,f'the radio in the workshop: {r}')
        out.sort(); print(len(out),'effects, quietest',[(k,a,l) for l,k,a,q in out[:6]]); print('loudest',[(k,a,l,q) for l,k,a,q in out[-6:]]); await b.close()
run(main)
