// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.indices-pares-4-cliques
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Pedido do Guilherme (2026-11-04): "busque nos índices originais para 4-clique se eles revelam alguma pista sobre as
// duplas de 4-cliques que precisamos verificar para criar o 5-clique".
// Índice = combToIndex lexicográfico do lab (peneira-indice.js), vértices 1..n, camada dos 4-conjuntos.
// O que mede:
//   exemplo N        para cada 4-subconjunto do 5-conjunto {1,2,3,4,5}, o índice, o "trecho" (os 3 primeiros vértices)
//                    e a posição dentro do trecho.
//   conferir N Q     em Q grafos sorteados, monta a camada 4 como bits e acha os 5-cliques de dois jeitos:
//                      PARES: para cada par de 4-cliques no mesmo trecho, confere os outros 3 subconjuntos (1 passo
//                             por par + 1 por conferência);
//                      TRECHOS: para cada 4-clique {a,b,c,d}, faz o E (AND) dos trechos (a,b,c), (a,b,d), (a,c,d),
//                             (b,c,d), alinhados pelo último vértice, só acima de d (1 passo por palavra lida).
//                    Confere que os dois dão os mesmos 5-cliques, e que o trecho (a,b,c) é igual a N(a)∩N(b)∩N(c)
//                    acima de c quando abc é triângulo.
// Uso: node indices-pares-4-cliques.js exemplo N | conferir N Q
'use strict';
const [modo, a1, a2] = process.argv.slice(2);
const n = +a1;
const C = Array.from({ length: n + 2 }, () => new Array(n + 2).fill(0));
for (let i = 0; i <= n + 1; i++) { C[i][0] = 1; for (let j = 1; j <= i; j++) C[i][j] = C[i - 1][j - 1] + C[i - 1][j]; }
function indice(S) { // S crescente, 1-based; posição lexicográfica entre os |S|-conjuntos de {1..n}
  const k = S.length; let r = 0, prev = 0;
  for (let i = 0; i < k; i++) { for (let x = prev + 1; x < S[i]; x++) r += C[n - x][k - i - 1]; prev = S[i]; }
  return r;
}
if (modo === 'exemplo') {
  const S = [1, 2, 3, 4, 5];
  console.log(`n=${n} | 5-conjunto ${S.join('')} | os 5 subconjuntos de 4:`);
  console.log('tira | 4-conjunto | índice | trecho (3 primeiros) | início do trecho | posição no trecho');
  for (let t = 4; t >= 0; t--) {
    const Q = S.filter((_, i) => i !== t), ini = indice([...Q.slice(0, 3), Q[2] + 1]);
    console.log(`${S[t]} | ${Q.join('')} | ${indice(Q)} | ${Q.slice(0, 3).join('')} | ${ini} | ${indice(Q) - ini}`);
  }
  console.log(`tamanho do trecho (a,b,c) = n − c; par que forma o 5-conjunto: ${S.slice(0, 4).join('')} e ${[1, 2, 3, 5].join('')}, mesmo trecho 123`);
} else if (modo === 'conferir') {
  const Q = +a2; let s = 99 + n; const r = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  let mp = 0, mt = 0, sp = 0, st = 0, iguais = 0, vizOk = 0, vizTot = 0;
  for (let g = 0; g < Q; g++) {
    const q = 0.3 + 0.68 * r(), adj = new Array(n + 1).fill(0);
    for (let b = 2; b <= n; b++) for (let a = 1; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; }
    const E = (x, y) => (adj[x] >> y & 1) === 1;
    // camada 4 como trechos: T[(a,b,c)] = máscara dos d > c com abcd 4-clique (é o trecho de bits da fita)
    const T = new Map(), chave = (a, b, c) => (a * 64 + b) * 64 + c;
    for (let a = 1; a <= n; a++) for (let b = a + 1; b <= n; b++) for (let c = b + 1; c <= n; c++) {
      let m = 0; for (let d = c + 1; d <= n; d++) if (E(a, b) && E(a, c) && E(b, c) && E(a, d) && E(b, d) && E(c, d)) m |= 1 << d;
      T.set(chave(a, b, c), m);
      if (E(a, b) && E(a, c) && E(b, c)) { vizTot++; const alto = ~((2 << c) - 1); if (m === (adj[a] & adj[b] & adj[c] & alto)) vizOk++; }
    }
    const tem = (a, b, c, d) => (T.get(chave(a, b, c)) >> d & 1) === 1;
    // PARES
    let p = 0; const cincoP = new Set();
    for (const [k, m] of T) {
      const a = k >> 12, b = k >> 6 & 63, c = k & 63, ds = []; for (let d = c + 1; d <= n; d++) if (m >> d & 1) ds.push(d);
      for (let i = 0; i < ds.length; i++) for (let j = i + 1; j < ds.length; j++) {
        p++; const d = ds[i], e = ds[j]; let ok = true;
        for (const [x, y, z] of [[a, b, d], [a, c, d], [b, c, d]]) { p++; if (!(T.get(chave(x, y, z)) >> e & 1)) { ok = false; break; } }
        if (ok) cincoP.add([a, b, c, d, e].join(','));
      }
    }
    // TRECHOS
    let t = 0; const cincoT = new Set();
    for (const [k, m] of T) {
      const a = k >> 12, b = k >> 6 & 63, c = k & 63;
      for (let d = c + 1; d <= n; d++) if (m >> d & 1) {
        t += 4; const e5 = m & T.get(chave(a, b, d)) & T.get(chave(a, c, d)) & T.get(chave(b, c, d)) & ~((2 << d) - 1);
        for (let e = d + 1; e <= n; e++) if (e5 >> e & 1) cincoT.add([a, b, c, d, e].join(','));
      }
    }
    if (cincoP.size === cincoT.size && [...cincoP].every(x => cincoT.has(x))) iguais++;
    sp += p; st += t; mp = Math.max(mp, p); mt = Math.max(mt, t);
  }
  console.log(`CONFERIR n=${n} grafos=${Q} | mesmos 5-cliques nos dois jeitos: ${iguais}/${Q} | trecho(a,b,c) = N(a)∩N(b)∩N(c) acima de c: ${vizOk}/${vizTot}`);
  console.log(`  passos medio/MAXIMO para achar os 5-cliques a partir da camada 4: PARES ${(sp / Q).toFixed(0)}/${mp} | TRECHOS ${(st / Q).toFixed(0)}/${mt}`);
}
