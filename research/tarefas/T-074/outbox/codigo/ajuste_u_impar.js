#!/usr/bin/env node
// research-meta
// id: research.tarefas.t-074.codigo.ajuste-u-impar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
//
// T-074 etapa 1 - PRE-REGISTRO (secao 2 do papel; escrito antes da implementacao)
//
// HIPOTESE: se as 7 orbitas residuais 102,103,224,479,491,517,547 admitem forma fechada em
//   Z[p,u] com u de expoente IMPAR (u = membro impar de p = u^2 + v^2, normalizado por
//   u = 1 mod 4), entao existe combinacao exata de monomios p^i u^j com j impar permitido que
//   reproduz T_O nos 16 primos de ajuste E prediz os 4 primos cegos, porque uma forma fechada
//   e a mesma funcao algebrica dentro e fora do conjunto de ajuste.
// PREDICAO: ajustando nos 16 e avaliando nos 4 cegos, espera-se 4/4 exatos em inteiros
//   (apoiada) ou pelo menos um erro (nao apoiada).
// CRITERIO DE SUCESSO: apoiada se, para as 7 orbitas, alguma base com potencia impar de u
//   ajustar 16/16 exato e predizer 4/4 exato COM MENOS DE 16 TERMOS - base com 16 termos ou
//   mais ajusta 16 pontos por construcao e o ajuste nao mede nada.
// CRITERIO DE MORTE (verbatim da tarefa.md): "falha se toda uma das 7 couber exatamente numa
//   base com potencia impar de u, ajustada em 16 primos e predizendo 4 primos cegos
//   enumerados depois do ajuste, porque entao sao forma fechada em Z[p,u] como as outras 29 e
//   o residuo desta linha e zero; falha tambem se, estendida a base ate grau total 6 em (p,u),
//   nenhuma das 7 for predita corretamente em nenhum primo cego, porque ai o que falhou foi o
//   metodo de ajuste e nao ha achado sobre as orbitas."
// RIGOR PRETENDIDO: R2-R3 (igualdade exata em inteiros sobre dado congelado, com modelo nulo).
"use strict";
const fs = require("node:fs");
const path = require("node:path");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle", "arquivos");
const say = (s) => console.log(s);
let falhas = 0;
const check = (nome, ok, detalhe) => {
  if (!ok) falhas += 1;
  say("[" + (ok ? "OK   " : "FALHA") + "] " + nome + (detalhe === undefined ? "" : "  -> " + detalhe));
};

/* ---------------------------------------------- aritmetica exata (fracao em BigInt) */
const abs = (a) => (a < 0n ? -a : a);
function mdc(a, b) { a = abs(a); b = abs(b); while (b) { const t = a % b; a = b; b = t; } return a; }
function fr(n, d = 1n) {
  if (d === 0n) throw new Error("denominador zero");
  if (d < 0n) { n = -n; d = -d; }
  const g = mdc(n, d) || 1n;
  return { n: n / g, d: d / g };
}
const somaF = (a, b) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const subF = (a, b) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const mulF = (a, b) => fr(a.n * b.n, a.d * b.d);
const divF = (a, b) => { if (b.n === 0n) throw new Error("divisao por zero"); return fr(a.n * b.d, a.d * b.n); };
const ehZero = (a) => a.n === 0n;
const txt = (a) => (a.d === 1n ? String(a.n) : a.n + "/" + a.d);

