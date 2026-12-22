#import "ios.h"
#ifndef APP_BG
#define APP_BG 0x000000
#endif
extern id objc_msgSend(void);
extern Class objc_getClass(const char *name);
extern SEL sel_registerName(const char *name);
// One-item array, looked up by name so nothing depends on which framework ships NSArray.
static id one(id o){ return [(id)objc_getClass("NSArray") arrayWithObject:o]; }
static UIColor *bg(void){ return [UIColor colorWithRed:((APP_BG>>16)&255)/255.0 green:((APP_BG>>8)&255)/255.0 blue:(APP_BG&255)/255.0 alpha:1]; }

@interface GameVC : UIViewController <WKScriptMessageHandler, WKNavigationDelegate>
@property(nonatomic, strong) WKWebView *web;
@property(nonatomic, strong) WKUserContentController *ucc;
@property(nonatomic, strong) NSString *save;
@property(nonatomic, strong) CHHapticEngine *engine;
@property(nonatomic, strong) UIImpactFeedbackGenerator *g0, *g1, *g2, *g3, *g4;
@property(nonatomic, strong) UISelectionFeedbackGenerator *sel;
@property(nonatomic, strong) UINotificationFeedbackGenerator *note;
- (void)js:(NSString *)s;
@end

@implementation GameVC
- (BOOL)prefersStatusBarHidden { return YES; }
- (NSUInteger)supportedInterfaceOrientations { return 2; }
- (NSUInteger)preferredScreenEdgesDeferringSystemGestures { return 4 | 1; }

- (NSString *)doc:(NSString *)name {
  NSArray *a = NSSearchPathForDirectoriesInDomains(9, 1, YES);
  if (a.count == 0) return nil;
  return [(NSString *)[a objectAtIndex:0] stringByAppendingPathComponent:name];
}
// Hands the last save to the page before any of its code runs.
- (void)inject {
  [self.ucc removeAllUserScripts];
  NSString *s = self.save ? self.save : @"";
  NSData *d = [NSJSONSerialization dataWithJSONObject:one(s) options:0 error:0];
  NSString *j = [[NSString alloc] initWithData:d encoding:4];
  NSString *src = [[@"window.__NATIVE={save:(" stringByAppendingString:j] stringByAppendingString:@")[0]};"];
  [self.ucc addUserScript:[[WKUserScript alloc] initWithSource:src injectionTime:0 forMainFrameOnly:YES]];
}
// ProMotion phones cap web content near 60 fps unless this WebKit preference is off. Skipped when the running iOS has no such switch.
- (void)unlockFrameRate:(WKPreferences *)p {
  static const char *lists[3] = { "_features", "_internalDebugFeatures", "_experimentalFeatures" };
  static const char *sets[3] = { "_setEnabled:forFeature:", "_setEnabled:forInternalDebugFeature:", "_setEnabled:forExperimentalFeature:" };
  SEL keySel = sel_registerName("key");
  for (int i = 0; i < 3; i++) {
    SEL ls = sel_registerName(lists[i]), ss = sel_registerName(sets[i]);
    if (![WKPreferences respondsToSelector:ls] || ![p respondsToSelector:ss]) continue;
    NSArray *fs = ((id (*)(id, SEL))objc_msgSend)([WKPreferences class], ls);
    for (NSUInteger k = 0; k < fs.count; k++) {
      id f = [fs objectAtIndex:k];
      if (![f respondsToSelector:keySel]) continue;
      NSString *key = ((id (*)(id, SEL))objc_msgSend)(f, keySel);
      if (key && [key isEqualToString:@"PreferPageRenderingUpdatesNear60FPSEnabled"]) {
        ((void (*)(id, SEL, BOOL, id))objc_msgSend)(p, ss, NO, f);
        return;
      }
    }
  }
}
- (void)viewDidLoad {
  [super viewDidLoad];
  self.view.backgroundColor = bg();
  self.save = [NSString stringWithContentsOfFile:[self doc:@"save.txt"] encoding:4 error:0];
  if (self.save.length > 40) [self.save writeToFile:[self doc:@"save-backup.txt"] atomically:YES encoding:4 error:0];
  else self.save = [NSString stringWithContentsOfFile:[self doc:@"save-backup.txt"] encoding:4 error:0];

  self.g0 = [[UIImpactFeedbackGenerator alloc] initWithStyle:0];
  self.g1 = [[UIImpactFeedbackGenerator alloc] initWithStyle:1];
  self.g2 = [[UIImpactFeedbackGenerator alloc] initWithStyle:2];
  self.g3 = [[UIImpactFeedbackGenerator alloc] initWithStyle:3];
  self.g4 = [[UIImpactFeedbackGenerator alloc] initWithStyle:4];
  self.sel = [UISelectionFeedbackGenerator new];
  self.note = [UINotificationFeedbackGenerator new];
  self.engine = [[CHHapticEngine alloc] initAndReturnError:0];
  self.engine.playsHapticsOnly = YES;
  self.engine.autoShutdownEnabled = YES;

  WKWebViewConfiguration *c = [WKWebViewConfiguration new];
  self.ucc = [WKUserContentController new];
  [self.ucc addScriptMessageHandler:self name:@"n"];
  [self inject];
  c.userContentController = self.ucc;
  c.mediaTypesRequiringUserActionForPlayback = 0;
  c.allowsInlineMediaPlayback = YES;
  [self unlockFrameRate:c.preferences];

  self.web = [[WKWebView alloc] initWithFrame:self.view.bounds configuration:c];
  self.web.autoresizingMask = 2 | 16;
  self.web.opaque = NO;
  self.web.backgroundColor = bg();
  self.web.navigationDelegate = self;
  self.web.allowsLinkPreview = NO;
  self.web.allowsBackForwardNavigationGestures = NO;
  self.web.scrollView.backgroundColor = bg();
  self.web.scrollView.scrollEnabled = NO;
  self.web.scrollView.bounces = NO;
  self.web.scrollView.contentInsetAdjustmentBehavior = 2;
  self.web.scrollView.delaysContentTouches = NO;
  [self.view addSubview:self.web];
  [self load];
}
- (void)load {
  NSURL *u = [[NSBundle mainBundle] URLForResource:@"index" withExtension:@"html"];
  [self.web loadFileURL:u allowingReadAccessToURL:[u URLByDeletingLastPathComponent]];
}
- (void)js:(NSString *)s { [self.web evaluateJavaScript:s completionHandler:nil]; }
- (void)webViewWebContentProcessDidTerminate:(WKWebView *)w { [self inject]; [self load]; }

