// research-meta
// id: research.tarefas.t-335.outbox.codigo.estrat2
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// T-335 (sub-wf1221-30): estimador de DOIS ESTAGIOS do tamanho e do custo da arvore primeiro-vertice.
// Estagio 1: processa EXATAMENTE (processaNo) os niveis de cima. Processa o nivel d+1 sse a fronteira dele (filhos dos nos
//   grande/falhou do nivel d) tem no maximo TETO nos; senao para, e as UNIDADES do estagio 2 sao os nos grande/falhou do nivel d.
// Estagio 2: cada unidade u tem a subarvore ABAIXO dela estimada por RU replicas independentes; a replica e a estratificada de
//   T-334 (representante por estrato (a, faixa de |S|) sorteado proporcional ao peso) com a fronteira inicial = filhos de u, peso 1.
// Estimador: N = N_topo (exato) + soma_u media_u(nos). Variancia = soma_u s_u^2 / RU (replicas independentes entre unidades).
// processaNo e copia verbatim de estrat.js de T-334 (= arvore-c500.js de T-332); conferir-copia.js confere. Constantes pelo ambiente.
// Modos (node estrat2.js MODO ...):
//   enumerar-aleatorio  N P SEMENTE_GRAFO A_RAIZ                 arvore inteira de G(N,P): contagem por nivel e por tipo
//   estimar-aleatorio   N P SEMENTE_GRAFO A_RAIZ TETO RU SEMENTE [SAIDA.tsv]   dois estagios em G(N,P)
//   estimar             TETO RU SEMENTE [SAIDA.tsv]              dois estagios em C500.9 (alvo 73, aRaiz 71, 500 raizes)
//   topo                TETO                                     so o estagio 1 em C500.9 (custo e unidades)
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

// Replica da subarvore abaixo da unidade: fronteira inicial = filhos de u, peso 1, nivel a (o nivel dos filhos).
function replicaSub(A, n, P, unidade, semente, idx) {
  const rg = T.rng((semente ^ Math.imul(idx + 1, 0x9E3779B1)) | 0); rg(); rg(); rg();
  const Su = unidade.S;
  let frente = Su.map(w => ({ S: P.filhos(Su, w), w: 1 })), a = unidade.a - 1;
  const r = { nos: 0, theta: 0, falhou: 0, grande: 0, dsatur: 0, livre: 0, custo: 0, chamadas: 0, niveis: 0, custo_real_ms: 0 };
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
  const { A, n } = workerData; const P = preparar(A, n);
  parentPort.on('message', job => {
    if (job.tipo === 'no') { const x = processaNo(A, n, job.S, job.a); parentPort.postMessage({ id: job.id, ...x }); }
    else if (job.tipo === 'sub') { parentPort.postMessage({ id: job.id, u: job.u, r: replicaSub(A, n, P, job.unidade, job.semente, job.idx) }); }
  });
} else if (require.main === module) principal().catch(e => { console.log('ERRO', e && e.stack || e); process.exit(4); });

// Despacha uma lista de jobs aos workers e devolve as respostas na ordem dos jobs.
function despachar(ws, jobs, progresso) {
  return new Promise((resolve, reject) => {
    const out = new Array(jobs.length); let prox = 0, feitos = 0, ult = Date.now(), t0 = Date.now();
    if (!jobs.length) return resolve(out);
    const dar = wk => { if (prox < jobs.length) { const i = prox++; wk.postMessage({ ...jobs[i], id: i }); } };
    for (const wk of ws) { wk.removeAllListeners('message'); wk.removeAllListeners('error');
      wk.on('message', m => { out[m.id] = m; feitos++; if (progresso && Date.now() - ult > 60000) { ult = Date.now(); console.log(`  ${progresso} ${feitos}/${jobs.length} | ${((Date.now() - t0) / 1000).toFixed(0)} s`); } if (feitos === jobs.length) resolve(out); else dar(wk); });
      wk.on('error', reject); dar(wk); }
  });
}

function estat(xs) { const N = xs.length; let s = 0; for (const x of xs) s += x; const m = s / N; let q = 0; for (const x of xs) q += (x - m) * (x - m); const dp = N > 1 ? Math.sqrt(q / (N - 1)) : 0; return { N, media: m, dp, var: dp * dp }; }

