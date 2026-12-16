(function(){
const pad=p=>String(p).padStart(3,'0'), FIRST=0, LAST=110;
const SEC=[[0,0,'الغلاف'],[1,63,'مقدمة الدليل وإرشادات المعلم'],[64,69,'النشيد الوطني «سلام العلم»'],[70,70,'اللغة الموسيقية · الصولفيج'],[71,71,'المقدمة · الإيقاع والسكتات'],[72,72,'الموازين · الرباط · النقطة'],[73,73,'الصولفيج القرائي · المدرج والمفاتيح'],[74,74,'علامات التحويل'],[75,76,'تمارين القراءة الصولفائية'],[77,77,'الأداء الآلي'],[78,78,'ترقيم الأصابع · وضع اليدين · الجلوس'],[79,79,'سلم دو الكبير'],[80,80,'سلم لا الصغير'],[81,81,'أربيج سلم لا الصغير'],[82,89,'تمارين التيكنيك'],[90,97,'المقطوعات الغربية'],[98,99,'مقطوعات الموروث الشعبي'],[100,100,'الثقافة والتذوق'],[101,101,'العصور الموسيقية · عصر الباروك'],[102,102,'آلات عصر الباروك'],[103,103,'باخ'],[104,104,'الموروث الشعبي'],[105,105,'الموسيقى الشعبية الكويتية'],[106,106,'فن الصوت الكويتي'],[107,108,'الموسيقار أحمد باقر']];
SEC.push([109,110,'الصفحات الأخيرة من الدليل']);
const title=p=>(SEC.find(s=>p>=s[0]&&p<=s[1])||[0,0,''])[2];
let cur=FIRST, z=1;
const U=[[0,63,'الغلاف والصفحات الأولى'],[64,69,'النشيد الوطني'],[70,76,'الوحدة 1 · اللغة الموسيقية'],[77,99,'الوحدة 2 · الأداء الآلي'],[100,103,'الوحدة 3 · الثقافة والتذوق'],[104,108,'الوحدة 4 · الموروث الشعبي']];
U.push([109,110,'نهاية الدليل']);
$('#bidx').innerHTML='<b>فهرس الصفحات</b>'+U.map(u=>`<div class="g"><a href="#${u[0]}" class="uh">${u[2]} <small class="ltr">${u[0]}–${u[1]}</small></a>${SEC.filter(s=>s[0]>=u[0]&&s[1]<=u[1]).map(s=>`<a href="#${s[0]}" data-p="${s[0]}">${s[2]} <small class="ltr">${s[0]}${s[1]>s[0]?'–'+s[1]:''}</small></a>`).join('')}</div>`).join('');
const strip=$('#strip'); let sh=''; for(let p=FIRST;p<=LAST;p++) sh+=`<a href="#${p}" data-p="${p}"><img src="assets/book/t${pad(p)}.jpg" loading="lazy" alt=""><span>${p===0?'الغلاف':p}</span></a>`; strip.innerHTML=sh;
function show(){ const h=parseInt(location.hash.slice(1)); if(h>=FIRST&&h<=LAST) cur=h;
 $('#pimg').src=`assets/book/p${pad(cur)}.jpg`; $('#pimg').alt='صفحة '+cur; $('#pn').textContent=cur; $('#bt').textContent=title(cur);
 fitH();
 $$('#strip a').forEach(a=>a.classList.toggle('on',+a.dataset.p===cur)); const on=$('#strip a.on'); if(on){ strip.scrollLeft=on.offsetLeft-strip.clientWidth/2+on.offsetWidth/2; }
 $$('#bidx a[data-p]').forEach(a=>{ const s=SEC.find(x=>x[0]===+a.dataset.p); a.classList.toggle('on',cur>=s[0]&&cur<=s[1]); });
 const nx=new Image(); nx.src=`assets/book/p${pad(Math.min(LAST,cur+1))}.jpg`; }
function fitH(){ const st=$('#stage'),im=$('#pimg'); if(document.documentElement.classList.contains('phone')){ st.style.height=''; im.style.height=''; im.style.width=(z*100)+'%'; return; }
 const H=Math.max(520,innerHeight/(window.ZOOM||1)-330); st.style.height=H+'px'; im.style.width='auto'; im.style.height=((H-28)*z)+'px'; }
addEventListener('resize',fitH);
function go(d){ cur=Math.min(LAST,Math.max(FIRST,cur+d)); location.hash='#'+cur; }
$('#next').onclick=()=>go(1); $('#prev').onclick=()=>go(-1);
$('#zi').onclick=()=>{z=Math.min(2.5,z+.25);show();}; $('#zo').onclick=()=>{z=Math.max(1,z-.25);show();};
addEventListener('keydown',e=>{ if(e.key==='ArrowLeft') go(1); if(e.key==='ArrowRight') go(-1); });
let sx=null; $('#stage').addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true}); $('#stage').addEventListener('touchend',e=>{ if(sx==null||z>1) return; const dx=e.changedTouches[0].clientX-sx; if(Math.abs(dx)>60) go(dx>0?1:-1); sx=null; });
addEventListener('hashchange',show); show();
})();
