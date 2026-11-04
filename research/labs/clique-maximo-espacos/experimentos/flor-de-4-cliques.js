// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.flor-de-4-cliques
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Pergunta do Guilherme (2026-11-04): "para formar um 6-clique quantos 4-cliques precisamos?"
// Regra testada (dedução): S com m vértices é clique ⇔ existe um triângulo C ⊂ S tal que os m−3 conjuntos C+e
// (e ∈ S−C) são 4-cliques e todo par deles está ligado por ligação viva (o par de fora {e,f} é aresta).
// Basta escolher C = os 3 menores vértices de S: então os m−3 4-cliques estão no MESMO TRECHO da fita.
// Modo exemplo: lista índices (combToIndex 1..n, base do lab = soma das camadas maiores) para n=6.
// Uso: node flor-de-4-cliques.js conferir NMAX Q | exemplo
'use strict';
const [modo, a1, a2] = process.argv.slice(2);
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const ehClique = (adj, m) => bits(m).every(v => (adj[v] & m) === (m & ~(1 << v)));
if (modo === 'conferir') {
  const r = rng(77); let tot = 0, certo = 0, sim = 0;
  for (let n = 6; n <= +a1; n++) for (let g = 0; g < +a2; g++) {
    const q = 0.4 + 0.58 * r(), adj = new Array(n).fill(0);
    for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; }
    for (let S = 0; S < 1 << n; S++) {
      const m = bits(S).length; if (m < 5 || m > 8) continue;
      const v = bits(S), C = (1 << v[0]) | (1 << v[1]) | (1 << v[2]), E = v.slice(3);
      // regra: cada C+e é 4-clique, e cada par {e,f} de E é aresta (ligação viva entre C+e e C+f)
      let ok = E.every(e => ehClique(adj, C | 1 << e));
      for (let i = 0; ok && i < E.length; i++) for (let j = i + 1; j < E.length; j++) if (!(adj[E[i]] >> E[j] & 1)) ok = false;
      tot++; if (ok === ehClique(adj, S)) certo++; if (ok) sim++;
    }
  }
  console.log(`conjuntos de 5 a 8 vértices olhados ${tot} (n=6..${a1}, ${a2} grafos por n) | regra certa em ${certo}/${tot} | cliques ${sim}`);
} else {
  const n = 6, L = []; for (let S = 0; S < 1 << n; S++) if (bits(S).length === 4) L.push(bits(S).map(x => x + 1));
  L.sort((a, b) => { for (let i = 0; i < 4; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; });
  // na página cliques-duas-cores.html com 6 vértices, a camada K4 ocupa os números 35..49 (lido na página, 2026-11-04)
  console.log('índice na camada K4 (n=6): ' + L.map((s, i) => `${35 + i}=${s.join('')}`).join(' '));
}
