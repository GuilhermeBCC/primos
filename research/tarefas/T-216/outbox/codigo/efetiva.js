#!/usr/bin/env node
// research-meta
// id: T-216-efetiva
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-05
// atualizado_em: 2026-10-05
// Passo (6): consulta `efetiva` publicada por V1 e V2 para termos com comando LaTeX.
// Uso: node efetiva.js <v1/portao-precedencia.js> <v2/portao-precedencia.js>
"use strict";
const path = require("node:path");

const TERMOS = [String.raw`k\ln k`, String.raw`\ln`, String.raw`b\zeta_3`, String.raw`\Omega\left`, String.raw`\max\|\psi\|`, String.raw`\frac{1}{2}`, String.raw`x\log x`, String.raw`\sqrt{p}`, String.raw`\theta_{EC}`, String.raw`a_p/\sqrt{p}`];

function tabela(v1, v2, termos = TERMOS) {
  const n1 = require(path.resolve(v1)).normalizar, n2 = require(path.resolve(v2)).normalizar;
  const cel = (s) => String(s).replace(/\|/g, "\\|");
  const linhas = ["| termo | JSON.stringify | efetiva V1 (107a90fe) | efetiva V2 |", "|---|---|---|---|"];
  for (const t of termos) linhas.push(`| \`${cel(t)}\` | \`${cel(JSON.stringify(t))}\` | \`${n1(t)}\` | \`${n2(t)}\` |`);
  return linhas.join("\n");
}

module.exports = { TERMOS, tabela };

if (require.main === module) console.log(tabela(process.argv[2], process.argv[3]));
