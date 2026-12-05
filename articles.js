const articleTabs = Array.from(document.querySelectorAll('[role="tab"][data-category]'));
const articlePanels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
function selectCategory(category, updateUrl = false) {
  const selected = articleTabs.find(tab => tab.dataset.category === category) || articleTabs[0];
  for (const tab of articleTabs) {
    const active = tab === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  }
  for (const panel of articlePanels) {
    panel.hidden = panel.id !== selected.getAttribute('aria-controls');
  }
  if (updateUrl) history.replaceState(null, '', '#' + selected.dataset.category);
}
for (const tab of articleTabs) {
  tab.addEventListener('click', () => selectCategory(tab.dataset.category, true));
  tab.addEventListener('keydown', event => {
    const index = articleTabs.indexOf(tab);
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % articleTabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + articleTabs.length) % articleTabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = articleTabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    selectCategory(articleTabs[next].dataset.category, true);
    articleTabs[next].focus();
  });
}
window.addEventListener('hashchange', () => {
  const category = location.hash.slice(1);
  if (articleTabs.some(tab => tab.dataset.category === category)) selectCategory(category);
});
selectCategory(location.hash.slice(1));

