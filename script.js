document.documentElement.classList.add('js');
var R=document.documentElement,$=function(s){return document.querySelector(s)};

/* ===== 10 themes, cross-fading, auto-change every 30 s ===== */
var TH=[
 {id:'dark',bg:'#050507'},{id:'navy',bg:'#0a0f2c'},{id:'magenta',bg:'#08040a'},
 {id:'light',bg:'#f4faff'},{id:'gold',bg:'#070705'},{id:'violet',bg:'#07050d'},
 {id:'whitepink',bg:'#fff7fa'},{id:'whitered',bg:'#fffafa'},{id:'whitemaroon',bg:'#fffaf8'},{id:'whiteblue',bg:'#f6fbff'}
],ti=0,tmr=null;
function auto(){var h=new Date().getHours();return h>=6&&h<18?3:0}
function setT(i){
 ti=(i+TH.length)%TH.length;R.dataset.theme=TH[ti].id;
 var m=document.querySelector('meta[name=theme-color]');
 if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m)}
 m.content=TH[ti].bg;
 try{localStorage.setItem('th2',ti)}catch(e){}
}
function startTimer(){clearInterval(tmr);tmr=setInterval(function(){setT(ti+1)},30000)}
$('#th').onclick=function(){setT(ti+1);startTimer()};
$('#mb').onclick=function(){$('#nv').classList.toggle('o')};
document.querySelectorAll('#nv a').forEach(function(a){a.onclick=function(){$('#nv').classList.remove('o')}});

/* marquee */
var sk='Java,Spring Boot,Spring Security,MySQL,Flyway,Next.js,React,Python,OpenCV,Flask,FastAPI,Gemini API,scikit-learn,TypeScript,JUnit 5,pytest,Swagger/OpenAPI'.split(',');
var mh='';for(var k=0;k<2;k++)sk.forEach(function(s,i){mh+=(i%2?'<em>'+s+'</em>':s)+'<span>✦</span>'});$('#mq').innerHTML=mh;

/* ===== loader: counter 1→100 + neon neural network / circuit brain ===== */
var ld=$('#ld'),nn=$('#n'),n=0,loaderRAF=0;
var iv=setInterval(function(){
 n+=Math.ceil(Math.random()*4);
 if(n>=100){n=100;clearInterval(iv);
  setTimeout(function(){ld.classList.add('out');document.body.classList.add('ready');R.classList.add('ready');
   setTimeout(function(){cancelAnimationFrame(loaderRAF);ld.style.display='none'},1200)},700)}
 nn.textContent=(n<10?'0':'')+n},70);

