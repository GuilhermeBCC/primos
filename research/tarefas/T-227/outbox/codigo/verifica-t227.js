// research-meta
// id: T-227.codigo.verifica-t227
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
//
// T-227 (OP-877). Le SOMENTE research/tarefas/T-227/bundle/arquivos/ e faz quatro coisas:
//   A. ground truth do crivo usado em C (pi(10^6), pi(10^7), pi(97), pi(5000));
//   B. confere verbatim, por linha, todo trecho que resultado.md e nota-datada.md citam;
//   C. varre os textos por qualificador de faixa finita perto de cada linha com 0.43, com
//      controles positivos nomeados (a mesma rotina tem de reencontrar um qualificador conhecido);
//   D. recalcula as razoes K_crit/n^2 da tabela congelada do draft (n = 6..25) e as contas que a
//      nota publica.
// Uso: node verifica-t227.js [raiz-do-bundle]   (padrao: ../../bundle/arquivos relativo a este arquivo)
// Sai com codigo 1 se qualquer conferencia falhar.
"use strict";
const fs = require("fs");
const path = require("path");

function crivo(n) {
  const c = new Uint8Array(n + 1); c[0] = c[1] = 1;
  for (let i = 2; i * i <= n; i++) if (!c[i]) for (let j = i * i; j <= n; j += i) c[j] = 1;
  return c;
}
function pi(n, c) { let k = 0; for (let i = 2; i <= n; i++) if (!c[i]) k++; return k; }

