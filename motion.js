const select=s=>document.querySelector(s);
const guest=new URLSearchParams(location.search).get('to')?.trim();
if(guest) select('#guest').textContent=Array.from(guest).slice(0,80).join('');
for(const field of document.querySelectorAll('.lights')){
 for(let n=0;n<22;n++){
 const dot=document.createElement('b');
 dot.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*115+'%;animation-delay:-'+Math.random()*9+'s';
 field.append(dot);
 }
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('visible',e.isIntersecting)),{threshold:.1});
document.querySelectorAll('section').forEach(el=>observer.observe(el));
function tick(){
 let t=Math.floor((Date.parse('2027-01-09T08:00:00+07:00')-Date.now())/1000);
 select('#counter').innerHTML=t<=0?'':[86400,3600,60,1].map((unit,i)=>{
 const v=Math.floor(t/unit);t%=unit;
 return '<span>'+String(v).padStart(2,'0')+'<small>'+['Hari','Jam','Menit','Detik'][i]+'</small></span>';
 }).join('');
 if(t>0||Date.now()<Date.parse('2027-01-09T08:00:00+07:00'))clockTimer=setTimeout(tick,1000);
}
const scroller=select('#story'), passages=[...document.querySelectorAll('.pass')];
let frame=0;
function travel(){
 frame=0;
 const {height,top,bottom}=scroller.getBoundingClientRect();
 for(const el of passages){
  const rect=el.getBoundingClientRect();
  if(rect.bottom<top||rect.top>bottom)continue;
  const p=Math.max(0,Math.min(1,(bottom-rect.top)/(height+rect.height)));
  const d=p-.5;
  const layer=el.firstElementChild;
  layer.style.transform=el.classList.contains("garden-pass")?
   'translateY('+d*50+'%) scale('+(0.48+0.6*Math.sin(Math.PI*p))+')':
   'translate('+(-d*98)+'%,'+d*43+'%) scale('+(1.28+.6*p)+')';
  layer.style.opacity=Math.min(1,p*4,(1-p)*4);
 }
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const update=()=>{if(!frame)frame=requestAnimationFrame(travel)};
 scroller.addEventListener('scroll',update,{passive:true});
 window.addEventListener('resize',update);
 travel();
}
select('.next').addEventListener('click',event=>{
 event.preventDefault();
 select('#doa').scrollIntoView();
});
if(location.hash)scroller.scrollTo({top:0,behavior:'instant'});
let clockTimer;
const cover=select('#cover'), body=document.body;
const waitForMotion=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function changeScene(opening){
 if(body.classList.contains('changing'))return;
 const animate=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 body.classList.add('changing');
 if(opening && wantsSound)playMusic();
 if(!opening){music.pause();clearTimeout(clockTimer)}
 cover.inert=scroller.inert=true;
 if(animate){
  body.classList.add('closed');
  await waitForMotion(1160);
 }
 scroller.scrollTo({top:0,behavior:'instant'});
 cover.hidden=opening;
 body.classList.toggle('open',opening);
 if(opening)tick();
 else resetNames();
 if(animate){
  await waitForMotion(340);
  body.classList.remove('closed');
  await waitForMotion(1050);
 }
 body.classList.remove('changing');
 const target=opening?scroller:cover;
 target.inert=false;
 scroller.tabIndex=-1;
 (opening?scroller:select('#open')).focus({preventScroll:true});
}
select('#open').onclick=()=>changeScene(true);
select('#return').onclick=()=>changeScene(false);

// Re-arm the sequence when the reader scrolls back to Ampera.
const profiles=[...document.querySelectorAll('#couple .person')];
let firstShown=0,secondTimer;
function resetNames(){
 clearTimeout(secondTimer);
 firstShown=0;
 profiles.forEach(el=>el.classList.remove('shown'));
}
function showNames(){
 const {height:h,top:offset}=scroller.getBoundingClientRect();
 if(profiles[0].getBoundingClientRect().top>=offset+h*.92){
  if(firstShown)resetNames();
  return;
 }
 if(!firstShown && profiles[0].querySelector('h2').getBoundingClientRect().top<offset+h*.69){
  firstShown=performance.now();
  profiles[0].classList.add('shown');
 }
 if(firstShown && !profiles[1].classList.contains('shown')){
  clearTimeout(secondTimer);
  if(profiles[1].getBoundingClientRect().top<offset+h*.74){
   secondTimer=setTimeout(()=>profiles[1].classList.add('shown'),Math.max(0,firstShown+1650-performance.now()));
  }
 }
}
scroller.addEventListener('scroll',showNames,{passive:true});
window.addEventListener('resize',showNames);

showNames();

// Senja Musi — original synthesized instrumental. Start on the opening tap.
const music=select('#music'),sound=select('#sound');
let wantsSound=true;
function updateSound(){
 const playing=!music.paused&&!music.muted;
 sound.classList.toggle('playing',playing);
 sound.title=playing?'Matikan musik':'Nyalakan musik';
 sound.setAttribute('aria-label',sound.title);
}
function playMusic(){
 music.muted=false;
 music.play().catch(updateSound);
}
for(const event of ['play','playing','pause','volumechange','error']) music.addEventListener(event,updateSound);

sound.onclick=()=>{
 wantsSound=music.paused||music.muted;
 if(wantsSound)playMusic();
 else music.muted=true;
 updateSound();
};


// Reuse the mobile frame, keeping the two bouquets anchored to opposite edges.
const desktopFrame=select('aside .garden');
const mobileFrame=select('main .base');
desktopFrame.classList.add('base');
const clusters=[0,1].map(()=> {
 const group=document.createElement('div');
 group.className='cluster';
 desktopFrame.append(group);
 return group;
});
for(const flower of mobileFrame.querySelectorAll('span')){
 const side=parseFloat(flower.style.left)<50?0:1;
 clusters[side].append(flower.cloneNode(true));
}
desktopFrame.append(mobileFrame.querySelector('.fabric').cloneNode(true));
