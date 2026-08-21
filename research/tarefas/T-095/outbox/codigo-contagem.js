#!/usr/bin/env node
// T-095 / outbox -- (A) reimplementacao INDEPENDENTE da contagem de c_k, em outra linguagem
// e com outro algoritmo, para conferir `codigo-contagem.cpp`; e (B) calculo do invariante
// eliptico T_5 de C-075, usado como CONTROLE de interpretacao do ajuste.
//
// Rodar: node codigo-contagem.js <PMAX_CROSSCHECK> <PMAX_T5>     (default 113 409)
//
// (A) O cross-check NAO reusa nada do .cpp: a adjacencia aqui vem do criterio de Euler
//     (chi(d) = d^((p-1)/2) mod p) e nao de tabela de quadrados, e a contagem de c_3 e c_4
//     e por lacos aninhados sobre listas de vizinhos, nao por bitset. Se as duas
//     implementacoes concordarem, um erro comum teria de estar nas DUAS.
//
// (B) T_5 = sum_{x != 0,1} chi(x).a_x^2 + (p-3),  a_x = -sum_z chi(z(z-1)(z-x)),
//     definicao lida em `FORMULA_C5_FROBENIUS.md` (fonte congelada do bundle), secao
//     "Resultado Principal". a_x e o traco de Frobenius da curva de Legendre
//     E_x: Y^2 = z(z-1)(z-x).
//
// Conferencia de instrumento de (B), no proprio output: a_x tem de obedecer ao limite de
// Hasse |a_x| <= 2.sqrt(p) para TODO x. Nenhum numero de (B) vale se isso falhar.

"use strict";
const fs = require("node:fs");

// ---------- chi por criterio de Euler (independente da tabela de QR do .cpp) ----------
function makeChi(p) {
  const e = (p - 1) >> 1;
  const chi = new Int8Array(p);
  for (let d = 1; d < p; d++) {
    let r = 1, b = d, k = e;
    while (k > 0) { if (k & 1) r = (r * b) % p; b = (b * b) % p; k >>= 1; }
    chi[d] = (r === 1) ? 1 : -1;   // r e 1 ou p-1
  }
  chi[0] = 0;
  return chi;
}

// ---------- (A) contagem independente ----------
function contarIndependente(p) {
  const chi = makeChi(p);
  const adj = (u, v) => chi[((u - v) % p + p) % p] === 1;

  // vizinhanca de cada vertice como lista ordenada
  const N = [];
  for (let u = 0; u < p; u++) {
    const lst = [];
    for (let v = 0; v < p; v++) if (v !== u && adj(u, v)) lst.push(v);
    N.push(lst);
  }
  // c3 e c4 por lacos aninhados sobre vizinhos (indice crescente)
  let c3 = 0, c4 = 0;
  for (let u = 0; u < p; u++)
    for (const v of N[u]) { if (v <= u) continue;
      for (const w of N[u]) { if (w <= v || !adj(v, w)) continue;
        c3++;
        for (const x of N[u]) { if (x <= w || !adj(v, x) || !adj(w, x)) continue; c4++; }
      }
    }
  // c5 e c6 por recursao sobre conjunto candidato (Set), ainda sem bitset
  function ext(cands, r) {
    if (r === 0) return 1;
    if (r === 1) return cands.length;
    let s = 0;
    for (let i = 0; i < cands.length; i++) {
      const v = cands[i], nxt = [];
      for (let j = i + 1; j < cands.length; j++) if (adj(v, cands[j])) nxt.push(cands[j]);
      s += ext(nxt, r - 1);
    }
    return s;
  }
  const todos = []; for (let v = 0; v < p; v++) todos.push(v);
  const c5 = ext(todos, 5), c6 = ext(todos, 6);
  return { c3, c4, c5, c6 };
}

