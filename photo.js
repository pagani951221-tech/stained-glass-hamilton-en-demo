// everything on the page that is not the 3D window
(()=>{const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],root=document.documentElement,world=q('.world'),caps=qa('.caps>li');
// the panel to scale beside a door, and the email
const w=q('#gw'),h=q('#gh'),err=q('#err'),svg=q('#size'),num=e=>{const v=Math.round(+e.value);return v>=100&&v<=3000?v:0};
const draw=()=>{const a=num(w),b=num(h);w.setAttribute('aria-invalid',!a);h.setAttribute('aria-invalid',!b);err.textContent=a&&b?'':'Use a width and a height between 100 and 3000 mm.';if(!a||!b)return;
 const W=810+260+a+20,H=Math.max(1980,b)+40;svg.setAttribute('viewBox',`-10 ${-H} ${W} ${H+14}`);
 svg.innerHTML=`<defs><clipPath id="cp"><rect x="1070" y="${-b-(b<1500?(1980-b)*.42:0)}" width="${a}" height="${b}"/></clipPath></defs><g fill="none" stroke="#24212F" stroke-width="9"><rect x="0" y="-1980" width="810" height="1980" fill="#fff"/><rect x="110" y="-1850" width="590" height="820"/><rect x="110" y="-880" width="590" height="740"/><circle cx="735" cy="-960" r="20" fill="#24212F"/><path d="M-10 0H${W}"/></g>`+(()=>{const y=-b-(b<1500?(1980-b)*.42:0),s=Math.max(a/1,b/1.78),iw=s,ih=s*1.78;return`<image href="img/flat.webp" x="${1070+(a-iw)/2}" y="${y+(b-ih)*.42}" width="${iw}" height="${ih}" clip-path="url(#cp)" preserveAspectRatio="none"/><rect x="1070" y="${y}" width="${a}" height="${b}" fill="none" stroke="#24212F" stroke-width="14"/>`})();
 q('#scale').textContent=`${a} × ${b} mm, beside a door of 810 × 1980 mm.`+(a==270&&b==1000?' Their standard designs are drawn for this size. Changing it costs nothing extra.':' Their standard designs are 270 × 1000 mm, and are redrawn to fit at no extra cost.')};
w.oninput=h.oninput=draw;draw();
q('#form').onsubmit=e=>{e.preventDefault();draw();const a=num(w),b=num(h);if(!a||!b){(a?h:w).focus();return}
 const t=`Hello Dave and Debbie,\n\nThe job: ${q('#job').value}\nWhere it goes: ${q('#place').value}\nGlass size: ${a} x ${b} mm\n\nWhen could we meet?\n`;location.href=`mailto:sgohamilton@outlook.co.nz?subject=${encodeURIComponent('A panel: '+q('#place').value.toLowerCase())}&body=${encodeURIComponent(t)}`;q('#note').textContent='If no email opened, write to sgohamilton@outlook.co.nz or call 0274 534 550.'};
})();

// The change: lead lines are laid over the old picture, and the new one is set into them, one tinted piece of glass after another.
const PV = {
  d: 2000, w: .6,
  swap({ box, a, b, W, H, P, mv, el, copy, poly }) {
    const C = P ? 3 : 5, R = P ? 5 : 3, T = ['#6D9ADB', '#F0B92F', '#D2473C', '#3F9A5C', '#7E68BC', '#EB8A2C', '#BFD8EE'];
    const rnd = (i, j, s) => { const v = Math.sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); };
    // the crossing points of the lead, moved about a little; the ones on the rim stay outside the picture
    const pt = (i, j) => [i == 0 ? -6 : i == C ? W + 6 : (i + (rnd(i, j, 1) - .5) * .62) * W / C, j == 0 ? -6 : j == R ? H + 6 : (j + (rnd(i, j, 2) - .5) * .62) * H / R];
    let d = '';
    for (let i = 0; i < C; i++) for (let j = 0; j < R; j++) {
      const q = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)], X = q.map(p => p[0]), Y = q.map(p => p[1]), x = Math.floor(Math.min(...X)) - 1, y = Math.floor(Math.min(...Y)) - 1, w = Math.max(...X) - x + 2, h = Math.max(...Y) - y + 2;
      d += `M${q.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}Z`;
      const o = (i / C * .6 + (1 - j / R) * .4 + rnd(i, j, 3) * .3) / 1.3, t = .12 + .4 * o, k = el('fxl', box, `left:${x}px;top:${y}px;width:${w}px;height:${h}px;clip-path:${poly(q.map(p => [p[0] - x, p[1] - y]))}`);
      copy(b, k, -x, -y);
      mv(el('fxh', k, `background:linear-gradient(140deg,rgba(255,255,255,.7),transparent 46%),${T[Math.floor(rnd(i, j, 4) * T.length)]}`), { opacity: .93 }, { opacity: 0 }, t + .16, Math.min(1, t + .46), 'ease-in-out');
      mv(k, { transform: `translate(${(rnd(i, j, 5) - .5) * W * .16}px,${-H * (.22 + .2 * rnd(i, j, 6))}px) rotate(${(rnd(i, j, 7) - .5) * 60}deg) scale(1.18)`, opacity: 0 }, { transform: 'none', opacity: 1 }, t, t + .3, 'cubic-bezier(.3,.1,.2,1)');
    }
    const s = Math.max(6, Math.min(W, H) * .011);
    mv(el('fxh', box, '', `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none" stroke-linejoin="round"><path d="${d}" stroke="#1d1a27" stroke-width="${s}"/><path d="${d}" stroke="#9a96a8" stroke-width="${s * .2}" transform="translate(${-s * .16} ${-s * .16})"/></svg>`), [{ opacity: 0, offset: 0 }, { opacity: 1, offset: .16 }, { opacity: 1, offset: .82 }, { opacity: 0, offset: 1 }]);
    return a;
  }
};

