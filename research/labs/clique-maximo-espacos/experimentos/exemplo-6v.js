// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.exemplo-6v
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Pedido do Guilherme (2026-11-04): reunir o que o lab aprendeu sobre 4-cliques e mostrar tudo num exemplo de
// 6 vértices. Cada bloco refaz, em escala pequena, uma ideia de quatro-cliques-2026-11-03.md,
// peneira-indice-2026-11-03.md, pecas-operacoes-2026-11-03.md e razoes-2026-11-04.md. Nada aqui é novo; é
// conferência por conta direta.
// Uso: node exemplo-6v.js [N] [AUSENTES]   (padrão: 6 "1-2,3-4"; vértices numerados a partir de 1)
'use strict';
const n = +(process.argv[2] || 6), AUS = (process.argv[3] || '1-2,3-4').split(',').map(s => s.split('-').map(Number));
const lig = (a, b) => a !== b && !AUS.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const V = Array.from({ length: n }, (_, i) => i + 1);
const comb = (arr, k) => k === 0 ? [[]] : arr.flatMap((x, i) => comb(arr.slice(i + 1), k - 1).map(r => [x, ...r]));
const C = (a, b) => { if (b < 0 || b > a) return 0; let x = 1; for (let i = 0; i < b; i++) x = x * (a - i) / (i + 1); return Math.round(x); };
const ehClique = s => s.every((a, i) => s.slice(i + 1).every(b => lig(a, b)));
const nome = s => s.join('');
const contem = (s, t) => t.every(x => s.includes(x));
const cliques = k => comb(V, k).filter(ehClique);
let omega = 0; for (let k = 1; k <= n; k++) if (cliques(k).length) omega = k;
const L = comb(V, 4), idx = new Map(L.map((s, i) => [nome(s), i]));
const vivo = L.map(ehClique), Q = L.filter((s, i) => vivo[i]);

console.log(`== 0. O GRAFO: ${n} vértices, faltam ${AUS.map(p => p.join('-')).join(', ')} | arestas ${comb(V, 2).filter(ehClique).length} | ω = ${omega} (força bruta)`);

console.log(`\n== 1. A FITA L4: um bit por 4-conjunto, na ordem do índice (${L.length} bits)`);
console.log('   índice: ' + L.map((s, i) => `${i}:${nome(s)}`).join(' '));
let fita = L.map(() => 1);
for (const [u, v] of AUS) {
  const ap = L.map((s, i) => [s, i]).filter(([s]) => contem(s, [u, v]));
  const novos = ap.filter(([, i]) => fita[i]).map(([s, i]) => `${i}:${nome(s)}`), rep = ap.filter(([, i]) => !fita[i]).map(([s, i]) => `${i}:${nome(s)}`);
  ap.forEach(([, i]) => { fita[i] = 0; });
  console.log(`   falta ${u}-${v}: apaga os ${ap.length} = C(${n - 2},2) conjuntos com ${u} e ${v} | novos: ${novos.join(' ')}${rep.length ? ` | já estavam apagados: ${rep.join(' ')}` : ''}`);
}
console.log(`   fita final: ${fita.join('')} | vivos: ${Q.map(nome).join(' ')} (${Q.length})`);

console.log('\n== 2. APAGAR SEM REPETIR (regra EXATA, todas as camadas): a linha de binômios de cada aresta ausente');
AUS.forEach(([u, v], k) => {
  const ant = AUS.slice(0, k), W = V.filter(w => w !== u && w !== v && !ant.some(([x, y]) => [[x, y], [y, x]].some(([p, q]) => (p === u || p === v) && q === w)));
  const linha = []; for (let t = 0; t <= W.length; t++) linha.push(comb(W, t).filter(T => !ant.some(([x, y]) => T.includes(x) && T.includes(y))).length);
  console.log(`   falta ${u}-${v}: livres W = {${W.join(',')}} | apaga por tamanho do resto: ${linha.join(' ')} = ${linha.reduce((a, b) => a + b, 0)} conjuntos`);
});

