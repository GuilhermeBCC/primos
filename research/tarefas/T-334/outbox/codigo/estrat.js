// research-meta
// id: research.tarefas.t-334.outbox.codigo.estrat
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// T-334 (sub-wf1221-28): estimador ESTRATIFICADO (Chen) do tamanho e do custo da arvore primeiro-vertice, por nivel a e faixa de |S|.
// processaNo e copia verbatim de arvore-c500.js de T-332 (conferida por conferir-copia.js). Constantes pelo ambiente.
// Modos (node estrat.js MODO ...):
//   enumerar-aleatorio  N P SEMENTE_GRAFO A_RAIZ                      arvore inteira de G(N,P) com a decisao real
//   replicas-aleatorio  N P SEMENTE_GRAFO A_RAIZ SEMENTE IDX0 NREP [SAIDA.tsv]   replicas do estimador
//   replicas            SEMENTE IDX0 NREP [SAIDA.tsv]                  idem em C500.9 (alvo 73, aRaiz 71, 500 raizes)
// Replica: nivel a = aRaiz, aRaiz-1, ... ; a fronteira do nivel e uma lista de nos (S, peso). Nos com |S| <= a sao 'livre'
// (decisao de processaNo, custo 0) e contados EXATAMENTE com o peso. Os demais caem em estratos (|S|-a-1) div WBIN; em cada estrato
// sorteia-se UM representante com probabilidade proporcional ao peso; processaNo decide o representante; o estrato inteiro conta
// (soma dos pesos) para o tipo/estado do representante e (soma dos pesos)*ms para o custo; se o representante nao sai
// (grande ou falhou), seus |S| filhos entram na fronteira seguinte, cada um com peso igual a soma dos pesos do estrato.
'use strict';
const fs = require('fs'), path = require('path');
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const T = require('./theta-escala.js');

const ITMAX = +(process.env.ITMAX || 1500), R = +(process.env.R || 40), K = +(process.env.K || 140);
const EXTRA = +(process.env.EXTRA || 0);
const EST0 = +(process.env.EST0 || 46.736), EST1 = +(process.env.EST1 || 0.07984);
const EST = m => EST0 + EST1 * m + EXTRA, MARGEM = +(process.env.MARGEM || 0.5);
const WBIN = +(process.env.WBIN || 4);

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

function replica(A, n, P, raizes, aRaiz, semente, idx) {
  const rg = T.rng((semente ^ Math.imul(idx + 1, 0x9E3779B1)) | 0); rg(); rg(); rg();
  let frente = raizes.map(v => ({ S: P.raiz(v), w: 1 })), a = aRaiz;
  const r = { idx, nos: 0, theta: 0, falhou: 0, grande: 0, dsatur: 0, livre: 0, custo: 0, chamadas: 0, niveis: 0, custo_real_ms: 0 };
  while (frente.length) {
    const estratos = new Map();
    for (const f of frente) { const m = f.S.length; if (m <= a) { r.nos += f.w; r.livre += f.w; continue; } const k = Math.floor((m - a - 1) / WBIN); if (!estratos.has(k)) estratos.set(k, []); estratos.get(k).push(f); }
    const prox = [];
    for (const L of estratos.values()) {
      let tot = 0; for (const f of L) tot += f.w; let u = rg() * tot, esc = L[L.length - 1]; for (const f of L) { u -= f.w; if (u < 0) { esc = f; break; } }
      const x = processaNo(A, n, esc.S, a); r.chamadas++; r.custo_real_ms += x.ms; r.nos += tot; r[x.st] += tot; r.custo += tot * x.ms;
      if (x.st === 'grande' || x.st === 'falhou') for (const w of esc.S) prox.push({ S: P.filhos(esc.S, w), w: tot });
    }
    frente = prox; a--; r.niveis++;
  }
  return r;
}

if (!isMainThread) {
  const { A, n, aRaiz } = workerData; const P = preparar(A, n);
  parentPort.on('message', job => {
    if (job.tipo === 'no') { const x = processaNo(A, n, job.S, job.a); parentPort.postMessage({ ...job, ...x, S: undefined, m: job.S.length }); }
    else if (job.tipo === 'replica') { parentPort.postMessage({ tipo: 'replica', r: replica(A, n, P, job.raizes, aRaiz, job.semente, job.idx) }); }
  });
} else if (require.main === module) principal();
module.exports = { processaNo, replica, preparar, gerarAleatorio, estat, bootstrap, relatorio, principal };

