/**
 * Independent Engineering Consulting Website - Main Script (V2.0)
 * Handles mode switching (Pre-Launch vs Active), configuration hydration,
 * accessible navigation, and honest static/backend contact form behavior.
 */

document.addEventListener('DOMContentLoaded', () => {
  const config = window.SITE_CONFIG || {
    mode: 'pre-launch',
    companyName: '',
    companyShortName: 'Independent CAE Advisory',
    founderName: '',
    registrationState: '',
    deliveryBase: 'Taiwan',
    domain: '',
    contactEmail: '',
    formEndpoint: '',
    legalLastUpdated: 'November 2026'
  };

  const isActiveMode = config.mode === 'active';

  // 1. Apply Operational Mode Class
  document.body.classList.remove('mode-pre-launch', 'mode-active');
  document.body.classList.add(isActiveMode ? 'mode-active' : 'mode-pre-launch');

  // 2. Hydrate Configuration Placeholders Safely (never expose raw bracketed placeholders)
  const displayCompany = config.companyName && config.companyName.trim()
    ? config.companyName.trim()
    : config.companyShortName || 'Independent CAE Advisory';

  document.querySelectorAll('[data-config="company-name"]').forEach((el) => {
    el.textContent = displayCompany;
  });

  document.querySelectorAll('[data-config="legal-entity"]').forEach((el) => {
    el.textContent = config.companyName && config.companyName.trim()
      ? config.companyName.trim()
      : 'this independent engineering consulting practice (in formation)';
  });

  document.querySelectorAll('[data-config="legal-updated"]').forEach((el) => {
    el.textContent = config.legalLastUpdated || 'November 2026';
  });

  document.querySelectorAll('[data-config="year"]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Update Page Title on Home if Company Name is Configured
  if (document.body.dataset.page === 'home' && config.companyName && config.companyName.trim()) {
    document.title = `Independent Structural CAE Review & Senior Engineering Consulting | ${config.companyName.trim()}`;
  }

  // Optional Founder Name Block (shown only if owner supplies verified name)
  const founderEl = document.getElementById('founder-identity');
  if (founderEl) {
    if (config.founderName && config.founderName.trim()) {
      founderEl.textContent = config.founderTitle
        ? `${config.founderName.trim()} — ${config.founderTitle}`
        : config.founderName.trim();
      founderEl.style.display = 'block';
    } else {
      founderEl.textContent = 'Founder & Principal Engineer details will be published upon commercial launch.';
    }
  }

  // Governance / Contact Details Hydration
  const statusEl = document.querySelector('[data-config="operational-status"]');
  if (statusEl) {
    statusEl.textContent = isActiveMode
      ? 'Active — Open for B2B Inquiries'
      : 'Business Launch in Preparation (Pre-Launch)';
  }

  const regEl = document.querySelector('[data-config="registration-info"]');
  if (regEl) {
    if (isActiveMode) {
      regEl.textContent = config.registrationState && config.registrationState.trim()
        ? `${config.registrationState.trim()} (U.S.-Registered Entity)`
        : 'United States Registered Entity';
    } else {
      regEl.textContent = 'Entity Formation in Preparation';
    }
  }

  const deliveryEl = document.querySelector('[data-config="delivery-info"]');
  if (deliveryEl) {
    deliveryEl.textContent = isActiveMode
      ? `Remote Delivery Based in ${config.deliveryBase || 'Taiwan'}`
      : 'Global Remote Collaboration (North America, Europe & Asia)';
  }

  const emailDisplayEl = document.querySelector('[data-config="contact-email-display"]');
  if (emailDisplayEl) {
    emailDisplayEl.innerHTML = '';
    if (isActiveMode && config.contactEmail && config.contactEmail.trim()) {
      const link = document.createElement('a');
      link.href = `mailto:${config.contactEmail.trim()}`;
      link.textContent = config.contactEmail.trim();
      emailDisplayEl.appendChild(link);
    } else if (isActiveMode) {
      emailDisplayEl.textContent = 'Contact Email Pending Configuration';
    } else {
      emailDisplayEl.textContent = 'Available Upon Business Launch';
    }
  }

  // Mode-Aware CTA Labels
  const headerCta = document.getElementById('header-cta-btn');
  const heroPrimaryCta = document.getElementById('hero-primary-cta');
  if (headerCta) {
    headerCta.textContent = isActiveMode ? 'Discuss Your Project' : 'Launch Status';
  }
  if (heroPrimaryCta) {
    heroPrimaryCta.textContent = isActiveMode
      ? 'Discuss Your Project'
      : 'Discuss Your Project (Coming Soon)';
  }

  // 3. Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  const closeMobileMenu = () => {
    if (navMenu && mobileToggle && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.textContent = 'MENU';
    }
  };

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileToggle.textContent = isOpen ? 'CLOSE' : 'MENU';
    });

    navMenu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileMenu();
    });
  }

  // 4. Active Navigation Highlighting via IntersectionObserver
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && sections.length > 0 && navItems.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navItems.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
          });
        }
      });
    }, {
      root: null,
      rootMargin: '-22% 0px -68% 0px',
      threshold: 0
    });

    sections.forEach((section) => observer.observe(section));
  }

  // 5. Partnership CTA Pre-Selection
  const partnershipCta = document.getElementById('partnership-cta-btn');
  const serviceSelect = document.getElementById('contact-service');
  if (partnershipCta && serviceSelect) {
    partnershipCta.addEventListener('click', () => {
      serviceSelect.value = 'B2B Engineering Partnership';
    });
  }

  // 6. Contact Form Mode Configuration & Honest Submission Handling
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit-btn');
  const formControls = contactForm ? contactForm.querySelectorAll('input, select, textarea, button') : [];

  if (contactForm && formStatus && submitBtn) {
    const hasBackend = Boolean(config.formEndpoint && config.formEndpoint.trim());
    const hasEmail = Boolean(config.contactEmail && config.contactEmail.trim());

    if (!isActiveMode) {
      // Pre-Launch Mode: Disable intake controls honestly; never fake submission
      formControls.forEach((ctrl) => { ctrl.disabled = true; });
      submitBtn.textContent = 'Project Intake Opens at Launch';
    } else if (!hasBackend && !hasEmail) {
      // Active mode without configured endpoint or email
      formControls.forEach((ctrl) => { ctrl.disabled = true; });
      submitBtn.textContent = 'Contact Channel Not Yet Configured';
      formStatus.className = 'form-status info';
      formStatus.textContent = 'Form submission is currently unavailable because neither a form endpoint nor a business email has been configured.';
    } else if (!hasBackend && hasEmail) {
      // Static GitHub Pages without external form service: honest mailto fallback
      submitBtn.textContent = 'Draft Inquiry in Email Client';
      formStatus.className = 'form-status info';
      formStatus.textContent = `Static site notice: No server-side form handler is active. Submitting will open your email client with a drafted message addressed to ${config.contactEmail.trim()}.`;
    } else {
      // Real backend endpoint configured
      submitBtn.textContent = 'Submit Engineering Inquiry';
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!isActiveMode) {
        return;
      }

      const name = document.getElementById('contact-name')?.value.trim() || '';
      const company = document.getElementById('contact-company')?.value.trim() || '';
      const email = document.getElementById('contact-email')?.value.trim() || '';
      const country = document.getElementById('contact-country')?.value.trim() || '';
      const service = document.getElementById('contact-service')?.value || '';
      const timeline = document.getElementById('contact-timeline')?.value.trim() || '';
      const overview = document.getElementById('contact-overview')?.value.trim() || '';

      if (!name || !company || !email || !overview) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Please complete all required fields before proceeding.';
        return;
      }

      if (hasBackend) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
        try {
          const response = await fetch(config.formEndpoint.trim(), {
            method: 'POST',
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              name,
              company,
              email,
              country,
              service,
              timeline,
              overview
            })
          });

          if (response.ok) {
            formStatus.className = 'form-status success';
            formStatus.textContent = 'Your inquiry has been transmitted. We will review your non-confidential scope and respond accordingly.';
            contactForm.reset();
          } else {
            formStatus.className = 'form-status error';
            formStatus.textContent = hasEmail
              ? `The form service returned an error (HTTP ${response.status}). Please send your inquiry directly to ${config.contactEmail.trim()}.`
              : `The form service returned an error (HTTP ${response.status}). Please try again later.`;
          }
        } catch (err) {
          formStatus.className = 'form-status error';
          formStatus.textContent = hasEmail
            ? `Unable to reach the form service. Please email your inquiry directly to ${config.contactEmail.trim()}.`
            : 'Unable to reach the form service due to a network error.';
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Submit Engineering Inquiry';
        }
      } else if (hasEmail) {
        const subject = `[Engineering Inquiry] ${service} — ${company}`;
        const body = [
          `Full Name: ${name}`,
          `Company / Organization: ${company}`,
          `Business Email: ${email}`,
          `Country / Region: ${country || 'Not specified'}`,
          `Service of Interest: ${service}`,
          `Expected Timeline: ${timeline || 'Not specified'}`,
          '',
          'Non-Confidential Project Overview:',
          overview
        ].join('\n');

        window.location.href = `mailto:${config.contactEmail.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        formStatus.className = 'form-status info';
        formStatus.textContent = `Your default email client has been prompted to send this inquiry to ${config.contactEmail.trim()}. Because this is a static site without a backend server, please confirm and send the message in your email app.`;
      }
    });
  }
});
