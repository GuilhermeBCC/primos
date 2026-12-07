// research-meta
// id: research.tarefas.T-320.outbox.codigo.conferencia-propria
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
//
// T-320, etapa (2). Conferencia estrutural escrita do zero pelo executor. Nao faz require de nenhum arquivo do lab, nao
// copia codigo de arvore-c1000-conferir.js (o executor nao abriu esse arquivo) e nao usa o driver arvore-c1000.js como
// fonte da ordem nem dos nos: tudo e recomputado de dados/C1000.9.clq. Le o TSV so como o objeto a conferir.
//
// O argumento que confere (relatorio arvore-c1000-2026-12-03.md, par. 2):
//   Se K e clique de 115 vertices, seu primeiro vertice v (numa ordem total fixa) deixa K-v, clique de 114, em
//   N+(v) = vizinhos de v depois de v. Entao ω(N+(v)) <= 113 para todo v exclui K. No (S, a) que nao sai, o primeiro
//   vertice w de um clique de a+1 em S deixa clique de a em S_w = {x em S depois de w, adjacente a w}: entao
//   ω(S_w) <= a-1 para todo w cobre o pai. Saidas validas de (S, a): |S| <= a; coloracao propria de G[S] com <= a cores;
//   λ_max(M) < a+1 (theta, conferido por reexecucao fora deste arquivo).
// Uso:  LAB=<pasta do lab> node conferencia-propria.js
'use strict';
function main() {
const fs = require('fs'), path = require('path');
const LAB = process.env.LAB || path.join(__dirname, '..', '..', '..', '..', 'labs', 'clique-maximo-espacos');
const ALVO = 115, A0 = ALVO - 2;

// ---------- grafo ----------
function lerGrafo(arq) {
  const linhas = fs.readFileSync(arq, 'latin1').split(/\r?\n/); let n = 0, mDecl = 0; const arestas = new Set(); let lacos = 0, ep = 0;
  for (const l of linhas) {
    if (l.startsWith('p ')) { const t = l.trim().split(/\s+/); n = +t[2]; mDecl = +t[3]; }
    else if (l.startsWith('e ')) { const t = l.trim().split(/\s+/); let a = +t[1] - 1, b = +t[2] - 1; ep++; if (a === b) { lacos++; continue; } if (a > b) { const x = a; a = b; b = x; } arestas.add(a * n + b); }
  }
  const adj = new Uint8Array(n * n);
  for (const e of arestas) { const a = Math.floor(e / n), b = e % n; adj[a * n + b] = adj[b * n + a] = 1; }
  return { n, mDecl, linhasE: ep, arestasUnicas: arestas.size, lacos, adj };
}
function ordemDegenerescencia(n, adj) { // retira sempre o de menor grau no que resta; empate: menor indice
  const grau = new Int32Array(n), vivo = new Uint8Array(n).fill(1), ordem = []; let degen = 0;
  for (let i = 0; i < n; i++) { let g = 0; for (let j = 0; j < n; j++) g += adj[i * n + j]; grau[i] = g; }
  for (let k = 0; k < n; k++) {
    let melhor = -1; for (let u = 0; u < n; u++) if (vivo[u] && (melhor < 0 || grau[u] < grau[melhor])) melhor = u;
    degen = Math.max(degen, grau[melhor]); ordem.push(melhor); vivo[melhor] = 0;
    for (let u = 0; u < n; u++) if (vivo[u] && adj[melhor * n + u]) grau[u]--;
  }
  return { ordem, degen };
}

// ---------- coloracao propria (teto de ω): guloso por grau, DSATUR, DSATUR com desempate sorteado ----------
function mulberry(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function induz(adj, n, S) { const m = S.length, B = new Uint8Array(m * m); for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) if (adj[S[i] * n + S[j]]) B[i * m + j] = B[j * m + i] = 1; return B; }
function coloracaoValida(B, m, cor) { for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) if (B[i * m + j] && cor[i] === cor[j]) return false; return true; }
function nCores(cor) { let k = 0; for (const c of cor) if (c + 1 > k) k = c + 1; return k; }
function gulosoPorGrau(B, m) {
  const g = new Int32Array(m); for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) g[i] += B[i * m + j];
  const ord = [...g.keys()].sort((x, y) => g[y] - g[x] || x - y); const cor = new Int32Array(m).fill(-1); const usado = new Uint8Array(m + 2);
  for (const v of ord) { usado.fill(0); for (let u = 0; u < m; u++) if (B[v * m + u] && cor[u] >= 0) usado[cor[u]] = 1; let c = 0; while (usado[c]) c++; cor[v] = c; }
  return cor;
}
function dsatur(B, m, rand, limite) { // com rand: desempate sorteado; com limite: aborta se passar de limite cores
  const g = new Int32Array(m); for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) g[i] += B[i * m + j];
  const cor = new Int32Array(m).fill(-1), sat = new Int32Array(m), tem = new Uint8Array(m * (m + 1)); let nc = 0;
  for (let k = 0; k < m; k++) {
    let v = -1, ties = 0;
    for (let u = 0; u < m; u++) if (cor[u] < 0) {
      if (v < 0 || sat[u] > sat[v] || (sat[u] === sat[v] && g[u] > g[v])) { v = u; ties = 1; }
      else if (rand && sat[u] === sat[v] && g[u] === g[v]) { ties++; if (rand() * ties < 1) v = u; }
    }
    let c = 0; while (tem[v * (m + 1) + c]) c++; cor[v] = c; if (c + 1 > nc) nc = c + 1; if (limite && nc > limite) return null;
    for (let u = 0; u < m; u++) if (B[v * m + u] && !tem[u * (m + 1) + c]) { tem[u * (m + 1) + c] = 1; sat[u]++; }
  }
  return cor;
}
function colorirAte(adj, n, S, a, rng) { // devolve {metodo, cores} se achar coloracao valida com <= a cores
  const m = S.length, B = induz(adj, n, S);
  let cor = gulosoPorGrau(B, m); if (nCores(cor) <= a && coloracaoValida(B, m, cor)) return { metodo: 'guloso-grau', cores: nCores(cor) };
  cor = dsatur(B, m, null, a); if (cor && nCores(cor) <= a && coloracaoValida(B, m, cor)) return { metodo: 'dsatur', cores: nCores(cor) };
  for (let t = 0; t < 200; t++) { cor = dsatur(B, m, rng, a); if (cor && nCores(cor) <= a && coloracaoValida(B, m, cor)) return { metodo: 'dsatur-sorteado', cores: nCores(cor) }; }
  return null;
}

