// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.op1063.classifica
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// Triagem da OP-1063, primeira parte: roda cada script de experimentos/ que tem o passo congruencial em código
// ("(X * 1103515245"), na execução padrão (sem argumentos), com op1063/mede.js, por até 75 s, e classifica:
//   A — o gerador repetiu estado dentro do mesmo fluxo (deu a volta no ciclo sem re-semear);
//   B — houve sorteio, sem repetição dentro de fluxo;
//   0 — nenhuma chamada na execução padrão (até o corte).
// "parcial" = cortado no tempo; o resumo vale até ali. Só a execução padrão: os relatórios podem ter usado outros
// argumentos.
// Uso: node op1063/classifica.js <pasta temporária fora do repositório> [processos = 8]
'use strict';
const { spawn } = require('child_process'), fs = require('fs'), path = require('path');
const EXP = path.resolve(__dirname, '..'), TMP = path.resolve(process.argv[2] || ''), P = +(process.argv[3] || 8);
if (!process.argv[2] || TMP.startsWith(path.resolve(EXP, '..', '..', '..', '..'))) { console.error('dê uma pasta temporária fora do repositório'); process.exit(2); }
fs.mkdirSync(TMP, { recursive: true });
const lista = fs.readdirSync(EXP).filter(f => f.endsWith('.js') && /\(\s*[A-Za-z_$][\w$]*\s*\*\s*1103515245/.test(fs.readFileSync(path.join(EXP, f), 'utf8'))).sort();
const res = new Map(); let ativos = 0, i = 0;
const fim = () => {
  const cl = o => !o.chamadas ? '0' : o.repFluxo > 0 ? 'A' : 'B';
  const linhas = lista.map(f => ({ f, ...res.get(f) })).sort((a, b) => cl(a).localeCompare(cl(b)) || (b.repFluxo || 0) - (a.repFluxo || 0) || a.f.localeCompare(b.f));
  console.log(`scripts com o passo em código: ${lista.length}`);
  for (const c of ['A', 'B', '0']) console.log(`classe ${c}: ${linhas.filter(o => cl(o) === c).length}`);
  for (const o of linhas) console.log(`${cl(o)}  ${o.f.padEnd(38)} ${String(o.como).padEnd(10)} chamadas=${o.chamadas ?? 0} repFluxo=${o.repFluxo ?? 0} maiorFluxo=${o.maiorFluxo ?? 0} fluxos=${o.fluxos ?? 0}`);
};
const proximo = () => {
  while (ativos < P && i < lista.length) {
    const f = lista[i++], o = path.join(TMP, f + '.json'); try { fs.unlinkSync(o); } catch (e) { }
    ativos++;
    const c = spawn(process.execPath, ['--stack-size=4000', '-r', path.join(__dirname, 'mede.js'), f], { cwd: EXP, env: { ...process.env, LCG_DIR: EXP, LCG_OUT: o }, stdio: 'ignore', timeout: 75000 });
    c.on('close', () => { let j = { como: 'sem-chamada' }; try { j = JSON.parse(fs.readFileSync(o, 'utf8')); } catch (e) { } res.set(f, j); ativos--; if (res.size === lista.length) fim(); else proximo(); });
  }
};
proximo();
