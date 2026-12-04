// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.primo-por-aresta-k4
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Pedido do Guilherme (2026-11-30): conferir o K4 com um primo por aresta (modelo 1, aresta <=> mdc > 1):
// arestas 2,3,5,7,11,13; vértices 30, 154, 273, 715. Confere os mdc, o produto = (2·3·5·7·11·13)^2, a remoção
// da aresta do 13 (273 -> 21) e o critério: S é clique <=> ∏S tem exatamente C(k,2) primos ao quadrado.
// Uso: node primo-por-aresta-k4.js
const g = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const P = [2, 3, 5, 7, 11, 13];
const quadPart = x => P.filter(p => x % (p * p) === 0);   // primos ao quadrado no produto
function mostra(V, nome) {
  console.log('--', nome, 'V =', V.join(', '));
  const n = V.length;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) console.log(`  mdc(${V[i]},${V[j]}) = ${g(V[i], V[j])}`);
  console.log('  mdc dos 4 =', V.reduce(g), ' produto dos 4 =', V.reduce((a, b) => a * b), ' (2*3*5*7*11*13)^2 =', 30030 ** 2);
  let ok = 0, tot = 0;
  for (let m = 1; m < 1 << n; m++) {
    const S = V.filter((_, i) => m >> i & 1); if (S.length < 2) continue;
    const cl = S.every((a, i) => S.slice(i + 1).every(b => g(a, b) > 1)), k = S.length, q = quadPart(S.reduce((a, b) => a * b, 1)).length;
    tot++; if (cl === (q === k * (k - 1) / 2)) ok++;
    console.log(`  {${S}} clique=${cl} primos^2 no produto=${q} C(k,2)=${k * (k - 1) / 2}`);
  }
  console.log(`  critério clique <=> (primos^2 = C(k,2)): ${ok}/${tot}`);
}
mostra([30, 154, 273, 715], 'K4, um primo por aresta');
mostra([30, 154, 21, 715], 'tirando o 13 do 273');
