// Reproduz o defeito (i) da devolucao de T-131 e mede o conserto.
//
// O defeito: o criterio de encerramento em `renderIndex` era condicionado a
// `claims_so_legado` sozinho. No regime `so_legado == 0` com `so_research > 0` a projecao
// publicava "As duas camadas enumeram o mesmo conjunto" duas linhas abaixo da linha que
// lista os claims que so existem em uma das camadas.
//
// Uso: node research/tarefas/T-131/outbox/codigo/regime-so-research.js [caminho-do-projetar.js]
// Sem argumento mede o `projetar.js` vivo. Com argumento mede a copia indicada, que e como
// o CONTROLE POSITIVO roda: apontado para a versao anterior ao conserto, ele tem de FALHAR
// no segundo regime. Controle que nao reaparece invalida o negativo.
// Saida: uma linha por regime, com PASSOU/FALHOU e o texto efetivamente publicado.

const alvo = process.argv[2]
  ? require("path").resolve(process.cwd(), process.argv[2])
  : require("path").resolve(__dirname, "../../../../ferramentas/projetar.js");
const { renderIndex } = require(alvo);
console.log(`modulo medido: ${alvo}
`);

function grafo({ so_legado, so_research, entidades_migradas, entidades_total }) {
  const ids = (prefixo, n) => Array.from({ length: n }, (_, i) => `${prefixo}-${String(i + 1).padStart(3, "0")}`);
  return {
    claims: [],
    retractions: [],
    objectives: [],
    frontiers: [],
    external_sources: [],
    connections: [],
    reconciliacao: {
      ambos: 70,
      so_legado: ids("C", so_legado),
      so_research: ids("R", so_research),
      divergencias_de_id: [],
    },
    meta: {
      stats: {
        claims_confirmed: 0, claims_partial: 0, claims_retracted: 0,
        claims_contested: 0, claims_registry_contradiction: 0,
        claims_with_external_neighbours: 0, retractions_total: 0,
        claims_em_ambos: 70,
        claims_so_legado: so_legado,
        claims_so_research: so_research,
        entidades_total, entidades_migradas,
      },
    },
  };
}

const MENTIRA = "As duas camadas enumeram o mesmo conjunto";

const casos = [
  // regime, esperado: a frase de coincidencia NAO pode aparecer quando ha divergencia
  { nome: "so_legado=10 so_research=0  (regime de hoje)", g: { so_legado: 10, so_research: 0, entidades_migradas: 0, entidades_total: 630 }, coincide: false },
  { nome: "so_legado=0  so_research=3  (o regime que mentia)", g: { so_legado: 0, so_research: 3, entidades_migradas: 0, entidades_total: 630 }, coincide: false },
  { nome: "so_legado=4  so_research=3  (as duas divergem)", g: { so_legado: 4, so_research: 3, entidades_migradas: 0, entidades_total: 630 }, coincide: false },
  { nome: "so_legado=0  so_research=0  fase incompleta", g: { so_legado: 0, so_research: 0, entidades_migradas: 12, entidades_total: 630 }, coincide: true },
  { nome: "so_legado=0  so_research=0  fase completa", g: { so_legado: 0, so_research: 0, entidades_migradas: 630, entidades_total: 630 }, coincide: true },
];

let falhas = 0;
for (const caso of casos) {
  const texto = renderIndex(grafo(caso.g));
  const publicou = texto.includes(MENTIRA);
  const ok = publicou === caso.coincide;
  if (!ok) falhas += 1;
  const linha = texto.split("\n").find((l) => l.includes("Quando a leitura do legado pode cair") || l.includes(MENTIRA)) || "(nenhuma)";
  console.log(`${ok ? "PASSOU" : "FALHOU"}  ${caso.nome}`);
  console.log(`        publica "${MENTIRA}": ${publicou} (esperado ${caso.coincide})`);
  console.log(`        linha: ${linha.trim()}`);
}
console.log(`\n${casos.length - falhas}/${casos.length} regimes corretos, ${falhas} falhando`);
process.exit(falhas ? 1 : 0);
