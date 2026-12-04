/* Jícara / The Good Cup — site behaviour. No dependencies. */
{
const ANIM = [1, 2, 3, 6, 7, 8, 9, 11, 12]; // "THE GOOD CUP - animated N" stills
const animSrc = n => `assets/anim/a${String(n).padStart(2, '0')}.webp`;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- Inicio: cup closes in steps as you scroll ---- */
const scrolly = document.querySelector('.scrolly');
if (scrolly) {
  const view = scrolly.querySelector('.cupview');
  const imgs = ANIM.map((n, i) => {
    const im = new Image();
    im.src = animSrc(n); im.alt = ''; im.decoding = 'async';
    if (i === 0) im.className = 'on';
    view.appendChild(im);
    return im;
  });
  const fill = scrolly.querySelector('.meter b');
  let cur = 0;
  const update = () => {
    const r = scrolly.getBoundingClientRect();
    const total = scrolly.offsetHeight - innerHeight;
    const p = reduce ? 1 : Math.max(0, Math.min(1, -r.top / Math.max(1, total * .85)));
    const i = Math.min(imgs.length - 1, Math.floor(p * imgs.length));
    if (i !== cur) { imgs[cur].classList.remove('on'); imgs[i].classList.add('on'); cur = i; }
    if (fill) fill.style.width = (p * 100) + '%';
    scrolly.classList.toggle('done', p > .92);
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
}

/* ---- Productos: tap to close in 3 steps (stills 3, 6, 8, 11) ---- */
const closer = document.querySelector('.closer');
if (closer) {
  const imgs = [...closer.querySelectorAll('img')];
  const steps = [...document.querySelectorAll('.steps li')];
  const bars = [...document.querySelectorAll('.bar3 i')];
  const tap = closer.querySelector('.tap');
  let step = 0;
  const render = () => {
    imgs.forEach((im, i) => im.classList.toggle('on', i === step));
    steps.forEach((li, i) => li.classList.toggle('on', i < step));
    bars.forEach((b, i) => b.classList.toggle('on', i < step));
    tap.textContent = step < 3 ? `Tocá para cerrar · paso ${step + 1} de 3` : 'Listo · tocá para abrir de nuevo';
    closer.setAttribute('aria-label', step < 3 ? `Cerrar el vaso: paso ${step + 1} de 3` : 'Vaso cerrado. Volver a abrir');
  };
  closer.addEventListener('click', () => { step = step < 3 ? step + 1 : 0; render(); });
  render();
}

/* ---- Productos: Usos carousel ---- */
document.querySelectorAll('[data-carousel]').forEach(c => {
  const track = c.querySelector('.track');
  const go = dir => { const s = track.querySelector('figure'); track.scrollBy({ left: dir * (s.getBoundingClientRect().width + 16), behavior: reduce ? 'auto' : 'smooth' }); };
  c.querySelector('[data-prev]').addEventListener('click', () => go(-1));
  c.querySelector('[data-next]').addEventListener('click', () => go(1));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
});

/* ---- Impacto: cost savings picker ---- */
const cost = document.querySelector('[data-cost]');
if (cost) {
  const out = cost.querySelector('.pct span');
  const btns = [...cost.querySelectorAll('.picker button')];
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.setAttribute('aria-pressed', x === b));
    out.textContent = b.dataset.pct;
  }));
}

/* ---- Productos: white / kraft size line-up ---- */
const seg = document.querySelector('[data-finish]');
if (seg) {
  seg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    document.querySelectorAll('.lineup img[data-oz]').forEach(img => { img.src = `assets/cups/${b.dataset.v}-${img.dataset.oz}oz.webp`; });
  });
}

/* ---- Impacto: plastic calculator ---- */
const calc = document.querySelector('[data-calc]');
if (calc) {
  const G_PER_CUP = 4.325; // 3.5 g lid + 0.825 g coating, 12 oz average
  const vols = [1e6, 5e6, 10e6, 25e6, 50e6];
  const labels = ['1 millón', '5 millones', '10 millones', '25 millones', '50 millones'];
  const range = calc.querySelector('input[type=range]');
  const out = calc.querySelector('[data-kg]');
  const lab = calc.querySelector('[data-vol]');
  const btns = [...calc.querySelectorAll('.stops button')];
  const fmt = new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 });
  const set = i => {
    range.value = i;
    out.textContent = fmt.format(vols[i] * G_PER_CUP / 1000);
    lab.textContent = labels[i];
    range.setAttribute('aria-valuetext', `${labels[i]} de vasos`);
    btns.forEach((b, k) => b.setAttribute('aria-pressed', k === +i));
  };
  range.addEventListener('input', () => set(+range.value));
  btns.forEach((b, k) => b.addEventListener('click', () => set(k)));
  set(+range.value);
}

/* ---- Contacto: form ---- */
const form = document.querySelector('form[data-form]');
if (form) {
  const status = form.querySelector('.status');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const endpoint = form.dataset.endpoint;
    status.hidden = false;
    if (!endpoint) {
      status.textContent = 'Vista previa: el formulario todavía no está conectado, así que este mensaje no se envió. Escribinos a info@jicarasoluciones.com o por WhatsApp.';
      return;
    }
    status.textContent = 'Enviando…';
    try {
      const r = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw 0;
      form.reset();
      status.textContent = '¡Gracias! Recibimos tu mensaje y te respondemos en un día hábil.';
    } catch {
      status.textContent = 'No pudimos enviar el formulario. Escribinos a info@jicarasoluciones.com o por WhatsApp.';
    }
  });
}
}
