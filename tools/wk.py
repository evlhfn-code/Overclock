# Loads a built game in WebKitGTK (same engine family as iOS), runs a list of steps, saves snapshots to shots/.
# xvfb-run -a /usr/bin/python3 tools/wk.py clock '[["js","G.save()",500],["snap","name",300]]'     (script or picture, what, wait in ms)
import gi,sys,os,json
gi.require_version('Gtk','3.0'); gi.require_version('WebKit2','4.1')
from gi.repository import Gtk,WebKit2,GLib
import cairo
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.makedirs(ROOT+'/shots',exist_ok=True)
game=sys.argv[1]; steps=json.loads(sys.argv[2]) if len(sys.argv)>2 else []
win=Gtk.OffscreenWindow(); win.set_default_size(390,844)
ucm=WebKit2.UserContentManager(); ucm.register_script_message_handler('t')
ucm.add_script(WebKit2.UserScript("window.onerror=(m,s,l,c,e)=>{window.webkit.messageHandlers.t.postMessage('ERR '+m+' '+l+':'+c+' '+(e&&e.stack||''))};const _e=console.error;console.error=(...a)=>{window.webkit.messageHandlers.t.postMessage('CON '+a.map(x=>x&&x.stack||String(x)).join(' '));_e(...a)};",WebKit2.UserContentInjectedFrames.TOP_FRAME,WebKit2.UserScriptInjectionTime.START,None,None))
def msg(m,r):
    v=r.get_js_value().to_string(); print(v[:1500]); sys.stdout.flush()
ucm.connect('script-message-received::t',msg)
v=WebKit2.WebView.new_with_user_content_manager(ucm); st=v.get_settings(); st.set_enable_webgl(True); st.set_enable_webaudio(True); st.set_allow_file_access_from_file_urls(True); st.set_property('hardware-acceleration-policy',WebKit2.HardwareAccelerationPolicy.ALWAYS); st.set_enable_write_console_messages_to_stdout(False)
win.add(v); win.show_all(); v.load_uri(f'file://{ROOT}/build/{game}/index.html')
i=[0]
def snap(name,cb):
    def done(w,res):
        try: s=w.get_snapshot_finish(res); s.write_to_png(f'{ROOT}/shots/{name}.png'); print('snap',name,s.get_width(),s.get_height())
        except Exception as e: print('snapfail',e)
        cb()
    v.get_snapshot(WebKit2.SnapshotRegion.VISIBLE,WebKit2.SnapshotOptions.NONE,None,done)
def nxt():
    if i[0]>=len(steps): Gtk.main_quit(); return False
    k,a,d=steps[i[0]]; i[0]+=1
    if k=='js':
        v.evaluate_javascript(a,-1,None,None,None,None); GLib.timeout_add(d,nxt)
    else: snap(a,lambda: GLib.timeout_add(d,nxt))
    return False
GLib.timeout_add(9000,nxt); GLib.timeout_add(170000,Gtk.main_quit); Gtk.main()
