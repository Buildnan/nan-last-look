'use strict';
const $=id=>document.getElementById(id);
const intro=$('splash'),skip=$('skip'),home=$('home'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
let fade,close,back=null;
function show(){
 if(intro.open)return;back=document.activeElement;intro.classList.remove('closing');
 intro.showModal();document.body.style.overflow='hidden';
 fade=setTimeout(()=>intro.classList.add('closing'),2700);
 close=setTimeout(finish,3000);
}
function finish(){
 clearTimeout(fade);clearTimeout(close);if(!intro.open)return;
 intro.close();document.body.style.overflow='';intro.classList.remove('closing');
 if(back===$('openintro'))back.focus({preventScroll:true});else home.focus({preventScroll:true});
}
skip.addEventListener('click',finish);intro.addEventListener('cancel',e=>{e.preventDefault();finish()});$('openintro').addEventListener('click',show);
try{if(!sessionStorage.getItem('poster-entrance')){sessionStorage.setItem('poster-entrance','seen');show();}}catch{show();}
const bits={
 start:['\u0643\u064a\u0641 \u0628\u062f\u062a','\u0644\u0648\u0646\u0647\u0627 \u0628\u0627\u0644\u0630\u0627\u062a.','\u0627\u0644\u0628\u0646\u064a \u0627\u0644\u0634\u0641\u0651\u0627\u0641\u060c \u0648\u0634\u0643\u0644\u0647\u0627 \u0627\u0644\u0644\u064a \u0644\u0627 \u0647\u0648 \u0628\u064a\u0636\u0627\u0648\u064a \u0645\u0631\u0651\u0629 \u0648\u0644\u0627 \u0645\u0633\u062a\u0637\u064a\u0644. \u0645\u0646 \u0628\u064a\u0646 \u0643\u0644 \u0646\u0638\u0627\u0631\u0627\u062a\u064a\u060c \u064a\u062f\u064a \u062f\u0627\u064a\u0645 \u062a\u0631\u0648\u062d \u0644\u0647\u0630\u064a.','hero-angle.webp','\u0646\u0638\u0627\u0631\u0629 Arabian Seahorse \u0627\u0644\u0628\u0646\u064a\u0629 \u0645\u0646 \u0623\u0648\u0633\u0627\u0646','#ff8fb8'],
 last:['\u0622\u062e\u0631 \u0645\u0631\u0629','\u0627\u0644\u0646\u0627\u062f\u064a\u060c \u0639\u0644\u0649 \u0645\u0627 \u0623\u0630\u0643\u0631.','\u0623\u0630\u0643\u0631 \u0625\u0646\u064a \u0644\u0628\u0633\u062a\u0647\u0627 \u0647\u0646\u0627\u0643\u060c \u0628\u0633 \u0645\u062a\u0649 \u0634\u0644\u062a\u0647\u0627\u061f \u0647\u0630\u064a \u0628\u0627\u0644\u0630\u0627\u062a \u0627\u0644\u0644\u064a \u0648\u062f\u064a \u0623\u062a\u0630\u0643\u0651\u0631\u0647\u0627.','','','#ffd353'],
 left:['\u0648\u0634 \u0628\u0642\u0649','\u0628\u0642\u0649 \u0627\u0644\u0628\u0648\u0643\u0633.','\u0643\u0644 \u0645\u0627 \u0641\u062a\u062d\u062a \u0627\u0644\u0628\u0648\u0643\u0633\u060c \u0623\u062a\u0630\u0643\u0651\u0631 \u0623\u0648\u0644 \u0645\u0631\u0651\u0629 \u0641\u062a\u062d\u062a\u0647 \u0648\u0643\u0627\u0646\u062a \u062c\u0648\u0627\u0647. \u0627\u0644\u0628\u0648\u0643\u0633 \u0639\u0646\u062f\u064a \u0644\u0644\u062d\u064a\u0646\u2026 \u0648\u0647\u064a \u0645\u0627 \u0631\u062c\u0639\u062a.','osan-box-clean.webp','\u0628\u0648\u0643\u0633 \u0646\u0638\u0627\u0631\u062a\u064a \u0645\u0646 \u0623\u0648\u0633\u0627\u0646\u060c \u0645\u0641\u062a\u0648\u062d \u0648\u0641\u0627\u0636\u064a','#79e1a5']
};
const tabs=[...document.querySelectorAll('.tab')],note=$('note'),title=$('note-title'),seen=new Set();let ignore=0,ignoredButton=null,held=null,scrollTimer=0;
function openTab(b,dragged=false){
 const key=b.dataset.piece,v=bits[key];
 const fresh=!seen.has(key);if(fresh&&dragged)detachedPaper(b);seen.add(key);countPieces(seen.size);tabs.forEach(x=>x.setAttribute('aria-expanded',String(x===b)));
 b.classList.remove('tearing','pulling');b.style.removeProperty('--tilt');void b.offsetWidth;b.classList.add('taken','tearing');b.style.removeProperty('--pull');
 $('note-kind').textContent=v[0];title.textContent=v[1];$('note-copy').textContent=v[2];
 note.style.setProperty('--note-color',v[5]);note.classList.toggle('no-img',!v[3]);note.classList.toggle('box-note',key==='left');
 const img=$('note-img');$('note-visual').hidden=!v[3];if(v[3]){img.alt=v[4];img.src=v[3];} else {img.removeAttribute('src');img.alt='';}
 $('card-pull').hidden=key!=='left';if(key!=='left')setCard(false);$('note-doodle').setAttribute('href','#ink-'+key);
 note.hidden=false;note.classList.remove('is-changing');void note.offsetWidth;note.classList.add('is-changing');
 $('ending').hidden=seen.size!==tabs.length;
 title.focus({preventScroll:true});clearTimeout(scrollTimer);const scroll=()=>note.scrollIntoView({block:'nearest',behavior:reduced.matches?'auto':'smooth'});if(fresh&&dragged&&!reduced.matches)scrollTimer=setTimeout(scroll,210);else scroll();
}
for(const b of tabs){
 b.addEventListener('click',e=>{if(e.detail===0||b!==ignoredButton||performance.now()>ignore)openTab(b);});
 b.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;held={id:e.pointerId,b,x:e.clientX,y:e.clientY};b.classList.add('pulling');b.setPointerCapture(e.pointerId);});
 b.addEventListener('pointermove',e=>{if(held?.id!==e.pointerId)return;const dy=Math.max(0,e.clientY-held.y);b.style.setProperty('--pull',Math.min(65,dy*.8)+'px');b.style.setProperty('--tilt',Math.max(-8,Math.min(8,(e.clientX-held.x)*.12))+'deg');});
 b.addEventListener('pointerup',e=>{if(held?.id!==e.pointerId)return;const delta=e.clientY-held.y;held=null;if(delta>22){ignoredButton=b;ignore=performance.now()+320;openTab(b,true);}else{b.classList.remove('pulling');b.style.removeProperty('--pull');b.style.removeProperty('--tilt');}});
 for(const n of ['pointercancel','lostpointercapture'])b.addEventListener(n,e=>{if(held?.id===e.pointerId){held=null;b.classList.remove('pulling');b.style.removeProperty('--pull');b.style.removeProperty('--tilt');}});
}
$('restore').addEventListener('click',()=>{clearTimeout(scrollTimer);seen.clear();countPieces(0);setFlip(false);setCard(false);note.hidden=true;$('ending').hidden=true;tabs.forEach(b=>{b.classList.remove('taken','tearing');b.setAttribute('aria-expanded','false');});tabs[0].focus({preventScroll:true});home.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'start'});});

