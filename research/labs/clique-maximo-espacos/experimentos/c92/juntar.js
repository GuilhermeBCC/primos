// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.c92.juntar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// §92: teste fora da amostra da v3 do corte automático. Junta, nos 48 grafos novos, o custo de c = 0, 1, 2 fixos
// (p92-c0.txt, p92-c1.txt, p92-c2.txt, de rodar.sh, todos com PIVO=min) com as escolhas da v2 e da v3 gravadas antes das
// rodadas (forma92.txt, SO_ESTIMA=1). O custo de uma regra é o do c fixo que ela escolhe; p92-v3.txt (v3 rodada direto)
// é conferido contra ele. Arquivos opcionais p92-repete-c<c>.txt substituem a linha da primeira leva.
// Uso, da pasta experimentos/c92: node juntar.js > j92.txt
const fs = require("fs"), D = __dirname + "/", ler = f => fs.existsSync(D + f) ? fs.readFileSync(D + f, "utf8").split("\n") : [];
const nomeArq = s => s.replace(/_/g, " ");
function le(f) { const r = {};
  for (const l of ler(f)) {
    if (l.startsWith("PEDACOS")) { const c = l.split(" | "), q = l.match(/consultas direto \S+(?: medido)? pedacos (\S+)/)[1], w = l.match(/pedacos (\d+|-) (igual|DIFERENTE)/)?.[1] ?? "-";
      const ms = +(l.match(/ms \d+ \/ (\d+)/)?.[1] ?? NaN), rm = l.match(/ramos (\d+) de (\d+)/);
      r[c[1]] = { q: q.startsWith(">") ? Infinity : +q, w, txt: q.startsWith(">") ? ">2e10" : q, ms, ramos: rm ? +rm[2] : NaN }; }
    else if (l.includes("MORREU")) { const m = l.match(/[\\/]([^\\/]*)\.json/); if (m) r[nomeArq(m[1])] = { q: Infinity, w: "-", txt: "tempo", ms: NaN, ramos: NaN }; } }
  return r; }
const prim = [0, 1, 2].map(c => le(`p92-c${c}.txt`)), rep = [0, 1, 2].map(c => le(`p92-repete-c${c}.txt`));
const fixo = prim.map((F, c) => ({ ...F, ...rep[c] })), v3med = le("p92-v3.txt");
const forma = { v2: {}, v3: {} }, esc = { v2: {}, v3: {} };
for (const l of ler("forma92.txt")) { let m = l.match(/^(v[23]) \| (.*?) \| FORMA \| c (\d) \| .*log2 ramos ([\d.]+), bits ([-\d.]+)/);
  if (m) (forma[m[1]][nomeArq(m[2])] ??= {})[m[3]] = { lr: +m[4], b: +m[5] };
  m = l.match(/^(v[23]) \| (.*?) \| ESCOLHA \| (\d)/); if (m) esc[m[1]][nomeArq(m[2])] = +m[3]; }
