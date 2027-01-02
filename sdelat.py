#!/usr/bin/env python3
"""
"Телефон": our look and language for CarLink 1.1.2 (F-e-n-y-x/CarLink, GNU AGPL v3).
Takes the author's release program, changes names, words, colours, font and icon, removes what a single car does
not need, and builds it again. The connection itself is not touched.
Usage: sdelat.py <unpacked by apktool d> <Inter fonts dir>
"""
import re,sys,os,glob,shutil,struct
D,F=sys.argv[1],sys.argv[2];H=os.path.dirname(os.path.abspath(__file__));NEW='uz.myscreen.phone';OLD='com.carlink.app'
rd=lambda f:open(f,encoding='utf8').read()
def wr(f,t):
    os.makedirs(os.path.dirname(f),exist_ok=True);open(f,'w',encoding='utf8').write(t)
def one(f,a,b,n=1):
    t=rd(f);assert t.count(a)==n,(f,a[:70],t.count(a));wr(f,t.replace(a,b))
def find(name):
    l=[f for f in glob.glob(D+'/smali*/**/'+glob.escape(name),recursive=True)];assert len(l)==1,(name,l);return l[0]
smali=glob.glob(D+'/smali*/com/carlink/**/*.smali',recursive=True)
# ---- words
ru={}
for f in('teksty-1.txt','teksty-2.txt','teksty-3.txt'):
    for l in open(H+'/'+f,encoding='utf8'):
        k,v=l.rstrip('\n').split('|',1);ru[k.replace('~','carlink_')]=v
ru['carlink_about_updates_unsupported']='Обновляется вместе с "Мой экран"'
esc=lambda s:s.replace('&','&amp;').replace('<','&lt;').replace('"','\\"').replace("'","\\'")
KEEP=re.compile(r'carlink_about_(licenses|credits|lic_|credit_)')
used=set()
def words(m):
    k,a,v=m[1],m[2],m[3]
    if k in ru: used.add(k);f=' formatted="false"' if 'formatted' in a else '';return f'<string name="{k}"{f}>{esc(ru[k])}</string>'
    if 'CarLink' in v and not KEEP.match(k): v=v.replace('CarLink','Телефон')
    return f'<string name="{k}"{a}>{v}</string>'
f=D+'/res/values/strings.xml';wr(f,re.sub(r'<string name="([^"]+)"([^>]*)>(.*?)</string>',words,rd(f),flags=re.S))
def many(m):
    k='PL '+m[1]
    if k not in ru: return m[0]
    used.add(k);return f'<plurals name="{m[1]}">\n        <item quantity="other">{esc(ru[k])}</item>\n        <item quantity="one">{esc(ru[k])}</item>\n        <item quantity="few">{esc(ru[k])}</item>\n        <item quantity="many">{esc(ru[k])}</item>\n    </plurals>'
f=D+'/res/values/plurals.xml';wr(f,re.sub(r'<plurals name="([^"]+)">(.*?)</plurals>',many,rd(f),flags=re.S))
print('words',len(used),'not in the program:',sorted(set(ru)-used))
for d in glob.glob(D+'/res/values-*'):
    if re.fullmatch(r'values-(es|fr|pt|sl|en)(-r\w+)?',os.path.basename(d)):
        for n in('strings.xml','plurals.xml'):
            if os.path.exists(d+'/'+n): os.remove(d+'/'+n)
        if not os.listdir(d): os.rmdir(d)
