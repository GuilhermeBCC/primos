#!/usr/bin/env node
// T-095 / outbox -- GATE DE TAUTOLOGIA (passo 5 da tarefa, ramo (d) do criterio de morte).
//
// POR QUE ESTE ARQUIVO EXISTE. As notas da montagem (CONFLITO 2) medem que nenhuma das duas
// ferramentas do repositorio executa o teste do ramo (d) para esta classe de candidata:
//   - a legada (`detector_tautologia_polinomial.js`) responde "esta COLUNA e polinomio em p?",
//     que e outra pergunta (ja registrado como OP-004, e como OP-346 para esta tarefa);
//   - a v2 (`research/evidencias/detector-tautologia-v2.js`) so da veredito DECISIVO para
//     campo cuja formula fechada esta no dicionario embutido dela (linhas 87-91); os nossos
//     c_k/(p(p-1)) nao estao, e editar o dicionario seria escrita fora da outbox.
// Entao a avaliacao em p NAO-PRIMO e codigo nosso, aqui. As duas ferramentas sao rodadas
// mesmo assim, e a saida delas vai reportada como veio.
//
// O TESTE, e o cuidado que ele exige. R-13 mata uma identidade porque os dois lados eram
// polinomios puros em p: ela valia para p composto, negativo e zero, logo nao codificava
// aritmetica nenhuma. Transpor isso para ca exige um "outro lado" que exista fora dos primos.
// Avaliar o polinomio candidato em n composto qualquer NAO e teste: nao ha c_k(P_n) contra o
// que comparar, porque P_n nao existe.
//
// Existe, porem, um dominio nao-primo onde o objeto EXISTE: o grafo de Paley esta definido
// sobre TODO corpo finito GF(q) com q = 1 mod 4, e q = r^e com e >= 2 NAO E PRIMO. Entao:
//
//   TESTE 1 (dominio real, decisivo). Contar c_k(P_q) em GF(q) para q nao-primo e comparar
//   com a candidata avaliada em q. Aqui ha os dois lados.
//
//   TESTE 2 (unicidade da representacao). Para q nao-primo, q = a^2+b^2 pode ter MAIS DE UMA
//   solucao com a impar, b par (acontece quando q = r^2 com r = 1 mod 4). Se a candidata der
//   valores DIFERENTES nas duas, ela nao e funcao de q sozinho -- logo nao e identidade
//   polinomial vazia em q. Se der o mesmo valor, ela nao usa a de verdade.
//
// Rodar: node codigo-gate-tautologia.js

"use strict";
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");

// ============ GF(q) por polinomios sobre F_r modulo um irredutivel de grau e ============
function acharIrredutivel(r, e) {
  // monico x^e + c_{e-1}x^{e-1} + ... + c_0 ; testa por ausencia de raiz + divisao trial
  const total = Math.pow(r, e);
  for (let code = 0; code < total; code++) {
    const c = []; let t = code;
    for (let i = 0; i < e; i++) { c.push(t % r); t = Math.floor(t / r); }
    const poly = c.concat([1]);                 // grau e, monico
    if (ehIrredutivel(poly, r, e)) return poly;
  }
  throw new Error(`sem irredutivel para GF(${r}^${e})`);
}
function polyMod(a, m, r) {                      // resto de a por m sobre F_r
  a = a.slice();
  const dm = m.length - 1;
  for (let i = a.length - 1; i >= dm; i--) {
    const co = a[i]; if (!co) continue;
    const inv = invF(m[dm], r);
    const f = (co * inv) % r;
    for (let j = 0; j <= dm; j++) a[i - dm + j] = ((a[i - dm + j] - f * m[j]) % r + r) % r;
  }
  while (a.length > 1 && a[a.length - 1] === 0) a.pop();
  return a;
}
const invF = (x, r) => { for (let i = 1; i < r; i++) if ((x * i) % r === 1) return i; throw new Error("sem inverso"); };
function polyMul(a, b, r) {
  const out = new Array(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) out[i + j] = (out[i + j] + a[i] * b[j]) % r;
  return out;
}
function ehIrredutivel(m, r, e) {
  // sem raiz em F_r cobre e=2,3; para e=4 testa tambem divisao por todo monico de grau 2
  for (let x = 0; x < r; x++) {
    let v = 0, pw = 1;
    for (let i = 0; i < m.length; i++) { v = (v + m[i] * pw) % r; pw = (pw * x) % r; }
    if (v === 0) return false;
  }
  if (e >= 4) {
    for (let code = 0; code < r * r; code++) {
      const d = [code % r, Math.floor(code / r), 1];
      if (polyMod(m, d, r).some((v, i) => v !== 0)) continue;
      return false;
    }
  }
  return true;
}
function campoGF(r, e) {
  const q = Math.pow(r, e);
  const mod = e === 1 ? null : acharIrredutivel(r, e);
  const idx = (v) => { let s = 0; for (let i = v.length - 1; i >= 0; i--) s = s * r + v[i]; return s; };
  const vec = (n) => { const v = []; for (let i = 0; i < e; i++) { v.push(n % r); n = Math.floor(n / r); } return v; };
  const mul = (x, y) => {
    if (e === 1) return (x * y) % r;
    const p = polyMul(vec(x), vec(y), r);
    const m = polyMod(p, mod, r);
    while (m.length < e) m.push(0);
    return idx(m.slice(0, e));
  };
  const sub = (x, y) => {
    const a = vec(x), b = vec(y), o = [];
    for (let i = 0; i < e; i++) o.push(((a[i] - b[i]) % r + r) % r);
    return idx(o);
  };
  return { q, r, e, mod, mul, sub };
}

