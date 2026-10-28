// research-meta
// id: research.tarefas.t-272.medir-fluxo-t272
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-26
// atualizado_em: 2026-10-26
//
// Mede custo e falhas do fluxo de tarefas (T-272), regras pre-registradas. Somente leitura.
// Executor: cientifico-T272-s1. Node, sem dependencias.
//
// Uso (da raiz do repositorio):
//   node research/tarefas/T-272/outbox/codigo/medir_fluxo_t272.js \
//     --saida research/tarefas/T-272/outbox/tabelas > research/tarefas/T-272/outbox/tabelas/saida_medir_fluxo.txt
//
// Le DIRETO DO DISCO (nao do bundle, ver manifesto-montagem.md): research/tarefas/T-*/eventos/*.md,
// research/tarefas/T-*/tarefa.md, research/oportunidades/OP-*.md (sem .log.md) e
// research/ferramentas/tarefas.js (require, apenas para NEXT e as constantes de TTL).
// Regras e limiares vem de tabelas/pre-registro-regras.json, cujo sha256 e conferido aqui.
"use strict";
function main() {
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const SHA_REGRAS_ESPERADO = "20f61dfda01358b6533a82f871d5051801a2d59f67e9377dca697bed3e5d4e61";
const SHA_PREREG_ESPERADO = "5362856b77bf69b5874fe774897080f26fc972338a5288c0beb62329dfff5cbd";

const args = process.argv.slice(2);
const arg = (n, d) => { const i = args.indexOf("--" + n); return i >= 0 ? args[i + 1] : d; };
const RAIZ_TAREFAS = arg("tarefas", "research/tarefas");
const RAIZ_OPS = arg("ops", "research/oportunidades");
const FERR = arg("tarefas-js", "research/ferramentas/tarefas.js");
const SAIDA = arg("saida", "research/tarefas/T-272/outbox/tabelas");
const REGRAS = arg("regras", path.join(SAIDA, "pre-registro-regras.json"));
const PREREG = arg("prereg", path.join(SAIDA, "pre-registro.txt"));
const ID_PROPRIA = "T-272";

const sha256 = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const shaLF = (file) => sha256(Buffer.from(fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n"), "utf8"));
const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
const mediana = (a) => quantil(a, 0.5);
// quantil tipo 7 (interpolacao linear), declarado
function quantil(a, q) {
  if (!a.length) return null;
  const s = [...a].sort((x, y) => x - y);
  const pos = (s.length - 1) * q, lo = Math.floor(pos), hi = Math.ceil(pos);
  return s[lo] + (s[hi] - s[lo]) * (pos - lo);
}
const r2 = (x) => (x === null || x === undefined ? null : Math.round(x * 100) / 100);
const pct = (a, b) => (b ? r2((100 * a) / b) : null);
const contar = (arr, f) => { const m = {}; for (const x of arr) { const k = f(x); m[k] = (m[k] || 0) + 1; } return m; };
const ordenarObj = (o) => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0]))));

// ---- pre-registro conferido --------------------------------------------------------------
const shaRegras = shaLF(REGRAS), shaPrereg = shaLF(PREREG);
const regras = JSON.parse(fs.readFileSync(REGRAS, "utf8"));
if (shaRegras !== SHA_REGRAS_ESPERADO || shaPrereg !== SHA_PREREG_ESPERADO) {
  console.error(`PRE_REGISTRO_ALTERADO regras=${shaRegras} prereg=${shaPrereg}`);
  process.exit(3);
}
const CORTE_MONTADOR = Date.parse(regras.populacao.corte_montador.match(/\d{4}-\d{2}-\d{2}T[\d:.]+Z/)[0]);
const classes = regras.classes_motivo_devolucao.map((c) => ({ ...c, re: c.regex ? new RegExp(c.regex) : null }));
const sinal = Object.fromEntries(Object.entries(regras.sinalizadores).map(([k, v]) => [k, new RegExp(v)]));
function classificar(motivo) {
  const t = norm(motivo);
  const todas = classes.filter((c) => c.re && c.re.test(t)).map((c) => c.id);
  return { primaria: todas[0] || "OUTRA", todas };
}

// ---- linhagem ----------------------------------------------------------------------------
function linhagemEstrita(rot) {
  let r = norm(rot).replace(/^sub-/, "");
  if (!r) return "(sem-ator)";
  let m;
  if ((m = r.match(/^(agente-\d+)/))) return m[1];
  if ((m = r.match(/^(cientifico|critico|integrador|diretor|planejador|zelador)-(t\d+)(-s\d+)?$/))) return `${m[1]}-${m[2]}`;
  return r;
}
function linhagemGrossa(rot) {
  const r = norm(rot).replace(/^sub-/, "");
  if (!r) return "(sem-ator)";
  const a = r.match(/^(agente-\d+)/);
  if (a) return a[1];
  const p = r.match(/^([a-z]+)/);
  return p ? p[1] : r;
}

