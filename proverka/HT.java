package uz.myscreen.phone;
import java.lang.reflect.*;import android.view.*;
public class HT{static Method g(String n)throws Exception{for(Method q:Class.forName("Fk").getDeclaredMethods())if(q.getName().equals(n)){q.setAccessible(true);return q;}return null;}
 static MotionEvent ev(int a,float... y)throws Exception{Object e=g("mk").invoke(null,"android.view.MotionEvent");g("set").invoke(null,e,"am",a);g("set").invoke(null,e,"ys",y);g("set").invoke(null,e,"x",5f);return (MotionEvent)e;}
 public static void main(String[] z)throws Exception{android.app.Activity ac=(android.app.Activity)g("mk").invoke(null,"android.app.Activity");final StringBuilder in=new StringBuilder(),out=new StringBuilder();
  Window.Callback o=(Window.Callback)Proxy.newProxyInstance(HT.class.getClassLoader(),new Class[]{Window.Callback.class},(p,m,a)->{if(m.getName().equals("dispatchTouchEvent"))in.append(((MotionEvent)a[0]).getActionMasked()).append(' ');return m.getReturnType()==boolean.class?true:null;});
  Hand h=new Hand(ac,o){void say(int d,boolean b){out.append(b?"начал ":"").append(d).append(' ');}};
  h.dispatchTouchEvent(ev(0,400));h.dispatchTouchEvent(ev(2,390));h.dispatchTouchEvent(ev(1,390));in.append("| ");
  h.dispatchTouchEvent(ev(0,400));h.dispatchTouchEvent(ev(5,400,410));h.dispatchTouchEvent(ev(2,380,390));h.dispatchTouchEvent(ev(6,380,390));h.dispatchTouchEvent(ev(1,380));in.append("| ");
  h.dispatchTouchEvent(ev(0,400));h.dispatchTouchEvent(ev(5,400,410));h.dispatchTouchEvent(ev(5,400,410,420));for(int i=1;i<8;i++)h.dispatchTouchEvent(ev(2,400-i*20,410-i*20,420-i*20));h.dispatchTouchEvent(ev(2,420,430,440));h.dispatchTouchEvent(ev(6,420,430,440));h.dispatchTouchEvent(ev(2,420,430));h.dispatchTouchEvent(ev(1,420));in.append("| ");h.dispatchTouchEvent(ev(0,1));h.dispatchTouchEvent(ev(1,1));
  System.out.println("программе: "+in+"\nгромкость: "+out);}}