function main(raizArg) {
const raiz = path.resolve(raizArg || path.join(__dirname, "..", "..", "bundle", "arquivos"));
let falhas = 0;
const linhas = (rel) => fs.readFileSync(path.join(raiz, rel), "utf8").replace(/\r\n/g, "\n").split("\n");
const out = (s) => process.stdout.write(s + "\n");

// ---------- A. ground truth ----------
const C7 = crivo(1e7);
const gt = [[1e6, 78498], [1e7, 664579]];
out("## A. ground truth");
for (const [x, esperado] of gt) {
  const v = pi(x, C7); const ok = v === esperado; if (!ok) falhas++;
  out(`pi(${x}) = ${v} (tabela ${esperado}) ${ok ? "OK" : "FALHOU"}`);
}
const pi97 = pi(97, C7), pi5000 = pi(5000, C7);
out(`pi(97) = ${pi97}; pi(5000) = ${pi5000}`);

// ---------- B. trechos verbatim ----------
const R = {
  rc: "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
  rg: "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
  reg: "fontes-legadas/brain/REGISTRY.md",
  npcm: "fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md",
  road: "fontes-legadas/brain/ROADMAP.md",
  draft: "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
  a021: "fontes-t225/openai-math/excertos/021a.excerto.txt",
  lean021: "fontes-t225/openai-math/lean-docs/021.md",
  yaml: "fontes-t225/openai-math/formalization-extrato.yaml",
  evd: "research/evidencias/brain/C-020/evidencia.md",
  rct: "research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md",
  bacias: "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
};
const trechos = [
  [R.rc, 22, "**K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅"],
  [R.rc, 23, "**K_crit(97) ≥ 257** — confirmado por CP-SAT (vs 250 do annealing)"],
  [R.rc, 37, "**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)"],
  [R.rc, 46, "**Escalar B**: rodar Grupo D para B=500, B=1000 e mapear K_crit(B)"],
  [R.rc, 48, "**Comparar com literatura** de Jacobsthal, sistemas de cobertura existentes"],
  [R.rg, 22, "**Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅"],
  [R.rg, 59, "Falta comparação formal com valores conhecidos de Jacobsthal"],
  [R.rg, 66, "Compartilha a escala quadrática K_crit e o solver CP-SAT"],
  [R.reg, 116, "Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT)"],
  [R.npcm, 69, "A diferença Δ = 1 é **universal** na escala testada."],
  [R.npcm, 72, "Comparação com Jacobsthal: K_crit ≈ 0.43·π(B)² daria ~192K para B=5000, muito maior que nosso k=3-4."],
  [R.npcm, 74, "São medidas de complexidade diferentes"],
  [R.road, 152, "K~0.43·π²"],
  [R.draft, 23, "at the critical boundary $K_{crit} = j(P_n\\#) - 1$"],
  [R.draft, 76, "The ratio $K_{crit}/n^2$ is bounded and decreasing from 0.583 to 0.411 over the range $n = 6$ to $n = 25$"],
  [R.draft, 76, "confirming the quadratic upper bound $K_{crit}(n) = O(n^2)$ consistent with Iwaniec's theorem \\cite{Iwaniec78}. The ratio has not stabilized to a constant"],
  [R.draft, 178, "The quadratic upper bound $j(P_n\\#) = O(n^2)$ was proved by Iwaniec \\cite{Iwaniec78}."],
  [R.draft, 203, "\\bibitem{Iwaniec78} H.~Iwaniec. On the problem of Jacobsthal. \\textit{Demonstratio Math.}, 11:225--231, 1978."],
  [R.a021, 10, "We prove h(k) ≪ k2/(log log(3k))2, giving an affirmative answer to"],
  [R.a021, 61, "the following bound, which gives an affirmative answer and a further iterated-logarithmic"],
  [R.a021, 69, "In particular the theorem gives a uniform quadratic bound"],
  [R.a021, 77, "Iwaniec’s work on"],
  [R.a021, 78, "the error term in the linear sieve gave an estimate of order k2 log2 k when the prime divisors"],
  [R.a021, 84, "Iwaniec’s shifted-sieve argument removed two logarithmic factors and"],
  [R.a021, 85, "established h(k) ≪ k2 log2 k for arbitrary prime sets [15, Theorem and Corollary, p. 226]."],
  [R.a021, 87, "Theorem 1.1 improves this bound and, in particular, reaches the quadratic scale asked for by"],
  [R.a021, 730, "[15] Henryk Iwaniec. On the problem of Jacobsthal. Demonstratio Mathematica, 11(1):225–"],
  [R.lean021, 9, "The formalization proves the paper's strengthened Jacobsthal bound $h(k)\\le Ck^2/(\\log\\log(3k))^2$ for one absolute $C>0$ and every $k\\ge1$."],
  [R.lean021, 9, "the optimal order of growth is not determined."],
  [R.yaml, 2, "scope: \"Partial progress.\""],
  [R.yaml, 26, "status: unchecked"],
  [R.rct, 106, "superior de ordem π(B)²\". Nessa leitura, 021a **confirma** a afirmação."],
  [R.bacias, 611, "K_crit(97) >= 257."],
  // reentrega apos RC-T-227 (2026-10-10)
  [R.rc, 46, "B=500, B=1000"],
  [R.draft, 68, "25 & 97 & 257 & 258 & TIMEOUT$^*$"],
  [R.draft, 71, "the value $j(97\\#) = 258$ is cited from the OEIS and not independently confirmed by our solver."],
  [R.lean021, 9, "The earlier quadratic bound is also retained as a separate statement"],
  [R.a021, 87, "reaches the quadratic scale asked for by"],
];
out("\n## B. trechos verbatim (arquivo:linha contem o trecho, byte a byte apos CRLF->LF)");
for (const [rel, n, t] of trechos) {
  const L = linhas(rel); const ok = (L[n - 1] || "").includes(t); if (!ok) falhas++;
  out(`${ok ? "OK    " : "FALHOU"} ${rel}:${n} ${JSON.stringify(t).slice(0, 90)}`);
}

// ---------- C. qualificador de faixa finita ----------
// Pergunta do criterio de morte: o texto que carrega 0.43 declara a escala como ajuste em faixa
// finita (B <= 97), sem pretensao assintotica? A rotina procura qualificadores de faixa em uma
// janela de +-W linhas em torno de cada linha com 0.43 e no arquivo inteiro, e mostra cada hit.
const QUAL = [
  ["B<=97 / B=97 / ate B=97", /B\s*(≤|<=|=)\s*97|até\s+B\s*=\s*97|B\s*\\le\s*97/],
  ["faixa / range / intervalo", /faixa|\brange\b|intervalo/i],
  ["finito / finite", /finit[oa]|\bfinite\b/i],
  ["ajuste / fit / ajustad", /ajust|\bfit\b|\bfitted\b/i],
  ["escala testada / tested", /escala testada|\btested\b|testad[oa]s?\b/i],
  ["n = 6..25", /n\s*=\s*6\b.*n\s*=\s*25\b/],
];
const W = 3;
const alvos = [
  ["proprio", R.rc], ["proprio", R.rg], ["proprio", R.reg], ["proprio", R.evd],
  ["vizinho", R.npcm], ["vizinho", R.road], ["vizinho", R.draft],
];
out(`\n## C. qualificadores de faixa (janela +-${W} linhas em torno de cada linha com 0.43, e arquivo inteiro)`);
for (const [classe, rel] of alvos) {
  const L = linhas(rel);
  const com043 = L.map((s, i) => (/0[.,]43/.test(s) && /K|π|pi/.test(s) ? i : -1)).filter((i) => i >= 0);
  out(`### [${classe}] ${rel} (${L.length} linhas; linhas com 0.43 em contexto K: ${com043.map((i) => i + 1).join(", ") || "nenhuma"})`);
  for (const [nome, re] of QUAL) {
    const arquivo = L.map((s, i) => (re.test(s) ? i + 1 : 0)).filter(Boolean);
    const janela = arquivo.filter((n) => com043.some((i) => Math.abs(n - 1 - i) <= W));
    out(`  ${nome}: arquivo=${arquivo.length} [${arquivo.slice(0, 12).join(",")}${arquivo.length > 12 ? ",..." : ""}] janela=${janela.length} [${janela.join(",")}]`);
  }
}
// Controles positivos: a mesma rotina (mesmos regex, mesma leitura de arquivo) tem de reencontrar
// qualificadores que se sabe estarem nos textos.
const controles = [
  ["escala testada / tested", R.npcm, 69],
  ["faixa / range / intervalo", R.draft, 76],
  ["n = 6..25", R.draft, 76],
  ["escala testada / tested", R.evd, 0], // 0 = qualquer linha do arquivo
];
out("\n### controles positivos");
for (const [nome, rel, n] of controles) {
  const re = QUAL.find(([k]) => k === nome)[1]; const L = linhas(rel);
  const ok = n ? re.test(L[n - 1]) : L.some((s) => re.test(s)); if (!ok) falhas++;
  out(`${ok ? "OK    " : "FALHOU"} ${nome} reencontrado em ${rel}${n ? ":" + n : " (arquivo)"}`);
}

// ---------- D. contas ----------
out("\n## D. contas");
const D = linhas(R.draft);
const ini = D.findIndex((s) => s.includes("\\label{tab:validation}")) ;
const tab = [];
for (let i = 0; i < D.length; i++) {
  const m = D[i].match(/^(\d+)\s*&\s*(\d+)\s*&\s*(\d+)\s*&\s*(\d+)\s*&/);
  if (m && i < ini) tab.push({ linha: i + 1, n: +m[1], B: +m[2], K: +m[3], j: +m[4] });
}
out(`tabela tab:validation do draft: ${tab.length} linhas (esperado 10)`); if (tab.length !== 10) falhas++;
let mono = true, num = 0, den = 0;
for (let i = 0; i < tab.length; i++) {
  const t = tab[i]; const r = t.K / (t.n * t.n);
  const nPi = pi(t.B, C7); if (nPi !== t.n) { falhas++; out(`FALHOU pi(${t.B}) = ${nPi} != n = ${t.n}`); }
  if (t.j !== t.K + 1) { falhas++; out(`FALHOU j != K+1 na linha ${t.linha}`); }
  if (i && r > tab[i - 1].K / (tab[i - 1].n ** 2)) mono = false;
  num += t.K * t.n * t.n; den += t.n ** 4;
  out(`  draft:${t.linha} n=${t.n} B=${t.B} K_crit=${t.K} razao K_crit/n^2=${r.toFixed(4)}`);
}
out(`razao monotona decrescente em n? ${mono ? "sim" : "NAO"} (o draft:76 diz "decreasing")`);
out(`minimos quadrados K = c*n^2 sobre as 10 linhas: c = ${(num / den).toFixed(4)}`);
const r25 = 257 / (pi97 * pi97);
out(`B=97: pi(97)^2 = ${pi97 * pi97}; 0.43*pi(97)^2 = ${(0.43 * pi97 * pi97).toFixed(2)}; K_crit(97)>=257 da razao 257/625 = ${r25.toFixed(4)}`);
out(`B=5000: pi(5000) = ${pi5000}; 0.43*pi(5000)^2 = ${(0.43 * pi5000 * pi5000).toFixed(0)} (resultados_np_cm:72 diz "~192K"); 5000/97 = ${(5000 / 97).toFixed(1)}`);
out(`faixa das razoes no draft: [${Math.min(...tab.map((t) => t.K / t.n ** 2)).toFixed(4)}, ${Math.max(...tab.map((t) => t.K / t.n ** 2)).toFixed(4)}]`);

// ---------- E. refutacao do censo da montagem: todas as grafias de .43 no bundle ----------
out("\n## E. varredura do bundle inteiro: linhas com [.,]43 (qualquer digito antes) e contexto K_crit/K~/pi");
const todos = [];
(function anda(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) anda(p); else todos.push(p); } })(raiz);
let ilegiveis = 0, hitsE = 0;
for (const p of todos) {
  let s; try { s = fs.readFileSync(p, "utf8"); } catch { ilegiveis++; continue; }
  if (s.includes("�")) { ilegiveis++; continue; }
  s.replace(/\r\n/g, "\n").split("\n").forEach((l, i) => {
    if (/[.,]43(?![0-9])/.test(l) && /K_?\{?crit|K~|K\s*≈|π\(B\)|pi\(B\)|\\pi\(B\)/.test(l)) {
      hitsE++; out(`  ${path.relative(raiz, p).split(path.sep).join("/")}:${i + 1}`);
    }
  });
}
out(`arquivos varridos: ${todos.length}; ilegiveis (U+FFFD ou erro): ${ilegiveis}; linhas: ${hitsE}`);
const ctrlE = linhas(R.rg)[21];
const okE = /[.,]43(?![0-9])/.test(ctrlE) && /π\(B\)/.test(ctrlE); if (!okE) falhas++;
out(`controle positivo E (primos_gaps/RESUMO.md:22 casa os dois padroes): ${okE ? "OK" : "FALHOU"}`);

out(`\nmotor: node ${process.version}`);
out(`FALHAS: ${falhas}`);
return falhas;
}

module.exports = { crivo, pi, main };

if (require.main === module) process.exit(main(process.argv[2]) ? 1 : 0);
