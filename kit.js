/* Small helpers shared by every template, plus the dock back to the gallery. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const money = (n, c = '$') => c + Math.round(n).toLocaleString('en-US');

/* scroll: fn(p) with p from 0 to 1. pin() runs while a tall section holds a sticky child; pass() while an element crosses the screen. */
const jobs = [];
let queued = false;
const runJobs = () => { queued = false; for (const j of jobs) j(); };
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(runJobs); } };
addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue);
const pin = (el, fn) => { const j = () => { const r = el.getBoundingClientRect(); fn(clamp(-r.top / Math.max(1, r.height - innerHeight))); }; jobs.push(j); j(); };
const pass = (el, fn) => { const j = () => { const r = el.getBoundingClientRect(); fn(clamp((innerHeight - r.top) / (innerHeight + r.height))); }; jobs.push(j); j(); };

/* a seeded ridge line, for hills, waves and terrain */
const ridge = (seed, base, amp, w = 1200, h = 700, step = 20) => {
  let d = `M0 ${h}`;
  for (let x = 0; x <= w; x += step) {
    const y = base - amp * (Math.sin(x * .0043 + seed) * .55 + Math.sin(x * .0113 + seed * 2.7) * .28 + Math.sin(x * .031 + seed * 5.1) * .1);
    d += `L${x} ${y.toFixed(1)}`;
  }
  return d + `L${w} ${h}Z`;
};

/* demo forms */
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target; let m = $('.sent', f);
  if (!m) { m = document.createElement('p'); m.className = 'sent'; m.setAttribute('role', 'status'); m.style.marginTop = '12px'; f.append(m); }
  m.textContent = f.dataset.done || 'This is a demo form. On your site it goes to your inbox.';
});

/* dock */
{
  const id = location.pathname.split('/').pop().replace('.html', ''), i = TEMPLATES.findIndex(t => t.id === id), n = TEMPLATES.length;
  const at = k => TEMPLATES[(k + n) % n];
  const d = document.createElement('nav'); d.id = 'dock'; d.setAttribute('aria-label', 'Template gallery');
  const arrow = p => `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
  d.innerHTML = `<a href="../index.html#templates" data-go="close">All templates</a>
    <a href="${at(i - 1).id}.html" data-go="${at(i - 1).id}" aria-label="Previous template: ${at(i - 1).name}">${arrow('M12 4l-6 6 6 6')}</a>
    <a href="${at(i + 1).id}.html" data-go="${at(i + 1).id}" aria-label="Next template: ${at(i + 1).name}">${arrow('M8 4l6 6-6 6')}</a>
    <span class="note">Sample content</span>
    <a class="use" href="../index.html#build-${id}" data-go="use">Use this design</a>`;
  document.body.append(d);
  d.addEventListener('click', e => {
    const a = e.target.closest('a');
    /* inside the gallery's full-screen viewer, ask the gallery to move; opened alone, the links work as they are */
    if (a && window.name === 'pp-view') { e.preventDefault(); parent.postMessage({ pp: a.dataset.go, from: id }, '*'); }
  });
  if (window.name === 'pp-view') addEventListener('keydown', e => { if (e.key === 'Escape') parent.postMessage({ pp: 'close', from: id }, '*'); });
  $$('a[href="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0 }); }));
}
