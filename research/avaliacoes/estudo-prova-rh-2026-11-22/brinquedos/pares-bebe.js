// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.pares-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Bebe de tieOpsX_main / tie_core / peel. Conta inteira, exata.
// A. cada botao mora num par (letra normal a, letra espelho b): liga e desliga comutam com girar as r cores (phi_glAct).
// B. pares diferentes nao dividem letra, entao nao se atrapalham (phi_ext_comm).
// C. em cada botao: joga fora as direcoes ruins e desfaz as boas pagando p^E (tie_core); depois descasca um a um (peel).
// Fora do modelo: os projetores de tipo e o preco deles (HypP, HypW), reticulado de verdade, pesos, kappa.
'use strict';
let contas = 0, falhas = 0;
const q = { 'duas letras normais': 0, 'pares com letra comum': 0, 'botoes que se misturam': 0, 'guardar direcao ruim': 0, 'nao tirar o espaco ruim': 0 };

// polinomio = Map "expoentes" -> coeficiente
function junta(m, k, c) { const v = (m.get(k) || 0) + c; if (v) m.set(k, v); else m.delete(k); }
function igual(a, b) { return a.size === b.size && [...a].every(([k, v]) => b.get(k) === v); }
function op(f) { return P => { const R = new Map(); for (const [k, c] of P) f(k.split(',').map(Number), c, R); return R; }; }
for (const r of [2, 3]) {
  const id = (a, c) => a * r + c, n = 4 * r;
  const liga = (a, b) => op((m, k, R) => { for (let c = 0; c < r; c++) { const x = m.slice(); x[id(a, c)]++; x[id(b, c)]++; junta(R, x.join(), k); } });
  const desliga = (a, b) => op((m, k, R) => {
    for (let c = 0; c < r; c++) { const x = m.slice(), i = id(a, c), j = id(b, c); if (x[i] && x[j]) { const v = k * x[i] * x[j]; x[i]--; x[j]--; junta(R, x.join(), v); } }
  });
  // girar cores: normal x_c d/dx_d ; espelho -y_d d/dy_c
  const gira = (tipos, c, d) => op((m, k, R) => {
    tipos.forEach((normal, a) => {
      const de = id(a, normal ? d : c), para = id(a, normal ? c : d);
      if (m[de]) { const x = m.slice(); x[de]--; x[para]++; junta(R, x.join(), (normal ? k : -k) * m[de]); }
    });
  });
  const mons = [];
  (function faz(i, resto, m) { if (i === n) { mons.push(new Map([[m.join(), 1]])); return; } for (let e = 0; e <= resto; e++) faz(i + 1, resto - e, m.concat(e)); })(0, 3, []);
  const comuta = (f, g, P) => igual(f(g(P)), g(f(P)));
  for (const P of mons) {
    for (const F of [liga(0, 1), desliga(0, 1)]) for (let c = 0; c < r; c++) for (let d = 0; d < r; d++) {
      contas++;
      if (!comuta(F, gira([true, false], c, d), P)) falhas++;
      if (!comuta(F, gira([true, true], c, d), P)) q['duas letras normais']++;
    }
    for (const f of [liga, desliga]) for (const g of [liga, desliga]) {
      contas++;
      if (!comuta(f(0, 1), g(2, 3), P)) falhas++;
      if (!comuta(f(0, 1), g(1, 2), P)) q['pares com letra comum']++;
    }
  }
}

// matrizes inteiras
const vezes = (A, B) => A.map(l => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const iguais = (A, B) => A.every((l, i) => l.every((x, j) => x === B[i][j]));
const kron = (A, B) => A.flatMap(la => B.map(lb => la.flatMap(x => lb.map(y => x * y))));
const diag = v => v.map((x, i) => v.map((_, j) => (i === j ? x : 0)));
const I = diag([1, 1]);
const uni = [[[1, 0], [0, 1]], [[1, 1], [0, 1]], [[2, 1], [1, 1]]];
const inv = ([[a, b], [c, d]]) => [[d, -b], [-c, a]]; // det = 1
for (const p of [2, 3, 5]) for (const E of [0, 1, 2]) {
  const c = p ** E, um = [];
  for (const U of uni) for (const V of uni) for (const e of [[0, 1], [0, 3], [1, 1], [1, 2], [2, 3], [3, 3]]) {
    const bom = e.map(x => x <= E);
    const G = vezes(vezes(U, diag(e.map(x => p ** x))), V);
    const pi = vezes(vezes(inv(V), diag(bom.map(Number))), V);
    const T = vezes(vezes(inv(V), diag(e.map((x, i) => (bom[i] ? p ** (E - x) : 0)))), inv(U));
    contas++;
    if (!T.flat().every(Number.isInteger) || !iguais(vezes(T, G), pi.map(l => l.map(x => c * x)))) falhas++;
    if (!e.every(x => Number.isInteger(c / p ** x))) q['guardar direcao ruim']++;
    um.push({ G, T, pi, W: vezes(vezes(inv(V), diag(bom.map(Number))), [[1], [1]]) });
  }
  for (const a of um) for (const b of um) {
    const G1 = kron(a.G, I), T1 = kron(a.T, I), G2 = kron(I, b.G), T2 = kron(I, b.T), u = kron(a.W, b.W);
    const volta = (G, x) => vezes(T2, vezes(T1, vezes(G1, vezes(G, x))));
    const alvo = x => x.map(l => l.map(v => c * c * v));
    contas++;
    if (!iguais(volta(G2, u), alvo(u))) falhas++;
    // segundo botao que tambem mexe no bloco do primeiro
    const mistura = [[1, 0, 0, 0], [0, 1, 0, 0], [1, 0, 1, 0], [0, 1, 0, 1]];
    if (!iguais(volta(vezes(G2, mistura), u), alvo(u))) q['botoes que se misturam']++;
    const todo = [[1], [1], [1], [1]];
    if (!iguais(volta(G2, todo), alvo(todo))) q['nao tirar o espaco ruim']++;
  }
}
console.log(`contas=${contas} falhas=${falhas} | ` + Object.entries(q).map(([k, v]) => `mutante ${k} quebra=${v}`).join(' | '));