console.log('\n== 3. TRECHOS: 4-conjuntos com os mesmos 3 primeiros ficam seguidos; o trecho de um triângulo abc = vizinhos comuns acima de c');
for (const t of comb(V, 3)) {
  const tre = L.map((s, i) => [s, i]).filter(([s]) => s[0] === t[0] && s[1] === t[1] && s[2] === t[2]); if (!tre.length) continue;
  const viz = V.filter(x => x > t[2] && t.every(y => lig(x, y)));
  console.log(`   ${nome(t)}: bits ${tre[0][1]}..${tre[tre.length - 1][1]} = ${tre.map(([, i]) => fita[i]).join('')}${ehClique(t) ? ` | vizinhos comuns acima de ${t[2]}: {${viz.join(',')}}` : ' | não é triângulo'}`);
}

console.log('\n== 4. CONTAGENS (D2): num k-clique, vértice em C(k-1,3), aresta em C(k-2,2), triângulo em k-3 dos seus 4-cliques');
const cnt = s => Q.filter(q => contem(q, s)).length;
const tetoDe = (objs, f) => { let t = 3; for (let k = 4; k <= n; k++) if (objs.filter(o => cnt(o) >= f(k)).flat().filter((x, i, a) => a.indexOf(x) === i).length >= k) t = k; return t; };
console.log('   por vértice: ' + V.map(v => `${v}:${cnt([v])}`).join(' '));
console.log('   por aresta:  ' + cliques(2).map(e => `${nome(e)}:${cnt(e)}`).join(' '));
console.log('   por triângulo: ' + cliques(3).map(t => `${nome(t)}:${cnt(t)}`).join(' '));
console.log(`   tetos de uma conta só: V=${tetoDe(V.map(v => [v]), k => C(k - 1, 3))} E=${tetoDe(cliques(2), k => C(k - 2, 2))} T=${tetoDe(cliques(3), k => k - 3)}`);

console.log('\n== 5. NÚCLEO (D3): para k, tira o 4-clique que tem vértice, aresta ou triângulo com contagem abaixo do exigido');
for (let k = Math.min(n, 8); k > 4; k--) {
  let viv = Q.slice(), rodada = 0, log = [];
  for (;;) {
    const c = s => viv.filter(q => contem(q, s)).length;
    const cai = viv.filter(q => comb(q, 1).some(s => c(s) < C(k - 1, 3)) || comb(q, 2).some(s => c(s) < C(k - 2, 2)) || comb(q, 3).some(s => c(s) < k - 3));
    if (!cai.length) break; rodada++; log.push(`rodada ${rodada} tira ${cai.map(nome).join(' ')}`); viv = viv.filter(q => !cai.includes(q));
  }
  const sob = new Set(viv.flat()).size;
  console.log(`   k=${k}: exige vértice>=${C(k - 1, 3)} aresta>=${C(k - 2, 2)} triângulo>=${k - 3} | ${log.join('; ') || 'ninguém cai'} | sobram ${sob} vértices -> ${sob >= k ? `k=${k} sobrevive: teto = ${k}` : `ω < ${k}`}`);
  if (sob >= k) break;
}

console.log('\n== 6. G4: cada 4-clique vira um vértice; ligação por triângulo (dividem 3) ou por aresta (dividem 2)');
for (let i = 0; i < Q.length; i++) for (let j = i + 1; j < Q.length; j++) {
  const com = Q[i].filter(x => Q[j].includes(x));
  if (com.length >= 2) console.log(`   ${nome(Q[i])} — ${nome(Q[j])}: dividem {${com.join(',')}} -> ligação por ${com.length === 3 ? 'triângulo' : 'aresta'}`);
}

