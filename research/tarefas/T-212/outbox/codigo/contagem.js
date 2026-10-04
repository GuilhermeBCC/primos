// research-meta
// id: T-212-codigo-contagem
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-04
// atualizado_em: 2026-10-04
//
// T-212 — contagem de obs na grade pre-registrada, com ground truth antes e nulo simulado.
// Ordem da saida (contrato de bundle/instrucoes.md): (0) sha256 da grade na PRIMEIRA linha;
// (1) ground truth; (2) reconferencia de E, V, pi(sqrt N) contra a grade; (3) nulo; (4) contagem
// e decisao; (5) diagnosticos fora do criterio.
//
// Uso (de dentro de outbox/):
//   node codigo/contagem.js --grade tabelas/grade_pre_registrada.json \
//     --t082 ../bundle/arquivos/research/tarefas/T-082/outbox \
//     --sementes 1000 > tabelas/contagem_saida.txt
'use strict';

const fs = require('fs');
const path = require('path');
const modelo = require('./modelo.js');

const { quoc, isqrt } = modelo;

// ---------- contagem exata: Legendre x Kummer primo a primo ----------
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

// devolve obs, E, V e o detalhe por primo (d = parcelas de Legendre)
function contarPonto(primos, n, m, k) {
  const N = n * k;
  const M = m * k;
  const R = N - M;
  modelo.conferirFaixa(N);
  const raiz = isqrt(N);
  let obs = 0;
  let E = 0;
  let V = 0;
  let piRaiz = 0;
  const porJ = {};
  const detalhe = [];
  for (let i = 0; i < primos.length; i++) {
    const p = primos[i];
    if (p > raiz) break;
    piRaiz++;
    const { J, fJ, P, d } = modelo.Pmodelo(N, M, R, p);
    let v = 0;
    for (const x of d) v += x;
    const vk = vKummer(M, R, p);
    if (v !== vk) throw new Error(`DIVERGENCIA Legendre x Kummer em (${n},${m},${k}) p=${p}: ${v} x ${vk}`);
    const divide = v > 0 ? 1 : 0;
    obs += divide;
    E += P;
    V += P * (1 - P);
    const chave = J >= 3 ? 'J>=3' : 'J=' + J;
    if (!porJ[chave]) porJ[chave] = { primos: 0, obs: 0, E: 0, V: 0 };
    porJ[chave].primos++;
    porJ[chave].obs += divide;
    porJ[chave].E += P;
    porJ[chave].V += P * (1 - P);
    detalhe.push({ p, J, fJ, P, d, divide });
  }
  return { n, m, k, N, raiz, piRaiz, obs, E, V, z: (obs - E) / Math.sqrt(V), porJ, detalhe };
}

// ---------- criterio ----------
const estrita = (v) => {
  let cresce = true;
  let decresce = true;
  for (let i = 1; i < v.length; i++) {
    if (!(v[i] > v[i - 1])) cresce = false;
    if (!(v[i] < v[i - 1])) decresce = false;
  }
  return cresce || decresce;
};
const naoEstrita = (v) => {
  let cresce = true;
  let decresce = true;
  for (let i = 1; i < v.length; i++) {
    if (v[i] < v[i - 1]) cresce = false;
    if (v[i] > v[i - 1]) decresce = false;
  }
  return cresce || decresce;
};
const naoDecrescente = (v) => v.every((x, i) => i === 0 || x >= v[i - 1]);
const estritamenteCrescente = (v) => v.every((x, i) => i === 0 || x > v[i - 1]);

const LEITURAS = {
  fixada_z_estrita_qualquer_direcao: (zs) => estrita(zs),
  alternativa_absz_nao_decrescente: (zs) => naoDecrescente(zs.map(Math.abs)),
  info_z_nao_estrita_qualquer_direcao: (zs) => naoEstrita(zs),
  info_absz_estritamente_crescente: (zs) => estritamenteCrescente(zs.map(Math.abs)),
};

