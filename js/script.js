document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      const isHidden = mobileMenu.classList.toggle('hidden');
      menuToggle.setAttribute('aria-expanded', String(!isHidden));
    });
  }

  // Smooth scrolling for in-page anchor links & auto-close mobile menu
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }

      if (mobileMenu && !mobileMenu.classList.contains('hidden') && this.closest('#mobile-menu')) {
        mobileMenu.classList.add('hidden');
        if (menuToggle) {
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // 2-Click DSGVO OpenStreetMap loader (no third-party request until user clicks)
  const loadMapBtn = document.getElementById('load-map-btn');
  const mapContainer = document.getElementById('map-container');
  if (loadMapBtn && mapContainer) {
    loadMapBtn.addEventListener('click', function () {
      const src = mapContainer.getAttribute('data-map-src');
      const title = mapContainer.getAttribute('data-map-title') || 'Anfahrtskarte';
      if (!src) return;
      const iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.title = title;
      iframe.className = 'w-full h-[350px] border-0';
      iframe.setAttribute('loading', 'lazy');
      iframe.setAttribute('referrerpolicy', 'no-referrer');
      mapContainer.innerHTML = '';
      mapContainer.appendChild(iframe);
    });
  }
});
