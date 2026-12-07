(function(){
const S=window.SITE,$=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=(S.whatsapp||'').replace(/\D/g,'');
const wa=t=>num?`https://wa.me/${num}?text=${encodeURIComponent(t)}`:`mailto:${S.email}?body=${encodeURIComponent(t)}`;
const main=wa("Hi Eniola, I saw your portfolio and I have a project.");
const social=[['Fiverr',S.fiverr],['Upwork',S.upwork],['Instagram',S.instagram],['TikTok',S.tiktok]].filter(x=>x[1]);
const W=S.work,needs=['Logo design','Website','Banners','Registration'];
$('#app').innerHTML=`
<header class="hero" style="--bg:url('${esc(S.heroBg)}')">
 <nav class="glass"><a class="logo" href="#top">${esc(S.name)}<span>.</span></a>
  <div class="links"><a href="#about">About</a><a href="#work">Work</a><a href="#services">Services</a><a href="#contact">Contact</a></div>
  <a class="btn" href="${main}" target="_blank" rel="noopener">Hire me</a></nav>
 <div class="wrap" id="top"><div class="slide"><h1 id="sh"></h1><p id="sp"></p><a class="btn" href="#start">Get started</a></div>
  <div class="ctrl"><button class="glass pill" id="pp" aria-label="Pause slides" style="width:36px;height:32px">❚❚</button>
  <div class="glass pill"><button id="prev" aria-label="Previous">‹</button>${S.slides.map((_,i)=>`<button class="dot" data-i="${i}" aria-label="Slide ${i+1}"></button>`).join('')}<button id="next" aria-label="Next">›</button></div></div></div>
</header>
<div class="wrap"><div class="ask glass" id="start"><h2>What do you need?</h2>
 <div class="tabs" role="tablist">${needs.map((n,i)=>`<button class="tab" role="tab" aria-selected="${!i}">${n}</button>`).join('')}</div>
 <div class="panel"><div class="fields"><label>Your name<input id="nm" placeholder="e.g. Jason"></label><label>Project details<input id="dt" placeholder="What it's for, deadline, any examples you like"></label></div>
 <p class="hint">I reply within 24 hours with a price and timeline. Revisions until you're happy.</p>
 <button class="btn dark" id="send">Send request</button></div></div></div>
<section id="about"><div class="wrap split"><div class="art"><img src="${esc(S.photo2)}" alt="${esc(S.name)} at his desk"></div>
 <div><h2>${esc(S.aboutTitle)}</h2>${S.about.map(t=>`<p class="lead" style="margin-bottom:12px">${esc(t)}</p>`).join('')}
 <div class="stats">${S.stats.map(s=>`<div><b>${esc(s.value)}</b><small>${esc(s.label)}</small></div>`).join('')}</div>
 <a class="more" href="#work">See my work ›</a></div></div></section>
<section class="band" id="work"><div class="wrap"><h2>${esc(S.workTitle)}</h2><p class="lead">Logos, websites and registrations for clients in the US, the UK and beyond. Tap a project for the full story.</p>
 <div class="car"><button class="big" id="big" aria-label="Open project"></button><div class="thumbs" id="thumbs"></div></div>
 <div class="cap"><div><h3 id="ct"></h3><p id="cl"></p></div><div class="arrows"><button id="wp" aria-label="Previous project">‹</button><button id="wn" aria-label="Next project">›</button></div></div></div></section>
<section id="services"><div class="wrap"><h2>${esc(S.servicesTitle)}</h2><p class="lead">Pick one, or mix a few together. Everything is done start to finish, with files and access handed over.</p>
 <div class="cards">${S.services.map(s=>`<div class="card"><div class="ic">${esc(s.name[0])}</div><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></div>`).join('')}</div>
 <div class="reviews">${W.filter(w=>w.review).map(w=>`<div class="quote"><span class="stars">★★★★★</span> ${esc(w.rating)}/5<p>“${esc(w.review)}”</p><small>${esc(w.client)}, ${esc(w.reviewDate)}</small></div>`).join('')}</div></div></section>
<footer id="contact"><div class="wrap"><div><a class="logo" href="#top">${esc(S.name)}<span>.</span></a><p>${esc(S.ctaText)}</p><p style="margin-top:12px"><a href="mailto:${esc(S.email)}" style="color:var(--a)">${esc(S.email)}</a></p></div>
 <div><h4>Portfolio</h4><a href="#about">About</a><a href="#work">Work</a><a href="#services">Services</a><a href="${main}" target="_blank" rel="noopener">WhatsApp me</a></div>
 <div><h4>Connect</h4>${social.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join('')}</div></div>
 <div class="wrap" style="display:block;margin-top:30px;color:#777">© ${new Date().getFullYear()} ${esc(S.name)} ${esc(S.surname)}</div></footer>
<dialog id="dlg"></dialog>`;

let si=0,play=true,tm;
const dots=[...document.querySelectorAll('.dot')];
function show(i){si=(i+S.slides.length)%S.slides.length;const s=S.slides[si];$('#sh').innerHTML=`${esc(s.a)} <b>${esc(s.b)}</b>`;$('#sp').textContent=s.text;dots.forEach((d,j)=>d.setAttribute('aria-current',j===si));}
function auto(){clearInterval(tm);if(play&&!matchMedia('(prefers-reduced-motion:reduce)').matches)tm=setInterval(()=>show(si+1),5000);}
dots.forEach(d=>d.onclick=()=>{show(+d.dataset.i);auto()});$('#prev').onclick=()=>{show(si-1);auto()};$('#next').onclick=()=>{show(si+1);auto()};
$('#pp').onclick=()=>{play=!play;$('#pp').textContent=play?'❚❚':'▶';$('#pp').setAttribute('aria-label',play?'Pause slides':'Play slides');auto()};
show(0);auto();

let need=needs[0];
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{need=t.textContent;document.querySelectorAll('.tab').forEach(x=>x.setAttribute('aria-selected',x===t))});
$('#send').onclick=()=>window.open(wa(`Hi Eniola, I'm ${$('#nm').value||'interested'}. I need help with: ${need}. ${$('#dt').value}`),'_blank');

let wi=0;
const bg=w=>`background:${esc(w.bg||'#fff')} url('${esc(w.cover)}') center/${w.fit==='contain'?'contain':'cover'} no-repeat`;
function work(i){wi=(i+W.length)%W.length;const w=W[wi];$('#big').style.cssText=bg(w);$('#big').setAttribute('aria-label','Open '+w.title);$('#ct').textContent=w.title;$('#cl').textContent=w.tag+': '+w.line;
 $('#thumbs').innerHTML=[1,2,3].map(k=>{const t=W[(wi+k)%W.length];return `<button class="th" data-i="${(wi+k)%W.length}" aria-label="${esc(t.title)}" style="${bg(t)};background-size:cover"></button>`}).join('');
 document.querySelectorAll('.th').forEach(b=>b.onclick=()=>work(+b.dataset.i));}
$('#wp').onclick=()=>work(wi-1);$('#wn').onclick=()=>work(wi+1);$('#big').onclick=()=>open(W[wi]);work(0);

const dlg=$('#dlg');
function open(w){dlg.innerHTML=`<div class="d-top"><button class="close" aria-label="Close">×</button><div class="tag">${esc(w.tag)}</div><h2>${esc(w.title)}</h2><p>${esc(w.line)}</p></div>
 <div class="d-body">${w.compact?'':`<img src="${esc(w.cover)}" alt="${esc(w.title)}">`}<p><b>Client:</b> ${esc(w.client)}<br><b>Industry:</b> ${esc(w.industry)}</p>
 <h4>The brief</h4><p>${esc(w.overview)}</p><h4>What I did</h4><ul>${w.did.map(d=>`<li>${esc(d)}</li>`).join('')}</ul>
 <h4>Tools</h4><p>${esc(w.tools)}</p><h4>Outcome</h4><p>${esc(w.outcome)}</p>
 ${w.gallery?`<h4>${esc(w.galleryLabel||'More')}</h4><div class="gal">${w.gallery.map(g=>`<img src="${esc(g)}" alt="" loading="lazy">`).join('')}</div>`:''}
 ${w.review?`<h4>Client review</h4><p>★★★★★ ${esc(w.rating)}/5: “${esc(w.review)}”</p>`:''}
 ${w.link?`<p style="margin-top:18px"><a class="btn" href="${esc(w.link.url)}" target="_blank" rel="noopener">${esc(w.link.label)}</a></p>`:''}</div>`;
 dlg.querySelector('.close').onclick=()=>dlg.close();dlg.showModal();}
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
})();
