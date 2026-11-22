// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.objeto-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Bebe do objeto. Conta inteira, exata. So os mecanismos, nao o objeto de verdade.
// A. corrente de somas (chainOpM) e gangorra (LatSeeSaw): <subir phi, F> = <phi, descer F>.
// B. cola (RRDef + adm1 + adm2): cada primo escolhe seu carater; se periodo = z * B(iota F) e z e unidade, as divisibilidades caem no mesmo B.
// C. subir e descer (ChainScalar): se cada degrau devolve c_j, a corrente devolve o produto dos c_j.
// D. nao some (frame): posto >= traco(Q)^2 / traco(Q^2).
// Fora do modelo: theta, pesos de verdade, prova de periodo = z * B(iota F), normas, existencia do objeto.
'use strict';
let contas = 0, falhas = 0;
const q = { 'descer na ordem errada': 0, 'esquecer o peso': 0, 'um carater para todos': 0, 'z sem ser unidade': 0, 'somar em vez de multiplicar': 0, 'so olhar o tamanho': 0 };
const ok = b => { contas++; if (!b) falhas++; };
const tuplas = (n, b) => Array.from({ length: b ** n }, (_, x) => Array.from({ length: n }, (_, i) => Math.floor(x / b ** i) % b));
const dois = v => [[v[0], v[1]], [v[2], v[3]]];
const T = M => [[M[0][0], M[1][0]], [M[0][1], M[1][1]]];
const ap = (M, w, v) => [0, 1].map(j => w[0] * v[0] * M[0][j] + w[1] * v[1] * M[1][j]);
const pi = (w, a, b) => w[0] * a[0] * b[0] + w[1] * a[1] * b[1];
const bases = [[1, 0], [0, 1]];

// A
const pesos = [[1, 1], [1, 2], [3, 1]], um = [1, 1];
for (const a of tuplas(4, 3)) for (const b of tuplas(4, 3)) for (const w of pesos) for (const phi of bases) for (const F of bases) {
  const K = dois(a), L = dois(b), v = [2, 1], u = [1, 3];
  const cima = pi(u, ap(L, v, ap(K, w, phi)), F);
  ok(cima === pi(w, phi, ap(T(K), v, ap(T(L), u, F))));
  if (cima !== pi(w, phi, ap(T(L), v, ap(T(K), u, F)))) q['descer na ordem errada']++;
  if (cima !== pi(w, phi, ap(T(K), um, ap(T(L), u, F)))) q['esquecer o peso']++;
}

// B
const v = (n, p) => { let r = 0; while (n && n % p === 0) { n /= p; r++; } return r; };
for (const [p, r] of [[2, 3], [3, 5], [5, 7]]) for (let B = 1; B <= 18; B++) for (let cp = 1; cp <= 12; cp++) for (let cr = 1; cr <= 12; cr++) for (const z of [1, -1, p]) {
  const ep = v(z * B * cp, p), er = v(B * cr, r);
  const cola = p ** v(cp, p) * r ** v(cr, r), M = p ** ep * r ** er;
  if (z === p) { if ((B * cola) % M) q['z sem ser unidade']++; continue; }
  ok((B * cola) % M === 0);
  if ((B * cp) % M) q['um carater para todos']++;
}

// C: degraus = escalar vezes permutacao com sinal
const perms = [[1, 0, 0, 1], [0, 1, 1, 0], [0, -1, 1, 0]].map(dois);
for (let a = 1; a <= 5; a++) for (let b = 1; b <= 5; b++) for (const P of perms) for (const Q of perms) for (const x of bases) {
  const K = P.map(l => l.map(y => a * y)), L = Q.map(l => l.map(y => b * y));
  const volta = ap(T(K), um, ap(T(L), um, ap(L, um, ap(K, um, x))));
  ok(volta[0] === a * a * b * b * x[0] && volta[1] === a * a * b * b * x[1]);
  if (volta[0] !== (a * a + b * b) * x[0] || volta[1] !== (a * a + b * b) * x[1]) q['somar em vez de multiplicar']++;
}

// D: tres vetores em dimensao tres
const vets = tuplas(3, 3).map(x => x.map(y => y - 1));
for (const a of vets) for (const b of vets) for (const c of vets) {
  const e = [a, b, c];
  const det = a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  let menor = false;
  for (const x of e) for (const y of e) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (x[i] * y[j] - x[j] * y[i]) menor = true;
  const posto = det ? 3 : menor ? 2 : e.flat().some(Boolean) ? 1 : 0;
  let t1 = 0, t2 = 0;
  for (const x of e) for (const y of e) { const g = pi([1, 1], x, y) + x[2] * y[2]; t2 += g * g; }
  t1 = e.flat().reduce((s, x) => s + x * x, 0);
  ok(posto * t2 >= t1 * t1);
  if (t1 >= 3 && posto < 3) q['so olhar o tamanho']++;
}
console.log(`contas=${contas} falhas=${falhas} | ` + Object.entries(q).map(([k, n]) => `mutante ${k} quebra=${n}`).join(' | '));
