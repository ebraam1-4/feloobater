const bg=document.querySelector('.bg');
function blurBg(){
  const p=Math.min(1,Math.max(0,scrollY/(innerHeight*.35)));
  bg.style.setProperty('--blur',(p*12).toFixed(1)+'px');
  bg.style.setProperty('--p',p.toFixed(2));
}
addEventListener('scroll',blurBg,{passive:true});
blurBg();
document.querySelector('h1').style.setProperty('--sig',`url("${document.querySelector('.sig').src}")`);
for(let i=0;i<18;i++){
  const p=document.createElement('span'),z=2+Math.random()*3;
  p.className='spark';p.setAttribute('aria-hidden','true');
  p.style.cssText=`left:${8+Math.random()*84}%;width:${z}px;height:${z}px;--t:${5+Math.random()*5}s;--d:${Math.random()*6}s`;
  document.querySelector('header').append(p);
}
document.querySelectorAll('.quick a,.save').forEach(el=>el.addEventListener('pointerdown',e=>{
  const r=el.getBoundingClientRect(),w=document.createElement('span');
  w.className='ripple';w.style.left=e.clientX-r.left+'px';w.style.top=e.clientY-r.top+'px';
  el.append(w);setTimeout(()=>w.remove(),700);
}));
