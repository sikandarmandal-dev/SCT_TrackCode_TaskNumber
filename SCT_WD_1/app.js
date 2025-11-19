const menuButton = document.getElementById('menuButton');
const sidebar = document.getElementById('sidebar');
const closeBtn = document.getElementById('closeSidebar');
const overlay = document.getElementById('overlay');

function openSidebar() {
  sidebar.classList.add('open');
  overlay.hidden = false;
  sidebar.setAttribute('aria-hidden', 'false');
  menuButton.querySelector('button').setAttribute('aria-expanded', 'true');
  overlay.focus();
}

function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.hidden = true;
  sidebar.setAttribute('aria-hidden', 'true');
  menuButton.querySelector('button').setAttribute('aria-expanded', 'false');
  menuButton.querySelector('button').focus();
}

menuButton?.addEventListener('click', (e) => {
  const expanded = menuButton.querySelector('button').getAttribute('aria-expanded') === 'true';
  if (!expanded) openSidebar(); else closeSidebar();
});

closeBtn?.addEventListener('click', closeSidebar);
overlay?.addEventListener('click', closeSidebar);

/* close on Escape key */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sidebar.classList.contains('open')) closeSidebar();
});