const photoTurn=$('photo-turn'),evidence=$('evidence'),tally=$('tally');
function setFlip(on){
 evidence.classList.toggle('flipped',on);
 photoTurn.setAttribute('aria-expanded',String(on));
 photoTurn.textContent=on?'\u0631\u062c\u0651\u0639\u064a \u0627\u0644\u0635\u0648\u0631\u0629':'\u0627\u0642\u0644\u0628\u064a \u0627\u0644\u0635\u0648\u0631\u0629';
 evidence.querySelector('.print-front').setAttribute('aria-hidden',String(on));
 $('print-back').setAttribute('aria-hidden',String(!on));
}
photoTurn.addEventListener('click',()=>setFlip(photoTurn.getAttribute('aria-expanded')!=='true'));
function countPieces(n){
 const arabic=['\u0660','\u0661','\u0662','\u0663'];
 tally.hidden=n===0;
 tally.textContent=n===tabs.length?'\u0643\u0644 \u0627\u0644\u0642\u0635\u0627\u0635\u0627\u062a \u0645\u0639\u0643':arabic[n]+' \u0645\u0646 \u0663 \u0642\u0635\u0627\u0635\u0627\u062a';
}
function detachedPaper(b){
 if(reduced.matches||!b.animate)return;
 const r=b.getBoundingClientRect();
 const flyer=document.createElement('div');
 flyer.className='paper-flyer';
 flyer.setAttribute('aria-hidden','true');flyer.textContent=b.innerText;
 Object.assign(flyer.style,{top:r.top+'px',left:r.left+'px',width:r.width+'px',height:r.height+'px',background:getComputedStyle(b).getPropertyValue('--tab')});
 document.body.append(flyer);
 const a=flyer.animate([
  {opacity:1,transform:'translate(0,0) rotate(0)'},
  {opacity:1,transform:'translate(-14px,55px) rotate(-8deg)', offset:.43},
  {opacity:0,transform:'translate(-28px,106px) rotate(-14deg)'}
 ],{duration:465,easing:'cubic-bezier(.18,.62,.28,1)'});
 a.onfinish=()=>flyer.remove();a.oncancel=()=>flyer.remove();
}

const cardPull=$('card-pull'),cardSlot=$('card-slot');
function setCard(open){
 cardPull.setAttribute('aria-expanded',String(open));cardSlot.hidden=!open;$('note-visual').classList.toggle('card-open',open);
 $('card-label').textContent=open?'\u0631\u062c\u0651\u0639\u064a \u0627\u0644\u0643\u0631\u062a':'\u0637\u0644\u0651\u0639\u064a \u0627\u0644\u0643\u0631\u062a';
}
cardPull.addEventListener('click',()=>{
 const open=cardSlot.hidden;setCard(open);

});

const cardDialog=$('card-dialog'); $('zoom-card').addEventListener('click',()=>cardDialog.showModal());
