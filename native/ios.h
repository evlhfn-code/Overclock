// Minimal hand-written declarations (no Apple SDK is available on this machine).
#pragma once
typedef __typeof__(sizeof(0)) size_t;
typedef _Bool BOOL;
#define YES ((BOOL)1)
#define NO ((BOOL)0)
#define nil ((id)0)
typedef long NSInteger; typedef unsigned long NSUInteger; typedef double CGFloat; typedef double NSTimeInterval;
typedef unsigned short unichar;
typedef struct { CGFloat x, y; } CGPoint; typedef struct { CGFloat width, height; } CGSize;
typedef struct { CGPoint origin; CGSize size; } CGRect;
typedef struct objc_selector *SEL; 
typedef struct _NSZone NSZone;
@class NSString, NSMethodSignature, NSInvocation, NSDictionary, NSArray, NSData, NSError, NSURL, NSNumber;
@protocol NSObject
- (BOOL)respondsToSelector:(SEL)s;
@end
@protocol NSCopying @end
__attribute__((objc_root_class)) @interface NSObject <NSObject> { Class isa; }
+ (instancetype)alloc; - (instancetype)init; + (instancetype)new; + (Class)class;
+ (BOOL)respondsToSelector:(SEL)s;
- (BOOL)isKindOfClass:(Class)c;
- (void)setValue:(id)v forKey:(NSString *)k;
- (id)valueForKey:(NSString *)k;
@end
@interface NSString : NSObject <NSCopying>
@property(readonly) NSUInteger length;
- (unichar)characterAtIndex:(NSUInteger)i;
- (NSString *)substringFromIndex:(NSUInteger)i;
- (BOOL)isEqualToString:(NSString *)s;
- (NSString *)stringByAppendingString:(NSString *)s;
- (NSString *)stringByAppendingPathComponent:(NSString *)s;
- (double)doubleValue; - (NSInteger)integerValue;
- (instancetype)initWithData:(NSData *)d encoding:(NSUInteger)e;
+ (instancetype)stringWithContentsOfFile:(NSString *)p encoding:(NSUInteger)e error:(NSError **)err;
- (BOOL)writeToFile:(NSString *)p atomically:(BOOL)a encoding:(NSUInteger)e error:(NSError **)err;
- (NSData *)dataUsingEncoding:(NSUInteger)e;
@end
@interface NSArray : NSObject
@property(readonly) NSUInteger count;
- (id)objectAtIndex:(NSUInteger)i;
+ (instancetype)arrayWithObject:(id)o;
@end
@interface NSDictionary : NSObject @end
@interface NSData : NSObject @end
@interface NSError : NSObject @end
@interface NSURL : NSObject
- (NSURL *)URLByDeletingLastPathComponent;
+ (NSURL *)URLWithString:(NSString *)s;
@end
@interface NSBundle : NSObject
+ (NSBundle *)mainBundle;
- (NSURL *)URLForResource:(NSString *)n withExtension:(NSString *)e;
@end
@interface NSJSONSerialization : NSObject
+ (NSData *)dataWithJSONObject:(id)o options:(NSUInteger)opt error:(NSError **)e;
@end
extern NSArray *NSSearchPathForDirectoriesInDomains(NSUInteger dir, NSUInteger mask, BOOL expand);
extern SEL NSSelectorFromString(NSString *s);
extern Class NSClassFromString(NSString *s);
// UIKit
@interface UIColor : NSObject
+ (UIColor *)colorWithRed:(CGFloat)r green:(CGFloat)g blue:(CGFloat)b alpha:(CGFloat)a;
@end
@interface UIResponder : NSObject @end
@interface UIView : UIResponder
@property(nonatomic) CGRect frame; @property(nonatomic, readonly) CGRect bounds;
@property(nonatomic) NSUInteger autoresizingMask; @property(nonatomic, strong) UIColor *backgroundColor; @property(nonatomic) BOOL opaque;
- (void)addSubview:(UIView *)v;
@end
@interface UIViewController : UIResponder
@property(nonatomic, strong) UIView *view;
- (void)viewDidLoad; - (void)viewDidAppear:(BOOL)a;
- (void)setNeedsUpdateOfScreenEdgesDeferringSystemGestures;
@end
@interface UIScene : UIResponder @end
@interface UIWindowScene : UIScene @end
@interface UIWindow : UIView
- (instancetype)initWithWindowScene:(UIWindowScene *)s;
@property(nonatomic, strong) UIViewController *rootViewController;
- (void)makeKeyAndVisible;
@end
@interface UIScrollView : UIView
@property(nonatomic) BOOL scrollEnabled; @property(nonatomic) BOOL bounces; @property(nonatomic) NSInteger contentInsetAdjustmentBehavior;
@property(nonatomic) BOOL delaysContentTouches;
@end
@class UISceneSession, UISceneConnectionOptions, NSSet, UISceneConfiguration;
@protocol UIApplicationDelegate <NSObject> @end
@protocol UIWindowSceneDelegate <NSObject> @end
@interface UIApplication : UIResponder
+ (UIApplication *)sharedApplication;
@property(nonatomic) BOOL idleTimerDisabled;
@end
@interface UIPasteboard : NSObject
+ (UIPasteboard *)generalPasteboard;
@property(nonatomic, copy) NSString *string;
@end
@interface UIFeedbackGenerator : NSObject - (void)prepare; @end
@interface UIImpactFeedbackGenerator : UIFeedbackGenerator
- (instancetype)initWithStyle:(NSInteger)s; - (void)impactOccurredWithIntensity:(CGFloat)i;
@end
@interface UISelectionFeedbackGenerator : UIFeedbackGenerator - (void)selectionChanged; @end
@interface UINotificationFeedbackGenerator : UIFeedbackGenerator - (void)notificationOccurred:(NSInteger)t; @end
extern int UIApplicationMain(int argc, char **argv, NSString *p, NSString *d);
// WebKit
@protocol WKScriptMessageHandler <NSObject> @end
@protocol WKNavigationDelegate <NSObject> @end
@interface WKScriptMessage : NSObject @property(nonatomic, readonly) id body; @end
@interface WKUserScript : NSObject
- (instancetype)initWithSource:(NSString *)s injectionTime:(NSInteger)t forMainFrameOnly:(BOOL)m;
@end
@interface WKUserContentController : NSObject
- (void)addUserScript:(WKUserScript *)s; - (void)removeAllUserScripts;
- (void)addScriptMessageHandler:(id<WKScriptMessageHandler>)h name:(NSString *)n;
@end
@interface WKPreferences : NSObject @end
@interface WKWebViewConfiguration : NSObject
@property(nonatomic, strong) WKUserContentController *userContentController;
@property(nonatomic, strong) WKPreferences *preferences;
@property(nonatomic) NSUInteger mediaTypesRequiringUserActionForPlayback;
@property(nonatomic) BOOL allowsInlineMediaPlayback;
@end
@interface WKWebView : UIView
- (instancetype)initWithFrame:(CGRect)f configuration:(WKWebViewConfiguration *)c;
@property(nonatomic, readonly) UIScrollView *scrollView;
@property(nonatomic, weak) id<WKNavigationDelegate> navigationDelegate;
@property(nonatomic) BOOL allowsLinkPreview; @property(nonatomic) BOOL allowsBackForwardNavigationGestures;
- (id)loadFileURL:(NSURL *)u allowingReadAccessToURL:(NSURL *)r;
- (void)evaluateJavaScript:(NSString *)s completionHandler:(id)h;
@end
// CoreHaptics
@interface CHHapticEngine : NSObject
- (instancetype)initAndReturnError:(NSError **)e;
- (BOOL)startAndReturnError:(NSError **)e;
- (BOOL)playPatternFromData:(NSData *)d error:(NSError **)e;
@property(nonatomic) BOOL playsHapticsOnly; @property(nonatomic) BOOL autoShutdownEnabled;
@end
