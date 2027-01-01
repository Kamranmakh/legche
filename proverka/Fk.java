import java.util.*;
public class Fk{static Map<Object,Map<String,Object>> st=new IdentityHashMap<>();static Object get(Object o,String k){return st.containsKey(o)?st.get(o).get(k):null;}static void set(Object o,String k,Object v){st.computeIfAbsent(o,x->new HashMap<>()).put(k,v);}
 static List<String> sent=new ArrayList<>();static long clock=100000;static List<Object[]> later=new ArrayList<>();static boolean made;
 public static Object call(Object s,String n,Object[] a,String r){String m=n.substring(n.lastIndexOf('.')+1);
  try{if(m.equals("getResources"))return mk("android.content.res.Resources");if(m.equals("getDisplayMetrics")){android.util.DisplayMetrics d=new android.util.DisplayMetrics();d.widthPixels=1280;d.heightPixels=720;return d;}
   if(n.equals("android.view.View.<init>")&&a.length>0){set(s,"ctx",a[0]);}if(m.equals("getContext"))return get(s,"ctx");if(m.equals("getApplicationContext"))return s;if(m.equals("getPackageName"))return "uz.myscreen.phone";
   if(m.equals("post")){((Runnable)a[0]).run();return true;}if(m.equals("postDelayed")){later.add(new Object[]{a[0],clock+(Long)a[1]});return true;}if(m.equals("removeCallbacks")){later.removeIf(x->x[0]==a[0]);return null==null&&r.equals("boolean")?true:null;}
   if(m.equals("elapsedRealtime")||m.equals("uptimeMillis"))return clock;
   if(m.equals("setVisibility")){set(s,"vis",a[0]);return null;}if(m.equals("isShown"))return !Integer.valueOf(8).equals(get(s,"vis"));if(m.equals("isAttachedToWindow"))return true;
   if(m.equals("setText")){set(s,"text",""+a[0]);return null;}if(m.equals("setOnClickListener")){set(s,"click",a[0]);return null;}if(m.equals("sendBroadcast")){sent.add(""+get(a[0],"t"));return null;}if(m.equals("putExtra")){set(s,"t",a[1]);return s;}if(m.equals("setClassName"))return s;if(m.equals("getWidth"))return 220;
   if(s!=null&&n.startsWith("android.view.MotionEvent.")&&m.startsWith("get")){Object v=m.equals("getActionMasked")||m.equals("getAction")?get(s,"am"):m.equals("getPointerCount")?((float[])get(s,"ys")).length:m.equals("getY")||m.equals("getRawY")?((float[])get(s,"ys"))[a.length==0?0:(Integer)a[0]]:m.equals("getX")?((float[])get(s,"xs"))[a.length==0?0:(Integer)a[0]]:m.equals("getRawX")?get(s,"x"):null;if(v!=null)return v;}
   if(m.equals("obtain")&&a.length==1){Object q=mk(r);set(q,"am",get(a[0],"am"));set(q,"ys",get(a[0],"ys"));set(q,"xs",get(a[0],"xs"));return q;}if(m.equals("setAction")){set(s,"am",a[0]);return null;}if(m.equals("getIntExtra"))return a[1];
   if(m.equals("valueOf"))return mk(r);if(m.equals("ofFloat")){made=true;return mk(r);}if(m.equals("getMainLooper"))return mk(r);if(m.equals("setDuration"))return s;
  }catch(Exception e){throw new RuntimeException(e);}
  switch(r){case "void":return null;case "boolean":return false;case "char":return 'x';case "int":case "long":case "float":case "double":case "short":case "byte":return 0;}return null;}
 static Object mk(String c)throws Exception{java.lang.reflect.Field f=sun.misc.Unsafe.class.getDeclaredField("theUnsafe");f.setAccessible(true);return ((sun.misc.Unsafe)f.get(null)).allocateInstance(Class.forName(c));}
 static void tick(long d){clock+=d;for(Object[] x:new ArrayList<>(later))if((Long)x[1]<=clock){later.remove(x);((Runnable)x[0]).run();}}
}
