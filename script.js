document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  const faqDetails = document.querySelectorAll('#faq details');
  faqDetails.forEach(targetDetail => {
    targetDetail.addEventListener('toggle', () => {
      const icon = targetDetail.querySelector('.toggle-icon');
      if (icon) {
        icon.textContent = targetDetail.open ? '−' : '+';
      }
      if (targetDetail.open) {
        faqDetails.forEach(detail => {
          if (detail !== targetDetail) {
            detail.removeAttribute('open');
            const otherIcon = detail.querySelector('.toggle-icon');
            if (otherIcon) otherIcon.textContent = '+';
          }
        });
      }
    });
  });

  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
