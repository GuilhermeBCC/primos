// research-meta
// id: T-232.codigo.verifica-t232
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
//
// T-232 (OP-883, OP-886, OP-888). Le SOMENTE research/tarefas/T-232/bundle/arquivos/ e faz:
//   A. ground truth do crivo usado em C (pi(10^6), pi(10^7)) e p_25 = 97;
//   B. conferencia verbatim, por linha, de todo trecho que resultado.md e nota-datada.md citam
//      (registro Q abaixo) e, no sentido inverso, confere que cada trecho do registro aparece
//      em nota-datada.md ou resultado.md (um trecho registrado e nao usado e erro de redacao);
//   C. OP-883: tabela do draft (l.59-68), razoes K_crit/n^2, subidas, comparacao com a serie
//      publicada; varredura de "Iwaniec" nas tres fontes que o atribuem; criterio de morte;
//   D. OP-886: criterio de morte (varredura de citacao nos tres textos legados, com controle
//      positivo e tentativa de refutar o zero em prosa); linhas-alvo; linhas de Ziller e Ziller-Morack;
//   E. OP-888: linha O1-d do CSV de T-225, definicao das classes, contagens antes e depois.
// Uso: node verifica-t232.js [raiz-do-bundle]   (padrao: ../../bundle/arquivos relativo a este arquivo)
// Sai com codigo 1 se qualquer conferencia falhar.
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");

function crivo(n) {
  const c = new Uint8Array(n + 1); c[0] = c[1] = 1;
  for (let i = 2; i * i <= n; i++) if (!c[i]) for (let j = i * i; j <= n; j += i) c[j] = 1;
  return c;
}
function pi(n, c) { let k = 0; for (let i = 2; i <= n; i++) if (!c[i]) k++; return k; }

