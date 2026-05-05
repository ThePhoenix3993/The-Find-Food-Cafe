document.addEventListener("DOMContentLoaded", () => {
  // Initialize Feather icons
  if (typeof feather !== 'undefined') {
    feather.replace();
  }

  // Load animations
  const loadElements = document.querySelectorAll('.animate-on-load, .hero-content');
  setTimeout(() => {
    loadElements.forEach(el => el.classList.add('is-visible'));
  }, 100);

  // Scroll animations via Intersection Observer
  const observerOptions = {
    root: null,
    rootMargin: "-100px",
    threshold: 0
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in-section').forEach(section => {
    observer.observe(section);
  });

  // Parallax Scroll Effects
  const globalBg = document.getElementById('globalBg');
  const heroBg = document.getElementById('heroBg');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Global background parallax
    if (globalBg) {
      let globalScale = 1 + (scrollY / 2500) * 0.15;
      if (globalScale > 1.15) globalScale = 1.15;
      
      let globalOpacity = 0.4 - (scrollY / 1000) * 0.25;
      if (globalOpacity < 0.15) globalOpacity = 0.15;

      globalBg.style.transform = `scale(${globalScale})`;
      globalBg.style.opacity = globalOpacity;
    }

    // Hero background parallax
    if (heroBg) {
      let heroScale = 1 + (scrollY / 1000) * 0.15;
      if (heroScale > 1.15) heroScale = 1.15;

      let heroOp = 1 - (scrollY / 800);
      if (heroOp < 0) heroOp = 0;

      heroBg.style.transform = `scale(${heroScale})`;
      heroBg.style.opacity = heroOp;
    }
  });

  // Handle hash scroll on load
  if (window.location.hash) {
    setTimeout(() => {
      const id = window.location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  }
});
