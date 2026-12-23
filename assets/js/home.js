const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = navLinks.map(link => document.querySelector(link.hash));
const morePapers = document.querySelector('#more-papers');
const header = document.querySelector('.site-header');

// Keep bookmarks from the previous, Markdown-generated headings working.
const aliases = {
  '-news': 'news',
  '-publications': 'publications',
  '-selected-publications': 'publications',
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
  if (id !== oldId) history.replaceState(null, '', '#' + id);
  if (morePapers && (id === 'publications' || morePapers.contains(target))) morePapers.open = true;
  if (id !== oldId || target.closest('details')) target.scrollIntoView();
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
if (morePapers) {
  morePapers.addEventListener('toggle', highlightSection);
  navLinks.find(link => link.hash === '#publications')?.addEventListener('click', () => {
    morePapers.open = true;
  });
  let wasOpen;
  window.addEventListener('beforeprint', () => {
    wasOpen = morePapers.open;
    morePapers.open = true;
  });
  window.addEventListener('afterprint', () => { morePapers.open = wasOpen; });
}
