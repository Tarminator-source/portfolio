(function(){
  const S = window.SITE;
  const esc = s => String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const wa = S.whatsapp ? `https://wa.me/${S.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent("Hi Eniola, I saw your portfolio and I have a project.")}` : '';
  const mail = S.email ? `mailto:${S.email}` : '';
  const main = wa || mail || '#contact';
  const social = [['Fiverr',S.fiverr],['Upwork',S.upwork],['Instagram',S.instagram],['TikTok',S.tiktok]].filter(x=>x[1]);
  const stars = r => '★★★★★';
  const p = [];

  p.push(`<header class="hero"><div class="wrap">
    <div>
      <div class="eyebrow">${esc(S.eyebrow)}</div>
      <h1>${esc(S.name)}<em>${esc(S.surname)}</em></h1>
      <div class="chips">${S.tags.map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div>
      <p class="intro">${esc(S.intro)}</p>
      <div class="btns"><a class="btn solid" href="${main}">Work with me</a><a class="btn" href="#work">See my work</a></div>
    </div>
    <div class="arch"><img src="${esc(S.photo)}" alt="Portrait of ${esc(S.name)} ${esc(S.surname)}"></div>
  </div></header>`);

  const st = S.stats.filter(s=>s.value);
  if(st.length) p.push(`<div class="wrap"><div class="stats">${st.map(s=>`<div class="stat"><b>${esc(s.value)}</b><small>${esc(s.label)}</small></div>`).join('')}</div></div>`);

  p.push(`<section><div class="wrap about">
    <div><div class="eyebrow">${esc(S.aboutLabel)}</div><h2>${esc(S.aboutTitle)}</h2>${S.about.map(t=>`<p>${esc(t)}</p>`).join('')}</div>
    <div class="side"><h3>At a glance</h3><div class="facts">${S.facts.map(f=>`<div class="fact"><span>${esc(f[0])}</span><b>${esc(f[1])}</b></div>`).join('')}</div>
    <h3>What I work in</h3><div class="tools">${S.tools.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div>
  </div></section>`);

  if(S.featureImage) p.push(`<div class="wrap feature"><figure><img src="${esc(S.featureImage)}" alt="${esc(S.featureCaption)}" loading="lazy"><figcaption>${esc(S.featureCaption)}</figcaption></figure></div>`);

  p.push(`<section id="work"><div class="wrap"><div class="eyebrow">${esc(S.workLabel)}</div><h2 class="title">${esc(S.workTitle)}</h2>
    <div class="grid">${S.work.map(w=>`<button class="card" data-id="${esc(w.id)}" aria-label="Open ${esc(w.title)} project">
      <div class="thumb" style="background-image:url('${esc(w.cover)}');background-position:${w.fit==='top'?'top center':'center'};background-size:${w.fit==='contain'?'contain':'cover'};background-repeat:no-repeat;background-color:${esc(w.bg||'#fff')}"><i>${esc(w.tag)}</i></div>
      <div class="body"><h3>${esc(w.title)}</h3><p>${esc(w.line)}</p><span class="more">View project →</span></div></button>`).join('')}</div></div></section>`);

  const rv = S.work.filter(w=>w.review);
  if(rv.length) p.push(`<section><div class="wrap"><div class="eyebrow">${esc(S.reviewsLabel)}</div><h2 class="title">${esc(S.reviewsTitle)}</h2>
    <div class="reviews">${rv.map(w=>`<div class="quote"><div class="stars">${stars()} ${esc(w.rating)}/5</div><p>“${esc(w.review)}”</p><small>${esc(w.client)} · ${esc(w.reviewDate)}</small></div>`).join('')}</div></div></section>`);

  if(S.banners.length) p.push(`<section><div class="wrap"><div class="eyebrow">${esc(S.bannersLabel)}</div><h2 class="title">${esc(S.bannersTitle)}</h2>
    <div class="banners">${S.banners.map(b=>`<img src="${esc(b)}" alt="Banner design" loading="lazy">`).join('')}</div></div></section>`);

  p.push(`<section><div class="wrap"><div class="eyebrow">Services</div><h2 class="title">${esc(S.servicesTitle)}</h2>
    <div class="services">${S.services.map(s=>`<div class="svc"><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></div>`).join('')}</div></div></section>`);

  p.push(`<div class="cta" id="contact"><div class="wrap"><div class="eyebrow">Let's create</div><h2>${esc(S.ctaTitle)}</h2><p>${esc(S.ctaText)}</p>
    <div class="btns">${wa?`<a class="btn solid" href="${wa}" target="_blank" rel="noopener">WhatsApp me</a>`:''}${social.map(([n,u])=>`<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join('')}</div>
    ${S.email?`<a class="mail" href="mailto:${esc(S.email)}">${esc(S.email)}</a>`:''}<div class="handles">${esc(S.handles||'')}</div></div></div>
    <footer>© ${new Date().getFullYear()} ${esc(S.name)} ${esc(S.surname)}</footer>
    <dialog id="dlg"></dialog>`);

  document.getElementById('app').innerHTML = p.join('');

  const dlg = document.getElementById('dlg');
  function open(id){
    const w = S.work.find(x=>x.id===id); if(!w) return;
    dlg.innerHTML = `<div class="d-top" style="position:relative"><button class="close" aria-label="Close">×</button>
      <div class="eyebrow">${esc(w.tag)}</div><h2>${esc(w.title)}</h2><p>${esc(w.line)}</p></div>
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
  dlg.addEventListener('click',e=>{ if(e.target===dlg) dlg.close(); });
})();
