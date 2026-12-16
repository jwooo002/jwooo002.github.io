// Procedural terrain and cloud cover sampled on the visible hemisphere.
(()=>{
const world=document.querySelector('#world'),sky=document.querySelector('#space');
const scope=document.querySelector('.scope'),header=document.querySelector('header');
const button=document.querySelector('#motion'),sweep=document.querySelector('#sweep');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const {sin,cos,sqrt,abs,max,min,pow,PI}=Math;
let seed=241;
function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const lattice=Float32Array.from({length:65536},()=>random()-.5);
function noise(x,y){
 const a=Math.floor(x),b=Math.floor(y),i=(a+257*b)&65535;
 x-=a;y-=b;x*=x*(3-2*x);y*=y*(3-2*y);
 return (lattice[i]*(1-x)+lattice[(i+1)&65535]*x)*(1-y)+(lattice[(i+257)&65535]*(1-x)+lattice[(i+258)&65535]*x)*y
}
function terrain(x,y,n=8){
 let sum=0,s=1;
 for(let i=0;i<n;i++){
  sum+=noise(x,y)*s;s*=.58;
  const q=x*1.68-y*1.17;y=x*1.17+y*1.68;x=q;
 }
 return sum
}
function planet(){
 const n=innerWidth<720?820:1490,r=n*.27;
 world.width=world.height=n;
 const c=world.getContext('2d'),m=c.createImageData(n,n),p=m.data;
 const halo=c.createRadialGradient(n/2,n/2,r,n/2,n/2,r*1.76);
 halo.addColorStop(0,'#78ecffcf');halo.addColorStop(.05,'#49bfff65');halo.addColorStop(.25,'#118dff19');halo.addColorStop(1,'#146aff00');
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const x=(i-n/2)/r,y=(j-n/2)/r,d=x*x+y*y;
  if(d>1)continue;
  const z=sqrt(1-d),l=max(0,-.83*x-.52*y-.14*z),edge=pow(1-z,3);
  const u=x*4+z*1.2,v=y*4-z*.9;
  const a=terrain(u,v,5),b=terrain(v+25,u+12,5);
  const h=terrain(u+a,v+b);
  const land=min(1,max(0,(h+.04)*21));
  const cloud=terrain(u*2+b*1.9,v*3+a*2,8);
  const ice=min(1,max(0,(cloud-.12)*2.4));
  const light=pow(l,.72),glow=(.08+.92*light)*edge;
  const peaks=land*(.48+h+noise(u*82,v*82)*.35);
  const rim=pow(1-z,11),shade=.025+.975*light;
  const k=(j*n+i)*4;
  p[k]=3+shade*(8+78*peaks+171*ice)+glow*103+rim*96;
  p[k+1]=12+shade*(54+80*peaks+154*ice)+glow*153+rim*120;
  p[k+2]=23+shade*(89+74*peaks+143*ice)+glow*185+rim*110;
  p[k+3]=255;
 }
 c.putImageData(m,0,0);c.globalCompositeOperation='destination-over';
 c.fillStyle=halo;c.fillRect(0,0,n,n);
 c.globalCompositeOperation='source-over';
 const sx=n/2-r*.82,sy=n/2-r*.57;
 const sun=c.createRadialGradient(sx,sy,0,sx,sy,r*.63);
 sun.addColorStop(0,'#fff');sun.addColorStop(.035,'#dcfcff');sun.addColorStop(.17,'#94daff94');sun.addColorStop(1,'#408fff00');
 c.fillStyle=sun;c.fillRect(0,0,n,n);
 c.translate(sx,sy);c.scale(1.6,.012);c.fillStyle=sun;c.fillRect(-r,-r,2*r,2*r)
}
function stars(){
 const w=header.offsetWidth,h=header.offsetHeight,d=min(2,devicePixelRatio);
 sky.width=w*d;sky.height=h*d;
 const c=sky.getContext('2d');c.scale(d,d);
 for(let i=0;i<w*h/530;i++){
  const x=random()*w,y=random()*h,s=.35+pow(random(),6)*1.65;
  c.fillStyle='rgba(195,232,255,'+(.14+random()*.72)+')';c.fillRect(x,y,s,s);
  if(s>1.9){c.fillStyle='#9ce6ff55';c.fillRect(x-3,y,8,.7);c.fillRect(x,y-3,.7,8)}
 }
}
let x=0,y=0,dx=0,dy=0,time=0,last=0,id,paused=reduced.matches,visible=true;
function frame(now){
 if(paused||!visible||document.hidden)return;
 time+=min(.04,(now-last)/1000);last=now;
 x+=(dx-x)*.055;y+=(dy-y)*.055;
 const progress=min(1,scrollY/header.offsetHeight);
 world.style.transform='translate('+x+'px,'+y+'px) rotate('+(sin(time*.12)*6+x*.45)+'deg)';
 sweep.setAttribute('transform','rotate('+(time*10+progress*110)+')');
 scope.style.transform='translate(-50%,-50%) translateY('+progress*80+'px) scale('+(1+.22*progress)+')';
 sky.style.transform='translate('+(-x*.35)+'px,'+(-y*.35)+'px)';
 id=requestAnimationFrame(frame)
}
function sync(){
 cancelAnimationFrame(id);button.textContent=paused?'▷':'Ⅱ';
 button.ariaLabel=paused?'Play animation':'Pause animation';
 if(!paused)id=requestAnimationFrame(frame)
}
header.onpointermove=e=>{
 dx=(e.clientX/innerWidth-.5)*18;dy=(e.clientY/innerHeight-.5)*18
};
header.onpointerleave=()=>dx=dy=0;
button.onclick=()=>{paused=!paused;sync()};
reduced.onchange=()=>{paused=reduced.matches;sync()};
new ResizeObserver(stars).observe(header);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(header);
document.addEventListener('visibilitychange',sync);
planet();sync()
})();
