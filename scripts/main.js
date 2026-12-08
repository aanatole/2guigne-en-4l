/**
 * 2 Guigné en 4L — Main Frontend Script (Multi-page)
 * Zero-dependency vanilla ES6+ for GitHub Pages static hosting.
 */

(() => {
  'use strict';

  // Personnalisation rapide : adresse email de l'équipage & date de départ (30ᵉ édition, Février 2027)
  const TEAM_EMAIL = '4l@deguigne.fr';
  const DEPARTURE_ISO = '2027-02-18T11:00:00Z'; // 18 février 2027, 12h00 CET (Biarritz)

  // Signal CSS that JS is active (enables progressive scroll-reveal)
  document.documentElement.classList.add('js-ready');

  /* ==========================================================================
     Shared Helpers
     ========================================================================== */
  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const setFieldError = (inputId, errorId, message) => {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    const group = input ? input.closest('.form-group') : null;

    if (group) group.classList.toggle('has-error', Boolean(message));
    if (errorEl) errorEl.textContent = message || '';
  };

  const copyTextWithFallback = async (text) => {
    if (!text) return false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }

      const tempArea = document.createElement('textarea');
      tempArea.value = text;
      tempArea.setAttribute('readonly', '');
      tempArea.style.position = 'fixed';
      tempArea.style.opacity = '0';
      document.body.appendChild(tempArea);
      tempArea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(tempArea);
      return copied;
    } catch {
      return false;
    }
  };

  /* ==========================================================================
     1. Sticky Header Scroll State & Mobile Navigation Drawer
     ========================================================================== */
  const header = document.querySelector('.site-header');
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (header) {
    const updateHeaderScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', updateHeaderScroll, { passive: true });
    updateHeaderScroll();
  }

  const setDrawerOpen = (open) => {
    if (!navToggle || !mobileDrawer) return;
    navToggle.classList.toggle('is-open', open);
    mobileDrawer.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute(
      'aria-label',
      open ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'
    );
    mobileDrawer.setAttribute('aria-hidden', String(!open));
  };

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.classList.contains('is-open');
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        navToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960 && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  /* ==========================================================================
     2. Per-Page Active Navigation Sync
     ========================================================================== */
  const currentFile = (() => {
    const raw = window.location.pathname.split('/').pop();
    return raw && raw.length > 0 ? raw : 'index.html';
  })();

  const syncActiveLinks = (selector) => {
    const links = Array.from(document.querySelectorAll(selector));
    if (links.length === 0) return;

    const alreadyMarked = links.some(
      (link) => link.getAttribute('aria-current') === 'page' || link.classList.contains('is-active')
    );
    if (alreadyMarked) return;

    links.forEach((link) => {
      const href = link.getAttribute('href') || '';
      const targetFile = href.split('#')[0].split('?')[0].split('/').pop();
      const isMatch = targetFile === currentFile;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      }
    });
  };

  syncActiveLinks('.site-nav__link');
  syncActiveLinks('.mobile-drawer__link');

  /* ==========================================================================
     3. Live Countdown to February 2027 4L Trophy Departure (index.html)
     ========================================================================== */
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');
  const cdLabel = document.getElementById('countdown-label');

  if (cdDays && cdHours && cdMinutes && cdSeconds) {
    const targetTime = new Date(DEPARTURE_ISO).getTime();
    const pad2 = (num) => String(num).padStart(2, '0');

    const renderCountdown = () => {
      const now = Date.now();
      const diff = targetTime - now;

      if (diff <= 0) {
        cdDays.textContent = '00';
        cdHours.textContent = '00';
        cdMinutes.textContent = '00';
        cdSeconds.textContent = '00';
        if (cdLabel) {
          cdLabel.textContent = 'Le départ de la 30ᵉ édition du 4L Trophy 2027 est lancé !';
        }
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      cdDays.textContent = String(days);
      cdHours.textContent = pad2(hours);
      cdMinutes.textContent = pad2(minutes);
      cdSeconds.textContent = pad2(seconds);
    };

    renderCountdown();
    window.setInterval(renderCountdown, 1000);
  }

  /* ==========================================================================
     4. Scroll-Reveal via IntersectionObserver
     ========================================================================== */
  const revealElements = Array.from(document.querySelectorAll('[data-reveal]'));

  if (revealElements.length > 0) {
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        },
        {
          rootMargin: '0px 0px -6% 0px',
          threshold: 0.05
        }
      );

      revealElements.forEach((el) => revealObserver.observe(el));
    } else {
      revealElements.forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* ==========================================================================
     5. Interactive 6-Stage Route Switcher (aventure.html)
     ========================================================================== */
  const stageTabs = Array.from(document.querySelectorAll('.stage-tab[data-stage]'));
  const stagePanels = Array.from(document.querySelectorAll('.stage-panel[data-stage-panel]'));

  if (stageTabs.length > 0 && stagePanels.length > 0) {
    const activateStage = (stageId) => {
      stageTabs.forEach((tab) => {
        const isMatch = tab.dataset.stage === stageId;
        tab.classList.toggle('is-active', isMatch);
        tab.setAttribute('aria-selected', String(isMatch));
        tab.tabIndex = isMatch ? 0 : -1;
      });

      stagePanels.forEach((panel) => {
        const isMatch = panel.dataset.stagePanel === stageId;
        panel.classList.toggle('is-active', isMatch);
        panel.hidden = !isMatch;
      });
    };

    stageTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateStage(tab.dataset.stage));

      tab.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        const dir = event.key === 'ArrowRight' ? 1 : -1;
        const nextIndex = (index + dir + stageTabs.length) % stageTabs.length;
        const nextTab = stageTabs[nextIndex];
        activateStage(nextTab.dataset.stage);
        nextTab.focus();
      });
    });
  }

  /* ==========================================================================
     6. Interactive Sponsor Zones & Pack Cards (sponsoring.html)
     ========================================================================== */
  const zonePills = Array.from(document.querySelectorAll('.zone-pill[data-zone]'));
  const packCards = Array.from(document.querySelectorAll('.pack-card[data-zone]'));
  const zoneInfo = document.getElementById('zone-info');

  if (zonePills.length > 0 || packCards.length > 0) {
    const ZONE_DESCRIPTIONS = {
      hayon:
        '<strong>Zone Hayon / lunette arrière — Pack Supporteur (250 €) :</strong> Idéal pour les artisans, commerçants et soutiens locaux visibles dans le trafic et aux bivouacs.',
      ailes:
        '<strong>Zone Ailes avant ou arrière — Pack Bronze (500 €) :</strong> Encart 20 × 15 cm bien visible de profil sur toute la traversée France–Espagne–Maroc.',
      portieres:
        '<strong>Zone Portières latérales — Pack Argent (1 000 €) :</strong> Grand format 35 × 25 cm des deux côtés de la 4L (hors plaques et numéros réservés à l\'organisation).',
      capot:
        '<strong>Zone Capot moteur — Pack Or (2 000 €) :</strong> Visibilité premium sur le capot avant, la zone la plus photographiée du raid (départ, dunes et arrivée).',
      principal:
        '<strong>Flocage Principal — Partenaire Principal (3 500 €+) :</strong> Capot intégral, toit et portières aux couleurs de votre marque pour un impact maximal.'
    };

    const selectZone = (zoneKey) => {
      if (!zoneKey) return;

      zonePills.forEach((pill) => {
        pill.classList.toggle('is-active', pill.dataset.zone === zoneKey);
      });

      packCards.forEach((card) => {
        card.classList.toggle('is-active', card.dataset.zone === zoneKey);
      });

      if (zoneInfo && ZONE_DESCRIPTIONS[zoneKey]) {
        zoneInfo.innerHTML = ZONE_DESCRIPTIONS[zoneKey];
      }
    };

    zonePills.forEach((pill) => {
      pill.addEventListener('click', () => selectZone(pill.dataset.zone));
    });

    packCards.forEach((card) => {
      card.addEventListener('click', (event) => {
        if (event.target.closest('a, button')) return;
        selectZone(card.dataset.zone);
      });
    });
  }

  /* ==========================================================================
     7. Photo Gallery Lightbox (equipage.html)
     ========================================================================== */
  const galleryTriggers = Array.from(document.querySelectorAll('[data-lightbox-index]'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  if (galleryTriggers.length > 0 && lightbox && lightboxImg) {
    let currentIndex = 0;
    let lastFocusedEl = null;

    const items = galleryTriggers.map((trigger) => {
      const img = trigger.querySelector('img');
      return {
        src: trigger.dataset.lightboxSrc || (img ? img.getAttribute('src') : ''),
        alt: img ? img.getAttribute('alt') || '' : '',
        title: trigger.dataset.lightboxTitle || '',
        caption: trigger.dataset.lightboxCaption || ''
      };
    });

    const renderLightboxItem = (index) => {
      currentIndex = (index + items.length) % items.length;
      const item = items[currentIndex];
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
      if (lightboxCaption) {
        if (item.title && item.caption) {
          lightboxCaption.innerHTML = `<strong>${item.title}</strong> — ${item.caption}`;
          lightboxCaption.hidden = false;
        } else if (item.caption) {
          lightboxCaption.textContent = item.caption;
          lightboxCaption.hidden = false;
        } else {
          lightboxCaption.textContent = '';
          lightboxCaption.hidden = true;
        }
      }
      if (lightboxCounter) {
        lightboxCounter.textContent = `${currentIndex + 1} / ${items.length}`;
      }
    };

    const openLightbox = (index) => {
      lastFocusedEl = document.activeElement;
      renderLightboxItem(index);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      if (lightboxClose) lightboxClose.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
    };

    galleryTriggers.forEach((trigger, index) => {
      trigger.addEventListener('click', () => openLightbox(index));
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', () => renderLightboxItem(currentIndex - 1));
    }

    if (lightboxNext) {
      lightboxNext.addEventListener('click', () => renderLightboxItem(currentIndex + 1));
    }

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        renderLightboxItem(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        renderLightboxItem(currentIndex + 1);
      }
    });
  }

  /* ==========================================================================
     8. FAQ Accordion (faq.html)
     ========================================================================== */
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));

  if (faqItems.length > 0) {
    faqItems.forEach((item) => {
      const trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');

        faqItems.forEach((other) => {
          if (other === item) return;
          other.classList.remove('is-open');
          const otherTrigger = other.querySelector('.faq-trigger');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        });

        item.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
      });
    });
  }

  /* ==========================================================================
     9. Newsletter Subscription Form (newsletter.html)
     ========================================================================== */
  const newsletterForm = document.getElementById('newsletter-form');
  const nlFeedback = document.getElementById('nl-feedback');
  const nlMailtoLink = document.getElementById('nl-mailto-link');
  const nlCopyBtn = document.getElementById('nl-copy-btn');
  const nlCopyStatus = document.getElementById('nl-copy-status');

  if (newsletterForm) {
    let latestNewsletterSummary = '';

    ['nl-name', 'nl-email'].forEach((id) => {
      const field = document.getElementById(id);
      if (!field) return;
      field.addEventListener('input', () => {
        setFieldError(id, `error-${id}`, '');
      });
    });

    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = (document.getElementById('nl-name')?.value || '').trim();
      const email = (document.getElementById('nl-email')?.value || '').trim();
      const profileSelect = document.getElementById('nl-profile');
      const profile = profileSelect
        ? profileSelect.options[profileSelect.selectedIndex]?.text || profileSelect.value
        : 'Supporter';

      let valid = true;

      if (name.length < 2) {
        setFieldError('nl-name', 'error-nl-name', 'Merci d\'indiquer votre prénom et nom.');
        valid = false;
      } else {
        setFieldError('nl-name', 'error-nl-name', '');
      }

      if (!isValidEmail(email)) {
        setFieldError('nl-email', 'error-nl-email', 'Merci de saisir une adresse email valide.');
        valid = false;
      } else {
        setFieldError('nl-email', 'error-nl-email', '');
      }

      if (!valid) {
        if (nlFeedback) nlFeedback.classList.remove('is-visible');
        const firstInvalid = newsletterForm.querySelector('.has-error input');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const subject = `[2 Guigné en 4L] Inscription Newsletter — ${name}`;
      latestNewsletterSummary = [
        'Bonjour Anatole et Gustave,',
        '',
        'Je souhaite m\'inscrire à la newsletter de l\'équipage 2 Guigné en 4L pour suivre votre préparation et la 30ᵉ édition du 4L Trophy.',
        '',
        `Nom : ${name}`,
        `Email : ${email}`,
        `Profil : ${profile}`
      ].join('\n');

      if (nlMailtoLink) {
        const href = `mailto:${TEAM_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(latestNewsletterSummary)}`;
        nlMailtoLink.setAttribute('href', href);
      }

      if (nlCopyStatus) nlCopyStatus.textContent = '';

      if (nlFeedback) {
        nlFeedback.classList.add('is-visible');
        nlFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    if (nlCopyBtn) {
      nlCopyBtn.addEventListener('click', async () => {
        const ok = await copyTextWithFallback(latestNewsletterSummary);
        if (nlCopyStatus) {
          nlCopyStatus.textContent = ok
            ? 'Récapitulatif copié dans le presse-papiers !'
            : 'Copie impossible sur ce navigateur — utilisez le bouton e-mail.';
        }
      });
    }
  }

  /* ==========================================================================
     10. Contact Form Pre-fill (?pack=...), Validation, Mailto & Copy (contact.html)
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const packSelect = document.getElementById('pack');
  const formFeedback = document.getElementById('form-feedback');
  const mailtoLink = document.getElementById('mailto-link');
  const copySummaryBtn = document.getElementById('copy-summary-btn');
  const copyStatus = document.getElementById('copy-status');

  // Pre-select pack from URL query string (?pack=or, ?pack=nature, etc.)
  if (packSelect) {
    const params = new URLSearchParams(window.location.search);
    const requestedPack = (params.get('pack') || '').trim().toLowerCase();

    if (requestedPack) {
      const matchedOption = Array.from(packSelect.options).find(
        (opt) =>
          opt.value.toLowerCase() === requestedPack ||
          opt.text.toLowerCase().includes(requestedPack)
      );

      if (matchedOption) {
        packSelect.value = matchedOption.value;
        packSelect.classList.add('is-highlighted');

        if (contactForm) {
          window.setTimeout(() => {
            contactForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 150);
        }
      }
    }

    packSelect.addEventListener('change', () => {
      packSelect.classList.remove('is-highlighted');
    });
  }

  if (contactForm) {
    let latestSummaryText = '';

    ['contact-name', 'contact-email', 'contact-message'].forEach((id) => {
      const field = document.getElementById(id);
      if (!field) return;
      field.addEventListener('input', () => {
        const errorId = id.replace('contact-', 'error-');
        setFieldError(id, errorId, '');
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = (document.getElementById('contact-name')?.value || '').trim();
      const company = (document.getElementById('contact-company')?.value || '').trim();
      const email = (document.getElementById('contact-email')?.value || '').trim();
      const packLabel = packSelect
        ? packSelect.options[packSelect.selectedIndex]?.text || packSelect.value
        : 'Partenariat';
      const message = (document.getElementById('contact-message')?.value || '').trim();

      let valid = true;

      if (name.length < 2) {
        setFieldError('contact-name', 'error-name', 'Merci d\'indiquer votre nom et prénom.');
        valid = false;
      } else {
        setFieldError('contact-name', 'error-name', '');
      }

      if (!isValidEmail(email)) {
        setFieldError('contact-email', 'error-email', 'Merci de saisir une adresse email valide.');
        valid = false;
      } else {
        setFieldError('contact-email', 'error-email', '');
      }

      if (message.length < 10) {
        setFieldError(
          'contact-message',
          'error-message',
          'Merci d\'écrire un court message (au moins 10 caractères).'
        );
        valid = false;
      } else {
        setFieldError('contact-message', 'error-message', '');
      }

      if (!valid) {
        if (formFeedback) formFeedback.classList.remove('is-visible');
        const firstInvalid = contactForm.querySelector('.has-error input, .has-error textarea');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const subject = `[2 Guigné en 4L] ${packLabel} — ${company || name}`;
      const bodyLines = [
        'Bonjour l\'équipage 2 Guigné en 4L,',
        '',
        `Nom : ${name}`,
        company ? `Entreprise / Organisation : ${company}` : null,
        `Email : ${email}`,
        `Intérêt / Pack : ${packLabel}`,
        '',
        'Message :',
        message
      ].filter((line) => line !== null);

      latestSummaryText = bodyLines.join('\n');

      if (mailtoLink) {
        const href = `mailto:${TEAM_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(latestSummaryText)}`;
        mailtoLink.setAttribute('href', href);
      }

      if (copyStatus) copyStatus.textContent = '';

      if (formFeedback) {
        formFeedback.classList.add('is-visible');
        formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    if (copySummaryBtn) {
      copySummaryBtn.addEventListener('click', async () => {
        const ok = await copyTextWithFallback(latestSummaryText);
        if (copyStatus) {
          copyStatus.textContent = ok
            ? 'Récapitulatif copié dans le presse-papiers !'
            : 'Copie impossible sur ce navigateur — utilisez le bouton messagerie.';
        }
      });
    }
  }
})();
