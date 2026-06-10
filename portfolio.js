/* ================================================
   Henok Birhanu - Portfolio Showcase JavaScript
   Bento Grid + 30 Animated Project Scenes
   ================================================ */

const PROJECTS = [
  {id:1,num:'01',title:'Meridian Tower',cat:'arch',size:'hero',desc:'48-story hyper-realistic mixed-use tower.',tags:['Revit','Blender','UE5'],type:'Architecture',tools:'Revit, Blender, UE5',complexity:'Extreme',duration:'8 weeks'},
  {id:2,num:'02',title:'The Fold House',cat:'arch',size:'feat',desc:'Parametric folding-roof residence in Norwegian fjord.',tags:['Blender','UE5'],type:'Architecture',tools:'Blender, UE5',complexity:'High',duration:'4 weeks'},
  {id:3,num:'03',title:'Souk Revival',cat:'arch',size:'std',desc:'400-year-old Moroccan marketplace restoration.',tags:['Revit','Blender'],type:'Architecture',tools:'Revit, Blender',complexity:'High',duration:'6 weeks'},
  {id:4,num:'04',title:'Cloudline Station',cat:'arch',size:'std',desc:'Futuristic train station with tensile membrane.',tags:['Revit','UE5'],type:'Architecture',tools:'Revit, UE5',complexity:'High',duration:'5 weeks'},
  {id:5,num:'05',title:'Vertical Farm 2040',cat:'arch',size:'feat',desc:'30-story hydroponic farm tower.',tags:['Blender','Houdini'],type:'Architecture',tools:'Blender, Houdini',complexity:'High',duration:'5 weeks'},
  {id:6,num:'06',title:'The Glass Sermon',cat:'arch',size:'std',desc:'Modern chapel with parametric stained glass.',tags:['Revit','Blender'],type:'Architecture',tools:'Revit, Blender',complexity:'Medium',duration:'4 weeks'},
  {id:7,num:'07',title:'Neon District',cat:'arch',size:'hero',desc:'12-block cyberpunk city district.',tags:['UE5','Blender'],type:'Architecture',tools:'UE5, Blender',complexity:'Extreme',duration:'10 weeks'},
  {id:8,num:'08',title:'Timber Core',cat:'arch',size:'std',desc:'Mass timber CLT office building.',tags:['Revit','Blender'],type:'Architecture',tools:'Revit, Blender',complexity:'Medium',duration:'3 weeks'},
  {id:9,num:'09',title:'Desert Mirage Hotel',cat:'arch',size:'feat',desc:'Luxury desert resort with infinity pool.',tags:['Blender','UE5'],type:'Architecture',tools:'Blender, UE5',complexity:'High',duration:'6 weeks'},
  {id:10,num:'10',title:'The Archive',cat:'arch',size:'std',desc:'Library/museum hybrid with walkthrough.',tags:['Revit','UE5'],type:'Architecture',tools:'Revit, UE5',complexity:'High',duration:'5 weeks'},
  {id:11,num:'11',title:'Commander Zara',cat:'char',size:'hero',desc:'Sci-fi hero with hard-surface armor.',tags:['ZBrush','Blender'],type:'Character',tools:'ZBrush, Blender',complexity:'High',duration:'4 weeks'},
  {id:12,num:'12',title:'The Merchant',cat:'char',size:'feat',desc:'Medieval trader with 200+ wrinkle details.',tags:['ZBrush','Substance'],type:'Character',tools:'ZBrush, Substance',complexity:'High',duration:'5 weeks'},
  {id:13,num:'13',title:'Mecha Unit-7',cat:'char',size:'feat',desc:'Transforming 4-meter combat mech.',tags:['Blender','UE5'],type:'Character',tools:'Blender, UE5',complexity:'Extreme',duration:'7 weeks'},
  {id:14,num:'14',title:'Elder Spirit',cat:'char',size:'std',desc:'Ghibli-inspired forest guardian.',tags:['ZBrush','Blender'],type:'Character',tools:'ZBrush, Blender',complexity:'Medium',duration:'3 weeks'},
  {id:15,num:'15',title:'The Athlete',cat:'char',size:'std',desc:'Photorealistic sports figure.',tags:['ZBrush','MetaHuman'],type:'Character',tools:'ZBrush, UE5',complexity:'High',duration:'5 weeks'},
  {id:16,num:'16',title:'Pixel Knight',cat:'char',size:'micro',desc:'500-triangle low-poly character.',tags:['Blender','Low-Poly'],type:'Character',tools:'Blender',complexity:'Low',duration:'1 week'},
  {id:17,num:'17',title:'The Twins',cat:'char',size:'std',desc:'Horror concept with SSS skin.',tags:['ZBrush','Blender'],type:'Character',tools:'ZBrush, Blender',complexity:'High',duration:'4 weeks'},
  {id:18,num:'18',title:'Nara Street Samurai',cat:'char',size:'feat',desc:'Full character pipeline: concept to UE5.',tags:['Full Pipeline'],type:'Character',tools:'ZBrush, Blender, UE5',complexity:'Extreme',duration:'8 weeks'},
  {id:19,num:'19',title:'Awakening',cat:'anim',size:'hero',desc:'60s cinematic underwater-to-sky reveal.',tags:['Blender','AE'],type:'Animation',tools:'Blender, After Effects',complexity:'Extreme',duration:'6 weeks'},
  {id:20,num:'20',title:'The Mechanism',cat:'anim',size:'feat',desc:'500-gear clockwork self-assembly.',tags:['Blender'],type:'Animation',tools:'Blender',complexity:'High',duration:'3 weeks'},
  {id:21,num:'21',title:'Parkour Flow',cat:'anim',size:'std',desc:'Fluid parkour animation sequence.',tags:['Blender','Mixamo'],type:'Animation',tools:'Blender, Mixamo',complexity:'High',duration:'3 weeks'},
  {id:22,num:'22',title:'Chronos Watch',cat:'anim',size:'std',desc:'Luxury watch commercial.',tags:['Blender','Commercial'],type:'Animation',tools:'Blender, AE',complexity:'Medium',duration:'2 weeks'},
  {id:23,num:'23',title:'Destruction Test',cat:'anim',size:'feat',desc:'Building demolition physics sim.',tags:['Blender','UE5'],type:'Animation',tools:'Blender, UE5',complexity:'High',duration:'4 weeks'},
  {id:24,num:'24',title:'Growth',cat:'anim',size:'std',desc:'L-system tree growth animation.',tags:['Houdini','Blender'],type:'Animation',tools:'Houdini, Blender',complexity:'High',duration:'3 weeks'},
  {id:25,num:'25',title:'The Chase',cat:'anim',size:'std',desc:'Rain-soaked vehicle chase.',tags:['Blender','UE5'],type:'Animation',tools:'Blender, UE5',complexity:'High',duration:'4 weeks'},
  {id:26,num:'26',title:'Forgotten Temple',cat:'env',size:'hero',desc:'Jungle temple with Nanite + Lumen.',tags:['UE5','Quixel'],type:'Environment',tools:'UE5, Quixel',complexity:'Extreme',duration:'8 weeks'},
  {id:27,num:'27',title:'Martian Colony',cat:'env',size:'feat',desc:'Red planet settlement.',tags:['Blender','UE5'],type:'Environment',tools:'Blender, UE5',complexity:'High',duration:'6 weeks'},
  {id:28,num:'28',title:'Infinite Library',cat:'env',size:'feat',desc:'Escher-inspired impossible library.',tags:['Blender'],type:'Environment',tools:'Blender',complexity:'High',duration:'4 weeks'},
  {id:29,num:'29',title:'Storm Coast',cat:'env',size:'std',desc:'4km2 coastal landscape.',tags:['UE5','World Machine'],type:'Environment',tools:'UE5, World Machine',complexity:'High',duration:'5 weeks'},
  {id:30,num:'30',title:'Blade Market',cat:'env',size:'std',desc:'Cyberpunk night market, 400+ props.',tags:['UE5','Blender'],type:'Environment',tools:'UE5, Blender',complexity:'Extreme',duration:'9 weeks'}
];