- (void)userContentController:(WKUserContentController *)u didReceiveScriptMessage:(WKScriptMessage *)m {
  id b = m.body;
  if (![b isKindOfClass:[NSString class]]) return;
  NSString *s = b;
  if (s.length < 1) return;
  unichar k = [s characterAtIndex:0];
  NSString *a = [s substringFromIndex:1];
  switch (k) {
    case 'h': { // h<style 0-4><intensity>
      if (a.length < 2) return;
      unichar st = [a characterAtIndex:0];
      double v = [[a substringFromIndex:1] doubleValue];
      UIImpactFeedbackGenerator *g = st == '0' ? self.g0 : st == '1' ? self.g1 : st == '2' ? self.g2 : st == '3' ? self.g3 : self.g4;
      [g impactOccurredWithIntensity:v]; [g prepare]; break; }
    case 't': [self.sel selectionChanged]; [self.sel prepare]; break;
    case 'n': [self.note notificationOccurred:[a integerValue]]; break;
    case 'a': { // Core Haptics pattern as AHAP JSON
      if (!self.engine) return;
      if (![self.engine startAndReturnError:0]) return;
      [self.engine playPatternFromData:[a dataUsingEncoding:4] error:0]; break; }
    case 's': self.save = a; [a writeToFile:[self doc:@"save.txt"] atomically:YES encoding:4 error:0]; break;
    case 'c': [UIPasteboard generalPasteboard].string = a; break;
    case 'p': {
      NSString *t = [UIPasteboard generalPasteboard].string;
      NSData *d = [NSJSONSerialization dataWithJSONObject:one(t ? t : @"") options:0 error:0];
      NSString *j = [[NSString alloc] initWithData:d encoding:4];
      [self js:[[@"window.__paste&&__paste((" stringByAppendingString:j] stringByAppendingString:@")[0])"]]; break; }
    case 'k': [UIApplication sharedApplication].idleTimerDisabled = [a isEqualToString:@"1"]; break;
    case 'r': [self inject]; [self load]; break;
  }
}
@end

@interface SceneDelegate : UIResponder <UIWindowSceneDelegate>
@property(nonatomic, strong) UIWindow *window;
@property(nonatomic, strong) GameVC *vc;
@end
@implementation SceneDelegate
- (void)scene:(UIScene *)scene willConnectToSession:(UISceneSession *)s options:(UISceneConnectionOptions *)o {
  if (![scene isKindOfClass:[UIWindowScene class]]) return;
  self.window = [[UIWindow alloc] initWithWindowScene:(UIWindowScene *)scene];
  self.window.backgroundColor = bg();
  self.vc = [GameVC new];
  self.window.rootViewController = self.vc;
  [self.window makeKeyAndVisible];
}
- (void)sceneWillResignActive:(UIScene *)s { [self.vc js:@"window.__pause&&__pause()"]; }
- (void)sceneDidBecomeActive:(UIScene *)s { [self.vc js:@"window.__resume&&__resume()"]; }
@end

@interface AppDelegate : UIResponder <UIApplicationDelegate>
@end
@implementation AppDelegate
- (BOOL)application:(UIApplication *)a didFinishLaunchingWithOptions:(NSDictionary *)o { return YES; }
@end

extern void *objc_autoreleasePoolPush(void); extern void objc_autoreleasePoolPop(void *);
int main(int argc, char **argv) {
  @autoreleasepool { return UIApplicationMain(argc, argv, nil, @"AppDelegate"); }
}
