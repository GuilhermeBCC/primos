// research-meta
// id: research.tarefas.t-272.medir-poshoc-t272
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-26
// atualizado_em: 2026-10-26
//
// Medicoes POS-HOC e EXPLORATORIAS de T-272, rodadas depois de ver a saida de medir_fluxo_t272.js. Somente leitura.
// Executor: cientifico-T272-s1. Node, sem dependencias.
// Nada aqui altera um veredito pre-registrado: so o qualifica ou aponta limite do instrumento.
//
// Uso (da raiz): node research/tarefas/T-272/outbox/codigo/medir_poshoc_t272.js \
//   --saida research/tarefas/T-272/outbox/tabelas > research/tarefas/T-272/outbox/tabelas/saida_poshoc.txt
"use strict";
function main() {
const fs = require("fs");
const path = require("path");
const args = process.argv.slice(2);
const arg = (n, d) => { const i = args.indexOf("--" + n); return i >= 0 ? args[i + 1] : d; };
const RT = "research/tarefas", RO = "research/oportunidades", SAIDA = arg("saida", "research/tarefas/T-272/outbox/tabelas");
const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
function quantil(a, q) { if (!a.length) return null; const s = [...a].sort((x, y) => x - y); const p = (s.length - 1) * q, lo = Math.floor(p), hi = Math.ceil(p); return s[lo] + (s[hi] - s[lo]) * (p - lo); }
const r2 = (x) => (x === null ? null : Math.round(x * 100) / 100);
const contar = (arr, f) => { const m = {}; for (const x of arr) { const k = f(x); m[k] = (m[k] || 0) + 1; } return Object.fromEntries(Object.entries(m).sort((a, b) => b[1] - a[1])); };
function parseDoc(t0) { const t = t0.replace(/\r\n/g, "\n"); const m = t.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/); if (!m) return null; const fm = {}; for (const l of m[1].split("\n")) { const k = l.match(/^([A-Za-z_0-9]+):\s?(.*)$/); if (k) fm[k[1]] = k[2]; } return { fm, corpo: m[2] }; }
const motivoDe = (d) => { const m = d.corpo.match(/## Motivo\s*\n([\s\S]*?)(?=\n## |\s*$)/); return (m ? m[1].trim() : (d.fm.motivo || "")).trim(); };

const tarefas = [];
for (const n of fs.readdirSync(RT).filter((x) => /^T-\d+$/.test(x) && x !== "T-272")) {
  const t = { id: n, n: Number(n.slice(2)), ev: [], md: fs.readFileSync(path.join(RT, n, "tarefa.md"), "utf8") };
  const d = path.join(RT, n, "eventos");
  for (const f of fs.readdirSync(d).filter((x) => x.endsWith(".md")).sort()) {
    const doc = parseDoc(fs.readFileSync(path.join(d, f), "utf8"));
    t.ev.push({ tarefa: n, seq: Number(doc.fm.sequencia), tipo: doc.fm.tipo_evento, em: Date.parse(doc.fm.ocorrido_em), de: doc.fm.estado_anterior, para: doc.fm.estado_destino, ator: (doc.fm.ator || "").trim() || null, motivo: motivoDe(doc), fm: doc.fm });
  }
  t.ev.sort((a, b) => a.seq - b.seq); tarefas.push(t);
}
const trans = tarefas.flatMap((t) => t.ev.filter((e) => e.tipo === "tarefa.transicao"));
const out = {};
const CORTE = Date.parse("2026-08-25T00:00:00.000Z");

// ---- P1/P2: classificacao v2 (primeiros 240 caracteres do motivo) -----------------------------------
const regras = JSON.parse(fs.readFileSync(path.join(SAIDA, "pre-registro-regras.json"), "utf8"));
const classes = regras.classes_motivo_devolucao.map((c) => ({ ...c, re: c.regex ? new RegExp(c.regex) : null }));
const cls = (txt) => { const t = norm(txt); const todas = classes.filter((c) => c.re && c.re.test(t)).map((c) => c.id); return { primaria: todas[0] || "OUTRA", todas }; };
const devs = trans.filter((e) => e.para === "devolvida").map((e) => { const v1 = cls(e.motivo), v2 = cls(e.motivo.slice(0, 240)); return { ...e, n: Number(e.tarefa.slice(2)), v1: v1.primaria, v1todas: v1.todas, v2: v2.primaria }; });
const G = new Set(classes.filter((c) => c.mapeia_candidata === "G").map((c) => c.id));
const pg = (arr, f) => arr.filter(f).length;
out.P1_classificacao_v2_poshoc = {
  aviso: "POS-HOC: motivo cortado em 240 caracteres antes de classificar, porque o motivo longo do integrador lista os itens que PASSARAM (sha256, bundle, linguagem epistemologica) e contamina a classe primaria da v1",
  n: devs.length, v1_primaria: contar(devs, (d) => d.v1), v2_primaria: contar(devs, (d) => d.v2),
  concordancia_v1_v2_classe_primaria: pg(devs, (d) => d.v1 === d.v2),
  G_share_v1_primaria_pct: r2((100 * pg(devs, (d) => G.has(d.v1))) / devs.length),
  G_share_v1_qualquer_rotulo_pct: r2((100 * pg(devs, (d) => d.v1todas.some((c) => G.has(c)))) / devs.length), G_n_v1_qualquer_rotulo: pg(devs, (d) => d.v1todas.some((c) => G.has(c))),
  G_share_v2_primaria_pct: r2((100 * pg(devs, (d) => G.has(d.v2))) / devs.length), G_n_v2: pg(devs, (d) => G.has(d.v2)),
  coorte_T200mais: (() => { const c = devs.filter((d) => d.n >= 200); return { n: c.length, G_v1_primaria: pg(c, (d) => G.has(d.v1)), G_v1_qualquer_rotulo: pg(c, (d) => d.v1todas.some((x) => G.has(x))), G_v2_primaria: pg(c, (d) => G.has(d.v2)), v1_primaria: contar(c, (d) => d.v1), v2_primaria: contar(c, (d) => d.v2) }; })(),
  coorte_T100_199: (() => { const c = devs.filter((d) => d.n >= 100 && d.n < 200); return { n: c.length, v1_primaria: contar(c, (d) => d.v1) }; })(),
};

// ---- P6: A estrito (excluir classes de rito) --------------------------------------------------------------
const RITO = new Set(["HASH_BUNDLE", "CABECALHO_HISTORICO", "PROCESSO_ESTADO"]);
const repasse = new RegExp(regras.sinalizadores.repasse_achado), semBloq = new RegExp(regras.sinalizadores.critico_sem_bloqueante);
let eleg = [];
for (const t of tarefas) {
  const ts = t.ev.filter((e) => e.tipo === "tarefa.transicao");
  ts.forEach((e, i) => {
    if (e.para !== "devolvida" || e.de !== "em_conformidade" || !repasse.test(norm(e.motivo))) return;
    let cf = null; for (let j = i - 1; j >= 0; j--) if (ts[j].de === "em_revisao" && ts[j].para === "em_conformidade") { cf = ts[j]; break; }
    if (cf && semBloq.test(norm(cf.motivo))) eleg.push({ tarefa: t.id, seq: e.seq, v1: cls(e.motivo).primaria, v2: cls(e.motivo.slice(0, 240)).primaria, pos: e.em >= CORTE, cfMotivo: cf.motivo.slice(0, 120).replace(/\s+/g, " ") });
  });
}
out.P6_A_estrito = {
  elegiveis_pre_registro: eleg.length,
  excluindo_rito_v1: eleg.filter((d) => !RITO.has(d.v1)).length, excluindo_rito_v2: eleg.filter((d) => !RITO.has(d.v2)).length,
  v1_classes: contar(eleg, (d) => d.v1), v2_classes: contar(eleg, (d) => d.v2),
  critico_fechou_com_palavra_menor_ou_menores: eleg.filter((d) => /menor/.test(norm(d.cfMotivo))).length,
  amostra_fechamento_do_critico: eleg.slice(0, 6).map((d) => `${d.tarefa}: ${d.cfMotivo}`),
};

// ---- P7: C — quem fecha falhou, flag no evento --------------------------------------------------------------
const falhou = trans.filter((e) => e.para === "falhou");
out.P7_C_falhou = {
  n: falhou.length,
  por_criterio_de_morte_flag_no_evento: falhou.filter((e) => e.fm.por_criterio_de_morte === "sim").length,
  com_oportunidade_no_evento: falhou.filter((e) => e.fm.oportunidade).length,
  de_em_revisao: falhou.filter((e) => e.de === "em_revisao").map((e) => `${e.tarefa}#${e.seq} ${e.ator} flag=${e.fm.por_criterio_de_morte || "-"} op=${e.fm.oportunidade || "-"} ${new Date(e.em).toISOString().slice(0, 10)}`),
  de_em_conformidade_por_flag: contar(falhou.filter((e) => e.de === "em_conformidade"), (e) => (e.fm.por_criterio_de_morte === "sim" ? "por_criterio_de_morte" : e.fm.oportunidade ? "oportunidade" : "sem-flag (historico)")),
  controle_flag_visivel: falhou.some((e) => e.fm.por_criterio_de_morte === "sim"),
};
// critico que abriu em_revisao e fechou falhou: mesmo ator?
out.P7_C_falhou.critico_que_abriu_e_o_que_fechou = [];
for (const t of tarefas) { const ts = t.ev.filter((e) => e.tipo === "tarefa.transicao"); ts.forEach((e, i) => { if (e.para === "falhou" && e.de === "em_revisao") { let ab = null; for (let j = i - 1; j >= 0; j--) if (ts[j].para === "em_revisao") { ab = ts[j]; break; } out.P7_C_falhou.critico_que_abriu_e_o_que_fechou.push(`${t.id}: abriu=${ab && ab.ator} fechou=${e.ator}`); } }); }

// ---- P3: D1 detector v2 ------------------------------------------------------------------------------------------
const ops = {};
for (const f of fs.readdirSync(RO).filter((x) => /^OP-\d+.*\.md$/.test(x) && !x.endsWith(".log.md"))) {
  const d = parseDoc(fs.readFileSync(path.join(RO, f), "utf8")); if (!d) continue;
  const logf = path.join(RO, f.replace(/\.md$/, ".log.md"));
  const log = fs.existsSync(logf) ? fs.readFileSync(logf, "utf8") : "";
  const linhas = log.split("\n").filter((l) => /^\| \d+ \|/.test(l)).map((l) => l.split("|").map((x) => x.trim()));
  ops[d.fm.id] = { estado: d.fm.estado, log: norm(log), rows: linhas.length, origens: linhas.map((c) => norm(c[4])) };
}
const reOrig = [/oportunidade de origem[^\n]*?(OP-\d+)/i, /^# T-\d+ [^\n]*\((OP-\d+)\)\s*$/m, /^Origem: (OP-\d+)/m];
const orig = [];
for (const t of tarefas) { let id = null; for (const r of reOrig) { const m = t.md.match(r); if (m) { id = m[1]; break; } } if (id) orig.push({ tarefa: t.id, op: id, fim: (() => { const ts = t.ev.filter((e) => e.tipo === "tarefa.transicao"); return ts.length ? ts[ts.length - 1].para : "criada"; })(), criado: t.ev[0].em }); }
// v3: passagem pela ferramenta = existe linha de log cuja coluna 'origem' e exatamente 'planejar.js'
const passou = (op) => { const o = ops[op]; return o ? o.origens.includes("planejar.js") : null; };
out.P3_D1_detector_v2 = {
  aviso: "POS-HOC: o detector pre-registrado (so a frase 'oportunidade de origem') NAO viu T-268->OP-941, o caso de Z-100; v2 acrescenta titulo '(OP-NNN)' e 'Origem: OP-NNN'",
  tarefas_com_OP_de_origem_v2: orig.length,
  controle_positivo_T268_detectada: orig.some((o) => o.tarefa === "T-268" && o.op === "OP-941"),
  controle_positivo_do_classificador_de_passagem: { "OP-941 (esperado false: Z-100)": passou("OP-941"), "OP-598 (esperado true: planejar.js, T-150)": passou("OP-598") },
  versao_do_criterio_de_passagem: "v3 (coluna origem do log == planejar.js). A v2 (texto livre planejador/em_tarefa) foi executada primeiro e REPROVOU no controle: contou OP-941 como 'com passagem' porque o log diz 'sem em_tarefa'; seu resultado (43 de 43) foi descartado",
  estado_da_OP: contar(orig, (o) => (ops[o.op] ? ops[o.op].estado : "(nao encontrada)")),
  com_passagem_registrada_pelo_planejador_no_log_da_OP: orig.filter((o) => passou(o.op) === true).length,
  sem_passagem_registrada: orig.filter((o) => passou(o.op) === false).map((o) => `${o.tarefa}->${o.op}(${ops[o.op].estado}; tarefa ${o.fim}; criada ${new Date(o.criado).toISOString().slice(0, 10)})`),
  sem_passagem_registrada_n: orig.filter((o) => passou(o.op) === false).length,
  sem_passagem_registrada_criadas_desde_2026_09_01: orig.filter((o) => passou(o.op) === false && o.criado >= Date.parse("2026-09-01")).length,
  OP_nao_encontrada: orig.filter((o) => !ops[o.op]).map((o) => `${o.tarefa}->${o.op}`),
  limite: "o criterio 'passagem registrada' le a coluna origem do .log.md da OP: heuristica sobre texto de historico, nao estado; falso negativo possivel se a ferramenta gravar outra grafia; validada so por dois controles (OP-941 false, OP-598 true)",
};

// ---- P4: onde vao as horas (exploratorio) ---------------------------------------------------------------------------
const fechadasC = tarefas.filter((t) => { const ts = t.ev.filter((e) => e.tipo === "tarefa.transicao"); return ts.length && ts[ts.length - 1].para === "concluida"; });
const porEstado = {}, totais = [];
for (const t of fechadasC) {
  let prev = null, tot = 0; const soma = {};
  for (const e of t.ev) { if (e.tipo === "tarefa.transicao" && prev !== null) { const h = (e.em - prev) / 36e5; soma[e.de] = (soma[e.de] || 0) + h; tot += h; } prev = e.em; }
  totais.push(tot); for (const [k, v] of Object.entries(soma)) (porEstado[k] = porEstado[k] || []).push(v);
  porEstado.__tot = porEstado.__tot || [];
}
const somaTot = totais.reduce((a, b) => a + b, 0);
out.P4_horas_em_tarefas_concluidas = {
  aviso: "EXPLORATORIO, nao pre-registrado. Horas de relogio em cada estado de origem, somadas por tarefa concluida; mediana entre as tarefas que passaram pelo estado (n) e fatia da soma total",
  n_concluidas: fechadasC.length, horas_totais: r2(somaTot), horas_mediana_por_tarefa: r2(quantil(totais, 0.5)),
  por_estado: Object.fromEntries(Object.entries(porEstado).filter(([k]) => k !== "__tot").map(([k, v]) => [k, { n_tarefas: v.length, mediana_h: r2(quantil(v, 0.5)), p90_h: r2(quantil(v, 0.9)), soma_h: r2(v.reduce((a, b) => a + b, 0)), pct_da_soma: r2((100 * v.reduce((a, b) => a + b, 0)) / somaTot) }]).sort((a, b) => b[1].soma_h - a[1].soma_h)),
};
const blq = trans.filter((e) => e.para === "bloqueada");
out.P4_bloqueios = {
  entradas_em_bloqueada: blq.length, por_origem: contar(blq, (e) => e.de), tarefas_distintas: new Set(blq.map((e) => e.tarefa)).size,
  saidas_de_bloqueada: contar(trans.filter((e) => e.de === "bloqueada"), (e) => e.para),
  tarefas_concluidas_que_passaram_por_bloqueada: fechadasC.filter((t) => t.ev.some((e) => e.para === "bloqueada")).length,
  tarefas_terminais_nao_concluidas_que_passaram_por_bloqueada: tarefas.filter((t) => t.ev.some((e) => e.para === "bloqueada") && !fechadasC.includes(t)).length,
  desde_2026_09_01: blq.filter((e) => e.em >= Date.parse("2026-09-01")).length,
};

// ---- P5: reivindicada->executando por mes ---------------------------------------------------------------------------
const re = []; for (const t of tarefas) { const ts = t.ev.filter((e) => e.tipo === "tarefa.transicao"); ts.forEach((e, i) => { if (e.de === "reivindicada" && e.para === "executando") { let r = null; for (let j = i - 1; j >= 0; j--) if (ts[j].para === "reivindicada") { r = ts[j]; break; } if (r) re.push({ em: e.em, ms: e.em - r.em, tarefa: t.id }); } }); }
const mes = (x) => new Date(x).toISOString().slice(0, 7);
out.P5_TTL_por_mes = Object.fromEntries(Object.entries(contar(re, (x) => mes(x.em))).map(([m, n]) => [m, { n, acima_300s: re.filter((x) => mes(x.em) === m && x.ms > 300000).length, acima_4h: re.filter((x) => mes(x.em) === m && x.ms > 14400000).length }]).sort());
out.P5_depois_de_OP_935 = { desde: "2026-10-14", n: re.filter((x) => x.em >= Date.parse("2026-10-14")).length, acima_300s: re.filter((x) => x.em >= Date.parse("2026-10-14") && x.ms > 300000).length };

// ---- P8: F por mes e amostras ------------------------------------------------------------------------------------------
const reF = new RegExp(regras.sinalizadores.hash_crlf_refresh_em_transicao);
const fl = trans.filter((e) => reF.test(norm(e.motivo)));
out.P8_F = {
  por_mes_transicoes: contar(fl, (e) => mes(e.em)), por_mes_tarefas_distintas: Object.fromEntries(Object.keys(contar(fl, (e) => mes(e.em))).map((m) => [m, new Set(fl.filter((e) => mes(e.em) === m).map((e) => e.tarefa)).size])),
  tarefas_desde_2026_10_14: new Set(fl.filter((e) => e.em >= Date.parse("2026-10-14")).map((e) => e.tarefa)).size,
  amostra_crlf_em_contexto_pronto_ou_pendente: fl.filter((e) => /crlf/.test(norm(e.motivo)) && (e.para === "contexto_pronto" || e.para === "contexto_pendente")).slice(0, 6).map((e) => `${e.tarefa}#${e.seq} ${e.para}: ${e.motivo.replace(/\s+/g, " ").slice(0, 260)}`),
  amostra_refresh_em_contexto_pronto: fl.filter((e) => /refresh/.test(norm(e.motivo)) && e.para === "contexto_pronto").slice(0, 4).map((e) => `${e.tarefa}#${e.seq}: ${e.motivo.replace(/\s+/g, " ").slice(0, 260)}`),
  tarefas_com_refresh_no_motivo: new Set(trans.filter((e) => /\brefresh\b/.test(norm(e.motivo))).map((e) => e.tarefa)).size,
  tarefas_com_hash_mismatch_no_motivo: new Set(trans.filter((e) => /hash_mismatch/.test(norm(e.motivo))).map((e) => e.tarefa)).size,
};

const rr = trans.filter((e) => /\brefresh\b|hash_mismatch/.test(norm(e.motivo)));
out.P8b_F_refresh_ou_hash_mismatch = {
  aviso: "POS-HOC: o sinalizador pre-registrado conta QUALQUER mencao a CRLF, inclusive 'LF, zero CR' (verificacao feita, nao volta perdida). Aqui so refresh ou HASH_MISMATCH, que sao a volta perdida de OP-936",
  tarefas_distintas: new Set(rr.map((e) => e.tarefa)).size, transicoes: rr.length,
  tarefas_com_crlf_no_mesmo_motivo: new Set(rr.filter((e) => /crlf/.test(norm(e.motivo))).map((e) => e.tarefa)).size,
  por_mes_tarefas: Object.fromEntries(Object.keys(contar(rr, (e) => mes(e.em))).sort().map((m) => [m, new Set(rr.filter((e) => mes(e.em) === m).map((e) => e.tarefa)).size])),
  desde_2026_10_14: new Set(rr.filter((e) => e.em >= Date.parse("2026-10-14")).map((e) => e.tarefa)).size,
  por_estado_destino: contar(rr, (e) => e.para),
  lista: rr.map((e) => e.tarefa + "#" + e.seq + " " + e.para + " " + new Date(e.em).toISOString().slice(0, 10) + (/crlf/.test(norm(e.motivo)) ? " [crlf]" : "")),
};
const exp = devs.filter((d) => d.n >= 200).sort((a, b) => a.n - b.n || a.seq - b.seq);
fs.writeFileSync(path.join(SAIDA, "devolucoes_T200mais_para_codificacao_manual.txt"), exp.map((d) => "### " + d.tarefa + "#" + d.seq + " ator=" + d.ator + "\n" + d.motivo.replace(/\s+/g, " ").slice(0, 700)).join("\n\n") + "\n");
// ---- P9: bloqueios com motivo de lease lidos (classificacao manual por leitura esta no resultado.md) ---------------------
fs.writeFileSync(path.join(SAIDA, "medicao_poshoc_t272.json"), JSON.stringify(out, null, 2) + "\n");
console.log("# medir_poshoc_t272.js — POS-HOC / EXPLORATORIO; json integral em tabelas/medicao_poshoc_t272.json");
for (const [k, v] of Object.entries(out)) { console.log("## " + k); console.log(JSON.stringify(v, null, 2)); }

// ---- P10/P11: D v4 (classificacao do aceite) e E (criacao em dois passos) — acrescentado depois de ver P3 v3 ----------------------------
{
  const linhasDe = (op) => {
    const f = fs.readdirSync(RO).find((x) => x.startsWith(op + "-") && x.endsWith(".log.md"));
    if (!f) return [];
    return fs.readFileSync(path.join(RO, f), "utf8").replace(/\r\n/g, "\n").split("\n").filter((l) => /^\| \d+ \|/.test(l)).map((l) => l.split("|").map((x) => x.trim()));
  };
  const cls4 = (op) => {
    const L = linhasDe(op);
    if (L.some((c) => norm(c[4]) === "planejar.js")) return "ferramenta (planejar.js gravou aceite+em_tarefa)";
    if (L.some((c) => norm(c[3]) === "planejador" && /encaminhada para t-\d+/.test(norm(c[6])))) return "planejador decidiu e REPLICOU o em_tarefa a mao";
    return "sem registro de aceite pelo planejador antes da tarefa";
  };
  const c4 = orig.map((o) => ({ ...o, c: cls4(o.op) }));
  out.P10_D_v4_aceite = {
    aviso: "POS-HOC: a v3 contou como 'sem passagem' 16 OPs em que o planejador decidiu e replicou a mao; v4 separa os tres casos pela linha do log",
    controles: { "OP-941 (esperado: sem registro)": cls4("OP-941"), "OP-598 (esperado: ferramenta)": cls4("OP-598"), "OP-669 (esperado: replicou a mao)": cls4("OP-669") },
    tarefas_com_OP_de_origem: c4.length, por_classe: contar(c4, (x) => x.c),
    replicou_a_mao_lista: c4.filter((x) => x.c.startsWith("planejador")).map((x) => `${x.tarefa}->${x.op}`),
    sem_registro_lista: c4.filter((x) => x.c.startsWith("sem registro")).map((x) => `${x.tarefa}->${x.op}`),
    replicou_a_mao_desde: c4.filter((x) => x.c.startsWith("planejador")).length ? new Date(Math.min(...c4.filter((x) => x.c.startsWith("planejador")).map((x) => x.criado))).toISOString().slice(0, 10) : null,
  };
  const todasOPs = fs.readdirSync(RO).filter((x) => /^OP-\d+.*\.md$/.test(x) && !x.endsWith(".log.md")).map((x) => x.split("-").slice(0, 2).join("-"));
  let preench = 0, comLog = 0;
  for (const op of todasOPs) { const L = linhasDe(op); if (!L.length) continue; comLog++; if (L.slice(1).some((c) => /extensao|correcao/.test(norm(c[5])) && /corpo/.test(norm(c[6])))) preench++; }
  out.P11_E_criacao_em_dois_passos = {
    aviso: "POS-HOC: quantas OPs tiveram o corpo preenchido em linha de log posterior a criacao (a criacao grava o esqueleto)",
    ops_com_log: comLog, ops_com_linha_de_preenchimento_posterior: preench, pct: Math.round((10000 * preench) / comLog) / 100,
    limite: "heuristica de texto do log (palavra 'corpo' em linha extensao/correcao); subconta quando o log usa outra redacao",
  };
  fs.writeFileSync(path.join(SAIDA, "medicao_poshoc_t272.json"), JSON.stringify(out, null, 2) + "\n");
  for (const k of ["P10_D_v4_aceite", "P11_E_criacao_em_dois_passos"]) { console.log("## " + k); console.log(JSON.stringify(out[k], null, 2)); }
}

}

if (require.main === module) main();
module.exports = { main };