/* === SCENE RENDERERS === */
const SCENES = {};
function lerp(a,b,t){return a+(b-a)*t;}

SCENES[1]=function(c,w,h,t){
  var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a0a1a');g.addColorStop(1,'#1a1a3a');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(var i=0;i<40;i++){c.fillStyle='rgba(255,255,255,'+(0.3+0.3*Math.sin(t*2+i))+')';c.fillRect((i*97.3)%w,(i*53.7)%(h*0.5),1.5,1.5);}
  for(var i=0;i<8;i++){var bx=i*(w/8),bw=w/10,bh=h*0.2+Math.sin(i)*h*0.1;c.fillStyle='rgba(30,30,60,'+(0.5+i*0.05)+')';c.fillRect(bx,h-bh-h*0.05,bw,bh);for(var wy=0;wy<bh;wy+=12)for(var wx=4;wx<bw-4;wx+=10){c.fillStyle='rgba(255,200,100,'+(Math.random()>0.6?0.4:0.05)+')';c.fillRect(bx+wx,h-bh-h*0.05+wy,5,6);}}
  var tw=w*0.18,tx=w/2-tw/2,th=h*0.75,ty=h-th-h*0.03;
  var tg=c.createLinearGradient(tx,ty,tx+tw,ty+th);tg.addColorStop(0,'rgba(100,140,200,0.3)');tg.addColorStop(0.5,'rgba(60,100,180,0.5)');tg.addColorStop(1,'rgba(40,60,120,0.4)');c.fillStyle=tg;c.fillRect(tx,ty,tw,th);
  for(var gy=0;gy<th;gy+=8){c.strokeStyle='rgba(100,180,255,'+(0.1+0.05*Math.sin(t+gy*0.1))+')';c.lineWidth=0.5;c.beginPath();c.moveTo(tx,ty+gy);c.lineTo(tx+tw,ty+gy);c.stroke();}
  for(var gy=6;gy<th;gy+=14)for(var gx=4;gx<tw-4;gx+=tw/6){c.fillStyle=Math.sin(t*0.5+gx*0.2+gy*0.1)>0.2?'rgba(255,220,130,'+(0.3+0.2*Math.sin(t*2+gx+gy))+')':'rgba(20,30,60,0.3)';c.fillRect(tx+gx,ty+gy,tw/6-6,8);}
  c.fillStyle='rgba(180,200,230,0.6)';c.beginPath();c.moveTo(w/2-3,ty);c.lineTo(w/2+3,ty);c.lineTo(w/2,ty-h*0.08);c.fill();
  c.fillStyle='rgba(255,50,50,'+(0.5+0.5*Math.sin(t*4))+')';c.beginPath();c.arc(w/2,ty-h*0.08,3,0,Math.PI*2);c.fill();
  c.fillStyle='#0d0d20';c.fillRect(0,h*0.97,w,h*0.03);
};

SCENES[2]=function(c,w,h,t){
  var g=c.createLinearGradient(0,0,0,h*0.6);g.addColorStop(0,'#1a2a3a');g.addColorStop(1,'#3a5a6a');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle='#1a3040';c.beginPath();c.moveTo(0,h*0.5);c.lineTo(w*0.15,h*0.2);c.lineTo(w*0.3,h*0.4);c.lineTo(w*0.5,h*0.15);c.lineTo(w*0.7,h*0.35);c.lineTo(w*0.85,h*0.2);c.lineTo(w,h*0.4);c.lineTo(w,h);c.lineTo(0,h);c.fill();
  var wy2=h*0.65;c.fillStyle='rgba(30,60,80,0.6)';c.fillRect(0,wy2,w,h-wy2);
  for(var i=0;i<20;i++){c.strokeStyle='rgba(100,180,220,'+(0.03+0.02*Math.sin(t+i))+')';c.beginPath();c.moveTo(0,wy2+i*(h-wy2)/20+Math.sin(t*2+i)*2);c.lineTo(w,wy2+i*(h-wy2)/20+Math.sin(t*2+i+1)*2);c.stroke();}
  var hx=w*0.3,hy=h*0.45,hw=w*0.4,hh=h*0.2;c.fillStyle='rgba(200,200,210,0.15)';c.fillRect(hx,hy,hw,hh);c.strokeStyle='rgba(200,220,240,0.4)';c.lineWidth=1;c.strokeRect(hx,hy,hw,hh);
  c.fillStyle='rgba(150,170,190,0.3)';c.beginPath();c.moveTo(hx-10,hy);c.lineTo(hx+hw*0.25,hy-h*0.12);c.lineTo(hx+hw*0.5,hy-h*0.05);c.lineTo(hx+hw*0.75,hy-h*0.15);c.lineTo(hx+hw+10,hy);c.fill();
  for(var gx=0;gx<4;gx++){c.fillStyle='rgba(180,220,255,'+(0.15+0.1*Math.sin(t+gx))+')';c.fillRect(hx+10+gx*(hw/4-5),hy+10,hw/4-15,hh-20);}
};

SCENES[3]=function(c,w,h,t){
  var g=c.createLinearGradient(0,0,0,h*0.3);g.addColorStop(0,'#2a1a10');g.addColorStop(1,'#4a3020');c.fillStyle=g;c.fillRect(0,0,w,h);
  var cx=w/2,cy=h*0.3;
  for(var d=5;d>=0;d--){var sc=1-d*0.12,al=0.15+d*0.05,aw=w*0.4*sc,ah=h*0.5*sc;c.fillStyle='rgba('+(60+d*20)+','+(40+d*10)+','+(20+d*10)+','+al+')';c.beginPath();c.ellipse(cx,cy+d*30,aw/2,ah*0.4,0,Math.PI,0);c.lineTo(cx+aw/2,h);c.lineTo(cx-aw/2,h);c.fill();if(d<4){c.fillStyle='rgba(255,180,50,'+(0.3+0.2*Math.sin(t*2+d))+')';c.beginPath();c.arc(cx,cy+d*30+20,4-d*0.5,0,Math.PI*2);c.fill();c.fillStyle='rgba(255,180,50,'+(0.1+0.05*Math.sin(t*2+d))+')';c.beginPath();c.arc(cx,cy+d*30+20,12-d,0,Math.PI*2);c.fill();}}
};

SCENES[4]=function(c,w,h,t){
  var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#e8f0ff');g.addColorStop(1,'#c0d8f0');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle='rgba(255,255,255,0.4)';for(var i=0;i<5;i++){c.beginPath();c.ellipse((i*w/4+t*20)%w,h*0.1+i*20,40,12,0,0,Math.PI*2);c.fill();}
  c.fillStyle='rgba(120,130,140,0.4)';for(var p=0;p<4;p++){c.fillRect(w*0.2+p*w*0.2-4,h*0.4,8,h*0.5);}
  c.fillStyle='rgba(180,190,200,0.3)';c.fillRect(w*0.1,h*0.38,w*0.8,h*0.06);
  c.strokeStyle='rgba(200,210,220,0.6)';c.lineWidth=2;c.beginPath();c.moveTo(w*0.1,h*0.35);for(var rx=0;rx<=1;rx+=0.02){c.lineTo(w*0.1+rx*w*0.8,h*0.35-Math.sin(rx*Math.PI*3)*0.08*h);}c.stroke();
  var tx=w*0.3+Math.sin(t*0.4)*w*0.15;c.fillStyle='rgba(80,100,200,0.5)';c.fillRect(tx,h*0.33,w*0.15,h*0.05);
};

