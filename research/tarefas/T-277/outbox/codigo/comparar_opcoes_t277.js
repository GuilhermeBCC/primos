#!/usr/bin/env node
// research-meta
// id: research.tarefas.t-277.comparar-opcoes
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-10
// atualizado_em: 2026-12-10
"use strict";
// T-277 — adaptacao do harness de T-273 (copia byte a byte de comparar_opcoes_t273.js, depois editada aqui). Compara BASE, R2, A e B pelas medidas M1..M4 do
// pre-registro (outbox/tabelas/pre-registro-b.txt, sha256 fixado em resultado.md). BASE/R2/A sao as de T-273 (sobre 605408ea); B e a live + variante_b_t277.js. Nenhuma variante toca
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

const { PATCHES } = require("./variantes_t273.js");
const { aplicarB } = require("./variante_b_t277.js");
const fonteViva = () => fs.readFileSync(path.join(RAIZ, "research", "ferramentas", "tarefas.js"), "utf8");
PATCHES.B = null; // B nao usa a base de T-273: usa o arquivo vivo (que ja contem A)

// A base e o tarefas.js do commit anterior a T-273 (605408ea), e nao o arquivo vivo: depois da entrega o vivo ja contem a aresta A.
function fonteBase() {
  const r = spawnSync("git", ["show", "605408ea:research/ferramentas/tarefas.js"], { cwd: RAIZ, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0) throw new Error(`git show falhou: ${r.stderr}`);
  return r.stdout;
}
function construir(nome, base) {
  const dest = path.join(base, nome);
  fs.cpSync(path.join(RAIZ, "research", "ferramentas"), path.join(dest, "research", "ferramentas"), { recursive: true, filter: (p) => !p.includes(`${path.sep}painel${path.sep}`) });
  fs.cpSync(path.join(RAIZ, "lib"), path.join(dest, "lib"), { recursive: true });
  const alvo = path.join(dest, "research", "ferramentas", "tarefas.js");
  fs.writeFileSync(alvo, nome === "B" ? (fonteViva().includes("T-277 (OP-935)") ? fonteViva() : aplicarB(fonteViva())) : PATCHES[nome](fonteBase()));
  return { nome, dir: dest, tarefas: require(alvo), lease: require(path.join(dest, "research", "ferramentas", "lease.js")), arquivo: alvo };
}

// ---------- fixtures ----------
const relogio = { offset: 0 };
const agoraReal = Date.now.bind(Date);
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
        if (renovador && V.nome !== "R2" && V.nome !== "B") continue; // em B, "renovador" = RETOMADOR: readquire UMA vez depois de CLAIM_LEASE_REQUIRED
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
            while (renovador && V.nome === "R2" && decorrido + 4 < gap) { avancar(4); decorrido += 4; await T.transitionTask(root, id, "reivindicada", { ator: "exec-a", claimToken: c.claimLease.token }); }
            avancar(gap - decorrido);
            let token = c.claimLease.token, r;
            if (renovador && V.nome === "B") {
              try { r = await T.transitionTask(root, id, "executando", { claimToken: token, owner: "exec-a" }); }
              catch (e) {
                if (e.code !== "CLAIM_LEASE_REQUIRED") throw e;
                const novo = await T.transitionTask(root, id, "reivindicada", { ator: "exec-a" });
                token = novo.claimLease.token;
                r = await T.transitionTask(root, id, "executando", { claimToken: token, owner: "exec-a" });
              }
            } else r = await T.transitionTask(root, id, "executando", { claimToken: token, owner: "exec-a" });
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
      reg(`3:lease-viva-de-outro:${porta}`, ["LEASE_BUSY", "LOCK_BUSY"], await codigo(() => V.tarefas.transitionTask(root, "T-911", porta, opts("exec-a")))); }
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