# ---- colours: black, our cards, our accent
C={'0D0D0E':'000000','161618':'1A1A1A','202023':'2A2A2A','2A2A2D':'2A2A2A','F2F2F0':'F2F2F2','9C9C97':'9A9A9A','66665F':'666666','3E6AE1':'3A4D8F','7C9BFF':'B8C4F8','08080A':'000000',
 '121213':'000000','5BD6F0':'B8C4F8','03222B':'1B2850','12343E':'26345C','BFF2FB':'DDE3FF','0C1016':'000000','07090D':'000000','24282D':'1A1A1A','1B1E24':'1A1A1A','12161C':'121212','2C3036':'2A2A2A',
 '16324A':'000000','111A26':'000000','A9B3C0':'9A9A9A','EEF2F6':'F2F2F2','2A2F37':'2A2A2A','6E7884':'666666','8A95A3':'9A9A9A','9DB8FF':'B8C4F8','0E141B':'000000'}
def s32(v): return v-(1<<32) if v>>31 else v
def hx(v,suf=''): return ('-' if v<0 else '')+hex(abs(v))+suf
M={}
for a,b in C.items():
    for al in('FF','DB'):
        x,y=s32(int(al+a,16)),s32(int(al+b,16));M[hx(x)]=hx(y);M[hx(x<<32,'L')]=hx(y<<32,'L')
M['0x337c9bff']='0x33b8c4f8';n=0
pat=re.compile(r'(const(?:-wide)?(?:/high16|/32)? [vp]\d+, )(-?0x[0-9a-f]+L?)\b')
for f in smali:
    t=rd(f);c=0
    def col(m):
        global n
        if m[2] in M: n+=1;return re.sub(r'/high16|/32','',m[1])+M[m[2]]
        return m[0]
    u=pat.sub(col,t)
    if u!=t: wr(f,u)
print('colours',n)
for f in glob.glob(D+'/res/values*/colors.xml')+glob.glob(D+'/res/values*/styles.xml')+glob.glob(D+'/res/drawable*/carlink_*.xml'):
    t=rd(f);u=re.sub(r'#(ff)?([0-9a-fA-F]{6})\b',lambda m:'#ff'+C[m[2].upper()] if m[2].upper() in C else m[0],t,flags=re.I)
    if u!=t: wr(f,u)
for d in('values','values-night'):
    f=D+f'/res/{d}/colors.xml';t=rd(f)
    for k,v in{'carlink_window_background':'#ff000000','carlink_window_surface':'#ff000000','carlink_accent':'#ffb8c4f8','carlink_icon_background':'#ff26345c'}.items(): t=re.sub(rf'(<color name="{k}">)[^<]*',rf'\g<1>{v}',t)
    wr(f,t)
# ---- always dark, no first-time questions, no author's updater
P=find('UiPreferences.smali');one(P,'sget-object v0, Lcom/carlink/app/ui/theme/ThemeMode;->FOLLOW_SYSTEM:Lcom/carlink/app/ui/theme/ThemeMode;','const-string v0, "DARK"\n\n    invoke-static {v0}, Lcom/carlink/app/ui/theme/ThemeMode;->valueOf(Ljava/lang/String;)Lcom/carlink/app/ui/theme/ThemeMode;\n\n    move-result-object v0')
f=find('CarLinkAppKt$$ExternalSyntheticLambda2.smali');t=rd(f);i=t.index('"setup_done"');j=t.index('if-nez',i);t=t[:i]+re.sub(r'move-result (v\d+)',r'const/4 \1, 0x1',re.sub(r'invoke-interface \{[^}]*\}, Landroid/content/SharedPreferences;->getBoolean\(Ljava/lang/String;Z\)Z\s*','',t[i:j],count=1),count=1)+t[j:];wr(f,t)
f=find('HomeActivity$autoUpdateCheck$1.smali');t=rd(f);i=t.index('.method public final run()V');j=t.index('.end method',i);wr(f,t[:i]+'.method public final run()V\n    .locals 0\n\n    return-void\n'+t[j:])
# ---- rows that are not for one own car: brand, set up again, reports to the author
def drop(f,after,call,times=1):
    t=rd(f);i=t.index(after)
    for _ in range(times):
        m=re.compile(r'\n    invoke-static(?:/range)? \{[^}]*\}, [^\n]*;->'+call+r'\([^\n]*\)V\n').search(t,i);assert m and m.start()-i<9000,(f,call);t=t[:m.start()]+'\n    nop\n'+t[m.end():];i=m.start()
    wr(f,t)
