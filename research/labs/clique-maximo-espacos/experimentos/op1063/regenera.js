// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.op1063.regenera
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-08
// Triagem da OP-1063: roda os 22 scripts da classe A (gerador congruencial com estado repetido dentro do mesmo fluxo,
// medido em 2026-12-07) na execução padrão, cinco vezes cada:
//   orig, orig2   — o script como está, duas vezes (o que muda entre as duas é relógio ou estouro de tempo);
//   novo0..novo2  — com op1063/troca.js (mulberry32, mesma semente do script, LCG_SALT = 0, 1, 2).
// Mais teto-limiar.js com LCG_SEMOMEGA=1 e sal 0..2 (calc0..calc2). As rodadas "orig" também passam por uma pré-carga
// que só bloqueia escrita em disco (troca.js com LCG_DIR apontando para pasta nenhuma).
// Uso: node op1063/regenera.js <pasta de saída fora do repositório> [processos em paralelo = 6]
// Saída: <pasta>/<script>.<modo>.txt (stdout), <script>.<modo>.err (stderr, com as linhas [troca] da pré-carga) e <pasta>/feitos.txt (script, modo, status, segundos). Leva cerca de 40 min
// com 6 processos (Node v26.7.0). Depois: node op1063/postos.js <pasta>.
'use strict';
const { spawn } = require('child_process'), fs = require('fs'), path = require('path');
const EXP = path.resolve(__dirname, '..'), OUT = path.resolve(process.argv[2] || ''), P = +(process.argv[3] || 6);
if (!process.argv[2] || OUT.startsWith(path.resolve(EXP, '..', '..', '..', '..'))) { console.error('dê uma pasta de saída fora do repositório'); process.exit(2); }
const A = ['motzkin-straus-ordem', 'pior-caso', 'formula-arestas-indep', 'cores-herdadas-grande', 'pior-caso-passos', 'cores-herdadas',
  'arestas-ordenadas', 'conferir-a5-bitset', 'contador-aglomerados', 'matriz-arvore', 'limite-vizinhos-comuns', 'matrizes-passos',
  'dobra-local-bits', 'dobra-local', 'descida-tempo', 'dobra-cores', 'teto-limiar', 'vertice-livre-de-quadrado',
  'aresta-cliques-maximais', 'aglomerados-log', 'busca-por-metades', 'busca-padroes-conferencia'];
fs.mkdirSync(OUT, { recursive: true });
const TROCA = path.join(__dirname, 'troca.js'), fila = [];
for (const f of A) for (const m of ['orig', 'orig2', 'novo0', 'novo1', 'novo2']) fila.push([f, m]);
for (const s of [0, 1, 2]) fila.push(['teto-limiar', 'calc' + s]);
let ativos = 0;
const proximo = () => {
  while (ativos < P && fila.length) {
    const [f, m] = fila.shift(), env = { ...process.env, LCG_DIR: m.startsWith('orig') ? __dirname + '/nenhuma' : EXP };
    if (m.startsWith('novo')) env.LCG_SALT = m.slice(4);
    if (m.startsWith('calc')) { env.LCG_SALT = m.slice(4); env.LCG_SEMOMEGA = '1'; }
    const o = fs.openSync(path.join(OUT, `${f}.${m}.txt`), 'w'), e = fs.openSync(path.join(OUT, `${f}.${m}.err`), 'w'), t0 = Date.now(); ativos++;
    const c = spawn(process.execPath, ['--stack-size=4000', '-r', TROCA, f + '.js'], { cwd: EXP, env, stdio: ['ignore', o, e], timeout: 1200000 });
    c.on('close', st => { fs.closeSync(o); fs.closeSync(e); fs.appendFileSync(path.join(OUT, 'feitos.txt'), `${f} ${m} status=${st} s=${Math.round((Date.now() - t0) / 1000)}\n`); ativos--; proximo(); });
  }
};
proximo();
