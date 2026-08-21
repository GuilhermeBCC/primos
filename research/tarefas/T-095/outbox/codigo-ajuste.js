#!/usr/bin/env node
// T-095 / outbox -- ajuste do ANSATZ DE JACOBI em aritmetica racional EXATA (BigInt).
//
// Pergunta primaria: c_k(P_p)/(p(p-1)) e polinomio em (p, a), com p = a^2+b^2, a = 1 mod 4?
//
// Base de monomios DECLARADA NO PRE-REGISTRO (secao 2.3 do resultado.md), ANTES de rodar:
//     B_k = { p^i . a^j : 2i + j <= 2(k-2) },  |B_k| = (k-1)^2
//
// O sistema e A x = y com uma LINHA por primo e uma COLUNA por monomio. Multiplico a
// equacao por p(p-1) para que A e y sejam inteiros: A[n][m] = p(p-1).p^i.a^j, y[n] = c_k.
// Isso nao muda o conjunto-solucao (p(p-1) != 0).
//
// Consistencia = posto(A) == posto([A|y]). Eliminacao de Gauss com fracoes BigInt: sem
// ponto flutuante, sem limiar, sem "residuo < 1e-9". Um sistema ou fecha ou nao fecha.
//
// A secao CONTROLES (parte 2) NAO estava no pre-registro: foi acrescentada depois de ver
// o resultado primario, e esta rotulada como tal no resultado.md. Ela existe porque
// RC-T-055 mede que esta linha nunca demonstrou o CONTROLE POSITIVO do falsificador --
// a capacidade de produzir falha num caso em que a falha e a resposta ja sabida.
//
// Rodar: node codigo-ajuste.js dados-contagens.json

"use strict";
const fs = require("node:fs");

// ---------- racionais exatos sobre BigInt ----------
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { [a, b] = [b, a % b]; } return a; };
function rat(n, d = 1n) {
  if (d === 0n) throw new Error("divisao por zero");
  if (d < 0n) { n = -n; d = -d; }
  const g = gcd(n, d) || 1n;
  return { n: n / g, d: d / g };
}
const rAdd = (x, y) => rat(x.n * y.d + y.n * x.d, x.d * y.d);
const rSub = (x, y) => rat(x.n * y.d - y.n * x.d, x.d * y.d);
const rMul = (x, y) => rat(x.n * y.n, x.d * y.d);
const rDiv = (x, y) => rat(x.n * y.d, x.d * y.n);
const rZero = (x) => x.n === 0n;
const rStr = (x) => (x.d === 1n ? `${x.n}` : `${x.n}/${x.d}`);

// ---------- base de monomios ----------
function baseMonomios(k) { return monomiosPeso(2 * (k - 2)); }
function monomiosPeso(lim) {
  const out = [];
  for (let i = 0; 2 * i <= lim; i++) for (let j = 0; 2 * i + j <= lim; j++) out.push([i, j]);
  out.sort((A, B) => (2 * A[0] + A[1]) - (2 * B[0] + B[1]) || A[0] - B[0]);
  return out;
}
const monoStr = ([i, j]) =>
  (i === 0 && j === 0) ? "1" : `${i ? (i === 1 ? "p" : `p^${i}`) : ""}${i && j ? "." : ""}${j ? (j === 1 ? "a" : `a^${j}`) : ""}`;

const ipow = (b, e) => { let r = 1n; for (let t = 0; t < e; t++) r *= b; return r; };

// ---------- eliminacao de Gauss exata ----------
function eliminar(M, ncols) {
  const rows = M.map((r) => r.map((v) => rat(v)));
  const piv = [];
  let r = 0;
  for (let c = 0; c < ncols && r < rows.length; c++) {
    let sel = -1;
    for (let i = r; i < rows.length; i++) if (!rZero(rows[i][c])) { sel = i; break; }
    if (sel < 0) continue;
    [rows[r], rows[sel]] = [rows[sel], rows[r]];
    const pv = rows[r][c];
    for (let j = c; j <= ncols; j++) rows[r][j] = rDiv(rows[r][j], pv);
    for (let i = 0; i < rows.length; i++) {
      if (i === r || rZero(rows[i][c])) continue;
      const f = rows[i][c];
      for (let j = c; j <= ncols; j++) rows[i][j] = rSub(rows[i][j], rMul(f, rows[r][j]));
    }
    piv.push(c); r++;
  }
  let inconsistente = null;
  for (let i = 0; i < rows.length; i++) {
    let all0 = true;
    for (let j = 0; j < ncols; j++) if (!rZero(rows[i][j])) { all0 = false; break; }
    if (all0 && !rZero(rows[i][ncols])) { inconsistente = i; break; }
  }
  const sol = new Array(ncols).fill(null).map(() => rat(0n));
  if (!inconsistente) for (let i = 0; i < piv.length; i++) sol[piv[i]] = rows[i][ncols];
  return { postoA: piv.length, pivos: piv, inconsistente, sol, livres: ncols - piv.length };
}

