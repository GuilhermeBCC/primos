// research-meta
// id: research.tarefas.t-279.intervalo-xg-t279
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
//
// T-279 (reentrega): intervalo de X/G sob o tratamento dos casos G sem retorno, e contagem
// critico_abriu == devolvedor, lidos de tabelas/medida_t279.json (nao a regrava).
// Estado final dos sem-retorno: `git show <commit>:research/tarefas/T-NNN/tarefa.md`.
// Uso: node research/tarefas/T-279/outbox/codigo/intervalo_xg_t279.js [--saida research/tarefas/T-279/outbox/tabelas/intervalo_xg_t279.json]
"use strict";
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const RAIZ = path.resolve(__dirname, "../../../../..");
const OUTBOX = path.join(RAIZ, "research/tarefas/T-279/outbox");
function main() {
  const j = JSON.parse(fs.readFileSync(path.join(OUTBOX, "tabelas/medida_t279.json"), "utf8"));
  const G = j.casos_bloqueante.filter((c) => c.G), X = G.filter((c) => c.mesmo_critico_depois), sem = G.filter((c) => !c.proximo_em_revisao);
  const estado = (t) => { const s = execFileSync("git", ["show", `${j.commit_snapshot}:research/tarefas/${t}/tarefa.md`], { cwd: RAIZ, encoding: "utf8" }); return (s.match(/^estado_operacional: (.*)$/m) || [])[1]; };
  const semEstado = sem.map((c) => ({ tarefa: c.tarefa, seq: c.seq, estado_no_snapshot: estado(c.tarefa) }));
  const r3 = (a, b) => Math.round(1000 * a / b) / 1000;
  const out = {
    fonte: "tabelas/medida_t279.json", commit_snapshot: j.commit_snapshot, G: G.length, X: X.length, sem_retorno: sem.length, sem_retorno_por_estado: semEstado.reduce((a, c) => ((a[c.estado_no_snapshot] = (a[c.estado_no_snapshot] || 0) + 1), a), {}), sem_retorno_detalhe: semEstado,
    X_sobre_G_melhor_caso_sem_retorno_conta_como_nao_X: r3(X.length, G.length),
    X_sobre_G_excluindo_sem_retorno: r3(X.length, G.length - sem.length), X_excl: X.length, G_excl: G.length - sem.length,
    X_sobre_G_pior_caso_sem_retorno_conta_como_X: r3(X.length + sem.length, G.length), X_pior: X.length + sem.length,
    critico_abriu_igual_devolvedor_em_G: G.filter((c) => c.critico_abriu === c.devolvedor).length,
    horas_R05_42: { mediana_h: j.horas_R05_42.mediana_h, razao_ao_limiar_4h: Math.round(100 * j.horas_R05_42.mediana_h / 4) / 100 },
  };
  const i = process.argv.indexOf("--saida"); const txt = JSON.stringify(out, null, 1) + "\n";
  if (i >= 0) { const abs = path.resolve(RAIZ, process.argv[i + 1]); if (!(abs + path.sep).startsWith(OUTBOX + path.sep)) { console.error("ABORTA: fora da outbox de T-279"); process.exit(2); } fs.writeFileSync(abs, txt); }
  process.stdout.write(txt);
}
if (require.main === module) main();
module.exports = { main };
