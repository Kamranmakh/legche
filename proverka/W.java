package uz.myscreen.phone;
import java.lang.reflect.*;import com.carlink.core.core.*;import com.carlink.core.detect.*;import com.carlink.app.ui.home.*;
public class W{public static void main(String[] z)throws Exception{Method mk=Class.forName("Fk").getDeclaredMethod("mk",String.class);mk.setAccessible(true);android.app.Activity ac=(android.app.Activity)mk.invoke(null,"android.app.Activity");
 PairedPhone p=new PairedPhone();p.kind=PhoneKind.IPHONE;p.name="iPhone";
 for(String m:new String[]{"CONNECTED","CONNECTING","READY_PHONE","FAILED"}){Load.home=null;Load.over(ac);Load.want=1;Load.picked=true;Test.did.clear();HomeUi u=Test.ui(m.startsWith("CONN")?Engine.CARPLAY:null,1,p,null);u.home.phones=new java.util.ArrayList<PairedPhone>(java.util.Arrays.asList(p));
  Load.home.show(m,u,new Test.A());System.out.println(m+" -> "+Test.did+"  "+Test.look(Load.home));}}}
