/*
 * Google Analytics (GA4), added 2026-12-28.
 *
 * Counts page views on englishhub.uz so the Analytics property
 * (Measurement ID G-5X928JFJ66) shows how many people visit. Page views only:
 * no user id, no names, emails or phone numbers, and no custom events.
 *
 * The address sent to Google is the page's path alone. Query strings and #
 * parts are dropped (they can carry result ids, links from emails or the
 * admin's student ids), and the code in a share link (/r/ABC123) is cut off.
 * Google signals and ad personalisation are switched off.
 *
 * It runs only on the real site, so local tests and Railway's own address do
 * not count as visits. Loaded from this file rather than an inline script,
 * because the site's security policy (helmet, server.js) blocks inline scripts.
 */
(function () {
  var ID = 'G-5X928JFJ66';
  var host = location.hostname;
  if (host !== 'englishhub.uz' && !/\.englishhub\.uz$/.test(host)) return;

  function cleanPath(p) {
    return String(p || '/').replace(/^\/r\/[^/]+/, '/r/');
  }
  function cleanUrl(u) {
    try {
      var url = new URL(u);
      return url.origin + cleanPath(url.pathname);
    } catch (e) { return ''; }
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', ID, {
    page_location: location.origin + cleanPath(location.pathname),
    page_referrer: cleanUrl(document.referrer),
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
})();
