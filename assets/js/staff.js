/* treble-staff SVG renderer */
window.Staff=(function(){
 const DIA={C:0,D:1,E:2,F:3,G:4,A:5,B:6};
 const dpos=id=>DIA[id[0]]+7*(+id.slice(-1)-4);
 function geo(o){ const top=o.top||60,sp=o.sp||20; return {top,sp,y:d=>top+4*sp-(d-2)*sp/2}; }
 function lines(o,g,w){ let h=''; for(let i=0;i<5;i++) h+=`<line x1="10" x2="${w-10}" y1="${g.top+i*g.sp}" y2="${g.top+i*g.sp}" stroke="#6b76a8" stroke-width="${o.sw||2.4}"/>`;
  h+=`<text x="14" y="${g.top+g.sp*3.9}" font-family="NMus" font-size="${g.sp*6.4}" fill="#1e2a4a" text-anchor="start" style="direction:ltr">𝄞</text>`; return h; }
 function ledgers(g,x,d,r){ let h=''; const L=k=>`<line x1="${x-r*1.5}" x2="${x+r*1.5}" y1="${g.y(k)}" y2="${g.y(k)}" stroke="#6b76a8" stroke-width="2.4"/>`;
  if(d<=0) for(let k=0;k>=d;k-=2) h+=L(k); if(d>=12) for(let k=12;k<=d;k+=2) h+=L(k); return h; }
 function head(g,x,id,col,r,stem){ const d=dpos(id),y=g.y(d); let h=ledgers(g,x,d,r);
  if(id[1]==='♯') h+=`<text x="${x-r*2.6}" y="${y+r*.9}" font-family="NMus" font-size="${r*3}" fill="${col}" text-anchor="start" style="direction:ltr">♯</text>`;
  h+=`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.74}" transform="rotate(-18 ${x} ${y})" fill="${col}"/>`;
  if(stem!==false) h+= d>=6?`<line x1="${x-r+1}" x2="${x-r+1}" y1="${y+2}" y2="${y+r*3.4}" stroke="${col}" stroke-width="3"/>`:`<line x1="${x+r-1}" x2="${x+r-1}" y1="${y-2}" y2="${y-r*3.4}" stroke="${col}" stroke-width="3"/>`;
  return h; }
 /* seq view: o={w,h,seq,fing,step,labels,top,sp,x0,dx} */
 function seq(svg,o){ const w=o.w||780,g=geo(o),r=o.r||14,x0=o.x0||150,dx=o.dx||((w-x0-30)/Math.max(1,o.seq.length-1));
  svg.setAttribute('viewBox',`0 0 ${w} ${o.h||300}`); let h=lines(o,g,w);
  o.seq.forEach((n,i)=>{ const x=x0+i*dx,done=o.step!=null&&i<o.step,cur=o.step!=null&&i===o.step; const col=done?'#4f46e5':cur?'#7c3aed':'#6b76a8';
   if(cur) h+=`<circle cx="${x}" cy="${g.y(dpos(n))}" r="${r*1.9}" fill="#c4b5fd" opacity=".55"/>`;
   h+=head(g,x,n,col,r);
   if(o.fing) h+=`<circle cx="${x}" cy="${g.top-38}" r="15" fill="${done?'#4f46e5':cur?'#7c3aed':'#e0e4f5'}"/><text x="${x}" y="${g.top-32}" text-anchor="middle" font-family="Mada" font-weight="800" font-size="18" fill="${done||cur?'#fff':'#4a5578'}">${o.fing[i]}</text>`;
   if(o.labels!==false){ const ly=g.top+4*g.sp+(o.lab||70); h+=`<text x="${x}" y="${ly}" text-anchor="middle" font-family="Mada" font-weight="800" font-size="26" fill="#1e2a4a" style="direction:ltr">${n.replace('♯','♯')}</text><text x="${x}" y="${ly+30}" text-anchor="middle" font-family="Mada" font-weight="700" font-size="21" fill="#5b6690">${AR[n[0]]}${n[1]==='♯'?' دييز':''}</text>`; }
  });
  svg.innerHTML=h; return {g,x:i=>x0+i*dx}; }
 return {dpos,geo,lines,head,ledgers,seq};
})();
