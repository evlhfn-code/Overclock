import os
o=os.path.join(os.path.dirname(os.path.abspath(__file__)),'stubs')
def tbd(path,install,syms=(),classes=()):
    os.makedirs(os.path.dirname(path),exist_ok=True)
    s="--- !tapi-tbd\ntbd-version:     4\ntargets:         [ arm64-ios ]\ninstall-name:    '%s'\ncurrent-version: 1\ncompatibility-version: 1\nexports:\n  - targets:         [ arm64-ios ]\n"%install
    if syms: s+="    symbols:         [ %s ]\n"%', '.join("'%s'"%x for x in syms)
    if classes: s+="    objc-classes:    [ %s ]\n"%', '.join(classes)
    s+="...\n"; open(path,'w').write(s)
def fw(n,syms=(),classes=()): tbd(f"{o}/System/Library/Frameworks/{n}.framework/{n}.tbd",f"/System/Library/Frameworks/{n}.framework/{n}",syms,classes)
tbd(f"{o}/usr/lib/libSystem.tbd","/usr/lib/libSystem.B.dylib",['dyld_stub_binder','___stack_chk_fail','___stack_chk_guard','_memset','_memcpy','_bzero'])
arc=['objc_msgSend','objc_msgSendSuper2','objc_getClass','sel_registerName','objc_retain','objc_release','objc_autorelease','objc_autoreleaseReturnValue','objc_retainAutorelease','objc_retainAutoreleaseReturnValue','objc_retainAutoreleasedReturnValue','objc_unsafeClaimAutoreleasedReturnValue','objc_claimAutoreleasedReturnValue','objc_storeStrong','objc_storeWeak','objc_loadWeakRetained','objc_destroyWeak','objc_initWeak','objc_alloc','objc_alloc_init','objc_opt_new','objc_opt_class','objc_opt_isKindOfClass','objc_opt_respondsToSelector','objc_opt_self','objc_autoreleasePoolPush','objc_autoreleasePoolPop','objc_setProperty_nonatomic','objc_setProperty_nonatomic_copy','objc_setProperty_atomic','objc_getProperty','objc_enumerationMutation','_objc_empty_cache','_objc_empty_vtable']
arc+=['objc_retain_x%d'%i for i in list(range(0,9))+list(range(19,29))]+['objc_release_x%d'%i for i in list(range(0,9))+list(range(19,29))]
tbd(f"{o}/usr/lib/libobjc.tbd","/usr/lib/libobjc.A.dylib",['_'+x for x in arc],['NSObject'])
fw('CoreFoundation',['___CFConstantStringClassReference'],['NSArray','NSDictionary','NSData','NSURL'])
fw('Foundation',['_NSSearchPathForDirectoriesInDomains','_NSSelectorFromString','_NSClassFromString'],['NSString','NSBundle','NSJSONSerialization','NSError'])
fw('UIKit',['_UIApplicationMain'],['UIColor','UIResponder','UIView','UIViewController','UIScene','UIWindowScene','UIWindow','UIScrollView','UIApplication','UIPasteboard','UIImpactFeedbackGenerator','UISelectionFeedbackGenerator','UINotificationFeedbackGenerator'])
fw('WebKit',[],['WKWebView','WKWebViewConfiguration','WKUserContentController','WKUserScript','WKPreferences','WKScriptMessage'])
fw('CoreHaptics',[],['CHHapticEngine'])