ident=lambda s:re.search(r'name="%s" id="(0x[0-9a-f]+)"'%s,rd(D+'/res/values/public.xml'))[1]
f=find('SettingsPagesKt$$ExternalSyntheticLambda31.smali');k=ident('carlink_settings_car_brand');drop(f,k,'ChoiceRow');drop(f,k,'GroupDivider')
f=find('SettingsPagesKt$$ExternalSyntheticLambda10.smali');k=ident('carlink_settings_setup_again');drop(f,k,'LinkRow');drop(f,k,'GroupDivider')
def silent(f,name):
    t=rd(f);m=re.search(r'\.method public static final '+name+r'\([^\n]*\)V\n',t);j=t.index('.end method',m.end());wr(f,t[:m.end()]+'    .locals 0\n\n    return-void\n'+t[j:])
silent(find('DiagnosticsScreenKt.smali'),'ReportButton');silent(find('FailureScreenKt.smali'),'ReportRow')
# ---- CarPlay's key: taken from the author's program already in the car, never published with ours
B=find('DiPlayBootstrap.smali');t=rd(B);m=re.search(r'invoke-virtual \{(p\d|v\d+)\}, Landroid/content/Context;->getAssets\(\)Landroid/content/res/AssetManager;',t);t=t.replace(m[0],'invoke-static {%s}, Luz/myscreen/phone/Key;->assets(Landroid/content/Context;)Landroid/content/res/AssetManager;'%m[1]);wr(B,t)
shutil.copytree(H+'/smali',D+'/smali_classes3',dirs_exist_ok=True);shutil.rmtree(D+'/assets/offline-mfi',ignore_errors=True)
# ---- name on the iPhone
f=find('CarLinkApplication.smali');t=rd(f);m=re.search(r'invoke-direct \{v\d+, (v\d+), v\d+\}, Lcom/carlink/core/connection/CarLinkConfig;-><init>\(Ljava/lang/String;',t);t=t[:m.start()]+f'const-string {m[1]}, "Avto"\n\n    '+t[m.start():];wr(f,t)
# ---- a weak head unit (SC7731E, 2 GB): a picture of 960x540, no second program kept ready, straight output for Android Auto
one(find('DeviceSignals.smali'),'const-wide/16 v0, 0x601\n','const-wide/16 v0, 0xce5\n')
one(find('StereoQuirks.smali'),'"sc7731e"','"7731e"')
# ---- the head unit takes the sound "for a moment" when CarPlay leaves the screen and never gives it back: do not go silent then
def off(f,key):
    t=rd(f);i=t.index('"'+key+'"');m=re.compile(r'invoke-interface \{[vp]\d+, [vp]\d+, ([vp]\d+)\}, Landroid/content/SharedPreferences;->getBoolean\(Ljava/lang/String;Z\)Z\s*(?:\.line \d+\s*)*move-result ([vp]\d+)\n').search(t,i);assert m and m.start()-i<1500,(f,key)
    wr(f,t[:m.start()]+f'const/4 {m[1]}, 0x0\n\n    '+m[0]+('' if m[1]==m[2] else f'\n    const/4 {m[1]}, 0x1\n')+t[m.end():])
