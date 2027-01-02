package uz.myscreen.phone;
import android.app.Activity;import android.content.*;import android.graphics.Point;import android.os.*;import android.view.View;
/** Who holds the iPhone: CarPlay or the stereo's own Bluetooth. Tells "Мой экран" when CarPlay runs, and lets go when asked. */
public class Way{
 static volatile Context c;static volatile boolean live;
 /** CarLink's phone link watcher: CarPlay is connected, or not any more. */
 public static void live(boolean on){if(on==live)return;live=on;boolean again=on&&!hostFront&&SystemClock.uptimeMillis()-lost<180000;
  if(on){lost=-1000000;if(user()&&!hostFront)h.postDelayed(new Runnable(){public void run(){if(live&&started>0)open();}},900);}else if(hostFront&&!user()){lost=SystemClock.uptimeMillis();launcher();}tell(again);}
 // ---- quiet: a start that nobody asked for works behind, no screen of ours comes up
 static final String HOST="com.shilapi.xcertplay.CarPlayHostActivity";static final Handler h=new Handler(Looper.getMainLooper());
 static volatile boolean hostFront;static int started;static long touched=-1000000,lost=-1000000,hid=-1000000;
 /** The driver opened "Телефон" or pressed something in it, and is still there. */
 static void touch(){touched=SystemClock.uptimeMillis();}
 static boolean user(){return SystemClock.uptimeMillis()-touched<120000;}
 static boolean host(Activity x){return x.getClass().getName().equals(HOST);}
 static void launcher(){try{c.startActivity(new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));}catch(Throwable t){}}
 static void open(){try{c.startActivity(new Intent().setClassName(c,HOST).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK|Intent.FLAG_ACTIVITY_REORDER_TO_FRONT));}catch(Throwable t){}}
 static void started(Activity x){started++;if(!host(x)||live||user())return;try{View d=x.getWindow().getDecorView();
   // CarPlay starts once it knows its size; the screen is not drawn, so the size is given by hand.
   if(!d.isAttachedToWindow()&&d.getParent()==null){Point p=new Point();x.getWindowManager().getDefaultDisplay().getRealSize(p);SharedPreferences s=x.getSharedPreferences("myscreen",0);int w=s.getInt("hw",p.x),q=s.getInt("hh",p.y);d.measure(View.MeasureSpec.makeMeasureSpec(w,View.MeasureSpec.EXACTLY),View.MeasureSpec.makeMeasureSpec(q,View.MeasureSpec.EXACTLY));d.layout(0,0,w,q);}
   hid=SystemClock.uptimeMillis();x.moveTaskToBack(true);x.overridePendingTransition(0,0);}catch(Throwable t){android.util.Log.w("Way","quiet start",t);}}
 static void stopped(Activity x){if(started>0)started--;if(started==0)touched=-1000000;}
 static void resumed(final Activity x){if(x.getClass().getName().equals("com.carlink.app.ui.HomeActivity")&&!user()&&SystemClock.uptimeMillis()-hid<1500){x.moveTaskToBack(true);x.overridePendingTransition(0,0);return;}
  if(host(x))h.postDelayed(new Runnable(){public void run(){try{if(!hostFront||!live)return;View d=x.getWindow().getDecorView();if(d.getWidth()>0)x.getSharedPreferences("myscreen",0).edit().putInt("hw",d.getWidth()).putInt("hh",d.getHeight()).apply();}catch(Throwable t){}}},4000);}
 /** CarLink wants its own main page on the screen. True: no page, done here. */
 public static boolean home(final Context x,Object why,final String addr,final Object kind,final String name){try{String w=((Enum<?>)why).name();if(c==null)c=x.getApplicationContext();
   if(w.equals("UNPLUGGED")){if(hostFront)launcher();return true;}if(w.equals("BOOT"))return true;if(!w.equals("PHONE"))return false;if(addr==null||kind==null)return true;
   final Class<?> k=Class.forName("com.carlink.core.connection.Connection");final Object one=k.getField("INSTANCE").get(null);final Object m=k.getMethod("get",Context.class).invoke(one,c);final java.lang.reflect.Method go=m.getClass().getMethod("onBluetoothPhone",Class.forName("com.carlink.core.core.PhoneKind"),String.class,String.class);
   k.getMethod("afterProbe",Context.class,kotlin.jvm.functions.Function0.class).invoke(null,c,new kotlin.jvm.functions.Function0(){public Object invoke(){try{go.invoke(m,kind,addr,name);}catch(Throwable t){android.util.Log.w("Way","phone",t);}return null;}});return true;}catch(Throwable t){android.util.Log.w("Way","home",t);return false;}}
 static void tell(){tell(false);}static void tell(boolean again){Context x=c;if(x==null)return;try{x.sendBroadcast(new Intent().setClassName("uz.myscreen.car","uz.myscreen.car.Link").putExtra("cp",live).putExtra("again",again).addFlags(Intent.FLAG_RECEIVER_FOREGROUND));}catch(Throwable t){}}
 /** The car's microphone for CarPlay: unless the driver has turned it off. */
 public static boolean mic(boolean can){Context x=c;try{return can&&x!=null&&x.getSharedPreferences("myscreen",0).getBoolean("mic",true);}catch(Throwable t){return false;}}
 static int shade(){Context x=c;try{return x==null?0:x.getSharedPreferences("myscreen",0).getInt("shade",1);}catch(Throwable t){return 0;}}
 /** The stereo's video chip stretches the iPhone's picture, and light maps burn out. Softer: say the picture already uses the whole range. */
 public static void color(android.media.MediaFormat f){try{if(shade()>0)f.setInteger("color-range",1);}catch(Throwable t){}}
 /** The second softer way draws the picture through the graphics chip, where contrast can be lowered. */
 public static boolean direct(boolean d){return d&&shade()!=2;}
 static final int[] VEIL={0,0x1f000000,0x38000000,0x54000000};
 /** A thin dark layer over the CarPlay picture; touches go through it. */
 static void veil(android.app.Activity x){try{if(!x.getClass().getName().endsWith("CarPlayHostActivity"))return;int n=x.getSharedPreferences("myscreen",0).getInt("veil",0);android.view.ViewGroup g=(android.view.ViewGroup)x.getWindow().getDecorView();android.view.View v=g.findViewWithTag("veil");
  if(n<=0||n>3){if(v!=null)g.removeView(v);return;}if(v==null){v=new android.view.View(x);v.setTag("veil");v.setClickable(false);v.setFocusable(false);v.setImportantForAccessibility(2);g.addView(v,new android.view.ViewGroup.LayoutParams(-1,-1));}v.setBackgroundColor(VEIL[n]);v.bringToFront();}catch(Throwable t){}}
 /** CarPlay's picture is on the screen, or not any more: "Мой экран" gives it contrast meanwhile. */
 static void front(android.app.Activity x,boolean on){try{if(!x.getClass().getName().endsWith("CarPlayHostActivity"))return;hostFront=on;x.sendBroadcast(new Intent().setClassName("uz.myscreen.car","uz.myscreen.car.Link").putExtra("front",on).addFlags(Intent.FLAG_RECEIVER_FOREGROUND));}catch(Throwable t){}}
 /** "Less delay" over Wi-Fi: a shorter cushion than the program itself allows. */
 public static int buffer(int ms){Context x=c;try{if(x!=null&&"LOW".equals(x.getSharedPreferences("carlink_unified",0).getString("audio_delay",null)))return 150;}catch(Throwable t){}return ms;}
 /** The iPhone was told that the sound comes out at once, so the picture of a video ran ahead. Tell it how late music and videos really are. */
 @SuppressWarnings("unchecked") public static void late(java.util.Map m){try{Context x=c;if(x==null)return;int type=((Integer)m.get("type")).intValue();Object k=m.get("audioType");if(type==101||k!=null&&!k.equals("default")&&!k.equals("media"))return;
  long ms=buffer(x.getSharedPreferences("xcertplay_airplay",0).getInt("media_buffer_ms",300))+80;if(ms>1500)ms=1500;m.put("outputLatencyMicros",Long.valueOf(ms*1000));}catch(Throwable t){}}
 static void off(){try{com.carlink.app.ui.home.HomeActions a=Load.act;if(a!=null)a.disconnect();}catch(Throwable t){}}
}
