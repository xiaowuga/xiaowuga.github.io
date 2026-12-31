const navLinks = [...document.querySelectorAll('.nav-link[href^="#"]')];
const sections = navLinks.map(link => document.querySelector(link.hash));
const header = document.querySelector('.site-header');

// Keep bookmarks from the previous, Markdown-generated headings working.
const aliases = {
  '-news': 'news',
  '-publications': 'publications',
  '-selected-publications': 'publications',
  'more-papers': 'publications',
  '-internships': 'experience',
  '-education': 'education',
  '-educations': 'education',
  '-honors-and-awards': 'honors'
};

function followBookmark() {
  const oldId = location.hash.slice(1);
  const id = Object.hasOwn(aliases, oldId) ? aliases[oldId] : oldId;
  const target = document.getElementById(id);
  if (!target) return;
  if (id !== oldId) {
    history.replaceState(null, '', '#' + id);
    target.scrollIntoView();
  }
}

function highlightSection() {
  const boundary = header.offsetHeight + 36;
  let active = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= boundary) active = index;
  });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    active = sections.length - 1;
  }
  navLinks.forEach((link, index) => {
    if (index === active && !link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
    if (index !== active) link.removeAttribute('aria-current');
  });
}

if (navLinks.length) {
  followBookmark();
  highlightSection();
  window.addEventListener('hashchange', followBookmark);
  window.addEventListener('scroll', highlightSection, { passive: true });
  window.addEventListener('resize', highlightSection);
}

const portraitButton = document.querySelector('button.portrait');
if (portraitButton) {
  let portraitEffectTimeout;
  portraitButton.addEventListener('click', () => {
    clearTimeout(portraitEffectTimeout);
    portraitButton.classList.remove('is-activated');
    // Restart the effect if the avatar is clicked again before it finishes.
    void portraitButton.offsetWidth;
    portraitButton.classList.add('is-activated');
    portraitEffectTimeout = setTimeout(() => portraitButton.classList.remove('is-activated'), 900);
  });
}