SCENES[5]=function(c,w,h,t){
  var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1a0a');g.addColorStop(1,'#1a3a1a');c.fillStyle=g;c.fillRect(0,0,w,h);
  var tw=w*0.25,tx=w/2-tw/2,th=h*0.8,ty=h-th;c.fillStyle='rgba(40,80,40,0.3)';c.fillRect(tx,ty,tw,th);c.strokeStyle='rgba(80,180,80,0.3)';c.strokeRect(tx,ty,tw,th);
  for(var lv=0;lv<15;lv++){var ly=ty+lv*(th/15),gp=(t*0.3+lv*0.2)%(Math.PI*2),gi=0.2+0.3*Math.abs(Math.sin(gp));c.fillStyle='rgba(50,'+(150+Math.floor(gi*100))+',50,'+gi+')';c.fillRect(tx+4,ly+2,tw-8,th/15-4);for(var px=0;px<6;px++){var ph=(th/15-8)*(0.3+0.7*Math.abs(Math.sin(gp+px)));c.fillStyle='rgba(30,'+(180+px*10)+',30,'+(0.4+0.2*Math.sin(t+lv+px))+')';c.fillRect(tx+8+px*(tw-16)/6,ly+th/15-4-ph,3,ph);}}
  for(var d=0;d<10;d++){var dx=tx+10+d*(tw-20)/10,dy=(ty+t*50+d*70)%th+ty;c.fillStyle='rgba(100,200,255,0.4)';c.beginPath();c.arc(dx,dy,1.5,0,Math.PI*2);c.fill();}
};

SCENES[6]=function(c,w,h,t){
  c.fillStyle='#1a1520';c.fillRect(0,0,w,h);var cx=w/2;
  c.fillStyle='rgba(60,50,70,0.4)';c.beginPath();c.moveTo(w*0.25,h*0.85);c.lineTo(w*0.25,h*0.35);c.lineTo(cx,h*0.1);c.lineTo(w*0.75,h*0.35);c.lineTo(w*0.75,h*0.85);c.fill();
  var gr=Math.min(w*0.15,h*0.15),colors=['rgba(255,50,50,0.3)','rgba(50,50,255,0.3)','rgba(255,200,50,0.3)','rgba(50,200,50,0.3)','rgba(200,50,200,0.3)','rgba(50,200,200,0.3)'];
  for(var a=0;a<12;a++){c.fillStyle=colors[a%6];c.beginPath();c.moveTo(cx,h*0.32);c.arc(cx,h*0.32,gr,a*Math.PI/6+t*0.2,(a+1)*Math.PI/6+t*0.2);c.fill();}
  for(var r=0;r<6;r++){c.fillStyle='rgba(255,200,50,0.04)';c.beginPath();c.moveTo(cx,h*0.32);c.lineTo(cx+Math.cos(r*Math.PI/3+t*0.1)*w*0.6,h);c.lineTo(cx+Math.cos(r*Math.PI/3+0.3+t*0.1)*w*0.6,h);c.fill();}
  c.fillStyle='rgba(255,220,150,'+(0.4+0.2*Math.sin(t*2))+')';c.fillRect(cx-2,h*0.12,4,h*0.05);c.fillRect(cx-8,h*0.14,16,3);
};

SCENES[7]=function(c,w,h,t){
  c.fillStyle='#08080f';c.fillRect(0,0,w,h);
  c.strokeStyle='rgba(124,58,237,0.1)';var vy=h*0.3;for(var g=0;g<20;g++){c.beginPath();c.moveTo(g*w/20,h);c.lineTo(w/2,vy);c.stroke();}
  var nc=['#7c3aed','#06b6d4','#ef4444','#f59e0b','#10b981','#ec4899'];
  for(var b=0;b<10;b++){var bx=b*(w/10),bw=w/10-2,bh=h*0.15+Math.sin(b*1.5)*h*0.25,by=h-bh;c.fillStyle='rgba(15,15,25,0.8)';c.fillRect(bx,by,bw,bh);c.strokeStyle=nc[b%6];c.lineWidth=1.5;c.globalAlpha=0.4+0.2*Math.sin(t*2+b);c.strokeRect(bx+1,by+1,bw-2,bh-2);c.globalAlpha=1;for(var wy=4;wy<bh-4;wy+=10)for(var wx=3;wx<bw-3;wx+=8){c.fillStyle='rgba(255,255,255,'+(Math.random()>0.7?0.15:0.02)+')';c.fillRect(bx+wx,by+wy,5,6);}}
  for(var v=0;v<3;v++){var vx=(t*80+v*200)%w,vv=h*0.15+v*h*0.1;c.fillStyle=nc[v*2];c.fillRect(vx,vv,12,3);}
  c.strokeStyle='rgba(100,150,255,0.15)';for(var r=0;r<30;r++){var rx=(r*37+t*100)%w,ry=(r*71+t*200)%h;c.beginPath();c.moveTo(rx,ry);c.lineTo(rx-2,ry+10);c.stroke();}
};

SCENES[8]=function(c,w,h,t){
  var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f0ebe0');g.addColorStop(1,'#e0d8c8');c.fillStyle=g;c.fillRect(0,0,w,h);
  var bx=w*0.25,bw=w*0.5,bh=h*0.6,by=h-bh-h*0.1,ex=Math.sin(t*0.5)*0.3+0.3;
  for(var f=0;f<6;f++){var fy=by+f*(bh/6)+f*ex*15;c.fillStyle='rgba(180,140,90,'+(0.3+f*0.05)+')';c.fillRect(bx,fy,bw,bh/6-2);c.strokeStyle='rgba(140,100,60,0.15)';for(var g2=0;g2<8;g2++){c.beginPath();c.moveTo(bx,fy+g2*bh/48);c.lineTo(bx+bw,fy+g2*bh/48);c.stroke();}for(var wn=0;wn<5;wn++){c.fillStyle='rgba(200,230,255,0.3)';c.fillRect(bx+10+wn*(bw/5),fy+4,bw/5-15,bh/6-10);}}
  c.fillStyle='rgba(120,160,80,0.2)';c.fillRect(0,h*0.9,w,h*0.1);
};

SCENES[9]=function(c,w,h,t){
  var g=c.createLinearGradient(0,0,0,h*0.5);g.addColorStop(0,'#ff8c42');g.addColorStop(0.5,'#ffd166');g.addColorStop(1,'#ffe6b0');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle='rgba(255,220,100,0.6)';c.beginPath();c.arc(w*0.7,h*0.15,30,0,Math.PI*2);c.fill();
  c.fillStyle='#d4a860';c.beginPath();c.moveTo(0,h*0.6);for(var dx=0;dx<=w;dx+=20)c.lineTo(dx,h*0.55+Math.sin(dx*0.01+t*0.2)*20+Math.sin(dx*0.03)*10);c.lineTo(w,h);c.lineTo(0,h);c.fill();
  var hx=w*0.2,hw=w*0.6,hh=h*0.3,hy=h*0.45;c.fillStyle='rgba(255,250,240,0.4)';c.fillRect(hx,hy,hw,hh);
  for(var a=0;a<6;a++){c.strokeStyle='rgba(180,160,120,0.4)';c.beginPath();c.arc(hx+15+a*(hw-20)/6+10,hy+hh*0.4,12,Math.PI,0);c.lineTo(hx+15+a*(hw-20)/6+22,hy+hh*0.7);c.lineTo(hx+15+a*(hw-20)/6-2,hy+hh*0.7);c.stroke();}
  c.fillStyle='rgba(80,180,220,'+(0.3+0.1*Math.sin(t*2))+')';c.fillRect(hx+hw*0.1,hy+hh+10,hw*0.8,h*0.05);
  for(var ps=0;ps<10;ps++){c.fillStyle='rgba(255,255,255,'+(0.1+0.1*Math.sin(t*3+ps))+')';c.fillRect(hx+hw*0.1+ps*hw*0.08,hy+hh+12+Math.sin(t*2+ps)*2,hw*0.06,2);}
};

