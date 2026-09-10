#!/usr/bin/env node
// T-129 — classificacao por leitura dos 69 dossies incompletos, com conferencia mecanica.
//
// A DECISAO de cada claim e juizo do executor (agente-1), feito por leitura do indice
// congelado, das celulas do REGISTRY e dos dossies congelados; ela esta escrita abaixo, em
// CLASSIFICACAO, e nao e derivada por este programa. O que o programa FAZ, e so isto:
//   1. reconta a populacao a partir dos dossies congelados (secoes faltando, criado_em);
//   2. confere que a populacao do indice e a dos dossies sao os mesmos 69;
//   3. confere que CLASSIFICACAO cobre exatamente os 69, mais o controle C-074;
//   4. confere que toda linha citada como apoio (arquivo + Lnn) existe no indice congelado,
//      dentro da secao daquele arquivo — citacao que nao existe aborta com exit=1;
//   5. conta por categoria, le do tsv de T-141 o estado dos programas por tras de B, aplica o
//      criterio de morte ao pe da letra e grava o CSV.
//
// Uso, da raiz do projeto:
//   node research/tarefas/T-129/outbox/codigo/classificar.js
// Le somente research/tarefas/T-129/bundle/. Escreve research/tarefas/T-129/outbox/tabelas/por-claim.csv.
//
// Interface (portao CODIGO_SEM_INTERFACE, OP-482): `medir()` faz os passos 1-5 sem escrever nada
// e devolve a contagem; `main()` imprime e grava o CSV. Quem reusar importa `medir` e
// `CLASSIFICACAO` sem recopiar o parser do indice.

"use strict";
const fs = require("fs");
const path = require("path");

const TAREFA = path.resolve(__dirname, "..", "..");
const BUNDLE = path.join(TAREFA, "bundle", "arquivos");
const INDICE = path.join(BUNDLE, "research", "tarefas", "T-129", "fontes", "indice-linhas.txt");
const DOSSIES = path.join(BUNDLE, "research", "evidencias", "brain");
const TSV = path.join(BUNDLE, "research", "tarefas", "T-141", "outbox", "tabelas", "artefatos-citados.tsv");
const SAIDA_CSV = path.join(TAREFA, "outbox", "tabelas", "por-claim.csv");

const SECOES = ["Enunciado-alvo", "Escopo", "Evidências", "Controles e ground truth",
  "Resultado esperado e obtido", "Limitações", "Proveniência e reprodução"];

const OP051 = "research/oportunidades/OP-051-c-073-confirmado-carrega-dois-expoentes-materialmente-distin.md";
const OP321 = "research/oportunidades/OP-321-shadow-read-voltou-a-rodar-e-isolou-3-divergencias-reais-ent.md";
const OP359 = "research/oportunidades/OP-359-a-constante-do-c-072-esta-errada-na-sexta-casa-0-726241-cont.md";
const OP407 = "research/oportunidades/OP-407-as-identidades-por-primo-do-c-101-sao-viete-disfarcado-decla.md";
const OP177 = "research/oportunidades/OP-177-c-043-registra-assinatura-gue-confirmada-enquanto-c-051-e-r-.md";
const MED081 = "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md";
const MED108 = "research/evidencias/externas/MED-C108-razao-ate-1e6.md";
const RC095 = "research/revisoes/RC-T-095-entrega-sobrevive-a-recontagem-independente-em-21-primos-e-a.md";
const RC043 = "research/revisoes/RC-T-043-as-tres-frentes-de-t-043-reproduzem-integralmente-sob-execuc.md";
const RC052 = "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md";
const RCC041 = "research/revisoes/RC-C-041-o-numero-esta-certo-e-o-script-citado-nao-o-produz.md";
const LABALFA = "research/labs/unificacao-fine-structure-alpha/outbox/propostas.md";
const t = (id, arq) => `research/tarefas/${id}/${arq}`;

