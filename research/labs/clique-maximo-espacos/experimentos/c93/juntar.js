// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.c93.juntar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-02
// atualizado_em: 2026-12-02
// §93: o teto 30 morde? Junta, nos 24 grafos novos, o custo de c = 0, 1, 2 fixos (p93-c0.txt, p93-c1.txt, p93-c2.txt,
// de rodar.sh, PIVO=min) com as escolhas da v3, da v4 e da regra sem teto. As escolhas de v3 e v4 vêm de forma93.txt
// (SO_ESTIMA=1, gravado antes das rodadas); a regra sem teto é o c de maior bits nas linhas FORMA da v3 (empate: menor c),
// que é o que o código faz com RAMOS_EXATOS=1 e sem RAMOS_MAX. O custo de uma regra é o do c fixo que ela escolhe.
// Arquivos opcionais p93-repete-c<c>.txt substituem a linha da primeira leva.
// Uso, da pasta experimentos/c93: node juntar.js > j93.txt
const fs = require("fs"), D = __dirname + "/", ler = f => fs.existsSync(D + f) ? fs.readFileSync(D + f, "utf8").split("\n") : [];
const nomeArq = s => s.replace(/_/g, " ");
function le(f) { const r = {};
  for (const l of ler(f)) {
    if (l.startsWith("PEDACOS")) { const c = l.split(" | "), q = l.match(/consultas direto \S+(?: medido)? pedacos (\S+)/)[1], w = l.match(/pedacos (\d+|-) (igual|DIFERENTE)/)?.[1] ?? "-";
      const ms = +(l.match(/ms \d+ \/ (\d+)/)?.[1] ?? NaN), rm = l.match(/ramos (\d+) de (\d+)/);
      r[c[1]] = { q: q.startsWith(">") ? Infinity : +q, w, txt: q.startsWith(">") ? ">2e10" : q, ms, ramos: rm ? +rm[2] : NaN }; }
    else if (l.includes("MORREU")) { const m = l.match(/[\\/]([^\\/]*)\.json/); if (m) r[nomeArq(m[1])] = { q: Infinity, w: "-", txt: "tempo", ms: NaN, ramos: NaN }; } }
  return r; }
const prim = [0, 1, 2].map(c => le(`p93-c${c}.txt`)), rep = [0, 1, 2].map(c => le(`p93-repete-c${c}.txt`));
const fixo = prim.map((F, c) => ({ ...F, ...rep[c] }));
const forma = { v3: {}, v4: {} }, esc = { v3: {}, v4: {}, semteto: {} };
for (const l of ler("forma93.txt")) { let m = l.match(/^(v[34]) \| (.*?) \| FORMA \| c (\d) \| .*log2 ramos ([\d.]+), bits ([-\d.]+), cotas (\d+), piso log2 ramos ([\d.]+)/);
  if (m) (forma[m[1]][nomeArq(m[2])] ??= {})[m[3]] = { lr: +m[4], b: +m[5], cotas: +m[6], piso: +m[7] };
  m = l.match(/^(v[34]) \| (.*?) \| ESCOLHA \| (\d)/); if (m) esc[m[1]][nomeArq(m[2])] = +m[3]; }
for (const n of Object.keys(forma.v3)) { const v = forma.v3[n]; let c = 0; for (const k of [1, 2]) if (v[k].b > v[c].b) c = k; esc.semteto[n] = c; }
const R = ["v3", "v4", "semteto"], nomes = Object.keys(esc.v4).sort(), f4 = x => isFinite(x) ? x.toFixed(4) : "inf", g = x => isFinite(x) ? String(x) : "nao acaba";
const fb = (k, n) => [0, 1, 2].map(c => { const x = forma[k][n]?.[c]; return x ? `${c}:${x.b.toFixed(1)}/r${x.lr.toFixed(1)}${x.cotas ? `(cota, piso ${x.piso.toFixed(1)})` : ""}` : `${c}:?`; }).join(" ");
console.log(["grafo", "w", "c=0", "c=1", "c=2", "ms c=0", "ms c=1", "ms c=2", "melhor fixo", "c v3", "c v4", "c sem teto", "v3/melhor", "v4/melhor", "sem teto/melhor", "v3 bits/ramos", "v4 bits/ramos"].join(" | "));
const S = { n: 0, semF: 0, difer: 0, comFixo: 0, melhorC: [0, 0, 0] }, pior = { c0: 0, c1: 0, c2: 0, oraculo: 0 }; const div = [];
for (const k of R) S[k] = { acaba: 0, igual: 0, max: [0, ""], pior: 0, piorFin: 0, ms: 0, cmp: { c0: [0, 0, 0], c1: [0, 0, 0], c2: [0, 0, 0] } };
S.v4cmp = { v3: [0, 0, 0], semteto: [0, 0, 0] };
for (const n of nomes) { const v = fixo.map(F => F[n]); if (v.some(x => !x)) { S.semF++; continue; } S.n++;
  const ws = v.filter(x => x.w !== "-").map(x => x.w); if (new Set(ws).size > 1) S.difer++;
  const q = v.map(x => x.q), best = Math.min(...q), cb = q.indexOf(best);
  for (const [k, x] of [["c0", q[0]], ["c1", q[1]], ["c2", q[2]], ["oraculo", best]]) if (x > pior[k]) pior[k] = x;
  if (isFinite(best)) { S.comFixo++; S.melhorC[cb]++; }
  const rr = {};
  for (const k of R) { const c = esc[k][n], a = q[c], T = S[k]; if (isFinite(a)) { T.acaba++; T.ms = Math.max(T.ms, v[c].ms || 0); } if (a > T.pior) T.pior = a;
    for (const [kk, x] of [["c0", q[0]], ["c1", q[1]], ["c2", q[2]]]) T.cmp[kk][a < x ? 0 : a === x ? 1 : 2]++;
    if (isFinite(best)) { if (a === best) T.igual++; T.piorFin = Math.max(T.piorFin, a); const r = a / best; rr[k] = r; if (r > T.max[0]) T.max = [r, n]; } }
  for (const k of ["v3", "semteto"]) { const a4 = q[esc.v4[n]], ak = q[esc[k][n]]; S.v4cmp[k][a4 < ak ? 0 : a4 === ak ? 1 : 2]++; }
  if (new Set(R.map(k => esc[k][n])).size > 1) div.push(`${n}: ${R.map(k => `${k} c=${esc[k][n]} custa ${g(q[esc[k][n]])}`).join(", ")}`);
  console.log([n, ws[0] ?? "-", ...v.map(x => x.txt), ...v.map(x => isFinite(x.ms) ? String(x.ms) : "-"), isFinite(best) ? "c=" + cb : "-",
    esc.v3[n], esc.v4[n], esc.semteto[n], ...R.map(k => rr[k] === undefined ? "-" : f4(rr[k])), fb("v3", n), fb("v4", n)].join(" | ")); }