// ---------- travessia dos nos exigidos pelo argumento ----------
// saida(chave, S, a) -> { tipo: 'sai' | 'ramifica' | 'erro', ... }. A travessia nao sabe nada de theta ou TSV.
function percorre(n, adj, ordem, saida, A_raiz) {
  const pos = new Int32Array(n); ordem.forEach((v, i) => pos[v] = i);
  const pilha = []; for (const v of ordem) { const S = []; for (let u = 0; u < n; u++) if (adj[v * n + u] && pos[u] > pos[v]) S.push(u); S.sort((x, y) => pos[x] - pos[y]); pilha.push({ chave: `${v + 1}`, S, a: A_raiz, prof: 0 }); }
  const nos = []; const falhas = [];
  while (pilha.length) {
    const no = pilha.pop(); const r = saida(no.chave, no.S, no.a);
    nos.push({ chave: no.chave, m: no.S.length, a: no.a, prof: no.prof, r });
    if (r.tipo === 'erro') { falhas.push({ chave: no.chave, motivo: r.motivo }); continue; }
    if (r.tipo === 'ramifica') {
      if (no.a - 1 < 0) { falhas.push({ chave: no.chave, motivo: 'ramifica com a-1 < 0' }); continue; }
      for (let i = 0; i < no.S.length; i++) { const w = no.S[i], F = []; for (let j = i + 1; j < no.S.length; j++) if (adj[w * n + no.S[j]]) F.push(no.S[j]); pilha.push({ chave: `${no.chave}/${w + 1}`, S: F, a: no.a - 1, prof: no.prof + 1 }); }
    }
  }
  return { nos, falhas };
}

