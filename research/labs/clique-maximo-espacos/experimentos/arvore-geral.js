// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.arvore-geral
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-23
// atualizado_em: 2026-12-23
// Generalização de arvore-c1000.js (que certificou ω(C1000.9) ≤ 114) para qualquer instância e alvo, com dois modos
// de ramificar. Plano em research/labs/clique-maximo-espacos/arvore-c500-plano-2026-12-22.md.
//
// A árvore. Ordem de degenerescência. Todo clique K com ALVO vértices tem primeiro vértice v, e K − v está em
// N⁺(v); o nó de vértice é (N⁺(v), ALVO − 2), onde a = maior clique permitido em S. Um nó (S, a) sai se |S| ≤ a,
// se dsatur(G[S]) ≤ a, ou se o theta certificado por Cholesky tem λ_max < a + 1. Senão ramifica.
//
// Ramificar com prefixo P = S[0..p) tal que ω(G[P]) ≤ a esteja CERTIFICADO (|P| ≤ a, dsatur ≤ a ou theta):
// todo (a+1)-clique K de S tem vértice fora de P; seja w = S[i] (i ≥ p) o primeiro deles; então K − w está em
// N(w) ∩ (P ∪ {S[j] : j > i}). Os filhos são esses conjuntos, com a − 1. p = 0 é a ramificação de arvore-c1000.js.
//   modo todos:   p = 0.
//   modo prefixo: p = maior entre o prefixo de dsatur ≤ a (busca binária, conferido) e o maior prefixo com theta
//                 estimado < a + 1 − MARGEM, certificado de fato (até 3 tentativas, encolhendo 15% a cada falha).
//
// EST (estimativa do theta pelo tamanho) só decide o que TENTAR; nunca entra em certificado. É calibrada na própria
// instância: theta de subconjuntos aleatórios em 6 tamanhos, interpolado, mais EXTRA.
// AUDITORIA=1 (só instâncias pequenas): confere cada saída pelo theta e cada prefixo certificado com ω exato.
//
// Uso (da pasta do lab):
//   node experimentos/arvore-geral.js contar ARQ ALVO MODO            tamanho previsto, por nó de vértice
//   node experimentos/arvore-geral.js rodar  ARQ ALVO MODO [saida]    a árvore; VERTICES=1,7,.. ou PILOTO=k restringe
// ARQ: arquivo DIMACS ou gnp:n:p:semente.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const T = require('./theta-escala.js');

const ITMAX = +(process.env.ITMAX || 1500), R = +(process.env.R || 40), K = +(process.env.K || 140);
const MARGEM = +(process.env.MARGEM || 0.5), EXTRA = +(process.env.EXTRA || 0), AUD = !!process.env.AUDITORIA;

function grafo(arq) {
  if (arq.startsWith('gnp:')) { const [, ns, ps, ss] = arq.split(':'); const n = +ns, p = +ps, r = T.rng(+ss), A = new Uint8Array(n * n);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) A[i * n + j] = A[j * n + i] = 1; return { n, A }; }
  return T.lerDimacs(arq);
}
const interp = (P, m) => { for (let i = 1; i < P.length; i++) if (m <= P[i][0]) { const [x0, y0] = P[i - 1], [x1, y1] = P[i]; return y0 + (y1 - y0) * (m - x0) / (x1 - x0); } return P[P.length - 1][1]; };
const theta = (B, m, a) => T.tetoTheta(B, m, { iter: ITMAX, r: R, K, limiar: a + 1, checaCada: 10 });

function processaNo(A, n, S, a, modo, PT) {
  const EST = m => interp(PT, m) + EXTRA, m = S.length, t0 = Date.now(), out = { nth: 0, msth: 0 };
  const th = (W) => { const B = T.induzido(A, n, W), t = Date.now(), Rr = theta(B, W.length, a); out.nth++; out.msth += Date.now() - t;
    if (Rr.certificadoLimiar && AUD && T.omegaExato(B, W.length) > a) throw new Error('AUDITORIA: theta certificou falso'); return Rr; };
  if (m <= a) return { st: 'livre', ms: 0, ...out };
  const B = T.induzido(A, n, S), d = T.dsatur(B, m); out.d = d;
  if (d <= a) return { st: 'dsatur', ms: Date.now() - t0, ...out };
  let tentouS = false;
  if (EST(m) < a + 1 - MARGEM) { const Rr = th(S); out.lam = Rr.lamRitz; out.it = Rr.it; if (Rr.certificadoLimiar) return { st: 'theta', ms: Date.now() - t0, ...out }; tentouS = true; }
  if (modo === 'todos') return { st: 'ramifica', p: 0, ms: Date.now() - t0, ...out };
  // prefixo pela coloração: busca binária; o valor final é conferido com dsatur exato
  let lo = Math.min(a, m), hi = m - 1; // |P| ≤ a vale sempre
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (T.dsatur(T.induzido(A, n, S.slice(0, mid)), mid) <= a) lo = mid; else hi = mid - 1; }
  let pds = lo; if (pds > a && T.dsatur(T.induzido(A, n, S.slice(0, pds)), pds) > a) pds = Math.min(a, m);
  let pe = 0; while (pe + 1 < m && EST(pe + 1) < a + 1 - MARGEM) pe++;
  if (tentouS) pe = Math.min(pe, m - 1);
  let p = pds, ptent = [];
  for (let k = 0; k < 3 && pe > pds; k++) { ptent.push(pe); const Rr = th(S.slice(0, pe)); if (Rr.certificadoLimiar) { p = pe; break; } pe = Math.floor(pe * 0.85); }
  if (AUD && p > a && T.omegaExato(T.induzido(A, n, S.slice(0, p)), p) > a) throw new Error('AUDITORIA: prefixo falso');
  return { st: 'ramifica', p, pds, ptent: ptent.join('/'), ms: Date.now() - t0, ...out };
}

