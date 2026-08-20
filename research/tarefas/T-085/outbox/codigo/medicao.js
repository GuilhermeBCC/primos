#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-085.medicao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-20
// atualizado_em: 2026-08-20
//
// T-085 — decide se a lista de "## Arquivos Tecnicos" de
// resultados_m2_ec_2026-05-16.md:64-68 e proveniencia ou bibliografia.
//
// Mede, por leitura dos bytes congelados no bundle (nunca do repositorio),
// para cada um dos quatro itens da lista:
//   (a) toda mencao ao nome do arquivo DENTRO do documento base autoritativo;
//   (b) os numeros que aparecem em cada mencao, separados em ESCALA
//       (tamanho de faixa: contagem de primos, teto de p, tempo de run) e
//       QUANTIDADE (grandeza medida: theta, R^2, L(E,1));
//   (c) o mesmo cruzamento no corpus legado congelado, que e a leitura
//       ALTERNATIVA de escopo registrada como Conflito 3 do briefing.
//
// Tambem testa, por comando e nao por leitura, as tres clausulas do
// criterio de morte pre-registrado em bundle/tarefa.md.
//
// Uso: node research/tarefas/T-085/outbox/codigo/medicao.js
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const RAIZ = path.resolve(__dirname, "..", ".."); // research/tarefas/T-085
const ARQ = path.join(RAIZ, "bundle", "arquivos");
const out = [];
const diga = (linha = "") => { out.push(linha); };

function sha256(caminho) {
  return crypto.createHash("sha256").update(fs.readFileSync(caminho)).digest("hex");
}
function linhas(caminho) {
  return fs.readFileSync(caminho, "utf8").split(/\r?\n/);
}

// ---------------------------------------------------------------------------
// 0. Ancoras — o programa se verifica ANTES de produzir (papel secao 3).
//    Nao ha tabela de pi(x) a conferir aqui: este programa nao computa
//    aritmetica, le texto. O analogo exato e conferir que os bytes que ele
//    vai ler sao os bytes declarados, e que as linhas que o objetivo nomeia
//    pelo numero sao mesmo aquelas. Falhou qualquer uma, nada abaixo vale.
// ---------------------------------------------------------------------------
const ANCORAS = [
  {
    rel: "legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md",
    sha: "26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae",
    bytes: 3038,
    fonte: "bundle/prova-contexto.md, entidade PSQ-RESULTADOS-M2-EC-2026-05-16",
  },
  {
    rel: "legacy/labs/curvas_elipticas_schoof/resultados/resultados_m2_ec_2026-05-16.md",
    sha: "18b482a770cd46e2437b86bd7e0e29bc404da3ba1dac13847fd92bc4c7a54797",
    bytes: 3007,
    fonte: "recomputado nesta execucao; a copia de labs/ nao tem entidade em propriedade.md",
  },
];

const AUTORITATIVO = path.join(ARQ, ANCORAS[0].rel);
const LABS = path.join(ARQ, ANCORAS[1].rel);

diga("=".repeat(78));
diga("T-085 — medicao: a lista de ## Arquivos Tecnicos (:64-68) e proveniencia");
diga("       ou bibliografia?   ator: agente-2");
diga("=".repeat(78));
diga();
diga("## 0. Verificacao de ancoras (papel secao 3) — antes de qualquer resultado");
diga();

let ancorasOk = true;
for (const a of ANCORAS) {
  const p = path.join(ARQ, a.rel);
  const existe = fs.existsSync(p);
  const shaObs = existe ? sha256(p) : "(ausente)";
  const bytesObs = existe ? fs.statSync(p).size : -1;
  const ok = existe && shaObs === a.sha && bytesObs === a.bytes;
  ancorasOk = ancorasOk && ok;
  diga(`  [${ok ? "OK " : "FALHOU"}] ${a.rel}`);
  diga(`         sha256 esperado ${a.sha}`);
  diga(`         sha256 obtido   ${shaObs}`);
  diga(`         bytes  esperado ${a.bytes} / obtido ${bytesObs}`);
  diga(`         fonte do esperado: ${a.fonte}`);
}

const LA = linhas(AUTORITATIVO);
const LL = linhas(LABS);

