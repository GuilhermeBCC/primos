#!/usr/bin/env node
// research-meta
// id: research.evidencias.detector-tautologia-v2
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-11
// atualizado_em: 2026-08-11
"use strict";

// Sucessor de `obsidian/labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js`,
// entregue por T-013 para resolver `OP-004`.
//
// O QUE MUDA, E SO ISSO: nenhum veredito sai daqui sem dizer em que REGIME foi produzido.
//
// O detector original ajusta um polinomio em p sobre os primos do dataset e chama de
// tautologico o campo cujo residuo relativo fica abaixo do limiar. O teste que da nome a
// ferramenta — avaliar em p COMPOSTO, onde uma identidade polinomial verdadeira continua
// valendo e um ajuste sobre primos nao continua — nunca foi implementado.
//
// A tarefa NAO manda implementa-lo a forca, e a razao importa: para campos que so existem
// como coluna de dados medida em primos, `u` e `T5` entre eles, nao ha valor em composto
// para avaliar. Estender o dominio e decisao matematica, nao de engenharia; implementar sem
// resolver isso produziria um gate que sempre falha — pior que nao ter gate.
//
// A saida honesta e declarar o regime:
//
//   DIRETO       o campo tem formula fechada em p, avaliavel em composto. O teste roda fora
//                do conjunto de primos e o veredito e DECISIVO.
//   INTERPOLADO  o campo so existe medido nos primos. O veredito vem de ajuste sobre primos
//                e NAO distingue identidade polinomial de coincidencia de ajuste.
//
// Um campo INTERPOLADO marcado 'tautologico' e suspeita, nao conclusao. Chamar as duas
// coisas pelo mesmo nome foi o defeito.

const fs = require("node:fs");
const path = require("node:path");

const LIMIAR = 1e-9;
const GRAU_MAX = 6;

// --- ajuste polinomial (mesma matematica do original) ---------------------------------
function polyFitResidual(xs, ys, d) {
  const m = d + 1;
  const A = [];
  for (let i = 0; i < m; i += 1) {
    const linha = [];
    for (let j = 0; j < m; j += 1) linha.push(xs.reduce((s, x) => s + x ** (i + j), 0));
    linha.push(xs.reduce((s, x, k) => s + x ** i * ys[k], 0));
    A.push(linha);
  }
  for (let c = 0; c < m; c += 1) {
    let piv = c;
    for (let r = c + 1; r < m; r += 1) if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r;
    if (Math.abs(A[piv][c]) < 1e-300) return Infinity;
    [A[c], A[piv]] = [A[piv], A[c]];
    for (let r = 0; r < m; r += 1) {
      if (r === c) continue;
      const f = A[r][c] / A[c][c];
      for (let k = c; k <= m; k += 1) A[r][k] -= f * A[c][k];
    }
  }
  const coef = A.map((linha, i) => linha[m] / A[i][i]);
  const escala = Math.max(...ys.map(Math.abs), 1);
  let maxRes = 0;
  for (let k = 0; k < xs.length; k += 1) {
    let pred = 0;
    for (let i = 0; i < m; i += 1) pred += coef[i] * xs[k] ** i;
    maxRes = Math.max(maxRes, Math.abs(pred - ys[k]));
  }
  return { residuo: maxRes / escala, coef };
}

function melhorAjuste(xs, ys) {
  let melhor = { d: null, residuo: Infinity, coef: null };
  for (let d = 1; d <= GRAU_MAX; d += 1) {
    const r = polyFitResidual(xs, ys, d);
    if (r !== Infinity && r.residuo < melhor.residuo) melhor = { d, ...r };
  }
  return melhor;
}

// --- o regime -------------------------------------------------------------------------
// Campo com formula fechada e testavel em composto; campo que so existe como coluna medida
// nao e. A lista de formulas fechadas e DECLARADA, nao adivinhada: adivinhar dominio foi
// justamente o que OP-004 proibe.
const FORMULAS_FECHADAS = {
  O_256: (p) => -30 * p ** 4 + 540 * p ** 3 - 3570 * p ** 2 + 10260 * p - 10800,
  O_11: (p) => 30 * p ** 3 - 540 * p ** 2 + 3210 * p - 6300,
  "T[0]": (p) => (p - 2) * (p - 3) * (p - 4) * (p - 5) * (p - 6),
};

