/* Combustível+ — acessibilidade sem dependências.
   Carregado depois de app.js. Não mexe no roteador por hash. */
(function () {
  "use strict";

  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  var CLOSE_IDS = { entrar: "btn-fechar-entrar", "regiao-onb": "btn-onb-sair" };

  function prontos(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn, { once: true });
    } else {
      fn();
    }
  }

  function visiveis(dialogo) {
    var els = dialogo.querySelectorAll(FOCUSABLE);
    return Array.prototype.filter.call(els, function (el) {
      if (el.hidden || el.disabled) return false;
      if (el.getAttribute("aria-hidden") === "true") return false;
      /* descarta elementos dentro de containers ocultos (ex.: campos com hidden) */
      var p = el;
      while (p && p !== dialogo) {
        if (p.hidden || p.getAttribute("aria-hidden") === "true") return false;
        p = p.parentElement;
      }
      return true;
    });
  }

  function init() {
    /* 1) Skip link: foca o <main> sem nunca alterar location.hash. */
    var skip = document.querySelector(".skip-link");
    var main = document.getElementById("conteudo");

    if (main) {
      /* 2) Garantia extra de que o destino é focável. */
      if (main.getAttribute("tabindex") !== "-1") main.setAttribute("tabindex", "-1");
    }

    if (skip) {
      skip.addEventListener("click", function (ev) {
        ev.preventDefault();
        if (main) {
          main.focus();
          try { main.scrollIntoView({ block: "start" }); } catch (e) {}
        }
      });
    }

    /* 3) Focus trap nos diálogos, detectado por mudança da classe .on. */
    var estados = new WeakMap();

    function fecharDialogo(dialogo) {
      var btn = null;
      var id = CLOSE_IDS[dialogo.id];
      if (id) btn = document.getElementById(id);
      if (!btn) btn = dialogo.querySelector("button");
      if (btn) btn.click();
    }

    function aoTeclar(ev, dialogo) {
      if (ev.key === "Escape") {
        ev.preventDefault();
        ev.stopPropagation();
        fecharDialogo(dialogo);
        return;
      }
      if (ev.key !== "Tab") return;

      var itens = visiveis(dialogo);
      if (!itens.length) {
        ev.preventDefault();
        dialogo.focus();
        return;
      }
      var primeiro = itens[0];
      var ultimo = itens[itens.length - 1];
      var atual = document.activeElement;

      if (!dialogo.contains(atual)) {
        ev.preventDefault();
        primeiro.focus();
      } else if (ev.shiftKey && atual === primeiro) {
        ev.preventDefault();
        ultimo.focus();
      } else if (!ev.shiftKey && atual === ultimo) {
        ev.preventDefault();
        primeiro.focus();
      }
    }

    function abrir(dialogo, estado) {
      estado.anterior = document.activeElement;
      var itens = visiveis(dialogo);
      if (itens.length) {
        itens[0].focus();
      } else {
        if (!dialogo.hasAttribute("tabindex")) dialogo.setAttribute("tabindex", "-1");
        dialogo.focus();
      }
      /* listener em capture, instalado uma única vez por abertura */
      estado.onKey = function (ev) { aoTeclar(ev, dialogo); };
      document.addEventListener("keydown", estado.onKey, true);
      estado.aberto = true;
    }

    function fechar(dialogo, estado) {
      if (estado.onKey) {
        document.removeEventListener("keydown", estado.onKey, true);
        estado.onKey = null;
      }
      estado.aberto = false;
      var anterior = estado.anterior;
      estado.anterior = null;
      if (anterior && typeof anterior.focus === "function" && document.contains(anterior)) {
        anterior.focus();
      }
    }

    function sincronizar(dialogo) {
      var estado = estados.get(dialogo);
      if (!estado) return;
      var deveAbrir = dialogo.classList.contains("on");
      if (deveAbrir === estado.aberto) return; /* evita listeners duplicados */
      if (deveAbrir) abrir(dialogo, estado);
      else fechar(dialogo, estado);
    }

    var dialogos = Array.prototype.slice.call(document.querySelectorAll('[role="dialog"]'));
    if (dialogos.length) {
      var obs = new MutationObserver(function (mutacoes) {
        for (var i = 0; i < mutacoes.length; i++) {
          sincronizar(mutacoes[i].target);
        }
      });

      dialogos.forEach(function (dialogo) {
        estados.set(dialogo, {
          aberto: dialogo.classList.contains("on"),
          anterior: null,
          onKey: null
        });
        obs.observe(dialogo, { attributes: true, attributeFilter: ["class"] });
        /* cobre o caso de o diálogo já nascer aberto */
        sincronizar(dialogo);
      });
    }

    /* 4) Reduzir movimento sem esconder conteúdo. */
    if (!document.getElementById("a11y-reduced-motion")) {
      var style = document.createElement("style");
      style.id = "a11y-reduced-motion";
      style.textContent = "@media (prefers-reduced-motion: reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}";
      document.head.appendChild(style);
    }

    /* 5) API pública: alterna somente aria-busy. */
    window.a11y = {
      setBusy: function (el, flag) {
        if (!el || typeof el.setAttribute !== "function") return;
        el.setAttribute("aria-busy", flag ? "true" : "false");
      }
    };
  }

  prontos(init);
})();
