# Pretends to be the native iOS shell in WebKitGTK: same message names, same save injection, same reload rules as native/main.m.
# Used by tests/native_shell.py. SAVE0=file starts with that save.
import gi,sys,json,collections,os
gi.require_version('Gtk','3.0'); gi.require_version('WebKit2','4.1')
from gi.repository import Gtk,WebKit2,GLib
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); game=sys.argv[1]; st={'save':open(os.environ['SAVE0']).read() if os.environ.get('SAVE0') else '','clip':'','loads':0,'reloads':0}; cnt=collections.Counter(); bad=[]; notes=[]
win=Gtk.OffscreenWindow(); win.set_default_size(393,852); ucm=WebKit2.UserContentManager()
for n in('n','t'): ucm.register_script_message_handler(n)
T=WebKit2.UserContentInjectedFrames.TOP_FRAME; S=WebKit2.UserScriptInjectionTime.START
LOG="window.onerror=(m,s,l,c,e)=>{window.webkit.messageHandlers.t.postMessage('ERR '+m+' '+(e&&e.stack||''))};const _e=console.error;console.error=(...a)=>{window.webkit.messageHandlers.t.postMessage('CON '+a.map(x=>x&&x.stack||String(x)).join(' '))};"
def inject():
    ucm.remove_all_scripts(); ucm.add_script(WebKit2.UserScript(LOG,T,S,None,None)); ucm.add_script(WebKit2.UserScript("window.__NATIVE={save:("+json.dumps([st['save']],ensure_ascii=False)+")[0]};",T,S,None,None))
def load(): st['loads']+=1; v.load_uri(f'file://{ROOT}/build/{game}/index.html')
def js(s): v.evaluate_javascript(s,-1,None,None,None,None)
def ahap(a):
    p=json.loads(a); assert p['Version']==1
    for q in p['Pattern']:
        if 'Event' in q:
            e=q['Event']; assert e['EventType'] in('HapticTransient','HapticContinuous'); assert e['Time']>=0
            if e['EventType']=='HapticContinuous': assert 0<e['EventDuration']<=30
            for k in e['EventParameters']: assert k['ParameterID'] in('HapticIntensity','HapticSharpness') and 0<=k['ParameterValue']<=1,k
        else:
            c=q['ParameterCurve']; assert c['ParameterID']=='HapticIntensityControl'; pts=c['ParameterCurveControlPoints']; assert 0<len(pts)<=16; assert all(0<=k['ParameterValue']<=1 for k in pts); assert [k['Time'] for k in pts]==sorted(k['Time'] for k in pts)
def native(m,r):
    b=r.get_js_value()
    if not b.is_string(): bad.append('non-string'); return
    s=b.to_string(); k,a=s[0],s[1:]; cnt[k]+=1
    try:
        if k=='h': assert a[0] in '01234' and 0<=float(a[1:])<=1,a
        elif k=='t': assert a==''
        elif k=='n': assert a in('0','1','2'),a
        elif k=='a': ahap(a)
        elif k=='s': json.loads(a); st['save']=a
        elif k=='c': st['clip']=a
        elif k=='p': js("window.__paste&&__paste(("+json.dumps([st['clip']])+")[0])")
        elif k=='k': assert a in('0','1')
        elif k=='r': st['reloads']+=1; inject(); load()
        else: bad.append('unknown '+s[:40])
    except Exception as e: bad.append(k+' '+repr(e)[:200]+' '+a[:160])
def log(m,r):
    s=r.get_js_value().to_string(); notes.append(s); print('  ',s[:700]); sys.stdout.flush()
ucm.connect('script-message-received::n',native); ucm.connect('script-message-received::t',log)
v=WebKit2.WebView.new_with_user_content_manager(ucm); se=v.get_settings(); se.set_enable_webgl(True); se.set_enable_webaudio(True); se.set_allow_file_access_from_file_urls(True); se.set_property('hardware-acceleration-policy',WebKit2.HardwareAccelerationPolicy.ALWAYS)
win.add(v); win.show_all(); inject(); load()
steps=json.loads(open(sys.argv[2]).read()); i=[0]
def nxt():
    if i[0]>=len(steps): print('messages',dict(cnt),'loads',st['loads'],'reloads',st['reloads'],'save bytes',len(st['save']),'BAD' if bad else 'all valid',bad[:5]); Gtk.main_quit(); return False
    k,a,d=steps[i[0]]; i[0]+=1
    if k=='js': js(a)
    elif k=='quit': inject(); load()     # app killed and opened again: only what was saved comes back
    elif k=='note': print(a,'| saves so far',cnt['s'],'| save t',(json.loads(st['save'])['t'] if st['save'] else None))
    elif k=='clip': st['clip']=a
    sys.stdout.flush(); GLib.timeout_add(d,nxt); return False
GLib.timeout_add(7000,nxt); GLib.timeout_add(200000,Gtk.main_quit); Gtk.main()
