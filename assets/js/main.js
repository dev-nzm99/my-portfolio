// Customize the portrait, CV and LinkedIn configuration here.
const portfolioConfig = {
  email: 'nazmulislam93400@gmail.com',
  profileImage: 'assets/images/profile.jpg',
  profileAlt: 'Portrait of Nazmul Islam',
  cvPath: 'assets/documents/resume.pdf',
  cvAvailable: false,
  linkedIn: '' // Insert your personal https://www.linkedin.com/in/... URL.
};
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-navigation');
  const closeMenu = () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.innerHTML = '<i class="bi bi-list" aria-hidden="true"></i>';
  };
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.innerHTML = '<i class="bi ' + (open ? 'bi-x-lg' : 'bi-list') + '" aria-hidden="true"></i>';
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav?.classList.contains('is-open')) {
      closeMenu(); menuButton.focus();
    }
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('click', (event) => {
    if (nav?.classList.contains('is-open') && !event.composedPath().includes(nav) && !event.composedPath().includes(menuButton)) closeMenu();
  });
  document.querySelectorAll('[data-profile]').forEach(img => {
    img.src = portfolioConfig.profileImage;
    img.alt = portfolioConfig.profileAlt;
  });
  document.querySelectorAll('[data-email]').forEach(link => {
    if (link.matches('a')) link.href = 'mailto:' + portfolioConfig.email;
    if (link.dataset.email === 'text') link.textContent = portfolioConfig.email;
  });
  document.querySelectorAll('[data-linkedin]').forEach(link => {
    const valid = /^https:\/\/www\.linkedin\.com\/in\/[^\s/?#]+/.test(portfolioConfig.linkedIn);
    if (valid) { link.href = portfolioConfig.linkedIn; link.hidden = false; }
  });
  const cvDialog = document.querySelector('#cv-dialog');
  document.querySelectorAll('[data-cv]').forEach(button => {
    button.addEventListener('click', () => {
      if (portfolioConfig.cvAvailable) {
        const link = document.createElement('a');
        link.href = portfolioConfig.cvPath; link.download = 'Nazmul-Islam-CV.pdf'; link.click();
      } else if (cvDialog) cvDialog.showModal();
    });
  });
  cvDialog?.querySelector('[data-close]')?.addEventListener('click', () => cvDialog.close());

  // Only hide elements when the browser supports intersection observation.
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.remove('pending'); observer.unobserve(entry.target); }
      });
    }, {threshold: .08});
    document.querySelectorAll('.reveal').forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight) el.classList.add('pending');
      observer.observe(el);
    });
  }
});
