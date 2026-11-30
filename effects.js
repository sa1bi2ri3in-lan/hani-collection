// HANI COLLECTION luxury motion effects
(() => {
  const loader = document.getElementById("luxury-loader");
  const hideLoader = () => {
    if (loader) loader.classList.add("is-hidden");
    document.body.classList.remove("is-loading");
    window.setTimeout(() => loader?.remove(), 850);
  };
  window.addEventListener("load", () => window.setTimeout(hideLoader, 450), { once: true });
  // Safety fallback for slow or interrupted external assets.
  window.setTimeout(hideLoader, 2600);

  const header = document.querySelector(".site-header");
  const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 18);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const revealTargets = [
    ".benefits > div", ".section-heading", ".about-logo", ".about-section > div:last-child",
    ".contact-section > *", "footer > *"
  ];
  document.querySelectorAll(".hero-copy, .hero-art, .products-section, .about-section, .contact-section").forEach(el => el.classList.add("reveal"));
  document.querySelectorAll(revealTargets.join(",")).forEach((el, index) => {
    el.classList.add(index % 2 ? "reveal-right" : "reveal");
    if (el.matches(".benefits > div")) el.style.transitionDelay = `${(index % 3) * 100}ms`;
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  const observeReveals = root => root.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach(el => observer.observe(el));
  observeReveals(document);

  // Product cards are rendered later by store.js, so observe them as they arrive.
  const grid = document.getElementById("product-grid");
  if (grid) {
    const cardObserver = new MutationObserver(() => {
      grid.querySelectorAll(".product-card:not(.reveal)").forEach((card, index) => {
        card.classList.add("reveal");
        card.style.transitionDelay = `${(index % 4) * 85}ms`;
        observer.observe(card);
      });
    });
    cardObserver.observe(grid, { childList: true });
  }
})();