for f in('CarPlayHostActivity.smali','AdvancedSettings$all$35.smali'): off(find(f),'audio_focus_auto_yield')
# ---- one clean screen while the phone connects (java/, added to the program as helper.dex): told the state by FlowHome
L='Luz/myscreen/phone/Load;'
f=find('HomeFlowUiKt.smali');t=rd(f);i=t.index('.method public static final FlowHome(');j=t.index('.end method',i);b=t[i:j]
m=re.search(r'\.locals \d+\n',b);b=b[:m.end()]+f'\n    invoke-static/range {{p0 .. p1}}, {L}->data(Ljava/lang/Object;Ljava/lang/Object;)V\n'+b[m.end():]
k='HomeMode;->CONNECTING:Lcom/carlink/app/ui/home/HomeMode;\n';x=b.index(k)+len(k);m=re.compile(r'\s*(?:\.line \d+\s*)*:goto_\w+\n').match(b,x);v=re.search(r'sget-object (v\d+), \S+$',b[:x].rstrip())[1];assert m and v=='v2'
b=b[:m.end()]+f'    invoke-static {{{v}}}, {L}->mode(Ljava/lang/Enum;)V\n'+b[m.end():];wr(f,t[:i]+b+t[j:])
f=find('HomeActivity.smali');t=rd(f);m=re.search(r'invoke-static \{p0, p1\}, Landroidx/activity/compose/ComponentActivityKt;->setContent\$default[^\n]*\n',t);t=t[:m.end()]+f'\n    invoke-static {{p0}}, {L}->over(Landroid/app/Activity;)V\n'+t[m.end():];wr(f,t)
t=rd(f);m=re.search(r'\.method public final onNewIntent[^\n]*\n(?:[^\n]*\n)*?    invoke-virtual \{p0, p1\}, Landroid/app/Activity;->setIntent\(Landroid/content/Intent;\)V\n',t);assert m;t=t[:m.end()]+f'\n    invoke-static {{p0}}, {L}->reopen(Landroid/app/Activity;)V\n'+t[m.end():];wr(f,t)
f=find('CarLinkApplication$onCreate$1.smali');t=rd(f);i=t.index('ComposeView;->setContent(');j=t.index('return-object p0',i);t=t[:j]+f'invoke-static {{p0}}, {L}->wrap(Landroid/view/View;)Landroid/view/View;\n\n    move-result-object p0\n\n    '+t[j:];wr(f,t)
f=D+'/res/layout/activity_headunit.xml';t=rd(f);t=t.replace('"#cc000000"','"#ff000000"').replace('android:orientation="horizontal" android:layout_width="wrap_content" android:layout_height="wrap_content">','android:orientation="vertical" android:layout_width="wrap_content" android:layout_height="wrap_content">',1).replace('<LinearLayout android:gravity="center_vertical"','<LinearLayout android:gravity="center"',1).replace('android:layout_width="32.0dip" android:layout_height="32.0dip"','android:layout_width="120.0dip" android:layout_height="120.0dip"').replace('android:indeterminateTint="@android:color/white"','android:indeterminateTint="#ffb8c4f8"').replace('android:textSize="27.0sp"','android:textSize="28.0sp" android:fontFamily="@font/carlink_inter_display_semibold" android:layout_marginTop="24.0dip"').replace(' android:text="@string/android_auto_starting" android:layout_marginStart="16.0dip"',' android:text="@string/android_auto_starting"');wr(f,t)
f=D+'/res/values/strings.xml';t=rd(f);t=re.sub(r'(<string name="android_auto_starting">)[^<]*',r'\g<1>Открываю Android Auto',t);wr(f,t)
f=D+'/AndroidManifest.xml';t=rd(f);t=t.replace('</application>','<receiver android:name="uz.myscreen.phone.Wake" android:exported="true" android:permission="android.permission.INSTALL_PACKAGES"/></application>');wr(f,t)
# ---- three fingers up or down: volume
f=find('CarLinkApplication.smali');t=rd(f);i=t.index('.method public final onCreate()V');m=re.compile(r'\.locals \d+\n').search(t,i);t=t[:m.end()]+'\n    invoke-static/range {p0 .. p0}, Luz/myscreen/phone/Hand;->on(Landroid/app/Application;)V\n'+t[m.end():];wr(f,t)
f=D+'/AndroidManifest.xml';t=rd(f);t=t.replace('<application ','<uses-permission android:name="android.permission.INJECT_EVENTS"/>\n    <application ',1);wr(f,t)
# ---- the head unit microphone in CarPlay: a switch in "Мой экран", off at first
f=find('CarPlayHostActivity.smali');t=rd(f)
for pair in ('v3, v2','v0, v5'):
    reg=pair.split(',')[0]
    a=f'iget-boolean {pair}, Lcom/shilapi/xcertplay/CarPlayHostActivity;->microphoneAvailable:Z'
    one(f,a,a+f'\n\n    invoke-static {{{reg}}}, Luz/myscreen/phone/Way;->mic(Z)Z\n\n    move-result {reg}')
    t=rd(f)