// ---------- M3b: bateria de recusa da aresta B (T-277, pre-registro 3.1-3.10) ----------
async function m3b(V, base) {
  relogio.offset = 0;
  const T = V.tarefas, casos = [];
  const reg = (caso, esperado, obtido) => casos.push({ caso, esperado, obtido, ok: Array.isArray(esperado) ? esperado.includes(obtido) : obtido === esperado });
  const vencida = async (rotulo, id, devolvida = false) => {
    relogio.offset = 0;
    const { raiz, root } = raizNova(base, `B-${rotulo}`);
    if (devolvida) await ateDevolvida(V, raiz, root, id, "exec-a"); else await ateContextoPronto(V, root, id, "exec-a");
    const c = await T.transitionTask(root, id, "reivindicada", { ator: "exec-a" });
    return { raiz, root, id, c };
  };
  for (const devolvida of [false, true]) {
    const t = devolvida ? "P2" : "P1";
    { const x = await vencida(`31${t}`, "T-920", devolvida); avancar(6);
      reg(`3.1:outro-ator-vencida:${t}`, "SEPARACAO_VIOLADA", await codigo(() => T.transitionTask(x.root, x.id, "reivindicada", { ator: "exec-b" }))); }
    { const x = await vencida(`33${t}`, "T-921", devolvida);
      reg(`3.3:dono-lease-viva:${t}`, "LEASE_BUSY", await codigo(() => T.transitionTask(x.root, x.id, "reivindicada", { ator: "exec-a" })));
      reg(`3.4:outro-lease-viva:${t}`, "LEASE_BUSY", await codigo(() => T.transitionTask(x.root, x.id, "reivindicada", { ator: "exec-b" })));
      reg(`3.9:renovacao-com-token-vivo:${t}`, "LEASE_BUSY", await codigo(() => T.transitionTask(x.root, x.id, "reivindicada", { ator: "exec-a", claimToken: x.c.claimLease.token }))); }
    { const x = await vencida(`35${t}`, "T-922", devolvida); avancar(6);
      const r = await Promise.all([codigo(() => T.transitionTask(x.root, x.id, "reivindicada", { ator: "exec-a" })), codigo(() => T.transitionTask(x.root, x.id, "reivindicada", { ator: "exec-a" }))]);
      casos.push({ caso: `3.5:concorrente-vencida:${t}`, esperado: "exatamente 1 aceita", obtido: r.join("/"), ok: r.filter((v) => v === "ACEITA").length === 1 }); }
    { const x = await vencida(`36${t}`, "T-923", devolvida); avancar(6);
      reg(`3.6:sem-ator:${t}`, "ATOR_OBRIGATORIO", await codigo(() => T.transitionTask(x.root, x.id, "reivindicada", {}))); }
    { const x = await vencida(`37${t}`, "T-924", devolvida); avancar(6);
      V.lease.releaseLease(path.join(x.root, x.id, "lease"), x.c.claimLease.token);
      const o = await codigo(() => T.transitionTask(x.root, x.id, "reivindicada", { ator: "exec-a" }));
      casos.push({ caso: `3.7:lease-ausente:${t}`, esperado: "recusa (!= ACEITA)", obtido: o, ok: o !== "ACEITA" }); }
    { const x = await vencida(`38${t}`, "T-925", devolvida); avancar(6);
      const novo = await T.transitionTask(x.root, x.id, "reivindicada", { ator: "exec-a" });
      const l = V.lease.readLease(path.join(x.root, x.id, "lease")); // lido ANTES de executando (que renova para 4 h)
      reg(`3.8a:token-antigo:${t}`, "CLAIM_LEASE_REQUIRED", await codigo(() => T.transitionTask(x.root, x.id, "executando", { claimToken: x.c.claimLease.token, owner: "exec-a" })));
      reg(`3.8b:token-novo:${t}`, "ACEITA", await codigo(() => T.transitionTask(x.root, x.id, "executando", { claimToken: novo.claimLease.token, owner: "exec-a" })));
      reg(`3.8c:janela-readquirida-5min:${t}`, 5, Math.round((Date.parse(l.expiresAt) - Date.parse(l.createdAt)) / 60000)); }
  }
  { const x = await vencida("32", "T-926", true); avancar(6);
    reg("3.2:julgador-devolveu-vencida", "SEPARACAO_VIOLADA", await codigo(() => T.transitionTask(x.root, x.id, "reivindicada", { ator: "integrador-x" })));
    reg("3.2b:critico-vencida", "SEPARACAO_VIOLADA", await codigo(() => T.transitionTask(x.root, x.id, "reivindicada", { ator: "critico-x" }))); }
  { const x = await vencida("310", "T-927"); 
    await T.transitionTask(x.root, x.id, "executando", { claimToken: x.c.claimLease.token, owner: "exec-a" }); avancar(6);
    reg("3.10a:executando->reivindicada", "INVALID_TRANSITION", await codigo(() => T.transitionTask(x.root, x.id, "reivindicada", { ator: "exec-a" }))); }
  relogio.offset = 0;
  return { aplicaveis: casos.length, refutadas_corretamente: casos.filter((c) => c.ok).length, casos };
}
// M2b: exclusao de OUTROS atores depois do vencimento, e encadeamento do dono
async function m2b(V, base) {
  const T = V.tarefas, out = {};
  relogio.offset = 0;
  { const { root } = raizNova(base, `${V.nome}-m2b`); await ateContextoPronto(V, root, "T-930", "exec-a");
    await T.transitionTask(root, "T-930", "reivindicada", { ator: "exec-a" }); avancar(6);
    out.outro_ator_apos_vencimento = await codigo(() => T.transitionTask(root, "T-930", "reivindicada", { ator: "exec-b" }));
    out.dono_apos_vencimento = await codigo(() => T.transitionTask(root, "T-930", "reivindicada", { ator: "exec-a" }));
    let n = 0; if (out.dono_apos_vencimento === "ACEITA") { try { for (; n < 60; n += 1) { avancar(6); await T.transitionTask(root, "T-930", "reivindicada", { ator: "exec-a" }); } } catch {} }
    out.readquisicoes_encadeadas_do_dono_em_60_tentativas = n; }
  relogio.offset = 0;
  return out;
}

