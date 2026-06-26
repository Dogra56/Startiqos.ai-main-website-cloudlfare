/*!
 * StartiqosAI — Cookie Preferences System
 * Modular, accessible, production-ready
 * Version: 2.0.0 — premium modal-only experience (no banner)
 */
(function () {
  'use strict';

  /* ─────────────────────────────────────────────
     CONFIG
  ───────────────────────────────────────────── */
  var CONFIG = {
    storageKey: 'startiqos_cookie_consent',
    openDelay: 400, // ms before the modal animates in on first visit
    categories: {
      essential: {
        label: 'Essential Cookies',
        statusLabel: 'Always Active',
        description: 'Required for login, security, authentication, routing, and platform functionality.',
        badges: ['Authentication', 'Session Management', 'Security', 'Load Balancing', 'CSRF Protection'],
        required: true,
        default: true
      },
      analytics: {
        label: 'Analytics Cookies',
        description: 'Help us understand how founders use STARTIQOS.AI so we can improve product performance.',
        badges: ['Usage Analytics', 'Performance', 'Error Tracking', 'Platform Insights'],
        required: false,
        default: false
      },
      functional: {
        label: 'Functional Cookies',
        description: 'Remember dashboard preferences, language, theme, and workspace settings.',
        badges: ['Theme', 'Language', 'Dashboard', 'Saved Preferences'],
        required: false,
        default: false
      },
      ai: {
        label: 'AI Experience Cookies',
        description: 'Improve AI recommendations, startup suggestions, workflow intelligence, and personalized founder insights.',
        badges: ['AI Suggestions', 'Workflow Intelligence', 'Startup Recommendations', 'Personalization'],
        required: false,
        default: false
      }
    },
    // Resolve paths relative to page location (works on subdirectories too)
    links: {
      privacy: _resolvePath('legal.html#privacy'),
      cookies: _resolvePath('legal.html#cookies'),
      terms:   _resolvePath('legal.html#terms')
    }
  };

  /* Helper: resolve legal page path from any directory depth */
  function _resolvePath(file) {
    var currentDir = window.location.pathname.replace(/\/[^/]*$/, '');
    if (currentDir && currentDir !== '/') {
      var pathParts = currentDir.split('/').filter(Boolean);
      if (pathParts.length > 0) {
        return '../' + file;
      }
    }
    return file;
  }

  /* ─────────────────────────────────────────────
     STATE
  ───────────────────────────────────────────── */
  var _state = {
    preferences: null   // Saved preferences object, or null if no decision yet
  };

  /* ─────────────────────────────────────────────
     STORAGE
  ───────────────────────────────────────────── */
  function _loadPreferences() {
    try {
      var raw = localStorage.getItem(CONFIG.storageKey);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.hasOwnProperty('essential')) {
        return parsed;
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  function _savePreferences(prefs, consentType) {
    try {
      var data = Object.assign({}, prefs, {
        type: consentType, // 'accepted' | 'rejected' | 'custom'
        timestamp: new Date().toISOString(),
        version: '2.0'
      });
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(data));
      _state.preferences = data;
    } catch (e) {
      // localStorage not available — fail silently
    }
  }

  /* ─────────────────────────────────────────────
     DOM HELPERS
  ───────────────────────────────────────────── */
  function _el(id) { return document.getElementById(id); }
  function _qs(sel, ctx) { return (ctx || document).querySelector(sel); }
  function _qsa(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  /* Focus trap for accessibility */
  function _createFocusTrap(containerEl) {
    var focusable = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

    function getElements() {
      return _qsa(focusable, containerEl).filter(function (el) {
        return !el.closest('[hidden]') && el.offsetParent !== null;
      });
    }

    function handler(e) {
      if (e.key !== 'Tab') return;
      var els = getElements();
      if (!els.length) return;
      var first = els[0];
      var last  = els[els.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    return {
      activate: function () { containerEl.addEventListener('keydown', handler); },
      deactivate: function () { containerEl.removeEventListener('keydown', handler); }
    };
  }

  /* ─────────────────────────────────────────────
     BUILD HTML
  ───────────────────────────────────────────── */
  function _buildHTML() {
    var links = CONFIG.links;

    var categoriesHTML = Object.keys(CONFIG.categories).map(function (key) {
      var cat = CONFIG.categories[key];

      var toggleHTML = cat.required
        ? [
            '<label class="ck-toggle" aria-label="' + cat.label + ' — locked, always on">',
              '<input type="checkbox" checked disabled aria-checked="true" id="ck-toggle-' + key + '">',
              '<span class="ck-toggle-track"></span>',
              '<svg class="ck-toggle-lock" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="11" width="16" height="9" rx="2" stroke="#04040a" stroke-width="2"/><path d="M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11" stroke="#04040a" stroke-width="2" stroke-linecap="round"/></svg>',
            '</label>'
          ].join('')
        : [
            '<label class="ck-toggle" aria-label="Toggle ' + cat.label + '">',
              '<input type="checkbox" id="ck-toggle-' + key + '" aria-checked="false">',
              '<span class="ck-toggle-track"></span>',
            '</label>'
          ].join('');

      var statusBadge = cat.required
        ? '<span class="ck-badge-required">' + (cat.statusLabel || 'Always On') + '</span>'
        : '';

      var badgesHTML = '<div class="ck-badge-row">' + cat.badges.map(function (b) {
        return '<span class="ck-tag">' + b + '</span>';
      }).join('') + '</div>';

      return [
        '<div class="ck-category' + (cat.required ? ' ck-required ck-active' : '') + '" id="ck-card-' + key + '" role="group" aria-labelledby="ck-cat-name-' + key + '">',
          '<div class="ck-category-header">',
            '<div class="ck-category-name-wrap">',
              '<p class="ck-category-name" id="ck-cat-name-' + key + '">' + cat.label + '</p>',
              statusBadge,
            '</div>',
            toggleHTML,
          '</div>',
          '<p class="ck-category-desc">' + cat.description + '</p>',
          badgesHTML,
        '</div>'
      ].join('');
    }).join('');

    var modalHTML = [
      '<div id="ck-modal-overlay" class="ck-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="ck-modal-title" aria-describedby="ck-modal-intro">',
        '<div class="ck-modal" id="ck-modal">',
          '<div class="ck-modal-header">',
            '<div class="ck-modal-header-text">',
              '<p class="ck-modal-eyebrow"><span class="ck-modal-eyebrow-dash"></span>Privacy Controls</p>',
              '<h2 class="ck-modal-title" id="ck-modal-title"><span class="ck-modal-emoji" aria-hidden="true">\uD83C\uDF6A</span> Cookie Preferences</h2>',
            '</div>',
            '<button class="ck-modal-close" id="ck-modal-close" aria-label="Close cookie preferences">&times;</button>',
          '</div>',

          '<div class="ck-modal-body">',
            '<p class="ck-modal-intro" id="ck-modal-intro">',
              'We use cookies and similar technologies to improve your experience, secure the platform, analyze usage, ',
              'and personalize your startup journey. You can control which cookies you allow.',
            '</p>',

            '<div class="ck-categories" id="ck-categories" role="group" aria-label="Cookie categories">',
              categoriesHTML,
            '</div>',
          '</div>',

          '<div class="ck-modal-links">',
            '<a href="' + links.privacy + '">Privacy Policy</a>',
            '<span>&middot;</span>',
            '<a href="' + links.cookies + '">Cookie Policy</a>',
            '<span>&middot;</span>',
            '<a href="' + links.terms + '">Terms of Service</a>',
          '</div>',

          '<p class="ck-modal-note">You can change your cookie preferences at any time from the website footer.</p>',

          '<div class="ck-modal-footer">',
            '<button class="ck-btn ck-btn-ghost" id="ck-modal-reject" aria-label="Reject optional cookies">Reject Optional</button>',
            '<button class="ck-btn ck-btn-secondary" id="ck-modal-save" aria-label="Save cookie preferences">Save Preferences</button>',
            '<button class="ck-btn ck-btn-primary" id="ck-modal-accept-all" aria-label="Accept all cookies">Accept All</button>',
          '</div>',
        '</div>',
      '</div>'
    ].join('');

    return modalHTML;
  }

  /* ─────────────────────────────────────────────
     MODAL CONTROLS
  ───────────────────────────────────────────── */
  var _overlay = null;
  var _focusTrap = null;
  var _previousFocus = null;

  function _openModal(forced) {
    _overlay = _el('ck-modal-overlay');
    if (!_overlay) return;

    _syncToggles();

    if (forced) {
      _overlay.classList.add('ck-forced');
    } else {
      _overlay.classList.remove('ck-forced');
    }

    _previousFocus = document.activeElement;

    _overlay.classList.remove('ck-hidden');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        _overlay.classList.add('ck-visible');

        var modal = _el('ck-modal');
        if (modal) {
          var firstFocusable = forced
            ? _qs('input:not([disabled])', modal) || _qs('button:not([disabled])', modal)
            : _qs('button:not([disabled]), input:not([disabled])', modal);
          if (firstFocusable) firstFocusable.focus();
        }
      });
    });

    var modal = _el('ck-modal');
    if (modal) {
      _focusTrap = _createFocusTrap(modal);
      _focusTrap.activate();
    }

    document.body.style.overflow = 'hidden';
  }

  function _closeModal() {
    _overlay = _el('ck-modal-overlay');
    if (!_overlay) return;

    // Forced (first-visit) modal cannot be closed without a decision —
    // give a gentle shake to signal a choice is required.
    if (_overlay.classList.contains('ck-forced')) {
      var modal = _el('ck-modal');
      if (modal) {
        modal.classList.remove('ck-shake');
        // restart animation
        void modal.offsetWidth;
        modal.classList.add('ck-shake');
        setTimeout(function () { modal.classList.remove('ck-shake'); }, 500);
      }
      return;
    }

    _overlay.classList.remove('ck-visible');
    _overlay.classList.add('ck-hidden');

    if (_previousFocus && _previousFocus.focus) {
      _previousFocus.focus();
    }

    if (_focusTrap) {
      _focusTrap.deactivate();
      _focusTrap = null;
    }

    document.body.style.overflow = '';
  }

  /* Internal close used right after a decision has been made —
     always allowed, regardless of forced state. */
  function _dismissModal() {
    _overlay = _el('ck-modal-overlay');
    if (!_overlay) return;

    _overlay.classList.remove('ck-forced');
    _overlay.classList.remove('ck-visible');
    _overlay.classList.add('ck-hidden');

    if (_previousFocus && _previousFocus.focus) {
      _previousFocus.focus();
    }

    if (_focusTrap) {
      _focusTrap.deactivate();
      _focusTrap = null;
    }

    document.body.style.overflow = '';
  }

  /* ─────────────────────────────────────────────
     TOGGLE SYNC
  ───────────────────────────────────────────── */
  function _updateCardActiveState(key, isActive) {
    var card = _el('ck-card-' + key);
    if (!card) return;
    card.classList.toggle('ck-active', isActive);
  }

  function _syncToggles() {
    var prefs = _state.preferences || {};

    Object.keys(CONFIG.categories).forEach(function (key) {
      var cat = CONFIG.categories[key];
      if (cat.required) {
        _updateCardActiveState(key, true);
        return;
      }

      var input = _el('ck-toggle-' + key);
      if (!input) return;

      var value = prefs.hasOwnProperty(key) ? prefs[key] : cat.default;
      input.checked = value;
      input.setAttribute('aria-checked', String(value));
      _updateCardActiveState(key, value);
    });
  }

  function _readToggles() {
    var prefs = { essential: true };

    Object.keys(CONFIG.categories).forEach(function (key) {
      var cat = CONFIG.categories[key];
      if (cat.required) return;

      var input = _el('ck-toggle-' + key);
      prefs[key] = input ? input.checked : cat.default;
    });

    return prefs;
  }

  /* ─────────────────────────────────────────────
     ACTIONS
  ───────────────────────────────────────────── */
  function _acceptAll() {
    var prefs = { essential: true };
    Object.keys(CONFIG.categories).forEach(function (key) {
      prefs[key] = true;
    });
    _savePreferences(prefs, 'accepted');
    _dismissModal();
    _dispatchEvent('cookieConsentAcceptAll', prefs);
  }

  function _rejectOptional() {
    var prefs = { essential: true };
    Object.keys(CONFIG.categories).forEach(function (key) {
      prefs[key] = CONFIG.categories[key].required ? true : false;
    });
    _savePreferences(prefs, 'rejected');
    _dismissModal();
    _dispatchEvent('cookieConsentReject', prefs);
  }

  function _saveCustom() {
    var prefs = _readToggles();
    _savePreferences(prefs, 'custom');
    _dismissModal();
    _dispatchEvent('cookieConsentSave', prefs);
  }

  /* Custom event dispatch for analytics integrations */
  function _dispatchEvent(name, prefs) {
    try {
      var ev = new CustomEvent(name, { detail: { preferences: prefs }, bubbles: true });
      document.dispatchEvent(ev);
    } catch (e) { /* no-op */ }
  }

  /* ─────────────────────────────────────────────
     FOOTER LINK INJECTION
  ───────────────────────────────────────────── */
  function _makeFooterLink() {
    var link = document.createElement('button');
    link.type = 'button';
    link.className = 'ck-footer-link';
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-label', 'Manage cookie preferences');
    link.textContent = 'Cookie Preferences';
    link.addEventListener('click', function () { _openModal(false); });
    return link;
  }

  function _injectFooterLinks() {
    // Strategy 1: footer-col with "Legal" heading (index.html)
    var footerCols = _qsa('.footer-col, .foot-col');
    footerCols.forEach(function (col) {
      var heading = _qs('h5, h4', col);
      if (heading && heading.textContent.trim() === 'Legal') {
        if (_qs('.ck-footer-link', col)) return;
        col.appendChild(_makeFooterLink());
      }
    });

    // Strategy 2: footer-bottom-links (index.html)
    var bottomLinks = _qs('.footer-bottom-links');
    if (bottomLinks && !_qs('.ck-footer-link', bottomLinks)) {
      var sep = document.createElement('span');
      sep.setAttribute('aria-hidden', 'true');
      sep.style.color = 'rgba(255,255,255,0.15)';
      sep.textContent = '\u00B7';
      bottomLinks.appendChild(sep);
      bottomLinks.appendChild(_makeFooterLink());
    }

    // Strategy 3: foot-legal-links / foot-legal (legal.html, industries/)
    var legalLinks = _qs('.foot-legal-links, .foot-legal');
    if (legalLinks && !_qs('.ck-footer-link', legalLinks)) {
      legalLinks.appendChild(_makeFooterLink());
    }

    // Strategy 4: simple page-foot (about.html, services.html, login.html)
    var pageFoot = _qs('.page-foot');
    if (pageFoot && !_qs('.ck-footer-link', pageFoot)) {
      pageFoot.appendChild(document.createTextNode(' \u00B7 '));
      var link = _makeFooterLink();
      link.style.color = 'inherit';
      link.style.fontSize = 'inherit';
      pageFoot.appendChild(link);
    }

    // Strategy 5: industries hub copyright strip (industries.html)
    var indFoot = _qs('.ind-foot');
    if (indFoot && !_qs('.ck-footer-link', indFoot)) {
      indFoot.appendChild(document.createTextNode(' \u00B7 '));
      var indLink = _makeFooterLink();
      indLink.style.color = 'inherit';
      indLink.style.fontSize = 'inherit';
      indFoot.appendChild(indLink);
    }
  }

  /* ─────────────────────────────────────────────
     EVENT BINDING
  ───────────────────────────────────────────── */
  function _bindEvents() {
    var modalClose  = _el('ck-modal-close');
    var acceptAllBtn= _el('ck-modal-accept-all');
    var saveBtn     = _el('ck-modal-save');
    var rejectBtn   = _el('ck-modal-reject');

    if (modalClose)   modalClose.addEventListener('click', _closeModal);
    if (acceptAllBtn) acceptAllBtn.addEventListener('click', _acceptAll);
    if (saveBtn)      saveBtn.addEventListener('click', _saveCustom);
    if (rejectBtn)    rejectBtn.addEventListener('click', _rejectOptional);

    // Toggle change → sync card active state + aria-checked
    Object.keys(CONFIG.categories).forEach(function (key) {
      var input = _el('ck-toggle-' + key);
      if (!input || input.disabled) return;
      input.addEventListener('change', function () {
        input.setAttribute('aria-checked', String(input.checked));
        _updateCardActiveState(key, input.checked);
      });
    });

    // Click outside modal to close (no-op while forced)
    var overlay = _el('ck-modal-overlay');
    if (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) _closeModal();
      });
    }

    // ESC key (no-op while forced)
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var overlayEl = _el('ck-modal-overlay');
        if (overlayEl && overlayEl.classList.contains('ck-visible')) {
          _closeModal();
        }
      }
    });
  }

  /* ─────────────────────────────────────────────
     INIT
  ───────────────────────────────────────────── */
  function init() {
    _state.preferences = _loadPreferences();

    // Inject modal markup into <body>
    var container = document.createElement('div');
    container.id = 'ck-root';
    container.innerHTML = _buildHTML();
    document.body.appendChild(container);

    _bindEvents();

    // Inject footer "Cookie Preferences" links (deferred to allow footer to render)
    setTimeout(_injectFooterLinks, 0);

    // First visit: no stored decision yet — open modal automatically, forced choice
    if (!_state.preferences) {
      setTimeout(function () { _openModal(true); }, CONFIG.openDelay);
    }

    // Expose public API
    window.CookieConsent = {
      openPreferences: function () { _openModal(false); },
      acceptAll: _acceptAll,
      reject: _rejectOptional,
      getPreferences: function () { return _state.preferences; },
      clearConsent: function () {
        try { localStorage.removeItem(CONFIG.storageKey); } catch (e) {}
        _state.preferences = null;
        setTimeout(function () { _openModal(true); }, 100);
      }
    };
  }

  /* ─────────────────────────────────────────────
     BOOT — wait for DOM
  ───────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
