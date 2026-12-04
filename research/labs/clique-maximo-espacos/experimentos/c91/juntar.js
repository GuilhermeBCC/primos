// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.c91.juntar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// §91: teste fora da amostra do corte automático. Junta, nos 48 grafos novos, o custo de c = 0, 1, 2 fixos
// (p91-c0.txt, p91-c1.txt, p91-c2.txt + p91-c2-resto.txt, de rodar.sh; a rodada de c = 2 caiu em 25 de 48 e os 23 que
// faltavam rodaram depois, em p91-c2-resto.txt). Cinco rodadas que morreram por tempo na primeira leva (12 processos ao
// mesmo tempo, 1200 s) foram repetidas sozinhas com 2700 s: p91-repete-c0.txt e p91-repete-c1.txt substituem a linha antiga;
// a linha "repetidas" do RESUMO mostra as duas) com a escolha da v2 (RAMOS_MAX=30) e a forma de cada c (forma91.txt,
// de SO_ESTIMA=1, gravada antes das rodadas). A v1 (só bits) é a regra da §90 sem teto, aplicada às linhas FORMA.
// O custo de uma regra é o do c fixo que ela escolhe; se existir p91-v2.txt (rodada direta da v2), ele é conferido.
// Uso, da pasta experimentos/c91: node juntar.js > j91.txt
const fs = require("fs"), D = __dirname + "/", ler = f => fs.existsSync(D + f) ? fs.readFileSync(D + f, "utf8").split("\n") : [];
const nomeArq = s => s.replace(/_/g, " ");
function le(f) { const r = {};
  for (const l of ler(f)) {
    if (l.startsWith("PEDACOS")) { const c = l.split(" | "), q = l.match(/consultas direto \S+(?: medido)? pedacos (\S+)/)[1], w = l.match(/pedacos (\d+|-) (igual|DIFERENTE)/)?.[1] ?? "-";
      r[c[1]] = { q: q.startsWith(">") ? Infinity : +q, w, txt: q.startsWith(">") ? ">2e10" : q }; }
    else if (l.includes("MORREU")) { const m = l.match(/[\\/]([^\\/]*)\.json/); if (m) r[nomeArq(m[1])] = { q: Infinity, w: "-", txt: "tempo" }; } }
  return r; }
const prim = [le("p91-c0.txt"), le("p91-c1.txt"), { ...le("p91-c2.txt"), ...le("p91-c2-resto.txt") }], rep = [le("p91-repete-c0.txt"), le("p91-repete-c1.txt"), {}];
const fixo = prim.map((F, c) => ({ ...F, ...rep[c] })), v2med = le("p91-v2.txt");
const forma = {}, esc = {};
for (const l of ler("forma91.txt")) { let m = l.match(/^g4 \| (.*?) \| FORMA \| c (\d) \| .*log2 ramos ([\d.]+), bits ([-\d.]+)/);
  if (m) (forma[nomeArq(m[1])] ??= {})[m[2]] = { lr: +m[3], b: +m[4] };
  m = l.match(/^g4 \| (.*?) \| ESCOLHA \| (\d)/); if (m) esc[nomeArq(m[1])] = +m[2]; }
