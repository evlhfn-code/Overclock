# python3 tools/pack.py clock            builds Overclock for release and writes dist/Overclock.ipa (unsigned)
# python3 tools/pack.py clock --native   also compiles native/main.m again (needs clang and lld), otherwise native/prebuilt is used
# Raise the build number in VERS for every build that goes to a phone, and VER in clock/data.js with it.
import os,plistlib,shutil,subprocess,sys,zipfile,time
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=R+'/dist'; os.makedirs(OUT,exist_ok=True)
APPS={'void':('Voidmunch','app.incremental.voidmunch','0x23122e'),'clock':('Overclock','app.incremental.overclock','0x1b1814')}
VERS={'void':('1.0','1'),'clock':('3.0','7')}
NATIVE='--native' in sys.argv; ONLY=[a for a in sys.argv[1:] if a!='--native'] or list(APPS)
def plist(name,bid,ver,num):
    P='UIInterfaceOrientationPortrait'
    return {'CFBundleDevelopmentRegion':'en','CFBundleDisplayName':name,'CFBundleName':name,'CFBundleExecutable':name,'CFBundleIdentifier':bid,'CFBundleInfoDictionaryVersion':'6.0','CFBundlePackageType':'APPL','CFBundleShortVersionString':ver,'CFBundleVersion':num,'CFBundleSupportedPlatforms':['iPhoneOS'],
     'LSRequiresIPhoneOS':True,'MinimumOSVersion':'15.0','UIDeviceFamily':[1,2],'UIRequiredDeviceCapabilities':['arm64'],
     'CFBundleIcons':{'CFBundlePrimaryIcon':{'CFBundleIconFiles':['AppIcon60x60'],'CFBundleIconName':'AppIcon'}},'CFBundleIcons~ipad':{'CFBundlePrimaryIcon':{'CFBundleIconFiles':['AppIcon60x60','AppIcon76x76','AppIcon83.5x83.5'],'CFBundleIconName':'AppIcon'}},
     'UILaunchScreen':{},'UIUserInterfaceStyle':'Dark','UISupportedInterfaceOrientations':[P],'UISupportedInterfaceOrientations~ipad':[P,P+'UpsideDown'],'UIRequiresFullScreen':True,'UIStatusBarHidden':True,'UIViewControllerBasedStatusBarAppearance':True,
     'UIFileSharingEnabled':True,'LSSupportsOpeningDocumentsInPlace':True,'CADisableMinimumFrameDurationOnPhone':True,'LSApplicationCategoryType':'public.app-category.games','GCSupportsGameMode':True,'ITSAppUsesNonExemptEncryption':False,
     'UIApplicationSceneManifest':{'UIApplicationSupportsMultipleScenes':False,'UISceneConfigurations':{'UIWindowSceneSessionRoleApplication':[{'UISceneConfigurationName':'Default Configuration','UISceneDelegateClassName':'SceneDelegate'}]}}}
for g,(name,bid,bg) in APPS.items():
    if g not in ONLY: continue
    subprocess.run(['node','tools/build.mjs',g],cwd=R,check=True,stdout=subprocess.DEVNULL)
    st=f'{R}/stage/{name}'; shutil.rmtree(st,ignore_errors=True); app=f'{st}/Payload/{name}.app'; os.makedirs(app)
    exe=f'{R}/native/prebuilt/{name}'
    if NATIVE: subprocess.run([R+'/native/build.sh',bg,exe],check=True)
    shutil.copy(exe,f'{app}/{name}'); os.chmod(f'{app}/{name}',0o755)
    shutil.copy(f'{R}/build/{g}/index.html',app)
    im=Image.open(f'{R}/icons/{g}.png').convert('RGB')
    for f,s in (('AppIcon60x60@2x',120),('AppIcon60x60@3x',180),('AppIcon76x76@2x~ipad',152),('AppIcon83.5x83.5@2x~ipad',167)): im.resize((s,s),Image.LANCZOS).save(f'{app}/{f}.png')
    d=plist(name,bid,*VERS[g]); d['CFBundleIcons']['CFBundlePrimaryIcon'].pop('CFBundleIconName'); d['CFBundleIcons~ipad']['CFBundlePrimaryIcon'].pop('CFBundleIconName') # no asset catalog, loose files only
    with open(app+'/Info.plist','wb') as f: plistlib.dump(d,f,fmt=plistlib.FMT_BINARY)
    open(app+'/PkgInfo','w').write('APPL????')
    ipa=f'{OUT}/{name}.ipa'; os.path.exists(ipa) and os.remove(ipa); now=time.localtime()[:6]
    with zipfile.ZipFile(ipa,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        def d_(n): i=zipfile.ZipInfo(n,now); i.create_system=3; i.external_attr=(0o40755<<16)|0x10; z.writestr(i,'')
        d_('Payload/'); d_(f'Payload/{name}.app/')
        for f in sorted(os.listdir(app)):
            i=zipfile.ZipInfo(f'Payload/{name}.app/{f}',now); i.create_system=3; i.compress_type=zipfile.ZIP_DEFLATED; i.external_attr=(0o100755 if f==name else 0o100644)<<16; z.writestr(i,open(f'{app}/{f}','rb').read())
    print(os.path.relpath(ipa,R),' '.join(VERS[g]),os.path.getsize(ipa),'bytes')
