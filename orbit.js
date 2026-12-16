// Precompute an orthographic projection. Each frame only shifts longitude
// in the local NASA texture. The northern hemisphere faces the viewer.
(()=>{
const world=document.querySelector('#world'),sky=document.querySelector('#space');
const scope=document.querySelector('.scope'),header=document.querySelector('header');
const button=document.querySelector('#motion'),sweep=document.querySelector('#sweep');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const {sin,cos,sqrt,abs,max,min,pow,PI}=Math;
let seed=241;
function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const ctx=world.getContext('2d',{alpha:false});
const map=new Image();
let buffer,pixels,longitude,latitude,light,haze,terrain,width,ranges;
let angle=127,speed=0,drag=null,lastPaint=-100;
function project(){
 const n=min(820,Math.ceil(world.clientWidth*min(2,devicePixelRatio)));
 if(!terrain||!n||world.width===n&&buffer)return;
 world.width=world.height=n;
 buffer=ctx.createImageData(n,n);pixels=buffer.data;pixels.fill(255);
 longitude=new Float32Array(n*n);latitude=new Uint32Array(n*n);
 light=new Float32Array(n*n);haze=new Float32Array(n*n);ranges=[];
 const tilt=25*PI/180,ct=cos(tilt),st=sin(tilt);
 for(let j=0;j<n;j++){
  const y=1-2*(j+.5)/n,rad=sqrt(1-y*y);
  const start=Math.floor(n*(1-rad)/2);
  ranges.push([j*n+start,(j+1)*n-start]);
  for(let i=start;i<n-start;i++){
   const x=2*(i+.5)/n-1,z=sqrt(max(0,1-x*x-y*y)),k=j*n+i;
   longitude[k]=(Math.atan2(x,z*ct-y*st)/(2*PI)+.5)*width;
   latitude[k]=Math.floor(min(map.height-1,max(0,(.5-Math.asin(min(1,y*ct+z*st))/PI)*map.height)))*width;
   const sun=max(0,-.73*x+.45*y+.53*z);
   light[k]=.08+1.15*pow(sun,.67);
   haze[k]=pow(1-z,3)*(.13+sun)+.4*pow(1-z,14);
  }
 }
 paint()
}
function paint(){
 if(!buffer)return;
 const offset=angle*width/360;
 for(const [start,end] of ranges){
  for(let k=start;k<end;k++){
   let u=longitude[k]+offset;
   if(u>=width)u-=width;else if(u<0)u+=width;
   const a=4*(latitude[k]+(u|0)),b=(u>=width-1?a-4*(width-1):a+4),f=u-(u|0);
   const l=light[k],m=l*(1-f),q=l*f,g=haze[k],i=k*4;
   pixels[i]=2+terrain[a]*m+terrain[b]*q+130*g;
   pixels[i+1]=7+terrain[a+1]*m+terrain[b+1]*q+26*l+188*g;
   pixels[i+2]=15+terrain[a+2]*m+terrain[b+2]*q+57*l+230*g;
  }
 }
 ctx.putImageData(buffer,0,0);
 world.setAttribute('aria-valuenow',Math.round(angle))
}
map.onload=()=>{
 const temp=document.createElement('canvas');
 width=temp.width=map.naturalWidth;temp.height=map.naturalHeight;
 const c=temp.getContext('2d');c.drawImage(map,0,0);
 terrain=c.getImageData(0,0,width,temp.height).data;
 project()
};
map.src=earthMap;
new ResizeObserver(project).observe(world);
function turn(deg){angle=((angle+deg+540)%360+360)%360-180}
world.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 world.setPointerCapture(e.pointerId);
 speed=0;drag={id:e.pointerId,x:e.clientX,t:e.timeStamp}
};
world.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const delta=(drag.x-e.clientX)*150/world.clientWidth;
 const dt=max(8,e.timeStamp-drag.t);
 speed=max(-220,min(220,delta*1000/dt));
 turn(delta);drag.x=e.clientX;drag.t=e.timeStamp;
 if(paused)paint()
};
world.onlostpointercapture=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 if(paused||e.timeStamp-drag.t>90)speed=0;
 drag=null;paint()
};
world.onpointercancel=()=>{speed=0;drag=null};
world.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return;
 e.preventDefault();speed=0;
 if(e.key==='Home')angle=127;else turn(e.key==='ArrowRight'?12:-12);
 paint()
};
function translate(){
 const ko=document.documentElement.lang==='ko';
 world.setAttribute('aria-label',ko?'지구 회전 · 좌우 방향키':'Rotate Earth with left and right arrow keys');
 document.querySelector('#hint').textContent=ko?'드래그하여 회전':'Drag to rotate'
}
new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
translate();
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
 const dt=min(.05,(now-last)/1000);last=now;time+=dt;
 if(!drag){turn((speed-3)*dt);speed*=Math.exp(-4.2*dt)}
 if(now-lastPaint>=(drag?14:32)){paint();lastPaint=now}
 x+=(dx-x)*.055;y+=(dy-y)*.055;
 const progress=min(1,scrollY/header.offsetHeight);

 sweep.setAttribute('transform','rotate('+(time*10+progress*110)+')');
 scope.style.transform='translate(-50%,-50%) translateY('+progress*80+'px) scale('+(1+.22*progress)+')';
 sky.style.transform='translate('+(-x*.35)+'px,'+(-y*.35)+'px)';
 id=requestAnimationFrame(frame)
}
function sync(){
 cancelAnimationFrame(id);button.textContent=paused?'▷':'Ⅱ';
 button.ariaLabel=paused?'Play animation':'Pause animation';
 if(!paused)id=requestAnimationFrame(frame);else speed=0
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
sync()
})();
