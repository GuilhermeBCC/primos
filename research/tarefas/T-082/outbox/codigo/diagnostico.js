// research-meta
// id: T-082-codigo-diagnostico
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-02
// atualizado_em: 2026-10-02
//
// T-082 — diagnosticos escritos DEPOIS da contagem. Nenhum deles altera e_prev nem o arquivo
// de previsao; eprev.js e usado como esta (o digest dele esta impresso na saida da contagem).
// Aqui PODE haver contagem de primos: e diagnostico, nao previsao.
//
// Uso (de dentro de outbox/):
//   node codigo/diagnostico.js --res-t080 ../bundle/arquivos/research/tarefas/T-080/outbox/resultado.md \
//        --previsao tabelas/previsao_pares_novos.json --extras tabelas/previsao_pares_extras.json \
//        > tabelas/diagnostico_saida.txt
'use strict';

const fs = require('fs');
const eprev = require('./eprev.js');
const cont = require('./contagem.js');

// gamma como funcao so de alpha = m/n:  gamma = 1 - gamma_E + H2(alpha) / (2 H(alpha))
function gammaAlpha(alpha) {
  const b = 1 - alpha;
  const H = -alpha * Math.log(alpha) - b * Math.log(b);
  const H2 = alpha * Math.log(alpha) ** 2 + b * Math.log(b) ** 2;
  return 1 - eprev.GAMMA_E + H2 / (2 * H);
}

