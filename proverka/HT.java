package uz.myscreen.phone;
import java.lang.reflect.*;import android.view.*;
public class HT{static Method g(String n)throws Exception{for(Method q:Class.forName("Fk").getDeclaredMethods())if(q.getName().equals(n)){q.setAccessible(true);return q;}return null;}
 static MotionEvent ev(int a,float[] xs,float[] ys)throws Exception{Object e=g("mk").invoke(null,"android.view.MotionEvent");g("set").invoke(null,e,"am",a);g("set").invoke(null,e,"ys",ys);g("set").invoke(null,e,"xs",xs);return (MotionEvent)e;}
 public static void main(String[] z)throws Exception{android.app.Activity ac=(android.app.Activity)g("mk").invoke(null,"android.app.Activity");final StringBuilder out=new StringBuilder();
  Window.Callback o=(Window.Callback)Proxy.newProxyInstance(HT.class.getClassLoader(),new Class[]{Window.Callback.class},(p,m,a)->m.getReturnType()==boolean.class?true:null);
  Hand h=new Hand(ac,o){void say(int d,boolean b){out.append("гром").append(d).append(' ');}void track(int dir){out.append("ТРЕК").append(dir>0?"+":"-").append(' ');}};
  // вертикально вверх = громкость
  h.dispatchTouchEvent(ev(0,new float[]{100},new float[]{400}));h.dispatchTouchEvent(ev(5,new float[]{100,120},new float[]{400,410}));h.dispatchTouchEvent(ev(5,new float[]{100,120,140},new float[]{400,410,420}));
  for(int i=1;i<5;i++)h.dispatchTouchEvent(ev(2,new float[]{100,120,140},new float[]{400-i*30,410-i*30,420-i*30}));h.dispatchTouchEvent(ev(1,new float[]{100},new float[]{280}));out.append("| ");
  // горизонтально вправо = следующий
  h.dispatchTouchEvent(ev(0,new float[]{300},new float[]{400}));h.dispatchTouchEvent(ev(5,new float[]{300,320},new float[]{400,405}));h.dispatchTouchEvent(ev(5,new float[]{300,320,340},new float[]{400,405,410}));
  for(int i=1;i<6;i++)h.dispatchTouchEvent(ev(2,new float[]{300+i*40,320+i*40,340+i*40},new float[]{400,405,410}));h.dispatchTouchEvent(ev(1,new float[]{540},new float[]{400}));out.append("| ");
  // горизонтально влево = предыдущий
  h.dispatchTouchEvent(ev(0,new float[]{700},new float[]{400}));h.dispatchTouchEvent(ev(5,new float[]{700,720},new float[]{400,405}));h.dispatchTouchEvent(ev(5,new float[]{700,720,740},new float[]{400,405,410}));
  for(int i=1;i<6;i++)h.dispatchTouchEvent(ev(2,new float[]{700-i*40,720-i*40,740-i*40},new float[]{400,405,410}));
  System.out.println(out);}}
