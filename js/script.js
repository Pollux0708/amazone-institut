// unified script: year, fade-in (IntersectionObserver), mobile menu toggle
document.addEventListener('DOMContentLoaded', function () {
  // set dynamic year
  const year = new Date().getFullYear();
  document.querySelectorAll('#year, #year2').forEach(el => { if(el) el.textContent = year; });

  // fade-in with IntersectionObserver
  const faders = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    faders.forEach(el => obs.observe(el));
  } else {
    faders.forEach(el => el.classList.add('visible'));
  }

  // mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const navUl = document.querySelector('.main-nav ul');
  if (toggle && navUl) {
    toggle.addEventListener('click', () => {
      navUl.classList.toggle('open');
    });
  }
});