// Estagio 1: devolve { cont, unidades, niveis } ; cont = contagem exata do topo.
async function estagio1(ws, P, raizes, aRaiz, TETO) {
  const cont = { nos: 0, theta: 0, falhou: 0, grande: 0, dsatur: 0, livre: 0, custo_ms: 0 }, niveis = [];
  let fila = raizes.map(v => ({ S: P.raiz(v), a: aRaiz })), d = 0;
  while (true) {
    const res = await despachar(ws, fila.map(f => ({ tipo: 'no', S: f.S, a: f.a })), `nivel ${d}`);
    const nv = { nivel: d, nos: fila.length, theta: 0, falhou: 0, grande: 0, dsatur: 0, livre: 0, custo_ms: 0 };
    const naoCert = [];
    res.forEach((r, i) => { nv[r.st]++; nv.custo_ms += r.ms; if (r.st === 'grande' || r.st === 'falhou') naoCert.push(fila[i]); });
    for (const k of ['nos', 'theta', 'falhou', 'grande', 'dsatur', 'livre', 'custo_ms']) cont[k] += nv[k];
    let filhos = 0; for (const u of naoCert) filhos += u.S.length;
    nv.nao_certificados = naoCert.length; nv.filhos_da_fronteira = filhos; niveis.push(nv);
    console.log(`NIVEL ${d} a=${aRaiz - d}: nos ${nv.nos} theta ${nv.theta} falhou ${nv.falhou} grande ${nv.grande} dsatur ${nv.dsatur} livre ${nv.livre} custo_ms ${nv.custo_ms} | nao certificados ${naoCert.length} | fronteira seguinte (filhos) ${filhos} | TETO ${TETO}`);
    if (!naoCert.length) return { cont, unidades: [], niveis, completo: true };
    if (filhos > TETO) return { cont, unidades: naoCert, niveis, completo: false };
    const prox = [];
    for (const u of naoCert) for (const w of u.S) prox.push({ S: P.filhos(u.S, w), a: u.a - 1 });
    fila = prox; d++;
  }
}

function bootstrapUnidades(porU, B, semente, campo) { // reamostra replicas DENTRO de cada unidade; soma das medias
  const rg = T.rng(semente), tot = []; for (let b = 0; b < B; b++) { let s = 0; for (const rs of porU) { let t = 0; const N = rs.length; for (let i = 0; i < N; i++) t += rs[Math.floor(rg() * N)][campo]; s += t / N; } tot.push(s); } tot.sort((x, y) => x - y); return [tot[Math.floor(0.025 * B)], tot[Math.floor(0.975 * B)]];
}

function relatorio(est, porU, nW, exato, rot) {
  const out = {};
  for (const k of ['nos', 'theta', 'falhou', 'grande', 'dsatur', 'livre', 'custo', 'chamadas', 'custo_real_ms']) {
    let m = 0, v = 0; const por = porU.map(rs => estat(rs.map(r => r[k]))); for (const e of por) { m += e.media; v += e.var / (e.N || 1); }
    const base = k === 'custo' ? est.cont.custo_ms : (k in est.cont ? est.cont[k] : 0);
    out[k] = { topo: base, soma_medias: m, total: base + m, ep: Math.sqrt(v), por };
    if (k === 'nos' || k === 'custo') out[k].boot95 = bootstrapUnidades(porU, 2000, 777, k).map(x => x + base);
  }
  const N = out.nos, C = out.custo, h = x => x / nW / 3.6e6;
  const ic = (o) => [o.total - 1.96 * o.ep, o.total + 1.96 * o.ep];
  const icN = ic(N), icC = ic(C);
  console.log(`${rot} | unidades ${porU.length} | replicas por unidade ${porU.length ? porU[0].length : 0} | topo exato ${N.topo} nos | estimativa de nos ${N.total.toExponential(5)} ep ${N.ep.toExponential(3)} IC95 normal [${icN[0].toExponential(3)}, ${icN[1].toExponential(3)}] boot [${(N.boot95 || [NaN, NaN])[0].toExponential(3)}, ${(N.boot95 || [NaN, NaN])[1].toExponential(3)}] meia largura relativa ${(1.96 * N.ep / N.total).toFixed(4)}`);
  for (const k of ['theta', 'falhou', 'grande', 'dsatur', 'livre']) console.log(`  ${k}: topo ${out[k].topo} total ${out[k].total.toExponential(5)} ep ${out[k].ep.toExponential(3)}`);
  const ch = porU.reduce((s, rs) => s + rs.reduce((q, r) => q + r.chamadas, 0), 0), ms = porU.reduce((s, rs) => s + rs.reduce((q, r) => q + r.custo_real_ms, 0), 0);
  console.log(`  chamadas nao triviais de processaNo no estagio 2: ${ch} | ms reais somados ${ms}`);
  console.log(`  custo (ms de processaNo): total ${C.total.toExponential(5)} ep ${C.ep.toExponential(3)} | relogio em ${nW} workers (h): ${h(C.total).toFixed(4)} IC95 normal [${h(icC[0]).toFixed(4)}, ${h(icC[1]).toFixed(4)}] boot [${h((C.boot95 || [NaN])[0]).toFixed(4)}, ${h((C.boot95 || [NaN, NaN])[1]).toFixed(4)}] meia largura relativa ${(1.96 * C.ep / C.total).toFixed(4)}`);
  const vs = N.por.map(e => e.var / (e.N || 1)), vt = vs.reduce((s, x) => s + x, 0); const ord = vs.map((v, i) => [v, i]).sort((x, y) => y[0] - x[0]).slice(0, 5);
  console.log(`  variancia de nos por unidade (top 5, fracao da total): ${ord.map(([v, i]) => `u${i}:${(v / vt).toFixed(4)}`).join(' ')}`);
  let mx = 0, mxu = -1, soma = 0; porU.forEach((rs, i) => rs.forEach(r => { soma += r.nos; if (r.nos > mx) { mx = r.nos; mxu = i; } })); console.log(`  maior replica: ${mx} nos (unidade ${mxu}) | fracao da soma das replicas ${(mx / soma).toFixed(4)}`);
  if (exato !== undefined) { const d = (N.total - exato) / exato; console.log(`  GATE: exato ${exato} | erro relativo da estimativa ${d.toFixed(4)} | exato dentro do IC95 normal ${exato >= icN[0] && exato <= icN[1]} | dentro do bootstrap ${exato >= N.boot95[0] && exato <= N.boot95[1]}`); }
  return out;
}

