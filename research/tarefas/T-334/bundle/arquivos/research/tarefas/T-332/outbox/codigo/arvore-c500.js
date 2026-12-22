// research-meta
// id: research.tarefas.t-332.outbox.codigo.arvore-c500
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// VARIANTE DE T-332 (2026-12-21, sub-wf1221-15) de experimentos/arvore-c1000.js (bundle/arquivos/.../arvore-c1000.js, sha256 2e0af416...f61a): a instancia vem de INST (padrao: C500.9 do bundle), o
// ajuste EST vem de EST0/EST1, o modo medir aceita ALVOS e A0, e a saida vai para ../tabelas/. A matematica da arvore e do certificado e a do original.
// Marco 2 de research/labs/clique-maximo-espacos/fronteira.md: tentar certificar ω(C1000.9) ≤ ALVO − 1 (padrão
// ALVO = 115, ou seja ω ≤ 114) sem descascar as 450079 arestas.
//
// A árvore. Fixe uma ordem dos vértices (degenerescência: tira sempre o de menor grau no que sobra). Todo clique K
// com ALVO vértices tem um primeiro vértice v na ordem, e K − v é um clique de ALVO − 1 vértices dentro de
// N⁺(v) = vizinhos de v que vêm depois de v. Logo, se ω(N⁺(v)) ≤ ALVO − 2 para todo v, não há clique de ALVO vértices.
// Quando um nó (S, a) não sai (a = maior clique permitido em S), ele ramifica: para cada w em S,
// S_w = {x ∈ S depois de w, adjacente a w}, com a − 1. O mesmo argumento (w é o primeiro de K − v dentro de S) mostra
// que os filhos cobrem o pai.
//
// Cada nó sai pelo mais barato que der: |S| ≤ a (nada a fazer); dsatur ≤ a (coloração própria é teto de ω);
// theta certificado por Cholesky com λ_max < a + 1 (theta-escala.js, parada antecipada). Se o theta não sai em
// ITMAX iterações, ramifica. Nós grandes demais para o theta (pela estimativa EST) ramificam sem tentar.
//
// Uso (da pasta experimentos/):
//   node arvore-c500.js medir                      tempo por nó em alguns tamanhos
//   node arvore-c500.js rodar [ALVO=73] [saida]   a árvore inteira, com retomada pelo arquivo de saída
'use strict';
function principal() {
const fs = require('fs');
const path = require('path');
const os = require('os');
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const T = require('./theta-escala.js');

const ITMAX = +(process.env.ITMAX || 1500), R = +(process.env.R || 40), K = +(process.env.K || 140);
// estimativa do theta pelo tamanho (ajuste linear em 3 vizinhanças comuns de C1000.9, theta-escala-2026-12-03.md):
// λ ≈ 46.736 + 0.07984·m. Só decide se vale TENTAR o theta; nunca entra em certificado.
// EXTRA: correção para nós de vértice. Na rodada de 2026-12-03, os nós com |S| de 829 a 836 pararam em λ de 114.97
// a 115.76 depois de 1500 iterações, cerca de 2 acima do ajuste. Com EXTRA = 2.1 e a = 113, os nós com |S| ≥ 810
// ramificam sem tentar.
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

if (!isMainThread) {
  const { A, n } = workerData;
  parentPort.on('message', job => { const r = processaNo(A, n, job.S, job.a); parentPort.postMessage({ ...job, ...r, S: undefined, m: job.S.length }); });
} else {
  const arq = process.env.INST || path.join(__dirname, '..', '..', 'bundle', 'arquivos', 'fontes', 'fontes-t332', 'C500.9.clq'); const { n, A } = T.lerDimacs(arq);
  const vivo = new Uint8Array(n).fill(1), d = new Int32Array(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i] += A[i * n + j];
  const ordem = []; for (let k = 0; k < n; k++) { let v = -1; for (let u = 0; u < n; u++) if (vivo[u] && (v < 0 || d[u] < d[v])) v = u; ordem.push(v); vivo[v] = 0; for (let u = 0; u < n; u++) if (vivo[u] && A[v * n + u]) d[u]--; }
  const pos = new Int32Array(n); ordem.forEach((v, i) => pos[v] = i);
  const filhos = (S, w) => S.filter(x => pos[x] > pos[w] && A[w * n + x]);
  const raiz = v => { const S = []; for (let u = 0; u < n; u++) if (A[v * n + u] && pos[u] > pos[v]) S.push(u); return S.sort((x, y) => pos[x] - pos[y]); };
  const modo = process.argv[2] || 'medir';
  if (modo === 'medir') {
    // nós de vértice de tamanhos variados, um processo só, para estimar o custo
    const alvos = (process.env.ALVOS || '430,350,270,190,100').split(',').map(Number); const A0 = +(process.env.A0 || 71); const vistos = new Set();
    for (const tam of alvos) { let best = null; for (const v of ordem) { const S = raiz(v); if (!vistos.has(v) && (!best || Math.abs(S.length - tam) < Math.abs(best[1].length - tam))) best = [v, S]; }
      vistos.add(best[0]); const r = processaNo(A, n, best[1], A0);
      console.log(`MEDIR nó de vértice ${best[0] + 1} (posição ${pos[best[0]]}): |S| ${best[1].length} | a ${A0} | ${r.st} | dsatur ${r.d} | λ ${r.lam === undefined ? '-' : r.lam.toFixed(4)} | iterações ${r.it === undefined ? '-' : r.it} | ${r.ms} ms`); }
  } else if (modo === 'rodar') {
    const ALVO = +(process.argv[3] || 73), saida = process.argv[4] || path.join(__dirname, '..', 'tabelas', `rodada-alvo${ALVO}.tsv`);
    fs.mkdirSync(path.dirname(saida), { recursive: true });
    console.log(`CONFIG ${new Date().toISOString()} ALVO ${ALVO} ITMAX ${ITMAX} R ${R} K ${K} MARGEM ${MARGEM} EXTRA ${EXTRA} REORT ${process.env.REORT || 2} DENSO ${process.env.DENSO ? 1 : 0}`);
    const feitos = new Map(); if (fs.existsSync(saida)) for (const l of fs.readFileSync(saida, 'utf8').split('\n')) { const c = l.split('\t'); if (c.length > 3 && c[0] !== 'chave') feitos.set(c[0], c[3]); }
    if (!fs.existsSync(saida)) fs.writeFileSync(saida, 'chave\tm\ta\tstatus\tdsatur\tlambda\titeracoes\tms\n');
    const fila = []; for (const v of ordem) fila.push({ chave: `${v + 1}`, S: raiz(v), a: ALVO - 2 });
    const nW = +(process.env.WORKERS || Math.max(1, os.cpus().length - 1)); const ws = []; let ativos = 0, feitosAgora = 0; const t0 = Date.now(); const conta = {};
    const resolve = job => { const st = feitos.get(job.chave); if (!st) return false; conta[st] = (conta[st] || 0) + 1;
      if (st === 'grande' || st === 'falhou') { const ult = job.S; for (const w of ult) fila.push({ chave: `${job.chave}/${w + 1}`, S: filhos(ult, w), a: job.a - 1 }); } return true; };
    function proximo(wk) { while (fila.length) { const job = fila.shift(); if (resolve(job)) continue; if (job.a < 1) { console.log('PROFUNDIDADE ESGOTADA', job.chave); process.exit(3); }
        ativos++; wk.ocupado = job; wk.postMessage({ chave: job.chave, S: job.S, a: job.a }); return; }
      if (ativos === 0) { console.log(`FIM alvo ${ALVO}: nenhum nó pendente; status ${JSON.stringify(conta)} | ${(Date.now() - t0) / 1000} s`); ws.forEach(w => w.terminate()); } }
    for (let i = 0; i < nW; i++) { const wk = new Worker(__filename, { workerData: { A, n } }); ws.push(wk);
      wk.on('message', r => { ativos--; const job = wk.ocupado; wk.ocupado = null; feitosAgora++;
        fs.appendFileSync(saida, `${r.chave}\t${r.m}\t${r.a}\t${r.st}\t${r.d ?? ''}\t${r.lam === undefined ? '' : r.lam.toFixed(4)}\t${r.it ?? ''}\t${r.ms}\n`);
        feitos.set(r.chave, r.st); resolve(job);
        if (feitosAgora % 50 === 0) console.log(`  ${feitosAgora} nós nesta rodada | fila ${fila.length} | ${JSON.stringify(conta)} | ${((Date.now() - t0) / 1000).toFixed(0)} s`);
        proximo(wk); });
      wk.on('error', e => { console.log('ERRO no worker', e.message); process.exit(4); }); }
    ws.forEach(proximo);
  } else throw new Error('modo desconhecido');
}
}

module.exports = { principal };
if (require.main === module) principal();
