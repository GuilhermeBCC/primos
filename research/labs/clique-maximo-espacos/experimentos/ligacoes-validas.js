// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.ligacoes-validas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Observação do Guilherme (2026-11-04): ao passar pelas arestas ausentes, não só os 4-cliques somem, mas também as
// CONEXÕES entre os 4-cliques que sobram; por isso a pergunta sobre quais 4-cliques formam um 5-clique.
// Ligação: dois k-cliques que dividem k−1 vértices (k = 4: "4-clique: triângulo"). Os dois vértices que NÃO dividem
// são o "par de fora". A passada, para cada aresta ausente {u,v}, apaga também toda ligação cujo par de fora é {u,v}.
// Testes:
//   A. ligação que sobrevive à passada  ⇔  a união é um (k+1)-clique (k = 4 e k = 5), em todo par ligado;
//   B. subida "1 conferência": de k para k+1, junta dois k-cliques do mesmo trecho (mesmo prefixo) e confere SÓ o par
//      de fora (é aresta?), em vez de conferir os outros k−1 subconjuntos. Compara ω e passos com a subida de
//      subida-fita.js (mesma unidade: 1 passo por candidato + 1 por conferência).
// Uso: node ligacoes-validas.js testar N Q | subida N Q
'use strict';
const [modo, a1, a2] = process.argv.slice(2);
const n = +a1, Q = +a2;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(31 + n);
function grafo() { const q = 0.3 + 0.68 * r(), adj = new Array(n).fill(0); for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; } return adj; }
const ehClique = (adj, m) => bits(m).every(v => (adj[v] & m) === (m & ~(1 << v)));
function camada(adj, k) { const L = []; for (let m = 0; m < 1 << n; m++) if (pc(m) === k && ehClique(adj, m)) L.push(m); return L; }
if (modo === 'testar') {
  for (const k of [4, 5]) {
    let pares = 0, sobrevive = 0, certo = 0, apagadas = 0, flores = 0;
    for (let g = 0; g < Q; g++) {
      const adj = grafo(), L = camada(adj, k);
      for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
        if (pc(L[i] & L[j]) !== k - 1) continue;
        pares++; const fora = (L[i] | L[j]) & ~(L[i] & L[j]), [u, v] = bits(fora);
        const vive = (adj[u] >> v & 1) === 1;           // a passada apaga a ligação se {u,v} é ausente
        if (vive) sobrevive++; else apagadas++;
        if (vive === ehClique(adj, L[i] | L[j])) certo++;
        if (!vive) flores++;
      }
    }
    console.log(`k=${k}→${k + 1} | n=${n} grafos=${Q} | pares ligados ${pares} | sobrevivem à passada ${sobrevive} | apagados pela passada ${apagadas} | "sobrevive ⇔ união é ${k + 1}-clique" certo em ${certo}/${pares}`);
  }
} else if (modo === 'subida') {
  let sA = 0, sB = 0, mA = 0, mB = 0, iguais = 0;
  for (let g = 0; g < Q; g++) {
    const adj = grafo(); const res = {};
    for (const umaSo of [false, true]) {
      let passos = 0, L = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { passos++; if (adj[a] >> b & 1) L.push(1 << a | 1 << b); }
      let om = L.length ? 2 : 1, k = 2;
      while (L.length) {
        const S = new Set(L), grupo = new Map(), prox = [];
        for (const m of L) { const top = 31 - Math.clz32(m), pre = m & ~(1 << top); if (!grupo.has(pre)) grupo.set(pre, []); grupo.get(pre).push(top); }
        for (const [pre, tops] of grupo) for (let i = 0; i < tops.length; i++) for (let j = i + 1; j < tops.length; j++) {
          passos++; const c = pre | 1 << tops[i] | 1 << tops[j]; let ok = true;
          if (umaSo) { passos++; ok = (adj[tops[i]] >> tops[j] & 1) === 1; }
          else for (const x of bits(pre)) { passos++; if (!S.has(c & ~(1 << x))) { ok = false; break; } }
          if (ok) prox.push(c);
        }
        k++; if (prox.length) om = k; L = prox;
      }
      res[umaSo ? 'B' : 'A'] = { om, passos };
    }
    if (res.A.om === res.B.om) iguais++;
    sA += res.A.passos; sB += res.B.passos; mA = Math.max(mA, res.A.passos); mB = Math.max(mB, res.B.passos);
  }
  console.log(`SUBIDA n=${n} grafos=${Q} | mesmo ω: ${iguais}/${Q} | passos medio/MAXIMO: confere k−1 subconjuntos ${(sA / Q).toFixed(0)}/${mA} | confere só o par de fora ${(sB / Q).toFixed(0)}/${mB}`);
}