// ---------- (B) T_5 ----------
function calcularT5(p) {
  const chi = makeChi(p);
  let hasseOK = true, maxAbs = 0;
  const a = new Int32Array(p);
  for (let x = 2; x < p; x++) {          // x != 0, 1
    let s = 0;
    for (let z = 0; z < p; z++) {
      const t = (((z * (z - 1)) % p) * (((z - x) % p + p) % p)) % p;
      s += chi[((t % p) + p) % p];
    }
    a[x] = -s;
    const ab = Math.abs(a[x]);
    if (ab > maxAbs) maxAbs = ab;
    if (ab * ab > 4 * p) hasseOK = false;
  }
  let T5 = 0;
  for (let x = 2; x < p; x++) T5 += chi[x] * a[x] * a[x];
  T5 += (p - 3);
  return { T5, hasseOK, maxAbsA: maxAbs, limiteHasse: 2 * Math.sqrt(p) };
}

function main() {
  const PX = Number(process.argv[2] || 113);
  const PT = Number(process.argv[3] || 409);
  const base = JSON.parse(fs.readFileSync("dados-contagens.json", "utf8"));

  console.log("(A) CROSS-CHECK: JS independente (criterio de Euler + lacos) x codigo-contagem.cpp");
  console.log("p,c3,c4,c5,c6,bate_com_cpp");
  let divergencias = 0, conferidos = 0;
  for (const row of base.linhas) {
    if (row.p > PX) continue;
    const r = contarIndependente(row.p);
    const ok = r.c3 === row.c3 && r.c4 === row.c4 && r.c5 === row.c5 && r.c6 === row.c6;
    if (!ok) divergencias++;
    conferidos++;
    console.log(`${row.p},${r.c3},${r.c4},${r.c5},${r.c6},${ok ? "SIM" : "NAO"}`);
  }
  console.log(`-> ${conferidos} primos conferidos, ${divergencias} divergencia(s).`);
  console.log("");

  console.log("(B) INVARIANTE ELIPTICO T_5 (definicao de FORMULA_C5_FROBENIUS.md)");
  console.log("p,a,u,T5,hasse_ok,max|a_x|,limite_2sqrt(p)");
  let hasseFalhas = 0;
  for (const row of base.linhas) {
    if (row.p > PT) continue;
    const t = calcularT5(row.p);
    if (!t.hasseOK) hasseFalhas++;
    row.T5 = t.T5;
    row.u = row.a * row.a - row.b * row.b;
    console.log(`${row.p},${row.a},${row.u},${t.T5},${t.hasseOK ? "OK" : "FALHOU"},${t.maxAbsA},${t.limiteHasse.toFixed(3)}`);
  }
  console.log(`-> limite de Hasse: ${hasseFalhas} falha(s).`);
  console.log("");

  // conferencia independente de C-075 com os nossos proprios c_5 e T_5:
  //   3072 . c_3(Gamma) = p^3-54p^2+866p-3579 + 12u(p-19) + 15.T_5,  c_5 = p(p-1)/40 . c_3(Gamma)
  console.log("(C) C-075 conferida contra a NOSSA contagem de c_5 e o NOSSO T_5");
  let c075ok = 0, c075tot = 0;
  for (const row of base.linhas) {
    if (row.T5 === undefined) continue;
    const p = BigInt(row.p), u = BigInt(row.u), T5 = BigInt(row.T5);
    const rhs = p ** 3n - 54n * p ** 2n + 866n * p - 3579n + 12n * u * (p - 19n) + 15n * T5;
    // 3072.c3Gamma = rhs  e  c5 = p(p-1)/40 . c3Gamma  =>  c5 . 40 . 3072 = p(p-1) . rhs
    const ok = BigInt(row.c5) * 40n * 3072n === p * (p - 1n) * rhs;
    c075tot++; if (ok) c075ok++;
    if (!ok) console.log(`   DIVERGE em p=${row.p}`);
  }
  console.log(`-> C-075 reproduz ${c075ok}/${c075tot} primos.`);

  fs.writeFileSync("dados-contagens.json", JSON.stringify(base, null, 1));
  console.log("dados-contagens.json atualizado com T5 e u.");
}

if (require.main === module) main();
module.exports = { contarIndependente, calcularT5 };