SCENES[10]=function(c,w,h,t){
  c.fillStyle='#12141a';c.fillRect(0,0,w,h);
  var fx=w*0.15,fw=w*0.7,fh=h*0.6,fy=h-fh-h*0.1;c.fillStyle='rgba(60,65,80,0.4)';c.fillRect(fx,fy,fw,fh);
  for(var gx=0;gx<8;gx++)for(var gy=0;gy<6;gy++){c.fillStyle=Math.sin(t+gx+gy*0.7)>0?'rgba(200,220,255,'+(0.1+0.1*Math.sin(t*1.5+gx+gy))+')':'rgba(30,35,50,0.3)';c.fillRect(fx+5+gx*(fw/8),fy+5+gy*(fh/6),fw/8-6,fh/6-6);}
  c.fillStyle='rgba(200,180,100,0.2)';c.fillRect(fx+fw*0.35,fy+fh-h*0.15,fw*0.3,h*0.15);
  c.fillStyle='rgba(80,85,100,0.3)';c.beginPath();c.moveTo(fx-20,fy);c.lineTo(fx+fw+20,fy);c.lineTo(fx+fw+10,fy-15);c.lineTo(fx-10,fy-15);c.fill();
  for(var p=0;p<4;p++){var px=fx+fw*0.3+p*fw*0.12+Math.sin(t+p)*5;c.fillStyle='rgba(200,200,200,0.2)';c.beginPath();c.ellipse(px,fy+fh-5,4,12,0,0,Math.PI*2);c.fill();c.beginPath();c.arc(px,fy+fh-20,3,0,Math.PI*2);c.fill();}
  c.fillStyle='rgba(40,42,50,0.5)';c.fillRect(0,h*0.9,w,h*0.1);
};

