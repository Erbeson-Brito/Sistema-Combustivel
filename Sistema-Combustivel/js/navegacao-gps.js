/* ============================================================================
   NavegacaoGPS - navegação ao vivo estilo Waze para a aba "Viagem" do
   Combustível+. Módulo autossuficiente: não depende de nada além de
   window.L (Leaflet 1.9.4) e das APIs do navegador (Geolocation, fetch,
   speechSynthesis).

   Uso típico (outro agente faz a integração):
       NavegacaoGPS.instalar(mapaViagem, L);
       NavegacaoGPS.iniciarRota({lat:-3.1, lon:-60.0, nome:"Destino"});
       NavegacaoGPS.parar();

   API pública (window.NavegacaoGPS):
     instalar(mapa, L)            -> prepara camadas, painel e CSS; retorna a API.
     iniciarRota(destino, opcoes) -> Promise<boolean>.
                                    destino = {lat, lon, nome}
                                    opcoes  = {origem?:{lat,lon}, passo?:boolean}
                                    Usa o GPS atual como origem quando omitida.
     parar()                     -> encerra o watchPosition e remove painel/marcadores.
     estaAtivo()                 -> boolean.
     seguir()                    -> recentraliza o mapa na posição atual (e reativa o modo seguir).
     alternarVoz()               -> liga/desliga a voz; retorna boolean.
     ultimaRota                  -> {geojson, passos, distanciaKm, duracaoSeg} | null.

   Comportamento offline-first: sem internet (ou OSRM fora do ar) o módulo
   desenha uma linha reta estimada, avisa no painel e continua funcionando;
   nunca lança erro no fluxo normal do app.
   ============================================================================ */
