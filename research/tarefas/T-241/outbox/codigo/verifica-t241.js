// research-meta
// id: T-241.codigo.verifica-t241
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
//
// T-241 (OP-904, OP-905). Le SOMENTE research/tarefas/T-241/bundle/arquivos/ e faz:
//   A. ground truth do crivo (pi(10^6), pi(10^7)) e p_25 = 97, sum(p<=97) = 1060 (o artigo da Frente G diz 1060 booleanas);
//   B. conferencia verbatim, por linha, de todo trecho que resultado.md e nota-datada.md citam (registro Q);
//   C. impressao digital das duas formulacoes CP-SAT (texto integral congelado no extrato) contra o metodo do draft
//      (Frente C) e contra o Experimento 9/10 (Frente G): quantas das propriedades de cada texto cada script satisfaz;
//   D. onde aparece cada limite de tempo (1200 s e 4 h) em cada texto, com denominador e controle positivo;
//   E. ausencia de registro de execucao (S1, S3, S5 do extrato) lida do extrato, nao refeita (o git esta fora do bundle).
// Uso: node research/tarefas/T-241/outbox/codigo/verifica-t241.js [raiz do repositorio]
// Saida: stdout (copiada para outbox/tabelas/verifica-t241.txt). Exit 0 so se falhas == 0.
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function main() {
  const RAIZ = path.resolve(process.argv[2] || path.join(__dirname, "..", "..", "..", "..", ".."));
  const BUNDLE = path.join(RAIZ, "research", "tarefas", "T-241", "bundle", "arquivos");
  let falhas = 0;
  const out = [];
  const say = (s = "") => out.push(s);
  const falha = (s) => { falhas += 1; say("FALHA: " + s); };

  function ler(rel) {
    const abs = path.join(BUNDLE, rel);
    if (!fs.existsSync(abs)) { falha("arquivo ausente do bundle: " + rel); return { linhas: [], sha: "-" }; }
    const buf = fs.readFileSync(abs);
    return { linhas: buf.toString("utf8").replace(/\r\n/g, "\n").split("\n"), sha: crypto.createHash("sha256").update(buf).digest("hex") };
  }
  const F = {
    draft: "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
    tex: "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
    bacias: "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
    resGaps: "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
    resC: "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
    ext: "research/tarefas/T-241/fontes-externas/codigo-git-extrato.md",
    hag: "research/tarefas/T-236/fontes-externas/HAG-2009-mcom-78-266-extrato.md",
    r236: "research/tarefas/T-236/outbox/resultado.md",
    r226: "research/tarefas/T-226/outbox/resultado.md",
    r232: "research/tarefas/T-232/outbox/resultado.md",
    op904: "research/oportunidades/OP-904-draft-da-frente-c-diz-timeout-de-1200-s-em-k-258-e-o-texto-d.md",
    op905: "research/oportunidades/OP-905-hagedorn-2009-lido-no-corpo-fecha-o-vao-de-prioridade-de-h-2.md",
  };
  const T = {};
  for (const [k, v] of Object.entries(F)) T[k] = ler(v);

  // ---------------------------------------------------------------- A
  say("## A. Ground truth");
  function crivo(n) { const c = new Uint8Array(n + 1); let pi = 0; const ps = []; for (let i = 2; i <= n; i++) { if (!c[i]) { pi++; if (i <= 200) ps.push(i); for (let j = i * i; j <= n; j += i) c[j] = 1; } } return { pi, ps }; }
  const c6 = crivo(1e6), c7 = crivo(1e7);
  say(`pi(10^6) = ${c6.pi} (esperado 78498); pi(10^7) = ${c7.pi} (esperado 664579)`);
  if (c6.pi !== 78498 || c7.pi !== 664579) falha("crivo reprovou na tabela");
  const p97 = c6.ps.filter((p) => p <= 97);
  say(`primos <= 97: ${p97.length} (p_25 = ${p97[24]}); soma = ${p97.reduce((a, b) => a + b, 0)} (o artigo da Frente G diz 1060 booleanas, l.271)`);
  if (p97.length !== 25 || p97[24] !== 97 || p97.reduce((a, b) => a + b, 0) !== 1060) falha("p_25 / soma 1060");

  // ---------------------------------------------------------------- B
  say("");
  say("## B. Trechos citados, conferidos verbatim por linha");
  // [id, arquivo, linha (1-based), trecho]
  const Q = [
    ["Q-D48", "draft", 48, "recording the solver status (SAT, UNSAT, or TIMEOUT), wall-clock time, and number of search branches"],
    ["Q-D68", "draft", 68, "25 & 97 & 257 & 258 & TIMEOUT$^*$ & \\checkmark"],
    ["Q-D71", "draft", 71, "timed out at 1200s for $K=258$ rather than proving UNSAT"],
    ["Q-D98", "draft", 98, "the number of branches grows from $\\sim$4,000 at $K=85$"],
    ["Q-D211", "draft", 211, "the caption (line 71) says the solver timed out at 1200 s for K=258; the lab text (Bacias CRT, line 605) says 4 h."],
    ["Q-B594", "bacias", 594, "## 14. Experimento 10 — Solver CP-SAT e Fronteira Formal para B=97"],
    ["Q-B596", "bacias", 596, "foi executado um experimento auxiliar com solver CP-SAT"],
    ["Q-B602", "bacias", 602, "| 255 | SAT     |   9 s |"],
    ["Q-B603", "bacias", 603, "| 256 | SAT     | 670 s |"],
    ["Q-B604", "bacias", 604, "| 257 | SAT     | 713 s |"],
    ["Q-B605", "bacias", 605, "| 258 | TIMEOUT |   4 h |"],
    ["Q-B609", "bacias", 609, "O salto de cerca de 12 minutos para timeout em 4 horas"],
    ["Q-G17", "resGaps", 17, "K=258 TIMEOUT 4h"],
    ["Q-C24", "resC", 24, "K=257 SAT (713s) → K=258 TIMEOUT (4h)"],
    ["Q-C4", "resC", 3, "**Frente C**"],
    ["Q-T271", "tex", 271, "a CP-SAT solver (Google OR-Tools, 8~threads) was applied to the covering problem for $B{=}97$"],
    ["Q-T271b", "tex", 271, "$\\sum_{p \\le 97} p = 1060$ Boolean variables with one-hot constraints per prime"],
    ["Q-T271c", "tex", 271, "Symmetry breaking fixes $\\phi_2 = 0$"],
    ["Q-T281", "tex", 279, "250 & 62\\,s & SAT"],
    ["Q-T284", "tex", 284, "258 & $>$\\,4\\,h & TIMEOUT"],
    ["Q-T285", "tex", 285, "260 & $>$\\,4\\,h & TIMEOUT"],
    ["Q-T290", "tex", 290, "neither a solution nor a proof of infeasibility was obtained within 4~hours"],
    ["Q-T317", "tex", 317, "the value $h(25) = j(P_{25}\\#) = 258$ is known~\\cite{Hagedorn2009}"],
    ["Q-T319", "tex", 319, "$K{=}258$ entered timeout after 4~hours"],
    ["Q-T376", "tex", 376, "consistent with the known Jacobsthal value $h(25) = 258$~\\cite{Hagedorn2009}"],
    ["Q-T383", "tex", 383, "\\bibitem{Hagedorn2009}"],
    ["Q-T385", "tex", 385, "\\textit{Computation of Jacobsthal's function $h(n)$ for $n < 50$}"],
    ["Q-T386", "tex", 386, "Mathematics of Computation, \\textbf{78}(266), 1073--1087, 2009."],
    ["Q-O904a", "op904", 18, "`draft_artigo_fase1.tex` l.71 diz que o solver deu timeout em 1200 s para K=258"],
    ["Q-O905a", "op905", 17, "Hagedorn (Math. Comp. 78, 2009), Tabela 1, publica h(25) = 258"],
    ["Q-H86", "hag", null, "15 100   25 258           35 432"],
    ["Q-H94", "hag", null, "us to calculate h(n) for 25 ≤ k ≤ 49."],
    ["Q-R236-1", "r236", null, "| Hagedorn, *Computation of Jacobsthal's function h(n) for n < 50* | Math. Comp. 78 (2009), n. 266, pp. 1073-1087 | publicado em 2008-11-20"],
    ["Q-R236-2", "r236", null, "[LIDO — texto completo de cópia do Internet Archive, sem conferência byte a byte com o ams.org, 1044 linhas; extrato HAG, linhas 59-61]"],
    ["Q-R236-3", "r236", null, "A afirmação \"primeiro a publicar h(25)\" **não** está feita"],
    ["Q-R226-88", "r226", 88, "h(25) é, portanto, provavelmente Hagedorn 2009 — **não lido**; isso fica como vão"],
    ["Q-R226-195", "r226", 195, "- **Fonte primária não lida:** Hagedorn 2009 (HTTP 403). Prioridade histórica de h(25) fica aberta."],
  ];
  for (const [id, f, linha, trecho] of Q) {
    const L = T[f].linhas;
    const achadas = [];
    L.forEach((l, i) => { if (l.includes(trecho)) achadas.push(i + 1); });
    let ok;
    if (linha === null) ok = achadas.length >= 1;
    else ok = achadas.includes(linha);
    say(`${ok ? "ok " : "NAO"} ${id.padEnd(10)} ${F[f].split("/").pop().slice(0, 34).padEnd(34)} esperado l.${linha === null ? "(qualquer)" : linha}; achado em l.${achadas.join(",") || "-"}`);
    if (!ok) falha(id + " nao confere na linha esperada");
  }
  say(`quantidade de trechos: ${Q.length}`);

  // ---------------------------------------------------------------- C
  say("");
  say("## C. Impressao digital das formulacoes (texto integral congelado no extrato)");
  const ext = T.ext.linhas;
  function secao(rotulo) {
    const ini = ext.findIndex((l) => l.startsWith("### " + rotulo + " "));
    if (ini < 0) { falha("secao " + rotulo + " ausente do extrato"); return []; }
    let a = ini; while (a < ext.length && !ext[a].startsWith("```")) a++;
    const corpo = [];
    for (let i = a + 1; i < ext.length && !ext[i].startsWith("```"); i++) corpo.push(ext[i].replace(/^\s*\d+\| ?/, ""));
    return corpo;
  }
  const ORQ = secao("ORQ"), SBM = secao("SBM"), LOG = secao("LOG");
  say(`linhas lidas do extrato: ORQ ${ORQ.length} (esperado 138), SBM ${SBM.length} (esperado 103), LOG ${LOG.length} (esperado 12)`);
  if (ORQ.length !== 138 || SBM.length !== 103 || LOG.length !== 12) falha("tamanho dos scripts no extrato");
  const tem = (L, re) => L.map((l, i) => (re.test(l) ? i + 1 : 0)).filter(Boolean);
  const props = [
    ["P1 variavel booleana one-hot por (primo, resto)", /NewBoolVar\(f'x_\{p\}_\{r\}'\)|AddExactlyOne/],
    ["P2 fixa phi_2 = 0 (x[2][0] == 1)", /x\[2\]\[0\]\s*==\s*1/],
    ["P3 num_search_workers = 8", /num_search_workers\s*=\s*8/],
    ["P4 variavel inteira phi_p com OnlyEnforceIf", /NewIntVar\(0,\s*p\s*-\s*1|OnlyEnforceIf/],
    ["P5 grava NumBranches (ramos de busca)", /NumBranches\(\)/],
    ["P6 grava status, tempo e ramos em CSV", /writer\.writerow\(\[B,\s*K,\s*status/],
    ["P7 limite de tempo literal 1200", /timeout_sec\s*=\s*1200/],
    ["P8 limite de tempo literal 14400 ou 4 h", /14400|\b4 ?h\b|hours/],
    ["P9 alvo B = 97 na lista de execucao", /\(97,\s*\d+\)/],
    ["P10 alvos B = 101..109", /\(10[1379],\s*\d+,\s*\d+\)/],
  ];
  say("| propriedade | orquestrador (Frente C) | solver_bs_multi (Frente G/primos_gaps) |");
  say("|---|---|---|");
  for (const [nome, re] of props) {
    const a = tem(ORQ, re), b = tem(SBM, re);
    say(`| ${nome} | ${a.length ? "sim, l." + a.join(",") : "nao"} | ${b.length ? "sim, l." + b.join(",") : "nao"} |`);
  }
  // Propriedades pedidas por cada texto
  const pDraft = [4, 5].map((i) => props[i]); // P5 e P6 (draft l.48: status, tempo, ramos)
  const pTex = [0, 1, 2].map((i) => props[i]); // P1-P3 (tex l.271)
  const conta = (L, ps) => ps.filter(([, re]) => tem(L, re).length > 0).length;
  say("");
  say(`texto da Frente C (draft l.48: status + tempo + ramos): orquestrador satisfaz ${conta(ORQ, pDraft)} de ${pDraft.length}; solver_bs_multi satisfaz ${conta(SBM, pDraft)} de ${pDraft.length}`);
  say(`texto da Frente G (tex l.271: one-hot, phi_2 = 0, 8 threads): orquestrador satisfaz ${conta(ORQ, pTex)} de ${pTex.length}; solver_bs_multi satisfaz ${conta(SBM, pTex)} de ${pTex.length}`);
  if (conta(ORQ, pDraft) !== 2 || conta(SBM, pDraft) !== 0) falha("impressao do draft nao dá 2/2 e 0/2");
  if (conta(ORQ, pTex) !== 0 || conta(SBM, pTex) !== 3) falha("impressao da Frente G nao dá 0/3 e 3/3");
  say("Limite: o draft nao diz 'um ramo por no'; P5/P6 medem so que o script grava ramos. A impressao liga formulacao a texto, nao liga execucao a script.");
  // 1200 s x tempos do lab
  say("");
  say("1200 s contra os tempos da tabela do lab (Q-B602..Q-B604): " + [9, 670, 713].map((t) => `${t} s ${t <= 1200 ? "<=" : ">"} 1200 s`).join("; ") + ". Os tempos sao de uma execucao (a de 4 h) e nao dizem em quanto tempo o orquestrador resolveria K=257: o modelo dele e outro (P4).");

  // ---------------------------------------------------------------- D
  say("");
  say("## D. Onde cada limite de tempo aparece em cada texto (por linha; RegExp do Node, sem flag i)");
  const consultas = [
    ["1200", /(^|[^0-9])1200(?!\d)/],
    ["4 h", /\b4 ?h\b|4~hours|4 horas|4\\,h|4\\,\\mathrm\{h\}|>\$\\,4\\,h/],
    ["14400", /14400/],
  ];
  const alvo = ["draft", "tex", "bacias", "resGaps", "resC"];
  say("| texto | linhas | 1200 | 4 h | 14400 |");
  say("|---|--:|---|---|---|");
  let totalLinhas = 0;
  for (const f of alvo) {
    const L = T[f].linhas; totalLinhas += L.length;
    const cel = consultas.map(([, re]) => tem(L, re));
    say(`| ${F[f].split("/").pop()} | ${L.length} | ${cel[0].join(",") || "-"} | ${cel[1].join(",") || "-"} | ${cel[2].join(",") || "-"} |`);
  }
  say(`denominador: ${alvo.length} arquivos, ${totalLinhas} linhas. Controle positivo: '4 h' reencontra l.605 em Bacias e l.17 em RESUMO de primos_gaps; '1200' reencontra l.71 no draft.`);
  if (!tem(T.bacias.linhas, consultas[1][1]).includes(605) || !tem(T.draft.linhas, consultas[0][1]).includes(71)) falha("controle positivo de D");
  // A mesma pasta da Frente C diz as duas coisas?
  const c1200 = tem(T.draft.linhas, consultas[0][1]).filter((n) => n === 71);
  const cResumo = tem(T.resC.linhas, consultas[1][1]);
  say(`Frente C diz 1200 s no draft (l.${c1200.join(",")}) e 4 h no seu proprio RESUMO (l.${cResumo.join(",")}): os dois textos da MESMA frente divergem entre si.`);
  if (c1200.length !== 1 || cResumo.join(",") !== "24") falha("1200 no draft ou 4 h no RESUMO da Frente C");

  // ---------------------------------------------------------------- E
  say("");
  say("## E. Ausencia de registro de execucao (lida do extrato; o git esta fora do bundle)");
  const bruto = ext.join("\n");
  function achar(re, rotulo) { const m = bruto.match(re); say(`${m ? "ok " : "NAO"} ${rotulo}: ${m ? m[0].replace(/\s+/g, " ").slice(0, 190) : "-"}`); if (!m) falha(rotulo); }
  achar(/denominador: 13512 caminhos na arvore[^\n]*13016 arquivos de texto/, "denominador");
  achar(/controle positivo S2 \(reencontrou `timeout_sec=1200`[^\n]*SIM/, "controle S2 (1200)");
  achar(/controle positivo S2 \(reencontrou `timeout_sec=300`[^\n]*SIM/, "controle S2 (300)");
  achar(/S3 horas\/14400[^\n]*\n\n- comando:[^\n]*\n- linhas devolvidas: 0/, "S3 = 0 linhas");
  achar(/S5 curva_transicao[^\n]*\n\n- comando:[^\n]*\n- linhas devolvidas: 1/, "S5 = 1 linha");
  achar(/caminhos devolvidos: 0/, "S1 = 0 caminhos");
  achar(/controle positivo do instrumento: 1441 caminhos[^\n]*38 casam o segundo/, "controle S1");
  const s5 = bruto.match(/S5 curva_transicao[\s\S]*?```\n([^\n]*)\n```/);
  say("S5 devolve: " + (s5 ? s5[1].slice(0, 170) : "-") + " (e a linha 88 do orquestrador, que CRIA o CSV na execucao: nao e um CSV).");
  if (!s5 || !/orquestrador_transicao_fase\.py:88:/.test(s5[1])) falha("S5 nao e a l.88 do orquestrador");
  // LOG: o que o log diz do B=97
  const lg = tem(LOG, /ate B=97|até B=97/).concat([]);
  say(`LOG_PESQUISA (12 linhas): menciona 'B=97' nas linhas ${tem(LOG, /B=97/).join(",") || "-"}; menciona 'start_K do orquestrador' na(s) ${tem(LOG, /start_K do orquestrador/).join(",") || "-"}; nenhuma linha tem 'K=258', 'TIMEOUT', '1200' ou '4 h': ${tem(LOG, /K=258|TIMEOUT|1200|\b4 ?h\b/).length} linhas.`);
  if (tem(LOG, /B=97/).length !== 1 || tem(LOG, /K=258|TIMEOUT|1200|\b4 ?h\b/).length !== 0) falha("conteudo do LOG");

  // ---------------------------------------------------------------- F
  say("");
  say("## F. Hagedorn: cruzamentos");
  const H = T.hag.linhas;
  const l86 = H.findIndex((l) => l.includes("15 100   25 258           35 432")) + 1;
  say(`Tabela 1 de Hagedorn: linha do extrato com '25 258' = l.${l86} do arquivo de extrato (a numeracao propria do texto integral aparece antes do '|' na mesma linha: ${H[l86 - 1].slice(0, 80).trim()})`);
  const numInt = (H[l86 - 1].match(/^\s*(\d+)\|/) || [])[1];
  say(`OP-905 e RES-T-236 citam 'linha 86' de Hagedorn: e a linha 86 do ARQUIVO DE EXTRATO (T-236/fontes-externas/HAG-...extrato.md, achada acima), cuja numeracao propria do texto integral (pdftotext) e ' ${numInt}'. Duas convencoes de linha no mesmo trecho; esta nota cita as duas.`);
  if (l86 !== 86 || numInt !== "77") falha("linha 86 do extrato / 77 do integral de Hagedorn");
  const fc = T.tex.linhas.filter((l) => l.includes("Hagedorn")).length;
  say(`artigo da Frente G (tex): linhas com 'Hagedorn' = ${fc} (esperado 5: l.317, 358, 376, 383, 384); o proprio artigo ja citava Hagedorn2009 para h(25) = 258.`);
  say("Nenhuma das cinco linhas e do draft da Frente C: " + (T.draft.linhas.filter((l) => l.includes("Hagedorn")).length === 0 ? "confere (0 linhas com 'Hagedorn' no draft)" : "NAO"));
  if (fc !== 5 || T.draft.linhas.filter((l) => l.includes("Hagedorn")).length !== 0) falha("contagem de Hagedorn");

  say("");
  say(`falhas: ${falhas}`);
  const texto = out.join("\n") + "\n";
  process.stdout.write(texto);
  process.exitCode = falhas === 0 ? 0 : 1;
}

module.exports = { main };
if (require.main === module) main();
