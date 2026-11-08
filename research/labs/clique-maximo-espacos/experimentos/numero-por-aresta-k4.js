// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.numero-por-aresta-k4
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Ideia do Guilherme: dar um número pré-calculado a cada aresta; combinar os números das arestas tiradas por
// uma multiplicação que respeite a posição das arestas; ler do resultado a quantidade final de cliques. K4.
// Testa três versões: (A) primo por aresta, produto simples; (B) primo por clique, número da aresta = produto
// dos primos das cliques que ela destrói, combinação = mmc, contagem = fatores primos; (C) mesma coisa em bits:
// número da aresta = máscara das cliques que sobrevivem, combinação = AND, contagem = popcount.
const n = 4, E = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) E.push([i, j]);
const S = []; for (let s = 1; s < 1 << n; s++) S.push(s);                  // 15 grupos não vazios de K4
const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];      // um primo por grupo (clique de K4)
const contem = (s, [u, v]) => (s >> u & 1) && (s >> v & 1);
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const lcm = (a, b) => a / gcd(a, b) * b;
const pop = x => { let c = 0; while (x) { c += x & 1; x >>>= 1; } return c; };
const bruta = rem => S.filter(s => !rem.some(e => contem(s, e))).length;
// (A) primo por aresta
const qA = [2, 3, 5, 7, 11, 13];
// (B) número da aresta = Π primos das cliques que ela destrói (BigInt)
const qB = E.map(e => S.reduce((p, s, i) => contem(s, e) ? p * BigInt(PR[i]) : p, 1n));
const lcmB = (a, b) => { let x = a, y = b; while (y) [x, y] = [y, x % y]; return a / x * b; };
// (C) máscara de bits das cliques que sobrevivem à aresta
const qC = E.map(e => S.reduce((m, s, i) => contem(s, e) ? m : m | 1 << i, 0));
console.log('arestas:', E.map((e, k) => `${k}=(${e})`).join(' '));
console.log('(A) primo por aresta:', qA.join(' '));
console.log('(B) numero da aresta = produto dos primos das cliques destruidas:', qB.join(' '));
console.log('(C) mascara das cliques que sobrevivem (15 bits):', qC.map(m => m.toString(2).padStart(15, '0')).join(' '));
const tabelaA = new Map(); let okB = 0, okC = 0, colisaoA = 0;
for (let r = 0; r < 1 << E.length; r++) {
  const rem = E.filter((_, k) => r >> k & 1), real = bruta(rem);
  const pA = qA.reduce((p, q, k) => r >> k & 1 ? p * q : p, 1);
  if (tabelaA.has(pA) && tabelaA.get(pA) !== real) colisaoA++; tabelaA.set(pA, real);
  const L = qB.reduce((p, q, k) => r >> k & 1 ? lcmB(p, q) : p, 1n);
  const destruidas = PR.filter(p => L % BigInt(p) === 0n).length;
  if (15 - destruidas === real) okB++;
  const M = qC.reduce((m, q, k) => r >> k & 1 ? m & q : m, (1 << 15) - 1);
  if (pop(M) === real) okC++;
}
console.log('conjuntos:', 1 << E.length, '| (A) produtos distintos', tabelaA.size, 'colisoes', colisaoA,
  '| (B) mmc acerta', okB, '| (C) AND acerta', okC);
// produto simples em (B) repete primos: mostra o caso das duas arestas que tocam o mesmo vértice
const p01 = qB[0] * qB[1], l01 = lcmB(qB[0], qB[1]);
console.log('arestas 0 e 1: produto', String(p01), 'mmc', String(l01), '| cliques destruidas pelo mmc',
  PR.filter(p => l01 % BigInt(p) === 0n).length, '| final', bruta([E[0], E[1]]));
// (A) tabela pronta por produto: quantos totais distintos
console.log('(A) totais possiveis:', [...new Set(tabelaA.values())].sort((a, b) => a - b).join(','));
