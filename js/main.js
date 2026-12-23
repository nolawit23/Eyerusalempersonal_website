document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.nav-menu');

  function setMenuOpen(isOpen) {
    if (!toggle || !menu) return;
    menu.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setMenuOpen(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 760) setMenuOpen(false);
    });
  }

  document.querySelectorAll('[data-year]').forEach(function (year) {
    year.textContent = new Date().getFullYear();
  });

  document.querySelectorAll('.project-image img').forEach(function (image) {
    image.addEventListener('error', function () {
      image.hidden = true;
      var fallback = image.parentElement.querySelector('.image-fallback');
      if (fallback) fallback.hidden = false;
    });
  });

  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;

      var fields = new FormData(contactForm);
      var subject = String(fields.get('subject') || '').trim();
      var body = [
        'Name: ' + String(fields.get('name') || '').trim(),
        'Email: ' + String(fields.get('email') || '').trim(),
        '',
        String(fields.get('message') || '').trim()
      ].join('\n');
      var mailto = 'mailto:eyerusalemnolawit@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var status = document.getElementById('form-status');
      if (status) status.textContent = 'Opening your email application with the message draft.';
      window.location.href = mailto;
    });
  }
});
