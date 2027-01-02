package uz.myscreen.phone;
import android.content.*;
/** "Мой экран" passes on three choices: the voice of maps, the CarPlay sound cushion over Wi-Fi, and whether to ask which phone instead of auto-connecting. */
public class Wake extends BroadcastReceiver{
 public void onReceive(Context c,Intent i){
  if(Way.c==null)Way.c=c.getApplicationContext();
  if(i.hasExtra("mic"))c.getSharedPreferences("myscreen",0).edit().putBoolean("mic",i.getBooleanExtra("mic",true)).apply();
  if(i.hasExtra("quiet")){SharedPreferences p=c.getSharedPreferences("carlink_unified",0);boolean q=i.getBooleanExtra("quiet",false);int n=p.getInt("navigation_level_db",0);if(q&&n!=-60)p.edit().putInt("navigation_level_db",-60).apply();else if(!q&&n==-60)p.edit().putInt("navigation_level_db",0).apply();}
  if(i.hasExtra("delay")){SharedPreferences p=c.getSharedPreferences("carlink_unified",0);String[] v={"VERY_HIGH","NORMAL","LOW"};int d=i.getIntExtra("delay",1);if(d>=0&&d<3&&!v[d].equals(p.getString("audio_delay",null)))p.edit().putString("audio_delay",v[d]).apply();}
  // Ask which phone (CarPlay or Android Auto) instead of connecting the last one by itself.
  if(i.hasExtra("ask")){SharedPreferences p=c.getSharedPreferences("carlink",0);boolean auto=i.getIntExtra("ask",1)==0;if(p.getBoolean("auto_connect_bluetooth",true)!=auto)p.edit().putBoolean("auto_connect_bluetooth",auto).apply();}
  if(i.hasExtra("shade")){int v=i.getIntExtra("shade",0);SharedPreferences p=c.getSharedPreferences("myscreen",0);int o=p.getInt("shade",1);if(o!=v)p.edit().putInt("shade",v).commit();if(v==2||o==2)c.getSharedPreferences("carplay_picture",0).edit().putInt("contrast",v==2?92:100).putInt("brightness",0).putInt("saturation",v==2?106:100).putInt("warmth",v==2?25:0).commit();}
  if(i.hasExtra("veil"))c.getSharedPreferences("myscreen",0).edit().putInt("veil",i.getIntExtra("veil",0)).commit();
  if(i.hasExtra("map")){String[] v={"AUTOMATIC","SCHEDULE","NIGHT","DAY"};int d=i.getIntExtra("map",0);SharedPreferences p=c.getSharedPreferences("carlink_unified",0);if(d>=0&&d<4&&(!v[d].equals(p.getString("day_night","AUTOMATIC"))||p.getInt("night_start",0)!=990||p.getInt("night_end",0)!=420))p.edit().putString("day_night",v[d]).putInt("night_start",990).putInt("night_end",420).commit();}
  // Spare way for music: the picture from CarPlay, the sound over the stereo's own Bluetooth, which is then not cut.
  if(i.hasExtra("via")){boolean v=i.getBooleanExtra("via",false);SharedPreferences p=c.getSharedPreferences("carlink_unified",0),q=c.getSharedPreferences("carlink",0);if(p.getBoolean("sound_car_bluetooth",false)!=v)p.edit().putBoolean("sound_car_bluetooth",v).apply();if(q.getBoolean("act_as_zlink",true)==v)q.edit().putBoolean("act_as_zlink",!v).apply();}
  if(i.getBooleanExtra("off",false))Way.off();
  if(i.getBooleanExtra("open",false)&&Way.live)Way.open();
  Way.tell();
 }
}