// ============ contagem de c_k em P_q, por reducao de TRANSLACAO (M1) ============
// c_k = (q/k) . K_{k-1}(N(0)).  Translacao x -> x+t e automorfismo do grupo aditivo de GF(q).
function contarPaleyGF(F, kmax = 4) {
  const q = F.q;
  const quad = new Uint8Array(q);
  for (let x = 1; x < q; x++) quad[F.mul(x, x)] = 1;
  quad[0] = 0;
  const adj = (u, v) => u !== v && quad[F.sub(u, v)] === 1;

  const N0 = [];
  for (let v = 1; v < q; v++) if (quad[v] === 1) N0.push(v);
  const n = N0.length, W = (n + 31) >> 5;
  const A = new Uint32Array(n * W);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && adj(N0[i], N0[j])) A[i * W + (j >> 5)] |= (1 << (j & 31));

  function ext(P, rdepth) {
    if (rdepth === 0) return 1;
    let s = 0;
    if (rdepth === 1) { for (let w = 0; w < W; w++) s += pop(P[w]); return s; }
    const Q = new Uint32Array(W);
    for (let w = 0; w < W; w++) {
      let word = P[w];
      while (word) {
        const b = 31 - Math.clz32(word & -word);
        word &= word - 1;
        const v = w * 32 + b;
        for (let t = 0; t < w; t++) Q[t] = 0;
        for (let t = w; t < W; t++) Q[t] = P[t] & A[v * W + t];
        Q[w] &= (b === 31) ? 0 : (0xFFFFFFFF << (b + 1));
        s += ext(Q.slice(), rdepth - 1);
      }
    }
    return s;
  }
  const pop = (x) => { x = x - ((x >> 1) & 0x55555555); x = (x & 0x33333333) + ((x >> 2) & 0x33333333); x = (x + (x >> 4)) & 0x0f0f0f0f; return (x * 0x01010101) >> 24; };
  const P0 = new Uint32Array(W);
  for (let i = 0; i < n; i++) P0[i >> 5] |= (1 << (i & 31));

  const out = {};
  for (let k = 3; k <= kmax; k++) {
    const sub = ext(P0.slice(), k - 1);
    const num = BigInt(q) * BigInt(sub);
    if (num % BigInt(k) !== 0n) throw new Error(`divisibilidade quebrada em q=${q}, k=${k}`);
    out["c" + k] = num / BigInt(k);
  }
  return out;
}