function filhosDe(A, n, S, p) { const F = []; for (let i = p; i < S.length; i++) { const w = S[i], C = [];
  for (let j = 0; j < S.length; j++) if ((j < p || j > i) && A[w * n + S[j]]) C.push(S[j]); F.push([w, C]); } return F; }

if (!isMainThread) {
  const { A, n, modo, PT } = workerData;
  parentPort.on('message', job => { const r = processaNo(A, n, job.S, job.a, modo, PT); parentPort.postMessage({ chave: job.chave, a: job.a, m: job.S.length, ...r }); });
} else {
  const [cmd, arq, alvoS, modo] = process.argv.slice(2); const ALVO = +alvoS;
  if (!['contar', 'rodar'].includes(cmd) || !['todos', 'prefixo'].includes(modo)) throw new Error('uso: contar|rodar ARQ ALVO todos|prefixo');
  const { n, A } = grafo(arq);
  const vivo = new Uint8Array(n).fill(1), dg = new Int32Array(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) dg[i] += A[i * n + j];
  const ordem = []; for (let k = 0; k < n; k++) { let v = -1; for (let u = 0; u < n; u++) if (vivo[u] && (v < 0 || dg[u] < dg[v])) v = u; ordem.push(v); vivo[v] = 0; for (let u = 0; u < n; u++) if (vivo[u] && A[v * n + u]) dg[u]--; }
  const pos = new Int32Array(n); ordem.forEach((v, i) => pos[v] = i);
  const raiz = v => { const S = []; for (let u = 0; u < n; u++) if (A[v * n + u] && pos[u] > pos[v]) S.push(u); return S.sort((x, y) => pos[x] - pos[y]); };
  const maxS = Math.max(...ordem.map(v => raiz(v).length));
  // calibração do EST na própria instância
  const PT = [[0, 0]], r = T.rng(12345), tc = Date.now();
  for (let f = 1; f <= 6; f++) { const m = Math.max(2, Math.round(maxS * f / 6)); const idx = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    const B = T.induzido(A, n, idx.slice(0, m)); PT.push([m, +T.tetoTheta(B, m, { iter: 800 }).lamRitz.toFixed(4)]); }
  console.log(`CONFIG ${new Date().toISOString()} ARQ ${arq} n ${n} ALVO ${ALVO} MODO ${modo} ITMAX ${ITMAX} R ${R} K ${K} MARGEM ${MARGEM} EXTRA ${EXTRA} AUDITORIA ${AUD ? 1 : 0}`);
  console.log(`CALIBRACAO ${JSON.stringify(PT)} ${((Date.now() - tc) / 1000).toFixed(1)} s`);
  const EST = m => interp(PT, m) + EXTRA;

  if (cmd === 'contar') { // mesmas regras, com EST no lugar do theta e do dsatur real (o dsatur real é barato e é usado)
    const porV = []; let tot = { nos: 0, theta: 0 };
    const visita = (S, a, c) => { c.nos++; const m = S.length; if (m <= a) return; if (T.dsatur(T.induzido(A, n, S), m) <= a) return;
      if (EST(m) < a + 1 - MARGEM) { c.theta++; return; } let p = 0; if (modo === 'prefixo') { while (p + 1 < m && EST(p + 1) < a + 1 - MARGEM) p++; if (p > a) c.theta++; }
      if (a - 1 < 0) { c.inf = 1; return; } for (const [, C] of filhosDe(A, n, S, p)) visita(C, a - 1, c); };
    for (const v of ordem) { const c = { nos: 0, theta: 0 }; visita(raiz(v), ALVO - 2, c); porV.push([v + 1, raiz(v).length, c.nos, c.theta]); tot.nos += c.nos; tot.theta += c.theta; }
    porV.filter(x => x[3] > 0).sort((x, y) => x[1] - y[1]).forEach(x => console.log(`V ${x[0]} |S| ${x[1]} nos ${x[2]} thetas ${x[3]}`));
    console.log(`TOTAL nos ${tot.nos} thetas ${tot.theta}`);
  } else {
    const saida = process.argv[6] || path.join(__dirname, 'arvore-geral', `${path.basename(arq).replace(/[:.]/g, '_')}-alvo${ALVO}-${modo}.tsv`);
    fs.mkdirSync(path.dirname(saida), { recursive: true });
    let raizes = ordem.slice();
    if (process.env.VERTICES) { const L = process.env.VERTICES.split(',').map(x => +x - 1); raizes = raizes.filter(v => L.includes(v)); }
    else if (process.env.PILOTO) { const k = +process.env.PILOTO; const nl = raizes.filter(v => raiz(v).length > ALVO - 2).sort((x, y) => raiz(x).length - raiz(y).length);
      raizes = Array.from({ length: k }, (_, i) => nl[Math.min(nl.length - 1, Math.floor((i + 0.5) * nl.length / k))]); raizes = [...new Set(raizes)]; }
    console.log(`RAIZES ${raizes.length}: ${raizes.map(v => `${v + 1}(${raiz(v).length})`).join(' ')}`);
    const feitos = new Map(); if (fs.existsSync(saida)) for (const l of fs.readFileSync(saida, 'utf8').split('\n')) { const c = l.split('\t'); if (c.length > 4 && c[0] !== 'chave') feitos.set(c[0], { st: c[3], p: +c[4] }); }
    if (!fs.existsSync(saida)) fs.writeFileSync(saida, 'chave\tm\ta\tstatus\tp\tpds\tptent\tdsatur\tlambda\titeracoes\tnth\tmsth\tms\n');
    const fila = raizes.map(v => ({ chave: `${v + 1}`, S: raiz(v), a: ALVO - 2 }));
    const nW = +(process.env.WORKERS || Math.max(1, os.cpus().length - 1)); const ws = []; let ativos = 0, novos = 0, fim = false; const t0 = Date.now(); const conta = {}, porRaiz = {};
    const resolve = job => { const f = feitos.get(job.chave); if (!f) return false; conta[f.st] = (conta[f.st] || 0) + 1;
      if (f.st === 'ramifica') { if (job.a - 1 < 0) { console.log(`NAO CERTIFICADO: nó ${job.chave} com a = ${job.a} ramifica`); fim = true; ws.forEach(w => w.terminate()); process.exitCode = 3; return true; }
        for (const [w, C] of filhosDe(A, n, job.S, f.p)) fila.push({ chave: `${job.chave}/${w + 1}`, S: C, a: job.a - 1 }); }
      return true; };
    function proximo(wk) { if (fim) return; while (fila.length) { const job = process.env.LIFO ? fila.pop() : fila.shift(); if (resolve(job)) { if (fim) return; continue; }
        ativos++; wk.ocupado = job; wk.postMessage({ chave: job.chave, S: job.S, a: job.a }); return; }
      if (ativos === 0 && !fim) { fim = true; console.log(`FIM alvo ${ALVO} ${modo}: raízes certificadas ${raizes.length}; status ${JSON.stringify(conta)}; por raiz ${JSON.stringify(porRaiz)} | ${((Date.now() - t0) / 1000).toFixed(1)} s`); ws.forEach(w => w.terminate()); } }
    for (let i = 0; i < nW; i++) { const wk = new Worker(__filename, { workerData: { A, n, modo, PT } }); ws.push(wk);
      wk.on('message', q => { ativos--; const job = wk.ocupado; wk.ocupado = null; novos++;
        const rz = q.chave.split('/')[0]; const pr = porRaiz[rz] || (porRaiz[rz] = { nos: 0, nth: 0, s: 0 }); pr.nos++; pr.nth += q.nth; pr.s = +(pr.s + q.ms / 1000).toFixed(1);
        fs.appendFileSync(saida, [q.chave, q.m, q.a, q.st, q.p ?? '', q.pds ?? '', q.ptent ?? '', q.d ?? '', q.lam === undefined ? '' : q.lam.toFixed(4), q.it ?? '', q.nth, q.msth, q.ms].join('\t') + '\n');
        feitos.set(q.chave, { st: q.st, p: q.p }); resolve(job);
        if (novos % 50 === 0) console.log(`  ${novos} nós | fila ${fila.length} | ${JSON.stringify(conta)} | ${((Date.now() - t0) / 1000).toFixed(0)} s`);
        proximo(wk); });
      wk.on('error', e => { console.log('ERRO no worker', e.message); process.exit(4); }); }
    ws.forEach(proximo);
  }
}
