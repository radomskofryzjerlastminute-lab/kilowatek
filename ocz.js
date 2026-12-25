/* Kilowatek: usuwanie danych osobowych z rachunku w telefonie, zanim cokolwiek trafi do AI.
   Zasada: niczego nie szukamy „do wycięcia”. Zostają tylko słowa z listy (nazwy opłat), daty, kwoty i kWh, a cała reszta znika.
   Dzięki temu nieznane imię, adres czy numer nie przechodzi, nawet gdy odczyt jest niedokładny. */
(function () {
  "use strict";
  var DOBRE = ("energia energii czynna czynnej bierna dystrybucja dystrybucji dystrybucyjna sprzedaz sprzedazy oplata oplaty oplat skladnik skladniki stala staly stalej zmienna zmienny zmiennej jakosciowa sieciowa sieciowy abonamentowa abonament handlowa mocowa kogeneracyjna przejsciowa strefa strefy calodobowa calodobowy dzienna dzienny nocna nocny szczytowa szczyt pozaszczytowa pozaszczyt rozliczenie rozliczenia rozliczeniowy rozliczeniowego okres okresie okresu data odczyt odczytu odczyty wskazanie wskazania biezace biezacy poprzednie poprzedni poprzednia zuzycie zuzycia zuzyta ilosc cena jednostkowa netto brutto stawka stawki wartosc kwota kwoty razem suma ogolem naleznosc naleznosci zaplaty saldo nadplata niedoplata prognoza prognozy prognozowane prognozowana szacunkowy szacunkowe rzeczywisty rzeczywiste zdalny taryfa taryfy taryfowa grupa faktura faktury rachunek akcyza akcyzy podatek miesiac miesiace miesieczna roczne rocznie licznik licznika mnozna straty korekta termin platnosci srednie srednia dobowe jednostka elektryczna elektrycznej elektryczny pradu calodobowo rodzaj szczegolowe").split(" ");
  var MALE = /^(od|do|za|oze|vat|kwh|mwh|zl|pln|gr|mc|m-c|mies|szt|j\.?m\.?|r|pge|tauron|enea|energa|eon|g1[12][a-z]{0,2})$/;
  var ZLE = /^(nr|numer\w*|konto|konta|bank\w*|iban|nip|pesel|regon|ppe|klient\w*|nabywc\w*|odbiorc\w*|platnik\w*|adres\w*|ul|ulica|tel|telefon\w*|e?-?mail|punkt\w*|poboru|umow\w*|seri\w*|pan|pani|sz|kod\w*|ident\w*|haslo|login)$/;
  function bez(s) { return String(s || "").toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function blisko(a, b) { /* najwyżej jedna pomyłka odczytu */
    if (Math.abs(a.length - b.length) > 1) return false; var i = 0, j = 0, z = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++z > 1) return false; if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; } } return z + (a.length - i) + (b.length - j) <= 1;
  }
  function rodzaj(w) {
    var s = bez(w).replace(/^[^a-z0-9\-–−]+|[^a-z0-9%]+$/g, ""), c = s.replace(/\D/g, "");
    if (!s) return "znak"; if (/^\d\d-\d{3}$/.test(s) || /@|www\./.test(bez(w))) return "zle";
    if (/^\d{1,2}[.\-\/]\d{1,2}[.\-\/](20)?\d\d(r)?$/.test(s) || /^20\d\d[.\-\/]\d\d[.\-\/]\d\d$/.test(s) || /^\d\d[.\/]20\d\d$/.test(s) || /^\d\d\.\d\d\.?$/.test(s)) return "data";
    if (/^\d\d[.]\d\d[.]20\d\d[-–]\d\d[.]\d\d[.]20\d\d$/.test(s)) return "data";
    if (/^[-–−]?\d{1,3}(?:[ .]?\d{3})*[.,]\d{1,5}$/.test(s) && c.length <= 10) return "ulamek"; if (/^[-–−]?\d{1,7}%?$/.test(s)) return "liczba"; if (/^[-–−]?\d{1,7}(?:[.,]\d+)?(kwh|zl|pln)$/.test(s)) return "jedn";
    if (/\d/.test(s) && !MALE.test(s)) return "zle"; if (ZLE.test(s)) return "zle";
    if (/^(kwh|mwh|zl|pln)$/.test(s) || /^zl\/(kwh|mwh|mc|m-c|mies)/.test(s)) return "jedn"; if (MALE.test(s)) return "male";
    if (s.length < 3) return "znak"; if (s.split(/[\/\-]/).every(function (x) { return x.length > 3 && DOBRE.some(function (d) { return x === d || x.length > 6 && d.length > 6 && blisko(x, d); }); })) return "dobre"; return "obce";
  }
  /* L = słowa jednego wiersza od lewej. Zwraca tablicę: które słowa zostają. */
  function wiersz(L) {
    var R = L.map(rodzaj), ma = R.some(function (r) { return r === "dobre" || r === "data" || r === "jedn"; }), ul = R.filter(function (r) { return r === "ulamek"; }).length, tylko = !ma && ul >= 2 && !R.some(function (r) { return r === "obce" || r === "zle"; }), ok = tylko;
    return R.map(function (r, i) { if (i && /^taryf/.test(bez(L[i - 1])) && /^g[1il|][12ilz|]w?[.,]?$/.test(bez(L[i]))) return true; if (r === "zle" || r === "obce") { ok = false; return false; } if (r === "dobre" || r === "data") { ok = true; return true; } if (r === "male" || r === "jedn") return true; if (r === "ulamek" || r === "liczba") return ok; return false; });
  }
  /* wiersze z położenia słów: [{t,x0,y0,x1,y1}] */
  function wiersze(S) {
    var W = []; S.slice().sort(function (a, b) { return (a.y0 + a.y1) - (b.y0 + b.y1); }).forEach(function (s) { var m = (s.y0 + s.y1) / 2, h = s.y1 - s.y0, w = W[W.length - 1]; if (w && Math.abs(m - w.m) < Math.max(h, w.h) * .5) { w.L.push(s); w.m = (w.m * (w.L.length - 1) + m) / w.L.length; } else W.push({ m: m, h: h, L: [s] }); });
    return W.map(function (w) { return w.L.sort(function (a, b) { return a.x0 - b.x0; }); });
  }
  function dosc(T) { var j = T.join(" "); return (j.match(/\d+[.,]\d+/g) || []).length >= 2 && /kwh|\d\d[.\-]\d\d[.\-]/i.test(j); }
  var skrypt = null, prac = null, post = null;
  function wczytaj() { return skrypt || (skrypt = new Promise(function (ok, zle) { var s = document.createElement("script"); s.src = "ocr/tesseract.min.js"; s.onload = ok; s.onerror = function () { skrypt = null; zle(new Error("Nie udało się pobrać czytnika.")); }; document.head.appendChild(s); })); }
  function pracownik() {
    return prac || (prac = wczytaj().then(function () { var b = new URL("ocr/", location.href).href; return Tesseract.createWorker("pol", 1, { workerPath: b + "worker.min.js", corePath: b + "tesseract-core-simd-lstm.js", langPath: b.replace(/\/$/, ""), workerBlobURL: false, logger: function (m) { if (post) post(m.status === "recognizing text" ? m.progress : -1); } }); }).catch(function (e) { prac = null; throw e; }));
  }
  function obroc(cv, st) { var o = document.createElement("canvas"); o.width = cv.height; o.height = cv.width; var c = o.getContext("2d"); c.translate(o.width / 2, o.height / 2); c.rotate(st * Math.PI / 180); c.drawImage(cv, -cv.width / 2, -cv.height / 2); return o; }
  async function zdjecie(cv, naPostep) { /* zdjęcie zrobione bokiem: próbujemy też po obróceniu */
    var r = await czytaj(cv, naPostep); if (r.ok) return r; var a = await czytaj(obroc(cv, 90), naPostep); if (a.ok) return a; var b = await czytaj(obroc(cv, 270), naPostep); return b.ok ? b : r;
  }
  async function czytaj(cv, naPostep) { /* canvas → canvas, na którym są tylko dozwolone słowa */
    post = naPostep; var w = await pracownik(), r = await w.recognize(cv, {}, { blocks: true, text: false }), S = [], NA = [];
    (r.data.blocks || []).forEach(function (b) { (b.paragraphs || []).forEach(function (p) { (p.lines || []).forEach(function (l) { var U = l.words || [], p0 = U[0], p1 = U[U.length - 1]; if (U.length > 2 && p1.bbox.x0 - p0.bbox.x0 > 150) NA.push(((p1.bbox.y0 + p1.bbox.y1) - (p0.bbox.y0 + p0.bbox.y1)) / 2 / (p1.bbox.x0 - p0.bbox.x0)); U.forEach(function (x) { S.push({ t: x.text, x0: x.bbox.x0, y0: x.bbox.y0, x1: x.bbox.x1, y1: x.bbox.y1 }); }); }); }); });
    var o = document.createElement("canvas"); o.width = cv.width; o.height = cv.height; var c = o.getContext("2d"); c.fillStyle = "#fff"; c.fillRect(0, 0, o.width, o.height); var T = []; NA.sort(function (x, y) { return x - y; }); var nach = NA.length ? NA[NA.length >> 1] : 0;
    c.fillStyle = "#d9dee6"; S.forEach(function (s) { if (rodzaj(s.t) !== "znak") c.fillRect(s.x0, s.y0, s.x1 - s.x0, s.y1 - s.y0); });
    wiersze(S.map(function (s) { var d = nach * s.x0; return { s: s, x0: s.x0, x1: s.x1, y0: s.y0 - d, y1: s.y1 - d }; })).forEach(function (W) { var L = W.map(function (z) { return z.s; }), K = wiersz(L.map(function (s) { return s.t; })); L.forEach(function (s, i) { if (!K[i]) return; T.push(s.t); var a = Math.max(0, s.x0 - 1), b = Math.max(0, s.y0 - 1), x = s.x1 - s.x0 + 2, y = s.y1 - s.y0 + 2; c.drawImage(cv, a, b, x, y, a, b, x, y); }); });
    return { cv: o, tekst: T, ok: dosc(T) };
  }
  async function pdf(buf, max) { /* PDF → tekst (gdy jest w pliku) albo obraz strony (skan) */
    var b = new URL("ocr/", location.href).href, P = await import(b + "pdf.min.js"); P.GlobalWorkerOptions.workerSrc = b + "pdf.worker.min.js"; var d = await P.getDocument({ data: buf, isEvalSupported: false }).promise, W = [], n = Math.min(d.numPages, 6), ile = 0, i;
    for (i = 1; i <= n; i++) {
      var s = await d.getPage(i), t = await s.getTextContent(), S = []; t.items.forEach(function (x) { if (!x.str || !x.str.trim()) return; ile += x.str.length; var h = Math.abs(x.transform[3]) || x.height || 8, y = -x.transform[5], kr = x.str.split(/(\s+)/), poz = 0, zn = x.width / x.str.length; kr.forEach(function (k) { if (k.trim()) S.push({ t: k, x0: x.transform[4] + poz * zn, x1: x.transform[4] + (poz + k.length) * zn, y0: y - h, y1: y }); poz += k.length; }); });
      wiersze(S).forEach(function (L) { var Z = sklej(L).map(function (z) { return z.t; }), K = wiersz(Z), l = Z.filter(function (_, j) { return K[j]; }); if (l.some(function (z) { return /\d/.test(z); }) || l.length > 1) W.push(l.join(" ")); });
    }
    if (ile > 200) return { tekst: W, ok: dosc(W) };
    var K = []; for (i = 1; i <= Math.min(d.numPages, 2); i++) { var g = await d.getPage(i), v = g.getViewport({ scale: 1 }); v = g.getViewport({ scale: max / 1.5 / Math.max(v.width, v.height) }); var c = document.createElement("canvas"); c.width = v.width; c.height = v.height; await g.render({ canvasContext: c.getContext("2d"), viewport: v }).promise; K.push(c); }
    var o = document.createElement("canvas"); o.width = Math.max.apply(null, K.map(function (x) { return x.width; })); o.height = K.reduce(function (a, x) { return a + x.height; }, 0); var y = 0, q = o.getContext("2d"); q.fillStyle = "#fff"; q.fillRect(0, 0, o.width, o.height); K.forEach(function (x) { q.drawImage(x, 0, y); y += x.height; }); return { cv: o };
  }
  /* PDF potrafi rozbić słowo na kawałki stykające się ze sobą */
  function sklej(L) { var o = []; L.forEach(function (s) { var p = o[o.length - 1]; if (p && s.x0 - p.x1 < (s.y1 - s.y0) * .08 && !/\s$/.test(p.t)) { p.t += s.t; p.x1 = s.x1; } else o.push({ t: s.t, x0: s.x0, x1: s.x1, y0: s.y0, y1: s.y1 }); }); return o; }
  window.KW_OCZ = { zdjecie: zdjecie, pdf: pdf, wiersz: wiersz, rodzaj: rodzaj };
})();
