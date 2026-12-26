# Builds the test page and runs the tests side by side, the longest first. Each one can also be run alone: python3 tests/films.py
#   python3 tests/run.py                 the quick set, before every commit (about 2 minutes on 4 cores)
#   python3 tests/run.py all             everything that can pass or fail, before a build goes to a phone (about 15 minutes on 4 cores)
#   python3 tests/run.py films calls     only these
# What each test printed is in build/logs/.
import json,os,subprocess,sys,time
from concurrent.futures import ThreadPoolExecutor
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PY=sys.executable; N=lambda f:['node','tools/run.mjs',f]; P=lambda f,*a:[PY,f'tests/{f}.py',*a]
QUICK={'lint':['npx','eslint','clock','void','shared'],'content':N('tests/content.mjs'),'rules':N('tests/rules.mjs'),'damaged':N('tests/damaged_saves.mjs'),'pairs':N('tests/pairs.mjs'),'old_saves':P('old_saves'),'stray_words':P('stray_words'),'calls':P('calls'),'muted':P('muted'),'films':P('films'),'deep':P('deep'),'night_kill':P('night_kill'),'chaos':P('chaos','45','1'),'chaos_night':P('chaos_night','30')}
MORE={'tutorial':P('tutorial'),'build_day':P('build_day'),'forum':P('forum'),'room_phone':P('room','phone'),'room_things':P('room','everything'),'room_keys':P('room','keys'),'chaos_events':P('chaos','80','2','events'),'chaos_release':P('chaos','80','3','all','release'),'chaos_void':P('chaos','40','1','void'),'chaos_games':P('chaos_games'),'night_play':P('night_play'),'old_ios':P('old_ios'),'safe':P('safe'),'weather':P('weather'),'december':P('december'),'slow_phone':P('slow_phone'),'idle':P('idle'),'leak':P('leak'),'sound':P('sound'),'native_shell':P('native_shell'),'safari':P('safari'),'web_save':P('chromebook','save'),'web_keys':P('chromebook','keys'),'web_games':P('chromebook','games'),'web_sizes':P('chromebook','sizes')}
ALONE={'frame_rate':P('frame_rate'),'drag_sync':P('drag_sync'),'beat_tape':P('beat_tape')} # these measure real time, so nothing else may run next to them
want=sys.argv[1:]; every={**QUICK,**MORE,**ALONE}
todo=QUICK if not want else every if want==['all'] else {k:every[k] for k in want if k in every}
for k in want:
    if k!='all' and k not in every: sys.exit(f'no test called {k}. There are: '+' '.join(every))
os.makedirs(R+'/build/logs',exist_ok=True)
for g in ('clock',)+(('void',) if 'chaos_void' in todo else ()): subprocess.run(['node','tools/build.mjs',g,'dev'],cwd=R,check=True)
bad=[]; T=R+'/build/logs/times.json'; last=json.load(open(T)) if os.path.exists(T) else {} # how long each one took the last time
def one(k):
    t=time.time()
    try: r=subprocess.run(todo[k],cwd=R,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,timeout=600); out,code=r.stdout,r.returncode
    except subprocess.TimeoutExpired as e: out,code=(e.stdout or b'').decode(errors='replace') if isinstance(e.stdout,bytes) else (e.stdout or ''),'timeout'
    open(f'{R}/build/logs/{k}.txt','w').write(out); skip='SKIPPED' in out
    print(('skip' if skip else 'ok  ' if code==0 else 'FAIL'),k.ljust(14),f'{time.time()-t:5.0f} s',flush=True)
    last[k]=round(time.time()-t); json.dump(last,open(T,'w'))
    if code!=0: bad.append(k); print('\n'.join('       '+l[:300] for l in out.strip().split('\n')[-6:]),flush=True)
with ThreadPoolExecutor(max(2,(os.cpu_count() or 2)-1)) as ex: list(ex.map(one,sorted([k for k in todo if k not in ALONE],key=lambda k:-last.get(k,999))))
for k in todo:
    if k in ALONE: one(k)
print(f'{len(todo)-len(bad)} of {len(todo)} passed'+(', failed: '+' '.join(bad) if bad else '')); sys.exit(1 if bad else 0)
