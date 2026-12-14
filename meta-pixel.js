// SayByMe – Meta Pixel Controller (ID: 5424056837820771)
// Privacy-first tracking: NEVER transmits user names, apology text, or personal details.
(function (window, document) {
  'use strict';

  var PIXEL_ID = '5424056837820771';
  var COOKIE_DOMAIN = '.saybyme.com';

  function isSayByMeDomain() {
    var host = (window.location && window.location.hostname) || '';
    return host === 'saybyme.com' || host.endsWith('.saybyme.com');
  }

  function isStep5PreviewIframe() {
    try {
      return window.self !== window.top && /step5\.html/i.test(document.referrer || '');
    } catch (e) {
      return false;
    }
  }

  function getCookie(name) {
    var escaped = name.replace(/([.$?*|{}()[\]\\/+^])/g, '\\$1');
    var match = document.cookie.match(new RegExp('(?:^|; )' + escaped + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : null;
  }

  function setSharedCookie(name, value, maxAgeSeconds) {
    if (!value) return;
    var parts = [
      name + '=' + encodeURIComponent(value),
      'path=/',
      'max-age=' + (maxAgeSeconds || 7776000),
      'SameSite=Lax'
    ];
    if (isSayByMeDomain()) {
      parts.push('domain=' + COOKIE_DOMAIN);
    }
    if (window.location && window.location.protocol === 'https:') {
      parts.push('Secure');
    }
    document.cookie = parts.join('; ');
  }

  function syncCrossSubdomainAttribution() {
    try {
      var params = new URLSearchParams(window.location.search || '');
      var fbclid = params.get('fbclid');
      if (fbclid && !getCookie('_fbc')) {
        var fbcVal = 'fb.1.' + Date.now() + '.' + fbclid;
        setSharedCookie('_fbc', fbcVal, 7776000);
      }

      // Mirror _fbp onto .saybyme.com when fbevents.js sets it
      var attempts = 0;
      var syncFbp = function () {
        attempts += 1;
        var fbp = getCookie('_fbp');
        if (fbp && isSayByMeDomain()) {
          setSharedCookie('_fbp', fbp, 7776000);
          return;
        }
        if (attempts < 10) {
          window.setTimeout(syncFbp, 300);
        }
      };
      window.setTimeout(syncFbp, 300);
    } catch (e) {}
  }

  // Initialize Meta Pixel base queue
  if (!window.fbq) {
    var n = function () {
      if (n.callMethod) {
        n.callMethod.apply(n, arguments);
      } else {
        n.queue.push(arguments);
      }
    };
    if (!window._fbq) window._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    window.fbq = n;

    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    var firstScript = document.getElementsByTagName('script')[0];
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
    } else if (document.head) {
      document.head.appendChild(script);
    }
  }

  syncCrossSubdomainAttribution();

  // Initialize pixel with empty user-data object (no PII)
  window.fbq('init', PIXEL_ID);

  // Skip automatic PageView only inside step5 preview mockup iframe to avoid double-counting
  if (!isStep5PreviewIframe()) {
    window.fbq('track', 'PageView');
  }

  var viewContentFired = false;
  var startCustomizationFired = false;
  var initiateCheckoutFired = false;

  window.saybymePixel = {
    pixelId: PIXEL_ID,

    trackViewContent: function () {
      if (viewContentFired || typeof window.fbq !== 'function') return;
      viewContentFired = true;
      window.fbq('track', 'ViewContent', {
        content_name: 'Sorry & Apology Card',
        content_category: 'Digital Gift',
        value: 99,
        currency: 'INR'
      });
    },

    trackStartCustomization: function () {
      if (startCustomizationFired || typeof window.fbq !== 'function') return;
      startCustomizationFired = true;
      window.fbq('trackCustom', 'StartCustomization', {
        content_name: 'Sorry & Apology Card',
        content_category: 'Digital Gift',
        value: 99,
        currency: 'INR'
      });
    },

    trackInitiateCheckout: function () {
      if (initiateCheckoutFired || typeof window.fbq !== 'function') return;
      initiateCheckoutFired = true;
      window.fbq('track', 'InitiateCheckout', {
        content_name: 'Sorry & Apology Card',
        value: 99,
        currency: 'INR',
        num_items: 1
      });
    },

    trackPurchase: function (paymentId) {
      if (typeof window.fbq !== 'function') return;
      if (!paymentId || typeof paymentId !== 'string') return;
      if (paymentId.indexOf('test_bypass_') === 0) return;

      var dedupeKey = 'saybyme_purchase_tracked_' + paymentId;
      try {
        if (window.sessionStorage && window.sessionStorage.getItem(dedupeKey) === '1') {
          return;
        }
        if (window.sessionStorage) {
          window.sessionStorage.setItem(dedupeKey, '1');
        }
      } catch (e) {}

      window.fbq('track', 'Purchase', {
        content_name: 'Sorry & Apology Card',
        value: 99,
        currency: 'INR',
        order_id: paymentId
      });
    }
  };
})(window, document);