// ============ representacoes q = a^2 + b^2, a impar, b par ============
function representacoes(q) {
  const out = [];
  for (let x = 0; x * x <= q; x++) {
    const y2 = q - x * x, y = Math.round(Math.sqrt(y2));
    if (y * y !== y2) continue;
    let odd, even;
    if (x % 2 === 1 && y % 2 === 0) { odd = x; even = y; }
    else if (y % 2 === 1 && x % 2 === 0) { odd = y; even = x; }
    else continue;
    let a = odd; if (((a % 4) + 4) % 4 !== 1) a = -a;     // mesma convencao do pre-registro
    if (!out.some((z) => z.a === a && z.b === even)) out.push({ a, b: even });
  }
  return out;
}

// ============ candidatas que FECHARAM na parte 1 (copiadas de dados-ansatz.json) ============
// c_3/(p(p-1)) = -5/48 + p/48                      -> a-livre
// c_4/(p(p-1)) = 27/512 + a^2/384 - 11p/768 + p^2/1536
const CAND = {
  c3: { usaA: false, f: (q, a) => (BigInt(q) * BigInt(q - 1) * (BigInt(q) - 5n)) / 48n,
        exato: (q, a) => [BigInt(q) * BigInt(q - 1) * (BigInt(q) - 5n), 48n] },
  c4: { usaA: true,
        exato: (q, a) => [BigInt(q) * BigInt(q - 1) * (BigInt(q) * BigInt(q) - 22n * BigInt(q) + 81n + 4n * BigInt(a) * BigInt(a)), 1536n] },
};

