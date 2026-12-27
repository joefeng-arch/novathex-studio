// 首屏的 15 秒分镜动画、联系表单
(() => {
  const scenes = [...document.querySelectorAll('.sc')], bars = [...document.querySelectorAll('.bars b')], len = [3, 5, 4, 3], btn = document.getElementById('toggle');
  if (scenes.length) {
    let t = 0, last = 0, playing = !matchMedia('(prefers-reduced-motion: reduce)').matches, seen = true;
    const icon = () => { btn.innerHTML = playing ? '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M4 2h4v16H4zM12 2h4v16h-4z"/></svg>' : '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M4 2l13 8-13 8z"/></svg>'; btn.setAttribute('aria-label', playing ? 'Pause the example' : 'Play the example'); };
    const draw = () => { let left = t; let now = 0; len.forEach((d, i) => { bars[i].style.width = Math.max(0, Math.min(1, left / d)) * 100 + '%'; if (left >= 0) now = i; left -= d; }); scenes.forEach((s, i) => s.classList.toggle('on', i === now)); };
    const step = (n) => { if (playing && seen) { t = (t + Math.min(0.1, (n - last) / 1000)) % 15; draw(); } last = n; requestAnimationFrame(step); };
    btn.addEventListener('click', () => { playing = !playing; icon(); });
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(document.querySelector('.phone'));
    icon(); draw(); requestAnimationFrame(step);
  }
  const form = document.getElementById('contactForm'), status = document.getElementById('formStatus');
  if (form) form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const send = form.querySelector('button[type=submit]');
    send.disabled = true; send.textContent = 'Sending…'; status.textContent = '';
    try {
      const r = await (await fetch('https://api.web3forms.com/submit', { method: 'POST', body: new FormData(form) })).json();
      if (!r.success) throw new Error(r.message);
      form.reset(); status.textContent = 'Sent. We’ll reply within one working day.';
    } catch { status.textContent = 'That didn’t send. Your text is still here. Please email hello@novathexstudio.com instead.'; }
    send.disabled = false; send.textContent = 'Send brief';
  });
})();
