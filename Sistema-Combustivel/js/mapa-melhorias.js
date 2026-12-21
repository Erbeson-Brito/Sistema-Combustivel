/* =========================================================================
   Combustível+ · mapa-melhorias.js
   Melhorias do mapa da aba Viagem (Leaflet 1.9.4), sem dependências.

   API pública (window.MapaMelhorias):

     instalar(mapa, L, opcoes)
         Habilita o arrasto com um dedo e o zoom por pinça, força
         touch-action:none SÓ no container do mapa e (por padrão) adiciona o
         controle customizado. Idempotente: pode ser chamado mais de uma vez.
         opcoes: { passo=120, espacamento=70, maxSetas=400,
                   controles=true, posicao="topright", centro, zoom }

     controles(mapa, opcoes)
         Adiciona (uma única vez) o controle acessível com as setas de
         deslocamento ↑ ↓ ← →, recentrar, enquadrar rota e alternar "seguir".
         Retorna o L.Control criado (ou o já existente) / null sem Leaflet.
         opcoes: { posicao="topright", centro, zoom }

     mostrarRota(mapa, geojson, opcoes)
         Desenha a rota (polyline) e as setas de SENTIDO ao longo da via,
         espaçadas a cada ~60-80 px e rotacionadas pelo rumo do segmento.
         Aceita GeoJSON (Feature, FeatureCollection, LineString,
         MultiLineString, Polygon, MultiPolygon, GeometryCollection),
         array de [lat,lng], array de arrays, resposta do OSRM com routes ou
         qualquer objeto com geometry/latlngs. Coordenadas GeoJSON são
         [lng,lat]; arrays simples são [lat,lng].
         opcoes: { cor="#FF8C1A", enquadrar=true, setas=true,
                   espacamento=70, peso=5, opacidade=.95, maxSetas=400 }
         Retorna o L.LayerGroup da rota ou null se não houver linha válida.

     limparRota(mapa)
         Remove rota, setas e listeners. Seguro quando não há rota.

     enquadrar(mapa, camada?)
         fitBounds com padding. camada pode ser um Layer com getBounds(),
         um LatLngBounds ou um array de latlngs; sem camada usa a rota atual.
         Retorna true/false (false quando não há o que enquadrar).

     seguir(mapa, ativo, alvo?)
         Liga/desliga o modo "seguir" e guarda o estado. Se alvo vier
         (L.LatLng, [lat,lng] ou {lat,lng}), centraliza nele ao ligar.
         Arrastar o mapa desliga o modo. Retorna o estado booleano.

   Integração: carregue mapa-melhorias.css DEPOIS de leaflet.min.css e este
   script depois do Leaflet. O CSS é escopado a #viagem-mapa e ao controle,
   então nada fora do mapa muda.
   ========================================================================= */