const nomes = Object.keys(forma).sort(), f4 = x => isFinite(x) ? x.toFixed(4) : "inf";
console.log(["grafo", "w", "c=0", "c=1", "c=2", "melhor fixo", "c v2", "v2/melhor", "c v1", "v1/melhor", "bits/ramos", "v2 medida"].join(" | "));
const S = { n: 0, comFixo: 0, v2acaba: 0, v1acaba: 0, v2igual: 0, v1igual: 0, v2max: [0, ""], v1max: [0, ""], semF: 0, difer: 0, v2conf: 0, v2confOk: 0, pior: { v2: 0, v1: 0, c0: 0, c1: 0, c2: 0, oraculo: 0 }, melhorC: [0, 0, 0], v2fin: [0, ""], v1fin: [0, ""], cmp: { c0: [0, 0, 0], c1: [0, 0, 0], c2: [0, 0, 0], v1: [0, 0, 0] }, soV2: { n: 0, v2: 0, c0: 0, c1: 0, c2: 0, oraculo: 0 } };
for (const n of nomes) { const v = fixo.map(F => F[n]); if (v.some(x => !x)) { S.semF++; continue; } S.n++;
  const ws = v.filter(x => x.w !== "-").map(x => x.w); if (new Set(ws).size > 1) S.difer++;
  const q = v.map(x => x.q), best = Math.min(...q), cb = q.indexOf(best), f = forma[n];
  const c2 = esc[n], c1 = [0, 1, 2].reduce((a, c) => f[c].b > f[a].b ? c : a);
  for (const [k, x] of [["c0", q[0]], ["c1", q[1]], ["c2", q[2]], ["v2", q[c2]], ["v1", q[c1]], ["oraculo", best]]) if (x > S.pior[k]) S.pior[k] = x;
  if (isFinite(q[c2])) S.v2acaba++; if (isFinite(q[c1])) S.v1acaba++;
  for (const [k, x] of [["c0", q[0]], ["c1", q[1]], ["c2", q[2]], ["v1", q[c1]]]) { const a = q[c2]; S.cmp[k][a < x ? 0 : a === x ? 1 : 2]++; }
  let r2 = "-", r1 = "-";
  if (isFinite(best)) { S.comFixo++; S.melhorC[cb]++;
    if (q[c2] === best) S.v2igual++; if (q[c1] === best) S.v1igual++;
    r2 = q[c2] / best; r1 = q[c1] / best; if (r2 > S.v2max[0]) S.v2max = [r2, n]; if (isFinite(r2) && r2 > S.v2fin[0]) S.v2fin = [r2, n]; if (isFinite(r1) && r1 > S.v1fin[0]) S.v1fin = [r1, n]; if (r1 > S.v1max[0]) S.v1max = [r1, n]; }
  if (isFinite(q[c2])) { S.soV2.n++; for (const [k, x] of [["v2", q[c2]], ["c0", q[0]], ["c1", q[1]], ["c2", q[2]], ["oraculo", best]]) if (x > S.soV2[k]) S.soV2[k] = x; }
  let med = "-"; if (v2med[n]) { S.v2conf++; med = v2med[n].txt; if (v2med[n].q === q[c2]) S.v2confOk++; }
  console.log([n, ws[0] ?? "-", ...v.map(x => x.txt), isFinite(best) ? "c=" + cb : "-", c2, r2 === "-" ? "-" : f4(r2), c1, r1 === "-" ? "-" : f4(r1),
    [0, 1, 2].map(c => `${c}:${f[c].b.toFixed(1)}/r${f[c].lr.toFixed(1)}`).join(" "), med].join(" | ")); }
const g = x => isFinite(x) ? String(x) : "nao acaba";
console.log(`RESUMO | grafos ${S.n} (sem as tres rodadas fixas: ${S.semF}) | omega diverge em ${S.difer} | algum c fixo acaba em ${S.comFixo} | melhor c fixo: c=0 em ${S.melhorC[0]}, c=1 em ${S.melhorC[1]}, c=2 em ${S.melhorC[2]}`);
console.log(`RESUMO | acaba: v2 ${S.v2acaba}, v1 ${S.v1acaba} | custo igual ao do melhor fixo: v2 ${S.v2igual}, v1 ${S.v1igual} de ${S.comFixo} | max sobre o melhor fixo: v2 ${f4(S.v2max[0])} (${S.v2max[1]}); v1 ${f4(S.v1max[0])} (${S.v1max[1]})`);
console.log(`RESUMO | pior caso: c=0 ${g(S.pior.c0)}, c=1 ${g(S.pior.c1)}, c=2 ${g(S.pior.c2)}, v2 ${g(S.pior.v2)}, v1 ${g(S.pior.v1)}, melhor fixo por grafo ${g(S.pior.oraculo)}`);
console.log(`RESUMO | max finito sobre o melhor fixo: v2 ${f4(S.v2fin[0])} (${S.v2fin[1]}); v1 ${f4(S.v1fin[0])} (${S.v1fin[1]})`);
console.log(`RESUMO | nos ${S.soV2.n} grafos em que a v2 acaba, pior caso: v2 ${g(S.soV2.v2)}, c=0 ${g(S.soV2.c0)}, c=1 ${g(S.soV2.c1)}, c=2 ${g(S.soV2.c2)}, melhor fixo por grafo ${g(S.soV2.oraculo)}`);
console.log(`RESUMO | v2 contra (custa menos/igual/custa mais; tempo conta como infinito, dois infinitos empatam): ${Object.entries(S.cmp).map(([k, v]) => `${k} ${v.join("/")}`).join(", ")}`);
for (const [c, R] of rep.entries()) for (const n of Object.keys(R)) console.log(`RESUMO | repetida: c=${c} ${n}: primeira leva ${prim[c][n]?.txt ?? "?"}, repeticao ${R[n].txt}`);
console.log(`RESUMO | v2 rodada direto em ${S.v2conf} grafos; custo igual ao do c fixo que ela escolhe em ${S.v2confOk}`);
