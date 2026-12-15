/* catalogo.js — capa común del catálogo segfault.studio
   1. Botón "← Catálogo · Muestra" para volver al menú (posición propia en cada web, sin pisar su HUD).
   2. Todos los botones de contacto de ejemplo (mailto:, tel:, wa.me) abren una hoja que explica
      que es una web de muestra y lleva a Ariel por WhatsApp o Instagram.
   3. Las webs de escenario fijo encajan siempre en la parada más cercana. */
(function () {
  "use strict";

  var CONTACT = {
    wa: "34612212041",
    ig: "silver.screen.vibes"
  };

  /* El botón va abajo y centrado (salvo donde no cabe: top = px bajo la cabecera). reserve = px que la web deja libres
     abajo (sus HUD respetan --bottom-padding), así el botón nunca pisa nada.
     snap = nº de paradas equidistantes en las que encaja el scroll. */
  var PAGES = {
    "Portfolio actor.html":               { name: "agencia de artistas", reserve: 60 },
    "Portfolio bailarín.html":            { name: "bailarín",            reserve: 60, snap: 5 },
    "Portfolio chef pentágono.html":      { name: "chef",                snap: 5, fixed: true },
    "Portfolio fotógrafo.html":           { name: "fotógrafa",           snap: 7, fixed: true, top: 34 }, /* su barra inferior ocupa todo el ancho */
    "Portfolio ilustrador pentágono.html":{ name: "ilustradora",         reserve: 60 },
    "Portfolio productor.html":           { name: "productora musical",  reserve: 60, snap: 6, topClass: true,
                                            css: ".topbar .brand{transition:opacity .3s}.sf-top .topbar .brand{opacity:0}" }, /* en portada el nombre ya es el titular */
    "Portfolio tatuador.html":            { name: "estudio de tatuaje",  reserve: 60, snap: 5, css: ".bottombar .hint{display:none}" },
    "Tienda de ropa.html":                { name: "tienda de ropa",      showAfter: 220, css: ".colophon{padding-bottom:72px}" },
    "index.html":                         { menu: true },
    "":                                   { menu: true }
  };

  var file = decodeURIComponent(location.pathname.split("/").pop() || "");
  var cfg = PAGES[file] || { name: "web" };

  var css = [
    ".sf-pill,.sf-sheet,.sf-sheet *{box-sizing:border-box;font-family:'Archivo',system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased}",
    ".sf-pill{position:fixed;z-index:2147483000;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px 0 14px;",
    "border-radius:999px;background:rgba(10,9,8,.78);color:#f3eee3;border:1px solid rgba(243,238,227,.22);",
    "font-size:12px;font-weight:600;letter-spacing:.02em;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.28);",
    "-webkit-tap-highlight-color:transparent;transition:opacity .25s,transform .25s}",
    ".sf-pill b{font-weight:600}",
    ".sf-pill i{font-style:normal;font-weight:500;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:rgba(243,238,227,.62);",
    "padding-left:8px;border-left:1px solid rgba(243,238,227,.22)}",
    ".sf-pill:focus-visible,.sf-sheet a:focus-visible,.sf-sheet button:focus-visible{outline:2px solid #ff4a3d;outline-offset:3px}",
    ".sf-pill.sf-hide{opacity:0;pointer-events:none;transform:translateY(6px)}",
    /* en páginas de scroll normal el botón se aparta mientras bajas y vuelve al subir o al parar */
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

    /* ---------- 1. Botón de vuelta al catálogo (no en el propio menú) ---------- */
    if (!cfg.menu) {
    var pill = el("a", { class: "sf-pill", href: "./", "aria-label": "Volver al catálogo de webs. Esta es una web de muestra." },
      '<b><span aria-hidden="true">←</span> Catálogo</b><i>Muestra</i>');
    if (cfg.top != null) {
      pill.style.top = "calc(max(10px, env(safe-area-inset-top, 0px) + 6px) + " + cfg.top + "px)";
      pill.style.right = "12px";
    } else {
      pill.style.bottom = "max(10px, env(safe-area-inset-bottom, 0px) + 6px)";
      pill.style.left = "50%";
      pill.style.translate = "-50% 0";
    }
    document.body.appendChild(pill);
    if (!cfg.reserve && !cfg.fixed) {
      var lastY = scrollY, t = 0, early = function () { return cfg.showAfter && scrollY < cfg.showAfter; };
      if (early()) pill.classList.add("sf-hide");
      addEventListener("scroll", function () {
        var y = scrollY, nearEnd = y > document.documentElement.scrollHeight - innerHeight - 120;
        if (early()) { pill.classList.add("sf-hide"); lastY = y; return; }
        pill.classList.toggle("sf-hide", y > lastY + 4 && y > 200 && !nearEnd);
        lastY = y; clearTimeout(t);
        t = setTimeout(function () { if (!early()) pill.classList.remove("sf-hide"); }, 900);
      }, { passive: true });
    }

    }

    /* ---------- 2. Hoja de contacto ---------- */
    var msg = encodeURIComponent(cfg.menu
      ? "Hola Ariel, he visto tu catálogo de webs y quiero una para mi negocio."
      : "Hola Ariel, he visto la web de muestra de " + cfg.name + " en tu catálogo y quiero una así para mi negocio.");
    var wrap = el("div", { class: "sf-wrap", hidden: "" },
      '<div class="sf-veil" data-sf-close></div>' +
      '<div class="sf-sheet" role="dialog" aria-modal="true" aria-labelledby="sf-t">' +
        '<p class="sf-k">' + (cfg.menu ? 'segfault.studio' : 'Web de muestra') + '</p>' +
        '<h3 id="sf-t">' + (cfg.menu ? '¿Hablamos de tu web?' : '¿Quieres una web así?') + '</h3>' +
        '<p>' + (cfg.menu ? 'Diseño y monto webs a medida para negocios. Cuéntame qué haces y te enseño cómo quedaría la tuya.' : 'Este contacto es de ejemplo. La diseño y la monto a medida para tu negocio: cuéntame qué haces y te enseño cómo quedaría.') + '</p>' +
        '<div class="sf-acts">' +
          '<a class="sf-b sf-wa" href="https://wa.me/' + CONTACT.wa + '?text=' + msg + '" target="_blank" rel="noopener">Escríbeme por WhatsApp</a>' +
          '<a class="sf-b sf-ig" href="https://ig.me/m/' + CONTACT.ig + '" target="_blank" rel="noopener">Instagram · @' + CONTACT.ig + '</a>' +
          '<button type="button" class="sf-b sf-x" data-sf-close>' + (cfg.menu ? 'Seguir viendo webs' : 'Seguir viendo la web') + '</button>' +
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
    window.sfContact = open;
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !wrap.hidden) close(); });

    /* Captura: va antes que cualquier manejador de la página, también para enlaces creados después. */
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="mailto:"],a[href^="tel:"],a[href*="wa.me/"]');
      if (!a || wrap.contains(a)) return;
      e.preventDefault();
      e.stopPropagation();
      open();
    }, true);

    /* Correos y teléfonos de ejemplo que se ven como texto: también abren la hoja (nadie copia un contacto falso). */
    var RX = /[\w.+-]+@[\w-]+\.[a-z]{2,}(?:\.[a-z]{2,})?|(?:\+34\s?)?[69]\d(?:\s?\d){7}/gi;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = walker.nextNode())) {
      if (n.parentElement.closest("a,script,style,.sf-wrap")) continue;
      RX.lastIndex = 0; if (RX.test(n.nodeValue)) nodes.push(n);
    }
    nodes.forEach(function (t) {
      var frag = document.createDocumentFragment(), s = t.nodeValue, last = 0;
      s.replace(RX, function (m, i) {
        frag.appendChild(document.createTextNode(s.slice(last, i)));
        var a = document.createElement("a");
        a.href = (m.indexOf("@") > 0 ? "mailto:" : "tel:") + m.replace(/\s/g, "");
        a.textContent = m; a.style.color = "inherit";
        frag.appendChild(a); last = i + m.length; return m;
      });
      frag.appendChild(document.createTextNode(s.slice(last)));
      t.parentNode.replaceChild(frag, t);
    });

    if (cfg.topClass) {
      var top = function () { document.documentElement.classList.toggle("sf-top", scrollY < innerHeight * 0.3); };
      addEventListener("scroll", top, { passive: true }); top();
    }

    /* ---------- 3. Encaje en la parada más cercana (móvil y ordenador) ---------- */
    if (cfg.snap) {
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
      addEventListener("resize", place);
      addEventListener("load", place);

      var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (!fine) {
        /* táctil: encaje nativo, lo más fluido en iPhone y Android */
        document.documentElement.style.scrollSnapType = "y mandatory";
      } else {
        /* ratón y trackpad: cada gesto lleva a la parada siguiente o anterior.
           (Con encaje CSS, un golpe de rueda corto volvía a la misma parada.) */
        var maxS = function () { return Math.max(0, document.documentElement.scrollHeight - innerHeight); };
        var stopAt = function (i) { return Math.round(maxS() * i / (cfg.snap - 1)); };
        var nearest = function () { return Math.round(scrollY / (maxS() || 1) * (cfg.snap - 1)); };
        var busy = false, target = -1, acc = 0, lastWheel = 0, usedGesture = false, failT = 0;
        var release = function () { busy = false; target = -1; clearTimeout(failT); };
        var goStop = function (dir) {
          var i = Math.max(0, Math.min(cfg.snap - 1, nearest() + dir));
          if (stopAt(i) === Math.round(scrollY)) return;
          busy = true; target = stopAt(i);
          scrollTo({ top: target, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
          clearTimeout(failT); failT = setTimeout(release, 1400);   /* por si el navegador corta la animación */
        };
        addEventListener("scroll", function () {
          if (busy && target >= 0 && Math.abs(scrollY - target) < 2) release();
        }, { passive: true });
        /* un gesto (ruedas separadas menos de 320 ms, inercia incluida) = una sola parada */
        addEventListener("wheel", function (e) {
          if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;   /* zoom y gestos laterales, intactos */
          e.preventDefault();
          var now = Date.now();
          if (now - lastWheel > 320) { usedGesture = false; acc = 0; }
          lastWheel = now;
          if (usedGesture || busy) return;
          acc += e.deltaY;
          if (Math.abs(acc) > 30) { usedGesture = true; goStop(acc > 0 ? 1 : -1); acc = 0; }
        }, { passive: false });
        addEventListener("keydown", function (e) {
          if (e.target.closest && e.target.closest("input,textarea,select,[contenteditable]")) return;
          if (!wrap.hidden) return;
          var k = e.key, d = 0;
          if (k === "ArrowDown" || k === "PageDown" || (k === " " && !e.shiftKey && !(e.target.closest && e.target.closest("button,a")))) d = 1;
          if (k === "ArrowUp" || k === "PageUp" || (k === " " && e.shiftKey)) d = -1;
          if (k === "Home") { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); return; }
          if (k === "End") { e.preventDefault(); scrollTo({ top: maxS(), behavior: "smooth" }); return; }
          if (d) { e.preventDefault(); if (!busy) goStop(d); }
        });
        /* si algo deja el scroll a medias (arrastrar la barra), se recoloca al soltar */
        var settleT = 0;
        addEventListener("scroll", function () {
          clearTimeout(settleT);
          settleT = setTimeout(function () {
            if (busy) return;
            var i = nearest(); if (Math.abs(scrollY - stopAt(i)) > 4) { busy = true; target = stopAt(i); scrollTo({ top: target, behavior: "smooth" }); clearTimeout(failT); failT = setTimeout(release, 1400); }
          }, 260);
        }, { passive: true });
      }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
