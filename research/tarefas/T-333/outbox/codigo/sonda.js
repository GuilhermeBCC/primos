// research-meta
// id: research.tarefas.t-333.outbox.codigo.sonda
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// T-333 (sub-wf1221-26): estimador de Knuth (sonda simples) do tamanho e do custo da arvore primeiro-vertice de C500.9, alvo 73.
// processaNo e copia verbatim de arvore-c500.js de T-332 (conferida por conferir-copia.js). Constantes pelo ambiente.
// Modos (node sonda.js MODO ...):
//   enumerar-aleatorio  N P SEMENTE_GRAFO A_RAIZ   enumera a arvore inteira de G(N,P) com a decisao real (gate c)
//   sondar-aleatorio    N P SEMENTE_GRAFO A_RAIZ SEMENTE NSONDAS  idem por sondas
//   enumerar-raiz       V    (V = vertice de C500.9, 1-based)  enumera a subarvore da raiz V com alvo 73
//   sondar-raiz         V SEMENTE NSONDAS
//   sondar              SEMENTE NSONDAS SAIDA.tsv   estimativa principal, raizes uniformes sobre os 500 vertices
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const T = require('./theta-escala.js');

const ITMAX = +(process.env.ITMAX || 1500), R = +(process.env.R || 40), K = +(process.env.K || 140);
const EXTRA = +(process.env.EXTRA || 0);
const EST0 = +(process.env.EST0 || 46.736), EST1 = +(process.env.EST1 || 0.07984);
const EST = m => EST0 + EST1 * m + EXTRA, MARGEM = +(process.env.MARGEM || 0.5);

function processaNo(A, n, S, a) { // S: array de vértices (0..n-1); a: maior clique permitido em S
  const m = S.length, t0 = Date.now();
  if (m <= a) return { st: 'livre', ms: 0 };
  const B = T.induzido(A, n, S);
  const d = T.dsatur(B, m); if (d <= a) return { st: 'dsatur', d, ms: Date.now() - t0 };
  if (EST(m) > a + 1 - MARGEM) return { st: 'grande', d, ms: Date.now() - t0 };
  const Rr = T.tetoTheta(B, m, { iter: ITMAX, r: R, K, limiar: a + 1, checaCada: 10 });
  return { st: Rr.certificadoLimiar ? 'theta' : 'falhou', d, lam: Rr.lamRitz, it: Rr.it, ms: Date.now() - t0 };
}

function gerarAleatorio(n, p, s) { const r0 = T.rng(s), B = new Uint8Array(n * n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r0() < p) B[i * n + j] = B[j * n + i] = 1; return B; }
function preparar(A, n) { // ordem de degenerescencia e funcoes da arvore (mesma logica de arvore-c500.js)
  const vivo = new Uint8Array(n).fill(1), d = new Int32Array(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i] += A[i * n + j];
  const ordem = []; for (let k = 0; k < n; k++) { let v = -1; for (let u = 0; u < n; u++) if (vivo[u] && (v < 0 || d[u] < d[v])) v = u; ordem.push(v); vivo[v] = 0; for (let u = 0; u < n; u++) if (vivo[u] && A[v * n + u]) d[u]--; }
  const pos = new Int32Array(n); ordem.forEach((v, i) => pos[v] = i);
  const filhos = (S, w) => S.filter(x => pos[x] > pos[w] && A[w * n + x]);
  const raiz = v => { const S = []; for (let u = 0; u < n; u++) if (A[v * n + u] && pos[u] > pos[v]) S.push(u); return S.sort((x, y) => pos[x] - pos[y]); };
  return { ordem, pos, filhos, raiz };
}
const INST = process.env.INST || path.join(__dirname, '..', '..', 'bundle', 'arquivos', 'fontes', 'fontes-t332', 'C500.9.clq');

// uma sonda: caminho aleatorio da raiz (sorteada entre `raizes`) ate um no que sai; devolve estimadores ponderados
function sonda(A, n, P, raizes, aRaiz, semente, idx) {
  const rg = T.rng((semente ^ Math.imul(idx + 1, 0x9E3779B1)) | 0); rg(); rg(); rg();
  let w = raizes.length, v = raizes[Math.floor(rg() * raizes.length)], S = P.raiz(v), a = aRaiz;
  const r = { idx, nos: 0, theta: 0, falhou: 0, grande: 0, dsatur: 0, livre: 0, custo: 0, prof: 0, ultimo: '' };
  for (;;) {
    const x = processaNo(A, n, S, a); r.nos += w; r.custo += w * x.ms; r[x.st] += w; r.prof++; r.ultimo = x.st;
    if (x.st !== 'grande' && x.st !== 'falhou') return r;
    if (a < 1) throw new Error('PROFUNDIDADE ESGOTADA');
    const wv = S[Math.floor(rg() * S.length)]; w *= S.length; S = P.filhos(S, wv); a--;
  }
}

