// research-meta
// id: T-082-codigo-contagem
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-02
// atualizado_em: 2026-10-02
//
// T-082 — contagem exata de omega(C(nk,mk)) e comparacao com a previsao pre-registrada.
//
// ORDEM DA SAIDA (a ordem e parte do criterio de morte):
//   linha 1: sha256 (convencao LF) do arquivo de previsao dos pares novos, ANTES de qualquer contagem;
//   linha 2: sha256 do arquivo de previsao dos pares extras (medicao adicional, fora do contrato);
//   depois: ground truth (aborta com rc=1 se qualquer conferencia falhar);
//   so entao: contagem dos pares novos e as tabelas dos ramos 1 e 2.
//
// Uso (de dentro de outbox/):
//   node codigo/contagem.js --previsao tabelas/previsao_pares_novos.json \
//        --extras tabelas/previsao_pares_extras.json \
//        --res-t080 ../bundle/arquivos/research/tarefas/T-080/outbox/resultado.md \
//        > tabelas/contagem_saida.txt
'use strict';

const fs = require('fs');
const crypto = require('crypto');
const path = require('path');
const eprev = require('./eprev.js');

// ---------- utilidades ----------
function sha256LF(caminho) {
  const bruto = fs.readFileSync(caminho);
  const lf = Buffer.from(bruto.toString('latin1').replace(/\r\n/g, '\n'), 'latin1');
  return crypto.createHash('sha256').update(lf).digest('hex');
}

// crivo so de impares, por bits, ate lim (inclusive)
function crivo(lim) {
  const metade = Math.floor((lim - 1) / 2); // indice i <-> impar 2i+1, i>=1
  const bits = new Uint8Array((metade >> 3) + 1);
  const raiz = Math.floor(Math.sqrt(lim));
  for (let i = 1; 2 * i + 1 <= raiz; i++) {
    if (bits[i >> 3] & (1 << (i & 7))) continue;
    const p = 2 * i + 1;
    for (let j = (p * p - 1) / 2; j <= metade; j += p) bits[j >> 3] |= 1 << (j & 7);
  }
  let conta = lim >= 2 ? 1 : 0;
  for (let i = 1; i <= metade; i++) if (!(bits[i >> 3] & (1 << (i & 7)))) conta++;
  const primos = new Uint32Array(conta);
  let q = 0;
  if (lim >= 2) primos[q++] = 2;
  for (let i = 1; i <= metade; i++) if (!(bits[i >> 3] & (1 << (i & 7)))) primos[q++] = 2 * i + 1;
  return primos;
}

