#!/usr/bin/env node
// research-meta
// id: T-193-codigo-conferir-anomalias
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// T-193, secao 7 do papel (anomalia nao se silencia). Confere, com crivo proprio e ground truth
// impresso, tres numeros que as copias recuperadas publicam:
//  (a) horizonte_eventos_primos.md L44: "Primos Novos" 417.441 no dominio X^2 = 4.879.681 (salto 3);
//      compara com pi(4879681) - pi(2209) e com pi(4879681) - 4.
//  (b) horizonte_eventos_primos.md L42-44: H(bit) medido nos saltos 1-3 (0.0000, 0.9380, 0.9539),
//      contra a "Segunda Lei" de L286-288 (H_{k+1} < H_k): recalcula a entropia binaria das p da tabela.
//  (c) CONJECTURA_REPULSAO_FORMAL.md L72-102 e L189-198: razao C_V^2 / omega por linha, que o artefato
//      nunca calcula, e que e a grandeza do enunciado C_V(M_1)^2 <= C*omega.
// NAO executa nenhum programa recuperado: so le o texto das copias e roda um crivo de Eratostenes.

const fs = require("node:fs");
const path = require("node:path");

const DIR = path.resolve(__dirname, "..", "artefatos-recuperados");

function crivo(n) {
  const composto = new Uint8Array(n + 1); composto[0] = 1; composto[1] = 1;
  for (let i = 2; i * i <= n; i += 1) if (!composto[i]) for (let j = i * i; j <= n; j += i) composto[j] = 1;
  return composto;
}
function pi(composto, x) { let c = 0; for (let i = 2; i <= x; i += 1) if (!composto[i]) c += 1; return c; }
function h2(p) { return p <= 0 || p >= 1 ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p)); }

function linhas(nome) { return fs.readFileSync(path.join(DIR, nome), "utf8").split("\n"); }

function medir() {
  const N = 10_000_000;
  const c = crivo(N);
  const groundTruth = { "pi(1e6)": pi(c, 1e6), "pi(1e7)": pi(c, 1e7), esperado: { "pi(1e6)": 78498, "pi(1e7)": 664579 } };
  groundTruth.confere = groundTruth["pi(1e6)"] === 78498 && groundTruth["pi(1e7)"] === 664579;

  const hz = linhas("horizonte_eventos_primos.md");
  const a = {
    linha_44: hz[43],
    "pi(4879681)": pi(c, 4879681),
    "pi(2209)": pi(c, 2209),
    publicado_primos_novos: 417441,
  };
  a["pi(4879681)-pi(2209)"] = a["pi(4879681)"] - a["pi(2209)"];
  a["pi(4879681)-4"] = a["pi(4879681)"] - 4;
  a.publicado_excede_pi_X2 = a.publicado_primos_novos > a["pi(4879681)"];

  const b = { linhas_42_44: [hz[41], hz[42], hz[43]], linha_288: hz[287] };
  b.recalculo = [1.0, 0.6455, 0.3743].map((p) => ({ p, H_bit: Number(h2(p).toFixed(4)) }));
  b.H_publicado = [0.0, 0.938, 0.9539];
  b.monotona_decrescente_no_publicado = b.H_publicado[1] < b.H_publicado[0] && b.H_publicado[2] < b.H_publicado[1];

  const cj = linhas("CONJECTURA_REPULSAO_FORMAL.md");
  const k0 = [];
  for (let i = 72; i <= 102; i += 1) {
    const cel = cj[i - 1].split("|").map((s) => s.replace(/\*|\$/g, "").trim());
    const p = Number(cel[1]), omega = Number(cel[2]), cv2 = Number(cel[6]);
    if (Number.isFinite(p) && Number.isFinite(omega) && Number.isFinite(cv2) && omega > 0) k0.push({ linha: i, p, omega, cv2, razao: Number((cv2 / omega).toFixed(4)) });
  }
  const multi = [];
  for (let i = 189; i <= 198; i += 1) {
    const cel = cj[i - 1].split("|").map((s) => s.trim());
    multi.push({ linha: i, p: Number(cel[1]), k: Number(cel[2]), cv2_k1: Number(cel[7]) });
  }
  const razoes = k0.map((r) => r.razao);
  const c_ = { linhas_k0_lidas: k0.length, k0, multiescala: multi,
    razao_min: Math.min(...razoes), razao_max: Math.max(...razoes),
    omega_min: Math.min(...k0.map((r) => r.omega)), omega_max: Math.max(...k0.map((r) => r.omega)),
    linha_104: cj[103] };
  return { groundTruth, a, b, c: c_ };
}

module.exports = { medir, crivo, pi, h2 };

if (require.main === module) {
  const r = medir();
  process.stdout.write(`${JSON.stringify(r, null, 2)}\n`);
  process.exitCode = r.groundTruth.confere ? 0 : 1;
}
