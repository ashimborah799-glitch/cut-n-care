/* ============================================================
   CUT N CARE \u{2014} Shared JavaScript  v2.1
   Mobile Single-Page Mode added
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  function openExternal(url) {
    const popup = window.open(url, '_blank', 'noopener,noreferrer');
    if (popup) popup.opener = null;
  }

  /* \u{2500}\u{2500} Page Loader \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
  const loader = document.getElementById('page-loader');
  if (loader) {
    const hideLoader = () => loader.classList.add('hidden');
    window.addEventListener('load', () => setTimeout(hideLoader, 500));
    setTimeout(hideLoader, 1200);
  }

  /* \u{2500}\u{2500} Sticky Nav Shadow \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () =>
      navbar.classList.toggle('scrolled', window.scrollY > 20)
    , { passive:true });
  }

  /* \u{2500}\u{2500} Mobile Menu Toggle \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
  const toggle = document.getElementById('navToggle');
  const drawer = document.getElementById('navDrawer');
  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      drawer.classList.toggle('open');
      document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        toggle.classList.remove('open');
        drawer.classList.remove('open');
        document.body.style.overflow = '';
      })
    );
  }

  /* \u{2500}\u{2500} Active Nav Link \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const normalizedCurrentPage = normalizePageName(currentPage);
  document.querySelectorAll('.nav-links a, .nav-drawer a').forEach(a => {
    const href = a.getAttribute('href') || '';
    const hrefBase = normalizePageName(href.split('#')[0].split('/').pop());
    if (hrefBase === normalizedCurrentPage) {
      a.classList.add('active');
    }
  });

  /* \u{2500}\u{2500} Scroll Reveal \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); }
      });
    }, { threshold:0.07, rootMargin:'0px 0px -40px 0px' });
    revealEls.forEach(el => ro.observe(el));
  }

  /* \u{2500}\u{2500} Gallery Lightbox \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
  /* Play videos only while they are visible. Autoplay must begin muted;
     visitors can unmute with the native video controls. */
  const viewportVideos = document.querySelectorAll('video[data-autoplay-visible]');
  if (viewportVideos.length) {
    const visibleRatio = video => {
      const rect = video.getBoundingClientRect();
      const visibleHeight = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0));
      return rect.height ? visibleHeight / rect.height : 0;
    };

    const pauseOtherVideos = activeVideo => {
      viewportVideos.forEach(video => {
        if (video !== activeVideo) video.pause();
      });
    };

    const playMostVisibleVideo = () => {
      if (document.hidden) {
        viewportVideos.forEach(video => video.pause());
        return;
      }

      let activeVideo = null;
      let highestRatio = 0.35;
      viewportVideos.forEach(video => {
        const ratio = visibleRatio(video);
        if (ratio >= highestRatio) {
          activeVideo = video;
          highestRatio = ratio;
        }
      });

      pauseOtherVideos(activeVideo);
      activeVideo?.play().catch(() => {});
    };

    const videoObserver = new IntersectionObserver(playMostVisibleVideo, {
      threshold: [0, 0.35, 0.5, 0.75, 1]
    });

    viewportVideos.forEach(video => {
      videoObserver.observe(video);
      video.addEventListener('play', () => pauseOtherVideos(video));
    });

    document.addEventListener('visibilitychange', playMostVisibleVideo);
  }

  const lb = document.getElementById('lightbox');
  if (lb) {
    const lbImg = lb.querySelector('.lb-img');
    document.querySelectorAll('[data-lightbox]').forEach(item => {
      item.addEventListener('click', () => {
        lbImg.setAttribute('data-src', item.dataset.lightbox);
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
    lb.querySelector('.lb-close')?.addEventListener('click', closeLB);
    lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLB(); });
    function closeLB() { lb.classList.remove('open'); document.body.style.overflow = ''; }
  }

  /* \u{2500}\u{2500} Counter Animation \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const step = Math.ceil(target / 60);
        const tick = () => {
          current = Math.min(current + step, target);
          el.textContent = current + suffix;
          if (current < target) requestAnimationFrame(tick);
        };
        tick();
        co.unobserve(el);
      });
    }, { threshold:0.5 });
    counters.forEach(c => co.observe(c));
  }

  /* \u{2500}\u{2500} Legacy contact.html WhatsApp form \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
  window.bookViaWhatsApp = () => {
    const v = id => (document.getElementById(id) || {}).value || '';
    const name = v('f-name'), phone = v('f-phone');
    if (!name.trim() || !phone.trim()) {
      alert('Please enter your name and phone number.');
      return;
    }
    const text =
      `Hello, I would like to book an appointment at *PH Hair Studio*:\n\n` +
      `\u{1F464} *Name:* ${name}\n\u{1F4DE} *Phone:* ${phone}\n` +
      `\u{2702}\u{FE0F} *Service:* ${v('f-service') || 'Not specified'}\n` +
      `\u{1F4C5} *Date:* ${v('f-date') || 'Flexible'}\n` +
      `\u{1F550} *Time:* ${v('f-time') || 'Flexible'}\n` +
      `\u{1F4AC} *Message:* ${v('f-msg') || 'None'}\n\nPlease confirm. Thank you! \u{1F64F}`;
    openExternal('https://wa.me/916002550268?text=' + encodeURIComponent(text));
  };

  /* \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}
     BOOKING MODAL
  \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} */
  const modal    = document.getElementById('booking-modal');
  const btnClose = document.getElementById('bmClose');

  const bmDate = document.getElementById('bm-date');
  if (bmDate) bmDate.setAttribute('min', new Date().toISOString().split('T')[0]);

  function openBookingModal() {
    if (!modal) return;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => modal.querySelector('input')?.focus(), 100);
  }

  function closeBookingModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    clearBmErrors();
  }

  document.querySelectorAll('.nav-cta, .drawer-book, [data-open-booking]').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); openBookingModal(); });
  });

  btnClose?.addEventListener('click', closeBookingModal);
  modal?.addEventListener('click', e => { if (e.target === modal) closeBookingModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal?.classList.contains('open')) closeBookingModal();
  });

  window.openBookingModal  = openBookingModal;
  window.closeBookingModal = closeBookingModal;

  /* Booking Modal Submit \u{2192} WhatsApp */
  window.bookingModalSubmit = () => {
    const g = id => document.getElementById(id);
    const nameEl = g('bm-name'), phoneEl = g('bm-phone');
    clearBmErrors();

    let ok = true;
    if (!nameEl?.value.trim())  { markBmError(nameEl);  ok = false; }
    if (!phoneEl?.value.trim()) { markBmError(phoneEl); ok = false; }
    if (!ok) return;

    const name    = nameEl.value.trim();
    const phone   = phoneEl.value.trim();
    const service = g('bm-service')?.value || 'Not specified';
    const date    = g('bm-date')?.value    || 'Flexible';
    const time    = g('bm-time')?.value    || 'Flexible';
    const message = g('bm-msg')?.value.trim() || 'None';

    const text =
      `Hello, I would like to book an appointment at *PH Hair Studio*:\n\n` +
      `\u{1F464} *Name:* ${name}\n` +
      `\u{1F4DE} *Phone:* ${phone}\n` +
      `\u{2702}\u{FE0F} *Service:* ${service}\n` +
      `\u{1F4C5} *Date:* ${date}\n` +
      `\u{23F0} *Time:* ${time}\n` +
      `\u{1F4AC} *Message:* ${message}\n\n` +
      `Please confirm my appointment. Thank you! \u{1F64F}`;

    openExternal('https://wa.me/916002550268?text=' + encodeURIComponent(text));
    closeBookingModal();
    resetBmForm();
  };

  document.querySelectorAll('[data-booking-submit]').forEach(button => {
    button.addEventListener('click', window.bookingModalSubmit);
  });

  document.querySelectorAll('[data-contact-submit]').forEach(button => {
    button.addEventListener('click', window.bookViaWhatsApp);
  });

  const contactDate = document.getElementById('f-date');
  if (contactDate) contactDate.setAttribute('min', new Date().toISOString().split('T')[0]);

  const categoryButtons = document.querySelectorAll('.cat-nav-item[data-scroll-target]');
  if (categoryButtons.length) {
    const categoryIds = Array.from(categoryButtons, button => button.dataset.scrollTarget);
    categoryButtons.forEach(button => {
      button.addEventListener('click', () => {
        categoryButtons.forEach(item => item.classList.remove('active'));
        button.classList.add('active');
        document.querySelector(button.dataset.scrollTarget)?.scrollIntoView({ behavior:'smooth' });
      });
    });
    window.addEventListener('scroll', () => {
      let current = '';
      categoryIds.forEach(selector => {
        const section = document.querySelector(selector);
        if (section && window.scrollY >= section.offsetTop - 160) current = selector;
      });
      categoryButtons.forEach(button => {
        button.classList.toggle('active', button.dataset.scrollTarget === current);
      });
    }, { passive:true });
  }

  document.querySelectorAll('.trans-filters .filter-btn').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.trans-filters .filter-btn').forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      const label = button.textContent.trim().toLowerCase();
      let category = 'all';
      if (label.includes('hair')) category = 'hair';
      else if (label.includes('colour') || label.includes('color')) category = 'colour';
      else if (label.includes('skin')) category = 'skin';
      else if (label.includes('bridal')) category = 'bridal';
      else if (label.includes('men')) category = 'mens';
      document.querySelectorAll('.ba-item').forEach(item => {
        const visible = category === 'all' || item.dataset.category === category;
        item.hidden = !visible;
        if (visible) item.classList.add('visible');
      });
    });
  });

  function markBmError(input) {
    if (!input) return;
    const field = input.closest('.bm-field');
    field?.classList.add('bm-error');
    input.addEventListener('input', () => field?.classList.remove('bm-error'), { once:true });
  }
  function clearBmErrors() {
    document.querySelectorAll('.bm-field.bm-error').forEach(f => f.classList.remove('bm-error'));
  }
  function resetBmForm() {
    ['bm-name','bm-phone','bm-service','bm-date','bm-time','bm-msg']
      .forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  }

  /* \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}
     MOBILE SINGLE-PAGE MODE
     On mobile (\u{2264}768px) + homepage: fetch all sub-pages and
     inject their content into index.html, creating a single
     scrollable page. Desktop remains multi-page / sectional.
  \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} */
  const isMobile = window.innerWidth <= 768;
  const isHome   = (currentPage === 'index.html' || currentPage === '' || currentPage === '/');
  const enableMobileSinglePage = false;

  if (enableMobileSinglePage && isMobile && isHome) {
    document.body.classList.add('mobile-spa');
    loadMobileSections();
  }

  async function loadMobileSections() {
    const pages = [
      { slug: 'about',           file: 'pages/about.html',           label: 'About Us' },
      { slug: 'services',        file: 'pages/services.html',        label: 'Services' },
      { slug: 'premium',         file: 'pages/premium.html',         label: 'Premium' },
      { slug: 'transformations',  file: 'pages/transformations.html', label: 'Transformations' },
      { slug: 'reviews',         file: 'pages/reviews.html',         label: 'Reviews' },
      { slug: 'contact',         file: 'pages/contact.html',         label: 'Contact' }
    ];
    const slugSet = new Set(pages.map(p => p.slug));
    const footer  = document.querySelector('.footer');
    if (!footer) return;

    /* \u{2500}\u{2500} Update nav drawer links to section anchors \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
    document.querySelectorAll('#navDrawer a:not(.drawer-book)').forEach(link => {
      const href = link.getAttribute('href') || '';
      const file = href.split('#')[0].split('/').pop();
      const slug = file.replace('.html', '');
      if (slugSet.has(slug)) {
        link.setAttribute('href', '#mob-' + slug);
        link.addEventListener('click', function(e) {
          e.preventDefault();
          const t = document.getElementById('mob-' + slug);
          if (t) t.scrollIntoView({ behavior: 'smooth' });
          if (toggle) toggle.classList.remove('open');
          if (drawer) drawer.classList.remove('open');
          document.body.style.overflow = '';
        });
      } else if (file === 'index.html') {
        link.addEventListener('click', function(e) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          if (toggle) toggle.classList.remove('open');
          if (drawer) drawer.classList.remove('open');
          document.body.style.overflow = '';
        });
      }
    });

    /* \u{2500}\u{2500} Fetch and inject each page \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
    for (const page of pages) {
      try {
        const resp = await fetch(page.file);
        if (!resp.ok) continue;
        const html = await resp.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        // Extract and inject page-specific <style> blocks
        doc.querySelectorAll('style').forEach(s => {
          let css = s.textContent
            .replace(/\.\.\/images\//g, 'images/')
            .replace(/\.\.\/videos\//g, 'videos/');
          const style = document.createElement('style');
          style.textContent = css;
          document.head.appendChild(style);
        });

        // Collect main content elements (skip boilerplate)
        const skipIds = new Set(['page-loader', 'navDrawer', 'booking-modal']);
        const skipClasses = ['navbar', 'footer', 'wa-float', 'page-header'];
        const content = [];
        Array.from(doc.body.children).forEach(el => {
          if (el.tagName === 'SCRIPT') return;
          if (skipIds.has(el.id)) return;
          if (skipClasses.some(c => el.classList.contains(c))) return;
          // Skip duplicate premium-preview from sub-pages (already on homepage)
          if (el.classList.contains('premium-preview')) return;
          content.push(el);
        });

        // Create section wrapper
        const section = document.createElement('div');
        section.id = 'mob-' + page.slug;
        section.className = 'mobile-section';

        // Add a section divider header
        const divider = document.createElement('div');
        divider.className = 'mob-section-divider';
        const dividerStart = document.createElement('div');
        dividerStart.className = 'mob-div-line';
        const dividerLabel = document.createElement('span');
        dividerLabel.textContent = page.label;
        const dividerEnd = document.createElement('div');
        dividerEnd.className = 'mob-div-line';
        divider.append(dividerStart, dividerLabel, dividerEnd);
        section.appendChild(divider);

        // Fix paths and append content
        content.forEach(el => {
          const clone = el.cloneNode(true);
          fixPathsRecursive(clone, slugSet);
          section.appendChild(clone);
        });

        footer.parentNode.insertBefore(section, footer);
      } catch (e) {
        console.warn('Mobile SPA: could not load', page.file, e);
      }
    }

    /* \u{2500}\u{2500} Re-initialize reveals for injected content \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
    const newReveals = document.querySelectorAll('.mobile-section .reveal:not(.visible)');
    if (newReveals.length) {
      const ro2 = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add('visible'); ro2.unobserve(e.target); }
        });
      }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });
      newReveals.forEach(el => ro2.observe(el));
    }

    /* \u{2500}\u{2500} Re-initialize counters for injected content \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
    document.querySelectorAll('.mobile-section [data-count]').forEach(el => {
      const co2 = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          const target = parseInt(el.dataset.count);
          const suffix = el.dataset.suffix || '';
          let current = 0;
          const step = Math.ceil(target / 60);
          const tick = () => {
            current = Math.min(current + step, target);
            el.textContent = current + suffix;
            if (current < target) requestAnimationFrame(tick);
          };
          tick();
          co2.unobserve(el);
        });
      }, { threshold: 0.5 });
      co2.observe(el);
    });

    /* \u{2500}\u{2500} Re-wire booking buttons in injected content \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
    document.querySelectorAll('.mobile-section [data-open-booking]').forEach(el => {
      el.addEventListener('click', e => { e.preventDefault(); openBookingModal(); });
    });

    /* \u{2500}\u{2500} Fix services category nav scroll buttons \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
    document.querySelectorAll('.mobile-section [onclick]').forEach(btn => {
      const onclick = btn.getAttribute('onclick') || '';
      const match = onclick.match(/scrollTo\(\s*'([^']+)'/);
      if (match) {
        const sel = match[1];
        btn.removeAttribute('onclick');
        btn.addEventListener('click', function() {
          const target = document.querySelector(sel);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          const parent = this.closest('.cat-nav, .trans-filters');
          if (parent) parent.querySelectorAll('button').forEach(b => b.classList.remove('active'));
          this.classList.add('active');
        });
      }
    });

    /* ── Init transformation filter buttons ──────────────── */
    document.querySelectorAll('.mobile-section .filter-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const parent = this.closest('.trans-filters');
        if (parent) parent.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        const filterText = this.textContent.trim().toLowerCase();
        let filterClass = 'all';
        if (filterText.includes('hair')) filterClass = 'hair';
        else if (filterText.includes('colour') || filterText.includes('color')) filterClass = 'colour';
        else if (filterText.includes('skin')) filterClass = 'skin';
        else if (filterText.includes('bridal')) filterClass = 'bridal';
        else if (filterText.includes('men')) filterClass = 'mens';
        
        const mobSection = this.closest('.mobile-section');
        if (mobSection) {
          mobSection.querySelectorAll('.ba-item').forEach(item => {
            const category = item.getAttribute('data-category');
            if (filterClass === 'all' || category === filterClass) {
              item.style.display = 'block';
              item.classList.add('visible');
            } else {
              item.style.display = 'none';
            }
          });
        }
      });
    });

    /* \u{2500}\u{2500} Fix homepage links to sub-pages \u{2192} anchors \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
    document.querySelectorAll('a[href]').forEach(a => {
      if (a.closest('.mobile-section') || a.closest('.footer') || a.closest('#booking-modal') || a.closest('#navDrawer')) return;
      const h = a.getAttribute('href');
      if (!h || h.startsWith('#') || h.startsWith('http') || h.startsWith('tel:') || h.startsWith('mailto:') || h.startsWith('javascript:')) return;
      const pageSlug = getInternalPageSlug(h, slugSet);
      if (pageSlug) {
        a.setAttribute('href', '#mob-' + pageSlug);
      }
    });

    /* \u{2500}\u{2500} Fix footer links to sub-pages \u{2192} anchors \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
    document.querySelectorAll('.footer a[href]').forEach(a => {
      const h = a.getAttribute('href');
      if (!h) return;
      const pageSlug = getInternalPageSlug(h, slugSet);
      if (pageSlug) {
        a.setAttribute('href', '#mob-' + pageSlug);
      }
    });

    /* \u{2500}\u{2500} Wire contact form bookViaWhatsApp in injected content */
    const fName = document.querySelector('.mobile-section #f-name');
    if (fName) {
      const fDate = document.querySelector('.mobile-section #f-date');
      if (fDate) {
        fDate.setAttribute('min', new Date().toISOString().split('T')[0]);
      }
      // Re-wire the submit button
      const submitBtn = fName.closest('.contact-form-card')?.querySelector('.form-submit');
      if (submitBtn) {
        submitBtn.removeAttribute('onclick');
        submitBtn.addEventListener('click', function() {
          const v = id => {
            const el = document.querySelector('.mobile-section #' + id);
            return el ? el.value : '';
          };
          const name = v('f-name'), phone = v('f-phone');
          if (!name.trim() || !phone.trim()) {
            alert('Please enter your name and phone number.');
            return;
          }
          const text =
            'Hi! I\'d like to book an appointment at *PH Hair Studio Salon* \u{2702}\u{FE0F}\n\n' +
            '\u{1F464} Name: ' + name + '\n' +
            '\u{1F4DE} Phone: ' + phone + '\n' +
            '\u{2702}\u{FE0F} Service: ' + (v('f-service') || 'Not specified') + '\n' +
            '\u{1F4C5} Date: ' + (v('f-date') || 'Flexible') + '\n' +
            '\u{1F550} Time: ' + (v('f-time') || 'Flexible') + '\n' +
            '\u{1F4AC} Message: ' + (v('f-msg') || 'None') + '\n\n' +
            'Please confirm availability. Thank you! \u{1F64F}';
          openExternal('https://wa.me/916002550268?text=' + encodeURIComponent(text));
        });
      }
    }
  }

  /* \u{2500}\u{2500} Helper: fix asset paths & internal page links \u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}\u{2500} */
  function fixPathsRecursive(el, slugSet) {
    // Fix src attributes
    el.querySelectorAll('[src]').forEach(e => {
      const s = e.getAttribute('src');
      if (s && s.startsWith('../')) e.setAttribute('src', s.replace(/^\.\.\//, ''));
    });
    // Fix source elements
    el.querySelectorAll('source[src]').forEach(e => {
      const s = e.getAttribute('src');
      if (s && s.startsWith('../')) e.setAttribute('src', s.replace(/^\.\.\//, ''));
    });
    // Fix poster
    el.querySelectorAll('[poster]').forEach(e => {
      const p = e.getAttribute('poster');
      if (p && p.startsWith('../')) e.setAttribute('poster', p.replace(/^\.\.\//, ''));
    });
    // Fix href attributes
    el.querySelectorAll('a[href]').forEach(a => {
      let h = a.getAttribute('href');
      if (!h || h.startsWith('#') || h.startsWith('http') || h.startsWith('tel:') || h.startsWith('mailto:') || h.startsWith('javascript:')) return;
      // Fix relative paths
      if (h.startsWith('../')) h = h.replace(/^\.\.\//, '');
      // Convert known page links to anchor links
      const pSlug = getInternalPageSlug(h, slugSet);
      if (pSlug) {
        a.setAttribute('href', '#mob-' + pSlug);
      } else if (normalizePageName(h.split('#')[0].split('/').pop()) === 'index') {
        a.setAttribute('href', '#');
      } else {
        a.setAttribute('href', h);
      }
    });
    // Fix iframe src too
    el.querySelectorAll('iframe[src]').forEach(e => {
      const s = e.getAttribute('src');
      if (s && s.startsWith('../')) e.setAttribute('src', s.replace(/^\.\.\//, ''));
    });
  }

  function normalizePageName(value) {
    const page = (value || '').replace(/\.html$/i, '');
    return page || 'index';
  }

  function getInternalPageSlug(href, slugSet) {
    let path = (href || '').split('#')[0].trim();
    if (!path || path.startsWith('http') || path.startsWith('tel:') || path.startsWith('mailto:') || path.startsWith('javascript:')) {
      return '';
    }
    if (path.startsWith('../')) path = path.replace(/^\.\.\//, '');
    path = path.replace(/^\//, '');
    const match = path.match(/^pages\/([\w-]+)(?:\.html)?$/);
    if (!match) return '';
    return slugSet.has(match[1]) ? match[1] : '';
  }

});
