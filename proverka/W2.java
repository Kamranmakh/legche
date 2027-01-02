package uz.myscreen.phone;
import java.lang.reflect.*;import com.carlink.core.core.*;import com.carlink.core.detect.*;import com.carlink.app.ui.home.*;
public class W2{public static void main(String[] z)throws Exception{Method mk=Class.forName("Fk").getDeclaredMethod("mk",String.class);mk.setAccessible(true);android.app.Activity ac=(android.app.Activity)mk.invoke(null,"android.app.Activity");
 PairedPhone p=new PairedPhone();p.kind=PhoneKind.IPHONE;p.name="iPhone";Load.home=null;Load.over(ac);Load.want=1;Load.picked=true;
 for(String m:new String[]{"CONNECTING","CONNECTED","BLUETOOTH_OFF","READY_EMPTY","FAILED","PERMISSION"}){Test.did.clear();HomeUi u=Test.ui(m.startsWith("CONN")?Engine.CARPLAY:null,1,p,null);u.home.phones=new java.util.ArrayList<PairedPhone>(java.util.Arrays.asList(p));
  if(Load.home==null)Load.over(ac);if(m.equals("FAILED"))Load.want=0;Load.home.show(m,u,new Test.A());System.out.println(m+" -> "+Test.did+" want "+Load.want+"  "+Test.look(Load.home));}}}
