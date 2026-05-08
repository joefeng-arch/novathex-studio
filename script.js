/* ============================================
   NOVATHEX STUDIO - SCRIPTS (UPGRADED)
   With premium interactions
   ============================================ */

(function() {
  'use strict';

  // ==========================================
  // ✨ SCROLL PROGRESS BAR
  // ==========================================
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.appendChild(progressBar);

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
  }

  // ==========================================
  // ✨ MOUSE GLOW EFFECT
  // ==========================================
  const glow = document.createElement('div');
  glow.className = 'mouse-glow';
  document.body.appendChild(glow);

  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    glow.classList.add('active');
  });

  document.addEventListener('mouseleave', () => {
    glow.classList.remove('active');
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.1;
    glowY += (mouseY - glowY) * 0.1;
    glow.style.transform = `translate(${glowX - 300}px, ${glowY - 300}px)`;
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  // ==========================================
  // ✨ 3D CARD TILT EFFECT
  // ==========================================
  function add3DTilt(selector) {
    document.querySelectorAll(selector).forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
      });
    });
  }

  add3DTilt('.work-card');
  add3DTilt('.service-card');
  add3DTilt('.pricing-card:not(.pricing-featured)');

  // ==========================================
  // ✨ SCROLL REVEAL ANIMATION
  // ==========================================
  const revealElements = document.querySelectorAll(
    '.work-card, .service-card, .pricing-card, .process-step, .faq-item, .stat, .section-header, .about-text, .contact-form'
  );

  revealElements.forEach((el, index) => {
    el.classList.add('reveal');
    if (index % 3 === 1) el.classList.add('reveal-delay-1');
    if (index % 3 === 2) el.classList.add('reveal-delay-2');
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================
  // CONTACT FORM SUBMISSION (Web3Forms)
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.textContent;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      formStatus.className = 'form-status';
      formStatus.textContent = '';

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });

        const result = await response.json();

        if (result.success) {
          formStatus.className = 'form-status success';
          formStatus.textContent = '✓ Thanks! We\'ll get back to you within 24 hours.';
          contactForm.reset();
          
          setTimeout(() => {
            formStatus.className = 'form-status';
            formStatus.textContent = '';
          }, 8000);
        } else {
          throw new Error(result.message || 'Something went wrong.');
        }
      } catch (error) {
        formStatus.className = 'form-status error';
        formStatus.textContent = '✗ Failed to send. Please email us directly at hello@novathexstudio.com';
        console.error('Form submission error:', error);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    });
  }

  // ==========================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = document.querySelector('.nav').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        if (mobileMenuOpen) {
          toggleMobileMenu();
        }
      }
    });
  });

  // ==========================================
  // NAVBAR SCROLL EFFECT + PROGRESS BAR
  // ==========================================
  const nav = document.querySelector('.nav');

  function onScroll() {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 20) {
      nav.style.background = 'rgba(10, 14, 39, 0.85)';
      nav.style.borderBottom = '1px solid rgba(245, 245, 247, 0.1)';
    } else {
      nav.style.background = 'rgba(10, 14, 39, 0.6)';
      nav.style.borderBottom = '1px solid rgba(245, 245, 247, 0.08)';
    }
    
    updateProgress();
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ==========================================
  // MOBILE MENU TOGGLE
  // ==========================================
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navCta = document.querySelector('.nav-cta');
  let mobileMenuOpen = false;

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
    
    if (mobileMenuOpen) {
      navLinks.style.cssText = `
        display: flex;
        position: fixed;
        top: 70px;
        left: 0;
        right: 0;
        flex-direction: column;
        background: rgba(10, 14, 39, 0.98);
        padding: 32px 24px;
        gap: 20px;
        border-bottom: 1px solid rgba(245, 245, 247, 0.08);
        backdrop-filter: blur(20px);
      `;
      
      if (navCta) {
        navCta.style.cssText = `
          display: inline-block;
          position: fixed;
          bottom: 24px;
          left: 24px;
          right: 24px;
          text-align: center;
          z-index: 99;
        `;
      }
      
      document.body.style.overflow = 'hidden';
    } else {
      navLinks.style.cssText = '';
      if (navCta) navCta.style.cssText = '';
      document.body.style.overflow = '';
    }
  }

  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileMenu);
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mobileMenuOpen) {
      toggleMobileMenu();
    }
  });

  // ==========================================
  // PREVENT FORM RESUBMISSION ON REFRESH
  // ==========================================
  if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
  }

  // ==========================================
  // CONSOLE EASTER EGG
  // ==========================================
  console.log(
    '%c novathex• %cstudio %c\n\n%cAI Video Ads. Made Faster. Built to Convert.\n\n%cInterested in working together?\nReach out: hello@novathexstudio.com',
    'background: #0A0E27; color: #00D9FF; font-size: 32px; font-weight: bold; padding: 8px 4px;',
    'background: #0A0E27; color: #F5F5F7; font-size: 32px; font-weight: 400; padding: 8px 4px;',
    '',
    'color: #888; font-size: 13px;',
    'color: #00D9FF; font-size: 13px;'
  );

})();