SCENES[11]=function(c,w,h,t){
  c.fillStyle='#0a0a15';c.fillRect(0,0,w,h);
  c.strokeStyle='rgba(124,58,237,0.2)';c.lineWidth=1;c.beginPath();c.ellipse(w/2,h*0.85,w*0.3,h*0.05,0,0,Math.PI*2);c.stroke();
  var cx=w/2+Math.sin(t*0.5)*5;c.save();c.translate(cx,h*0.4);
  c.fillStyle='rgba(180,160,200,0.4)';c.beginPath();c.ellipse(0,0,18,22,0,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(100,200,255,'+(0.3+0.2*Math.sin(t*3))+')';c.fillRect(-14,-5,28,8);
  c.fillStyle='rgba(100,80,140,0.5)';c.fillRect(-22,25,44,50);
  c.strokeStyle='rgba(150,130,200,0.4)';c.lineWidth=1;c.strokeRect(-20,27,40,20);c.strokeRect(-20,50,40,22);
  c.fillStyle='rgba(80,60,120,0.4)';c.fillRect(-32,28,10,45);c.fillRect(22,28,10,45);
  c.fillStyle='rgba(160,50,50,'+(0.3+0.1*Math.sin(t))+')';c.beginPath();c.moveTo(-20,30);c.quadraticCurveTo(-30+Math.sin(t*2)*8,60,-25+Math.sin(t*1.5)*10,120);c.lineTo(25+Math.sin(t*1.5+1)*10,120);c.quadraticCurveTo(30+Math.sin(t*2+1)*8,60,20,30);c.fill();
  c.fillStyle='rgba(70,50,100,0.4)';c.fillRect(-15,75,12,55);c.fillRect(3,75,12,55);
  c.restore();
};

SCENES[12]=function(c,w,h,t){
  c.fillStyle='#151210';c.fillRect(0,0,w,h);var cx=w/2;
  var rg=c.createRadialGradient(cx,h*0.3,10,cx,h*0.3,w*0.4);rg.addColorStop(0,'rgba(255,180,80,0.08)');rg.addColorStop(1,'transparent');c.fillStyle=rg;c.fillRect(0,0,w,h);
  c.fillStyle='rgba(180,140,100,0.4)';c.beginPath();c.ellipse(cx,h*0.2,20,25,0,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(120,100,80,0.3)';c.beginPath();c.moveTo(cx-15,h*0.22);c.quadraticCurveTo(cx,h*0.38,cx+15,h*0.22);c.fill();
  c.fillStyle='rgba(100,70,40,0.4)';c.beginPath();c.ellipse(cx,h*0.16,25,15,0,Math.PI,0);c.fill();
  c.fillStyle='rgba(140,100,60,0.35)';c.beginPath();c.moveTo(cx-25,h*0.28);c.lineTo(cx-35,h*0.75);c.lineTo(cx+35,h*0.75);c.lineTo(cx+25,h*0.28);c.fill();
  c.fillStyle='rgba(80,50,20,0.4)';c.fillRect(cx-25,h*0.45,50,6);
  for(var bg=0;bg<3;bg++){c.fillStyle='rgba('+(120+bg*20)+','+(80+bg*10)+','+(40+bg*10)+',0.3)';c.fillRect(cx-20+bg*15,h*0.46,10,14);}
};

SCENES[13]=function(c,w,h,t){
  c.fillStyle='#0a0c12';c.fillRect(0,0,w,h);var cx=w/2;
  var tf=Math.sin(t*0.3)*0.5+0.5;
  var by=h*0.25+tf*h*0.1;c.fillStyle='rgba(80,90,110,0.5)';c.fillRect(cx-30,by,60,40+tf*20);
  var lh=20+tf*60;c.fillStyle='rgba(60,70,90,0.5)';c.fillRect(cx-25,by+40+tf*20,18,lh);c.fillRect(cx+7,by+40+tf*20,18,lh);
  var aa=tf*Math.PI*0.4;c.save();c.translate(cx-30,by+10);c.rotate(-aa);c.fillStyle='rgba(70,80,100,0.5)';c.fillRect(-35,0,35,12);c.restore();
  c.save();c.translate(cx+30,by+10);c.rotate(aa);c.fillStyle='rgba(70,80,100,0.5)';c.fillRect(0,0,35,12);c.restore();
  var hy=by-15*tf;c.fillStyle='rgba(100,110,130,0.5)';c.fillRect(cx-12,hy-10,24,15);
  c.fillStyle='rgba(255,50,50,'+(0.5+0.3*Math.sin(t*4))+')';c.fillRect(cx-8,hy-6,6,4);c.fillRect(cx+2,hy-6,6,4);
  c.fillStyle='rgba(0,200,255,'+(0.2+0.3*Math.sin(t*3))+')';c.beginPath();c.arc(cx,by+25,8,0,Math.PI*2);c.fill();
};

SCENES[14]=function(c,w,h,t){
  var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a2a1a');g.addColorStop(1,'#0a1a0a');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(var ff=0;ff<15;ff++){c.fillStyle='rgba(200,255,100,'+(0.2+0.3*Math.sin(t*2+ff))+')';c.beginPath();c.arc((ff*67+Math.sin(t+ff)*30)%w,(ff*43+Math.cos(t*0.7+ff)*20)%h,2,0,Math.PI*2);c.fill();}
  var cx=w/2;c.fillStyle='rgba(180,200,180,0.25)';c.beginPath();c.ellipse(cx,h*0.45,40,55,0,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(50,80,50,0.4)';c.beginPath();c.arc(cx-12,h*0.38,5,0,Math.PI*2);c.fill();c.beginPath();c.arc(cx+12,h*0.38,5,0,Math.PI*2);c.fill();
  c.strokeStyle='rgba(50,80,50,0.3)';c.lineWidth=2;c.beginPath();c.arc(cx,h*0.42,10,0,Math.PI);c.stroke();
  c.strokeStyle='rgba(140,120,80,0.4)';c.lineWidth=2;
  for(var b=0;b<2;b++){var s=b===0?-1:1;c.beginPath();c.moveTo(cx+s*20,h*0.35);c.lineTo(cx+s*35,h*0.2);c.lineTo(cx+s*45,h*0.15);c.moveTo(cx+s*35,h*0.2);c.lineTo(cx+s*30,h*0.12);c.stroke();c.fillStyle='rgba(100,200,80,'+(0.3+0.1*Math.sin(t+b))+')';c.beginPath();c.arc(cx+s*45,h*0.15,4,0,Math.PI*2);c.fill();}
  for(var ws=0;ws<5;ws++){c.fillStyle='rgba(150,255,150,'+(0.1+0.1*Math.sin(t*2+ws))+')';c.beginPath();c.arc(cx+Math.sin(t+ws*1.3)*50,h*0.3+Math.cos(t*0.8+ws)*40,6,0,Math.PI*2);c.fill();}
};

SCENES[15]=function(c,w,h,t){
  c.fillStyle='#0f0f12';c.fillRect(0,0,w,h);var cx=w/2;
  var sg=c.createRadialGradient(cx,h*0.3,20,cx,h*0.3,w*0.5);sg.addColorStop(0,'rgba(200,180,160,0.1)');sg.addColorStop(1,'transparent');c.fillStyle=sg;c.fillRect(0,0,w,h);
  c.save();c.translate(cx,h*0.5);
  c.fillStyle='rgba(160,120,90,0.4)';c.beginPath();c.ellipse(0,-30,25,35,0,0,Math.PI*2);c.fill();
  c.beginPath();c.ellipse(0,-75,16,20,0,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(150,110,85,0.4)';c.fillRect(-38,-55,13,50);c.fillRect(25,-55,13,50);
  c.fillRect(-18,5,14,65);c.fillRect(4,5,14,65);
  c.fillStyle='rgba(200,50,50,0.2)';c.fillRect(-24,-55,48,25);
  c.restore();
};

SCENES[16]=function(c,w,h,t){
  c.fillStyle='#1a1a2e';c.fillRect(0,0,w,h);var s=6,ox=w/2-s*5,oy=h/2-s*5;
  var sprite=['..0HH0..', '.0HHHH0.', '.0EEEE0.', '..0EE0..', '.0AAAA0.', '0AAAAAA0', '0.AAAA.0', 'S.AAAA.S', '..LLLL..', '..LL.LL.', '..BB.BB.'];
  var cl={H:'#c0c0c0',E:'#ffcc99',A:'#4444aa',L:'#333366',S:'#cc8833',B:'#663300','0':'#222244'};
  var bob=Math.sin(t*3)*3;
  sprite.forEach(function(row,ry){for(var rx=0;rx<row.length;rx++){var ch=row[rx];if(ch!=='.'){c.fillStyle=cl[ch]||'#333';c.globalAlpha=0.7+0.2*Math.sin(t+rx+ry);c.fillRect(ox+rx*s,oy+ry*s+bob,s-1,s-1);}}});
  c.globalAlpha=1;c.save();c.translate(ox+8*s,oy+7*s+bob);c.rotate(Math.sin(t*2)*0.3);c.fillStyle='#cccccc';c.fillRect(0,-2,s*4,3);c.fillStyle='#ffcc00';c.fillRect(s*4,-3,3,7);c.restore();
};

SCENES[17]=function(c,w,h,t){
  c.fillStyle='#0a0808';c.fillRect(0,0,w,h);var cx=w/2;
  var rg=c.createRadialGradient(cx,h*0.4,10,cx,h*0.4,w*0.4);rg.addColorStop(0,'rgba(80,0,0,0.1)');rg.addColorStop(1,'transparent');c.fillStyle=rg;c.fillRect(0,0,w,h);
  c.fillStyle='rgba(180,160,150,0.15)';c.beginPath();c.ellipse(cx,h*0.45,35,50,0,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(190,170,160,0.2)';c.beginPath();c.ellipse(cx-18,h*0.25,14,18,-0.2,0,Math.PI*2);c.fill();c.beginPath();c.ellipse(cx+18,h*0.25,14,18,0.2,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(255,0,0,'+(0.4+0.3*Math.sin(t*3))+')';c.beginPath();c.arc(cx-22,h*0.24,3,0,Math.PI*2);c.fill();c.beginPath();c.arc(cx-14,h*0.24,3,0,Math.PI*2);c.fill();c.beginPath();c.arc(cx+14,h*0.24,3,0,Math.PI*2);c.fill();c.beginPath();c.arc(cx+22,h*0.24,3,0,Math.PI*2);c.fill();
  c.strokeStyle='rgba(150,30,30,'+(0.15+0.1*Math.sin(t*2))+')';c.lineWidth=0.5;
  for(var v=0;v<12;v++){c.beginPath();c.moveTo(cx-30+v*5,h*0.3);c.quadraticCurveTo(cx-30+v*5+Math.sin(t+v)*5,h*0.45,cx-30+v*5+Math.sin(v)*8,h*0.6);c.stroke();}
  if(Math.sin(t*10)>0.95){c.fillStyle='rgba(255,255,255,0.03)';c.fillRect(0,0,w,h);}
};

SCENES[18]=function(c,w,h,t){
  c.fillStyle='#0c0a12';c.fillRect(0,0,w,h);var cx=w/2;
  for(var r=0;r<20;r++){c.strokeStyle='rgba(200,50,255,0.1)';c.lineWidth=1;c.beginPath();c.moveTo((r*41+t*80)%w,(r*67+t*150)%h);c.lineTo((r*41+t*80)%w-1,(r*67+t*150)%h+12);c.stroke();}
  c.fillStyle='rgba(30,20,40,0.6)';c.beginPath();c.ellipse(cx,h*0.4,28,45,0,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(40,30,50,0.6)';c.beginPath();c.ellipse(cx,h*0.2,16,20,0,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(200,50,255,'+(0.4+0.2*Math.sin(t*3))+')';c.fillRect(cx-14,h*0.18,28,5);
  c.save();c.translate(cx+25,h*0.35);c.rotate(-0.3+Math.sin(t)*0.1);c.fillStyle='rgba(200,200,220,0.5)';c.fillRect(0,-1,60,2);c.fillStyle='rgba(120,80,40,0.5)';c.fillRect(-8,-3,10,6);c.restore();
  c.fillStyle='rgba(25,18,35,0.5)';c.fillRect(cx-15,h*0.55,12,50);c.fillRect(cx+3,h*0.55,12,50);
  var steps=['CONCEPT','SCULPT','RETOPO','UV','TEXTURE','RIG'];c.font='7px monospace';
  steps.forEach(function(s,i){c.fillStyle=Math.floor((t*0.5)%6)===i?'rgba(200,50,255,0.6)':'rgba(100,100,120,0.3)';c.fillText(s,10+i*(w-20)/6,h-8);});
};

SCENES[19]=function(c,w,h,t){
  var ph=(Math.sin(t*0.2)+1)/2;c.fillStyle=ph<0.5?'#0a1a2a':'#1a2a4a';c.fillRect(0,0,w,h);
  if(ph<0.5){for(var b=0;b<8;b++){c.fillStyle='rgba(40,60,80,'+(0.2+b*0.03)+')';c.fillRect(w*0.1+b*(w*0.1),h*0.4+b*10,w*0.06,h*0.3-b*20);}for(var bu=0;bu<15;bu++){c.strokeStyle='rgba(100,180,220,'+(0.2+0.1*Math.sin(t+bu))+')';c.beginPath();c.arc((bu*47)%w,h-(t*30+bu*40)%h,2+bu%3,0,Math.PI*2);c.stroke();}}
  else{for(var fc=0;fc<5;fc++){c.fillStyle='rgba(150,180,220,'+(0.15+fc*0.03)+')';c.fillRect(w*0.15+fc*w*0.16,h*0.2+Math.sin(t+fc)*10,w*0.08,h*0.15+fc*5);}}
  c.strokeStyle='rgba(100,200,255,'+(0.2+0.1*Math.sin(t*3))+')';c.lineWidth=2;c.beginPath();for(var sx=0;sx<w;sx+=5)c.lineTo(sx,h*0.5+Math.sin(sx*0.03+t*2)*5);c.stroke();
};

SCENES[20]=function(c,w,h,t){
  c.fillStyle='#0f0e0a';c.fillRect(0,0,w,h);
  function gear(gx,gy,gr,n,rot,col){c.save();c.translate(gx,gy);c.rotate(rot);c.strokeStyle=col;c.lineWidth=1;c.beginPath();for(var i=0;i<n;i++){var a=i*Math.PI*2/n,r1=gr*0.8,r2=gr;c.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);c.lineTo(Math.cos(a+0.02)*r2,Math.sin(a+0.02)*r2);c.lineTo(Math.cos(a+Math.PI/n-0.02)*r2,Math.sin(a+Math.PI/n-0.02)*r2);c.lineTo(Math.cos(a+Math.PI/n)*r1,Math.sin(a+Math.PI/n)*r1);}c.closePath();c.stroke();c.beginPath();c.arc(0,0,gr*0.2,0,Math.PI*2);c.stroke();c.restore();}
  var gs=[{x:w*0.3,y:h*0.35,r:35,n:12,s:1},{x:w*0.55,y:h*0.35,r:25,n:8,s:-1.4},{x:w*0.55,y:h*0.58,r:30,n:10,s:0.83},{x:w*0.35,y:h*0.62,r:20,n:7,s:-1.5},{x:w*0.7,y:h*0.5,r:22,n:9,s:-1.14},{x:w*0.2,y:h*0.55,r:18,n:6,s:1.2}];
  var gc=['rgba(200,170,80,0.5)','rgba(180,150,60,0.4)','rgba(220,190,100,0.45)','rgba(160,130,50,0.4)','rgba(190,160,70,0.45)','rgba(170,140,55,0.4)'];
  gs.forEach(function(g,i){gear(g.x,g.y,g.r,g.n,t*g.s,gc[i]);});
};

SCENES[21]=function(c,w,h,t){
  c.fillStyle='#12151a';c.fillRect(0,0,w,h);
  for(var b=0;b<8;b++){c.fillStyle='rgba(40,50,60,'+(0.3+b*0.05)+')';c.fillRect(b*w/8,h*0.3+b*10,w/9,h*0.6);}
  var ph=(t*0.8)%4,fx=w*0.2+ph*w*0.15,fy=h*0.4-Math.abs(Math.sin(ph*Math.PI))*h*0.2;
  c.fillStyle='rgba(200,200,200,0.5)';c.beginPath();c.arc(fx,fy,6,0,Math.PI*2);c.fill();c.fillRect(fx-3,fy+6,6,15);
  for(var mt=1;mt<5;mt++){var mx=fx-mt*15,my=h*0.4-Math.abs(Math.sin((ph-mt*0.2)*Math.PI))*h*0.2;c.fillStyle='rgba(200,200,200,'+(0.1/mt)+')';c.beginPath();c.arc(mx,my,6,0,Math.PI*2);c.fill();}
};

SCENES[22]=function(c,w,h,t){
  c.fillStyle='#0a0a0f';c.fillRect(0,0,w,h);var cx=w/2,cy=h/2,mr=Math.min(w,h)*0.3;
  c.strokeStyle='rgba(200,180,120,0.4)';c.lineWidth=2;c.beginPath();c.arc(cx,cy,mr,0,Math.PI*2);c.stroke();
  c.strokeStyle='rgba(200,180,120,0.6)';c.lineWidth=2;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(t*0.1)*30,cy+Math.sin(t*0.1)*30);c.stroke();
  c.lineWidth=1;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(t)*45,cy+Math.sin(t)*45);c.stroke();
  for(var hm=0;hm<12;hm++){var ha=hm*Math.PI/6;c.fillStyle='rgba(200,180,120,0.4)';c.beginPath();c.arc(cx+Math.cos(ha)*mr*0.9,cy+Math.sin(ha)*mr*0.9,2,0,Math.PI*2);c.fill();}
};

SCENES[23]=function(c,w,h,t){
  c.fillStyle='#0a0a0f';c.fillRect(0,0,w,h);
  var col=Math.min(1,(t*0.1)%2),bx=w*0.3,bw=w*0.4,bh=h*0.6*(1-col*0.5);
  c.fillStyle='rgba(120,120,130,0.4)';c.fillRect(bx,h-bh-h*0.05,bw,bh);
  for(var db=0;db<20;db++){var dx=bx+Math.random()*bw+Math.sin(t+db)*col*30,dy=h-bh+col*h*0.3*Math.random()+db*5,ds=3+Math.random()*8;c.fillStyle='rgba('+(100+Math.random()*60)+','+(100+Math.random()*50)+','+(110+Math.random()*40)+','+(0.3*col)+')';c.save();c.translate(dx,dy);c.rotate(t+db);c.fillRect(-ds/2,-ds/2,ds,ds);c.restore();}
  c.fillStyle='rgba(150,140,130,'+(0.1*col)+')';for(var dc=0;dc<5;dc++){c.beginPath();c.ellipse(bx+bw/2+Math.sin(t+dc)*30,h*0.7+dc*10,40+col*30,15+col*10,0,0,Math.PI*2);c.fill();}
};

SCENES[24]=function(c,w,h,t){
  var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1a0a');g.addColorStop(1,'#152015');c.fillStyle=g;c.fillRect(0,0,w,h);
  var gr=(Math.sin(t*0.3)+1)/2,cx=w/2,th=h*0.4*gr;
  c.fillStyle='rgba(100,70,40,0.5)';c.fillRect(cx-4,h*0.85-th,8,th);
  function branch(x,y,len,angle,depth){if(depth<=0||len<3)return;var ex=x+Math.cos(angle)*len,ey=y+Math.sin(angle)*len;c.strokeStyle='rgba(100,70,40,'+(0.3+depth*0.05)+')';c.lineWidth=depth;c.beginPath();c.moveTo(x,y);c.lineTo(ex,ey);c.stroke();if(depth<=2){var sn=(t*0.2)%3;c.fillStyle=sn<1?'rgba(50,180,50,0.3)':sn<2?'rgba(200,180,50,0.3)':'rgba(200,80,30,0.3)';c.beginPath();c.arc(ex,ey,4+depth,0,Math.PI*2);c.fill();}branch(ex,ey,len*0.65,angle-0.4,depth-1);branch(ex,ey,len*0.65,angle+0.4,depth-1);}
  if(gr>0.1)branch(cx,h*0.85-th,th*0.4,-Math.PI/2,Math.floor(gr*5)+1);
};

SCENES[25]=function(c,w,h,t){
  c.fillStyle='#0a0a12';c.fillRect(0,0,w,h);
  c.fillStyle='rgba(30,30,40,0.5)';c.beginPath();c.moveTo(w*0.3,h*0.5);c.lineTo(w*0.7,h*0.5);c.lineTo(w,h);c.lineTo(0,h);c.fill();
  c.strokeStyle='rgba(255,200,50,0.2)';c.setLineDash([10,10]);c.beginPath();c.moveTo(w/2,h*0.55);c.lineTo(w/2,h);c.stroke();c.setLineDash([]);
  c.strokeStyle='rgba(150,180,220,0.15)';for(var r=0;r<40;r++){c.beginPath();c.moveTo((r*31+t*120)%w,(r*53+t*250)%h);c.lineTo((r*31+t*120)%w-2,(r*53+t*250)%h+15);c.stroke();}
  var cx=w*0.3+((t*60)%w)*0.5;c.fillStyle='rgba(200,50,50,0.5)';c.fillRect(cx,h*0.65,40,15);c.fillStyle='rgba(150,30,30,0.5)';c.fillRect(cx+8,h*0.58,24,10);
  var hg=c.createRadialGradient(cx+40,h*0.68,2,cx+40,h*0.68,30);hg.addColorStop(0,'rgba(255,255,200,0.3)');hg.addColorStop(1,'transparent');c.fillStyle=hg;c.fillRect(cx+35,h*0.6,50,20);
  c.fillStyle='rgba(255,0,0,'+(0.4+0.2*Math.sin(t*5))+')';c.fillRect(cx,h*0.67,3,6);
};

SCENES[26]=function(c,w,h,t){
  var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1a0a');g.addColorStop(1,'#1a2a10');c.fillStyle=g;c.fillRect(0,0,w,h);
  var tx=w*0.25,tw=w*0.5,ty=h*0.3;c.fillStyle='rgba(100,100,80,0.3)';c.fillRect(tx,ty,tw,h*0.5);
  for(var col=0;col<6;col++){c.fillStyle='rgba(120,110,90,0.3)';c.fillRect(tx+col*(tw/5),ty,tw/7,h*0.5);}
  c.fillStyle='rgba(110,100,80,0.3)';c.beginPath();c.moveTo(tx-10,ty);c.lineTo(tx+tw/2,ty-h*0.1);c.lineTo(tx+tw+10,ty);c.fill();
  c.strokeStyle='rgba(50,150,50,0.3)';c.lineWidth=2;for(var v=0;v<8;v++){c.beginPath();c.moveTo(tx+v*(tw/8),ty);for(var vy=0;vy<h*0.5;vy+=10)c.lineTo(tx+v*(tw/8)+Math.sin(vy*0.05+t+v)*10,ty+vy);c.stroke();c.fillStyle='rgba(60,180,60,'+(0.2+0.1*Math.sin(t+v))+')';for(var lf=0;lf<3;lf++){c.beginPath();c.arc(tx+v*(tw/8)+Math.sin(lf*2+t+v)*8,ty+lf*h*0.15,5,0,Math.PI*2);c.fill();}}
  c.fillStyle='rgba(255,240,180,0.03)';c.beginPath();c.moveTo(w*0.6,0);c.lineTo(w*0.3,h);c.lineTo(w*0.8,h);c.fill();
};

SCENES[27]=function(c,w,h,t){
  var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a0a0a');g.addColorStop(1,'#3a1a10');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(var s=0;s<30;s++){c.fillStyle='rgba(255,255,255,'+(0.2+0.2*Math.sin(t+s))+')';c.fillRect((s*73)%w,(s*41)%(h*0.4),1,1);}
  c.fillStyle='rgba(200,180,160,0.3)';c.beginPath();c.arc(w*0.8,h*0.12,8,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(180,160,140,0.2)';c.beginPath();c.arc(w*0.65,h*0.08,5,0,Math.PI*2);c.fill();
  c.fillStyle='#3a2015';c.fillRect(0,h*0.65,w,h*0.35);
  for(var d=0;d<3;d++){var dx=w*0.2+d*w*0.25,dr=20+d*5;c.fillStyle='rgba(180,200,220,'+(0.15+d*0.05)+')';c.beginPath();c.arc(dx,h*0.65,dr,Math.PI,0);c.fill();c.fillStyle='rgba(200,180,100,'+(0.1+0.05*Math.sin(t+d))+')';c.beginPath();c.arc(dx,h*0.65,dr*0.6,Math.PI,0);c.fill();}
  var rx=w*0.6+Math.sin(t*0.3)*20;c.fillStyle='rgba(180,180,180,0.3)';c.fillRect(rx,h*0.63,15,6);
};

SCENES[28]=function(c,w,h,t){
  c.fillStyle='#0a0a12';c.fillRect(0,0,w,h);
  function shelf(sx,sy,sw,sh,dp){if(dp<=0)return;c.strokeStyle='rgba(150,130,100,'+(0.1+dp*0.05)+')';c.lineWidth=1;c.strokeRect(sx,sy,sw,sh);for(var bk=0;bk<Math.floor(sw/6);bk++){c.fillStyle='rgba('+(100+bk*15)+','+(60+bk*10)+','+(40+bk*8)+','+(0.2+dp*0.05)+')';c.fillRect(sx+3+bk*6,sy+3,4,sh-6);}shelf(sx+sw*0.1,sy-sh*0.6,sw*0.8,sh*0.5,dp-1);}
  for(var col=0;col<3;col++){var sx=w*0.1+col*(w*0.3);for(var r=0;r<4;r++)shelf(sx,h*0.2+r*h*0.18,w*0.25,h*0.15,2);}
  for(var fb=0;fb<4;fb++){c.fillStyle='rgba(180,150,100,'+(0.2+0.1*Math.sin(t+fb))+')';c.save();c.translate(w*0.3+fb*w*0.15+Math.sin(t+fb)*15,h*0.3+Math.cos(t*0.7+fb)*20);c.rotate(Math.sin(t*0.5+fb)*0.2);c.fillRect(-8,-5,16,10);c.restore();}
  c.fillStyle='rgba(255,200,100,'+(0.05+0.02*Math.sin(t*2))+')';c.beginPath();c.arc(w/2,h*0.15,60,0,Math.PI*2);c.fill();
};

SCENES[29]=function(c,w,h,t){
  var g=c.createLinearGradient(0,0,0,h*0.5);g.addColorStop(0,'#1a1a2a');g.addColorStop(1,'#2a3040');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(var sc=0;sc<6;sc++){c.fillStyle='rgba(60,65,80,'+(0.3+sc*0.03)+')';c.beginPath();c.ellipse((sc*w/5+t*5)%w,h*0.1+sc*10,60+sc*10,15+sc*3,0,0,Math.PI*2);c.fill();}
  if(Math.sin(t*7)>0.98){c.fillStyle='rgba(200,200,255,0.1)';c.fillRect(0,0,w,h);}
  for(var ow=0;ow<8;ow++){c.strokeStyle='rgba(40,80,120,'+(0.2+ow*0.02)+')';c.lineWidth=2;c.beginPath();for(var ox=0;ox<w;ox+=5)c.lineTo(ox,h*0.5+ow*h*0.05+Math.sin(ox*0.02+t*2+ow)*8);c.stroke();}
  c.fillStyle='rgba(60,70,50,0.5)';c.beginPath();c.moveTo(0,h*0.6);c.lineTo(w*0.3,h*0.55);c.lineTo(w*0.3,h);c.lineTo(0,h);c.fill();
  for(var gr=0;gr<20;gr++){c.strokeStyle='rgba(80,120,60,0.3)';c.lineWidth=1;c.beginPath();c.moveTo(gr*(w*0.3/20),h*0.57+gr);c.lineTo(gr*(w*0.3/20)+Math.sin(t*3+gr)*3,h*0.53+gr);c.stroke();}
};

SCENES[30]=function(c,w,h,t){
  c.fillStyle='#08060a';c.fillRect(0,0,w,h);
  c.fillStyle='rgba(20,15,25,0.5)';c.beginPath();c.moveTo(w*0.2,h*0.3);c.lineTo(0,h);c.lineTo(w,h);c.lineTo(w*0.8,h*0.3);c.fill();
  var signs=[{x:w*0.15,y:h*0.35,c:'#ff3366',t:'RAMEN'},{x:w*0.75,y:h*0.4,c:'#33ccff',t:'CYBER'},{x:w*0.25,y:h*0.5,c:'#ffcc00',t:'NEON'},{x:w*0.7,y:h*0.55,c:'#ff66ff',t:'BLADE'}];
  signs.forEach(function(sg,i){c.fillStyle=sg.c;c.globalAlpha=0.4+0.2*Math.sin(t*2+i);c.font='bold 10px sans-serif';c.fillText(sg.t,sg.x,sg.y);c.globalAlpha=0.05;c.beginPath();c.arc(sg.x+15,sg.y-3,20,0,Math.PI*2);c.fill();});
  c.globalAlpha=1;
  c.strokeStyle='rgba(100,150,200,0.12)';for(var r=0;r<30;r++){c.beginPath();c.moveTo((r*37+t*100)%w,(r*59+t*200)%h);c.lineTo((r*37+t*100)%w-1,(r*59+t*200)%h+10);c.stroke();}
  for(var st=0;st<3;st++){c.fillStyle='rgba(200,200,200,'+(0.03+0.02*Math.sin(t*2+st))+')';c.beginPath();c.ellipse(w*0.3+st*w*0.15,h*0.65+Math.sin(t+st)*5,8,15,0,0,Math.PI*2);c.fill();}
  for(var pp=0;pp<5;pp++){c.fillStyle='rgba(20,15,25,0.6)';var px=w*0.2+pp*w*0.13+Math.sin(t*0.5+pp)*3;c.beginPath();c.ellipse(px,h*0.72,5,14,0,0,Math.PI*2);c.fill();c.beginPath();c.arc(px,h*0.55,4,0,Math.PI*2);c.fill();}
};

/* === INITIALIZATION === */
document.addEventListener('DOMContentLoaded', function(){
  var filterBtns=document.querySelectorAll('.pf-filter-btn'),cards=document.querySelectorAll('.pf-card'),countEl=document.querySelector('.pf-filter-count'),activeFilters=new Set(['all']);
  filterBtns.forEach(function(btn){btn.addEventListener('click',function(){var cat=btn.dataset.cat;if(cat==='all'){activeFilters.clear();activeFilters.add('all');filterBtns.forEach(function(b){b.classList.remove('active')});btn.classList.add('active');}else{activeFilters.delete('all');var allBtn=document.querySelector('[data-cat="all"]');if(allBtn)allBtn.classList.remove('active');if(activeFilters.has(cat)){activeFilters.delete(cat);btn.classList.remove('active');}else{activeFilters.add(cat);btn.classList.add('active');}if(activeFilters.size===0){activeFilters.add('all');if(allBtn)allBtn.classList.add('active');}}var vis=0;cards.forEach(function(card){var show=activeFilters.has('all')||activeFilters.has(card.dataset.cat);card.style.display=show?'':'none';if(show)vis++;});if(countEl)countEl.textContent=vis+' projects';});});

  /* Card canvas animations */
  var canvasMap=new Map();
  cards.forEach(function(card){var id=parseInt(card.dataset.id),cv=card.querySelector('canvas');if(!cv||!SCENES[id])return;var ctx=cv.getContext('2d');canvasMap.set(id,{canvas:cv,ctx:ctx,id:id});function rs(){var r=card.getBoundingClientRect();cv.width=r.width*(window.devicePixelRatio||1);cv.height=r.height*(window.devicePixelRatio||1);cv.style.width='100%';cv.style.height='100%';}rs();window.addEventListener('resize',rs);});
  var startT=performance.now();
  function animCards(){var t=(performance.now()-startT)/1000;canvasMap.forEach(function(item){var cv=item.canvas,ctx=item.ctx,id=item.id;ctx.save();ctx.scale(window.devicePixelRatio||1,window.devicePixelRatio||1);if(SCENES[id])SCENES[id](ctx,cv.clientWidth,cv.clientHeight,t);ctx.restore();});requestAnimationFrame(animCards);}
  animCards();

  /* Project Modal */
  var modal=document.getElementById('projectModal'),mCanvas=document.getElementById('modalCanvas'),mTitle=document.querySelector('.pf-modal-title'),mSub=document.querySelector('.pf-modal-subtitle'),mText=document.querySelector('.pf-modal-text'),mClose=document.querySelector('.pf-modal-close'),mAnimId=null;
  cards.forEach(function(card){card.addEventListener('click',function(){var id=parseInt(card.dataset.id),proj=PROJECTS.find(function(p){return p.id===id});if(!proj)return;mTitle.textContent=proj.title;mSub.textContent=proj.type+' — Project '+proj.num;mText.textContent=proj.desc;var metas=document.querySelectorAll('.pf-modal-meta-value');if(metas[0])metas[0].textContent=proj.tools;if(metas[1])metas[1].textContent=proj.complexity;if(metas[2])metas[2].textContent=proj.duration;var mctx=mCanvas.getContext('2d');mCanvas.width=1100;mCanvas.height=400;if(mAnimId)cancelAnimationFrame(mAnimId);var ms=performance.now();function am(){var mt=(performance.now()-ms)/1000;mctx.clearRect(0,0,1100,400);if(SCENES[id])SCENES[id](mctx,1100,400,mt);mAnimId=requestAnimationFrame(am);}am();modal.classList.add('active');document.body.style.overflow='hidden';});});
  if(mClose)mClose.addEventListener('click',function(){modal.classList.remove('active');document.body.style.overflow='';if(mAnimId){cancelAnimationFrame(mAnimId);mAnimId=null;}});
  if(modal)modal.addEventListener('click',function(e){if(e.target===modal){modal.classList.remove('active');document.body.style.overflow='';if(mAnimId){cancelAnimationFrame(mAnimId);mAnimId=null;}}});

  /* Scroll Reveal */
  var reveals=document.querySelectorAll('.pf-reveal');
  var obs=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting)e.target.classList.add('visible');});},{threshold:0.1});
  reveals.forEach(function(el){obs.observe(el);});

  /* Navbar auto-hide */
  var lastScroll=0,nav=document.querySelector('.pf-nav');
  window.addEventListener('scroll',function(){var curr=window.scrollY;if(curr>lastScroll&&curr>100)nav.classList.add('hidden');else nav.classList.remove('hidden');lastScroll=curr;});

  /* Hero particles */
  var hc=document.getElementById('heroParticles');
  if(hc){var hctx=hc.getContext('2d'),pts=[];function initP(){hc.width=hc.clientWidth*2;hc.height=hc.clientHeight*2;pts=[];for(var i=0;i<60;i++)pts.push({x:Math.random()*hc.width,y:Math.random()*hc.height,vx:(Math.random()-0.5)*0.5,vy:(Math.random()-0.5)*0.5,r:Math.random()*2+1,c:'rgba('+(124+Math.floor(Math.random()*50))+','+(58+Math.floor(Math.random()*100))+','+(200+Math.floor(Math.random()*55))+','+(0.2+Math.random()*0.2)+')'});}initP();window.addEventListener('resize',initP);function animH(){hctx.clearRect(0,0,hc.width,hc.height);pts.forEach(function(p){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>hc.width)p.vx*=-1;if(p.y<0||p.y>hc.height)p.vy*=-1;hctx.fillStyle=p.c;hctx.beginPath();hctx.arc(p.x,p.y,p.r,0,Math.PI*2);hctx.fill();});for(var i=0;i<pts.length;i++)for(var j=i+1;j<pts.length;j++){var dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);if(d<150){hctx.strokeStyle='rgba(124,58,237,'+(0.05*(1-d/150))+')';hctx.beginPath();hctx.moveTo(pts[i].x,pts[i].y);hctx.lineTo(pts[j].x,pts[j].y);hctx.stroke();}}requestAnimationFrame(animH);}animH();}

  /* Page transition */
  var backBtn=document.querySelector('.pf-back-btn');
  if(backBtn)backBtn.addEventListener('click',function(e){e.preventDefault();var ov=document.querySelector('.page-transition-overlay');if(ov)ov.classList.add('active');setTimeout(function(){window.location.href=backBtn.getAttribute('href');},600);});
  var trOv=document.querySelector('.page-transition-overlay');
  if(trOv&&trOv.classList.contains('active'))setTimeout(function(){trOv.classList.remove('active');},300);
});
