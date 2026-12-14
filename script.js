const menu = document.getElementById('menu');
const links = document.getElementById('links');
const navLinks = links.querySelectorAll('a');
function closeMenu() {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
navLinks.forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});
function updateNavigation() {
  let current = 'home';
  document.querySelectorAll('main section').forEach(section => {
    if (section.getBoundingClientRect().top <= 120) current = section.id;
  });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) current = 'contact';
  navLinks.forEach(link => {
    const active = link.hash === '#' + current;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, {passive: true});
document.getElementById('year').textContent = new Date().getFullYear();
updateNavigation();
