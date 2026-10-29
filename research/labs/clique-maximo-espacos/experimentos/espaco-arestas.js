// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.espaco-arestas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Grafo B (K5 sem 7-11) no ESPAÇO DAS ARESTAS: N = um bit por par.
// Cada conjunto de vértices S vira uma "máscara de pares" M(S) (todos os pares dentro de S).
// Regra: S é clique  <=>  M(S) cabe dentro de N  (M(S) AND NOT N == 0)
const P = [2, 3, 5, 7, 11], n = 5;
const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
const temAresta = (i, j) => !(i === 3 && j === 4);
const N = pares.reduce((a, [i, j], k) => temAresta(i, j) ? a | 1 << k : a, 0);
const bin = (x, w) => x.toString(2).padStart(w, "0");
console.log(`pares (bit 0 a ${pares.length - 1}): ${pares.map(([i, j], k) => `${k}:${P[i]}-${P[j]}`).join(" ")}`);
console.log(`N = ${N} = ${bin(N, pares.length)}`);
const M = S => pares.reduce((a, [i, j], k) => S.includes(i) && S.includes(j) ? a | 1 << k : a, 0);
let maior = [];
for (let m = 1; m < 1 << n; m++) {
  const S = [...Array(n).keys()].filter(i => m >> i & 1);
  const mask = M(S), cabe = (mask & ~N) === 0;
  if (S.length >= 3) console.log(`S={${S.map(i => P[i]).join(",")}} id=${S.reduce((a, i) => a * P[i], 1)} M(S)=${bin(mask, pares.length)} bits=${S.length * (S.length - 1) / 2} cabe_em_N=${cabe}`);
  if (cabe && S.length > maior.length) maior = S;
}
console.log(`maior S que cabe: {${maior.map(i => P[i]).join(",")}} tamanho=${maior.length}`);
