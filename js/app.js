
const D=window.TOC,$=s=>document.querySelector(s),m=$('main'),nav=$('nav'),HUE=[215,24,340,42,130,195,280];
nav.innerHTML='<a href="#home"><b>Beranda</b></a>'+D.map((p,i)=>`<details><summary>${p.t}</summary>${p.ch.map((c,j)=>`<a href="#c-${i}-${j}">${j?j+'. ':''}${c.t}</a>`).join('')}</details>`).join('');
const flat=D.flatMap((p,i)=>p.ch.map((c,j)=>[i,j]));
let text;
const jobs=[];
window.PART=(i,a)=>a.forEach((h,j)=>D[i].ch[j].h=h);
const load=i=>jobs[i]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=`data/part-${i+1}.js`;s.onload=ok;s.onerror=()=>{jobs[i]=null;s.remove();no()};document.head.append(s)});
const fail=()=>show('<h2>Materi gagal dimuat. Periksa koneksi, lalu muat ulang halaman.</h2>',232);
const io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add('see');io.unobserve(x.target)}}),{rootMargin:'0px 0px -30px'});
function show(h,hue){document.documentElement.style.setProperty('--h',hue);m.className='';m.innerHTML=h;void m.offsetWidth;m.className='in';scrollTo(0,0);m.querySelectorAll('section').forEach(x=>io.observe(x))}
function route(){nav.classList.remove('open');const[k,i,j]=location.hash.slice(1).split('-');
 nav.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.hash===location.hash));
 if(k!=='c'||!D[i]?.ch[j])return show(`<div class="hero"><h1>Materi Panduan SSW</h1><p lang="ja">しごとの にほんごを、まなぼう</p><p>Materi ujian keterampilan untuk bekerja di Jepang, dengan bahasa yang sederhana.</p></div><div class="grid">${D.map((p,i)=>`<a class="tile" style="--h:${HUE[i]}" href="#c-${i}-0"><b>${p.t}</b>${p.ch.length-1} bab<i>${'共食介建農車宿'[i]}</i></a>`).join('')}</div>`,232);
 if(D[i].ch[j].h===undefined)return load(+i).then(route,fail);
 const n=flat.findIndex(f=>f[0]==i&&f[1]==j),go=(f,l,v)=>f?`<sakuga-button ${v} data-go="#c-${f[0]}-${f[1]}">${l}</sakuga-button>`:'';
 const body=D[i].ch[j].h.split(/(?=<h[123]>)/).filter(x=>x.trim()).map(x=>`<section>${x}</section>`).join('');
 show(`<div class="title"><small>${D[i].t}</small><h1>${D[i].ch[j].t}</h1></div>${body}<div class="pn">${go(flat[n-1],'Sebelumnya','variant="secondary"')}${go(flat[n+1],'Berikutnya','')}</div>`,HUE[i]);
 nav.querySelectorAll('details')[i].open=true}
async function search(v){const raw=v;v=v.trim().toLowerCase();if(v.length<2)return route();
 try{await Promise.all(D.map((_,i)=>load(i)))}catch{return fail()}
 if($('#q').value!==raw)return;
 text??=flat.map(([i,j])=>{const x=D[i].ch[j].h.replace(/<img[^>]*>|<rt>.*?<\/rt>/g,'').replace(/<\/(p|td|li|h\d)>/g,' ').replace(/<[^>]+>/g,'');return[i,j,x,(D[i].ch[j].t+' '+x).toLowerCase()]});
 const r=text.filter(x=>x[3].includes(v)).slice(0,60);
 show(`<h2>${r.length?r.length+' bab ditemukan':'Tidak ada hasil. Coba kata lain.'}</h2>`+r.map(([i,j,x])=>{const a=Math.max(0,x.toLowerCase().indexOf(v)-40);return`<section><h3><a href="#c-${i}-${j}" style="color:inherit">${D[i].ch[j].t}</a></h3><p>${D[i].t}: …${x.slice(a,a+140)}…</p></section>`}).join(''),232)}
let timer;$('#q').oninput=e=>{clearTimeout(timer);timer=setTimeout(()=>search(e.target.value),250)};
onhashchange=()=>{$('#q').value='';route()};
$('#menu').onclick=()=>nav.classList.add('open');$('#scrim').onclick=()=>nav.classList.remove('open');
onkeydown=e=>{if(e.key==='Escape')nav.classList.remove('open')};
$('#fu').addEventListener('change',e=>document.body.classList.toggle('nof',!e.target.checked));
$('#hd').addEventListener('change',e=>document.body.classList.toggle('hide',e.target.checked));
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
onscroll=()=>{const h=document.documentElement.scrollHeight-innerHeight;$('#bar').style.width=(h>0?scrollY/h*100:0)+'%';$('#top').classList.toggle('on',scrollY>500)};
document.addEventListener('click',e=>{const t=e.target,b=t.closest('button,.tile,nav a');
 if(b){const r=b.getBoundingClientRect(),s=document.createElement('span'),z=Math.max(r.width,r.height);s.className='rip';s.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-r.left-z/2}px;top:${e.clientY-r.top-z/2}px`;if(!b.matches('#top'))b.style.position='relative';b.style.overflow='hidden';b.append(s);setTimeout(()=>s.remove(),600)}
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
 else if(!t.closest('button,input,sakuga-toggle,summary')){F.kira(x,y)}});
addEventListener('hashchange',()=>{const[x,y]=mid();F.windRibbon(x,y,{len:Math.min(320,innerWidth*.7),thick:16});F.puff(x,y+60,{n:6})});
document.addEventListener('toggle',e=>{const s=e.target.querySelector?.('summary');if(s&&e.target.open){const r=s.getBoundingClientRect();F.puff(r.right-30+scrollX,r.top+scrollY+20,{n:4,size:9})}},true);
setTimeout(()=>{const h=$('.hero h1');if(h){const p=F.at(h,.7,.2);boom(p.x,p.y+30,'don')}},600);
