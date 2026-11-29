function waitForElement(els, func, timeout = 100) {
  const queries = els.map((el) => document.querySelector(el));
  if (queries.every((a) => a)) {
    func(queries);
  } else if (timeout > 0) {
    setTimeout(waitForElement, 300, els, func, --timeout);
  }
}

function random(min, max) {
  // min inclusive max exclusive
  return Math.random() * (max - min) + min;
}

// the grid child occupying the given grid area (classes are hashed now)
function findGridChild(container, area) {
  return [...container.children].find((c) =>
    getComputedStyle(c).gridArea.split(' / ')[0] === area
  );
}

// ---------------------------------------------------------------------------
// Mini color-scheme switcher.
//
// Marketplace's own scheme dropdown only lists schemes it already knows about
// from its catalog entry for a theme, so a scheme you added yourself (like
// Frosty) never shows up there even though it's right there in color.ini.
// This builds a small always-available switcher that reads straight from a
// local copy of color.ini's values and applies a scheme by setting the
// --spice-* variables directly, so it works for every scheme, including ones
// you add later (just add a matching entry to SCHEMES below).
// ---------------------------------------------------------------------------
const SCHEMES = {
  "Base": {
    "star": "ffffff",
    "star-glow": "ffffff",
    "shooting-star": "ffffff",
    "shooting-star-glow": "ffffff",
    "main": "000000",
    "main-elevated": "152238",
    "card": "152238",
    "sidebar": "142b44",
    "sidebar-alt": "000000",
    "text": "ffffff",
    "subtext": "adb5bd",
    "button-active": "fff3c4",
    "button": "fff3c4",
    "button-disabled": "000000",
    "highlight": "191919",
    "highlight-elevated": "152238",
    "shadow": "000000",
    "selected-row": "ffffff",
    "misc": "7f7f7f",
    "notification-error": "e22134",
    "notification": "4687d6",
    "tab-active": "333333",
    "player": "181818"
  },
  "Cotton-candy": {
    "star": "ffffff",
    "star-glow": "ffffff",
    "shooting-star": "ffffff",
    "shooting-star-glow": "ffffff",
    "main": "000000",
    "main-elevated": "9f45b0",
    "card": "9f45b0",
    "sidebar": "509be1",
    "sidebar-alt": "ff71b2",
    "text": "ffffff",
    "subtext": "fff4f4",
    "button-active": "d3e9ff",
    "button": "d3e9ff",
    "button-disabled": "ffffff",
    "highlight": "a763b6",
    "highlight-elevated": "7f78be",
    "shadow": "000000",
    "selected-row": "ffa0ad",
    "misc": "7f7f7f",
    "notification-error": "e22134",
    "notification": "4687d6",
    "tab-active": "333333",
    "player": "181818"
  },
  "Forest": {
    "star": "ffffff",
    "star-glow": "ffffff",
    "shooting-star": "ffffff",
    "shooting-star-glow": "ffffff",
    "main": "000000",
    "main-elevated": "011502",
    "card": "011502",
    "sidebar": "14442b",
    "sidebar-alt": "000000",
    "text": "ffffff",
    "subtext": "adb5bd",
    "button-active": "9893da",
    "button": "c4c6ff",
    "button-disabled": "000000",
    "highlight": "191919",
    "highlight-elevated": "011502",
    "shadow": "000000",
    "selected-row": "ffffff",
    "misc": "dbf9f4",
    "notification-error": "e22134",
    "notification": "77be80",
    "tab-active": "333333",
    "player": "181818"
  },
  "Galaxy": {
    "star": "ffffff",
    "star-glow": "ffffff",
    "shooting-star": "ffffff",
    "shooting-star-glow": "ffffff",
    "main": "000000",
    "main-elevated": "9f45b0",
    "card": "9f45b0",
    "sidebar": "b133c9",
    "sidebar-alt": "00076f",
    "text": "ffe4f2",
    "subtext": "ffffff",
    "button-active": "fff3c4",
    "button": "fff3c4",
    "button-disabled": "939bb6",
    "highlight": "9d00ff",
    "highlight-elevated": "9d00ff",
    "shadow": "000000",
    "selected-row": "ffffff",
    "misc": "7f7f7f",
    "notification-error": "e22134",
    "notification": "4687d6",
    "tab-active": "333333",
    "player": "181818"
  },
  "Orange": {
    "star": "ffe234",
    "star-glow": "fff3ad",
    "shooting-star": "fff099",
    "shooting-star-glow": "fffcea",
    "main": "000000",
    "main-elevated": "e69138",
    "card": "c37728",
    "sidebar": "e69138",
    "sidebar-alt": "000000",
    "text": "ffffff",
    "subtext": "ffffff",
    "button-active": "e06666",
    "button": "fbe39b",
    "button-disabled": "000000",
    "highlight": "191919",
    "highlight-elevated": "e69138",
    "shadow": "000000",
    "selected-row": "ffffff",
    "misc": "f9f7db",
    "notification-error": "e22134",
    "notification": "e69138",
    "tab-active": "333333",
    "player": "181818"
  },
  "Sky": {
    "star": "ffffff",
    "star-glow": "ffffff",
    "shooting-star": "ffffff",
    "shooting-star-glow": "ffffff",
    "main": "000000",
    "main-elevated": "6b94f5",
    "card": "6b94f5",
    "sidebar": "62cff4",
    "sidebar-alt": "1e48a9",
    "text": "ffffff",
    "subtext": "040a18",
    "button-active": "fff3c4",
    "button": "fff3c4",
    "button-disabled": "000000",
    "highlight": "95b3f8",
    "highlight-elevated": "aac2f9",
    "shadow": "000000",
    "selected-row": "ffffff",
    "misc": "7f7f7f",
    "notification-error": "e22134",
    "notification": "4687d6",
    "tab-active": "333333",
    "player": "181818"
  },
  "Sunrise": {
    "star": "ffffff",
    "star-glow": "ffffff",
    "shooting-star": "ffffff",
    "shooting-star-glow": "ffffff",
    "main": "000000",
    "main-elevated": "c49c48",
    "card": "c49c48",
    "sidebar": "f83d41",
    "sidebar-alt": "ffae41",
    "text": "ffffff",
    "subtext": "e0e0e0",
    "button-active": "fff3c4",
    "button": "fff3c4",
    "button-disabled": "000000",
    "highlight": "191919",
    "highlight-elevated": "c49c48",
    "shadow": "000000",
    "selected-row": "000000",
    "misc": "7f7f7f",
    "notification-error": "e22134",
    "notification": "4687d6",
    "tab-active": "333333",
    "player": "181818"
  },
  "Frosty": {
    "star": "e8f4ff",
    "star-glow": "ffffff",
    "shooting-star": "d7ecff",
    "shooting-star-glow": "ffffff",
    "main": "000000",
    "main-elevated": "121c36",
    "card": "111b34",
    "sidebar": "1f2d4f",
    "sidebar-alt": "0a1224",
    "text": "f4f7ff",
    "subtext": "9fb2d6",
    "button-active": "d7ecff",
    "button": "8fb8ff",
    "button-disabled": "2a3a60",
    "highlight": "18233f",
    "highlight-elevated": "1f2d4f",
    "shadow": "000000",
    "selected-row": "ffffff",
    "misc": "2a3a60",
    "notification-error": "e22134",
    "notification": "4687d6",
    "tab-active": "333333",
    "player": "181818"
  }
};

