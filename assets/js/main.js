/* Calea Connect — mobiel menu en contactformulier (vanilla JS, geen afhankelijkheden). */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- Mobiel menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      root.classList.toggle('nav-open', open);
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) { setOpen(false); }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    var desktop = window.matchMedia('(min-width: 768px)');
    var onChange = function (e) { if (e.matches) { setOpen(false); } };
    if (desktop.addEventListener) { desktop.addEventListener('change', onChange); }
  }

  /* ---------- Contactformulier (Formward via fetch) ---------- */
  var form = document.getElementById('contact-form');
  if (!form || !window.fetch || !window.FormData || !window.URLSearchParams) { return; }

  var status = form.querySelector('.form-status');
  var button = form.querySelector('button[type="submit"]');
  var buttonText = button.textContent;
  var required = ['name', 'email', 'message'];

  var setStatus = function (text, kind) {
    status.textContent = text;
    status.classList.remove('is-success', 'is-error');
    if (kind) { status.classList.add('is-' + kind); }
  };

  required.forEach(function (name) {
    var field = form.elements[name];
    field.addEventListener('input', function () {
      if (field.getAttribute('aria-invalid') === 'true' && field.checkValidity() && field.value.trim() !== '') {
        field.setAttribute('aria-invalid', 'false');
      }
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var invalid = [];
    required.forEach(function (name) {
      var field = form.elements[name];
      var ok = field.checkValidity() && field.value.trim() !== '';
      field.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (!ok) { invalid.push(field); }
    });
    if (invalid.length) {
      setStatus(form.getAttribute('data-msg-invalid'), 'error');
      invalid[0].focus();
      return;
    }

    button.disabled = true;
    button.textContent = form.getAttribute('data-msg-sending');
    setStatus('', null);

    fetch(form.action, {
      method: 'POST',
      body: new URLSearchParams(new FormData(form)),
      headers: { 'Accept': 'application/json' }
    })
      .then(function (response) {
        if (!response.ok) { throw new Error('HTTP ' + response.status); }
        form.reset();
        setStatus(form.getAttribute('data-msg-success'), 'success');
      })
      .catch(function () {
        setStatus(form.getAttribute('data-msg-error'), 'error');
      })
      .then(function () {
        button.disabled = false;
        button.textContent = buttonText;
      });
  });
})();
