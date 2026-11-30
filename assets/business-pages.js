(() => {
  const langBtn = document.getElementById('langBtn');
  let lang = localStorage.getItem('cf-page-lang') || 'sv';

  const copy = {
    sv: {
      home: 'Startsida',
      businessNav: 'Webbplatser för företag',
      restaurantNav: 'Restauranglösningar',
      salonNav: 'Salongslösningar',
      contactNav: 'Kontakt',
      headerCta: 'BEGÄR OFFERT ↗',
      features: [
        ['✦', 'Design efter ditt varumärke', 'En unik visuell utformning som passar din bransch, dina kunder och ditt sätt att arbeta.'],
        ['▣', 'Mobilanpassad från början', 'En smidig upplevelse på mobil, surfplatta och dator.'],
        ['⌕', 'SEO-grund och lokal synlighet', 'Teknisk struktur, sidtitlar och innehåll som ger sökmotorer bättre förutsättningar att förstå webbplatsen.'],
        ['文', 'Flerspråkigt innehåll', 'Svenska som grundspråk och ytterligare språk efter dina kunders behov.'],
        ['✉', 'Kontakt och förfrågningar', 'Kontaktformulär, tydliga kontaktvägar, karta och länkar till sociala medier.'],
        ['⌁', 'Prestanda och säkerhet', 'Lätt, välstrukturerad kod och lämpliga säkerhetsåtgärder för webbplatsens funktioner.']
      ],
      industries: [
        {
          tag: 'RESTAURANGER',
          title: 'Restauranger',
          desc: 'Digitala lösningar för restauranger med onlinebeställning, QR-menyer, säkra betalningar och smart orderhantering.',
          cta: 'Upptäck våra restauranglösningar →',
          href: '/restaurant-solutions/'
        },
        {
          tag: 'SALONGER',
          title: 'Salonger & Skönhetssalonger',
          desc: 'Smarta digitala lösningar för salonger med onlinebokning, digitala prislistor, kundhantering och presentkort.',
          cta: 'Upptäck lösningar för salonger →',
          href: '/salon-solutions/'
        },
        {
          tag: 'SERVICEFÖRETAG',
          title: 'Serviceföretag',
          desc: 'Professionella webblösningar för serviceföretag med offertförfrågningar, bokningsformulär, tjänstepresentation och kundkontakt.',
          cta: 'Upptäck lösningar för företag →',
          href: '/business-websites/#serviceforetag'
        }
      ],
      steps: [
        ['Samtal och behov', 'Vi går igenom verksamheten, målgruppen, innehållet och vilka funktioner du behöver.'],
        ['Design och innehåll', 'Vi tar fram struktur och utformning som du får granska innan webbplatsen färdigställs.'],
        ['Test och publicering', 'Vi testar på olika skärmstorlekar, går igenom länkar och formulär och publicerar efter ditt godkännande.']
      ],
      restaurantFeatures: [
        ['☷', 'Digital meny', 'Presentera rätter, beskrivningar, priser och tillval på en tydlig sida som fungerar i mobilen.'],
        ['↗', 'Direktbeställning', 'Låt kunder lägga beställningar via restaurangens egen webbplats för avhämtning eller enligt överenskommet upplägg.'],
        ['▣', 'Onlinebetalning', 'Möjlighet att koppla restaurangens eget Stripe-konto till ett säkert betalningsflöde.'],
        ['◉', 'Ordernotiser', 'Skicka nya ordernotiser till en överenskommen kanal, exempelvis Telegram.'],
        ['⌁', 'Mobilanpassning', 'En snabb och lättanvänd beställningsupplevelse utan krav på att kunden installerar en app.'],
        ['⌕', 'Lokal synlighet', 'Grundläggande SEO och tydlig information om restaurangens öppettider, plats och kontaktvägar.']
      ],
      addons: [
        ['QR', 'QR-beställning vid bord', 'Kunder skannar en kod vid bordet och öppnar menyn i mobilen.'],
        ['♡', 'Lojalitet och erbjudanden', 'Exempelvis återkommande erbjudanden och belöningar för direktkunder.'],
        ['▤', 'Köksvy / KDS', 'En separat vy för att följa orderstatus i köket.'],
        ['◎', 'Feedback', 'Möjlighet för gäster att lämna synpunkter efter besöket.']
      ],
      restaurantSteps: [
        ['1. Kunden beställer', 'Kunden väljer produkter och skickar sin beställning via webbplatsen.'],
        ['2. Betalningen bekräftas', 'Betalleverantören bekräftar betalningen innan ordern behandlas som betald.'],
        ['3. Restaurangen får en notis', 'Personalen får orderinformation i den överenskomna kanalen och hanterar beställningen.']
      ]
    },
    en: {
      home: 'Home',
      businessNav: 'Business Websites',
      restaurantNav: 'Restaurant Solutions',
      salonNav: 'Salon Solutions',
      contactNav: 'Contact',
      headerCta: 'REQUEST A QUOTE ↗',
      features: [
        ['✦', 'Design shaped around your brand', 'A distinctive visual identity that fits your industry, customers and way of working.'],
        ['▣', 'Mobile-friendly from day one', 'A smooth experience on phones, tablets and desktop computers.'],
        ['⌕', 'SEO foundations and local visibility', 'Technical structure, page titles and content that help search engines understand your website.'],
        ['文', 'Multilingual content', 'Swedish as the base language, plus another language selected for your customers.'],
        ['✉', 'Contact and enquiries', 'Contact forms, clear contact options, maps and social media links.'],
        ['⌁', 'Performance and security', 'Lightweight, well-structured code and appropriate security measures for the website features.']
      ],
      industries: [
        {
          tag: 'RESTAURANTS',
          title: 'Restaurants',
          desc: 'Digital solutions for restaurants, including online ordering, QR menus, secure payments and smart order management.',
          cta: 'Explore Restaurant Solutions →',
          href: '/restaurant-solutions/'
        },
        {
          tag: 'SALONS',
          title: 'Salons & Beauty Studios',
          desc: 'Smart digital solutions for salons, including online booking, digital price lists, customer management and gift cards.',
          cta: 'Explore Salon Solutions →',
          href: '/salon-solutions/'
        },
        {
          tag: 'SERVICE COMPANIES',
          title: 'Service Companies',
          desc: 'Professional web solutions for service businesses, including quote requests, booking forms, service presentations and customer communication.',
          cta: 'Explore Business Solutions →',
          href: '/business-websites/#serviceforetag'
        }
      ],
      steps: [
        ['Discovery', 'We discuss your business, audience, content and the features you need.'],
        ['Design and content', 'We prepare the structure and design for your review before the website is finalised.'],
        ['Testing and launch', 'We test different screen sizes, review links and forms, and publish after your approval.']
      ],
      restaurantFeatures: [
        ['☷', 'Digital menu', 'Present dishes, descriptions, prices and options on a clear page that works on mobile.'],
        ['↗', 'Direct ordering', 'Let customers place orders through the restaurant’s own website for collection or an agreed setup.'],
        ['▣', 'Online payments', 'Connect the restaurant’s own Stripe account to a secure payment flow.'],
        ['◉', 'Order notifications', 'Send new order notifications to an agreed channel, such as Telegram.'],
        ['⌁', 'Mobile-friendly', 'A fast, easy ordering experience without requiring customers to install an app.'],
        ['⌕', 'Local visibility', 'SEO foundations and clear information about opening hours, location and contact details.']
      ],
      addons: [
        ['QR', 'Table QR ordering', 'Guests scan a code at the table and open the menu on their phone.'],
        ['♡', 'Loyalty and offers', 'For example, repeat-customer offers and rewards for direct orders.'],
        ['▤', 'Kitchen display / KDS', 'A separate view for tracking order status in the kitchen.'],
        ['◎', 'Feedback', 'An option for guests to share feedback after their visit.']
      ],
      restaurantSteps: [
        ['1. Customer orders', 'The customer selects items and submits an order through the website.'],
        ['2. Payment is confirmed', 'The payment provider confirms payment before the order is treated as paid.'],
        ['3. Restaurant is notified', 'Staff receive the order through the agreed channel and handle the request.']
      ]
    }
  };

  function card(x) {
    return `<article class="card"><div class="icon">${x[0]}</div><h3>${x[1]}</h3><p>${x[2]}</p></article>`;
  }

  function linkCard(x) {
    return `<a class="card" href="${x.href}"><span class="tag">${x.tag}</span><h3>${x.title}</h3><p>${x.desc}</p><span class="text-link" style="display:inline-block;margin-top:12px">${x.cta}</span></a>`;
  }

  function render() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-sv][data-en]').forEach(el => {
      el.innerHTML = el.dataset[lang];
    });
    document.querySelectorAll('[data-t]').forEach(el => {
      const k = el.dataset.t;
      if (copy[lang][k]) el.textContent = copy[lang][k];
    });
    const f = document.getElementById('featureGrid');
    if (f) f.innerHTML = copy[lang].features.map(card).join('');
    const i = document.getElementById('industryGrid');
    if (i) i.innerHTML = copy[lang].industries.map(linkCard).join('');
    const s = document.getElementById('stepsGrid');
    if (s) s.innerHTML = copy[lang].steps.map(x => `<article class="step"><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join('');
    const rf = document.getElementById('restaurantFeatures');
    if (rf) rf.innerHTML = copy[lang].restaurantFeatures.map(card).join('');
    const ao = document.getElementById('addOns');
    if (ao) ao.innerHTML = copy[lang].addons.map(card).join('');
    const rs = document.getElementById('restaurantSteps');
    if (rs) rs.innerHTML = copy[lang].restaurantSteps.map(x => `<article class="step"><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join('');

    if (langBtn) langBtn.textContent = lang === 'sv' ? 'EN' : 'SV';
    document.title = document.body.dataset.page === 'restaurant'
      ? (lang === 'sv' ? 'Webblösningar för restauranger | Cyberfort IT' : 'Restaurant Solutions | Cyberfort IT')
      : document.body.dataset.page === 'salon'
        ? (lang === 'sv' ? 'Webblösningar för skönhetssalonger | Cyberfort IT' : 'Salon Solutions | Cyberfort IT')
        : (lang === 'sv' ? 'Webbplatser för företag | Cyberfort IT' : 'Business Websites | Cyberfort IT');
  }

  langBtn?.addEventListener('click', () => {
    lang = lang === 'sv' ? 'en' : 'sv';
    localStorage.setItem('cf-page-lang', lang);
    render();
  });

  document.getElementById('mobileToggle')?.addEventListener('click', () => {
    document.getElementById('mobileMenu')?.classList.toggle('open');
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  render();
})();

