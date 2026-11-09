// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.fita-pascal-remocao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Ideia do Guilherme (2026-11-09): uma fita binária com todas as posições de clique, arrumada como a linha de
// Pascal (camada k = os C(n,k) conjuntos de k vértices). Grafo completo: todos os bits 1. Tirar uma aresta zera
// todas as cliques que a contêm. Pergunta: qual a relação entre a fita cheia e a fita com a aresta removida?
// O script: (1) mostra a fita de K_5 e de K_5 − {0,1}; (2) confere, para n = 2..12 e toda aresta uv, que
//   (a) os zeros da camada k são C(n-2,k-2), e a camada fica C(n-2,k) + 2·C(n-2,k-1);
//   (b) os zeros, lidos em ordem, são a fita cheia de K_{n-2} com u e v enfiados de volta (cópia exata);
//   (c) polinômio: fita cheia = (1+x)^n, removida = (1+2x)(1+x)^(n-2);
// (3) confere (1+2x)^m (1+x)^(n-2m) para m arestas disjuntas (emparelhamento), n = 2..12.
// Uso: node fita-pascal-remocao.js
'use strict';
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const C = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return Math.round(r); };
// ordem de Pascal: camada k, dentro dela ordem crescente do número do conjunto
const ordemPascal = n => { const o = []; for (let k = 0; k <= n; k++) for (let x = 0; x < 1 << n; x++) if (pc(x) === k) o.push(x); return o; };
const fita = (n, ausentes) => { const t = new Uint8Array(1 << n).fill(1); for (const [u, v] of ausentes) { const m = (1 << u) | (1 << v); for (let x = 0; x < 1 << n; x++) if ((x & m) === m) t[x] = 0; } return t; };
const camadas = (n, t) => { const c = Array(n + 1).fill(0); for (let x = 0; x < 1 << n; x++) c[pc(x)] += t[x]; return c; };
// enfia bits u<v de volta num número de n-2 bits
const enfia = (y, u, v) => { const lo = y & ((1 << u) - 1); y >>= u; y = (y << 1) | 1; y = (y << u) | lo; const lo2 = y & ((1 << v) - 1); y >>= v; y = (y << 1) | 1; return (y << v) | lo2; };
const polyMul = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((p, i) => b.forEach((q, j) => r[i + j] += p * q)); return r; };
const polyPow = (a, e) => { let r = [1]; for (let i = 0; i < e; i++) r = polyMul(r, a); return r; };

// (1) mostrar
const n0 = 5, cheia = fita(n0, []), rem = fita(n0, [[0, 1]]), ord = ordemPascal(n0);
const linha = t => { let s = '', k = 0; for (const x of ord) { if (pc(x) !== k) { s += ' | '; k = pc(x); } s += t[x]; } return s; };
const nome = x => '{' + [...Array(n0).keys()].filter(i => x >> i & 1).join('') + '}';
console.log(`n=5, camadas k=0..5 separadas por |`);
console.log(`cheia     : ${linha(cheia)}`);
console.log(`sem {0,1} : ${linha(rem)}`);
console.log(`zerados   : ${ord.filter(x => cheia[x] && !rem[x]).map(nome).join(' ')}`);
console.log(`camadas cheia=${camadas(n0, cheia).join(',')}  removida=${camadas(n0, rem).join(',')}`);

// (2) conferir
let testes = 0, falhas = 0;
for (let n = 2; n <= 12; n++) for (let v = 1; v < n; v++) for (let u = 0; u < v; u++) {
  const t = fita(n, [[u, v]]), c = camadas(n, t);
  for (let k = 0; k <= n; k++) { testes++; if (C(n, k) - c[k] !== C(n - 2, k - 2) || c[k] !== C(n - 2, k) + 2 * C(n - 2, k - 1)) falhas++; }
  const zeros = []; for (let x = 0; x < 1 << n; x++) if (!t[x]) zeros.push(x);
  const copia = []; for (let y = 0; y < 1 << (n - 2); y++) copia.push(enfia(y, u, v));
  testes++; if (zeros.length !== copia.length || zeros.some((z, i) => z !== copia[i])) falhas++;
  const p = polyMul([1, 2], polyPow([1, 1], n - 2));
  testes++; if (p.some((q, k) => q !== c[k])) falhas++;
}
console.log(`(2) aresta única, n=2..12: testes=${testes} falhas=${falhas}`);

// (3) emparelhamento
let t3 = 0, f3 = 0;
for (let n = 2; n <= 12; n++) for (let m = 1; 2 * m <= n; m++) {
  const aus = []; for (let i = 0; i < m; i++) aus.push([2 * i, 2 * i + 1]);
  const c = camadas(n, fita(n, aus)), p = polyMul(polyPow([1, 2], m), polyPow([1, 1], n - 2 * m));
  t3++; if (p.some((q, k) => q !== c[k])) f3++;
}
console.log(`(3) m arestas disjuntas, n=2..12: testes=${t3} falhas=${f3}`);
