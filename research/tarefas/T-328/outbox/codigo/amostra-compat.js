#!/usr/bin/env node
// research-meta
// id: research.t328.amostra-compat
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-10
// atualizado_em: 2026-12-10
"use strict";

// T-328, criterio de morte 3, pelo CODIGO REAL: para cada citacao ancorada que RESOLVIA literalmente na arvore `antes`
// (saida de medir-referencias.js medir), chama `resolverCompat` de `lib/legado.js` da arvore `depois` e confere que o
// resultado existe no disco de `depois`. Agrega por superficie e lista as violacoes. Citacao a diretorio (`fontes-t225/`)
// e conferida pelo mesmo caminho (existe como pasta).
//   node amostra-compat.js <antes.json> <raiz-depois> [saida.json]
// Sai com 1 se alguma citacao que resolvia antes nao resolve depois.

const fs = require("node:fs");
const path = require("node:path");

function amostrar(antesJson, raizDepois) {
  const { resolverCompat } = require(path.join(path.resolve(raizDepois), "lib", "legado.js"));
  const dados = JSON.parse(fs.readFileSync(antesJson, "utf8"));
  const unicas = new Map();
  for (const c of dados.citacoes) {
    if (!c.ancorada || !c.existe_literal || c.forma !== "antigo") continue;
    const k = c.citado.replace(/\/$/, "");
    if (!unicas.has(k)) unicas.set(k, { citado: k, superficies: new Set() });
    unicas.get(k).superficies.add(c.superficie);
  }
  const violacoes = [];
  const porSuperficie = {};
  let compat = 0;
  for (const u of unicas.values()) {
    const r = resolverCompat(raizDepois, u.citado);
    const ok = fs.existsSync(r.absoluto);
    if (r.compat) compat += 1;
    for (const s of u.superficies) { porSuperficie[s] = porSuperficie[s] || { caminhos_distintos: 0, resolvem: 0 }; porSuperficie[s].caminhos_distintos += 1; if (ok) porSuperficie[s].resolvem += 1; }
    if (!ok) violacoes.push(u.citado);
  }
  const citacoesAntigasQueResolviam = dados.citacoes.filter((c) => c.ancorada && c.existe_literal && c.forma === "antigo").length;
  return { citacoes_antigas_que_resolviam_antes: citacoesAntigasQueResolviam, caminhos_distintos: unicas.size, resolvem_depois_pelo_codigo_real: unicas.size - violacoes.length, dos_quais_so_por_compat: compat, violacoes: violacoes.length, por_superficie: porSuperficie, primeiras_violacoes: violacoes.slice(0, 20) };
}

function main(argv) {
  const [antes, raiz, saida] = argv;
  if (!antes || !raiz) { console.error("uso: amostra-compat.js <antes.json> <raiz-depois> [saida.json]"); return 2; }
  const r = amostrar(antes, raiz);
  if (saida) fs.writeFileSync(saida, JSON.stringify(r, null, 2) + "\n");
  console.log(JSON.stringify(r, null, 2));
  return r.violacoes ? 1 : 0;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));
module.exports = { amostrar, main };
