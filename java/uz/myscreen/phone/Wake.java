package uz.myscreen.phone;
import android.content.*;
/** "Мой экран" wakes this program ahead of time and passes on two choices: the voice of maps, and the sound cushion for CarPlay over Wi-Fi. */
public class Wake extends BroadcastReceiver{
 public void onReceive(Context c,Intent i){if(!i.hasExtra("quiet")&&!i.hasExtra("delay"))return;SharedPreferences p=c.getSharedPreferences("carlink_unified",0);
  if(i.hasExtra("quiet")){boolean q=i.getBooleanExtra("quiet",false);int n=p.getInt("navigation_level_db",0);if(q&&n!=-60)p.edit().putInt("navigation_level_db",-60).apply();else if(!q&&n==-60)p.edit().putInt("navigation_level_db",0).apply();}
  // 0 smooth (big cushion, survives Wi-Fi gaps, a little more delay), 1 usual, 2 least delay (for video, risks drops)
  if(i.hasExtra("delay")){String[] v={"VERY_HIGH","NORMAL","LOW"};int d=i.getIntExtra("delay",1);if(d>=0&&d<3&&!v[d].equals(p.getString("audio_delay",null)))p.edit().putString("audio_delay",v[d]).apply();}
 }
}
