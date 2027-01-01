package uz.myscreen.phone;
import android.content.*;
/** "Мой экран" wakes this program ahead of time, so it opens at once, and passes on the choice about the voice of maps. */
public class Wake extends BroadcastReceiver{
 public void onReceive(Context c,Intent i){if(!i.hasExtra("quiet"))return;SharedPreferences p=c.getSharedPreferences("carlink_unified",0);boolean q=i.getBooleanExtra("quiet",false);int n=p.getInt("navigation_level_db",0);if(q&&n!=-60)p.edit().putInt("navigation_level_db",-60).apply();else if(!q&&n==-60)p.edit().putInt("navigation_level_db",0).apply();}
}