console.log(`RESUMO | grafos ${S.n} (sem as tres rodadas fixas: ${S.semF}) | omega diverge em ${S.difer} | algum c fixo acaba em ${S.comFixo} | melhor c fixo: c=0 em ${S.melhorC[0]}, c=1 em ${S.melhorC[1]}, c=2 em ${S.melhorC[2]}`);
console.log(`RESUMO | pior caso dos fixos: c=0 ${g(pior.c0)}, c=1 ${g(pior.c1)}, c=2 ${g(pior.c2)}, melhor fixo por grafo ${g(pior.oraculo)}`);
for (const k of R) { const T = S[k];
  console.log(`RESUMO | ${k}: acaba ${T.acaba} | custo igual ao do melhor fixo ${T.igual} de ${S.comFixo} | max sobre o melhor fixo ${f4(T.max[0])} (${T.max[1]}) | pior caso ${g(T.pior)} | pior caso nos grafos em que algum c fixo acaba ${g(T.piorFin)} | maior tempo da escolha ${T.ms} ms`);
  console.log(`RESUMO | ${k} contra (custa menos/igual/custa mais; tempo conta como infinito, dois infinitos empatam): ${Object.entries(T.cmp).map(([kk, x]) => `${kk} ${x.join("/")}`).join(", ")}`); }
console.log(`RESUMO | v4 contra v3 (custa menos/igual/custa mais): ${S.v4cmp.v3.join("/")} | v4 contra sem teto: ${S.v4cmp.semteto.join("/")}`);
for (const l of div) console.log(`RESUMO | escolhas diferem: ${l}`);
for (const [c, Rp] of rep.entries()) for (const n of Object.keys(Rp)) console.log(`RESUMO | repetida: c=${c} ${n}: primeira leva ${prim[c][n]?.txt ?? "?"}, repeticao ${Rp[n].txt}`);
// conferência da estimativa: log2 ramos da v4 contra os ramos possíveis contados pela enumeração, em todo c fixo que acabou
let cf = 0, cfOk = 0, cfAcima = 0; const cfMau = [];
for (const n of nomes) for (const c of [0, 1, 2]) { const x = fixo[c][n], f = forma.v4[n]?.[c]; if (!x || !f || !isFinite(x.ramos) || x.ramos < 1) continue; cf++;
  const real = Math.log2(x.ramos); if (Math.abs(real - f.lr) < 0.06) cfOk++; else if (f.lr > real && f.piso <= real + 0.06) cfAcima++; else cfMau.push(`${n} c=${c}: v4 ${f.lr} (piso ${f.piso}) real ${real.toFixed(2)}`); }
console.log(`RESUMO | estimativa da v4: ${cf} rodadas de c fixo com ramos contados; igual ao real (ate 0.06) em ${cfOk}, acima com o piso abaixo do real (cota) em ${cfAcima}, fora disso em ${cfMau.length}`);
for (const l of cfMau) console.log(`RESUMO | ESTIMATIVA FORA: ${l}`);
// v4 contra v3 na estimativa: em quantas linhas FORMA a recontagem mudou o log2 ramos, as cotas ou só o piso
{ let n = 0, dlr = 0, dco = 0, dp = 0, acima = [];
  for (const nm of Object.keys(forma.v3)) for (const c of [0, 1, 2]) { const a = forma.v3[nm][c], b = forma.v4[nm]?.[c]; if (!a || !b) continue; n++;
    if (a.lr !== b.lr) dlr++; if (a.cotas !== b.cotas) dco++; if (a.piso !== b.piso) dp++; if (a.lr > 30 && !a.cotas) acima.push(`${nm} c=${c} (${a.lr})`); }
  console.log(`RESUMO | v4 contra v3 na estimativa: ${n} linhas FORMA; log2 ramos muda em ${dlr}, cotas mudam em ${dco}, so o piso sobe em ${dp}`);
  console.log(`RESUMO | log2 ramos exato (sem cota) acima de 30: ${acima.join("; ")}`); }