// Photo version: one full-screen photograph per stop. Scrolling, the buttons, a sideways swipe or a tap on the picture bring the next one.
// How it changes is the site's own PV.swap: it puts the moving pieces into box and returns the scene that lies underneath; going back plays the same thing backwards.
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], { min, max, abs, round } = Math;
  const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, show = $('.pv'), wall = $('.pw', show), SC = $$('.ps', wall), SAY = $$('.py>*', show), TB = $$('[data-go]', show);
  const N = SC.length - 1, D = PV.d || 1100, EZ = 'cubic-bezier(.66,0,.2,1)';
  let cur = 0, want = 0, busy = false, hold = null, ht = 0, drift = [];
  const el = (c, p, css = '', html = '') => { const e = document.createElement('div'); e.className = c; e.style.cssText = css; e.innerHTML = html; p?.append(e); return e; };
  const poly = P => `polygon(${P.map(p => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`).join(',')})`;

  function prep(a, b, back) {
    const W = wall.clientWidth, H = wall.clientHeight, A = [], box = el('fx');
    box.setAttribute('aria-hidden', 'true');
    // a second copy of a whole scene, in the state it is in now
    const copy = (s, p, x = 0, y = 0) => {
      const c = s.cloneNode(true), t = getComputedStyle($('img', s)).transform;
      c.classList.add('on'); c.style.cssText += `;inset:auto;left:${x}px;top:${y}px;width:${W}px;height:${H}px`;
      $$('img', c).forEach(i => { i.style.transform = t; }); p?.append(c); return c;
    };
    // mv(piece, from, to, start 0..1, end 0..1, easing) or mv(piece, whole list of keyframes)
    const mv = (e, f, to, t0 = 0, t1 = 1, ez = EZ) => {
      let K = f;
      if (!Array.isArray(f)) { K = [{ ...f, offset: 0 }]; if (t0) K.push({ ...f, offset: t0 }); K.at(-1).easing = ez; K.push({ ...to, offset: t1 }); if (t1 < 1) K.push({ ...to, offset: 1 }); }
      A.push(e.animate(K, { duration: D, fill: 'both', direction: back ? 'reverse' : 'normal' })); return e;
    };
    // a window of radius R (css gives its shape) that moves and grows over the picture while scene b stands still behind it; f(0..1) gives x, y from the middle and the scale
    const iris = (R, css, f, t0 = 0, t1 = 1) => {
      const k0 = 2 * R / min(W, H), w = el('fxl', box, `left:${W / 2 - R}px;top:${H / 2 - R}px;width:${2 * R}px;height:${2 * R}px;${css}`), i = el('fxh', w), n = 44, K = [], L = [];
      copy(b, i, W / 2 * -1 + R, H / 2 * -1 + R);
      for (let j = 0; j <= n; j++) {
        const { x = 0, y = 0, s } = f(j / n), g = min(1, s * k0), o = t0 + (t1 - t0) * j / n;
        K.push({ transform: `translate(${x}px,${y}px) scale(${s})`, offset: o }); L.push({ transform: `scale(${min(k0, 1 / s)}) translate(${-x * g}px,${-y * g}px)`, offset: o });
      }
      [K, L].forEach(q => { if (t0) q.unshift({ ...q[0], offset: 0 }); if (t1 < 1) q.push({ ...q.at(-1), offset: 1 }); });
      mv(w, K); mv(i, L); return w;
    };
    // for coverings: scene a is there until the middle, then it is gone
    const till = (t = .5) => mv(copy(a, box), [{ opacity: 1, offset: 0 }, { opacity: 1, offset: t }, { opacity: 0, offset: t }, { opacity: 0, offset: 1 }]);
    const under = PV.swap({ box, a, b, W, H, P: W < H, copy, mv, el, poly, till, iris });
    if (!back && under == b) {
      $$('img', b).forEach(i => mv(i, { transform: 'scale(1.12)' }, { transform: 'none' }, .1, 1, 'cubic-bezier(.2,.6,.2,1)'));
      $$('.pt', b).forEach((e, i) => mv(e, { translate: '0 .4em', opacity: 0 }, { translate: '0 0', opacity: 1 }, min(.6, (PV.w ?? .4) + .08 * i), 1, 'cubic-bezier(.2,.7,.2,1)'));
    }
    return { box, A, under };
  }
  async function swing(a, b, back) {
    const { box, A, under } = prep(a, b, back);
    under.classList.add('on'); wall.append(box); (under == b ? a : b).classList.remove('on');
    await Promise.all(A.map(x => x.finished));
    (back ? a : b).classList.add('on'); (back ? b : a).classList.remove('on'); A.forEach(x => x.cancel()); box.remove();
  }
  const ready = s => Promise.race([Promise.all($$('img', s).map(m => { m.loading = 'eager'; return m.decode().catch(() => { }); })), new Promise(r => setTimeout(r, 900))]);
  const ui = i => {
    show.dataset.i = i;
    const s = SC[i].style;
    document.documentElement.style.setProperty('--hk', s.getPropertyValue('--h') || s.getPropertyValue('--k'));
    SAY.forEach((e, k) => e.classList.toggle('on', k == i));
    TB.forEach(e => e.setAttribute('aria-pressed', e.dataset.go == i));
    dispatchEvent(new CustomEvent('stop', { detail: i }));
  };
  // while a picture stands still the camera moves in a little
  const live = () => { drift.forEach(d => d.cancel()); if (!RM) drift = $$('img', SC[cur]).map(i => i.animate([{ transform: 'none' }, { transform: 'scale(1.05)' }], { duration: 9000, easing: 'cubic-bezier(.35,0,.65,1)', fill: 'forwards' })); };
  async function go(i) {
    want = i; ui(i); if (busy) return; busy = true;
    while (cur != want) {
      const a = cur, b = want;
      await ready(SC[b]);
      if (!RM) await swing(SC[min(a, b)], SC[max(a, b)], b < a);
      cur = b; SC.forEach((s, k) => s.classList.toggle('on', k == b)); live();
    }
    busy = false;
  }
  // with a wall after the pictures (.up) the last picture stays one screen longer, for the wall to come up over it
  const span = () => show.offsetHeight - innerHeight * (show.classList.contains('up') ? 2 : 1), at = () => round(min(1, max(0, (scrollY - show.offsetTop) / span())) * N);
  // a button goes straight to its picture; the scroll position follows without playing the ones in between
  const jump = i => {
    hold = show.offsetTop + span() * i / N; clearTimeout(ht); ht = setTimeout(() => { hold = null; }, 1800);
    scrollTo({ top: hold, behavior: RM ? 'instant' : 'smooth' }); go(i);
  };
  addEventListener('scroll', () => {
    if (hold != null) { if (abs(scrollY - hold) < 3) hold = null; return; }
    const i = at(); if (i != want) go(i);
  }, { passive: true });
  ['wheel', 'touchstart'].forEach(e => addEventListener(e, () => { hold = null; }, { passive: true }));
  TB.forEach(b => b.addEventListener('click', () => jump(+b.dataset.go)));
  let x0 = 0, y0 = 0;
  wall.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
  wall.addEventListener('pointerup', e => {
    if (e.button || e.target.closest('a,button,label')) return;
    const x = e.clientX - x0, y = e.clientY - y0, i = abs(x) > 44 && abs(x) > 1.4 * abs(y) ? want - Math.sign(x) : abs(x) + abs(y) < 9 ? want + 1 : want;
    if (i != want && i >= 0 && i <= N) jump(i);
  });
  // the first time such layers are drawn costs a hitch: draw the middle of one change once, almost transparent, right after loading
  addEventListener('load', async () => {
    for (const s of SC) await ready(s);
    $$('.wk img').forEach(i => { if (i.offsetParent) i.loading = 'eager'; });   // not the wall for the other orientation
    if (RM || busy || cur) return;
    const { box, A } = prep(SC[0], SC[1]);
    box.style.opacity = .004;
    A.forEach(x => { if (box.contains(x.effect.target)) { x.pause(); x.currentTime = D * .45; } else x.cancel(); });
    wall.append(box); setTimeout(() => { A.forEach(x => x.cancel()); box.remove(); }, 250);
  });
  ui(0); live(); if (at()) go(at());
})();