// pi(x) por busca binaria na lista
function piDe(primos, x) {
  let lo = 0;
  let hi = primos.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (primos[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

const quoc = (a, p) => (a - (a % p)) / p; // floor(a/p) em inteiros exatos

// mecanismo A (Legendre): v_p = sum_j floor(N/p^j) - floor(M/p^j) - floor(R/p^j); devolve tambem a parcela j=1
function vLegendre(N, M, R, p) {
  let v = 0;
  let pj = p;
  let j1 = 0;
  let primeiro = true;
  while (pj <= N) {
    const d = quoc(N, pj) - quoc(M, pj) - quoc(R, pj);
    if (primeiro) {
      j1 = d;
      primeiro = false;
    }
    v += d;
    pj *= p;
  }
  return { v, j1 };
}

// mecanismo B (Kummer): numero de carries ao somar M + R na base p, digito a digito
function vKummer(M, R, p) {
  let a = M;
  let b = R;
  let carry = 0;
  let c = 0;
  while (a > 0 || b > 0 || carry) {
    const s = (a % p) + (b % p) + carry;
    carry = s >= p ? 1 : 0;
    c += carry;
    a = quoc(a, p);
    b = quoc(b, p);
  }
  return c;
}

// contagem exata num ponto; os dois mecanismos sao comparados primo a primo
function contar(primos, n, m, k) {
  const N = n * k;
  const M = m * k;
  const R = N - M;
  const raiz = Math.floor(Math.sqrt(N));
  let omega = 0;
  let omegaGrande = 0; // p > sqrt(N)
  let omegaPequeno = 0; // p <= sqrt(N)
  let soPorPotencia = 0; // p | C sem carry na posicao 1 (so por j >= 2)
  let Omega = 0;
  let logCLegendre = 0;
  let piN = 0;
  let piRaiz = 0;
  for (let i = 0; i < primos.length; i++) {
    const p = primos[i];
    if (p > N) break;
    piN++;
    if (p <= raiz) piRaiz++;
    const { v, j1 } = vLegendre(N, M, R, p);
    const vk = vKummer(M, R, p);
    if (v !== vk) throw new Error(`DIVERGENCIA Legendre x Kummer em (n,m,k)=(${n},${m},${k}), p=${p}: ${v} x ${vk}`);
    if (v > 0) {
      omega++;
      Omega += v;
      logCLegendre += v * Math.log(p);
      if (p > raiz) omegaGrande++;
      else {
        omegaPequeno++;
        if (j1 === 0) soPorPotencia++;
      }
    }
  }
  const logCStirling = eprev.lnBinomial(N, M);
  const logN = Math.log(N);
  return {
    n, m, k, N, omega, Omega, omegaGrande, omegaPequeno, soPorPotencia, piN, piRaiz,
    logCLegendre, logCStirling, logN,
    eObs: (omega * logN) / logCStirling - 1,
    nulo: 1 / logN,
  };
}

// ---------- ground truth por mecanismo independente: binomial exato em BigInt, fatorado por divisao ----------
function binomialExato(N, M) {
  let c = 1n;
  for (let i = 1n; i <= BigInt(M); i++) c = (c * (BigInt(N) - BigInt(M) + i)) / i;
  return c;
}
function omegaPorFatoracao(c) {
  let w = 0;
  let d = 2n;
  let x = c;
  while (x > 1n) {
    if (x % d === 0n) {
      w++;
      while (x % d === 0n) x /= d;
    }
    d += 1n;
    if (d > 100000n) throw new Error('fatoracao por divisao passou do teto');
  }
  return w;
}
function omegaLegendrePequeno(primos, N, M) {
  let w = 0;
  for (let i = 0; i < primos.length && primos[i] <= N; i++) if (vLegendre(N, M, N - M, primos[i]).v > 0) w++;
  return w;
}

// ---------- leitura da tabela publicada (RES-T-080 secao 3.3) do arquivo congelado ----------
function lerTabelaPublicada(caminho) {
  const txt = fs.readFileSync(caminho, 'utf8');
  const ini = txt.indexOf('### 3.3');
  const fim = txt.indexOf('### 3.4');
  if (ini < 0 || fim < 0) throw new Error('secao 3.3 nao encontrada em ' + caminho);
  const sup = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
  const dec = (s) => Number(s.replace(/\*/g, '').replace(',', '.').trim());
  const linhas = [];
  let par = null;
  for (const l of txt.slice(ini, fim).split('\n')) {
    if (!l.startsWith('|')) continue;
    const c = l.split('|').slice(1, -1).map((x) => x.trim());
    if (c.length !== 6) continue;
    const mk = c[2].match(/^10(.)$/);
    if (!mk || !(mk[1] in sup)) continue; // cabecalho ou separador
    const mp = c[0].match(/^\((\d+),(\d+)\)$/);
    if (mp) par = [Number(mp[1]), Number(mp[2])];
    if (!par) throw new Error('linha de continuacao sem par: ' + l);
    linhas.push({
      n: par[0], m: par[1], k: 10 ** sup[mk[1]],
      omega: Number(c[3].replace(/[^0-9]/g, '')),
      logCsobreK_txt: c[4].replace(/\*/g, '').trim(), col3_txt: c[5].replace(/\*/g, '').trim(),
      logCsobreK: dec(c[4]), col3: dec(c[5]),
    });
  }
  return linhas;
}

const f6 = (x) => x.toFixed(6);
const f6v = (x) => x.toFixed(6).replace('.', ',');
const e3 = (x) => x.toExponential(3);

function linhaComparacao(obs, eObs, prev) {
  const errPrev = Math.abs(prev.e_prev - eObs);
  const errNulo = Math.abs(prev.nulo_1_sobre_log_N - eObs);
  const errR = Math.abs(prev.e_prev_R_nao_criterio - eObs);
  return {
    eObs, ePrev: prev.e_prev, nulo: prev.nulo_1_sobre_log_N, errPrev, errNulo, terco: errNulo / 3,
    razao: errPrev / errNulo, nuloRelativo: errNulo / eObs, discriminante: errNulo > 0.01 * eObs,
    excede: errPrev > errNulo / 3, ePrevR: prev.e_prev_R_nao_criterio, errR, excedeR: errR > errNulo / 3,
  };
}

function main(argv) {
  const a = {};
  for (let i = 0; i < argv.length; i += 2) a[argv[i].replace(/^--/, '')] = argv[i + 1];
  if (!a.previsao || !a['res-t080']) {
    process.stderr.write('uso: node contagem.js --previsao F.json [--extras G.json] --res-t080 resultado-T-080.md\n');
    process.exitCode = 2;
    return;
  }
  const out = (s) => process.stdout.write(s + '\n');
  const t0 = Date.now();

  // ===== linha 1: digest do pre-registro, antes de qualquer contagem =====
  out(`sha256_LF(${path.basename(a.previsao)}) = ${sha256LF(a.previsao)}`);
  out(`sha256_LF(${a.extras ? path.basename(a.extras) : '(sem extras)'}) = ${a.extras ? sha256LF(a.extras) : '-'}`);
  out(`sha256_LF(RES-T-080 congelado) = ${sha256LF(a['res-t080'])}`);
  out(`sha256_LF(eprev.js) = ${sha256LF(path.join(__dirname, 'eprev.js'))}`);
  out(`node ${process.version}; inicio ${new Date().toISOString()}`);
  out('');

  // ===== ground truth 1: pi(x) contra valor tabelado (papel secao 3), cobrindo o maior primo usado =====
  const LIM = 100000000;
  const primos = crivo(LIM);
  out('== GROUND TRUTH 1: pi(x) contra tabela do papel (crivo ate 10^8; maior nk usado = 10^8) ==');
  let ok = true;
  for (const [x, esperado] of [[1000000, 78498], [10000000, 664579], [100000000, 5761455]]) {
    const obtido = piDe(primos, x);
    const bom = obtido === esperado;
    ok = ok && bom;
    out(`pi(${x}) esperado=${esperado} obtido=${obtido}  ${bom ? 'OK' : 'FALHOU'}`);
  }
  if (!ok) {
    out('ABORTADO: ground truth 1 falhou; nenhum resultado deste programa vale.');
    process.exitCode = 1;
    return;
  }
  out('');

  // ===== ground truth 2: omega de binomiais pequenos NAO CENTRAIS por mecanismo independente =====
  out('== GROUND TRUTH 2: omega(C(nk,mk)) pequeno, inteiro exato fatorado por divisao x maquinaria de Legendre ==');
  out('n m k : C(nk,mk)  omega_fatoracao  omega_legendre');
  let casos = 0;
  for (const [n, m] of [[3, 1], [5, 2], [10, 3], [4, 1], [7, 3], [20, 1], [50, 1], [100, 1], [100, 49]]) {
    for (const k of [1, 2, 3, 5, 8]) {
      const N = n * k;
      const M = m * k;
      if (M > 60 && n < 100) continue;
      if (n === 100 && m === 49 && k > 2) continue;
      const c = binomialExato(N, M);
      const wf = omegaPorFatoracao(c);
      const wl = omegaLegendrePequeno(primos, N, M);
      const bom = wf === wl;
      ok = ok && bom;
      casos++;
      const cs = c.toString();
      out(`${n} ${m} ${k} : ${cs.length > 40 ? cs.slice(0, 20) + '...(' + cs.length + ' digitos)' : cs}  ${wf}  ${wl}  ${bom ? 'OK' : 'FALHOU'}`);
    }
  }
  out(`casos conferidos: ${casos}`);
  if (!ok) {
    out('ABORTADO: ground truth 2 falhou; nenhum resultado deste programa vale.');
    process.exitCode = 1;
    return;
  }
  out('');

  // ===== ground truth 3: reproduzir as colunas publicadas de RES-T-080 secao 3.3 =====
  out('== GROUND TRUTH 3: colunas publicadas de RES-T-080 secao 3.3, lidas do arquivo congelado ==');
  const pub = lerTabelaPublicada(a['res-t080']);
  out(`linhas lidas da tabela publicada: ${pub.length}`);
  out('n m k : omega_pub omega_obtido | logC/k_pub logC/k_obtido | col3_pub col3_obtido | |logC_Legendre-logC_Stirling|/logC');
  const contPub = [];
  let maxDifLogC = 0;
  for (const l of pub) {
    const r = contar(primos, l.n, l.m, l.k);
    const difLogC = Math.abs(r.logCLegendre - r.logCStirling) / r.logCStirling;
    if (difLogC > maxDifLogC) maxDifLogC = difLogC;
    const b1 = r.omega === l.omega;
    const b2 = f6v(r.logCStirling / l.k) === l.logCsobreK_txt;
    const b3 = f6v(r.eObs + 1) === l.col3_txt;
    const bom = b1 && b2 && b3 && difLogC < 1e-9;
    ok = ok && bom;
    contPub.push({ pub: l, obs: r });
    out(`${l.n} ${l.m} ${l.k} : ${l.omega} ${r.omega} | ${l.logCsobreK_txt} ${f6v(r.logCStirling / l.k)} | ${l.col3_txt} ${f6v(r.eObs + 1)} | ${e3(difLogC)}  ${bom ? 'OK' : 'FALHOU'}`);
  }
  out(`max |logC_Legendre - logC_Stirling|/logC nas linhas publicadas: ${e3(maxDifLogC)}`);
  if (!ok || pub.length !== 11) {
    out('ABORTADO: ground truth 3 falhou; nenhum resultado deste programa vale.');
    process.exitCode = 1;
    return;
  }
  out('Legendre x Kummer: zero divergencias primo a primo em todas as linhas acima (divergencia aborta).');
  out('');

  // ===== ramo 1: quatro pares publicados em k = 10^7 =====
  out('== RAMO 1: pares publicados em k = 10^7; e_obs = coluna 3 publicada - 1 (lida do arquivo congelado) ==');
  out('n m | e_prev | e_obs_pub | |e_prev-e_obs| | nulo 1/log(nk) | |nulo-e_obs| | terco_do_erro_do_nulo | razao | excede_terco | e_prev_R(nao-criterio) | |e_prev_R-e_obs| | e_obs_recontado');
  let excedem1 = 0;
  const ramo1 = [];
  for (const { pub: l, obs: r } of contPub) {
    if (l.k !== 10000000) continue;
    const prev = eprev.prever(l.n, l.m, l.k);
    const c = linhaComparacao(r, l.col3 - 1, prev);
    if (c.excede) excedem1++;
    ramo1.push({ n: l.n, m: l.m, ...c });
    out(`${l.n} ${l.m} | ${f6(c.ePrev)} | ${f6(c.eObs)} | ${f6(c.errPrev)} | ${f6(c.nulo)} | ${f6(c.errNulo)} | ${f6(c.terco)} | ${c.razao.toFixed(4)} | ${c.excede ? 'SIM' : 'nao'} | ${f6(c.ePrevR)} | ${f6(c.errR)} | ${r.eObs.toFixed(9)}`);
  }
  out(`pares publicados em que |e_prev - e_obs| supera um terco do erro do nulo: ${excedem1} de ${ramo1.length}`);
  out(`RAMO 1 ${excedem1 >= 2 ? 'DISPAROU' : 'nao disparou'} (dispara com 2 ou mais)`);
  out('');

  // ===== diagnostico (ii): linhas publicadas fora do criterio =====
  out('== DIAGNOSTICO (ii): e_prev nas linhas publicadas que NAO entram no criterio ==');
  out('n m k | e_prev | e_obs_pub | |e_prev-e_obs| | |nulo-e_obs| | razao | excede_terco');
  for (const { pub: l } of contPub) {
    if (l.k === 10000000) continue;
    const prev = eprev.prever(l.n, l.m, l.k);
    const c = linhaComparacao(null, l.col3 - 1, prev);
    out(`${l.n} ${l.m} ${l.k} | ${f6(c.ePrev)} | ${f6(c.eObs)} | ${f6(c.errPrev)} | ${f6(c.errNulo)} | ${c.razao.toFixed(4)} | ${c.excede ? 'SIM' : 'nao'}`);
  }
  out('');

  // ===== contagem dos pares novos (ramo 2) =====
  function ramoNovo(titulo, arquivo, contratual) {
    const doc = JSON.parse(fs.readFileSync(arquivo, 'utf8'));
    out(`== ${titulo}: previsao lida de ${path.basename(arquivo)} (sha256_LF ${sha256LF(arquivo)}) ==`);
    out('n m k | omega | pi(nk) | log C | e_obs | e_prev | |e_prev-e_obs| | nulo | |nulo-e_obs| | terco | razao | nulo_erra_relativo_a_e_obs | discriminante | excede_terco | e_prev_R(nao-criterio) | |e_prev_R-e_obs|');
    const linhas = [];
    for (const prev of doc.pontos) {
      const r = contar(primos, prev.n, prev.m, prev.k);
      const c = linhaComparacao(r, r.eObs, prev);
      linhas.push({ prev, r, c });
      out(`${prev.n} ${prev.m} ${prev.k} | ${r.omega} | ${r.piN} | ${r.logCStirling.toFixed(3)} | ${r.eObs.toFixed(9)} | ${prev.e_prev.toFixed(9)} | ${c.errPrev.toFixed(9)} | ${c.nulo.toFixed(9)} | ${c.errNulo.toFixed(9)} | ${c.terco.toFixed(9)} | ${c.razao.toFixed(4)} | ${(100 * c.nuloRelativo).toFixed(2)}% | ${c.discriminante ? 'SIM' : 'nao'} | ${c.excede ? 'SIM' : 'nao'} | ${c.ePrevR.toFixed(9)} | ${c.errR.toFixed(9)}`);
    }
    const disc = linhas.filter((x) => x.c.discriminante);
    const exc = disc.filter((x) => x.c.excede);
    out(`pares discriminantes (nulo erra mais de 1% de e_obs): ${disc.length} de ${linhas.length}`);
    out(`discriminantes em que a previsao erra mais de um terco do erro do nulo: ${exc.length}`);
    if (contratual) {
      if (disc.length < 3) out('RAMO 2: FALHA POR FALTA DE PODER (menos de 3 discriminantes)');
      else out(`RAMO 2 ${exc.length >= 2 ? 'DISPAROU' : 'nao disparou'} (dispara com 2 ou mais discriminantes excedendo)`);
    } else out('(medicao adicional, fora do contrato: nao decide ramo nenhum)');
    out('');
    out(`-- diagnostico (i) de ${titulo}: p <= sqrt(nk) e potencias de primo --`);
    out('n m | pi(sqrt(nk)) | omega_p<=raiz obs | prev | omega_p>raiz obs | prev(li) | so_por_potencia(j>=2) | contrib. de p<=raiz a e | contrib. so_por_potencia a e | erro do modelo p<=raiz em e | erro de li nos blocos p>raiz em e | Omega - omega');
    for (const { prev, r } of linhas) {
      const u = r.logN / r.logCStirling; // um primo a mais vale u em e
      out(`${prev.n} ${prev.m} | ${r.piRaiz} | ${r.omegaPequeno} | ${prev.omega_prev_li_pequeno.toFixed(1)} | ${r.omegaGrande} | ${prev.omega_prev_li_grande.toFixed(1)} | ${r.soPorPotencia} | ${e3(r.omegaPequeno * u)} | ${e3(r.soPorPotencia * u)} | ${e3((prev.omega_prev_li_pequeno - r.omegaPequeno) * u)} | ${e3((prev.omega_prev_li_grande - r.omegaGrande) * u)} | ${r.Omega - r.omega}`);
    }
    out('');
    return linhas;
  }
  ramoNovo('RAMO 2 — PARES NOVOS DO CONTRATO', a.previsao, true);
  if (a.extras) ramoNovo('MEDICAO ADICIONAL — PARES EXTRAS', a.extras, false);

  // ===== o mesmo diagnostico (i) para os quatro pares publicados em k = 10^7 =====
  out('-- diagnostico (i) dos pares publicados em k = 10^7 --');
  out('n m | pi(sqrt(nk)) | omega_p<=raiz obs | prev | omega_p>raiz obs | prev(li) | so_por_potencia(j>=2) | contrib. de p<=raiz a e | erro do modelo p<=raiz em e | erro de li nos blocos p>raiz em e');
  for (const { pub: l, obs: r } of contPub) {
    if (l.k !== 10000000) continue;
    const prev = eprev.prever(l.n, l.m, l.k);
    const u = r.logN / r.logCStirling;
    out(`${l.n} ${l.m} | ${r.piRaiz} | ${r.omegaPequeno} | ${prev.omega_prev_li_pequeno.toFixed(1)} | ${r.omegaGrande} | ${prev.omega_prev_li_grande.toFixed(1)} | ${r.soPorPotencia} | ${e3(r.omegaPequeno * u)} | ${e3((prev.omega_prev_li_pequeno - r.omegaPequeno) * u)} | ${e3((prev.omega_prev_li_grande - r.omegaGrande) * u)}`);
  }
  out('');
  out(`tempo de parede total: ${((Date.now() - t0) / 1000).toFixed(1)} s (informativo; nao e criterio)`);
}

module.exports = { sha256LF, crivo, piDe, vLegendre, vKummer, contar, binomialExato, omegaPorFatoracao, lerTabelaPublicada, linhaComparacao };

if (require.main === module) main(process.argv.slice(2));
