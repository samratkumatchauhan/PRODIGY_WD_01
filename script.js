// Scroll-aware header + mobile menu
const header = document.querySelector('.site-header');
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');
const yearSpan = document.getElementById('year');

// Update year in footer
yearSpan.textContent = new Date().getFullYear();

// Change header style on scroll
const onScroll = () => {
  if (window.scrollY > 12) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
};
window.addEventListener('scroll', onScroll);
onScroll();

// Toggle mobile menu
toggle.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});

// Close the menu when clicking a link (mobile)
menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (menu.classList.contains('open')) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
});
