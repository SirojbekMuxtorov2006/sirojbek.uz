/**
 * Sirojbek Muxtorov — Senior Full-Stack & AI/ML Engineer Portfolio Engine
 * Obsidian Midnight & Electric Sapphire Blue Interactive System
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ==========================================================================
     1. BILINGUAL UZ / EN INSTANT LANGUAGE SWITCHER
     ========================================================================== */
  const I18N = {
    uz: {
      nav_home: 'Asosiy',
      nav_about: 'Haqimda',
      nav_exp: 'Tajriba',
      nav_skills: 'Stack',
      nav_projects: 'Loyihalar',
      nav_services: 'Xizmatlar',
      nav_edu: 'Ta’lim',
      nav_contact: 'Aloqa',
      nav_cta: 'Bog‘lanish',
      status_badge: 'OPEN TO WORK',
      hero_pill: 'Samarkand, UZ • Remote Worldwide',
      hero_line_1: 'Kengayuvchan',
      hero_line_2: 'Full-Stack va AI',
      hero_line_3: 'tizimlar muhandisligi.',
      hero_lead: 'Zamonaviy veb-platformalar, modulli backend arxitekturasi, AI agentlar va biznes avtomatlashtirish tizimlarini ishlab chiquvchi dasturiy ta’minot muhandisi. Talablar tahlili va ma’lumotlar bazasi dizaynidan tortib, Docker, CI/CD va cloud production’gacha to‘liq SDLC bo‘yicha ishlayman.',
      hero_cta_work: 'Tanlangan loyihalar',
      hero_cta_cv: 'Senior CV / PDF',
      stat_1: 'Tijoriy tajriba',
      stat_2: 'Production tizimlar',
      stat_3: 'Texnik vositalar',
      stat_4: 'Kompaniya & Startup',
      avail_title: 'AI Agents & RAG',
      avail_sub: 'LangChain • LLM • Docker',
      about_badge: 'To‘liq SDLC: Tahlil va arxitekturadan tortib Cloud deploy’gacha',
      about_eyebrow: 'PROFESSIONAL SUMMARY',
      about_title: 'G‘oyani ishonchli, kengayuvchan va foyda keltiradigan mahsulotga aylantiraman.',
      about_p1: 'Men Samarqanddan turib butun dunyo bo‘ylab masofadan ishlaydigan Full-Stack va AI/ML muhandisiman. 2023-yildan beri startaplar, ta’lim va media platformalari hamda xususiy mijozlar uchun real foydalanuvchilar ishlatadigan tizimlar yarataman: Next.js va React’dagi tezkor interfeysdan tortib, NestJS va FastAPI’dagi modulli backendgacha.',
      about_p2: 'Kuchli tomonim — butun jarayonni boshidan oxirigacha o‘zim olib borishim: talablarni tahlil qilish, ma’lumotlar bazasi va API dizayni, JWT/RBAC xavfsizligi, Stripe, Payme, Click va Uzum to‘lovlari, so‘ng Docker va CI/CD orqali production’ga chiqarish. Shuningdek, LangChain va RAG asosidagi AI agentlar bilan takrorlanuvchi biznes jarayonlarini avtomatlashtiraman.',
      about_p3: 'Ishda toza kod, aniq arxitektura va ochiq muloqotga tayanaman: murakkab masalani oddiy qadamlarga bo‘laman, har bosqichda natijani ko‘rsataman va mahsulot o‘sganda ham qiyinlashmaydigan yechim qoldiraman.',
      about_cta: 'Ish tajribam bilan tanishing',
      exp_eyebrow: 'CAREER TIMELINE',
      exp_title: 'Amaliy Muhandislik Tajribasi',
      exp_sub: 'Startaplar, ta’lim va media platformalari, IT markazlar hamda xalqaro va mahalliy mijozlar bilan real production loyihalardagi faoliyat.',
      skills_eyebrow: 'TECHNICAL ARSENAL',
      skills_title: 'Texnik Arsenal va Muhandislik Vositalari',
      skills_sub: '6 ta muhandislik yo‘nalishi bo‘yicha real production muhitida qo‘llaniladigan 58 ta texnologiya va arxitektura amaliyotlari.',
      filter_all: 'Barchasi',
      proj_eyebrow: 'SELECTED CASE STUDIES',
      proj_title: 'Tanlangan Muhandislik Loyihalari',
      serv_eyebrow: 'ENGINEERING SERVICES',
      serv_title: 'Muhandislik va Ishlanma Xizmatlari',
      serv_sub: 'G‘oyadan boshlab to‘liq ishlaydigan dasturiy mahsulotgacha bo‘lgan barcha bosqichlarda Senior darajadagi yordam.',
      edu_eyebrow: 'EDUCATION & DEVELOPMENT',
      edu_title: 'Ta’lim va Kasbiy Rivojlanish',
      edu_sub: 'Amaliy muhandislik maktablari, sun’iy intellekt dasturlari va xalqaro platformalardagi uzluksiz kasbiy rivojlanish.',
      contact_eyebrow: 'DIRECT CONTACT',
      contact_title: 'Keling, birgalikda yuqori darajadagi mahsulot yaratamiz.',
      contact_sub: 'Kompaniyangiz uchun Senior Full-Stack / AI muhandis izlayapsizmi yoki yangi SaaS, E-Commerce va AI Agent platforma qurmoqchimisiz? Bevosita bog‘laning.',
      form_name: 'ISMINGIZ',
      form_contact: 'TELEFON YOKI TELEGRAM',
      form_type: 'HAMKORLIK YO‘NALISHI',
      form_budget: 'BYUDJET / FORMAT',
      form_msg: 'LOYIHANGIZ YOKI TAKLIFINGIZ...',
      form_submit: 'Xabar yuborish',
      cv_print_btn: 'PDF saqlash / Chop etish'
    },
    en: {
      nav_home: 'Home',
      nav_about: 'About',
      nav_exp: 'Experience',
      nav_skills: 'Stack',
      nav_projects: 'Projects',
      nav_services: 'Services',
      nav_edu: 'Education',
      nav_contact: 'Contact',
      nav_cta: 'Let’s Talk',
      status_badge: 'OPEN TO WORK',
      hero_pill: 'Samarkand, UZ • Remote Worldwide',
      hero_line_1: 'Engineering scalable',
      hero_line_2: 'Full-Stack & AI',
      hero_line_3: 'production systems.',
      hero_lead: 'Full-Stack Software Engineer specializing in modern web platforms, modular backend systems, autonomous AI agents, and business workflow automation across the complete SDLC — from architecture and DB design to Docker, CI/CD, and cloud production.',
      hero_cta_work: 'Selected Projects',
      hero_cta_cv: 'Senior CV / PDF',
      stat_1: 'Commercial Exp.',
      stat_2: 'Production Systems',
      stat_3: 'Engineering Tools',
      stat_4: 'Company & Startup',
      avail_title: 'AI Agents & RAG',
      avail_sub: 'LangChain • LLM • Docker',
      about_badge: 'End-to-End SDLC: From Architecture & APIs to Cloud Production',
      about_eyebrow: 'PROFESSIONAL SUMMARY',
      about_title: 'I turn ideas into reliable, scalable products that move the business forward.',
      about_p1: 'I\'m a Full-Stack and AI/ML engineer based in Samarkand, working remotely with teams worldwide. Since 2023 I\'ve built systems used by real people for startups, education and media platforms, and private clients — from fast Next.js and React interfaces to modular NestJS and FastAPI backends.',
      about_p2: 'My strength is owning the whole delivery: requirements analysis, database and API design, JWT/RBAC security, Stripe, Payme, Click and Uzum payments, then shipping to production with Docker and CI/CD. I also automate repetitive business workflows with LangChain- and RAG-based AI agents.',
      about_p3: 'I rely on clean code, clear architecture and open communication: I break hard problems into simple steps, show progress at every stage, and leave behind solutions that stay easy to work with as the product grows.',
      about_cta: 'Explore Career Timeline',
      exp_eyebrow: 'CAREER TIMELINE',
      exp_title: 'Commercial Engineering Experience',
      exp_sub: 'Hands-on full-stack, backend, AI automation, and DevOps delivery across startups, education platforms, digital media, and global clients.',
      skills_eyebrow: 'TECHNICAL ARSENAL',
      skills_title: 'Production Engineering Stack',
      skills_sub: '58 production-tested technologies, frameworks, data engines, and architectural practices across 6 core disciplines.',
      filter_all: 'All',
      proj_eyebrow: 'SELECTED CASE STUDIES',
      proj_title: 'Featured Engineering Case Studies',
      serv_eyebrow: 'ENGINEERING SERVICES',
      serv_title: 'Architecture & Development Services',
      serv_sub: 'End-to-end technical execution from system design and AI integration to cloud deployment and production maintenance.',
      edu_eyebrow: 'EDUCATION & DEVELOPMENT',
      edu_title: 'Education & Continuous Learning',
      edu_sub: 'Practical software engineering academies, specialized AI programs, and international computer science coursework.',
      contact_eyebrow: 'DIRECT CONTACT',
      contact_title: 'Let’s build high-impact software together.',
      contact_sub: 'Hiring a Senior Full-Stack / AI Engineer or launching a custom SaaS, E-Commerce, or AI automation platform? Reach out directly.',
      form_name: 'YOUR NAME',
      form_contact: 'PHONE OR TELEGRAM',
      form_type: 'ENGAGEMENT TYPE',
      form_budget: 'BUDGET / ROLE FORMAT',
      form_msg: 'PROJECT OR ROLE DETAILS...',
      form_submit: 'Send Message',
      cv_print_btn: 'Save PDF / Print'
    }
  };

  let currentLang = localStorage.getItem('sm_portfolio_lang') || 'uz';
  const langButtons = document.querySelectorAll('[data-lang-btn]');

  function applyLanguage(lang) {
    const dict = I18N[lang] || I18N.uz;
    currentLang = lang in I18N ? lang : 'uz';
    document.documentElement.lang = currentLang;
    localStorage.setItem('sm_portfolio_lang', currentLang);

    langButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang-btn') === currentLang));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang-btn') || 'uz';
      applyLanguage(targetLang);
    });
  });

  if (currentLang !== 'uz') {
    applyLanguage(currentLang);
  }

  /* ==========================================================================
     2. CUSTOM DESKTOP SAPPHIRE CURSOR FOLLOWER (.cursor-glow + .cursor-dot)
     ========================================================================== */
  const cursorGlow = document.getElementById('cursorGlow');
  const cursorDot = document.getElementById('cursorDot');

  if (cursorGlow && cursorDot && supportsFinePointer.matches && !prefersReducedMotion.matches) {
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let cursorVisible = false;

    window.addEventListener('pointermove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      cursorDot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

      if (!cursorVisible) {
        ringX = targetX;
        ringY = targetY;
        cursorVisible = true;
        cursorGlow.classList.add('is-visible');
        cursorDot.classList.add('is-visible');
      }
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      cursorVisible = false;
      cursorGlow.classList.remove('is-visible');
      cursorDot.classList.remove('is-visible');
    });

    const interactiveSelector = 'a, button, input, textarea, select, [role="button"]';
    document.addEventListener('pointerover', (e) => {
      if (e.target instanceof Element && e.target.closest(interactiveSelector)) {
        cursorGlow.classList.add('is-active');
      }
    });

    document.addEventListener('pointerout', (e) => {
      if (e.target instanceof Element && e.target.closest(interactiveSelector)) {
        cursorGlow.classList.remove('is-active');
      }
    });

    function animateCursorRing() {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      cursorGlow.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      requestAnimationFrame(animateCursorRing);
    }
    requestAnimationFrame(animateCursorRing);
  }

  /* ==========================================================================
     3. GLASS CARD RADIAL SPOTLIGHT (--mx / --my)
     ========================================================================== */
  document.querySelectorAll('.glass-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
    }, { passive: true });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--mx', '-999px');
      card.style.setProperty('--my', '-999px');
    });
  });

  /* ==========================================================================
     4. HERO SPECIALTY TICKER WITH WCAG 2.2.2 PAUSE / PLAY BUTTON
     ========================================================================== */
  const tickerEl = document.getElementById('roleTickerText');
  const tickerToggleBtn = document.getElementById('tickerToggleBtn');
  const specialties = [
    'Next.js • NestJS • FastAPI • AI Agents',
    'Modular Architecture & System Design',
    'AI Agents, LangChain, LLM & Vector RAG',
    'PostgreSQL • Prisma • MongoDB • Redis',
    'Stripe • Payme • Click • Uzum Gateways',
    'Docker • Kubernetes • GitHub Actions CI/CD'
  ];

  let specIndex = 0;
  let charPos = specialties[0].length;
  let deleting = true;
  let tickerPaused = prefersReducedMotion.matches;
  let tickerTimer = null;

  function syncTickerButtonUI() {
    if (!tickerToggleBtn) return;
    const icon = tickerToggleBtn.querySelector('.material-symbols-outlined');
    if (tickerPaused) {
      if (icon) icon.textContent = 'play_arrow';
      tickerToggleBtn.setAttribute('aria-label', 'Matn animatsiyasini davom ettirish');
    } else {
      if (icon) icon.textContent = 'pause';
      tickerToggleBtn.setAttribute('aria-label', 'Matn animatsiyasini to‘xtatish');
    }
  }

  function stepTicker() {
    if (!tickerEl || tickerPaused) return;
    const phrase = specialties[specIndex];

    if (deleting) {
      charPos = Math.max(0, charPos - 1);
      tickerEl.textContent = phrase.slice(0, charPos) || '\u00A0';
      if (charPos === 0) {
        deleting = false;
        specIndex = (specIndex + 1) % specialties.length;
        tickerTimer = window.setTimeout(stepTicker, 240);
      } else {
        tickerTimer = window.setTimeout(stepTicker, 28);
      }
    } else {
      charPos = Math.min(phrase.length, charPos + 1);
      tickerEl.textContent = phrase.slice(0, charPos);
      if (charPos === phrase.length) {
        deleting = true;
        tickerTimer = window.setTimeout(stepTicker, 2100);
      } else {
        tickerTimer = window.setTimeout(stepTicker, 60);
      }
    }
  }

  syncTickerButtonUI();
  if (!tickerPaused) {
    tickerTimer = window.setTimeout(stepTicker, 1800);
  }

  tickerToggleBtn?.addEventListener('click', () => {
    tickerPaused = !tickerPaused;
    if (tickerTimer) window.clearTimeout(tickerTimer);
    if (tickerPaused && tickerEl) {
      tickerEl.textContent = specialties[specIndex];
    } else {
      stepTicker();
    }
    syncTickerButtonUI();
  });

  /* ==========================================================================
     5. HEADER SCROLL STATE, MOBILE DRAWER & ACTIVE NAV SCROLL-SPY
     ========================================================================== */
  const siteHeader = document.getElementById('siteHeader');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileNavPanel = document.getElementById('mobileNavPanel');
  const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-links a');

  window.addEventListener('scroll', () => {
    siteHeader?.classList.toggle('is-scrolled', window.scrollY > 24);
  }, { passive: true });

  function setMobileMenuOpen(open) {
    if (!mobileMenuToggle || !mobileNavPanel) return;
    mobileNavPanel.classList.toggle('is-open', open);
    mobileMenuToggle.setAttribute('aria-expanded', String(open));
    const icon = mobileMenuToggle.querySelector('.material-symbols-outlined');
    if (icon) icon.textContent = open ? 'close' : 'menu';
    mobileMenuToggle.setAttribute('aria-label', open ? 'Menyuni yopish' : 'Menyuni ochish');
  }

  if (mobileMenuToggle && mobileNavPanel) {
    mobileMenuToggle.addEventListener('click', () => {
      setMobileMenuOpen(!mobileNavPanel.classList.contains('is-open'));
    });

    mobileNavPanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNavPanel.classList.contains('is-open')) {
        setMobileMenuOpen(false);
        mobileMenuToggle.focus();
      }
    });
  }

  const trackedSections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && trackedSections.length) {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        allNavLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      });
    }, { rootMargin: '-36% 0px -54% 0px' });

    trackedSections.forEach((sec) => spyObserver.observe(sec));
  }

  /* ==========================================================================
     6. SKILLS & PROJECTS HORIZONTAL FILTER BARS + EDGE-FADE FALLBACK
     ========================================================================== */
  function bindFilterGroup(buttonAttr, itemSelector, itemAttr) {
    const buttons = document.querySelectorAll(`[${buttonAttr}]`);
    const items = document.querySelectorAll(itemSelector);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selectedVal = btn.getAttribute(buttonAttr) || 'all';
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });

        items.forEach((item) => {
          const tokens = (item.getAttribute(itemAttr) || '').split(/\s+/);
          const match = selectedVal === 'all' || tokens.includes(selectedVal);
          item.hidden = !match;
        });
      });
    });
  }

  bindFilterGroup('data-skill-filter', '.skill-domain-card', 'data-skill-domain');
  bindFilterGroup('data-project-filter', '.project-showcase-card', 'data-project-cat');

  if (!CSS.supports('animation-timeline', 'scroll()') && 'IntersectionObserver' in window) {
    document.querySelectorAll('.filter-tablist').forEach((scroller) => {
      const first = scroller.firstElementChild;
      const last = scroller.lastElementChild;
      if (!first || !last) return;

      const edgeObserver = new IntersectionObserver((entries) => {
        entries.forEach(({ target, intersectionRatio }) => {
          scroller.classList.toggle(target === first ? 'more-start' : 'more-end', intersectionRatio < 1);
        });
      }, { root: scroller, threshold: 1, rootMargin: '1px' });

      edgeObserver.observe(first);
      edgeObserver.observe(last);
    });
  }

  /* ==========================================================================
     7. PROGRESSIVE SCROLL-REVEAL FALLBACK
     ========================================================================== */
  if (
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
    !prefersReducedMotion.matches &&
    'IntersectionObserver' in window
  ) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));
  }

  /* ==========================================================================
     8. LIGHT-DISMISS HELPER FOR NATIVE <dialog closedby="any">
     ========================================================================== */
  function attachDialogBackdropFallback(dialog) {
    if (!(dialog instanceof HTMLDialogElement)) return;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside = (
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        );
        if (!inside) dialog.close();
      });
    }
  }

  /* ==========================================================================
     9. ALL 11 SELECTED PROJECTS CASE-STUDY MODAL
     ========================================================================== */
  const PROJECT_CATALOG = {
    sirojbek_agent: {
      monogram: 'SA',
      bannerClass: 'banner-agent',
      category: 'FLAGSHIP • AI-POWERED BUSINESS AUTOMATION',
      title: 'SIROJBEK AI Agent',
      serviceMatch: 'AI Agentlar va Avtomatlashtirish',
      desc: 'Intellektual AI agentlar, biznes jarayonlarini avtomatlashtirish, tashqi API’lar va zamonaviy veb-texnologiyalarni yagona tizimga birlashtiruvchi kengayuvchan platforma.',
      highlights: [
        'AI agent arxitekturasi, LLM integratsiyasi va kontekstni tushunuvchi muloqotlar tarixi',
        'Biznes workflow avtomatlashtirish, mijozlar bilan muloqot va lead management oqimlari',
        'Xavfsiz foydalanuvchi autentifikatsiyasi, PostgreSQL ma’lumotlar bazasi va Redis kesh tizimi',
        'Modulli FastAPI/Python backend arxitekturasi hamda Docker asosidagi production deploy'
      ],
      stack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'LLM APIs', 'LangChain', 'Docker']
    },
    seller: {
      monogram: 'SE',
      bannerClass: 'banner-seller',
      category: 'MULTI-VENDOR E-COMMERCE SYSTEM',
      title: 'Seller E-Commerce Platform',
      serviceMatch: 'E-Commerce va To‘lov Integratsiyalari',
      desc: 'Ko‘p sotuvchili zamonaviy elektron tijorat tizimi: tovar va sotuvchilar boshqaruvi, buyurtmalar oqimi hamda xalqaro va mahalliy to‘lov shlyuzlari.',
      highlights: [
        'Tovarlar va buyurtmalarni boshqarish uchun maxsus Seller Dashboard panellari',
        'Ombor qoldiqlari (inventory) va buyurtma holatlarini boshqarish workflow’lari',
        'Stripe va Payme xalqaro hamda mahalliy to‘lov tizimlari bilan xavfsiz tranzaksiyalar',
        'Kelajakdagi marketplace kengayishi uchun mo‘ljallangan relyatsion DB va API arxitekturasi'
      ],
      stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe', 'Payme']
    },
    startup_platform: {
      monogram: 'AP',
      bannerClass: 'banner-startup',
      category: 'MODULAR FULL-STACK SAAS PLATFORM',
      title: 'AI-Powered Startup Platform',
      serviceMatch: 'Backend va API Arxitekturasi',
      desc: 'TypeScript ekotizimida Next.js va NestJS yordamida ishlab chiqilgan modulli, production masshtablashga tayyor full-stack startap platformasi.',
      highlights: [
        'NestJS asosida toza modulli backend arxitekturasi va optimallashtirilgan API-DB aloqasi',
        'To‘liq foydalanuvchilar boshqaruvi, autentifikatsiya va avtorizatsiya tizimi',
        'Ichki administratsiya va real-vaqt monitoring modullari',
        'Docker yordamida barcha servislarni konteynerlashtirish va scaling’ga tayyorlash'
      ],
      stack: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker']
    },
    speke: {
      monogram: 'SP',
      bannerClass: 'banner-speke',
      category: 'AI-ASSISTED LANGUAGE LEARNING',
      title: 'Speke-UZ',
      serviceMatch: 'AI Agentlar va Avtomatlashtirish',
      desc: 'Interaktiv raqamli ta’lim va speaking tajribasini sun’iy intellekt (AI/NLP) yordamida taqdim etuvchi zamonaviy til o‘rganish platformasi.',
      highlights: [
        'AI/NLP yordamida boyitilgan interaktiv til o‘rganish va speaking mashg‘ulotlari',
        'Tizimlashtirilgan darslar, foydalanuvchi autentifikatsiyasi va o‘zlashtirish progressi boshqaruvi',
        'PostgreSQL ma’lumotlar ombori va kelajakdagi AI funksiyalar uchun kengayuvchan backend API'
      ],
      stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'AI / NLP']
    },
    flashcards: {
      monogram: 'FC',
      bannerClass: 'banner-flashcards',
      category: 'INTERACTIVE EDUCATION PLATFORM',
      title: 'Flashcards UZ',
      serviceMatch: 'Full-Stack Veb Ilovalar',
      desc: 'Raqamli flashcard kartochkalari va tizimli o‘quv modullari atrofida loyihalangan tezkor interaktiv ta’lim platformasi.',
      highlights: [
        'Interaktiv raqamli flashcard’lar va o‘quv kontentini boshqarish tizimi',
        'Foydalanuvchi profili, autentifikatsiya va individual o‘zlashtirish ko‘rsatkichlari (progress tracking)',
        'Yangi o‘quv modullarini oson qo‘shishga moslashgan Next.js + PostgreSQL arxitekturasi'
      ],
      stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL']
    },
    asr21: {
      monogram: '21',
      bannerClass: 'banner-asr',
      category: 'DIGITAL CONTENT & SOCIAL MEDIA PLATFORM',
      title: '21-ASR Website',
      serviceMatch: 'Full-Stack Veb Ilovalar',
      desc: 'Kontent taqdimoti, ijtimoiy tarmoqlar integratsiyasi, mobile-first dizayn va yuqori tezlikka yo‘naltirilgan zamonaviy raqamli platforma.',
      highlights: [
        'Mobile-first arxitektura va desktop, planshet hamda smartfonlarda ideal moslashuvchanlik',
        'Qayta ishlatiluvchi (reusable) React komponentlar kutubxonasi va zamonaviy landing sahifalar',
        'SEO-do‘stona sahifa strukturasi va Core Web Vitals unumdorlik optimizatsiyasi'
      ],
      stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js']
    },
    time: {
      monogram: 'TT',
      bannerClass: 'banner-time',
      category: 'WORKFORCE & TIME-TRACKING SAAS',
      title: 'Time Tracking Application',
      serviceMatch: 'Full-Stack Veb Ilovalar',
      desc: 'Xodimlarning ish vaqtini hisobga olish, rollar bo‘yicha ruxsatlarni boshqarish va chuqur analitik hisobotlar olishga mo‘ljallangan veb-ilova.',
      highlights: [
        'Xavfsiz JWT autentifikatsiya va Role-Based Access Control (RBAC) ruxsatlar tizimi',
        'Xodimlar ish soatlari monitoringi, kengaytirilgan filtrlash va hisobotlar generatsiyasi',
        'Moslashuvchan boshqaruv interfeysi va tezkor Node.js + MongoDB REST API'
      ],
      stack: ['React.js', 'Node.js', 'MongoDB', 'JWT', 'RBAC']
    },
    agro: {
      monogram: 'AS',
      bannerClass: 'banner-agro',
      category: 'COMPUTER VISION & AGRITECH AI',
      title: 'AgroScan AI',
      serviceMatch: 'AI Agentlar va Avtomatlashtirish',
      desc: 'Qishloq xo‘jaligi ekinlari va o‘simlik barglaridagi kasalliklarni kompyuter ko‘rishi (YOLO va PyTorch) orqali rasm asosida tezkor aniqlovchi intellektual tizim.',
      highlights: [
        'YOLO va OpenCV yordamida zararlangan sohalarni yuqori aniqlikda deteksiya qilish',
        'Kasallik turi bo‘yicha agrotexnik choralar bazasi va tavsiyalar moduli',
        'Tezkor rasm tahlili uchun optimallashtirilgan FastAPI va Docker servisi'
      ],
      stack: ['YOLO', 'PyTorch', 'OpenCV', 'FastAPI', 'Python', 'Docker']
    },
    tamogoo: {
      monogram: 'TG',
      bannerClass: 'banner-tamogoo',
      category: 'AUTONOMOUS AI AGENTS & VECTOR RAG',
      title: 'Tamogoo',
      serviceMatch: 'AI Agentlar va Avtomatlashtirish',
      desc: 'Vektor ma’lumotlar bazasi, RAG (Retrieval-Augmented Generation) va avtonom AI agentlar yordamida murakkab so‘rovlarga aniq kontekstual javob beruvchi tizim.',
      highlights: [
        'Pinecone vektor qidiruvi orqali hujjatlar va bilimlar bazasidan lahzali semantik qidiruv',
        'LangChain asosida ko‘p bosqichli AI agent qaror qabul qilish zanjiri',
        'Veb va API kanallar orqali yagona intellektual yadroga ulanish'
      ],
      stack: ['LangChain', 'RAG', 'Pinecone', 'FastAPI', 'Next.js', 'Redis']
    },
    kimyo: {
      monogram: 'KL',
      bannerClass: 'banner-kimyo',
      category: 'EDTECH VIRTUAL SIMULATION',
      title: 'Kimyo-Lab',
      serviceMatch: 'Full-Stack Veb Ilovalar',
      desc: 'Kimyoviy reaksiyalar va laboratoriya tajribalarini xavfsiz interaktiv veb-muhitda simulyatsiya qiluvchi raqamli ta’lim platformasi.',
      highlights: [
        'Reagentlarni aralashtirish va reaksiya natijalarini vizual modellashtirish',
        'Nazariy ma’lumotlar bazasi va interaktiv laboratoriya topshiriqlari',
        'Next.js, TypeScript va FastAPI asosida tezkor hamda qulay interfeys'
      ],
      stack: ['Next.js', 'TypeScript', 'FastAPI', 'Python', 'Tailwind CSS']
    },
    course: {
      monogram: 'CP',
      bannerClass: 'banner-course',
      category: 'LMS & ONLINE CERTIFICATION PORTAL',
      title: 'Course Platformasi',
      serviceMatch: 'Full-Stack Veb Ilovalar',
      desc: 'Video darslar oqimi, modul testlari, o‘quvchilar progressi, onlayn to‘lovlar va kurs yakunida avtomatik sertifikat beruvchi LMS ta’lim portali.',
      highlights: [
        'O‘qituvchi va administratorlar uchun kurs, modul hamda talabalar boshqaruv paneli',
        'Test sinovlari, progress nazorati va sertifikat generatsiyasi',
        'PostgreSQL, Prisma ORM va Docker asosida barqaror backend infratuzilmasi'
      ],
      stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker']
    }
  };

  const projectModal = document.getElementById('projectModal');
  const modalBanner = document.getElementById('modalBanner');
  const modalMonogram = document.getElementById('modalMonogram');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalStack = document.getElementById('modalStack');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalOrderCta = document.getElementById('modalOrderCta');
  const serviceTypeSelect = document.getElementById('serviceType');
  let activeServiceMatch = '';

  function openProjectModal(projectId) {
    const data = PROJECT_CATALOG[projectId];
    if (!data || !(projectModal instanceof HTMLDialogElement)) return;

    if (modalBanner) modalBanner.className = `dialog-banner ${data.bannerClass}`;
    if (modalMonogram) modalMonogram.textContent = data.monogram;
    if (modalCategory) modalCategory.textContent = data.category;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalDesc) modalDesc.textContent = data.desc;

    modalHighlights?.replaceChildren(
      ...data.highlights.map((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        return li;
      })
    );

    modalStack?.replaceChildren(
      ...data.stack.map((tech) => {
        const span = document.createElement('span');
        span.className = 'stack-pill';
        span.textContent = tech;
        return span;
      })
    );

    activeServiceMatch = data.serviceMatch;
    projectModal.showModal();
  }

  document.querySelectorAll('.project-showcase-card').forEach((card) => {
    const id = card.getAttribute('data-project-id');
    if (!id) return;

    card.addEventListener('click', () => openProjectModal(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(id);
      }
    });
  });

  if (projectModal instanceof HTMLDialogElement) {
    modalCloseBtn?.addEventListener('click', () => projectModal.close());
    modalOrderCta?.addEventListener('click', () => {
      projectModal.close();
      if (serviceTypeSelect instanceof HTMLSelectElement && activeServiceMatch) {
        Array.from(serviceTypeSelect.options).forEach((opt) => {
          if (opt.value === activeServiceMatch) {
            serviceTypeSelect.value = opt.value;
          }
        });
      }
    });
    attachDialogBackdropFallback(projectModal);
  }

  /* ==========================================================================
     10. EXECUTIVE PRINTABLE SENIOR CV MODAL (<dialog id="cvModal">)
     ========================================================================== */
  const cvModal = document.getElementById('cvModal');
  const openCvModalBtn = document.getElementById('openCvModalBtn');
  const railCvBtn = document.getElementById('railCvBtn');
  const closeCvModalBtn = document.getElementById('closeCvModalBtn');
  const printCvBtn = document.getElementById('printCvBtn');

  function openCvDialog() {
    if (cvModal instanceof HTMLDialogElement) {
      cvModal.showModal();
    }
  }

  openCvModalBtn?.addEventListener('click', openCvDialog);
  railCvBtn?.addEventListener('click', openCvDialog);

  if (cvModal instanceof HTMLDialogElement) {
    closeCvModalBtn?.addEventListener('click', () => cvModal.close());
    printCvBtn?.addEventListener('click', () => window.print());
    attachDialogBackdropFallback(cvModal);
  }

  /* ==========================================================================
     11. TOAST NOTIFICATION, 1-CLICK CLIPBOARD COPY & CONTACT FORM
     ========================================================================== */
  const toastBanner = document.getElementById('toastBanner');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimeout = null;

  function showToast(msg) {
    if (!toastBanner || !toastMessage) return;
    toastMessage.textContent = msg;
    toastBanner.classList.add('is-shown');
    if (toastTimeout) window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toastBanner.classList.remove('is-shown');
    }, 3000);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(value)
          .then(() => showToast(`Nusxalandi: ${value}`))
          .catch(() => showToast(value));
      } else {
        showToast(value);
      }
    });
  });

  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');

  if (contactForm instanceof HTMLFormElement) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const name = String(formData.get('name') || '').trim();
      const contact = String(formData.get('contact') || '').trim();
      const service = String(formData.get('service') || '').trim();
      const budget = String(formData.get('budget') || '').trim();
      const message = String(formData.get('message') || '').trim();

      if (submitBtn instanceof HTMLButtonElement) {
        submitBtn.disabled = true;
      }

      const summaryLines = [
        `Assalomu alaykum Sirojbek!`,
        `Ism / Kompaniya: ${name}`,
        `Aloqa: ${contact}`,
        `Yo'nalish: ${service}`,
        budget ? `Byudjet / Format: ${budget}` : '',
        `Xabar: ${message}`
      ].filter(Boolean).join('\n');

      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(summaryLines).catch(() => {});
      }

      showToast('Xabar nusxalandi — Telegram ochilmoqda (+998 90 888 16 06)...');

      window.setTimeout(() => {
        const tgUrl = `https://t.me/+998908881606?text=${encodeURIComponent(summaryLines)}`;
        window.open(tgUrl, '_blank', 'noopener,noreferrer');
        contactForm.reset();
        if (submitBtn instanceof HTMLButtonElement) {
          submitBtn.disabled = false;
        }
      }, 650);
    });
  }

  /* ==========================================================================
     12. BACK TO TOP BUTTON
     ========================================================================== */
  document.getElementById('backToTopBtn')?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion.matches ? 'auto' : 'smooth'
    });
  });
});
