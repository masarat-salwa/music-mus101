(function(){
const stepsEl=$('#steps'), svg=$('#st'); let last='C4';
function draw(s){
 const seq=s.seq,f=s.fing; Staff.seq(svg,{seq,fing:f,step:s.mode==='scale'?s.step:null,w:780,h:290,top:74,sp:22,x0:165,dx:70,lab:56});
 if(s.mode==='free'&&last){ const g=Staff.geo({top:74,sp:22}); svg.insertAdjacentHTML('beforeend',Staff.head(g,730,last,'#7c3aed',15)); }
 stepsEl.innerHTML=seq.map((n,i)=>`<div class="stp ${s.mode==='scale'&&i<s.step?'done':''} ${s.mode==='scale'&&i===s.step?'cur':''}"><span class="f">${f[i]}</span><div class="l">${n[0]}</div><div class="a">${AR[n[0]]}</div></div>`).join('');
}
const st=PianoUI($('#pc'),{onNote:id=>{ last=id; $('#ln').textContent=id; const l=id[0]; $('#ls').textContent=id[1]==='♯'?AR[l]+' دييز · '+LA[l]+'♯':AR[l]+' · '+LA[l]; if(st&&st.mode==='free') draw(st); },onState:draw});
if(location.search.indexOf('demo')>-1){ st.setStep(4); st.ui.note('F4'); } else st.setMode('scale');
})();
