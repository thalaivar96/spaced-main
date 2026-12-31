import '@spaced/core/css';
import '@spaced/core/infinity-space/css';
import './styles.css';

import {
  THEME_DARK,
  THEME_LIGHT,
  applyTheme,
  buildBrandMark,
  createHashRouter,
  detectIOS,
  detectStandalone,
  formatHashForRoute,
  iconBack,
  iconMoon,
  iconSun,
  makeSvg,
  mountSplash,
  readTheme,
  registerServiceWorker,
  toggleTheme,
  watchInstallPrompt,
} from '@spaced/core';
import { INFINITY_MODES, mountInfinitySpace } from '@spaced/core/infinity-space';
import { SPACED_APPS, getAppByRoute } from './apps.js';

const HOME_TITLE = 'SPACED — Small tools. One theme. One account.';
const ROUTES = ['home', ...SPACED_APPS.map((app) => app.route)];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function iconArrowRight(size = 16) {
  return makeSvg(
    [
      { tag: 'line', attrs: { x1: '5', y1: '12', x2: '19', y2: '12' } },
      { tag: 'polyline', attrs: { points: '12 5 19 12 12 19' } },
    ],
    size
  );
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );
}

function scrollToTarget(targetEl) {
  if (!targetEl) return;
  const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
  targetEl.scrollIntoView({ behavior, block: 'start' });
}

function renderPrinciplesGrid(items) {
  const list = el('div', 'principles-list');
  for (const item of items) {
    const col = el('div', 'principle-item');
    col.appendChild(el('h3', 'principle-title', item.title));
    col.appendChild(el('p', 'principle-desc', item.desc));
    list.appendChild(col);
  }
  return list;
}

