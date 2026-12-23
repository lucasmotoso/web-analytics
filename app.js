(function () {
  "use strict";

  var RESERVA = {
    temaClaro: "Ativar tema claro",
    temaEscuro: "Ativar tema escuro",
    erroNome: "Informe seu nome.",
    erroEmail: "Informe um e-mail válido."
  };

  function t(chave) {
    if (window.I18N && typeof window.I18N.t === "function") {
      var valor = window.I18N.t(chave);
      if (valor) {
        return valor;
      }
    }
    return RESERVA[chave] || chave;
  }

  var CHAVE_TEMA = "theme_pref";
  var raiz = document.documentElement;
  var botaoTema = document.getElementById("alternar-tema");
  var consultaSistema = window.matchMedia("(prefers-color-scheme: light)");

  function temaDoSistema() {
    return consultaSistema.matches ? "claro" : "escuro";
  }

  function temaSalvo() {
    try {
      var valor = window.localStorage.getItem(CHAVE_TEMA);
      if (valor === "claro" || valor === "escuro") {
        return valor;
      }
    } catch (erroLeitura) {
      return null;
    }
    return null;
  }

  function salvarTema(tema) {
    try {
      window.localStorage.setItem(CHAVE_TEMA, tema);
    } catch (erroGravacao) {
      return;
    }
  }

  function aplicarTema(tema) {
    raiz.setAttribute("data-theme", tema);
    botaoTema.setAttribute("aria-label", tema === "claro" ? t("temaEscuro") : t("temaClaro"));
    botaoTema.setAttribute("aria-pressed", tema === "claro" ? "true" : "false");
  }

  var temaAtual = temaSalvo() || temaDoSistema();
  aplicarTema(temaAtual);

  botaoTema.addEventListener("click", function () {
    temaAtual = temaAtual === "claro" ? "escuro" : "claro";
    aplicarTema(temaAtual);
    salvarTema(temaAtual);
  });

  if (typeof consultaSistema.addEventListener === "function") {
    consultaSistema.addEventListener("change", function () {
      if (temaSalvo() === null) {
        temaAtual = temaDoSistema();
        aplicarTema(temaAtual);
      }
    });
  }

  document.addEventListener("idioma-alterado", function () {
    aplicarTema(temaAtual);
  });

  var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function animarContador(elemento) {
    var alvo = parseInt(elemento.getAttribute("data-contador"), 10);
    if (isNaN(alvo)) {
      return;
    }
    if (reduzMovimento) {
      elemento.textContent = String(alvo);
      return;
    }
    var duracao = 1100;
    var inicio = null;
    function passo(agora) {
      if (inicio === null) {
        inicio = agora;
      }
      var progresso = Math.min((agora - inicio) / duracao, 1);
      var suave = 1 - Math.pow(1 - progresso, 3);
      elemento.textContent = String(Math.round(alvo * suave));
      if (progresso < 1) {
        window.requestAnimationFrame(passo);
      }
    }
    window.requestAnimationFrame(passo);
  }

  var revelados = document.querySelectorAll(".revelar");
  var contadores = document.querySelectorAll("[data-contador]");

  if ("IntersectionObserver" in window && !reduzMovimento) {
    var observadorRevelar = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observadorRevelar.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12 });
    revelados.forEach(function (elemento) {
      observadorRevelar.observe(elemento);
    });

    var observadorContador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          animarContador(entrada.target);
          observadorContador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.4 });
    contadores.forEach(function (elemento) {
      observadorContador.observe(elemento);
    });
  } else {
    revelados.forEach(function (elemento) {
      elemento.classList.add("visivel");
    });
    contadores.forEach(function (elemento) {
      elemento.textContent = elemento.getAttribute("data-contador");
    });
  }

  var parametros = new URLSearchParams(window.location.search);
  if (parametros.get("inscrito") === "1") {
    var avisoSucesso = document.getElementById("sucesso");
    if (avisoSucesso) {
      avisoSucesso.hidden = false;
      avisoSucesso.scrollIntoView({ block: "center" });
    }
  }

  var form = document.getElementById("form-captura");
  var campoNome = document.getElementById("nome");
  var campoEmail = document.getElementById("email");
  var campoIsca = document.getElementById("empresa_site");
  var campoIscaBrevo = document.getElementById("email_address_check");
  var erroNome = document.getElementById("erro-nome");
  var erroEmail = document.getElementById("erro-email");
  var padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function mostrarErro(campo, elementoErro, mensagem) {
    elementoErro.textContent = mensagem;
    elementoErro.hidden = mensagem === "";
    if (mensagem === "") {
      campo.removeAttribute("aria-invalid");
    } else {
      campo.setAttribute("aria-invalid", "true");
    }
    return mensagem === "";
  }

  campoNome.addEventListener("input", function () {
    mostrarErro(campoNome, erroNome, "");
  });

  campoEmail.addEventListener("input", function () {
    mostrarErro(campoEmail, erroEmail, "");
  });

  form.addEventListener("submit", function (evento) {
    if (campoIsca.value.trim() !== "" || campoIscaBrevo.value.trim() !== "") {
      evento.preventDefault();
      return;
    }

    var nomeOk = mostrarErro(
      campoNome,
      erroNome,
      campoNome.value.trim() === "" ? t("erroNome") : ""
    );
    var emailOk = mostrarErro(
      campoEmail,
      erroEmail,
      padraoEmail.test(campoEmail.value.trim()) ? "" : t("erroEmail")
    );

    if (!nomeOk || !emailOk) {
      evento.preventDefault();
      (nomeOk ? campoEmail : campoNome).focus();
      return;
    }
  });
})();
