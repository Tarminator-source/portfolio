(function(){
'use strict';
const S=window.SITE||{}, page=document.body.dataset.page||'home';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const waNumber=String(S.whatsapp||'').replace(/\D/g,'');
const wa=`https://wa.me/${waNumber}?text=${encodeURIComponent('Hi Eniola, I saw your portfolio and I would like to discuss a project.')}`;
const mail=`mailto:${S.email}`;
const social=[['LinkedIn',S.linkedin],['Instagram',S.instagram],['TikTok',S.tiktok]].filter(x=>x[1]);
const categoryFor=w=>{const t=String(w.tag||'').toLowerCase();if(t.includes('capability')||t.includes('registration'))return'Business support';if(t.includes('web'))return'Websites';return'Branding';};
const categories=['All','Websites','Branding','Business support'];
const counts=Object.fromEntries(categories.map(c=>[c,c==='All'?S.work.length:S.work.filter(w=>categoryFor(w)===c).length]));
const reviews=S.work.filter(w=>w.review);
const brands=['Iron & Lace','Jozel Hair','MC Marketing','Emmanuel & Associates','Sussex Diving','Shellee Fisher','Pro Tip Podcast','PRIMAL','Bermuda5K'];
const tools=[['WordPress','W'],['Shopify','S'],['Wix','Wx'],['Canva','C'],['Illustrator','Ai'],['Photoshop','Ps'],['HTML','</>'],['CSS','#'],['JavaScript','JS'],['Cloudflare','☁']];
const yearFor=w=>{const m=String(w.outcome+' '+w.reviewDate).match(/(202[0-9])/);return m?m[1]:'';};
const home=page==='home';
const nav=[['Home',home?'#top':'index.html'],['About',home?'#about':'index.html#about'],['Work',home?'#work':'work.html'],['Pricing',home?'#pricing':'index.html#pricing'],['Contact',home?'#contact':'index.html#contact']];
const header=`<a class="skip" href="#main">Skip to content</a>
<header class="site-header" id="top">
<a class="brand" href="${home?'#top':'index.html'}" aria-label="ENIOLA home"><img src="assets/logo.svg" alt="Eniola logo"></a>
<nav class="nav-pill" aria-label="Primary">${nav.map(([l,h])=>`<a href="${h}">${l}</a>`).join('')}</nav>
<div class="header-actions"><a class="btn btn-accent btn-small magnetic" href="${home?'#contact':'index.html#contact'}">Hire me</a>
<button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button></div>
<nav class="mobile-menu" id="mobile-menu" aria-label="Mobile" hidden>${nav.map(([l,h])=>`<a href="${h}">${l}</a>`).join('')}<a href="${home?'#contact':'index.html#contact'}">Hire me ↗</a></nav>
</header>`;
const footer=`<footer class="footer"><div class="wrap">
<div class="footer-top">
<div class="footer-brand"><img src="assets/logo.svg" alt="Eniola logo"><p class="footer-statement">Good support is invisible.<br>Well-run businesses are not.<br>Let’s build yours.</p></div>
<nav aria-label="Site"><h3>Site</h3>${nav.map(([l,h])=>`<a href="${h}">${l}</a>`).join('')}<a href="work.html">All work</a></nav>
<nav aria-label="Elsewhere"><h3>Elsewhere</h3>${social.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${n} ↗</a>`).join('')}<a href="${mail}">Email ENIOLA ↗</a><a href="${wa}" target="_blank" rel="noopener">WhatsApp ↗</a></nav>
</div>
<div class="giant-wordmark" aria-hidden="true">ENIOLA</div>
<div class="footer-bottom"><span>© ${new Date().getFullYear()} ENIOLA. All rights reserved.</span><a href="#top">Back to top ↑</a></div>
</div></footer>
<dialog class="project-dialog" id="project-dialog" aria-labelledby="dialog-title"></dialog>`;
const card=(w,i,cls='')=>`<article class="project-card ${cls}" data-category="${esc(categoryFor(w))}">
<button type="button" data-project="${esc(w.id)}" aria-label="Open case study: ${esc(w.title)}">
<span class="project-media" style="background:${esc(w.bg||'#151515')}">
<img src="${esc(w.cover)}" alt="${esc(w.title)} project cover" loading="${i<3?'eager':'lazy'}" style="object-fit:${w.fit==='contain'?'contain':'cover'};object-position:${w.fit==='top'?'top center':'center'}">
<span class="project-chip">${esc(w.tag)}</span><span class="project-open">View case study ↗</span></span>
<span class="project-meta"><strong>${esc(w.title)}</strong><span>${esc([yearFor(w),categoryFor(w)].filter(Boolean).join(' · '))}</span></span>
<span class="project-line">${esc(w.line)}</span></button></article>`;

let html=header+'<main id="main">';
if(!home){
 const q=new URLSearchParams(location.search).get('category');
 const active=categories.includes(q)?q:'All';
 html+=`<section class="work-page-hero"><div class="wrap">
 <a class="back-home" href="index.html">← Back home</a>
 <h1 class="all-work-title" aria-label="All work">${'All work'.split('').map((c,i)=>`<span style="--i:${i}">${c===' '?'&nbsp;':c}</span>`).join('')}</h1>
 <p class="work-intro">Websites, branding and business-support projects — each one built to help a small business look ready, organised and professional.</p>
 <div class="filters" role="group" aria-label="Filter projects">${categories.map(c=>`<button type="button" class="filter ${c===active?'active':''}" data-filter="${esc(c)}" aria-pressed="${c===active}">${esc(c)} <sup>${counts[c]}</sup></button>`).join('')}</div>
 <p class="section-note" id="work-count" aria-live="polite"></p>
 <div class="masonry" id="masonry">${S.work.map((w,i)=>card(w,i,'reveal')).join('')}</div>
 </div></section>`;
}else{
const statement='I help entrepreneurs and small businesses get set up, organised and presented professionally — from registration and documents to branding, stores and websites that customers trust.';
const process=[
['We talk','Tell me what you are building, your deadline and where you are stuck. We agree the goal, scope and what success looks like.'],
['We make it official','You receive a clear written quote and scope. For website projects, 60% starts the work and 40% is due before launch.'],
['You send your content','You share your text, photos, logo and documents. I organise everything and flag anything missing with a simple checklist.'],
['I design, you approve','I prepare the design, documents or setup in stages, and you review and approve before anything is submitted or launched.'],
['We launch','Your site goes live, your documents are delivered organised, and you get clear next steps for keeping everything running.']];
const assurances=[
['You own everything','Your website, files, documents and accounts stay yours, with organised handover at the end.'],
['No surprise costs','Scope and price are agreed in writing before we start. If something changes, you approve it first.'],
['Regular updates','You always know what I am working on, what I need from you and when it will be ready.'],
['30 days of free fixes','Website projects include 30 days of small fixes after launch, so teething issues get sorted.']];
const pricing=[
{name:'Business website',usd:'$500',ngn:'₦300K',duration:'1–2 weeks',note:'A clean business or corporate site that explains your offer and turns visitors into enquiries.',items:['Up to 5 pages','Looks great on phones, tablets and laptops','Contact and enquiry setup','Basic SEO and launch support'],good:['Service businesses','Consultants','Local companies'],cta:'Start your business website',service:'Business Websites'},
{name:'Online store',usd:'$1,500',ngn:'₦500K',duration:'2–4 weeks',note:'A fully custom online store with payments and delivery set up, so customers can buy any time of day.',items:['Custom store design','Product setup and store structure','Payments and delivery set up','Training and launch support'],good:['Retail brands','Beauty & fashion','Growing shops'],cta:'Start your online store',service:'Online Stores',featured:true},
{name:'Custom',usd:'$2,000',ngn:'₦700K',duration:'3–6 weeks',note:'Everything in an online store, plus custom features, animation and integrations your business needs.',items:['Everything in Online store','Custom features and animation','Integrations and advanced sections','Priority launch support'],good:['Established brands','Custom features','Larger catalogues'],cta:'Start a custom project',service:'Product Consultation'}];
const panels=[
['Website Development','Online stores and business websites designed to sell, explain your offer clearly and work beautifully on every screen.','Online Stores'],
['UI/UX Design','Clean interfaces and user journeys for websites, stores and digital products — designed before development so every screen has a purpose.','UI/UX Design'],
['Product Consultation','Practical advice on your store, website or digital product: what to fix first, what to add next and how to present your offer clearly.','Product Consultation',1],
['Admin & Virtual Assistant','Email and inbox support, document preparation, research, records, invoices, checklists, follow-ups and project coordination.','Admin & Virtual Assistant Support'],
['Business Formation, SAM.gov & Tender Support','LLC/EIN/DBA assistance, SAM.gov/UEI/CAGE support, capability statements, tender/RFP documentation and grant preparation.','SAM.gov & Capability Statements'],
['Logo & Brand Identity','Clean logos, brand identity, letterheads, banners and marketing graphics that make small businesses look established and trustworthy.','Logo & Brand Identity']];
html+=`
<section class="hero" aria-labelledby="hero-title"><div class="wrap hero-inner">
<div class="availability anim-1"><span aria-hidden="true"></span> Available for remote projects · Nigeria / worldwide</div>
<h1 id="hero-title" aria-label="ENIOLA">${'ENIOLA'.split('').map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('')}</h1>
<div class="hero-bottom">
<div class="hero-copy anim-3">
<div class="hero-tags">${S.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
<p class="hero-role">I design and build online stores and websites that make people want to buy.</p>
<p class="hero-intro">Plus the business support behind the scenes — admin, registration and documents — so your business is set up properly and presented professionally.</p>
<div class="btn-row"><a class="btn btn-accent magnetic" href="#contact">Hire me <span aria-hidden="true">↗</span></a>
<a class="btn btn-ghost magnetic" href="#work">See my work <span aria-hidden="true">→</span></a></div>
</div>
<img class="hero-portrait anim-4" src="${esc(S.photo)}" alt="Portrait of Eniola">
</div></div></section>

<section class="brands" aria-label="Brands Eniola has worked with">
<p>Some of the brands I’ve worked with</p>
<div class="marquee"><div class="marquee-track">${[0,1].map(copy=>`<div class="marquee-group" ${copy?'aria-hidden="true"':''}>${brands.map((b,i)=>`<span class="brand-style-${i%5}">${esc(b)}</span><i aria-hidden="true">✦</i>`).join('')}</div>`).join('')}</div></div>
</section>

<section class="section" id="experience"><div class="wrap experience-grid">
<p class="eyebrow reveal">Experience</p>
<div>
<p class="word-reveal" id="word-reveal">${statement.split(' ').map(w=>`<span>${esc(w)}</span>`).join(' ')}</p>
<div class="stats reveal" aria-label="Stated experience statistics">
${S.stats.map(s=>`<div class="stat"><strong><span data-count="${esc(s.value)}">${esc(s.value.replace('+',''))}</span><em>+</em></strong><span>${esc(s.label)}</span></div>`).join('')}
</div></div></div></section>

<section class="section work-section" id="work"><div class="wrap">
<div class="section-head reveal"><div><p class="eyebrow">Selected work</p><h2>Work that moves<br>businesses forward.</h2></div>
<label class="category-select"><span>Category</span>
<select id="work-filter" aria-label="Filter projects by category">
${categories.map(c=>`<option value="${esc(c)}">${esc(c)} (${counts[c]})</option>`).join('')}
</select></label></div>
<div class="tool-row reveal" aria-label="Tools Eniola uses">${tools.map(([n,mark])=>`<div class="tool-tile"><span aria-hidden="true">${esc(mark)}</span><small>${esc(n)}</small></div>`).join('')}</div>
<div class="work-rail" id="work-rail" tabindex="0" aria-label="Selected projects, drag or swipe to explore">
${S.work.map((w,i)=>card(w,i,'reveal')).join('')}</div>
<div class="rail-footer reveal">
<a class="btn btn-ghost" id="view-all" href="work.html">View all work <span aria-hidden="true">↗</span></a>
<div class="rail-arrows"><button type="button" class="arrow-btn" data-scroll-rail="work-rail" data-dir="-1" aria-label="Previous projects">←</button>
<button type="button" class="arrow-btn" data-scroll-rail="work-rail" data-dir="1" aria-label="Next projects">→</button></div>
<p id="work-count" aria-live="polite">${S.work.length} projects</p></div>
</div></section>

<section class="section" id="reviews"><div class="wrap">
<div class="section-head reveal"><div><p class="eyebrow">Testimonials</p><h2>From real clients.</h2></div>
<div class="rail-arrows"><button type="button" class="arrow-btn" data-scroll-rail="reviews-rail" data-dir="-1" aria-label="Previous reviews">←</button>
<button type="button" class="arrow-btn" data-scroll-rail="reviews-rail" data-dir="1" aria-label="Next reviews">→</button></div></div>
<div class="reviews-rail" id="reviews-rail" tabindex="0" aria-label="Client reviews">
${reviews.map(w=>`<figure class="review-card reveal"><div class="quote-mark" aria-hidden="true">“</div>
<div class="rating"><span aria-label="Rated ${esc(w.rating)} out of 5">★★★★★</span><strong>${esc(w.rating)}/5</strong></div>
<blockquote>${esc(w.review)}</blockquote>
<figcaption><span class="avatar" aria-hidden="true">${esc(String(w.client).trim().charAt(0))}</span>
<span><strong>${esc(w.client)}</strong><small>${esc(w.title)} · ${esc(w.reviewDate)}</small></span></figcaption></figure>`).join('')}
</div>
<div class="banner-block reveal"><div class="mini-head"><p class="eyebrow">${esc(S.bannersLabel)}</p><h3>${esc(S.bannersTitle)}</h3></div>
<div class="banners">${S.banners.map((b,i)=>`<img src="${esc(b)}" alt="Jozel Hair banner design ${i+1}" loading="lazy">`).join('')}</div></div>
</div></section>

<section class="section" id="process"><div class="wrap process-grid">
<div class="process-intro reveal"><p class="eyebrow">How I work</p>
<h2>You always know<br>what happens next.</h2>
<p>Whether it is a registration, a capability statement, a tender package or a new website, the process stays clear from first message to final files.</p>
<a class="btn btn-accent magnetic" href="#contact">Discuss your project</a></div>
<ol class="steps">${process.map(([t,x],i)=>`<li class="reveal"><span>${i+1}</span><div><h3>${t}</h3><p>${x}</p></div></li>`).join('')}</ol>
</div>
<div class="wrap assurances">${assurances.map(([t,x])=>`<article class="assurance reveal"><span aria-hidden="true">✓</span><h3>${t}</h3><p>${x}</p></article>`).join('')}</div>
</section>

<section class="section pricing-section" id="pricing"><div class="wrap">
<div class="section-head reveal"><div><p class="eyebrow">Pricing</p><h2>Clear prices.<br>No guessing.</h2></div>
<div class="currency-toggle" role="group" aria-label="Choose pricing currency">
<button type="button" class="active" data-currency="usd" aria-pressed="true">$ International</button>
<button type="button" data-currency="ngn" aria-pressed="false">₦ Nigeria</button></div></div>
<div class="pricing-grid">
${pricing.map(plan=>`<article class="price-card reveal ${plan.featured?'featured':''}">
${plan.featured?'<span class="price-badge">Most chosen</span>':''}
<h3>${esc(plan.name)}</h3><p class="duration">${esc(plan.duration)}</p>
<p class="price"><span>from</span> <strong data-usd="${esc(plan.usd)}" data-ngn="${esc(plan.ngn)}">${esc(plan.usd)}</strong></p>
<p class="price-note">${esc(plan.note)}</p>
<ul>${plan.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>
<p class="good-for-label">Good for</p><div class="good-for">${plan.good.map(g=>`<span>${esc(g)}</span>`).join('')}</div>
<a class="btn ${plan.featured?'btn-dark':'btn-accent'} btn-full magnetic" href="#contact" data-service="${esc(plan.service)}" data-plan="${esc(plan.name)} — from ${esc(plan.usd)}">${esc(plan.cta)} ↗</a>
</article>`).join('')}
</div>
<div class="care-card reveal"><div><h3>Website care</h3>
<p>I keep your site updated and running every month: products, prices, content, backups and checks.</p>
<a class="text-link" href="#contact" data-service="Website Care" data-plan="Website care — from $100/month">Ask about website care ↗</a></div>
<p class="care-price"><span>from</span> <strong data-usd="$100" data-ngn="₦80K">$100</strong> <small>/month</small></p></div>
<p class="direct-note reveal">Payment: 60% to start, 40% before launch. You work and pay directly with ENIOLA — clear proposal, agreed scope and updates throughout.</p>
<div class="custom-quote reveal"><div><p class="eyebrow">Custom quote</p>
<h3>Admin / VA, SAM.gov, tender or grant support?</h3>
<p>These depend on your business, deadline and documents, so I will review the scope first and quote clearly before we start.</p></div>
<a class="btn btn-dark magnetic" href="#contact" data-service="Admin & Virtual Assistant Support" data-plan="Custom business-support quote">Request a custom quote ↗</a></div>
</div></section>

<section class="section about-editorial" id="about"><div class="wrap">
<p class="eyebrow reveal">About</p>
<h2 class="about-title reveal">Design, development<br>and direction — together.</h2>
<div class="about-columns reveal">
<div><p>I’m Eniola, an Administrative Assistant, Virtual Assistant and Business Support Specialist based in Nigeria, working remotely with clients mainly in the US and UK. For about four years I have helped entrepreneurs and small businesses get set up, organised and presented professionally.</p>
<p>That includes email and document support, LLC/EIN/DBA formation assistance, SAM.gov/UEI/CAGE registration support, capability statements, tender and bid preparation, and the business documentation behind the scenes.</p></div>
<div><p>I also design logos, brand identities, banners, Shopify stores and WordPress/Wix websites — so the business behind the scenes and the brand customers see both look professional.</p>
<p>My B.Sc. in Computer Science from Federal University Oye-Ekiti (FUOYE), completed in 2026, helps me build fast, mobile-friendly websites and handle digital tools with confidence. You work with me directly, with clear communication from first message to final delivery.</p></div>
</div>
<figure class="feature reveal"><img src="${esc(S.featureImage)}" alt="${esc(S.featureCaption)}" loading="lazy"><figcaption>${esc(S.featureCaption)}</figcaption></figure>
</div></section>

<section class="section" id="services"><div class="wrap">
<div class="section-head reveal"><div><p class="eyebrow">Services</p><h2>Ways to work together.</h2></div>
<p class="section-note">Choose one service or combine setup, documentation, branding and web support.</p></div>
<div class="service-panels">
${panels.map(([name,text,service,consult],i)=>`<article class="service-card reveal">
<div class="service-top"><span class="service-icon" aria-hidden="true">✦</span><span class="service-number">0${i+1}</span></div>
<h3>${esc(name)}</h3><p>${esc(text)}</p>
${consult?`<div class="bring-leave"><div><strong>You bring</strong><span>Your current store, website or idea, plus the goal you want it to achieve.</span></div>
<div><strong>You leave with</strong><span>A clear priority list: what to fix first, what to add next and how to present your offer.</span></div></div>`:''}
<a href="#contact" data-service="${esc(service)}">Enquire about this service <span aria-hidden="true">↗</span></a></article>`).join('')}
</div>
<div class="service-list reveal" aria-label="Detailed services">
${S.services.map((s,i)=>`<a href="#contact" data-service="${esc(s.name)}"><span>${String(i+1).padStart(2,'0')}</span><strong>${esc(s.name)}</strong><em>${esc(s.text)}</em><i aria-hidden="true">↗</i></a>`).join('')}
</div>
<p class="service-note reveal">Administrative and documentation support only for regulated matters. I flag where a licensed attorney, tax professional, medical/regulatory professional or other specialist should review your situation.</p>
</div></section>

<section class="section contact-section" id="contact"><div class="wrap contact-grid">
<div class="contact-copy reveal"><p class="eyebrow">Contact</p>
<h2>Have something<br>ambitious in mind?</h2>
<p>Work with me directly — no marketplace middleman. Tell me what you need and I will reply with next steps, timeline and a clear quote, usually within 24 hours.</p>
<div class="btn-row">
<a class="btn btn-accent magnetic" href="#contact-form">Hire me ↗</a>
<a class="btn btn-ghost magnetic" href="${wa}" target="_blank" rel="noopener">Book a call on WhatsApp ↗</a>
<a class="btn btn-ghost magnetic" href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a></div>
<p class="email-line">Prefer email? <a href="${mail}">Email ENIOLA ↗</a></p>
<p class="handles">${esc(S.handles||'')}</p></div>
<form class="contact-form reveal" id="contact-form"><h3>Send an enquiry</h3>
<p>This opens your email app with the message ready to send. No account or backend needed.</p>
<div class="form-row">
<label>Your name<input name="name" autocomplete="name" required placeholder="Your name"></label>
<label>Your email<input name="email" type="email" autocomplete="email" required placeholder="you@company.com"></label></div>
<label>Service needed<select name="service" id="service-select">
${S.services.map(s=>`<option>${esc(s.name)}</option>`).join('')}<option>Something else</option></select></label>
<label>Project details<textarea name="message" rows="6" required placeholder="Tell me what you are setting up, organising or preparing, plus your deadline."></textarea></label>
<button class="btn btn-accent btn-full magnetic" type="submit">Compose email <span aria-hidden="true">↗</span></button>
<button class="btn btn-ghost btn-full" type="button" id="whatsapp-compose">Send via WhatsApp instead</button>
<p class="form-status" id="form-status" aria-live="polite"></p></form>
</div></section>`;
}
html+='</main>'+footer;
document.getElementById('app').innerHTML=html;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Menu */
const menuBtn=document.querySelector('.menu-btn'),mobileMenu=document.getElementById('mobile-menu');
menuBtn.addEventListener('click',()=>{const open=menuBtn.getAttribute('aria-expanded')==='true';
menuBtn.setAttribute('aria-expanded',String(!open));menuBtn.setAttribute('aria-label',open?'Open menu':'Close menu');
mobileMenu.hidden=open;mobileMenu.classList.toggle('open',!open);});
mobileMenu.addEventListener('click',e=>{if(e.target.closest('a')){mobileMenu.hidden=true;mobileMenu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');}});

/* Filtering (home dropdown + work pills) */
const cards=[...document.querySelectorAll('.project-card')],countEl=document.getElementById('work-count');
function applyFilter(filter){
 let shown=0;
 cards.forEach(card=>{const show=filter==='All'||card.dataset.category===filter;
  if(show&&card.hidden){card.hidden=false;requestAnimationFrame(()=>card.classList.add('filter-in'));}
  else if(!show){card.hidden=true;card.classList.remove('filter-in');}
  if(show)shown++;});
 if(countEl)countEl.textContent=home?`${shown} project${shown===1?'':'s'}`:`Showing ${shown} of ${S.work.length} projects${filter==='All'?'':' in '+filter}`;
 const viewAll=document.getElementById('view-all');
 if(viewAll)viewAll.href=filter==='All'?'work.html':`work.html?category=${encodeURIComponent(filter)}`;
 const rail=document.getElementById('work-rail');if(rail)rail.scrollTo({left:0,behavior:reduced?'auto':'smooth'});
}
const select=document.getElementById('work-filter');
if(select)select.addEventListener('change',()=>applyFilter(select.value));
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});
 applyFilter(btn.dataset.filter);
 history.replaceState(null,'',btn.dataset.filter==='All'?'work.html':`work.html?category=${encodeURIComponent(btn.dataset.filter)}`);
}));
if(!home){const q=new URLSearchParams(location.search).get('category');applyFilter(categories.includes(q)?q:'All');}

/* Modal */
const dlg=document.getElementById('project-dialog');let lastFocus=null;
function openProject(id,trigger){const w=S.work.find(x=>x.id===id);if(!w)return;lastFocus=trigger||document.activeElement;
dlg.innerHTML=`<div class="dialog-bar"><span>${esc(w.title)}</span><button type="button" class="dialog-close" aria-label="Close case study">×</button></div>
<div class="dialog-body"><p class="eyebrow">${esc(w.tag)} · ${esc(categoryFor(w))}</p>
<h2 id="dialog-title">${esc(w.title)}</h2><p class="dialog-line">${esc(w.line)}</p>
${w.link?`<a class="btn btn-accent" href="${esc(w.link.url)}" target="_blank" rel="noopener">${esc(w.link.label)} ↗</a>`:''}
<img class="dialog-cover" src="${esc(w.cover)}" alt="${esc(w.title)} project image" style="object-fit:${w.fit==='contain'?'contain':'cover'};background:${esc(w.bg||'#151515')}">
<div class="dialog-meta">
<div><span>Client</span><strong>${esc(w.client)}</strong></div>
<div><span>Industry</span><strong>${esc(w.industry)}</strong></div>
<div><span>Services</span><strong>${esc(w.services)}</strong></div>
<div><span>Tools</span><strong>${esc(w.tools)}</strong></div></div>
<h3>The brief</h3><p>${esc(w.overview)}</p>
<h3>What I did</h3><ol class="dialog-steps">${w.did.map((d,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span><p>${esc(d)}</p></li>`).join('')}</ol>
<h3>Outcome</h3><p>${esc(w.outcome)}</p>
${w.gallery?`<h3>${esc(w.galleryLabel||'Gallery')}</h3><div class="dialog-gallery">${w.gallery.map((g,i)=>`<img src="${esc(g)}" alt="${esc(w.title)} gallery image ${i+1}" loading="lazy">`).join('')}</div>`:''}
${w.rating?`<div class="dialog-review"><span>Client rating</span><strong>${esc(w.rating)}/5</strong>${w.breakdown?`<p>${esc(w.breakdown)}</p>`:''}${w.reviewDate?`<small>${esc(w.reviewDate)}</small>`:''}${w.review?`<blockquote>“${esc(w.review)}”</blockquote>`:''}</div>`:''}
<a class="btn btn-accent" href="${home?'#contact':'index.html#contact'}" data-close-dialog>Start a similar project ↗</a></div>`;
dlg.querySelector('.dialog-close').addEventListener('click',()=>dlg.close());
dlg.querySelector('[data-close-dialog]').addEventListener('click',()=>dlg.close());
dlg.showModal();dlg.querySelector('.dialog-body').scrollTop=0;dlg.querySelector('.dialog-close').focus();}
document.querySelectorAll('[data-project]').forEach(btn=>btn.addEventListener('click',()=>openProject(btn.dataset.project,btn)));
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
dlg.addEventListener('close',()=>{if(lastFocus)lastFocus.focus();});

/* Rails */
document.querySelectorAll('[data-scroll-rail]').forEach(btn=>btn.addEventListener('click',()=>{
const rail=document.getElementById(btn.dataset.scrollRail);
if(rail)rail.scrollBy({left:Number(btn.dataset.dir)*Math.max(320,rail.clientWidth*.8),behavior:reduced?'auto':'smooth'});}));
document.querySelectorAll('.work-rail,.reviews-rail').forEach(rail=>{
let down=false,startX=0,startScroll=0,moved=false;
rail.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;down=true;moved=false;startX=e.clientX;startScroll=rail.scrollLeft;rail.classList.add('dragging');});
rail.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-startX;if(Math.abs(dx)>6)moved=true;rail.scrollLeft=startScroll-dx;});
['pointerup','pointercancel','pointerleave'].forEach(ev=>rail.addEventListener(ev,()=>{down=false;rail.classList.remove('dragging');}));
rail.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false;}},true);});

