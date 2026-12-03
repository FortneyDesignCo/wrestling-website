// Hamburger menu (option B): Menu button opens the dropdown sheet under
// the bar; Teams expands in place to the five team pages. Closes on Menu
// tap, scrim tap, any link tap, or Escape.
(function () {
  var nav = document.getElementById('site-nav');
  if (!nav) return;
  var menuBtn = nav.querySelector('.menu-btn');
  var sheet = nav.querySelector('.sheet');
  var teamsItem = nav.querySelector('.teams-item');
  var teamsBtn = nav.querySelector('.teams-btn');

  var scrim = document.createElement('div');
  scrim.className = 'nav-scrim';
  scrim.setAttribute('aria-hidden', 'true');
  document.body.appendChild(scrim);

  function closeMenu() {
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
    scrim.classList.remove('visible');
    if (teamsItem) {
      teamsItem.classList.remove('open');
      teamsBtn.setAttribute('aria-expanded', 'false');
    }
  }

  function openMenu() {
    nav.classList.add('is-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Close menu');
    scrim.classList.add('visible');
  }

  menuBtn.addEventListener('click', function () {
    if (nav.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (teamsBtn) {
    teamsBtn.addEventListener('click', function () {
      var open = teamsItem.classList.toggle('open');
      teamsBtn.setAttribute('aria-expanded', open);
    });
  }

  scrim.addEventListener('click', closeMenu);

  // Tapping any link in the sheet closes the menu.
  sheet.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });
})();