function main(argv) {
  const a = {};
  for (let i = 0; i < argv.length; i += 2) a[argv[i].replace(/^--/, '')] = argv[i + 1];
  const out = (s) => process.stdout.write(s + '\n');
  out(`sha256_LF(eprev.js) = ${cont.sha256LF(require.resolve('./eprev.js'))}`);
  out(`sha256_LF(previsao_pares_novos.json) = ${cont.sha256LF(a.previsao)}`);
  out('');

  // ---- D1: gamma depende so de alpha = m/n ----
  out('== D1: gamma(n,m) fechado x gamma(alpha) = 1 - gamma_E + H2(alpha)/(2 H(alpha)), alpha = m/n ==');
  out('n m | alpha | gamma_fechado(n,m) | gamma(alpha) | diferenca');
  let maxDif = 0;
  for (const [n, m] of [[2, 1], [5, 2], [3, 1], [10, 3], [4, 1], [7, 3], [20, 1], [50, 1], [100, 1], [100, 49], [4, 2], [6, 3], [100, 50], [10, 4], [15, 6], [40, 2], [9, 3]]) {
    const g1 = eprev.gammaFechado(n, m);
    const g2 = gammaAlpha(m / n);
    const d = Math.abs(g1 - g2);
    if (d > maxDif) maxDif = d;
    out(`${n} ${m} | ${(m / n).toFixed(6)} | ${g1.toFixed(10)} | ${g2.toFixed(10)} | ${d.toExponential(2)}`);
  }
  out(`max diferenca: ${maxDif.toExponential(2)}`);
  out('');

  out('== D2: gamma(alpha) numa grade de alpha (o nulo sem estrutura e gamma = 1) ==');
  out('alpha | gamma(alpha) | (1/2) log(1/alpha)');
  for (const al of [0.5, 0.45, 0.4, 1 / 3, 0.3, 0.25, 0.2, 0.15, 0.1, 0.05, 0.02, 0.01, 0.001]) {
    out(`${al.toFixed(6)} | ${gammaAlpha(al).toFixed(6)} | ${(0.5 * Math.log(1 / al)).toFixed(6)}`);
  }
  // onde gamma(alpha) cruza 1
  let lo = 0.01;
  let hi = 0.5;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (gammaAlpha(mid) > 1) lo = mid;
    else hi = mid;
  }
  out(`gamma(alpha) = 1 em alpha = ${lo.toFixed(6)} (bissecao em [0.01, 0.5]); acima disso gamma < 1, abaixo gamma > 1`);
  out('');

  // ---- crivo para os diagnosticos que contam ----
  const primos = cont.crivo(100000000);
  const piExato = (x) => cont.piDe(primos, Math.floor(x));
  out(`conferencia do crivo deste diagnostico: pi(10^8) = ${cont.piDe(primos, 100000000)} (tabela do papel: 5761455)`);
  out('');

  // ---- D3: os quatro pares de T-080 em k = 10^7: dispersao observada x prevista ----
  const pub = cont.lerTabelaPublicada(a['res-t080']);
  out('== D3: pares publicados em k = 10^7 — e*log(nk) observado, previsto, e a serie assintotica ==');
  out('n m | alpha | e_obs_pub | e_prev | e_obs*log(nk) | e_prev*log(nk) | gamma | gamma + <log^2 u>/log(nk)');
  const eo = [];
  const ep = [];
  for (const l of pub) {
    if (l.k !== 10000000) continue;
    const p = eprev.prever(l.n, l.m, l.k);
    const eobs = l.col3 - 1;
    eo.push(eobs);
    ep.push(p.e_prev);
    out(`${l.n} ${l.m} | ${(l.m / l.n).toFixed(4)} | ${eobs.toFixed(6)} | ${p.e_prev.toFixed(6)} | ${(eobs * p.log_N).toFixed(4)} | ${(p.e_prev * p.log_N).toFixed(4)} | ${p.gamma_fechado.toFixed(4)} | ${(p.gamma_fechado + p.log2_medio_numerico / p.log_N).toFixed(4)}`);
  }
  const disp = (v) => (Math.max(...v) - Math.min(...v)) / Math.min(...v);
  out(`dispersao (max-min)/min de e_obs_pub nos quatro pares: ${(100 * disp(eo)).toFixed(2)}%`);
  out(`dispersao (max-min)/min de e_prev nos quatro pares:    ${(100 * disp(ep)).toFixed(2)}%`);
  out('');

  // ---- D4: diagnostico (ii) com a variante R e a decomposicao, linhas publicadas fora do criterio ----
  out('== D4: linhas publicadas fora do criterio — variante li, variante R, e pi exato nos mesmos blocos ==');
  out('n m k | e_obs_pub | e_prev(li) | e_prev_R | e com pi exato nos blocos e no modelo p<=raiz | omega_obs | omega_prev(li) | omega_prev_R | omega com pi exato');
  for (const l of pub) {
    if (l.k === 10000000) continue;
    const p = eprev.prever(l.n, l.m, l.k);
    const ex = eprev.omegaPrevisto(l.n, l.m, l.k, piExato);
    out(`${l.n} ${l.m} ${l.k} | ${(l.col3 - 1).toFixed(6)} | ${p.e_prev.toFixed(6)} | ${p.e_prev_R_nao_criterio.toFixed(6)} | ${((ex.omega * p.log_N) / p.log_C - 1).toFixed(6)} | ${l.omega} | ${p.omega_prev_li.toFixed(1)} | ${p.omega_prev_R_nao_criterio.toFixed(1)} | ${ex.omega.toFixed(2)}`);
  }
  out('');

  // ---- D5: quanto do erro e li contra pi, e quanto e o modelo de p <= sqrt(N) ----
  out('== D5: decomposicao do erro de omega_prev nos pontos do contrato e extras ==');
  out('(pi exato nos blocos p>raiz reproduz omega_grande a menos de extremos; pi exato no modelo p<=raiz isola a heuristica de independencia)');
  out('n m k | omega_obs | omega_prev(li) | erro total | grande: prev(li)-obs | grande: pi_exato_nos_blocos-obs | pequeno: prev(li)-obs | pequeno: modelo_com_pi_exato-obs | pi(sqrt N)');
  const pontos = [];
  for (const l of pub) if (l.k === 10000000) pontos.push([l.n, l.m, l.k]);
  for (const arq of [a.previsao, a.extras]) {
    if (!arq) continue;
    for (const q of JSON.parse(fs.readFileSync(arq, 'utf8')).pontos) pontos.push([q.n, q.m, q.k]);
  }
  const semPequenos = [];
  for (const [n, m, k] of pontos) {
    const r = cont.contar(primos, n, m, k);
    const p = eprev.prever(n, m, k);
    const ex = eprev.omegaPrevisto(n, m, k, piExato);
    out(`${n} ${m} ${k} | ${r.omega} | ${p.omega_prev_li.toFixed(1)} | ${(p.omega_prev_li - r.omega).toFixed(1)} | ${(p.omega_prev_li_grande - r.omegaGrande).toFixed(1)} | ${(ex.grande - r.omegaGrande).toFixed(1)} | ${(p.omega_prev_li_pequeno - r.omegaPequeno).toFixed(1)} | ${(ex.pequeno - r.omegaPequeno).toFixed(1)} | ${r.piRaiz}`);
    semPequenos.push({ n, m, k, r, p });
  }
  out('');

  // ---- D6: o desfecho dependeu do tratamento de p <= sqrt(N)? ----
  out('== D6: a mesma comparacao SEM o termo de p <= sqrt(nk) (e_prev_so_p_maior_que_raiz_N, tambem pre-registrado) ==');
  out('n m k | e_obs | e_prev so p>raiz | |erro| | terco do erro do nulo | excede_terco');
  for (const { n, m, k, r, p } of semPequenos) {
    const eobs = r.eObs;
    const err = Math.abs(p.e_prev_so_p_maior_que_raiz_N - eobs);
    const terco = Math.abs(p.nulo_1_sobre_log_N - eobs) / 3;
    out(`${n} ${m} ${k} | ${eobs.toFixed(6)} | ${p.e_prev_so_p_maior_que_raiz_N.toFixed(6)} | ${err.toFixed(6)} | ${terco.toFixed(6)} | ${err > terco ? 'SIM' : 'nao'}`);
  }
  out('');

  // ---- D7: sinal do erro da variante li ----
  out('== D7: sinal de e_prev(li) - e_obs e de e_prev_R - e_obs nos mesmos pontos ==');
  out('n m k | e_prev(li) - e_obs | e_prev_R - e_obs');
  for (const { n, m, k, r, p } of semPequenos) {
    out(`${n} ${m} ${k} | ${(p.e_prev - r.eObs).toExponential(3)} | ${(p.e_prev_R_nao_criterio - r.eObs).toExponential(3)}`);
  }
}

module.exports = { gammaAlpha };

if (require.main === module) main(process.argv.slice(2));
