/* FlorataBio KB v1.0 — общий скрипт. Работает с диска (file://) и на GitHub Pages: данные подключаются тегами <script>.
   data-fact="id" — значение берётся из data/facts.js (единый реестр); data-nav="P20" — ссылка из data/nav.js;
   data-layer = pitch|fact|risk; data-access = PUBLIC|NDA|INTERNAL. */
(function(){
const F=window.FBKB_FACTS||{},N=window.FBKB_NAV||[],b=document.body,me=b.dataset.page,root=b.dataset.root||'';
document.querySelectorAll('[data-fact]').forEach(e=>{const f=F[e.dataset.fact];if(!f){e.style.background='#fdd';e.title='нет в реестре: '+e.dataset.fact;return;}
 e.textContent=f.value;e.title=f.label+' · класс '+f.cls+' · '+(f.src||'');if(f.cls==='F*')e.classList.add('cls-Fs');});
const top=document.querySelector('.top');
if(top){top.innerHTML='';const br=document.createElement('a');br.className='brand';br.href=root+'index.html';br.innerHTML='<img src="'+root+'assets/img/logo_global_h_white.png" alt="FlorataBio GLOBAL">';top.appendChild(br);
 N.forEach(n=>{let a;if(n.href){a=document.createElement('a');a.className='l'+(n.id===me?' on':'');a.href=root+n.href;a.title=n.id+' · '+n.status;}
 else{a=document.createElement('span');a.className='plan';a.title='в плане';}a.textContent=n.title;top.appendChild(a);});}
document.querySelectorAll('[data-nav]').forEach(e=>{const n=N.find(x=>x.id===e.dataset.nav);if(n&&n.href)e.href=root+n.href;else{e.removeAttribute('href');e.style.opacity=.55;}});
const bar=document.querySelector('.bar'),rank={PUBLIC:0,NDA:1,INTERNAL:2};
let st={};try{st=JSON.parse(localStorage.getItem('fbkb')||'{}')}catch(e){};let L=st.L||'all',A=st.A||'INTERNAL';
function apply(){document.querySelectorAll('[data-layer],[data-access]').forEach(e=>{const l=e.dataset.layer,a=e.dataset.access||'PUBLIC';
 e.classList.toggle('hide',(L!=='all'&&l&&l!==L)||rank[a]>rank[A]);});
 if(bar)bar.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.v===L||x.dataset.v===A));
 try{localStorage.setItem('fbkb',JSON.stringify({L,A}))}catch(e){}}
if(bar){[['all','Все слои'],['pitch','Витрина'],['fact','Факты'],['risk','Риски'],['|'],['INTERNAL','Внутренняя'],['NDA','После NDA'],['PUBLIC','Публичная']].forEach(([v,t])=>{
 if(v==='|'){const i=document.createElement('i');i.textContent='редакция:';bar.appendChild(i);return;}
 const x=document.createElement('button');x.dataset.v=v;x.textContent=t;x.onclick=()=>{if(v in rank)A=v;else L=v;apply();};bar.appendChild(x);});}
apply();
const ft=document.getElementById('facts-table');
if(ft){let r='<tr><th>ID</th><th>Показатель</th><th>Значение</th><th>Класс</th><th>Источник</th></tr>';
 Object.keys(F).sort().forEach(k=>{const f=F[k];r+='<tr><td><code>'+k+'</code></td><td>'+f.label+'</td><td>'+f.value+'</td><td>'+f.cls+'</td><td>'+(f.src||'')+'</td></tr>'});
 ft.innerHTML=r;const c=document.getElementById('facts-count');if(c)c.textContent=Object.keys(F).length;}
})();