// ---------- motor generico: colunas declaradas, alvo declarado ----------
// colunas: [{rotulo, f(d) -> BigInt}]   alvo: d -> BigInt
function resolver(dados, colunas, alvo) {
  const M = dados.map((d) => { const lin = colunas.map((c) => c.f(d)); lin.push(alvo(d)); return lin; });
  const e = eliminar(M, colunas.length);
  const consistente = e.inconsistente === null;
  let reproduz = null;
  if (consistente) {
    reproduz = 0;
    for (const d of dados) {
      let acc = rat(0n);
      colunas.forEach((c, i) => { acc = rAdd(acc, rMul(e.sol[i], rat(c.f(d)))); });
      if (rZero(rSub(acc, rat(alvo(d))))) reproduz++;
    }
  }
  return {
    colunas: colunas.length, equacoes: dados.length, excesso: dados.length - colunas.length,
    sobredeterminado: dados.length > colunas.length,
    consistente, postoA: e.postoA, livres: e.livres,
    reproduzExato: reproduz,
    rotulos: colunas.map((c) => c.rotulo),
    solucao: consistente ? e.sol.map(rStr) : null,
  };
}

// colunas monomiais p(p-1).p^i.a^j
const colsMonomios = (monos) => monos.map((m) => ({
  rotulo: monoStr(m),
  f: (d) => { const p = BigInt(d.p), a = BigInt(d.a); return p * (p - 1n) * ipow(p, m[0]) * ipow(a, m[1]); },
}));
const alvoCk = (k) => (d) => BigInt(d["c" + k]);

// menor prefixo de primos em que o sistema morre
function primeiraQuebra(dados, colunas, alvo) {
  if (dados.length <= colunas.length) return null;
  for (let n = colunas.length; n < dados.length; n++) {
    const r = resolver(dados.slice(0, n + 1), colunas, alvo);
    if (!r.consistente) return { comPrimos: n + 1, ultimoPrimo: dados[n].p, aindaFecham: n };
  }
  return null;
}

function linha(tag, r, extra = "") {
  console.log(
    `${tag.padEnd(34)} colunas=${String(r.colunas).padStart(2)}  equacoes=${String(r.equacoes).padStart(2)}  ` +
    `excesso=${String(r.excesso).padStart(3)}  ${r.sobredeterminado ? "SOBREDET." : "NAO-SOBREDET."}  ` +
    `posto=${String(r.postoA).padStart(2)}  livres=${r.livres}  =>  ${r.consistente ? "FECHA" : "NAO FECHA"}${extra}`
  );
}

