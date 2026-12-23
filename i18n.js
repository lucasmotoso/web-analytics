(function () {
  "use strict";

  var CHAVE_IDIOMA = "lang_pref";
  var IDIOMAS = ["pt", "en"];
  var ENDPOINT_PT = "https://a697537a.sibforms.com/serve/MUIFACB6LOXJU8LDfbCNYM-JY98rHAP7QXNC7bR8n0LHeRgORr8Ss70qVPiDNrEGqEq3qJMuS-eXjd-K5UOdi4weXY_9mbvIFfUfUSlsBfE25YjdE0_t6wN6Y6JRzRBx52S0JArTCqr6ItlWkuPPOCKfiwsoedDR4yOWXlTn-ko_jHlqXT-fj2aqbGR6ZZ-i7jGx9uwS-f_p6SabyA==";
  var ENDPOINT_EN = "https://a697537a.sibforms.com/serve/MUIFAMXPHdjUOcAwEZpzuROaBplAoa24gKMrSHgogeVFYX5XJu2sSGNlSLWyxAZp7xs9pIr2S1GJhFAmnS9QtETTaq6x6_mnnIt7nTBrzpAQ1tld_kdDn37Wd5q-NzX3SacsIJGq0uhTyayqh9CLAMsUjiEnvSHofjo9MaM6Jkylmws3FYR3B71WxD7vcqTCyZ-tNzeAe3YNGSbdyA==";

  var DICIONARIO = {
    pt: {
      comum: {
        slogan: "Dado auditado. Decisão segura.",
        assinatura: "Analytics sem achismo.",
        copyright: "© 2026 Lucas Motoso. Todos os direitos reservados.",
        transparencia: "Conteúdo autoral de Lucas Motoso. Parte da produção conta com apoio de inteligência artificial, sempre com revisão e responsabilidade final do autor.",
        temaClaro: "Ativar tema claro",
        temaEscuro: "Ativar tema escuro",
        pdfArquivo: "checklist-auditoria-tracking.pdf"
      },
      index: {
        metaDescricao: "Checklist de Auditoria de Tracking de Lucas Motoso. 34 checagens em 6 camadas para auditar a coleta antes de confiar no relatório.",
        tituloPagina: "Checklist de Auditoria de Tracking | Lucas Motoso",
        selo: "Material gratuito",
        titulo: "Checklist de Auditoria de Tracking",
        promessaHtml: "Antes de confiar no relatório, <span class=\"chave\">audite</span> a coleta.",
        sub: "34 checagens de método, organizadas por camada, para encontrar os erros silenciosos que distorcem os números antes da decisão. Preencha e receba o checklist no seu e-mail.",
        rotuloChecagens: "checagens",
        rotuloCamadas: "camadas",
        rotuloGratuito: "gratuito",
        confere1: "DataLayer e coleta: fila, nomes de eventos e schema de e-commerce",
        confere2: "Google Tag Manager: contêiner, tags pausadas, acionadores e variáveis",
        confere3: "GA4: funil na ordem certa, identidade de relatórios e cross-domain",
        confere4: "Conversões e mídia paga: fonte única, transaction_id e hash sem duplicar",
        confere5: "Consentimento e privacidade: padrão definido, atualização e dado pessoal fora dos parâmetros",
        confere6: "Dados e BigQuery: exportação íntegra, fuso consistente e conferência com o relatório",
        sucesso: "Inscrição registrada. O próximo passo está no seu e-mail: confirme a inscrição e o checklist chega em seguida. Se você acabou de confirmar pelo e-mail, ele já está a caminho da sua caixa de entrada.",
        sucessoPdf: "Baixar o checklist agora (PDF)",
        rotuloNome: "Seu nome",
        placeholderNome: "Como posso te chamar?",
        rotuloIsca: "Site da empresa",
        rotuloEmail: "Seu melhor e-mail",
        placeholderEmail: "voce@empresa.com",
        botaoEnviar: "Quero receber o checklist",
        notaPrivacidade: "Sem spam. Só conteúdo de Web Analytics e o aviso de abertura da formação. Você pode sair da lista quando quiser.",
        linkCookies: "Configurar cookies",
        navPrivacidade: "Privacidade",
        navContato: "Contato",
        navAria: "Links institucionais",
        consentAria: "Consentimento de cookies",
        consentTitulo: "Sua privacidade, sua escolha",
        consentTexto: "Usamos cookies necessários para a página funcionar. Analytics e marketing só entram com a sua permissão, e você pode mudar de ideia quando quiser.",
        consentAceitar: "Aceitar",
        consentRejeitar: "Rejeitar",
        consentConfigurar: "Configurar",
        painelTitulo: "Configurar cookies",
        catNecNome: "Necessários",
        catNecDesc: "Sempre ativos. Mantêm a página e o formulário funcionando.",
        catAnaNome: "Analytics",
        catAnaDesc: "Mede visitas e uso da página para melhorar o conteúdo.",
        catMktNome: "Marketing",
        catMktDesc: "Permite medir campanhas e divulgar novos materiais.",
        consentSalvar: "Salvar escolhas",
        consentVoltar: "Voltar",
        erroNome: "Informe seu nome.",
        erroEmail: "Informe um e-mail válido."
      },
      privacidade: {
        metaDescricao: "Política de privacidade da página do Checklist de Auditoria de Tracking de Lucas Motoso.",
        tituloPagina: "Privacidade | Lucas Motoso",
        privSelo: "Privacidade",
        privTitulo: "Política de Privacidade",
        privAtualizado: "Última atualização: 22 de dezembro de 2026.",
        privQuemTitulo: "Quem coleta",
        privQuemHtml: "Esta página e o Checklist de Auditoria de Tracking são de Lucas Motoso, autor do conteúdo. Dúvidas sobre os seus dados: <a href=\"mailto:lucasmotoso@gmail.com\">lucasmotoso@gmail.com</a>.",
        privOqueTitulo: "O que é coletado e para quê",
        privOque: "Quando você preenche o formulário, são coletados o seu nome e o seu e-mail, somente para enviar o checklist solicitado e, depois, avisos sobre conteúdo de Web Analytics e a abertura da formação. Não há venda nem compartilhamento dos seus dados com terceiros para fins de marketing.",
        privProcessaTitulo: "Quem processa",
        privProcessa: "Os envios de e-mail e a lista de inscritos são processados pela Brevo (Sendinblue), plataforma de e-mail contratada para essa finalidade, que armazena nome e e-mail enquanto você estiver na lista.",
        privDireitosTitulo: "Os seus direitos",
        privDireitos: "Você pode sair da lista a qualquer momento pelo link de descadastro presente em todos os e-mails, e pode pedir acesso, correção ou exclusão definitiva dos seus dados pelo e-mail de contato acima. Os pedidos são atendidos sem custo, nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018).",
        privCookiesTitulo: "Cookies",
        privCookies: "Esta página usa cookies necessários ao funcionamento. Cookies de analytics e de marketing só são ativados com a sua permissão, que pode ser dada, recusada ou revista no banner de consentimento e no link \"Configurar cookies\" da página principal.",
        privVoltar: "Voltar para a página do checklist"
      }
    },
    en: {
      comum: {
        slogan: "Audited data. Safe decisions.",
        assinatura: "Analytics without guesswork.",
        copyright: "© 2026 Lucas Motoso. All rights reserved.",
        transparencia: "Original content by Lucas Motoso. Part of the production uses artificial intelligence support, always under the author's review and final responsibility.",
        temaClaro: "Switch to light theme",
        temaEscuro: "Switch to dark theme",
        pdfArquivo: "tracking-audit-checklist.pdf"
      },
      index: {
        metaDescricao: "Lucas Motoso's Tracking Audit Checklist. 34 checks in 6 layers to audit data collection before trusting the report.",
        tituloPagina: "Tracking Audit Checklist | Lucas Motoso",
        selo: "Free material",
        titulo: "Tracking Audit Checklist",
        promessaHtml: "Before trusting the report, <span class=\"chave\">audit</span> the collection.",
        sub: "34 method checks, organized by layer, to find the silent errors that distort the numbers before the decision. Fill in the form and receive the checklist in your email.",
        rotuloChecagens: "checks",
        rotuloCamadas: "layers",
        rotuloGratuito: "free",
        confere1: "DataLayer and collection: queue, event names and e-commerce schema",
        confere2: "Google Tag Manager: container, paused tags, triggers and variables",
        confere3: "GA4: funnel in the right order, reporting identity and cross-domain",
        confere4: "Conversions and paid media: single source, transaction_id and hash without duplication",
        confere5: "Consent and privacy: defined default, update flow and personal data out of the parameters",
        confere6: "Data and BigQuery: intact export, consistent time zone and reconciliation with the report",
        sucesso: "Signup recorded. The next step is in your email: confirm your signup and the checklist arrives right after. If you have just confirmed by email, it is already on its way to your inbox.",
        sucessoPdf: "Download the checklist now (PDF)",
        rotuloNome: "Your name",
        placeholderNome: "How should I call you?",
        rotuloIsca: "Company website",
        rotuloEmail: "Your best email",
        placeholderEmail: "you@company.com",
        botaoEnviar: "Send me the checklist",
        notaPrivacidade: "No spam. Only Web Analytics content and the announcement of the training launch. You can leave the list at any time.",
        linkCookies: "Cookie settings",
        navPrivacidade: "Privacy",
        navContato: "Contact",
        navAria: "Institutional links",
        consentAria: "Cookie consent",
        consentTitulo: "Your privacy, your choice",
        consentTexto: "We use cookies that are necessary for the page to work. Analytics and marketing only run with your permission, and you can change your mind at any time.",
        consentAceitar: "Accept",
        consentRejeitar: "Reject",
        consentConfigurar: "Configure",
        painelTitulo: "Cookie settings",
        catNecNome: "Necessary",
        catNecDesc: "Always on. They keep the page and the form working.",
        catAnaNome: "Analytics",
        catAnaDesc: "Measures visits and page usage to improve the content.",
        catMktNome: "Marketing",
        catMktDesc: "Allows campaign measurement and the promotion of new materials.",
        consentSalvar: "Save choices",
        consentVoltar: "Back",
        erroNome: "Enter your name.",
        erroEmail: "Enter a valid email."
      },
      privacidade: {
        metaDescricao: "Privacy policy for Lucas Motoso's Tracking Audit Checklist page.",
        tituloPagina: "Privacy | Lucas Motoso",
        privSelo: "Privacy",
        privTitulo: "Privacy Policy",
        privAtualizado: "Last updated: December 22, 2026.",
        privQuemTitulo: "Who collects",
        privQuemHtml: "This page and the Tracking Audit Checklist belong to Lucas Motoso, the author of the content. Questions about your data: <a href=\"mailto:lucasmotoso@gmail.com\">lucasmotoso@gmail.com</a>.",
        privOqueTitulo: "What is collected and why",
        privOque: "When you fill in the form, your name and email are collected only to send the requested checklist and, afterwards, notices about Web Analytics content and the launch of the training. Your data is not sold or shared with third parties for marketing purposes.",
        privProcessaTitulo: "Who processes it",
        privProcessa: "Email sending and the subscriber list are processed by Brevo (Sendinblue), the email platform contracted for this purpose, which stores your name and email while you remain on the list.",
        privDireitosTitulo: "Your rights",
        privDireitos: "You can leave the list at any time through the unsubscribe link present in every email, and you can request access, correction or permanent deletion of your data through the contact email above. Requests are handled free of charge, under the Brazilian General Data Protection Law (Law No. 13,709/2018).",
        privCookiesTitulo: "Cookies",
        privCookies: "This page uses cookies that are necessary for it to work. Analytics and marketing cookies are only activated with your permission, which can be given, refused or reviewed in the consent banner and in the \"Cookie settings\" link on the main page.",
        privVoltar: "Back to the checklist page"
      }
    }
  };

  function paginaAtual() {
    return document.getElementById("form-captura") ? "index" : "privacidade";
  }

  function idiomaDaUrl() {
    var valor = new URLSearchParams(window.location.search).get("lang");
    return IDIOMAS.indexOf(valor) >= 0 ? valor : null;
  }

  function idiomaSalvo() {
    try {
      var valor = window.localStorage.getItem(CHAVE_IDIOMA);
      return IDIOMAS.indexOf(valor) >= 0 ? valor : null;
    } catch (erroLeitura) {
      return null;
    }
  }

  function idiomaDoNavegador() {
    var lingua = (window.navigator.language || "").toLowerCase();
    return lingua.indexOf("en") === 0 ? "en" : "pt";
  }

  function salvarIdioma(idioma) {
    try {
      window.localStorage.setItem(CHAVE_IDIOMA, idioma);
    } catch (erroGravacao) {
      return;
    }
  }

  function atualizarUrl(idioma) {
    var parametros = new URLSearchParams(window.location.search);
    parametros.set("lang", idioma);
    var novaUrl = window.location.pathname + "?" + parametros.toString() + window.location.hash;
    window.history.replaceState(null, "", novaUrl);
  }

  var idiomaAtual = idiomaDaUrl() || idiomaSalvo() || idiomaDoNavegador();

  function texto(chave) {
    var pacotes = DICIONARIO[idiomaAtual];
    if (!pacotes) {
      return null;
    }
    if (Object.prototype.hasOwnProperty.call(pacotes.comum, chave)) {
      return pacotes.comum[chave];
    }
    var pagina = pacotes[paginaAtual()];
    if (pagina && Object.prototype.hasOwnProperty.call(pagina, chave)) {
      return pagina[chave];
    }
    return null;
  }

  function aplicar(idioma, persistir) {
    idiomaAtual = idioma;
    var pacotes = DICIONARIO[idioma];
    document.documentElement.lang = idioma === "en" ? "en" : "pt-BR";

    document.querySelectorAll("[data-i18n]").forEach(function (elemento) {
      var valor = texto(elemento.getAttribute("data-i18n"));
      if (valor !== null) {
        elemento.textContent = valor;
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (elemento) {
      var valor = texto(elemento.getAttribute("data-i18n-html"));
      if (valor !== null) {
        elemento.innerHTML = valor;
      }
    });

    document.querySelectorAll("[data-i18n-content]").forEach(function (elemento) {
      var valor = texto(elemento.getAttribute("data-i18n-content"));
      if (valor !== null) {
        elemento.setAttribute("content", valor);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (elemento) {
      var valor = texto(elemento.getAttribute("data-i18n-placeholder"));
      if (valor !== null) {
        elemento.setAttribute("placeholder", valor);
      }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (elemento) {
      var valor = texto(elemento.getAttribute("data-i18n-aria-label"));
      if (valor !== null) {
        elemento.setAttribute("aria-label", valor);
      }
    });

    var linkPdf = document.getElementById("link-pdf");
    if (linkPdf) {
      linkPdf.setAttribute("href", pacotes.comum.pdfArquivo);
    }

    var campoLocale = document.getElementById("campo-locale");
    if (campoLocale) {
      campoLocale.value = idioma;
    }

    var campoIdioma = document.getElementById("campo-idioma");
    if (campoIdioma) {
      campoIdioma.value = idioma;
    }

    var formulario = document.getElementById("form-captura");
    if (formulario) {
      formulario.setAttribute("action", idioma === "en" ? ENDPOINT_EN : ENDPOINT_PT);
    }

    document.querySelectorAll("[data-link-idioma]").forEach(function (elemento) {
      var base = elemento.getAttribute("data-link-idioma");
      elemento.setAttribute("href", base + "?lang=" + idioma);
    });

    document.querySelectorAll("[data-idioma]").forEach(function (botao) {
      var ativo = botao.getAttribute("data-idioma") === idioma;
      botao.classList.toggle("ativo", ativo);
      botao.setAttribute("aria-pressed", ativo ? "true" : "false");
    });

    if (persistir) {
      salvarIdioma(idioma);
      atualizarUrl(idioma);
    }

    document.dispatchEvent(new CustomEvent("idioma-alterado", { detail: { idioma: idioma } }));
  }

  function iniciar() {
    document.querySelectorAll("[data-idioma]").forEach(function (botao) {
      botao.addEventListener("click", function () {
        var escolhido = botao.getAttribute("data-idioma");
        if (IDIOMAS.indexOf(escolhido) >= 0 && escolhido !== idiomaAtual) {
          aplicar(escolhido, true);
        }
      });
    });
    aplicar(idiomaAtual, false);
  }

  window.I18N = {
    t: texto,
    idioma: function () {
      return idiomaAtual;
    },
    aplicar: aplicar
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
