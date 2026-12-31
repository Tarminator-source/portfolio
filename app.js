(function(){
  'use strict';
  const S = window.SITE || {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const waNumber = String(S.whatsapp || '').replace(/\D/g,'');
  const wa = waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent('Hi Eniola, I saw your portfolio and I would like to discuss a project.')}` : '';
  const mail = S.email ? `mailto:${S.email}` : '';
  const social = [
    ['LinkedIn', S.linkedin], ['Instagram', S.instagram], ['TikTok', S.tiktok]
  ].filter(x => x[1]);

  const categoryFor = w => {
    const t = String(w.tag || '').toLowerCase();
    if (t.includes('capability') || t.includes('registration')) return 'Business support';
    if (t.includes('web')) return 'Websites';
    return 'Branding';
  };
  const categories = ['All work','Business support','Websites','Branding'];
  const counts = Object.fromEntries(categories.map(c => [c, c === 'All work' ? S.work.length : S.work.filter(w => categoryFor(w) === c).length]));
  const reviews = S.work.filter(w => w.review);
  const marqueeItems = ['Iron & Lace','Bermuda5K','Jozel Hair','MC Marketing','Emmanuel & Associates','Sussex Diving Ltd','Shellee Fisher','Pro Tip Podcast','PRIMAL','SAM.gov & LLC Registrations'];
  const process = [
    ['Discover','We clarify your goal, deadline, current documents and what success looks like.'],
    ['Check','I review requirements, eligibility, missing information and the safest next steps.'],
    ['Prepare','I organise the documents, design, website or application materials with clear checklists.'],
    ['Review','You review the draft or setup, and we refine details before anything is submitted or launched.'],
    ['Deliver','You receive organised files, links and next-step guidance so you can keep moving with confidence.']
  ];
  const assurances = [
    ['Clear communication','You will know what I am working on, what I need from you and when it will be ready.'],
    ['Organised delivery','Files, links and documents are structured so they are easy to find and reuse.'],
    ['Support, not guesswork','Regulated matters are handled as administrative/documentation support, with licensed professionals flagged where needed.'],
    ['Built for small businesses','Practical help for founders and lean teams who need professional setup without hiring full-time.']
  ];

  const pricing = [
    {name:'Business website', price:'$500', note:'A clean business or corporate site, or a small shop with up to 5 pages.', items:['Up to 5 pages','Looks great on phones, tablets and laptops','Contact and enquiry setup','Basic SEO and launch support'], cta:'Start your business website', service:'Business Websites'},
    {name:'Online store', price:'$1,500', note:'A fully custom online store with payments and delivery set up, so customers can buy any time of day.', items:['Custom store design','Looks great on phones, tablets and laptops','Product setup and store structure','Payments and delivery set up','Training and launch support'], cta:'Start your online store', service:'Online Stores', featured:true},
    {name:'Custom', price:'$2,000', note:'Everything in an online store, plus custom features, animation and integrations your business needs.', items:['Everything in Online store','Custom features and animation','Integrations and advanced sections','Priority launch support'], cta:'Start a custom project', service:'Product Consultation'}
  ];
  const websiteCare = {name:'Website care', price:'$100', period:'/month', note:'I keep your site updated and running every month: products, prices, content, backups and checks.', cta:'Ask about website care', service:'Website Care'};
  const servicePanels = [
    ['Online Stores & Business Websites','Stores and websites designed to sell, explain your offer clearly and work beautifully on every screen.'],
    ['UI/UX, Product Consultation & Website Care','Interface design, practical product advice and monthly care that keeps your site current after launch.'],
    ['Admin & VA / Business Support','Email, documents, research, checklists, follow-ups and coordination that keep a small business organised.'],
    ['Formation, SAM.gov, Tender & Branding','LLC/EIN/DBA assistance, SAM.gov and capability statements, tender/grant support, logos and brand identity.']
  ];

  const navLinks = [['Work','#work'],['Services','#services'],['Pricing','#pricing'],['Process','#process'],['About','#about']];
  const p = [];

  p.push(`
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header" id="top">
    <a class="brand" href="#top" aria-label="ENIOLA home"><img src="assets/logo.svg" alt="Eniola logo"></a>
    <nav class="nav-pill" aria-label="Primary">
      ${navLinks.map(([label,href]) => `<a href="${href}">${label}</a>`).join('')}
    </nav>
    <div class="header-actions">
      <a class="btn btn-accent btn-small" href="#contact">Hire me</a>
      <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>
    </div>
    <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile" hidden>
      ${[...navLinks,['Contact','#contact']].map(([label,href]) => `<a href="${href}">${label}</a>`).join('')}
    </nav>
  </header>

  <main id="main">
  <section class="hero" aria-labelledby="hero-title">
    <div class="wrap hero-inner">
      <div class="availability anim anim-1"><span aria-hidden="true"></span> Available for remote projects · Nigeria / worldwide</div>
      <div class="hero-type">
        <h1 id="hero-title" aria-label="ENIOLA"><span>E</span><span>N</span><span>I</span><span>O</span><span>L</span><span>A</span></h1>
      </div>
      <div class="hero-bottom">
        <div class="hero-copy anim anim-3">
          <div class="hero-tags">${S.tags.slice(0,4).map(t=>`<span>${esc(t)}</span>`).join('')}</div>
          <p class="hero-role">Online stores, websites &amp; <strong>business support</strong></p>
          <p class="hero-intro">${esc(S.intro)}</p>
          <div class="btn-row">
            <a class="btn btn-accent" href="#contact">Hire me <span aria-hidden="true">↗</span></a>
            <a class="btn btn-ghost" href="#work">See my work <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <img class="hero-portrait anim anim-4" src="${esc(S.photo)}" alt="Portrait of Eniola">
        <a class="scroll-cue" href="#experience" aria-label="Scroll to experience section">Scroll <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>

  <div class="marquee" aria-label="Core capabilities">
    <div class="marquee-track">
      ${[0,1].map(copy => `<div class="marquee-group" ${copy ? 'aria-hidden="true"' : ''}>${marqueeItems.map(item => `<span>${esc(item)}</span><i aria-hidden="true">✦</i>`).join('')}</div>`).join('')}
    </div>
  </div>

  <section class="section" id="experience">
    <div class="wrap">
      <div class="section-head reveal">
        <div><p class="eyebrow">Experience</p><h2>Support that helps your business look ready — and stay organised.</h2></div>
        <p class="section-note">Remote business support for founders and small teams, backed by design and website skills.</p>
      </div>
      <div class="about-grid">
        <div class="about-copy reveal">
          ${S.about.map((t,i) => `<p class="${i===0?'lead':''}">${esc(t)}</p>`).join('')}
          <div class="capability-tags" aria-label="Capabilities">${S.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
        </div>
        <aside class="profile-card reveal" aria-label="Profile summary">
          <img src="${esc(S.photo)}" alt="Eniola portrait" loading="lazy">
          <div class="facts">
            ${S.facts.map(f => `<div><span>${esc(f[0])}</span><strong>${esc(f[1])}</strong></div>`).join('')}
          </div>
        </aside>
      </div>
      <div class="stats reveal" aria-label="Stated experience statistics">
        ${S.stats.map(s => `<div class="stat"><strong data-count="${esc(s.value)}">${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join('')}
      </div>
      <div class="tools reveal"><span>Tools & platforms</span><div>${S.tools.map(t => `<i>${esc(t)}</i>`).join('')}</div></div>
    </div>
  </section>

  <section class="section work-section" id="work">
    <div class="wrap">
      <div class="section-head reveal">
        <div><p class="eyebrow">${esc(S.workLabel)}</p><h2>${esc(S.workTitle)} — and the support behind them.</h2></div>
        <p class="section-note" id="work-count" aria-live="polite">Showing ${S.work.length} projects</p>
      </div>
      <div class="rail-controls reveal">
        <div class="filters" role="group" aria-label="Filter projects">
        ${categories.map((c,i) => `<button type="button" class="filter ${i===0?'active':''}" data-filter="${esc(c)}" aria-pressed="${i===0}">${esc(c)} <sup>${counts[c]}</sup></button>`).join('')}
        </div>
        <div class="rail-arrows">
          <button type="button" class="arrow-btn" data-scroll-rail="work-rail" data-dir="-1" aria-label="Previous projects">←</button>
          <button type="button" class="arrow-btn" data-scroll-rail="work-rail" data-dir="1" aria-label="Next projects">→</button>
          <button type="button" class="view-all" id="work-view-all" aria-expanded="false">View all work</button>
        </div>
      </div>
      <div class="work-grid work-rail" id="work-rail" tabindex="0" aria-label="Selected projects">
        ${S.work.map((w,i) => `
        <article class="project-card reveal" data-category="${esc(categoryFor(w))}">
          <button type="button" data-project="${esc(w.id)}" aria-label="Open case study: ${esc(w.title)}">
            <span class="project-media" style="background:${esc(w.bg || '#151515')}">
              <img src="${esc(w.cover)}" alt="${esc(w.title)} project cover" loading="${i<3?'eager':'lazy'}" style="object-fit:${w.fit==='contain'?'contain':'cover'};object-position:${w.fit==='top'?'top center':'center'}">
              <span class="project-chip">${esc(w.tag)}</span>
              <span class="project-open">View case study ↗</span>
            </span>
            <span class="project-meta"><strong>${esc(w.title)}</strong><span>${esc(categoryFor(w))}</span></span>
            <span class="project-line">${esc(w.line)}</span>
          </button>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <section class="section" id="reviews">
    <div class="wrap">
      <div class="section-head reveal">
        <div><p class="eyebrow">${esc(S.reviewsLabel)}</p><h2>${esc(S.reviewsTitle)}.</h2></div>
        <div class="rail-arrows"><button type="button" class="arrow-btn" data-scroll-rail="reviews-rail" data-dir="-1" aria-label="Previous reviews">←</button>
        <button type="button" class="arrow-btn" data-scroll-rail="reviews-rail" data-dir="1" aria-label="Next reviews">→</button></div>
      </div>
      <div class="reviews-grid reviews-rail" id="reviews-rail" tabindex="0" aria-label="Client reviews">
        ${reviews.map(w => `<figure class="review-card reveal">
          <div class="quote-mark" aria-hidden="true">“</div>
          <div class="rating"><span aria-label="Rated ${esc(w.rating)} out of 5">★★★★★</span><strong>${esc(w.rating)}/5</strong></div>
          <blockquote>${esc(w.review)}</blockquote>
          <figcaption><span class="avatar" aria-hidden="true">${esc(String(w.client).trim().charAt(0))}</span><span><strong>${esc(w.client)}</strong><small>${esc(w.reviewDate)}</small></span></figcaption>
        </figure>`).join('')}
      </div>
      ${S.banners && S.banners.length ? `<div class="banner-block reveal">
        <div class="mini-head"><p class="eyebrow">${esc(S.bannersLabel)}</p><h3>${esc(S.bannersTitle)}</h3></div>
        <div class="banners">${S.banners.map((b,i) => `<img src="${esc(b)}" alt="Jozel Hair banner design ${i+1}" loading="lazy">`).join('')}</div>
      </div>` : ''}
    </div>
  </section>

  <section class="section" id="process">
    <div class="wrap process-grid">
      <div class="process-intro reveal">
        <p class="eyebrow">How I work</p>
        <h2>A clear process, from first message to final files.</h2>
        <p>Whether it is a registration, a capability statement, a tender package or a new website, you will always know the next step.</p>
        <a class="btn btn-accent" href="#contact">Discuss your project</a>
      </div>
      <ol class="steps">
        ${process.map(([title,text],i) => `<li class="reveal"><span>0${i+1}</span><div><h3>${title}</h3><p>${text}</p></div></li>`).join('')}
      </ol>
    </div>
    <div class="wrap assurances">
      ${assurances.map(([title,text]) => `<article class="assurance reveal"><span aria-hidden="true">✓</span><h3>${title}</h3><p>${text}</p></article>`).join('')}
    </div>
  </section>

  <section class="section" id="pricing">
    <div class="wrap">
      <div class="section-head reveal">
        <div><p class="eyebrow">Pricing</p><h2>Clear prices.<br>No guessing.</h2></div>
        <p class="section-note">Prices in USD, paid directly to ENIOLA. Final quote confirmed in writing before we start, based on scope and content.</p>
      </div>
      <div class="pricing-grid">
        ${pricing.map(plan => `<article class="price-card reveal ${plan.featured?'featured':''}">
          ${plan.featured?'<span class="price-badge">Most popular</span>':''}
          <h3>${esc(plan.name)}</h3>
          <p class="price"><span>from</span> ${esc(plan.price)}</p>
          <p class="price-note">${esc(plan.note)}</p>
          <ul>${plan.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>
          <a class="btn ${plan.featured?'btn-dark':'btn-accent'} btn-full" href="#contact" data-service="${esc(plan.service)}" data-plan="${esc(plan.name)} — from ${esc(plan.price)}">${esc(plan.cta)} ↗</a>
        </article>`).join('')}
      </div>
      <div class="care-card reveal">
        <div><h3>${esc(websiteCare.name)}</h3><p>${esc(websiteCare.note)}</p>
        <a class="text-link" href="#contact" data-service="${esc(websiteCare.service)}" data-plan="${esc(websiteCare.name)} — from ${esc(websiteCare.price)}${esc(websiteCare.period)}">${esc(websiteCare.cta)} ↗</a></div>
        <p class="care-price"><span>from</span> ${esc(websiteCare.price)} <small>${esc(websiteCare.period)}</small></p>
      </div>
      <p class="direct-note reveal">You work and pay directly with ENIOLA — clear proposal, agreed scope and updates throughout. No marketplace account needed.</p>
      <div class="custom-quote reveal">
        <div><p class="eyebrow">Custom quote</p><h3>Admin / VA, SAM.gov, tender or grant support?</h3>
        <p>These depend on your business, deadline and documents, so I will review the scope first and quote clearly before we start.</p></div>
        <a class="btn btn-dark" href="#contact" data-service="Admin & Virtual Assistant Support" data-plan="Custom business-support quote">Request a custom quote ↗</a>
      </div>
    </div>
  </section>

  <section class="section about-editorial" id="about">
    <div class="wrap about-editorial-grid">
      <p class="eyebrow reveal">About</p>
      <div class="reveal">
        <p class="about-statement">I help small businesses get set up, organised and presented professionally.</p>
        <p class="about-statement muted-statement">Admin support, formation and registration documentation, tender preparation, branding and websites — handled with clear communication from first message to final delivery.</p>
        <div class="about-mini">
          <div><h3>Based in Nigeria</h3><p>Working remotely with clients mainly in the US and UK.</p></div>
          <div><h3>Computer Science graduate</h3><p>B.Sc. Computer Science, Federal University Oye-Ekiti (FUOYE), 2026.</p></div>
        </div>
        ${S.featureImage ? `<figure class="feature reveal"><img src="${esc(S.featureImage)}" alt="${esc(S.featureCaption)}" loading="lazy"><figcaption>${esc(S.featureCaption)}</figcaption></figure>` : ''}
      </div>
    </div>
  </section>

  <section class="section" id="services">
    <div class="wrap">
      <div class="section-head reveal">
        <div><p class="eyebrow">Services</p><h2>${esc(S.servicesTitle)}.</h2></div>
        <p class="section-note">Choose one service or combine setup, documentation, branding and web support.</p>
      </div>
      <div class="services-grid service-panels">
        ${servicePanels.map(([name,text],i) => `<article class="service-card reveal">
          <div><span class="service-icon" aria-hidden="true">✦</span><span class="service-number">0${i+1}</span></div>
          <h3>${esc(name)}</h3><p>${esc(text)}</p>
          <a href="#contact">Enquire about this service <span aria-hidden="true">↗</span></a>
        </article>`).join('')}
      </div>
      <div class="service-list reveal" aria-label="Detailed services">
        ${S.services.map((s,i) => `<a href="#contact" data-service="${esc(s.name)}"><span>0${i+1}</span><strong>${esc(s.name)}</strong><em>${esc(s.text)}</em><i aria-hidden="true">↗</i></a>`).join('')}
      </div>
      <p class="service-note reveal">Administrative and documentation support only for regulated matters. I flag where a licensed attorney, tax professional, medical/regulatory professional or other specialist should review your situation.</p>
    </div>
  </section>

  <section class="section contact-section" id="contact">
    <div class="wrap contact-grid">
      <div class="contact-copy reveal">
        <p class="eyebrow">Contact</p>
        <h2>${esc(S.ctaTitle)}</h2>
        <p>${esc(S.ctaText)}</p>
        <div class="direct-links">
          ${wa ? `<a href="${wa}" target="_blank" rel="noopener"><span>WhatsApp</span><strong>Message Eniola</strong><i aria-hidden="true">↗</i></a>` : ''}
          ${mail ? `<a href="${mail}"><span>Email</span><strong>Email ENIOLA</strong><i aria-hidden="true">↗</i></a>` : ''}
          ${social.map(([name,url]) => `<a href="${esc(url)}" target="_blank" rel="noopener"><span>${name}</span><strong>Open profile</strong><i aria-hidden="true">↗</i></a>`).join('')}
        </div>
        <p class="handles">${esc(S.handles || '')}</p>
      </div>
      <form class="contact-form reveal" id="contact-form">
        <h3>Send an enquiry</h3>
        <p>This opens your email app with the message ready to send. No account or backend needed.</p>
        <div class="form-row">
          <label>Your name<input name="name" autocomplete="name" required placeholder="Your name"></label>
          <label>Your email<input name="email" type="email" autocomplete="email" required placeholder="you@company.com"></label>
        </div>
        <label>Service needed
          <select name="service" id="service-select">
            ${S.services.map(s => `<option>${esc(s.name)}</option>`).join('')}
            <option>Something else</option>
          </select>
        </label>
        <label>Project details<textarea name="message" rows="6" required placeholder="Tell me what you are setting up, organising or preparing, plus your deadline."></textarea></label>
        <button class="btn btn-accent btn-full" type="submit">Compose email <span aria-hidden="true">↗</span></button>
        <button class="btn btn-ghost btn-full" type="button" id="whatsapp-compose">Send via WhatsApp instead</button>
        <p class="form-status" id="form-status" aria-live="polite"></p>
      </form>
    </div>
  </section>
  </main>

  <footer class="footer">
    <div class="wrap">
      <div class="footer-top">
        <div><img src="assets/logo.svg" alt="Eniola logo"><p class="footer-statement">Good support is invisible.<br>Well-run businesses are not. Let’s build yours.</p><p>Administrative Assistant & Virtual Assistant<br>Business Support Specialist</p></div>
        <nav aria-label="Footer"><h3>Explore</h3>${[...navLinks,['Contact','#contact']].map(([l,h]) => `<a href="${h}">${l}</a>`).join('')}</nav>
        <nav aria-label="Social profiles"><h3>Connect</h3>${social.map(([n,u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${n} ↗</a>`).join('')}</nav>
      </div>
      <div class="giant-wordmark" aria-hidden="true">ENIOLA</div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} ENIOLA. All rights reserved.</span><a href="#top">Back to top ↑</a></div>
    </div>
  </footer>
  <dialog class="project-dialog" id="project-dialog" aria-labelledby="dialog-title"></dialog>`);

  document.getElementById('app').innerHTML = p.join('');

  // Mobile menu
  const menuBtn = document.querySelector('.menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  menuBtn.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!open));
    menuBtn.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    mobileMenu.hidden = open;
  });
  mobileMenu.addEventListener('click', e => {
    if (e.target.closest('a')) { mobileMenu.hidden = true; menuBtn.setAttribute('aria-expanded','false'); }
  });

  // Filters
  const cards = [...document.querySelectorAll('.project-card')];
  const countEl = document.getElementById('work-count');
  document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
    const filter = btn.dataset.filter;
    let shown = 0;
    cards.forEach(card => {
      const show = filter === 'All work' || card.dataset.category === filter;
      card.hidden = !show;
      if (show) shown++;
    });
    countEl.textContent = `Showing ${shown} ${shown === 1 ? 'project' : 'projects'}${filter === 'All work' ? '' : ' in ' + filter}`;
  }));

  // Case-study modal
  const dlg = document.getElementById('project-dialog');
  let lastFocus = null;
  function openProject(id, trigger) {
    const w = S.work.find(x => x.id === id);
    if (!w) return;
    lastFocus = trigger || document.activeElement;
    dlg.innerHTML = `
      <div class="dialog-bar"><span>${esc(w.title)}</span><button type="button" class="dialog-close" aria-label="Close case study">×</button></div>
      <div class="dialog-body">
        <p class="eyebrow">${esc(w.tag)} · ${esc(categoryFor(w))}</p>
        <h2 id="dialog-title">${esc(w.title)}</h2>
        <p class="dialog-line">${esc(w.line)}</p>
        ${w.link ? `<a class="btn btn-accent" href="${esc(w.link.url)}" target="_blank" rel="noopener">${esc(w.link.label)} ↗</a>` : ''}
        <img class="dialog-cover" src="${esc(w.cover)}" alt="${esc(w.title)} project image" style="object-fit:${w.fit==='contain'?'contain':'cover'};background:${esc(w.bg || '#151515')}">
        <div class="dialog-meta">
          <div><span>Client</span><strong>${esc(w.client)}</strong></div>
          <div><span>Industry</span><strong>${esc(w.industry)}</strong></div>
          <div><span>Services</span><strong>${esc(w.services)}</strong></div>
          <div><span>Tools</span><strong>${esc(w.tools)}</strong></div>
        </div>
        <h3>The brief</h3><p>${esc(w.overview)}</p>
        <h3>What I did</h3><ol class="dialog-steps">${w.did.map((d,i) => `<li><span>${String(i+1).padStart(2,'0')}</span><p>${esc(d)}</p></li>`).join('')}</ol>
        <h3>Outcome</h3><p>${esc(w.outcome)}</p>
        ${w.gallery ? `<h3>${esc(w.galleryLabel || 'Gallery')}</h3><div class="dialog-gallery">${w.gallery.map((g,i) => `<img src="${esc(g)}" alt="${esc(w.title)} gallery image ${i+1}" loading="lazy">`).join('')}</div>` : ''}
        ${w.rating ? `<div class="dialog-review"><span>Client rating</span><strong>${esc(w.rating)}/5</strong>${w.breakdown ? `<p>${esc(w.breakdown)}</p>` : ''}${w.reviewDate ? `<small>${esc(w.reviewDate)}</small>` : ''}${w.review ? `<blockquote>“${esc(w.review)}”</blockquote>` : ''}</div>` : ''}
        <a class="btn btn-accent" href="#contact" data-close-dialog>Start a similar project ↗</a>
      </div>`;
    dlg.querySelector('.dialog-close').addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-close-dialog]').addEventListener('click', () => dlg.close());
    dlg.showModal();
    dlg.querySelector('.dialog-body').scrollTop = 0;
    dlg.querySelector('.dialog-close').focus();
  }
  document.querySelectorAll('[data-project]').forEach(btn => btn.addEventListener('click', () => openProject(btn.dataset.project, btn)));
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { if (lastFocus) lastFocus.focus(); });

  // Service preselect
  const form = document.getElementById('contact-form');
  const serviceSelect = document.getElementById('service-select');
  document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
    if ([...serviceSelect.options].some(o => o.value === link.dataset.service)) serviceSelect.value = link.dataset.service;
    const msg = form.querySelector('[name="message"]');
    if (link.dataset.plan && !msg.value.trim()) msg.value = `Hi Eniola, I am interested in: ${link.dataset.plan}.\n\n`;
  }));

  // Contact compose
  const status = document.getElementById('form-status');
  function enquiryText() {
    const data = new FormData(form);
    return {
      subject: `Portfolio enquiry: ${data.get('service')}`,
      body: `Hi Eniola,\n\nMy name is ${data.get('name')} (${data.get('email')}).\n\nService needed: ${data.get('service')}\n\nProject details:\n${data.get('message')}\n\nThank you.`
    };
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const {subject, body} = enquiryText();
    status.textContent = 'Opening your email app…';
    window.location.href = `mailto:${S.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  document.getElementById('whatsapp-compose').addEventListener('click', () => {
    if (!form.reportValidity()) return;
    const {body} = enquiryText();
    status.textContent = 'Opening WhatsApp…';
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
  });


  // Horizontal rails (work + reviews)
  document.querySelectorAll('[data-scroll-rail]').forEach(btn => btn.addEventListener('click', () => {
    const rail = document.getElementById(btn.dataset.scrollRail);
    if (rail) rail.scrollBy({left: Number(btn.dataset.dir) * Math.max(320, rail.clientWidth * 0.8), behavior:'smooth'});
  }));
  const viewAllBtn = document.getElementById('work-view-all');
  const workRail = document.getElementById('work-rail');
  viewAllBtn.addEventListener('click', () => {
    const expanded = workRail.classList.toggle('expanded');
    viewAllBtn.setAttribute('aria-expanded', String(expanded));
    viewAllBtn.textContent = expanded ? 'Show rail' : 'View all work';
    if (!expanded) workRail.scrollTo({left:0, behavior:'smooth'});
  });


  // Header hide/show + hero parallax + magnetic buttons
  const header = document.querySelector('.site-header');
  let lastY = window.scrollY;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (!reduced) {
      header.classList.toggle('nav-hidden', y > 180 && y > lastY + 4);
      if (y < lastY - 4 || y < 180) header.classList.remove('nav-hidden');
      document.documentElement.style.setProperty('--parallax', `${Math.min(36, y * 0.045)}px`);
    }
    lastY = y;
  }, {passive:true});
  if (!reduced && window.matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty('--mx', `${((e.clientX-r.left)/r.width-.5)*6}px`);
        btn.style.setProperty('--my', `${((e.clientY-r.top)/r.height-.5)*4}px`);
      });
      btn.addEventListener('pointerleave', () => { btn.style.setProperty('--mx','0px'); btn.style.setProperty('--my','0px'); });
    });
  }
  // Animated counters
  const counters = document.querySelectorAll('[data-count]');
  function runCounter(el){
    const raw = el.dataset.count; const num = parseFloat(raw); if (isNaN(num) || reduced) return;
    const suffix = raw.replace(/[\d.]/g,''); const start = performance.now(); const dur = 1200;
    function tick(now){ const t = Math.min(1,(now-start)/dur); const eased = 1-Math.pow(1-t,3);
      el.textContent = `${Math.round(num*eased)}${suffix}`; if (t<1) requestAnimationFrame(tick); }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ runCounter(e.target); cio.unobserve(e.target);} }), {threshold:.4});
    counters.forEach(el => cio.observe(el));
  }
  // Drag-to-scroll rails
  document.querySelectorAll('.work-rail,.reviews-rail').forEach(rail => {
    let down=false,startX=0,startScroll=0,moved=false;
    rail.addEventListener('pointerdown', e => { if(e.pointerType==='touch') return; down=true;moved=false;startX=e.clientX;startScroll=rail.scrollLeft;rail.classList.add('dragging'); });
    rail.addEventListener('pointermove', e => { if(!down) return; const dx=e.clientX-startX; if(Math.abs(dx)>6) moved=true; rail.scrollLeft=startScroll-dx; });
    ['pointerup','pointercancel','pointerleave'].forEach(ev => rail.addEventListener(ev, () => { down=false; rail.classList.remove('dragging'); }));
    rail.addEventListener('click', e => { if(moved){ e.preventDefault(); e.stopPropagation(); moved=false; } }, true);
  });
  // Stagger reveals
  document.querySelectorAll('.reveal').forEach((el,i) => el.style.setProperty('--delay', `${(i%4)*70}ms`));

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
    }), {threshold: 0.08});
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }
})();