const ancorasLinha = [
  { rotulo: "autoritativo :64 e o cabecalho da lista", ok: /^##\s+Arquivos\s+T[eé]cnicos\s*$/.test(LA[63] ?? ""), obs: LA[63] },
  { rotulo: "autoritativo :65 e item de m2_ec_fast.cpp", ok: (LA[64] ?? "").includes("m2_ec_fast.cpp"), obs: LA[64] },
  { rotulo: "autoritativo :66 e item de m2_ec_psiE.cpp", ok: (LA[65] ?? "").includes("m2_ec_psiE.cpp"), obs: LA[65] },
  { rotulo: "autoritativo :67 e item de m2_ec_detrended.cpp", ok: (LA[66] ?? "").includes("m2_ec_detrended.cpp"), obs: LA[66] },
  { rotulo: "autoritativo :68 e item de hecke_ap.js", ok: (LA[67] ?? "").includes("hecke_ap.js"), obs: LA[67] },
  { rotulo: "labs :63 e o cabecalho (deslocamento de 1 declarado no briefing)", ok: /^##\s+Arquivos\s+T[eé]cnicos\s*$/.test(LL[62] ?? ""), obs: LL[62] },
];
diga();
for (const a of ancorasLinha) {
  ancorasOk = ancorasOk && a.ok;
  diga(`  [${a.ok ? "OK " : "FALHOU"}] ${a.rotulo}`);
  diga(`         linha lida: ${JSON.stringify(a.obs)}`);
}
diga();
diga(`  VEREDITO DAS ANCORAS: ${ancorasOk ? "todas conferem" : "ALGUMA FALHOU — nenhum resultado abaixo vale"}`);
if (!ancorasOk) {
  diga();
  diga("Execucao interrompida: papel secao 3 proibe interpretar saida de programa");
  diga("cuja verificacao falhou.");
  fs.writeFileSync(path.join(RAIZ, "outbox", "tabelas", "saida_medicao.txt"), `${out.join("\n")}\n`, "utf8");
  process.stdout.write(`${out.join("\n")}\n`);
  process.exit(1);
}

// ---------------------------------------------------------------------------
// 1. Clausula de morte 2 — "o documento declara em algum ponto que a lista
//    e bibliografica?"  Testada por regex de VOCABULARIO, sobre o documento
//    inteiro e nao so sobre a lista. Nao uso lista de grafias exatas: OP-074,
//    OP-093 e OP-253 mediram tres vezes que lista de grafias da negativo falso.
// ---------------------------------------------------------------------------
// Varredura AMPLA: pega qualquer token do campo semantico bibliografico.
// Ela sozinha da falso positivo, e da mesmo: ver EXCECOES abaixo.
const VOCAB_BIBLIOGRAFICO = [
  /bibliograf/i,
  /refer[eê]ncia/i,
  /leitura\s+(complementar|adicional|recomendada)/i,
  /(veja|ver)\s+tamb[eé]m/i,
  /further\s+reading/i,
  /see\s+also/i,
  /citad[oa]s?\s+(em|por)/i,
  /obras?\s+consultad/i,
  /material\s+de\s+apoio/i,
];

// EXCECOES — medidas, nao supostas. A varredura ampla acerta "referencia" em
// "resultado de referencia" (:65), que predica o RESULTADO de um programa e
// nao a natureza da lista. Descartar o casamento em silencio seria limpar a
// narrativa; ele fica registrado na saida como candidato descartado, com o
// motivo. O teste estrito exige que o token bibliografico (a) nao esteja
// dentro de uma locucao de producao, e (b) predique a LISTA ou a SECAO —
// num cabecalho, ou numa frase que nomeie a lista/secao/arquivos.
const EXCECOES_PRODUCAO = [
  /resultado\s+de\s+refer[eê]ncia/i,
  /valor\s+de\s+refer[eê]ncia/i,
  /implementa[cç][aã]o\s+de\s+refer[eê]ncia/i,
];
const PREDICA_A_LISTA = [/^#{1,6}\s/, /\blista\b/i, /\bse[cç][aã]o\b/i, /\barquivos?\b/i];
const VOCAB_PRODUCAO = [
  /arquivos?\s+t[eé]cnicos/i,
  /produzid[oa]\s+por/i,
  /gerad[oa]\s+por/i,
  /resultado\s+de\s+refer[eê]ncia/i,
  /experimento\s+com/i,
  /vers[aã]o\s+com/i,
];

diga();
diga("=".repeat(78));
diga("## 1. Clausula de morte 2 — o documento declara natureza bibliografica?");
diga("=".repeat(78));
diga();
function varrerVocab(rotulo, ls, padroes) {
  const achados = [];
  ls.forEach((linha, i) => {
    for (const p of padroes) if (p.test(linha)) achados.push({ n: i + 1, p: String(p), linha: linha.trim() });
  });
  diga(`  ${rotulo}: ${achados.length} ocorrencia(s)`);
  for (const a of achados) diga(`    :${a.n}  ${a.p}  ->  ${JSON.stringify(a.linha)}`);
  return achados;
}
const biblioAmplo = varrerVocab("varredura AMPLA, vocabulario bibliografico", LA, VOCAB_BIBLIOGRAFICO);
diga();
varrerVocab("varredura AMPLA, vocabulario de producao", LA, VOCAB_PRODUCAO);

diga();
diga("  Teste ESTRITO — cada candidato amplo, contra as duas condicoes:");
const declaracoes = [];
for (const c of biblioAmplo) {
  const excecao = EXCECOES_PRODUCAO.find((e) => e.test(c.linha));
  const predica = PREDICA_A_LISTA.some((p) => p.test(c.linha));
  const vale = !excecao && predica;
  if (vale) declaracoes.push(c);
  diga(`    :${c.n}  ${vale ? "CONTA" : "DESCARTADO"}`);
  diga(`         linha: ${JSON.stringify(c.linha)}`);
  diga(`         dentro de locucao de producao? ${excecao ? `SIM  ${String(excecao)}` : "nao"}`);
  diga(`         predica a lista/secao?          ${predica ? "sim" : "NAO"}`);
}
diga();
diga(`  candidatos amplos: ${biblioAmplo.length}   declaracoes que sobrevivem ao estrito: ${declaracoes.length}`);
diga(`  clausula de morte 2 dispara? ${declaracoes.length > 0 ? "SIM" : "NAO"}`);
diga("  (a clausula manda morrer se o documento DECLARAR que a lista e bibliografica;");
diga("   a varredura ampla sozinha dispararia, e disparar por ela seria falso positivo)");

// ---------------------------------------------------------------------------
// 2. Clausula de morte 3 — hecke_ap.js e m2_ec_detrended.cpp ainda citados
//    no bloco :64-68?
// ---------------------------------------------------------------------------
const BLOCO = LA.slice(63, 68).join("\n"); // :64 a :68 inclusive
diga();
diga("=".repeat(78));
diga("## 2. Clausula de morte 3 — os dois arquivos-gatilho seguem citados em :64-68?");
diga("=".repeat(78));
diga();
const gatilhos = ["hecke_ap.js", "m2_ec_detrended.cpp"].map((f) => ({ f, presente: BLOCO.includes(f) }));
for (const g of gatilhos) diga(`  ${g.f}: ${g.presente ? "PRESENTE" : "AUSENTE"} no bloco :64-68`);
diga();
diga(`  clausula de morte 3 dispara? ${gatilhos.some((g) => !g.presente) ? "SIM" : "NAO"}`);

// ---------------------------------------------------------------------------
// 3. O cruzamento ESCALA x QUANTIDADE, item a item, DENTRO do documento.
//    Escala = tamanho da faixa medida. Quantidade = grandeza medida sobre ela.
//    Um numero so e "atribuivel" ao arquivo se aparece numa linha que NOMEIA
//    aquele arquivo. A regra e restritiva de proposito: o objetivo pergunta
//    se o documento atribui numero AO ARQUIVO, nao se ha numero por perto.
// ---------------------------------------------------------------------------
const ITENS = [
  { linha: 65, arquivo: "m2_ec_fast.cpp", apelidos: ["m2_ec_fast.cpp", "m2_ec_fast"] },
  { linha: 66, arquivo: "m2_ec_psiE.cpp", apelidos: ["m2_ec_psiE.cpp", "m2_ec_psiE"] },
  { linha: 67, arquivo: "m2_ec_detrended.cpp", apelidos: ["m2_ec_detrended.cpp", "m2_ec_detrended"] },
  { linha: 68, arquivo: "hecke_ap.js", apelidos: ["hecke_ap.js", "hecke_ap"] },
];

// O lookahead negativo por expoente NAO e cosmetico: sem ele o `27M` de
// `4p = L^2 + 27M^2` na linha :68 e lido como "27 milhoes de primos", e
// hecke_ap.js aparece com escala onde ha coeficiente algebrico. O caso foi
// medido na primeira execucao deste script e esta registrado na entrega.
const NAO_EXPOENTE = "(?![²³⁴\\^0-9])";
const RE_ESCALA = [
  { nome: "contagem de primos (M)", re: new RegExp(`\\b(\\d+(?:[.,]\\d+)?)\\s*M\\b(?=[^A-Za-z]|$)${NAO_EXPOENTE}`, "g") },
  { nome: "contagem de primos (K)", re: new RegExp(`\\b(\\d+(?:[.,]\\d+)?)\\s*K\\b(?=[^A-Za-z]|$)${NAO_EXPOENTE}`, "g") },
  { nome: "teto de p em potencia de 10", re: /10[⁰-⁹¹²³]+|10\^\{?\d+\}?/g },
  { nome: "tempo de run", re: /\b(\d+(?:[.,]\d+)?)\s*(s|segundos|min|minutos)\b/g },
];
const RE_QUANTIDADE = [
  { nome: "theta", re: /(?:θ|theta)\s*(?:_\{?\w+\}?)?\s*(?:=|≈|de)?\s*(\d+[.,]\d+)/gi },
  { nome: "R2", re: /R[²2]\s*=?\s*(\d+[.,]\d+)/g },
  { nome: "L(E,1)", re: /L\(E,\s*1\)\s*≈?\s*(\d+[.,]\d+)/g },
  { nome: "decimal solto", re: /(?<![\w.])(\d+[.,]\d{2,})(?![\w])/g },
];

function extrair(texto, grupos) {
  const achados = [];
  for (const g of grupos) {
    g.re.lastIndex = 0;
    let m;
    while ((m = g.re.exec(texto)) !== null) achados.push({ tipo: g.nome, valor: m[0].trim() });
  }
  return achados;
}

diga();
diga("=".repeat(78));
diga("## 3. Cruzamento escala x quantidade DENTRO do documento autoritativo");
diga("     (leitura 1 do escopo, a literal do criterio de morte: 'no documento')");
diga("=".repeat(78));

const veredito = [];
for (const item of ITENS) {
  diga();
  diga(`### :${item.linha}  ${item.arquivo}`);
  diga(`    item verbatim: ${JSON.stringify((LA[item.linha - 1] ?? "").trim())}`);
  const mencoes = [];
  LA.forEach((linha, i) => {
    if (item.apelidos.some((a) => linha.includes(a))) mencoes.push({ n: i + 1, linha: linha.trim() });
  });
  diga(`    mencoes ao nome no documento inteiro: ${mencoes.length}`);
  const escalas = [];
  const quantidades = [];
  for (const m of mencoes) {
    const e = extrair(m.linha, RE_ESCALA);
    const q = extrair(m.linha, RE_QUANTIDADE);
    escalas.push(...e.map((x) => ({ ...x, n: m.n })));
    quantidades.push(...q.map((x) => ({ ...x, n: m.n })));
    diga(`      :${m.n}  ${JSON.stringify(m.linha)}`);
    diga(`             escala:     ${e.length ? e.map((x) => `${x.valor} [${x.tipo}]`).join("; ") : "(nenhuma)"}`);
    diga(`             quantidade: ${q.length ? q.map((x) => `${x.valor} [${x.tipo}]`).join("; ") : "(nenhuma)"}`);
  }
  const temPar = escalas.length > 0 && quantidades.length > 0;
  const temAlgum = escalas.length > 0 || quantidades.length > 0;
  diga(`    TOTAL escala=${escalas.length}  quantidade=${quantidades.length}`);
  diga(`    numero atribuivel (par escala x quantidade na mesma mencao)? ${temPar ? "SIM" : "NAO"}`);
  diga(`    numero atribuivel (criterio frouxo: qualquer um dos dois)?   ${temAlgum ? "SIM" : "NAO"}`);
  veredito.push({ ...item, mencoesN: mencoes.length, escalas: escalas.length, quantidades: quantidades.length, temPar, temAlgum });
}

// ---------------------------------------------------------------------------
// 4. Leitura 2 do escopo (Conflito 3 do briefing): o mesmo cruzamento no
//    corpus legado congelado, fora do documento base.
// ---------------------------------------------------------------------------
const CORPUS = [
  "legacy/brain/pesquisas/primos_curva_eliptica/LOG_PESQUISA.md",
  "legacy/brain/pesquisas/primos_curva_eliptica/RESUMO.md",
  "legacy/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
  "legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md",
  "legacy/brain/fronteiras/F-02_curvas_elipticas.md",
  "legacy/brain/REGISTRY.md",
].filter((r) => fs.existsSync(path.join(ARQ, r)));

diga();
diga("=".repeat(78));
diga("## 4. Mesmo cruzamento NO CORPUS legado (leitura 2 do escopo — Conflito 3)");
diga("=".repeat(78));
diga();
diga(`     documentos varridos: ${CORPUS.length}`);
for (const c of CORPUS) diga(`       - ${c}  sha256 ${sha256(path.join(ARQ, c)).slice(0, 16)}...`);

const veredito2 = [];
for (const item of ITENS) {
  diga();
  diga(`### ${item.arquivo} — fora do documento base`);
  let escalas = 0;
  let quantidades = 0;
  let mencoes = 0;
  for (const c of CORPUS) {
    linhas(path.join(ARQ, c)).forEach((linha, i) => {
      if (!item.apelidos.some((a) => linha.includes(a))) return;
      mencoes += 1;
      const e = extrair(linha, RE_ESCALA);
      const q = extrair(linha, RE_QUANTIDADE);
      escalas += e.length;
      quantidades += q.length;
      diga(`      ${c}:${i + 1}`);
      diga(`        ${JSON.stringify(linha.trim().slice(0, 170))}`);
      diga(`        escala: ${e.length ? e.map((x) => x.valor).join("; ") : "(nenhuma)"}   quantidade: ${q.length ? q.map((x) => x.valor).join("; ") : "(nenhuma)"}`);
    });
  }
  diga(`    TOTAL mencoes=${mencoes} escala=${escalas} quantidade=${quantidades}`);
  veredito2.push({ arquivo: item.arquivo, mencoes, escalas, quantidades, temPar: escalas > 0 && quantidades > 0 });
}

// ---------------------------------------------------------------------------
// 5. Anomalia dirigida: o documento atribui "detrend linear" a QUEM?
//    Nao interpreto aqui — so conto (papel secao 7: reportar antes de interpretar).
// ---------------------------------------------------------------------------
diga();
diga("=".repeat(78));
diga("## 5. Anomalia dirigida — quem o documento diz que fez o detrend linear?");
diga("=".repeat(78));
diga();
LA.forEach((linha, i) => {
  if (!/detrend/i.test(linha)) return;
  const nomeados = ITENS.filter((it) => it.apelidos.some((a) => linha.includes(a))).map((it) => it.arquivo);
  diga(`  :${i + 1}  ${JSON.stringify(linha.trim())}`);
  diga(`        arquivos nomeados nesta linha: ${nomeados.length ? nomeados.join(", ") : "(nenhum)"}`);
});

// ---------------------------------------------------------------------------
// 6. Clausula de morte 1, aplicada com os dois criterios e as duas leituras.
// ---------------------------------------------------------------------------
diga();
diga("=".repeat(78));
diga("## 6. Clausula de morte 1 — os QUATRO tem numero atribuivel no documento?");
diga("=".repeat(78));
diga();
diga("  arquivo                 | mencoes | escala | quantidade | par? | algum?");
diga("  ------------------------+---------+--------+------------+------+-------");
for (const v of veredito) {
  diga(`  ${v.arquivo.padEnd(23)} | ${String(v.mencoesN).padStart(7)} | ${String(v.escalas).padStart(6)} | ${String(v.quantidades).padStart(10)} | ${(v.temPar ? "SIM" : "NAO").padStart(4)} | ${(v.temAlgum ? "SIM" : "NAO").padStart(6)}`);
}
const todosPar = veredito.every((v) => v.temPar);
const todosAlgum = veredito.every((v) => v.temAlgum);
diga();
diga(`  os quatro tem par escala x quantidade?      ${todosPar ? "SIM" : "NAO"}`);
diga(`  os quatro tem ao menos um numero qualquer?  ${todosAlgum ? "SIM" : "NAO"}`);
diga(`  clausula de morte 1 dispara (leitura 'no documento')? ${todosPar ? "SIM" : "NAO"}`);
diga();
diga("  Mesma conta pela leitura 2 (corpus legado):");
diga("  arquivo                 | mencoes | escala | quantidade | par?");
diga("  ------------------------+---------+--------+------------+-----");
for (const v of veredito2) {
  diga(`  ${v.arquivo.padEnd(23)} | ${String(v.mencoes).padStart(7)} | ${String(v.escalas).padStart(6)} | ${String(v.quantidades).padStart(10)} | ${(v.temPar ? "SIM" : "NAO").padStart(4)}`);
}
diga(`  clausula de morte 1 dispara (leitura 'no corpus')? ${veredito2.every((v) => v.temPar) ? "SIM" : "NAO"}`);

diga();
diga("  Uniao das duas leituras — o teste mais generoso possivel para a lista:");
diga("  um arquivo passa se QUALQUER uma das duas leituras lhe da par escala x quantidade.");
diga("  arquivo                 | doc | corpus | uniao");
diga("  ------------------------+-----+--------+------");
const uniao = ITENS.map((it) => {
  const a = veredito.find((v) => v.arquivo === it.arquivo);
  const b = veredito2.find((v) => v.arquivo === it.arquivo);
  return { arquivo: it.arquivo, doc: a.temPar, corpus: b.temPar, uniao: a.temPar || b.temPar };
});
for (const u of uniao) {
  diga(`  ${u.arquivo.padEnd(23)} | ${(u.doc ? "SIM" : "NAO").padStart(3)} | ${(u.corpus ? "SIM" : "NAO").padStart(6)} | ${(u.uniao ? "SIM" : "NAO").padStart(5)}`);
}
diga();
diga(`  os quatro passam pela uniao? ${uniao.every((u) => u.uniao) ? "SIM" : "NAO"}`);
diga(`  itens sem numero atribuivel sob NENHUMA leitura: ${uniao.filter((u) => !u.uniao).map((u) => u.arquivo).join(", ") || "(nenhum)"}`);
diga();
diga("  LIMITE DECLARADO desta regra: a atribuicao exige que o numero e o nome do");
diga("  arquivo estejam na MESMA linha. LOG_PESQUISA.md:36 atribui 0.894 ao run de");
diga("  50.8M sem repetir o nome do programa na linha, e por isso nao entra na");
diga("  coluna 'corpus' de m2_ec_fast.cpp. A regra e restritiva de proposito, e a");
diga("  direcao do erro que ela comete e conhecida: subconta atribuicao, nunca");
diga("  sobreconta. Isso importa porque o veredito da tarefa e uma NEGATIVA.");

diga();
diga("=".repeat(78));
diga("## 7. Especie de cada numero produzido por este script");
diga("=".repeat(78));
diga();
diga("  Todos os numeros acima sao CONTAGEM DE OCORRENCIA e SHA256.");
diga("  Nenhum e grandeza estatistica candidata: nao ha theta reajustado,");
diga("  correlacao nem razao estimada. Por isso a dispensa de modelo nulo");
diga("  declarada no briefing continua valendo.");
diga("  Os valores 0.894, 1.10, 1.50, 0.918, 0.96 aparecem CITADOS do corpus");
diga("  congelado, e nao recomputados por este script.");
diga();

const destino = path.join(RAIZ, "outbox", "tabelas", "saida_medicao.txt");
fs.writeFileSync(destino, `${out.join("\n")}\n`, "utf8");
process.stdout.write(`${out.join("\n")}\n`);
