// Worker do quiz: serve os arquivos estáticos e mantém a contagem anônima
// das respostas no D1 (binding DB), usada pelo painel do professor.
//
// PIN do painel: use a variável PAINEL_PIN no Sites (Sites → Secrets/Variables)
// ou troque o valor padrão abaixo antes de publicar.

const PIN_PADRAO = "oficina2026";

const SCHEMA_RESPOSTAS = `CREATE TABLE IF NOT EXISTS respostas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  q INTEGER NOT NULL,
  escolha INTEGER,
  criado_em TEXT NOT NULL DEFAULT (datetime('now'))
)`;

// Simulação de golpe no fim do quiz: guarda só se a pessoa clicou ou recusou.
const SCHEMA_SIMULACAO = `CREATE TABLE IF NOT EXISTS simulacao (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  acao TEXT NOT NULL,
  criado_em TEXT NOT NULL DEFAULT (datetime('now'))
)`;

// O CREATE TABLE é idempotente; guardar na isolate evita repetir a cada request.
let schemaPronto = false;

function json(dados, status) {
  return new Response(JSON.stringify(dados), {
    status: status || 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

function mesmoOrigem(request) {
  const origem = request.headers.get("origin");
  if (!origem) return true;
  return origem === new URL(request.url).origin;
}

async function garantirSchema(env) {
  if (schemaPronto) return;
  await env.DB.batch([env.DB.prepare(SCHEMA_RESPOSTAS), env.DB.prepare(SCHEMA_SIMULACAO)]);
  schemaPronto = true;
}

async function registrar(request, env) {
  if (!mesmoOrigem(request)) return json({ erro: "origem inválida" }, 403);

  let corpo;
  try {
    corpo = await request.json();
  } catch (e) {
    return json({ erro: "json inválido" }, 400);
  }

  const q = Number(corpo && corpo.q);
  const bruta = corpo ? corpo.escolha : null;
  const escolha = bruta === null || bruta === undefined ? null : Number(bruta);

  if (!Number.isInteger(q) || q < 0 || q > 199) return json({ erro: "questão inválida" }, 400);
  if (escolha !== null && (!Number.isInteger(escolha) || escolha < 0 || escolha > 3)) {
    return json({ erro: "alternativa inválida" }, 400);
  }

  await garantirSchema(env);
  await env.DB.prepare("INSERT INTO respostas (q, escolha) VALUES (?, ?)").bind(q, escolha).run();
  return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
}

async function registrarSimulacao(request, env) {
  if (!mesmoOrigem(request)) return json({ erro: "origem inválida" }, 403);

  let corpo;
  try {
    corpo = await request.json();
  } catch (e) {
    return json({ erro: "json inválido" }, 400);
  }

  const acao = corpo && typeof corpo.acao === "string" ? corpo.acao : "";
  if (acao !== "clicou" && acao !== "recusou") return json({ erro: "ação inválida" }, 400);

  await garantirSchema(env);
  await env.DB.prepare("INSERT INTO simulacao (acao) VALUES (?)").bind(acao).run();
  return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
}

function pinConfere(request, env) {
  const esperado = (env && env.PAINEL_PIN) || PIN_PADRAO;
  const recebido = request.headers.get("x-pin") || "";
  return recebido === esperado;
}

async function painel(request, env) {
  if (!pinConfere(request, env)) return json({ erro: "pin incorreto" }, 401);
  await garantirSchema(env);

  const { results } = await env.DB.prepare(
    "SELECT q, escolha, COUNT(*) AS total FROM respostas GROUP BY q, escolha"
  ).all();

  const porQuestao = new Map();
  let total = 0;

  for (const linha of results || []) {
    const q = Number(linha.q);
    const quantos = Number(linha.total) || 0;
    total += quantos;
    if (!porQuestao.has(q)) porQuestao.set(q, { q: q, opcoes: [0, 0, 0, 0], semResposta: 0 });
    const item = porQuestao.get(q);
    const escolha = linha.escolha === null || linha.escolha === undefined ? null : Number(linha.escolha);
    if (escolha === null) item.semResposta += quantos;
    else if (escolha >= 0 && escolha < 4) item.opcoes[escolha] += quantos;
  }

  const itens = Array.from(porQuestao.values()).sort(function (a, b) {
    return a.q - b.q;
  });

  const { results: simLinhas } = await env.DB.prepare(
    "SELECT acao, COUNT(*) AS total FROM simulacao GROUP BY acao"
  ).all();

  const sim = { clicou: 0, recusou: 0 };
  for (const linha of simLinhas || []) {
    if (linha.acao === "clicou") sim.clicou = Number(linha.total) || 0;
    else if (linha.acao === "recusou") sim.recusou = Number(linha.total) || 0;
  }

  return json({ total: total, itens: itens, sim: sim });
}

async function zerar(request, env) {
  if (!pinConfere(request, env)) return json({ erro: "pin incorreto" }, 401);
  if (!mesmoOrigem(request)) return json({ erro: "origem inválida" }, 403);
  await garantirSchema(env);
  await env.DB.batch([env.DB.prepare("DELETE FROM respostas"), env.DB.prepare("DELETE FROM simulacao")]);
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    try {
      if (url.pathname === "/api/resposta") {
        if (request.method !== "POST") return json({ erro: "método não permitido" }, 405);
        return await registrar(request, env);
      }

      if (url.pathname === "/api/simulacao") {
        if (request.method !== "POST") return json({ erro: "método não permitido" }, 405);
        return await registrarSimulacao(request, env);
      }

      if (url.pathname === "/api/painel") {
        if (request.method === "GET") return await painel(request, env);
        if (request.method === "DELETE") return await zerar(request, env);
        return json({ erro: "método não permitido" }, 405);
      }
    } catch (erro) {
      const detalhe = String((erro && erro.message) || erro);
      const bancoAusente = !env || !env.DB;
      return json(
        { erro: bancoAusente ? "banco D1 não configurado" : "falha ao acessar o banco", detalhe: detalhe },
        500
      );
    }

    return env.ASSETS.fetch(request);
  }
};
