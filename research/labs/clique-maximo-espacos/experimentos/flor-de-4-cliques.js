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
// Uso: node flor-de-4-cliques.js conferir NMAX Q | exemplo | seguidas | blocos N | dentro6 | clique N S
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
} else if (modo === 'seguidas') {
  // Observação do Guilherme: no último 4-clique da camada (n=6: o 49 = {3,4,5,6}) as ligações têm números de aresta
  // seguidos (1..8). Mostra os números para n=6..8 e testa K6 sem a aresta {1,2}: as 8 ligações do 49 vivem?
  const idE = (a, b, n) => { let r = 0; for (let x = 1; x < a; x++) r += n - x; return r + (b - a - 1); }; // aresta {a<b}, 1..n
  for (const n of [6, 7, 8]) {
    const ult = [n - 3, n - 2, n - 1, n], fora = []; for (let a = 1; a <= n - 4; a++) fora.push(a);
    const nums = []; for (const a of fora) for (const b of ult) nums.push(idE(a, b, n));
    console.log(`n=${n} | último 4-clique {${ult.join(',')}} | ${nums.length} ligações | números das arestas: ${nums.sort((x, y) => x - y).join(' ')}`);
  }
  const n = 6, adj = new Array(n).fill(0).map((_, i) => ((1 << n) - 1) & ~(1 << i)); adj[0] &= ~2; adj[1] &= ~1; // tira {1,2}
  const P = 0b111100; let vivas = 0;
  for (const x of bits(P)) for (const y of [0, 1]) { const Q = (P & ~(1 << x)) | 1 << y; if (ehClique(adj, P) && ehClique(adj, Q) && (adj[x] >> y & 1)) vivas++; }
  console.log(`K6 sem {1,2}: ligações vivas do 49 = ${vivas}/8 | {1..6} é 6-clique? ${ehClique(adj, (1 << n) - 1)}`);
} else if (modo === 'blocos') {
  // Pedido do Guilherme: "pode ser seguida na primeira, e na 7 deve ter outra lógica". Para cada 4-conjunto P, escreve a
  // fita das arestas 0..C(n,2)−1, linha por linha (linha a = arestas {a,b}, b > a), com uma letra por aresta:
  //   d = dentro de P (o 4-clique já garante);  L = ligação de P (par de fora = 1 vértice de P + 1 de fora);
  //   f = fora-fora (nenhum vértice em P: nenhuma ligação de P passa por ela).
  // Número da página: base = C(n,2) + C(n,3) (camadas K2 e K3 vêm antes; n=6 dá 35, conferido no print).
  const n = +a1, C2 = n * (n - 1) / 2, base = C2 + n * (n - 1) * (n - 2) / 6, L = [];
  for (let S = 0; S < 1 << n; S++) if (bits(S).length === 4) L.push(bits(S).map(x => x + 1));
  L.sort((a, b) => { for (let i = 0; i < 4; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; });
  console.log(`n=${n} | fita das arestas, uma linha por vértice a (arestas {a,b}, b>a), separadas por "|"; d dentro, L ligação, f fora-fora`);
  L.forEach((P, i) => {
    const em = new Set(P); let fita = '', nums = [], blocos = 0, ant = -9, id = 0;
    for (let a = 1; a < n; a++) { for (let b = a + 1; b <= n; b++) { const k = em.has(a) + em.has(b); const c = k === 2 ? 'd' : k === 1 ? 'L' : 'f'; fita += c; if (c === 'L') { nums.push(id); if (id !== ant + 1) blocos++; ant = id; } id++; } fita += '|'; }
    console.log(`${base + i} = {${P.join(',')}} | ${fita} | blocos de L seguidos: ${blocos} | números L: ${nums.join(' ')}`);
  });
} else if (modo === 'dentro6') {
  // Pergunta do Guilherme (2026-11-05): quais e quantos 4-cliques formam o 6-clique, e como os 4-cliques do primeiro
  // 6-clique {1..6} se espalham na camada K4 quando o grafo tem 7 (ou mais) vértices. Para n = 6..8: lista a camada K4
  // por trecho (mesmos 3 primeiros vértices), marca 1 = está em {1..6}, 0 = usa vértice > 6, e conta por trecho.
  for (const n of [6, 7, 8]) {
    const base = n * (n - 1) / 2 + n * (n - 1) * (n - 2) / 6, L = [];
    for (let S = 0; S < 1 << n; S++) if (bits(S).length === 4) L.push(bits(S).map(x => x + 1));
    L.sort((a, b) => { for (let i = 0; i < 4; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; });
    const dentro = L.map((P, i) => [P, base + i]).filter(([P]) => P[3] <= 6);
    const trechos = new Map(); for (const [P, id] of L.map((P, i) => [P, base + i])) { const k = P.slice(0, 3).join(''); if (!trechos.has(k)) trechos.set(k, []); trechos.get(k).push(P[3] <= 6 ? '1' : '0'); }
    console.log(`n=${n} | camada K4 = ${base}..${base + L.length - 1} (${L.length}) | dentro de {1..6}: ${dentro.length} | números: ${dentro.map(x => x[1]).join(' ')}`);
    console.log(`   por trecho (prefixo:bits): ${[...trechos].map(([k, v]) => `${k}:${v.join('')}`).join(' ')}`);
  }
} else if (modo === 'clique') {
  // Pedido do Guilherme (2026-11-05): o padrão de trechos para o SEGUNDO clique, não só para o primeiro.
  // Uso: node flor-de-4-cliques.js clique N S   (S = vértices do clique, ex.: 123457). Para cada trecho abc da camada K4
  // de n vértices: bits (1 = o 4-clique está dentro de S) e quantos 1. Agrupa por a e por b, como a tabela do chat.
  const n = +a1, S = new Set(String(a2).split('').map(Number)), base = n * (n - 1) / 2 + n * (n - 1) * (n - 2) / 6;
  const L = []; for (let m = 0; m < 1 << n; m++) if (bits(m).length === 4) L.push(bits(m).map(x => x + 1));
  L.sort((a, b) => { for (let i = 0; i < 4; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; });
  const dentro = [], porA = new Map();
  L.forEach((P, i) => {
    const k = P.every(v => S.has(v)); if (k) dentro.push(base + i);
    const [a, b, c] = P; if (!porA.has(a)) porA.set(a, new Map()); const B = porA.get(a); if (!B.has(b)) B.set(b, new Map()); const Cm = B.get(b); if (!Cm.has(c)) Cm.set(c, ''); Cm.set(c, Cm.get(c) + (k ? '1' : '0'));
  });
  console.log(`n=${n} | clique {${[...S].join(',')}} | ${dentro.length} 4-cliques | números: ${dentro.join(' ')}`);
  const cont = [], bitsTxt = [];
  for (const [a, B] of porA) { const g = [], h = []; for (const [b, Cm] of B) { const u = [], w = []; for (const [c, s] of Cm) { u.push((s.match(/1/g) || []).length); w.push(`${a}${b}${c}:${s}`); } g.push('[' + u.join(' ') + ']'); h.push(w.join(' ')); } cont.push(`a=${a}: ${g.join(' ')}`); bitsTxt.push(h.join(' ')); }
  console.log('quantos por trecho: ' + cont.join(' | '));
  console.log('bits por trecho:    ' + bitsTxt.join(' | '));
} else {
  const n = 6, L = []; for (let S = 0; S < 1 << n; S++) if (bits(S).length === 4) L.push(bits(S).map(x => x + 1));
  L.sort((a, b) => { for (let i = 0; i < 4; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; });
  // na página cliques-duas-cores.html com 6 vértices, a camada K4 ocupa os números 35..49 (lido na página, 2026-11-04)
  console.log('índice na camada K4 (n=6): ' + L.map((s, i) => `${35 + i}=${s.join('')}`).join(' '));
}
