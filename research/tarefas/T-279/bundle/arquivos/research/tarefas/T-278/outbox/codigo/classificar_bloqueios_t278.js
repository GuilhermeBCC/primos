// research-meta
// id: research.tarefas.t-278.classificar-bloqueios-t278
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-28
// atualizado_em: 2026-10-28
//
// T-278: classifica por causa as entradas em `bloqueada` (eventos tarefa.transicao com
// estado_destino: bloqueada em research/tarefas/*/eventos) segundo a codificacao congelada
// em outbox/tabelas/codificacao_causas.json. Somente leitura. Executor: cientifico-T278-s1.
// Node, sem dependencias.
// Uso: node research/tarefas/T-278/outbox/codigo/classificar_bloqueios_t278.js --sha256 <sha256 LF da codificacao> [--saida-dir <dir>]
// Grava resumo.json e entradas.tsv em --saida-dir (padrao: research/tarefas/T-278/outbox/tabelas).
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const RAIZ = "research/tarefas";
const COD = "research/tarefas/T-278/outbox/tabelas/codificacao_causas.json";

function norm(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
function campo(s, k) { const m = s.match(new RegExp("^" + k + ": (.*)$", "m")); return m ? m[1].trim() : ""; }
function era(n) { return n < 100 ? "antiga(T<100)" : n < 200 ? "intermediaria(100-199)" : "recente(T>=200)"; }

function main() {
  const args = process.argv.slice(2);
  const iSha = args.indexOf("--sha256"); const esperado = iSha >= 0 ? args[iSha + 1] : null;
  const iOut = args.indexOf("--saida-dir"); const saidaDir = iOut >= 0 ? args[iOut + 1] : "research/tarefas/T-278/outbox/tabelas";
  const bruto = fs.readFileSync(COD, "utf8").replace(/\r\n/g, "\n");
  const sha = crypto.createHash("sha256").update(bruto).digest("hex");
  if (!esperado) { console.error("ABORTA: --sha256 obrigatorio (congelamento da codificacao)"); process.exit(2); }
  if (sha !== esperado) { console.error("ABORTA: sha256 da codificacao " + sha + " difere do pre-registrado " + esperado); process.exit(2); }
  const cod = JSON.parse(bruto);
  const regras = cod.regras.map((r) => ({ ...r, re: new RegExp(r.regex, "i") }));

  const tarefas = fs.readdirSync(RAIZ).filter((x) => /^T-\d+$/.test(x));
  let eventosLidos = 0, eventosTransicao = 0, tarefasSemEventos = 0, ilegiveis = 0;
  const entradas = [];
  let contraGrep = 0; // controle: contagem independente por texto cru (estado_destino: bloqueada, qualquer tipo_evento)
  for (const t of tarefas) {
    const d = path.join(RAIZ, t, "eventos");
    if (!fs.existsSync(d)) { tarefasSemEventos++; continue; }
    for (const f of fs.readdirSync(d).sort()) {
      if (!f.endsWith(".md")) continue;
      let s;
      try { s = fs.readFileSync(path.join(d, f), "utf8"); } catch (e) { ilegiveis++; continue; }
      eventosLidos++;
      if (/^estado_destino: bloqueada\s*$/m.test(s)) contraGrep++;
      if (!/^tipo_evento: tarefa\.transicao\s*$/m.test(s)) continue;
      eventosTransicao++;
      if (campo(s, "estado_destino") !== "bloqueada") continue;
      const n = Number(t.slice(2));
      const motivo = campo(s, "motivo"); const m = norm(motivo); const ant = campo(s, "estado_anterior");
      const casam = regras.filter((r) => (!r.estado_anterior || r.estado_anterior.includes(ant)) && r.re.test(m)).map((r) => r.id);
      entradas.push({ tarefa: t, evento: f.slice(0, 6), era: era(n), estado_anterior: ant, ator: campo(s, "ator"), causa: casam[0] || cod.causa_residual, casam, motivo_len: motivo.length, motivo_ini: motivo.slice(0, 100).replace(/\s+/g, " ") });
    }
  }
  const porCausa = {};
  const rot = Object.fromEntries(regras.map((r) => [r.id, r.rotulo])); rot[cod.causa_residual] = cod.causa_residual;
  for (const e of entradas) {
    const c = (porCausa[e.causa] = porCausa[e.causa] || { rotulo: rot[e.causa], n: 0, antiga: 0, intermediaria: 0, recente: 0, estado_anterior: {} });
    c.n++; c[e.era.split("(")[0]]++; c.estado_anterior[e.estado_anterior] = (c.estado_anterior[e.estado_anterior] || 0) + 1;
  }
  const ambiguas = entradas.filter((e) => e.casam.length > 1).length;
  const regraInfo = Object.fromEntries(regras.map((r) => [r.id, { tipo: r.conserto.tipo, arquivo: r.conserto.arquivo }]));
  const causas = Object.entries(porCausa).sort((a, b) => b[1].n - a[1].n).map(([id, v]) => ({ id, ...v, conserto: regraInfo[id] || null, atinge_20: v.n >= 20, conta_para_criterio: v.n >= 20 && !!regraInfo[id] && ["ferramenta", "norma"].includes(regraInfo[id].tipo) && !!regraInfo[id].arquivo }));
  const resumo = {
    sha256_codificacao_lf: sha,
    tarefas_diretorios_T: tarefas.length, tarefas_sem_eventos: tarefasSemEventos,
    eventos_lidos: eventosLidos, eventos_ilegiveis: ilegiveis, eventos_tarefa_transicao: eventosTransicao,
    entradas_em_bloqueada: entradas.length,
    controle_contagem_crua_estado_destino_bloqueada: contraGrep,
    controle_138_de_T272: { esperado: 138, confere: entradas.length === 138 },
    entradas_sem_causa: porCausa[cod.causa_residual] ? porCausa[cod.causa_residual].n : 0,
    entradas_com_mais_de_uma_regra_que_casa: ambiguas,
    por_estado_anterior: entradas.reduce((a, e) => ((a[e.estado_anterior] = (a[e.estado_anterior] || 0) + 1), a), {}),
    por_era: entradas.reduce((a, e) => ((a[e.era] = (a[e.era] || 0) + 1), a), {}),
    causas,
    criterio_de_morte: { causas_que_contam: causas.filter((c) => c.conta_para_criterio).map((c) => c.id), disparou: causas.filter((c) => c.conta_para_criterio).length === 0 }
  };
  fs.writeFileSync(path.join(saidaDir, "resumo_t278.json"), JSON.stringify(resumo, null, 2) + "\n");
  fs.writeFileSync(path.join(saidaDir, "entradas_t278.tsv"), ["tarefa\tevento\tera\testado_anterior\tator\tcausa\tregras_que_casam\tmotivo_inicio"].concat(entradas.map((e) => [e.tarefa, e.evento, e.era, e.estado_anterior, e.ator, e.causa, e.casam.join(","), e.motivo_ini].join("\t"))).join("\n") + "\n");
  console.log(JSON.stringify(resumo, null, 2));
}
if (require.main === module) main();
module.exports = { main };