/* Smooth anchor scrolling on the same page */
(function () {
  document.addEventListener('click', function (e) {
    const a = e.target.closest('a[href*="#"]');
    if (!a) return;
    const url = new URL(a.href, window.location.origin);
    if (url.pathname === window.location.pathname && url.hash) {
      const target = document.querySelector(url.hash);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState(null, '', url.hash);
      }
    }
  });
})();

/* Footer signature matching homepage ("Webbplatsen är byggd och utvecklad av Cyberfort IT") */
(function () {
  const footer = document.querySelector('footer.footer');
  if (!footer) return;
  let sign = footer.querySelector('.footer-sign');
  if (!sign) {
    sign = document.createElement('div');
    sign.className = 'footer-sign';
    const shell = footer.querySelector('.shell') || footer;
    shell.appendChild(sign);
  }
  function updateSign() {
    const curLang = localStorage.getItem('cf-page-lang') || document.documentElement.lang || 'sv';
    sign.innerHTML = curLang === 'en'
      ? 'This website is built and developed by <a href="https://cyberfortit.se">Cyberfort IT</a> – <a href="https://cyberfortit.se">cyberfortit.se</a>'
      : 'Webbplatsen är byggd och utvecklad av <a href="https://cyberfortit.se">Cyberfort IT</a> – <a href="https://cyberfortit.se">cyberfortit.se</a>';
  }
  updateSign();
  document.getElementById('langBtn')?.addEventListener('click', () => setTimeout(updateSign, 0));
})();