function renderApp() {
  const root = document.getElementById('app');
  if (!root) return;

  let currentTheme = applyTheme(readTheme());
  mountSplash({ appName: 'MAIN', brand: 'SPACED', duration: 500 });
  registerServiceWorker('./sw.js', './');

  const shell = el('div', 'system-shell hub-shell');

  // Skip link for keyboard navigation
  const skipLink = el('a', 'skip-link', 'SKIP TO CONTENT');
  skipLink.href = '#content';
  shell.appendChild(skipLink);

  // Pinned Header
  const header = el('header', 'system-header');
  const headerInner = el('div', 'system-header-inner');

  const brandBtn = el('button', 'hub-brand-btn');
  brandBtn.type = 'button';
  brandBtn.setAttribute('aria-label', 'SPACED / MAIN home');
  brandBtn.appendChild(buildBrandMark('MAIN', 'SPACED'));
  headerInner.appendChild(brandBtn);

  const nav = el('nav', 'system-nav');
  nav.setAttribute('aria-label', 'Primary navigation');
  headerInner.appendChild(nav);

  const headerActions = el('div', 'system-header-actions');
  const headerThemeBtn = el('button', 'icon-btn icon-btn-bordered');
  headerThemeBtn.type = 'button';
  headerActions.appendChild(headerThemeBtn);
  headerInner.appendChild(headerActions);

  header.appendChild(headerInner);
  shell.appendChild(header);

  // Enclosed scrollable main container (.system-main)
  const main = el('main', 'system-main');
  const pageContainer = el('div', 'hub-page');

  // Hero (InfinitySpace-frame halftone bleed)
  const hero = el('section', 'hub-hero');
  hero.id = 'hero';
  hero.setAttribute('aria-labelledby', 'hero-title');
  const heroContent = el('div', 'hub-inner hub-hero-content');
  hero.appendChild(heroContent);
  pageContainer.appendChild(hero);

  // Content sections wrapper
  const sectionsWrap = el('div', 'hub-inner');
  sectionsWrap.id = 'content';
  sectionsWrap.tabIndex = -1;
  pageContainer.appendChild(sectionsWrap);

  // Footer (InfinitySpace-frame halftone echo)
  const footer = el('footer', 'hub-footer');
  const footerInner = el('div', 'hub-inner hub-footer-inner');
  const footerRow = el('div', 'hub-footer-row');

  const footerLinks = el('div', 'hub-footer-links');
  const githubLink = el('a', 'hub-footer-link', 'GITHUB');
  githubLink.href = 'https://github.com/thalaivar96';
  githubLink.target = '_blank';
  githubLink.rel = 'noopener noreferrer';
  footerLinks.appendChild(githubLink);

  const coreLink = el('a', 'hub-footer-link', '@SPACED/CORE');
  coreLink.href = 'https://github.com/thalaivar96/spaced-core';
  coreLink.target = '_blank';
  coreLink.rel = 'noopener noreferrer';
  footerLinks.appendChild(coreLink);
  footerRow.appendChild(footerLinks);

  const footerControls = el('div', 'hub-footer-controls');

  const installBtn = el('button', 'btn btn-outline btn-chip', 'INSTALL APP');
  installBtn.type = 'button';
  installBtn.hidden = true;
  footerControls.appendChild(installBtn);

  const themeControl = el('div', 'hub-theme-control');
  themeControl.appendChild(el('span', 'hub-theme-label', 'THEME'));

  const themeStateLabel = el('span', 'theme-toggle-state mono', 'DARK');
  themeControl.appendChild(themeStateLabel);

  const themeSwitch = el('button', 'switch');
  themeSwitch.type = 'button';
  themeSwitch.setAttribute('role', 'switch');
  themeSwitch.setAttribute('aria-label', 'Toggle dark or light theme');
  themeSwitch.appendChild(el('span', 'switch-thumb'));
  themeControl.appendChild(themeSwitch);
  footerControls.appendChild(themeControl);

  footerRow.appendChild(footerControls);
  footerInner.appendChild(footerRow);

  const iosGuide = el(
    'p',
    'ios-guide',
    'To install on iPhone or iPad: open Share in Safari and select Add to Home Screen.'
  );
  iosGuide.hidden = true;
  footerInner.appendChild(iosGuide);

  footer.appendChild(footerInner);
  pageContainer.appendChild(footer);
  main.appendChild(pageContainer);
  shell.appendChild(main);

  root.innerHTML = '';
  root.appendChild(shell);

  // Mount InfinitySpace-frame permanently across all routes (no teardown on route change)
  const infinity = mountInfinitySpace({
    mode: INFINITY_MODES.FRAME,
    shell,
    hero,
    footer,
    scrollMain: main,
  });

  // Theme sync across header button, footer switch, and InfinitySpace-frame canvases
  function syncThemeUI() {
    const isLight = currentTheme !== THEME_DARK;
    themeStateLabel.textContent = isLight ? 'LIGHT' : 'DARK';
    themeSwitch.setAttribute('aria-checked', String(isLight));
    headerThemeBtn.setAttribute(
      'aria-label',
      isLight ? 'Switch to dark theme' : 'Switch to light theme'
    );
    headerThemeBtn.replaceChildren(isLight ? iconMoon(18) : iconSun(18));
  }

  function handleThemeToggle() {
    currentTheme = toggleTheme(currentTheme);
    syncThemeUI();
    infinity.redraw();
  }

  syncThemeUI();
  themeSwitch.addEventListener('click', handleThemeToggle);
  headerThemeBtn.addEventListener('click', handleThemeToggle);

  let homeScrollState = null;
  let router;

  function setHomeActiveNav(activeId) {
    if (!homeScrollState) return;
    for (const [id, link] of homeScrollState.navLinks.entries()) {
      link.classList.toggle('is-active', id === activeId);
    }
  }

  function updateHomeScrollSpy() {
    if (!homeScrollState) return;
    if (main.scrollTop < 120) {
      setHomeActiveNav(null);
      return;
    }
    const offset = main.scrollTop + 160;
    let current = null;
    for (const [id, section] of homeScrollState.sections) {
      if (section.offsetTop <= offset) {
        current = id;
      }
    }
    if (main.scrollTop + main.clientHeight >= main.scrollHeight - 24) {
      current = 'account';
    }
    setHomeActiveNav(current);
  }

  main.addEventListener('scroll', updateHomeScrollSpy, { passive: true });

  function buildHomeView() {
    document.title = HOME_TITLE;
    shell.setAttribute('data-view', 'home');

    // Hero
    const heroTitle = el('h1', 'hub-hero-title', 'SPACED');
    heroTitle.id = 'hero-title';
    const heroTagline = el(
      'p',
      'hub-hero-tagline',
      'Small tools. One theme. One account.'
    );
    const heroActions = el('div', 'hub-hero-actions');
    const exploreBtn = el('button', 'btn btn-primary', 'EXPLORE APPS');
    exploreBtn.type = 'button';
    heroActions.appendChild(exploreBtn);
    heroContent.replaceChildren(heroTitle, heroTagline, heroActions);

    // 1. Apps
    const appsSection = el('section', 'hub-section');
    appsSection.id = 'apps';
    appsSection.tabIndex = -1;
    appsSection.setAttribute('aria-labelledby', 'apps-title');

    const appsHead = el('div', 'hub-section-head');
    const appsTitle = el('h2', 'hub-section-title', 'APPS');
    appsTitle.id = 'apps-title';
    appsHead.appendChild(appsTitle);
    appsHead.appendChild(
      el(
        'span',
        'hub-section-count mono',
        `${SPACED_APPS.length} ${SPACED_APPS.length === 1 ? 'APP' : 'APPS'}`
      )
    );
    appsSection.appendChild(appsHead);

    const appsGrid = el('div', 'apps-grid');
    for (const app of SPACED_APPS) {
      const card = el('article', 'app-card');

      const cardBody = el('div', 'app-card-body');
      const nameLink = el('a', 'app-card-name-link', app.name);
      nameLink.href = formatHashForRoute(app.route, 'home');
      nameLink.addEventListener('click', (e) => {
        e.preventDefault();
        router.navigate(app.route);
      });
      const cardHeading = el('h3', 'app-card-name');
      cardHeading.appendChild(nameLink);
      cardBody.appendChild(cardHeading);
      cardBody.appendChild(el('p', 'app-card-desc', app.description));
      card.appendChild(cardBody);

      const cardFooter = el('div', 'app-card-footer');
      const openLink = el('a', 'btn btn-primary btn-compact app-open-link', 'OPEN');
      openLink.href = app.url;
      openLink.setAttribute('aria-label', `Open ${app.name}`);
      cardFooter.appendChild(openLink);

      const detailsLink = el(
        'a',
        'btn btn-outline btn-compact app-details-link',
        'DETAILS'
      );
      detailsLink.href = formatHashForRoute(app.route, 'home');
      detailsLink.setAttribute('aria-label', `View ${app.name} details`);
      detailsLink.addEventListener('click', (e) => {
        e.preventDefault();
        router.navigate(app.route);
      });
      cardFooter.appendChild(detailsLink);

      card.appendChild(cardFooter);
      appsGrid.appendChild(card);
    }
    appsSection.appendChild(appsGrid);

    // 2. About
    const aboutSection = el('section', 'hub-section');
    aboutSection.id = 'about';
    aboutSection.tabIndex = -1;
    aboutSection.setAttribute('aria-labelledby', 'about-title');

    const aboutHead = el('div', 'hub-section-head');
    const aboutTitle = el('h2', 'hub-section-title', 'ABOUT');
    aboutTitle.id = 'about-title';
    aboutHead.appendChild(aboutTitle);
    aboutSection.appendChild(aboutHead);
    aboutSection.appendChild(
      renderPrinciplesGrid([
        {
          title: 'ONE APP, ONE JOB',
          desc: 'Each tool stays focused on a single daily utility without extra clutter.',
        },
        {
          title: 'MONOCHROME',
          desc: 'High-contrast dark-first surfaces with an optional monochrome light mode.',
        },
        {
          title: 'WORKS OFFLINE',
          desc: 'Cached locally after your first visit so every tool remains fast and usable.',
        },
      ])
    );

    // 3. Account
    const accountSection = el('section', 'hub-section');
    accountSection.id = 'account';
    accountSection.tabIndex = -1;
    accountSection.setAttribute('aria-labelledby', 'account-title');

    const accountHead = el('div', 'hub-section-head');
    const accountTitle = el('h2', 'hub-section-title', 'ACCOUNT');
    accountTitle.id = 'account-title';
    accountHead.appendChild(accountTitle);
    accountSection.appendChild(accountHead);

    const accountCopy = el('div', 'account-copy');
    accountCopy.appendChild(
      el(
        'p',
        'account-text',
        'One SPACED account signs you in across the apps.'
      )
    );
    accountCopy.appendChild(
      el(
        'p',
        'account-warning',
        'Do not reuse an important password or store private data.'
      )
    );
    accountSection.appendChild(accountCopy);

    sectionsWrap.replaceChildren(appsSection, aboutSection, accountSection);

    // Desktop header section nav
    const sectionItems = [
      { id: 'apps', label: 'APPS', target: appsSection },
      { id: 'about', label: 'ABOUT', target: aboutSection },
      { id: 'account', label: 'ACCOUNT', target: accountSection },
    ];
    const navLinks = new Map();
    const navFragment = document.createDocumentFragment();
    for (const item of sectionItems) {
      const link = el('a', 'system-nav-item', item.label);
      link.href = `#${item.id}`;
      link.addEventListener('click', (e) => {
        e.preventDefault();
        setHomeActiveNav(item.id);
        scrollToTarget(item.target);
        item.target.focus({ preventScroll: true });
      });
      navLinks.set(item.id, link);
      navFragment.appendChild(link);
    }
    nav.replaceChildren(navFragment);

    homeScrollState = {
      navLinks,
      sections: sectionItems.map((item) => [item.id, item.target]),
    };

    exploreBtn.addEventListener('click', () => {
      setHomeActiveNav('apps');
      scrollToTarget(appsSection);
      appsSection.focus({ preventScroll: true });
    });

    updateHomeScrollSpy();
  }

  function buildAppDetailView(app) {
    homeScrollState = null;
    document.title = `${app.name} — SPACED`;
    shell.setAttribute('data-view', 'app-detail');

    // Desktop header nav switches to Home + Sibling apps
    const navFragment = document.createDocumentFragment();
    const homeNav = el('a', 'system-nav-item', 'HOME');
    homeNav.href = '#/';
    homeNav.addEventListener('click', (e) => {
      e.preventDefault();
      router.navigate('home');
    });
    navFragment.appendChild(homeNav);

    for (const item of SPACED_APPS) {
      const link = el('a', 'system-nav-item', item.shortName);
      link.href = formatHashForRoute(item.route, 'home');
      if (item.route === app.route) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      }
      link.addEventListener('click', (e) => {
        e.preventDefault();
        router.navigate(item.route);
      });
      navFragment.appendChild(link);
    }
    nav.replaceChildren(navFragment);

    // Hero
    const backLink = el('a', 'app-back-link');
    backLink.href = '#/';
    backLink.appendChild(iconBack(15));
    backLink.appendChild(el('span', null, 'ALL APPS'));
    backLink.addEventListener('click', (e) => {
      e.preventDefault();
      router.navigate('home');
    });

    const titleWrap = el('div', 'app-hero-brand');
    const eyebrow = el('span', 'app-hero-eyebrow mono', 'SPACED /');
    titleWrap.appendChild(eyebrow);

    const heroTitle = el('h1', 'hub-hero-title app-hero-title', app.shortName);
    heroTitle.id = 'hero-title';

    const heroLead = el('p', 'hub-hero-tagline app-hero-lead', app.lead);

    const metaRow = el('div', 'app-meta-row');
    for (const meta of app.meta) {
      const cls = [
        'app-meta-item',
        meta.mono ? 'mono' : '',
        meta.bordered ? 'app-meta-badge' : '',
      ]
        .filter(Boolean)
        .join(' ');
      metaRow.appendChild(el('span', cls, meta.label));
    }

    const heroActions = el('div', 'hub-hero-actions app-hero-actions');
    const openBtn = el('a', 'btn btn-primary', 'OPEN APP');
    openBtn.href = app.url;
    heroActions.appendChild(openBtn);

    if (app.sourceUrl) {
      const sourceBtn = el('a', 'btn btn-outline', 'SOURCE CODE');
      sourceBtn.href = app.sourceUrl;
      sourceBtn.target = '_blank';
      sourceBtn.rel = 'noopener noreferrer';
      heroActions.appendChild(sourceBtn);
    }

    heroContent.replaceChildren(
      backLink,
      titleWrap,
      heroTitle,
      heroLead,
      metaRow,
      heroActions
    );

    // Sections
    const frag = document.createDocumentFragment();

    // Pillars section
    const pillarsSection = el('section', 'hub-section');
    pillarsSection.setAttribute('aria-labelledby', `${app.id}-pillars-title`);
    const pillarsHead = el('div', 'hub-section-head');
    const pillarsTitle = el('h2', 'hub-section-title', app.pillarsTitle);
    pillarsTitle.id = `${app.id}-pillars-title`;
    pillarsHead.appendChild(pillarsTitle);
    pillarsSection.appendChild(pillarsHead);
    pillarsSection.appendChild(renderPrinciplesGrid(app.pillars));
    frag.appendChild(pillarsSection);

    // Structured README sections
    for (const sec of app.sections) {
      const section = el('section', 'hub-section');
      section.id = sec.id;
      section.setAttribute('aria-labelledby', `${app.id}-${sec.id}-title`);

      const head = el('div', 'hub-section-head');
      const heading = el('h2', 'hub-section-title', sec.title);
      heading.id = `${app.id}-${sec.id}-title`;
      head.appendChild(heading);
      if (sec.count) {
        head.appendChild(el('span', 'hub-section-count mono', sec.count));
      }
      section.appendChild(head);

      if (sec.type === 'grid') {
        const grid = el('div', 'detail-feature-grid');
        for (const item of sec.items) {
          const row = el('div', 'detail-feature-item');
          row.appendChild(el('h3', 'detail-feature-title', item.title));
          row.appendChild(el('p', 'detail-feature-desc', item.desc));
          grid.appendChild(row);
        }
        section.appendChild(grid);
      } else if (sec.type === 'table') {
        const tableWrap = el('div', 'detail-table-wrap');
        const table = el('table', 'detail-table');
        const thead = el('thead');
        const headRow = el('tr');
        for (const col of sec.columns) {
          headRow.appendChild(el('th', null, col));
        }
        thead.appendChild(headRow);
        table.appendChild(thead);

        const tbody = el('tbody');
        for (const [keyCol, descCol] of sec.rows) {
          const tr = el('tr');
          tr.appendChild(el('td', 'detail-table-key mono', keyCol));
          tr.appendChild(el('td', 'detail-table-desc', descCol));
          tbody.appendChild(tr);
        }
        table.appendChild(tbody);
        tableWrap.appendChild(table);
        section.appendChild(tableWrap);
      } else if (sec.type === 'status') {
        const list = el('div', 'roadmap-list');
        for (const item of sec.items) {
          const row = el(
            'div',
            `roadmap-item${item.current ? ' is-current' : ''}`
          );
          row.appendChild(
            el('span', 'app-meta-badge roadmap-badge mono', item.badge)
          );
          const body = el('div', 'roadmap-body');
          body.appendChild(el('h3', 'detail-feature-title', item.title));
          body.appendChild(el('p', 'detail-feature-desc', item.desc));
          row.appendChild(body);
          list.appendChild(row);
        }
        section.appendChild(list);
      }

      frag.appendChild(section);
    }

    // Bottom cross-app navigation
    const otherApp = SPACED_APPS.find((candidate) => candidate.route !== app.route);
    const navSection = el('section', 'hub-section app-next-section');
    const navRow = el('div', 'app-next-row');

    const backBottom = el('a', 'app-next-link');
    backBottom.href = '#/';
    backBottom.appendChild(iconBack(16));
    backBottom.appendChild(el('span', null, 'BACK TO SPACED'));
    backBottom.addEventListener('click', (e) => {
      e.preventDefault();
      router.navigate('home');
    });
    navRow.appendChild(backBottom);

    if (otherApp) {
      const siblingLink = el('a', 'app-next-link app-next-forward');
      siblingLink.href = formatHashForRoute(otherApp.route, 'home');
      siblingLink.appendChild(el('span', null, otherApp.name));
      siblingLink.appendChild(iconArrowRight(16));
      siblingLink.addEventListener('click', (e) => {
        e.preventDefault();
        router.navigate(otherApp.route);
      });
      navRow.appendChild(siblingLink);
    }

    navSection.appendChild(navRow);
    frag.appendChild(navSection);

    sectionsWrap.replaceChildren(frag);
  }

  function renderRoute(route) {
    const app = getAppByRoute(route);
    if (app) {
      buildAppDetailView(app);
    } else {
      buildHomeView();
    }
    main.scrollTop = 0;
    requestAnimationFrame(() => infinity.redraw());
  }

  router = createHashRouter({
    routes: ROUTES,
    defaultRoute: 'home',
    onChange: (nextRoute) => {
      renderRoute(nextRoute);
    },
  });

  renderRoute(router.getRoute());
  router.start();

  // Brand returns home & scrolls to top
  brandBtn.addEventListener('click', () => {
    if (router.getRoute() !== 'home') {
      router.navigate('home');
      return;
    }
    setHomeActiveNav(null);
    main.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  });

  skipLink.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToTarget(sectionsWrap);
    sectionsWrap.focus({ preventScroll: true });
  });

  // PWA Install Prompt
  let deferredInstallEvent = null;
  if (!detectStandalone()) {
    watchInstallPrompt({
      onReady: (evt) => {
        deferredInstallEvent = evt;
        installBtn.hidden = false;
      },
      onInstalled: () => {
        deferredInstallEvent = null;
        installBtn.hidden = true;
        iosGuide.hidden = true;
      },
    });

    if (detectIOS()) {
      installBtn.hidden = false;
    }
  }

  installBtn.addEventListener('click', async () => {
    if (deferredInstallEvent) {
      await deferredInstallEvent.prompt();
      const choice = await deferredInstallEvent.userChoice;
      if (choice?.outcome === 'accepted') {
        installBtn.hidden = true;
      }
      deferredInstallEvent = null;
      return;
    }
    if (detectIOS()) {
      iosGuide.hidden = !iosGuide.hidden;
    }
  });

  // Respect explicit ?theme=light or ?theme=dark query if provided
  const params = new URLSearchParams(window.location.search);
  const queryTheme = params.get('theme');
  if (queryTheme === THEME_DARK || queryTheme === THEME_LIGHT) {
    currentTheme = applyTheme(queryTheme);
    syncThemeUI();
    infinity.redraw();
  }
}

renderApp();