// Gauss-Jordan exato sobre Q. Sistema com MAIS linhas que colunas e teste real: inconsistencia
// significa que a funcao nao vive na base. Com colunas >= linhas o sistema e genericamente
// sempre consistente e o ajuste nao testa nada - quem chama reporta essa contagem.
function resolveExato(A, y) {
  const m = A.length, n = A[0].length;
  const M = A.map((linha, i) => linha.map((v) => fr(v)).concat([fr(y[i])]));
  const pivoDe = new Array(n).fill(-1);
  let linha = 0;
  for (let col = 0; col < n && linha < m; col += 1) {
    let sel = -1;
    for (let i = linha; i < m; i += 1) if (!ehZero(M[i][col])) { sel = i; break; }
    if (sel === -1) continue;
    const tmp = M[linha]; M[linha] = M[sel]; M[sel] = tmp;
    const piv = M[linha][col];
    for (let j = col; j <= n; j += 1) M[linha][j] = divF(M[linha][j], piv);
    for (let i = 0; i < m; i += 1) {
      if (i === linha || ehZero(M[i][col])) continue;
      const f = M[i][col];
      for (let j = col; j <= n; j += 1) M[i][j] = subF(M[i][j], mulF(f, M[linha][j]));
    }
    pivoDe[col] = linha;
    linha += 1;
  }
  for (let i = linha; i < m; i += 1) if (!ehZero(M[i][n])) return { consistente: false, x: null, posto: linha };
  const x = new Array(n).fill(null).map(() => fr(0n));
  for (let col = 0; col < n; col += 1) if (pivoDe[col] >= 0) x[col] = M[pivoDe[col]][n];
  return { consistente: true, x, posto: linha };
}

/* ---------------------------------------------- entrada: SOMENTE o bundle */
function leTabelaTO() {
  const arq = path.join(BUNDLE, "research", "evidencias", "dados", "TO-7-orbitas-residuais.md");
  const linhas = fs.readFileSync(arq, "utf8").split(/\r?\n/);
  const cab = linhas.findIndex((l) => /^\| orbita \| grau \|/.test(l));
  if (cab < 0) throw new Error("cabecalho da tabela nao encontrado em " + arq);
  // O cabecalho tem `\|O\|` com pipes escapados, entao um split cru desalinha as colunas:
  // pego so as celulas que sao rotulo de primo (`T_<n>`), que e o que define a ordem.
  const primos = linhas[cab].split("|").map((c) => c.trim()).filter((c) => /^T_\d+$/.test(c)).map((c) => Number(c.slice(2)));
  const dados = [];
  for (const l of linhas.slice(cab + 2)) {
    if (!/^\|\s*\d+\s*\|/.test(l)) break;
    const c = l.split("|").slice(1, -1).map((x) => x.trim());
    const T = {};
    primos.forEach((p, i) => { T[p] = Number(c[3 + i]); });
    dados.push({ orbita: Number(c[0]), grau: Number(c[1]), tamanho: Number(c[2]), T });
  }
  return { primos, dados };
}
const AJUSTE = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157];
const CEGOS = [173, 181, 193, 197];

// u = membro impar de p = u^2 + v^2, normalizado por u = 1 mod 4 (enunciado da tarefa.md)
function uNormalizado(p) {
  for (let a = 1; a * a <= p; a += 2) {
    const r = p - a * a, b = Math.round(Math.sqrt(r));
    if (b * b === r && b % 2 === 0) return a % 4 === 1 ? a : -a;
  }
  throw new Error("sem decomposicao para p=" + p);
}
function potencia(b, e) { let r = 1n; for (let k = 0; k < e; k += 1) r *= b; return r; }

/* ---------------------------------------------- bases
 * Peso natural do objeto: deg(p) = 2, deg(u) = 1, porque p = u^2 + v^2. Sob ele a base de 6
 * termos que T-053 usou e T-075 congelou ([1, p, u2, p^2, p*u2, u2^2]) e exatamente
 * {2i + j <= 4, j par}: e a leitura que faz "grau total ate 4" da tarefa.md bater com o
 * artefato congelado. A leitura alternativa (deg p = deg u = 1) tambem e medida. */
