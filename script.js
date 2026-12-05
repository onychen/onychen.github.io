const root = document.documentElement;
const toggle = document.querySelector('.theme');
let theme;
try { theme = localStorage.getItem('onychen-theme'); } catch {}
if (theme === 'dark') root.dataset.theme = 'dark';
function updateLabel() {
  const dark = root.dataset.theme === 'dark';
  toggle.setAttribute('aria-label', dark ? '切换浅色主题' : '切换深色主题');
  toggle.setAttribute('aria-pressed', String(dark));
}
updateLabel();
toggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('onychen-theme', next); } catch {}
  updateLabel();
});