# ---- softer picture: a switch in "Мой экран"
f=find('media/VideoDecoder.smali') if False else [x for x in glob.glob(D+'/smali*/com/shilapi/xcertplay/media/VideoDecoder.smali')][0];t=rd(f)
m=re.search(r'invoke-static \{p1, v1, v2\}, Landroid/media/MediaFormat;->createVideoFormat\([^\n]*\n\s*(?:\.line \d+\s*)*move-result-object (v\d+|p\d+)\n',t);assert m
t=t[:m.end()]+f'\n    invoke-static {{{m[1]}}}, Luz/myscreen/phone/Way;->color(Landroid/media/MediaFormat;)V\n'+t[m.end():];wr(f,t)
f=find('AirPlayPersistence.smali');t=rd(f);i=t.index('.method public static loadDirectVideoOutput(');m=re.compile(r'move-result p0\n').search(t,i);assert m and m.start()-i<1200
t=t[:m.end()]+'\n    invoke-static {p0}, Luz/myscreen/phone/Way;->direct(Z)Z\n\n    move-result p0\n'+t[m.end():];wr(f,t)
# ---- sound in step with the picture of videos
f=[x for x in glob.glob(D+'/smali*/com/shilapi/xcertplay/airplay/AirPlayInfoPlist.smali')][0];t=rd(f);i=t.index('.method public static final audioLatencies$base(');j=t.index('.end method',i);b=t[i:j];assert b.count('return-object p0')==1
b=b.replace('return-object p0','invoke-static {p0}, Luz/myscreen/phone/Way;->late(Ljava/util/Map;)V\n\n    return-object p0');wr(f,t[:i]+b+t[j:])
f=find('AirPlayPersistence.smali');t=rd(f);i=t.index('.method public static loadMediaBufferMillis(');m=re.compile(r'sanitizeWireless\(I\)I\n\s*(?:\.line \d+\s*)*move-result p0\n').search(t,i);assert m and m.start()-i<1500
t=t[:m.end()]+'\n    invoke-static {p0}, Luz/myscreen/phone/Way;->buffer(I)I\n\n    move-result p0\n'+t[m.end():];wr(f,t)
# ---- CarPlay runs or not: told to "Мой экран", so the stereo's own Bluetooth does not fight with it
f=find('FytPhoneLinkCut.smali');t=rd(f);i=t.index('.method public final onState(');j=t.index('.end method',i);b=t[i:j]
m=re.search(r'sget-object v2, [^\n]*Phase\$Connected;->INSTANCE[^\n]*\n\s*(?:\.line \d+\s*)*invoke-static \{v3, v2\}[^\n]*\n\s*(?:\.line \d+\s*)*move-result v2\n',b);assert m
b=b[:m.end()]+'\n    invoke-static {v2}, Luz/myscreen/phone/Way;->live(Z)V\n'+b[m.end():]
assert b.count(':cond_4\n')==2;x=b.rindex(':cond_4\n')+8;b=b[:x]+'    invoke-static {v1}, Luz/myscreen/phone/Way;->live(Z)V\n\n'+b[x:];wr(f,t[:i]+b+t[j:])
# ---- a start that nobody asked for shows nothing (java/Way): no main page, no CarPlay page until there is a picture
f=find('HomeLauncher.smali');t=rd(f);m=re.search(r'\.method public final openHome\([^\n]*\n\s*\.locals \d+\n',t);assert m
t=t[:m.end()]+"""
    invoke-static/range {p1 .. p5}, Luz/myscreen/phone/Way;->home(Landroid/content/Context;Ljava/lang/Object;Ljava/lang/String;Ljava/lang/Object;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :ours

    return-void

    :ours
"""+t[m.end():];wr(f,t)
# ---- the first instant of every page in our colours too, and nothing of it before the page is drawn
f=D+'/res/values/styles.xml';one(f,'<style name="Theme.Xcertplay" parent="@android:style/Theme.Material.NoActionBar">\n        <item name="android:windowBackground">@color/window_background_dark</item>','<style name="Theme.Xcertplay" parent="@android:style/Theme.Material.NoActionBar">\n        <item name="android:windowDisablePreview">true</item>\n        <item name="android:windowBackground">@color/carlink_window_background</item>')
t=rd(f).replace('#ff0c111b','#ff000000');wr(f,t)
for d,v in(('values','f1f1ef'),('values-night','000000')):
    f=D+'/res/'+d+'/colors.xml';t,k=re.subn(r'(<color name="carlink_window_background">#ff)[0-9a-f]{6}',r'\g<1>'+v,rd(f));assert k==1;wr(f,t)
