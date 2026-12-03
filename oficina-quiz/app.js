(function () {
  "use strict";

  const QUESTIONS = window.QUIZ_QUESTIONS || [];
  const TOTAL = QUESTIONS.length;
  const SEGUNDOS = 120;
  const LETRAS = ["A", "B", "C", "D"];

  const el = {
    intro: document.getElementById("screen-intro"),
    quiz: document.getElementById("screen-quiz"),
    result: document.getElementById("screen-result"),
    start: document.getElementById("start"),
    restart: document.getElementById("restart"),
    qIndex: document.getElementById("q-index"),
    qTotal: document.getElementById("q-total"),
    qText: document.getElementById("q-text"),
    options: document.getElementById("options"),
    timer: document.getElementById("timer"),
    timerNum: document.getElementById("timer-num"),
    timebar: document.getElementById("timebar-fill"),
    feedback: document.getElementById("feedback"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackText: document.getElementById("feedback-text"),
    confirm: document.getElementById("confirm"),
    next: document.getElementById("next"),
    resultScore: document.getElementById("result-score"),
    resultMsg: document.getElementById("result-msg"),
    review: document.getElementById("review"),
    retry: document.getElementById("retry-errors"),
    simulacao: document.getElementById("simulacao"),
    adClaim: document.getElementById("ad-claim"),
    adSkip: document.getElementById("ad-skip"),
    adReveal: document.getElementById("ad-reveal"),
    adRevealTitle: document.getElementById("ad-reveal-title"),
    adRevealText: document.getElementById("ad-reveal-text"),
    adSigns: document.getElementById("ad-signs"),
    adRevealFix: document.getElementById("ad-reveal-fix"),
    adClose: document.getElementById("ad-close"),
    adCount: document.getElementById("ad-count"),
    adDone: document.getElementById("ad-done")
  };

  let indice = 0;
  let acertos = 0;
  let selecionada = null;
  let travada = false;
  let prazo = 0;
  let intervalo = null;
  const erros = [];

  // Fila de questões da rodada atual: o quiz inteiro ou só as que foram erradas.
  let fila = QUESTIONS.map(function (_, i) { return i; });

  // A simulação de golpe aparece uma vez por visita, só no fim da rodada completa.
  let simulacaoUsada = false;
  let contagemSim = null;
  let agendaSim = null;

  const SINAIS = [
    "Pressa artificial: o cupom “expira em 2 minutos”.",
    "Prêmio que você não disputou: ninguém ganha desconto sem ter participado de algo.",
    "Oferta fora do site em que você estava, com botão e link próprios.",
    "O passo seguinte seria pedir seus dados: nome, e-mail, CPF ou cartão."
  ];

  function mostrar(tela) {
    [el.intro, el.quiz, el.result].forEach(function (s) {
      s.hidden = s !== tela;
    });
    window.scrollTo(0, 0);
  }

  function iniciar() {
    fila = QUESTIONS.map(function (_, i) { return i; });
    comecarRodada();
  }

  function refazerErros() {
    const lista = [];
    erros.forEach(function (erro) {
      if (lista.indexOf(erro.indice) === -1) lista.push(erro.indice);
    });
    if (!lista.length) return;
    fila = lista;
    comecarRodada();
  }

  function comecarRodada() {
    indice = 0;
    acertos = 0;
    erros.length = 0;
    pararContagem();
    travarRolagem(false);
    if (el.simulacao) el.simulacao.hidden = true;
    if (el.adReveal) el.adReveal.hidden = true;
    mostrar(el.quiz);
    renderizar();
  }

  function renderizar() {
    const q = QUESTIONS[fila[indice]];
    el.qIndex.textContent = String(indice + 1);
    el.qTotal.textContent = String(fila.length);
    el.qText.textContent = q.text;
    el.options.innerHTML = "";
    selecionada = null;
    travada = false;

    q.options.forEach(function (texto, i) {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "option";
      botao.setAttribute("aria-pressed", "false");
      botao.dataset.indice = String(i);
      botao.innerHTML = '<span class="letter" aria-hidden="true">' + LETRAS[i] + "</span><span>" + texto + "</span>";
      botao.addEventListener("click", function () {
        escolher(i);
      });
      el.options.appendChild(botao);
    });

    el.feedback.hidden = true;
    el.feedbackTitle.classList.remove("bad");
    el.confirm.hidden = false;
    el.confirm.disabled = true;
    el.next.hidden = true;
    el.next.textContent = indice === fila.length - 1 ? "Ver resultado" : "Próxima questão";

    iniciarTempo();
  }

  function escolher(i) {
    if (travada) return;
    selecionada = i;
    el.confirm.disabled = false;
    Array.from(el.options.children).forEach(function (b, j) {
      b.setAttribute("aria-pressed", j === i ? "true" : "false");
    });
  }

  function iniciarTempo() {
    pararTempo();
    prazo = Date.now() + SEGUNDOS * 1000;
    pintarTempo(SEGUNDOS * 1000);
    intervalo = window.setInterval(function () {
      const restante = Math.max(0, prazo - Date.now());
      pintarTempo(restante);
      if (restante <= 0) {
        pararTempo();
        responder(null);
      }
    }, 100);
  }

  function pararTempo() {
    if (intervalo !== null) {
      window.clearInterval(intervalo);
      intervalo = null;
    }
  }

  function pintarTempo(restante) {
    const fracao = Math.max(0, Math.min(1, restante / (SEGUNDOS * 1000)));
    const baixo = restante <= 15000;
    el.timebar.style.width = (fracao * 100).toFixed(1) + "%";
    el.timerNum.textContent = String(Math.ceil(restante / 1000));
    el.timebar.classList.toggle("low", baixo);
    el.timer.classList.toggle("low", baixo);
  }

  function registrarResposta(q, escolha) {
    if (location.protocol === "file:") return;
    try {
      fetch("/api/resposta", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ q: q, escolha: escolha }),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }

  function responder(escolha) {
    if (travada) return;
    travada = true;
    pararTempo();
    // Só a rodada completa alimenta as contagens do professor: refazer é treino, não nova resposta.
    if (fila.length === TOTAL) registrarResposta(fila[indice], escolha);

    const q = QUESTIONS[fila[indice]];
    const certa = q.answer;
    const botoes = Array.from(el.options.children);

    botoes.forEach(function (b, i) {
      b.setAttribute("aria-pressed", i === escolha ? "true" : "false");
      b.disabled = true;
      if (i === certa) b.classList.add("is-correct");
      if (escolha !== null && i === escolha && i !== certa) b.classList.add("is-wrong");
    });

    if (escolha === certa) {
      acertos += 1;
      el.feedbackTitle.textContent = "Resposta certa";
      el.feedbackTitle.classList.remove("bad");
      celebrar(botoes[certa]);
    } else {
      el.feedbackTitle.textContent = escolha === null
        ? "Tempo esgotado. A resposta certa é " + LETRAS[certa] + "."
        : "Não é essa. A resposta certa é " + LETRAS[certa] + ".";
      el.feedbackTitle.classList.add("bad");
      erros.push({ indice: fila[indice], escolha: escolha });
    }

    el.feedback.classList.toggle("good", escolha === certa);
    el.feedbackText.textContent = q.explain;
    el.feedback.hidden = false;
    el.confirm.hidden = true;
    el.next.hidden = false;
    el.next.focus();
  }

  // Comemora só quando a pessoa acertou: cartão pulsa e solta partículas.
  function celebrar(botao) {
    if (!botao) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    botao.classList.add("just-right");

    const antigo = el.options.querySelector(".burst");
    if (antigo) antigo.remove();

    const burst = document.createElement("span");
    burst.className = "burst";
    burst.setAttribute("aria-hidden", "true");

    const PARTES = 10;
    for (let i = 0; i < PARTES; i++) {
      const angulo = (Math.PI * 2 * i) / PARTES - Math.PI / 2;
      const distancia = 34 + (i % 3) * 11;
      const parte = document.createElement("i");
      parte.style.setProperty("--dx", Math.round(Math.cos(angulo) * distancia) + "px");
      parte.style.setProperty("--dy", Math.round(Math.sin(angulo) * distancia) + "px");
      parte.style.setProperty("--atraso", (i % 4) * 0.02 + "s");
      burst.appendChild(parte);
    }

    botao.appendChild(burst);
    window.setTimeout(function () {
      burst.remove();
    }, 1000);
  }

  function registrarSimulacao(acao) {
    if (location.protocol === "file:") return;
    try {
      fetch("/api/simulacao", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ acao: acao }),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }

  function travarRolagem(ligado) {
    document.body.classList.toggle("sem-rolagem", !!ligado);
  }

  function pararContagem() {
    if (contagemSim !== null) {
      window.clearInterval(contagemSim);
      contagemSim = null;
    }
    if (agendaSim !== null) {
      window.clearTimeout(agendaSim);
      agendaSim = null;
    }
  }

  function abrirSimulacao() {
    agendaSim = null;
    if (simulacaoUsada || !el.simulacao || el.result.hidden) return;

    let restante = 120;
    const pintar = function () {
      const min = Math.floor(restante / 60);
      const seg = restante % 60;
      el.adCount.textContent = (min < 10 ? "0" : "") + min + ":" + (seg < 10 ? "0" : "") + seg;
    };

    pararContagem();
    pintar();
    el.adReveal.hidden = true;
    el.simulacao.hidden = false;
    travarRolagem(true);

    const caixa = el.simulacao.querySelector(".ad-pop");
    if (caixa) caixa.focus();

    contagemSim = window.setInterval(function () {
      restante = Math.max(0, restante - 1);
      pintar();
      if (restante === 0) {
        window.clearInterval(contagemSim);
        contagemSim = null;
      }
    }, 1000);
  }

  function revelarSimulacao(clicou) {
    simulacaoUsada = true;
    pararContagem();
    el.simulacao.hidden = true;
    registrarSimulacao(clicou ? "clicou" : "recusou");

    el.adRevealTitle.textContent = clicou
      ? "Você acabou de clicar em um golpe"
      : "Boa: você não clicou";
    el.adRevealText.textContent = clicou
      ? "Este anúncio era falso, criado para a oficina. Nada foi enviado e nenhum dado seu foi pedido — a armadilha parou no clique."
      : "Este anúncio era falso, criado para a oficina. Recusar é a atitude certa: a oferta não existe e nada seu foi pedido.";

    el.adSigns.innerHTML = "";
    SINAIS.forEach(function (texto) {
      const li = document.createElement("li");
      li.textContent = texto;
      el.adSigns.appendChild(li);
    });

    el.adRevealFix.innerHTML = "<strong>O que fazer:</strong> fechar o anúncio, não informar dado nenhum e avisar o suporte ou o professor.";
    el.adReveal.hidden = false;
    travarRolagem(true);
    el.adRevealTitle.focus();
  }

  function avancar() {
    // Ignora toque repetido no avançar: sem isso, um toque duplo pula a questão seguinte.
    if (!travada) return;
    if (indice < fila.length - 1) {
      indice += 1;
      renderizar();
    } else {
      finalizar();
    }
  }

  function finalizar() {
    pararTempo();
    const totalRodada = fila.length;
    const pct = Math.round((acertos / totalRodada) * 100);
    el.resultScore.textContent = acertos + " de " + totalRodada + " · " + pct + "%";

    let msg;
    if (totalRodada < TOTAL) {
      msg = "Rodada de revisão: você refez " + totalRodada +
        (totalRodada === 1 ? " questão" : " questões") + " que tinha errado. " +
        (erros.length === 0
          ? "Acertou todas agora."
          : "Ainda ficaram " + erros.length + " para revisar abaixo.");
    } else if (pct >= 90) {
      msg = "Muito bom. Você já pensa como quem responde a um incidente.";
    } else if (pct >= 70) {
      msg = "Bom caminho. Falta afinar alguns pontos — revise as questões abaixo.";
    } else if (pct >= 50) {
      msg = "Metade do caminho. Vale reler as explicações das questões que escaparam.";
    } else {
      msg = "Vale revisar o básico: confirmar antes de instalar, parar a máquina e avisar o suporte.";
    }
    el.resultMsg.textContent = msg;

    if (el.retry) {
      el.retry.hidden = erros.length === 0;
      el.retry.textContent = erros.length === 1
        ? "Refazer a que eu errei"
        : "Refazer as " + erros.length + " que eu errei";
    }

    if (el.simulacao) {
      pararContagem();
      el.simulacao.hidden = true;
      if (el.adReveal) el.adReveal.hidden = true;
      // O pop-up entra com um respiro depois do resultado, para não parecer parte do quiz.
      travarRolagem(false);
      if (fila.length === TOTAL && !simulacaoUsada) {
        agendaSim = window.setTimeout(abrirSimulacao, 1400);
      }
    }

    el.review.innerHTML = "";
    if (erros.length === 0) {
      const p = document.createElement("p");
      p.className = "lead";
      p.textContent = "Nenhuma questão errada.";
      el.review.appendChild(p);
    } else {
      const titulo = document.createElement("h2");
      titulo.className = "review-title";
      titulo.textContent = "Para revisar";
      el.review.appendChild(titulo);

      erros.forEach(function (erro) {
        const q = QUESTIONS[erro.indice];
        const item = document.createElement("div");
        item.className = "review-item";

        const h = document.createElement("h3");
        h.textContent = (erro.indice + 1) + ". " + q.text;

        const p = document.createElement("p");
        p.textContent = "Certa: " + LETRAS[q.answer] + ") " + q.options[q.answer] + " — " + q.explain;

        item.appendChild(h);
        item.appendChild(p);
        el.review.appendChild(item);
      });
    }

    mostrar(el.result);
  }

  el.start.addEventListener("click", iniciar);
  el.restart.addEventListener("click", iniciar);
  if (el.retry) el.retry.addEventListener("click", refazerErros);
  if (el.adClaim) el.adClaim.addEventListener("click", function () { revelarSimulacao(true); });
  if (el.adClose) el.adClose.addEventListener("click", function () { revelarSimulacao(false); });
  if (el.adSkip) el.adSkip.addEventListener("click", function () { revelarSimulacao(false); });
  if (el.adDone) el.adDone.addEventListener("click", function () {
    el.adReveal.hidden = true;
    travarRolagem(false);
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key !== "Escape") return;
    if (el.simulacao && !el.simulacao.hidden) {
      revelarSimulacao(false);
    } else if (el.adReveal && !el.adReveal.hidden) {
      el.adReveal.hidden = true;
      travarRolagem(false);
    }
  });
  el.confirm.addEventListener("click", function () {
    if (selecionada !== null) responder(selecionada);
  });
  el.next.addEventListener("click", avancar);
})();
