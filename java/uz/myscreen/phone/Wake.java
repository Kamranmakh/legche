package uz.myscreen.phone;
import android.content.*;
/** "Мой экран" passes on three choices: the voice of maps, the CarPlay sound cushion over Wi-Fi, and whether to ask which phone instead of auto-connecting. */
public class Wake extends BroadcastReceiver{
 public void onReceive(Context c,Intent i){
  if(Way.c==null)Way.c=c.getApplicationContext();
  if(i.hasExtra("mic"))c.getSharedPreferences("myscreen",0).edit().putBoolean("mic",i.getBooleanExtra("mic",false)).apply();
  if(i.hasExtra("quiet")){SharedPreferences p=c.getSharedPreferences("carlink_unified",0);boolean q=i.getBooleanExtra("quiet",false);int n=p.getInt("navigation_level_db",0);if(q&&n!=-60)p.edit().putInt("navigation_level_db",-60).apply();else if(!q&&n==-60)p.edit().putInt("navigation_level_db",0).apply();}
  if(i.hasExtra("delay")){SharedPreferences p=c.getSharedPreferences("carlink_unified",0);String[] v={"VERY_HIGH","NORMAL","LOW"};int d=i.getIntExtra("delay",1);if(d>=0&&d<3&&!v[d].equals(p.getString("audio_delay",null)))p.edit().putString("audio_delay",v[d]).apply();}
  // Ask which phone (CarPlay or Android Auto) instead of connecting the last one by itself.
  if(i.hasExtra("ask")){SharedPreferences p=c.getSharedPreferences("carlink",0);boolean auto=i.getIntExtra("ask",1)==0;if(p.getBoolean("auto_connect_bluetooth",true)!=auto)p.edit().putBoolean("auto_connect_bluetooth",auto).apply();}
  if(i.getBooleanExtra("off",false))Way.off();
  Way.tell();
 }
}
