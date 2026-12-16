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
function render(){
 document.documentElement.lang=en?'en':'ko';
 $('#lang').textContent=en?'KO':'EN';
 $('#lang').ariaLabel=en?'한국어로 전환':'Switch to English';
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
   add(body,'h3',row.title);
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
