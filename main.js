// =============================================
// AGENTIZA — Main JS
// =============================================

// --- Nav scroll effect ---
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// --- Mobile nav toggle ---
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

navToggle.addEventListener('click', () => {
  navMobile.classList.toggle('open');
});

// Close mobile nav on link click
navMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navMobile.classList.remove('open'));
});

// --- Scroll reveal ---
const revealEls = document.querySelectorAll(
  '.problem-card, .service-card, .process__step, .result-card, ' +
  '.hero__badge, .hero__title, .hero__subtitle, .hero__actions, .hero__stats, ' +
  '.section-header, .contact__info, .contact__form, .cta-banner__inner'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));

// --- Staggered card animations ---
document.querySelectorAll('.problems__grid, .services__grid, .results__grid').forEach(grid => {
  grid.querySelectorAll('.reveal').forEach((card, i) => {
    card.style.transitionDelay = `${i * 80}ms`;
  });
});

// --- Contact form — Formspree fetch ---
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const submitBtn = document.getElementById('contactSubmit');
  const formError = document.getElementById('formError');

  function showFormError(msg) {
    formError.textContent = msg;
    formError.classList.add('visible');
  }

  function hideFormError() {
    formError.classList.remove('visible');
  }

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideFormError();
    if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }

    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    try {
      const res = await fetch('https://formspree.io/f/xnjwdrpb', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(contactForm)
      });

      if (res.ok) {
        contactForm.innerHTML = `
          <div style="text-align:center;padding:48px 24px;display:flex;flex-direction:column;align-items:center;gap:16px;">
            <div style="font-size:3rem;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);border-radius:50%;width:80px;height:80px;display:flex;align-items:center;justify-content:center;">✓</div>
            <h3 style="font-size:1.3rem;font-weight:700;">Mensaje recibido</h3>
            <p style="color:var(--color-muted);font-size:0.95rem;max-width:320px;line-height:1.6;">Te respondemos en menos de 24 horas para coordinar una llamada.</p>
          </div>`;
      } else {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        showFormError('No se pudo enviar el mensaje. Por favor intentá de nuevo.');
      }
    } catch {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      showFormError('Error de conexión. Verificá tu internet e intentá de nuevo.');
    }
  });
}

// --- Animated counters ---
function animateCount(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const start = performance.now();
  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target).toLocaleString('es');
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString('es');
  };
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.count-up').forEach(el => counterObserver.observe(el));

// --- Reveal dashboard and hero visual ---
document.querySelectorAll('.hero__visual, .wa-hero__visual, .dashboard, .phone-wrap').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// --- Result bar fills ---
document.querySelectorAll('.result-card').forEach(card => {
  const bars = card.querySelectorAll('.result-card__bar-fill');
  const barObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        bars.forEach(b => { b.style.width = b.dataset.width || '100%'; });
        barObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  barObserver.observe(card);
});

// --- Problem card checkboxes ---
const prob1 = document.getElementById('prob1');
const msg1  = document.getElementById('msg1');
if (prob1 && msg1) {
  prob1.addEventListener('change', () => {
    msg1.classList.toggle('visible', prob1.checked);
  });
}

const prob2 = document.getElementById('prob2');
const msg2  = document.getElementById('msg2');
if (prob2 && msg2) {
  prob2.addEventListener('change', () => {
    msg2.classList.toggle('visible', prob2.checked);
  });
}

const prob3 = document.getElementById('prob3');
const msg3  = document.getElementById('msg3');
if (prob3 && msg3) {
  prob3.addEventListener('change', () => {
    msg3.classList.toggle('visible', prob3.checked);
  });
}

// --- Active nav link tracking ---
const navSections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav__links a[href^="#"]');

const activeSectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.35, rootMargin: '-80px 0px -40% 0px' });

navSections.forEach(section => activeSectionObserver.observe(section));

// --- Smooth scroll for anchor links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
