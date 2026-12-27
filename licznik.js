/* Licznik wejść Radomsko Last Minute: same sumy dzienne, bez danych o osobie.
   Każdy telefon liczy się raz dziennie w każdej aplikacji. W telefonie zostaje tylko dzisiejsza data. */
(function () {
  "use strict";
  var D = "radomskolastminute.pl", h = location.hostname.replace(/^www\./, "");
  if (window.LM_LICZNIK || (h !== D && h.slice(-D.length - 1) !== "." + D)) return; window.LM_LICZNIK = 1;
  var apka = h === D ? "salony" : h.slice(0, -D.length - 1); if (apka === "aplikacje") apka = "portal";
  try {
    if (window.top !== window || navigator.webdriver && !window.LM_LICZNIK_TEST || /bot|crawl|spider|slurp|preview|lighthouse|facebookexternalhit/i.test(navigator.userAgent) || /(^|; )lm_nie_licz=1/.test(document.cookie)) return;
    var dzis = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Warsaw" }).format(new Date()); if (localStorage.getItem("lm-licznik") === dzis) return;
    localStorage.setItem("lm-licznik-p", "1"); localStorage.removeItem("lm-licznik-p");
  } catch (x) { return; }
  /* liczymy dopiero po 3 sekundach patrzenia, żeby nie liczyć przypadkowych otwarć */
  var t = 0, z = setInterval(function () {
    if (document.visibilityState !== "visible" || ++t < 3) return; clearInterval(z);
    fetch("https://mqocnmjzvysidskgoxrn.supabase.co/rest/v1/rpc/licz_wejscie", { method: "POST", credentials: "omit", referrerPolicy: "no-referrer", headers: { apikey: "sb_publishable_evKfPLuliY64gf7bnxFNXw_PtV1FUQr", "Content-Type": "application/json" }, body: JSON.stringify({ p_apka: apka }) })
      .then(function (r) { if (r.ok) localStorage.setItem("lm-licznik", dzis); }).catch(function () { });
  }, 1000);
})();
