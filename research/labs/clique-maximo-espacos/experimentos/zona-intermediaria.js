// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.zona-intermediaria
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-07
// atualizado_em: 2026-11-07
// Ideia do Guilherme (2026-11-07): os grupos que deixam de ser clique de G ao remover uma aresta ficam numa
// zona intermediaria, de onde saem os proximos cliques do complemento. Conta, por tamanho k, os grupos com
// 0 ausentes (clique de G), com todas C(k,2) ausentes (clique do complemento) e o meio.
// Uso: node zona-intermediaria.js            (caminho K5 -> vazio, e conferencia exaustiva n=5,6)
const pares = n => { const p = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) p.push([i, j]); return p; };
const popc = m => { let k = 0; while (m) { k += m & 1; m >>= 1; } return k; };
const L = 'ABCDEF';
// ausentes dentro de cada grupo m
function ausDentro(n, aus) { const a = new Array(1 << n).fill(0); for (let m = 0; m < (1 << n); m++) for (const [u, v] of aus) if ((m >> u & 1) && (m >> v & 1)) a[m]++; return a; }
function zonas(n, aus) {
  const a = ausDentro(n, aus); const z = {};
  for (let m = 0; m < (1 << n); m++) { const k = popc(m); if (k < 2) continue; const t = k * (k - 1) / 2;
    z[k] = z[k] || { G: 0, meio: 0, comp: 0 };
    if (a[m] === 0) z[k].G++; else if (a[m] === t) z[k].comp++; else z[k].meio++; }
  return z;
}
const fmt = z => Object.keys(z).map(k => `k${k}:${z[k].G}/${z[k].meio}/${z[k].comp}`).join('  ');
// 1. caminho em K5, removendo na ordem lexicografica
{ const n = 5; const P = pares(n); const aus = [];
  console.log('CAMINHO n=5 (G/meio/complemento por tamanho k)');
  console.log(`  passo 0 ${'-'.padEnd(3)} ${fmt(zonas(n, aus))}`);
  P.forEach((e, i) => { aus.push(e); console.log(`  passo ${i + 1} ${L[e[0]] + L[e[1]]}  ${fmt(zonas(n, aus))}`); }); }
// 2. conferencia exaustiva: todo grupo (k>=3) que vira clique do complemento estava no meio, com C(k,2)-1 ausentes
for (const n of [5, 6]) { const P = pares(n); let testes = 0, falhas = 0, minFora3 = Infinity;
  for (let g = 0; g < (1 << P.length); g++) {
    const aus = P.filter((_, i) => g >> i & 1); const a = ausDentro(n, aus);
    let fora3 = 0; for (let m = 0; m < (1 << n); m++) if (popc(m) === 3 && (a[m] === 0 || a[m] === 3)) fora3++;
    minFora3 = Math.min(minFora3, fora3);
    P.forEach((e, i) => { if (g >> i & 1) return; const a2 = ausDentro(n, [...aus, e]);
      for (let m = 0; m < (1 << n); m++) { const k = popc(m); if (k < 3) continue; const t = k * (k - 1) / 2;
        if (a2[m] === t && a[m] !== t) { testes++; if (a[m] !== t - 1) falhas++; } } });
  }
  console.log(`CONFERENCIA n=${n}: grafos=${1 << P.length} novos_cliques_complemento=${testes} falhas=${falhas} | menor numero de trios FORA do meio=${minFora3}`);
}
