import '../styles/generated.css';
import '../styles/fonts.css';
import { APP_LINKS } from './links.js';
import { applyLanguage, STORAGE_KEY, translations } from './i18n.js';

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
    if (translatedResponse) response.textContent = translatedResponse;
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
    link.onclick = (event) => event.preventDefault();
    const unavailableKey = link.dataset.linkUnavailable;
    if (unavailableKey) {
      const label = translations[language][unavailableKey];
      const text = link.matches('[data-i18n]') ? link : link.querySelector('[data-i18n]');
      if (text && label) text.textContent = label;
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
