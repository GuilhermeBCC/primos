#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-297.codigo.decomposicao-sq-sf
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-10
// atualizado_em: 2026-12-10
// executor: sub-orq1210-i
// comando: node decomposicao-sq-sf.js
//
// PRE-REGISTRO (escrito antes de qualquer execucao deste script).
//
// Objeto. Multinomial N!/prod_j x_j!, x_j = theta_j N, theta_j = r_j/m, soma r_j = m, N = m t.
//   v_p = soma_{i>=1} ( floor(N/p^i) - soma_j floor(x_j/p^i) ),  p primo <= sqrt N.
//   S_smooth = soma v_p ln p;  S_sq = soma 2 floor(v_p/2) ln p;  S_sf = soma (v_p mod 2) ln p.
//   Identidade exata S_smooth = S_sq + S_sf (verificada no output, por amostra).
//
// Hipoteses da TAREFA (a letra de tarefa.md):
//   H_sq : S_sq/sqrt N -> -zeta(1/2) (soma_j sqrt(theta_j) - 1).
//   H_sf : S_sf/sqrt N converge (a tarefa pergunta se o limite e o analogo de (k-1)/2).
// Hipotese DERIVADA por mim, heuristica, nao e prova (rotulada H_fase): se a fase N/p mod m e
//   equidistribuida (e o que H1 de C-113 afirma, na media pesada por ln p), a parcela i=1 de v_p e
//   g(u) = floor(u) - soma_j floor(theta_j u), u uniforme em [0,m). Entao
//   P_sf(theta) := E[g(u) mod 2] e o limite de S_sf/sqrt N SE a paridade de v_p for a de g1(p),
//   e H_sq' := C_inf - P_sf, com C_inf = (k-1)/2 - zeta(1/2)(soma sqrt(theta_j) - 1) (C-113).
//   Para k=2, g em {0,1}, P_sf = 1/2 = (k-1)/2 e H_sq' = H_sq. Para k>=3, P_sf pode diferir de (k-1)/2
//   (ex.: central k=3, g uniforme em {0,1,2}, P_sf = 1/3 contra 1). A medida decide entre H_sf-literal
//   [(k-1)/2], H_fase [P_sf] e nenhuma. P_sf e calculado abaixo por integracao exata de g sobre um
//   periodo (pontos de salto m*i/r_j; g constante entre saltos, avaliado no ponto medio).
// Criterio de sucesso (por caso, N >= 1e13): erro relativo da media de 20 amostras contra a previsao
//   < 3 % e erro nao crescente em log-log (inclinacao de ln|erro| contra ln N, minimos quadrados nas
//   5 escalas, < 0).
// Criterio de morte (DA TAREFA, a letra): em N >= 1e13, S_sq/sqrt N a mais de 3 % de H_sq em algum caso
//   com erro nao decrescente em log-log (inclinacao >= 0), OU S_sf/sqrt N nao convergir (aqui: desvio
//   padrao entre amostras nao cai com N, ou media se afasta da escala anterior em mais de 1 %).
//   Disparou em qualquer caso => o executor declara que disparou; quem pratica a transicao terminal
//   e o revisor-critico.
// Controle nulo (sec. 4 do papel): mesma contagem, mas para cada primo p a fase do primeiro termo e
//   sorteada: N_p = m (t + floor(U 2p)), U uniforme, o que muda N/p por ate 2m (fase uniforme) e N/p^2
//   por menos de 2m/p (parcelas i>=2 preservadas em media). Se S_sf/sqrt N do nulo coincidir com o
//   real, a constante e propriedade da fase equidistribuida e nao da aritmetica fina.
// Rigor pretendido: R1 (numerico, 5 escalas, 20 amostras por escala, seed 297, mulberry32).
// Predicao registrada: k=2 passa H_sq e H_sf literal; k>=3 central e 1:2:4 contrariam H_sf literal
//   [(k-1)/2] e H_sq, e seguem H_fase.
"use strict";

