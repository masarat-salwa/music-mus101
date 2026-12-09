(function(){
const M=window.MUS;
const st=PianoUI(document.getElementById('pc'));
if(location.search.indexOf('demo')>-1){ st.setStep(3); st.ui.note('E4'); } else st.setMode('free');
/* staff diagram: tap a note to hear it */
(function(){
 const svg=document.getElementById('dg'); if(!svg) return; let h='';
 const top=44,sp=16; for(let i=0;i<5;i++) h+=`<line x1="14" x2="396" y1="${top+i*sp}" y2="${top+i*sp}" stroke="#6b76a8" stroke-width="2.4"/>`;
 h+=`<text x="16" y="${top+sp*3.9}" font-family="NMus" font-size="118" fill="#1e2a4a" text-anchor="start" style="direction:ltr">𝄞</text>`;
 const L=['E4','F4','G4','A4','B4','C5','D5','E5','F5'];
 L.forEach((n,i)=>{ const y=top+4*sp-i*sp/2,x=104+i*33,line=i%2===0,c=line?'#4f46e5':'#7c3aed';
  h+=`<g class="tapn" data-n="${n}" style="cursor:pointer"><rect x="${x-16}" y="${y-40}" width="32" height="54" fill="transparent"/><ellipse cx="${x}" cy="${y}" rx="11" ry="8" transform="rotate(-18 ${x} ${y})" fill="${c}"/><line x1="${x+10}" x2="${x+10}" y1="${y-2}" y2="${y-38}" stroke="${c}" stroke-width="2.6"/></g>`;
  h+=`<text x="${x}" y="150" text-anchor="middle" font-family="Mada" font-weight="800" font-size="22" fill="#1e2a4a" style="direction:ltr">${n[0]}</text><text x="${x}" y="176" text-anchor="middle" font-family="Mada" font-weight="700" font-size="17" fill="#5b6690">${AR[n[0]]}</text>`; });
 svg.innerHTML=h; svg.querySelectorAll('.tapn').forEach(g=>g.addEventListener('pointerdown',()=>{PianoAudio.playNote(g.dataset.n); st.ui.note(g.dataset.n);}));
})();
/* weeks */
(function(){
 const COL={c:'#3b82f6',v:'#7c3aed',t:'#a855f7',r:'#ef4444'}, steps=[0,1,2,3,2,4,3,5,4,3,2,1,0];
 [[0,7,'sys1'],[7,13,'sys2']].forEach(([a,b,id])=>{
  const s=document.getElementById(id); let h='<div class="clef"><b>𝄞</b></div>';
  for(let i=0;i<5;i++) h+=`<div class="ln" style="top:${70+i*14}px"></div>`;
  h+='<div class="bar" style="inset-inline-start:0"></div>';
  M.weeks.slice(a,b).forEach((w,k)=>{ const y=70+56-steps[a+k]*7-10;
   h+=`<a class="wkn" href="unit.html#${w[5]}"><div class="nh" style="top:${y}px;background:${COL[w[4]]}"></div><div class="lb"><b style="background:${COL[w[4]]}">الأسبوع <span class="ltr">${w[0]}</span></b><p>${w[3].replace('♯ ♭ ♮','<span class="ltr sym">♯ ♭ ♮</span>')}</p><small class="dt ltr">${w[1]} – ${w[2]}</small></div></a>`;});
  s.innerHTML=h; });
})();
/* units */
document.getElementById('ugrid').innerHTML=M.units.map(u=>`<a class="uc" href="unit.html#${u.n}"><img src="${IMG+u.img}" alt=""><div class="bd"><div class="n" style="background:${u.grad}">${u.n}</div><h3>${u.title}</h3><ul>${u.lessons.slice(0,3).map(l=>`<li>${l.title}</li>`).join('')}</ul><span class="pg" style="background:${u.grad}">ص ${u.pages[0]} – ${u.pages[1]} · ${u.lessons.length} دروس</span></div></a>`).join('');
/* games */
const GC=['linear-gradient(135deg,#3b82f6,#6366f1)','linear-gradient(135deg,#6366f1,#8b5cf6)','linear-gradient(135deg,#4f46e5,#7c3aed)','linear-gradient(135deg,#8b5cf6,#a855f7)','linear-gradient(135deg,#60a5fa,#6366f1)','linear-gradient(135deg,#7c3aed,#a855f7)'];
document.getElementById('gg').innerHTML=M.games.map((g,i)=>{ const sim=g.kind==='محاكاة';
 return `<a class="gc" href="play.html#${g.id}"><img src="${IMG+g.img}" alt=""><span class="tag" style="${sim?'background:#fef3c7;color:#92400e;box-shadow:inset 0 0 0 1px #fcd34d':'background:'+GC[i]}">${g.kind}</span><div class="bd"><h3>${g.name}</h3><p>${g.d}</p><div class="play" style="background:${sim?'linear-gradient(100deg,#2563eb,#7c3aed)':GC[i]}">${sim?'جرّب':'ابدأ اللعب'}</div></div></a>`; }).join('');
/* mini viewer */
(function(){
 const pages=[78,79,80,81]; let cur=79; const el=document.getElementById('mini');
 function r(){ el.innerHTML=`<div class="vbar"><span class="ttl">${cur===79?'سلم دو الكبير':cur===80?'سلم لا الصغير':cur===78?'ترقيم الأصابع ووضع اليدين':'أربيج سلم لا الصغير'}</span><span class="sp"></span><a class="vb" href="book.html#${cur}" title="تكبير">+</a><button class="vb" data-d="-1">›</button><div class="vb pgn ltr" style="width:auto;padding:0 14px">${cur}</div><button class="vb" data-d="1">‹</button></div>
  <div class="vbody"><a class="vpage" href="book.html#${cur}"><img src="assets/book/p${String(cur).padStart(3,'0')}.jpg" alt="صفحة ${cur}"></a><div class="vth">${pages.map(p=>`<div class="${p===cur?'on':''}" data-p="${p}"><img src="assets/book/t${String(p).padStart(3,'0')}.jpg" alt=""><span>${p}</span></div>`).join('')}</div></div>`;
  el.querySelectorAll('[data-p]').forEach(d=>d.onclick=()=>{cur=+d.dataset.p;r();});
  el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{cur=Math.min(81,Math.max(78,cur+ +b.dataset.d));r();}); }
 r();
})();
})();