function estat(xs) { const N = xs.length; let s = 0; for (const x of xs) s += x; const m = s / N; let q = 0; for (const x of xs) q += (x - m) * (x - m); const dp = Math.sqrt(q / (N - 1)); return { N, media: m, dp, ep: dp / Math.sqrt(N), ic95: [m - 1.96 * dp / Math.sqrt(N), m + 1.96 * dp / Math.sqrt(N)] }; }
function bootstrap(xs, B, semente) { const rg = T.rng(semente), N = xs.length, ms = []; for (let b = 0; b < B; b++) { let s = 0; for (let i = 0; i < N; i++) s += xs[Math.floor(rg() * N)]; ms.push(s / N); } ms.sort((x, y) => x - y); return [ms[Math.floor(0.025 * B)], ms[Math.floor(0.975 * B)]]; }
function relatorio(rs, rot, nW, exato) {
  const col = k => rs.map(r => r[k]); const out = {};
  for (const k of ['nos', 'theta', 'falhou', 'grande', 'dsatur', 'livre', 'custo', 'chamadas', 'custo_real_ms']) { const e = estat(col(k)); out[k] = { ...e, boot95: bootstrap(col(k), 2000, 777) }; }
  const c = out.custo, h = x => x / nW / 3.6e6;
  console.log(`${rot} | replicas ${rs.length} | WBIN ${WBIN} | nos: media ${out.nos.media.toExponential(5)} dp ${out.nos.dp.toExponential(3)} IC95 normal [${out.nos.ic95[0].toExponential(3)}, ${out.nos.ic95[1].toExponential(3)}] boot [${out.nos.boot95[0].toExponential(3)}, ${out.nos.boot95[1].toExponential(3)}] meia largura relativa ${(1.96 * out.nos.ep / out.nos.media).toFixed(4)}`);
  for (const k of ['theta', 'falhou', 'grande', 'dsatur', 'livre']) console.log(`  ${k}: media ${out[k].media.toExponential(5)} ep ${out[k].ep.toExponential(3)}`);
  console.log(`  chamadas nao triviais de processaNo por replica: media ${out.chamadas.media.toFixed(1)} | soma ${rs.reduce((s, r) => s + r.chamadas, 0)} | ms reais somados das chamadas ${rs.reduce((s, r) => s + r.custo_real_ms, 0)}`);
  console.log(`  custo total em ms: media ${c.media.toExponential(5)} | relogio em ${nW} workers (h): ${h(c.media).toFixed(3)} IC95 normal [${h(c.ic95[0]).toFixed(3)}, ${h(c.ic95[1]).toFixed(3)}] boot [${h(c.boot95[0]).toFixed(3)}, ${h(c.boot95[1]).toFixed(3)}] meia largura relativa ${(1.96 * c.ep / c.media).toFixed(4)}`);
  const pesos = col('nos').slice().sort((x, y) => x - y); console.log(`  cauda de nos por replica: min ${pesos[0]} mediana ${pesos[pesos.length >> 1]} p99 ${pesos[Math.floor(pesos.length * 0.99)]} max ${pesos[pesos.length - 1]} | max/media ${(pesos[pesos.length - 1] / out.nos.media).toFixed(2)} | fracao da soma na maior replica ${(pesos[pesos.length - 1] / (out.nos.media * rs.length)).toFixed(4)}`);
  if (exato !== undefined) { const d = (out.nos.media - exato) / exato; console.log(`  GATE: exato ${exato} | erro relativo da media ${d.toFixed(4)} | exato dentro do IC95 normal ${exato >= out.nos.ic95[0] && exato <= out.nos.ic95[1]} | dentro do bootstrap ${exato >= out.nos.boot95[0] && exato <= out.nos.boot95[1]}`); }
  return out;
}