// sidebar-alt is unique per scheme in color.ini, so it works as a cheap
// fingerprint for "which scheme is currently applied" when nothing has been
// chosen from the switcher yet.
function detectScheme() {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue('--spice-sidebar-alt')
    .trim()
    .toLowerCase()
    .replace('#', '');
  const match = Object.keys(SCHEMES).find((name) => SCHEMES[name]['sidebar-alt'] === value);
  return match || 'Base';
}

function hexToRgb(hex) {
  const n = parseInt(hex, 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

function applyScheme(name, { persist = true } = {}) {
  const scheme = SCHEMES[name];
  if (!scheme) return;

  const root = document.documentElement.style;
  Object.entries(scheme).forEach(([key, hex]) => {
    root.setProperty(`--spice-${key}`, `#${hex}`);
    root.setProperty(`--spice-rgb-${key}`, hexToRgb(hex));
  });

  document.documentElement.classList.toggle('starrynight-frosty', name === 'Frosty');
  if (persist) localStorage.setItem('starrynight-scheme', name);

  const switcher = document.querySelector('.starrynight-scheme-switcher');
  if (switcher) {
    switcher.dataset.current = name;
    switcher.querySelector('.starrynight-scheme-swatch').style.background =
      `linear-gradient(135deg, #${scheme['sidebar-alt']}, #${scheme.sidebar})`;
    switcher.querySelector('.starrynight-scheme-label').textContent = name;
    switcher.querySelectorAll('.starrynight-scheme-option').forEach((opt) => {
      opt.classList.toggle('is-active', opt.dataset.name === name);
    });
  }
}

function buildSchemeSwitcher() {
  if (document.querySelector('.starrynight-scheme-switcher')) return;

  const wrap = document.createElement('div');
  wrap.className = 'starrynight-scheme-switcher';

  const button = document.createElement('button');
  button.className = 'starrynight-scheme-button';
  button.type = 'button';
  button.innerHTML =
    '<span class="starrynight-scheme-swatch"></span><span class="starrynight-scheme-label"></span>';

  const list = document.createElement('ul');
  list.className = 'starrynight-scheme-list';
  Object.keys(SCHEMES).forEach((name) => {
    const scheme = SCHEMES[name];
    const item = document.createElement('li');
    item.className = 'starrynight-scheme-option';
    item.dataset.name = name;
    item.innerHTML =
      `<span class="starrynight-scheme-dot" style="background: linear-gradient(135deg, #${scheme['sidebar-alt']}, #${scheme.sidebar})"></span>${name}`;
    item.addEventListener('click', () => {
      applyScheme(name);
      wrap.classList.remove('is-open');
    });
    list.appendChild(item);
  });

  button.addEventListener('click', () => wrap.classList.toggle('is-open'));
  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target)) wrap.classList.remove('is-open');
  });

  wrap.append(button, list);
  document.body.appendChild(wrap);
}

