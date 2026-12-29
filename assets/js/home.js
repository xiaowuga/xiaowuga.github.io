const navLinks = [...document.querySelectorAll('.nav-link')];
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

followBookmark();
highlightSection();
window.addEventListener('hashchange', followBookmark);
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);

const portraitFrame = document.querySelector('.portrait-frame');
const portraitMotion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

if (portraitFrame) {
  function resetPortrait() {
    for (const property of ['--portrait-tilt-x', '--portrait-tilt-y', '--portrait-light-x', '--portrait-light-y']) {
      portraitFrame.style.removeProperty(property);
    }
  }

  portraitFrame.addEventListener('pointermove', event => {
    if (!portraitMotion.matches || event.pointerType === 'touch') return;
    const bounds = portraitFrame.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
    portraitFrame.style.setProperty('--portrait-tilt-x', ((0.5 - y) * 12).toFixed(2) + 'deg');
    portraitFrame.style.setProperty('--portrait-tilt-y', ((x - 0.5) * 12).toFixed(2) + 'deg');
    portraitFrame.style.setProperty('--portrait-light-x', (x * 100).toFixed(1) + '%');
    portraitFrame.style.setProperty('--portrait-light-y', (y * 100).toFixed(1) + '%');
  }, { passive: true });
  portraitFrame.addEventListener('pointerleave', resetPortrait);
  portraitFrame.addEventListener('pointercancel', resetPortrait);
  portraitMotion.addEventListener('change', resetPortrait);
}
