
(function () {
  "use strict";
  // LernSchatz v14 QA fixes: compact game toggles, plush close/speaker/play/star icons.
  var F = "img/fluffy/";
  var css = [
    "#lsGameToggles{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:6px 12px 0;min-height:34px;background:transparent}",
    "#lsGameToggles>button{flex:0 0 auto !important;width:34px !important;height:34px !important;min-width:34px !important;min-height:34px !important;border-radius:50%;padding:0 !important;box-shadow:0 3px 0 rgba(15,23,42,.18),0 4px 8px rgba(0,0,0,.12) !important}",
    "#lsGameToggles>button img{width:24px !important;height:24px !important;object-fit:contain;pointer-events:none}",
    ".sp-modal-h #spModalX{flex:0 0 auto}",
    "#spModalX img.ls-plush-x{width:32px;height:32px;object-fit:contain;pointer-events:none;display:block;margin:auto}",
    ".sp-modal-tt strong{white-space:normal;overflow-wrap:anywhere;line-height:1.2}",
    ".sp-replay img.ls-plush-spk{width:40px;height:40px;object-fit:contain;pointer-events:none;display:block;margin:auto;filter:drop-shadow(0 2px 3px rgba(0,0,0,.2))}",
    "img.ls-plush-inline{display:inline-block;vertical-align:-5px;width:22px;height:22px;object-fit:contain;margin:0 3px;pointer-events:none}",
    ".ls-cont-btn img.ls-plush-inline{width:22px;height:22px}",
    "img.ls-plush-star{width:18px;height:18px;vertical-align:-4px;margin:0 2px}"
  ].join("\n");
  function inject() {
    if (document.getElementById("ls-v14-polish-css")) return;
    var s = document.createElement("style"); s.id = "ls-v14-polish-css"; s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }
  function img(src, cls) { var i = document.createElement("img"); i.src = F + src; i.alt = ""; i.className = cls; i.setAttribute("aria-hidden", "true"); return i; }

  function fixGameModal() {
    var x = document.getElementById("spModalX");
    if (x && !x.querySelector("img.ls-plush-x")) { x.textContent = ""; x.appendChild(img("ui-close.webp", "ls-plush-x")); }
    var mute = document.getElementById("spModalMute");
    var hap = document.getElementById("lsHapticsBtn");
    var mon = document.getElementById("lsMonstersBtn");
    var body = document.getElementById("spModalB");
    if (!body) return;
    var row = document.getElementById("lsGameToggles");
    var hdr = body.parentNode && body.parentNode.querySelector(".sp-modal-h");
    if (hdr && (mute || hap || mon)) {
      if (!row) { row = document.createElement("div"); row.id = "lsGameToggles"; }
      if (hdr.nextSibling !== row || row.parentNode !== hdr.parentNode) hdr.parentNode.insertBefore(row, hdr.nextSibling);
      [mute, hap, mon].forEach(function (b) { if (b && b.parentNode !== row) row.appendChild(b); });
    }
    body.querySelectorAll(".sp-replay").forEach(function (r) {
      var want = r.classList.contains("muted") ? "ui-sound-off.webp" : "ui-sound-on.webp";
      var cur = r.querySelector("img.ls-plush-spk");
      if (!cur || r.querySelector("svg")) { r.innerHTML = ""; r.appendChild(img(want, "ls-plush-spk")); }
      else if (!cur.getAttribute("src").endsWith(want)) cur.src = F + want;
    });
    body.querySelectorAll(".sp-ok").forEach(function (ok) { replaceGlyph(ok, "\u2b50", "ui-star.webp", "ls-plush-inline ls-plush-star"); });
  }

  function replaceGlyph(el, glyph, src, cls) {
    if (!el) return;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = walker.nextNode())) if (n.nodeValue.indexOf(glyph) >= 0) nodes.push(n);
    nodes.forEach(function (t) {
      var parts = t.nodeValue.split(glyph);
      var frag = document.createDocumentFragment();
      parts.forEach(function (p, i) {
        if (i > 0) frag.appendChild(img(src, cls));
        if (p) frag.appendChild(document.createTextNode(i > 0 ? p.replace(/^\ufe0f/, "") : p));
      });
      t.parentNode.replaceChild(frag, t);
    });
  }

  function fixGlyphs() {
    var cb = document.getElementById("lsContBtn");
    if (cb) replaceGlyph(cb, "\u25b6", "ui-play.webp", "ls-plush-inline");
    var cs = document.getElementById("lsContSub");
    if (!cs) { var c = document.querySelector("#lsContCard"); if (c) cs = c.querySelector(".ls-cont-sub, small, span"); }
    document.querySelectorAll("#lsContCard *").forEach(function (e) { if (e.children.length === 0 || e.querySelector("img.ls-plush-star") === null) replaceGlyph(e, "\u2b50", "ui-star.webp", "ls-plush-inline ls-plush-star"); });
    document.querySelectorAll(".sp-play").forEach(function (b) { replaceGlyph(b, "\u25b6", "ui-play.webp", "ls-plush-inline"); });
    document.querySelectorAll(".sp-hero p, .sp-hero span, #p-games .sp-hero *").forEach(function (e) { replaceGlyph(e, "\u25b6", "ui-play.webp", "ls-plush-inline"); });
    var hdr = document.querySelector("header, .hdr, .topbar");
    if (hdr) replaceGlyph(hdr, "\u2b50", "ui-star.webp", "ls-plush-inline ls-plush-star");
  }

  var pending = false;
  function run() { pending = false; try { inject(); fixGameModal(); fixGlyphs(); } catch (e) { try { console.log("[polish] " + e); } catch (_) {} } }
  function schedule() { if (pending) return; pending = true; setTimeout(run, 20); }
  function init() {
    inject(); run();
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["class"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
