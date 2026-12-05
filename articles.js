// 文章分类 Tab：点击、键盘左右方向键、URL hash（#product / #tech / #life）都能切换。
const tabs = Array.from(document.querySelectorAll('[role="tab"][data-category]'));
const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

function selectCategory(category, updateUrl = false) {
  const selected = tabs.find(tab => tab.dataset.category === category) || tabs[0];
  for (const tab of tabs) {
    const active = tab === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  }
  for (const panel of panels) {
    panel.hidden = panel.id !== selected.getAttribute('aria-controls');
  }
  if (updateUrl) history.replaceState(null, '', '#' + selected.dataset.category);
}

for (const tab of tabs) {
  tab.addEventListener('click', () => selectCategory(tab.dataset.category, true));
  tab.addEventListener('keydown', event => {
    const index = tabs.indexOf(tab);
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    selectCategory(tabs[next].dataset.category, true);
    tabs[next].focus();
  });
}

window.addEventListener('hashchange', () => selectCategory(location.hash.slice(1)));
selectCategory(location.hash.slice(1));