const nomes = Object.keys(esc.v3).sort(), f4 = x => isFinite(x) ? x.toFixed(4) : "inf", g = x => isFinite(x) ? String(x) : "nao acaba";
console.log(["grafo", "w", "c=0", "c=1", "c=2", "melhor fixo", "c v2", "v2/melhor", "c v3", "v3/melhor", "v2 bits/ramos (cota)", "v3 bits/ramos (exato)", "v3 medida", "v3 ms"].join(" | "));
const R = { v2: "v2", v3: "v3" }, S = { n: 0, semF: 0, difer: 0, comFixo: 0, melhorC: [0, 0, 0], diverg: 0, v3conf: 0, v3confOk: 0 };
for (const k of ["v2", "v3"]) S[k] = { acaba: 0, igual: 0, max: [0, ""], fin: [0, ""], pior: 0, cmp: { c0: [0, 0, 0], c1: [0, 0, 0], c2: [0, 0, 0] } };
S.pior = { c0: 0, c1: 0, c2: 0, oraculo: 0 }; S.v3cmpV2 = [0, 0, 0]; const divLinhas = [];
for (const n of nomes) { const v = fixo.map(F => F[n]); if (v.some(x => !x)) { S.semF++; continue; } S.n++;
  const ws = v.filter(x => x.w !== "-").map(x => x.w); if (new Set(ws).size > 1) S.difer++;
  const q = v.map(x => x.q), best = Math.min(...q), cb = q.indexOf(best);
  for (const [k, x] of [["c0", q[0]], ["c1", q[1]], ["c2", q[2]], ["oraculo", best]]) if (x > S.pior[k]) S.pior[k] = x;
  if (isFinite(best)) { S.comFixo++; S.melhorC[cb]++; }
  const rr = {};
  for (const k of ["v2", "v3"]) { const c = esc[k][n], a = q[c], T = S[k]; if (isFinite(a)) T.acaba++; if (a > T.pior) T.pior = a;
    for (const [kk, x] of [["c0", q[0]], ["c1", q[1]], ["c2", q[2]]]) T.cmp[kk][a < x ? 0 : a === x ? 1 : 2]++;
    if (isFinite(best)) { if (a === best) T.igual++; const r = a / best; rr[k] = r; if (r > T.max[0]) T.max = [r, n]; if (isFinite(r) && r > T.fin[0]) T.fin = [r, n]; } }
  const a2 = q[esc.v2[n]], a3 = q[esc.v3[n]]; S.v3cmpV2[a3 < a2 ? 0 : a3 === a2 ? 1 : 2]++;
  if (esc.v2[n] !== esc.v3[n]) { S.diverg++; divLinhas.push(`${n}: v2 c=${esc.v2[n]} custa ${g(a2)}, v3 c=${esc.v3[n]} custa ${g(a3)}`); }
  let med = "-", mms = "-"; if (v3med[n]) { S.v3conf++; med = v3med[n].txt; mms = isFinite(v3med[n].ms) ? String(v3med[n].ms) : "-"; if (v3med[n].q === q[esc.v3[n]]) S.v3confOk++; }
  const fb = (k) => [0, 1, 2].map(c => `${c}:${forma[k][n][c].b.toFixed(1)}/r${forma[k][n][c].lr.toFixed(1)}`).join(" ");
  console.log([n, ws[0] ?? "-", ...v.map(x => x.txt), isFinite(best) ? "c=" + cb : "-", esc.v2[n], rr.v2 === undefined ? "-" : f4(rr.v2), esc.v3[n], rr.v3 === undefined ? "-" : f4(rr.v3), fb("v2"), fb("v3"), med, mms].join(" | ")); }
console.log(`RESUMO | grafos ${S.n} (sem as tres rodadas fixas: ${S.semF}) | omega diverge em ${S.difer} | algum c fixo acaba em ${S.comFixo} | melhor c fixo: c=0 em ${S.melhorC[0]}, c=1 em ${S.melhorC[1]}, c=2 em ${S.melhorC[2]}`);
for (const k of ["v2", "v3"]) { const T = S[k];
  console.log(`RESUMO | ${k}: acaba ${T.acaba} | custo igual ao do melhor fixo ${T.igual} de ${S.comFixo} | max sobre o melhor fixo ${f4(T.max[0])} (${T.max[1]}) | max finito ${f4(T.fin[0])} (${T.fin[1]}) | pior caso ${g(T.pior)}`);
  console.log(`RESUMO | ${k} contra (custa menos/igual/custa mais; tempo conta como infinito, dois infinitos empatam): ${Object.entries(T.cmp).map(([kk, x]) => `${kk} ${x.join("/")}`).join(", ")}`); }
