(() => {
  function track(element) {
    if (typeof window.gtag !== 'function') return;

    const paper = element.closest('article.paper');
    const parameters = paper ? {
      paper_id: paper.id,
      paper_title: paper.querySelector('h3').textContent.trim(),
    } : {};

    window.gtag('event', element.dataset.event, parameters);
  }

  function trackLink(event) {
    if (event.defaultPrevented || (event.type === 'auxclick' && event.button !== 1)) return;

    const link = event.target.closest?.('a[data-event]');
    if (link) track(link);
  }

  document.addEventListener('click', trackLink);
  document.addEventListener('auxclick', trackLink);

  for (const abstract of document.querySelectorAll('details[data-event]')) {
    abstract.addEventListener('toggle', () => {
      if (abstract.open) track(abstract);
    });
  }
})();