if (!isMainThread) {
  const { A, n } = workerData; const P = preparar(A, n);
  parentPort.on('message', job => {
    if (job.tipo === 'no') { const x = processaNo(A, n, job.S, job.a); parentPort.postMessage({ ...job, ...x, S: undefined, m: job.S.length }); }
    else if (job.tipo === 'sondas') { const out = []; for (let i = job.de; i < job.ate; i++) out.push(sonda(A, n, P, job.raizes, job.aRaiz, job.semente, i)); parentPort.postMessage({ tipo: 'sondas', out }); }
  });
} else if (require.main === module) principal();
module.exports = { processaNo, sonda, preparar, gerarAleatorio, estat, bootstrap, relatorio, principal };

function estat(xs) { const N = xs.length; let s = 0; for (const x of xs) s += x; const m = s / N; let q = 0; for (const x of xs) q += (x - m) * (x - m); const dp = Math.sqrt(q / (N - 1)); return { N, media: m, dp, ep: dp / Math.sqrt(N), ic95: [m - 1.96 * dp / Math.sqrt(N), m + 1.96 * dp / Math.sqrt(N)] }; }
function bootstrap(xs, B, semente) { const rg = T.rng(semente), N = xs.length, ms = []; for (let b = 0; b < B; b++) { let s = 0; for (let i = 0; i < N; i++) s += xs[Math.floor(rg() * N)]; ms.push(s / N); } ms.sort((x, y) => x - y); return [ms[Math.floor(0.025 * B)], ms[Math.floor(0.975 * B)]]; }
function relatorio(rs, rot, nW) {
  const col = k => rs.map(r => r[k]); const out = {};
  for (const k of ['nos', 'theta', 'falhou', 'grande', 'dsatur', 'livre', 'custo']) { const e = estat(col(k)); out[k] = { ...e, boot95: bootstrap(col(k), 2000, 777) }; }
  const c = out.custo, h = x => x / nW / 3.6e6;
  console.log(`${rot} | sondas ${rs.length} | nos: media ${out.nos.media.toExponential(5)} IC95 normal [${out.nos.ic95[0].toExponential(3)}, ${out.nos.ic95[1].toExponential(3)}] boot [${out.nos.boot95[0].toExponential(3)}, ${out.nos.boot95[1].toExponential(3)}] meia largura relativa ${(1.96 * out.nos.ep / out.nos.media).toFixed(4)}`);
  for (const k of ['theta', 'falhou', 'grande', 'dsatur', 'livre']) console.log(`  ${k}: media ${out[k].media.toExponential(5)} ep ${out[k].ep.toExponential(3)}`);
  console.log(`  custo total em ms: media ${c.media.toExponential(5)} | relogio em ${nW} workers (h): ${h(c.media).toFixed(3)} IC95 normal [${h(c.ic95[0]).toFixed(3)}, ${h(c.ic95[1]).toFixed(3)}] boot [${h(c.boot95[0]).toFixed(3)}, ${h(c.boot95[1]).toFixed(3)}] meia largura relativa ${(1.96 * c.ep / c.media).toFixed(4)}`);
  const pesos = col('nos').slice().sort((x, y) => x - y); console.log(`  cauda de nos por sonda: min ${pesos[0]} mediana ${pesos[pesos.length >> 1]} p99 ${pesos[Math.floor(pesos.length * 0.99)]} max ${pesos[pesos.length - 1]} | max/media ${(pesos[pesos.length - 1] / out.nos.media).toFixed(1)} | fracao da soma na maior sonda ${(pesos[pesos.length - 1] / (out.nos.media * rs.length)).toFixed(4)}`);
  return out;
}