(function brainLoader(){
 var lc=$('#ldc');if(!lc)return;
 var x=lc.getContext('2d'),W,H,S,CX,CY,shown=0,nodes=[],edges=[],traces=[],pulses=[],seed=7;
 function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
 function inside(px,py){
  if(Math.abs(px)<0.035)return false;
  var L=Math.pow((px+0.5)/0.53,2)+Math.pow(py/0.72,2)<1,
      Rr=Math.pow((px-0.5)/0.53,2)+Math.pow(py/0.72,2)<1,
      St=Math.pow(px/0.13,2)+Math.pow((py-0.86)/0.2,2)<1;
  return L||Rr||St}
 /* build the brain once (normalised coords) */
 var tries=0;
 while(nodes.length<104&&tries++<9000){
  var px=rnd()*2.4-1.2,py=rnd()*1.8-0.85;
  if(!inside(px,py))continue;
  var ok=true;for(var i=0;i<nodes.length;i++){var dx=nodes[i].x-px,dy=nodes[i].y-py;if(dx*dx+dy*dy<0.0121){ok=false;break}}
  if(ok)nodes.push({x:px,y:py})}
 nodes.sort(function(a,b){return (a.x*a.x+a.y*a.y)-(b.x*b.x+b.y*b.y)});
 nodes.forEach(function(o,i){o.i=i;o.r=1.4+rnd()*1.8});
 var seen={};
 nodes.forEach(function(a){
  nodes.map(function(b){return{b:b,d:(a.x-b.x)*(a.x-b.x)+(a.y-b.y)*(a.y-b.y)}})
   .filter(function(o){return o.b!==a}).sort(function(p,q){return p.d-q.d}).slice(0,3)
   .forEach(function(o){var k=Math.min(a.i,o.b.i)+'-'+Math.max(a.i,o.b.i);
    if(!seen[k]&&o.d<0.07){seen[k]=1;edges.push({a:a,b:o.b,t:Math.max(a.i,o.b.i)/nodes.length})}})});
 /* circuit traces leaving the brain towards the screen edges */
 var outer=nodes.slice(-34).filter(function(_,i){return i%2===0});
 function size(){
  var d=Math.min(devicePixelRatio||1,2);W=lc.clientWidth;H=lc.clientHeight;lc.width=W*d;lc.height=H*d;x.setTransform(d,0,0,d,0,0);
  S=Math.min(W*0.42,H*0.30);CX=W/2;CY=H*0.42;
  traces=outer.map(function(o,i){
   var px=CX+o.x*S,py=CY+o.y*S,sx=o.x<0?-1:1,sy=(i%2?1:-1),d1=18+(i*13%40),d2=24+(i*17%50);
   var ex=sx>0?W+12:-12,p1=[px+sx*d1,py],p2=[p1[0]+sx*d2,py+sy*d2],p3=[ex,p2[1]];
   var pts=[[px,py],p1,p2,p3],len=[0],tot=0;
   for(var j=1;j<pts.length;j++){tot+=Math.hypot(pts[j][0]-pts[j-1][0],pts[j][1]-pts[j-1][1]);len.push(tot)}
   return{pts:pts,len:len,tot:tot,t:0.35+0.6*(i/outer.length)}})}
 addEventListener('resize',size);size();
 function clamp(v){return v<0?0:v>1?1:v}
 function at(path,u){ /* point on polyline, u 0..1 */
  var d=u*path.tot;for(var j=1;j<path.len.length;j++){if(d<=path.len[j]){var f=(d-path.len[j-1])/(path.len[j]-path.len[j-1]||1);
   return[path.pts[j-1][0]+(path.pts[j][0]-path.pts[j-1][0])*f,path.pts[j-1][1]+(path.pts[j][1]-path.pts[j-1][1])*f]}}
  return path.pts[path.pts.length-1]}
 function strokePart(path,u){
  x.beginPath();x.moveTo(path.pts[0][0],path.pts[0][1]);var d=u*path.tot;
  for(var j=1;j<path.pts.length;j++){
   if(d>=path.len[j]){x.lineTo(path.pts[j][0],path.pts[j][1])}
   else{var f=(d-path.len[j-1])/(path.len[j]-path.len[j-1]);
    x.lineTo(path.pts[j-1][0]+(path.pts[j][0]-path.pts[j-1][0])*f,path.pts[j-1][1]+(path.pts[j][1]-path.pts[j-1][1])*f);break}}
  x.stroke()}
 function frame(t){
  shown+=(n-shown)*0.1;var p=shown/100;
  x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';x.lineCap='round';x.lineJoin='round';
  /* traces */
  traces.forEach(function(tr){
   var u=clamp((p-tr.t*0.8)*3.2);if(u<=0)return;
   x.strokeStyle='rgba(25,184,255,.18)';x.lineWidth=5;strokeStart(tr,u);
   x.strokeStyle='rgba(90,215,255,.85)';x.lineWidth=1.3;strokeStart(tr,u);
   if(u>=1){var e=tr.pts[tr.pts.length-1];x.fillStyle='rgba(120,225,255,.9)';x.beginPath();x.arc(Math.min(Math.max(e[0],4),W-4),e[1],3,0,6.283);x.fill()}});
  function strokeStart(tr,u){strokePart(tr,u)}
  /* brain connections */
  edges.forEach(function(e){
   var u=clamp((p*1.08-e.t)*9);if(u<=0)return;
   var ax=CX+e.a.x*S,ay=CY+e.a.y*S,bx=CX+e.b.x*S,by=CY+e.b.y*S;
   x.strokeStyle='rgba(25,184,255,'+(0.18*u)+')';x.lineWidth=4;x.beginPath();x.moveTo(ax,ay);x.lineTo(ax+(bx-ax)*u,ay+(by-ay)*u);x.stroke();
   x.strokeStyle='rgba(95,215,255,'+(0.75*u)+')';x.lineWidth=1;x.beginPath();x.moveTo(ax,ay);x.lineTo(ax+(bx-ax)*u,ay+(by-ay)*u);x.stroke()});
  /* neurons */
  nodes.forEach(function(o){
   var u=clamp((p*1.08-o.i/nodes.length)*9);if(u<=0)return;
   var px=CX+o.x*S,py=CY+o.y*S,r=o.r*(0.6+0.4*u)*(1+0.25*Math.sin(t*0.004+o.i));
   var g=x.createRadialGradient(px,py,0,px,py,r*6);g.addColorStop(0,'rgba(120,225,255,'+(0.55*u)+')');g.addColorStop(1,'rgba(25,184,255,0)');
   x.fillStyle=g;x.beginPath();x.arc(px,py,r*6,0,6.283);x.fill();
   x.fillStyle='rgba(235,250,255,'+u+')';x.beginPath();x.arc(px,py,r,0,6.283);x.fill()});
  /* travelling signal pulses */
  if(p>0.04&&pulses.length<46&&Math.random()<0.55){
   var useT=traces.length&&Math.random()<0.3&&p>0.4,path;
   if(useT){var tr=traces[(Math.random()*traces.length)|0];if(clamp((p-tr.t*0.8)*3.2)>=1)path=tr}
   else{var e=edges[(Math.random()*edges.length)|0];if(e&&clamp((p*1.08-e.t)*9)>=1){var A=[CX+e.a.x*S,CY+e.a.y*S],B=[CX+e.b.x*S,CY+e.b.y*S];
    path={pts:[A,B],len:[0,Math.hypot(B[0]-A[0],B[1]-A[1])],tot:Math.hypot(B[0]-A[0],B[1]-A[1])}}}
   if(path)pulses.push({path:path,u:0,v:(path.tot>0?(60+Math.random()*90)/path.tot:0.05)/60})}
  pulses=pulses.filter(function(q){
   q.u+=q.v;if(q.u>=1)return false;var pt=at(q.path,q.u);
   var g=x.createRadialGradient(pt[0],pt[1],0,pt[0],pt[1],9);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.3,'rgba(80,210,255,.7)');g.addColorStop(1,'rgba(25,184,255,0)');
   x.fillStyle=g;x.beginPath();x.arc(pt[0],pt[1],9,0,6.283);x.fill();return true});
  x.globalCompositeOperation='source-over';
  loaderRAF=requestAnimationFrame(frame)}
 loaderRAF=requestAnimationFrame(frame);
})();

