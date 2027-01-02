package uz.myscreen.phone;
import android.app.*;import android.content.*;import android.os.*;import android.view.*;import android.view.accessibility.AccessibilityEvent;
/** Three fingers up or down over CarPlay, Android Auto and our pages: volume. "Мой экран" turns it and shows the number. */
public class Hand implements Window.Callback{
 public static void on(Application a){Way.c=a;try{a.registerActivityLifecycleCallbacks(new Application.ActivityLifecycleCallbacks(){
  public void onActivityResumed(Activity x){Way.veil(x);Way.front(x,true);Way.resumed(x);try{Window w=x.getWindow();Window.Callback c=w.getCallback();if(c!=null&&!(c instanceof Hand))w.setCallback(new Hand(x,c));}catch(Throwable t){}}
  public void onActivityCreated(Activity x,Bundle b){}public void onActivityStarted(Activity x){Way.started(x);}public void onActivityPaused(Activity x){Way.front(x,false);}public void onActivityStopped(Activity x){Way.stopped(x);}public void onActivitySaveInstanceState(Activity x,Bundle b){}public void onActivityDestroyed(Activity x){}});}catch(Throwable t){}}
 final Context c;final Window.Callback o;final float k;boolean on;float x0,y0;int last,axis;boolean swiped;
 Hand(Context c,Window.Callback o){this.c=c.getApplicationContext();this.o=o;android.util.DisplayMetrics m=c.getResources().getDisplayMetrics();k=Math.max(m.widthPixels,m.heightPixels)/1280f;}
 static float mid(MotionEvent e){float s=0;for(int i=0;i<e.getPointerCount();i++)s+=e.getY(i);return s/e.getPointerCount();}
 static float midx(MotionEvent e){float s=0;for(int i=0;i<e.getPointerCount();i++)s+=e.getX(i);return s/e.getPointerCount();}
 void say(int d,boolean b){try{c.sendBroadcast(new Intent().setClassName("uz.myscreen.car","uz.myscreen.car.Vol").putExtra("d",d).putExtra("b",b).addFlags(Intent.FLAG_RECEIVER_FOREGROUND));}catch(Throwable t){}}
 void track(int dir){try{c.sendBroadcast(new Intent().setClassName("uz.myscreen.car","uz.myscreen.car.Vol").putExtra("t",dir).addFlags(Intent.FLAG_RECEIVER_FOREGROUND));}catch(Throwable t){}}
 public boolean dispatchTouchEvent(MotionEvent e){int a=e.getActionMasked(),n=e.getPointerCount();if(a==0)on=false;
  if(!on){if(a!=MotionEvent.ACTION_POINTER_DOWN||n<3)return o.dispatchTouchEvent(e);on=true;last=0;axis=0;swiped=false;y0=mid(e);x0=midx(e);MotionEvent x=MotionEvent.obtain(e);x.setAction(MotionEvent.ACTION_CANCEL);o.dispatchTouchEvent(x);x.recycle();return true;}
  if(a==MotionEvent.ACTION_POINTER_DOWN){y0=mid(e)+last*28*k;x0=midx(e);}
  else if(a==2&&n>=3){float dy=y0-mid(e),dx=midx(e)-x0;
   if(axis==0){if(Math.max(Math.abs(dx),Math.abs(dy))>34*k){if(Math.abs(dx)>Math.abs(dy)){axis=2;}else{axis=1;y0=mid(e);say(0,true);}}}
   if(axis==1){int d=Math.round((y0-mid(e))/(28*k));if(d!=last){last=d;say(d,false);}}
   else if(axis==2&&!swiped&&Math.abs(dx)>130*k){swiped=true;track(dx>0?1:-1);}}
  return true;}
 public boolean dispatchKeyEvent(KeyEvent e){return o.dispatchKeyEvent(e);}public boolean dispatchKeyShortcutEvent(KeyEvent e){return o.dispatchKeyShortcutEvent(e);}public boolean dispatchTrackballEvent(MotionEvent e){return o.dispatchTrackballEvent(e);}public boolean dispatchGenericMotionEvent(MotionEvent e){return o.dispatchGenericMotionEvent(e);}
 public boolean dispatchPopulateAccessibilityEvent(AccessibilityEvent e){return o.dispatchPopulateAccessibilityEvent(e);}public View onCreatePanelView(int i){return o.onCreatePanelView(i);}public boolean onCreatePanelMenu(int i,Menu m){return o.onCreatePanelMenu(i,m);}public boolean onPreparePanel(int i,View v,Menu m){return o.onPreparePanel(i,v,m);}public boolean onMenuOpened(int i,Menu m){return o.onMenuOpened(i,m);}
 public boolean onMenuItemSelected(int i,MenuItem m){return o.onMenuItemSelected(i,m);}public void onWindowAttributesChanged(WindowManager.LayoutParams p){o.onWindowAttributesChanged(p);}public void onContentChanged(){o.onContentChanged();}public void onWindowFocusChanged(boolean f){o.onWindowFocusChanged(f);}public void onAttachedToWindow(){o.onAttachedToWindow();}public void onDetachedFromWindow(){o.onDetachedFromWindow();}public void onPanelClosed(int i,Menu m){o.onPanelClosed(i,m);}
 public boolean onSearchRequested(){return o.onSearchRequested();}public boolean onSearchRequested(SearchEvent e){return o.onSearchRequested(e);}public ActionMode onWindowStartingActionMode(ActionMode.Callback b){return o.onWindowStartingActionMode(b);}public ActionMode onWindowStartingActionMode(ActionMode.Callback b,int t){return o.onWindowStartingActionMode(b,t);}public void onActionModeStarted(ActionMode m){o.onActionModeStarted(m);}public void onActionModeFinished(ActionMode m){o.onActionModeFinished(m);}
}