buildSchemeSwitcher();

// Icicle toggle button -- the icicle strip itself stays off by default (see the
// .starrynight-icicles-on gate in user.css); the button only shows up while a
// scheme that actually has the effect (Frosty) is active.
function buildIcicleToggle() {
  if (document.querySelector('.starrynight-icicle-toggle')) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'starrynight-icicle-toggle';
  button.title = 'Toggle icicles';
  button.textContent = '🧊';

  const stored = localStorage.getItem('starrynight-icicles') === 'on';
  document.documentElement.classList.toggle('starrynight-icicles-on', stored);
  button.classList.toggle('is-on', stored);

  button.addEventListener('click', () => {
    const on = document.documentElement.classList.toggle('starrynight-icicles-on');
    button.classList.toggle('is-on', on);
    localStorage.setItem('starrynight-icicles', on ? 'on' : 'off');
  });

  document.body.appendChild(button);
}
buildIcicleToggle();

// Apply whichever scheme the switcher was last set to; otherwise just detect
// and mirror whatever Spicetify itself already applied (so the widget starts
// in sync instead of defaulting to Base).
function initScheme(attempts = 20) {
  const ready = getComputedStyle(document.documentElement).getPropertyValue('--spice-sidebar-alt').trim();
  if (!ready) {
    if (attempts > 0) setTimeout(initScheme, 150, --attempts);
    return;
  }
  const stored = localStorage.getItem('starrynight-scheme');
  applyScheme(stored && SCHEMES[stored] ? stored : detectScheme(), { persist: false });
}
initScheme();