// Compostos de controle: precisam estar na mesma faixa dos primos do dataset, senao a
// extrapolacao do ajuste responde por diferenca de escala e nao por quebra da identidade.
function compostosNaFaixa(primos, quantos = 12) {
  const ehPrimo = new Set(primos);
  const lo = Math.min(...primos), hi = Math.max(...primos);
  const saida = [];
  for (let n = lo + 1; n < hi && saida.length < quantos; n += 1) {
    if (ehPrimo.has(n)) continue;
    let composto = n > 3;
    for (let d = 2; d * d <= n && composto; d += 1) if (n % d === 0) { composto = true; break; }
    if (composto && ![2, 3, 5, 7].some((q) => n === q)) saida.push(n);
  }
  return saida;
}

function avaliar(nome, primos, valores) {
  const ajuste = melhorAjuste(primos, valores);
  const capacidade = primos.length / (ajuste.d + 1);
  const base = {
    campo: nome,
    grau: ajuste.d,
    residuo: ajuste.residuo,
    pontos: primos.length,
    // Residuo baixo com poucos pontos por coeficiente e capacidade de ajuste, nao identidade.
    capacidadeSuspeita: capacidade < 3,
  };
  const formula = FORMULAS_FECHADAS[nome];
  if (!formula) {
    return {
      ...base,
      regime: "INTERPOLADO",
      veredito: ajuste.residuo < LIMIAR ? "suspeito_tautologico" : "conteudo_aritmetico_aparente",
      decisivo: false,
      porque: "campo so existe medido nos primos; sem formula fechada declarada nao ha valor em composto para avaliar. O ajuste nao distingue identidade de coincidencia.",
    };
  }
  const compostos = compostosNaFaixa(primos);
  const { coef } = melhorAjuste(primos, valores);
  let maxDesvio = 0;
  for (const n of compostos) {
    let pred = 0;
    for (let i = 0; i < coef.length; i += 1) pred += coef[i] * n ** i;
    maxDesvio = Math.max(maxDesvio, Math.abs(pred - formula(n)) / Math.max(Math.abs(formula(n)), 1));
  }
  const sobrevive = maxDesvio < 1e-6;
  return {
    ...base,
    regime: "DIRETO",
    veredito: sobrevive ? "tautologico" : "ajuste_so_nos_primos",
    decisivo: true,
    compostosTestados: compostos.length,
    desvioMaxComposto: maxDesvio,
    porque: sobrevive
      ? `identidade sobrevive em ${compostos.length} compostos da mesma faixa; e polinomio em p, nao conteudo aritmetico`
      : `o ajuste quebra em composto (desvio ${maxDesvio.toExponential(2)}): vale so sobre os primos amostrados`,
  };
}

function main(argv) {
  const arquivo = argv[0];
  if (!arquivo || !fs.existsSync(arquivo)) {
    console.error("uso: detector-tautologia-v2.js <dataset.json>");
    return 1;
  }
  const D = JSON.parse(fs.readFileSync(arquivo, "utf8"));
  const primos = D.primes || D.p || D.primos;
  if (!Array.isArray(primos)) { console.error('dataset sem campo "primes"'); return 1; }

  console.log(`Dataset: ${path.basename(arquivo)} — ${primos.length} primos (${primos[0]}..${primos.at(-1)})`);
  console.log("");
  console.log("regime      | campo        | grau | residuo    | veredito");
  console.log("------------|--------------|------|------------|--------------------------------");
  const resultados = [];
  for (const [chave, arr] of Object.entries(D)) {
    if (chave === "primes" || !Array.isArray(arr) || arr.length !== primos.length) continue;
    if (typeof arr[0] !== "number") continue;
    const r = avaliar(chave, primos, arr);
    resultados.push(r);
    console.log(`${r.regime.padEnd(11)} | ${chave.padEnd(12)} | ${String(r.grau).padStart(4)} | ${r.residuo.toExponential(2)} | ${r.veredito}`);
    if (r.capacidadeSuspeita) console.log(`            | ^ ${r.pontos} pontos para grau ${r.grau}: residuo baixo pode ser capacidade de ajuste`);
  }
  const diretos = resultados.filter((r) => r.decisivo).length;
  console.log("");
  console.log(`${resultados.length} campo(s): ${diretos} com veredito DECISIVO, ${resultados.length - diretos} apenas INTERPOLADO.`);
  if (diretos < resultados.length) {
    console.log("Campos INTERPOLADOS nao tiveram o teste direto executado — o dominio deles nao");
    console.log("esta definido fora dos primos. 'suspeito_tautologico' e suspeita, nao veredito.");
  }
  return 0;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));

module.exports = { avaliar, compostosNaFaixa, melhorAjuste };