// zPorK: Map k -> array de z na ordem crescente de n. pontoT082: indice a excluir no ramo A auxiliar
function avaliar(zPorK, zTodos, zSemT082) {
  const ramoA = Math.max(...zTodos.map(Math.abs)) < 2;
  const ramoA_semT082 = Math.max(...zSemT082.map(Math.abs)) < 2;
  const B = {};
  for (const [nome, f] of Object.entries(LEITURAS)) {
    let ks = 0;
    const porK = [];
    for (const [k, zs] of zPorK) {
      const ok = f(zs);
      porK.push([k, ok]);
      if (ok) ks++;
    }
    B[nome] = { ks_com_tendencia: ks, dispara: ks < 2, porK };
  }
  return { ramoA, ramoA_semT082, B };
}

// ---------- PRNG ----------
function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- leitura das tabelas congeladas de T-082 ----------
function lerD5(caminho) {
  const linhas = fs.readFileSync(caminho, 'utf8').split(/\r?\n/);
  const i0 = linhas.findIndex((l) => l.startsWith('== D5'));
  if (i0 < 0) throw new Error('bloco D5 nao encontrado');
  const out = [];
  for (let i = i0 + 3; i < linhas.length && linhas[i].trim() !== ''; i++) {
    const c = linhas[i].split('|').map((s) => s.trim());
    const [n, m, k] = c[0].split(/\s+/).map(Number);
    out.push({ n, m, k, pequeno_pi_exato_menos_obs: Number(c[7]), pi_raiz: Number(c[8]) });
  }
  return out;
}
function lerDiagI(caminho) {
  const linhas = fs.readFileSync(caminho, 'utf8').split(/\r?\n/);
  const out = [];
  for (let i = 0; i < linhas.length; i++) {
    if (!linhas[i].startsWith('-- diagnostico (i)')) continue;
    const k = linhas[i].includes('k = 10^7') ? 10000000 : 1000000;
    for (let j = i + 2; j < linhas.length && /^\d/.test(linhas[j]); j++) {
      const c = linhas[j].split('|').map((s) => s.trim());
      const [n, m] = c[0].split(/\s+/).map(Number);
      out.push({ n, m, k, pi_raiz: Number(c[1]), obs_pequeno: Number(c[2]), bloco: linhas[i].slice(0, 60) });
    }
  }
  return out;
}