console.log(`RESUMO | pior caso dos fixos: c=0 ${g(S.pior.c0)}, c=1 ${g(S.pior.c1)}, c=2 ${g(S.pior.c2)}, melhor fixo por grafo ${g(S.pior.oraculo)}`);
console.log(`RESUMO | v3 contra v2 (custa menos/igual/custa mais): ${S.v3cmpV2.join("/")} | escolhas divergem em ${S.diverg}`);
for (const l of divLinhas) console.log(`RESUMO | diverge: ${l}`);
for (const [c, Rp] of rep.entries()) for (const n of Object.keys(Rp)) console.log(`RESUMO | repetida: c=${c} ${n}: primeira leva ${prim[c][n]?.txt ?? "?"}, repeticao ${Rp[n].txt}`);
console.log(`RESUMO | v3 rodada direto em ${S.v3conf} grafos; custo igual ao do c fixo que ela escolhe em ${S.v3confOk}`);
// pior caso só nos grafos em que algum c fixo acaba (onde os três têm valor finito para comparar), e o maior tempo da v3
const pf = { v2: 0, v3: 0, oraculo: 0 }; let vms = [0, ""];
for (const n of nomes) { const q = fixo.map(F => F[n]?.q); if (q.some(x => x === undefined)) continue; const best = Math.min(...q); if (!isFinite(best)) continue;
  pf.oraculo = Math.max(pf.oraculo, best); for (const k of ["v2", "v3"]) pf[k] = Math.max(pf[k], q[esc[k][n]]); }
for (const n of nomes) if (v3med[n] && isFinite(v3med[n].q) && v3med[n].ms > vms[0]) vms = [v3med[n].ms, n];
console.log(`RESUMO | pior caso nos grafos em que algum c fixo acaba: v2 ${g(pf.v2)}, v3 ${g(pf.v3)}, melhor fixo por grafo ${g(pf.oraculo)} | maior tempo da v3 rodada direto, entre as que acabaram: ${vms[0]} ms (${vms[1]})`);
// sem teto: só os bits da v3 (maior bits entre c = 0, 1, 2; empate fica com o menor c), para ver o que o teto 30 faz aqui
{ let ac = 0, ig = 0, mx = [0, ""], pf = 0, muda = [];
  for (const n of nomes) { const q = fixo.map(F => F[n]?.q); if (q.some(x => x === undefined)) continue; const best = Math.min(...q);
    let c = 0; for (const k of [1, 2]) if (forma.v3[n][k].b > forma.v3[n][c].b) c = k; const a = q[c];
    if (isFinite(a)) ac++; if (c !== esc.v3[n]) muda.push(`${n}: v3 c=${esc.v3[n]} custa ${g(q[esc.v3[n]])}, sem teto c=${c} custa ${g(a)}`); // §92, 2ª revisão: antes ficava depois do continue e escondia os grafos em que nenhum c acaba
    if (!isFinite(best)) continue; if (a === best) ig++; if (a / best > mx[0]) mx = [a / best, n]; pf = Math.max(pf, a); }
  console.log(`RESUMO | sem teto (bits da v3): acaba ${ac} | igual ao melhor fixo ${ig} | max sobre o melhor fixo ${f4(mx[0])} (${mx[1]}) | pior caso nos grafos em que algum c fixo acaba ${g(pf)}`);
  for (const x of muda) console.log(`RESUMO | sem teto muda: ${x}`); }
// conferência da contagem exata: log2 ramos da v3 (forma92) contra os ramos possíveis que a enumeração conta, em todo c
// fixo que acabou; só vale onde nenhum componente chegou a 2^20 (aí a v3 também usa a cota e a estimativa fica acima)
let cf = 0, cfOk = 0, cfAcima = 0; const cfMau = [];
for (const n of nomes) for (const c of [0, 1, 2]) { const x = fixo[c][n], f = forma.v3[n]?.[c]; if (!x || !f || !isFinite(x.ramos) || x.ramos < 1) continue; cf++;
  const real = Math.log2(x.ramos); if (Math.abs(real - f.lr) < 0.06) cfOk++; else if (f.lr > real) cfAcima++; else cfMau.push(`${n} c=${c}: v3 ${f.lr} real ${real.toFixed(2)}`); }
console.log(`RESUMO | contagem exata: ${cf} rodadas de c fixo com ramos contados; log2 da v3 igual ao real (ate 0.06) em ${cfOk}, acima (cota por 2^20) em ${cfAcima}, abaixo em ${cfMau.length}`);
for (const l of cfMau) console.log(`RESUMO | ABAIXO DO REAL: ${l}`);