/* Pricing toggle */
document.querySelectorAll('[data-currency]').forEach(btn=>btn.addEventListener('click',()=>{
document.querySelectorAll('[data-currency]').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});
document.querySelectorAll('[data-usd]').forEach(el=>{el.classList.remove('price-flip');void el.offsetWidth;
el.textContent=el.dataset[btn.dataset.currency];el.classList.add('price-flip');});}));

/* Contact */
const form=document.getElementById('contact-form');
if(form){const serviceSelect=document.getElementById('service-select'),status=document.getElementById('form-status');
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{
if([...serviceSelect.options].some(o=>o.value===link.dataset.service))serviceSelect.value=link.dataset.service;
const msg=form.querySelector('[name="message"]');
if(link.dataset.plan&&!msg.value.trim())msg.value=`Hi Eniola, I am interested in: ${link.dataset.plan}.\n\n`;}));
const enquiry=()=>{const d=new FormData(form);return{subject:`Portfolio enquiry: ${d.get('service')}`,
body:`Hi Eniola,\n\nMy name is ${d.get('name')} (${d.get('email')}).\n\nService needed: ${d.get('service')}\n\nProject details:\n${d.get('message')}\n\nThank you.`};};
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;
const{subject,body}=enquiry();status.textContent='Opening your email app…';
location.href=`mailto:${S.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;});
document.getElementById('whatsapp-compose').addEventListener('click',()=>{if(!form.reportValidity())return;
status.textContent='Opening WhatsApp…';
open(`https://wa.me/${waNumber}?text=${encodeURIComponent(enquiry().body)}`,'_blank','noopener');});}

