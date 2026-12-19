/* Jugnu website analytics: anonymous events to Mixpanel (project "Jugnu Website").
   Website only, never the app. No cookies, no emails, no names: just a random
   visitor id in localStorage, the page, the campaign tags (utm_*) and the device
   type. Mixpanel turns the IP into a city and country and does not keep the IP.
   Usage: jt("Event Name", { prop: value }). */
(function () {
  var TOKEN = "305229640214ce16c9b6f2e58891d85d";
  var ENDPOINT = "https://api-js.mixpanel.com/track/?ip=1";

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function rand() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }

  var id = get("jugnu_vid");
  if (!id) { id = "web-" + rand(); set("jugnu_vid", id); }

  var ua = navigator.userAgent || "";
  var isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/.test(ua);
  var platform = isIOS ? "ios" : isAndroid ? "android" : "desktop";
  var os = isIOS ? "iOS" : isAndroid ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac/.test(ua) ? "Mac OS X" : /Linux/.test(ua) ? "Linux" : "Other";
  var inApp = /FBAN|FBAV|Instagram|FB_IAB/.test(ua) ? (/Instagram/.test(ua) ? "instagram" : "facebook") : "";

  // Campaign tags on this visit, and the first ones this visitor ever came with.
  var q = new URLSearchParams(location.search);
  var utm = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(function (k) {
    var v = q.get(k); if (v) utm[k] = v;
  });
  var first = null;
  try { first = JSON.parse(get("jugnu_first") || "null"); } catch (e) {}
  if (!first) {
    first = {
      first_source: utm.utm_source || (document.referrer ? "referral" : "direct"),
      first_campaign: utm.utm_campaign || "",
      first_referrer: document.referrer || "",
      first_page: location.pathname,
    };
    set("jugnu_first", JSON.stringify(first));
  }

  function track(name, props) {
    var p = {
      token: TOKEN, distinct_id: id, $device_id: id,
      time: Date.now(), $insert_id: rand(),
      $current_url: location.origin + location.pathname + location.search,
      page: location.pathname, $referrer: document.referrer || "",
      platform: platform, $os: os, in_app_browser: inApp,
      $screen_width: screen.width, $screen_height: screen.height,
      lang_browser: navigator.language || "",
      env: /(^|\.)jugnustories\.com$/.test(location.hostname) ? "live" : "test",
    };
    var k;
    for (k in first) p[k] = first[k];
    for (k in utm) p[k] = utm[k];
    for (k in props || {}) p[k] = props[k];
    var body = "data=" + encodeURIComponent(JSON.stringify([{ event: name, properties: p }]));
    // sendBeacon survives the page being replaced (e.g. the /get redirect).
    var sent = false;
    try { sent = navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, new Blob([body], { type: "application/x-www-form-urlencoded" })); } catch (e) {}
    if (!sent) {
      try { fetch(ENDPOINT, { method: "POST", body: body, keepalive: true, headers: { "Content-Type": "application/x-www-form-urlencoded" } }); } catch (e) {}
    }
  }
  window.jt = track;

  // Store links anywhere on the page: placement comes from data-place.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var h = a.getAttribute("href");
    var place = a.getAttribute("data-place") || "";
    if (/apps\.apple\.com/.test(h)) track("App Store Click", { placement: place });
    else if (/play\.google\.com/.test(h)) track("Play Store Click", { placement: place });
    else if (/wa\.me/.test(h)) track("Share Click", { channel: "whatsapp", placement: place });
  }, true);
})();