function principal() {
  const t0 = Date.now();
  const LIM = 15_000_000;
  const sieve = new Uint8Array(LIM + 1);
  const primes = [];
  for (let i = 2; i <= LIM; i += 1) {
    if (!sieve[i]) { primes.push(i); for (let j = i * i; j <= LIM; j += i) sieve[j] = 1; }
  }
  function piDe(x) { let lo = 0, hi = primes.length; while (lo < hi) { const m = (lo + hi) >> 1; if (primes[m] <= x) lo = m + 1; else hi = m; } return lo; }
  let gtOk = true;
  for (const [x, pi] of [[1e6, 78498], [1e7, 664579]]) {
    const got = piDe(x); const ok = got === pi; gtOk = gtOk && ok;
    console.log(`ground truth pi(${x}) = ${got} esperado ${pi} ${ok ? "OK" : "FALHOU"}`);
  }
  function zeta(s, M = 1000) {
    let t = 0;
    for (let k = 1; k < M; k += 1) t += Math.pow(k, -s);
    t += Math.pow(M, 1 - s) / (s - 1) + 0.5 * Math.pow(M, -s) + (s / 12) * Math.pow(M, -s - 1)
      - (s * (s + 1) * (s + 2) / 720) * Math.pow(M, -s - 3)
      + (s * (s + 1) * (s + 2) * (s + 3) * (s + 4) / 30240) * Math.pow(M, -s - 5);
    return t;
  }
  const z2 = zeta(2), z2ref = Math.PI * Math.PI / 6, z12 = zeta(0.5), z12tab = -1.4603545088095868;
  console.log(`controle zeta(2) = ${z2.toPrecision(15)} contra pi^2/6 = ${z2ref.toPrecision(15)} |dif| = ${Math.abs(z2 - z2ref).toExponential(2)}`);
  console.log(`zeta(1/2) calculada = ${z12.toPrecision(15)} contra tabelado ${z12tab} |dif| = ${Math.abs(z12 - z12tab).toExponential(2)}`);
  if (!gtOk || Math.abs(z2 - z2ref) > 1e-12 || Math.abs(z12 - z12tab) > 1e-9) { console.log("GROUND TRUTH FALHOU: nenhum resultado abaixo vale"); process.exit(1); }

  function fl(a, b) { return (a - (a % b)) / b; }
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const rnd = mulberry32(297);

  // casos: r = proporcoes inteiras; theta_j = r_j / m
  const casos = [
    { nome: "binom 1:1 (theta=1/2)", r: [1, 1] },
    { nome: "binom 2:3 (theta=2/5)", r: [2, 3] },
    { nome: "binom 3:4 (theta=3/7)", r: [3, 4] },
    { nome: "binom 1:2 (theta=1/3)", r: [1, 2] },
    { nome: "binom 1:9 (theta=1/10)", r: [1, 9] },
    { nome: "central k=3", r: [1, 1, 1] },
    { nome: "central k=4", r: [1, 1, 1, 1] },
    { nome: "central k=6", r: [1, 1, 1, 1, 1, 1] },
    { nome: "multinomial 1:2:4", r: [1, 2, 4] },
  ];
  for (const c of casos) {
    c.m = c.r.reduce((a, b) => a + b, 0); c.k = c.r.length;
    c.cinf = (c.k - 1) / 2 - z12 * (c.r.reduce((a, b) => a + Math.sqrt(b / c.m), 0) - 1);
    c.hsq = -z12 * (c.r.reduce((a, b) => a + Math.sqrt(b / c.m), 0) - 1);
    c.hsfLiteral = (c.k - 1) / 2;
    // P_sf: integral exata de g(u) mod 2 sobre [0,m) / m
    const pts = new Set([0, c.m]);
    for (const rj of c.r) for (let i = 0; i <= rj; i += 1) pts.add(c.m * i / rj);
    for (let i = 0; i <= c.m; i += 1) pts.add(i);
    const xs = [...pts].sort((a, b) => a - b);
    let acc = 0, mediag = 0;
    for (let a = 0; a + 1 < xs.length; a += 1) {
      const w = xs[a + 1] - xs[a]; if (w <= 1e-12) continue; const u = (xs[a] + xs[a + 1]) / 2;
      let g = Math.floor(u); for (const rj of c.r) g -= Math.floor(rj * u / c.m);
      acc += w * (g % 2); mediag += w * g;
    }
    c.psf = acc / c.m; c.mediag = mediag / c.m; c.hsqAlt = c.cinf - c.psf;
  }

  function medir(c, t, nulo) {
    const N = c.m * t; let r = Math.floor(Math.sqrt(N)); while ((r + 1) * (r + 1) <= N) r += 1; while (r * r > N) r -= 1;
    let smooth = 0, sq = 0, sf = 0;
    for (let k = 0; k < primes.length; k += 1) {
      const p = primes[k]; if (p > r) break;
      let tt = t;
      if (nulo) tt = t + Math.floor(rnd() * 2 * p);
      const NN = c.m * tt;
      // parcela i=1 com fase sorteada (tt); parcelas i>=2 com t original (o N dos termos de ordem superior)
      let v = 0, q = p, first = true;
      while (q <= N) {
        let g;
        if (nulo && first) { g = fl(NN, q); for (const rj of c.r) g -= fl(rj * tt, q); }
        else { g = fl(N, q); for (const rj of c.r) g -= fl(rj * t, q); }
        first = false; v += g; q *= p;
      }
      const lp = Math.log(p);
      smooth += v * lp; sq += 2 * Math.floor(v / 2) * lp; sf += (v % 2) * lp;
    }
    return { N, rootN: Math.sqrt(N), smooth, sq, sf };
  }

  // validacao do contador: v_p de binomial por Legendre contra contagem direta de carries (Kummer), caso 1:1, N=2t <= 6000
  function vKummer(n, p) { let carries = 0, cr = 0, a = n; while (a > 0 || cr > 0) { const d = a % p; const s = 2 * d + cr; if (s >= p) { carries += 1; cr = 1; } else cr = 0; a = Math.floor(a / p); } return carries; }
  let discord = 0;
  for (let n = 1; n <= 3000; n += 1) {
    const N = 2 * n;
    for (const p of primes) { if (p > N) break; let v = 0, q = p; while (q <= N) { v += fl(N, q) - 2 * fl(n, q); q *= p; } if (v !== vKummer(n, p)) discord += 1; }
  }
  console.log(`validacao interna: v_p por Legendre contra carries de Kummer, n=1..3000, todos p<=2n: ${discord} discordancias`);
  if (discord) { console.log("VALIDACAO FALHOU"); process.exit(1); }
  // identidade exata S_smooth = S_sq + S_sf: verificada abaixo por amostra
  const escalas = [1e10, 1e11, 1e12, 1e13, 1e14];
  const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  const sd = (a) => { const mu = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - mu) * (y - mu), 0) / (a.length - 1)); };
  const slope = (xs, ys) => { const mx = mean(xs), my = mean(ys); let nn = 0, dd = 0; for (let i = 0; i < xs.length; i += 1) { nn += (xs[i] - mx) * (ys[i] - my); dd += (xs[i] - mx) ** 2; } return nn / dd; };

  console.log("\nPREVISOES (por caso): k; C_inf (C-113); H_sq=-z(1/2)(sum sqrt theta - 1); H_sf literal=(k-1)/2; P_sf (fase); H_sq'=C_inf-P_sf; E[g]=(k-1)/2 conferido");
  for (const c of casos) console.log([c.nome, c.k, c.cinf.toFixed(5), c.hsq.toFixed(5), c.hsfLiteral.toFixed(5), c.psf.toFixed(5), c.hsqAlt.toFixed(5), c.mediag.toFixed(5)].join(";"));

  const resumo = [];
  let identMax = 0;
  for (const nulo of [false, true]) {
    console.log(`\n=== ${nulo ? "NULO (fase i=1 sorteada por primo)" : "REAL"} ===`);
    console.log("caso;N0;N_medio;S_smooth/sqrtN media;sd;S_sq/sqrtN media;sd;min;max;S_sf/sqrtN media;sd;min;max;err_sq_vs_Hsq(%);err_sq_vs_Hsq'(%);err_sf_vs_(k-1)/2(%);err_sf_vs_Psf(%);err_smooth_vs_Cinf(%)");
    for (const c of casos) {
      const serie = [];
      for (const N0 of escalas) {
        const A = { sm: [], sq: [], sf: [] }; let Nm = 0;
        for (let s = 0; s < 20; s += 1) {
          const t = Math.floor((N0 * (1 + 0.5 * rnd())) / c.m);
          const m = medir(c, t, nulo); Nm += m.N / 20;
          A.sm.push(m.smooth / m.rootN); A.sq.push(m.sq / m.rootN); A.sf.push(m.sf / m.rootN);
          identMax = Math.max(identMax, Math.abs(m.smooth - m.sq - m.sf) / m.smooth);
        }
        const row = { N0, Nm, sm: mean(A.sm), smsd: sd(A.sm), sq: mean(A.sq), sqsd: sd(A.sq), sqmin: Math.min(...A.sq), sqmax: Math.max(...A.sq), sf: mean(A.sf), sfsd: sd(A.sf), sfmin: Math.min(...A.sf), sfmax: Math.max(...A.sf) };
        row.e_sq = row.sq / c.hsq - 1; row.e_sqalt = row.sq / c.hsqAlt - 1; row.e_sflit = row.sf / c.hsfLiteral - 1; row.e_sfpsf = row.sf / c.psf - 1; row.e_sm = row.sm / c.cinf - 1;
        serie.push(row);
        console.log([c.nome, N0.toExponential(0), Nm.toExponential(3), row.sm.toFixed(5), row.smsd.toFixed(5), row.sq.toFixed(5), row.sqsd.toFixed(5), row.sqmin.toFixed(5), row.sqmax.toFixed(5), row.sf.toFixed(5), row.sfsd.toFixed(5), row.sfmin.toFixed(5), row.sfmax.toFixed(5),
          (100 * row.e_sq).toFixed(3), (100 * row.e_sqalt).toFixed(3), (100 * row.e_sflit).toFixed(3), (100 * row.e_sfpsf).toFixed(3), (100 * row.e_sm).toFixed(3)].join(";"));
      }
      const lx = serie.map((r) => Math.log(r.Nm));
      const sl = (f) => slope(lx, serie.map((r) => Math.log(Math.max(Math.abs(f(r)), 1e-12))));
      const ult = serie[serie.length - 1], pen = serie[serie.length - 2];
      resumo.push({ nulo, nome: c.nome, k: c.k, sl_sq: sl((r) => r.e_sq), sl_sqalt: sl((r) => r.e_sqalt), sl_sflit: sl((r) => r.e_sflit), sl_sfpsf: sl((r) => r.e_sfpsf),
        e_sq13: Math.max(...serie.filter((r) => r.N0 >= 1e13).map((r) => Math.abs(r.e_sq))), e_sqalt13: Math.max(...serie.filter((r) => r.N0 >= 1e13).map((r) => Math.abs(r.e_sqalt))),
        e_sflit13: Math.max(...serie.filter((r) => r.N0 >= 1e13).map((r) => Math.abs(r.e_sflit))), e_sfpsf13: Math.max(...serie.filter((r) => r.N0 >= 1e13).map((r) => Math.abs(r.e_sfpsf))),
        sfdrift: Math.abs(ult.sf - pen.sf) / Math.abs(pen.sf), sfsd_ult: ult.sfsd, sfsd_pen: pen.sfsd });
    }
  }
  console.log(`\nidentidade S_smooth = S_sq + S_sf: erro relativo maximo sobre todas as amostras = ${identMax.toExponential(2)}`);
  console.log("\nRESUMO (nulo;caso;incl log-log erro S_sq vs H_sq;vs H_sq';erro S_sf vs (k-1)/2;vs P_sf;max|e| N>=1e13 (%): sq vs H_sq;sq vs H_sq';sf vs lit;sf vs P_sf;deriva S_sf entre as duas ultimas escalas (%);sd S_sf ult;sd S_sf penult)");
  for (const r of resumo) console.log([r.nulo ? "nulo" : "real", r.nome, r.sl_sq.toFixed(3), r.sl_sqalt.toFixed(3), r.sl_sflit.toFixed(3), r.sl_sfpsf.toFixed(3), (100 * r.e_sq13).toFixed(3), (100 * r.e_sqalt13).toFixed(3), (100 * r.e_sflit13).toFixed(3), (100 * r.e_sfpsf13).toFixed(3), (100 * r.sfdrift).toFixed(3), r.sfsd_ult.toFixed(5), r.sfsd_pen.toFixed(5)].join(";"));

  console.log("\nCRITERIO DE MORTE DA TAREFA (real; a letra): disparou em algum caso se max|erro S_sq vs H_sq| em N>=1e13 > 3 % E inclinacao >= 0, OU S_sf nao converge (sd nao cai, ou deriva > 1 %)");
  let disparou = false;
  for (const r of resumo.filter((x) => !x.nulo)) {
    const cond1 = r.e_sq13 > 0.03 && r.sl_sq >= 0;
    const cond1b = r.e_sq13 > 0.03;
    const cond2 = !(r.sfsd_ult < r.sfsd_pen) || r.sfdrift > 0.01;
    if (cond1 || cond2) disparou = true;
    console.log(`${r.nome}: e_sq13=${(100 * r.e_sq13).toFixed(3)}% incl=${r.sl_sq.toFixed(3)} -> parte1(>3% e nao decrescente)=${cond1}; (so >3%)=${cond1b}; parte2(S_sf nao converge)=${cond2}`);
  }
  console.log(`criterio de morte da tarefa disparou em algum caso: ${disparou}`);
  console.log(`tempo de parede: ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}

if (require.main === module) principal();
module.exports = { principal };
