// contar-propriedade.js — T-136, criterio de aceitacao 1.
// Le SO o bundle congelado: o parser e o de propriedade.js congelado, o alvo e o
// propriedade.md congelado. Nao toca o repositorio vivo.
// Uso (de dentro de research/tarefas/T-136/bundle): node ../outbox/codigo/contar-propriedade.js
"use strict";
const path = require("node:path");
const B = path.resolve(__dirname, "..", "..", "bundle", "arquivos");

const limpa = (s) => String(s || "").replace(/`/g, "");

// Recebe os registros de parseOwnership e devolve a contagem publicada em RES-T-136 secao 1.
function contar(r) {
  const com = r.filter((x) => x.origem_legada || x.hash_legado);
  const ambos = r.filter((x) => x.origem_legada && x.hash_legado);
  const soUma = r.filter((x) => Boolean(x.origem_legada) !== Boolean(x.hash_legado));
  const origens = new Set(ambos.map((x) => limpa(x.origem_legada)));
  const porFase = {};
  for (const x of r) {
    const f = x.fase;
    porFase[f] ??= { linhas: 0, com_origem_e_hash: 0, sem_nenhuma: 0 };
    porFase[f].linhas += 1;
    if (x.origem_legada && x.hash_legado) porFase[f].com_origem_e_hash += 1;
    if (!x.origem_legada && !x.hash_legado) porFase[f].sem_nenhuma += 1;
  }
  const raizes = {};
  for (const o of origens) { const k = o.split("/")[0]; raizes[k] = (raizes[k] || 0) + 1; }
  const ext = {};
  for (const o of origens) { const e = path.extname(o).toLowerCase() || "(sem)"; ext[e] = (ext[e] || 0) + 1; }
  const hashesDistintos = new Set(ambos.map((x) => x.hash_legado));
  // origens compartilhadas por mais de uma linha
  const porOrigem = new Map();
  for (const x of ambos) { const o = limpa(x.origem_legada); porOrigem.set(o, (porOrigem.get(o) || 0) + 1); }
  const compartilhadas = [...porOrigem.values()].filter((n) => n > 1);
  return {
    cabecalho: Object.keys(r[0] || {}),
    linhas_de_dados: r.length,
    com_alguma_das_duas_colunas: com.length,
    com_origem_e_hash: ambos.length,
    com_so_uma: soUma.length,
    origens_distintas: origens.size,
    hashes_distintos: hashesDistintos.size,
    origens_citadas_por_mais_de_uma_linha: compartilhadas.length,
    linhas_nessas_origens: compartilhadas.reduce((a, b) => a + b, 0),
    por_fase: porFase,
    origens_por_raiz: raizes,
    origens_por_extensao: ext,
  };
}

module.exports = { contar };

if (require.main === module) {
  const { parseOwnershipFile } = require(path.join(B, "research", "ferramentas", "propriedade.js"));
  const m = parseOwnershipFile(path.join(B, "research", "migracao", "propriedade.md"));
  console.log(JSON.stringify(contar(m.records), null, 2));
}
