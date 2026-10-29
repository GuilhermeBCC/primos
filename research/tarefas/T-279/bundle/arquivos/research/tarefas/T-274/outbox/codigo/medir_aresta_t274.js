// research-meta
// id: research.tarefas.t-274.medir-aresta-t274
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-27
// atualizado_em: 2026-10-27
//
// M1 e M2 do pre-registro de T-274 (tabelas/pre-registro-escolha.txt). Somente leitura.
// Uso (raiz do repositorio): node research/tarefas/T-274/outbox/codigo/medir_aresta_t274.js [--saida arquivo.json]
// Le: tabelas/devolucoes.tsv de T-272 (lista E), eventos de research/tarefas/T-*/eventos via readEvents
// de tarefas.js, pareceres via pareceresEm de revisao-critica.js.
"use strict";
const fs = require("fs"), path = require("path");
const { readEvents } = require("../../../../ferramentas/tarefas.js");
const { pareceresEm } = require("../../../../ferramentas/revisao-critica.js");
const RAIZ = path.resolve(__dirname, "../../../../..");
const TSV = path.join(RAIZ, "research/tarefas/T-272/outbox/tabelas/devolucoes.tsv");
const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
function medir() {
const linhas = fs.readFileSync(TSV, "utf8").trim().split("\n"); const cab = linhas[0].split("\t");
const rows = linhas.slice(1).map((l) => { const c = l.split("\t"); return Object.fromEntries(cab.map((k, i) => [k, c[i]])); });
const E = rows.filter((r) => r.de === "em_conformidade" && r.repasse === "true" && r.crit_fechou_sem_bloq === "true");
const cache = new Map();
const eventosDe = (id) => { if (!cache.has(id)) cache.set(id, readEvents(path.join(RAIZ, "research/tarefas", id)).filter((e) => e.type === "tarefa.transicao")); return cache.get(id); };
const parecerCache = new Map();
const pareceres = (id) => { if (!parecerCache.has(id)) parecerCache.set(id, pareceresEm(path.join(RAIZ, "research"), id, RAIZ)); return parecerCache.get(id); };
const casos = [];
for (const r of E) {
  const ts = eventosDe(r.tarefa); const dev = ts.find((e) => e.seq === Number(r.seq));
  const idx = ts.indexOf(dev);
  let abriu = null; for (let j = idx - 1; j >= 0; j--) if (ts[j].payload.estado_destino === "em_revisao") { abriu = ts[j]; break; }
  const citados = [...new Set((dev.payload.motivo.match(/RC-T-\d{3,}/g) || []))];
  const ps = pareceres(r.tarefa);
  const ok1 = []; const ok2 = [];
  for (const c of citados) for (const p of ps.filter((q) => q.id === c)) {
    const base = abriu && p.ator === abriu.payload.ator && ["maior", "menor"].includes(p.severidade) && p.corpo_escrito && p.estado !== "retirada";
    if (!base) continue; ok1.push(p.id);
    const corpo = norm(fs.readFileSync(path.join(RAIZ, p.arquivo), "utf8"));
    if (corpo.includes("menor conserto")) ok2.push(p.id);
  }
  let proximo = null; for (let j = idx + 1; j < ts.length; j++) if (ts[j].payload.estado_destino === "em_revisao") { proximo = ts[j]; break; }
  casos.push({ tarefa: r.tarefa, seq: r.seq, devolvedor: dev.payload.ator, critico_abriu: abriu && abriu.payload.ator, citados, G1: ok1.length > 0, G: ok2.length > 0,
    proximo_em_revisao: proximo && proximo.payload.ator, mesmo_critico_depois: !!(proximo && abriu && proximo.payload.ator === abriu.payload.ator) });
}
const G1 = casos.filter((c) => c.G1), G = casos.filter((c) => c.G), X = G.filter((c) => c.mesmo_critico_depois);
const semProximo = G.filter((c) => !c.proximo_em_revisao).length;
const todasDev = []; for (const d of fs.readdirSync(path.join(RAIZ, "research/tarefas"))) if (/^T-\d+$/.test(d)) for (const e of eventosDe(d)) if (e.payload.estado_destino === "devolvida") todasDev.push(e);
// controle positivo: RC-T-272 deve ser achado como parecer de T-272 com ator critico-T272-s1
const ctrl = pareceres("T-272").find((p) => p.id === "RC-T-272");
const out = { instrumento: "medir_aresta_t274.js", motor: process.version,
  denominador: { devolucoes_total_no_disco: todasDev.length, E_lista_tsv: E.length, tarefas_lidas: cache.size },
  controle_positivo: { RC_T_272_achado: !!ctrl, ator: ctrl && ctrl.ator, severidade: ctrl && ctrl.severidade },
  E: E.length, G1: G1.length, G: G.length, X: X.length, X_sobre_G: G.length ? Math.round(1000 * X.length / G.length) / 1000 : null, G_sem_proximo_em_revisao: semProximo,
  transicoes_poupadas_se_G: G.length, casos };
return out;
}
module.exports = { medir };
if (require.main === module) {
const out = medir();
const i = process.argv.indexOf("--saida"); const txt = JSON.stringify(out, null, 1) + "\n";
if (i >= 0) fs.writeFileSync(process.argv[i + 1], txt); else process.stdout.write(txt);
console.error(`E=${out.E} G1=${out.G1} G=${out.G} X=${out.X} X/G=${out.X_sobre_G} ctrl=${out.controle_positivo.RC_T_272_achado}`);
}