(function () {
  "use strict";

  var ESTADOS = new WeakMap();

  function estado(mapa) {
    var st = ESTADOS.get(mapa);
    if (!st) {
      st = {
        L: null,
        opcoes: null,
        centroInicial: null,
        controle: null,
        botaoSeguir: null,
        seguirAtivo: false,
        alvo: null,
        onDragSeguir: null,
        rotaGrupo: null,
        setasGrupo: null,
        rotaLinhas: null,
        rotaBounds: null,
        rotaCor: null,
        setasOpcoes: null,
        onZoomSetas: null
      };
      ESTADOS.set(mapa, st);
    }
    return st;
  }

  function obterL(st) {
    return st.L || (typeof window !== "undefined" ? window.L : null);
  }

  function opcoesPadrao() {
    return { passo: 120, espacamento: 70, maxSetas: 400, controles: true, posicao: "topright" };
  }

  /* Cor usada em atributos SVG: aceita só caracteres seguros, sem aspas. */
  function corSegura(cor) {
    if (typeof cor === "string" && /^[#a-zA-Z0-9(),.%\s-]{3,40}$/.test(cor)) return cor;
    return "#FF8C1A";
  }

  function ehParLatLng(x) {
    return Array.isArray(x) && x.length >= 2 &&
      typeof x[0] === "number" && typeof x[1] === "number";
  }

  function todosParesLL(arr) {
    for (var i = 0; i < arr.length; i++) if (!ehParLatLng(arr[i])) return false;
    return arr.length > 0;
  }

  /* Extrai linhas (arrays de L.LatLng) de GeoJSON, arrays ou resposta OSRM. */
  function linhasDeGeoJSON(geojson, L) {
    var linhas = [];

    function coordenadasGeoJSON(coords) {
      return (coords || []).map(function (c) {
        return L.latLng(c[1], c[0]);
      });
    }

    function visitar(g) {
      if (!g) return;
      if (typeof g === "string") {
        try { visitar(JSON.parse(g)); } catch (e) { /* texto inválido: ignora */ }
        return;
      }
      if (Array.isArray(g)) {
        if (!g.length) return;
        if (ehParLatLng(g)) return; /* ponto solto */
        if (todosParesLL(g)) {
          linhas.push(g.map(function (c) { return L.latLng(c[0], c[1]); }));
          return;
        }
        for (var i = 0; i < g.length; i++) visitar(g[i]);
        return;
      }
      if (typeof g !== "object") return;
      if (typeof g.lat === "number") return; /* LatLng / {lat,lng} */

      if (g.type === "FeatureCollection") {
        (g.features || []).forEach(visitar);
        return;
      }
      if (g.type === "Feature") { visitar(g.geometry); return; }
      if (g.type === "GeometryCollection") {
        (g.geometries || []).forEach(visitar);
        return;
      }

      var coords = g.coordinates;
      if (g.type && coords) {
        if (g.type === "LineString") {
          linhas.push(coordenadasGeoJSON(coords));
        } else if (g.type === "MultiLineString" || g.type === "Polygon") {
          coords.forEach(function (l) { linhas.push(coordenadasGeoJSON(l)); });
        } else if (g.type === "MultiPolygon") {
          coords.forEach(function (p) {
            p.forEach(function (l) { linhas.push(coordenadasGeoJSON(l)); });
          });
        }
        return; /* Point / MultiPoint: nada a desenhar como rota */
      }
      if (g.routes) { /* OSRM: { routes:[{ geometry:{...} }] } */
        (g.routes || []).forEach(function (r) { if (r) visitar(r.geometry || r); });
        return;
      }
      if (coords) { /* sem type, mas com coordinates: assume linha */
        if (Array.isArray(coords) && coords.length && Array.isArray(coords[0]) &&
            typeof coords[0][0] === "number") {
          linhas.push(coordenadasGeoJSON(coords));
        }
        return;
      }
      if (g.geometry) visitar(g.geometry);
      if (g.latlngs) visitar(g.latlngs);
    }

    visitar(geojson);

    return linhas.filter(function (l) {
      return l && l.length >= 2;
    });
  }

  /* Cria/enable um handler do Leaflet mesmo que o build o tenha omitido. */
  function garantirHandler(mapa, nome, Classe) {
    try {
      if (!mapa[nome] && Classe && typeof mapa.addHandler === "function") {
        mapa.addHandler(nome, Classe);
      }
      if (mapa[nome] && typeof mapa[nome].enable === "function") mapa[nome].enable();
    } catch (e) { /* handler indisponível: segue sem quebrar */ }
  }

  function instalar(mapa, L, opcoes) {
    if (!mapa || !L) return null;
    var st = estado(mapa);
    st.L = L;
    st.opcoes = Object.assign(opcoesPadrao(), st.opcoes || {}, opcoes || {});

    if (!st.centroInicial) {
      st.centroInicial = {
        centro: st.opcoes.centro || mapa.getCenter(),
        zoom: typeof st.opcoes.zoom === "number" ? st.opcoes.zoom : mapa.getZoom()
      };
    }

    /* Correção do gesto: o navegador entrega o toque ao Leaflet e não rola
       a página a partir do mapa. Fora do mapa a rolagem permanece normal. */
    var cont = typeof mapa.getContainer === "function" ? mapa.getContainer() : null;
    if (cont) {
      cont.classList.add("mapa-melhorias");
      cont.style.touchAction = "none";
      cont.style.msTouchAction = "none";
      cont.style.webkitUserSelect = "none";
      cont.style.userSelect = "none";
      cont.style.webkitTouchCallout = "none";
    }

    garantirHandler(mapa, "dragging", L.Drag);
    garantirHandler(mapa, "touchZoom", L.TouchZoom);

    /* Mantém as opções coerentes mesmo quando o handler já existia. */
    try {
      mapa.options.dragging = true;
      mapa.options.touchZoom = true;
    } catch (e) { /* opções somente leitura: ignora */ }

    if (st.opcoes.controles !== false) controles(mapa, st.opcoes);
    return mapa;
  }

  /* ------------------------------ controle ------------------------------ */

  function svgSeta(graus) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"' +
      (graus ? ' style="transform:rotate(' + graus + 'deg)"' : '') +
      '><path d="M12 4l8 9h-5v7h-6v-7H4z"/></svg>';
  }

  var SVG_RECENTRAR = '<svg class="mm-contorno" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>';

  var SVG_ENQUADRAR = '<svg class="mm-contorno" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/>' +
    '<path d="M8 14c2-3 6 1 8-3"/></svg>';

  var SVG_SEGUIR = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M12 3l8 18-8-4-8 4z"/></svg>';

  function botao(acao, rotulo, icone, extras) {
    return '<button type="button" data-acao="' + acao + '" aria-label="' + rotulo +
      '" title="' + rotulo + '"' + (extras || "") + '>' + icone + '</button>';
  }

  function markupControle() {
    return '<div class="mm-grade">' +
        botao("cima", "Deslocar o mapa para cima", svgSeta(0)) +
        botao("esquerda", "Deslocar o mapa para a esquerda", svgSeta(-90)) +
        botao("recentrar", "Recentrar o mapa", SVG_RECENTRAR) +
        botao("direita", "Deslocar o mapa para a direita", svgSeta(90)) +
        botao("baixo", "Deslocar o mapa para baixo", svgSeta(180)) +
      '</div>' +
      '<div class="mm-extras">' +
        botao("enquadrar", "Enquadrar a rota no mapa", SVG_ENQUADRAR) +
        botao("seguir", "Seguir o trajeto", SVG_SEGUIR, ' aria-pressed="false"') +
      '</div>';
  }

  function atualizarBotaoSeguir(st) {
    var b = st.botaoSeguir;
    if (!b) return;
    var ativo = !!st.seguirAtivo;
    b.setAttribute("aria-pressed", ativo ? "true" : "false");
    b.setAttribute("aria-label", ativo ? "Parar de seguir o trajeto" : "Seguir o trajeto");
    b.setAttribute("title", ativo ? "Parar de seguir" : "Seguir o trajeto");
  }

  function executar(mapa, st, acao) {
    if (acao === "cima" || acao === "baixo" || acao === "esquerda" || acao === "direita") {
      deslocar(mapa, st, acao);
    } else if (acao === "recentrar") {
      recentrar(mapa, st);
    } else if (acao === "enquadrar") {
      enquadrar(mapa);
    } else if (acao === "seguir") {
      seguir(mapa, !st.seguirAtivo);
    }
  }

  function controles(mapa, opcoes) {
    if (!mapa) return null;
    var st = estado(mapa);
    var L = obterL(st);
    if (!L) return null;
    if (st.controle) return st.controle;

    opcoes = opcoes || st.opcoes || {};
    if (!st.centroInicial) {
      st.centroInicial = {
        centro: opcoes.centro || mapa.getCenter(),
        zoom: typeof opcoes.zoom === "number" ? opcoes.zoom : mapa.getZoom()
      };
    }

    var Controle = L.Control.extend({
      options: { position: opcoes.posicao || "topright" },
      onAdd: function () {
        var div = L.DomUtil.create("div", "leaflet-control mapa-melhorias-control");
        div.setAttribute("role", "group");
        div.setAttribute("aria-label", "Controles do mapa");
        div.innerHTML = markupControle();
        L.DomEvent.disableClickPropagation(div);
        L.DomEvent.disableScrollPropagation(div);
        return div;
      }
    });

    var ctrl = new Controle();
    ctrl.addTo(mapa);
    st.controle = ctrl;

    var el = ctrl.getContainer();
    st.botaoSeguir = el.querySelector('[data-acao="seguir"]');

    el.addEventListener("click", function (ev) {
      var alvo = ev.target;
      while (alvo && alvo !== el && !(alvo.getAttribute && alvo.getAttribute("data-acao"))) {
        alvo = alvo.parentNode;
      }
      if (!alvo || alvo === el || !alvo.getAttribute) return;
      executar(mapa, st, alvo.getAttribute("data-acao"));
    });

    var TECLAS = { ArrowUp: "cima", ArrowDown: "baixo", ArrowLeft: "esquerda", ArrowRight: "direita" };
    el.addEventListener("keydown", function (ev) {
      if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
      var acao = TECLAS[ev.key];
      if (!acao) return;
      ev.preventDefault();
      deslocar(mapa, st, acao);
    });

    atualizarBotaoSeguir(st);
    return ctrl;
  }

  /* ---------------------------- deslocamento ---------------------------- */

  var PASSOS = { cima: [0, -1], baixo: [0, 1], esquerda: [-1, 0], direita: [1, 0] };

  function deslocar(mapa, st, direcao) {
    var base = PASSOS[direcao];
    if (!base || typeof mapa.panBy !== "function") return;
    if (st.seguirAtivo) seguir(mapa, false);
    var passo = (st.opcoes && st.opcoes.passo) || 120;
    try {
      mapa.panBy([base[0] * passo, base[1] * passo], { animate: true });
    } catch (e) {
      try { mapa.panBy([base[0] * passo, base[1] * passo]); } catch (e2) { /* ignora */ }
    }
  }

  function recentrar(mapa, st) {
    var c = st.centroInicial;
    if (!c) return false;
    if (st.seguirAtivo) seguir(mapa, false);
    try {
      mapa.setView(c.centro, c.zoom, { animate: true });
      return true;
    } catch (e) { return false; }
  }

  /* ------------------------------- seguir ------------------------------- */

  function alvoParaLatLng(st, alvo) {
    var L = obterL(st);
    if (!alvo || !L) return null;
    if (Array.isArray(alvo) && alvo.length >= 2) return L.latLng(alvo[0], alvo[1]);
    if (typeof alvo.lat === "number" && typeof alvo.lng === "number") return alvo;
    return null;
  }

  function seguir(mapa, ativo, alvo) {
    if (!mapa) return false;
    var st = estado(mapa);
    if (alvo !== undefined && alvo !== null) {
      var ll = alvoParaLatLng(st, alvo);
      if (ll) st.alvo = ll;
    }
    st.seguirAtivo = !!ativo;

    if (st.seguirAtivo) {
      if (st.alvo && typeof mapa.panTo === "function") {
        try { mapa.panTo(st.alvo); } catch (e) { /* ignora */ }
      }
      if (!st.onDragSeguir) {
        st.onDragSeguir = function () { seguir(mapa, false); };
        mapa.once("dragstart", st.onDragSeguir);
      }
    } else if (st.onDragSeguir) {
      mapa.off("dragstart", st.onDragSeguir);
      st.onDragSeguir = null;
    }

    atualizarBotaoSeguir(st);
    return st.seguirAtivo;
  }

  /* -------------------------------- rota -------------------------------- */

  function iconeSeta(L, angulo, cor) {
    var a = Math.round((angulo || 0) * 10) / 10;
    var html = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="-10 -10 20 20" ' +
      'aria-hidden="true" focusable="false" style="transform:rotate(' + a + 'deg)">' +
      '<path d="M-7 0h11M0-6l6 6-6 6" fill="none" stroke="' + corSegura(cor) +
      '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    return L.divIcon({
      className: "mapa-melhorias-seta",
      html: html,
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });
  }

  function distribuirSetas(mapa, L, linha, grupo, espacamento, cor, limite) {
    var pts = linha.map(function (ll) { return mapa.latLngToLayerPoint(ll); });
    var acumulado = espacamento / 2;

    for (var i = 1; i < pts.length && limite.n < limite.max; i++) {
      var a = pts[i - 1];
      var b = pts[i];
      var seg = a.distanceTo(b);
      if (!seg) continue;

      var d = acumulado;
      while (d <= seg && limite.n < limite.max) {
        var t = d / seg;
        var p = L.point(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
        var ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
        L.marker(mapa.layerPointToLatLng(p), {
          icon: iconeSeta(L, ang, cor),
          interactive: false,
          keyboard: false
        }).addTo(grupo);
        limite.n++;
        d += espacamento;
      }
      acumulado = d - seg;
    }
  }

  function desenharSetas(mapa) {
    var st = estado(mapa);
    var L = obterL(st);
    if (!L || !st.rotaGrupo || !st.rotaLinhas) return;

    var tamanho = typeof mapa.getSize === "function" ? mapa.getSize() : null;
    if (tamanho && !tamanho.x) return;

    if (!st.setasGrupo) st.setasGrupo = L.layerGroup().addTo(mapa);
    st.setasGrupo.clearLayers();

    var espacamento = (st.setasOpcoes && st.setasOpcoes.espacamento) || 70;
    var limite = {
      n: 0,
      max: (st.setasOpcoes && st.setasOpcoes.maxSetas) || 400
    };
    for (var i = 0; i < st.rotaLinhas.length && limite.n < limite.max; i++) {
      distribuirSetas(mapa, L, st.rotaLinhas[i], st.setasGrupo, espacamento, st.rotaCor, limite);
    }

    if (!st.onZoomSetas) {
      st.onZoomSetas = function () { desenharSetas(mapa); };
      mapa.on("zoomend", st.onZoomSetas);
    }
  }

  function mostrarRota(mapa, geojson, opcoes) {
    if (!mapa) return null;
    var st = estado(mapa);
    var L = obterL(st);
    if (!L) return null;

    var opt = Object.assign({
      cor: "#FF8C1A",
      enquadrar: true,
      setas: true,
      espacamento: 70,
      peso: 5,
      opacidade: 0.95,
      maxSetas: 400
    }, st.opcoes || {}, opcoes || {});

    var linhas = linhasDeGeoJSON(geojson, L);
    if (!linhas.length) return null; /* nada válido: mantém o que já existe */

    limparRota(mapa);

    var grupo = L.layerGroup();
    var bounds = L.latLngBounds([]);
    var cor = corSegura(opt.cor);

    linhas.forEach(function (linha) {
      /* contorno escuro para contraste sobre qualquer tile */
      L.polyline(linha, {
        color: "#0E1013",
        weight: opt.peso + 3,
        opacity: 0.55,
        lineCap: "round",
        lineJoin: "round",
        interactive: false
      }).addTo(grupo);
      L.polyline(linha, {
        color: cor,
        weight: opt.peso,
        opacity: opt.opacidade,
        lineCap: "round",
        lineJoin: "round",
        className: "mapa-melhorias-rota",
        interactive: false
      }).addTo(grupo);
      linha.forEach(function (ll) { bounds.extend(ll); });
    });

    grupo.addTo(mapa);
    st.rotaGrupo = grupo;
    st.rotaLinhas = linhas;
    st.rotaBounds = bounds.isValid() ? bounds : null;
    st.rotaCor = cor;
    st.setasOpcoes = {
      espacamento: Math.max(40, Number(opt.espacamento) || 70),
      maxSetas: Math.max(0, Number(opt.maxSetas) || 400)
    };

    if (opt.setas) desenharSetas(mapa);
    if (opt.enquadrar) enquadrar(mapa, st.rotaBounds);

    return grupo;
  }

  function limparRota(mapa) {
    if (!mapa) return;
    var st = estado(mapa);
    if (st.rotaGrupo) {
      mapa.removeLayer(st.rotaGrupo);
      st.rotaGrupo = null;
    }
    if (st.setasGrupo) {
      mapa.removeLayer(st.setasGrupo);
      st.setasGrupo = null;
    }
    if (st.onZoomSetas) {
      mapa.off("zoomend", st.onZoomSetas);
      st.onZoomSetas = null;
    }
    st.rotaLinhas = null;
    st.rotaBounds = null;
    st.rotaCor = null;
    st.setasOpcoes = null;
  }

  function enquadrar(mapa, camada) {
    if (!mapa) return false;
    var st = estado(mapa);
    var L = obterL(st);
    if (!L) return false;

    var bounds = null;
    try {
      if (camada) {
        if (typeof camada.getBounds === "function") bounds = camada.getBounds();
        else if (typeof camada.isValid === "function") bounds = camada;
        else if (Array.isArray(camada)) bounds = L.latLngBounds(camada);
        else if (typeof camada.getLatLng === "function") bounds = L.latLngBounds([camada.getLatLng()]);
      }
      if (!bounds || typeof bounds.isValid !== "function" || !bounds.isValid()) {
        bounds = st.rotaBounds;
      }
    } catch (e) {
      bounds = st.rotaBounds;
    }

    if (!bounds || typeof bounds.isValid !== "function" || !bounds.isValid()) return false;

    try {
      mapa.fitBounds(bounds, { padding: [32, 32], maxZoom: 16, animate: true });
      return true;
    } catch (e) {
      return false;
    }
  }

  window.MapaMelhorias = {
    instalar: instalar,
    controles: controles,
    mostrarRota: mostrarRota,
    limparRota: limparRota,
    enquadrar: enquadrar,
    seguir: seguir
  };
})();
