
const D=window.TOC,$=s=>document.querySelector(s),m=$('main'),nav=$('nav'),HUE=[215,24,340,42,130,195,280];
const set=$('.set');nav.innerHTML='<a href="#home"><b>Beranda</b></a>'+D.map((p,i)=>`<sakuga-accordion heading="${p.t}">${p.ch.map((c,j)=>`<a href="#c-${i}-${j}">${j?j+'. ':''}${c.t}</a>`).join('')}</sakuga-accordion>`).join('');
nav.prepend(set);nav.insertAdjacentHTML('beforeend','<a class="gal" href="#galeri">Daftar gambar</a>');
const flat=D.flatMap((p,i)=>p.ch.map((c,j)=>[i,j]));
let text;
const jobs=[];
window.PART=(i,a)=>a.forEach((h,j)=>D[i].ch[j].h=h);
const load=i=>jobs[i]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=`data/part-${i+1}.js`;s.onload=ok;s.onerror=()=>{jobs[i]=null;s.remove();no()};document.head.append(s)});
const fail=()=>show('<h2>Materi gagal dimuat. Periksa koneksi, lalu muat ulang halaman.</h2>',232);
const io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add('see');io.unobserve(x.target)}}),{rootMargin:'0px 0px -30px'});
function show(h,hue){document.documentElement.style.setProperty('--h',hue);m.className='';m.innerHTML=h;void m.offsetWidth;m.className='in';scrollTo(0,0);m.querySelectorAll('section').forEach(x=>io.observe(x));
 m.querySelectorAll('table').forEach(t=>{const h=[...t.rows[0].cells];if(h[0].tagName!=='TH')return;const l=h.map(c=>{const n=c.cloneNode(true);n.querySelectorAll('rt').forEach(r=>r.remove());return n.textContent});t.classList.add('stack');[...t.rows].forEach(r=>[...r.cells].forEach((c,k)=>c.dataset.l=l[k]||''))})}
function route(){nav.classList.remove('open');const[k,i,j]=location.hash.slice(1).split('-');
 nav.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.hash===location.hash));
 if(k==='galeri')return gallery(1);gallery(0);
 if(k!=='c'||!D[i]?.ch[j])return show(`<div class="hero"><h1>Materi Panduan SSW</h1><p lang="ja">しごとの にほんごを、まなぼう</p><p>Materi ujian keterampilan untuk bekerja di Jepang, dengan bahasa yang sederhana.</p></div><div class="grid">${D.map((p,i)=>`<a class="tile" style="--h:${HUE[i]}" href="#c-${i}-0"><b>${p.t}</b>${p.ch.length-1} bab<i>${'共食介建農車宿'[i]}</i></a>`).join('')}</div>`,232);
 if(D[i].ch[j].h===undefined)return load(+i).then(route,fail);
 const n=flat.findIndex(f=>f[0]==i&&f[1]==j),go=(f,l,v)=>f?`<sakuga-button ${v} data-go="#c-${f[0]}-${f[1]}">${l}</sakuga-button>`:'';
 const body=D[i].ch[j].h.split(/(?=<h[123]>)/).filter(x=>x.trim()).map(x=>`<section>${x}</section>`).join('');
 show(`<div class="title"><small>${D[i].t}</small><h1>${D[i].ch[j].t}</h1></div>${body}<div class="pn">${go(flat[n-1],'Sebelumnya','variant="secondary"')}${go(flat[n+1],'Berikutnya','')}</div>`,HUE[i]);
 nav.querySelectorAll('sakuga-accordion')[i].quiet()}
async function search(v){const raw=v;v=v.trim().toLowerCase();if(v.length<2)return route();
 try{await Promise.all(D.map((_,i)=>load(i)))}catch{return fail()}
 if(q().value.trim()!==raw.trim())return;
 text??=flat.map(([i,j])=>{const x=D[i].ch[j].h.replace(/<img[^>]*>|<rt>.*?<\/rt>/g,'').replace(/<\/(p|td|li|h\d)>/g,' ').replace(/<[^>]+>/g,'');return[i,j,x,(D[i].ch[j].t+' '+x).toLowerCase()]});
 const r=text.filter(x=>x[3].includes(v)).slice(0,60);
 show(`<h2>${r.length?r.length+' bab ditemukan':'Tidak ada hasil. Coba kata lain.'}</h2>`+r.map(([i,j,x])=>{const a=Math.max(0,x.toLowerCase().indexOf(v)-40);return`<section><h3><a href="#c-${i}-${j}" style="color:inherit">${D[i].ch[j].t}</a></h3><p>${D[i].t}: …${x.slice(a,a+140)}…</p></section>`}).join(''),232)}
