// research-meta
// id: research.tarefas.T-325.outbox.codigo.rodar-amostra
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-08
// atualizado_em: 2026-12-08
//
// T-325. Roda arvore-c1000-reexecutar.js (do lab, como esta) para cada chave de tabelas/amostra.tsv, uma chave por processo,
// com o ambiente da epoca declarado na coluna `ambiente`. Grava uma linha por no em SAIDA, na ordem de termino, e pula chaves
// que ja tenham linha de resultado em SAIDA (retomada sem repetir o que terminou). Teto de parede por no: 4 h.
// Uso: LAB=<pasta do lab> node rodar-amostra.js <amostra.tsv> <saida.txt> [paralelo=10]
'use strict';
function main() {
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const { spawn } = require('child_process');
const LAB = process.env.LAB || path.join(__dirname, '..', '..', '..', '..', 'labs', 'clique-maximo-espacos');
const EXP = path.join(LAB, 'experimentos');
const [amostra, saida, par] = process.argv.slice(2); const PAR = +(par || 10); const TETO = 14400000;
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const linhas = fs.readFileSync(amostra, 'utf8').split(/\r?\n/).filter(l => l.length).slice(1).map(l => { const c = l.split('\t'); return { chave: c[0], m: +c[1], a: +c[2], amb: c[8] }; });
const feito = new Set();
if (fs.existsSync(saida)) for (const l of fs.readFileSync(saida, 'utf8').split(/\r?\n/)) { const m = l.match(/^NO (\S+) \|/); if (m) feito.add(m[1]); }
else {
  fs.writeFileSync(saida, [
    `# T-325 reexecucao; node ${process.version}; ${os.cpus()[0].model.trim()} x${os.cpus().length}; ${os.platform()} ${os.release()}`,
    `# sha256 (bytes do disco): arvore-c1000-reexecutar.js ${sha(path.join(EXP, 'arvore-c1000-reexecutar.js'))}`,
    `# theta-escala.js ${sha(path.join(EXP, 'theta-escala.js'))} | rodada-alvo115.tsv ${sha(path.join(EXP, 'arvore-c1000', 'rodada-alvo115.tsv'))} | C1000.9.clq ${sha(path.join(LAB, 'dados', 'C1000.9.clq'))}`,
    `# ambiente DENSO: DENSO=1 REORT=2 JACOBI=1 ITMAX=1500; ESPARSO: REORT=1 ITMAX=3000; paralelo ${PAR}; teto ${TETO} ms; inicio ${new Date().toISOString()}`,
  ].join('\n') + '\n');
}
// nos mais pesados primeiro: DENSO, depois por m decrescente
const fila = linhas.filter(r => !feito.has(r.chave)).sort((x, y) => (y.amb === 'DENSO') - (x.amb === 'DENSO') || y.m - x.m);
let ativos = 0;
function lanca() {
  while (ativos < PAR && fila.length) {
    const r = fila.shift(); ativos++;
    const env = { ...process.env, ...(r.amb === 'DENSO' ? { DENSO: '1', REORT: '2', JACOBI: '1', ITMAX: '1500' } : { REORT: '1', ITMAX: '3000' }) };
    if (r.amb !== 'DENSO') { delete env.DENSO; delete env.JACOBI; }
    const t0 = Date.now(); let out = '', err = '', morto = false;
    const p = spawn(process.execPath, ['arvore-c1000-reexecutar.js', r.chave], { cwd: EXP, env });
    const timer = setTimeout(() => { morto = true; p.kill('SIGKILL'); }, TETO);
    p.stdout.on('data', d => out += d); p.stderr.on('data', d => err += d);
    p.on('close', code => {
      clearTimeout(timer); ativos--;
      const reex = out.split(/\r?\n/).find(l => l.startsWith('REEXEC ')) || '';
      const estado = morto ? 'INTERROMPIDO' : (reex ? 'CONCLUIDO' : 'ERRO');
      fs.appendFileSync(saida, `NO ${r.chave} | ${estado} | amb ${r.amb} | exit ${code} | parede ${Date.now() - t0} ms | ${reex.replace(/^REEXEC \S+ \| /, '') || ('stdout=' + JSON.stringify(out.slice(0, 200)) + ' stderr=' + JSON.stringify(err.slice(0, 300)))}\n`);
      lanca();
    });
  }
}
lanca();
}
module.exports = { main };
if (require.main === module) main();