// ---------- TSV ----------
function lerTsv(arq) {
  const linhas = fs.readFileSync(arq, 'utf8').split(/\r?\n/).filter(l => l.length); const mapa = new Map(); const repetidas = []; const malformadas = [];
  for (const l of linhas.slice(1)) { const c = l.split('\t'); if (c.length < 8) { malformadas.push(l); continue; } if (mapa.has(c[0])) repetidas.push(c[0]); mapa.set(c[0], { m: +c[1], a: +c[2], st: c[3], d: c[4] === '' ? null : +c[4], lam: c[5] === '' ? null : +c[5], it: c[6] === '' ? null : +c[6], ms: +c[7] }); }
  return { cabecalho: linhas[0], mapa, repetidas, malformadas, linhas: linhas.length - 1 };
}
function conferir(g, ordem, tsv, rotulo, opcoes = {}) {
  const { n, adj } = g; const rng = mulberry(7); const usados = new Set(); const porMetodo = {}; const naoReproduzidos = [];
  const saida = (chave, S, a) => {
    const r = tsv.mapa.get(chave); if (!r) return { tipo: 'erro', motivo: 'no exigido sem linha no TSV' };
    usados.add(chave);
    if (r.m !== S.length) return { tipo: 'erro', motivo: `|S| difere: TSV ${r.m}, recomputado ${S.length}` };
    if (r.a !== a) return { tipo: 'erro', motivo: `a difere: TSV ${r.a}, exigido ${a}` };
    if (r.st === 'livre') return S.length <= a ? { tipo: 'sai', st: r.st } : { tipo: 'erro', motivo: `livre com |S| ${S.length} > a ${a}` };
    if (r.st === 'dsatur') {
      if (!(r.d <= a)) return { tipo: 'erro', motivo: `dsatur declarado ${r.d} > a ${a}` };
      if (opcoes.pulaCor) return { tipo: 'sai', st: r.st };
      const c = colorirAte(adj, n, S, a, rng);
      if (!c) { naoReproduzidos.push(chave); return { tipo: 'erro', motivo: 'nenhuma coloracao propria com <= a cores achada (guloso, dsatur, 200 sorteados)' }; }
      porMetodo[c.metodo] = (porMetodo[c.metodo] || 0) + 1; return { tipo: 'sai', st: r.st };
    }
    if (r.st === 'theta') {
      if (r.lam === null || !Number.isFinite(r.lam)) return { tipo: 'erro', motivo: 'theta sem lambda' };
      if (!(r.lam < a + 1)) return { tipo: 'erro', motivo: `theta com lambda ${r.lam} >= a+1 = ${a + 1}` };
      if (!(r.it >= 1)) return { tipo: 'erro', motivo: 'theta sem iteracoes' };
      return { tipo: 'sai', st: r.st, folga: (a + 1) - r.lam };
    }
    if (r.st === 'grande' || r.st === 'falhou') return { tipo: 'ramifica', st: r.st };
    return { tipo: 'erro', motivo: `status desconhecido ${r.st}` };
  };
  const t0 = Date.now(); const { nos, falhas } = percorre(n, adj, ordem, saida, A0);
  const foraDaArvore = [...tsv.mapa.keys()].filter(k => !usados.has(k));
  const ruins = { semLinha: falhas.filter(f => /sem linha/.test(f.motivo)).length, outros: falhas.filter(f => !/sem linha/.test(f.motivo)).length };
  const cont = {}; let minFolga = null; const porProf = {};
  for (const x of nos) { if (x.r.tipo === 'erro') continue; const k = x.r.st; cont[k] = (cont[k] || 0) + 1; porProf[x.prof] = (porProf[x.prof] || 0) + 1; if (x.r.folga !== undefined && (minFolga === null || x.r.folga < minFolga.folga)) minFolga = { folga: x.r.folga, chave: x.chave, m: x.m, a: x.a }; }
  const ok = falhas.length === 0 && foraDaArvore.length === 0 && tsv.repetidas.length === 0 && tsv.malformadas.length === 0;
  return { rotulo, ok, nosExigidos: nos.length, linhasTsv: tsv.linhas, repetidas: tsv.repetidas.length, malformadas: tsv.malformadas.length, foraDaArvore: foraDaArvore.length, falhas: falhas.length, falhasSemLinha: ruins.semLinha, falhasOutras: ruins.outros, exemploFalha: falhas.slice(0, 3), cont, porProf, minFolga, porMetodo, naoReproduzidos: naoReproduzidos.length, ms: Date.now() - t0 };
}

