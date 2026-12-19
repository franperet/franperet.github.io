// Escritorio clásico (index.html): el marco es un escritorio de los de antes y la web
// de siempre (portfolio.html) ya está abierta en una ventana, lista para recorrer
// bajando. Lee js/data.js.
(() => {
  const data = PORTFOLIO;
  const profile = data.profile;
  const links = profile.links || {};
  const photo = profile.photo || data.about.photo;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phoneQuery = matchMedia('(max-width: 759px), (max-height: 499px)');
  const isPhone = () => phoneQuery.matches;
  const byId = id => document.getElementById(id);
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  const SECTIONS = [
    { id: 'inicio', label: 'Inicio', art: 'home' },
    { id: 'proyectos', label: 'Proyectos', art: 'folder' },
    { id: 'habilidades', label: 'Habilidades', art: 'tools' },
    { id: 'trayectoria', label: 'Trayectoria', art: 'cap' },
    { id: 'sobre-mi', label: 'Sobre mí', art: 'photo' },
    { id: 'contacto', label: 'Contacto', art: 'mail' }
  ];

  function h(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value === false || value == null) continue;
      if (key === 'class') node.className = value;
      else if (key === 'html') node.innerHTML = value;
      else if (key === 'style') node.style.cssText = value;
      else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? '' : value);
    }
    for (const child of children.flat(Infinity)) {
      if (child == null || child === false) continue;
      node.append(child instanceof Node ? child : String(child));
    }
    return node;
  }

  // ---------- Íconos, dibujados para este escritorio ----------

  let uid = 0;
  const grad = (stops, vertical = true) => {
    const id = `g${++uid}`;
    return [id, `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`];
  };
  const svg48 = (defs, body) => `<svg viewBox="0 0 48 48" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`;

  const GLYPHS = {
    github: '<path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/>',
    linkedin: '<path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12M7.12 20.45H3.56V9h3.56z"/>',
    discord: '<path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52l-.61 1.25a18.3 18.3 0 0 0-5.49 0 12.6 12.6 0 0 0-.62-1.25 19.7 19.7 0 0 0-4.88 1.52C.53 9.05-.32 13.58.1 18.06a19.9 19.9 0 0 0 5.99 3.03c.48-.66.91-1.36 1.27-2.09a12.9 12.9 0 0 1-1.9-.9l.46-.36c3.93 1.8 8.18 1.8 12.06 0l.47.36c-.6.36-1.24.66-1.9.9.37.73.79 1.43 1.27 2.09a19.8 19.8 0 0 0 6-3.03c.5-5.18-.84-9.67-3.55-13.69M8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42s.96-2.42 2.16-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.96 2.42-2.16 2.42m7.97 0c-1.18 0-2.15-1.09-2.15-2.42s.95-2.42 2.15-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.95 2.42-2.16 2.42"/>',
    itch: '<path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><path d="M17.32 5H6.68a4 4 0 0 0-3.98 3.59C2.6 9.42 2 14.46 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.41-1.41A2 2 0 0 1 9.83 16h4.34a2 2 0 0 1 1.41.59L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.55-.6-6.58-.69-7.26A4 4 0 0 0 17.32 5z"/>'
  };

  // Cuadrado de marca con brillo arriba, como los íconos de la época
  function brandTile(bg, glyph, stroked = false) {
    const [g, gd] = grad([[0, 'rgba(255,255,255,.55)'], [1, 'rgba(255,255,255,0)']]);
    const paint = stroked
      ? 'fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"'
      : 'fill="#fff"';
    return svg48(gd,
      `<rect x="5" y="5" width="38" height="38" rx="8" fill="${bg}" stroke="rgba(0,0,0,.35)"/>` +
      `<svg x="12" y="12" width="24" height="24" viewBox="0 0 24 24" ${paint}>${glyph}</svg>` +
      `<path d="M6 13a7 7 0 0 1 7-7h22a7 7 0 0 1 7 7v3.5c-10 4.5-26 4.5-36 0z" fill="url(#${g})"/>`);
  }

  const firstCover = (data.projects.find(p => p.cover || p.images?.[0]) || {});
  const ART = {
    folder() {
      const [b, bd] = grad([[0, '#f6d27a'], [1, '#d99f33']]);
      const [f, fd] = grad([[0, '#fdeaa9'], [0.5, '#f6cf63'], [1, '#e8b240']]);
      const cover = firstCover.cover || firstCover.images?.[0];
      return svg48(bd + fd,
        `<path d="M4 11a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v24a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="url(#${b})" stroke="#a8781a"/>` +
        (cover ? `<g transform="rotate(-7 24 18)"><rect x="11" y="8" width="26" height="18" fill="#fff" stroke="#8a8a8a" stroke-width=".8"/><image href="${cover}" x="12.2" y="9.2" width="23.6" height="15.6" preserveAspectRatio="xMidYMid slice"/></g>` : '') +
        `<path d="M3.5 21a3 3 0 0 1 3-3h35a3 3 0 0 1 3 3l-1.6 17.2a3 3 0 0 1-3 2.8H8.1a3 3 0 0 1-3-2.8z" fill="url(#${f})" stroke="#b8861c"/>` +
        '<path d="M7 21.5h34" stroke="#fff6d6" stroke-opacity=".85"/>');
    },
    tools() {
      const [r, rd] = grad([[0, '#ef5a43'], [0.55, '#cf3424'], [1, '#9e2116']]);
      const [l, ld] = grad([[0, '#f78268'], [1, '#d23d2b']]);
      return svg48(rd + ld,
        '<path d="M17 17v-4.5a2.5 2.5 0 0 1 2.5-2.5h9a2.5 2.5 0 0 1 2.5 2.5V17" fill="none" stroke="#56606b" stroke-width="3"/>' +
        `<rect x="5" y="17" width="38" height="24" rx="3" fill="url(#${r})" stroke="#7a170e"/>` +
        `<rect x="5" y="17" width="38" height="8" rx="3" fill="url(#${l})" stroke="#7a170e"/>` +
        '<rect x="20.5" y="22" width="7" height="6" rx="1.2" fill="#eef1f4" stroke="#6b7580"/>');
    },
    cap() {
      const [t, td] = grad([[0, '#535b70'], [1, '#22262f']]);
      return svg48(td,
        '<path d="M12 22v9c0 3.3 5.4 6 12 6s12-2.7 12-6v-9" fill="#353a47" stroke="#14171d"/>' +
        `<path d="M24 9 45 18.5 24 28 3 18.5z" fill="url(#${t})" stroke="#14171d" stroke-linejoin="round"/>` +
        '<path d="M24 18.5 40 22v11" fill="none" stroke="#f2b84b" stroke-width="1.8"/>' +
        '<path d="M38.2 33h3.6l1 6h-5.6z" fill="#f2b84b" stroke="#b9862b" stroke-width=".8"/>');
    },
    pdf() {
      const [p, pd] = grad([[0, '#ffffff'], [1, '#e2e7ee']]);
      return svg48(pd,
        `<path d="M10 4h19l10 10v30H10z" fill="url(#${p})" stroke="#7d8896"/>` +
        '<path d="M29 4v10h10" fill="#dfe5ec" stroke="#7d8896" stroke-linejoin="round"/>' +
        '<path d="M15 19h18M15 24h18M15 29h12" stroke="#9fb1c6" stroke-width="2"/>' +
        '<rect x="6" y="32" width="25" height="11" rx="2" fill="#d4372b" stroke="#9c2218" stroke-width=".8"/>' +
        '<text x="18.5" y="40.3" text-anchor="middle" font-family="Tahoma, Verdana, sans-serif" font-size="7.6" font-weight="700" fill="#fff">PDF</text>');
    },
    mail() {
      const [e, ed] = grad([[0, '#ffffff'], [1, '#d6e1f1']]);
      return svg48(ed,
        `<rect x="4" y="11" width="40" height="27" rx="3" fill="url(#${e})" stroke="#4d73b3"/>` +
        '<path d="M5.5 36.5 19.5 24M42.5 36.5 28.5 24" stroke="#a9bddf" stroke-width="1.5"/>' +
        '<path d="M5.5 13.5 24 28l18.5-14.5" fill="none" stroke="#4d73b3" stroke-width="2" stroke-linejoin="round"/>');
    },
    home() {
      const [w, wd] = grad([[0, '#fdf6e3'], [1, '#e3d5b0']]);
      const [r, rd] = grad([[0, '#ec6d50'], [1, '#b8361f']]);
      return svg48(wd + rd,
        `<path d="M9 22v19h30V22" fill="url(#${w})" stroke="#8c7a52"/>` +
        `<path d="M4.5 24 24 7.5 43.5 24" fill="none" stroke="url(#${r})" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>` +
        '<rect x="20" y="28" width="8" height="13" fill="#3b6fd0" stroke="#24478f"/>' +
        '<rect x="12.5" y="26" width="5" height="5" fill="#a8d0f5" stroke="#6b84a8"/><rect x="30.5" y="26" width="5" height="5" fill="#a8d0f5" stroke="#6b84a8"/>');
    },
    trash() {
      const [b, bd] = grad([[0, '#eef3f8'], [0.5, '#cfdbe7'], [1, '#a5b9cd']], false);
      return svg48(bd,
        `<path d="M11 14h26l-2.6 27.2a2.5 2.5 0 0 1-2.5 2.3H16.1a2.5 2.5 0 0 1-2.5-2.3z" fill="url(#${b})" stroke="#5f738a"/>` +
        '<path d="M18.5 19l1 20M24 19v20M29.5 19l-1 20" stroke="#8399b0" stroke-width="1.4"/>' +
        '<rect x="8" y="9" width="32" height="6" rx="2" fill="#e4ecf4" stroke="#5f738a"/>');
    },
    info() {
      const [g, gd] = grad([[0, '#79aef7'], [1, '#1a4fc4']]);
      return svg48(gd,
        `<circle cx="24" cy="24" r="19" fill="url(#${g})" stroke="#123a96"/>` +
        '<circle cx="24" cy="15" r="3" fill="#fff"/><path d="M24 21.5v13" stroke="#fff" stroke-width="5" stroke-linecap="round"/>');
    },
    pad() {
      const [g, gd] = grad([[0, '#e9edf2'], [1, '#aab3bf']]);
      return svg48(gd,
        `<path d="M14 15h20a9 9 0 0 1 8.8 10.9l-1.5 6.9a4 4 0 0 1-6.8 1.9L31 31H17l-3.5 3.7a4 4 0 0 1-6.8-1.9l-1.5-6.9A9 9 0 0 1 14 15z" fill="url(#${g})" stroke="#3d4450"/>` +
        '<path d="M14 20v8M10 24h8" stroke="#2b2f3a" stroke-width="2.6" stroke-linecap="round"/>' +
        '<circle cx="32" cy="22" r="2.3" fill="#d63a2f"/><circle cx="36.5" cy="26.5" r="2.3" fill="#2e8b3e"/>');
    },
    power() {
      const [g, gd] = grad([[0, '#f39a7d'], [0.5, '#df5530'], [1, '#bf3815']]);
      return svg48(gd,
        `<rect x="5" y="5" width="38" height="38" rx="7" fill="url(#${g})" stroke="#fff" stroke-width="2"/>` +
        '<path d="M17.5 17a10 10 0 1 0 13 0" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M24 12v11" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>');
    },
    restart() {
      const [g, gd] = grad([[0, '#8edb85'], [0.5, '#3fae47'], [1, '#2a8a33']]);
      return svg48(gd,
        `<rect x="5" y="5" width="38" height="38" rx="7" fill="url(#${g})" stroke="#fff" stroke-width="2"/>` +
        '<path d="M32.5 19.5a10 10 0 1 0 1.5 7.5" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M34 12v8.5h-8.5" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>');
    },
    next() {
      const [g, gd] = grad([[0, '#7fd56f'], [1, '#2a8a2e']]);
      return svg48(gd,
        `<circle cx="24" cy="24" r="19" fill="url(#${g})" stroke="#1d6e24"/>` +
        '<path d="M15 24h16M24 16l8 8-8 8" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>');
    },
    // La marca del portfolio: el azul noche y el celeste de la web, dentro del marco clásico
    fp() {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="5" fill="#0d1828" stroke="#7fb4f2" stroke-width="1.6"/><text x="12" y="15.8" text-anchor="middle" font-family="Tahoma, Verdana, sans-serif" font-size="9.5" font-weight="700" fill="#7fb4f2">FP</text></svg>';
    },
    itch: () => brandTile('#fa5c5c', GLYPHS.itch, true),
    github: () => brandTile('#24292f', GLYPHS.github),
    linkedin: () => brandTile('#0a66c2', GLYPHS.linkedin),
    discord: () => brandTile('#5865f2', GLYPHS.discord)
  };

  function art(name, extra = '') {
    if (name === 'photo') {
      return photo
        ? h('span', { class: `ico ico--photo ${extra}` }, h('img', { src: photo, alt: '' }))
        : art('info', extra);
    }
    return h('span', { class: `ico ${extra}`, html: (ART[name] || ART.info)() });
  }

  const CONTROL = {
    min: '<svg viewBox="0 0 13 13" aria-hidden="true"><path d="M3 10h5" stroke="#fff" stroke-width="2.6"/></svg>',
    max: '<svg viewBox="0 0 13 13" aria-hidden="true"><rect x="2.2" y="2.2" width="8.6" height="8.6" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M2.2 3.2h8.6" stroke="#fff" stroke-width="2.4"/></svg>',
    restore: '<svg viewBox="0 0 13 13" aria-hidden="true"><rect x="1.7" y="4.7" width="6.6" height="6.6" fill="none" stroke="#fff" stroke-width="1.3"/><path d="M1.7 5.5h6.6" stroke="#fff" stroke-width="2"/><path d="M4.7 4.4V1.7h6.6v6.6H8.6" fill="none" stroke="#fff" stroke-width="1.3"/><path d="M4.7 2.5h6.6" stroke="#fff" stroke-width="2"/></svg>',
    close: '<svg viewBox="0 0 13 13" aria-hidden="true"><path d="M3 3l7 7M10 3l-7 7" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5 4.8 9 10 3" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    x: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 2l6 6M8 2 2 8" stroke="currentColor" stroke-width="1.6"/></svg>'
  };

  const socials = () => [
    links.itch && { label: 'itch.io', art: 'itch', url: links.itch },
    links.github && { label: 'GitHub', art: 'github', url: links.github },
    links.linkedin && { label: 'LinkedIn', art: 'linkedin', url: links.linkedin },
    links.discord && { label: 'Discord', art: 'discord', url: links.discord, sub: 'Perfil de Discord' }
  ].filter(Boolean).map(s => ({ ...s, sub: s.sub || prettyUrl(s.url) }));

  function prettyUrl(url) {
    try {
      const u = new URL(url);
      return (u.host.replace(/^www\./, '') + u.pathname).replace(/\/$/, '');
    } catch {
      return url;
    }
  }

  function downloadCV() {
    const a = h('a', { href: profile.cv, download: 'Francisco-Peret-CV.pdf' });
    document.body.append(a);
    a.click();
    a.remove();
  }

  // ---------- La ventana con la web adentro ----------

  const win = byId('win');
  const frame = byId('frame');
  const task = byId('task');
  const btnMax = byId('btn-max');
  const state = { mode: 'closed', max: false, moved: false, box: null, statusBar: true };
  const deskHeight = () => byId('desktop').getBoundingClientRect().height;

  byId('win-icon').append(art('fp'));
  byId('task-icon').append(art('fp'));
  byId('start-mark').append(art('fp'));
  byId('btn-min').innerHTML = CONTROL.min;
  byId('btn-close').innerHTML = CONTROL.close;

  function defaultBox() {
    const W = innerWidth;
    const H = deskHeight();
    const left = 100;
    // Margen a la derecha para que la papelera quede a la vista
    const w = Math.min(W - left - 96, 1240);
    return { x: Math.max(left, Math.round((W - w) / 2)), y: 12, w, h: H - 12 - 16 };
  }

  function applyBox() {
    const { x, y, w, h: hgt } = state.box;
    Object.assign(win.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${hgt}px` });
  }

  function setMax(on) {
    state.max = on;
    win.classList.toggle('is-max', on);
    btnMax.innerHTML = on ? CONTROL.restore : CONTROL.max;
    btnMax.setAttribute('aria-label', on ? 'Restaurar' : 'Maximizar');
  }

  function setActive(on) {
    win.classList.toggle('is-inactive', !on);
    task.classList.toggle('is-active', on && state.mode === 'normal');
  }

  // Se oculta con visibility y no con display: así la web de adentro conserva su tamaño
  // y la posición donde la dejaste al minimizar o cerrar.
  function show({ from = 'scale' } = {}) {
    const was = state.mode;
    state.mode = 'normal';
    win.classList.remove('is-gone');
    task.hidden = false;
    setActive(true);
    if (reduceMotion || was === 'normal' || from === 'none') return;
    if (from === 'task') {
      win.animate([{ transform: toTask(), opacity: 0.2 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.2,.8,.3,1)' });
    } else {
      win.animate([{ opacity: 0, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.3,1)' });
    }
  }

  function toTask() {
    const r = win.getBoundingClientRect();
    const t = task.getBoundingClientRect();
    return `translate(${t.left + t.width / 2 - (r.left + r.width / 2)}px, ${t.top + t.height / 2 - (r.top + r.height / 2)}px) scale(${clamp(t.width / r.width, 0.05, 1)}, ${clamp(t.height / r.height, 0.03, 1)})`;
  }

  function minimize() {
    if (state.mode !== 'normal') return;
    state.mode = 'min';
    closeMenus();
    task.classList.remove('is-active');
    const done = () => { if (state.mode === 'min') win.classList.add('is-gone'); };
    if (reduceMotion) return done();
    win.animate([{ transform: 'none', opacity: 1 }, { transform: toTask(), opacity: 0.2 }], { duration: 240, easing: 'cubic-bezier(.4,0,.7,1)' }).onfinish = done;
  }

  function closeWin() {
    if (state.mode === 'closed') return;
    state.mode = 'closed';
    closeMenus();
    const done = () => {
      if (state.mode !== 'closed') return;
      win.classList.add('is-gone');
      task.hidden = true;
      balloon('El portfolio quedó cerrado', 'Para volver a abrirlo, hacé clic en cualquier ícono del escritorio o en inicio.');
    };
    if (reduceMotion) return done();
    win.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(.98)' }], { duration: 140, easing: 'ease-in' }).onfinish = done;
  }

  function reopen() {
    if (state.mode === 'min') show({ from: 'task' });
    else if (state.mode === 'closed') show();
    else setActive(true);
  }

  byId('btn-min').addEventListener('click', minimize);
  byId('btn-close').addEventListener('click', closeWin);
  btnMax.addEventListener('click', () => { if (!isPhone()) setMax(!state.max); });
  task.addEventListener('click', () => {
    if (state.mode === 'min') show({ from: 'task' });
    else if (win.classList.contains('is-inactive')) {
      setActive(true);
      frame.contentWindow?.focus();
    } else minimize();
  });

  // La ventana se activa al tocarla o al hacer clic adentro de la web
  win.addEventListener('pointerdown', () => setActive(true));
  addEventListener('blur', () => setTimeout(() => {
    if (document.activeElement === frame) {
      setActive(true);
      closeStart();
      closeMenus();
    }
  }));

  // Arrastrar desde la barra de título; doble clic para maximizar
  const bar = byId('win-bar');
  bar.addEventListener('dblclick', e => {
    if (!e.target.closest('button') && !isPhone()) setMax(!state.max);
  });
  bar.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.target.closest('button') || state.max || isPhone()) return;
    const s = { x: e.clientX, y: e.clientY, left: state.box.x, top: state.box.y };
    bar.setPointerCapture(e.pointerId);
    win.classList.add('is-dragging');
    const move = ev => {
      state.box.x = Math.round(clamp(s.left + ev.clientX - s.x, 90 - state.box.w, innerWidth - 90));
      state.box.y = Math.round(clamp(s.top + ev.clientY - s.y, 0, deskHeight() - 30));
      state.moved = true;
      applyBox();
    };
    const up = () => {
      win.classList.remove('is-dragging');
      bar.removeEventListener('pointermove', move);
      bar.removeEventListener('pointerup', up);
      bar.removeEventListener('pointercancel', up);
    };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', up);
    bar.addEventListener('pointercancel', up);
  });

  // Cambiar el tamaño desde la esquina de la barra de estado
  const grip = byId('grip');
  grip.addEventListener('pointerdown', e => {
    if (e.button !== 0 || state.max || isPhone()) return;
    e.preventDefault();
    const s = { x: e.clientX, y: e.clientY, w: state.box.w, h: state.box.h };
    grip.setPointerCapture(e.pointerId);
    win.classList.add('is-resizing');
    const move = ev => {
      state.box.w = Math.round(clamp(s.w + ev.clientX - s.x, 480, innerWidth - state.box.x));
      state.box.h = Math.round(clamp(s.h + ev.clientY - s.y, 320, deskHeight() - state.box.y));
      state.moved = true;
      applyBox();
    };
    const up = () => {
      win.classList.remove('is-resizing');
      grip.removeEventListener('pointermove', move);
      grip.removeEventListener('pointerup', up);
      grip.removeEventListener('pointercancel', up);
    };
    grip.addEventListener('pointermove', move);
    grip.addEventListener('pointerup', up);
    grip.addEventListener('pointercancel', up);
  });

  addEventListener('resize', () => {
    if (!state.moved) state.box = defaultBox();
    else {
      state.box.w = Math.min(state.box.w, innerWidth - 8);
      state.box.h = Math.min(state.box.h, deskHeight() - 4);
      state.box.x = clamp(state.box.x, 0, innerWidth - 90);
      state.box.y = clamp(state.box.y, 0, deskHeight() - 30);
    }
    applyBox();
  });

  // ---------- Hablar con la web de adentro ----------

  const PAGE = 'portfolio.html?ventana';
  let frameReady = false;
  // Abierta con doble clic (file://) el navegador no deja tocar la web de adentro:
  // entonces los accesos la llevan a cada sección cambiando la dirección de la ventana.
  let frameBlocked = false;
  const queue = [];
  const withFrame = fn => (frameReady ? fn(frame.contentDocument, frame.contentWindow) : queue.push(fn));

  function goTo(id) {
    closeStart();
    closeMenus();
    reopen();
    if (frameBlocked) {
      frame.src = `${PAGE}#${id}`;
      return;
    }
    withFrame((doc, w) => {
      const behavior = reduceMotion ? 'auto' : 'smooth';
      const target = id === 'inicio' ? null : doc.getElementById(id);
      if (target) target.scrollIntoView({ behavior, block: 'start' });
      else w.scrollTo({ top: 0, behavior });
      w.focus();
    });
  }

  function openProject(index) {
    closeStart();
    reopen();
    if (frameBlocked) return goTo('proyectos');
    withFrame((doc, w) => {
      doc.querySelector(`.card[data-index="${index}"] .card__open`)?.click();
      w.focus();
    });
  }

  // La barra de estado dice en qué parte de la web estás
  function trackSections(doc, w) {
    const nodes = SECTIONS.map(s => [s, doc.getElementById(s.id)]).filter(([, n]) => n);
    const main = byId('status-main');
    let current = null;
    let ticking = false;
    const update = () => {
      ticking = false;
      if (!nodes.length) return;
      const line = w.innerHeight * 0.35;
      let next = nodes[0][0];
      for (const [s, n] of nodes) if (n.getBoundingClientRect().top <= line) next = s;
      if (w.innerHeight + w.scrollY >= doc.documentElement.scrollHeight - 4) next = nodes[nodes.length - 1][0];
      if (next === current) return;
      current = next;
      main.replaceChildren(art(next.art), next.id === 'proyectos'
        ? `Proyectos · ${data.projects.length} juegos`
        : next.label);
    };
    w.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        w.requestAnimationFrame(update);
      }
    }, { passive: true });
    w.addEventListener('resize', update);
    update();
  }

  frame.addEventListener('load', () => {
    let doc = null;
    try {
      doc = frame.contentDocument;
    } catch {
      doc = null;
    }
    if (!doc) {
      frameBlocked = true;
      byId('status-main').textContent = 'Listo';
      return;
    }
    frameReady = true;
    trackSections(doc, frame.contentWindow);
    // Los atajos de teclado del escritorio también funcionan con la web enfocada
    doc.addEventListener('keydown', e => { if (e.key === 'Escape') { closeStart(); closeMenus(); } });
    queue.splice(0).forEach(fn => fn(doc, frame.contentWindow));
  });

  if (profile.status) {
    byId('status-side').append(h('span', { class: 'dot', 'aria-hidden': 'true' }), 'Disponible');
    byId('status-side').title = profile.status;
  }

  // ---------- Barra de menús ----------

  const MENUS = [
    {
      label: 'Archivo',
      items: () => [
        profile.cv && { label: 'Descargar CV', art: 'pdf', action: downloadCV },
        profile.cv && { label: 'Abrir CV en otra pestaña', action: () => open(profile.cv, '_blank', 'noopener') },
        '-',
        profile.email && { label: 'Escribir un email', art: 'mail', action: () => { location.href = `mailto:${profile.email}`; } },
        '-',
        { label: 'Minimizar', action: minimize },
        { label: 'Cerrar', action: closeWin }
      ]
    },
    {
      label: 'Ver',
      items: () => [
        { label: 'Maximizar ventana', check: state.max, action: () => setMax(!state.max) },
        { label: 'Barra de estado', check: state.statusBar, action: toggleStatus }
      ]
    },
    { label: 'Ir a', items: () => SECTIONS.map(s => ({ label: s.label, art: s.art, action: () => goTo(s.id) })) },
    { label: 'Favoritos', items: () => socials().map(s => ({ label: s.label, art: s.art, action: () => open(s.url, '_blank', 'noopener') })) },
    {
      label: 'Ayuda',
      items: () => [
        { label: 'Código secreto', art: 'pad', action: showKonami },
        '-',
        { label: 'Acerca de este portfolio', art: 'fp', action: showAbout }
      ]
    }
  ];

  const menubar = byId('menubar');
  const menuButtons = MENUS.map((menu, i) => {
    const btn = h('button', { class: 'menubar__item', type: 'button', 'aria-haspopup': 'menu', 'aria-expanded': 'false' }, menu.label);
    btn.addEventListener('click', () => (openMenu === i ? closeMenus() : showMenu(i)));
    btn.addEventListener('pointerenter', () => { if (openMenu != null && openMenu !== i) showMenu(i); });
    btn.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        showMenu(i, true);
      }
    });
    menubar.append(btn);
    return btn;
  });

  let openMenu = null;
  let dropdown = null;

  function showMenu(i, focusFirst = false) {
    closeMenus();
    openMenu = i;
    const btn = menuButtons[i];
    btn.setAttribute('aria-expanded', 'true');
    const items = MENUS[i].items().filter(Boolean).filter((item, n, list) => item !== '-' || (n > 0 && list[n - 1] !== '-'));
    dropdown = h('div', { class: 'dropdown', role: 'menu', 'aria-label': MENUS[i].label },
      items.map(item => (item === '-' ? h('hr') : h('button', {
        class: 'dropdown__item',
        type: 'button',
        role: 'check' in item ? 'menuitemcheckbox' : 'menuitem',
        'aria-checked': 'check' in item ? String(item.check) : null,
        onclick: () => {
          closeMenus();
          item.action();
        }
      },
      h('span', { class: 'dropdown__lead', 'aria-hidden': 'true', html: item.check ? CONTROL.check : '' }, item.art ? art(item.art) : null),
      h('span', {}, item.label)))));
    const wr = win.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    dropdown.style.left = `${br.left - wr.left}px`;
    dropdown.style.top = `${br.bottom - wr.top}px`;
    dropdown.addEventListener('keydown', menuKeys);
    win.append(dropdown);
    if (focusFirst) dropdown.querySelector('button')?.focus();
  }

  function closeMenus() {
    dropdown?.remove();
    dropdown = null;
    if (openMenu != null) menuButtons[openMenu].setAttribute('aria-expanded', 'false');
    openMenu = null;
  }

  function menuKeys(e) {
    const items = [...dropdown.querySelectorAll('button')];
    const pos = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      items[(pos + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      showMenu((openMenu + (e.key === 'ArrowRight' ? 1 : -1) + MENUS.length) % MENUS.length, true);
    } else if (e.key === 'Escape') {
      const btn = menuButtons[openMenu];
      closeMenus();
      btn.focus();
    }
  }

  function toggleStatus() {
    state.statusBar = !state.statusBar;
    win.classList.toggle('no-status', !state.statusBar);
  }

  // ---------- Íconos del escritorio ----------

  const DESK = [
    { label: 'Sobre mí', art: 'photo', go: 'sobre-mi' },
    { label: 'Mis juegos', art: 'folder', go: 'proyectos' },
    { label: 'Habilidades', art: 'tools', go: 'habilidades' },
    { label: 'Trayectoria', art: 'cap', go: 'trayectoria' },
    profile.cv && { label: 'CV.pdf', art: 'pdf', href: profile.cv },
    { label: 'Contacto', art: 'mail', go: 'contacto' },
    ...socials().filter(s => s.art !== 'discord').map(s => ({ label: s.label, art: s.art, href: s.url }))
  ].filter(Boolean);

  function deskIcon(item) {
    const inner = [art(item.art), h('span', { class: 'dicon__label' }, item.label)];
    const select = node => {
      document.querySelectorAll('.dicon.is-selected').forEach(n => n.classList.remove('is-selected'));
      node.classList.add('is-selected');
    };
    if (item.href) {
      return h('a', { class: 'dicon', href: item.href, target: '_blank', rel: 'noopener', onclick: e => select(e.currentTarget) }, inner);
    }
    return h('button', {
      class: 'dicon',
      type: 'button',
      onclick: e => {
        select(e.currentTarget);
        item.action ? item.action() : goTo(item.go);
      }
    }, inner);
  }

  byId('icons').replaceChildren(...DESK.map(item => h('li', {}, deskIcon(item))));
  byId('trash-spot').append(deskIcon({
    label: 'Papelera de reciclaje',
    art: 'trash',
    action: () => message({ title: 'Papelera de reciclaje', body: 'La papelera está vacía.' })
  }));

  // Tocar el escritorio desactiva la ventana; arrastrar dibuja el rectángulo de selección
  const desktop = byId('desktop');
  const selection = byId('selection');
  desktop.addEventListener('pointerdown', e => {
    if (e.target.closest('.dicon, .win, .dropdown')) return;
    closeStart({ restore: false });
    setActive(false);
    closeMenus();
    document.querySelectorAll('.dicon.is-selected').forEach(n => n.classList.remove('is-selected'));
    if (e.button !== 0 || isPhone()) return;
    const origin = { x: e.clientX, y: e.clientY };
    const icons = [...document.querySelectorAll('.dicon')];
    desktop.setPointerCapture(e.pointerId);
    const move = ev => {
      const x1 = Math.min(origin.x, ev.clientX);
      const y1 = Math.min(origin.y, ev.clientY);
      const x2 = Math.max(origin.x, ev.clientX);
      const y2 = Math.max(origin.y, ev.clientY);
      Object.assign(selection.style, { left: `${x1}px`, top: `${y1}px`, width: `${x2 - x1}px`, height: `${y2 - y1}px` });
      selection.hidden = x2 - x1 < 3 && y2 - y1 < 3;
      icons.forEach(icon => {
        const r = icon.getBoundingClientRect();
        icon.classList.toggle('is-selected', r.left < x2 && r.right > x1 && r.top < y2 && r.bottom > y1);
      });
    };
    const up = () => {
      selection.hidden = true;
      desktop.removeEventListener('pointermove', move);
      desktop.removeEventListener('pointerup', up);
      desktop.removeEventListener('pointercancel', up);
    };
    desktop.addEventListener('pointermove', move);
    desktop.addEventListener('pointerup', up);
    desktop.addEventListener('pointercancel', up);
  });

  // ---------- Menú de inicio ----------

  const startBtn = byId('start-btn');
  const startMenu = byId('start-menu');

  function startItem(item) {
    const content = [art(item.art), h('span', { class: 'sm__text' },
      item.sub ? [h('strong', {}, item.label), h('small', {}, item.sub)] : item.label)];
    if (item.href) {
      return h('li', {}, h('a', { class: 'sm__item', href: item.href, target: '_blank', rel: 'noopener', onclick: closeStart }, content));
    }
    return h('li', {}, h('button', { class: 'sm__item', type: 'button', onclick: () => (item.go ? goTo(item.go) : item.action()) }, content));
  }

  function renderStart() {
    const left = [
      { label: 'Mis juegos', sub: `${data.projects.length} proyectos`, art: 'folder', go: 'proyectos' },
      profile.cv && { label: 'Currículum', sub: 'Francisco-Peret-CV.pdf', art: 'pdf', href: profile.cv },
      '-',
      ...socials().map(s => ({ label: s.label, sub: s.sub, art: s.art, href: s.url }))
    ].filter(Boolean);
    const right = [
      ...SECTIONS.filter(s => s.id !== 'proyectos').map(s => ({ label: s.label, art: s.art, go: s.id })),
      '-',
      { label: 'Código secreto', art: 'pad', action: showKonami },
      { label: 'Acerca de este portfolio', art: 'fp', action: showAbout }
    ];
    const sep = () => h('li', { class: 'sm__sep', role: 'separator' });

    const flyout = h('div', { class: 'sm__flyout', id: 'sm-flyout', hidden: true, role: 'menu', 'aria-label': 'Todos los juegos' },
      data.projects.map((project, i) => {
        const src = project.cover || project.images?.[0];
        return h('button', { class: 'fly__item', type: 'button', role: 'menuitem', onclick: () => openProject(i) },
          src ? h('img', { class: 'fly__thumb', src, alt: '', loading: 'lazy' }) : h('span', { class: 'fly__thumb' }),
          h('span', {}, project.title));
      }));
    const allBtn = h('button', { class: 'sm__item sm__all', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'sm-flyout' },
      h('span', {}, 'Todos los juegos'), art('next'));
    let hoverTimer = 0;
    const setFly = open => {
      flyout.hidden = !open;
      allBtn.setAttribute('aria-expanded', String(open));
    };
    allBtn.addEventListener('click', () => {
      setFly(flyout.hidden);
      if (!flyout.hidden) flyout.querySelector('button')?.focus();
    });
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      [allBtn, flyout].forEach(node => {
        node.addEventListener('pointerenter', () => {
          clearTimeout(hoverTimer);
          hoverTimer = setTimeout(() => setFly(true), 120);
        });
        node.addEventListener('pointerleave', () => {
          clearTimeout(hoverTimer);
          hoverTimer = setTimeout(() => setFly(false), 300);
        });
      });
    }
    flyout.addEventListener('keydown', e => {
      const items = [...flyout.querySelectorAll('button')];
      const pos = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        items[(pos + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
      } else if (e.key === 'Escape' || e.key === 'ArrowLeft') {
        e.stopPropagation();
        setFly(false);
        allBtn.focus();
      }
    });

    startMenu.replaceChildren(
      h('div', { class: 'sm__head' }, art('photo'),
        h('div', {}, h('p', { class: 'sm__name' }, profile.name), h('p', { class: 'sm__role' }, profile.roles.join(' · ')))),
      h('div', { class: 'sm__body' },
        h('ul', { class: 'sm__col' }, left.map(item => (item === '-' ? sep() : startItem(item))),
          h('li', { class: 'sm__bottom' }, h('div', { class: 'sm__sep', role: 'separator' }), allBtn)),
        h('ul', { class: 'sm__col sm__col--right' }, right.map(item => (item === '-' ? sep() : startItem(item)))),
        flyout),
      h('div', { class: 'sm__foot' },
        profile.email ? h('a', { class: 'sm__footbtn', href: `mailto:${profile.email}`, onclick: closeStart }, art('mail'), 'Escribime') : null,
        h('button', { class: 'sm__footbtn', type: 'button', onclick: askShutdown }, art('power'), 'Apagar')));
    startMenu.closeFly = () => setFly(false);
  }

  // Como en el sistema de antes: el menú de inicio toma el foco y, si se cierra sin
  // elegir nada, la ventana que estaba activa vuelve a estarlo.
  let activeBeforeStart = false;
  function toggleStart(open = startMenu.hidden, restore = true) {
    startMenu.hidden = !open;
    startBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      activeBeforeStart = state.mode === 'normal' && !win.classList.contains('is-inactive');
      closeMenus();
      setActive(false);
      startMenu.querySelector('.sm__item')?.focus({ preventScroll: true });
    } else {
      startMenu.closeFly?.();
      if (restore && activeBeforeStart && state.mode === 'normal') setActive(true);
      activeBeforeStart = false;
    }
  }
  function closeStart({ restore = true } = {}) {
    if (!startMenu.hidden) toggleStart(false, restore);
  }

  startBtn.addEventListener('click', () => toggleStart());
  document.addEventListener('pointerdown', e => {
    // Con el botón de la ventana en la barra, su propio clic decide (activar o minimizar)
    if (!startMenu.hidden && !startMenu.contains(e.target) && !startBtn.contains(e.target)) closeStart({ restore: !task.contains(e.target) });
    if (dropdown && !dropdown.contains(e.target) && !menubar.contains(e.target)) closeMenus();
  });

  // ---------- Bandeja: estado y reloj ----------

  function renderTray() {
    const tray = byId('tray');
    if (profile.status) {
      tray.append(h('button', {
        class: 'tray__status',
        type: 'button',
        title: profile.status,
        'aria-label': profile.status,
        onclick: showStatusBalloon
      }, h('span', { class: 'dot', 'aria-hidden': 'true' })));
    }
    const clock = h('span', { class: 'tray__clock' });
    tray.append(clock);
    const time = new Intl.DateTimeFormat('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false });
    const long = new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const tick = () => {
      const now = new Date();
      clock.textContent = time.format(now);
      clock.title = long.format(now);
    };
    tick();
    setTimeout(() => { tick(); setInterval(tick, 60000); }, (60 - new Date().getSeconds()) * 1000);
  }

  // ---------- Globo de aviso ----------

  let balloonTimer = 0;
  function balloon(title, body, { icon = 'info', timeout = 9000 } = {}) {
    const node = byId('balloon');
    clearTimeout(balloonTimer);
    node.replaceChildren(
      h('p', { class: 'balloon__title' }, icon === 'status' ? h('span', { class: 'dot', 'aria-hidden': 'true' }) : art(icon), title),
      h('p', {}, body),
      h('button', { class: 'balloon__close', type: 'button', 'aria-label': 'Cerrar aviso', html: CONTROL.x, onclick: () => { node.hidden = true; } }));
    node.hidden = false;
    if (!reduceMotion) node.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'ease-out' });
    balloonTimer = setTimeout(() => { node.hidden = true; }, timeout);
  }

  function showStatusBalloon() {
    balloon('Disponible', [
      `${profile.status}. `,
      profile.email ? ['Escribime a ', h('a', { href: `mailto:${profile.email}` }, profile.email), '.'] : null
    ], { icon: 'status', timeout: 10000 });
  }

  // ---------- Cuadros de diálogo ----------

  function message({ title, body, icon = 'info', buttons = [{ label: 'Aceptar' }] }) {
    closeStart();
    const titleId = `msg-${++uid}`;
    const dlg = h('dialog', { class: 'msg', 'aria-labelledby': titleId });
    dlg.append(h('div', { class: 'win' },
      h('div', { class: 'win__bar' },
        h('h2', { class: 'win__title', id: titleId }, title),
        h('div', { class: 'win__controls' },
          h('button', { class: 'win__btn win__btn--close', type: 'button', 'aria-label': 'Cerrar', html: CONTROL.close, onclick: () => dlg.close() }))),
      h('div', { class: 'msg__body' }, art(icon), h('div', { class: 'msg__text' }, body)),
      h('div', { class: 'msg__actions' }, buttons.map((b, i) => h('button', {
        class: 'xpbtn',
        type: 'button',
        autofocus: i === 0,
        onclick: () => {
          dlg.close();
          b.action?.();
        }
      }, b.label)))));
    dlg.addEventListener('close', () => dlg.remove());
    document.body.append(dlg);
    dlg.showModal();
  }

  function showAbout() {
    message({
      title: 'Acerca de este portfolio',
      icon: 'fp',
      body: [
        h('p', {}, h('strong', {}, `Portfolio de ${profile.name}`)),
        h('p', {}, profile.roles.join(' · ')),
        h('p', {}, 'Hecho con HTML, CSS y JavaScript.'),
        h('p', {}, `© ${new Date().getFullYear()} ${profile.name}`)
      ]
    });
  }

  function showKonami() {
    message({
      title: 'Código secreto',
      icon: 'pad',
      body: [h('p', {}, 'Con la ventana activa, probá con el teclado:'), h('p', {}, h('kbd', {}, '↑ ↑ ↓ ↓ ← → ← → B A'))]
    });
  }

  // ---------- Apagar el equipo ----------

  function askShutdown() {
    closeStart();
    document.body.classList.add('is-dim');
    const dlg = h('dialog', { class: 'shut', 'aria-labelledby': 'shut-title' });
    const finish = (then) => {
      dlg.close();
      then?.();
    };
    dlg.append(
      h('div', { class: 'shut__head' }, h('h2', { id: 'shut-title', style: 'font: inherit' }, 'Apagar el equipo')),
      h('div', { class: 'shut__body' },
        h('button', { class: 'shut__opt', type: 'button', autofocus: true, onclick: () => finish(powerOff) }, art('power'), 'Apagar'),
        h('button', { class: 'shut__opt', type: 'button', onclick: () => finish(restart) }, art('restart'), 'Reiniciar')),
      h('div', { class: 'shut__foot' }, h('button', { class: 'xpbtn', type: 'button', onclick: () => finish() }, 'Cancelar')));
    dlg.addEventListener('close', () => {
      dlg.remove();
      if (!document.querySelector('.off')) document.body.classList.remove('is-dim');
    });
    document.body.append(dlg);
    dlg.showModal();
  }

  function restart() {
    document.body.classList.remove('is-dim');
    welcome(() => {
      withFrame((doc, w) => w.scrollTo({ top: 0, behavior: 'auto' }));
      reopen();
    });
  }

  function powerOff() {
    const dlg = h('dialog', { class: 'off', 'aria-label': 'Equipo apagado' },
      h('p', { class: 'off__big' }, 'Gracias por la visita.'),
      profile.email ? h('p', {}, '¿Hablamos? ', h('a', { href: `mailto:${profile.email}` }, profile.email)) : null,
      h('button', { class: 'off__power', type: 'button', autofocus: true, onclick: () => dlg.close() }, art('power'), 'Encender'));
    dlg.addEventListener('cancel', e => e.preventDefault());
    dlg.addEventListener('close', () => {
      dlg.remove();
      restart();
    });
    document.body.append(dlg);
    dlg.showModal();
  }

  // ---------- Bienvenida ----------

  byId('welcome-user').append(art('photo'),
    h('div', {}, h('p', { class: 'welcome__name' }, profile.name), h('p', { class: 'welcome__sub' }, 'Iniciando sesión…')));

  function welcome(then) {
    const node = byId('welcome');
    if (reduceMotion) return then();
    node.hidden = false;
    node.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      then();
      node.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, easing: 'ease' }).onfinish = () => { node.hidden = true; };
    };
    setTimeout(finish, 1500);
    node.addEventListener('click', finish, { once: true });
  }

  // ---------- Código Konami ----------

  function celebrate() {
    balloon('Código secreto', '+30 vidas.', { icon: 'pad', timeout: 4000 });
    if (reduceMotion) return;
    const colors = ['#316ac5', '#f2b84b', '#ffffff', '#3cc45c', '#e8663f'];
    const burst = h('div', { class: 'burst', 'aria-hidden': 'true' });
    for (let i = 0; i < 56; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 120 + Math.random() * 280;
      burst.append(h('span', { style: `--x: ${Math.cos(angle) * distance}px; --y: ${Math.sin(angle) * distance}px; --c: ${colors[i % colors.length]}; --d: ${Math.random() * 140}ms` }));
    }
    document.body.append(burst);
    setTimeout(() => burst.remove(), 1500);
  }

  const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let codePos = 0;
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (!startMenu.hidden) {
        closeStart();
        startBtn.focus();
      }
      closeMenus();
      return;
    }
    if (e.target.closest?.('input, textarea')) return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    codePos = key === code[codePos] ? codePos + 1 : key === code[0] ? 1 : 0;
    if (codePos === code.length) {
      codePos = 0;
      celebrate();
    }
  });

  // ---------- Arranque ----------

  renderStart();
  renderTray();
  state.box = defaultBox();
  applyBox();
  setMax(innerWidth < 1100 && !isPhone());
  frame.src = `${PAGE}${location.hash}`;

  // Al entrar, el portfolio ya está abierto: sin pantalla previa, sin animación y sin
  // nada encima. La disponibilidad está en el punto verde de la bandeja (que abre el
  // globo) y en la barra de estado; la bienvenida queda solo para "Reiniciar".
  show({ from: 'none' });
})();