/* Header hide, parallax, word reveal */
const headerEl=document.querySelector('.site-header');let lastY=scrollY;
const wordEl=document.getElementById('word-reveal'),words=wordEl?[...wordEl.querySelectorAll('span')]:[];
function onScroll(){const y=scrollY;
if(!reduced){headerEl.classList.toggle('nav-hidden',y>180&&y>lastY+4);
if(y<lastY-4||y<180)headerEl.classList.remove('nav-hidden');
document.documentElement.style.setProperty('--parallax',`${Math.min(36,y*.045)}px`);}
lastY=y;
if(wordEl&&words.length){if(reduced){words.forEach(w=>w.classList.add('lit'));}
else{const r=wordEl.getBoundingClientRect(),vh=innerHeight;
const progress=Math.min(1,Math.max(0,(vh*.88-r.top)/(vh*.62)));
const lit=Math.round(progress*words.length);
words.forEach((w,i)=>w.classList.toggle('lit',i<lit));}}}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* Magnetic buttons */
if(!reduced&&matchMedia('(pointer:fine)').matches)
document.querySelectorAll('.magnetic').forEach(btn=>{
btn.addEventListener('pointermove',e=>{const r=btn.getBoundingClientRect();
btn.style.setProperty('--mx',`${((e.clientX-r.left)/r.width-.5)*6}px`);
btn.style.setProperty('--my',`${((e.clientY-r.top)/r.height-.5)*4}px`);});
btn.addEventListener('pointerleave',()=>{btn.style.setProperty('--mx','0px');btn.style.setProperty('--my','0px');});});

/* Counters */
function runCounter(el){const num=parseFloat(el.dataset.count);if(isNaN(num))return;
if(reduced){el.textContent=num;return;}
const start=performance.now(),dur=1300;
(function tick(now){const t=Math.min(1,(now-start)/dur),e=1-Math.pow(1-t,3);
el.textContent=Math.round(num*e);if(t<1)requestAnimationFrame(tick);})(start);}

/* Reveals */
document.querySelectorAll('.reveal').forEach((el,i)=>el.style.setProperty('--delay',`${(i%4)*70}ms`));
if('IntersectionObserver' in window&&!reduced){
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){runCounter(e.target);cio.unobserve(e.target);}}),{threshold:.4});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
}else{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
document.querySelectorAll('[data-count]').forEach(runCounter);}
})();
