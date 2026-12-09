/* Virtual piano C4–B5 — recorded Salamander Grand Piano samples (CC BY 3.0), touch/mouse/keyboard, guided sequences */
(function(){
const N=[['C','Do','دو'],['D','Ré','ري'],['E','Mi','مي'],['F','Fa','فا'],['G','Sol','صول'],['A','La','لا'],['B','Si','سي']];
const BL={C:['C♯','Do♯'],D:['D♯','Ré♯'],F:['F♯','Fa♯'],G:['G♯','Sol♯'],A:['A♯','La♯']};
const OFF={C:-.07,D:.07,F:-.07,G:0,A:.07};
const SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const WK={4:['KeyZ','KeyX','KeyC','KeyV','KeyB','KeyN','KeyM'],5:['KeyQ','KeyW','KeyE','KeyR','KeyT','KeyY','KeyU']};
const BK={4:{C:'KeyS',D:'KeyD',F:'KeyG',G:'KeyH',A:'KeyJ'},5:{C:'Digit2',D:'Digit3',F:'Digit5',G:'Digit6',A:'Digit7'}};
const HINT=c=>c.replace('Key','').replace('Digit','');
const SEQ=['C4','D4','E4','F4','G4','A4','B4','C5'],FING=[1,2,3,1,2,3,4,5];
const midi=(l,o,sharp)=>12*(o+1)+SEMI[l]+(sharp?1:0);
const noteMidi=id=>midi(id[0],+id.slice(-1),id[1]==='♯');
const SM={C4:60,Ds4:63,Fs4:66,A4:69,C5:72,Ds5:75,Fs5:78,A5:81,C6:84};
let ctx=null,master=null,vol=.7,bufs={},ready=false,failed=false,listeners=[];
function makeCtx(){ if(ctx) return ctx; const A=window.AudioContext||window.webkitAudioContext; if(!A){failed=true;return null;}
  ctx=new A(); master=ctx.createGain(); master.gain.value=vol; const comp=ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination); return ctx; }
function b64(s){const bin=atob(s),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u.buffer;}
function decode(c,ab){return new Promise((res,rej)=>{try{const p=c.decodeAudioData(ab,res,rej); if(p&&p.then)p.then(res,rej);}catch(e){rej(e);}});}
function load(){
  const c=makeCtx(); if(!c||!window.PIANO_SAMPLES){failed=true;fire();return;}
  const names=Object.keys(SM); let left=names.length;
  names.forEach(n=>{ decode(c,b64(window.PIANO_SAMPLES[n])).then(b=>{bufs[n]=b;}).catch(()=>{}).then(()=>{ if(--left===0){ ready=Object.keys(bufs).length>0; failed=!ready; fire(); } }); });
}
function fire(){ listeners.forEach(f=>f(ready)); document.documentElement.dataset.piano=ready?'ready':'synth'; }
function resume(){ const c=makeCtx(); if(c&&c.state==='suspended') c.resume(); return c; }
function nearest(m){ let best=null,bd=99; for(const n in SM){ if(!bufs[n]) continue; const d=Math.abs(SM[n]-m); if(d<bd||(d===bd&&SM[n]>m)){bd=d;best=n;} } return best; }
function synth(m,c){ const t=c.currentTime,f=440*Math.pow(2,(m-69)/12),o=c.createOscillator(),g=c.createGain(); o.type='triangle'; o.frequency.value=f; g.gain.setValueAtTime(.4,t); g.gain.exponentialRampToValueAtTime(.001,t+1.6); o.connect(g); g.connect(master); o.start(t); o.stop(t+1.7); return {g,s:o}; }
function play(m){
  const c=resume(); if(!c) return null;
  const n=nearest(m); if(!n) return synth(m,c);
  const s=c.createBufferSource(); s.buffer=bufs[n]; s.playbackRate.value=Math.pow(2,(m-SM[n])/12);
  const g=c.createGain(); g.gain.value=.9; s.connect(g); g.connect(master); s.start(); return {g,s};
}
function stop(v,soft){ if(!v||!ctx) return; const t=ctx.currentTime; try{ v.g.gain.cancelScheduledValues(t); v.g.gain.setValueAtTime(v.g.gain.value,t); v.g.gain.setTargetAtTime(0,t,soft?0.35:0.12); v.s.stop(t+2); }catch(e){} }
function build(root){
  const keys=root.querySelector('.keys'); keys.innerHTML=''; const els={};
  [4,5].forEach(o=>{
    const oc=document.createElement('div'); oc.className='oct'; oc.dataset.oct=o; keys.appendChild(oc);
    N.forEach((n,i)=>{
      const id=n[0]+o,w=document.createElement('div'); w.className='wk'; w.dataset.note=id; w.dataset.midi=midi(n[0],o);
      w.innerHTML=`<span class="fgn"></span><span class="so">${n[1]}</span><span class="ar">${n[2]}</span><span class="ln ltr">${id}</span><span class="kc ltr">${HINT(WK[o][i])}</span>`;
      oc.appendChild(w); els[id]=w; w._code=WK[o][i];
      if(BL[n[0]]){ const b=document.createElement('div'); b.className='bk'; const bid=BL[n[0]][0]+o; b.dataset.note=bid; b.dataset.midi=midi(n[0],o,1);
        b.style.left=((i+1+OFF[n[0]]-.3)/7*100)+'%';
        b.innerHTML=`<span class="fgn"></span><span class="so ltr">${BL[n[0]][1]}</span><span class="ln ltr">${bid}</span><span class="kc ltr">${HINT(BK[o][n[0]])}</span>`;
        oc.appendChild(b); els[bid]=b; b._code=BK[o][n[0]]; }
    });
  });
  return els;
}
window.Piano=function(root,opt){
  opt=opt||{}; const els=build(root); const all=Object.values(els); const byCode={}; all.forEach(e=>byCode[e._code]=e);
  const st={mode:'free',step:0,els,seq:SEQ,fing:FING,onNote:opt.onNote,onState:opt.onState};
  function press(e){ if(!e||e._d) return; e._d=1; e.classList.add('down'); e._v=play(+e.dataset.midi); if(st.onNote) st.onNote(e.dataset.note,e); if(st.mode==='scale') judge(e); }
  function rel(e){ if(!e||!e._d) return; e._d=0; e.classList.remove('down'); const v=e._v; e._v=null; setTimeout(()=>stop(v,true),180); }
  function judge(e){ const want=st.seq[st.step]; if(!want) return;
    if(e.dataset.note===want){ els[want].classList.remove('target'); els[want].classList.add('done'); st.step++; mark(); }
    else { e.classList.remove('bad'); void e.offsetWidth; e.classList.add('bad'); setTimeout(()=>e.classList.remove('bad'),320); } }
  function mark(){
    all.forEach(e=>{e.classList.remove('target'); e.querySelector('.fgn').textContent='';});
    if(st.mode==='scale'){ st.seq.forEach((n,i)=>{ if(i>=st.step&&els[n]&&!els[n].querySelector('.fgn').textContent) els[n].querySelector('.fgn').textContent=st.fing[i]; });
      if(st.seq[st.step]){ const e=els[st.seq[st.step]]; e.classList.add('target'); if(opt.followOct) opt.followOct(+e.dataset.note.slice(-1)); } }
    if(st.onState) st.onState(st);
  }
  st.setSeq=function(seq,fing){ st.seq=seq; st.fing=fing; st.setMode('scale'); };
  st.setMode=function(m){ st.mode=m; st.step=0; all.forEach(e=>e.classList.remove('done','target')); mark(); };
  st.setStep=function(n){ st.mode='scale'; st.step=n; all.forEach(e=>e.classList.remove('done','target')); for(let i=0;i<n;i++) els[st.seq[i]].classList.add('done'); mark(); };
  st.demo=async function(ms){ const seq=st.seq.slice(); st.setMode('scale'); for(let i=0;i<seq.length;i++){ const e=els[seq[i]]; press(e); await new Promise(r=>setTimeout(r,ms||480)); rel(e);} };
  st.press=id=>press(els[id]); st.rel=id=>rel(els[id]);
  all.forEach(e=>{
    e.addEventListener('pointerdown',ev=>{ev.preventDefault(); try{e.releasePointerCapture(ev.pointerId)}catch(_){} press(e);});
    e.addEventListener('pointerup',()=>rel(e)); e.addEventListener('pointerleave',()=>rel(e)); e.addEventListener('pointercancel',()=>rel(e));
    e.addEventListener('pointerenter',ev=>{ if(ev.buttons===1&&ev.pointerType==='mouse') press(e); });
    e.addEventListener('contextmenu',ev=>ev.preventDefault());
  });
  addEventListener('keydown',ev=>{ if(ev.repeat||ev.metaKey||ev.ctrlKey||ev.altKey) return; const t=ev.target; if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA')) return; const e=byCode[ev.code]; if(e){ev.preventDefault(); press(e);} });
  addEventListener('keyup',ev=>{ const e=byCode[ev.code]; if(e) rel(e); });
  mark(); return st;
};
window.PianoAudio={setVol:v=>{vol=v; if(master) master.gain.value=v;},play:m=>{const v=play(m); setTimeout(()=>stop(v,true),900);},playNote:id=>{const v=play(noteMidi(id)); setTimeout(()=>stop(v,true),900);},noteMidi,
  onReady:f=>{ if(ready||failed) f(ready); else listeners.push(f); }, isReady:()=>ready, ctx:()=>makeCtx(), resume, SEQ,FING,N};
['pointerdown','keydown','touchstart'].forEach(t=>addEventListener(t,resume,{passive:true}));
load();
})();
