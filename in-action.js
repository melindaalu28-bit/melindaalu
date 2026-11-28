const transitionLinks = document.querySelectorAll("[data-transition-link]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

transitionLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      link.target ||
      reducedMotion.matches
    ) {
      return;
    }

    event.preventDefault();
    document.body.classList.add("is-leaving");
    window.setTimeout(() => {
      window.location.assign(link.href);
    }, 200);
  });
});
