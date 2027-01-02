package uz.myscreen.phone;
import android.animation.*;import android.app.Activity;import android.content.*;import android.graphics.*;import android.os.*;import android.view.*;import android.widget.*;
import com.carlink.app.ui.*;import com.carlink.app.ui.home.*;import com.carlink.core.core.*;import com.carlink.core.detect.PairedPhone;
/** The only thing on the screen while the phone connects: a turning shape with a phone in it, one line of words, one button. */
public class Load extends FrameLayout{
 static int AC,SOFT,TEXT,DIM,BACK,CARD,ON;
 static void tones(Context c){boolean l=false;try{l=(c.getResources().getConfiguration().uiMode&48)==16;}catch(Throwable t){}AC=l?0xff4f5f95:0xffb8c4f8;SOFT=l?0xffdde1ff:0xff26345c;TEXT=l?0xff161616:0xfff2f2f2;DIM=l?0xff6b6b6b:0xff9a9a9a;BACK=l?0xfff1f1ef:0xff000000;CARD=l?0xffffffff:0xff1a1a1a;ON=l?0xffffffff:0xff1b2850;}
 static final Handler h=new Handler(Looper.getMainLooper());
 static Load home,car;static HomeUi ui;static HomeActions act;static boolean picked;static int want;
 /** FlowHome is about to draw: remember what it draws from. */
 public static void data(Object u,Object a){try{ui=(HomeUi)u;act=(HomeActions)a;}catch(Throwable t){ui=null;}}
 /** ...and this is the state it has worked out. */
 public static void mode(final Enum<?> m){try{final HomeUi u=ui;final HomeActions a=act;if(u==null||a==null)return;final boolean c=((Object)a).getClass().getName().contains("Waiting");h.post(new Runnable(){public void run(){try{times(u,m.name());Load l=c?car:home;if(l!=null)l.show(m.name(),u,a);}catch(Throwable t){drop();}}});}catch(Throwable t){drop();}}
 /** Anything wrong with this screen: take it away, the program's own one is underneath. */
 static void drop(){try{if(home!=null)home.gone();}catch(Throwable t){}try{if(car!=null)car.gone();}catch(Throwable t){}}
 static abstract class Tap implements OnClickListener{public final void onClick(View v){try{Way.touch();go();}catch(Throwable t){drop();}}abstract void go();}
 static void read(Activity a){Way.touch();try{String m=a.getIntent().getStringExtra("tel");want=m==null?0:m.equals("choose")?2:1;}catch(Throwable t){want=0;}picked=want!=2;}
 public static void reopen(Activity a){read(a);Load l=home;if(l!=null&&ui!=null&&act!=null)l.show(l.now,ui,act);}
 public static void over(Activity a){read(a);try{home=new Load(a,false);a.addContentView(home,new ViewGroup.LayoutParams(-1,-1));}catch(Throwable t){home=null;}}
 public static View wrap(View v){try{FrameLayout f=new Box(v.getContext());f.addView(v,-1,-1);car=new Load(v.getContext(),true);f.addView(car,-1,-1);return f;}catch(Throwable t){return v;}}
 /** Its page cannot be measured before it is on a screen: a quiet start gives the size without one. */
 static class Box extends FrameLayout{Box(Context c){super(c);}protected void onMeasure(int w,int q){if(isAttachedToWindow())super.onMeasure(w,q);else setMeasuredDimension(MeasureSpec.getSize(w),MeasureSpec.getSize(q));}protected void onLayout(boolean g,int l,int t,int r,int b){if(isAttachedToWindow())super.onLayout(g,l,t,r,b);}}
 /** Failures that one button solves; the rest keep the full page, it has its own steps. */
 static final String SIMPLE=" WIFI_DIRECT_TAKEN BLUETOOTH_OFF WIFI_OFF LOCATION_OFF BLUETOOTH ENGINE LINK_TOO_WEAK PHONE_DID_NOT_ANSWER PHONE_DID_NOT_JOIN PHONE_NEVER_REACHED_CAR PHONE_REFUSED_WIFI CAR_WIFI_SETUP_FAILED USB ";
 final boolean waiting;final float s;final View ring;final Phone pic;final TextView title,hint,one,two;final View gear;ObjectAnimator turn;String now="";long awayAt=-100000;boolean away;HomeActions a;HomeUi u;
 Typeface font(String n){try{return (Typeface)android.content.res.Resources.class.getMethod("getFont",int.class).invoke(getResources(),getResources().getIdentifier(n,"font",getContext().getPackageName()));}catch(Throwable t){return Typeface.DEFAULT;}}
 int d(float v){return Math.round(v*s);}
 TextView label(float z,int c,String f){TextView t=new TextView(getContext());t.setTextSize(0,z*s);t.setTextColor(c);t.setTypeface(font(f));t.setGravity(Gravity.CENTER);t.setIncludeFontPadding(false);return t;}
 TextView button(int bg,int fg){TextView t=label(25,fg,"carlink_inter_medium");t.setPadding(d(44),0,d(44),0);t.setMinWidth(d(220));
  android.graphics.drawable.GradientDrawable g=new android.graphics.drawable.GradientDrawable();g.setColor(bg);g.setCornerRadius(d(36));t.setBackground(new android.graphics.drawable.RippleDrawable(android.content.res.ColorStateList.valueOf(0x40ffffff),g,null));return t;}
 Load(Context c,boolean w){super(c);tones(c);waiting=w;android.util.DisplayMetrics q=getResources().getDisplayMetrics();s=Math.min(Math.max(q.widthPixels,q.heightPixels)/1280f,Math.min(q.widthPixels,q.heightPixels)/720f);setBackgroundColor(BACK);setClickable(true);
  LinearLayout k=new LinearLayout(c);k.setOrientation(1);k.setGravity(Gravity.CENTER_HORIZONTAL);FrameLayout b=new FrameLayout(c);ring=new Ring(c);ring.setLayerType(LAYER_TYPE_HARDWARE,null);b.addView(ring,new LayoutParams(d(220),d(220)));pic=new Phone(c);b.addView(pic,new LayoutParams(d(220),d(220)));k.addView(b);
  title=label(42,TEXT,"carlink_inter_display_semibold");k.addView(title,lp(d(38),-2));hint=label(24,DIM,"carlink_inter_regular");k.addView(hint,lp(d(16),-2));
  LinearLayout r=new LinearLayout(c);r.setGravity(Gravity.CENTER);one=button(AC,ON);two=button(CARD,TEXT);r.addView(one,new LinearLayout.LayoutParams(-2,d(72)));LinearLayout.LayoutParams z=new LinearLayout.LayoutParams(-2,d(72));z.leftMargin=d(18);r.addView(two,z);k.addView(r,lp(d(42),-2));
  addView(k,new LayoutParams(-2,-2,Gravity.CENTER));gear=new Gear(c);LayoutParams g=new LayoutParams(d(84),d(84),Gravity.RIGHT|Gravity.TOP);g.topMargin=d(68);g.rightMargin=d(20);addView(gear,g);
  gear.setOnClickListener(new Tap(){void go(){if(a==null)return;leave();a.navigate(Route.SETTINGS);}});
  title.setText(w?"":"Открываю");hint.setText("");one.setVisibility(GONE);two.setVisibility(INVISIBLE);gear.setVisibility(w?GONE:VISIBLE);if(!w)h.postDelayed(new Runnable(){public void run(){if(now.length()==0)gone();}},20000);}
 static LinearLayout.LayoutParams lp(int top,int hh){LinearLayout.LayoutParams p=new LinearLayout.LayoutParams(-2,hh);p.topMargin=top;return p;}
 void leave(){if(waiting)return;away=true;awayAt=SystemClock.uptimeMillis();gone();}
 void gone(){setVisibility(GONE);spin();}
 protected void onAttachedToWindow(){super.onAttachedToWindow();spin();}
 protected void onDetachedFromWindow(){super.onDetachedFromWindow();if(turn!=null)turn.cancel();turn=null;h.removeCallbacks(late);if(home==this)home=null;if(car==this)car=null;}
 public void onWindowFocusChanged(boolean f){super.onWindowFocusChanged(f);if(f&&!waiting&&away&&SystemClock.uptimeMillis()-awayAt>1500&&now.equals("CONNECTING")){away=false;setVisibility(VISIBLE);}spin();}
 void spin(){boolean on=isShown()&&isAttachedToWindow()&&!now.equals("READY_PHONE")&&!now.equals("NOT_ANSWERING")&&!now.equals("FAILED");try{if(on&&turn==null){turn=ObjectAnimator.ofFloat(ring,"rotation",ring.getRotation(),ring.getRotation()+360);turn.setDuration(9000);turn.setInterpolator(new android.view.animation.LinearInterpolator());turn.setRepeatCount(-1);turn.start();}else if(!on&&turn!=null){turn.cancel();turn=null;}}catch(Throwable t){turn=null;}}
 static boolean db(PairedPhone p){return p.kind==PhoneKind.ANDROID;}
 static boolean eq(PairedPhone a,PairedPhone b){return a==b||a.name!=null&&a.name.equals(b.name);}
 static boolean android(HomeUi u){LinkState l=u.home.link;if(l.engine!=null)return l.engine==Engine.ANDROID_AUTO;return u.home.defaultPhone!=null&&u.home.defaultPhone.kind==PhoneKind.ANDROID;}
 final Runnable late=new Runnable(){public void run(){if(now.equals("CONNECTING"))hint.setText("Разблокируй телефон и держи рядом");}};
 void put(TextView t,String w,OnClickListener c){t.setVisibility(w==null?GONE:VISIBLE);t.setText(w==null?"":w);t.setOnClickListener(c);}
 void show(String m,HomeUi x,HomeActions y){u=x;a=y;boolean first=!m.equals(now);if(first&&m.equals("CONNECTING"))away=false;now=m;
  // CarPlay is already there or on its way: open it, no new loading.
  if(!waiting&&want==1&&x.home.link.engine==Engine.CARPLAY&&m.equals("CONNECTED")){want=0;gone();a.returnToProjection();return;}
  if(!waiting&&want==1&&m.equals("CONNECTING")&&x.home.link.engine==Engine.CARPLAY){want=0;Way.open();}
  if(!waiting&&want==1){PairedPhone ipx=null;java.util.List<PairedPhone> ap=x.home.phones;if(ap!=null)for(PairedPhone q:ap)if(q!=null&&q.kind==PhoneKind.IPHONE){ipx=q;break;}if(ipx==null&&x.home.defaultPhone!=null&&x.home.defaultPhone.kind==PhoneKind.IPHONE)ipx=x.home.defaultPhone;want=0;
   if(ipx!=null){final PairedPhone pi=ipx;a.connect(pi);now="CONNECTING";title.setText("Подключаю iPhone");hint.setText("");put(one,null,null);put(two,"Отмена",new Tap(){void go(){a.disconnect();}});gear.setVisibility(VISIBLE);setVisibility(VISIBLE);spin();return;}}
  if(!waiting){PairedPhone ip=null,an=null;java.util.List<PairedPhone> all=x.home.phones;
   if(all!=null)for(PairedPhone q:all){if(q==null||q.kind==null)continue;if(q.kind==PhoneKind.IPHONE&&ip==null)ip=q;else if(q.kind==PhoneKind.ANDROID&&an==null)an=q;}
   PairedPhone df=x.home.defaultPhone;if(df!=null&&df.kind==PhoneKind.IPHONE&&ip==null)ip=df;if(df!=null&&df.kind==PhoneKind.ANDROID&&an==null)an=df;
   if(!picked&&ip!=null&&an!=null){final PairedPhone pi=ip,pa=an;now="CHOICE";title.setText("Какой телефон?");hint.setText("");gear.setVisibility(VISIBLE);
    put(one,"CarPlay",new Tap(){void go(){picked=true;a.connect(pi);}});put(two,"Android Auto",new Tap(){void go(){picked=true;a.connect(pa);}});setVisibility(VISIBLE);spin();return;}}
  final boolean dr=android(x);String tel=dr?"Android":"iPhone",app=dr?"Android Auto":"CarPlay";boolean mine=m.equals("CONNECTING")||m.equals("BLUETOOTH_OFF")||m.equals("READY_EMPTY")||m.equals("READY_PHONE")&&x.home.defaultPhone!=null&&!waiting||m.equals("NOT_ANSWERING")||m.equals("CONNECTED")||m.equals("FAILED");
  if(!mine||away&&!waiting){gone();return;}
  OnClickListener stop=new Tap(){void go(){a.disconnect();}};gear.setVisibility(waiting?GONE:VISIBLE);if(first){h.removeCallbacks(late);hint.setText("");}
  if(m.equals("CONNECTING")){title.setText("Подключаю "+tel);if(first)h.postDelayed(late,14000);put(one,null,null);put(two,"Отмена",stop);}
  else if(m.equals("CONNECTED")){if(waiting){title.setText("Открываю "+app);put(one,null,null);put(two,"Отмена",stop);}else{title.setText(app+" работает");put(one,"Вернуться",new Tap(){void go(){a.returnToProjection();}});put(two,"Отключить",stop);}}
  else if(m.equals("NOT_ANSWERING")){title.setText(tel+" не отвечает");hint.setText("Разблокируй его и проверь Bluetooth");put(one,"Ещё раз",new Tap(){void go(){a.retry();}});put(two,"Отмена",stop);}
  else if(m.equals("FAILED")){final LinkProblem q=x.home.link.problem;String k=q==null?"":q.name();boolean on=k.equals("BLUETOOTH_OFF")||k.equals("WIFI_OFF")||k.equals("LOCATION_OFF"),busy=k.equals("WIFI_DIRECT_TAKEN");title.setText("Не подключилось");
   hint.setText(k.equals("BLUETOOTH_OFF")?"Bluetooth в магнитоле выключен":k.equals("WIFI_OFF")?"Wi-Fi в магнитоле выключен":k.equals("LOCATION_OFF")?"Местоположение в магнитоле выключено":busy?"Связь занята другой программой":k.equals("PHONE_NOT_PAIRED")||k.equals("PAIRING_LOST")?"Свяжи телефон с магнитолой по Bluetooth":k.equals("PHONE_DID_NOT_JOIN")||k.equals("PHONE_REFUSED_WIFI")?"Включи Wi-Fi на телефоне":"Разблокируй телефон и держи рядом");
   put(one,on?"Включить":busy?"Освободить":"Ещё раз",on?new Tap(){void go(){a.fix(q);}}:busy?new Tap(){void go(){if(waiting)a.openHome();else a.freeWifiDirect();}}:new Tap(){void go(){a.retry();}});
   if(waiting)put(two,"Отмена",new Tap(){void go(){a.dismissFailure();}});else put(two,"Подробнее",new Tap(){void go(){leave();}});}
  else if(m.equals("BLUETOOTH_OFF")){title.setText("Bluetooth выключен");hint.setText("Без него телефон не найти");put(one,"Включить",new Tap(){void go(){a.fix(LinkProblem.valueOf("BLUETOOTH_OFF"));}});put(two,null,null);}
  else if(m.equals("READY_EMPTY")){title.setText("Телефон не найден");hint.setText("Свяжи его с магнитолой по Bluetooth");put(one,"Добавить",new Tap(){void go(){leave();a.openPhones();}});put(two,null,null);}
  else{PairedPhone d=x.home.defaultPhone,other=null;java.util.List<PairedPhone> ps=x.home.phones;
   if(ps!=null)for(PairedPhone q:ps){if(q==null||q.kind==null)continue;if(d==null)d=q;else if(q.kind!=d.kind&&!eq(q,d)){other=q;break;}}
   if(other!=null){final PairedPhone pa=d,pb=other;title.setText("Какой телефон?");hint.setText("");
    put(one,db(pa)?"Android Auto":"CarPlay",new Tap(){void go(){a.connect(pa);}});put(two,db(pb)?"Android Auto":"CarPlay",new Tap(){void go(){a.connect(pb);}});}
   else{final PairedPhone p=d;String n=p==null?null:p.name;title.setText(n==null||n.length()==0?tel:n);
    put(one,"Подключить",new Tap(){void go(){if(p!=null)a.connect(p);}});put(two,"Другой телефон",new Tap(){void go(){leave();a.openPhones();}});}}
  setVisibility(VISIBLE);spin();}
 // ---- how long it took, for the report in "Мой экран"
 static long from,at;static int step;static String log="",was="";
 static void times(HomeUi u,String m){long t=SystemClock.elapsedRealtime();if(m.equals("CONNECTING")){if(!was.equals(m)){from=at=t;step=0;log="";}int n=u.home.link.step;if(n!=step){if(step>0)log+=part(t);step=n;at=t;}}
  else if(was.equals("CONNECTING")&&from>0){log+=part(t);tell((m.equals("CONNECTED")?"Подключился за ":"Не вышло за ")+(t-from)/1000+" с ("+log.trim()+")"+(u.home.link.transport==null?"":", "+(u.home.link.transport.name().equals("USB")?"кабель":"без провода")));from=0;}was=m;}
 static String part(long t){String[] n={"старт","поиск","ответ","связь","картинка"};return (step>=0&&step<5?n[step]:"шаг "+step)+" "+(t-at+500)/1000+" ";}
 static void tell(String x){Load l=home!=null?home:car;if(l!=null)try{l.getContext().getApplicationContext().sendBroadcast(new Intent("uz.myscreen.car.TOOK").setClassName("uz.myscreen.car","uz.myscreen.car.Took").putExtra("t",x));}catch(Throwable t){}}
 // ---- drawing
 static class Ring extends View{final Paint p=new Paint(1);final Path q=new Path();Ring(Context c){super(c);}
  protected void onDraw(Canvas c){float r=getWidth()/2f;q.rewind();for(int i=0;i<=180;i++){double t=i*Math.PI/90,k=r*(.915+.075*Math.cos(9*t));float x=r+(float)(k*Math.cos(t)),y=r+(float)(k*Math.sin(t));if(i==0)q.moveTo(x,y);else q.lineTo(x,y);}q.close();p.setColor(SOFT);c.drawPath(q,p);}}
 static class Phone extends View{final Paint p=new Paint(1);Phone(Context c){super(c);}
  protected void onDraw(Canvas c){float k=getWidth()/220f;c.scale(k,k);p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(8);p.setStrokeCap(Paint.Cap.ROUND);p.setColor(AC);c.drawRoundRect(84,65,136,155,13,13,p);c.drawLine(104,140,116,140,p);}}
 static class Gear extends View{final Paint p=new Paint(1);final Path q=new Path();Gear(Context c){super(c);}
  protected void onDraw(Canvas c){float k=getWidth()/84f;c.scale(k,k);q.rewind();q.setFillType(Path.FillType.EVEN_ODD);for(int i=0;i<=160;i++){double t=i*Math.PI/80,r=14.5+2.6*Math.max(-1,Math.min(1,2.2*Math.cos(8*t)));float x=42+(float)(r*Math.cos(t)),y=42+(float)(r*Math.sin(t));if(i==0)q.moveTo(x,y);else q.lineTo(x,y);}q.close();q.addCircle(42,42,5.5f,Path.Direction.CW);p.setColor(0xff6a6a6a);c.drawPath(q,p);}}
}
