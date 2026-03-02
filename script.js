const toggle = document.querySelector('.theme-toggle');
const body = document.body;

const setTheme = (theme) => {
  body.setAttribute('data-theme', theme);
  toggle.textContent = theme === 'dark' ? '☀️' : '🌙';
};

// Thème système initial
if (window.matchMedia?.('(prefers-color-scheme: dark)')?.matches) {
  setTheme('dark');
} else {
  setTheme('light');
}

// Suivi des changements système
window.matchMedia('(prefers-color-scheme: dark)')
  .addEventListener('change', e => setTheme(e.matches ? 'dark' : 'light'));

// Clic manuel
toggle.addEventListener('click', () => {
  setTheme(body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

// Bouton "Cliquer" : incrémente un compteur et affiche une alerte
const cliquerBtn = document.getElementById('cliquer');
const clickCountSpan = document.getElementById('click-count');
let clickCount = 0;
if (cliquerBtn) {
  cliquerBtn.addEventListener('click', () => {
    clickCount += 1;
    if (clickCountSpan) clickCountSpan.textContent = String(clickCount);
    alert(`Bouton cliqué ${clickCount} fois`);
  });
}