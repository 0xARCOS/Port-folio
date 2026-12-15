/* catalogo.js — capa común del catálogo segfault.studio
   1. Botón "← Catálogo · Muestra" para volver al menú (posición propia en cada web, sin pisar su HUD).
   2. Todos los botones de contacto de ejemplo (mailto:, tel:, wa.me) abren una hoja que explica
      que es una web de muestra y lleva a Ariel por WhatsApp o Instagram.
   3. En móvil, Productora y Fotografía encajan siempre en la parada más cercana. */
(function () {
  "use strict";

  var CONTACT = {
    wa: "34612212041",
    ig: "silver.screen.vibes"
  };

  /* Posición del botón por web: top|bottom, left|center|right y desplazamiento extra en px.
     Elegidas mirando cada HUD a 390 px de ancho. snap = nº de paradas equidistantes. */
  var PAGES = {
    "Portfolio actor.html":               { name: "agencia de artistas", v: "bottom", h: "center", dy: 0, reserve: 58 },
    "Portfolio bailarín.html":            { name: "bailarín",            v: "bottom", h: "right",  dy: 0 },
    "Portfolio chef pentágono.html":      { name: "chef",                v: "bottom", h: "left",   dy: 0 },
    "Portfolio fotógrafo.html":           { name: "fotógrafa",           v: "top",    h: "center", dy: 52, snap: 7 },
    "Portfolio ilustrador pentágono.html":{ name: "ilustradora",         v: "top",    h: "right",  dy: 0, dx: 56 },
    "Portfolio productor.html":           { name: "productora musical",  v: "top",    h: "right",  dy: 0, snap: 6 },
    "Portfolio tatuador.html":            { name: "estudio de tatuaje",  v: "bottom", h: "left",   dy: 0 },
    "Tienda de ropa.html":                { name: "tienda de ropa",      v: "bottom", h: "right",  dy: 0, css: ".colophon{padding-bottom:64px}" }
  };

  var file = decodeURIComponent(location.pathname.split("/").pop() || "");
  var cfg = PAGES[file] || { name: "web", v: "bottom", h: "center", dy: 0 };

  var css = [
    ".sf-pill,.sf-sheet,.sf-sheet *{box-sizing:border-box;font-family:'Archivo',system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased}",
    ".sf-pill{position:fixed;z-index:2147483000;display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 14px 0 12px;",
    "border-radius:999px;background:rgba(10,9,8,.78);color:#f3eee3;border:1px solid rgba(243,238,227,.22);",
    "font-size:12px;font-weight:600;letter-spacing:.02em;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.28);",
    "-webkit-tap-highlight-color:transparent;transition:opacity .25s,transform .25s}",
    ".sf-pill b{font-weight:600}",
    ".sf-pill i{font-style:normal;font-weight:500;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:rgba(243,238,227,.62);",
    "padding-left:8px;border-left:1px solid rgba(243,238,227,.22)}",
    ".sf-pill:focus-visible,.sf-sheet a:focus-visible,.sf-sheet button:focus-visible{outline:2px solid #ff4a3d;outline-offset:3px}",
    ".sf-pill.sf-hide{opacity:0;pointer-events:none;transform:translateY(6px)}",
    ".sf-veil{position:fixed;inset:0;z-index:2147483001;background:rgba(0,0,0,.55);opacity:0;transition:opacity .2s}",
    ".sf-sheet{position:fixed;left:0;right:0;bottom:0;z-index:2147483002;margin:0 auto;max-width:480px;",
    "background:#0f0e0c;color:#f3eee3;border-radius:18px 18px 0 0;border:1px solid rgba(243,238,227,.14);border-bottom:0;",
    "padding:22px 20px calc(18px + env(safe-area-inset-bottom,0px));transform:translateY(105%);transition:transform .28s cubic-bezier(.2,.8,.2,1)}",
    ".sf-open .sf-veil{opacity:1}.sf-open .sf-sheet{transform:none}",
    ".sf-sheet .sf-k{margin:0 0 6px;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#ff4a3d}",
    ".sf-sheet h3{margin:0;font-size:24px;line-height:1.1;font-weight:800;letter-spacing:-.01em}",
    ".sf-sheet p{margin:10px 0 0;font-size:15px;line-height:1.5;color:rgba(243,238,227,.74)}",
    ".sf-sheet .sf-acts{display:grid;gap:10px;margin-top:18px}",
    ".sf-sheet a.sf-b,.sf-sheet button.sf-b{display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;border-radius:12px;",
    "font:inherit;font-size:15px;font-weight:700;text-decoration:none;cursor:pointer;border:0}",
    ".sf-b.sf-wa{background:#f3eee3;color:#0f0e0c}",
    ".sf-b.sf-ig{background:transparent;color:#f3eee3;border:1px solid rgba(243,238,227,.3)!important}",
    ".sf-b.sf-x{background:transparent;color:rgba(243,238,227,.6);min-height:44px!important;font-weight:500!important}",
    "@media (prefers-reduced-motion:reduce){.sf-pill,.sf-veil,.sf-sheet{transition:none}}"
  ].join("");

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }

  function init() {
    document.head.appendChild(el("style", { id: "sf-catalogo" }, css + (cfg.css || "")));
    /* Algunas webs dejan una franja libre abajo para el botón (usan --bottom-padding en su escenario). */
    if (cfg.reserve) document.documentElement.style.setProperty("--bottom-padding", cfg.reserve + "px");

    /* ---------- 1. Botón de vuelta al catálogo ---------- */
    var pill = el("a", { class: "sf-pill", href: "./", "aria-label": "Volver al catálogo de webs. Esta es una web de muestra." },
      '<b><span aria-hidden="true">←</span> Catálogo</b><i>Muestra</i>');
    var gap = "max(12px, env(safe-area-inset-" + cfg.v + ", 0px) + 8px)";
    pill.style[cfg.v] = "calc(" + gap + " + " + (cfg.dy || 0) + "px)";
    if (cfg.h === "center") { pill.style.left = "50%"; pill.style.translate = "-50% 0"; }
    else pill.style[cfg.h] = (12 + (cfg.dx || 0)) + "px";
    document.body.appendChild(pill);

    /* ---------- 2. Hoja de contacto ---------- */
    var msg = encodeURIComponent("Hola Ariel, he visto la web de muestra de " + cfg.name + " en tu catálogo y quiero una así para mi negocio.");
    var wrap = el("div", { class: "sf-wrap", hidden: "" },
      '<div class="sf-veil" data-sf-close></div>' +
      '<div class="sf-sheet" role="dialog" aria-modal="true" aria-labelledby="sf-t">' +
        '<p class="sf-k">Web de muestra</p>' +
        '<h3 id="sf-t">¿Quieres una web así?</h3>' +
        '<p>Este contacto es de ejemplo. La diseño y la monto a medida para tu negocio: cuéntame qué haces y te enseño cómo quedaría.</p>' +
        '<div class="sf-acts">' +
          '<a class="sf-b sf-wa" href="https://wa.me/' + CONTACT.wa + '?text=' + msg + '" target="_blank" rel="noopener">Escríbeme por WhatsApp</a>' +
          '<a class="sf-b sf-ig" href="https://ig.me/m/' + CONTACT.ig + '" target="_blank" rel="noopener">Instagram · @' + CONTACT.ig + '</a>' +
          '<button type="button" class="sf-b sf-x" data-sf-close>Seguir viendo la web</button>' +
        '</div>' +
      '</div>');
    document.body.appendChild(wrap);
    var lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      wrap.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { wrap.classList.add("sf-open"); }); });
      wrap.querySelector(".sf-wa").focus({ preventScroll: true });
    }
    function close() {
      wrap.classList.remove("sf-open");
      setTimeout(function () { wrap.hidden = true; }, 280);
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    wrap.addEventListener("click", function (e) { if (e.target.closest("[data-sf-close]")) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !wrap.hidden) close(); });

    /* Captura: va antes que cualquier manejador de la página, también para enlaces creados después. */
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="mailto:"],a[href^="tel:"],a[href*="wa.me/"]');
      if (!a || wrap.contains(a)) return;
      e.preventDefault();
      e.stopPropagation();
      open();
    }, true);

    /* ---------- 3. Encaje en la parada más cercana (solo móvil) ---------- */
    if (cfg.snap && matchMedia("(max-width: 760px)").matches) {
      var box = el("div", { "aria-hidden": "true" });
      box.style.cssText = "position:absolute;left:0;top:0;width:1px;pointer-events:none;visibility:hidden";
      document.body.appendChild(box);
      var place = function () {
        var max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
        var out = "";
        for (var i = 0; i < cfg.snap; i++) {
          out += '<div style="position:absolute;left:0;width:1px;height:1px;scroll-snap-align:start;scroll-snap-stop:always;top:' +
                 Math.round(max * i / (cfg.snap - 1)) + 'px"></div>';
        }
        box.innerHTML = out;
      };
      place();
      document.documentElement.style.scrollSnapType = "y mandatory";
      addEventListener("resize", place);
      addEventListener("load", place);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