// Categorias (pre-registro RES-T-129 secao 1.3):
//   A            evidencia propria ja produzida nesta camada
//   A-parcial    execucao cobre so parte do claim (fora de A na leitura literal)
//   B            depende de reexecutar artefato legado executavel nunca rodado nesta camada
//   C-prosa      celula sem artefato executavel nomeado; claim computacional
//   C-irrecuperavel  todo executavel citado e irrecuperavel (RES-T-141 secao 2.4 / censo.csv)
//   C-prova      evidencia e demonstracao ou documento, nao programa
//   C-retratado  claim com status de retratacao no REGISTRY
//   I            indecidivel pelo bundle
const Z = "zero linhas de execucao entre os hits do indice";
const CLASSIFICACAO = {
  // ---- controle positivo (fora dos 69) ----
  "C-074": { cat: "A", via: "b", apoio: [[t("T-095", "outbox/resultado.md"), [196, 360]], [t("T-075", "outbox/tabelas/saida_verificacao.txt"), [14]]],
    nota: "T-095 reimplementou a contagem de c4 em 39 primos e recuperou a forma termo a termo; o script da celula (c5_frobenius_verify.js) nunca foi reexecutado — so (b) classifica o controle" },

  // ---- A ----
  "C-073": { cat: "A", via: "f", marca: "OP", apoio: [[OP051, [65, 66]], [OP321, [84]]],
    nota: "OP-051 registra 25_densidade_nula_3d.py, o artefato da celula, executado; a saida nao esta na linha, o efeito esta (enunciado corrigido para O(N^-1.44), OP-321 L84)" },
  "C-075": { cat: "A", via: "b+e", marca: "RC", apoio: [[t("T-095", "outbox/saida-bruta.txt"), [116, 117]], [t("T-095", "outbox/codigo-contagem.js"), [130, 143]], [RC095, [167]]],
    nota: "c5 e T5 recontados por implementacao propria: C-075 reproduz 39/39 (p<=409); a celula legada fala em 147 primos p<=1997 — mesma forma, dominio menor, igual ao controle C-074" },
  "C-081": { cat: "A", via: "a+b", marca: "diverge", apoio: [[MED081, [93, 158]], [t("T-052", "outbox/resultado.md"), [85, 88, 123, 252]], [RC052, [44, 63]]],
    nota: "omega exato em 116 primos (omega-paley-exato.c) e reexecucao de complexity_analysis.js: media 1,5512 contra o 1,17 do claim — a execucao existe e refuta o numero" },
  "C-090": { cat: "A", via: "b", apoio: [[t("T-148", "outbox/resultado.md"), [857, 1062]], [LABALFA, [390, 401]]],
    nota: "reimplementacao (T-148): picos em gamma_n/2 com normalizacao x^-1/4, N ate 1e9; generate_plots.py nao foi rodado (ausente, T-148 L1062: 'so reconferido'). Estado de T-148 nao esta no bundle; ha pareceres RC-T-148 r1..r6. OP-593 e parte interessada e nao foi usada como medicao" },
  "C-108": { cat: "A", via: "b", apoio: [[t("T-033", "outbox/resultado.md"), [252, 285, 521]], [t("T-043", "outbox/resultado.md"), [231, 582]], [RC043, [25, 28]], [MED108, [46]]],
    nota: "E(X)=soma a_p^2/p reconstruido por T-033 (4 escalas) e T-043 (9 escalas, programa no apendice); a celula cita documento legado" },

  // ---- A-parcial ----
  "C-072": { cat: "A-parcial", via: "f", marca: "OP;diverge", apoio: [[OP359, [14, 141]]],
    nota: "OP-359 avaliou o produto de Euler que o claim enuncia (0,7262344 contra 0,726241); o limite espectral lambda_1/N em Z[i] nao foi remedido" },
  "C-078": { cat: "A-parcial", via: "a", apoio: [[t("T-052", "outbox/resultado.md"), [89]], [t("T-052", "outbox/avaliacao.revisao_critica.md"), [51]], [MED081, [72]]],
    nota: "pattern_search.js, o artefato da celula, foi reexecutado; a saida publicada cobre so o bloco P7 (1 dos 7 padroes). Pela letra de (a) iria para A; pela secao 1.4 (unidade e o claim) fica parcial" },
  "C-100": { cat: "A-parcial", via: "f", marca: "OP", apoio: [[OP407, [118, 180]], [OP359, [73, 158, 161]]],
    nota: "a constante C_spec foi recomputada (0,678462252435; o 0,67846226 publicado arredonda um produto truncado); lambda_1(A_N)/N, o autovetor e os pesos nao foram remedidos nas linhas; OP-359 L73 diz que 'o controle Z reproduziu' sem dizer o que" },
  "C-105": { cat: "A-parcial", via: "f", marca: "OP", apoio: [[OP407, [116, 117]]],
    nota: "C_spec - P_{2,3} recomputado arredonda para os 0,60902335 publicados; o limite Delta_N/N do gap espectral nao foi remedido" },

  // ---- I ----
  "C-106": { cat: "I", apoio: [[t("T-043", "outbox/resultado.md"), [194, 359]]],
    nota: "T-043 calculou a_p de y^2=x^3+7 ate 1e6 e cita a 'sanidade CM de C-106' (a_p=0 nos inertes); a linha nao diz se a sanidade foi medida e publicada, nem cobre 4p-a_p^2=3b^2 nos split" },

  // ---- B ----
  "C-011": { cat: "B", apoio: [[t("T-127", "outbox/propostas.md"), [37]], [t("T-175", "outbox/resultado.md"), [193]], [t("T-182", "tarefa.md"), [16]]],
    nota: "np_cm_transition.cpp: 'nunca foi executado' (T-127 L37); T-175 so conferiu existencia no git; T-182 existe para reexecutar e nao tem outbox no indice" },
  "C-015": { cat: "B", nota: `deep_generic.js, recuperavel (tsv); ${Z}` },
  "C-017": { cat: "B", nota: `zeros_LE_v11.cpp, recuperavel; ${Z}` },
  "C-019": { cat: "B", nota: `schoof_bigint.py, recuperavel; ${Z}` },
  "C-032": { cat: "B", apoio: [[t("T-107", "outbox/resultado.md"), [584]]],
    nota: `dispersao_v2.cpp, recuperavel; ${Z}. T-107 L584 cita C-032 como claim confirmado sobre dispersao — a linha nao registra execucao sobre ele` },
  "C-033": { cat: "B", apoio: [[OP177, [63]]], nota: "conexao_teorica.cpp, recuperavel do git; OP-177 L63 registra que compila-lo e roda-lo 'segue estruturalmente impossivel' (ausente da arvore)" },
  "C-040": { cat: "B", nota: `termometro_m2.cpp, recuperavel; ${Z} (T-066 leu consumidores, nao rodou)` },
  "C-041": { cat: "B", apoio: [[t("T-010", "outbox/resultado.md"), [32]], [RCC041, [25]]],
    nota: "frente_a_nicolas.cpp, recuperavel; T-010 e RC-C-041 leram o LIMIT do fonte (analise estatica), nao executaram" },
  "C-042": { cat: "B", nota: `formula_650_zeros.cpp, recuperavel; ${Z}` },
  "C-060": { cat: "B", nota: `n1_ck_vs_bits.py, n5_padic.py, recuperaveis; ${Z}` },
  "C-061": { cat: "B", nota: `n3_jacobian.py, recuperavel; a celula nao nomeia documento de prova, o script e o veiculo da 'prova fechada'; ${Z}` },
  "C-062": { cat: "B", nota: `schoof_256.py, recuperavel (2 candidatos no pai, RC-T-141); ${Z}` },
  "C-064": { cat: "B", nota: `n6_prime_structure.py, n9_spectral.py, recuperaveis; ${Z}` },
  "C-065": { cat: "B", nota: `v58_kangaroo_glv.cu, recuperavel (3 candidatos no pai); ${Z}` },
  "C-068": { cat: "B", nota: `validar_atkin_crt_claims_qpair64_r3_v1.py, recuperavel; ${Z}` },
  "C-070": { cat: "B", nota: `validar_atkin_crt_qpair64_rank_kernel_v1.py, recuperavel; ${Z}` },
  "C-071": { cat: "B", nota: `validar_atkin_crt_qpair64_base65_observada_v1.py, recuperavel; ${Z}` },
  "C-077": { cat: "B", nota: `bbmc_decaimento.cpp, recuperavel; ${Z}` },
  "C-079": { cat: "B", nota: `dimensional_law.js, recuperavel; ${Z} (T-121 so no plano de montagem)` },
  "C-080": { cat: "B", nota: `clique_poly_update.js, recuperavel; ${Z}` },
  "C-082": { cat: "B", nota: `src/e2e_excess_multiscale.js, recuperavel; ${Z}` },
  "C-085": { cat: "B", nota: `src/e2d_excess_huge_primes.js, recuperavel; ${Z}` },
  "C-086": { cat: "B", nota: `src/r3_10_sat_fwl.py, recuperavel; ${Z}` },
  "C-087": { cat: "B", nota: `generate_constructive.py, recuperavel; ${Z}` },
  "C-088": { cat: "B", nota: `perfect_hash.py, perfect_hash_m8.py, recuperaveis; ${Z}` },
  "C-089": { cat: "B", nota: `fractal_wl_m8.py, recuperavel; ${Z}` },
  "C-091": { cat: "B", nota: `06_central_binomial_factorization.py, recuperavel; ${Z} (os labs p007 e ruido-central citam C-091 como ancora, nao o remedem)` },
  "C-101": { cat: "B", nota: `22_coprime_spectral_structuring.py, recuperavel; OP-407 analisa as identidades algebricamente (Viete), sem execucao nas linhas` },

  // ---- C-prosa ----
  "C-002": { cat: "C-prosa", nota: `'Programas CRT decorrelacao'; ${Z}` },
  "C-003": { cat: "C-prosa", nota: `'R_k=1.9958 (gap 0.4% em k=8)'; ${Z}` },
  "C-010": { cat: "C-prosa", nota: `'664K primos, 0 falhas'; a saida que o sustenta tem titulo 'C-010, C-011, C-020' (RC-T-032 L52), logo a execucao que falta e provavelmente a mesma de C-011; ${Z}` },
  "C-014": { cat: "C-prosa", nota: `'15.390/15.390, 3 curvas, p<=50K'; ${Z}` },
  "C-016": { cat: "C-prosa", nota: `'14.351/14.351 testes'; ${Z}` },
  "C-018": { cat: "C-prosa", nota: `'664K primos, match 3 casas'; T-043 secao 3.4 so registra colisao de nomenclatura; ${Z}` },
  "C-021": { cat: "C-prosa", nota: `tese com '4 pilares' e '8 Paley Ramanujan'; T-066 mediu consumidor, nao o claim; ${Z}` },
  "C-045": { cat: "C-prosa", nota: `'Compilacao de testes'; ${Z}` },
  "C-050": { cat: "C-prosa", nota: `'Artigo 799 linhas'; T-066 contou as linhas do artigo (798), que confere o localizador e nao o claim; ${Z}` },
  "C-051": { cat: "C-prosa", nota: `'Refuta GUE para gaps'; ${Z}` },
  "C-063": { cat: "C-prosa", nota: "'15 scripts Python'; zero arquivos no indice de linhas" },
  "C-066": { cat: "C-prosa", nota: `'789 linhas CUDA, 5 bugs'; ${Z}` },
  "C-076": { cat: "C-prosa", nota: `'95 primos, verificado exato vs BK'; a nota do dossie e leitura do preprint ('nao executado'); MED-C081 mede omega, nao roda BacktrackGreedy; ${Z}` },
  "C-107": { cat: "C-prosa", nota: `'455M primos em 389s'; ${Z}` },
  "C-110": { cat: "C-prosa", nota: `numeros do red team em P-014 secao 3, sem programa nomeado; ${Z}` },

  // ---- C-irrecuperavel ----
  "C-030": { cat: "C-irrecuperavel", nota: "test_simpson.exe irrecuperavel (tsv); AUD-REGISTRY-79 L82 registra que o .cpp existia sob obsidian/ — fonte possivel, nao citada pela celula" },
  "C-031": { cat: "C-irrecuperavel", nota: "moeda.exe irrecuperavel; AUD-REGISTRY-79 L169 aponta dois_lados_moeda.cpp como o artefato real — fonte possivel, nao citada pela celula" },
  "C-095": { cat: "C-irrecuperavel", nota: "proof_phase1_n8.py e proof_phase1_exhaustive.py irrecuperaveis; TEOREMA_COMPLETUDE.md e documento recuperavel, mas o claim e contagem exaustiva" },
  "C-096": { cat: "C-irrecuperavel", nota: "test_srg.py irrecuperavel; TEOREMA_COMPLETUDE.md secao 8 recuperavel" },
  "C-098": { cat: "C-irrecuperavel", nota: "find_cubic_threshold.py e verify_fast.py irrecuperaveis" },
  "C-099": { cat: "C-irrecuperavel", nota: "verify_fast.py irrecuperavel (geng e ferramenta publicada)" },

  // ---- C-prova ----
  "C-001": { cat: "C-prova", nota: `prova_quarto_momento_2026-05-14.md (documento, existe em fontes-legadas); ${Z}` },
  "C-067": { cat: "C-prova", nota: `'Analise quantitativa + P-003 prova otimalidade'; ${Z}` },
  "C-069": { cat: "C-prova", nota: `'prova por diferenca quadratica + validacao L=960/6720'; ${Z}` },
  "C-084": { cat: "C-prova", nota: `docs/ANALISE_TEORICA_SOMA_M1.md (documento recuperavel); ${Z}` },
  "C-097": { cat: "C-prova", nota: "TEOREMA_COMPLETUDE.md secoes 6-7; T-011 leu as secoes e nao executou; algebraic_hierarchy.py irrecuperavel e ja fora da celula" },
  "C-109": { cat: "C-prova", apoio: [[t("T-042", "outbox/resultado.md"), [236]]],
    nota: "theorem1_proof.md (artigos/, fora da camada) e o suporte; exp04_parseval_identity.js e validacao numerica e 'nao foi executado' (T-042 L236)" },
  "C-111": { cat: "C-prova", nota: `prova formal sob hipoteses (P-014 secoes 3-4); ${Z}` },

  // ---- C-retratado ----
  "C-004": { cat: "C-retratado", nota: `celula descreve a retratacao ('Red team: beta=1.38'); pareceres RC-PSQ-* leem tabela legada; ${Z}` },
  "C-034": { cat: "C-retratado", nota: `R-08 cita dispersao_v2.cpp; ${Z}` },
  "C-046": { cat: "C-retratado", nota: `'pi-li dominado por zeros'; ${Z}` },
};

