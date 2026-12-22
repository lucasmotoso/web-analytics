(function () {
  "use strict";

  var NOME_COOKIE = "consent_state";
  var DIAS_VALIDADE = 180;

  var estadoPadrao = {
    necessary: true,
    analytics: false,
    marketing: false,
    decided: false
  };

  function lerCookie(nome) {
    var partes = document.cookie ? document.cookie.split(";") : [];
    for (var i = 0; i < partes.length; i++) {
      var parte = partes[i].trim();
      if (parte.indexOf(nome + "=") === 0) {
        return decodeURIComponent(parte.substring(nome.length + 1));
      }
    }
    return null;
  }

  function estadoSalvo() {
    var bruto = lerCookie(NOME_COOKIE);
    if (!bruto) {
      return null;
    }
    try {
      var lido = JSON.parse(bruto);
      return {
        necessary: true,
        analytics: lido.analytics === true,
        marketing: lido.marketing === true,
        decided: lido.decided === true
      };
    } catch (e) {
      return null;
    }
  }

  var estado = estadoSalvo() || {
    necessary: true,
    analytics: estadoPadrao.analytics,
    marketing: estadoPadrao.marketing,
    decided: false
  };

  function salvarEstado() {
    var valor = encodeURIComponent(JSON.stringify(estado));
    var expira = new Date(Date.now() + DIAS_VALIDADE * 24 * 60 * 60 * 1000).toUTCString();
    var cookie = NOME_COOKIE + "=" + valor + "; expires=" + expira + "; path=/; SameSite=Lax";
    if (window.location.protocol === "https:") {
      cookie += "; Secure";
    }
    document.cookie = cookie;
  }

  function anunciar() {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "consent_update",
      consent: {
        necessary: true,
        analytics: estado.analytics,
        marketing: estado.marketing,
        decided: estado.decided
      }
    });
  }

  window.consentState = function () {
    return {
      necessary: true,
      analytics: estado.analytics,
      marketing: estado.marketing,
      decided: estado.decided
    };
  };

  var caixa = document.getElementById("consentimento");
  var visao = document.getElementById("consentimento-visao");
  var painel = document.getElementById("consentimento-painel");
  var checkAnalytics = document.getElementById("cat-analytics");
  var checkMarketing = document.getElementById("cat-marketing");

  function mostrar(inicial) {
    caixa.hidden = false;
    visao.hidden = inicial === "painel";
    painel.hidden = inicial !== "painel";
    checkAnalytics.checked = estado.analytics;
    checkMarketing.checked = estado.marketing;
  }

  function esconder() {
    caixa.hidden = true;
  }

  function decidir(analytics, marketing) {
    estado.analytics = analytics;
    estado.marketing = marketing;
    estado.decided = true;
    salvarEstado();
    anunciar();
    esconder();
  }

  document.getElementById("consent-aceitar").addEventListener("click", function () {
    decidir(true, true);
  });

  document.getElementById("consent-rejeitar").addEventListener("click", function () {
    decidir(false, false);
  });

  document.getElementById("consent-configurar").addEventListener("click", function () {
    mostrar("painel");
  });

  document.getElementById("consent-voltar").addEventListener("click", function () {
    mostrar("visao");
  });

  painel.addEventListener("submit", function (evento) {
    evento.preventDefault();
    decidir(checkAnalytics.checked, checkMarketing.checked);
  });

  document.getElementById("abrir-cookies").addEventListener("click", function () {
    mostrar("painel");
  });

  if (!estado.decided) {
    mostrar("visao");
  }

  anunciar();
})();
