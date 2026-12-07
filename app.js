(function(){
  const S = window.SITE;
  const esc = s => String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const wa = S.whatsapp ? `https://wa.me/${S.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent("Hi Eniola, I saw your portfolio and I have a project.")}` : '';
  const mail = S.email ? `mailto:${S.email}` : '';
  const main = wa || mail || '#contact';
  const social = [['Fiverr',S.fiverr],['Upwork',S.upwork],['Instagram',S.instagram],['TikTok',S.tiktok]].filter(x=>x[1]);
  const stars = r => '★★★★★';
  const p = [];
  const tags = [...new Set(S.work.map(w=>w.tag))];
  p.push(`<nav><div class="wrap"><a class="logo" href="#top">${esc(S.name)}<span>.</span></a>
    <div class="links"><a href="#about">About</a><a href="#work">Work</a><a href="#services">Services</a><a href="#contact">Contact</a></div>
    <a class="btn solid" href="${main}">Hire me</a></div></nav>`);
  p.push(`<header class="hero" id="top"><div class="wrap">
    <div class="copy"><div class="chips">${S.tags.map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div>
      <h1>${esc(S.name)}<b>${esc(S.surname)}</b></h1>
      <p>${esc(S.intro)}</p>
      <a class="btn acid" href="${main}">Work with me</a></div>
    <div class="cut"><img src="${esc(S.photo)}" alt="Portrait of ${esc(S.name)} ${esc(S.surname)}"></div>
  </div></header>`);
  p.push(`<div class="jump"><div class="wrap"><h2>What are you looking for?</h2><div class="row">
    <a class="btn solid" href="#work">See my work</a><a class="btn" href="#services">Explore services</a><a class="btn" href="#contact">Get in touch</a></div></div></div>`);
  const st = S.stats.filter(s=>s.value);
  p.push(`<section id="about"><div class="wrap">
    ${st.length?`<div class="stats" style="margin-bottom:72px">${st.map(s=>`<div class="stat"><b>${esc(s.value)}</b><small>${esc(s.label)}</small></div>`).join('')}</div>`:''}
    <div class="about"><div class="pic"><img src="${esc(S.photo2||S.photo)}" alt="${esc(S.name)} at his desk" loading="lazy"></div>
    <div><h2>${esc(S.aboutTitle)}</h2>${S.about.map(t=>`<p>${esc(t)}</p>`).join('')}
    <div class="tools">${S.tools.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div></div></div></section>`);
  if(S.featureImage) p.push(`<section class="feature"><div class="wrap"><h2>See it in action</h2><p class="lead">A recent build, start to finish. Open any project below for the full write-up.</p>
    <figure><img src="${esc(S.featureImage)}" alt="${esc(S.featureCaption)}" loading="lazy"><figcaption>${esc(S.featureCaption)}</figcaption></figure></div></section>`);
  p.push(`<section id="work"><div class="wrap"><h2>${esc(S.workTitle)}</h2><p class="lead">Search or filter by the kind of work you need.</p>
    <div class="tools-bar"><input id="q" type="search" placeholder="Search projects" aria-label="Search projects">
    <button class="filter" aria-pressed="true" data-t="">All</button>${tags.map(t=>`<button class="filter" aria-pressed="false" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
    <div class="count" id="count"></div>
    <div class="grid">${S.work.map(w=>`<button class="card" data-id="${esc(w.id)}" data-tag="${esc(w.tag)}" data-s="${esc((w.title+' '+w.line+' '+w.industry).toLowerCase())}" aria-label="Open ${esc(w.title)} project">
      <div class="thumb" style="background:${esc(w.bg||'#fff')} url('${esc(w.cover)}') ${w.fit==='top'?'top center':'center'}/${w.fit==='contain'?'contain':'cover'} no-repeat"><i>${esc(w.tag)}</i></div>
      <div class="body"><h3>${esc(w.title)}</h3><p>${esc(w.line)}</p></div></button>`).join('')}</div></div></section>`);
  const rv = S.work.filter(w=>w.review);
  if(rv.length) p.push(`<section style="padding-top:0"><div class="wrap"><h2>${esc(S.reviewsTitle)}</h2><p class="lead">${esc(S.reviewsLabel)}</p>
    <div class="reviews">${rv.map(w=>`<div class="quote"><div class="stars">${stars()} ${esc(w.rating)}/5</div><p>“${esc(w.review)}”</p><small>${esc(w.client)}, ${esc(w.reviewDate)}</small></div>`).join('')}</div></div></section>`);
  if(S.banners.length) p.push(`<section style="padding-top:0"><div class="wrap"><h2>${esc(S.bannersTitle)}</h2><p class="lead">${esc(S.bannersLabel)}</p>
    <div class="banners">${S.banners.map(b=>`<img src="${esc(b)}" alt="Banner design" loading="lazy">`).join('')}</div></div></section>`);
  p.push(`<section id="services" style="background:var(--g)"><div class="wrap"><h2>${esc(S.servicesTitle)}</h2><p class="lead">Pick what you need, or mix a few together.</p>
    <div class="services">${S.services.map(s=>`<div class="svc"><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></div>`).join('')}</div></div></section>`);
  p.push(`<section class="contact" id="contact"><div class="wrap"><h2>${esc(S.ctaTitle)}</h2><p class="lead">${esc(S.ctaText)}</p>
    <div class="cgrid">
      ${wa?`<div class="ccard"><h3>WhatsApp me</h3><p>Fastest way to reach me. I reply within 24 hours.</p><a class="btn acid" href="${wa}" target="_blank" rel="noopener">Start a chat</a></div>`:''}
      ${S.email?`<div class="ccard"><h3>Email me</h3><p>Tell me what you need, your deadline and any examples you like.</p><a class="big" href="mailto:${esc(S.email)}">${esc(S.email)}</a></div>`:''}
      ${S.photo3?`<div class="ccard pic"><img src="${esc(S.photo3)}" alt="${esc(S.name)} ${esc(S.surname)}" loading="lazy"></div>`:''}
    </div>
    <div class="soc">${social.map(([n,u])=>`<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join('')}</div></div></section>
    <footer><div class="wrap"><span>© ${new Date().getFullYear()} ${esc(S.name)} ${esc(S.surname)}</span><span>${esc(S.handles||'')}</span></div></footer>
    <dialog id="dlg"></dialog>`);

  document.getElementById('app').innerHTML = p.join('');

  const dlg = document.getElementById('dlg');
  function open(id){
    const w = S.work.find(x=>x.id===id); if(!w) return;
    dlg.innerHTML = `<div class="d-top" style="position:relative"><button class="close" aria-label="Close">×</button>
      <div class="tag">${esc(w.tag)}</div><h2>${esc(w.title)}</h2><p>${esc(w.line)}</p></div>
      <div class="d-body">
        ${w.compact?'':`<img class="${w.compact?'compact':''}" src="${esc(w.cover)}" alt="${esc(w.title)}" style="${w.fit==='contain'?'object-fit:contain;background:'+esc(w.bg||'#fff'):''}">`}
        <div class="meta"><div><span>Client</span>${esc(w.client)}</div><div><span>Industry</span>${esc(w.industry)}</div></div>
        <h4>Services</h4><p>${esc(w.services)}</p>
        <h4>The brief</h4><p>${esc(w.overview)}</p>
        <h4>What I did</h4><ul>${w.did.map(d=>`<li>${esc(d)}</li>`).join('')}</ul>
        <h4>Tools</h4><p>${esc(w.tools)}</p>
        <h4>Outcome</h4><p>${esc(w.outcome)}</p>
        ${w.gallery?`${w.galleryLabel?'<h4>'+esc(w.galleryLabel)+'</h4>':''}<div class="gal">${w.gallery.map(g=>`<img src="${esc(g)}" alt="" loading="lazy">`).join('')}</div>`:''}
        ${w.rating?`<h4>Client rating</h4><div class="rate"><b>${esc(w.rating)}/5</b><span class="stars">${stars()}</span><small>${esc(w.breakdown)} · ${esc(w.reviewDate)}</small>${w.review?`<p>“${esc(w.review)}”</p>`:''}</div>`:''}
        ${w.link?`<a class="btn" href="${esc(w.link.url)}" target="_blank" rel="noopener">${esc(w.link.label)} ↗</a>`:''}
      </div>`;
    dlg.querySelector('.close').onclick = ()=>dlg.close();
    dlg.showModal(); dlg.querySelector('.d-body').scrollTop = 0;
  }
  document.querySelectorAll('.card').forEach(c=>c.addEventListener('click',()=>open(c.dataset.id)));
  let tag='';const q=document.getElementById('q'),cards=[...document.querySelectorAll('.card')];
  function apply(){const s=q.value.toLowerCase().trim();let n=0;cards.forEach(c=>{const ok=(!tag||c.dataset.tag===tag)&&(!s||c.dataset.s.includes(s));c.hidden=!ok;if(ok)n++});document.getElementById('count').textContent=n+(n===1?' project':' projects');}
  q.addEventListener('input',apply);
  document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{tag=b.dataset.t;document.querySelectorAll('.filter').forEach(x=>x.setAttribute('aria-pressed',x===b));apply()});
  apply();
  dlg.addEventListener('click',e=>{ if(e.target===dlg) dlg.close(); });
})();