// CSV com campos entre aspas (sem quebra de linha dentro de campo neste arquivo, conferido na secao E)
function linhaCsv(l) {
  const r = []; let cur = "", q = false;
  for (let i = 0; i < l.length; i++) {
    const ch = l[i];
    if (q) { if (ch === '"') { if (l[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true; else if (ch === ",") { r.push(cur); cur = ""; } else cur += ch;
  }
  r.push(cur); return r;
}

function main(raizArg, saidaExtra) {
  const raiz = path.resolve(raizArg || path.join(__dirname, "..", "..", "bundle", "arquivos"));
  const outboxDir = path.join(__dirname, "..");
  let falhas = 0;
  const out = (s) => process.stdout.write(s + "\n");
  const falha = (m) => { falhas++; out("FALHA " + m); };
  const lerTudo = (rel) => fs.readFileSync(path.join(raiz, rel), "utf8").replace(/\r\n/g, "\n");
  const linhas = (rel) => lerTudo(rel).split("\n");
  // linha N de um arquivo comum (1-based) ou, para extrato "NNN| texto", a linha de numero NNN do integral
  const ehExtrato = (rel) => rel.includes("fontes-externas/");
  function L(rel, n) {
    if (ehExtrato(rel)) {
      for (const l of linhas(rel)) {
        const m = /^\s*(\d+)\| ?(.*)$/.exec(l);
        if (m && +m[1] === n) return m[2];
      }
      return null;
    }
    const v = linhas(rel); return n >= 1 && n <= v.length ? v[n - 1] : null;
  }

  const R = {
    draft: "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
    a021: "fontes-t225/openai-math/excertos/021a.excerto.txt",
    lean: "fontes-t225/openai-math/lean-docs/021.md",
    cow: "research/tarefas/T-226/fontes-externas/COW-1208-5342v2-extrato.md",
    hsa: "research/tarefas/T-226/fontes-externas/HSA-2012-jacobsrev-preprint-extrato.md",
    zil: "research/tarefas/T-226/fontes-externas/ZIL-1903-11973v2-extrato.md",
    zim: "research/tarefas/T-226/fontes-externas/ZIM-1611-03310v2-extrato.md",
    bac: "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
    rg: "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
    rc: "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
    razao: "research/tarefas/T-226/outbox/tabelas/razao-k2.txt",
    res225: "research/tarefas/T-225/outbox/resultado.md",
    csv225: "research/tarefas/T-225/outbox/tabelas/familia-x-afirmacao.csv",
    cont225: "research/tarefas/T-225/outbox/tabelas/tabela-contagem.txt",
    instr225: "research/tarefas/T-225/bundle/instrucoes.md",
    rc225: "research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md",
    tar225: "research/tarefas/T-225/tarefa.md",
    res226: "research/tarefas/T-226/outbox/resultado.md",
  };

  // ---------- A. ground truth ----------
  out("## A. ground truth");
  const C7 = crivo(1e7);
  for (const [x, esp] of [[1e6, 78498], [1e7, 664579]]) {
    const v = pi(x, C7); const ok = v === esp; if (!ok) falha(`pi(${x})`);
    out(`pi(${x}) = ${v} (tabela: ${esp}) ${ok ? "OK" : "FALHOU"}`);
  }
  const primos = []; for (let n = 2; primos.length < 60; n++) if (primos.every((p) => n % p)) primos.push(n);
  out(`p_25 = ${primos[24]} (esperado 97): ${primos[24] === 97 ? "OK" : "FALHOU"}; pi(97) = ${primos.filter((p) => p <= 97).length}`);
  if (primos[24] !== 97) falha("p_25");

  // ---------- B. registro de trechos verbatim ----------
  // [id, arquivo, linha, trecho exato dentro da linha]
  const Q = [
    ["Q-D23", R.draft, 23, "consistent with Iwaniec's theorem"],
    ["Q-D76a", R.draft, 76, "The ratio $K_{crit}/n^2$ is bounded and decreasing from 0.583 to 0.411 over the range $n = 6$ to $n = 25$"],
    ["Q-D76b", R.draft, 76, "confirming the quadratic upper bound $K_{crit}(n) = O(n^2)$ consistent with Iwaniec's theorem \\cite{Iwaniec78}"],
    ["Q-D76c", R.draft, 76, "The ratio has not stabilized to a constant"],
    ["Q-D178", R.draft, 178, "The quadratic upper bound $j(P_n\\#) = O(n^2)$ was proved by Iwaniec \\cite{Iwaniec78}."],
    ["Q-D203", R.draft, 203, "\\bibitem{Iwaniec78} H.~Iwaniec. On the problem of Jacobsthal. \\textit{Demonstratio Math.}, 11:225--231, 1978."],
    ["Q-D71", R.draft, 71, "the value $j(97\\#) = 258$ is cited from the OEIS and not independently confirmed by our solver"],
    ["Q-D71b", R.draft, 71, "For $B=97$, the solver timed out at 1200s for $K=258$"],
    ["Q-A77", R.a021, 77, "Iwaniec’s work on"],
    ["Q-A78", R.a021, 78, "the error term in the linear sieve gave an estimate of order k2 log2 k when the prime divisors"],
    ["Q-A79", R.a021, 79, "are the first k primes [14]"],
    ["Q-A84", R.a021, 84, "Iwaniec’s shifted-sieve argument removed two logarithmic factors and"],
    ["Q-A85", R.a021, 85, "established h(k) ≪ k2 log2 k for arbitrary prime sets [15, Theorem and Corollary, p. 226]."],
    ["Q-A87", R.a021, 87, "reaches the quadratic scale asked for by"],
    ["Q-A727", R.a021, 727, "[14] Henryk Iwaniec. On the error term in the linear sieve. Acta Arithmetica, 19(1):1–30,"],
    ["Q-A730", R.a021, 730, "[15] Henryk Iwaniec. On the problem of Jacobsthal. Demonstratio Mathematica, 11(1):225–"],
    ["Q-A781", R.a021, 781, "[29] Mario Ziller. New computational results on a conjecture of Jacobsthal. Preprint,"],
    ["Q-A120", R.a021, 120, "Ziller computed the"],
    ["Q-A121", R.a021, 121, "maximum over arbitrary prime sets through 43 prime factors [29, Section 3]."],
    ["Q-LEAN", R.lean, 9, "The earlier quadratic bound is also retained as a separate statement"],
    ["Q-C21", R.cow, 21, "In a letter to Erdos [1], Jacobsthal asked whether"],
    ["Q-C23", R.cow, 23, "h(k) ≤ C k2"],
    ["Q-C26", R.cow, 26, "both hold for all positive k and some constant C. Iwaniec’s proof [4] that"],
    ["Q-C28", R.cow, 28, "h(k) ≤ C (k log k)2"],
    ["Q-C30", R.cow, 30, "for an unknown constant C gives our closest approach to the ﬁrst of these conjectures."],
    ["Q-C655", R.cow, 655, "[4] H. Iwaniec, On the problem of Jacobsthal, Demonstratio Mathematica 11 (1978), 225–"],
    ["Q-H32", R.hsa, 32, "h(r) = j(p1p2 . . . pr)"],
    ["Q-H63", R.hsa, 63, "For h(r) also upper and lower bounds are known. Iwaniec [5] showed"],
    ["Q-H66", R.hsa, 66, "h(r) ≪ r2 log r."],
    ["Q-H746", R.hsa, 746, "[5] H. Iwaniec, On the error term in the linear sieve, Acta. Arith. 19 (1971), 1–30."],
    ["Q-Z67", R.zil, 67, "h(k) = j(pk#)."],
    ["Q-Z537", R.zil, 537, "h(k) H(k) Ω(k) ncov"],
    ["Q-Z544", R.zil, 544, "25 97 113 258 258"],
    ["Q-ZM38", R.zim, 38, "In other words, (j(n) − 1) is the greatest length m∗ = m − 1 of a sequence of consec-"],
    ["Q-ZM1323", R.zim, 1323, "25 97 258 128 4"],
    ["Q-ZM147", R.zim, 147, "h(n) = 2·ω(n) + 2."],
    ["Q-B604", R.bac, 604, "| 257 | SAT     | 713 s |"],
    ["Q-B605", R.bac, 605, "| 258 | TIMEOUT |   4 h |"],
    ["Q-B611", R.bac, 611, "K_crit(97) >= 257."],
    ["Q-B613", R.bac, 613, "A hipótese K_crit(97) = 257 permanece plausível, mas exige uma prova de UNSAT para K=258"],
    ["Q-B653", R.bac, 653, "Entretanto, este trabalho não reivindica prova de valores exatos da função de Jacobsthal."],
    ["Q-B669", R.bac, 669, "**Comparação com literatura.** É necessário comparar os resultados com valores conhecidos da função de Jacobsthal"],
    ["Q-B687", R.bac, 687, "Implementar um solver SAT/ILP para verificar satisfatibilidade de casos como (B=97, K=260)"],
    ["Q-G17", R.rg, 17, "**K_crit(97) ≥ 257** (CP-SAT confirma SAT; K=258 TIMEOUT 4h)"],
    ["Q-G52", R.rg, 52, "**Prova UNSAT para K=258** (B=97) — via SAT/ILP com certificado"],
    ["Q-G53", R.rg, 53, "**Comparar com literatura**: Jacobsthal exatos, sistemas de cobertura, Ford-Green-Konyagin"],
    ["Q-G59", R.rg, 59, "- Falta comparação formal com valores conhecidos de Jacobsthal"],
    ["Q-G60", R.rg, 60, "- K=258 TIMEOUT não prova UNSAT"],
    ["Q-R23", R.rc, 23, "**K_crit(97) ≥ 257** — confirmado por CP-SAT (vs 250 do annealing)"],
    ["Q-R24", R.rc, 24, "**Transição abrupta**: K=257 SAT (713s) → K=258 TIMEOUT (4h)"],
    ["Q-R45", R.rc, 45, "**Prova formal de UNSAT para K=258** (B=97) — certificado de impossibilidade"],
    ["Q-R48", R.rc, 48, "**Comparar com literatura** de Jacobsthal, sistemas de cobertura existentes"],
    ["Q-R53", R.rc, 53, "- K=258 TIMEOUT não prova UNSAT — precisa de solver mais potente ou certificado"],
    ["Q-T110", R.res225, 110, "O1-d — Bacias CRT (frente C/G, sem objetivo)"],
    ["Q-T110b", R.res225, 110, "| complementada | os valores para k = 25 = π(97) não estão no excerto. A classe pode subir para perde-precedência: ver proposta 1 |"],
    ["Q-I100", R.instr225, 100, "- **perde-precedencia**: a afirmacao reivindica originalidade ou novidade de um resultado que o"],
    ["Q-I101", R.instr225, 101, "manuscrito enuncia, OU que a bibliografia do manuscrito atribui a trabalho anterior (citacao no"],
    ["Q-I102", R.instr225, 102, "manuscrito conta como literatura; registrar qual referencia)."],
    ["Q-I103", R.instr225, 103, "- **complementada**: o manuscrito da resultado relacionado que nao muda o status da afirmacao."],
    ["Q-I95", R.instr225, 96, "- **superada**: o manuscrito declara provar algo que a afirmacao do projeto trata como aberto,"],
    ["Q-I96", R.instr225, 97, "conjectural ou como alvo/proximo passo, ou declara cota estritamente melhor que a que a"],
  ];
  out("\n## B. trechos verbatim (arquivo:linha, comparacao por indexOf na linha; extratos pela numeracao do integral)");
  const nota = fs.existsSync(path.join(outboxDir, "nota-datada.md")) ? fs.readFileSync(path.join(outboxDir, "nota-datada.md"), "utf8") : "";
  const resu = fs.existsSync(path.join(outboxDir, "resultado.md")) ? fs.readFileSync(path.join(outboxDir, "resultado.md"), "utf8") : "";
  let nOK = 0;
  for (const [id, rel, n, txt] of Q) {
    const lin = L(rel, n);
    const ok = lin !== null && lin.indexOf(txt) >= 0;
    if (ok) nOK++; else falha(`${id} ${rel}:${n}`);
    out(`${ok ? "OK   " : "FALHA"} ${id} ${path.basename(rel)}:${n}`);
  }
  out(`trechos OK: ${nOK} de ${Q.length}`);
  // sentido inverso: trecho registrado tem de aparecer em nota-datada.md ou resultado.md
  // (normalizando so a barra invertida dupla de escape de Markdown nao e feito: a nota usa o texto como esta)
  if (nota || resu) {
    let usados = 0; const naoUsados = [];
    for (const [id, , , txt] of Q) { if (nota.includes(txt) || resu.includes(txt)) usados++; else naoUsados.push(id); }
    out(`trechos registrados que aparecem em nota-datada.md ou resultado.md: ${usados} de ${Q.length}`);
    if (naoUsados.length) out(`registrados mas nao encontrados na redacao (conferir se a nota os cita com outra grafia): ${naoUsados.join(", ")}`);
  } else out("(nota-datada.md e resultado.md ainda nao existem: sentido inverso nao conferido)");

  // B2. todo trecho entre *"..."* (italico com aspas) fora de bloco de codigo, em nota-datada.md e resultado.md,
  // tem de existir em algum arquivo do bundle (corpus normalizado: prefixo "NNN| " e <FF> dos extratos removidos,
  // "*" e quebras de linha colapsados em espaco simples)
  function corpus() {
    const partes = [];
    (function anda(dir) {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) anda(p);
        else if (/\.(md|txt|tex|csv|js)$/.test(e.name)) {
          let t = fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
          if (p.includes("fontes-externas")) t = t.split("\n").map((l) => l.replace(/^\s*\d+\| ?/, "")).join("\n");
          partes.push(t.replace(/<FF>/g, ""));
        }
      }
    })(raiz);
    for (const nome of ["tarefa.md", "instrucoes.md"]) { const p = path.join(raiz, "..", nome); if (fs.existsSync(p)) partes.push(fs.readFileSync(p, "utf8")); }
    return partes.join("\n").replace(/[*]/g, "").replace(/\s+/g, " ");
  }
  out("\n## B2. citacoes em italico com aspas de nota-datada.md e resultado.md existem no bundle");
  if (nota || resu) {
    const C = corpus();
    let tot = 0, bad = 0;
    const cerca = "`".repeat(3);
    for (const [nome, txt] of [["nota-datada.md", nota], ["resultado.md", resu]]) {
      const semCodigo = txt.split(cerca).filter((_, i) => i % 2 === 0).join("\n");
      for (const m of semCodigo.matchAll(/\*"([^"]+)"\*/g)) {
        tot++;
        const q = m[1].replace(/[*]/g, "").replace(/\s+/g, " ").trim();
        if (!C.includes(q)) { bad++; falha("citacao ausente do bundle em " + nome + ": " + q.slice(0, 90)); }
      }
    }
    out("citacoes italico-com-aspas conferidas: " + tot + "; ausentes do corpus do bundle: " + bad + " (corpus: " + Math.round(C.length / 1000) + "k caracteres)");
  } else out("(nota-datada.md e resultado.md ainda nao existem)");

  // ---------- C. OP-883 ----------
  out("\n## C. OP-883 (draft: Iwaniec e 'decreasing')");
  const d = linhas(R.draft);
  const iwLinhas = []; d.forEach((l, i) => { if (/Iwaniec/.test(l)) iwLinhas.push(i + 1); });
  out(`linhas do draft com "Iwaniec" (RegExp do Node, 1 arquivo, ${d.length} linhas): ${iwLinhas.join(", ")}`);
  if (iwLinhas.join() !== "23,29,76,178,203") falha("linhas Iwaniec no draft");
  // criterio de morte OP-883: o texto-alvo ja trouxe a correcao?
  const l76 = d[75], l178 = d[177];
  const morreA = !(/decreasing/.test(l76)) || !(/was proved by Iwaniec/.test(l178));
  const comentErrata = d.filter((l) => /^\s*%.*(T-232|OP-883|errata|log factor|logarithm)/i.test(l));
  out(`'decreasing' na l.76: ${/decreasing/.test(l76)}; 'was proved by Iwaniec' na l.178: ${/was proved by Iwaniec/.test(l178)}; comentarios % de errata no draft: ${comentErrata.length}`);
  out(`criterio de morte de OP-883 disparou (texto-alvo ja corrigido)? ${morreA || comentErrata.length > 0 ? "SIM" : "NAO"}`);
  if (morreA || comentErrata.length > 0) falha("criterio de morte OP-883 disparou");
  out(`pontos de insercao no draft: l.77 em branco: ${d[76] === ""}; l.179 em branco: ${d[178] === ""}; l.76 e l.178 sao os paragrafos citados: ${/^The ratio/.test(d[75]) && /^Jacobsthal's function and covering/.test(d[177])}`);
  if (d[76] !== "" || d[178] !== "" || !/^The ratio/.test(d[75]) || !/^Jacobsthal's function and covering/.test(d[177])) falha("pontos de insercao do draft");
  // tabela l.59-68
  const tab = [];
  for (let n = 59; n <= 68; n++) {
    const m = /^(\d+)\s*&\s*(\d+)\s*&\s*(\d+)\s*&\s*(\d+)\s*&/.exec(d[n - 1]);
    if (!m) { falha(`linha de tabela ${n} nao parseia: ${d[n - 1]}`); continue; }
    tab.push({ linha: n, n: +m[1], B: +m[2], K: +m[3], j: +m[4] });
  }
  out(`linhas da tabela parseadas: ${tab.length} (esperado 10)`);
  if (tab.length !== 10) falha("tabela do draft");
  let rises = [];
  out("n\tB\tK_crit\tj(OEIS)\tpi(B)\tK/n^2\tlinha");
  tab.forEach((r, i) => {
    r.pi = primos.filter((p) => p <= r.B).length; r.q = r.K / (r.n * r.n);
    if (r.pi !== r.n) falha(`pi(B) != n em ${r.linha}`);
    if (r.j !== r.K + 1) falha(`j != K+1 em ${r.linha}`);
    out(`${r.n}\t${r.B}\t${r.K}\t${r.j}\t${r.pi}\t${r.q.toFixed(4)}\t${r.linha}`);
    if (i > 0 && r.q > tab[i - 1].q) rises.push(`${tab[i - 1].n}->${r.n}: ${tab[i - 1].q.toFixed(4)} -> ${r.q.toFixed(4)} (+${(r.q - tab[i - 1].q).toFixed(4)})`);
  });
  out(`subidas consecutivas da razao K/n^2 na tabela do draft (${rises.length}): ${rises.join(" ; ")}`);
  if (rises.length < 1) falha("nenhuma subida: 'decreasing' seria literalmente verdadeiro; OP-883(b) cai");
  out(`extremos: primeiro ${tab[0].q.toFixed(4)} (texto: 0.583), ultimo ${tab[9].q.toFixed(4)} (texto: 0.411)`);
  if (tab[0].q.toFixed(3) !== "0.583" || tab[9].q.toFixed(3) !== "0.411") falha("extremos nao batem com o texto da l.76");
  // comparacao com a serie publicada (T-226 razao-k2.txt)
  const serie = new Map();
  for (const l of linhas(R.razao)) {
    const m = /^(\d+)\t(\d+)\t(\d+)\t(\d+)\t([0-9.]+)\t([0-9.]+)$/.exec(l);
    if (m) serie.set(+m[1], { p: +m[2], h: +m[3], hm1: +m[4], q: +m[5] });
  }
  out(`serie publicada (razao-k2.txt): ${serie.size} linhas, k de ${Math.min(...serie.keys())} a ${Math.max(...serie.keys())}`);
  if (serie.size !== 49) falha("serie publicada nao tem 49 linhas");
  let casam = 0;
  for (const r of tab) { const s = serie.get(r.n); if (s && s.p === r.B && s.h === r.j && s.hm1 === r.K) casam++; else out(`  nao casa: n=${r.n}`); }
  out(`linhas da tabela do draft que casam com a serie publicada (p_k, h(k), h(k)-1 = B, j, K_crit): ${casam} de ${tab.length}`);
  if (casam !== 10) falha("tabela do draft nao casa com a serie publicada");
  const ks = [...serie.keys()].sort((a, b) => a - b);
  const qsub = []; for (let i = 1; i < ks.length; i++) if (serie.get(ks[i]).hm1 / (ks[i] * ks[i]) > serie.get(ks[i - 1]).hm1 / (ks[i - 1] * ks[i - 1])) qsub.push(ks[i]);
  out(`k (6..54) em que (h(k)-1)/k^2 sobe em relacao a k-1: ${qsub.length} de ${ks.length - 1} passos: ${qsub.join(",")}`);
  const qmin = Math.min(...ks.map((k) => serie.get(k).hm1 / (k * k))), qmax = Math.max(...ks.map((k) => serie.get(k).hm1 / (k * k)));
  out(`(h(k)-1)/k^2 em k=6..54: maximo ${qmax.toFixed(4)}, minimo ${qmin.toFixed(4)}; em k=54: ${(serie.get(54).hm1 / 2916).toFixed(4)}, em k=25: ${(serie.get(25).hm1 / 625).toFixed(4)}`);
  // varredura de "Iwaniec" nas tres fontes que o atribuem (denominador = extrato/excerto, nao o integral)
  out("\nvarredura de /Iwaniec/ nas tres fontes (RegExp do Node, por linha; extratos: linhas 'NNN|' do integral; denominador = o que o extrato contem):");
  for (const [nome, rel] of [["021a excerto", R.a021], ["Costello-Watts extrato", R.cow], ["Hajdu-Saradha extrato", R.hsa]]) {
    const v = linhas(rel); const hits = [];
    v.forEach((l, i) => { if (/Iwaniec/.test(l)) hits.push(ehExtrato(rel) ? ((/^\s*(\d+)\|/.exec(l) || [])[1] || `arq:${i + 1}`) : i + 1); });
    out(`  ${nome}: ${v.length} linhas no arquivo; linhas com Iwaniec: ${hits.join(", ")}`);
  }
  // controle positivo da varredura: o mesmo RegExp reencontra Iwaniec em cada uma das tres fontes
  for (const rel of [R.a021, R.cow, R.hsa]) if (!linhas(rel).some((l) => /Iwaniec/.test(l))) falha(`controle positivo Iwaniec em ${rel}`);
  out("  controle positivo (a mesma RegExp reencontra Iwaniec nas tres fontes): OK");
  // nenhum dos trechos atribui a Iwaniec cota sem log: confere que cada atribuicao registrada traz 'log'
  for (const [id] of [["Q-A78"], ["Q-A85"], ["Q-C28"], ["Q-H66"]]) {
    const q = Q.find((x) => x[0] === id); if (!/log/.test(q[3])) falha(`${id} sem 'log'`);
  }
  out("  as quatro atribuicoes registradas (Q-A78, Q-A85, Q-C28, Q-H66) trazem fator log: OK");

  // ---------- D. OP-886 ----------
  out("\n## D. OP-886 (K_crit(97) = 257 e valor tabelado)");
  const alvos = [["Bacias", R.bac], ["primos_gaps/RESUMO", R.rg], ["complexidade/RESUMO", R.rc]];
  const reCita = /Ziller|Hagedorn|Morack|Costello|Hajdu|Saradha/;
  let totLin = 0, totHits = 0;
  for (const [nome, rel] of alvos) {
    const v = linhas(rel); totLin += v.length;
    const h = []; v.forEach((l, i) => { if (reCita.test(l)) h.push(i + 1); }); totHits += h.length;
    out(`  ${nome}: ${v.length} linhas; linhas com Ziller|Hagedorn|Morack|Costello|Hajdu|Saradha: ${h.length}`);
  }
  out(`  denominador: 3 arquivos, ${totLin} linhas; hits: ${totHits}`);
  const ctrl = d.some((l) => /Hajdu/.test(l));
  out(`  controle positivo (mesmo RegExp reencontra 'Hajdu' no draft, que o cita em l.178 e l.203): ${ctrl ? "OK" : "FALHOU"}`);
  if (!ctrl) falha("controle positivo OP-886");
  // tentativa de refutar o zero: afirmacao em prosa sem o nome
  const rePro = /literatura|tabelad|publicad|j\(P|Jacobsthal exatos|valores conhecidos|OEIS/i;
  out("  tentativa de refutar o zero (afirmacao em prosa sem o nome; RegExp /literatura|tabelad|publicad|j\\(P|Jacobsthal exatos|valores conhecidos|OEIS/i):");
  let proHits = 0;
  for (const [nome, rel] of alvos) {
    linhas(rel).forEach((l, i) => { if (rePro.test(l)) { proHits++; out(`    ${nome}:${i + 1}: ${l.trim().slice(0, 150)}`); } });
  }
  out(`  linhas em prosa devolvidas: ${proHits} (leitura de cada uma a cargo do resultado.md)`);
  const morreB = totHits > 0;
  out(`criterio de morte de OP-886 (os tres textos ja citam Ziller/Hagedorn) disparou? ${morreB ? "SIM" : "NAO"}`);
  if (morreB) falha("criterio de morte OP-886 disparou");
  // valor tabelado: Ziller e Ziller-Morack
  const zl = L(R.zil, 544).trim().split(/\s+/).map(Number), zm = L(R.zim, 1323).trim().split(/\s+/).map(Number);
  out(`  Ziller Tab. 2 l.544: k=${zl[0]} p_k=${zl[1]} q_k=${zl[2]} h=${zl[3]} H=${zl[4]}  => j(P_25) - 1 = ${zl[3] - 1}`);
  out(`  Ziller-Morack Tab. 1 l.1323: n=${zm[0]} p_n=${zm[1]} h(n)=${zm[2]} omega=${zm[3]} nseq=${zm[4]}; 2*omega+2 = ${2 * zm[3] + 2}`);
  if (zl[0] !== 25 || zl[1] !== 97 || zl[3] !== 258 || zl[4] !== 258) falha("linha de Ziller");
  if (zm[0] !== 25 || zm[1] !== 97 || zm[2] !== 258 || 2 * zm[3] + 2 !== 258) falha("linha de Ziller-Morack");
  if (zl[3] - 1 !== 257) falha("258-1");
  out(`  K_crit(97) do lab (Bacias l.604-605: K=257 SAT, K=258 TIMEOUT) e do draft (l.68: 257): ${tab[9].K} ; ponte: ${zl[3] - 1} = ${tab[9].K}: ${zl[3] - 1 === tab[9].K ? "OK" : "FALHOU"}`);
  if (zl[3] - 1 !== tab[9].K) falha("K do draft");
  out(`  inconsistencia adjacente (nao e objeto): legenda do draft l.71 diz TIMEOUT a 1200s para K=258; Bacias l.605 diz 4 h.`);
  // linha de T-226 que declara a ponte e as ressalvas (para citacao na nota)
  const r226 = lerTudo(R.res226);
  for (const f of ["**Ramo do critério de morte que se aplica: j(P_25) − 1 = 257", "NÃO foi lido", "HTTP 403"]) {
    out(`  RES-T-226 contem '${f.slice(0, 50)}': ${r226.includes(f)}`);
  }

  // ---------- E. OP-888 ----------
  out("\n## E. OP-888 (celula 021 x O1-d de T-225)");
  const csv = linhas(R.csv225).filter((l) => l.length);
  const cab = linhaCsv(csv[0]); const idxClasse = cab.indexOf("classe"), idxObj = cab.indexOf("objetivo");
  const cel = csv.slice(1).map(linhaCsv);
  out(`  CSV: cabecalho ${cab.join("|")}; ${cel.length} celulas de dados; campos por linha: ${[...new Set(cel.map((c) => c.length))].join(",")}`);
  if (cel.length !== 138 || new Set(cel.map((c) => c.length)).size !== 1) falha("estrutura do CSV");
  const o1d = cel.filter((c) => c[1] === "O1-d");
  for (const c of o1d) out(`  fam ${c[0]} O1-d classe=${c[idxClasse]}`);
  const c021 = o1d.find((c) => c[0] === "021");
  if (!c021 || c021[idxClasse] !== "complementada") falha("021 x O1-d nao e complementada na copia de T-225");
  const cont = {}; for (const c of cel) cont[c[idxClasse]] = (cont[c[idxClasse]] || 0) + 1;
  const ordem = (o) => Object.keys(o).sort();
  out(`  contagem por classe, do CSV: ${JSON.stringify(cont)}`);
  const lcont = linhas(R.cont225).find((l) => l.startsWith("por classe:"));
  out(`  contagem declarada em tabela-contagem.txt: ${lcont}`);
  const decl = JSON.parse(lcont.slice("por classe:".length).trim());
  const iguais = ordem(cont).join() === ordem(decl).join() && ordem(cont).every((k) => cont[k] === decl[k]);
  out(`  CSV e tabela-contagem.txt concordam: ${iguais ? "OK" : "FALHOU"}`);
  if (!iguais) falha("contagem T-225");
  const depois = { ...cont }; depois.complementada -= 1; depois["perde-precedencia"] = (depois["perde-precedencia"] || 0) + 1;
  out(`  contagem por classe APOS a errata (021 x O1-d: complementada -> perde-precedencia): ${JSON.stringify(depois)} (soma ${Object.values(depois).reduce((a, b) => a + b, 0)})`);
  const crit = new Set(["superada", "contradita", "perde-precedencia"]);
  const nCritAntes = cel.filter((c) => crit.has(c[idxClasse])).length;
  out(`  celulas em superada|contradita|perde-precedencia: antes ${nCritAntes}, depois ${nCritAntes + 1}`);
  const frente = "frente C/G, sem objetivo (registrada, nao conta)";
  out(`  O1-d, campo objetivo da celula 021: '${c021[idxObj]}' (igual a '${frente}': ${c021[idxObj] === frente}); logo a errata nao altera a contagem que conta para o criterio de T-225 (so 003xO6-a): ${c021[idxObj] === frente ? "OK" : "FALHOU"}`);
  if (c021[idxObj] !== frente) falha("O1-d nao e frente C/G");
  // criterio de morte OP-888: T-225 ja traz a errata?
  const t225 = [["resultado.md", lerTudo(R.res225)], ["RC-T-225", lerTudo(R.rc225)], ["tarefa.md", lerTudo(R.tar225)], ["CSV", lerTudo(R.csv225)]];
  for (const [nome, txt] of t225) {
    const ls = txt.split("\n"); const h = [];
    ls.forEach((l, i) => { if (/O1-d/.test(l)) h.push(i + 1); });
    out(`  T-225 ${nome}: linhas com O1-d: ${h.length ? h.join(",") : "nenhuma"}`);
  }
  const rc225 = linhas(R.rc225);
  const algumaErrata = [R.res225, R.rc225, R.tar225, R.csv225].some((rel) => linhas(rel).some((l) => /O1-d/.test(l) && /perde-precedencia|perde-preced|errata/i.test(l) && !/proposta 1|Pode virar|pode subir/i.test(l)));
  out(`  alguma linha com O1-d que ja declare perde-precedencia/errata (fora do 'pode subir ... proposta 1')? ${algumaErrata ? "SIM" : "NAO"}`);
  if (algumaErrata) falha("criterio de morte OP-888 disparou");
  out(`  criterio de morte de OP-888 disparou? ${algumaErrata ? "SIM" : "NAO"}`);

  out(`\nmotor: node ${process.version}`);
  out(`FALHAS: ${falhas}`);
  return falhas;
}

module.exports = { crivo, pi, linhaCsv, main };

if (require.main === module) process.exit(main(process.argv[2]) ? 1 : 0);
