(function(){
const M=window.MUS, G=Object.fromEntries(M.games.map(g=>[g.id,g]));
const pad=p=>String(p).padStart(3,'0');
const VAL=[['𝅝','𝄻','المستديرة',4,'4 نبضات'],['𝅗𝅥','𝄼','البيضاء',2,'نبضتان'],['𝅘𝅥','𝄽','السوداء (النوار)',1,'نبضة واحدة'],['𝅘𝅥𝅮','𝄾','الكروش',.5,'نصف نبضة'],['𝅘𝅥𝅯','𝄿','الدبل كروش',.25,'ربع نبضة']];
function beats(n,b){ const ms=600; PianoAudio.resume(); let t=0; const k=Math.max(1,Math.round(1/b)); /* play one note lasting b beats, show count */ PianoAudio.playNote(n); }
const R={
 def:b=>`<div class="def"><h4>${b.h}</h4><p>${b.x}</p></div>`,
 p:b=>`<p class="tx">${b.x}</p>`,
 two:b=>`<h4 class="bh">${b.h}</h4><div class="two"><div><b>${b.a[0]}</b><span>${b.a[1]}</span></div><div><b>${b.b[0]}</b><span>${b.b[1]}</span></div></div>`,
 list:b=>`${b.h?`<h4 class="bh">${b.h}</h4>`:''}<ul class="bl">${b.x.map(i=>`<li>${i}</li>`).join('')}</ul>`,
 chips:b=>`${b.h?`<h4 class="bh">${b.h}</h4>`:''}<div class="chips">${b.x.map(i=>`<span>${i}</span>`).join('')}</div>`,
 check:b=>`<h4 class="bh">راجع جلستك</h4><div class="chk">${b.x.map(i=>`<button><i></i>${i}</button>`).join('')}</div>`,
 figs:b=>`<div class="figs ${b.side?'side1':''}">${b.x.map(f=>`<figure><img src="${IMG+f[0]}" alt=""><figcaption>${f[1]}</figcaption></figure>`).join('')}</div>`,
 values:()=>`<h4 class="bh">العلامات الزمنية والسكتات · اضغط لتسمع</h4><div class="vals">${VAL.map((v,i)=>`<button class="val" data-b="${v[3]}"><span class="g mus">${v[0]}</span><span class="r mus">${v[1]}</span><b>${v[2]}</b><small>${v[4]}</small></button>`).join('')}</div>`,
 tree:()=>`<div class="tree"><div><span class="mus">𝅝</span></div><div><span class="mus">𝅗𝅥</span><span class="mus">𝅗𝅥</span></div><div><span class="mus">𝅘𝅥</span><span class="mus">𝅘𝅥</span><span class="mus">𝅘𝅥</span><span class="mus">𝅘𝅥</span></div><p>مستديرة واحدة = بيضاوان = أربع سوداوات</p></div>`,
 meters:()=>`<div class="meters">${[[2,4],[3,4],[4,4]].map(m=>`<button class="mt" data-n="${m[0]}"><span class="fr"><b>${m[0]}</b><b>${m[1]}</b></span><span class="dots">${'<i></i>'.repeat(m[0])}</span><small>${m[0]} نبضات سوداء في المازورة · اضغط لتسمع</small></button>`).join('')}</div>`,
 meters3:b=>`<h4 class="bh">أنواع الصوت الكويتي وموازينها</h4><div class="meters">${b.x.map(m=>`<a class="mt" href="play.html#rhythm"><span class="fr"><b>${m[1]}</b><b>${m[2]}</b></span><small>${m[0]}</small></a>`).join('')}</div>`,
 tiefig:()=>`<div class="mfig"><svg viewBox="0 0 420 130"><text x="60" y="95" font-family="NMus" font-size="90" fill="#4f46e5">𝅗𝅥</text><text x="170" y="95" font-family="NMus" font-size="90" fill="#4f46e5">𝅗𝅥</text><path d="M78 104 Q130 132 186 104" fill="none" stroke="#7c3aed" stroke-width="5" stroke-linecap="round"/><text x="300" y="80" font-family="Mada" font-weight="800" font-size="34" fill="#1e2a4a">= 4</text></svg><p>بيضاء + بيضاء مربوطتان = 4 نبضات نعزفها نغمة واحدة.</p></div>`,
 dotfig:()=>`<div class="mfig"><svg viewBox="0 0 420 130"><text x="70" y="95" font-family="NMus" font-size="90" fill="#4f46e5">𝅗𝅥</text><circle cx="122" cy="84" r="7" fill="#7c3aed"/><text x="180" y="80" font-family="Mada" font-weight="800" font-size="34" fill="#1e2a4a" style="direction:ltr">= 2 + 1 = 3</text></svg><p>النقطة تساوي نصف البيضاء (نبضة)، فتصبح البيضاء بنقطة 3 نبضات.</p></div>`,
 staff:()=>`<div class="stf"><svg class="istaff" viewBox="0 0 900 250"></svg><p class="cap">اضغط على خط أو مسافة · <b class="stl">—</b></p></div>`,
 acc:()=>`<div class="accs">${[['♯','الدييز','ترفع الصوت نصف تون.','F4','F♯4','فا ← فا دييز'],['♭','البيمول','تخفض الصوت نصف تون.','B4','A♯4','سي ← سي بيمول'],['♮','البيكار','علامة إلغاء، فائدتها إلغاء علامة التحويل.','F♯4','F4','فا دييز ← فا']].map(a=>`<button class="acc" data-a="${a[3]}" data-b="${a[4]}"><span class="mus">${a[0]}</span><b>${a[1]}</b><p>${a[2]}</p><small>${a[5]} · اضغط لتسمع</small></button>`).join('')}</div>`,
 hands:()=>`<div class="hands"><div><b>اليد اليسرى</b><span class="ltr">${[5,4,3,2,1].map(n=>`<i>${n}</i>`).join('')}</span></div><div><b>اليد اليمنى</b><span class="ltr">${[1,2,3,4,5].map(n=>`<i>${n}</i>`).join('')}</span></div></div>`,
 scale:b=>`<div class="scl"><svg class="sseq" data-seq="${b.seq.join(',')}" data-f="${b.f.join(',')}"></svg><div class="acts"><button class="btn ghost lis">استمع</button><a class="btn" href="play.html#practice">اعزفه في غرفة التدريب</a></div></div>`,
 book:b=>`<h4 class="bh">صفحات الكتاب</h4><div class="bthumbs">${b.p.map(p=>`<a href="book.html#${p}"><img src="assets/book/t${pad(p)}.jpg" alt="" loading="lazy"><span>ص ${p}</span></a>`).join('')}</div>`,
 pieces:b=>`<div class="pieces">${b.x.map(p=>`<a href="book.html#${p[2]}"><b class="${/[a-z]/i.test(p[0])?'ltr':''}">${p[0]}</b><span>${p[1]}</span><small>ص ${p[2]} ◂</small></a>`).join('')}</div>`,
 timeline:b=>`<div class="tl">${b.x.map((e,i)=>`<div style="--i:${i}"><b>${e[0]}</b><span class="ltr">${e[1]} – ${e[2]}</span></div>`).join('')}</div>`,
 facts:b=>`<div class="facts">${b.x.map(f=>`<div><b class="ltr">${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>`
};
function lessonHtml(u,l,i){
 const acts=[]; if(l.game) acts.push(`<a class="btn" href="play.html#${l.game}">العب: ${G[l.game].name}</a>`); if(l.sim) acts.push(`<a class="btn" href="play.html#${l.sim}">جرّب: ${G[l.sim].name}</a>`); if(l.piano) acts.push(`<a class="btn ghost" href="piano.html">افتح البيانو</a>`); acts.push(`<a class="btn ghost" href="book.html#${l.page}">صفحة الكتاب ${l.page}</a>`);
 return `<section class="les" id="l-${l.id}"><div class="lh"><span class="no" style="background:${u.grad}">${u.n}.${i+1}</span><h2>${l.title}</h2><a class="pgc" href="book.html#${l.page}">ص ${l.page}</a></div>
 <div class="lb">${l.blocks.map(b=>R[b.t]?R[b.t](b):'').join('')}</div>
 <div class="gd"><img src="${IMG}g_guide.jpg" alt=""><div><small>الشخصية المرشدة</small><p>${l.guide}</p></div></div>
 <div class="sm"><b>الملخص</b>${l.sum.map((s,k)=>`<span><i>${k+1}</i>${s}</span>`).join('')}</div>
 <div class="la">${acts.join('')}</div></section>`;
}
function render(){
 const [un,lid]=decodeURIComponent(location.hash.slice(1)||'1').split('/'); const u=M.units.find(x=>x.n==un)||M.units[0];
 document.title=u.title+' · MUS 101';
 $('#uhead').innerHTML=`<div class="tabs">${M.units.map(x=>`<a href="#${x.n}" class="${x.n===u.n?'on':''}"><i style="background:${x.grad}">${x.n}</i>${x.title}</a>`).join('')}</div>
  <div class="uh"><div><span class="eyebrow">الوحدة ${u.n} · ص ${u.pages[0]} – ${u.pages[1]}</span><h1>${u.title}</h1><p>${u.intro}</p></div><img src="${IMG+u.img}" alt=""></div>`;
 $('#side').innerHTML=`<b>دروس الوحدة</b>${u.lessons.map((l,i)=>`<a href="#${u.n}/${l.id}" data-l="${l.id}"><i>${i+1}</i>${l.title}</a>`).join('')}<a class="ubk" href="book.html#${u.pages[0]}">افتح صفحات الوحدة ◂</a>`;
 $('#lessons').innerHTML=u.lessons.map((l,i)=>lessonHtml(u,l,i)).join('').replace(/([\u{1D100}-\u{1D1FF}]+)(?![^<]*<\/text>)(?![^<]*<\/span>)/gu,'<span class="mus">$1</span>').replace(/>([^<]*)</g,(m,t)=>'>'+t.replace(/(\d+\/\d+)/g,'<span class="ltr">$1</span>')+'<');
 wire();
 if(lid){ const t=document.getElementById('l-'+lid); if(t) setTimeout(()=>t.scrollIntoView({block:'start'}),30); } else scrollTo(0,0);
 $$('#side a[data-l]').forEach(a=>a.classList.toggle('on',a.dataset.l===lid));
}
function wire(){
 $$('.val').forEach(b=>b.onclick=()=>{ PianoAudio.playNote('C5'); b.classList.add('on'); setTimeout(()=>b.classList.remove('on'),+b.dataset.b*500); });
 $$('.mt[data-n]').forEach(b=>b.onclick=()=>{ const n=+b.dataset.n,dots=b.querySelectorAll('.dots i'); for(let k=0;k<n;k++) setTimeout(()=>{ PianoAudio.playNote(k?'G4':'C5'); dots.forEach((d,j)=>d.classList.toggle('on',j===k)); },k*520); setTimeout(()=>dots.forEach(d=>d.classList.remove('on')),n*520); });
 $$('.acc').forEach(b=>b.onclick=()=>{ PianoAudio.playNote(b.dataset.a); setTimeout(()=>PianoAudio.playNote(b.dataset.b),650); });
 $$('.chk button').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
 $$('.sseq').forEach(s=>{ const seq=s.dataset.seq.split(','),f=s.dataset.f.split(',').map(Number); Staff.seq(s,{seq,fing:f,w:860,h:280,top:76,sp:20,x0:150}); const l=s.closest('.scl').querySelector('.lis');
   l.onclick=async()=>{ for(let i=0;i<seq.length;i++){ Staff.seq(s,{seq,fing:f,step:i,w:860,h:280,top:76,sp:20,x0:150}); PianoAudio.playNote(seq[i]); await new Promise(r=>setTimeout(r,520)); } Staff.seq(s,{seq,fing:f,w:860,h:280,top:76,sp:20,x0:150}); }; });
 $$('.istaff').forEach(svg=>{ const g=Staff.geo({top:60,sp:30}); let h=Staff.lines({sw:3},g,900);
   const pos=[['E4','الخط 1'],['F4','المسافة 1'],['G4','الخط 2'],['A4','المسافة 2'],['B4','الخط 3'],['C5','المسافة 3'],['D5','الخط 4'],['E5','المسافة 4'],['F5','الخط 5']];
   pos.forEach((p,i)=>{ const d=Staff.dpos(p[0]),y=g.y(d),x=230+i*74; h+=`<g class="sp" data-n="${p[0]}" data-t="${p[1]}"><rect x="${x-34}" y="${y-15}" width="68" height="30" fill="transparent"/>${Staff.head(g,x,p[0],i%2?'#7c3aed':'#4f46e5',15,false)}<text x="${x}" y="236" text-anchor="middle" font-family="Mada" font-weight="800" font-size="24" fill="#1e2a4a">${AR[p[0][0]]}</text></g>`; });
   svg.innerHTML=h; const cap=svg.parentNode.querySelector('.stl');
   svg.querySelectorAll('.sp').forEach(e=>e.addEventListener('pointerdown',()=>{ PianoAudio.playNote(e.dataset.n); cap.innerHTML=`${e.dataset.t}: ${AR[e.dataset.n[0]]} <span class="ltr">${e.dataset.n}</span>`; svg.querySelectorAll('.sp').forEach(x=>x.classList.toggle('on',x===e)); })); });
}
addEventListener('hashchange',render); render();
})();