// ---- leitura ------------------------------------------------------------------------------
function parseDoc(texto) {
  const t = texto.replace(/\r\n/g, "\n");
  const m = t.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return null;
  const fm = {};
  for (const l of m[1].split("\n")) { const k = l.match(/^([A-Za-z_0-9]+):\s?(.*)$/); if (k) fm[k[1]] = k[2]; }
  return { fm, corpo: m[2], bruto: t };
}
function motivoDe(doc) {
  const m = doc.corpo.match(/## Motivo\s*\n([\s\S]*?)(?=\n## |\s*$)/);
  return (m ? m[1].trim() : (doc.fm.motivo || "")).trim();
}
const lidos = [], ilegiveis = [];
const tarefas = [];
for (const nome of fs.readdirSync(RAIZ_TAREFAS).filter((n) => /^T-\d+$/.test(n)).sort((a, b) => Number(a.slice(2)) - Number(b.slice(2)))) {
  if (nome === ID_PROPRIA) continue;
  const dirEv = path.join(RAIZ_TAREFAS, nome, "eventos");
  const tarefaMd = path.join(RAIZ_TAREFAS, nome, "tarefa.md");
  const t = { id: nome, n: Number(nome.slice(2)), eventos: [], tarefaTexto: "", fm: {} };
  try { const txt = fs.readFileSync(tarefaMd, "utf8"); t.tarefaTexto = txt; lidos.push(tarefaMd); const d = parseDoc(txt); t.fm = d ? d.fm : {}; } catch (e) { ilegiveis.push(tarefaMd); }
  if (fs.existsSync(dirEv)) {
    for (const f of fs.readdirSync(dirEv).filter((x) => x.endsWith(".md")).sort()) {
      const fp = path.join(dirEv, f);
      try {
        const doc = parseDoc(fs.readFileSync(fp, "utf8"));
        if (!doc) { ilegiveis.push(fp); continue; }
        lidos.push(fp);
        t.eventos.push({
          tarefa: nome, seq: Number(doc.fm.sequencia), tipo: doc.fm.tipo_evento, em: Date.parse(doc.fm.ocorrido_em),
          de: doc.fm.estado_anterior || null, para: doc.fm.estado_destino || null, ator: (doc.fm.ator || "").trim() || null,
          motivo: motivoDe(doc), arquivo: fp,
        });
      } catch (e) { ilegiveis.push(fp); }
    }
  }
  t.eventos.sort((a, b) => a.seq - b.seq);
  tarefas.push(t);
}
const ops = [];
for (const f of fs.readdirSync(RAIZ_OPS).filter((x) => /^OP-\d+.*\.md$/.test(x) && !x.endsWith(".log.md")).sort()) {
  const fp = path.join(RAIZ_OPS, f);
  try {
    const txt = fs.readFileSync(fp, "utf8"); lidos.push(fp);
    const doc = parseDoc(txt);
    if (!doc) { ilegiveis.push(fp); continue; }
    const sec = doc.corpo.match(/\n## Oportunidade[ \t]*\n([\s\S]*?)(?=\n## |$)/);
    const secTxt = sec ? sec[1].replace(/<!--[\s\S]*?-->/g, "").trim() : null;
    ops.push({ id: doc.fm.id, estado: doc.fm.estado, tipo: doc.fm.tipo, criado: Date.parse(doc.fm.criado_em), atualizado: Date.parse(doc.fm.atualizado_em), temSecao: !!sec, vazia: sec ? secTxt.length === 0 : null, arquivo: fp, bruto: txt });
  } catch (e) { ilegiveis.push(fp); }
}
const dfs = sha256(Buffer.from([...lidos].sort().join("\n"), "utf8"));

const ferr = require(path.resolve(FERR));
const NEXT = {};
for (const [k, v] of Object.entries(ferr.NEXT)) NEXT[k] = [...v];
const CLAIM_TTL_MS = ferr.CLAIM_TTL_MS, EXEC_TTL_MS = ferr.EXECUCAO_CLAIM_TTL_MS;
const shaFerrLF = shaLF(FERR);

// ---- derivados -----------------------------------------------------------------------------
const todosEv = tarefas.flatMap((t) => t.eventos);
const trans = todosEv.filter((e) => e.tipo === "tarefa.transicao");
const T_total = trans.length;
const limiar = Math.ceil(0.005 * T_total);
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
const pos = (e) => e.em >= CORTE_MONTADOR;
const out = {};
const log = (s = "") => console.log(s);

// cabecalho / denominador
out.denominador = {
  instante_corrida: new Date().toISOString(),
  tarefas_lidas: tarefas.length, excluida_propria: ID_PROPRIA,
  eventos_por_tipo: contar(todosEv, (e) => e.tipo), transicoes: T_total,
  arquivos_lidos: lidos.length, ilegiveis: ilegiveis.length, ilegiveis_lista: ilegiveis,
  maior_ocorrido_em: new Date(Math.max(...todosEv.map((e) => e.em))).toISOString(),
  menor_ocorrido_em: new Date(Math.min(...todosEv.map((e) => e.em))).toISOString(),
  digest_caminhos_lidos: dfs, ops_lidas: ops.length,
  sha256_regras_LF: shaRegras, sha256_prereg_LF: shaPrereg, sha256_tarefas_js_LF: shaFerrLF,
  limiar_material: limiar, motor: `node ${process.version}, fs+RegExp (sem grep)`,
  eventos_transicao_sem_ator: trans.filter((e) => !e.ator).length,
  CLAIM_TTL_MS, EXECUCAO_CLAIM_TTL_MS: EXEC_TTL_MS,
};

// controles positivos de instrumento e de corpus
const controles = [];
for (const c of regras.controles_positivos_de_instrumento) {
  const got = classificar(c.texto).primaria;
  controles.push({ id: c.id, esperado: c.classe_esperada, obtido: got, ok: got === c.classe_esperada });
}
const emConfDev = trans.filter((e) => e.de === "em_conformidade" && e.para === "devolvida");
const emRevConf = trans.filter((e) => e.de === "em_revisao" && e.para === "em_conformidade");
let contig = 0, ncontig = 0, chainViol = [];
for (const t of tarefas) {
  const ok = t.eventos.length && t.eventos[0].tipo === "tarefa.criada" && t.eventos[0].seq === 1 && t.eventos.every((e, i) => e.seq === i + 1);
  if (ok) contig++; else ncontig++;
  let prev = null;
  for (const e of t.eventos) {
    if (e.tipo === "tarefa.criada") prev = "criada";
    else if (e.tipo === "tarefa.transicao") { if (prev && e.de !== prev) chainViol.push(`${t.id}#${e.seq}:${prev}!=${e.de}`); prev = e.para; }
  }
}
controles.push({ id: "CC-devolucoes-visiveis", ok: emConfDev.length >= 1, valor: emConfDev.length });
controles.push({ id: "CC-degrau-critico-visivel", ok: emRevConf.length >= 1, valor: emRevConf.length });
controles.push({ id: "CC-sequencias-contiguas", ok: ncontig === 0, valor: { contiguas: contig, nao: ncontig } });
controles.push({ id: "CC-NEXT-tem-em_conformidade->devolvida", ok: NEXT.em_conformidade.includes("devolvida") });
out.controles = controles;
out.cadeia_estado_violacoes = { n: chainViol.length, amostra: chainViol.slice(0, 15) };

// M1 por tarefa
const fechadas = tarefas.filter((t) => { const ts = t.eventos.filter((e) => e.tipo === "tarefa.transicao"); return ts.length && TERMINAIS.has(ts[ts.length - 1].para); });
const durH = (t) => { const ts = t.eventos; return (ts[ts.length - 1].em - ts[0].em) / 36e5; };
const nTr = (t) => t.eventos.filter((e) => e.tipo === "tarefa.transicao").length;
const ultDest = (t) => { const ts = t.eventos.filter((e) => e.tipo === "tarefa.transicao"); return ts[ts.length - 1].para; };
out.por_tarefa_fechada = {
  n_fechadas: fechadas.length, n_nao_fechadas: tarefas.length - fechadas.length,
  destino_final: contar(fechadas, ultDest),
  transicoes_mediana: mediana(fechadas.map(nTr)), transicoes_p90: quantil(fechadas.map(nTr), 0.9),
  horas_mediana: r2(mediana(fechadas.map(durH))), horas_p90: r2(quantil(fechadas.map(durH), 0.9)),
  concluidas: (() => { const c = fechadas.filter((t) => ultDest(t) === "concluida"); return { n: c.length, transicoes_mediana: mediana(c.map(nTr)), horas_mediana: r2(mediana(c.map(durH))) }; })(),
};

// par origem->destino
const pares = contar(trans, (e) => `${e.de}->${e.para}`);
const paresPos = contar(trans.filter(pos), (e) => `${e.de}->${e.para}`);
out.pares_transicao = ordenarObj(pares);
out.pares_transicao_pos_montador = ordenarObj(paresPos);
out.transicoes_pos_montador = trans.filter(pos).length;
out.transicoes_pre_montador = trans.filter((e) => !pos(e)).length;

// espera por estado (tempo no estado de origem ate a transicao)
const espera = {};
for (const t of tarefas) {
  let anterior = null;
  for (const e of t.eventos) {
    if (e.tipo === "tarefa.transicao" && anterior !== null) {
      const h = (e.em - anterior) / 36e5;
      (espera[e.de] = espera[e.de] || []).push(h);
    }
    anterior = e.em;
  }
}
out.espera_horas_por_estado_de_origem = Object.fromEntries(Object.entries(espera).map(([k, v]) => [k, { n: v.length, mediana: r2(mediana(v)), p90: r2(quantil(v, 0.9)), soma: r2(v.reduce((a, b) => a + b, 0)) }]).sort((a, b) => b[1].soma - a[1].soma));

// M montagem/reivindicacao
const S1 = new Set(["contexto_pendente", "montando_contexto", "contexto_pronto", "reivindicada"]);
const S2 = new Set([...S1, "executando"]);
out.montagem_reivindicacao = {
  definicao_primaria: [...S1], transicoes_S1: trans.filter((e) => S1.has(e.para)).length, pct_S1: pct(trans.filter((e) => S1.has(e.para)).length, T_total),
  S1_pos_montador: trans.filter((e) => pos(e) && S1.has(e.para)).length, pct_S1_pos_montador: pct(trans.filter((e) => pos(e) && S1.has(e.para)).length, out.transicoes_pos_montador),
  definicao_sensibilidade_S2: [...S2], transicoes_S2: trans.filter((e) => S2.has(e.para)).length,
  por_destino: contar(trans.filter((e) => S2.has(e.para)), (e) => e.para),
  por_destino_pos_montador: contar(trans.filter((e) => pos(e) && S2.has(e.para)), (e) => e.para),
  nota: "o 1437 do arquiteto nao diz qual conjunto usou; S1 e S2 sao reportados lado a lado",
};

// ---- B: contexto_pronto -> reivindicada ------------------------------------------------------
const paresB = [];
for (const t of tarefas) {
  const ts = t.eventos.filter((e) => e.tipo === "tarefa.transicao");
  for (let i = 0; i < ts.length; i++) {
    const e = ts[i];
    if (e.para === "reivindicada" && e.de === "contexto_pronto") {
      // ator que assinou contexto_pronto = ultimo evento com para == contexto_pronto antes
      let cp = null; for (let j = i - 1; j >= 0; j--) if (ts[j].para === "contexto_pronto") { cp = ts[j]; break; }
      paresB.push({ tarefa: t.id, seq: e.seq, em: e.em, pos: pos(e), atorCP: cp && cp.ator, atorReiv: e.ator, horas: cp ? (e.em - cp.em) / 36e5 : null });
    }
  }
}
const B = (arr) => ({
  n: arr.length,
  mesmo_rotulo: arr.filter((x) => x.atorCP && x.atorCP === x.atorReiv).length,
  mesma_linhagem_estrita: arr.filter((x) => x.atorCP && x.atorReiv && linhagemEstrita(x.atorCP) === linhagemEstrita(x.atorReiv)).length,
  mesma_linhagem_grossa: arr.filter((x) => x.atorCP && x.atorReiv && linhagemGrossa(x.atorCP) === linhagemGrossa(x.atorReiv)).length,
  linhagem_estrita_diferente: arr.filter((x) => x.atorCP && x.atorReiv && linhagemEstrita(x.atorCP) !== linhagemEstrita(x.atorReiv)).length,
  sem_ator_em_algum: arr.filter((x) => !x.atorCP || !x.atorReiv).length,
  horas_mediana_cp_ate_reiv: r2(mediana(arr.filter((x) => x.horas !== null).map((x) => x.horas))),
});
out.B_contexto_pronto_para_reivindicada = { todos: B(paresB), pos_montador: B(paresB.filter((x) => x.pos)), pre_montador: B(paresB.filter((x) => !x.pos)) };
out.B_ator_diferente_pos_montador_lista = paresB.filter((x) => x.pos && x.atorCP && x.atorReiv && linhagemEstrita(x.atorCP) !== linhagemEstrita(x.atorReiv)).map((x) => `${x.tarefa}#${x.seq} ${x.atorCP} -> ${x.atorReiv} (${new Date(x.em).toISOString()})`);
// reivindicada -> executando
const re = [];
for (const t of tarefas) {
  const ts = t.eventos.filter((e) => e.tipo === "tarefa.transicao");
  for (let i = 1; i < ts.length; i++) if (ts[i].de === "reivindicada" && ts[i].para === "executando") {
    // evento anterior que entrou em reivindicada
    let r = null; for (let j = i - 1; j >= 0; j--) if (ts[j].para === "reivindicada") { r = ts[j]; break; }
    if (r) re.push({ tarefa: t.id, seq: ts[i].seq, ms: ts[i].em - r.em, mesmo: r.ator && ts[i].ator ? linhagemEstrita(r.ator) === linhagemEstrita(ts[i].ator) : null, pos: pos(ts[i]), de: r.de });
  }
}
const reB = (arr) => ({ n: arr.length, acima_TTL_claim: arr.filter((x) => x.ms > CLAIM_TTL_MS).length, pct_acima: pct(arr.filter((x) => x.ms > CLAIM_TTL_MS).length, arr.length), mediana_s: r2(mediana(arr.map((x) => x.ms / 1000))), p90_s: r2(quantil(arr.map((x) => x.ms / 1000), 0.9)), acima_TTL_e_ator_estrito_diferente: arr.filter((x) => x.ms > CLAIM_TTL_MS && x.mesmo === false).length });
out.B_reivindicada_para_executando = { todos: reB(re), pos_montador: reB(re.filter((x) => x.pos)), a_partir_de_contexto_pronto: reB(re.filter((x) => x.de === "contexto_pronto")), a_partir_de_devolvida: reB(re.filter((x) => x.de === "devolvida")) };
const reivSaidas = contar(trans.filter((e) => e.de === "reivindicada"), (e) => e.para);
out.B_saidas_de_reivindicada = reivSaidas;
const blLease = trans.filter((e) => e.para === "bloqueada" && sinal.lease_bloqueio.test(norm(e.motivo)));
out.B_bloqueios_motivo_lease = { n: blLease.length, tarefas_distintas: [...new Set(blLease.map((e) => e.tarefa))], lista: blLease.map((e) => `${e.tarefa}#${e.seq} ${e.de}->bloqueada ${e.motivo.slice(0, 140).replace(/\s+/g, " ")}`) };
const U_B = out.B_contexto_pronto_para_reivindicada.pos_montador.mesma_linhagem_estrita;

// ---- devolucoes --------------------------------------------------------------------------------
const devs = [];
for (const t of tarefas) {
  const ts = t.eventos.filter((e) => e.tipo === "tarefa.transicao");
  for (let i = 0; i < ts.length; i++) {
    const e = ts[i];
    if (e.para !== "devolvida") continue;
    const c = classificar(e.motivo);
    let critFech = null; for (let j = i - 1; j >= 0; j--) if (ts[j].de === "em_revisao" && ts[j].para === "em_conformidade") { critFech = ts[j]; break; }
    let prox = null, passos = 0; for (let j = i + 1; j < ts.length; j++) { passos++; if (ts[j].para === "em_conformidade") { prox = ts[j]; break; } }
    devs.push({
      tarefa: t.id, n: t.n, seq: e.seq, de: e.de, ator: e.ator, em: e.em, pos: pos(e), motivo: e.motivo,
      primaria: c.primaria, todas: c.todas,
      repasse: sinal.repasse_achado.test(norm(e.motivo)),
      critFechSemBloq: critFech ? sinal.critico_sem_bloqueante.test(norm(critFech.motivo)) : null,
      critFechAtor: critFech && critFech.ator,
      laco_transicoes_ate_proximo_em_conformidade: prox ? passos : null, laco_horas: prox ? (prox.em - e.em) / 36e5 : null,
    });
  }
}
const retrocessos = trans.filter((e) => e.para === "resultado_entregue" && e.de !== "executando");
out.devolucoes = {
  total_para_devolvida: devs.length, por_estado_origem: contar(devs, (d) => d.de), pos_montador: devs.filter((d) => d.pos).length,
  por_faixa_de_tarefa: contar(devs, (d) => (d.n < 100 ? "T-001..099" : d.n < 200 ? "T-100..199" : "T-200+")),
  tarefas_distintas: new Set(devs.map((d) => d.tarefa)).size,
  tarefas_que_chegaram_a_em_conformidade: new Set(trans.filter((e) => e.para === "em_conformidade").map((e) => e.tarefa)).size,
  retrocessos_legados_para_resultado_entregue_fora_de_executando: { n: retrocessos.length, pares: contar(retrocessos, (e) => `${e.de}->${e.para}`) },
  de_em_revisao: devs.filter((d) => d.de === "em_revisao").length,
  controle_positivo_degrau_em_revisao_visivel: emRevConf.length,
};
out.devolucoes.laco = { n: devs.filter((d) => d.laco_transicoes_ate_proximo_em_conformidade !== null).length, transicoes_mediana: mediana(devs.filter((d) => d.laco_transicoes_ate_proximo_em_conformidade !== null).map((d) => d.laco_transicoes_ate_proximo_em_conformidade)), horas_mediana: r2(mediana(devs.filter((d) => d.laco_horas !== null).map((d) => d.laco_horas))), horas_p90: r2(quantil(devs.filter((d) => d.laco_horas !== null).map((d) => d.laco_horas), 0.9)) };
out.devolucoes.classes_primaria = ordenarObj(contar(devs, (d) => d.primaria));
const multi = {}; for (const d of devs) for (const c of d.todas) multi[c] = (multi[c] || 0) + 1;
out.devolucoes.classes_multirotulo = ordenarObj(multi);
out.devolucoes.classes_primaria_pos_montador = ordenarObj(contar(devs.filter((d) => d.pos), (d) => d.primaria));
out.devolucoes.classes_por_faixa = Object.fromEntries(["T-001..099", "T-100..199", "T-200+"].map((f) => [f, ordenarObj(contar(devs.filter((d) => (d.n < 100 ? "T-001..099" : d.n < 200 ? "T-100..199" : "T-200+") === f), (d) => d.primaria))]));
out.devolucoes.repasse_achado = { n: devs.filter((d) => d.repasse).length, por_faixa: contar(devs.filter((d) => d.repasse), (d) => (d.n < 100 ? "T-001..099" : d.n < 200 ? "T-100..199" : "T-200+")), T200_total: devs.filter((d) => d.n >= 200).length, T200_repasse: devs.filter((d) => d.n >= 200 && d.repasse).length };
out.devolucoes.sem_ator = devs.filter((d) => !d.ator).length;

// A
const elegA = devs.filter((d) => d.de === "em_conformidade" && d.repasse && d.critFechSemBloq === true);
out.A = {
  elegiveis: elegA.length, U_A: elegA.length, limiar, atinge_limiar: elegA.length >= limiar,
  repasse_total: devs.filter((d) => d.repasse).length,
  repasse_e_critico_fechou_sem_bloqueante: elegA.length,
  repasse_mas_fechamento_do_critico_nao_declara_ausencia_de_bloqueante: devs.filter((d) => d.repasse && d.critFechSemBloq === false).length,
  repasse_sem_fechamento_do_critico_localizado: devs.filter((d) => d.repasse && d.critFechSemBloq === null).length,
  elegiveis_por_classe_primaria: ordenarObj(contar(elegA, (d) => d.primaria)),
  elegiveis_pos_montador: elegA.filter((d) => d.pos).length,
  laco_do_integrador_ate_proximo_em_conformidade_transicoes_mediana: mediana(elegA.filter((d) => d.laco_transicoes_ate_proximo_em_conformidade !== null).map((d) => d.laco_transicoes_ate_proximo_em_conformidade)),
  mesmo_ator_critico_e_integrador_nos_elegiveis: elegA.filter((d) => d.critFechAtor && d.ator && linhagemEstrita(d.critFechAtor) === linhagemEstrita(d.ator)).length,
};

// ---- C: falhou -----------------------------------------------------------------------------------
const falhou = trans.filter((e) => e.para === "falhou");
const rotuloPapel = (a) => { if (!a) return "(sem-ator)"; const r = norm(a); const m = r.match(/^(cientifico|critico|integrador|diretor|planejador|zelador)-t\d+/); if (m) return m[1] + "(rotulo-de-papel)"; if (/^(sub-)?agente-\d+/.test(r)) return "agente-N(rotulo-legado)"; return "outro(" + linhagemGrossa(a) + ")"; };
out.C_falhou = {
  total: falhou.length, por_estado_origem: contar(falhou, (e) => e.de), por_rotulo_do_ator: ordenarObj(contar(falhou, (e) => rotuloPapel(e.ator))),
  por_origem_x_rotulo: ordenarObj(contar(falhou, (e) => `${e.de} | ${rotuloPapel(e.ator)}`)),
  pos_montador: falhou.filter(pos).length,
  motivo_cita_criterio_de_morte: falhou.filter((e) => sinal.criterio_de_morte_em_falhou.test(norm(e.motivo))).length,
  criterio_de_morte_por_origem: contar(falhou.filter((e) => sinal.criterio_de_morte_em_falhou.test(norm(e.motivo))), (e) => e.de),
  criterio_de_morte_de_em_revisao_pos_montador: falhou.filter((e) => pos(e) && e.de === "em_revisao" && sinal.criterio_de_morte_em_falhou.test(norm(e.motivo))).length,
};
const blFalhou = trans.filter((e) => e.para === "bloqueada" && (sinal.criterio_de_morte_em_falhou.test(norm(e.motivo)) || /\bfalhou\b/.test(norm(e.motivo))));
out.C_bloqueios_que_citam_falhou_ou_criterio_de_morte = { n: blFalhou.length, tarefas: [...new Set(blFalhou.map((e) => e.tarefa))], lista: blFalhou.map((e) => `${e.tarefa}#${e.seq} ${e.de}->bloqueada ${e.motivo.slice(0, 160).replace(/\s+/g, " ")}`) };
out.C_U = -out.C_falhou.criterio_de_morte_de_em_revisao_pos_montador;

// ---- D / E: OPs -------------------------------------------------------------------------------------
const agora = Date.parse(out.denominador.instante_corrida);
const dias = (x) => (agora - x) / 864e5;
out.OPs = {
  total: ops.length, por_estado: ordenarObj(contar(ops, (o) => o.estado)), por_tipo: ordenarObj(contar(ops, (o) => o.tipo)),
};
const aceitas = ops.filter((o) => o.estado === "aceita");
const idadeC = aceitas.map((o) => dias(o.criado)).filter(Number.isFinite), idadeA = aceitas.map((o) => dias(o.atualizado)).filter(Number.isFinite);
out.OPs.aceitas = {
  n: aceitas.length, idade_dias_desde_criado_em: { min: r2(Math.min(...idadeC)), mediana: r2(mediana(idadeC)), p90: r2(quantil(idadeC, 0.9)), max: r2(Math.max(...idadeC)), acima_de_14: idadeC.filter((x) => x > 14).length },
  idade_dias_desde_atualizado_em: { min: r2(Math.min(...idadeA)), mediana: r2(mediana(idadeA)), acima_de_14: idadeA.filter((x) => x > 14).length },
  nota: "idade desde a ACEITACAO nao e medivel por front matter; criado_em e atualizado_em sao proxies, nao a data do aceite",
};
// origem de tarefa -> OP
const origemRe = /oportunidade de origem[^\n]*?(OP-\d+)/i;
const mapOP = Object.fromEntries(ops.map((o) => [o.id, o]));
const comOrigem = [];
for (const t of tarefas) {
  const m = t.tarefaTexto.match(origemRe);
  if (m) comOrigem.push({ tarefa: t.id, op: m[1], opEstado: mapOP[m[1]] ? mapOP[m[1]].estado : "(OP nao encontrada)", fim: (() => { const ts = t.eventos.filter((e) => e.tipo === "tarefa.transicao"); return ts.length ? ts[ts.length - 1].para : "criada"; })() });
}
out.D_origem = {
  tarefas_total: tarefas.length, tarefas_com_frase_oportunidade_de_origem: comOrigem.length,
  matriz_estado_da_OP: ordenarObj(contar(comOrigem, (x) => x.opEstado)),
  matriz_estado_da_OP_x_estado_final_da_tarefa: ordenarObj(contar(comOrigem, (x) => `${x.opEstado} | tarefa ${x.fim}`)),
  descompasso_OP_aberta_ou_aceita: comOrigem.filter((x) => x.opEstado === "aberta" || x.opEstado === "aceita").map((x) => `${x.tarefa}->${x.op}(${x.opEstado}; tarefa ${x.fim})`),
  tarefa_concluida_com_OP_ainda_em_tarefa: comOrigem.filter((x) => x.fim === "concluida" && x.opEstado === "em_tarefa").map((x) => `${x.tarefa}->${x.op}`),
};
out.D1 = { U: out.D_origem.descompasso_OP_aberta_ou_aceita.length, limiar_regra: 5, atinge: out.D_origem.descompasso_OP_aberta_ou_aceita.length >= 5 };
out.D2 = { U: 0, regra: "U = 0 por construcao (pre-registro); idades em OPs.aceitas" };

const vazias = ops.filter((o) => o.vazia === true);
out.E = {
  ops_total: ops.length, sem_secao_Oportunidade: ops.filter((o) => !o.temSecao).length, vazias: vazias.length, vazias_por_estado: ordenarObj(contar(vazias, (o) => o.estado)),
  vazias_por_tipo: ordenarObj(contar(vazias, (o) => o.tipo)),
  vazias_criadas_por_mes: ordenarObj(contar(vazias, (o) => new Date(o.criado).toISOString().slice(0, 7))),
  vazias_lista: vazias.map((o) => `${o.id} ${o.estado} ${new Date(o.criado).toISOString().slice(0, 10)}`),
  U_E: vazias.filter((o) => o.estado === "aberta" || o.estado === "aceita").length,
  controle_positivo_secao_nao_vazia: ops.filter((o) => o.vazia === false).length,
};

// ---- F ----------------------------------------------------------------------------------------
const fl = trans.filter((e) => sinal.hash_crlf_refresh_em_transicao.test(norm(e.motivo)));
const crlfSo = trans.filter((e) => /crlf/.test(norm(e.motivo)));
const hashDevs = devs.filter((d) => d.primaria === "HASH_BUNDLE");
const arqMencao = (re) => {
  const f = { eventos: 0, tarefa_md: 0, ops: 0 };
  for (const t of tarefas) { if (re.test(t.tarefaTexto)) f.tarefa_md++; }
  for (const e of todosEv) { try { if (re.test(fs.readFileSync(e.arquivo, "utf8"))) f.eventos++; } catch (x) {} }
  for (const o of ops) if (re.test(o.bruto)) f.ops++;
  f.total = f.eventos + f.tarefa_md + f.ops; return f;
};
out.F = {
  transicoes_com_hash_crlf_refresh_no_motivo: fl.length, tarefas_distintas: new Set(fl.map((e) => e.tarefa)).size,
  transicoes_que_citam_crlf: crlfSo.length, tarefas_que_citam_crlf: new Set(crlfSo.map((e) => e.tarefa)).size,
  por_estado_destino: ordenarObj(contar(fl, (e) => e.para)),
  devolucoes_classe_HASH_BUNDLE: hashDevs.length, tarefas_com_devolucao_HASH_BUNDLE: new Set(hashDevs.map((d) => d.tarefa)).size,
  arquivos_que_mencionam_HASH_MISMATCH_ou_CRLF_case_sensitive_escopo_tarefas_eventos_e_OPs: arqMencao(/HASH_MISMATCH|CRLF/),
  arquivos_que_mencionam_HASH_MISMATCH: arqMencao(/HASH_MISMATCH/), arquivos_que_mencionam_CRLF: arqMencao(/CRLF/),
  U_F_tarefas: new Set(fl.map((e) => e.tarefa)).size,
  nota_escopo: "o 73 do arquiteto nao declara escopo; esta contagem cobre eventos, tarefa.md e OP-*.md sem .log.md",
};

// ---- G --------------------------------------------------------------------------------------------
const CLASSES_G = new Set(classes.filter((c) => c.mapeia_candidata === "G").map((c) => c.id));
const devG = devs.filter((d) => CLASSES_G.has(d.primaria));
const exec1 = (tid) => { const t = tarefas.find((x) => x.id === tid); const e = t.eventos.find((x) => x.para === "executando"); return e && e.ator ? linhagemEstrita(e.ator) : "(?)"; };
const recorr = {};
for (const c of CLASSES_G) { const dc = devs.filter((d) => d.primaria === c); recorr[c] = { devolucoes: dc.length, tarefas_distintas: new Set(dc.map((d) => d.tarefa)).size, executores_distintos_linhagem_estrita: new Set(dc.map((d) => exec1(d.tarefa))).size }; }
const terc = (arr) => { const s = [...arr].sort((a, b) => a.n - b.n); return s; };
const ids = tarefas.map((t) => t.n); const q1 = quantil(ids, 1 / 3), q2 = quantil(ids, 2 / 3);
const entreguesPorFaixa = (lo, hi) => tarefas.filter((t) => t.n > lo && t.n <= hi && t.eventos.some((e) => e.para === "resultado_entregue")).length;
const devPorFaixa = (lo, hi) => new Set(devs.filter((d) => d.n > lo && d.n <= hi).map((d) => d.tarefa)).size;
out.G = {
  U_G: devG.length, pct_das_devolucoes: pct(devG.length, devs.length), limiar, classes_mapeadas: [...CLASSES_G],
  recorrencia_por_classe: recorr,
  classes_com_ao_menos_3_tarefas_distintas: Object.entries(recorr).filter(([, v]) => v.tarefas_distintas >= 3).map(([k]) => k),
  atinge_regra: devG.length >= limiar && pct(devG.length, devs.length) >= 40 && Object.values(recorr).filter((v) => v.tarefas_distintas >= 3).length >= 3,
  taxa_tarefas_com_devolucao_por_tarefa_que_entregou: {
    tercil_1: { corte: `T<=${Math.round(q1)}`, entregaram: entreguesPorFaixa(0, q1), com_devolucao: devPorFaixa(0, q1) },
    tercil_2: { corte: `T<=${Math.round(q2)}`, entregaram: entreguesPorFaixa(q1, q2), com_devolucao: devPorFaixa(q1, q2) },
    tercil_3: { corte: `T>${Math.round(q2)}`, entregaram: entreguesPorFaixa(q2, 1e9), com_devolucao: devPorFaixa(q2, 1e9) },
  },
  custo_do_laco_por_devolucao: out.devolucoes.laco,
};

// ---- regras de decisao: ganho ----------------------------------------------------------------------------
out.decisao_ganho = {
  limiar_material: limiar, T_total,
  A: { U: out.A.U_A, atinge: out.A.U_A >= limiar },
  B: { U: U_B, atinge: U_B >= limiar },
  C: { U: out.C_U, bloqueios_que_citam: out.C_bloqueios_que_citam_falhou_ou_criterio_de_morte.n, atinge: out.C_U >= 0 && out.C_bloqueios_que_citam_falhou_ou_criterio_de_morte.tarefas.length >= 3 },
  D1: { U: out.D1.U, atinge: out.D1.atinge }, D2: { U: 0, atinge: false },
  E: { U: out.E.U_E, atinge: out.E.U_E >= 5, nota: "mais a leitura de oportunidades.js (regra do pre-registro)" },
  F: { U: out.F.U_F_tarefas, atinge: out.F.U_F_tarefas >= 10 && out.F.tarefas_que_citam_crlf >= 5 },
  G: { U: out.G.U_G, atinge: out.G.atinge_regra },
};

// ---- amostras -----------------------------------------------------------------------------------------
const linhasAmostra = [];
const porClasse = {};
for (const d of devs) (porClasse[d.primaria] = porClasse[d.primaria] || []).push(d);
for (const c of classes) {
  const lista = (porClasse[c.id] || []).sort((a, b) => a.n - b.n || a.seq - b.seq);
  linhasAmostra.push(`=== ${c.id} (prioridade ${c.prioridade}): ${lista.length} devolucoes; regex: ${c.regex}`);
  const k = c.id === "OUTRA" ? Math.min(lista.length, 15) : Math.min(lista.length, 5);
  for (let i = 0; i < k; i++) {
    const d = lista[Math.floor((i * lista.length) / k)];
    linhasAmostra.push(`  - ${d.tarefa}#${d.seq} ${d.de}->devolvida ator=${d.ator} multi=[${d.todas.join(",")}] repasse=${d.repasse}\n    ${d.motivo.replace(/\s+/g, " ").slice(0, 320)}`);
  }
}
fs.writeFileSync(path.join(SAIDA, "amostras_classes.txt"), linhasAmostra.join("\n") + "\n");
fs.writeFileSync(path.join(SAIDA, "devolucoes.tsv"), ["tarefa\tseq\tde\tator\tpos_montador\tprimaria\ttodas\trepasse\tcrit_fechou_sem_bloq\tlaco_transicoes\tlaco_horas\tmotivo_240"].concat(devs.map((d) => [d.tarefa, d.seq, d.de, d.ator, d.pos, d.primaria, d.todas.join("|"), d.repasse, d.critFechSemBloq, d.laco_transicoes_ate_proximo_em_conformidade, d.laco_horas === null ? "" : r2(d.laco_horas), d.motivo.replace(/\s+/g, " ").slice(0, 240)].join("\t"))).join("\n") + "\n");
fs.writeFileSync(path.join(SAIDA, "pares_transicao.tsv"), "par\tn_total\tn_pos_montador\n" + Object.keys(out.pares_transicao).map((k) => `${k}\t${pares[k]}\t${paresPos[k] || 0}`).join("\n") + "\n");
fs.writeFileSync(path.join(SAIDA, "espera_por_estado.tsv"), "estado_origem\tn\tmediana_h\tp90_h\tsoma_h\n" + Object.entries(out.espera_horas_por_estado_de_origem).map(([k, v]) => `${k}\t${v.n}\t${v.mediana}\t${v.p90}\t${v.soma}`).join("\n") + "\n");
fs.writeFileSync(path.join(SAIDA, "medicao_t272.json"), JSON.stringify(out, null, 2) + "\n");

// ---- stdout ------------------------------------------------------------------------------------------------
log("# medir_fluxo_t272.js — saida integral em tabelas/medicao_t272.json; resumo abaixo");
log(JSON.stringify(out.denominador, null, 2));
log("## controles"); log(JSON.stringify(out.controles));
log("## cadeia_estado_violacoes"); log(JSON.stringify(out.cadeia_estado_violacoes));
for (const k of ["por_tarefa_fechada", "pares_transicao", "pares_transicao_pos_montador", "espera_horas_por_estado_de_origem", "montagem_reivindicacao", "B_contexto_pronto_para_reivindicada", "B_ator_diferente_pos_montador_lista", "B_reivindicada_para_executando", "B_saidas_de_reivindicada", "B_bloqueios_motivo_lease", "devolucoes", "A", "C_falhou", "C_bloqueios_que_citam_falhou_ou_criterio_de_morte", "C_U", "OPs", "D_origem", "D1", "D2", "E", "F", "G", "decisao_ganho"]) { log(`## ${k}`); log(JSON.stringify(out[k], null, 2)); }
const falhas = controles.filter((c) => !c.ok);
if (falhas.length) { console.error("CONTROLE_FALHOU " + JSON.stringify(falhas)); process.exit(4); }

}

if (require.main === module) main();
module.exports = { main };
