// Project a rippling spherical surface into a transparent canvas.
(()=>{
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const header=canvas.parentElement, control=document.querySelector('#motion');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let W,H,R,X,Y,t=0,last=0,id,paused=reduce.matches,visible=true,pts=[];
let mx=-9999,my=-9999,force=0,hover=0;
const {sin,cos,PI,pow}=Math;
function size(){
 W=header.clientWidth;H=header.clientHeight;
 const d=Math.min(2,devicePixelRatio);
 canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);
 const narrow=W<=720;
 X=W*(narrow?.51:.755);Y=narrow?(document.querySelector('.intro').offsetTop+60)/2:H*.49;
 R=narrow?Math.min(W*.36,(Y-55)*.78):Math.min(W*.194,H*.352);
 const N=narrow?5800:13600;
 pts=Array.from({length:N},(_,i)=>{
  const y=1-2*(i+.5)/N,b=Math.sqrt(1-y*y),a=i*2.3999632;
  const dust=Math.random()<.13;
  return [b*cos(a),y,b*sin(a),dust?1+Math.random()**2*.86:1,Math.random(),Math.random()*PI*2];
 });
 draw()
}
function draw(){
 ctx.clearRect(0,0,W,H);
 const scroll=paused?0:Math.min(1,scrollY/H*1.65);
 const burst=scroll*scroll*(3-2*scroll);
 const angle=.24*t+burst*.53,ca=cos(angle),sa=sin(angle);
 const tilt=.48+.14*sin(t*.42),ct=cos(tilt),st=sin(tilt);
 const colors=['#627fff','#9390ff','#b69bff','#8eabff','#699eff','#74dafa','#96fff4','#e5fdff'];
 ctx.globalCompositeOperation='lighter';
 for(const [u,v,w,d,f,a] of pts){
  const ripple=.14*sin(4*u+3*w+t)*cos(4*v-1.7*w+t*.6)+.085*cos(6*w-3*u-t*.7)+.046*sin(9*v+4*u+t);
  const r=R*d*(1+ripple);
  const x=u*ca+w*sa,b=w*ca-u*sa,y=v*ct-b*st,z=v*st+b*ct;
  const k=r/(1-.14*z);
  let px=X+k*(x*.91+y*.415),py=Y+k*(y*.91-x*.415);
  const dx=px-mx,dy=py-my;
  const q=force*Math.exp(-(dx*dx+dy*dy)/(R*R*.095));
  px+=q*(dx*.6-dy*.3)+burst*R*(x+cos(a))*1.7;
  py+=q*(dy*.6+dx*.3)+burst*R*(y+sin(a))*1.7;
  const c=Math.min(7,Math.max(0,Math.floor(3.6+2*x-2*y+1.8*sin(4*w+v*3+t*.6)+q)));
  ctx.fillStyle=colors[c];
  const alpha=(.44+.32*z+.2*f+q*.4)*(d>1?.45:1);
  ctx.globalAlpha=Math.min(1,alpha)*(1-burst);
  const s=(.68+f*1.02+z*.44+q)*Math.min(1.25,.65+R/540);
  ctx.fillRect(px,py,s,s);
 }
 ctx.globalAlpha=1;
}
function tick(now){
 if(paused||!visible||document.hidden)return;
 if(now-last>31){t+=Math.min(.05,(now-last)/1000);last=now;force+=(hover-force)*.13;draw()}
 id=requestAnimationFrame(tick)
}
function sync(){
 cancelAnimationFrame(id);
 control.textContent=paused?'▷':'Ⅱ';
 control.ariaLabel=paused?'Play animation':'Pause animation';
 if(paused){force=0;draw()}else id=requestAnimationFrame(tick)
}
header.addEventListener('pointermove',e=>{
 const box=header.getBoundingClientRect();mx=e.clientX-box.left;my=e.clientY-box.top;hover=1
});
header.addEventListener('pointerleave',()=>hover=0);
control.onclick=()=>{paused=!paused;sync()};
reduce.onchange=()=>{paused=reduce.matches;sync()};
document.addEventListener('visibilitychange',sync);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(header);
new ResizeObserver(size).observe(header);
new ResizeObserver(size).observe(document.querySelector('.intro'));
size();sync();
})();
