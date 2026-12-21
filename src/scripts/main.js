import '../styles/generated.css';
import '../styles/fonts.css';
import { APP_LINKS } from './links.js';
import { applyLanguage, STORAGE_KEY, translations } from './i18n.js';
import QRCode from 'qrcode';

const languageButtons = document.querySelectorAll('#lang-id, #lang-en');
const menuButton = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const personaPicker = document.querySelector('[data-persona-select]');

function updateCarouselIndicatorLabels(language) {
  const label = translations[language].carousel_slide_label;
  document.querySelectorAll('[data-carousel-dots]').forEach((group) => {
    const buttons = [...group.querySelectorAll('.carousel-dot')];
    buttons.forEach((button, index) => {
      button.setAttribute('aria-label', label.replace('{current}', String(index + 1)).replace('{total}', String(buttons.length)));
    });
  });
}

function readSavedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && Object.hasOwn(translations, saved) ? saved : 'id';
  } catch {
    return 'id';
  }
}

function changeLanguage(language) {
  const lang = applyLanguage(language);
  updateCarouselIndicatorLabels(lang);
  document.querySelector('[data-qr-code]')?.setAttribute('aria-label', translations[lang].qr_download_label);
  updatePersonaPreviews();
  updateAppLinks(lang);
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Language switching still works when storage is unavailable.
  }
  if (menuButton) updateMenuLabel(menuButton.getAttribute('aria-expanded') === 'true');
}

function updatePersonaPreviews() {
  if (!personaPicker) return;
  const language = document.documentElement.lang === 'en' ? 'en' : 'id';
  document.querySelectorAll('[data-persona-response]').forEach((response) => {
    const key = `persona_${personaPicker.value}_${response.dataset.personaResponse}`;
    const translatedResponse = translations[language][key];
    if (translatedResponse) {
      response.classList.add('is-updating');
      window.setTimeout(() => {
        response.textContent = translatedResponse;
        requestAnimationFrame(() => response.classList.remove('is-updating'));
      }, 100);
    }
  });
}

personaPicker?.addEventListener('change', updatePersonaPreviews);

function updateMenuLabel(isOpen) {
  if (!menuButton) return;
  const lang = document.documentElement.lang === 'en' ? 'en' : 'id';
  const labelKey = isOpen ? 'menu_close' : 'menu_open';
  const label = translations[lang][labelKey];
  menuButton.setAttribute('aria-label', label);
  menuButton.querySelector('.sr-only')?.replaceChildren(document.createTextNode(label));
  const icon = menuButton.querySelector('.material-symbols-outlined');
  if (icon) icon.textContent = isOpen ? 'close' : 'menu';
}

function setMobileMenu(isOpen) {
  if (!menuButton || !mobileMenu) return;
  menuButton.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.classList.toggle('hidden', !isOpen);
  mobileMenu.inert = !isOpen;
  updateMenuLabel(isOpen);
  if (isOpen) mobileMenu.querySelector('a')?.focus({ preventScroll: true });
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => changeLanguage(button.id.slice(5)));
});

menuButton?.addEventListener('click', () => {
  setMobileMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMobileMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    setMobileMenu(false);
    menuButton.focus();
  }
});

document.querySelectorAll('.faq-item').forEach((item) => {
  const summary = item.querySelector('.faq-summary');
  item.addEventListener('toggle', () => {
    summary?.setAttribute('aria-expanded', String(item.open));
    if (item.open) {
      document.querySelectorAll('.faq-item[open]').forEach((other) => {
        if (other !== item) other.open = false;
      });
    }
  });
});

document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const group = document.querySelector(`[data-carousel-dots="${carousel.id}"]`);
  if (!group) return;

  const cards = [...carousel.children];
  const dots = [...group.querySelectorAll('.carousel-dot')];
  if (!cards.length || !dots.length) return;
  let scrollFrame = 0;

  function updateActiveDot() {
    const carouselLeft = carousel.getBoundingClientRect().left + (Number.parseFloat(getComputedStyle(carousel).paddingLeft) || 0);
    const activeIndex = cards.reduce((closestIndex, card, index) => {
      const closestDistance = Math.abs(cards[closestIndex].getBoundingClientRect().left - carouselLeft);
      const distance = Math.abs(card.getBoundingClientRect().left - carouselLeft);
      return distance < closestDistance ? index : closestIndex;
    }, 0);
    dots.forEach((dot, index) => {
      const active = index === activeIndex;
      dot.classList.toggle('is-active', active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  carousel.addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      updateActiveDot();
    });
  }, { passive: true });
  window.addEventListener('resize', updateActiveDot);

  group.addEventListener('click', (event) => {
    const dot = event.target.closest('.carousel-dot');
    if (!dot) return;
    const target = cards[Number(dot.dataset.slide)];
    if (!target) return;
    const distance = target.getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    carousel.scrollTo({ left: carousel.scrollLeft + distance, behavior: 'smooth' });
  });

  updateActiveDot();
});

const configuredLinks = {
  googleplay: APP_LINKS.googlePlayUrl,
  apkpure: APP_LINKS.apkpureUrl,
  github: APP_LINKS.githubReleasesApkUrl,
};