// ---------- main ----------
function main(argv) {
  const a = {};
  for (let i = 0; i < argv.length; i += 2) a[argv[i].replace(/^--/, '')] = argv[i + 1];
  const out = (s) => process.stdout.write(s + '\n');
  const fmt = (x, d) => x.toFixed(d);

  // (0) digest da grade na primeira linha
  out(`sha256_LF(${a.grade}) = ${modelo.sha256LF(a.grade)}`);
  const grade = JSON.parse(fs.readFileSync(a.grade, 'utf8'));
  out(`sha256_LF(codigo/modelo.js) = ${modelo.sha256LF(path.join(__dirname, 'modelo.js'))}`);
  out(`sha256_LF(codigo/contagem.js) = ${modelo.sha256LF(__filename)}`);
  out(`node ${process.version}; inicio ${new Date().toISOString()}`);
  out('');

  // (1) ground truth
  const t0 = Date.now();
  const primos = modelo.crivo(100000000);
  const piDe = (x) => modelo.piDe(primos, x);
  out(`== GT1: pi(x) contra tabela (crivo ate 10^8; maior sqrt(N) da grade = ${isqrt(Math.max(...grade.pontos.map((p) => p.N)))}) ==`);
  let falhas = 0;
  for (const [x, esp] of [[10000, 1229], [100000, 9592], [1000000, 78498], [10000000, 664579], [100000000, 5761455]]) {
    const ob = piDe(x);
    if (ob !== esp) falhas++;
    out(`pi(${x}) esperado=${esp} obtido=${ob}  ${ob === esp ? 'OK' : 'FALHA'}`);
  }
  out(`(crivo em ${((Date.now() - t0) / 1000).toFixed(1)} s)`);
  out('');

  const eprev = require(path.resolve(a.t082, 'codigo', 'eprev.js'));
  out(`sha256_LF(eprev.js congelado de T-082) = ${modelo.sha256LF(path.resolve(a.t082, 'codigo', 'eprev.js'))}`);
  const piExato = (x) => piDe(Math.floor(x));

  out('== GT2: omega_p<=raiz obs de RES-T-082 secao 7.2 (dois blocos de diagnostico (i) de contagem_saida.txt congelado) ==');
  out('n m k | pi_raiz pub obtido | obs pub obtido');
  const diagI = lerDiagI(path.resolve(a.t082, 'tabelas', 'contagem_saida.txt'));
  for (const q of diagI) {
    const r = contarPonto(primos, q.n, q.m, q.k);
    const ok = r.obs === q.obs_pequeno && r.piRaiz === q.pi_raiz;
    if (!ok) falhas++;
    out(`${q.n} ${q.m} ${q.k} | ${q.pi_raiz} ${r.piRaiz} | ${q.obs_pequeno} ${r.obs}  ${ok ? 'OK' : 'FALHA'}`);
  }
  out(`pontos conferidos: ${diagI.length}`);
  out('');

  out('== GT3: bloco D5 de diagnostico_saida.txt congelado — pi(sqrt N) e "pequeno: modelo_com_pi_exato-obs" (convencao de D5: modelo - obs) ==');
  out('n m k | pi_raiz pub obtido | D5 pub | eprev.omegaPrevisto(piExato).pequeno - obs (tol 0.05) | soma direta E - obs (tol 2) | E_direta - pequeno_eprev');
  const d5 = lerD5(path.resolve(a.t082, 'tabelas', 'diagnostico_saida.txt'));
  let maxDifDireta = 0;
  for (const q of d5) {
    const r = contarPonto(primos, q.n, q.m, q.k);
    const ex = eprev.omegaPrevisto(q.n, q.m, q.k, piExato);
    const viaEprev = ex.pequeno - r.obs;
    const direta = r.E - r.obs;
    const ok1 = Math.abs(viaEprev - q.pequeno_pi_exato_menos_obs) <= 0.05 + 1e-9;
    const ok2 = Math.abs(direta - q.pequeno_pi_exato_menos_obs) <= 2;
    const ok3 = r.piRaiz === q.pi_raiz;
    if (!(ok1 && ok2 && ok3)) falhas++;
    maxDifDireta = Math.max(maxDifDireta, Math.abs(r.E - ex.pequeno));
    out(`${q.n} ${q.m} ${q.k} | ${q.pi_raiz} ${r.piRaiz} | ${q.pequeno_pi_exato_menos_obs} | ${fmt(viaEprev, 3)} ${ok1 ? 'OK' : 'FALHA'} | ${fmt(direta, 3)} ${ok2 ? 'OK' : 'FALHA'} | ${fmt(r.E - ex.pequeno, 4)}`);
  }
  out(`pontos conferidos: ${d5.length}; max |E_direta - pequeno_eprev(piExato)| = ${maxDifDireta.toFixed(4)}`);
  out('');

  out('== GT4: mecanismo independente — C(N,M) inteiro exato em BigInt, p | C por divisao, contra Legendre, todo p <= sqrt(N) ==');
  let casos = 0;
  let primosTestados = 0;
  for (const [n, m] of [[4, 1], [10, 1], [20, 1], [50, 1], [7, 3], [100, 1]]) {
    for (const k of [3, 7, 13, 20, 40]) {
      const N = n * k;
      const M = m * k;
      let C = 1n;
      for (let i = 1; i <= M; i++) C = (C * BigInt(N - M + i)) / BigInt(i);
      const r = contarPonto(primos, n, m, k);
      let obsBig = 0;
      for (const q of r.detalhe) {
        const divBig = C % BigInt(q.p) === 0n ? 1 : 0;
        obsBig += divBig;
        primosTestados++;
        if (divBig !== q.divide) {
          falhas++;
          out(`FALHA ${n} ${m} ${k} p=${q.p}: BigInt ${divBig} Legendre ${q.divide}`);
        }
      }
      casos++;
      if (k === 40) out(`${n} ${m} ${k} : N=${N} digitos(C)=${C.toString().length} obs_BigInt=${obsBig} obs_Legendre=${r.obs} ${obsBig === r.obs ? 'OK' : 'FALHA'}`);
    }
  }
  out(`casos (n,m,k): ${casos}; pares (caso, primo) testados: ${primosTestados}`);
  out('');
  out(`GROUND TRUTH: ${falhas === 0 ? 'TODAS AS CONFERENCIAS OK' : falhas + ' FALHAS — NENHUM RESULTADO ABAIXO VALE'}`);
  if (falhas) {
    process.exitCode = 1;
    return;
  }
  out('');

  // (2) reconferencia da grade
  out('== Reconferencia de E, V, pi(sqrt N) da grade pre-registrada (aborta se divergir) ==');
  const pontos = grade.pontos;
  const model = pontos.map((g) => modelo.modeloPonto(primos, g.n, g.m, g.k));
  for (let i = 0; i < pontos.length; i++) {
    const g = pontos[i];
    const r = model[i];
    if (r.piRaiz !== g.pi_raiz_N || Math.abs(r.E - g.E) > 1e-9 * g.E || Math.abs(r.V - g.V) > 1e-9 * g.V) throw new Error('grade diverge do recalculo em ' + JSON.stringify(g));
  }
  out(`${pontos.length} pontos: E, V e pi(sqrt N) recalculados = grade (tolerancia relativa 1e-9)`);
  out('');

  const NS = grade.ns;
  const KS = grade.ks;
  const idxT082 = pontos.findIndex((g) => g.n === 50 && g.k === 1000000);

  // (3) nulo: Bernoulli independentes de parametro P(p) nos mesmos primos
  const S = Number(a.sementes || 1000);
  out(`== NULO: ${S} sementes (mulberry32, sementes 1..${S}); obs* = soma de Bernoulli(P(p)) nos mesmos primos; z* = (obs* - E)/sqrt(V) ==`);
  const Ps = model.map((r) => {
    const v = [];
    const N = r.N;
    const M = r.M;
    const R = r.R;
    for (let i = 0; i < primos.length && primos[i] <= r.raiz; i++) v.push(modelo.Pmodelo(N, M, R, primos[i]).P);
    return Float64Array.from(v);
  });
  const zNulo = pontos.map(() => new Float64Array(S));
  const cont = { A: 0, A_semT082: 0 };
  const contB = Object.fromEntries(Object.keys(LEITURAS).map((nm) => [nm, 0]));
  const contMorte = Object.fromEntries(Object.keys(LEITURAS).map((nm) => [nm, 0]));
  const sub20 = { A: 0, A_semT082: 0, B: Object.fromEntries(Object.keys(LEITURAS).map((nm) => [nm, 0])), morte: Object.fromEntries(Object.keys(LEITURAS).map((nm) => [nm, 0])) };
  for (let s = 1; s <= S; s++) {
    const rnd = mulberry32(s);
    const zs = pontos.map((g, i) => {
      let o = 0;
      const P = Ps[i];
      for (let j = 0; j < P.length; j++) if (rnd() < P[j]) o++;
      const z = (o - model[i].E) / Math.sqrt(model[i].V);
      zNulo[i][s - 1] = z;
      return z;
    });
    const zPorK = new Map(KS.map((k) => [k, NS.map((n) => zs[pontos.findIndex((g) => g.n === n && g.k === k)])]));
    const av = avaliar(zPorK, zs, zs.filter((_, i) => i !== idxT082));
    if (av.ramoA) cont.A++;
    if (av.ramoA_semT082) cont.A_semT082++;
    if (s <= 20) {
      if (av.ramoA) sub20.A++;
      if (av.ramoA_semT082) sub20.A_semT082++;
    }
    for (const nm of Object.keys(LEITURAS)) {
      if (av.B[nm].dispara) contB[nm]++;
      if (av.B[nm].dispara || av.ramoA) contMorte[nm]++;
      if (s <= 20) {
        if (av.B[nm].dispara) sub20.B[nm]++;
        if (av.B[nm].dispara || av.ramoA) sub20.morte[nm]++;
      }
    }
  }
  out('n k | <z*> | sigma(z*) | min | max  (todas as sementes) || <z*> sigma min max (sementes 1..20)');
  const est = (v) => {
    const m = v.reduce((x, y) => x + y, 0) / v.length;
    const sd = Math.sqrt(v.reduce((x, y) => x + (y - m) ** 2, 0) / (v.length - 1));
    return [m, sd, Math.min(...v), Math.max(...v)];
  };
  pontos.forEach((g, i) => {
    const e = est(Array.from(zNulo[i]));
    const e20 = est(Array.from(zNulo[i].slice(0, 20)));
    out(`${g.n} ${g.k} | ${e.map((x) => fmt(x, 3)).join(' | ')} || ${e20.map((x) => fmt(x, 3)).join(' ')}`);
  });
  out(`frequencia com que o NULO sozinho dispara cada ramo (contagem / ${S}; entre parenteses, sementes 1..20 / 20):`);
  out(`  ramo A (max|z*| < 2 nos 12 pontos): ${cont.A}/${S} (${sub20.A}/20)`);
  out(`  ramo A auxiliar, sem o ponto n=50,k=10^6: ${cont.A_semT082}/${S} (${sub20.A_semT082}/20)`);
  for (const nm of Object.keys(LEITURAS)) out(`  ramo B, leitura ${nm}: ${contB[nm]}/${S} (${sub20.B[nm]}/20); morte (A ou B): ${contMorte[nm]}/${S} (${sub20.morte[nm]}/20)`);
  out(`  percentil extremo resolvivel com ${S} sementes: 1 - 1/${S}`);
  out('');

  // (4) contagem
  out('== CONTAGEM na grade pre-registrada (convencao z = (obs - E)/sqrt(V), obs - modelo) ==');
  out('n k N | pi(sqrt N) | obs | E | obs - E | sqrt(V) | z');
  const res = pontos.map((g) => contarPonto(primos, g.n, g.m, g.k));
  res.forEach((r) => out(`${r.n} ${r.k} ${r.N} | ${r.piRaiz} | ${r.obs} | ${fmt(r.E, 3)} | ${fmt(r.obs - r.E, 3)} | ${fmt(Math.sqrt(r.V), 3)} | ${fmt(r.z, 3)}`));
  const zs = res.map((r) => r.z);
  const zPorK = new Map(KS.map((k) => [k, NS.map((n) => res.find((r) => r.n === n && r.k === k).z)]));
  const av = avaliar(zPorK, zs, zs.filter((_, i) => i !== idxT082));
  out('');
  out(`RAMO A (morte se max|z| < 2 em todos os 12): max|z| = ${fmt(Math.max(...zs.map(Math.abs)), 3)} -> ${av.ramoA ? 'DISPARA' : 'nao dispara'}`);
  out(`RAMO A auxiliar, sem n=50,k=10^6: max|z| = ${fmt(Math.max(...zs.filter((_, i) => i !== idxT082).map(Math.abs)), 3)} -> ${av.ramoA_semT082 ? 'dispararia' : 'nao dispararia'}`);
  for (const [k, v] of zPorK) out(`  k=${k}: z em n=${NS.join(',')} -> ${v.map((x) => fmt(x, 3)).join(' , ')}`);
  for (const nm of Object.keys(LEITURAS)) {
    const b = av.B[nm];
    out(`RAMO B [${nm}]: k com tendencia = ${b.ks_com_tendencia} (${b.porK.map(([k, ok]) => k + ':' + (ok ? 'sim' : 'nao')).join(' ')}) -> ${b.dispara ? 'DISPARA' : 'nao dispara'}; criterio de morte (A ou B): ${av.ramoA || b.dispara ? 'DISPARA' : 'nao dispara'}`);
  }
  out('');

  // (5) diagnosticos
  out('== DIAG (ii): obs - E decomposto por faixa J (J=2: p em (N^(1/3), N^(1/2)]; J>=3 abaixo) ==');
  out('n k | J=2: primos obs E obs-E sqrt(V) z | J>=3: primos obs E obs-E sqrt(V) z');
  for (const r of res) {
    const c = (q) => (q ? `${q.primos} ${q.obs} ${fmt(q.E, 2)} ${fmt(q.obs - q.E, 2)} ${fmt(Math.sqrt(q.V), 2)} ${fmt((q.obs - q.E) / Math.sqrt(q.V), 3)}` : '-');
    out(`${r.n} ${r.k} | ${c(r.porJ['J=2'])} | ${c(r.porJ['J>=3'])}`);
  }
  out('');

  out('== DIAG (iii): a premissa da secao 2.3, medida na faixa J=2 ==');
  out('dt1 = k/p_i - k/p_{i+1} entre primos J=2 consecutivos (periodos de f atravessados na posicao 1); f tem estrutura fina de largura ~1/n no periodo (m=1)');
  out('n k | mediana dt1 | mediana n*dt1 | frac pares com n*dt1 < 1 | entre p com f_2=0: frac com carry na posicao 1 (modelo: 0.5) | P(d1 igual entre vizinhos com f_2=0) (independencia: 0.5)');
  for (const r of res) {
    const q = r.detalhe.filter((x) => x.J === 2);
    const dts = [];
    for (let i = 0; i + 1 < q.length; i++) dts.push(r.k / q[i].p - r.k / q[i + 1].p);
    dts.sort((x, y) => x - y);
    const med = dts[Math.floor(dts.length / 2)];
    const f0 = q.filter((x) => x.fJ === 0);
    const c1 = f0.filter((x) => x.d[0] === 1).length;
    let iguais = 0;
    let pares = 0;
    for (let i = 0; i + 1 < f0.length; i++) {
      pares++;
      if (f0[i].d[0] === f0[i + 1].d[0]) iguais++;
    }
    out(`${r.n} ${r.k} | ${med.toPrecision(4)} | ${(r.n * med).toPrecision(4)} | ${fmt(dts.filter((x) => r.n * x < 1).length / dts.length, 3)} | ${c1}/${f0.length} = ${fmt(c1 / f0.length, 4)} | ${iguais}/${pares} = ${fmt(iguais / pares, 4)}`);
  }
  out('');

  out('== DIAG (i): sensibilidade a k com n fixo (medicao adicional, fora da grade e do criterio) ==');
  out('n k | pi(sqrt N) | obs | E | obs - E | sqrt(V) | z');
  for (const k0 of KS) {
    for (const n of [50, 1000]) {
      for (const f of [0.8, 0.9, 1, 1.1, 1.25]) {
        const k = Math.round(k0 * f);
        const r = contarPonto(primos, n, 1, k);
        out(`${n} ${k} | ${r.piRaiz} | ${r.obs} | ${fmt(r.E, 3)} | ${fmt(r.obs - r.E, 3)} | ${fmt(Math.sqrt(r.V), 3)} | ${fmt(r.z, 3)}${f === 1 ? '  (ponto da grade)' : ''}`);
      }
    }
  }
  out('');
  out('== DIAG (i-b): varredura de 30 k log-espacados em [3*10^5, 3*10^6] por n da grade (fora do criterio) ==');
  out('n | <z> | sigma(z) | min | max | #(z<0)/30 | #(|z|>=2)/30');
  for (const n of NS) {
    const v = [];
    for (let i = 0; i < 30; i++) {
      const k = Math.round(300000 * Math.pow(10, i / 29));
      v.push(contarPonto(primos, n, 1, k).z);
    }
    const e = est(v);
    out(`${n} | ${e.map((x) => fmt(x, 3)).join(' | ')} | ${v.filter((x) => x < 0).length} | ${v.filter((x) => Math.abs(x) >= 2).length}`);
  }
  out('');
  out(`fim ${new Date().toISOString()}; ${((Date.now() - t0) / 1000).toFixed(1)} s desde o crivo`);
}

module.exports = { vKummer, contarPonto, avaliar, LEITURAS, mulberry32, lerD5, lerDiagI };

if (require.main === module) main(process.argv.slice(2));
