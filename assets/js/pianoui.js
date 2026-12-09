/* shared piano toolbar wiring */
window.PianoUI=function(root,opt){
 opt=opt||{}; const SEQ=PianoAudio.SEQ;
 const rn=root.querySelector('#rn'),rs=root.querySelector('#rs'),tip=root.querySelector('#tip'),keysEl=root.querySelector('.keys');
 keysEl.dataset.o='4';
 const bar=root.querySelector('.bar'); const snd=document.createElement('span'); snd.className='snd'; snd.id='snd'; snd.textContent='تحميل الأصوات…'; bar.insertBefore(snd,bar.querySelector('.vol'));
 PianoAudio.onReady(ok=>{ snd.textContent=ok?'بيانو حقيقي':'صوت بديل'; snd.classList.add(ok?'ok':'no'); });
 function setO(o){ keysEl.dataset.o=o; root.querySelectorAll('.octs button').forEach(b=>b.classList.toggle('on',b.dataset.o==o)); }
 root.querySelectorAll('.octs button').forEach(b=>b.onclick=()=>setO(b.dataset.o));
 function note(id){ const l=id[0],sh=id[1]==='♯'; if(rn) rn.textContent=id; if(rs) rs.textContent=sh?(AR[l]+' دييز · '+LA[l]+'♯'):(AR[l]+' · '+LA[l]); if(opt.onNote) opt.onNote(id); }
 function tipHtml(st){
  if(st.mode!=='scale') return '<span>اعزف أي مفتاح بالضغط أو باللمس، أو بلوحة المفاتيح.</span>';
  const n=st.seq[st.step]; if(!n) return `<span class="stp">أحسنت</span><span>أنهيت ${opt.name||'سلم دو الكبير'} كاملًا.</span>`;
  return `<span class="stp">الخطوة ${st.step+1} من ${st.seq.length}</span><span>اعزف <b style="color:var(--blue)">${AR[n[0]]}${n[1]==='♯'?' دييز':''}</b> <span class="ltr">${n}</span></span><span class="fg">الإصبع <b>${st.fing[st.step]}</b></span>`;
 }
 const st=Piano(root,{followOct:o=>setO(o),onNote:note,onState:s=>{ tip.innerHTML=tipHtml(s); root.querySelectorAll('#modes button').forEach(b=>b.classList.toggle('on',b.dataset.m===s.mode)); if(opt.onState) opt.onState(s);} });
 root.querySelectorAll('#modes button').forEach(b=>b.onclick=()=>st.setMode(b.dataset.m));
 const dm=root.querySelector('#demo'); if(dm) dm.onclick=()=>st.demo();
 const v=root.querySelector('#vol'),vp=root.querySelector('#vp');
 if(v){ v.oninput=()=>{v.style.setProperty('--p',v.value+'%'); vp.textContent=v.value+'%'; PianoAudio.setVol(v.value/100);}; v.style.setProperty('--p','70%'); }
 st.ui={note,setO,setName:n=>opt.name=n};
 return st;
};
