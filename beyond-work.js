(() => {
  const destinations = new Map([
    ['#creative-studio', 'creativity.html'],
    ['#places-and-perspectives', 'places.html'],
    ['#movement-and-wellness', 'wellness.html'],
    ['#made-at-home', 'wellness.html#made-at-home'],
    ['#culture-and-curiosity', 'culture-and-curiosity.html']
  ]);
  function redirectOldSection() {
    const destination = destinations.get(location.hash);
    if (destination) location.replace(destination);
  }
  window.addEventListener('hashchange', redirectOldSection);
  redirectOldSection();
})();