// Spotify 1.3.6 removed .Root__top-container; the global nav's parent is the root grid
waitForElement(['#global-nav-bar'], ([globalNav]) => {
  const topContainer = globalNav.parentElement;
  topContainer.classList.add('starrynight-top-container');
  const r = document.documentElement;
  const rs = window.getComputedStyle(r);

  // Pin the icicle toggle just to the left of the notifications bell, using
  // the same 8px gap/vertical-centering math that correctly matched the
  // profile button's position -- the profile button is reliably the last
  // real icon in the nav bar, and the bell is the one right before it.
  function positionIcicleToggle() {
    const button = document.querySelector('.starrynight-icicle-toggle');
    if (!button) return;
    const icons = [...globalNav.querySelectorAll('button, a')].filter(
      (el) => el.offsetWidth > 0 && el.offsetHeight > 0 && !el.closest('.starrynight-icicle-toggle')
    );
    const bellIcon = icons.length >= 2 ? icons[icons.length - 2] : icons[icons.length - 1];
    if (!bellIcon) return;
    const rect = bellIcon.getBoundingClientRect();
    button.style.left = `${Math.round(rect.left - 8 - button.offsetWidth)}px`;
    button.style.top = `${Math.round(rect.top + (rect.height - button.offsetHeight) / 2)}px`;
    button.style.right = 'auto';
  }
  positionIcicleToggle();
  // icons can shift slightly as the avatar image/badges finish loading
  setTimeout(positionIcicleToggle, 500);
  setTimeout(positionIcicleToggle, 1500);
  window.addEventListener('resize', positionIcicleToggle);
  new MutationObserver(positionIcicleToggle).observe(globalNav, { childList: true, subtree: true });

  const backgroundContainer = document.createElement('div');
  backgroundContainer.className = 'starrynight-bg-container';
  // prepend so the sky sits behind the panels instead of over them
  topContainer.prepend(backgroundContainer);

  // create the stars
  const canvasSize =
    backgroundContainer.clientWidth * backgroundContainer.clientHeight;
  const starsFraction = canvasSize / 4000;
  for (let i = 0; i < starsFraction; i++) {
    const size = Math.random() < 0.5 ? 1 : 2;

    const star = document.createElement('div');
    star.style.position = 'absolute';
    star.style.left = `${random(0, 99)}%`;
    star.style.top = `${random(0, 99)}%`;
    star.style.opacity = random(0.5, 1);
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.backgroundColor = rs.getPropertyValue('--spice-star');
    star.style.borderRadius = '50%';

    if (Math.random() < 1 / 5) {
      star.style.setProperty("animation", `twinkle${Math.floor(Math.random() * 4) + 1} 5s infinite`, "important");
    }

    backgroundContainer.appendChild(star);
  }

  // handles resizing of playbar panel to match right sidebar below it
  // playbar/right sidebar located by testid / grid area
  waitForElement(['[data-testid="now-playing-bar"]'], ([bar]) => {
    const playbar = bar.closest('.starrynight-top-container > *');
    const rightbar = findGridChild(topContainer, 'right-sidebar');
    if (!playbar || !rightbar) return;
    playbar.classList.add('starrynight-playbar');
    rightbar.classList.add('starrynight-rightbar');

    // CSS makes the panel match the right sidebar's width; only give it its own
    // width (420px) when the right sidebar is closed.
    // the grid slot always stretches to the column, so measure the sidebar inside it
    // (collapsed, Spotify leaves a ~40px peek strip)
    const resizeObserver = new ResizeObserver(() => {
      const sidebar = rightbar.firstElementChild || rightbar;
      const sidebarOpen = sidebar.getBoundingClientRect().width > 50;
      playbar.style.width = sidebarOpen ? '' : '420px';
    });
    resizeObserver.observe(rightbar);
    if (rightbar.firstElementChild) resizeObserver.observe(rightbar.firstElementChild);
  });

  /*
  Pure CSS Shooting Star Animation Effect Copyright (c) 2021 by Delroy Prithvi (https://codepen.io/delroyprithvi/pen/LYyJROR)

  Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

  The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
  */
  for (let i = 0; i < 4; i++) {
    const shootingstar = document.createElement('span');
    shootingstar.className = 'shootingstar';
    if (Math.random() < 0.75) {
      shootingstar.style.top = '-4px'; // hidden off screen when animation is delayed
      shootingstar.style.right = `${random(0, 90)}%`;
    } else {
      shootingstar.style.top = `${random(0, 50)}%`;
      shootingstar.style.right = '-4px'; // hidden when animation is delayed
    }

    const shootingStarGlowColor = `rgba(${rs.getPropertyValue(
      '--spice-rgb-shooting-star-glow'
    )},${0.1})`;
    shootingstar.style.boxShadow = `0 0 0 4px ${shootingStarGlowColor}, 0 0 0 8px ${shootingStarGlowColor}, 0 0 20px ${shootingStarGlowColor}`;

    shootingstar.style.animationDuration = `${
      Math.floor(Math.random() * 3) + 3
    }s`;
    shootingstar.style.animationDelay = `${Math.floor(Math.random() * 7)}s`;

    backgroundContainer.appendChild(shootingstar);

    shootingstar.addEventListener('animationend', () => {
      if (Math.random() < 0.75) {
        shootingstar.style.top = '-4px'; // hidden off screen when animation is delayed
        shootingstar.style.right = `${random(0, 90)}%`;
      } else {
        shootingstar.style.top = `${random(0, 50)}%`;
        shootingstar.style.right = '-4px'; // hidden when animation is delayed
      }

      shootingstar.style.animation = 'none'; // Remove animation

      void shootingstar.offsetWidth;

      shootingstar.style.animation = '';
      shootingstar.style.setProperty("animation-duration", `${Math.floor(Math.random() * 4) + 3}s`, "important");
    });
  }
});