(function () {
  "use strict";

  /* --------------------------- constantes e SVG --------------------------- */
  var RAD = Math.PI / 180;

  // Ícones da barra de controles (SVG inline próprio, sem dependências).
  var SVG_RECENTRAR =
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
      '<circle cx="12" cy="12" r="5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>' +
      '<circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>';
  var SVG_FOLLOW =
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">' +
      '<path d="M12 3l8 18-8-5-8 5z" fill="currentColor"/></svg>';
  var SVG_VOZ_ON =
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M4 10v4h4l5 4V6l-5 4H4z" fill="currentColor" stroke="none"/>' +
      '<path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6a8 8 0 0 1 0 12"/></svg>';
  var SVG_VOZ_OFF =
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M4 10v4h4l5 4V6l-5 4H4z" fill="currentColor" stroke="none"/>' +
      '<path d="M16 9l5 6"/><path d="M21 9l-5 6"/></svg>';
  var SVG_FECHAR =
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">' +
      '<path d="M6 6l12 12M18 6L6 18"/></svg>';

  // Seta de posição (aponta para cima; rotacionada conforme o heading).
  var SVG_SETA =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M12 2.5 20.5 21 12 16.5 3.5 21Z" fill="#fff" stroke="#ff8c1a" stroke-width="1.4" stroke-linejoin="round"/></svg>';

  // Pino de destino.
  var SVG_DESTINO =
    '<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true" focusable="false">' +
      '<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#ff8c1a" stroke="#141519" stroke-width="1.2"/>' +
      '<circle cx="12" cy="9" r="2.6" fill="#141519"/></svg>';

  // CSS injetado uma única vez. Tudo com prefixo .navgps para não vazar.
  var CSS =
    '.navgps-painel{position:fixed;left:50%;transform:translateX(-50%);' +
      'bottom:calc(12px + env(safe-area-inset-bottom,0px));width:min(560px,calc(100vw - 24px));' +
      'z-index:1200;display:flex;flex-direction:column;gap:8px;font-family:inherit;color:#fff;pointer-events:none}' +
    '.navgps-painel[hidden]{display:none}' +
    '.navgps-painel [hidden]{display:none!important}' +
    '.navgps-painel>*{pointer-events:auto}' +
    '.navgps-topo{display:flex;justify-content:flex-end;gap:8px}' +
    '.navgps-btn{width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.18);' +
      'background:rgba(20,22,26,.92);color:#fff;display:grid;place-items:center;cursor:pointer;' +
      'box-shadow:0 4px 14px rgba(0,0,0,.4);padding:0}' +
    '.navgps-btn:hover{background:#262a31}' +
    '.navgps-btn:focus-visible{outline:3px solid #ff8c1a;outline-offset:2px}' +
    '.navgps-btn[aria-pressed="true"]{background:#ff8c1a;color:#141519;border-color:#ff8c1a}' +
    '.navgps-btn svg{display:block}' +
    '.navgps-barra{background:rgba(18,20,24,.97);border:1px solid rgba(255,255,255,.12);border-radius:16px;' +
      'padding:12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.5)}' +
    '.navgps-manobra{display:flex;align-items:center;gap:12px;min-height:44px}' +
    '.navgps-icone{flex:0 0 44px;width:44px;height:44px;border-radius:12px;background:rgba(255,140,26,.15);' +
      'color:#ff8c1a;display:grid;place-items:center}' +
    '.navgps-textos{min-width:0}' +
    '.navgps-instrucao{display:block;font-size:16px;line-height:1.25;font-weight:800}' +
    '.navgps-instrucao-dist{display:block;color:#b8bcc4;font-size:13px;margin-top:2px;font-weight:600}' +
    '.navgps-meta{display:flex;gap:18px;margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,.1)}' +
    '.navgps-meta>div{display:flex;flex-direction:column;line-height:1.1}' +
    '.navgps-meta span{font-size:17px;font-weight:800;font-variant-numeric:tabular-nums}' +
    '.navgps-meta small{font-size:11px;color:#9aa0a8;text-transform:uppercase;letter-spacing:.06em;margin-top:3px}' +
    '.navgps-aviso{background:#3a1d1d;border:1px solid #7a3434;color:#ffd7d7;padding:10px 12px;' +
      'border-radius:12px;font-size:13px;line-height:1.35}' +
    '.navgps-aviso[data-tipo="info"]{background:#1d2a3a;border-color:#34557a;color:#d7e8ff}' +
    '.navgps-fora{display:flex;align-items:center;gap:10px;justify-content:space-between;' +
      'background:#3a2a12;border:1px solid #7a5a2a;color:#ffe3b8;padding:10px 12px;border-radius:12px;' +
      'font-size:13px;font-weight:600}' +
    '.navgps-btn-recalcular{border:0;background:#ff8c1a;color:#141519;font-weight:800;padding:8px 12px;' +
      'border-radius:9px;cursor:pointer;font-size:13px}' +
    '.navgps-btn-recalcular:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '.navgps-live{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;' +
      'clip:rect(0 0 0 0);white-space:nowrap;border:0}' +
    '.navgps-pos-icone,.navgps-destino-icone{background:none;border:0}' +
    '.navgps-seta-rot{width:44px;height:44px;display:grid;place-items:center;transition:transform .25s linear;' +
      'will-change:transform;filter:drop-shadow(0 2px 5px rgba(0,0,0,.6))}' +
    '.navgps-seta-rot svg{width:34px;height:34px;display:block}' +
    '@media (prefers-reduced-motion: reduce){.navgps-seta-rot{transition:none}}' +
    '@media (max-width:520px){' +
      '.navgps-painel{bottom:calc(8px + env(safe-area-inset-bottom,0px));width:calc(100vw - 16px)}' +
      '.navgps-instrucao{font-size:15px}' +
      '.navgps-meta{gap:14px}' +
      '.navgps-btn{width:40px;height:40px}}';

  /* ------------------------------- estado -------------------------------- */
  var estado = {
    instalado: false,
    mapa: null,
    L: null,
    camadas: null,          // L.layerGroup com rota, marcador, precisão e destino
    painel: null,           // DOM do painel (barra inferior + controles)
    els: {},                // referências aos elementos do painel
    ativo: false,           // navegação em andamento (watchPosition ligado)
    chegou: false,
    seguindo: true,         // modo "follow cam"
    vozAtiva: false,
    passoAtivo: true,       // instruções curva a curva
    watchId: null,
    posicao: null,          // última posição normalizada
    ultimaGeo: null,        // {lat,lon,ts} da leitura anterior
    heading: 0,
    origem: null,
    destino: null,
    rota: null,             // objeto devolvido em ultimaRota
    calc: null,             // cache interno: {coords, cum, total}
    marcadorPos: null,
    circuloPrecisao: null,
    fora: false,
    recalculou: false,      // no máximo um recálculo manual por rota
    passoAtual: -1,
    anunciado200: false
  };
  var tokenRota = 0;        // evita corrida entre chamadas assíncronas de iniciarRota

  /* ---------------------------- utilidades -------------------------------- */

  // Distância em metros entre dois pontos {lat, lon}.
  function haversine(a, b) {
    var R = 6371000;
    var dLat = (b.lat - a.lat) * RAD;
    var dLon = (b.lon - a.lon) * RAD;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  // Rumo (0..360, 0 = norte) de a para b.
  function bearing(a, b) {
    var f1 = a.lat * RAD, f2 = b.lat * RAD, dl = (b.lon - a.lon) * RAD;
    var y = Math.sin(dl) * Math.cos(f2);
    var x = Math.cos(f1) * Math.sin(f2) - Math.sin(f1) * Math.cos(f2) * Math.cos(dl);
    return (Math.atan2(y, x) / RAD + 360) % 360;
  }

  // Projeta p no segmento a-b (projeção equiretangular local, boa o bastante
  // para desvios de dezenas/centenas de metros). Devolve {t, dist, ponto}.
  function projetarSegmento(p, a, b) {
    var latM = 111320;
    var lonM = 111320 * Math.cos(p.lat * RAD);
    if (!isFinite(lonM) || Math.abs(lonM) < 1) lonM = 1;
    var ax = (a.lon - p.lon) * lonM, ay = (a.lat - p.lat) * latM;
    var bx = (b.lon - p.lon) * lonM, by = (b.lat - p.lat) * latM;
    var dx = bx - ax, dy = by - ay;
    var len2 = dx * dx + dy * dy;
    var t = len2 > 0 ? -(ax * dx + ay * dy) / len2 : 0;
    t = Math.max(0, Math.min(1, t));
    var px = ax + t * dx, py = ay + t * dy;
    return {
      t: t,
      dist: Math.sqrt(px * px + py * py),
      ponto: { lat: p.lat + py / latM, lon: p.lon + px / lonM }
    };
  }

  function fmtDist(m) {
    if (!isFinite(m) || m < 0) m = 0;
    if (m < 950) return Math.round(m) + " m";
    var km = m / 1000;
    var txt = km < 10 ? km.toFixed(1) : String(Math.round(km));
    return txt.replace(".", ",") + " km";
  }

  function fmtHora(ms) {
    try {
      return new Date(ms).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      var d = new Date(ms);
      return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    }
  }

  function semMovimento() {
    try {
      return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (e) { return false; }
  }

  function normalizarLocal(x) {
    if (!x) return null;
    var lat = Number(x.lat);
    var lon = Number(x.lon != null ? x.lon : x.lng);
    if (!isFinite(lat) || !isFinite(lon)) return null;
    return { lat: lat, lon: lon, nome: String(x.nome || x.name || "").trim() };
  }

  function normalizarPos(p) {
    var c = (p && p.coords) || {};
    return {
      lat: Number(c.latitude),
      lon: Number(c.longitude),
      accuracy: isFinite(c.accuracy) ? Math.max(0, c.accuracy) : 20,
      heading: (c.heading != null && isFinite(c.heading)) ? c.heading : null,
      speed: (c.speed != null && isFinite(c.speed)) ? c.speed : null,
      ts: Number(p && p.timestamp) || Date.now()
    };
  }

  /* ------------------------ texto das instruções ------------------------- */

  // Traduz o modificador do OSRM ("slight left", "sharp right"...) para pt-BR.
  function direcaoPt(mod) {
    switch (mod) {
      case "left": return "à esquerda";
      case "right": return "à direita";
      case "slight left": return "levemente à esquerda";
      case "slight right": return "levemente à direita";
      case "sharp left": return "acentuadamente à esquerda";
      case "sharp right": return "acentuadamente à direita";
      case "uturn": return "fazendo o retorno";
      case "straight": return "em frente";
      default: return "";
    }
  }

  // Monta a frase pt-BR de uma manobra do OSRM.
  function textoManobra(m, via) {
    var tipo = String((m && m.type) || "");
    var mod = String((m && m.modifier) || "").replace(/_/g, " ");
    var dir = direcaoPt(mod);
    var v = String(via || "").trim();
    var naVia = v ? " na " + v : "";
    switch (tipo) {
      case "depart":
        return v ? "Siga na " + v : "Inicie a navegação";
      case "arrive":
        return "Você chegou ao destino";
      case "turn":
        if (mod === "uturn") return "Faça o retorno" + naVia;
        return "Vire " + (dir || "em frente") + naVia;
      case "end of road":
        return "No fim da via, vire " + (dir || "em frente") + naVia;
      case "new name":
      case "continue":
        return "Continue " + (dir || "em frente") + naVia;
      case "merge":
        return "Entre " + (dir && dir !== "em frente" ? dir : "na via") + naVia;
      case "fork":
        return "No entroncamento, mantenha-se " + (dir || "em frente") + naVia;
      case "on ramp":
        return "Pegue o acesso" + (dir ? " " + dir : "") + naVia;
      case "off ramp":
        return "Saia da via" + (dir ? " " + dir : "") + naVia;
      case "roundabout":
      case "rotary": {
        var saida = Number(m && m.exit);
        return ("Na rotatória, pegue a " + (saida > 0 ? saida + "ª" : "") + " saída" + naVia)
          .replace(/\s+/g, " ").trim();
      }
      case "roundabout turn":
        return "Na rotatória, " + (dir || "siga em frente") + naVia;
      case "exit roundabout":
      case "exit rotary":
        return "Saia da rotatória" + naVia;
      case "uturn":
        return "Faça o retorno" + naVia;
      case "notification":
        return v ? "Atenção" + naVia : "Atenção";
      case "ferry":
        return "Pegue a balsa" + naVia;
      default:
        return v ? "Siga na " + v : "Siga em frente";
    }
  }

  // Normaliza steps do OSRM em objetos simples usados pelo painel/progresso.
  function normalizarPassos(steps) {
    return (steps || []).map(function (s, i) {
      var m = (s && s.maneuver) || {};
      var local = (Array.isArray(m.location) && m.location.length >= 2)
        ? { lat: Number(m.location[1]), lon: Number(m.location[0]) }
        : null;
      return {
        indice: i,
        tipo: m.type || "",
        modificador: m.modifier || "",
        instrucao: textoManobra(m, s && s.name),
        via: String((s && s.name) || "").trim(),
        local: local,
        distancia: Number(s && s.distance) || 0,
        duracao: Number(s && s.duration) || 0,
        cumInicio: null // preenchido em prepararCalculos()
      };
    });
  }

  // Escolhe o SVG da manobra a partir do tipo/modificador.
  function tipoIcone(passo) {
    var t = passo.tipo, m = passo.modificador;
    if (t === "arrive") return "chegada";
    if (t === "roundabout" || t === "rotary" || t === "roundabout turn" ||
        t === "exit roundabout" || t === "exit rotary") return "rotatoria";
    if (t === "uturn" || m === "uturn") return "retorno";
    if (m.indexOf("left") >= 0) return m.indexOf("slight") >= 0 ? "esquerda-leve" : "esquerda";
    if (m.indexOf("right") >= 0) return m.indexOf("slight") >= 0 ? "direita-leve" : "direita";
    if (t === "depart") return "partida";
    return "frente";
  }

  function iconeManobra(tipo) {
    var st = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
    var corpo;
    switch (tipo) {
      case "esquerda":
        corpo = '<path ' + st + ' d="M18 21v-8a4 4 0 0 0-4-4H6"/><path ' + st + ' d="M10 5 6 9l4 4"/>'; break;
      case "esquerda-leve":
        corpo = '<path ' + st + ' d="M16 21v-7a3 3 0 0 0-3-3H9"/><path ' + st + ' d="M12 7 8 11l4 4"/>'; break;
      case "direita":
        corpo = '<path ' + st + ' d="M6 21v-8a4 4 0 0 1 4-4h8"/><path ' + st + ' d="M14 5l4 4-4 4"/>'; break;
      case "direita-leve":
        corpo = '<path ' + st + ' d="M8 21v-7a3 3 0 0 1 3-3h4"/><path ' + st + ' d="M12 7l4 4-4 4"/>'; break;
      case "retorno":
        corpo = '<path ' + st + ' d="M7 21V10a5 5 0 0 1 10 0v5"/><path ' + st + ' d="M13 12l4 4 4-4"/>'; break;
      case "rotatoria":
        corpo = '<circle ' + st + ' cx="11" cy="13" r="6"/><path ' + st + ' d="M17 13h4"/><path ' + st + ' d="M18 9l4 4-4 4"/>'; break;
      case "chegada":
        corpo = '<path ' + st + ' d="M6 21V4"/><path ' + st + ' d="M6 4h11l-2.5 4L17 12H6"/>'; break;
      case "partida":
      case "frente":
      default:
        corpo = '<path ' + st + ' d="M12 21V5"/><path ' + st + ' d="M6 11l6-7 6 7"/>';
    }
    return '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false">' + corpo + '</svg>';
  }

  /* ------------------------------ painel ---------------------------------- */

  // Garante que o CSS do módulo está no documento (idempotente).
  function garantirCss() {
    if (document.getElementById("navgps-estilo")) return;
    var s = document.createElement("style");
    s.id = "navgps-estilo";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  // Garante o L.layerGroup das camadas de navegação.
  function garantirCamadas() {
    if (!estado.camadas && estado.mapa && estado.L) {
      estado.camadas = estado.L.layerGroup().addTo(estado.mapa);
    }
    return estado.camadas;
  }

  function templatePainel() {
    return '' +
      '<div class="navgps-topo" role="group" aria-label="Controles da navegação">' +
        '<button type="button" class="navgps-btn" data-acao="seguir" aria-label="Recentralizar na minha posição" title="Recentralizar">' + SVG_RECENTRAR + '</button>' +
        '<button type="button" class="navgps-btn" data-acao="seguindo" data-ref="btnSeguindo" aria-pressed="true" aria-label="Desativar modo seguir" title="Modo seguir">' + SVG_FOLLOW + '</button>' +
        '<button type="button" class="navgps-btn" data-acao="voz" data-ref="btnVoz" aria-pressed="false" aria-label="Ativar aviso por voz" title="Aviso por voz">' + SVG_VOZ_OFF + '</button>' +
        '<button type="button" class="navgps-btn" data-acao="parar" aria-label="Encerrar navegação" title="Encerrar">' + SVG_FECHAR + '</button>' +
      '</div>' +
      '<div class="navgps-aviso" data-ref="aviso" role="status" aria-live="polite" hidden></div>' +
      '<div class="navgps-fora" data-ref="fora" hidden>' +
        '<span data-ref="foraTexto">Você está fora da rota.</span>' +
        '<button type="button" class="navgps-btn-recalcular" data-acao="recalcular">Recalcular</button>' +
      '</div>' +
      '<div class="navgps-barra">' +
        '<div class="navgps-manobra">' +
          '<span class="navgps-icone" data-ref="icone" aria-hidden="true"></span>' +
          '<div class="navgps-textos">' +
            '<strong class="navgps-instrucao" data-ref="instrucao">Navegação ativa</strong>' +
            '<small class="navgps-instrucao-dist" data-ref="instrucaoDist"></small>' +
          '</div>' +
        '</div>' +
        '<div class="navgps-meta">' +
          '<div><span data-ref="restante">--</span><small>restantes</small></div>' +
          '<div><span data-ref="eta">--:--</span><small>chegada</small></div>' +
          '<div><span data-ref="velocidade">--</span><small>km/h</small></div>' +
        '</div>' +
      '</div>' +
      '<div class="navgps-live" data-ref="live" aria-live="polite"></div>';
  }

  // Cria o painel se necessário e guarda as referências dos elementos.
  function garantirPainel() {
    if (estado.painel && estado.painel.isConnected) return estado.painel;
    var painel = document.createElement("div");
    painel.className = "navgps-painel";
    painel.setAttribute("role", "region");
    painel.setAttribute("aria-label", "Navegação GPS");
    painel.innerHTML = templatePainel();
    document.body.appendChild(painel);
    estado.painel = painel;
    estado.els = {};
    Array.prototype.forEach.call(painel.querySelectorAll("[data-ref]"), function (el) {
      estado.els[el.dataset.ref] = el;
    });
    painel.addEventListener("click", aoClicarPainel);
    return painel;
  }

  function mostrarAviso(msg, tipo) {
    var el = estado.els && estado.els.aviso;
    if (!el) {
      if (window.console && console.info) console.info("NavegacaoGPS: " + msg);
      return;
    }
    el.hidden = false;
    el.textContent = msg;
    el.dataset.tipo = tipo === "info" ? "info" : "erro";
  }

  function esconderAviso() {
    var el = estado.els && estado.els.aviso;
    if (el) el.hidden = true;
  }

  function atualizarInstrucao(texto, dist) {
    if (!estado.els.instrucao) return;
    estado.els.instrucao.textContent = texto;
    estado.els.instrucaoDist.textContent = dist || "";
  }

  function atualizarBotaoSeguir() {
    var b = estado.els && estado.els.btnSeguindo;
    if (!b) return;
    b.setAttribute("aria-pressed", String(estado.seguindo));
    b.setAttribute("aria-label", estado.seguindo ? "Desativar modo seguir" : "Ativar modo seguir");
    b.title = estado.seguindo ? "Desativar modo seguir" : "Ativar modo seguir";
  }

  function atualizarBotaoVoz() {
    var b = estado.els && estado.els.btnVoz;
    if (!b) return;
    b.setAttribute("aria-pressed", String(estado.vozAtiva));
    b.setAttribute("aria-label", estado.vozAtiva ? "Desativar aviso por voz" : "Ativar aviso por voz");
    b.title = estado.vozAtiva ? "Desativar aviso por voz" : "Aviso por voz";
    b.innerHTML = estado.vozAtiva ? SVG_VOZ_ON : SVG_VOZ_OFF;
  }

  function mostrarForaDaRota() {
    var caixa = estado.els.fora;
    if (!caixa) return;
    caixa.hidden = false;
    var btn = caixa.querySelector('[data-acao="recalcular"]');
    if (estado.recalculou) {
      estado.els.foraTexto.textContent = "Você continua fora da rota. Encerre e inicie a navegação de novo.";
      if (btn) btn.hidden = true;
    } else {
      estado.els.foraTexto.textContent = "Você está fora da rota.";
      if (btn) btn.hidden = false;
    }
  }

  function esconderForaDaRota() {
    if (estado.els.fora) estado.els.fora.hidden = true;
  }

  // Delegação de clique dos controles do painel.
  function aoClicarPainel(ev) {
    var btn = ev.target.closest ? ev.target.closest("[data-acao]") : null;
    if (!btn) return;
    var acao = btn.dataset.acao;
    if (acao === "parar") parar();
    else if (acao === "seguir") seguir();
    else if (acao === "seguindo") alternarSeguir();
    else if (acao === "voz") alternarVoz();
    else if (acao === "recalcular") recalcular();
  }

  /* --------------------------- câmera e marcador -------------------------- */

  // Recentraliza o mapa; animação desligada se o usuário prefere menos movimento.
  function centralizar(pos, animar) {
    if (!estado.mapa) return;
    var zoom = Math.max(estado.mapa.getZoom() || 0, 16);
    var anim = !!animar && !semMovimento();
    try {
      if (anim && estado.mapa.getCenter && estado.mapa.getCenter().distanceTo &&
          estado.mapa.getCenter().distanceTo([pos.lat, pos.lon]) > 20) {
        estado.mapa.setView([pos.lat, pos.lon], zoom, { animate: true });
      } else {
        estado.mapa.setView([pos.lat, pos.lon], zoom, { animate: false });
      }
    } catch (e) { /* mapa destruído? apenas ignora */ }
  }

  // Desenha/atualiza a seta de posição e o círculo de precisão.
  function desenharPosicao(pos, heading) {
    if (!estado.L || !estado.camadas) return;
    if (!estado.marcadorPos) {
      var icone = estado.L.divIcon({
        className: "navgps-pos-icone",
        html: '<div class="navgps-seta-rot">' + SVG_SETA + '</div>',
        iconSize: [44, 44],
        iconAnchor: [22, 22]
      });
      estado.marcadorPos = estado.L.marker([pos.lat, pos.lon], {
        icon: icone, keyboard: false, interactive: false, zIndexOffset: 1000
      }).addTo(estado.camadas);
      estado.circuloPrecisao = estado.L.circle([pos.lat, pos.lon], {
        radius: Math.max(5, pos.accuracy || 10),
        color: "#ff8c1a", weight: 1, opacity: 0.5,
        fillColor: "#ff8c1a", fillOpacity: 0.12, interactive: false
      }).addTo(estado.camadas);
    } else {
      estado.marcadorPos.setLatLng([pos.lat, pos.lon]);
      estado.circuloPrecisao.setLatLng([pos.lat, pos.lon]).setRadius(Math.max(5, pos.accuracy || 10));
    }
    var el = estado.marcadorPos.getElement && estado.marcadorPos.getElement();
    var rot = el && el.querySelector ? el.querySelector(".navgps-seta-rot") : null;
    if (rot) rot.style.transform = "rotate(" + (heading || 0) + "deg)";
  }

  /* ------------------------------- rota ----------------------------------- */

  // Rota de emergência (sem rede/OSRM): linha reta estimada.
  function rotaEstimada(origem, dest) {
    var d = haversine(origem, dest);
    var dur = d / (50 / 3.6); // ~50 km/h
    return {
      geojson: {
        type: "LineString",
        coordinates: [[origem.lon, origem.lat], [dest.lon, dest.lat]]
      },
      passos: [
        { indice: 0, tipo: "depart", modificador: "", instrucao: "Siga em direção ao destino", via: "", local: { lat: origem.lat, lon: origem.lon }, distancia: d, duracao: dur, cumInicio: 0 },
        { indice: 1, tipo: "arrive", modificador: "", instrucao: "Você chegou ao destino", via: dest.nome || "", local: { lat: dest.lat, lon: dest.lon }, distancia: 0, duracao: 0, cumInicio: d }
      ],
      distanciaKm: d / 1000,
      duracaoSeg: dur,
      estimada: true
    };
  }

  // Calcula a geometria acumulada e a posição (em metros) de cada manobra.
  function prepararCalculos() {
    var rota = estado.rota;
    if (!rota) return;
    var coords = (rota.geojson && rota.geojson.coordinates ? rota.geojson.coordinates : [])
      .map(function (c) { return { lat: Number(c[1]), lon: Number(c[0]) }; })
      .filter(function (p) { return isFinite(p.lat) && isFinite(p.lon); });
    var cum = [0];
    for (var i = 1; i < coords.length; i++) cum[i] = cum[i - 1] + haversine(coords[i - 1], coords[i]);
    var total = coords.length ? cum[coords.length - 1] : 0;

    // Como os passos vêm em ordem, busca a partir do último índice casado
    // (evita O(passos x pontos) em rotas longas).
    var cursor = 0;
    rota.passos.forEach(function (p) {
      if (!p.local || !coords.length) { p.cumInicio = null; return; }
      var melhor = cursor, melhorD = Infinity;
      for (var j = cursor; j < coords.length; j++) {
        var d = haversine(coords[j], p.local);
        if (d < melhorD) { melhorD = d; melhor = j; }
        else if (d > melhorD + 300) break; // começou a se afastar
      }
      p.cumInicio = cum[melhor];
      cursor = melhor;
    });
    estado.calc = { coords: coords, cum: cum, total: total };
  }

  // Desenha rota (com contorno), destino e enquadra o mapa.
  function desenharRota() {
    var L = estado.L;
    var camadas = garantirCamadas();
    var rota = estado.rota;
    if (!L || !camadas || !rota) return;
    var coords = (rota.geojson && rota.geojson.coordinates ? rota.geojson.coordinates : [])
      .map(function (c) { return [c[1], c[0]]; });
    if (coords.length >= 2) {
      L.polyline(coords, {
        color: "#0b0d10", weight: 11, opacity: 0.5, interactive: false,
        lineCap: "round", lineJoin: "round"
      }).addTo(camadas);
      var estilo = {
        color: rota.estimada ? "#9aa0a6" : "#ff8c1a", weight: 6, opacity: 0.95,
        interactive: false, lineCap: "round", lineJoin: "round"
      };
      if (rota.estimada) estilo.dashArray = "10 10";
      L.polyline(coords, estilo).addTo(camadas);
      try {
        estado.mapa.fitBounds(L.latLngBounds(coords), { padding: [36, 36], maxZoom: 16 });
      } catch (e) { /* opcional */ }
    }
    if (estado.destino) {
      var icone = L.divIcon({
        className: "navgps-destino-icone", html: SVG_DESTINO,
        iconSize: [34, 34], iconAnchor: [17, 32]
      });
      L.marker([estado.destino.lat, estado.destino.lon], {
        icon: icone, keyboard: false, title: estado.destino.nome || "Destino"
      }).addTo(camadas);
    }
  }

  // Índice do próximo passo (manobra) dado o quanto já foi percorrido.
  function proximoPasso(viajado) {
    var passos = estado.rota ? estado.rota.passos : [];
    for (var i = 0; i < passos.length; i++) {
      var p = passos[i];
      if (p.tipo === "depart" || p.cumInicio == null) continue;
      if (p.cumInicio > viajado + 5) return i;
    }
    return passos.length - 1;
  }

  // Projeta a posição na rota: devolve distância percorrida e desvio lateral.
  function projetarNaRota(pos) {
    var calc = estado.calc;
    if (!calc || calc.coords.length < 2) return { viajado: 0, desvio: Infinity };
    var melhor = { desvio: Infinity, viajado: 0 };
    for (var i = 1; i < calc.coords.length; i++) {
      var seg = projetarSegmento(pos, calc.coords[i - 1], calc.coords[i]);
      if (seg.dist < melhor.desvio) {
        melhor.desvio = seg.dist;
        melhor.viajado = calc.cum[i - 1] + seg.t * (calc.cum[i] - calc.cum[i - 1]);
      }
    }
    return melhor;
  }

  /* ------------------------------ instruções ------------------------------ */

  function atualizarInstrucoes(viajado) {
    var idx = proximoPasso(viajado);
    if (idx < 0 || !estado.rota.passos[idx]) return;
    var p = estado.rota.passos[idx];
    var dist = p.cumInicio != null ? Math.max(0, p.cumInicio - viajado) : 0;
    estado.els.icone.innerHTML = iconeManobra(tipoIcone(p));
    estado.els.instrucao.textContent = p.instrucao;
    estado.els.instrucaoDist.textContent = dist > 15 ? "em " + fmtDist(dist) : "agora";
    if (idx !== estado.passoAtual) {
      estado.passoAtual = idx;
      estado.anunciado200 = false;
      estado.els.live.textContent = p.instrucao + (dist > 15 ? " em " + fmtDist(dist) : "");
      anunciar(p.instrucao);
    } else if (dist <= 200 && dist > 15 && !estado.anunciado200) {
      estado.anunciado200 = true;
      anunciar("Em " + (Math.round(dist / 10) * 10) + " metros, " + p.instrucao);
    }
  }

  // Anúncio por voz (speechSynthesis em pt-BR quando disponível).
  function anunciar(texto) {
    if (!estado.vozAtiva || !texto) return;
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(texto);
      u.lang = "pt-BR";
      u.rate = 1;
      u.pitch = 1;
      var vozes = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      var pt = (vozes || []).filter(function (v) { return /^pt/i.test(v.lang); })[0];
      if (pt) u.voice = pt;
      window.speechSynthesis.speak(u);
    } catch (e) { /* voz é opcional */ }
  }

  /* -------------------------------- GPS ----------------------------------- */

  function aoErroGPS(err) {
    var code = err && err.code;
    var msg = "Não foi possível obter sua posição.";
    if (code === 1) msg = "Permissão de localização negada. Ative a localização nas configurações do navegador para navegar ao vivo.";
    else if (code === 2) msg = "GPS indisponível no momento. Verifique se a localização está ligada.";
    else if (code === 3) msg = "Tempo esgotado ao buscar sua posição. Tentando de novo…";
    mostrarAviso(msg, "erro");
    // Em permissão negada não adianta continuar observando.
    if (code === 1 && estado.watchId != null && navigator.geolocation) {
      try { navigator.geolocation.clearWatch(estado.watchId); } catch (e) { /* ignora */ }
      estado.watchId = null;
    }
  }

  // getCurrentPosition em forma de Promise (resolve null em erro, com aviso).
  function obterPosicaoAtual() {
    return new Promise(function (resolve) {
      if (!navigator.geolocation) {
        mostrarAviso("GPS não disponível neste navegador.", "erro");
        resolve(null);
        return;
      }
      navigator.geolocation.getCurrentPosition(
        function (p) { resolve(normalizarPos(p)); },
        function (err) { aoErroGPS(err); resolve(null); },
        { enableHighAccuracy: true, maximumAge: 10000, timeout: 15000 }
      );
    });
  }

  function iniciarWatch() {
    if (!navigator.geolocation) {
      mostrarAviso("GPS não disponível neste navegador: a posição não será atualizada. A rota segue desenhada.", "erro");
      return;
    }
    try {
      estado.watchId = navigator.geolocation.watchPosition(
        function (p) { aoMover(normalizarPos(p)); },
        function (err) { aoErroGPS(err); },
        { enableHighAccuracy: true, maximumAge: 2000, timeout: 15000 }
      );
    } catch (e) {
      mostrarAviso("Não foi possível iniciar o GPS: " + (e.message || e), "erro");
    }
  }

  // Velocidade em km/h (coords.speed ou derivada das duas últimas leituras).
  function velocidadeKmh(pos, anterior) {
    if (pos.speed != null && isFinite(pos.speed) && pos.speed >= 0) return pos.speed * 3.6;
    if (anterior && anterior.ts && pos.ts > anterior.ts) {
      var d = haversine(anterior, pos);
      var dt = (pos.ts - anterior.ts) / 1000;
      if (dt > 0 && dt < 30 && d >= 2) return (d / dt) * 3.6;
    }
    return null;
  }

  // Heading: usa coords.heading; sem ele, calcula o rumo entre leituras.
  function calcularHeading(pos, anterior) {
    if (pos.heading != null && isFinite(pos.heading)) return pos.heading;
    if (anterior && anterior.ts && pos.ts > anterior.ts) {
      var d = haversine(anterior, pos);
      if (d > 3) return bearing(anterior, pos);
    }
    return estado.heading || 0;
  }

  // Chamada a cada posição do watchPosition.
  function aoMover(pos) {
    if (!estado.ativo) return;
    try {
      var anterior = estado.ultimaGeo;
      var heading = calcularHeading(pos, anterior);
      estado.heading = heading;
      estado.posicao = pos;

      desenharPosicao(pos, heading);
      if (estado.seguindo) centralizar(pos, true);

      if (estado.calc && estado.rota) {
        var proj = projetarNaRota(pos);
        var total = estado.calc.total || 0;
        var viajado = Math.max(0, Math.min(proj.viajado || 0, total));
        var restante = Math.max(0, total - viajado);
        var fracao = total > 0 ? restante / total : 0;
        var durRestante = (estado.rota.duracaoSeg || 0) * fracao;

        estado.els.restante.textContent = fmtDist(restante);
        estado.els.eta.textContent = fmtHora(Date.now() + durRestante * 1000);
        var kmh = velocidadeKmh(pos, anterior);
        estado.els.velocidade.textContent = kmh == null ? "—" : String(Math.round(kmh));

        // Fora da rota: tolera a imprecisão do GPS, com piso de ~100 m.
        var limite = Math.max(100, pos.accuracy || 0);
        var foraAgora = proj.desvio > limite;
        if (foraAgora && !estado.fora) { estado.fora = true; mostrarForaDaRota(); }
        else if (!foraAgora && estado.fora) { estado.fora = false; esconderForaDaRota(); }

        if (restante <= 20) { chegou(); return; }

        if (estado.passoAtivo) {
          atualizarInstrucoes(viajado);
        } else {
          estado.els.icone.innerHTML = iconeManobra("frente");
          estado.els.instrucao.textContent = "Navegação ativa";
          estado.els.instrucaoDist.textContent = "";
        }
      }
      estado.ultimaGeo = { lat: pos.lat, lon: pos.lon, ts: pos.ts || Date.now() };
    } catch (e) {
      // Nunca deixa um erro de renderização quebrar o app.
      if (window.console && console.warn) console.warn("NavegacaoGPS: falha ao processar a posição", e);
    }
  }

  // Chegada ao destino: encerra o watch e mostra o estado final no painel.
  function chegou() {
    if (estado.chegou) return;
    estado.chegou = true;
    estado.ativo = false;
    if (estado.watchId != null && navigator.geolocation) {
      try { navigator.geolocation.clearWatch(estado.watchId); } catch (e) { /* ignora */ }
    }
    estado.watchId = null;
    estado.els.icone.innerHTML = iconeManobra("chegada");
    estado.els.instrucao.textContent = "Você chegou ao destino";
    estado.els.instrucaoDist.textContent = "";
    estado.els.restante.textContent = "0 m";
    estado.els.eta.textContent = fmtHora(Date.now());
    estado.els.live.textContent = "Você chegou ao destino.";
    anunciar("Você chegou ao destino.");
    mostrarAviso("Chegada ao destino. Toque em ✕ para encerrar.", "info");
    esconderForaDaRota();
  }

  /* ---------------------------- ações públicas ---------------------------- */

  function limparRota() {
    if (estado.watchId != null && navigator.geolocation) {
      try { navigator.geolocation.clearWatch(estado.watchId); } catch (e) { /* ignora */ }
    }
    estado.watchId = null;
    if (estado.camadas) { try { estado.camadas.clearLayers(); } catch (e) { /* ignora */ } }
    estado.marcadorPos = null;
    estado.circuloPrecisao = null;
    estado.ativo = false;
    estado.chegou = false;
    estado.posicao = null;
    estado.ultimaGeo = null;
    estado.heading = 0;
    estado.calc = null;
    estado.fora = false;
    estado.recalculou = false;
    estado.passoAtual = -1;
    estado.anunciado200 = false;
    esconderAviso();
    esconderForaDaRota();
  }

  function parar() {
    tokenRota++;
    if (estado.watchId != null && navigator.geolocation) {
      try { navigator.geolocation.clearWatch(estado.watchId); } catch (e) { /* ignora */ }
    }
    estado.watchId = null;
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (e) { /* ignora */ }
    }
    if (estado.camadas && estado.mapa) {
      try { estado.mapa.removeLayer(estado.camadas); } catch (e) { /* ignora */ }
    }
    estado.camadas = null;
    if (estado.painel && estado.painel.parentNode) estado.painel.parentNode.removeChild(estado.painel);
    estado.painel = null;
    estado.els = {};
    estado.ativo = false;
    estado.chegou = false;
    estado.posicao = null;
    estado.ultimaGeo = null;
    estado.heading = 0;
    estado.calc = null;
    estado.fora = false;
    estado.recalculou = false;
    estado.passoAtual = -1;
    estado.anunciado200 = false;
    estado.destino = null;
    estado.origem = null;
    // estado.rota é mantido de propósito para consulta em ultimaRota.
  }

  function estaAtivo() {
    return estado.ativo;
  }

  function alternarSeguir() {
    estado.seguindo = !estado.seguindo;
    atualizarBotaoSeguir();
    if (estado.seguindo && estado.posicao) centralizar(estado.posicao, true);
  }

  function seguir() {
    if (!estado.posicao) {
      mostrarAviso("Ainda sem posição do GPS para recentralizar.", "info");
      return false;
    }
    estado.seguindo = true;
    atualizarBotaoSeguir();
    centralizar(estado.posicao, true);
    return true;
  }

  function alternarVoz() {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      mostrarAviso("Aviso por voz não é suportado neste navegador.", "info");
      return false;
    }
    estado.vozAtiva = !estado.vozAtiva;
    atualizarBotaoVoz();
    if (estado.vozAtiva) {
      var p = estado.rota && estado.rota.passos[estado.passoAtual];
      anunciar(p ? p.instrucao : "Aviso por voz ativado.");
    } else {
      try { window.speechSynthesis.cancel(); } catch (e) { /* ignora */ }
    }
    return estado.vozAtiva;
  }

  // Recalcula manualmente uma única vez, partindo da posição atual.
  function recalcular() {
    if (!estado.destino || !estado.posicao) return;
    var pos = estado.posicao;
    iniciarRota(estado.destino, {
      origem: { lat: pos.lat, lon: pos.lon },
      passo: estado.passoAtivo,
      _recalculado: true // interno: evita oferecer recálculo em loop
    });
  }

  // Ao arrastar o mapa, o modo seguir é desligado (comportamento estilo Waze).
  function aoArrastarMapa() {
    if (!estado.ativo || !estado.seguindo) return;
    estado.seguindo = false;
    atualizarBotaoSeguir();
  }

  /* ----------------------------- API pública ------------------------------ */

  // instalar(mapa, L): prepara camadas, painel (oculto) e CSS.
  function instalar(mapa, L) {
    if (!mapa || !L) {
      throw new Error("NavegacaoGPS.instalar(mapa, L): instância do mapa e namespace Leaflet são obrigatórios.");
    }
    if (estado.instalado && estado.mapa === mapa) return API;
    if (estado.instalado && estado.mapa && estado.mapa !== mapa) {
      // Reinstalação em outro mapa: solta a referência antiga (sem mexer no mapa antigo).
      estado.camadas = null;
      estado.painel = null;
      estado.els = {};
    }
    estado.mapa = mapa;
    estado.L = L;
    estado.instalado = true;
    garantirCss();
    garantirCamadas();
    garantirPainel();
    estado.painel.hidden = true;
    mapa.on("dragstart", aoArrastarMapa);
    atualizarBotaoSeguir();
    atualizarBotaoVoz();
    return API;
  }

  // iniciarRota(destino, opcoes): busca no OSRM, desenha e liga o GPS ao vivo.
  async function iniciarRota(destino, opcoes) {
    opcoes = opcoes || {};
    if (!estado.instalado) {
      throw new Error("NavegacaoGPS.instalar(mapa, L) deve ser chamado antes de iniciarRota().");
    }
    var meuToken = ++tokenRota;
    garantirCss();
    garantirCamadas();
    garantirPainel();
    estado.painel.hidden = false;

    var dest = normalizarLocal(destino);
    if (!dest) {
      mostrarAviso("Destino inválido: informe { lat, lon, nome } com coordenadas numéricas.", "erro");
      return false;
    }

    limparRota();
    if (meuToken !== tokenRota) return false;
    estado.destino = dest;
    estado.passoAtivo = opcoes.passo !== false;
    estado.recalculou = !!opcoes._recalculado;

    // Origem: a informada ou a posição atual do GPS.
    var origem = normalizarLocal(opcoes.origem);
    if (!origem) {
      atualizarInstrucao("Obtendo sua localização…", "");
      estado.els.icone.innerHTML = iconeManobra("partida");
      var posAtual = await obterPosicaoAtual();
      if (meuToken !== tokenRota) return false;
      if (!posAtual) return false; // aviso já exibido em aoErroGPS
      origem = { lat: posAtual.lat, lon: posAtual.lon, nome: "" };
    }
    estado.origem = origem;

    mostrarAviso("Buscando a rota…", "info");
    var dados = null;
    var falha = "";
    try {
      var url = "https://router.project-osrm.org/route/v1/driving/" +
        origem.lon + "," + origem.lat + ";" + dest.lon + "," + dest.lat +
        "?overview=full&geometries=geojson&steps=true&alternatives=false";
      var resp = await fetch(url);
      if (!resp.ok) throw new Error("O servidor de rotas respondeu " + resp.status + ".");
      var json = await resp.json();
      var r = json && json.routes && json.routes[0];
      if (!r || !r.geometry) throw new Error("Rota não encontrada para esse destino.");
      dados = r;
    } catch (e) {
      // TypeError costuma ser falta de rede; outros erros, OSRM indisponível.
      falha = (e && e.name === "TypeError") ? "sem-rede" : "falha-rota";
    }
    if (meuToken !== tokenRota) return false;

    if (dados) {
      var passos = normalizarPassos(dados.legs && dados.legs[0] ? dados.legs[0].steps : []);
      estado.rota = {
        geojson: dados.geometry,
        passos: passos,
        distanciaKm: (dados.distance || 0) / 1000,
        duracaoSeg: dados.duration || 0,
        estimada: false
      };
      esconderAviso();
    } else {
      estado.rota = rotaEstimada(origem, dest);
      mostrarAviso(
        falha === "sem-rede"
          ? "Sem internet: a navegação detalhada exige conexão. Mostrando uma linha reta estimada até o destino."
          : "Não foi possível obter a rota do servidor (OSRM). Mostrando uma linha reta estimada.",
        falha === "sem-rede" ? "erro" : "info"
      );
    }

    prepararCalculos();
    desenharRota();

    estado.ativo = true;
    estado.seguindo = true;
    atualizarBotaoSeguir();
    atualizarBotaoVoz();
    estado.els.restante.textContent = fmtDist(estado.calc.total);
    estado.els.eta.textContent = fmtHora(Date.now() + (estado.rota.duracaoSeg || 0) * 1000);
    estado.els.velocidade.textContent = "—";
    iniciarWatch();
    if (estado.passoAtivo) {
      atualizarInstrucoes(0);
    } else {
      estado.els.icone.innerHTML = iconeManobra("frente");
      estado.els.instrucao.textContent = "Navegação ativa";
      estado.els.instrucaoDist.textContent = "";
    }
    return true;
  }

  /* -------------------------------- export -------------------------------- */

  var API = {
    instalar: instalar,
    iniciarRota: iniciarRota,
    parar: parar,
    estaAtivo: estaAtivo,
    seguir: seguir,
    alternarVoz: alternarVoz
  };
  // ultimaRota sempre reflete a última rota preparada (ou null).
  Object.defineProperty(API, "ultimaRota", {
    get: function () { return estado.rota || null; },
    enumerable: true
  });

  window.NavegacaoGPS = API;
})();
