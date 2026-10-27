#!/usr/bin/env node
// research-meta
// id: research.tarefas.t-273.comparar-opcoes
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-27
// atualizado_em: 2026-10-27
"use strict";
// T-273 — compara as opcoes BASE, R1a, R1b, R2 e A pelas medidas M1..M4 do pre-registro
// (outbox/tabelas/pre-registro-escolha.txt, sha256 fixado em resultado.md). Nenhuma variante toca
// o repositorio: cada uma e uma COPIA de research/ferramentas + lib em diretorio temporario.
// Uso: node comparar_opcoes_t273.js [--saida <dir>]
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");
const GAPS = [4, 6, 31, 61, 200];
const sha256 = (v) => crypto.createHash("sha256").update(v).digest("hex");

// ---------- variantes ----------
function trocar(src, de, para) {
  const n = src.split(de).length - 1;
  if (n !== 1) throw new Error(`patch: esperava 1 ocorrencia, achei ${n}: ${de.slice(0, 70)}`);
  return src.replace(de, () => para);
}
const PATCHES = {
  BASE: (s) => s,
  R1a: (s) => trocar(s, "const CLAIM_TTL_MS = 5 * 60 * 1000;", "const CLAIM_TTL_MS = 30 * 60 * 1000;"),
  R1b: (s) => trocar(s, "const CLAIM_TTL_MS = 5 * 60 * 1000;", "const CLAIM_TTL_MS = 4 * 60 * 60 * 1000;"),
  R2: (s) => {
    s = trocar(s, 'NEXT.criada.add("cancelada");', 'NEXT.criada.add("cancelada");\nNEXT.reivindicada.add("reivindicada");');
    // renovacao: mesmo ator, mesmo token, lease viva; nao readquire nada
    s = trocar(s, '    if (status === "reivindicada") {\n      if (options.dryRun) {',
      '    if (status === "reivindicada" && previous === "reivindicada") {\n' +
      '      const viva = requireClaimLease(directory, options.claimToken);\n' +
      '      if (!options.ator || options.ator !== viva.owner) throw taskError("SEPARACAO_VIOLADA", "renovar a claim exige o ator dono da lease.");\n' +
      '      exigirSeparacao(current.events, "reivindicada", options.ator, "contexto_pronto");\n' +
      '      if (options.dryRun) return { ok: true, modo: "SEM ESCREVER", id, estado_anterior: previous, estado_destino: status };\n' +
      '      const renovada = await renewLease(path.join(directory, "lease"), options.claimToken, CLAIM_TTL_MS);\n' +
      '      return { renovada, state: readTask(root, id).state };\n' +
      '    }\n' +
      '    if (status === "reivindicada") {\n      if (options.dryRun) {');
    return s;
  },
  A: (s) => {
    s = trocar(s, 'NEXT.criada.add("cancelada");', 'NEXT.criada.add("cancelada");\nNEXT.contexto_pronto.add("executando");');
    s = trocar(s, '  if (status === "executando") {\n    if (julgadoresDaEntrega.includes(ator)) {',
      '  if (status === "executando") {\n' +
      '    if (previous === "contexto_pronto") {\n' +
      '      const montou = atorDe(eventos, "contexto_pronto");\n' +
      '      if (!montou || montou !== ator) throw taskError("SEPARACAO_VIOLADA", `${montou || "ninguem"} assinou contexto_pronto; ${ator} nao pode entrar em executando por esta aresta.`);\n' +
      '    }\n' +
      '    if (julgadoresDaEntrega.includes(ator)) {');
    s = trocar(s, '    if (status === "reivindicada") {\n      if (options.dryRun) {',
      '    const arestaDireta = previous === "contexto_pronto" && status === "executando";\n' +
      '    if (status === "reivindicada" || arestaDireta) {\n      if (options.dryRun) {');
    s = trocar(s, 'ttlMs: options.claimTtlMs ?? CLAIM_TTL_MS });', 'ttlMs: options.claimTtlMs ?? (arestaDireta ? EXECUCAO_CLAIM_TTL_MS : CLAIM_TTL_MS) });');
    s = trocar(s, 'let claimLease = status === "executando" || status === "resultado_entregue"\n      ? requireClaimLease(directory, options.claimToken)\n      : null;',
      'let claimLease = (status === "executando" && !arestaDireta) || status === "resultado_entregue"\n      ? requireClaimLease(directory, options.claimToken)\n      : (arestaDireta ? claimed : null);');
    s = trocar(s, '    if (status === "executando") {\n      claimLease = await renewLease(', '    if (status === "executando" && !arestaDireta) {\n      claimLease = await renewLease(');
    s = trocar(s, '    ...atoresDe(eventos, "reivindicada"),\n    ...atoresDe(eventos, "resultado_entregue", "executando"),',
      '    ...atoresDe(eventos, "reivindicada"),\n    ...atoresDe(eventos, "executando", "contexto_pronto"),\n    ...atoresDe(eventos, "resultado_entregue", "executando"),');
    return s;
  },
};