console.log('\n== 7. RAIO-X de cada linha: s3 = ligações por triângulo; ext = vértices que estendem a linha a 5-clique');
for (const q of Q) {
  const s3 = Q.filter(r => r !== q && r.filter(x => q.includes(x)).length === 3).length, ext = V.filter(x => !q.includes(x) && q.every(y => lig(x, y)));
  console.log(`   ${nome(q)}: s3=${s3} ext=${ext.length}${ext.length ? ` {${ext.join(',')}}` : ''} | num clique máximo: ${cliques(omega).some(m => contem(m, q)) ? 'sim' : 'não'}`);
}

console.log('\n== 8. SUBIDA 4 -> 5: ligar (par que divide um triângulo) e conferir (os outros 3 subconjuntos vivos)');
const vistos = new Set();
for (let i = 0; i < Q.length; i++) for (let j = i + 1; j < Q.length; j++) {
  const u = [...new Set([...Q[i], ...Q[j]])].sort((a, b) => a - b); if (u.length !== 5 || vistos.has(nome(u))) continue; vistos.add(nome(u));
  const falta = comb(u, 4).filter(s => !fita[idx.get(nome(s))]);
  console.log(`   ${nome(Q[i])} + ${nome(Q[j])} -> candidato ${nome(u)} | ${falta.length ? `falha: falta ${falta.map(nome).join(' ')} (bit ${falta.map(s => idx.get(nome(s))).join(',')})` : 'passa: é 5-clique'}`);
}
if (!vistos.size) console.log('   nenhum par ligado: não há candidato a 5-clique');

console.log('\n== 9. ÍNDICES: 5-cliques que começam em abcd = E (AND) dos trechos abc, abd, acd, bcd, olhando acima de d');
for (const q of Q) {
  const [a, b, c, d] = q, tr = t => V.filter(x => x > d && fita[idx.get(nome([...t, x].sort((p, r) => p - r)))] === 1);
  const E = V.filter(x => x > d && [[a, b, c], [a, b, d], [a, c, d], [b, c, d]].every(t => tr(t).includes(x)));
  console.log(`   ${nome(q)}: acima de ${d}: abc{${tr([a, b, c])}} abd{${tr([a, b, d])}} acd{${tr([a, c, d])}} bcd{${tr([b, c, d])}} -> E = {${E.join(',')}}`);
}

console.log('\n== 10. PARES PARALELOS: o 4-clique é o menor clique com arestas que não se tocam; cada par paralelo + 4 cruzadas define o 4-clique');
for (const q of Q) { const [a, b, c, d] = q; console.log(`   ${nome(q)}: (${a}${b},${c}${d}) (${a}${c},${b}${d}) (${a}${d},${b}${c})`); }

console.log('\n== 11. RAZÕES: c_j = número de j-cliques; r_j = j + (j+1)·c_{j+1}/c_j; ω = primeiro j com r_j = j');
const c = [1]; for (let j = 1; j <= n + 1; j++) c.push(j <= n ? cliques(j).length : 0);
console.log('   c_j: ' + c.slice(1, omega + 2).map((x, j) => `c${j + 1}=${x}`).join(' '));
console.log('   r_j: ' + c.slice(2, omega + 1).map((x, j) => `r${j + 2}=${(j + 2 + (j + 3) * c[j + 3] / x).toFixed(2)}`).join(' '));

console.log('\n== 12. PEÇAS: P_uv = {u,v} + vizinhos comuns; cl = maior peça que é clique (um piso)');
let cl = 0; const pecas = [];
for (const [u, v] of cliques(2)) { const P = [u, v, ...V.filter(x => x !== u && x !== v && lig(x, u) && lig(x, v))].sort((a, b) => a - b); const ok = ehClique(P); if (ok) cl = Math.max(cl, P.length); pecas.push(`${u}${v}:{${P.join('')}}${ok ? '*' : ''}`); }
console.log('   ' + pecas.join(' ') + '   (* = é clique)');
console.log(`   cl = ${cl} | ω = ${omega}`);
