(function(){
const M=window.MUS, S=$('#gstage');
const CW={"H":8,"W":11,"words":[{"w":"اورغن","r":3,"c":0,"d":"A","clue":"آلة مفاتيح كثر استخدامها في عصر الباروك"},{"w":"باخ","r":2,"c":0,"d":"D","clue":"مؤلف ألماني من عصر الباروك (1685 – 1750)"},{"w":"باروك","r":1,"c":2,"d":"D","clue":"عصر موسيقي من 1600 إلى 1750"},{"w":"نهام","r":3,"c":4,"d":"D","clue":"فنان السفينة الذي يقود الغناء"},{"w":"ميزان","r":6,"c":4,"d":"A","clue":"رمز يُكتب كسرًا عدديًا ويضبط الإيقاع"},{"w":"مرواس","r":3,"c":7,"d":"D","clue":"آلة إيقاعية تصاحب العود في فن الصوت"},{"w":"مدرج","r":3,"c":7,"d":"A","clue":"خمسة خطوط بينها أربع مسافات تُكتب عليها النغمات"},{"w":"نوار","r":0,"c":9,"d":"D","clue":"وحدة القياس في الإيقاع (السوداء)"},{"w":"بيكار","r":1,"c":2,"d":"A","clue":"علامة تلغي علامة التحويل"},{"w":"طار","r":0,"c":5,"d":"D","clue":"آلة إيقاعية شعبية ذات جلد"},{"w":"صول","r":1,"c":8,"d":"A","clue":"مفتاح للنغمات المتوسطة والحادة"}]};
const ding=()=>PianoAudio.playNote('E5'), buzz=()=>PianoAudio.playNote('C♯4');
function head(g,extra){ return `<div class="ghd"><img src="${IMG+g.img}" alt=""><div><span class="eyebrow">${g.kind}</span><h1>${g.name}</h1><p>${g.d}</p></div><div class="gsc">${extra||''}</div></div>`; }
function done(msg,again){ const d=document.createElement('div'); d.className='win'; d.innerHTML=`<b>أحسنت!</b><p>${msg}</p><button class="btn">العب مرة أخرى</button>`; d.querySelector('button').onclick=again; S.appendChild(d); PianoAudio.playNote('C5'); setTimeout(()=>PianoAudio.playNote('E5'),160); setTimeout(()=>PianoAudio.playNote('G5'),320); }
const G={};
/* ---------- 1. MATCHING ---------- */
const PAIRS=[['المدرج','خمسة خطوط بينها أربع مسافات'],['الدييز ♯','يرفع الصوت نصف تون'],['البيمول ♭','يخفض الصوت نصف تون'],['البيكار ♮','يلغي علامة التحويل'],['الرباط الزمني','قوس يربط نغمتين من نفس الدرجة'],['النقطة الزمنية','تساوي نصف العلامة التي تسبقها'],['الميزان','يضبط الإيقاع ويحدّد بدايات الموازير'],['مفتاح صول','للنغمات المتوسطة والحادة'],['مفتاح فا','للنغمات المتوسطة والغليظة'],['النوار','وحدة القياس في الإيقاع'],['النهّام','فنان السفينة الذي يقود الغناء'],['Folk · فولك','تعني: شعبي'],['Lore · لور','تعني: حكمة'],['الهاربسيكورد','آلة مفاتيح من عصر الباروك']];
G.match=function(g){
 const set=shuffle(PAIRS).slice(0,6); const L=shuffle(set.map((p,i)=>[i,p[0]])), Rr=shuffle(set.map((p,i)=>[i,p[1]])); let sel=null,ok=0,tries=0;
 S.innerHTML=head(g,'<span id="sc">0 / 6</span>')+`<div class="mtc"><div class="col">${L.map(x=>`<button class="mi t" data-i="${x[0]}">${x[1]}</button>`).join('')}</div><div class="col">${Rr.map(x=>`<button class="mi d" data-i="${x[0]}">${x[1]}</button>`).join('')}</div></div><p class="hint">اضغط على مصطلح، ثم اضغط على معناه.</p>`;
 $$('.mi').forEach(b=>b.onclick=()=>{ if(b.classList.contains('ok')) return;
  if(!sel||sel.classList.contains(b.classList.contains('t')?'t':'d')){ if(sel) sel.classList.remove('sel'); sel=b; b.classList.add('sel'); return; }
  tries++; if(sel.dataset.i===b.dataset.i){ [sel,b].forEach(x=>{x.classList.remove('sel');x.classList.add('ok');x.dataset.n=ok+1;}); ok++; ding(); $('#sc').textContent=ok+' / 6'; sel=null; if(ok===6) done(`طابقت 6 أزواج في ${tries} محاولة.`,()=>G.match(g)); }
  else { [sel,b].forEach(x=>{x.classList.add('bad');setTimeout(()=>x.classList.remove('bad','sel'),450);}); buzz(); sel=null; } });
};
/* ---------- 2. DRAG & DROP onto staff ---------- */
G.drag=function(g){
 const pool=['C4','D4','E4','F4','G4','A4','B4','C5','D5','E5','F5','G5','A5'];
 const pick=shuffle(pool).slice(0,6).sort((a,b)=>Staff.dpos(a)-Staff.dpos(b)); const order=shuffle(pick.map((n,i)=>i)).map(i=>pick[i]);
 let ok=0;
 S.innerHTML=head(g,'<span id="sc">0 / 6</span>')+`<div class="dd"><div class="chipsrc" id="src">${shuffle(pick).map(n=>`<div class="dchip" data-n="${n}"><b>${AR[n[0]]}</b><span class="ltr">${n}</span></div>`).join('')}</div><div class="ddst"><svg id="dds" viewBox="0 0 1100 330"></svg><div id="slots"></div></div></div><p class="hint">اسحب اسم النغمة وأفلته تحت النغمة الصحيحة، أو اضغط على الاسم ثم على المكان.</p>`;
 const svg=$('#dds'),gg=Staff.geo({top:90,sp:26}); let h=Staff.lines({sw:3},gg,1100);
 pick.forEach((n,i)=>{ h+=Staff.head(gg,250+i*150,n,'#4f46e5',17); }); svg.innerHTML=h;
 $('#slots').innerHTML=pick.map((n,i)=>`<div class="slot" data-n="${n}" style="inset-inline-start:auto;left:${(250+i*150)/1100*100}%"></div>`).join('');
 $$('.slot').forEach(s=>s.addEventListener('pointerdown',()=>PianoAudio.playNote(s.dataset.n)));
 let picked=null;
 function place(chip,slot){ if(!slot||slot.classList.contains('full')) return false;
  if(slot.dataset.n===chip.dataset.n){ slot.classList.add('full'); slot.appendChild(chip); chip.classList.add('ok'); chip.style.cssText=''; PianoAudio.playNote(chip.dataset.n); ok++; $('#sc').textContent=ok+' / 6'; if(ok===6) done('وضعت كل النغمات في أماكنها على المدرج.',()=>G.drag(g)); return true; }
  slot.classList.add('bad'); setTimeout(()=>slot.classList.remove('bad'),400); buzz(); return false; }
 dragify($$('.dchip'),'.slot',place,c=>{ if(picked) picked.classList.remove('sel'); picked=c; c.classList.add('sel'); });
 $$('.slot').forEach(s=>s.addEventListener('click',()=>{ if(picked&&!picked.classList.contains('ok')){ place(picked,s); picked.classList.remove('sel'); picked=null; } }));
};
/* generic pointer drag (works with touch); falls back to tap-select */
function dragify(items,targetSel,onDrop,onTap){
 items.forEach(it=>{ it.addEventListener('pointerdown',ev=>{ if(it.classList.contains('ok')) return; ev.preventDefault();
  const sx=ev.clientX,sy=ev.clientY; let ghost=null,moved=false;
  function mv(e){ const dx=e.clientX-sx,dy=e.clientY-sy; if(!moved&&Math.hypot(dx,dy)<8) return;
   if(!moved){ moved=true; ghost=it.cloneNode(true); ghost.className=it.className+' dghost'; const r=it.getBoundingClientRect(); ghost.style.width=r.width+'px'; ghost.style.height=r.height+'px'; ghost.style.fontSize=getComputedStyle(it).fontSize; ghost.style.transform=`scale(${window.ZOOM||1})`; ghost.style.transformOrigin='0 0'; document.documentElement.appendChild(ghost); it.classList.add('lift'); ghost._ox=(sx-r.left); ghost._oy=(sy-r.top); }
   ghost.style.left=(e.clientX-ghost._ox)+'px'; ghost.style.top=(e.clientY-ghost._oy)+'px';
   $$(targetSel).forEach(t=>t.classList.remove('hov')); const t=hit(e); if(t) t.classList.add('hov'); }
  function hit(e){ if(ghost) ghost.style.display='none'; const el=document.elementFromPoint(e.clientX,e.clientY); if(ghost) ghost.style.display=''; return el&&el.closest(targetSel); }
  function up(e){ removeEventListener('pointermove',mv); removeEventListener('pointerup',up); removeEventListener('pointercancel',up);
   $$(targetSel).forEach(t=>t.classList.remove('hov')); it.classList.remove('lift');
   if(moved){ const t=hit(e); if(ghost) ghost.remove(); onDrop(it,t); } else onTap(it); }
  addEventListener('pointermove',mv); addEventListener('pointerup',up); addEventListener('pointercancel',up); }); });
}
/* ---------- 3. CROSSWORD ---------- */
const norm=s=>s.replace(/[أإآ]/g,'ا').replace(/ى/g,'ي');
G.cross=function(g){
 const grid={},num={}; let n=0; const starts=[];
 CW.words.forEach(w=>{ for(let i=0;i<w.w.length;i++){ const r=w.d==='A'?w.r:w.r+i,c=w.d==='A'?w.c+i:w.c; grid[r+','+c]=w.w[i]; } starts.push([w.r,w.c]); });
 const keys=Array.from(new Set(starts.map(s=>s.join(',')))).sort((a,b)=>{const [r1,c1]=a.split(',').map(Number),[r2,c2]=b.split(',').map(Number);return r1-r2||c1-c2;});
 keys.forEach(k=>num[k]=++n); CW.words.forEach(w=>w.n=num[w.r+','+w.c]);
 const letters=shuffle(Array.from(new Set(Object.values(grid).map(norm))).concat(['ف','ت','س'].filter(x=>!Object.values(grid).includes(x))));
 let cells=''; for(let r=0;r<CW.H;r++) for(let c=0;c<CW.W;c++){ const k=r+','+c; cells+= grid[k]?`<div class="cc" data-k="${k}" tabindex="0">${num[k]?`<sup>${num[k]}</sup>`:''}<span></span></div>`:'<div class="cx"></div>'; }
 const clue=d=>CW.words.filter(w=>w.d===d).sort((a,b)=>a.n-b.n).map(w=>`<li data-w="${w.w}"><b>${w.n}</b> ${w.clue} <small>(${w.w.length} أحرف)</small></li>`).join('');
 S.innerHTML=head(g,'<span id="sc">0 / '+CW.words.length+'</span>')+`<div class="cw"><div class="cwg" style="grid-template-columns:repeat(${CW.W},1fr)">${cells}</div><div class="cwc"><h3>أفقي</h3><ol>${clue('A')}</ol><h3>عمودي</h3><ol>${clue('D')}</ol></div></div>
 <div class="lbank">${letters.map(l=>`<button>${l}</button>`).join('')}<button class="del">مسح</button></div><div class="la"><button class="btn" id="chk">تحقّق</button><button class="btn ghost" id="sol">أظهر الحل</button></div><p class="hint">اضغط على مربع، ثم اختر الحرف من الأزرار أو اكتبه بلوحة المفاتيح.</p>`;
 let cur=null,dir='A';
 const cellEl=k=>$(`.cc[data-k="${k}"]`);
 function sel(k){ $$('.cc').forEach(c=>c.classList.remove('on')); cur=k; if(k) cellEl(k).classList.add('on'); }
 function adv(){ if(!cur) return; const [r,c]=cur.split(',').map(Number); const nk=dir==='A'?r+','+(c+1):(r+1)+','+c; if(grid[nk]) sel(nk); }
 function put(l){ if(!cur) return; cellEl(cur).querySelector('span').textContent=l; cellEl(cur).classList.remove('bad'); score(); adv(); }
 function score(){ let k=0; CW.words.forEach(w=>{ let ok=true; for(let i=0;i<w.w.length;i++){ const r=w.d==='A'?w.r:w.r+i,c=w.d==='A'?w.c+i:w.c; if(norm(cellEl(r+','+c).textContent.replace(/\d/g,''))!==norm(w.w[i])) ok=false; } const li=$(`.cwc li[data-w="${w.w}"]`); if(ok&&!li.classList.contains('ok')) ding(); li.classList.toggle('ok',ok); if(ok) k++; });
  $('#sc').textContent=k+' / '+CW.words.length; if(k===CW.words.length&&!S.querySelector('.win')) done('أكملت الكلمات المتقاطعة كلها.',()=>G.cross(g)); }
 $$('.cc').forEach(c=>c.onclick=()=>{ if(cur===c.dataset.k) dir=dir==='A'?'D':'A'; else { const [r,cc]=c.dataset.k.split(',').map(Number); dir=grid[r+','+(cc+1)]||grid[r+','+(cc-1)]?'A':'D'; } sel(c.dataset.k); });
 $$('.lbank button').forEach(b=>b.onclick=()=>{ if(b.classList.contains('del')){ if(cur){cellEl(cur).querySelector('span').textContent=''; score();} } else put(b.textContent); });
 addEventListener('keydown',G._ck=e=>{ if(!$('.cw')||!cur) return; if(/^[\u0621-\u064A]$/.test(e.key)){ e.preventDefault(); put(norm(e.key)); } else if(e.key==='Backspace'){ cellEl(cur).querySelector('span').textContent=''; score(); } });
 $('#chk').onclick=()=>{ Object.keys(grid).forEach(k=>{ const v=cellEl(k).querySelector('span').textContent; cellEl(k).classList.toggle('bad',v!==''&&norm(v)!==norm(grid[k])); }); };
 $('#sol').onclick=()=>{ Object.keys(grid).forEach(k=>{ cellEl(k).querySelector('span').textContent=grid[k]; cellEl(k).classList.remove('bad'); }); score(); };
};
/* ---------- 4. MEMORY ---------- */
const MEM=[['𝄞','مفتاح صول'],['𝄢','مفتاح فا'],['♯','دييز'],['♭','بيمول'],['♮','بيكار'],['𝅝','المستديرة'],['𝅗𝅥','البيضاء'],['𝅘𝅥','السوداء'],['𝅘𝅥𝅮','الكروش'],['𝄽','سكتة السوداء']];
G.memory=function(g){
 const set=shuffle(MEM).slice(0,8); const cards=shuffle(set.flatMap((p,i)=>[[i,p[0],1],[i,p[1],0]])); let open=[],found=0,moves=0,lock=false;
 S.innerHTML=head(g,'<span id="sc">المحاولات: 0</span>')+`<div class="mem">${cards.map(c=>`<button class="card2" data-i="${c[0]}"><span class="bk2">♪</span><span class="fr2 ${c[2]?'mus':''}">${c[1]}</span></button>`).join('')}</div><p class="hint">اكشف بطاقتين: رمزًا موسيقيًا واسمه.</p>`;
 $$('.card2').forEach(b=>b.onclick=()=>{ if(lock||b.classList.contains('up')) return; b.classList.add('up'); PianoAudio.playNote(open.length?'G4':'C5'); open.push(b);
  if(open.length===2){ moves++; $('#sc').textContent='المحاولات: '+moves; const [a,c]=open; open=[];
   if(a.dataset.i===c.dataset.i){ a.classList.add('ok'); c.classList.add('ok'); found++; setTimeout(ding,200); if(found===8) setTimeout(()=>done(`وجدت 8 أزواج في ${moves} محاولة.`,()=>G.memory(g)),500); }
   else { lock=true; setTimeout(()=>{a.classList.remove('up');c.classList.remove('up');lock=false;},900); } } });
};
/* ---------- 5. SORTING ---------- */
const SORTS=[{t:'الآلات والأدوات الإيقاعية الشعبية',bins:['الآلات الإيقاعية ذات الجلود','أدوات الزخرفة الإيقاعية'],items:[['الطار',0],['الطبل البحري',0],['الطبل النصيفي',0],['المرواس',0],['التصفيق',1],['الجحلة',1],['الطويسات',1],['الهاون',1]]},
 {t:'رموز اللحن ورموز الإيقاع',bins:['رموز اللحن (النغم)','رموز الإيقاع (الزمن)'],items:[['♯ دييز',0],['♭ بيمول',0],['♮ بيكار',0],['𝄞 مفتاح صول',0],['𝄢 مفتاح فا',0],['𝅝 مستديرة',1],['𝅗𝅥 بيضاء',1],['𝅘𝅥 سوداء',1],['𝄽 سكتة',1],['4/4 الميزان',1]]},
 {t:'العصور الموسيقية',bins:['عصر الباروك','العصر الكلاسيكي','العصر الرومانتيكي'],items:[['1600 – 1750',0],['1750 – 1828',1],['1828 – 1914',2],['باخ',0],['هاندل',0],['فيفالدي',0],['الهاربسيكورد والأرغن',0],['الزخارف والحليات الكثيرة',0]]}];
G.sort=function(g,ri){
 ri=ri==null?Math.floor(Math.random()*SORTS.length):ri; const R=SORTS[ri]; const items=shuffle(R.items); let ok=0,picked=null;
 S.innerHTML=head(g,'<span id="sc">0 / '+items.length+'</span>')+`<div class="rounds">${SORTS.map((x,i)=>`<button class="${i===ri?'on':''}" data-r="${i}">${x.t}</button>`).join('')}</div>
 <div class="srt"><div class="pool" id="pool">${items.map(it=>`<div class="sit" data-b="${it[1]}">${it[0].replace(/^([^\u0600-\u06FF\d]+)\s/,'<span class="mus">$1</span> ')}</div>`).join('')}</div>
 <div class="bins" style="grid-template-columns:repeat(${R.bins.length},1fr)">${R.bins.map((b,i)=>`<div class="bin" data-b="${i}"><h3>${b}</h3><div class="in"></div></div>`).join('')}</div></div><p class="hint">اسحب كل بطاقة إلى مجموعتها، أو اضغط على البطاقة ثم على المجموعة.</p>`;
 $$('.rounds button').forEach(b=>b.onclick=()=>G.sort(g,+b.dataset.r));
 function drop(it,bin){ if(!bin) return; if(bin.dataset.b===it.dataset.b){ bin.querySelector('.in').appendChild(it); it.classList.add('ok'); it.classList.remove('sel'); ok++; ding(); $('#sc').textContent=ok+' / '+items.length; if(ok===items.length) done('صنّفت كل البطاقات تصنيفًا صحيحًا.',()=>G.sort(g,(ri+1)%SORTS.length)); }
  else { it.classList.add('bad'); bin.classList.add('bad'); buzz(); setTimeout(()=>{it.classList.remove('bad');bin.classList.remove('bad');},450); } }
 dragify($$('.sit'),'.bin',drop,it=>{ if(picked) picked.classList.remove('sel'); picked=it; it.classList.add('sel'); });
 $$('.bin').forEach(b=>b.addEventListener('click',()=>{ if(picked&&!picked.classList.contains('ok')){ drop(picked,b); picked=null; } }));
};
/* ---------- 6. TRUE / FALSE ---------- */
const TF=[['يتكوّن المدرج الموسيقي من خمسة خطوط بينها أربع مسافات.',1,'صحيح: المدرج خمسة خطوط متوازية بينها أربع مسافات (ص 73).'],
 ['الدييز علامة تخفض الصوت نصف تون.',0,'خطأ: الدييز يرفع الصوت نصف تون، والبيمول هو الذي يخفضه (ص 74).'],
 ['النوار (السوداء) هو وحدة القياس في الإيقاعات الموسيقية.',1,'صحيح: كالمتر في المسافات (ص 71).'],
 ['في الميزان يرمز الرقم الأعلى إلى نوع الوحدة.',0,'خطأ: الأعلى عدد الوحدات، والأسفل نوع الوحدة (ص 72).'],
 ['النقطة الزمنية تساوي نصف العلامة التي تسبقها.',1,'صحيح: فالبيضاء بنقطة تساوي 3 نبضات (ص 72).'],
 ['مفتاح فا للنغمات المتوسطة والحادة.',0,'خطأ: مفتاح فا للمتوسطة والغليظة، ومفتاح صول للمتوسطة والحادة (ص 73).'],
 ['يُرقَّم الإبهام في كلتا اليدين بالرقم 1.',1,'صحيح: الإبهام 1 والخنصر 5 في اليدين (ص 78).'],
 ['في عصر الباروك كانت الآلات النحاسية هي الطاغية.',0,'خطأ: الآلات الوترية هي الطاغية، والنحاسية نادرة جدًا (ص 101).'],
 ['وُلد باخ عام 1685 في مدينة آيزناخ بألمانيا.',1,'صحيح: وتوفي عام 1750 في لايبزغ (ص 103).'],
 ['ألّف باخ في جميع الصيغ الموسيقية بما فيها الأوبرا.',0,'خطأ: ألّف في جميع الصيغ عدا الأوبرا (ص 103).'],
 ['النهّام هو فنان السفينة الذي يقود المجموعة في الغناء.',1,'صحيح (ص 105).'],
 ['المرواس من أدوات الزخرفة الإيقاعية.',0,'خطأ: المرواس من الآلات الإيقاعية ذات الجلود (ص 105).'],
 ['ميزان الصوت الشامي 4/4.',1,'صحيح: والصوت العربي 6/4، والخيالي 12/8 (ص 106).'],
 ['أسّس الموسيقار أحمد باقر فن الصوت.',0,'خطأ: مؤسّس فن الصوت هو الفنان عبدالله الفرج (ص 106).'],
 ['لُقّب أحمد باقر بلقب «سنباطي الخليج».',1,'صحيح: لقّبته الدكتورة رتيبة الحفني (ص 107).']];
G.tf=function(g){
 const qs=shuffle(TF).slice(0,10); let i=0,ok=0;
 function q(){ if(i>=qs.length){ S.querySelector('.tfq').innerHTML=''; return done(`أجبت إجابة صحيحة عن ${ok} من ${qs.length} عبارات.`,()=>G.tf(g)); }
  const [t,a,ex]=qs[i]; $('.tfq').innerHTML=`<div class="tfn">العبارة ${i+1} من ${qs.length}</div><p class="st">${t}</p><div class="tfb"><button class="yes" data-a="1">✓ صح</button><button class="no" data-a="0">✗ خطأ</button></div><div class="ex" hidden></div>`;
  $$('.tfb button').forEach(b=>b.onclick=()=>{ if(!$('.ex').hidden) return; const right=+b.dataset.a===a; if(right){ok++;ding();} else buzz(); b.classList.add(right?'ok':'bad'); $('#sc').textContent=ok+' صحيحة';
   const e=$('.ex'); e.hidden=false; e.className='ex '+(right?'ok':'bad'); e.innerHTML=`<b>${right?'إجابة صحيحة':'انتبه'}</b> ${ex}<button class="btn" id="nx">التالية</button>`; $('#nx').onclick=()=>{i++;q();}; }); }
 S.innerHTML=head(g,'<span id="sc">0 صحيحة</span>')+`<div class="tfq"></div>`; q();
};
/* ---------- 7. RHYTHM / METRONOME ---------- */
G.rhythm=function(g){
 const METERS=[['2/4',2,1],['3/4',3,1],['4/4',4,1],['6/4',6,1],['12/8',12,.5]];
 let bpm=90,mi=2,on=false,beat=0,next=0,timer=null,pianoTick=false,taps=[];
 S.innerHTML=head(g)+`<div class="rh"><div class="rhl card3">
  <div class="mtr">${METERS.map((m,i)=>`<button data-i="${i}" class="${i===mi?'on':''}"><span class="ltr">${m[0]}</span></button>`).join('')}</div>
  <div class="bpm"><button class="vb" id="bm">−</button><div><b id="bv" class="ltr">90</b><small>نبضة في الدقيقة</small></div><button class="vb" id="bp">+</button></div>
  <input type="range" id="br" min="40" max="200" value="90" class="rng">
  <div class="la"><button class="btn big" id="go">تشغيل</button><button class="btn ghost" id="tap">اضغط مع النبض</button><label class="tgl2"><input type="checkbox" id="pt"> نغمة البيانو</label></div>
  <p class="hint" id="tapr">النبضة الأولى في كل مازورة أقوى.</p></div>
  <div class="rhr card3"><div class="beats" id="beats"></div><div class="mlabel"><span class="fr" id="fr"><b>4</b><b>4</b></span><p id="mdesc"></p></div><div class="pend"><i id="arm"></i></div></div></div>`;
 const D={0:'ميزان بسيط: نبضتان سوداوان في المازورة.',1:'ثلاث نبضات سوداء: 1 2 3.',2:'أربع نبضات سوداء: 1 2 3 4.',3:'ميزان الصوت العربي: 6 نبضات سوداء.',4:'ميزان الصوت الخيالي: 12 نبضة كروش.'};
 function setM(i){ mi=i; beat=0; $$('.mtr button').forEach((b,k)=>b.classList.toggle('on',k===i)); const m=METERS[i]; $('#beats').innerHTML=Array.from({length:m[1]},(_,k)=>`<i class="${k===0?'acc':''}">${k+1}</i>`).join(''); const [a,b]=m[0].split('/'); $('#fr').innerHTML=`<b>${a}</b><b>${b}</b>`; $('#mdesc').textContent=D[i]; }
 function setB(v){ bpm=Math.max(40,Math.min(200,v)); $('#bv').textContent=bpm; $('#br').value=bpm; }
 function click(t,acc){ const c=PianoAudio.ctx(); if(pianoTick){ setTimeout(()=>PianoAudio.playNote(acc?'C5':'G4'),Math.max(0,(t-c.currentTime)*1000)); return; }
  const o=c.createOscillator(),gn=c.createGain(); o.frequency.value=acc?1600:1000; gn.gain.setValueAtTime(0,t); gn.gain.linearRampToValueAtTime(acc?.9:.5,t+.002); gn.gain.exponentialRampToValueAtTime(.001,t+.06); o.connect(gn); gn.connect(c.destination); o.start(t); o.stop(t+.08); }
 function sched(){ const c=PianoAudio.ctx(); const m=METERS[mi]; const sp=60/bpm*m[2]; while(next<c.currentTime+.12){ const b=beat%m[1]; click(next,b===0); const dl=Math.max(0,(next-c.currentTime)*1000); setTimeout(()=>light(b,sp),dl); next+=sp; beat++; } }
 function light(b,sp){ $$('#beats i').forEach((x,k)=>x.classList.toggle('on',k===b)); const a=$('#arm'); if(a){ a.style.transitionDuration=sp+'s'; a.classList.toggle('r'); } }
 $('#go').onclick=()=>{ const c=PianoAudio.resume(); on=!on; $('#go').textContent=on?'إيقاف':'تشغيل'; if(on){ beat=0; next=c.currentTime+.08; timer=setInterval(sched,25); } else { clearInterval(timer); $$('#beats i').forEach(x=>x.classList.remove('on')); } };
 $('#bm').onclick=()=>setB(bpm-5); $('#bp').onclick=()=>setB(bpm+5); $('#br').oninput=e=>setB(+e.target.value);
 $('#pt').onchange=e=>pianoTick=e.target.checked;
 $$('.mtr button').forEach(b=>b.onclick=()=>setM(+b.dataset.i));
 $('#tap').onclick=()=>{ const now=performance.now(); taps=taps.filter(t=>now-t<3000); taps.push(now); PianoAudio.playNote('C4'); if(taps.length>=3){ const iv=(taps[taps.length-1]-taps[0])/(taps.length-1); const tb=Math.round(60000/iv); $('#tapr').innerHTML=`سرعة نقرك: <b class="ltr">${tb}</b> نبضة في الدقيقة ${Math.abs(tb-bpm)<=6?'· ممتاز، أنت مع النبض':'· حاول أن تتبع المترونوم'}`; } };
 setM(mi); G._stop=()=>{ clearInterval(timer); on=false; };
};
/* ---------- 8. PRACTICE ROOM ---------- */
const EX=[['سلم دو الكبير',['C4','D4','E4','F4','G4','A4','B4','C5'],[1,2,3,1,2,3,4,5],79],['أربيج دو الكبير',['C4','E4','G4','C5'],[1,2,3,5],79],['سلم لا الصغير الهارموني',['A4','B4','C5','D5','E5','F5','G♯5','A5'],[1,2,3,1,2,3,4,5],80],['سلم لا الصغير الميلودي',['A4','B4','C5','D5','E5','F♯5','G♯5','A5'],[1,2,3,1,2,3,4,5],80],['سلم دو الكبير هبوطًا',['C5','B4','A4','G4','F4','E4','D4','C4'],[5,4,3,2,1,3,2,1],79]];
G.practice=function(g){
 let ei=0,sp=650;
 S.innerHTML=head(g)+`<div class="prc"><div class="exs">${EX.map((e,i)=>`<button data-i="${i}" class="${i?'':'on'}">${e[0]}</button>`).join('')}</div>
 <div class="prt"><div class="card3 pst"><div class="hd"><h3 id="ptitle"></h3><div class="sp2"></div><div class="seg spd"><button data-s="900">بطيء</button><button data-s="650" class="on">متوسط</button><button data-s="420">سريع</button></div><a class="pgc" id="ppg" href="#">ص</a></div><svg id="pst"></svg></div>
 <div class="card3 pph"><img src="${IMG}studio.jpg" alt=""><div class="bub" id="pbub">اجلس منتصبًا ودع معصمك مرتخيًا.</div></div></div>
 <div class="pband"><div class="case" id="pc"><div class="bar"><div class="plate">بيانو افتراضي · <span class="ltr">C4 – B5</span></div><div class="seg" id="modes"><button data-m="free">عزف حر</button><button data-m="scale">تدريب</button></div><div class="seg"><button id="demo2">استمع</button></div><div class="seg octs"><button data-o="4" class="on">أوكتاف <span class="ltr">4</span></button><button data-o="5">أوكتاف <span class="ltr">5</span></button></div><div class="rd" data-rd><b id="rn" class="ltr">—</b><span id="rs"></span></div><div style="flex:1"></div>
 <div class="vol"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 010 7"/><path d="M19 6a8.5 8.5 0 010 12"/></svg><input id="vol" type="range" min="0" max="100" value="70"><span class="pc ltr" id="vp">70%</span></div></div><div class="tip" id="tip"></div><div class="keys" style="--kh:240px"></div></div></div></div>`;
 const svg=$('#pst');
 const st=PianoUI($('#pc'),{name:EX[0][0],onState:s=>{ Staff.seq(svg,{seq:s.seq,fing:s.fing,step:s.mode==='scale'?s.step:null,w:900,h:300,top:84,sp:22,x0:170,lab:66}); if(s.mode==='scale'&&!s.seq[s.step]){ $('#pbub').textContent='أحسنت! جرّب السرعة التالية أو تمرينًا آخر.'; } }});
 function setE(i){ ei=i; const e=EX[i]; $$('.exs button').forEach((b,k)=>b.classList.toggle('on',k===i)); $('#ptitle').textContent=e[0]; $('#ppg').textContent='ص '+e[3]; $('#ppg').href='book.html#'+e[3]; st.ui.setName(e[0]); $('#pbub').textContent=i===2||i===3?'انتبه إلى المفاتيح السوداء: علامات الرفع في السلم الصغير.':'ابدأ بالإبهام (1)، ومرّر الإبهام تحت الوسطى.'; st.setSeq(e[1],e[2]); }
 $$('.exs button').forEach(b=>b.onclick=()=>setE(+b.dataset.i));
 $$('.spd button').forEach(b=>b.onclick=()=>{ sp=+b.dataset.s; $$('.spd button').forEach(x=>x.classList.toggle('on',x===b)); });
 $('#demo2').onclick=()=>st.demo(sp);
 setE(0); G._piano=st;
};
/* ---------- router ---------- */
const order=M.games.map(x=>x.id);
$('#gtabs').innerHTML=`<a href="#" class="all">كل الأنشطة</a>`+M.games.map(x=>`<a href="#${x.id}" data-g="${x.id}"><img src="${IMG+x.img}" alt="">${x.name}</a>`).join('');
function route(){ if(G._stop) G._stop(); if(G._ck) removeEventListener('keydown',G._ck);
 const id=location.hash.slice(1); $$('#gtabs a[data-g]').forEach(a=>a.classList.toggle('on',a.dataset.g===id));
 const g=M.games.find(x=>x.id===id);
 if(!g){ delete S.dataset.g; S.innerHTML=`<div class="ghd"><div><span class="eyebrow">ألعاب ومحاكاة</span><h1>العب وتعلّم · جرّب وشاهد</h1><p>ست ألعاب ومحاكاتان من إعداد الموقع على دروس الدليل. لا اختبارات ولا أوراق عمل.</p></div></div><div class="gg">${M.games.map(x=>`<a class="gc" href="#${x.id}"><img src="${IMG+x.img}" alt=""><span class="tag ${x.kind==='محاكاة'?'sim':''}">${x.kind}</span><div class="bd"><h3>${x.name}</h3><p>${x.d}</p><div class="play">${x.kind==='محاكاة'?'جرّب':'ابدأ اللعب'}</div></div></a>`).join('')}</div>`; return; }
 if(location.hash!=='#practice'&&document.getElementById('pc')) location.reload();
 S.dataset.g=id; G[id](g); scrollTo(0,0);
}
addEventListener('hashchange',route); route();
})();
