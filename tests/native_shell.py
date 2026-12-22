# The packed app inside a stand-in for the iOS shell (Safari's engine): opens a save from version 1.0, plays a bit of everything,
# gets killed and opened again. Every message to the phone (saves, haptics, status bar) is checked against what native/main.m accepts.
from lib import *
o=webkit('shell.py',release(),ROOT+'/tests/native_shell.json',env={'SAVE0':ROOT+'/tests/saves/1.0.json'})
check('all valid' in o,'the app sent something the iOS shell does not know'); check('ERR' not in o and 'CON' not in o,'errors on the page')
a=re.search(r'played: runs=(\d+) lv=(\d+) jobs=(\d+) opened=(\d+)',o); b=re.search(r'reopened: old=\w+ runs=(\d+) lv=(\d+) jobs=(\d+) opened=(\d+)',o); check(a and b and a.groups()==b.groups(),f'something was lost when the app was killed: {a and a.groups()} {b and b.groups()}')
sys.exit(1 if FAILED else 0)
