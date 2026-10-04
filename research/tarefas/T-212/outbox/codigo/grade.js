// research-meta
// id: T-212-codigo-grade
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-04
// atualizado_em: 2026-10-04
//
// T-212 — pre-registro da grade: por ponto, E, V e pi(sqrt N) do modelo P(p). NAO CONTA
// divisor nenhum de C(N,M): este programa existe para gravar o pre-registro antes de qualquer
// obs. Recusa sobrescrever o arquivo de saida.
//
// Uso (de dentro de outbox/):
//   node codigo/grade.js --saida tabelas/grade_pre_registrada.json
'use strict';

const fs = require('fs');
const modelo = require('./modelo.js');

const NS = [10, 50, 200, 1000];
const KS = [100000, 1000000, 10000000];
const M = 1;

function montar() {
  let maxN = 0;
  for (const n of NS) for (const k of KS) maxN = Math.max(maxN, n * k);
  const primos = modelo.crivo(modelo.isqrt(maxN) + 10);
  const pontos = [];
  for (const k of KS) {
    for (const n of NS) {
      const r = modelo.modeloPonto(primos, n, M, k);
      pontos.push({
        n, m: M, k, N: r.N, raiz_inteira_N: r.raiz, pi_raiz_N: r.piRaiz,
        E: Number(r.E.toPrecision(15)), V: Number(r.V.toPrecision(15)), sqrtV: Number(Math.sqrt(r.V).toPrecision(15)),
        por_J: Object.fromEntries(Object.entries(r.porJ).map(([c, v]) => [c, { primos: v.primos, E: Number(v.E.toPrecision(15)), V: Number(v.V.toPrecision(15)) }])),
      });
    }
  }
  return {
    tarefa: 'T-212',
    o_que_e: 'pre-registro da grade (n, m=1, k): E = soma P(p), V = soma P(p)(1-P(p)) sobre primos p <= sqrt(N), modelo de RES-T-082 secao 2.3 com pi exato; z = (obs - E)/sqrt(V), convencao obs - modelo',
    gerado_por: 'outbox/codigo/grade.js',
    comando: 'node codigo/grade.js --saida tabelas/grade_pre_registrada.json',
    ns: NS,
    ks: KS,
    m: M,
    leitura_fixada_do_criterio: 'z com sinal; estritamente monotona em qualquer direcao sobre os quatro n de cada k; ramo A: max |z| < 2 em todos os 12 pontos',
    leitura_alternativa: '|z| nao-decrescente em n',
    pontos,
  };
}

function main(argv) {
  const a = {};
  for (let i = 0; i < argv.length; i += 2) a[argv[i].replace(/^--/, '')] = argv[i + 1];
  const doc = montar();
  const txt = JSON.stringify(doc, null, 2) + '\n';
  if (a.saida) {
    if (fs.existsSync(a.saida)) throw new Error('grade ja existe; pre-registro nao se sobrescreve: ' + a.saida);
    fs.writeFileSync(a.saida, txt);
    process.stdout.write('sha256_LF(' + a.saida + ') = ' + modelo.sha256LF(a.saida) + '\n');
  } else process.stdout.write(txt);
}

module.exports = { montar, NS, KS };

if (require.main === module) main(process.argv.slice(2));