let timer;const q=()=>$('#q').root.querySelector('input');
$('#q').addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(()=>search(q().value),250)});
$('#q').addEventListener('send',e=>{clearTimeout(timer);search(e.detail.text)});
onhashchange=()=>{clearTimeout(timer);q().value='';route()};
$('#menu').onclick=()=>nav.classList.add('open');$('#scrim').onclick=()=>nav.classList.remove('open');
onkeydown=e=>{if(e.key==='Escape')nav.classList.remove('open')};
$('#fu').addEventListener('change',e=>document.body.classList.toggle('nof',!e.target.checked));
$('#hd').addEventListener('change',e=>document.body.classList.toggle('hide',e.target.checked));
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
onscroll=()=>{const h=document.documentElement.scrollHeight-innerHeight;$('#bar').style.width=(h>0?scrollY/h*100:0)+'%';$('#top').classList.toggle('on',scrollY>500)};
document.addEventListener('click',e=>{const t=e.target,b=t.closest('button,.tile,nav a');
 if(b){const r=b.getBoundingClientRect(),s=document.createElement('span'),z=Math.max(r.width,r.height);s.className='rip';s.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-r.left-z/2}px;top:${e.clientY-r.top-z/2}px`;if(!b.matches('#top,#menu'))b.style.position='relative';b.style.overflow='hidden';b.append(s);setTimeout(()=>s.remove(),600)}
 t.closest('td')?.classList.toggle('show');
 const g=$('dialog');if(t.matches('figure img')){g.innerHTML=`<img src="${t.src}" alt="">`;g.showModal()}else if(g.open)g.close()});
route();
const F=window.SakugaFX,mid=()=>[scrollX+innerWidth/2,scrollY+innerHeight*.35];
function boom(x,y,w){F.burst(x,y,{r:48});F.shards(x,y,{n:8});F.sfx(w,x,y-46,{size:74})}
document.addEventListener('click',e=>{const t=e.target,x=e.pageX,y=e.pageY,go=t.closest('[data-go]');
 if(go)setTimeout(()=>location.hash=go.dataset.go,380);
 else if(t.closest('.tile,nav a'))boom(x,y,'don');
 else if(t.closest('#menu')){F.slash(x+60,y+40,{len:170});F.sfx('shu',x+80,y+50)}
 else if(t.closest('td')&&document.body.classList.contains('hide')){F.kira(x,y,{r:16});F.sfx('kira',x,y-30,{size:54})}
 else if(t.closest('#top')){F.puff(x,y,{n:9});F.sfx('hyun',x-60,y-30)}
 else if(!t.closest('button,input,sakuga-toggle,sakuga-composer,sakuga-accordion,#space')){F.kira(x,y)}});
addEventListener('hashchange',()=>{const[x,y]=mid();F.windRibbon(x,y,{len:Math.min(320,innerWidth*.7),thick:16});F.puff(x,y+60,{n:6})});
const wave=document.createElement('div');wave.id='wave';nav.before(wave);
const A={x:0,v:0},B={x:0,v:0};let to=0,raf,last;
function step(s,k,dt){s.v+=(-k*(s.x-to)-2*Math.sqrt(k)*.72*s.v)*dt;s.x+=s.v*dt}
function paint(el,s){const h=el.offsetHeight,e=Math.max(0,s.x*(el.offsetWidth-48)),c=e+Math.max(-44,Math.min(44,s.v*16));el.style.clipPath=`path('M0 0H${e}C${c} ${h*.3} ${c} ${h*.7} ${e} ${h}H0Z')`;el.style.visibility='visible'}
function frame(t){const dt=Math.min(.032,(t-last)/1000||.016);last=t;
 for(let n=0;n<4;n++){step(A,to?150:300,dt/4);step(B,to?300:150,dt/4)}
 if(window.SakugaFX.calm){A.x=B.x=to;A.v=B.v=0}
 paint(nav,A);paint(wave,B);
 if([A,B].some(s=>Math.abs(s.x-to)>.002||Math.abs(s.v)>.02))raf=requestAnimationFrame(frame);
 else{raf=0;A.x=B.x=to;A.v=B.v=0;if(to){paint(nav,A);paint(wave,B)}else nav.style.visibility=wave.style.visibility=''}}
new MutationObserver(()=>{const n=nav.classList.contains('open')?1:0;if(n===to)return;to=n;if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}).observe(nav,{attributeFilter:['class']});
const bar=$('#q'),dock=$('#dock'),sp=$('#splash'),pg=sp.querySelector('sakuga-progress');let rest;
addEventListener('scroll',()=>{if(document.activeElement===bar)return;dock.classList.add('away');clearTimeout(rest);rest=setTimeout(()=>dock.classList.remove('away'),700)},{passive:true});
for(const ev of['touchmove','wheel'])addEventListener(ev,e=>{if(e.target!==bar&&document.activeElement===bar)q().blur()},{passive:true});
window.visualViewport?.addEventListener('resize',()=>dock.style.setProperty('--kb',Math.max(0,innerHeight-visualViewport.height-visualViewport.offsetTop)+'px'));
let over=false;function enter(){if(over)return;over=true;sp.classList.add('out');setTimeout(()=>{sp.remove();const h=$('.hero h1');if(h){const p=F.at(h,.7,.2);boom(p.x,p.y+30,'don')}},650)}
customElements.whenDefined('sakuga-progress').then(()=>{const t0=performance.now(),tick=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/2300);pg.set(k,true);if(k===1)clearInterval(tick)},60);
 pg.addEventListener('sakuga:done',()=>setTimeout(enter,600))});
setTimeout(enter,3600);
function gallery(on){
 let G=gallery.g;
 if(!on){if(G){G.on=false;G.el.hidden=true;document.body.classList.remove('ingal');cancelAnimationFrame(G.raf)}return}
 if(!G){
  const el=document.createElement('div');el.id='space';el.innerHTML='<canvas tabindex="0" aria-label="Ruang gambar. Geser untuk berpindah, gulir atau cubit untuk memperbesar."></canvas><p role="status">Memuat gambar…</p><button id="back" hidden>✕ Tutup gambar</button>';document.body.append(el);
  G=gallery.g={el,items:[],x:0,y:0,z:0,focus:null,tw:null,hit:[]};
  const cv=el.querySelector('canvas'),ctx=cv.getContext('2d'),note=el.querySelector('p'),back=el.querySelector('#back'),D0=3000,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const mod=(a,n)=>((a%n)+n)%n,clamp=v=>Math.max(0,Math.min(1,v)),frac=v=>v-Math.floor(v);
  let W,H,vw,vh,f,last=0;
  const size=()=>{const d=Math.min(2,devicePixelRatio||1);vw=el.clientWidth;vh=el.clientHeight;cv.width=vw*d;cv.height=vh*d;ctx.setTransform(d,0,0,d,0,0);f=Math.max(420,Math.min(vw,vh));W=Math.max(3600,vw*5.5);H=Math.max(3600,vh*5.5)};
  const rel=it=>[mod(it.px*W-G.x+W/2,W)-W/2,mod(it.py*H-G.y+H/2,H)-H/2,mod(it.pz*D0-G.z,D0)];
  const fly=(x,y,z,done)=>{G.tw={a:[G.x,G.y,G.z],b:[x,y,z],t:performance.now(),ms:calm?1:1100,done}};
  const open=it=>{const[dx,dy,dz]=rel(it),k=Math.min(vw*.92/it.w,(vh-190)*1/it.h),to=f/k;if(!G.focus)G.home=G.z;G.focus=it;back.hidden=false;note.textContent=it.alt;fly(G.x+dx,G.y+dy,G.z+dz-to)};
  const close=()=>{if(!G.focus)return;back.hidden=true;note.textContent=G.hint;fly(G.x,G.y,G.z-f*1.2,()=>G.focus=null)};
  const move=(dx,dy,dz)=>{if(G.focus)close();else{G.tw=null;G.x+=dx;G.y+=dy;G.z+=dz}};
  G.draw=t=>{
   if(!G.on)return;const dt=Math.min(50,t-last);last=t;
   if(G.tw){const w=G.tw,k=clamp((t-w.t)/w.ms),e=k<.5?4*k*k*k:1-(-2*k+2)**3/2;[G.x,G.y,G.z]=w.a.map((a,i)=>a+(w.b[i]-a)*e);if(k===1){G.tw=null;w.done?.()}}
   else if(!G.focus&&!calm&&!ptr.size)G.z+=dt*.025;
   ctx.clearRect(0,0,vw,vh);
   const list=G.items.map(it=>[it,...rel(it)]).sort((a,b)=>b[3]-a[3]);G.hit=[];let top;
   const paint=([it,dx,dy,dz],alpha)=>{const s=f/dz,w=it.w*s,h=it.h*s,x=vw/2+dx*s-w/2,y=vh/2+dy*s-h/2;if(alpha<.02||x>vw||y>vh||x+w<0||y+h<0)return;const p=Math.max(2,w*.02);
    ctx.globalAlpha=alpha;ctx.fillStyle='#fff';ctx.strokeStyle='#2b2450';ctx.lineWidth=Math.max(1,Math.min(3,w/90));ctx.beginPath();ctx.roundRect(x-p,y-p,w+p*2,h+p*2,Math.min(18,w*.05));ctx.fill();ctx.stroke();
    if(it.img.complete&&it.img.naturalWidth)ctx.drawImage(it.img,x,y,w,h);G.hit.push({it,x,y,w,h})};
   for(const r of list){if(r[0]===G.focus){top=r;continue}const dz=r[3];if(dz<90)continue;paint(r,clamp((D0-dz)/(D0*.4))*clamp((dz-90)/220)*(G.focus?.12:1))}
   if(top)paint(top,1);
   G.raf=requestAnimationFrame(G.draw)};
  const ptr=new Map();let moved=0,gap=0;
  cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);if(!ptr.size)moved=0;ptr.set(e.pointerId,[e.clientX,e.clientY]);gap=0};
  cv.onpointermove=e=>{const o=ptr.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
   if(ptr.size>1){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);moved=99;if(gap)move(0,0,(d-gap)*4);gap=d}else if(moved>8)move(-dx*1.8,-dy*1.8,0)};
  cv.onpointerup=e=>{ptr.delete(e.pointerId);gap=0;if(moved>8||ptr.size)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,h=[...G.hit].reverse().find(h=>x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h);
   if(G.focus&&(!h||h.it===G.focus))close();else if(h)open(h.it)};
  cv.onpointercancel=e=>{ptr.delete(e.pointerId);gap=0};
  cv.addEventListener('wheel',e=>{e.preventDefault();move(e.deltaX*1.5,0,-e.deltaY*(e.ctrlKey?8:1.4))},{passive:false});
  cv.onkeydown=e=>{const m={ArrowLeft:[-120,0,0],ArrowRight:[120,0,0],ArrowUp:[0,-120,0],ArrowDown:[0,120,0],'+':[0,0,200],'=':[0,0,200],'-':[0,0,-200]}[e.key];if(m){e.preventDefault();move(...m)}else if(e.key==='Escape')close();else if(e.key==='Enter'){const h=G.hit.at(-1);if(h)open(h.it)}};
  back.onclick=close;addEventListener('resize',()=>{if(G.on){size();if(G.focus)open(G.focus)}});G.size=size;
  G.load=async()=>{note.textContent='Memuat gambar…';
   try{if(typeof load==='function')await Promise.all(D.map((_,i)=>load(i)))}catch{note.textContent='Gambar gagal dimuat. Periksa koneksi, lalu buka menu ini lagi.';G.items=[];return}
   const re=/width="(\d+)" height="(\d+)" alt="([^"]*)" src="([^"]+)"/g,t=document.createElement('textarea');
   G.items=D.flatMap(p=>p.ch.flatMap(c=>[...c.h.matchAll(re)])).map(([,w,h,alt,src],i)=>{t.innerHTML=alt;const img=new Image();img.src=src;const k=260/Math.max(+w,+h);return{img,alt:t.value,w:w*k,h:h*k,px:frac(.5+i*.8191725),py:frac(.5+i*.6710436),pz:frac(.5+i*.5497005)}});
   note.textContent=G.hint=`${G.items.length} gambar. Geser, gulir atau cubit, lalu ketuk satu gambar.`};
 }
 G.on=true;G.el.hidden=false;document.body.classList.add('ingal');G.size();if(!G.items.length)G.load();cancelAnimationFrame(G.raf);G.raf=requestAnimationFrame(G.draw);
}