function baseW(limite, paridade) {
  const t = [];
  for (let j = 0; j <= limite; j += 1) {
    if (paridade === "par" && j % 2) continue;
    if (paridade === "impar" && j % 2 === 0) continue;
    for (let i = 0; 2 * i + j <= limite; i += 1) t.push({ i, j });
  }
  return t.sort((a, b) => (2 * a.i + a.j) - (2 * b.i + b.j) || a.i - b.i);
}
function baseTD(limite) {
  const t = [];
  for (let j = 0; j <= limite; j += 1) for (let i = 0; i + j <= limite; i += 1) t.push({ i, j });
  return t.sort((a, b) => (a.i + a.j) - (b.i + b.j) || a.i - b.i);
}
const rotulo = (t) => (t.i === 0 && t.j === 0 ? "1"
  : (t.i ? (t.i === 1 ? "p" : "p^" + t.i) : "") + (t.i && t.j ? "*" : "") + (t.j ? (t.j === 1 ? "u" : "u^" + t.j) : ""));
const monomios = (base, p, u) => base.map((t) => potencia(BigInt(p), t.i) * potencia(BigInt(u), t.j));
const temImpar = (base) => base.some((t) => t.j % 2 === 1);

// Ajusta nos primos de `ajuste` e avalia nos de `teste`. Tudo exato, sem ponto flutuante.
function ajustaEPrediz(base, valorDe, ajuste, teste) {
  const A = ajuste.map((p) => monomios(base, p, uNormalizado(p)));
  const y = ajuste.map((p) => BigInt(valorDe(p)));
  const sol = resolveExato(A, y);
  if (!sol.consistente) return { consistente: false, acertos: 0, total: teste.length, coef: null, posto: sol.posto, detalhe: [] };
  const detalhe = [];
  let acertos = 0;
  for (const p of teste) {
    const mon = monomios(base, p, uNormalizado(p));
    let acc = fr(0n);
    for (let k = 0; k < base.length; k += 1) acc = somaF(acc, mulF(fr(mon[k]), sol.x[k]));
    const esperado = fr(BigInt(valorDe(p)));
    const ok = acc.n === esperado.n && acc.d === esperado.d;
    if (ok) acertos += 1;
    detalhe.push({ p, previsto: txt(acc), medido: String(valorDe(p)), ok });
  }
  return { consistente: true, acertos, total: teste.length, coef: sol.x, posto: sol.posto, detalhe };
}

/* ============================================================ BLOCO 0 - GROUND TRUTH */
say("== BLOCO 0 - GROUND TRUTH (secao 3 do papel): nada abaixo vale se algo aqui falhar ==");

const { primos: PRIMOS_TAB, dados: ORB7 } = leTabelaTO();
check("a tabela do bundle traz 7 orbitas", ORB7.length === 7, ORB7.map((o) => o.orbita).join(","));
check("a tabela do bundle traz 20 primos", PRIMOS_TAB.length === 20, PRIMOS_TAB.join(","));
check("os 20 primos da tabela sao os 16 de ajuste mais os 4 cegos, nesta ordem",
  PRIMOS_TAB.join(",") === AJUSTE.concat(CEGOS).join(","), PRIMOS_TAB.join(","));

// GT-1: u^2 recomputado bate com a lista congelada em verifica.js de T-075 (20 primos).
const U2_T075 = { 13: 9, 17: 1, 29: 25, 37: 1, 41: 25, 53: 49, 61: 25, 73: 9, 89: 25, 97: 81,
  101: 1, 109: 9, 113: 49, 137: 121, 149: 49, 157: 121, 173: 169, 181: 81, 193: 49, 197: 1 };
let u2Ok = 0;
for (const p of PRIMOS_TAB) if (uNormalizado(p) * uNormalizado(p) === U2_T075[p]) u2Ok += 1;
check("u^2 recomputado == lista congelada de T-075 nos 20 primos", u2Ok === 20, u2Ok + "/20");

