const $=s=>document.querySelector(s);
let en=false;
const pick=x=>Array.isArray(x)?x[+en]:x;
function add(parent,tag,value,cls){
 const el=document.createElement(tag);
 if(value)el.textContent=pick(value);
 if(cls)el.className=cls;
 parent.append(el);return el;
}
const modal=$('dialog');
// Only configured, successfully loaded photos have a trigger.
function enablePhoto(article,heading,row){
 const img=new Image();
 img.alt=pick(row.photoAlt||row.title);
 img.decoding='async';
 img.onload=()=>{
  if(!heading.isConnected)return;
  const trigger=document.createElement('button');
  trigger.textContent=heading.textContent;
  trigger.className='photo-link';
  trigger.setAttribute('aria-haspopup','dialog');
  heading.replaceChildren(trigger);
  img.className='preview';
  img.setAttribute('aria-hidden','true');
  article.append(img);
  const clear=()=>img.classList.remove('shown');
  function show(){
   if(!matchMedia('(hover:hover) and (min-width:721px)').matches || modal.open)return;
   const box=heading.getBoundingClientRect();
   const left=box.left-img.offsetWidth-24;
   img.style.left=Math.max(12,left)+'px';
   img.style.top=Math.max(14,Math.min(innerHeight-img.offsetHeight-14,box.top-img.offsetHeight/2))+'px';
   img.classList.add('shown');
  }
  article.onpointerenter=e=>{if(e.pointerType!=='touch')show()};
  article.onpointerleave=clear;
  trigger.onfocus=show;
  trigger.onblur=clear;
  trigger.onclick=()=>{
   clear();
   const large=modal.querySelector('img');
   large.src=img.src; large.alt=img.alt;
   modal.showModal();
  };
 };
 img.src=row.photo;
}
function dismiss(){
 document.querySelectorAll('.preview.shown').forEach(el=>el.classList.remove('shown'));
}
addEventListener('scroll',dismiss,{passive:true});
addEventListener('resize',dismiss);
addEventListener('keydown',e=>{if(e.key==='Escape')dismiss()});
function render(){
 document.documentElement.lang=en?'en':'ko';
 $('#lang').textContent=en?'KO':'EN';
 $('#lang').ariaLabel=en?'한국어로 전환':'Switch to English';
 $('#close').ariaLabel=en?'Close':'닫기';
 $('#bio').textContent=pick(profile.bio);
 $('#email').href='mailto:'+profile.email;
 $('#github').href=profile.github;
 $('#links').replaceChildren();$('main').replaceChildren();
 for(const item of sections){
  if(!item.rows.length)continue;
  const section=add($('main'),'section');section.id=item.id;
  if(item.nav)add($('#links'),'a',item.title).href='#'+item.id;
  add(section,'h2',item.title);
  const list=add(section,'div');
  for(const row of item.rows){
   const article=add(list,'article');
   add(article,'small',row.date);
   const body=add(article,'div');
   const heading=add(body,'h3',row.title);
   if(row.photo)enablePhoto(article,heading,row);
   if(row.detail)add(body,'p',row.detail);
   if(row.tech)add(body,'div',row.tech,'tech');
   if(row.url)add(body,'a',row.label||'Link ↗','ref').href=row.url;
   if(row.image){
    const button=add(body,'button',null,'figure'),img=add(button,'img');
    img.src=row.image;img.alt=pick(row.alt);img.loading='lazy';
    add(button,'span',pick(row.alt)+' ↗');
    button.onclick=()=>{modal.querySelector('img').src=img.src;modal.querySelector('img').alt=img.alt;modal.showModal()};
   }
  }
 }
}
$('#lang').onclick=()=>{en=!en;render()};
modal.onclick=()=>modal.close();
render();