function construir(nome, base) {
  const dest = path.join(base, nome);
  fs.cpSync(path.join(RAIZ, "research", "ferramentas"), path.join(dest, "research", "ferramentas"), { recursive: true, filter: (p) => !p.includes(`${path.sep}painel${path.sep}`) });
  fs.cpSync(path.join(RAIZ, "lib"), path.join(dest, "lib"), { recursive: true });
  const alvo = path.join(dest, "research", "ferramentas", "tarefas.js");
  fs.writeFileSync(alvo, PATCHES[nome](fs.readFileSync(path.join(RAIZ, "research", "ferramentas", "tarefas.js"), "utf8")));
  return { nome, dir: dest, tarefas: require(alvo), lease: require(path.join(dest, "research", "ferramentas", "lease.js")), arquivo: alvo };
}

// ---------- fixtures ----------
const relogio = { offset: 0 };
const agoraReal = Date.now.bind(Date);
Date.now = () => agoraReal() + relogio.offset;
const avancar = (min) => { relogio.offset += min * 60000; };

function raizNova(base, rotulo) {
  const raiz = fs.mkdtempSync(path.join(base, `${rotulo}-`));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  return { raiz, root };
}
async function ateContextoPronto(V, root, id, ator) {
  const T = V.tarefas;
  await T.createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: `t ${id}`, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar" });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await T.transitionTask(root, id, "contexto_pendente");
  await T.transitionTask(root, id, "montando_contexto", { ator });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await T.transitionTask(root, id, "contexto_pronto", { ator });
}
function parecer(raiz, alvo) {
  const destino = path.join(raiz, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(path.join(destino, `RC-${alvo}-menor.md`), `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: menor\nestado: aberta\natualizado_em: ${new Date().toISOString()}\n---\n\n# Parecer de ${alvo}\n\n## Achados\nA verificacao do artefato desta fixture sustenta o julgamento no escopo do teste.\n`);
}
async function ateDevolvida(V, raiz, root, id, ator) {
  const T = V.tarefas;
  await ateContextoPronto(V, root, id, ator);
  const c = await T.transitionTask(root, id, "reivindicada", { ator, claimTtlMs: 600_000 });
  await T.transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await T.transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator });
  await T.transitionTask(root, id, "em_revisao", { reason: "r", ator: "critico-x" });
  parecer(raiz, id);
  await T.transitionTask(root, id, "em_conformidade", { reason: "m", ator: "critico-x" });
  await T.transitionTask(root, id, "devolvida", { reason: "defeito formal", ator: "integrador-x" });
  fs.writeFileSync(path.join(root, id, "outbox", "resultado.md"), "resultado consertado");
}
const codigo = async (fn) => { try { await fn(); return "ACEITA"; } catch (e) { return e.code || "ERRO"; } };