function main() {
  const linhas = [];
  const log = (s) => { console.log(s); linhas.push(s); };

  log("=".repeat(96));
  log("GATE DE TAUTOLOGIA — T-095 passo 5 / ramo (d)");
  log("=".repeat(96));

  // ---------- Parte A: as duas ferramentas do repositorio, saida como veio ----------
  log("\nA. FERRAMENTA v2 DO REPOSITORIO (research/evidencias/detector-tautologia-v2.js)");
  log("   Rodada sobre o nosso dataset. A saida vai como veio.");
  const D = JSON.parse(fs.readFileSync("dados-contagens.json", "utf8"));
  const ds = { primes: D.linhas.map((r) => r.p) };
  for (const campo of ["c3", "c4", "c5", "c6", "T5", "a", "u"])
    ds[campo] = D.linhas.map((r) => Number(r[campo]));
  // normalizados, que sao a quantidade do ansatz
  for (const k of [3, 4, 5, 6])
    ds["c" + k + "_norm"] = D.linhas.map((r) => r["c" + k] / (r.p * (r.p - 1)));

  const tmp = path.join(os.tmpdir(), `t095-dataset-gate-${process.pid}.json`);
  fs.writeFileSync(tmp, JSON.stringify(ds));   // fora do repositorio: dir temporario do SO
  const det = path.resolve("../bundle/arquivos/research/evidencias/detector-tautologia-v2.js");
  const { execFileSync } = require("node:child_process");
  try {
    const out = execFileSync(process.execPath, [det, tmp], { encoding: "utf8" });
    out.split("\n").forEach((l) => log("   | " + l));
  } catch (e) { log("   | ERRO ao rodar v2: " + e.message); }
  fs.rmSync(tmp, { force: true });

  log("\n   LEITURA: nenhum campo nosso esta no dicionario FORMULAS_FECHADAS da v2 (linhas 87-91),");
  log("   logo todo veredito acima sai regime INTERPOLADO / decisivo:false. Isso nao e falha da");
  log("   ferramenta nem nossa: e o que ela sabe. O teste do ramo (d) e a parte B.");

  // ---------- Parte B: teste 1, dominio nao-primo REAL (GF(q), q = r^e) ----------
  log("\n" + "=".repeat(96));
  log("B. TESTE 1 — q NAO-PRIMO com o objeto EXISTINDO: grafo de Paley sobre GF(q), q = r^e, e>=2");
  log("=".repeat(96));
  log("   q = 1 mod 4 e nao-primo. c_k(P_q) contado de verdade; candidata avaliada em q.");
  log("");
  log("   q     r^e    representacoes q=a^2+b^2   c_3 contado      c_3 candidata   bate   c_4 contado      c_4 candidata   bate");
  const alvos = [[3, 2], [5, 2], [7, 2], [3, 4], [11, 2], [13, 2], [17, 2], [19, 2]];
  const resumo = [];
  for (const [r, e] of alvos) {
    const q = Math.pow(r, e);
    if (q % 4 !== 1) continue;
    const F = campoGF(r, e);
    const cnt = contarPaleyGF(F, 4);
    const reps = representacoes(q);
    const vals3 = reps.map(({ a }) => { const [n, d] = CAND.c3.exato(q, a); return n % d === 0n ? n / d : null; });
    const vals4 = reps.map(({ a }) => { const [n, d] = CAND.c4.exato(q, a); return n % d === 0n ? n / d : null; });
    const u3 = [...new Set(vals3.map(String))], u4 = [...new Set(vals4.map(String))];
    const ok3 = vals3.some((v) => v !== null && v === cnt.c3);
    const ok4 = vals4.some((v) => v !== null && v === cnt.c4);
    log(`   ${String(q).padEnd(5)} ${r}^${e}   ` +
        `${reps.map((z) => `(${z.a},${z.b})`).join(" ").padEnd(24)} ` +
        `${String(cnt.c3).padEnd(16)} ${u3.join("|").padEnd(15)} ${ok3 ? "SIM" : "NAO"}    ` +
        `${String(cnt.c4).padEnd(16)} ${u4.join("|").padEnd(15)} ${ok4 ? "SIM" : "NAO"}`);
    resumo.push({ q, r, e, reps, c3: String(cnt.c3), c4: String(cnt.c4), cand3: u3, cand4: u4, ok3, ok4 });
  }

  // ---------- Parte C: teste 2, unicidade da representacao ----------
  log("\n" + "=".repeat(96));
  log("C. TESTE 2 — a candidata e funcao de q sozinho?");
  log("=".repeat(96));
  const multi = resumo.filter((z) => z.reps.length > 1);
  if (multi.length === 0) log("   nenhum q nao-primo da faixa tem representacao multipla.");
  for (const z of multi) {
    log(`   q=${z.q}: ${z.reps.length} representacoes ${z.reps.map((w) => `a=${w.a},b=${w.b}`).join(" / ")}`);
    log(`      c_3 candidata da ${z.cand3.length} valor(es) distinto(s): ${z.cand3.join(" | ")}  -> ${z.cand3.length === 1 ? "NAO depende de a" : "DEPENDE de a"}`);
    log(`      c_4 candidata da ${z.cand4.length} valor(es) distinto(s): ${z.cand4.join(" | ")}  -> ${z.cand4.length === 1 ? "NAO depende de a" : "DEPENDE de a"}`);
    log(`      contagem verdadeira em GF(${z.q}): c_3=${z.c3}  c_4=${z.c4}`);
  }

  // ---------- Parte D: veredito por regime ----------
  log("\n" + "=".repeat(96));
  log("D. VEREDITO DO RAMO (d), POR REGIME");
  log("=".repeat(96));
  const t3 = resumo.every((z) => z.ok3), t4 = resumo.every((z) => z.ok4);
  log(`   c_3 : a-livre (polinomio em p sozinho) -> regime DIRETO, avaliavel em qualquer inteiro.`);
  log(`         Vale nos ${resumo.length} q nao-primos testados? ${t3 ? "SIM" : "NAO"}.`);
  log(`   c_4 : usa a^2 -> so avaliavel onde q = a^2+b^2 existe. Nos q nao-primos da faixa isso`);
  log(`         existe, e o regime e DIRETO ali. Vale nos ${resumo.length} q testados? ${t4 ? "SIM" : "NAO"}.`);
  log(`   Dependencia de a medida em q com representacao multipla: ` +
      `${multi.length ? multi.every((z) => z.cand4.length > 1) ? "c_4 muda de valor com a representacao (SIM, depende de a)" : "c_4 nao muda" : "nao testavel"}.`);

  fs.writeFileSync("saida-gate.tmp", linhas.join("\n"));
  fs.rmSync("saida-gate.tmp", { force: true });
  fs.writeFileSync(path.join(os.tmpdir(), "t095-gate.txt"), linhas.join("\n"));
}

if (require.main === module) main();