// GT-2: p = u^2 + v^2 com v par, e u = 1 mod 4 (normalizacao da tarefa.md).
let decOk = 0;
for (const p of PRIMOS_TAB) {
  const u = uNormalizado(p), v2 = p - u * u, v = Math.round(Math.sqrt(v2));
  if (v * v === v2 && v % 2 === 0 && ((u % 4) + 4) % 4 === 1) decOk += 1;
}
check("p = u^2 + v^2 com v par e u = 1 mod 4 nos 20 primos", decOk === 20, decOk + "/20");

// GT-3: amostra congelada de u COM SINAL de C-074 (u_C = 2u^2 - p), verbatim de T-075 secao 3.
const U_C_CONGELADO = [[41, 9], [97, 65], [101, -99]];
let ucOk = 0;
for (const par of U_C_CONGELADO) {
  const p = par[0], u = uNormalizado(p);
  if (2 * u * u - p === par[1]) ucOk += 1;
}
check("u_C = 2u^2 - p reproduz a amostra congelada de C-074", ucOk === U_C_CONGELADO.length, ucOk + "/" + U_C_CONGELADO.length);

// GT-4: as formas fechadas das 29 orbitas irmas, congeladas em T-075, reproduzidas aqui pelo
// MESMO codigo de avaliacao que este script usa para as 7. Se este bloco falhar, o motor de
// avaliacao esta errado e nenhum veredito sobre as 7 vale.
const T075_CEGOS = [
  { orbita: 28, tam: 6, fam: "B", tab: { 173: 56216160, 181: -7102656, 193: -40506480, 197: -86711040 } },
  { orbita: 37, tam: 48, fam: "A", tab: { 173: -2693376, 181: 287232, 193: 1678464, 197: 3557376 } },
  { orbita: 38, tam: 24, fam: "A", tab: { 173: -1346688, 181: 143616, 193: 839232, 197: 1778688 } },
];
// familia A: T_O = -2*|O|*(p-5)*(u_C+2) ; familia B: T_O = 2*|O|*(p-4)*(p-5)*u_C  (T-075 secao 4)
let f29Ok = 0, f29Tot = 0;
for (const r of T075_CEGOS) {
  for (const k of Object.keys(r.tab)) {
    const p = Number(k), u = uNormalizado(p), uC = 2 * u * u - p;
    const v = r.fam === "A" ? -2 * r.tam * (p - 5) * (uC + 2) : 2 * r.tam * (p - 4) * (p - 5) * uC;
    f29Tot += 1;
    if (v === r.tab[p]) f29Ok += 1;
  }
}
check("formas fechadas das 29 irmas reproduzem os 12 valores cegos congelados de T-075",
  f29Ok === f29Tot, f29Ok + "/" + f29Tot);

// GT-5: as guardas de aritmetica da propria tabela de entrada.
let seguros = 0, celulas = 0;
for (const o of ORB7) for (const p of PRIMOS_TAB) { celulas += 1; if (Number.isSafeInteger(o.T[p])) seguros += 1; }
check("todas as celulas de T_O sao inteiro seguro", seguros === celulas, seguros + "/" + celulas);

if (falhas > 0) { say(""); say("GROUND TRUTH FALHOU: abortando antes de produzir qualquer resultado."); process.exit(1); }

/* ============================================================ BLOCO 1 - OP-419 recomputada */
say("");
say("== BLOCO 1 - OP-419 recomputada (achado ABERTO no bundle; nao assumido, medido) ==");
const f_de_p = {};
let idOk = 0;
for (const p of PRIMOS_TAB) {
  const vals = ORB7.map((o) => o.T[p] / o.tamanho);
  const iguais = vals.every((v) => v === vals[0] && Number.isInteger(v));
  if (iguais) { idOk += 1; f_de_p[p] = vals[0]; }
}
check("T_O = tamanho_da_orbita * f(p) exato, em 20 de 20 primos (140 celulas)", idOk === 20, idOk + "/20");
say("f(p) nos 20 primos: " + PRIMOS_TAB.map((p) => p + ":" + f_de_p[p]).join(" "));
say("CONSEQUENCIA MEDIDA: as 7 orbitas nao sao 7 casos de teste independentes. Um veredito");
say("sobre f(p) e o veredito sobre as 7. As 7 continuam sendo avaliadas uma a uma abaixo.");