function principal() {
  const modo = process.argv[2]; const nW = +(process.env.WORKERS || 11);
  let A, n, aRaiz = 71, raizes;
  if (modo.endsWith('aleatorio')) { n = +process.argv[3]; A = gerarAleatorio(n, +process.argv[4], +process.argv[5]); aRaiz = +process.argv[6]; }
  else { ({ n, A } = T.lerDimacs(INST)); }
  const P = preparar(A, n);
  if (modo.endsWith('aleatorio') || modo === 'enumerar-raiz' || modo === 'sondar-raiz') {
    raizes = modo.endsWith('aleatorio') ? P.ordem.slice() : [+process.argv[3] - 1];
    if (modo.endsWith('aleatorio')) { let ar = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) ar += A[i * n + j]; console.log(`GRAFO n ${n} arestas ${ar} densidade ${(2 * ar / n / (n - 1)).toFixed(4)} aRaiz ${aRaiz} | CONFIG ITMAX ${ITMAX} R ${R} K ${K} EST0 ${EST0} EST1 ${EST1} MARGEM ${MARGEM}`); }
  }
  const ws = []; for (let i = 0; i < nW; i++) ws.push(new Worker(__filename, { workerData: { A, n } }));
  const fim = () => ws.forEach(w => w.terminate());
  const t0 = Date.now();
  if (modo.startsWith('enumerar')) {
    // enumeracao exata em largura com a mesma decisao
    const fila = raizes.map(v => ({ S: P.raiz(v), a: aRaiz })); const cont = { nos: 0, theta: 0, falhou: 0, grande: 0, dsatur: 0, livre: 0, custo: 0 };
    let ativos = 0, feitos = 0;
    const prox = wk => { if (fila.length) { const job = fila.shift(); ativos++; wk.postMessage({ tipo: 'no', S: job.S, a: job.a }); } else if (!ativos) { console.log(`ENUMERACAO EXATA ${modo}: nos ${cont.nos} theta ${cont.theta} falhou ${cont.falhou} grande ${cont.grande} dsatur ${cont.dsatur} livre ${cont.livre} custo_ms ${cont.custo} relogio_${nW}_workers_h ${(cont.custo / nW / 3.6e6).toFixed(6)} | parede ${(Date.now() - t0) / 1000} s`); fim(); } };
    // os workers nao devolvem S; guardamos o job por worker para expandir
    for (const wk of ws) { const orig = wk.postMessage.bind(wk); wk.postMessage = msg => { wk.last = msg; orig(msg); }; wk.on('message', r => { ativos--; cont.nos++; cont[r.st]++; cont.custo += r.ms; const job = wk.last;
        if (r.st === 'grande' || r.st === 'falhou') for (const w of job.S) fila.push({ S: P.filhos(job.S, w), a: job.a - 1 });
        if (++feitos % 20000 === 0) console.log(`  ${feitos} nos | fila ${fila.length} | ${((Date.now() - t0) / 1000).toFixed(0)} s`);
        prox(wk); }); }
    ws.forEach(prox);
  } else {
    const NS = +process.argv[modo === 'sondar' ? 4 : modo === 'sondar-raiz' ? 5 : 8], SEM = +process.argv[modo === 'sondar' ? 3 : modo === 'sondar-raiz' ? 4 : 7];
    const saida = modo === 'sondar' ? process.argv[5] : null; const todos = raizes || P.ordem.slice(); const BL = +(process.env.BLOCO || 50);
    const rs = []; let prox = 0; let ativos = 0; let ult = Date.now();
    if (saida && !fs.existsSync(saida)) fs.writeFileSync(saida, 'idx\tnos\ttheta\tfalhou\tgrande\tdsatur\tlivre\tcusto_ms\tprof\tultimo\n');
    const dar = wk => { if (prox < NS) { const de = prox, ate = Math.min(NS, prox + BL); prox = ate; ativos++; wk.postMessage({ tipo: 'sondas', de, ate, raizes: todos, aRaiz, semente: SEM }); } else if (!ativos) {
        rs.sort((x, y) => x.idx - y.idx); relatorio(rs, `${modo} semente ${SEM}`, nW); console.log(`parede ${((Date.now() - t0) / 1000).toFixed(1)} s`); fim(); } };
    for (const wk of ws) { wk.on('message', m => { ativos--; for (const r of m.out) { rs.push(r); if (saida) fs.appendFileSync(saida, `${r.idx}\t${r.nos}\t${r.theta}\t${r.falhou}\t${r.grande}\t${r.dsatur}\t${r.livre}\t${r.custo}\t${r.prof}\t${r.ultimo}\n`); }
        if (Date.now() - ult > 60000) { ult = Date.now(); console.log(`  ${rs.length}/${NS} sondas | ${((Date.now() - t0) / 1000).toFixed(0)} s`); } dar(wk); }); wk.on('error', e => { console.log('ERRO', e.message); process.exit(4); }); }
    ws.forEach(dar);
  }
}
