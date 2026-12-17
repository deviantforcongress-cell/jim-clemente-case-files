(() => {
  const filters = document.querySelector('.filters');
  const count = document.querySelector('#archive-count');
  const records = [...document.querySelectorAll('.archive-list [data-kind]')];
  const buttons = [...filters.querySelectorAll('button')];
  function show(kind) {
    let number = 0;
    for (const record of records) {
      record.hidden = kind !== 'all' && record.dataset.kind !== kind;
      if (!record.hidden) number++;
    }
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === kind));
    count.textContent = number + (number === 1 ? ' item' : ' items');
  }
  for (const button of buttons) button.addEventListener('click', () => show(button.dataset.filter));
  filters.hidden = false;
  show('all');
})();
