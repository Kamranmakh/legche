package uz.myscreen.phone;
import android.content.*;
/** Who holds the iPhone: CarPlay or the stereo's own Bluetooth. Tells "Мой экран" when CarPlay runs, and lets go when asked. */
public class Way{
 static volatile Context c;static volatile boolean live;
 /** CarLink's phone link watcher: CarPlay is connected, or not any more. */
 public static void live(boolean on){if(on==live)return;live=on;tell();}
 static void tell(){Context x=c;if(x==null)return;try{x.sendBroadcast(new Intent().setClassName("uz.myscreen.car","uz.myscreen.car.Link").putExtra("cp",live).addFlags(Intent.FLAG_RECEIVER_FOREGROUND));}catch(Throwable t){}}
 /** The car's microphone for CarPlay: only when the driver has turned it on. */
 public static boolean mic(boolean can){Context x=c;try{return can&&x!=null&&x.getSharedPreferences("myscreen",0).getBoolean("mic",false);}catch(Throwable t){return false;}}
 static void off(){try{com.carlink.app.ui.home.HomeActions a=Load.act;if(a!=null)a.disconnect();}catch(Throwable t){}}
}
