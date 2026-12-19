const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const themeLabel = document.querySelector('.theme-label');
const themeColor = document.querySelector('meta[name="theme-color"]');
const featureButton = document.querySelector('.feature-button');
const moreAbout = document.querySelector('#more-about');

function setTheme(theme) {
  const dark = theme === 'dark';
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
  themeLabel.textContent = `${dark ? 'Light' : 'Dark'} mode`;
  themeColor.setAttribute('content', dark ? '#111827' : '#f5f7fb');
}

let savedTheme;
try { savedTheme = localStorage.getItem('profile-theme'); } catch { /* storage may be unavailable */ }
setTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

themeButton.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
  try { localStorage.setItem('profile-theme', nextTheme); } catch { /* theme still works without storage */ }
});

featureButton.addEventListener('click', () => {
  const expanded = featureButton.getAttribute('aria-expanded') === 'true';
  featureButton.setAttribute('aria-expanded', String(!expanded));
  featureButton.lastElementChild.textContent = expanded ? '+' : '−';
  moreAbout.hidden = expanded;
});
