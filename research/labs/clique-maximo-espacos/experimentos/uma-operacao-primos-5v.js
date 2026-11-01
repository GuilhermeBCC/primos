// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.uma-operacao-primos-5v
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Pergunta do Guilherme (2026-11-01): usando primos com mod, dá para saber se existe um 3-clique, ou um 4-clique,
// com UMA única operação, no grafo de 5 vértices? Aresta = primo na ordem do combToIndex ({1,2}=2 … {4,5}=29);
// N = produto das arestas presentes. Os 2^10 = 1024 grafos de 5 vértices são todos testados.
// Formas de "uma operação" procuradas, para cada camada (K3 e K4):
//   (a) N mod K = 0, com K qualquer produto de primos de aresta (todos os 1024 K);
//   (b) mdc(N, K) > 1, com os mesmos K;
//   (c) N mod M ≥ t (ou ≤ t), com M de 2 a M_MAX e o melhor limiar t;
//   (d) N mod M e depois consultar uma tabela de M posições: o menor M em que os restos de "tem" e "não tem" não se
//       misturam. Aqui a operação é uma, mas a tabela guarda a resposta: é o preço.
// Uso: node uma-operacao-primos-5v.js [M_MAX]   (padrão 200000)
const M_MAX = +(process.argv[2] || 200000);
const n = 5, primos = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
const arestas = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) arestas.push([i, j]);
const grafos = [];
for (let g = 0; g < 1 << 10; g++) {
  let N = 1; const adj = Array(n).fill(0);
  arestas.forEach(([i, j], e) => { if (g >> e & 1) { N *= primos[e]; adj[i] |= 1 << j; adj[j] |= 1 << i; } });
  const tem = k => { for (let T = 0; T < 1 << n; T++) { let c = 0, ok = true; for (let v = 0; v < n; v++) if (T >> v & 1) { c++; if ((adj[v] & T & ~(1 << v)) !== (T & ~(1 << v))) ok = false; } if (c === k && ok) return true; } return false; };
  grafos.push({ N, tem3: tem(3), tem4: tem(4) });
}
const mdc = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
for (const k of [3, 4]) {
  const chave = k === 3 ? "tem3" : "tem4", comK = grafos.filter(x => x[chave]).length;
  console.log(`\nK${k}: ${comK} dos 1024 grafos têm um ${k}-clique`);
  let a = 0, b = 0;
  for (let s = 0; s < 1 << 10; s++) {
    let K = 1; for (let e = 0; e < 10; e++) if (s >> e & 1) K *= primos[e];
    if (grafos.every(x => (x.N % K === 0) === x[chave])) a++;
    if (grafos.every(x => (mdc(x.N, K) > 1) === x[chave])) b++;
  }
  console.log(`  (a) N mod K = 0: ${a} de 1024 valores de K acertam os 1024 grafos`);
  console.log(`  (b) mdc(N, K) > 1: ${b} de 1024 valores de K acertam os 1024 grafos`);
  let c = 0, melhor = { erros: Infinity }, d = 0;
  for (let M = 2; M <= M_MAX; M++) {
    const sim = [], nao = [];
    for (const x of grafos) (x[chave] ? sim : nao).push(x.N % M);
    const minS = Math.min(...sim), maxS = Math.max(...sim), minN = Math.min(...nao), maxN = Math.max(...nao);
    if (maxN < minS || maxS < minN) c++;
    // menos erros possíveis com um limiar só, para mostrar quão longe fica
    if (M <= 5000) { const t = [...sim.map(r => [r, 1]), ...nao.map(r => [r, 0])].sort((p, q) => p[0] - q[0]); let e1 = sim.length, e2 = nao.length, me = Math.min(e1, e2); for (const [, s] of t) { if (s) e1--; else e1++; if (s) e2++; else e2--; me = Math.min(me, e1, e2); } if (me < melhor.erros) melhor = { erros: me, M }; }
    if (!d) { const S = new Set(sim); if (!nao.some(r => S.has(r))) d = M; }
  }
  console.log(`  (c) N mod M ≥ t ou ≤ t: ${c} valores de M (2 a ${M_MAX}) separam; melhor limiar com M ≤ 5000 ainda erra ${melhor.erros} grafos (M = ${melhor.M})`);
  console.log(`  (d) N mod M + tabela: menor M em que os restos não se misturam = ${d || `nenhum até ${M_MAX}`}${d ? ` (tabela de ${d} posições para guardar 1024 respostas)` : ""}`);
  console.log(`  um mod por candidato: ${k === 3 ? 10 : 5} mods (todos os ${k}-cliques possíveis), 0 erros (exemplo-k4-mod.js 5)`);
}
