/**
 * 2Guigné en 4L — Main Frontend Script
 * Zero-dependency vanilla ES6+ for GitHub Pages static hosting.
 */

(() => {
  'use strict';

  // Personnalisation rapide : adresse email de l'équipage & date de départ (Février 2027)
  const TEAM_EMAIL = 'contact@2guigne-en-4l.fr';
  const DEPARTURE_ISO = '2027-02-18T11:00:00Z'; // 18 février 2027, 12h00 CET (Biarritz)

  // Signal CSS that JS is active (enables progressive scroll-reveal)
  document.documentElement.classList.add('js-ready');

  /* ==========================================================================
     1. Sticky Header Scroll State & Mobile Navigation Drawer
     ========================================================================== */
  const header = document.querySelector('.site-header');
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const updateHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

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
     2. Active Navigation Link Highlighting on Scroll
     ========================================================================== */
  const navLinks = Array.from(document.querySelectorAll('.site-nav__link'));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if (observedSections.length > 0 && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === activeId);
          });
        });
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0
      }
    );

    observedSections.forEach((section) => navObserver.observe(section));
  }

  /* ==========================================================================
     3. Live Countdown to February 2027 4L Trophy Departure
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
          cdLabel.textContent = 'Le départ du 4L Trophy 2027 est lancé !';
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
          rootMargin: '0px 0px -8% 0px',
          threshold: 0.05
        }
      );

      revealElements.forEach((el) => revealObserver.observe(el));
    } else {
      revealElements.forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* ==========================================================================
     5. Interactive 6-Stage Route Switcher
     ========================================================================== */
  const stageTabs = Array.from(document.querySelectorAll('.stage-tab[data-stage]'));
  const stagePanels = Array.from(document.querySelectorAll('.stage-panel[data-stage-panel]'));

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

  if (stageTabs.length > 0 && stagePanels.length > 0) {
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
     6. Interactive Sponsor Zones, Pack Cards & Form Pre-fill
     ========================================================================== */
  const ZONE_DESCRIPTIONS = {
    hayon:
      '<strong>Zone Hayon / lunette arrière — Pack Supporteur (150 €) :</strong> Idéal pour les artisans, commerçants et soutiens locaux visibles dans le trafic et aux bivouacs.',
    ailes:
      '<strong>Zone Ailes avant ou arrière — Pack Bronze (400 €) :</strong> Encart 20 × 15 cm bien visible de profil sur toute la traversée France–Espagne–Maroc.',
    portieres:
      '<strong>Zone Portières latérales — Pack Argent (800 €) :</strong> Grand format 35 × 25 cm des deux côtés de la 4L, parfait pour les photos d\'action sur la piste.',
    capot:
      '<strong>Zone Capot moteur — Pack Or (1 500 €) :</strong> Visibilité premium sur le capot avant, la zone la plus photographiée du raid (départ, dunes et arrivée).',
    principal:
      '<strong>Flocage Principal — Partenaire Principal (2 500 €+) :</strong> Capot intégral, toit et portières aux couleurs de votre marque pour un impact maximal.'
  };

  const zonePills = Array.from(document.querySelectorAll('.zone-pill[data-zone]'));
  const packCards = Array.from(document.querySelectorAll('.pack-card[data-zone]'));
  const zoneInfo = document.getElementById('zone-info');
  const sponsorSelect = document.getElementById('sponsor-pack');
  const contactSection = document.getElementById('contact');
  const contactNameInput = document.getElementById('contact-name');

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
      if (event.target.closest('button')) return;
      selectZone(card.dataset.zone);
    });
  });

  document.querySelectorAll('[data-select-pack]').forEach((button) => {
    button.addEventListener('click', () => {
      const packName = button.dataset.selectPack;
      const zoneKey = button.dataset.zone;

      if (zoneKey) selectZone(zoneKey);

      if (sponsorSelect && packName) {
        const optionExists = Array.from(sponsorSelect.options).some(
          (opt) => opt.value === packName
        );
        if (optionExists) {
          sponsorSelect.value = packName;
        }
      }

      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      window.setTimeout(() => {
        if (contactNameInput) {
          contactNameInput.focus({ preventScroll: true });
        }
      }, 450);
    });
  });

  /* ==========================================================================
     7. FAQ Accordion
     ========================================================================== */
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));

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

  /* ==========================================================================
     8. Contact Form Validation, Mailto & Copy-to-Clipboard UX
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  const mailtoLink = document.getElementById('mailto-link');
  const copySummaryBtn = document.getElementById('copy-summary-btn');
  const copyStatus = document.getElementById('copy-status');

  let latestSummaryText = '';

  const setFieldError = (inputId, errorId, message) => {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    const group = input ? input.closest('.form-group') : null;

    if (group) group.classList.toggle('has-error', Boolean(message));
    if (errorEl) errorEl.textContent = message || '';
  };

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  if (contactForm) {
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
      const pack = (document.getElementById('sponsor-pack')?.value || '').trim();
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

      const subject = `[2Guigné en 4L] ${pack} — ${company || name}`;
      const bodyLines = [
        'Bonjour l\'équipage 2Guigné en 4L,',
        '',
        `Nom : ${name}`,
        company ? `Entreprise / Organisation : ${company}` : null,
        `Email : ${email}`,
        `Intérêt / Pack : ${pack}`,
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
  }

  if (copySummaryBtn) {
    copySummaryBtn.addEventListener('click', async () => {
      if (!latestSummaryText) return;

      const showCopied = (ok) => {
        if (!copyStatus) return;
        copyStatus.textContent = ok
          ? 'Récapitulatif copié dans le presse-papiers !'
          : 'Copie impossible sur ce navigateur — utilisez le bouton messagerie.';
      };

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(latestSummaryText);
          showCopied(true);
          return;
        }

        const tempArea = document.createElement('textarea');
        tempArea.value = latestSummaryText;
        tempArea.setAttribute('readonly', '');
        tempArea.style.position = 'fixed';
        tempArea.style.opacity = '0';
        document.body.appendChild(tempArea);
        tempArea.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(tempArea);
        showCopied(copied);
      } catch {
        showCopied(false);
      }
    });
  }
})();