// ---------- controle do argumento de cobertura em grafos pequenos (oraculo exato) ----------
function omegaExato(B, m) { let melhor = 0; const rec = (t, P) => { if (!P.length) { if (t > melhor) melhor = t; return; } if (t + P.length <= melhor) return; for (let i = 0; i < P.length; i++) { if (t + P.length - i <= melhor) return; const v = P[i]; rec(t + 1, P.slice(i + 1).filter(u => B[v * m + u])); } }; rec(0, [...Array(m).keys()]); return melhor; }
function controleCobertura() {
  const rng = mulberry(20261208); const linhas = []; let bons = 0, total = 0;
  for (const [n, p] of [[28, 0.7], [32, 0.8], [36, 0.85], [40, 0.9], [30, 0.6], [34, 0.75]]) for (let rep = 0; rep < 5; rep++) {
    const adj = new Uint8Array(n * n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rng() < p) adj[i * n + j] = adj[j * n + i] = 1;
    const w = omegaExato(adj, n); const { ordem } = ordemDegenerescencia(n, adj);
    const arvoreCobre = alvo => { // oraculo: o no sai se omega(G[S]) <= a (exato); a raiz usa a = alvo-2, como o relatorio
      const saida = (chave, S, a) => { if (S.length <= a) return { tipo: 'sai' }; const B = induz(adj, n, S); return omegaExato(B, S.length) <= a ? { tipo: 'sai' } : { tipo: 'ramifica' }; };
      // ramificar com a=0 e S nao vazia nao tem filho valido: percorre() acusa erro quando a-1 < 0
      return percorre(n, adj, ordem, saida, alvo - 2).falhas.length === 0;
    };
    const cobreAcima = arvoreCobre(w + 1), cobreNoAlvo = arvoreCobre(w);
    // esperado: com alvo = ω+1 (nao ha clique de alvo vertices) a arvore cobre; com alvo = ω (ha clique) ela NAO pode cobrir
    total++; if (cobreAcima && !cobreNoAlvo) bons++; else linhas.push(`  CONTROLE FALHOU n ${n} p ${p} ω ${w}: cobre(ω+1) ${cobreAcima}, cobre(ω) ${cobreNoAlvo}`);
  }
  return { total, bons, linhas };
}

// ---------- principal ----------
const g = lerGrafo(path.join(LAB, 'dados', 'C1000.9.clq'));
console.log(`GRAFO n ${g.n} | m declarado ${g.mDecl} | linhas e ${g.linhasE} | arestas unicas ${g.arestasUnicas} | lacos ${g.lacos}`);
let assim = 0; for (let i = 0; i < g.n; i++) for (let j = 0; j < g.n; j++) if (g.adj[i * g.n + j] !== g.adj[j * g.n + i]) assim++;
console.log(`GRAFO assimetrias da matriz ${assim} | diagonal nao nula ${[...Array(g.n).keys()].filter(i => g.adj[i * g.n + i]).length}`);
const { ordem, degen } = ordemDegenerescencia(g.n, g.adj);
console.log(`ORDEM degenerescencia ${degen} | permutacao valida ${new Set(ordem).size === g.n}`);
const tsv = lerTsv(path.join(LAB, 'experimentos', 'arvore-c1000', 'rodada-alvo115.tsv'));
console.log(`TSV cabecalho "${tsv.cabecalho}" | linhas de dados ${tsv.linhas} | chaves repetidas ${tsv.repetidas.length} | malformadas ${tsv.malformadas.length}`);
const R = conferir(g, ordem, tsv, 'real');
console.log(`ARVORE nos exigidos ${R.nosExigidos} | linhas do TSV ${R.linhasTsv} | sem linha ${R.falhasSemLinha} | outras falhas ${R.falhasOutras} | linhas do TSV fora da arvore ${R.foraDaArvore}`);
console.log(`ARVORE saidas ${JSON.stringify(R.cont)} | por profundidade ${JSON.stringify(R.porProf)}`);
console.log(`ARVORE dsatur: coloracao propria validada aresta por aresta em ${Object.values(R.porMetodo).reduce((x, y) => x + y, 0)} nos, por metodo ${JSON.stringify(R.porMetodo)} | nao reproduzidos ${R.naoReproduzidos}`);
if (R.minFolga) console.log(`ARVORE menor folga do theta (a+1-lambda do TSV, 4 casas) ${R.minFolga.folga.toFixed(4)} no ${R.minFolga.chave} | |S| ${R.minFolga.m} a ${R.minFolga.a}`);
if (R.exemploFalha.length) console.log(`ARVORE exemplos de falha ${JSON.stringify(R.exemploFalha)}`);
console.log(`${R.ok ? 'CONFERIDO' : 'REPROVADO'}: ${R.ok ? 'todo no exigido pelo argumento tem saida coerente no TSV' : 'ha no sem saida coerente'} (${R.ms} ms)`);