function principal() {
  const modo = process.argv[2]; const nW = +(process.env.WORKERS || 11);
  let A, n, aRaiz = 71, ai;
  if (modo.endsWith('aleatorio')) { n = +process.argv[3]; A = gerarAleatorio(n, +process.argv[4], +process.argv[5]); aRaiz = +process.argv[6]; ai = 7; }
  else { ({ n, A } = T.lerDimacs(INST)); ai = 3; }
  const P = preparar(A, n), raizes = P.ordem.slice();
  { let ar = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) ar += A[i * n + j]; console.log(`GRAFO n ${n} arestas ${ar} densidade ${(2 * ar / n / (n - 1)).toFixed(4)} aRaiz ${aRaiz} | CONFIG ITMAX ${ITMAX} R ${R} K ${K} EST0 ${EST0} EST1 ${EST1} MARGEM ${MARGEM} WBIN ${WBIN}`); }
  const ws = []; for (let i = 0; i < nW; i++) ws.push(new Worker(__filename, { workerData: { A, n, aRaiz } }));
  const fim = () => ws.forEach(w => w.terminate());
  const t0 = Date.now();
  if (modo.startsWith('enumerar')) {
    const fila = raizes.map(v => ({ S: P.raiz(v), a: aRaiz })); const cont = { nos: 0, theta: 0, falhou: 0, grande: 0, dsatur: 0, livre: 0, custo: 0 };
    let ativos = 0, feitos = 0;
    const prox = wk => { if (fila.length) { const job = fila.shift(); ativos++; wk.postMessage({ tipo: 'no', S: job.S, a: job.a }); } else if (!ativos) { console.log(`ENUMERACAO EXATA ${modo}: nos ${cont.nos} theta ${cont.theta} falhou ${cont.falhou} grande ${cont.grande} dsatur ${cont.dsatur} livre ${cont.livre} custo_ms ${cont.custo} relogio_${nW}_workers_h ${(cont.custo / nW / 3.6e6).toFixed(6)} | parede ${(Date.now() - t0) / 1000} s`); fim(); } };
    for (const wk of ws) { const orig = wk.postMessage.bind(wk); wk.postMessage = msg => { wk.last = msg; orig(msg); }; wk.on('message', r => { ativos--; cont.nos++; cont[r.st]++; cont.custo += r.ms; const job = wk.last;
        if (r.st === 'grande' || r.st === 'falhou') for (const w of job.S) fila.push({ S: P.filhos(job.S, w), a: job.a - 1 });
        if (++feitos % 20000 === 0) console.log(`  ${feitos} nos | fila ${fila.length} | ${((Date.now() - t0) / 1000).toFixed(0)} s`);
        prox(wk); }); }
    ws.forEach(prox);
  } else {
    const SEM = +process.argv[ai], IDX0 = +process.argv[ai + 1], NREP = +process.argv[ai + 2], saida = process.argv[ai + 3] || null;
    const exato = process.env.EXATO ? +process.env.EXATO : undefined;
    const rs = []; let prox = 0, ativos = 0, ult = Date.now();
    if (saida && !fs.existsSync(saida)) fs.writeFileSync(saida, 'idx\tnos\ttheta\tfalhou\tgrande\tdsatur\tlivre\tcusto_ms\tchamadas\tniveis\n');
    const dar = wk => { if (prox < NREP) { const idx = IDX0 + prox++; ativos++; wk.postMessage({ tipo: 'replica', raizes, semente: SEM, idx }); } else if (!ativos) {
        rs.sort((x, y) => x.idx - y.idx); relatorio(rs, `${modo} semente ${SEM} idx0 ${IDX0}`, nW, exato); console.log(`parede ${((Date.now() - t0) / 1000).toFixed(1)} s`); fim(); } };
    for (const wk of ws) { wk.on('message', m => { ativos--; const r = m.r; rs.push(r); if (saida) fs.appendFileSync(saida, `${r.idx}\t${r.nos}\t${r.theta}\t${r.falhou}\t${r.grande}\t${r.dsatur}\t${r.livre}\t${r.custo}\t${r.chamadas}\t${r.niveis}\n`);
        if (Date.now() - ult > 60000) { ult = Date.now(); console.log(`  ${rs.length}/${NREP} replicas | ${((Date.now() - t0) / 1000).toFixed(0)} s`); } dar(wk); }); wk.on('error', e => { console.log('ERRO', e.message); process.exit(4); }); }
    ws.forEach(dar);
  }
}
