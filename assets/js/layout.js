/* shared: nav, footer, fit-to-screen zoom, helpers */
(function(){
const D=document,page=D.body.dataset.page||'';
window.$=(s,r)=>(r||D).querySelector(s); window.$$=(s,r)=>Array.from((r||D).querySelectorAll(s));
window.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
window.AR={C:'دو',D:'ري',E:'مي',F:'فا',G:'صول',A:'لا',B:'سي'}; window.LA={C:'Do',D:'Ré',E:'Mi',F:'Fa',G:'Sol',A:'La',B:'Si'};
window.IMG='assets/img/';
const links=[['index.html','الرئيسية','home'],['piano.html','البيانو','piano'],['unit.html#1','الوحدات','unit'],['book.html','الدليل','book'],['play.html','الألعاب','play']];
const nav=D.getElementById('nav');
if(nav){
 nav.className='nav';
 nav.innerHTML=`<a class="brand" href="index.html"><div class="lg"><img src="assets/img/logo.png" alt=""></div><div><b>ثانوية سلوى · نظام المسارات</b><small>MUS101 · آلة البيانو · مبتدئ</small></div></a>
 <ul>${links.map(l=>`<li class="${l[2]===page?'on':''}"><a href="${l[0]}">${l[1]}</a></li>`).join('')}</ul><div class="sp"></div>
 <button class="menu" aria-label="القائمة"><i></i><i></i><i></i></button>
 <span class="offl">يعمل بدون إنترنت</span><a class="btn" href="piano.html">اعزف الآن</a>`;
 const m=nav.querySelector('.menu'); m.onclick=()=>nav.classList.toggle('open');
}
const ft=D.getElementById('foot');
if(ft){ ft.className='foot'; ft.innerHTML=`<div class="in"><div class="lg"><img src="assets/img/logo.png" alt=""></div>
 <div class="nm"><b>ثانوية سلوى · نظام المسارات</b><small>منطقة حولي التعليمية · وزارة التربية · دولة الكويت</small></div>
 <div class="cr"><span>المديرة: أ. شريفة عبدالعزيز سعود الصقر</span><span>المديرات المساعدات: أ. إيمان عبدالوهاب جاسم عبدالله / أ. معالي عواد حربي الحيص</span><span><b>تصميم وإعداد:</b> أ. بروج شعيب</span></div></div>
 <div class="credits">المحتوى من دليل المعلم الرسمي «آلة البيانو · مبتدئ · <span class="ltr">MUS101</span>» – وزارة التربية، الطبعة الأولى <span class="ltr">2026-2027</span> · أصوات البيانو: <span class="ltr">Salamander Grand Piano (CC BY 3.0)</span></div>`; }
/* fit: designed at 1440 CSS px; scale up on big screens (smartboard 1920/4K), scale down on small laptops; phone layout ≤900 */
function fit(){ const w=D.documentElement.clientWidth,h=innerHeight; let z=1; if(w>900){ z=w/1440; if(D.body.dataset.fit==='screen') z=Math.min(z,Math.max(.6,h/920)); } D.body.style.zoom=z; D.body.style.marginInline=(w>900&&z*1440<w-2)?'auto':''; window.ZOOM=z; D.documentElement.classList.toggle('phone',w<=900); }
fit(); addEventListener('resize',fit);
})();
