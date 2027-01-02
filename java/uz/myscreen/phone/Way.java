package uz.myscreen.phone;
import android.content.*;
/** Who holds the iPhone: CarPlay or the stereo's own Bluetooth. Tells "Мой экран" when CarPlay runs, and lets go when asked. */
public class Way{
 static volatile Context c;static volatile boolean live;
 /** CarLink's phone link watcher: CarPlay is connected, or not any more. */
 public static void live(boolean on){if(on==live)return;live=on;tell();}
 static void tell(){Context x=c;if(x==null)return;try{x.sendBroadcast(new Intent().setClassName("uz.myscreen.car","uz.myscreen.car.Link").putExtra("cp",live).addFlags(Intent.FLAG_RECEIVER_FOREGROUND));}catch(Throwable t){}}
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
 static void front(android.app.Activity x,boolean on){try{if(x.getClass().getName().endsWith("CarPlayHostActivity"))x.sendBroadcast(new Intent().setClassName("uz.myscreen.car","uz.myscreen.car.Link").putExtra("front",on).addFlags(Intent.FLAG_RECEIVER_FOREGROUND));}catch(Throwable t){}}
 /** "Less delay" over Wi-Fi: a shorter cushion than the program itself allows. */
 public static int buffer(int ms){Context x=c;try{if(x!=null&&"LOW".equals(x.getSharedPreferences("carlink_unified",0).getString("audio_delay",null)))return 150;}catch(Throwable t){}return ms;}
 /** The iPhone was told that the sound comes out at once, so the picture of a video ran ahead. Tell it how late music and videos really are. */
 @SuppressWarnings("unchecked") public static void late(java.util.Map m){try{Context x=c;if(x==null)return;int type=((Integer)m.get("type")).intValue();Object k=m.get("audioType");if(type==101||k!=null&&!k.equals("default")&&!k.equals("media"))return;
  long ms=buffer(x.getSharedPreferences("xcertplay_airplay",0).getInt("media_buffer_ms",300))+80;if(ms>1500)ms=1500;m.put("outputLatencyMicros",Long.valueOf(ms*1000));}catch(Throwable t){}}
 static void off(){try{com.carlink.app.ui.home.HomeActions a=Load.act;if(a!=null)a.disconnect();}catch(Throwable t){}}
}