function main() {
  const arq = process.argv[2] || "dados-contagens.json";
  const D = JSON.parse(fs.readFileSync(arq, "utf8"));
  const linhas = D.linhas;
  const saida = { gerado_por: "codigo-ajuste.js", convencao_a: D.convencao_a, primario: [], controles: [] };

  // ================= PARTE 1 — ANALISE PRIMARIA (pre-registrada) =================
  const conjuntos = {
    "TODOS (39 primos, p<=409)": () => linhas,
    "SEM p=5 (38 primos)": () => linhas.filter((r) => r.p !== 5),
    "p <= 200 (21 primos, minimo da tarefa)": () => linhas.filter((r) => r.p <= 200),
    "SO c_k > 0 (sem os zeros degenerados)": null,   // depende de k, tratado abaixo
  };
  for (const [nome, filtro0] of Object.entries(conjuntos)) {
    const filtro = filtro0 || ((k) => linhas.filter((r) => r["c" + k] > 0));
    console.log("=".repeat(100));
    console.log("PARTE 1 (PRE-REGISTRADA) — CONJUNTO: " + nome);
    console.log("=".repeat(100));
    for (let k = 3; k <= 6; k++) {
      const dados = filtro(k);
      const cols = colsMonomios(baseMonomios(k));
      const r = resolver(dados, cols, alvoCk(k));
      const q = r.consistente ? null : primeiraQuebra(dados, cols, alvoCk(k));
      linha(`k=${k}  base B_${k} (p,a)`, r);
      if (r.consistente) {
        const usaA = baseMonomios(k).every((m, i) => m[1] === 0 || r.solucao[i] === "0");
        console.log(`     reproduz exato ${r.reproduzExato}/${r.equacoes}; usa 'a'? ${usaA ? "NAO (polinomio so em p)" : "SIM"}`);
        const t = r.rotulos.map((b, i) => [b, r.solucao[i]]).filter(([, c]) => c !== "0");
        if (t.length <= 6) console.log(`     c_${k}/(p(p-1)) = ` + t.map(([b, c]) => `(${c}).${b}`).join(" + "));
        else console.log(`     ${t.length} coeficientes nao-nulos (ver dados-ansatz.json) -- ajuste NAO sobredeterminado, ver secao 6`);
      } else if (q) {
        console.log(`     morre no ${q.comPrimos}o primo (ao incluir p=${q.ultimoPrimo}); ${q.aindaFecham} primos ainda fechavam`);
      }
      saida.primario.push({ conjunto: nome, k, ...r, quebra: q });
    }
    console.log("");
  }

  // ================= PARTE 2 — CONTROLES (NAO pre-registrados) =================
  const todos = linhas;
  const comT5 = linhas.filter((r) => r.T5 !== undefined);
  console.log("=".repeat(100));
  console.log("PARTE 2 (NAO PRE-REGISTRADA) — CONTROLES DO FALSIFICADOR");
  console.log("=".repeat(100));

  console.log("\n2.1 CONTROLE POSITIVO/NEGATIVO PAREADO — base propositalmente EMPOBRECIDA (so p, sem 'a')");
  console.log("    Resposta ja sabida por fonte independente, ANTES de rodar:");
  console.log("      c_3 e polinomio em p sozinho (forma fechada classica)  -> tem de FECHAR");
  console.log("      c_4 depende de como p se decompoe (EPS1981, congelado) -> tem de NAO FECHAR");
  for (const k of [3, 4, 5, 6]) {
    const monos = monomiosPeso(2 * (k - 2)).filter((m) => m[1] === 0);   // so p^i
    const r = resolver(todos, colsMonomios(monos), alvoCk(k));
    const esperado = (k === 3) ? "  [esperado FECHA]" : (k === 4 ? "  [esperado NAO FECHA]" : "");
    linha(`  k=${k}  base SO-p (a removido)`, r, esperado);
    saida.controles.push({ controle: "base-empobrecida-so-p", k, ...r });
  }

  console.log("\n2.2 T_5 e polinomio em (p,a)?  [decide se a falha em k=5 e PREVISTA por C-075]");
  console.log("    C-075: c_5/(p(p-1)) = [poly em (p,u)] + 15.T_5/(40.3072), e u = 2a^2 - p.");
  console.log("    Logo c_5/(p(p-1)) e polinomio em (p,a) SE E SO SE T_5 tambem for.");
  for (const lim of [4, 6, 8]) {
    const monos = monomiosPeso(lim);
    const cols = monos.map((m) => ({
      rotulo: monoStr(m),
      f: (d) => { const p = BigInt(d.p), a = BigInt(d.a); return ipow(p, m[0]) * ipow(a, m[1]); },
    }));
    const r = resolver(comT5, cols, (d) => BigInt(d.T5));
    linha(`  T_5 ~ monomios peso<=${lim}`, r);
    saida.controles.push({ controle: "T5-polinomial", peso: lim, ...r });
  }

  console.log("\n2.3 BASE ESTENDIDA COM T_5 — a coordenada que C-075 nomeia fecha k=5? e k=6?");
  for (const k of [5, 6]) {
    for (const extra of [["T5"], ["T5", "p.T5"], ["T5", "p.T5", "a.T5", "T5^2"]]) {
      const cols = colsMonomios(baseMonomios(k)).concat(extra.map((rot) => ({
        rotulo: rot,
        f: (d) => {
          const p = BigInt(d.p), a = BigInt(d.a), T = BigInt(d.T5), w = p * (p - 1n);
          if (rot === "T5") return w * T;
          if (rot === "p.T5") return w * p * T;
          if (rot === "a.T5") return w * a * T;
          return w * T * T;
        },
      })));
      const r = resolver(comT5, cols, alvoCk(k));
      linha(`  k=${k}  B_${k} + {${extra.join(", ")}}`, r);
      saida.controles.push({ controle: "base-estendida-T5", k, extra, ...r });
    }
  }

  console.log("\n2.4 ROBUSTEZ — a inconsistencia depende de QUAIS primos, ou de quantos?");
  console.log("    Toda janela contigua de |B_k|+1 primos e um sistema com excesso 1, o menor");
  console.log("    sobredeterminado possivel. Se a falha fosse de um primo atipico, quase toda");
  console.log("    janela fecharia; se e do objeto, quase nenhuma fecha.");
  for (const k of [3, 4, 5, 6]) {
    const cols = colsMonomios(baseMonomios(k));
    const W = cols.length + 1;
    let fecham = 0, total = 0;
    for (let i = 0; i + W <= todos.length; i++) {
      total++;
      if (resolver(todos.slice(i, i + W), cols, alvoCk(k)).consistente) fecham++;
    }
    console.log(`  k=${k}  janela=${String(W).padStart(2)} primos (excesso 1): ${fecham}/${total} janelas FECHAM`);
    saida.controles.push({ controle: "janelas-excesso-1", k, janela: W, fecham, total });
  }

  fs.writeFileSync("dados-ansatz.json", JSON.stringify(saida, null, 1));
  console.log("\ndados-ansatz.json escrito.");
}

if (require.main === module) main();
module.exports = { baseMonomios, resolver, colsMonomios, monomiosPeso };