/* ============================================================ BLOCO 2 - as bases */
say("");
say("== BLOCO 2 - bases e graus de liberdade (criterio de aceitacao 2 das instrucoes) ==");
const BASES = [
  { nome: "W4-par (base de T-053/T-075, sem u impar)", base: baseW(4, "par") },
  { nome: "W4-impar-so", base: baseW(4, "impar") },
  { nome: "W4-todos (2i+j<=4)", base: baseW(4, null) },
  { nome: "W5-todos (2i+j<=5)", base: baseW(5, null) },
  { nome: "W6-par (2i+j<=6, j par)", base: baseW(6, "par") },
  { nome: "W6-todos (2i+j<=6) = 'grau total 6 em (p,u)'", base: baseW(6, null) },
  { nome: "W8-par (2i+j<=8, j par)", base: baseW(8, "par") },
  { nome: "TD6-todos (i+j<=6, leitura alternativa)", base: baseTD(6) },
];
say("base\ttermos\ttem u impar\tgraus de liberdade vs 16 pontos");
for (const b of BASES) {
  const gl = 16 - b.base.length;
  say([b.nome, b.base.length, temImpar(b.base) ? "sim" : "nao",
    gl > 0 ? gl + " (o ajuste TESTA)" : gl === 0 ? "0 (exatamente determinado: ajuste nao testa)" : Math.abs(gl) + " a menos (subdeterminado: ajuste nao testa)"].join("\t"));
}
say("Termos de W6-todos: " + baseW(6, null).map(rotulo).join(", "));

/* ============================================================ BLOCO 2B - CONTROLE POSITIVO
 * Sem isto, "nenhuma das 7 foi predita" e indistinguivel de "o ajustador esta quebrado", e a
 * segunda metade do criterio de morte diz exatamente que essa e a hipotese concorrente. Passo
 * pelo MESMO pipeline tres colunas cuja forma fechada e conhecida por construcao:
 *   - familia A de T-075:  T = -2*|O|*(p-5)*(u_C+2),   u_C = 2u^2 - p   -> grau 4, j PAR
 *   - familia B de T-075:  T = 2*|O|*(p-4)*(p-5)*u_C                    -> grau 6, j PAR
 *   - sonda impar:         T = (p-5)*u                                  -> grau 3, j IMPAR
 * A sonda impar e o controle que importa: se ela ajustar e predizer 4/4, o maquinario de
 * expoente impar de u funciona e um 0/4 nas 7 orbitas e resultado, nao defeito. */
say("");
say("== BLOCO 2B - CONTROLE POSITIVO: colunas de forma fechada conhecida, mesmo pipeline ==");
const uC = (p) => 2 * uNormalizado(p) * uNormalizado(p) - p;
const CONTROLES = [
  { nome: "familia A de T-075 (|O|=24), j par, grau 4", f: (p) => -2 * 24 * (p - 5) * (uC(p) + 2), esperada: "W4-par (base de T-053/T-075, sem u impar)" },
  { nome: "familia B de T-075 (|O|=6), j par, grau 6", f: (p) => 2 * 6 * (p - 4) * (p - 5) * uC(p), esperada: "W6-par (2i+j<=6, j par)" },
  { nome: "sonda IMPAR (p-5)*u, grau 3", f: (p) => (p - 5) * uNormalizado(p), esperada: "W4-todos (2i+j<=4)" },
];
say("controle\tbase\ttermos\tajusta 16/16\tcegos certos");
for (const c of CONTROLES) {
  for (const b of BASES) {
    const r = ajustaEPrediz(b.base, c.f, AJUSTE, CEGOS);
    say([c.nome, b.nome, b.base.length, r.consistente ? "sim" : "NAO", r.consistente ? r.acertos + "/4" : "-"].join("\t"));
  }
  const alvo = BASES.find((b) => b.nome === c.esperada);
  const r = ajustaEPrediz(alvo.base, c.f, AJUSTE, CEGOS);
  check("CONTROLE POSITIVO: " + c.nome + " ajusta e prediz 4/4 na base " + c.esperada,
    r.consistente && r.acertos === 4, (r.consistente ? "consistente" : "INCONSISTENTE") + ", " + r.acertos + "/4");
}
if (falhas > 0) { say(""); say("CONTROLE POSITIVO FALHOU: o pipeline nao reproduz forma fechada conhecida; abortando."); process.exit(1); }

