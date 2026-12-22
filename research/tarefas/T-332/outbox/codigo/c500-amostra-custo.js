// research-meta
// id: research.tarefas.t-332.outbox.codigo.c500-amostra-custo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// T-332, criterio de morte (a): sorteia (reservatorio, semente SEMENTE) nos que c500-contar.js (DELTA=0) manda ao theta, por celula
// (a, faixa de 50 em |S|), e mede o custo REAL de cada um com a mesma decisao de arvore-c1000.js processaNo: livre / dsatur <= a / tetoTheta
// com limiar a+1, r 40, K 140, checaCada 10, ITMAX. Sem EST (todo no sorteado e tentado). Uso: SEMENTE=20261221 POR_CELULA=6 ITMAX=3000 WORKERS=11 node c500-amostra-custo.js
'use strict';
function principal() {
const path = require('path'); const fs = require('fs'); const os = require('os');
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const T = require('./theta-escala.js');
const ITMAX = +(process.env.ITMAX || 3000);
function processaNo(A, n, S, a) { const m = S.length, t0 = Date.now(); if (m <= a) return { st: 'livre', ms: 0 };
  const B = T.induzido(A, n, S); const d = T.dsatur(B, m); if (d <= a) return { st: 'dsatur', d, ms: Date.now() - t0 };
  const R = T.tetoTheta(B, m, { iter: ITMAX, r: 40, K: 140, limiar: a + 1, checaCada: 10 });
  return { st: R.certificadoLimiar ? 'theta' : 'falhou', d, lam: R.lamRitz, it: R.it, ms: Date.now() - t0 }; }
if (!isMainThread) { const { A, n } = workerData; parentPort.on('message', j => parentPort.postMessage({ ...j, ...processaNo(A, n, j.S, j.a), S: undefined, m: j.S.length })); }
else {
  const arq = process.env.INST || path.join(__dirname, '..', '..', 'bundle', 'arquivos', 'fontes', 'fontes-t332', 'C500.9.clq'); const { n, A } = T.lerDimacs(arq);
  const vivo = new Uint8Array(n).fill(1), d = new Int32Array(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i] += A[i * n + j];
  const ordem = []; for (let k = 0; k < n; k++) { let v = -1; for (let u = 0; u < n; u++) if (vivo[u] && (v < 0 || d[u] < d[v])) v = u; ordem.push(v); vivo[v] = 0; for (let u = 0; u < n; u++) if (vivo[u] && A[v * n + u]) d[u]--; }
  const pos = new Int32Array(n); ordem.forEach((v, i) => pos[v] = i);
  const PT = '0:0,120:50.1653,160:55.9956,200:60.6008,240:63.9695,280:68.3605,320:71.8423,360:75.0728,400:76.6361,430:78.8993,520:84'.split(',').map(s => s.split(':').map(Number));
  const teta = m => { for (let i = 1; i < PT.length; i++) if (m <= PT[i][0]) { const [x0, y0] = PT[i - 1], [x1, y1] = PT[i]; return y0 + (y1 - y0) * (m - x0) / (x1 - x0); } return PT[PT.length - 1][1]; };
  const ALVO = +(process.env.ALVO || 73), PC = +(process.env.POR_CELULA || 6); const rnd = T.rng(+(process.env.SEMENTE || 20261221));
  const cel = new Map(); const vistos = new Map();
  function visita(S, a, chave) { const m = S.length; if (m <= a || 0.45 * m <= a) return;
    if (teta(m) < a + 1) { const c = `${a}|${Math.floor(m / 50) * 50}`; const k = (vistos.get(c) || 0) + 1; vistos.set(c, k); const L = cel.get(c) || []; cel.set(c, L);
      if (L.length < PC) L.push({ chave, S: S.slice(), a }); else { const j = Math.floor(rnd() * k); if (j < PC) L[j] = { chave, S: S.slice(), a }; } return; }
    for (let i = 0; i < S.length; i++) { const w = S[i]; const F = []; for (let j = i + 1; j < S.length; j++) if (A[w * n + S[j]]) F.push(S[j]); visita(F, a - 1, `${chave}/${w + 1}`); } }
  for (let i = 0; i < n; i++) { const v = ordem[i]; const S = []; for (let u = 0; u < n; u++) if (A[v * n + u] && pos[u] > i) S.push(u); S.sort((x, y) => pos[x] - pos[y]); visita(S, ALVO - 2, `${v + 1}`); }
  const fila = []; for (const [c, L] of [...cel.entries()].sort()) for (const x of L) fila.push({ ...x, cel: c, populacao: vistos.get(c) });
  console.log(`amostra: ${fila.length} nós em ${cel.size} células; semente ${process.env.SEMENTE || 20261221}; ITMAX ${ITMAX}`);
  const nW = +(process.env.WORKERS || 11); let ativos = 0; const res = []; const t0 = Date.now();
  const fim = () => { const por = {}; for (const r of res) { const o = por[r.cel] || (por[r.cel] = { n: 0, ms: 0, st: {}, populacao: r.populacao, it: 0, maxMs: 0 }); o.n++; o.ms += r.ms; o.it += r.it || 0; o.maxMs = Math.max(o.maxMs, r.ms); o.st[r.st] = (o.st[r.st] || 0) + 1; }
    console.log('celula (a|faixa) | amostra | populacao(DELTA 0) | estados | ms medio | ms max | it medio'); for (const c of Object.keys(por).sort()) { const o = por[c]; console.log(`${c} | ${o.n} | ${o.populacao} | ${JSON.stringify(o.st)} | ${(o.ms / o.n).toFixed(0)} | ${o.maxMs} | ${(o.it / o.n).toFixed(0)}`); }
    console.log(`TSV\nchave\tcel\tm\ta\tstatus\tdsatur\tlambda\titeracoes\tms`); for (const r of res) console.log(`${r.chave}\t${r.cel}\t${r.m}\t${r.a}\t${r.st}\t${r.d ?? ''}\t${r.lam === undefined ? '' : r.lam.toFixed(4)}\t${r.it ?? ''}\t${r.ms}`);
    console.log(`total ${(Date.now() - t0) / 1000} s de relógio`); process.exit(0); };
  const ws = []; const prox = wk => { if (fila.length) { const j = fila.shift(); ativos++; wk.postMessage(j); } else if (ativos === 0) fim(); };
  for (let i = 0; i < nW; i++) { const wk = new Worker(__filename, { workerData: { A, n } }); ws.push(wk); wk.on('message', r => { ativos--; res.push(r); prox(wk); }); wk.on('error', e => { console.log('ERRO', e.message); process.exit(4); }); }
  ws.forEach(prox);
}
}

module.exports = { principal };
if (require.main === module) principal();