// controles negativos: mutacoes do TSV em memoria, a conferencia tem de reprovar cada uma
const chaves = [...tsv.mapa.keys()]; const clone = () => ({ ...tsv, mapa: new Map([...tsv.mapa].map(([k, v]) => [k, { ...v }])), repetidas: [], malformadas: [], linhas: tsv.mapa.size });
const achaTipo = (st, f = () => true) => chaves.find(k => tsv.mapa.get(k).st === st && f(tsv.mapa.get(k)));
const mut = [];
{ const t = clone(); t.mapa.delete(achaTipo('theta')); mut.push(['M1 apaga uma linha theta exigida', t]); }
{ const t = clone(); const k = achaTipo('theta'); t.mapa.get(k).lam = t.mapa.get(k).a + 1.5; mut.push(['M2 lambda de um theta passa de a+1', t]); }
{ const t = clone(); const k = achaTipo('theta'); t.mapa.get(k).m += 1; mut.push(['M3 |S| de um no alterado em 1', t]); }
{ const t = clone(); const k = achaTipo('theta'); t.mapa.get(k).st = 'livre'; mut.push(['M4 theta trocado por livre com |S| > a', t]); }
{ const t = clone(); t.mapa.set('1/1', { m: 0, a: 112, st: 'livre', d: null, lam: null, it: null, ms: 0 }); mut.push(['M5 linha extra fora da arvore', t]); }
{ const t = clone(); const k = achaTipo('grande'); t.mapa.get(k).st = 'theta'; t.mapa.get(k).lam = 100; t.mapa.get(k).it = 5; mut.push(['M6 no ramificado vira saida (filhos viram nao exigidos)', t]); }
{ const t = clone(); const k = achaTipo('dsatur', r => r.m > 150); t.mapa.get(k).d = t.mapa.get(k).a + 3; mut.push(['M7 dsatur declarado acima de a', t]); }
let mutOk = 0;
for (const [nome, t] of mut) { const r = conferir(g, ordem, t, nome, { pulaCor: true }); const reprovou = !r.ok; if (reprovou) mutOk++; console.log(`CONTROLE-NEGATIVO ${nome}: ${reprovou ? 'REPROVADO (detectado)' : 'NAO DETECTADO'} | sem linha ${r.falhasSemLinha} outras ${r.falhasOutras} fora ${r.foraDaArvore}`); }
console.log(`CONTROLE-NEGATIVO detectados ${mutOk} de ${mut.length}`);
// controle positivo de colorir: um grafo cujo chi e conhecido
{ const n = 6, B = new Uint8Array(n * n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && (i % 2 !== j % 2)) B[i * n + j] = 1; const c = dsatur(B, n, null, 0); console.log(`CONTROLE colorir K_{3,3}: ${nCores(c)} cores, valida ${coloracaoValida(B, n, c)} (esperado 2, true)`); }
const cc = controleCobertura();
console.log(`CONTROLE cobertura (oraculo exato, ${cc.total} grafos pequenos): arvore cobre com alvo ω+1 e NAO cobre com alvo ω em ${cc.bons} de ${cc.total}`);
for (const l of cc.linhas) console.log(l);
process.exitCode = R.ok && mutOk === mut.length && cc.bons === cc.total ? 0 : 1;
}
module.exports = { main };
if (require.main === module) main();