/* Contact Modal for mailto links (instead of opening Gmail app, sends to info@cyberfortit.se) */
(function () {
  if (document.getElementById('cfContactModal')) return;
  if (!window.CF_WEB3FORMS_KEY) {
    window.CF_WEB3FORMS_KEY = 'd27c6e92-8bc3-4208-8471-14daff75e129';
  }

  const DEFAULT_EMAIL = 'info@cyberfortit.se';
  const backdrop = document.createElement('div');
  backdrop.className = 'cf-modal-backdrop';
  backdrop.id = 'cfContactModal';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-labelledby', 'cfModalTitle');
  backdrop.hidden = true;
  backdrop.innerHTML = `
    <div class="cf-modal-box">
      <button class="cf-modal-close" id="cfModalClose" type="button" aria-label="Stäng">×</button>
      <div class="cf-modal-icon" aria-hidden="true">✉️</div>
      <h3 id="cfModalTitle">Skriv till oss</h3>
      <p class="cf-to-line"><span id="cfToLabel">Till</span>: <b id="cfModalTo">${DEFAULT_EMAIL}</b></p>
      <form class="cf-modal-form" id="cfModalForm" name="email-modal-form" method="POST" data-netlify="true" data-netlify-honeypot="bot-field">
        <input type="hidden" name="form-name" value="email-modal-form">
        <input type="hidden" name="recipient" id="cfModalRecipient" value="${DEFAULT_EMAIL}">
        <p hidden><label>Do not fill this out: <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
        <input id="cfNameInput" name="name" type="text" required placeholder="Name">
        <input id="cfEmailInput" name="email" type="email" required placeholder="Email">
        <label class="cf-field-label" id="cfSubjectLabel" for="cfSubjectSelect">Vad behöver du hjälp med?</label>
        <select id="cfSubjectSelect" name="subject" required aria-label="What do you need help with?"></select>
        <textarea id="cfMsgInput" name="message" required placeholder="Message"></textarea>
        <button class="btn" id="cfModalSubmit" type="submit">Send Message ↗</button>
      </form>
      <div class="cf-modal-status" id="cfModalStatus" role="status" aria-live="polite" hidden></div>
      <div class="cf-modal-done" id="cfModalDone" hidden>
        <button class="btn" id="cfModalDoneBtn" type="button">STÄNG</button>
      </div>
    </div>`;
  document.body.appendChild(backdrop);

  const form = document.getElementById('cfModalForm');
  const statusEl = document.getElementById('cfModalStatus');
  const doneEl = document.getElementById('cfModalDone');
  const closeBtn = document.getElementById('cfModalClose');
  const doneBtn = document.getElementById('cfModalDoneBtn');
  const submitBtn = document.getElementById('cfModalSubmit');
  const nameInput = document.getElementById('cfNameInput');
  const emailInput = document.getElementById('cfEmailInput');
  const subjectSelect = document.getElementById('cfSubjectSelect');
  const msgInput = document.getElementById('cfMsgInput');

  const subjectOptions = {
    business: {
      sv: [
        'Ny webbplatsdesign',
        'Omdesign av webbplats',
        'E-handel / Webbshop',
        'SEO & synlighet på Google',
        'Webbplatsunderhåll & säkerhet',
        'Annat / Allmän förfrågan'
      ],
      en: [
        'New Website Design',
        'Website Redesign',
        'E-commerce / Online Store',
        'SEO & Google Visibility',
        'Website Maintenance & Security',
        'Other / General Inquiry'
      ]
    },
    salon: {
      sv: ['Onlinebokning', 'Behandlingar och prislista', 'Presentkort', 'Galleri och portfolio', 'Salongswebbplats', 'Annat / Allmän förfrågan'],
      en: ['Online Booking', 'Treatments and Price List', 'Gift Cards', 'Gallery and Portfolio', 'Salon Website', 'Other / General Inquiry']
    },
    restaurant: {
      sv: [
        'Beställningssystem online',
        'Digital QR-meny',
        'Onlinebetalningar',
        'Restaurangwebbplats',
        'Orderhanteringssystem',
        'Annat / Allmän förfrågan'
      ],
      en: [
        'Online Ordering System',
        'Digital QR Menu',
        'Online Payments',
        'Restaurant Website',
        'Order Management System',
        'Other / General Inquiry'
      ]
    }
  };

  const i18n = {
    sv: {
      title: 'Skriv till oss',
      to: 'Till',
      namePh: 'Namn',
      emailPh: 'E-post',
      subjFieldLabel: 'Vad behöver du hjälp med?',
      subjPlaceholder: 'Välj en tjänst',
      subjRequiredMsg: 'Välj en tjänst från listan.',
      msgPh: 'Meddelande',
      send: 'Skicka meddelande ↗',
      sending: 'SKICKAR…',
      ok: 'Tack! Ditt meddelande har skickats till Cyberfort IT. Vi återkommer så snart vi kan.',
      err: 'Tyvärr gick något fel och meddelandet skickades inte. Försök igen eller ring <a href="tel:+46764113589">076-411 35 89</a>.',
      close: 'STÄNG'
    },
    en: {
      title: 'Write to us',
      to: 'To',
      namePh: 'Name',
      emailPh: 'Email',
      subjFieldLabel: 'What do you need help with?',
      subjPlaceholder: 'Select a Service',
      subjRequiredMsg: 'Please select a service from the list.',
      msgPh: 'Message',
      send: 'Send Message ↗',
      sending: 'SENDING…',
      ok: 'Thank you! Your message has been sent to Cyberfort IT. We will get back to you as soon as possible.',
      err: 'Sorry, something went wrong and your message was not sent. Please try again or call <a href="tel:+46764113589">076-411 35 89</a>.',
      close: 'CLOSE'
    }
  };

  function curLang() {
    const saved = localStorage.getItem('cf-page-lang');
    if (saved === 'en' || saved === 'sv') return saved;
    const htmlLang = (document.documentElement.lang || '').toLowerCase();
    return htmlLang.startsWith('en') ? 'en' : 'sv';
  }

  function populateSubjects(selectedVal) {
    const L = curLang() === 'en' ? 'en' : 'sv';
    const t = i18n[L] || i18n.sv;
    const pageType = ['restaurant', 'salon'].includes(document.body.dataset.page) ? document.body.dataset.page : 'business';
    const pageGroup = subjectOptions[pageType] || subjectOptions.business;
    const list = pageGroup[L] || pageGroup.sv;
    const chosen = (selectedVal !== undefined) ? selectedVal : '';

    subjectSelect.innerHTML = '';
    const phOpt = document.createElement('option');
    phOpt.value = '';
    phOpt.textContent = t.subjPlaceholder;
    phOpt.disabled = true;
    phOpt.selected = !chosen;
    subjectSelect.appendChild(phOpt);

    list.forEach(item => {
      const opt = document.createElement('option');
      opt.value = item;
      opt.textContent = item;
      if (chosen && chosen === item) {
        opt.selected = true;
      }
      subjectSelect.appendChild(opt);
    });

    if (!chosen) {
      subjectSelect.selectedIndex = 0;
      subjectSelect.value = '';
    }
    subjectSelect.setCustomValidity('');
    form.dataset.cfSubject = subjectSelect.value || '';
  }

  subjectSelect.addEventListener('change', () => {
    subjectSelect.setCustomValidity('');
    form.dataset.cfSubject = subjectSelect.value || '';
  });

  function applyModalTexts() {
    const t = i18n[curLang()] || i18n.sv;
    document.getElementById('cfModalTitle').textContent = t.title;
    document.getElementById('cfToLabel').textContent = t.to;
    nameInput.placeholder = t.namePh;
    emailInput.placeholder = t.emailPh;
    const lblEl = document.getElementById('cfSubjectLabel');
    if (lblEl) lblEl.textContent = t.subjFieldLabel;
    subjectSelect.setAttribute('aria-label', t.subjFieldLabel);
    msgInput.placeholder = t.msgPh;
    populateSubjects(subjectSelect.value || '');
    if (!submitBtn.disabled) submitBtn.textContent = t.send;
    doneBtn.textContent = t.close;
  }

  function openContactModal(addr) {
    const targetAddr = (addr && addr.trim()) ? addr.trim() : DEFAULT_EMAIL;
    document.getElementById('cfModalTo').textContent = targetAddr;
    document.getElementById('cfModalRecipient').value = targetAddr;
    form.hidden = false;
    form.reset();
    msgInput.value = '';
    document.getElementById('cfModalRecipient').value = targetAddr;
    statusEl.hidden = true;
    statusEl.className = 'cf-modal-status';
    statusEl.innerHTML = '';
    doneEl.hidden = true;
    applyModalTexts();
    populateSubjects('');
    backdrop.hidden = false;
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => nameInput.focus(), 20);
  }

  function closeContactModal() {
    backdrop.classList.remove('open');
    backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    const mailLink = e.target.closest('a[href^="mailto:" i]');
    if (mailLink) {
      e.preventDefault();
      const rawHref = mailLink.getAttribute('href') || '';
      const afterMailto = rawHref.replace(/^mailto:/i, '');
      const parts = afterMailto.split('?');
      const addr = decodeURIComponent(parts[0] || DEFAULT_EMAIL) || DEFAULT_EMAIL;
      openContactModal(addr);
    }
  });

  closeBtn.addEventListener('click', closeContactModal);
  doneBtn.addEventListener('click', closeContactModal);
  backdrop.addEventListener('click', function (e) {
    if (e.target === backdrop) closeContactModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !backdrop.hidden) closeContactModal();
  });

  async function postUrlencoded(url, body) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body
    });
    if (!res.ok) {
      const err = new Error('HTTP ' + res.status);
      err.status = res.status;
      err.url = url;
      throw err;
    }
    return res;
  }

  function buildUrlEncodedBody(formEl, overrideFormName, extraFields) {
    const fd = new FormData(formEl);
    const subj = (subjectSelect && subjectSelect.value) ? subjectSelect.value.trim() : ((formEl.dataset && formEl.dataset.cfSubject) ? formEl.dataset.cfSubject.trim() : '');
    const rawMsg = String(fd.get('message') || '');
    if (subj && !rawMsg.startsWith('Subject: ' + subj)) {
      fd.set('message', 'Subject: ' + subj + '\n\n' + rawMsg);
    }
    const targetName = overrideFormName || fd.get('form-name') || formEl.getAttribute('name') || 'email-modal-form';
    fd.set('form-name', targetName);
    if (extraFields && typeof extraFields === 'object') {
      Object.keys(extraFields).forEach(k => {
        if (fd.get(k) === null || fd.get(k) === '') fd.set(k, extraFields[k]);
      });
    }
    return new URLSearchParams(fd).toString();
  }

  async function sendToWeb3Forms(formEl, accessKey) {
    const fd = new FormData(formEl);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const recipient = DEFAULT_EMAIL;
    const subj = (subjectSelect && subjectSelect.value) ? subjectSelect.value.trim() : '';
    const exactMessage = String(fd.get('message') || '');

    const payload = {
      access_key: accessKey,
      subject: subj ? ('Cyberfort IT: ' + subj) : ('New message from Cyberfort IT (' + (name || 'Visitor') + ')'),
      from_name: name || 'Cyberfort IT Visitor',
      name: name,
      email: email,
      replyto: email,
      to_email: recipient,
      message: exactMessage
    };

    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === false) {
      const err = new Error(data.message || ('HTTP ' + res.status));
      err.status = res.status;
      throw err;
    }
  }

  async function sendToNetlify(formEl) {
    const w3Key = (window.CF_WEB3FORMS_KEY || '').trim();
    if (w3Key && w3Key !== 'YOUR_WEB3FORMS_ACCESS_KEY') {
      await sendToWeb3Forms(formEl, w3Key);
      return;
    }

    const customEndpoint = window.CF_FORM_ENDPOINT;
    const targets = customEndpoint ? [customEndpoint] : ['/', window.location.pathname || '/'];
    const uniqueTargets = [...new Set(targets)];

    const attempts = [
      { formName: 'email-modal-form', body: buildUrlEncodedBody(formEl, 'email-modal-form') },
      { formName: 'contact-form', body: buildUrlEncodedBody(formEl, 'contact-form', { phone: '', subject: formEl.dataset.cfSubject || 'Website enquiry' }) }
    ];

    let lastErr = null;
    for (let a = 0; a < attempts.length; a++) {
      const attempt = attempts[a];
      for (let i = 0; i < uniqueTargets.length; i++) {
        const target = uniqueTargets[i];
        try {
          await postUrlencoded(target, attempt.body);
          return;
        } catch (err) {
          lastErr = err;
          const statusLabel = err && err.status ? ('HTTP ' + err.status) : (err && err.message ? err.message : 'Network error');
          console.error('[Cyberfort form] ' + statusLabel + ' from ' + target + ' (' + attempt.formName + ')');
        }
      }
    }
    throw lastErr || new Error('Form submission failed');
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const t = i18n[curLang()] || i18n.sv;
    const selectedService = subjectSelect ? String(subjectSelect.value || '').trim() : '';
    if (!selectedService) {
      subjectSelect.setCustomValidity(t.subjRequiredMsg);
      subjectSelect.reportValidity();
      subjectSelect.focus();
      return;
    }
    subjectSelect.setCustomValidity('');
    submitBtn.disabled = true;
    submitBtn.textContent = t.sending;
    statusEl.hidden = true;
    try {
      await sendToNetlify(form);
      form.hidden = true;
      doneEl.hidden = false;
      statusEl.className = 'cf-modal-status ok';
      statusEl.innerHTML = t.ok;
      statusEl.hidden = false;
    } catch (err) {
      statusEl.className = 'cf-modal-status err';
      statusEl.innerHTML = t.err;
      statusEl.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = t.send;
    }
  });

  document.getElementById('langBtn')?.addEventListener('click', () => setTimeout(applyModalTexts, 0));
})();

/* Guard: remove any injected "Powered by Netlify" badge */
(function () {
  function kill(n) {
    try {
      if (n.nodeType !== 1) return;
      var t = (n.id || '') + ' ' + (n.className && n.className.baseVal === undefined ? n.className : '') + ' ' + (n.getAttribute('href') || '') + ' ' + (n.getAttribute('src') || '');
      if (/netlify-badge|netlify\.com\/\?utm|netlify\.com\/drop/i.test(t) || (n.tagName === 'IFRAME' && /netlify/i.test(t))) n.remove();
    } catch (e) {}
  }
  function sweep() {
    document.querySelectorAll('[id*="netlify-badge"],[class*="netlify-badge"],iframe[src*="netlify"],a[href*="netlify.com/?utm"],a[href*="app.netlify.com/drop"]').forEach(function (n) { n.remove(); });
  }
  try {
    new MutationObserver(function (m) { m.forEach(function (r) { r.addedNodes.forEach(kill); }); sweep(); })
      .observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  sweep();
})();