async function principal() {
  const modo = process.argv[2]; const nW = +(process.env.WORKERS || 11);
  let A, n, aRaiz = 71, ai;
  if (modo.endsWith('aleatorio')) { n = +process.argv[3]; A = gerarAleatorio(n, +process.argv[4], +process.argv[5]); aRaiz = +process.argv[6]; ai = 7; }
  else { ({ n, A } = T.lerDimacs(INST)); ai = 3; }
  const P = preparar(A, n), raizes = P.ordem.slice();
  { let ar = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) ar += A[i * n + j]; console.log(`GRAFO n ${n} arestas ${ar} densidade ${(2 * ar / n / (n - 1)).toFixed(4)} aRaiz ${aRaiz} | CONFIG ITMAX ${ITMAX} R ${R} K ${K} EST0 ${EST0} EST1 ${EST1} MARGEM ${MARGEM} WBIN ${WBIN}`); }
  const ws = []; for (let i = 0; i < nW; i++) ws.push(new Worker(__filename, { workerData: { A, n } }));
  const fim = () => ws.forEach(w => w.terminate());
  const t0 = Date.now();
  if (modo.startsWith('enumerar')) {
    const est = await estagio1(ws, P, raizes, aRaiz, Infinity);
    console.log(`ENUMERACAO EXATA ${modo}: nos ${est.cont.nos} theta ${est.cont.theta} falhou ${est.cont.falhou} grande ${est.cont.grande} dsatur ${est.cont.dsatur} livre ${est.cont.livre} custo_ms ${est.cont.custo_ms} | parede ${(Date.now() - t0) / 1000} s`);
    return fim();
  }
  const TETO = +process.argv[ai];
  const est = await estagio1(ws, P, raizes, aRaiz, TETO);
  console.log(`ESTAGIO 1 (TETO ${TETO}): topo exato ${est.cont.nos} nos (theta ${est.cont.theta} falhou ${est.cont.falhou} grande ${est.cont.grande} dsatur ${est.cont.dsatur} livre ${est.cont.livre}) custo_ms ${est.cont.custo_ms} | niveis ${est.niveis.length} | unidades ${est.unidades.length} | completo ${est.completo} | parede ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  if (modo === 'topo') return fim();
  const RU = +process.argv[ai + 1], SEM = +process.argv[ai + 2], saida = process.argv[ai + 3] || null, exato = process.env.EXATO ? +process.env.EXATO : undefined;
  if (!est.unidades.length) { console.log('ESTAGIO 2 VAZIO: o topo enumerado e a arvore inteira; o gate contra o exato e vacuo.'); relatorio(est, [], nW, exato, `${modo}`); return fim(); }
  const jobs = []; for (let k = 0; k < RU; k++) est.unidades.forEach((u, i) => jobs.push({ tipo: 'sub', u: i, unidade: u, semente: SEM, idx: k * est.unidades.length + i }));
  const res = await despachar(ws, jobs, 'replicas');
  const porU = est.unidades.map(() => []); res.forEach(m => porU[m.u].push(m.r));
  if (saida) { let s = 'unidade\tidx\tnos\ttheta\tfalhou\tgrande\tdsatur\tlivre\tcusto_ms\tchamadas\tniveis\n'; res.forEach((m, i) => { const r = m.r; s += `${m.u}\t${jobs[i].idx}\t${r.nos}\t${r.theta}\t${r.falhou}\t${r.grande}\t${r.dsatur}\t${r.livre}\t${r.custo}\t${r.chamadas}\t${r.niveis}\n`; }); fs.writeFileSync(saida, s); }
  relatorio(est, porU, nW, exato, `${modo} TETO ${TETO} RU ${RU} semente ${SEM}`);
  console.log(`parede ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  fim();
}
module.exports = { processaNo, replicaSub, preparar, gerarAleatorio, estagio1, estat, relatorio, principal };
