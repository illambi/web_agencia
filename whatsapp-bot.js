// =============================================
// AGENTIZA — WhatsApp Bot Page JS
// =============================================

// --- Contact form ---
const form = document.getElementById('contactForm');
if (form) {
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    await new Promise(r => setTimeout(r, 1800));

    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;

    form.innerHTML = `
      <div style="
        text-align: center;
        padding: 48px 24px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
      ">
        <div style="
          font-size: 2.5rem;
          background: rgba(37,211,102,0.1);
          border: 1px solid rgba(37,211,102,0.3);
          border-radius: 50%;
          width: 80px; height: 80px;
          display: flex; align-items: center; justify-content: center;
        ">✓</div>
        <h3 style="font-size: 1.3rem; font-weight: 700;">¡Perfecto! Ya recibimos tu mensaje</h3>
        <p style="color: var(--color-muted); font-size: 0.95rem; max-width: 320px; line-height: 1.6;">
          Te contactamos en menos de 24hs por WhatsApp para mostrarte cómo quedaría el bot para tu negocio.
        </p>
      </div>
    `;
  });
}
