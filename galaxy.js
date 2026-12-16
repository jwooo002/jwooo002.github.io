// A deterministic stellar disk in galactic coordinates. The camera pulls
// away from one arm, then parks the nucleus beside the résumé.
(()=>{
 const host=document.querySelector('#home'),header=host.querySelector('header');
 const canvas=document.querySelector('#galaxy'),ctx=canvas.getContext('2d');
 const earth=host.querySelector('.scope'),intro=host.querySelector('.intro');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const {PI,sin,cos,exp,min,max,log}=Math;
 const clamp=v=>min(1,max(0,v));
 function ease(a,b,v){const x=clamp((v-a)/(b-a));return x*x*(3-2*x)}
 let seed=7962;
 function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 function bell(){return rand()+rand()+rand()+rand()-2}
 // Star clusters sit along a pair of logarithmic arms, with a thinner
 // secondary arm on either side and a spheroidal population at the core.
 const diskRadius=1024;
 const sky=[];
 for(let j=0;j<1900;j++)sky.push([rand(),rand(),.3+rand()**5*1.45,.08+rand()*.62]);
 // Rasterize once at a fixed inclination, then transform this layer during flight.
 function buildDisk(){
  const dust=[],stars=[];
  const palette=['#98caff','#63a0ff','#ccdcff','#ffccb1','#fff3de','#c3a2ff'];
  function emit(x,y,z,r,tone,opacity){stars.push([x,y,z,r,tone,opacity])}
  for(let j=0;j<2450;j++){
   const r=.03+rand()**1.13*.97,secondary=j%4===0;
   const a=(j%2)*PI+log(r+.18)*4.3+.16*sin(15*r)+(secondary?1.52:0)+bell()*.2;
   const x=r*cos(a),y=r*sin(a),spread=.008+.06*rand();
   const fade=(1-ease(.49,1,r))*(secondary ? .55 : 1);
   const tint=rand()<.15?5:rand()<.5?1:0;
   dust.push([x,y,bell()*.024,spread*2.5,tint,fade*(.017+rand()*.03)*ease(.05,.35,r)]);
   for(let i=0;i<18;i++){
    const angle=a+bell()*.13;
    const tone=rand()<.1?3:rand()<.32?2:tint;
    emit(r*cos(angle)+bell()*spread,r*sin(angle)+bell()*spread,bell()*.037,.45+rand()**6*1.5,tone,fade*(.24+rand()*.72)*(.16+.84*ease(.05,.35,r)))
   }
  }
  for(let i=0;i<14500;i++){
   const r=rand()**1.55*.73,a=rand()*2*PI;
   emit(r*cos(a),r*sin(a),bell()*(.03+.05*r),rand()+.28,r<.18?3:2,(1-r)*rand()*.52)
  }
  function sprite(color){
   const img=document.createElement('canvas');img.width=img.height=96;
   const c=img.getContext('2d'),g=c.createRadialGradient(48,48,0,48,48,48);
   g.addColorStop(0,color);g.addColorStop(.25,color+'99');g.addColorStop(.65,color+'24');g.addColorStop(1,color+'00');
   c.fillStyle=g;c.fillRect(0,0,96,96);return img
  }
  const lights=palette.map(sprite);
  const disk=document.createElement('canvas'),R=diskRadius;
  disk.width=R*2.5;disk.height=R*1.75;
  const ctx=disk.getContext('2d');
  ctx.translate(disk.width/2,disk.height/2);
  ctx.globalCompositeOperation='lighter';
  function glow(x,y,rx,ry,color,a){
   ctx.globalAlpha=clamp(a);ctx.drawImage(lights[color],x-rx,y-ry,rx*2,ry*2)
  }

  glow(0,0,R,.63*R,1,.18);glow(0,0,.45*R,.26*R,5,.12);
  // Perspective projection of the inclined disk and its off-plane stars.
  for(const [x,y,z,size,col,alpha] of dust){
   const k=R/(1+y*.19);
   glow(x*k,(y*.59+z)*k,size*k,size*k*.75,col,alpha)
  }
  for(const [x,y,z,size,col,alpha] of stars){
   const k=R/(1+y*.19);
   const u=x*k,t=(y*.59+z)*k;
   const s=size*1.4;
   ctx.globalAlpha=alpha;ctx.fillStyle=palette[col];
   ctx.fillRect(u,t,s,s);
   if(size>1.68)glow(u,t,s*5,s*5,col,alpha*.42)
  }
  glow(0,0,R*.265,R*.175,3,.44);
  glow(0,0,R*.116,R*.074,3,.65);
  glow(0,0,R*.052,R*.035,4,.98);
  glow(0,0,R*.24,R*.0025,4,.55);
  return disk
 }
 const disk=buildDisk();
 // Fine foreground stars keep the arm sharp before the full disk fits.
 const localStars=Array.from({length:3500},()=>[bell()*.25,bell()*.056,rand()**4*1.45+.42,rand()*.8]);
 const solar=solarSystem(ctx,()=>{prev=-1;request()});
 let w,h,cover,pin,travel,originX,originY,originR,raf=0,prev=-1;
 function measure(){
  cover=header.offsetHeight;pin=min(0,innerHeight-cover);
  host.style.setProperty('--cover',cover+'px');host.style.setProperty('--pin',pin+'px');
  w=canvas.clientWidth;h=canvas.clientHeight;travel=max(1,host.offsetHeight-cover);
  const d=min(2,devicePixelRatio,Math.sqrt(3300000/(w*h)));
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);
  originR=earth.offsetWidth*.378;
  originX=earth.offsetLeft+earth.offsetWidth/2;originY=earth.offsetTop+earth.offsetHeight/2;
  prev=-1;request()
 }
 function render(p,reading){
  ctx.clearRect(0,0,w,h);
  const away=ease(.56,.985,p),zoom=exp(1.92*(1-away));
  const small=w<=720;
  const base=min(w*(small ? .68 : .56),h*.81);
  const radius=base*zoom*(1+.58*reading);
  const brightness=1-(small ? .69 : .61)*reading;
  // Start in a spiral arm. The Sun and the arm share one projected position.
  const angle=-.36-.15*reading+.13*(1-away),pitch=.49+.51*away;
  const armX=-.29,armY=.266*pitch;
  const dx=(armX*cos(angle)-armY*sin(angle))*radius;
  const dy=(armX*sin(angle)+armY*cos(angle))*radius;
  const follow=1-ease(.59,.94,p)/zoom;
  const centerX=w*(.51-(small ? .39 : .35)*reading)-dx*follow;
  const centerY=h*(.49+.04*reading)-dy*follow;
  const anchor={x:centerX+dx,y:centerY+dy};
  // Nearby stars retreat more quickly than the distant field.
  const parallax=(1-away)*.35+(1-ease(.04,.56,p))*.4;
  ctx.fillStyle='#b0daff';
  for(const [x,y,s,alpha] of sky){
   const depth=1+s*parallax;
   ctx.globalAlpha=alpha*(1-.47*reading)*(.76+.24*away);
   ctx.fillRect((x-.43)*w*depth+w*.43,(y-.53)*h*depth+h*.53,s*depth,s*depth)
  }
  ctx.globalAlpha=1;
  if(p>.54){
   ctx.save();ctx.translate(centerX,centerY);
   ctx.rotate(angle);
   ctx.scale(radius/diskRadius,radius/diskRadius*pitch);
   ctx.globalAlpha=brightness*ease(.54,.78,p);
   ctx.drawImage(disk,-disk.width/2,-disk.height/2);
   const glow=ease(.53,.68,p)*(1-ease(.69,.87,p));
   if(glow>0){
    ctx.fillStyle='#e5efff';
    for(const [x,y,size,alpha] of localStars){
     const s=size*diskRadius/radius;
     ctx.globalAlpha=glow*alpha;
     ctx.fillRect((armX+x)*diskRadius,(.266+y)*diskRadius,s,s/pitch)
    }
   }
   ctx.restore()
  }
  if(p<.96){
   const earthView=solar(p,w,h,originX,originY+pin,originR,anchor);
   const css=host.style;
   css.setProperty('--earth',earthView.r/originR);
   css.setProperty('--panX',earthView.x-originX+'px');
   css.setProperty('--panY',earthView.y-originY-pin+'px')
  }
  if(reading){
   const veil=ctx.createLinearGradient(0,0,w,0);
   veil.addColorStop(0,'#01081726');veil.addColorStop(.43,'#0208198a');veil.addColorStop(1,'#020b19aa');
   ctx.globalAlpha=reading;ctx.fillStyle=veil;ctx.fillRect(0,0,w,h);ctx.globalAlpha=1
  }
 }
 // Ease discrete wheel steps without intercepting native scroll or anchor navigation.
 let flight=0,lastFrame=0;
 function update(now){
  raf=0;
  const offset=max(0,scrollY+pin),target=reduced.matches?1:clamp(offset/travel);
  const dt=min(32,now-lastFrame);lastFrame=now;
  if(prev<0||target===1||Math.abs(flight-target)>.28||Math.abs(flight-target)<.00035)flight=target;
  else{
   flight+=(target-flight)*(1-exp(-dt/48));
   request()
  }
  const p=flight;
  const reading=reduced.matches?1:ease(.03,.76,(offset-travel)/h);
  const key=Math.round(p*5000)+Math.round(reading*1000);
  if(prev===key)return;prev=key;

  const css=host.style;
  css.setProperty('--near',1-ease(.005,.115,p));
  css.setProperty('--copy',1-ease(.01,.10,p));
  css.setProperty('--rise',-65*ease(0,.22,p)+'px');
  css.setProperty('--instruments',1-ease(0,.09,p));
  css.setProperty('--visibility',1-ease(.565,.685,p));
  css.setProperty('--zoom',1-.1*ease(0,.12,p));
  host.classList.toggle('far',!reduced.matches&&p>.685);
  const hideEarth=!reduced.matches&&p>.24;
  if(earth.inert!==hideEarth)earth.inert=hideEarth;
  const hideIntro=!reduced.matches&&p>.10;
  if(intro.inert!==hideIntro)intro.inert=hideIntro;
  render(p,reading);
 }
 function request(){if(!raf)raf=requestAnimationFrame(update)}
 new ResizeObserver(measure).observe(header);
 new ResizeObserver(measure).observe(canvas);
 addEventListener('scroll',request,{passive:true});
 addEventListener('resize',measure);
 reduced.addEventListener('change',measure);
 measure();
})();
