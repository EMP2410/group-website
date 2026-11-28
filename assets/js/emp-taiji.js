/* Hidden entry point to the neutron / synchrotron technique map.
 *
 * Registered via `plugins_js` in params.yaml, which concatenates this file into
 * the theme's IIFE bundle — hence the IIFE wrapper (no top-level declarations
 * leak into the shared scope).
 *
 * The button in the navbar is deliberately quiet: a small taiji glyph that
 * brightens on hover. Clicking it opens a full-screen overlay that frames the
 * map page (static/techniques/taiji_cloud_demo.html).
 *
 * The iframe is built on the first open and torn down again on close, so the
 * ~1 MB of Three.js / Vue is only fetched when somebody asks for the map and
 * the WebGL context is released when they are done with it. The files
 * themselves stay in the browser cache, so re-opening costs a re-parse rather
 * than a download.
 */
(function () {
  'use strict';

  function init() {
    var openers = document.querySelectorAll('[data-taiji-open]');
    var modal = document.getElementById('emp-taiji-modal');
    if (!openers.length || !modal) return;

    var stage = modal.querySelector('[data-taiji-stage]');
    var loading = modal.querySelector('[data-taiji-loading]');
    var closeBtn = modal.querySelector('.emp-taiji-modal__close');
    if (!stage) return;

    var src = stage.getAttribute('data-src');
    var lastFocus = null;
    var frame = null;

    function build() {
      if (frame) return;
      frame = document.createElement('iframe');
      frame.className = 'emp-taiji-modal__frame';
      frame.setAttribute('title', 'Neutron and synchrotron technique map');
      frame.setAttribute('allowfullscreen', '');
      frame.addEventListener('load', function () {
        if (loading && loading.parentNode) loading.parentNode.removeChild(loading);
        loading = null;
      });
      frame.src = src;
      stage.appendChild(frame);
    }

    function teardown() {
      if (frame && frame.parentNode) frame.parentNode.removeChild(frame);
      frame = null;
      if (!loading) {
        loading = document.createElement('p');
        loading.className = 'emp-taiji-modal__loading';
        loading.setAttribute('data-taiji-loading', '');
        loading.textContent = 'Loading the technique map…';
        stage.appendChild(loading);
      }
    }

    function onKeydown(e) {
      if (e.key === 'Escape' || e.key === 'Esc') {
        close();
        return;
      }
      // Keep the keyboard inside the dialog while it is open.
      if (e.key === 'Tab' && closeBtn) {
        e.preventDefault();
        closeBtn.focus();
      }
    }

    function open() {
      lastFocus = document.activeElement;
      modal.hidden = false;
      document.body.classList.add('emp-taiji-open');
      build();
      document.addEventListener('keydown', onKeydown);
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove('emp-taiji-open');
      document.removeEventListener('keydown', onKeydown);
      teardown();
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    // Both entry points — the quiet glyph in the icon row and the labelled
    // item in the collapsed mobile menu — open the same overlay. They are real
    // links to the standalone page, so without JavaScript they still land
    // somewhere useful.
    Array.prototype.forEach.call(openers, function (opener) {
      opener.addEventListener('click', function (e) {
        e.preventDefault();
        open();
      });
    });

    Array.prototype.forEach.call(modal.querySelectorAll('[data-taiji-close]'), function (el) {
      el.addEventListener('click', close);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
