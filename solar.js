// JPL Table 1, https://ssd.jpl.nasa.gov/planets/approx_pos.html
// a, e, I, L, longitude of perihelion, node at J2000, then rates per century.
// Each orbit is sampled once at page load. Scroll changes the view, not the date.
function solarSystem(ctx,request){
 const {PI,sin,cos,sqrt,atan2,min,max,exp}=Math;
 const tau=2*PI,rad=PI/180,T=(Date.now()-Date.UTC(2000,0,1,12))/(36525*86400000);
 const mix=(a,b,t)=>a+(b-a)*t;
 const ease=(a,b,t)=>{const s=max(0,min(1,(t-a)/(b-a)));return s*s*(3-2*s)};
 const bodies=[
  ['mercury',.16,.009,[.38709927,.20563593,7.00497902,252.25032350,77.45779628,48.33076593],[.00000037,.00001906,-.00594749,149472.67411175,.16047689,-.12534081]],
  ['venus',.25,.015,[.72333566,.00677672,3.39467605,181.97909950,131.60246718,76.67984255],[.00000390,-.00004107,-.00078890,58517.81538729,.00268329,-.27769418]],
  ['earth',.34,.017,[1.00000261,.01671123,-.00001531,100.46457166,102.93768193,0],[.00000562,-.00004392,-.01294668,35999.37244981,.32327364,0]],
  ['mars',.43,.012,[1.52371034,.09339410,1.84969142,-4.55343205,-23.94362959,49.55953891],[.00001847,.00007882,-.00813131,19140.30268499,.44441088,-.29257343]],
  ['jupiter',.63,.043,[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909],[-.00011607,-.00013253,-.00183714,3034.74612775,.21252668,.20469106]],
  ['saturn',.765,.034,[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448],[-.00125060,-.00050991,.00193609,1222.49362201,-.41897216,-.28867794]],
  ['uranus',.89,.023,[19.18916464,.04725744,.77263783,313.23810451,170.95427630,74.01692503],[-.00196176,-.00004397,-.00242939,428.48202785,.40805281,.04240589]],
  ['neptune',1,.022,[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574],[.00026291,.00005105,.00035372,218.45945325,-.32241464,-.00508664]]
 ].map(([name,radius,size,epoch,rate])=>{
  const [a,e,i,L,peri,node]=epoch.map((v,k)=>(v+T*rate[k])*(k<2?1:rad));
  const M=(L-peri)%tau;
  let E=M;
  for(let j=0;j<6;j++)E-=(E-e*sin(E)-M)/(1-e*cos(E));
  const omega=peri-node;
  function position(angle){
   const x=a*(cos(angle)-e),y=a*sqrt(1-e*e)*sin(angle);
   const u=x*cos(omega)-y*sin(omega),v=x*sin(omega)+y*cos(omega);
   // Compress the semi-major axes for legibility, preserving each orbit's shape.
   return [u*cos(node)-v*sin(node)*cos(i),u*sin(node)+v*cos(node)*cos(i),v*sin(i)].map(n=>n*radius/a)
  }
  return {name,size,point:position(E),path:Array.from({length:180},(_,j)=>position(j*tau/180))}
 });
 const earth=bodies[2].point,longitude=atan2(earth[1],earth[0]);
 let seed=95153;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const belt=Array.from({length:1700},()=>{
  const a=random()*tau,r=.539+.056*(random()+random()-1);
  return [r*cos(a),r*sin(a),.029*(random()-.5),.3+random()**4*1.3]
 });
 const maps={};
 for(const [name,src] of Object.entries(planetMaps)){
  const img=new Image();
  img.onload=()=>{
   const tile=document.createElement('canvas'),c=tile.getContext('2d');
   tile.width=img.width;tile.height=img.height;
   c.drawImage(img,0,0);
   maps[name]=c.getImageData(0,0,img.width,img.height);
   request()
  };
  img.src=src
 }
 // Orthographic map projection. Bake the texture once, shade toward the Sun in screen space.
 const spheres={};
 function sphere(name){
  if(spheres[name])return spheres[name];
  const map=maps[name];
  if(!map)return;
  const tile=document.createElement('canvas'),c=tile.getContext('2d'),n=160;
  tile.width=tile.height=n;
  const pixels=c.createImageData(n,n);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const x=(2*i+1)/n-1,y=(2*j+1)/n-1,z2=1-x*x-y*y;
   if(z2<0)continue;
   const u=name==='mercury' ? .5+.11*x : .5+atan2(x,sqrt(z2))/tau;
   const v=name==='mercury' ? .5+.14*y : .5+Math.asin(y)/PI;
   const k=4*((v*map.height|0)*map.width+(u*map.width|0)),b=4*(j*n+i);
   for(let f=0;f<3;f++)pixels.data[b+f]=map.data[k+f];
   pixels.data[b+3]=255
  }
  c.putImageData(pixels,0,0);return spheres[name]=tile
 }
 function circle(r){ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.fill()}
 function rings(front,r){
  ctx.save();ctx.rotate(-.32);
  for(const [a,b,color] of [[1.22,1.49,'#91877999'],[1.52,1.92,'#f1d9a7db'],[2,2.24,'#dfc79ecc'],[2.27,2.34,'#efe4c696']]){
   ctx.beginPath();ctx.ellipse(0,0,(a+b)*r/2,(a+b)*r*.135,0,front?0:PI,front?PI:tau);
   ctx.lineWidth=(b-a)*r*.78;ctx.strokeStyle=color;ctx.stroke()
  }
  ctx.restore()
 }
 function planet(name,x,y,r,light){
  ctx.save();ctx.translate(x,y);
  if(name==='saturn')rings(false,r);
  const tile=sphere(name);
  ctx.save();ctx.rotate(name==='saturn'?-.32:name==='uranus'?1.45:.09);
  if(tile)ctx.drawImage(tile,-r,-r,r*2,r*2);
  else {ctx.fillStyle='#adbcc9';circle(r)}
  ctx.restore();
  ctx.save();ctx.rotate(light);
  const shade=ctx.createRadialGradient(.62*r,0,0,.62*r,0,r*1.54);
  shade.addColorStop(0,'#fff9de40');shade.addColorStop(.4,'#15244318');
  shade.addColorStop(.81,'#010619db');shade.addColorStop(1,'#010514ee');
  ctx.fillStyle=shade;circle(r);
  ctx.strokeStyle='#cff1ff4a';ctx.lineWidth=min(.85,r*.08);ctx.stroke();
  ctx.restore();
  if(name==='saturn')rings(true,r);
  ctx.restore()
 }
 // Static corona and fine granulation are reused throughout the dolly.
 const corona=document.createElement('canvas'),c=corona.getContext('2d');
 corona.width=corona.height=768;c.translate(384,384);
 const glow=c.createRadialGradient(0,0,0,0,0,384);
 for(const [t,color] of [[0,'#ffffff'],[.13,'#fffbdc'],[.16,'#ffcc65e0'],[.22,'#ff9b327d'],[.41,'#ff772524'],[1,'#f6621200']])glow.addColorStop(t,color);
 c.fillStyle=glow;c.fillRect(-384,-384,768,768);
 for(let i=0;i<2200;i++){
  const a=random()*tau,r=58+random()**5*230;
  c.strokeStyle='rgba(255,178,77,'+(.01+random()*.062)+')';
  c.beginPath();c.moveTo(52*cos(a),52*sin(a));c.lineTo(r*cos(a),r*sin(a));c.stroke()
 }
 const surface=c.createRadialGradient(-8,-8,0,0,0,57);
 surface.addColorStop(0,'#fffef0');surface.addColorStop(.8,'#fff5ae');surface.addColorStop(.96,'#ffca51');surface.addColorStop(1,'#fffdda');
 c.fillStyle=surface;c.beginPath();c.arc(0,0,57,0,tau);c.fill();
 for(let i=0;i<5800;i++){
  const a=random()*tau,r=sqrt(random())*57;
  c.fillStyle=random()<.42?'#ff9a2526':'#ffffff66';c.fillRect(r*cos(a),r*sin(a),1.6,1.6)
 }

 return function draw(p,w,h,startX,startY,startR,anchor){
  const small=w<=720,approach=ease(.10,.455,p),departure=ease(.49,.775,p);
  const base=min(w*.45,h*.54),shrink=exp(-5.6*departure);
  const zoom=exp(2.43*(1-approach)),radius=base*zoom*shrink;
  const yaw=longitude+.98-.35*approach-.22*departure,tilt=.35+(small ? .39 : .25)*approach+.12*departure;
  const roll=-.13-.09*approach-.11*departure;
  const cy=cos(yaw),sy=sin(yaw),cr=cos(roll),sr=sin(roll);
  function project([x,y,z]){
   const u=x*cy+y*sy,v=(x*sy-y*cy)*tilt-z*sqrt(1-tilt*tilt);
   return [(u*cr-v*sr)*radius,(u*sr+v*cr)*radius]
  }
  // Follow Earth in close-up. Let the Sun enter from the left as the field widens.
  const [ex,ey]=project(earth),track=ease(.005,.36,p);
  const x=mix(startX,anchor.x+ex/zoom,track);
  const y=mix(startY,anchor.y+ey/zoom,track);
  const sx=x-ex,sy0=y-ey;
  const size=max(small?225:385,base)*zoom**.56*shrink**.82;
  const r=mix(startR*exp(-10*p),size*bodies[2].size,ease(.08,.32,p));
  const opacity=ease(.015,.12,p)*(1-ease(.56,.73,p));
  ctx.save();ctx.translate(sx,sy0);
  ctx.save();
  const sun=max(1.25,size*.065),halo=max(12,sun*6.75);
  ctx.globalAlpha=ease(.10,.19,p)*(1-ease(.77,.96,p));
  ctx.globalCompositeOperation='lighter';
  ctx.drawImage(corona,-halo,-halo,2*halo,2*halo);
  ctx.restore();
  if(opacity>0){
   ctx.globalAlpha=opacity*ease(.09,.20,p);
   ctx.lineWidth=.84;
   for(const body of bodies){
    ctx.strokeStyle=body.name==='earth'?'#86d6ff99':'#a8ceef51';
    ctx.beginPath();
    for(const point of body.path)ctx.lineTo(...project(point));
    ctx.closePath();ctx.stroke()
   }
   ctx.fillStyle='#ffdeb579';
   for(const point of belt){
    const [u,v]=project(point),s=point[3]*min(1.7,sqrt(radius/540));
    ctx.fillRect(u,v,s,s)
   }
   for(const body of bodies){
    if(body.name==='earth')continue;
    const [u,v]=project(body.point);
    planet(body.name,u,v,size*body.size,atan2(-v,-u))
   }
   ctx.globalAlpha=ease(.083,.13,p)*(1-ease(.21,.35,p));
   const a=2.87-ease(.02,.34,p)*.87,dist=4.25*r;
   planet('moon',ex+cos(a)*dist,ey-sin(a)*dist,.273*r,atan2(-ey,-ex))
  }
  ctx.restore();
  return {x,y,r}
 }
}