// ---------- M1 / M2 ----------
async function m1(V, base) {
  const out = { P1: {}, P2: {}, P1_renovador: {}, P2_renovador: {} };
  for (const gap of GAPS) {
    for (const caminho of ["P1", "P2"]) {
      for (const renovador of [false, true]) {
        if (renovador && V.nome !== "R2") continue;
        relogio.offset = 0;
        const { raiz, root } = raizNova(base, `${V.nome}-${caminho}-${gap}`);
        const T = V.tarefas, id = "T-900";
        let ok = false, detalhe = "";
        try {
          if (caminho === "P1") await ateContextoPronto(V, root, id, "exec-a"); else await ateDevolvida(V, raiz, root, id, "exec-a");
          if (caminho === "P1" && V.nome === "A") {
            avancar(gap);
            const r = await T.transitionTask(root, id, "executando", { ator: "exec-a" });
            ok = r.state.status === "executando";
          } else {
            const c = await T.transitionTask(root, id, "reivindicada", { ator: "exec-a" });
            let decorrido = 0;
            while (renovador && decorrido + 4 < gap) { avancar(4); decorrido += 4; await T.transitionTask(root, id, "reivindicada", { ator: "exec-a", claimToken: c.claimLease.token }); }
            avancar(gap - decorrido);
            const r = await T.transitionTask(root, id, "executando", { claimToken: c.claimLease.token, owner: "exec-a" });
            ok = r.state.status === "executando";
          }
        } catch (e) { detalhe = e.code || e.message; }
        (out[`${caminho}${renovador ? "_renovador" : ""}`])[gap] = ok ? "chega" : `falha:${detalhe}`;
      }
    }
  }
  relogio.offset = 0;
  return out;
}
async function m2(V, base) {
  relogio.offset = 0;
  const { root } = raizNova(base, `${V.nome}-m2`);
  await ateContextoPronto(V, root, "T-901", "exec-a");
  const c = await V.tarefas.transitionTask(root, "T-901", "reivindicada", { ator: "exec-a" });
  const lease = V.lease.readLease(path.join(root, "T-901", "lease"));
  const ttl = (Date.parse(lease.expiresAt) - Date.parse(lease.createdAt)) / 60000;
  let teto = ttl, ilimitado = false;
  if (V.nome === "R2") {
    let n = 0;
    try { for (; n < 60; n += 1) { avancar(4); await V.tarefas.transitionTask(root, "T-901", "reivindicada", { ator: "exec-a", claimToken: c.claimLease.token }); } } catch {}
    if (n >= 60) { ilimitado = true; teto = Infinity; }
  }
  relogio.offset = 0;
  return { teto_min: teto, ttl_inicial_min: ttl, renovacoes_encadeadas_sem_limite: ilimitado };
}