# ---- own name for Android
f=D+'/AndroidManifest.xml';t=rd(f);t=t.replace(f'package="{OLD}"',f'package="{NEW}"')
t=re.sub(r'(android:(?:authorities|taskAffinity|permission|readPermission|writePermission)=")com\.carlink\.app',r'\g<1>'+NEW,t)
t=re.sub(r'(<(?:uses-)?permission [^>]*android:name=")com\.carlink\.app',r'\g<1>'+NEW,t);t=re.sub(r'(<action android:name=")com\.carlink\.app',r'\g<1>'+NEW,t)
t,k=re.subn(r'\s*<intent-filter>\s*<action android:name="android.intent.action.MAIN"/>\s*<category android:name="android.intent.category.CAR_DOCK"/>\s*<category android:name="android.intent.category.DEFAULT"/>\s*</intent-filter>','',t);assert k==1
wr(f,t);left=[l.strip()[:160] for l in t.split('\n') if re.search(r'"com\.carlink\.app[^"]*"',l) and not re.search(r'android:name="com\.carlink\.app\.[\w.$]+"|targetActivity',l)];print('left in manifest',left)
for f in glob.glob(D+'/smali*/com/**/*.smali',recursive=True):
    t=rd(f)
    if '"com.carlink.app' not in t or f.endswith('/update/Updates.smali'): continue
    u=re.sub(r'"com\.carlink\.app("|\.(?:action|extra|permission)\.|\.hudtest|\.update\.INSTALL_STATUS)',lambda m:'"'+NEW+m[1],t)
    if f.endswith('ProjectionVisibility.smali'): pass
    if u!=t: wr(f,u)
f=D+'/apktool.yml';t=rd(f);t=re.sub(r'versionCode: \d+','versionCode: 1026',t);t=re.sub(r'versionName: .*','versionName: 1.25',t);wr(f,t)
# ---- font: the same Inter, whole, with Cyrillic
for a,b in{'carlink_inter_regular':'Inter-Regular','carlink_inter_medium':'Inter-Medium','carlink_inter_semibold':'Inter-SemiBold','carlink_inter_display_semibold':'InterDisplay-SemiBold','carlink_geist_light':'Inter-Light','carlink_geist_regular':'Inter-Regular','carlink_geist_medium':'Inter-Medium'}.items(): shutil.copy(f'{F}/{b}.ttf',f'{D}/res/font/{a}.ttf')
for a in glob.glob(H+'/res/**/*.xml',recursive=True): shutil.copy(a,D+'/res/'+os.path.relpath(a,H+'/res'))