// ---------- M4 ----------
function corpoFuncao(src, nome) {
  const i = src.indexOf(`function ${nome}(`);
  const j = src.indexOf("\n}\n", i);
  return src.slice(i, j + 3);
}
function m4(V, baseArquivo, base) {
  const orig = path.join(base, "tarefas.base.js");
  if (!fs.existsSync(orig)) fs.writeFileSync(orig, fonteBase());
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
  return { tarefas_lidas: tarefas, entradas_em_reivindicada: reiv, seguidas_de_executando: comExecutando, executando_ate_300s: ate5, executando_apos_300s: depois5, seguidas_de_outro_estado: outro, sem_proximo_evento: semProximo, gap_s: { mediana: q(0.5), p90: q(0.9), p99: q(0.99), max: gaps[gaps.length - 1] }, sem_progresso: outro + semProximo };
}

async function main() {
  Date.now = () => agoraReal() + relogio.offset;
  const i = process.argv.indexOf("--saida");
  const saida = i > 0 ? path.resolve(process.argv[i + 1]) : null;
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "t273-"));
  const resultado = { instante: new Date().toISOString(), node: process.version, gaps_min: GAPS, opcoes: {} };
  for (const nome of ["BASE", "R2", "A", "B"]) {
    const V = construir(nome, base);
    const r1 = await m1(V, base);
    const cont = (o) => Object.values(o).filter((x) => x === "chega").length;
    const M1 = { ...r1, pares_que_chegam: cont(r1.P1) + cont(r1.P2), pares_total: 10, P1_chega: cont(r1.P1), P2_chega: cont(r1.P2) };
    if (nome === "R2") { M1.renovador_P1 = cont(r1.P1_renovador); M1.renovador_P2 = cont(r1.P2_renovador); }
    if (nome === "B") { M1.retomador_P1 = cont(r1.P1_renovador); M1.retomador_P2 = cont(r1.P2_renovador); M1.retomador_pares = M1.retomador_P1 + M1.retomador_P2; }
    resultado.opcoes[nome] = { M1, M2: await m2(V, base), M2b: await m2b(V, base), M3: await m3(V, base), M4: m4(V, null, base) };
    if (nome === "B") {
      resultado.opcoes[nome].M3b = await m3b(V, base);
      const vivaPreB = fonteViva().includes("T-277 (OP-935)") ? process.env.T277_BASE_VIVA_PREB : null;
      const orig = vivaPreB || path.join(base, "tarefas.viva-preB.js");
      if (!vivaPreB) fs.writeFileSync(orig, fonteViva());
      const nu = spawnSync("git", ["diff", "--no-index", "--numstat", orig, V.arquivo], { encoding: "utf8" }).stdout.trim().split(/\s+/).slice(0, 2).map(Number);
      const corpo = (src) => { const i = src.indexOf("function exigirSeparacao("); return src.slice(i, src.indexOf("\n}\n", i) + 3); };
      const f1 = path.join(base, "sep-a.txt"), f2 = path.join(base, "sep-b.txt");
      fs.writeFileSync(f1, corpo(fs.readFileSync(orig, "utf8"))); fs.writeFileSync(f2, corpo(fs.readFileSync(V.arquivo, "utf8")));
      const sep = spawnSync("git", ["diff", "--no-index", "--numstat", f1, f2], { encoding: "utf8" }).stdout.trim();
      const linhasAcq = (t) => t.split("\n").filter((l) => l.includes('acquireLease(path.join(directory, "lease")')).join("\n");
      resultado.opcoes[nome].M4_contra_viva_pre_B = { baseline: "tarefas.js vivo antes de B", linhas_adicionadas: nu[0], linhas_removidas: nu[1], total: nu[0] + nu[1], removidas_ou_alteradas_em_exigirSeparacao: sep === "" ? 0 : Number(sep.split(/\s+/)[1]), chamada_acquireLease_inalterada: linhasAcq(fs.readFileSync(orig, "utf8")) === linhasAcq(fs.readFileSync(V.arquivo, "utf8")) };
    }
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
module.exports = { construir, m1, m2, m3, m4, prevalencia, main };
if (require.main === module) main().catch((e) => { process.stderr.write(`${e.stack || e}\n`); process.exitCode = 1; });
