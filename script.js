const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
const meta = document.querySelector('meta[name="theme-color"]');

function sync() {
  const dark = root.dataset.theme === 'dark';
  if (toggle) {
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.setAttribute('aria-label', dark ? '切换浅色主题' : '切换深色主题');
  }
  if (meta) meta.content = dark ? '#1b1a18' : '#f7f5f0';
}

sync();

if (toggle) {
  toggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('onychen-theme', next); } catch {}
    sync();
  });
}