/* ============================================================ BLOCO 3 - ajuste das 7 */
say("");
say("== BLOCO 3 - ajuste em 16 primos, predicao nos 4 cegos, por orbita e por base ==");
say("orbita\tbase\ttermos\tajusta 16/16\tcegos certos");
const resultado = {};
for (const b of BASES) {
  resultado[b.nome] = [];
  for (const o of ORB7) {
    const r = ajustaEPrediz(b.base, (p) => o.T[p], AJUSTE, CEGOS);
    resultado[b.nome].push({ orbita: o.orbita, r });
    say([o.orbita, b.nome, b.base.length, r.consistente ? "sim" : "NAO",
      r.consistente ? r.acertos + "/4" : "-", "posto=" + r.posto].join("\t"));
  }
}

/* ============================================================ BLOCO 4 - MODELO NULO */
say("");
say("== BLOCO 4 - MODELO NULO (secao 4 do papel; 20 seeds, mesma base, mesmos 16 pontos) ==");
// PRNG deterministico (mulberry32); as seeds sao 1..20 e estao no output.
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function embaralha(arr, rand) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(rand() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

const SEEDS = Array.from({ length: 20 }, (_, i) => i + 1);
const BASES_NULO = BASES.filter((b) => temImpar(b.base));
say("base\tnulo\tmedia acertos cegos\tdesvio\tmin\tmax\tconsistentes 16/16");
const nulos = [];
for (const b of BASES_NULO) {
  for (const tipo of ["permuta", "sorteio"]) {
    const amostras = [];
    let consistentes = 0;
    for (const seed of SEEDS) {
      const rand = rng(seed);
      const base_o = ORB7[0];
      let valores;
      if (tipo === "permuta") {
        // NULO 1: permuta os 20 valores medidos entre os 20 primos. Preserva a marginal
        // (multiconjunto de valores) e destroi a dependencia em p. Analogo do shuffle.
        const emb = embaralha(PRIMOS_TAB.map((p) => base_o.T[p]), rand);
        valores = {}; PRIMOS_TAB.forEach((p, i) => { valores[p] = emb[i]; });
      } else {
        // NULO 2: inteiros sorteados na mesma ordem de grandeza da coluna medida.
        const mag = Math.max.apply(null, PRIMOS_TAB.map((p) => Math.abs(base_o.T[p])));
        valores = {}; for (const p of PRIMOS_TAB) valores[p] = Math.round((rand() * 2 - 1) * mag);
      }
      const r = ajustaEPrediz(b.base, (p) => valores[p], AJUSTE, CEGOS);
      if (r.consistente) consistentes += 1;
      amostras.push(r.consistente ? r.acertos : 0);
    }
    const media = amostras.reduce((s, v) => s + v, 0) / amostras.length;
    const dp = Math.sqrt(amostras.reduce((s, v) => s + (v - media) * (v - media), 0) / amostras.length);
    nulos.push({ base: b.nome, tipo, media, dp, min: Math.min.apply(null, amostras), max: Math.max.apply(null, amostras), consistentes });
    say([b.nome, tipo, media.toFixed(3), dp.toFixed(3), Math.min.apply(null, amostras), Math.max.apply(null, amostras), consistentes + "/20"].join("\t"));
  }
}

/* ============================================================ BLOCO 5 - R-13 */
say("");
say("== BLOCO 5 - guarda de R-13: a forma ajustada depende de u de verdade? ==");
// R-13 (retratacao CONFIRMADA no bundle): uma relacao exata que e identidade formal em Z[p],
// sem conteudo aritmetico, passa por predicao cega sem significar nada. Teste: nos ajustes que
// deram 16/16 e 4/4, algum coeficiente de monomio com j impar e nao nulo?
for (const b of BASES) {
  if (!temImpar(b.base)) continue;
  for (const item of resultado[b.nome]) {
    const r = item.r;
    if (!r.consistente || r.acertos !== 4) continue;
    const impares = b.base.map((t, k) => ({ t, c: r.coef[k] })).filter((z) => z.t.j % 2 === 1 && z.c.n !== 0n);
    const pares = b.base.map((t, k) => ({ t, c: r.coef[k] })).filter((z) => z.t.j % 2 === 0 && z.c.n !== 0n);
    say(["orbita " + item.orbita, b.nome, "coef nao nulos com j impar: " + impares.length,
      "com j par: " + pares.length,
      impares.length ? "depende de u impar" : "NAO depende de u impar (a base impar nao foi usada)"].join("\t"));
    if (impares.length) say("   termos impares: " + impares.map((z) => txt(z.c) + "*" + rotulo(z.t)).join(" + "));
  }
}

/* ============================================================ BLOCO 6 - detalhe cego */
say("");
say("== BLOCO 6 - detalhe primo a primo nos 4 cegos, para as bases com u impar ==");
say("orbita\tbase\tp\tmedido\tprevisto\tconfere");
for (const b of BASES) {
  if (!temImpar(b.base)) continue;
  for (const item of resultado[b.nome]) {
    if (!item.r.consistente) continue;
    for (const d of item.r.detalhe) say([item.orbita, b.nome, d.p, d.medido, d.previsto, d.ok].join("\t"));
  }
}

/* ============================================================ BLOCO 7 - criterio de morte */
say("");
say("== BLOCO 7 - leitura mecanica do criterio de morte ==");
const basesImpares = BASES.filter((b) => temImpar(b.base));
const metade1 = basesImpares.filter((b) => resultado[b.nome].every((it) => it.r.consistente && it.r.acertos === 4));
say("primeira metade (toda uma das 7 cabe numa base com potencia impar de u, ajustada em 16 e");
say("predizendo os 4 cegos): bases que satisfazem = " + (metade1.length ? metade1.map((b) => b.nome + " [" + b.base.length + " termos]").join(" | ") : "NENHUMA"));
const w6 = BASES.find((b) => b.nome.indexOf("W6-todos") === 0);
const acertosW6 = resultado[w6.nome].reduce((s, it) => s + (it.r.consistente ? it.r.acertos : 0), 0);
say("segunda metade (com a base ate grau total 6 em (p,u), nenhuma das 7 predita corretamente");
say("em nenhum primo cego): acertos totais em W6-todos = " + acertosW6 + "/28 -> a metade " + (acertosW6 === 0 ? "DISPARA" : "nao dispara"));
const tdW6 = BASES.find((b) => b.nome.indexOf("TD6-todos") === 0);
const acertosTD6 = resultado[tdW6.nome].reduce((s, it) => s + (it.r.consistente ? it.r.acertos : 0), 0);
say("mesma metade na leitura alternativa TD6 (i+j<=6): acertos totais = " + acertosTD6 + "/28 -> " + (acertosTD6 === 0 ? "DISPARA" : "nao dispara"));

/* ============================================================ BLOCO 8 - ANOMALIAS (secao 7) */
say("");
say("== BLOCO 8 - anomalias medidas, reportadas antes de interpretadas ==");

// A-1: posto do desenho. Se o posto for menor que o numero de termos, a consistencia continua
// sendo teste, mas de quantas condicoes? Reporto a conta explicitamente para cada base.
say("base\ttermos\tposto em 16 pontos\tcondicoes que a consistencia testa");
for (const b of BASES) {
  const A = AJUSTE.map((p) => monomios(b.base, p, uNormalizado(p)));
  const sol = resolveExato(A, AJUSTE.map(() => 0n));
  say([b.nome, b.base.length, sol.posto, 16 - sol.posto].join("\t"));
}

// A-2: estrutura aritmetica de f(p) = T_O(p)/|O|. Descritivo, sem interpretar.
say("");
say("divisibilidade exata de f(p) nos 20 primos (contagem de primos em que divide):");
const divisores = [
  { nome: "p", d: (p) => p }, { nome: "p-2", d: (p) => p - 2 }, { nome: "p-3", d: (p) => p - 3 },
  { nome: "p-4", d: (p) => p - 4 }, { nome: "p-5", d: (p) => p - 5 }, { nome: "p-6", d: (p) => p - 6 },
  { nome: "u", d: (p) => uNormalizado(p) }, { nome: "u^2", d: (p) => uNormalizado(p) * uNormalizado(p) },
  { nome: "8", d: () => 8 }, { nome: "16", d: () => 16 }, { nome: "24", d: () => 24 }, { nome: "48", d: () => 48 },
];
for (const dv of divisores) {
  let n = 0;
  for (const p of PRIMOS_TAB) if (f_de_p[p] % dv.d(p) === 0) n += 1;
  say("  f(p) divisivel por " + dv.nome + ": " + n + "/20");
}

// A-3: sinal de f(p) contra o sinal de u normalizado. Descritivo.
let mesmoSinal = 0;
for (const p of PRIMOS_TAB) if (Math.sign(f_de_p[p]) === Math.sign(uNormalizado(p))) mesmoSinal += 1;
say("");
say("sign(f(p)) == sign(u normalizado por u = 1 mod 4): " + mesmoSinal + "/20");
say("u normalizado nos 20 primos: " + PRIMOS_TAB.map((p) => p + ":" + uNormalizado(p)).join(" "));

/* ============================================================ BLOCO 9 - fator (p-5) removido
 * f(p) e divisivel por (p-5) em 20 de 20 (BLOCO 8). Removendo o fator, testo g = f/(p-5) nas
 * mesmas bases: uma base de grau w para g equivale a grau w+2 para f, entao isto ALARGA o
 * alcance do teste sem passar dos 16 pontos. Se g nao couber em base nenhuma testavel, f
 * tambem nao cabe na base correspondente de grau w+2. */
say("");
say("== BLOCO 9 - o mesmo teste sobre g(p) = f(p)/(p-5), que a divisibilidade 20/20 autoriza ==");
const g_de_p = {};
let gInt = 0;
for (const p of PRIMOS_TAB) { const q = f_de_p[p] / (p - 5); g_de_p[p] = q; if (Number.isInteger(q)) gInt += 1; }
check("g(p) = f(p)/(p-5) e inteiro nos 20 primos", gInt === 20, gInt + "/20");
say("g(p): " + PRIMOS_TAB.map((p) => p + ":" + g_de_p[p]).join(" "));
say("base para g\ttermos\tgrau equivalente para f\tajusta 16/16\tcegos certos\tposto");
for (const b of BASES) {
  const r = ajustaEPrediz(b.base, (p) => g_de_p[p], AJUSTE, CEGOS);
  const grau = b.nome.indexOf("TD6") === 0 ? "i+j<=6 mais (p-5)" : "2i+j<=" + (Number(b.nome.match(/W(\d)/)[1]) + 2);
  say([b.nome, b.base.length, grau, r.consistente ? "sim" : "NAO", r.consistente ? r.acertos + "/4" : "-", r.posto].join("\t"));
}

say("");
say("falhas de verificacao: " + falhas);
process.exitCode = falhas ? 1 : 0;