const ORDEM = ["A", "A-parcial", "I", "B", "C-prosa", "C-irrecuperavel", "C-prova", "C-retratado"];

function falha(msg) { throw new Error("FALHA: " + msg); }

// Passos 1-5, sem escrever nada. Lanca Error("FALHA: ...") se qualquer conferencia falhar.
function medir() {
  // ---------- 1. populacao a partir dos dossies congelados ----------
  const dossies = fs.readdirSync(DOSSIES).filter((d) => /^C-\d{3}$/.test(d)).sort();
  const populacaoDossies = [];
  const completos = [];
  for (const d of dossies) {
    const txt = fs.readFileSync(path.join(DOSSIES, d, "evidencia.md"), "utf8").replace(/\r\n/g, "\n");
    const faltam = SECOES.filter((s) => !new RegExp("^## " + s + "\\s*$", "m").test(txt));
    const criado = (txt.match(/^criado_em:\s*(\S+)/m) || [])[1];
    if (faltam.length === 0) completos.push(d);
    else if (criado < "2026-09-01") populacaoDossies.push(d);
  }

  // ---------- 2. populacao do indice ----------
  const indice = fs.readFileSync(INDICE, "utf8").replace(/\r\n/g, "\n");
  const blocoPop = indice.split("## Populacao")[1].split("Fora da populacao")[0];
  const populacaoIndice = [...blocoPop.matchAll(/^\| (C-\d{3}) \|/gm)].map((m) => m[1]).sort();
  if (populacaoIndice.length !== 69) falha(`indice lista ${populacaoIndice.length} claims, esperado 69`);
  if (JSON.stringify(populacaoIndice) !== JSON.stringify(populacaoDossies))
    falha("populacao do indice difere da recontada nos dossies congelados");

  // hits por claim (coluna 'no indice de linhas')
  const hits = {};
  for (const m of indice.split("## Hits por claim")[1].split("## Excluidos")[0].matchAll(/^\| (C-\d{3})[^|]*\| (\d+) \| (\d+) \|/gm))
    hits[m[1]] = { arquivos: +m[2], no_indice: +m[3] };

  // ---------- 3. cobertura da classificacao ----------
  const alvo = [...populacaoIndice, "C-074"].sort();
  const classificados = Object.keys(CLASSIFICACAO).sort();
  if (JSON.stringify(alvo) !== JSON.stringify(classificados)) {
    const faltando = alvo.filter((c) => !CLASSIFICACAO[c]);
    const sobrando = classificados.filter((c) => !alvo.includes(c));
    falha(`classificacao nao cobre a populacao: faltando ${faltando}, sobrando ${sobrando}`);
  }

  // ---------- 4. toda citacao de apoio existe no indice ----------
  const secoes = {};
  for (const bloco of indice.split("\n### ").slice(1)) {
    const nome = bloco.split("\n")[0].trim();
    secoes[nome] = new Set([...bloco.matchAll(/^L(\d+) \[/gm)].map((m) => +m[1]));
  }
  let citacoes = 0;
  for (const [claim, c] of Object.entries(CLASSIFICACAO)) {
    for (const [arq, linhas] of c.apoio || []) {
      if (!secoes[arq]) falha(`${claim}: arquivo citado nao esta no indice: ${arq}`);
      for (const l of linhas) {
        if (!secoes[arq].has(l)) falha(`${claim}: ${arq}:L${l} nao esta no indice`);
        citacoes++;
      }
    }
  }

  // ---------- 5. contagem, programas por tras de B, CSV ----------
  if (CLASSIFICACAO["C-074"].cat !== "A") falha("controle C-074 nao classificado como A: a regra esta errada");
  const conta = Object.fromEntries(ORDEM.map((k) => [k, []]));
  for (const c of populacaoIndice) {
    const cat = CLASSIFICACAO[c].cat;
    if (!conta[cat]) falha(`${c}: categoria desconhecida ${cat}`);
    conta[cat].push(c);
  }
  const total = ORDEM.reduce((s, k) => s + conta[k].length, 0);
  if (total !== 69) falha(`soma das categorias ${total}, esperado 69`);

  // artefatos executaveis por tras da coluna B, lidos do tsv congelado de T-141 (estado por artefato)
  const tsv = fs.readFileSync(TSV, "utf8").replace(/\r\n/g, "\n").trim().split("\n").slice(1).map((l) => l.split("\t"));
  const deB = tsv.filter((r) => r[2] === "codigo" && r[6].split(" ").some((c) => conta.B.includes(c)));
  const semArtefatoNoTsv = conta.B.filter((c) => !deB.some((r) => r[6].split(" ").includes(c)));
  if (semArtefatoNoTsv.length) falha(`claims B sem artefato de codigo no tsv: ${semArtefatoNoTsv}`);
  const naoRecuperavel = deB.filter((r) => r[3] !== "recuperavel_do_pai");
  if (naoRecuperavel.length) falha(`artefato de claim B que nao e recuperavel_do_pai: ${naoRecuperavel.map((r) => r[0])}`);
  const compartilhadosB = deB.filter((r) => r[6].split(" ").filter((c) => conta.B.includes(c)).length > 1).map((r) => r[0]);

  const esc = (s) => '"' + String(s).replace(/"/g, '""') + '"';
  const linhasCsv = ["claim,categoria,via,marca,arquivos_com_hit_no_indice_de_linhas,apoio,nota"];
  for (const c of [...populacaoIndice, "C-074"]) {
    const k = CLASSIFICACAO[c];
    const apoio = (k.apoio || []).map(([a, ls]) => ls.map((l) => `${a}:L${l}`).join(" ")).join(" ; ");
    linhasCsv.push([c + (c === "C-074" ? " (controle)" : ""), k.cat, k.via || "", k.marca || "",
      hits[c] ? hits[c].no_indice : "", esc(apoio), esc(k.nota)].join(","));
  }

  const n = (k) => conta[k].length;
  return {
    dossies, completos, populacaoDossies, populacaoIndice, citacoes, conta, deB, compartilhadosB,
    ramo1: n("A") >= 35, ramo2: n("B") >= 35,
    execucaoNova: n("B") + n("C-prosa") + n("C-irrecuperavel"),
    teto: n("A") + n("A-parcial") + n("I"),
    csv: linhasCsv.join("\n") + "\n",
  };
}

function main() {
  let r;
  try { r = medir(); } catch (error) { console.error(error.message); process.exit(1); }
  const n = (k) => r.conta[k].length;
  fs.mkdirSync(path.dirname(SAIDA_CSV), { recursive: true });
  fs.writeFileSync(SAIDA_CSV, r.csv);

  console.log(`dossies de claim congelados: ${r.dossies.length}; completos: ${r.completos.join(",")}`);
  console.log(`populacao recontada nos dossies (incompleto e criado antes de 2026-09-01): ${r.populacaoDossies.length}`);
  console.log(`populacao do indice: ${r.populacaoIndice.length} — identica: sim`);
  console.log(`citacoes de apoio conferidas no indice: ${r.citacoes}, todas presentes`);
  console.log(`controle C-074: ${CLASSIFICACAO["C-074"].cat} (via ${CLASSIFICACAO["C-074"].via})`);
  console.log("contagem (denominador 69):");
  for (const k of ORDEM) console.log(`  ${k.padEnd(16)} ${String(n(k)).padStart(2)}  ${r.conta[k].join(" ")}`);
  console.log(`artefatos de codigo por tras de B (tsv de T-141): ${r.deB.length} tokens, todos recuperavel_do_pai; ` +
    `compartilhados entre claims B: ${r.compartilhadosB.join(",") || "nenhum"}`);
  console.log(`ramo 1 (A >= 35): ${r.ramo1 ? "DISPARA" : "nao dispara"} — A = ${n("A")}`);
  console.log(`ramo 2 (B >= 35): ${r.ramo2 ? "DISPARA" : "nao dispara"} — B = ${n("B")}`);
  console.log(`leitura do executor, fora do criterio: B + C-prosa + C-irrecuperavel = ${r.execucaoNova}; teto A + A-parcial + I = ${r.teto}`);
  console.log(`csv: ${path.relative(process.cwd(), SAIDA_CSV)}`);
}

module.exports = { CLASSIFICACAO, ORDEM, SECOES, medir, main };

if (require.main === module) main();
