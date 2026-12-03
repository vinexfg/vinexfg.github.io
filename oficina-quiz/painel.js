(function () {
  "use strict";

  const QUESTIONS = window.QUIZ_QUESTIONS || [];
  const LETRAS = ["A", "B", "C", "D"];
  const CHAVE_PIN = "painel-pin";
  const INTERVALO = 20000;

  const el = {
    gate: document.getElementById("gate"),
    gateForm: document.getElementById("gate-form"),
    gateMsg: document.getElementById("gate-msg"),
    pin: document.getElementById("pin"),
    dash: document.getElementById("dash"),
    status: document.getElementById("status"),
    stats: document.getElementById("stats"),
    chart: document.getElementById("chart"),
    chartNote: document.getElementById("chart-note"),
    lista: document.getElementById("lista"),
    ordem: document.getElementById("ordem"),
    refresh: document.getElementById("refresh"),
    reset: document.getElementById("reset")
  };

  let pin = "";
  let dados = { total: 0, itens: [] };
  let timer = null;

  function guardado() {
    try { return window.sessionStorage.getItem(CHAVE_PIN) || ""; } catch (e) { return ""; }
  }

  function guardar(valor) {
    try { window.sessionStorage.setItem(CHAVE_PIN, valor); } catch (e) {}
  }

  function cabecalhos() {
    return { "x-pin": pin };
  }

  function falhar(msg) {
    el.gateMsg.textContent = msg;
    el.gateMsg.hidden = false;
  }

  async function carregar() {
    el.status.textContent = "Carregando…";
    let resposta;
    try {
      resposta = await fetch("/api/painel", { headers: cabecalhos(), cache: "no-store" });
    } catch (e) {
      el.status.textContent = "Sem conexão com o servidor. Tente novamente.";
      return false;
    }

    if (resposta.status === 401) {
      try { window.sessionStorage.removeItem(CHAVE_PIN); } catch (e) {}
      mostrarPortao("PIN incorreto.");
      return false;
    }

    if (!resposta.ok) {
      let detalhe = "";
      try { detalhe = (await resposta.json()).detalhe || ""; } catch (e) {}
      el.status.textContent = "O servidor respondeu " + resposta.status + ". " + detalhe;
      return false;
    }

    const corpo = await resposta.json();
    dados = {
      total: Number(corpo.total) || 0,
      itens: Array.isArray(corpo.itens) ? corpo.itens : [],
      sim: corpo.sim || { clicou: 0, recusou: 0 }
    };
    desenhar();
    return true;
  }

  function mostrarPortao(msg) {
    el.dash.hidden = true;
    el.gate.hidden = false;
    el.gateMsg.textContent = msg || "";
    el.gateMsg.hidden = !msg;
    pararAtualizacao();
    el.pin.focus();
  }

  function iniciarAtualizacao() {
    pararAtualizacao();
    timer = window.setInterval(function () {
      if (document.hidden) return;
      carregar();
    }, INTERVALO);
  }

  function pararAtualizacao() {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function linhas() {
    const porQuestao = new Map();
    dados.itens.forEach(function (item) {
      porQuestao.set(Number(item.q), item);
    });

    return QUESTIONS.map(function (q, i) {
      const registro = porQuestao.get(i) || { opcoes: [0, 0, 0, 0], semResposta: 0 };
      const opcoes = (registro.opcoes || [0, 0, 0, 0]).map(function (n) { return Number(n) || 0; });
      const semResposta = Number(registro.semResposta) || 0;
      const respondidas = opcoes.reduce(function (a, b) { return a + b; }, 0) + semResposta;
      const acertos = opcoes[q.answer] || 0;
      return {
        indice: i,
        q: q,
        opcoes: opcoes,
        semResposta: semResposta,
        respondidas: respondidas,
        acertos: acertos,
        erroPct: respondidas ? Math.round(((respondidas - acertos) / respondidas) * 100) : null
      };
    });
  }

  function desenhar() {
    el.dash.hidden = false;
    el.gate.hidden = true;

    const lista = linhas();
    const comDados = lista.filter(function (l) { return l.respondidas > 0; });
    const totalOpcoes = comDados.reduce(function (a, l) { return a + (l.respondidas - l.semResposta); }, 0);
    const totalAcertos = comDados.reduce(function (a, l) { return a + l.acertos; }, 0);
    const pior = comDados.slice().sort(function (a, b) { return (b.erroPct || 0) - (a.erroPct || 0); })[0];

    const hora = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    el.status.textContent = dados.total === 0
      ? "Nenhuma resposta registrada ainda. Atualiza sozinho a cada 20 segundos."
      : dados.total + (dados.total === 1 ? " resposta registrada" : " respostas registradas") +
        " · atualizado às " + hora + " (recarrega a cada 20 s)";

    el.stats.innerHTML = "";
    el.stats.appendChild(cartao(
      "Respostas",
      String(dados.total),
      resumoPessoas(lista)
    ));
    el.stats.appendChild(cartao(
      "Média de acerto",
      totalOpcoes ? Math.round((totalAcertos / totalOpcoes) * 100) + "%" : "—",
      totalOpcoes ? totalAcertos + " de " + totalOpcoes + " respostas certas" : "sem dados ainda"
    ));
    el.stats.appendChild(cartao(
      "Questão mais errada",
      pior ? (pior.erroPct + "%") : "—",
      pior ? "questão " + (pior.indice + 1) + ": " + atalho(pior.q.text) : "sem dados ainda"
    ));

    const sim = dados.sim || { clicou: 0, recusou: 0 };
    const totalSim = sim.clicou + sim.recusou;
    el.stats.appendChild(cartao(
      "Simulação de golpe",
      totalSim ? Math.round((sim.clicou / totalSim) * 100) + "%" : "—",
      totalSim
        ? sim.clicou + " clicaram · " + sim.recusou + " recusaram"
        : "ninguém chegou ao fim do quiz ainda"
    ));

    desenharGrafico(lista, totalAcertos, totalOpcoes);

    const ordem = el.ordem.value;
    const visiveis = lista.slice().sort(function (a, b) {
      if (ordem === "erro") {
        const ea = a.erroPct === null ? -1 : a.erroPct;
        const eb = b.erroPct === null ? -1 : b.erroPct;
        if (eb !== ea) return eb - ea;
      }
      return a.indice - b.indice;
    });

    el.lista.innerHTML = "";
    visiveis.forEach(function (linha) {
      el.lista.appendChild(desenharLinha(linha));
    });
  }

  function desenharGrafico(lista, totalAcertos, totalOpcoes) {
    el.chartNote.textContent = totalOpcoes
      ? "Média de acerto da turma: " + Math.round((totalAcertos / totalOpcoes) * 100) + "% em " +
        totalOpcoes + (totalOpcoes === 1 ? " resposta" : " respostas")
      : "Aparece aqui assim que as primeiras respostas chegarem.";

    el.chart.innerHTML = "";

    lista.forEach(function (linha) {
      const pct = linha.respondidas ? Math.round((linha.acertos / linha.respondidas) * 100) : null;

      const col = document.createElement("div");
      col.className = "chart-col";
      if (pct === null) col.classList.add("is-empty");
      col.setAttribute("role", "img");
      col.setAttribute(
        "aria-label",
        "Questão " + (linha.indice + 1) + ": " +
          (pct === null
            ? "sem respostas"
            : pct + "% de acerto, " + linha.acertos + " de " + linha.respondidas + " respostas")
      );
      col.title =
        "Q" + (linha.indice + 1) + " · " +
        (pct === null
          ? "sem respostas"
          : linha.acertos + " acertos em " + linha.respondidas + " respostas (" + pct + "%)");

      const valor = document.createElement("span");
      valor.className = "chart-val";
      valor.textContent = pct === null ? "—" : pct + "%";

      const barra = document.createElement("div");
      barra.className = "chart-bar";

      if (pct !== null) {
        const preenchimento = document.createElement("span");
        preenchimento.className = "chart-fill";
        if (pct < 40) preenchimento.classList.add("bad");
        else if (pct < 70) preenchimento.classList.add("mid");
        preenchimento.style.height = Math.max(pct, 2) + "%";
        barra.appendChild(preenchimento);
      }

      const numero = document.createElement("span");
      numero.className = "chart-q";
      numero.textContent = "Q" + (linha.indice + 1);

      col.appendChild(valor);
      col.appendChild(barra);
      col.appendChild(numero);
      el.chart.appendChild(col);
    });
  }

  // Quantas pessoas começaram (questão 1) e quantas chegaram ao fim (última questão).
  function resumoPessoas(lista) {
    const primeira = lista[0];
    const ultima = lista[lista.length - 1];
    const comecaram = primeira ? primeira.respondidas : 0;
    const terminaram = ultima ? ultima.respondidas : 0;
    if (!comecaram) return "nenhuma pessoa começou ainda";
    return comecaram + (comecaram === 1 ? " pessoa começou" : " pessoas começaram") +
      " · " + terminaram + (terminaram === 1 ? " chegou ao fim" : " chegaram ao fim");
  }

  function atalho(texto) {
    const limpo = String(texto || "").replace(/\s+/g, " ").trim();
    return limpo.length > 78 ? limpo.slice(0, 78) + "…" : limpo;
  }

  function cartao(rotulo, valor, nota) {
    const div = document.createElement("div");
    div.className = "stat";

    const l = document.createElement("p");
    l.className = "stat-label";
    l.textContent = rotulo;

    const v = document.createElement("p");
    v.className = "stat-value";
    v.textContent = valor;

    const n = document.createElement("p");
    n.className = "stat-note";
    n.textContent = nota;

    div.appendChild(l);
    div.appendChild(v);
    div.appendChild(n);
    return div;
  }

  function desenharLinha(linha) {
    const wrap = document.createElement("article");
    wrap.className = "qrow";
    if (linha.respondidas === 0) wrap.classList.add("is-empty");
    else if (linha.erroPct !== null && linha.erroPct >= 50) wrap.classList.add("is-weak");

    const head = document.createElement("div");
    head.className = "qrow-head";

    const titulo = document.createElement("h2");
    titulo.className = "qrow-title";
    titulo.textContent = linha.q.text;

    const num = document.createElement("span");
    num.className = "qrow-num";
    num.textContent = "Q" + (linha.indice + 1);

    head.appendChild(titulo);
    head.appendChild(num);
    wrap.appendChild(head);

    const barra = document.createElement("div");
    barra.className = "bar";

    const segmentos = [
      { classe: "seg-correct", valor: linha.acertos },
      { classe: "seg-timeout", valor: linha.semResposta }
    ];
    linha.opcoes.forEach(function (n, i) {
      if (i === linha.q.answer) return;
      segmentos.push({ classe: "seg-wrong", valor: n });
    });

    const total = linha.respondidas || 1;
    segmentos.forEach(function (seg) {
      if (!seg.valor) return;
      const span = document.createElement("span");
      span.className = seg.classe;
      span.style.width = ((seg.valor / total) * 100).toFixed(2) + "%";
      barra.appendChild(span);
    });
    wrap.appendChild(barra);

    const legenda = document.createElement("ul");
    legenda.className = "legend";

    linha.opcoes.forEach(function (n, i) {
      const li = document.createElement("li");
      if (i === linha.q.answer) li.classList.add("is-correct");

      const dot = document.createElement("span");
      dot.className = "dot";
      dot.setAttribute("aria-hidden", "true");

      const txt = document.createElement("span");
      txt.className = "legend-count";
      txt.textContent = LETRAS[i] + ": " + n + (i === linha.q.answer ? " (certa)" : "");

      const opcao = document.createElement("span");
      opcao.className = "legend-text";
      opcao.textContent = linha.q.options[i];

      li.appendChild(dot);
      li.appendChild(txt);
      li.appendChild(opcao);
      legenda.appendChild(li);
    });

    if (linha.semResposta) {
      const li = document.createElement("li");
      li.textContent = "Sem resposta (tempo): " + linha.semResposta;
      legenda.appendChild(li);
    }

    wrap.appendChild(legenda);

    const meta = document.createElement("p");
    meta.className = "qrow-meta";
    if (linha.respondidas === 0) {
      meta.textContent = "ainda sem respostas";
    } else {
      meta.innerHTML = "";
      meta.appendChild(document.createTextNode(linha.respondidas + (linha.respondidas === 1 ? " resposta · " : " respostas · ")));
      const b = document.createElement("b");
      b.textContent = linha.erroPct + "% de erro";
      meta.appendChild(b);
    }
    wrap.appendChild(meta);

    return wrap;
  }

  el.gateForm.addEventListener("submit", async function (evento) {
    evento.preventDefault();
    const valor = el.pin.value.trim();
    if (!valor) {
      falhar("Digite o PIN.");
      return;
    }
    pin = valor;
    el.gateMsg.hidden = true;
    const ok = await carregar();
    if (ok) {
      guardar(pin);
      iniciarAtualizacao();
      el.pin.value = "";
    }
  });

  el.refresh.addEventListener("click", carregar);

  el.ordem.addEventListener("change", function () {
    if (!el.dash.hidden) desenhar();
  });

  el.reset.addEventListener("click", async function () {
    const certo = window.confirm("Zerar todas as contagens? Isso apaga o que já foi registrado e não tem como desfazer.");
    if (!certo) return;

    el.reset.disabled = true;
    try {
      const resposta = await fetch("/api/painel", { method: "DELETE", headers: cabecalhos() });
      if (!resposta.ok) {
        el.status.textContent = "Não foi possível zerar (servidor respondeu " + resposta.status + ").";
        return;
      }
      await carregar();
    } catch (e) {
      el.status.textContent = "Sem conexão com o servidor.";
    } finally {
      el.reset.disabled = false;
    }
  });

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && !el.dash.hidden) carregar();
  });

  pin = guardado();
  if (pin) {
    carregar().then(function (ok) {
      if (ok) iniciarAtualizacao();
    });
  } else {
    el.pin.focus();
  }
})();