/* reveal + scrollspy + progress */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
var links=document.querySelectorAll('#side a'),secs=['top','profile','projects','resume'];
addEventListener('scroll',function(){var h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight);$('#bar').style.width=p*100+'%';
 var cur=0;secs.forEach(function(s,i){if($('#'+s).getBoundingClientRect().top<innerHeight*.5)cur=i});links.forEach(function(a,i){a.classList.toggle('on',i==cur)})},{passive:true});
/* cursor */
var cu=$('#cur'),cx=0,cy=0,tx=0,ty=0;addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;mx=e.clientX;my=e.clientY});
document.querySelectorAll('a,button,summary,.hob span').forEach(function(e){e.addEventListener('mouseenter',function(){cu.style.width=cu.style.height='54px'});e.addEventListener('mouseleave',function(){cu.style.width=cu.style.height='14px'})});

/* hero canvas: drifting light orbs that follow the pointer; colours follow the live (fading) theme */
var cv=$('#cv'),c=cv.getContext('2d'),W,H,mx=0,my=0,orbs=[],rgb=[[124,245,208],[108,123,255]],fg=[242,242,238],lum=0,fr=0;
function parseCol(v,fb){
 if(!v)return fb;v=v.trim();var m;
 if((m=v.match(/^#([0-9a-f]{6})$/i)))return[parseInt(m[1].substr(0,2),16),parseInt(m[1].substr(2,2),16),parseInt(m[1].substr(4,2),16)];
 if((m=v.match(/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/)))return[+m[1]|0,+m[2]|0,+m[3]|0];
 return fb}
function col(){var s=getComputedStyle(R),bg=parseCol(s.getPropertyValue('--bg'),[5,5,7]);
 rgb=[parseCol(s.getPropertyValue('--acc'),rgb[0]),parseCol(s.getPropertyValue('--acc2'),rgb[1])];
 fg=parseCol(s.getPropertyValue('--fg'),fg);lum=(0.2126*bg[0]+0.7152*bg[1]+0.0722*bg[2])/255}
function rs(){var d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0)}
addEventListener('resize',rs);rs();mx=W*.7;my=H*.4;
for(var i=0;i<5;i++)orbs.push({x:Math.random()*W,y:Math.random()*H,r:180+Math.random()*220,a:Math.random()*6.28,s:.0006+Math.random()*.0008,k:i%2});
(function f(t){cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;cu.style.transform='translate('+(cx-cu.offsetWidth/2)+'px,'+(cy-cu.offsetHeight/2)+'px)';
 if(fr++%4===0)col();
 c.clearRect(0,0,W,H);var al=.28-.06*lum;
 orbs.forEach(function(o,i){var px=o.x+Math.cos(t*o.s+o.a)*120+(mx-W/2)*.08*(i+1)/3,py=o.y+Math.sin(t*o.s*1.3+o.a)*90+(my-H/2)*.08*(i+1)/3,q=rgb[o.k];
  var g=c.createRadialGradient(px,py,0,px,py,o.r);g.addColorStop(0,'rgba('+q+','+al+')');g.addColorStop(1,'rgba('+q+',0)');c.fillStyle=g;c.fillRect(px-o.r,py-o.r,o.r*2,o.r*2)});
 /* fine grid */
 c.strokeStyle='rgba('+fg+',.05)';c.lineWidth=1;c.beginPath();for(var x=0;x<W;x+=80){c.moveTo(x,0);c.lineTo(x,H)}for(var y=0;y<H;y+=80){c.moveTo(0,y);c.lineTo(W,y)}c.stroke();
 requestAnimationFrame(f)})(0);

/* start: pick the saved theme (or day/night by clock), then rotate every 30 s */
var sv=null;try{sv=parseInt(localStorage.getItem('th2'),10)}catch(e){}
setT(isNaN(sv)||sv==null?auto():sv);startTimer();
