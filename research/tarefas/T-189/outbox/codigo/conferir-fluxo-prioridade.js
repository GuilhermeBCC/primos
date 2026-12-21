// research-meta: T-189 — confere a tabela da escada de FLUXO.md (secao 3) contra o array PRIORIDADE de despertar.js.
// Uso: node research/tarefas/T-189/outbox/codigo/conferir-fluxo-prioridade.js  (cwd = raiz do repositorio)
const fs = require("node:fs");
const ESPERADO = { 1: "devolvida", 2: "resultado_entregue", 3: "em_conformidade", 4: "em_revisao", 5: "executando", 6: "reivindicada", 9: "contexto_pronto", 10: "montando_contexto", 11: "contexto_pendente", 12: "criada" };

function conferir(fluxoPath = "research/governanca/FLUXO.md") {
  const { PRIORIDADE } = require("../../../../ferramentas/despertar.js");
  const fluxo = fs.readFileSync(fluxoPath, "utf8");
  const tabela = fluxo.split("A escada, na ordem em que `despertar.js` atende")[1].split("Por que a ordem é esta")[0];
  const linhas = tabela.split("\n").filter((l) => /^\| *\d+ \|/.test(l)).map((l) => l.split("|").map((c) => c.trim()));
  const porNumero = new Map(linhas.map((c) => [Number(c[1]), c[2]]));
  const estados = PRIORIDADE.map((p) => p.estado);
  const resultado = { prioridade: estados, linhas_da_tabela: linhas.length, divergencias: [] };
  for (const [n, estado] of Object.entries(ESPERADO)) if (!(porNumero.get(Number(n)) || "").includes(estado)) resultado.divergencias.push({ degrau: Number(n), esperado: estado, tabela: porNumero.get(Number(n)) });
  const idx = Object.values(ESPERADO).map((e) => estados.indexOf(e));
  resultado.ordem_do_array_bate = idx.every((v, i) => v >= 0 && (i === 0 || v > idx[i - 1]));
  resultado.ok = resultado.divergencias.length === 0 && resultado.ordem_do_array_bate;
  return resultado;
}

module.exports = { conferir };

if (require.main === module) {
  const r = conferir();
  console.log(JSON.stringify(r, null, 2));
  process.exit(r.ok ? 0 : 1);
}
