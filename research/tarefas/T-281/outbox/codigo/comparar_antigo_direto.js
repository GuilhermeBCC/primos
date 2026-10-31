// research-meta
// id: research.tarefas.T-281.codigo.comparar-antigo-direto
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-31
// atualizado_em: 2026-10-31
"use strict";
function main() {
// Uso: node comparar_antigo_direto.js <dirFerramentasAntiga> <dirFerramentasNova> <snapshotRoot>
// Prova de que (a) o caminho de referencia da versao nova (varrerPareceresDireto) e (b) o indice da versao nova
// devolvem, para TODO alvo distinto que aparece em algum parecer do snapshot, o mesmo JSON que o pareceresEm da
// versao ANTIGA (git show fcd2407...). Compara string a string.
const path = require("node:path");
const [antiga, nova, snap] = process.argv.slice(2);
const A = require(path.resolve(antiga, "revisao-critica.js"));
const N = require(path.resolve(nova, "revisao-critica.js"));
const raiz = path.join(snap, "research");
const todos = N.varrerPareceresDireto(raiz, snap);
const alvos = [...new Set(todos.map((p) => p.alvo))];
const extras = ["T-008", "T-012", "T-015", "T-016", "C-043", "X-000", "T-279"];
let comparados = 0, difere = 0;
for (const alvo of [...alvos, ...extras]) {
  const a = JSON.stringify(A.pareceresEm(raiz, alvo, snap));
  const direto = JSON.stringify(N.varrerPareceresDireto(raiz, snap).filter((p) => N.alvoCobre(p.alvo, alvo)));
  const indice = JSON.stringify(N.pareceresEm(raiz, alvo, snap));
  comparados += 1;
  if (a !== direto || a !== indice) { difere += 1; console.log("DIFERE", alvo); }
}
const bA = JSON.stringify([...A.bloqueios(snap)]), bN = JSON.stringify([...N.bloqueios(snap)]);
const dA = JSON.stringify(A.pareceresDe(snap, "T-012")), dN = JSON.stringify(N.pareceresDe(snap, "T-012"));
console.log(JSON.stringify({ pareceres_no_snapshot: todos.length, alvos_distintos: alvos.length, alvos_comparados: comparados, alvos_que_diferem: difere, bloqueios_iguais: bA === bN, bloqueios_bytes: bA.length, pareceresDe_iguais: dA === dN }));
}

if (require.main === module) main();
module.exports = { main };
