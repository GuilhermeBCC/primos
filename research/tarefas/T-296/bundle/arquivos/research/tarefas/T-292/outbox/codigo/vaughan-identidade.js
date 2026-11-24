// research-meta
// id: COD-T-292-VAUGHAN
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientista-t292)
// criado_em: 2026-11-23
//
// PRE-REGISTRO (gravado antes da primeira execucao).
//  Hipotese: a forma da identidade de Vaughan usada na prova de resultado.md (secao 3.1), com U = V,
//    para n > V:  Lambda(n) = A1(n) + A2(n) + s*A3(n),  s a determinar entre {+1,-1}, onde
//      A1(n) = sum_{b|n, b<=U} mu(b) log(n/b)
//      A2(n) = - sum_{bc|n, b<=U, c<=V} mu(b) Lambda(c)
//      A3(n) = sum_{b|n, b>U} mu(b) sum_{c | n/b, c>V} Lambda(c)
//  Predicao: existe um unico sinal s tal que |Lambda(n) - (A1+A2+s*A3)| < 1e-9 para todo n em (V, 40000], U=V em {3,5,10,20,30}.
//  Criterio de sucesso: erro maximo < 1e-9 para um s em todos os U; o outro sinal falha.
//  Criterio de morte: nenhum sinal serve (a forma que uso na prova estaria errada e a decomposicao tipo I/II cai).
//  Tambem confere os intervalos usados: em A3 com n <= 2D e U=V=D^(1/3), b e e=n/b ficam em (U, 2D/V] e (V, 2D/U].
//  Rigor: R2 (verificacao numerica de uma identidade exata; nao a prova).
//  Nao exercita: o argumento de que as ranges de type I/type II seguem; isso e leitura (resultado.md 3.1).

function principal() {
  const NMAX = 40000;
  // ground truth: pi(10^4)=1229 (tabela conhecida), sieve de primos e de mu, Lambda
  const spf = new Int32Array(NMAX + 1);
  for (let i = 2; i <= NMAX; i++) if (!spf[i]) for (let j = i; j <= NMAX; j += i) if (!spf[j]) spf[j] = i;
  let pi = 0; for (let i = 2; i <= 10000; i++) if (spf[i] === i) pi++;
  console.log(`ground truth: pi(10^4) = ${pi} (esperado 1229) ${pi === 1229 ? 'OK' : 'FALHA'}`);
  if (pi !== 1229) { process.exitCode = 1; return; }
  const mu = new Int8Array(NMAX + 1), Lam = new Float64Array(NMAX + 1);
  mu[1] = 1;
  for (let n = 2; n <= NMAX; n++) { let m = n, k = 0, sq = false; const p = spf[n]; while (m > 1) { const q = spf[m]; let e = 0; while (m % q === 0) { m /= q; e++; } if (e > 1) sq = true; k++; } mu[n] = sq ? 0 : (k % 2 ? -1 : 1);
    { let m2 = n; while (m2 % p === 0) m2 /= p; Lam[n] = m2 === 1 ? Math.log(p) : 0; } }
  const divisores = n => { const out = []; for (let d = 1; d * d <= n; d++) if (n % d === 0) { out.push(d); if (d * d !== n) out.push(n / d); } return out; };
  const resultados = {};
  for (const U of [3, 5, 10, 20, 30]) {
    const V = U; const erro = { '+1': 0, '-1': 0 };
    let n_testados = 0, bmax = 0, emax = 0;
    for (let n = V + 1; n <= NMAX; n++) {
      const dv = divisores(n);
      let A1 = 0; for (const b of dv) if (b <= U) A1 += mu[b] * Math.log(n / b);
      let A2 = 0; for (const b of dv) if (b <= U) for (const c of divisores(n / b)) if (c <= V) A2 -= mu[b] * Lam[c];
      let A3 = 0; for (const b of dv) if (b > U) { for (const c of divisores(n / b)) if (c > V) { A3 += mu[b] * Lam[c]; if (mu[b] * Lam[c] !== 0) { bmax = Math.max(bmax, b / (n / V)); emax = Math.max(emax, (n / b) / (n / U)); } } }
      for (const s of [1, -1]) erro[s > 0 ? '+1' : '-1'] = Math.max(erro[s > 0 ? '+1' : '-1'], Math.abs(Lam[n] - (A1 + A2 + s * A3)));
      n_testados++;
    }
    resultados[U] = erro;
    console.log(`U=V=${U}: n testados=${n_testados}  erro max com s=+1: ${erro['+1'].toExponential(3)}   com s=-1: ${erro['-1'].toExponential(3)}   (b <= n/V sempre: razao max ${bmax.toFixed(3)}; e <= n/U: razao max ${emax.toFixed(3)})`);
  }
  const bom = s => Object.values(resultados).every(r => r[s] < 1e-9);
  const sinal = bom('+1') ? '+1' : bom('-1') ? '-1' : null;
  console.log(sinal ? `\nRESULTADO: sinal s = ${sinal} (identidade confere em todos os U); o outro sinal falha` : '\nRESULTADO: nenhum sinal confere');
  if (!sinal) process.exitCode = 1;
}
if (require.main === module) principal();
module.exports = { principal };
