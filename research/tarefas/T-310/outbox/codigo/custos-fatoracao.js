// research-meta
// id: research.tarefas.t-310.codigo.custos-fatoracao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-27
// atualizado_em: 2026-11-27
//
// T-310 (OP-1020). Compara, em log2(custo), os limites de fatoracao citados nos dois papers do
// Cogentic com as leituras do Objetivo 3. Uso: node custos-fatoracao.js
// Grava SOMENTE em research/tarefas/T-310/outbox/tabelas/ (recusa qualquer outro destino).
//
// UNIDADES NAO SAO COMENSURAVEIS: Fermat/trial contam passos; L[.,.] e o limite assintotico de
// operacoes de bit; o limite deterministico tem constante C_fac nao numerica no paper. A tabela
// serve para ORDEM DE GRANDEZA DO EXPOENTE, nao para tempo de relogio.
//
// CONVENCOES DECLARADAS (nada disto e medicao):
//  - L_N[a,c] := exp(c (ln N)^a (ln ln N)^(1-a)), com o(1) := 0 (o paper define T <= L_N[a,c] por
//    limsup; para N finito nenhum numero concreto esta provado, ver resultado.md).
//  - Limite deterministico: T <= C_fac exp(3 (ln N)^(3/4)); C_fac nao e dado numericamente no
//    paper deterministic_factoring_l34 (Teorema 1.1, secao 1.2); aqui C_fac := 1 (ESCOLHA, nao fonte).
"use strict";
const fs = require("node:fs");
const path = require("node:path");

const LN2 = Math.LN2;
// ---------------- constantes e fontes ----------------
const CONST = {
  gnfs: { valor: Math.cbrt(64 / 9), fonte: "(64/9)^(1/3) lido em integer_factorization/paper.pdf secao 1.1 (citando Buhler-Lenstra-Pomerance e Coppersmith, NAO lidos); heuristico segundo o proprio paper", verificacao: "constante lida do paper, nao de fonte primaria" },
  lp: { valor: 1, fonte: "L_N[1/2,1], Lenstra-Pomerance 1992, como citado em integer_factorization/paper.pdf resumo e secao 1.1 (artigo original NAO lido)", verificacao: "citada pelo paper" },
  dixon: { valor: 2 * Math.SQRT2, fonte: "L_N[1/2,2 sqrt 2], Dixon, secao 1.1 de integer_factorization (citado)", verificacao: "citada pelo paper" },
  lv: { valor: 105, fonte: "Teorema 1.1(2) de integer_factorization (tempo esperado Las Vegas); espaco L_N[1/3,40]", verificacao: "lida no enunciado" },
  detExp: { valor: 3, fonte: "Teorema 1.1 de deterministic_factoring_l34 (secao 1.2): T <= C_fac exp(3 (ln N)^(3/4))", verificacao: "lida no enunciado; C_fac := 1 por escolha" },
  crt: { valor: 0.048, fonte: "fontes-legadas/brain/shared/referencias/fatoracao_hibrida_crt_vs_sieve.md linha 51 ('4.8%' de densidade com M1 = 30030); prosa legada", verificacao: "reconstrucao independente abaixo; ver auditoria" },
};

// ---------------- funcoes ----------------
const lnN = (bits) => bits * LN2;
const lnlnN = (bits) => Math.log(lnN(bits));
const log2L = (bits, a, c) => (c * Math.pow(lnN(bits), a) * Math.pow(lnlnN(bits), 1 - a)) / LN2;
const log2Det = (bits, expo, c3 = 3) => (c3 * Math.pow(lnN(bits), expo)) / LN2; // C_fac = 1
const log2Sqrt = (bits) => bits / 2;
const log2Frac = (bits, e) => bits * e;