// ---------- M3 ----------
async function m3(V, base) {
  relogio.offset = 0;
  const casos = [];
  const reg = (id, esperado, obtido) => casos.push({ caso: id, esperado, obtido, ok: Array.isArray(esperado) ? esperado.includes(obtido) : obtido === esperado });
  const portas = V.nome === "A" ? ["reivindicada", "executando"] : ["reivindicada"];
  for (const porta of portas) {
    const opts = (ator, extra = {}) => ({ ator, claimTtlMs: porta === "reivindicada" ? 600_000 : undefined, ...extra });
    // 1 ator diferente do signatario de contexto_pronto
    { const { root } = raizNova(base, `${V.nome}-c1`); await ateContextoPronto(V, root, "T-910", "exec-a");
      reg(`1:signatario!=ator:${porta}`, "SEPARACAO_VIOLADA", await codigo(() => V.tarefas.transitionTask(root, "T-910", porta, opts("exec-b")))); }
    // 3 lease viva de outro dono
    { const { root } = raizNova(base, `${V.nome}-c3`); await ateContextoPronto(V, root, "T-911", "exec-a");
      await V.lease.acquireLease(path.join(root, "T-911", "lease"), { owner: "outro-dono", waitMs: 0, ttlMs: 600_000 });
      reg(`3:lease-viva-de-outro:${porta}`, "LEASE_BUSY", await codigo(() => V.tarefas.transitionTask(root, "T-911", porta, opts("exec-a")))); }
    // 4 duas chamadas concorrentes: exatamente uma passa
    { const { root } = raizNova(base, `${V.nome}-c4`); await ateContextoPronto(V, root, "T-912", "exec-a");
      const r = await Promise.all([codigo(() => V.tarefas.transitionTask(root, "T-912", porta, opts("exec-a"))), codigo(() => V.tarefas.transitionTask(root, "T-912", porta, opts("exec-a")))]);
      const aceitas = r.filter((x) => x === "ACEITA").length;
      casos.push({ caso: `4:concorrente:${porta}`, esperado: "exatamente 1 aceita", obtido: r.join("/"), ok: aceitas === 1 }); }
    // 5 sem --ator
    { const { root } = raizNova(base, `${V.nome}-c5`); await ateContextoPronto(V, root, "T-913", "exec-a");
      reg(`5:sem-ator:${porta}`, "ATOR_OBRIGATORIO", await codigo(() => V.tarefas.transitionTask(root, "T-913", porta, { claimTtlMs: porta === "reivindicada" ? 600_000 : undefined }))); }
    // 6 saltar a montagem
    { const { root } = raizNova(base, `${V.nome}-c6`);
      await V.tarefas.createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-914", title: "t", role: "agente-cientifico", objective: "m", instructions: "m" });
      await V.tarefas.transitionTask(root, "T-914", "contexto_pendente"); await V.tarefas.transitionTask(root, "T-914", "montando_contexto", { ator: "exec-a" });
      reg(`6:de-montando_contexto:${porta}`, "INVALID_TRANSITION", await codigo(() => V.tarefas.transitionTask(root, "T-914", porta, opts("exec-a")))); }
    // 7 de contexto_pendente
    { const { root } = raizNova(base, `${V.nome}-c7`);
      await V.tarefas.createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-915", title: "t", role: "agente-cientifico", objective: "m", instructions: "m" });
      await V.tarefas.transitionTask(root, "T-915", "contexto_pendente");
      reg(`7:de-contexto_pendente:${porta}`, "INVALID_TRANSITION", await codigo(() => V.tarefas.transitionTask(root, "T-915", porta, opts("exec-a")))); }
  }
  // 2 julgador (integrador que devolveu) tenta reivindicar o conserto -- porta reivindicada, devolvida
  { const { raiz, root } = raizNova(base, `${V.nome}-c2`); await ateDevolvida(V, raiz, root, "T-916", "exec-a");
    reg("2:julgador-devolveu:reivindicada", "SEPARACAO_VIOLADA", await codigo(() => V.tarefas.transitionTask(root, "T-916", "reivindicada", { ator: "integrador-x", claimTtlMs: 600_000 })));
    reg("2b:critico:reivindicada", "SEPARACAO_VIOLADA", await codigo(() => V.tarefas.transitionTask(root, "T-916", "reivindicada", { ator: "critico-x", claimTtlMs: 600_000 }))); }
  // R2: ataques a renovacao
  if (V.nome === "R2") {
    const { root } = raizNova(base, `${V.nome}-r2`); await ateContextoPronto(V, root, "T-917", "exec-a");
    const c = await V.tarefas.transitionTask(root, "T-917", "reivindicada", { ator: "exec-a" });
    reg("R2.a:outro-ator-com-token", "SEPARACAO_VIOLADA", await codigo(() => V.tarefas.transitionTask(root, "T-917", "reivindicada", { ator: "exec-b", claimToken: c.claimLease.token })));
    reg("R2.b:sem-token", "CLAIM_LEASE_REQUIRED", await codigo(() => V.tarefas.transitionTask(root, "T-917", "reivindicada", { ator: "exec-a" })));
    avancar(6);
    reg("R2.c:lease-expirada", "CLAIM_LEASE_REQUIRED", await codigo(() => V.tarefas.transitionTask(root, "T-917", "reivindicada", { ator: "exec-a", claimToken: c.claimLease.token })));
    relogio.offset = 0;
  }
  relogio.offset = 0;
  return { aplicaveis: casos.length, refutadas_corretamente: casos.filter((c) => c.ok).length, casos };
}

// ---------- M4 ----------
function corpoFuncao(src, nome) {
  const i = src.indexOf(`function ${nome}(`);
  const j = src.indexOf("\n}\n", i);
  return src.slice(i, j + 3);
}
function m4(V, baseArquivo, base) {
  const orig = path.join(RAIZ, "research", "ferramentas", "tarefas.js");
  const r = spawnSync("git", ["diff", "--no-index", "--numstat", orig, V.arquivo], { encoding: "utf8" });
  const [add, rem] = (r.stdout.trim().split(/\s+/) || []).slice(0, 2).map(Number);
  const tmp = (n, s) => { const f = path.join(base, n); fs.writeFileSync(f, s); return f; };
  const a = tmp(`${V.nome}-sep-a.txt`, corpoFuncao(fs.readFileSync(orig, "utf8"), "exigirSeparacao"));
  const b = tmp(`${V.nome}-sep-b.txt`, corpoFuncao(fs.readFileSync(V.arquivo, "utf8"), "exigirSeparacao"));
  const d = spawnSync("git", ["diff", "--no-index", "--numstat", a, b], { encoding: "utf8" }).stdout.trim().split(/\s+/);
  const removidasSep = V.nome === "BASE" ? 0 : Number(d[1] || 0);
  const linhasAcq = (s) => s.split("\n").filter((l) => l.includes("acquireLease(path.join(directory, \"lease\")"));
  const acqIgual = linhasAcq(fs.readFileSync(orig, "utf8")).join("\n") === linhasAcq(fs.readFileSync(V.arquivo, "utf8")).join("\n");
  return { linhas_adicionadas: add || 0, linhas_removidas: rem || 0, total: (add || 0) + (rem || 0), removidas_em_exigirSeparacao: removidasSep, chamada_acquireLease_inalterada: acqIgual };
}