function updateAppLinks(language = document.documentElement.lang === 'en' ? 'en' : 'id') {
  document.querySelectorAll('[data-app-link]').forEach((link) => {
    const url = configuredLinks[link.dataset.appLink]?.trim();
    if (url) {
      link.onclick = null;
      link.href = url;
      link.removeAttribute('aria-disabled');
      link.removeAttribute('data-link-unavailable');
      if (link.dataset.appLink === 'github') {
        link.removeAttribute('target');
        link.removeAttribute('rel');
        link.setAttribute('download', '');
      } else {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      return;
    }

    link.href = '#';
    link.removeAttribute('target');
    link.removeAttribute('rel');
    link.removeAttribute('download');
    link.setAttribute('aria-disabled', 'true');
    const unavailableKey = link.dataset.linkUnavailable;
    link.onclick = (event) => {
      event.preventDefault();
      if (unavailableKey) window.alert(translations[document.documentElement.lang === 'en' ? 'en' : 'id'][unavailableKey]);
    };
    if (unavailableKey) {
      const label = translations[language][unavailableKey];
      if (label) {
        const item = link.dataset.appLink === 'github' ? translations[language].android_apk : '';
        link.setAttribute('aria-label', item ? `${label}: ${item}` : label);
      }
    }
  });
}

const sectionLinks = document.querySelectorAll('.nav-link[href^="#"]');
if ('IntersectionObserver' in window && sectionLinks.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => {
        const isCurrent = link.hash === `#${entry.target.id}`;
        link.classList.toggle('is-current', isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-25% 0px -65% 0px' });

  document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));
}

changeLanguage(readSavedLanguage());

const qrContainer = document.querySelector('[data-qr-image]');
const qrWrapper = document.querySelector('[data-qr-code]');
if (qrContainer && qrWrapper && APP_LINKS.githubReleasesApkUrl) {
  const lang = document.documentElement.lang === 'en' ? 'en' : 'id';
  qrWrapper.setAttribute('aria-label', translations[lang].qr_download_label);
  QRCode.toString(APP_LINKS.githubReleasesApkUrl, {
    type: 'svg',
    width: 120,
    margin: 1,
    color: { dark: '#17151b', light: '#ffffff' },
  }).then((svg) => {
    qrContainer.innerHTML = svg;
    qrWrapper.setAttribute('aria-label', translations[document.documentElement.lang === 'en' ? 'en' : 'id'].qr_download_label);
  }).catch(() => {
    qrContainer.textContent = translations[document.documentElement.lang === 'en' ? 'en' : 'id'].qr_unavailable;
  });
}

const heroSection = document.getElementById('hero');
const mobileDownloadBar = document.querySelector('[data-mobile-download-bar]');
const closingCta = document.querySelector('.closing-cta');
const siteFooter = document.querySelector('.site-footer');
if (heroSection && mobileDownloadBar && 'IntersectionObserver' in window) {
  const visibility = new Map([[heroSection, true], [closingCta, true], [siteFooter, true]]);
  visibility.delete(null);
  const updateDownloadBar = () => {
    const isVisible = [...visibility.values()].every((intersecting) => !intersecting);
    mobileDownloadBar.classList.toggle('is-visible', isVisible);
    mobileDownloadBar.setAttribute('aria-hidden', String(!isVisible));
    mobileDownloadBar.inert = !isVisible;
  };
  const downloadObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => visibility.set(entry.target, entry.isIntersecting));
    updateDownloadBar();
  }, { threshold: 0.01 });
  visibility.forEach((_, target) => downloadObserver.observe(target));
}

const installDialog = document.querySelector('[data-install-dialog]');
document.querySelectorAll('[data-install-dialog-open]').forEach((button) => {
  button.addEventListener('click', () => installDialog?.showModal());
});
document.querySelector('[data-install-dialog-close]')?.addEventListener('click', () => installDialog?.close());
installDialog?.addEventListener('click', (event) => {
  if (event.target === installDialog) installDialog.close();
});
installDialog?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    installDialog.close();
  }
});

const apiGuideToggle = document.querySelector('[data-api-guide-toggle]');
const apiGuideDetails = document.querySelector('[data-api-guide-details]');
if (apiGuideToggle && apiGuideDetails) {
  const mobileApiGuide = window.matchMedia('(max-width: 768px)');
  const syncApiGuide = () => {
    apiGuideToggle.hidden = !mobileApiGuide.matches;
    apiGuideDetails.hidden = mobileApiGuide.matches && apiGuideToggle.getAttribute('aria-expanded') !== 'true';
  };
  apiGuideToggle.addEventListener('click', () => {
    const expanded = apiGuideToggle.getAttribute('aria-expanded') !== 'true';
    apiGuideToggle.setAttribute('aria-expanded', String(expanded));
    apiGuideDetails.hidden = !expanded;
  });
  mobileApiGuide.addEventListener('change', syncApiGuide);
  syncApiGuide();
}

const chromeLink = document.querySelector('[data-open-chrome]');
if (chromeLink) {
  const scheme = window.location.protocol === 'https:' ? 'https' : 'http';
  chromeLink.href = `intent://${window.location.host}${window.location.pathname}${window.location.search}${window.location.hash}#Intent;scheme=${scheme};package=com.android.chrome;end`;
}

const siteToast = document.querySelector('[data-site-toast]');
let toastTimeout;
function showToast(message) {
  if (!siteToast) return;
  siteToast.textContent = message;
  siteToast.classList.add('is-visible');
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => siteToast.classList.remove('is-visible'), 2600);
}

document.querySelector('[data-copy-page]')?.addEventListener('click', async () => {
  installDialog?.close();
  const lang = document.documentElement.lang === 'en' ? 'en' : 'id';
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(window.location.href);
    } else {
      const input = document.createElement('textarea');
      input.value = window.location.href;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.append(input);
      input.select();
      const copied = document.execCommand('copy');
      input.remove();
      if (!copied) throw new Error('clipboard unavailable');
    }
    showToast(translations[lang].copy_success);
  } catch {
    showToast(translations[lang].copy_failed);
  }
});