function main() {
  // ---------------- ground truth: o programa se confere antes de produzir ----------------
  const verificacoes = [];
  function checar(nome, ok, detalhe) { verificacoes.push({ nome, ok, detalhe }); }
  checar("cubo de (64/9)^(1/3) == 64/9", Math.abs(Math.pow(CONST.gnfs.valor, 3) - 64 / 9) < 1e-12, `valor=${CONST.gnfs.valor.toFixed(6)}`);
  checar("(64/9)^(1/3) arredonda a 1,923", CONST.gnfs.valor.toFixed(3) === "1.923", CONST.gnfs.valor.toFixed(3));
  checar("log2(sqrt(2^1024)) == 512", log2Sqrt(1024) === 512, String(log2Sqrt(1024)));
  checar("ln(2^1024) ~= 709.78", Math.abs(lnN(1024) - 709.782712893384) < 1e-9, lnN(1024).toFixed(9));
  checar("L[1/2,1] a 64 bits: log2 == sqrt(ln N lnln N)/ln2", Math.abs(log2L(64, 0.5, 1) - Math.sqrt(lnN(64) * lnlnN(64)) / LN2) < 1e-12, log2L(64, 0.5, 1).toFixed(6));
  checar("L[1,1] == N (a=1): log2 == bits", Math.abs(log2L(1000, 1, 1) - 1000) < 1e-9, log2L(1000, 1, 1).toFixed(9));
  // Fermat: A - sqrt(N) ~ (q-p)^2/(8 sqrt N) conferido em inteiros exatos (N do documento legado)
  function isqrtBig(n) { if (n < 2n) return n; let x = 1n << BigInt((n.toString(2).length + 1) >> 1); while (true) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; } }
  const N_DOC = 100010000000000000320050999999999999031n; // linha 6 de fatoracao_hibrida_crt_vs_sieve.md
  // Os fatores sao achados por busca limitada: se N = (1e19+u)(1e19+v) com u+v ~ 1e15, entao u ~ (S - sqrt(S^2-4P))/2 para P = N - 1e38 - S*1e19 (aprox.).
  // Busca de divisor em janela [base-2e6, base+2e6]; a verificacao e p*q === N em BigInt (sem confiar na aproximacao).
  const S = 10n ** 15n, P = 320050999999999999031n; const disc = S * S - 4n * P; const r = isqrtBig(disc);
  const base = 10n ** 19n + (S - r) / 2n; let p = null;
  for (let d = -2000000n; d <= 2000000n; d++) { const c = base + d; if (N_DOC % c === 0n) { p = c; break; } }
  const q = p === null ? 0n : N_DOC / p;
  checar("N do documento legado = p*q exato (BigInt), p e q > 1e19", p !== null && p * q === N_DOC && p > 10n ** 19n && p < q, `p=${p} q=${q}`);
  const rootN = isqrtBig(N_DOC);
  const A = (p + q) / 2n; const dist = A - rootN;
  const gap = q - p;
  const dTeo = Number(gap) * Number(gap) / (8 * Math.sqrt(Number(N_DOC)));
  checar("distancia A - ceil(sqrt N) ~ 12.5e9 (doc) e ~ gap^2/(8 sqrt N)", Math.abs(Number(dist) - 12.5e9) / 12.5e9 < 0.01 && Math.abs(Number(dist) - dTeo) / dTeo < 0.01, `exato=${dist} formula=${dTeo.toExponential(4)} gap=${gap}`);

  // Densidade do filtro de Fermat com M1 = 30030 para o N do documento: fracao de A mod p tal que A^2 - N e quadrado (ou 0) mod p
  function densidadeFermat(N, primos) {
    let dens = 1; const por = [];
    for (const pr of primos) {
      const m = BigInt(pr); const Nm = Number(N % m); const quad = new Set();
      for (let x = 0; x < pr; x++) quad.add((x * x) % pr);
      let c = 0; for (let a = 0; a < pr; a++) { const d = (((a * a - Nm) % pr) + pr) % pr; if (quad.has(d)) c++; }
      por.push(`${pr}:${c}/${pr}`); dens *= c / pr;
    }
    return { dens, por };
  }
  const dens30030 = densidadeFermat(N_DOC, [2, 3, 5, 7, 11, 13]);

  // ---------------- tabela principal ----------------
  const BITS = [512, 1024, 2048, 4096];
  const colunas = [
    ["sqrtN_trial_Fermat_pior_caso", (b) => log2Sqrt(b)],
    ["sqrtN_x0.048", (b) => log2Sqrt(b) + Math.log2(CONST.crt.valor)],
    ["N^(1/3)_Lehman", (b) => log2Frac(b, 1 / 3)],
    ["N^(1/5)_Harvey", (b) => log2Frac(b, 1 / 5)],
    ["L[1/2,1]_LenstraPomerance", (b) => log2L(b, 0.5, CONST.lp.valor)],
    ["L[1/3,1.923]_GNFS_heur", (b) => log2L(b, 1 / 3, CONST.gnfs.valor)],
    ["L[1/3,105]_Google_LV", (b) => log2L(b, 1 / 3, CONST.lv.valor)],
    ["exp(3(lnN)^(3/4))_Google_det_Cfac=1", (b) => log2Det(b, 0.75)],
  ];
  const linhas = [];
  linhas.push(["bits_N", ...colunas.map((c) => c[0])].join(","));
  for (const b of BITS) linhas.push([b, ...colunas.map(([, f]) => f(b).toFixed(2))].join(","));

  // ---------------- cruzamentos (bisseccao sobre bits, reais) ----------------
  function raiz(f, lo, hi) { // f(lo) e f(hi) de sinais opostos
    let a = lo, b = hi; const fa = f(a);
    for (let i = 0; i < 200; i++) { const m = Math.sqrt(a * b); const fm = f(m); if ((fm > 0) === (fa > 0)) a = m; else b = m; }
    return Math.sqrt(a * b);
  }
  function primeiroCruzamento(f, lo = 64, hi = 1e18) { // varre geometricamente; devolve o primeiro bits com f mudando de sinal
    let prev = lo, fp = f(prev);
    for (let x = lo * 1.05; x <= hi; x *= 1.05) { const fx = f(x); if ((fx > 0) !== (fp > 0)) return raiz(f, prev, x); prev = x; fp = fx; }
    return null;
  }
  const cruz = [
    ["L[1/3,105] < sqrt(N)", (b) => log2L(b, 1 / 3, 105) - log2Sqrt(b)],
    ["L[1/3,105] < N^(1/3)", (b) => log2L(b, 1 / 3, 105) - log2Frac(b, 1 / 3)],
    ["L[1/3,105] < N^(1/5)", (b) => log2L(b, 1 / 3, 105) - log2Frac(b, 1 / 5)],
    ["L[1/3,105] < L[1/2,1]", (b) => log2L(b, 1 / 3, 105) - log2L(b, 0.5, 1)],
    ["L[1/3,1.923] < L[1/2,1]", (b) => log2L(b, 1 / 3, CONST.gnfs.valor) - log2L(b, 0.5, 1)],
    ["exp(3 lnN^(3/4)) < sqrt(N)  (Cfac=1)", (b) => log2Det(b, 0.75) - log2Sqrt(b)],
    ["exp(3 lnN^(3/4)) < N^(1/3)  (Cfac=1)", (b) => log2Det(b, 0.75) - log2Frac(b, 1 / 3)],
    ["exp(3 lnN^(3/4)) < N^(1/5)  (Cfac=1)", (b) => log2Det(b, 0.75) - log2Frac(b, 1 / 5)],
    ["exp(3 lnN^(3/4)) < L[1/2,1]  (Cfac=1)", (b) => log2Det(b, 0.75) - log2L(b, 0.5, 1)],
  ];
  const cruzLinhas = ["relacao,bits_do_cruzamento (primeiro sinal; busca 64..1e18 bits, passo 5%; '-' = sem cruzamento)"];
  for (const [nome, f] of cruz) { const x = primeiroCruzamento(f); cruzLinhas.push(`${nome},${x === null ? "-" : x.toPrecision(5)}`); }
  // os cruzamentos do L[1/3,c] com N^(a) podem ter DOIS pontos (L[1/3] cresce mais devagar que N^a para N grande); a varredura devolve o primeiro.

  // ---------------- chaves fracas (Fermat): quanto de |q-p| cai em 2^k passos ----------------
  // passos(delta) ~ sqrt(N) delta^2 / 8, delta = (q-p)/sqrt(N). Verificado em inteiros exatos acima (N do documento).
  const fracas = ["bits_N,log2_passos_Fermat_se_|q-p|=1e-4*sqrtN,log2_max(|q-p|)_para_2^64_passos,idem_com_filtro_x0.048,fracao_dos_bits_de_sqrtN_compartilhados_(2^64)"];
  for (const b of BITS) {
    const d = 1e-4;
    const passos = b / 2 + 2 * Math.log2(d) - 3;
    const gapK = (k) => b / 4 + (k + 3) / 2; // log2(q-p) maximo para 2^k passos
    const k = 64, kCrt = 64 - Math.log2(CONST.crt.valor); // x0.048 equivale a 2^(64+4.38) passos "brutos"
    const compart = 1 - (gapK(k) - 0) / (b / 2);
    fracas.push(`${b},${passos.toFixed(2)},${gapK(k).toFixed(2)},${gapK(kCrt).toFixed(2)},${compart.toFixed(3)}`);
  }

  // ---------------- saida ----------------
  const lixo = [];
  lixo.push("# custos-fatoracao.js (T-310) -- log2 do custo; unidades NAO comensuraveis (ver cabecalho)");
  lixo.push("## verificacoes (ground truth antes da producao)");
  for (const v of verificacoes) lixo.push(`${v.ok ? "OK  " : "FALHA"} ${v.nome} :: ${v.detalhe}`);
  if (verificacoes.some((v) => !v.ok)) { lixo.push("ALGUMA VERIFICACAO FALHOU: nenhum resultado deste programa vale."); console.log(lixo.join("\n")); process.exit(1); }
  lixo.push("## auditoria do filtro CRT '4.8%' (reconstrucao: A mod p com A^2 - N quadrado ou 0 mod p, N do documento)");
  lixo.push(`produto dos primos = ${[2,3,5,7,11,13].reduce((a,b)=>a*b,1)}; saltados = ${(100 - dens30030.dens * 100).toFixed(3)}%`);
  lixo.push(`primos 2,3,5,7,11,13 -> por primo ${dens30030.por.join(" ")} ; densidade = ${(dens30030.dens * 100).toFixed(3)}% (documento legado: 4.8%; esta e uma RECONSTRUCAO por definicao minha, nao o codigo fatorador_crt_omp.c)`);
  lixo.push("## constantes e fontes");
  for (const [k, c] of Object.entries(CONST)) lixo.push(`${k}=${c.valor} | fonte: ${c.fonte} | ${c.verificacao}`);
  lixo.push("## tabela: log2(custo)");
  lixo.push(...linhas);
  lixo.push("## cruzamentos (bits de N)");
  lixo.push(...cruzLinhas);
  lixo.push("## chaves fracas via Fermat (delta = (q-p)/sqrt N)");
  lixo.push(...fracas);

  const outDir = path.resolve(__dirname, "..", "tabelas");
  if (!outDir.replace(/\\/g, "/").endsWith("research/tarefas/T-310/outbox/tabelas")) { console.error("destino fora da outbox de T-310; recusado: " + outDir); process.exit(2); }
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "custos.csv"), linhas.join("\n") + "\n");
  fs.writeFileSync(path.join(outDir, "cruzamentos.csv"), cruzLinhas.join("\n") + "\n");
  fs.writeFileSync(path.join(outDir, "chaves-fracas.csv"), fracas.join("\n") + "\n");
  fs.writeFileSync(path.join(outDir, "saida.txt"), lixo.join("\n") + "\n");
  console.log(lixo.join("\n"));

}

module.exports = { log2L, log2Det, log2Sqrt, log2Frac, CONST };
if (require.main === module) main();