// ---------- descritivo: prevalencia observada ----------
function prevalencia() {
  const dir = path.join(RAIZ, "research", "tarefas");
  let reiv = 0, comExecutando = 0, ate5 = 0, depois5 = 0, outro = 0, semProximo = 0, tarefas = 0; const gaps = [];
  for (const t of fs.readdirSync(dir)) {
    const ev = path.join(dir, t, "eventos");
    if (!/^T-\d+$/.test(t) || !fs.existsSync(ev)) continue;
    tarefas += 1;
    const lista = fs.readdirSync(ev).filter((f) => f.endsWith(".md")).sort().map((f) => {
      const h = fs.readFileSync(path.join(ev, f), "utf8").split("\n---")[0];
      const g = (k) => (h.match(new RegExp(`^${k}: (.+)$`, "m")) || [])[1];
      return { tipo: g("tipo_evento"), destino: g("estado_destino"), em: Date.parse(g("ocorrido_em")) };
    });
    lista.forEach((e, i) => {
      if (e.tipo !== "tarefa.transicao" || e.destino !== "reivindicada") return;
      reiv += 1;
      const prox = lista.slice(i + 1).find((x) => x.tipo === "tarefa.transicao");
      if (!prox) { semProximo += 1; return; }
      if (prox.destino === "executando") { comExecutando += 1; const g = (prox.em - e.em) / 1000; gaps.push(g); if (g <= 300) ate5 += 1; else depois5 += 1; } else outro += 1;
    });
  }
  gaps.sort((a, b) => a - b);
  const q = (p) => gaps[Math.min(gaps.length - 1, Math.floor(p * gaps.length))];
  return { tarefas_lidas: tarefas, entradas_em_reivindicada: reiv, seguidas_de_executando: comExecutando, executando_ate_300s: ate5, executando_apos_300s: depois5, seguidas_de_outro_estado: outro, sem_proximo_evento: semProximo, gap_s: { mediana: q(0.5), p90: q(0.9), p99: q(0.99), max: gaps[gaps.length - 1] }, sem_progresso: outro + semProximo + depois5 };
}

async function main() {
  const i = process.argv.indexOf("--saida");
  const saida = i > 0 ? path.resolve(process.argv[i + 1]) : null;
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "t273-"));
  const resultado = { instante: new Date().toISOString(), node: process.version, gaps_min: GAPS, opcoes: {} };
  for (const nome of ["BASE", "R1a", "R1b", "R2", "A"]) {
    const V = construir(nome, base);
    const r1 = await m1(V, base);
    const cont = (o) => Object.values(o).filter((x) => x === "chega").length;
    const M1 = { ...r1, pares_que_chegam: cont(r1.P1) + cont(r1.P2), pares_total: 10, P1_chega: cont(r1.P1), P2_chega: cont(r1.P2) };
    if (nome === "R2") { M1.renovador_P1 = cont(r1.P1_renovador); M1.renovador_P2 = cont(r1.P2_renovador); }
    resultado.opcoes[nome] = { M1, M2: await m2(V, base), M3: await m3(V, base), M4: m4(V, null, base) };
  }
  resultado.descritivo_prevalencia = prevalencia();
  const p = resultado.descritivo_prevalencia;
  for (const [nome, o] of Object.entries(resultado.opcoes)) {
    const tetoMin = o.M2.teto_min;
    o.custo_esperado_min_por_reivindicacao = Number.isFinite(tetoMin) ? Number(((p.sem_progresso / p.entradas_em_reivindicada) * (tetoMin - 5)).toFixed(3)) : "infinito";
  }
  const texto = JSON.stringify(resultado, (k, v) => (v === Infinity ? "infinito" : v), 2);
  if (saida) { fs.mkdirSync(saida, { recursive: true }); fs.writeFileSync(path.join(saida, "comparacao_opcoes.json"), texto + "\n"); }
  process.stdout.write(texto + "\n");
  fs.rmSync(base, { recursive: true, force: true });
}
main().catch((e) => { process.stderr.write(`${e.stack || e}\n`); process.exitCode = 1; });
