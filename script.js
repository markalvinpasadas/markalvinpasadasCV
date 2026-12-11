(() => {
  const body = document.body;
  const toggle = document.querySelector('#mode-toggle');
  const modeLabel = document.querySelector('#mode-current');
  const announcement = document.querySelector('#mode-announcement');
  const title = document.querySelector('title');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#primary-navigation');
  const storageKey = 'mark-portfolio-mode';

  const applyMode = (mode, announce = false) => {
    const chaos = mode === 'chaos';
    body.dataset.mode = chaos ? 'chaos' : 'professional';
    toggle.setAttribute('aria-checked', String(chaos));
    toggle.setAttribute('aria-label', chaos ? 'Switch to professional mode' : 'Switch to Pink Guy-inspired alter-ego mode');
    modeLabel.textContent = chaos ? 'Pink Guy' : 'Pro';
    if (themeColor) themeColor.content = chaos ? '#1a1118' : '#173633';
    title.textContent = chaos
      ? 'Mark Alvin Noguera Pasadas — Pink Guy-inspired Chaos Mode'
      : 'Mark Alvin Noguera Pasadas — Professional Profile';

    document.querySelectorAll('[data-pro][data-chaos]').forEach((element) => {
      element.textContent = chaos ? element.dataset.chaos : element.dataset.pro;
    });

    try {
      window.localStorage.setItem(storageKey, chaos ? 'chaos' : 'professional');
    } catch (_) {
      // The mode still works when storage is unavailable.
    }

    if (announce) {
      announcement.textContent = chaos
        ? 'Pink Guy-inspired alter-ego mode on. Pink energy engaged.'
        : 'Professional mode on.';
    }
  };

  let initialMode = 'professional';
  try {
    initialMode = window.localStorage.getItem(storageKey) === 'chaos' ? 'chaos' : 'professional';
  } catch (_) {
    // Use the professional presentation if browser storage is unavailable.
  }
  applyMode(initialMode);

  toggle.addEventListener('click', () => {
    applyMode(body.dataset.mode === 'chaos' ? 'professional' : 'chaos', true);
  });

  document.querySelector('[data-print-page]').addEventListener('click', () => window.print());

  const closeMenu = () => {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  };

  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('is-open', open);
  });

  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
})();
