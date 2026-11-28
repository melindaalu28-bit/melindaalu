(() => {
  const bookshelf = document.querySelector('.bookshelf');
  const selection = document.querySelector('#shelf-selection-text');
  if (!bookshelf || !selection) return;

  const items = bookshelf.querySelectorAll('button[data-kind]');
  items.forEach((item) => {
    const title = item.querySelector('.shelf-title').textContent.trim();
    const artist = item.dataset.artist;
    item.setAttribute('aria-label', artist ? `${title} by ${artist}` : title);
    item.setAttribute('aria-pressed', 'false');
  });

  bookshelf.addEventListener('click', (event) => {
    const item = event.target.closest('button[data-kind]');
    if (!item || !bookshelf.contains(item)) return;

    items.forEach((other) => other.setAttribute('aria-pressed', String(other === item)));
    const title = item.querySelector('.shelf-title').textContent.trim();
    selection.textContent = `${item.dataset.kind} · ${title}${item.dataset.artist ? ` — ${item.dataset.artist}` : ''}`;
  });
})();
