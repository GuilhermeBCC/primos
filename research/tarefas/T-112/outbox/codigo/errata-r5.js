// errata-r5.js — regenera TODOS os numeros da secao 17 (errata r5) de outbox/resultado.md.
//
// research-meta: tarefa T-112; papel agente-cientifico; autoria Guilherme Farias Lima; ator agente-4.
//
// Existe porque RC-T-112-r4 (bloqueante, fechado por ROTEAMENTO e nao por conserto) mediu dois
// defeitos que a r4 deixou: (1) duas afirmacoes de ausencia universais nas secoes 2.2 e 10 item 3,
// sobreviventes de uma autoconferencia que contava frases NOMEADAS e nao a CLASSE (OP-676); e
// (2) a faixa congelada do pre-registro mudou de sha256 por um byte de `atualizado_em` enquanto a
// secao 16 atestava que estava intocada (OP-677). O papel secao 9.1 manda reproduzir o defeito
// ANTES de editar, e e o que as etapas 1 e 2 fazem contra a copia da r4 congelada no bundle.
//
// Este script NAO recomputa Q, NAO le serie de dados e NAO toca o veredito. Ele mede TEXTO:
//   ETAPA 1 — faixa congelada (secao 1.7): sha256 da faixa e da faixa sem a linha
//     `^atualizado_em:`, na copia r4 do bundle e na entrega atual, e as linhas que diferem;
//   ETAPA 2 — varredura da CLASSE de afirmacao de ausencia por VOCABULARIO, no arquivo INTEIRO,
//     com controle positivo duplo (a copia r4 tem de acusar as linhas 210 e 643; as frases
//     retiradas tem de reaparecer citadas na secao 17) e com conferencia de que TODA ocorrencia
//     tem uma disposicao declarada na tabela final da secao 17 — e nenhuma linha da tabela aponta
//     para ocorrencia que nao existe. Nao ha placar N/N sobre lista nomeada: o que se confere e
//     cobertura da varredura inteira pela tabela de disposicoes.
//
// Uso: node outbox/codigo/errata-r5.js   (a partir de research/tarefas/T-112/)

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const RAIZ = path.resolve(__dirname, "..", "..");
const ENTREGA = path.join(RAIZ, "outbox", "resultado.md");
const R4_CONGELADA = path.join(RAIZ, "bundle", "arquivos", "research", "tarefas", "T-112", "outbox", "resultado.md");

// Pinos externos, cada um com a fonte dentro do bundle:
//  - R4_SHA256: digest da r4 julgada em RC-T-112-r4 (bundle/arquivos/research/revisoes/RC-T-112-r4-*.md);
//  - FAIXA_R1_R3 e FAIXA_R4: tabela de RC-T-112-r4 achado 2 (git show nos quatro commits),
//    retranscrita com o comando nas Instrucoes do bundle de 2026-10-05, item 4;
//  - FAIXA_SEM_ATUALIZADO: quinta coluna da mesma tabela das Instrucoes, identica nos quatro commits.
const R4_SHA256 = "0d2200ff3ea6606ef2cde33ab2389c0f6453e6c9d310c7d9d674cacdbb14c435";
const FAIXA_R1_R3 = "17fdc654961778f5eb9e4f0a0623720af23de4e707d8abc81d1fb258ff46940b";
const FAIXA_R4 = "0faf90fd687b9f5dcd6e9670409e2de02bc1d1ea52f7fb32ee992d2c854592a7";
const FAIXA_SEM_ATUALIZADO = "e1ba441d5a161d240d353a53b00a26a4038598bdeba3bbd62d317a3ee8cff4e7";
const FRONTEIRA = /^Nada acima desta linha foi alterado/;

// Vocabulario da CLASSE "afirmacao de ausencia" (OP-676; reescopo do diretor, evento 000031).
// Largo de proposito: falso positivo custa uma linha de disposicao; falso negativo e o defeito.
const VOCABULARIO = /nunca|primeir|ningu[eé]m|in[eé]dit|jamais|n[aã]o havia|inexistent|fonte nenhuma|nenhuma fonte|sem precedente|n[aã]o existe|sem testemunha|ausen/i;

// As duas frases que RC-T-112-r4 achado 1 derruba, em fragmento literal.
const RETIRADAS = ["nunca foi publicada", "primeira publicacao"];
const LINHAS_R4_ESPERADAS = [210, 643];

const DISPOSICOES = new Set([
  "citacao-de-frase-retirada",
  "afirmacao-com-escopo-e-fonte",
  "incerteza-declarada",
  "uso-nao-afirmativo",
  "regra-citada",
]);

const conferencias = [];
const confere = (nome, ok) => { conferencias.push([nome, ok]); return ok; };
const lerLF = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const sha = (s) => crypto.createHash("sha256").update(s, "utf8").digest("hex");

function faixa(texto) {
  const linhas = texto.split("\n");
  const fim = linhas.findIndex((l) => FRONTEIRA.test(l));
  if (fim < 0) return null;
  const corte = linhas.slice(0, fim + 1);
  const bruto = corte.join("\n") + "\n";
  const semAtualizado = corte.filter((l) => !/^atualizado_em:/.test(l)).join("\n") + "\n";
  return { linhas: corte, ultimaLinha: fim + 1, bytes: Buffer.byteLength(bruto, "utf8"), sha: sha(bruto), shaSemAtualizado: sha(semAtualizado) };
}

function etapaFaixa() {
  const r4Texto = lerLF(R4_CONGELADA);
  const atual = lerLF(ENTREGA);
  const r4 = faixa(r4Texto), r5 = faixa(atual);
  const diferentes = [];
  for (let i = 0; i < Math.max(r4.linhas.length, r5.linhas.length); i++) {
    if (r4.linhas[i] !== r5.linhas[i]) diferentes.push({ linha: i + 1, r4: r4.linhas[i], r5: r5.linhas[i] });
  }
  return { r4_arquivo_sha256: sha(r4Texto), r4, r5, diferentes };
}

function secaoDe(linhas) {
  // devolve, para cada linha (1-based), o titulo de nivel 2 mais proximo acima
  const out = []; let atual = "(antes da secao 0)";
  for (const l of linhas) { if (/^## /.test(l)) atual = l.replace(/^## /, ""); out.push(atual); }
  return out;
}

function varrer(texto) {
  const linhas = texto.split("\n");
  const secoes = secaoDe(linhas);
  const hits = [];
  linhas.forEach((l, i) => { const m = l.match(VOCABULARIO); if (m) hits.push({ linha: i + 1, termo: m[0], secao: secoes[i], texto: l }); });
  return { linhas, hits };
}

function tabelaDeDisposicoes(linhas) {
  // a tabela e a ULTIMA da secao 17, depois do titulo "### Disposicao por ocorrencia"
  const ini = linhas.findIndex((l) => /^### Disposicao por ocorrencia/.test(l));
  if (ini < 0) return { encontrada: false, linhasDaTabela: [], mapa: new Map() };
  const mapa = new Map(); const linhasDaTabela = [];
  for (let i = ini + 1; i < linhas.length; i++) {
    const m = linhas[i].match(/^\| (\d+) \| ([a-z-]+) \|/);
    if (m) { mapa.set(Number(m[1]), m[2]); linhasDaTabela.push(i + 1); }
  }
  return { encontrada: true, inicio: ini + 1, linhasDaTabela, mapa };
}

function etapaVocabulario() {
  const r4 = varrer(lerLF(R4_CONGELADA));
  const atual = varrer(lerLF(ENTREGA));
  // controle positivo 1: na copia r4, os fragmentos retirados aparecem nas linhas 210 e 643
  const r4Retiradas = RETIRADAS.map((f) => ({ frase: f, linhas: r4.linhas.map((l, i) => (l.includes(f) ? i + 1 : 0)).filter(Boolean) }));
  const r4Acusa = LINHAS_R4_ESPERADAS.every((n) => r4.hits.some((h) => h.linha === n));
  // controle positivo 2: na entrega atual, os fragmentos retirados so aparecem na secao 17
  const atualRetiradas = RETIRADAS.map((f) => {
    const onde = atual.linhas.map((l, i) => (l.includes(f) ? i + 1 : 0)).filter(Boolean);
    const sec = secaoDe(atual.linhas);
    return { frase: f, dentro17: onde.filter((n) => /^17\./.test(sec[n - 1])).length, fora17: onde.filter((n) => !/^17\./.test(sec[n - 1])) };
  });
  const tab = tabelaDeDisposicoes(atual.linhas);
  const semDisposicao = atual.hits.filter((h) => !tab.mapa.has(h.linha)).map((h) => h.linha);
  const disposicaoSemOcorrencia = [...tab.mapa.keys()].filter((n) => !atual.hits.some((h) => h.linha === n));
  const rotuloInvalido = [...tab.mapa.entries()].filter(([, d]) => !DISPOSICOES.has(d)).map(([n, d]) => n + ":" + d);
  const tabelaComVocabulario = tab.linhasDaTabela.filter((n) => VOCABULARIO.test(atual.linhas[n - 1]));
  const porDisposicao = {};
  for (const d of tab.mapa.values()) porDisposicao[d] = (porDisposicao[d] || 0) + 1;
  return { regex: String(VOCABULARIO), r4Hits: r4.hits.length, r4Retiradas, r4Acusa, atualHits: atual.hits, atualRetiradas, tab, semDisposicao, disposicaoSemOcorrencia, rotuloInvalido, tabelaComVocabulario, porDisposicao };
}

// ETAPA 3 — efeito da remontagem de 2026-10-05 sobre a autoconferencia de errata-r3.js.
// errata-r3.js conferia "nenhuma testemunha congelada carrega 0,020" sobre o bundle de 2026-09-07.
// O bundle novo congela os pareceres de T-112 e a copia r4 da entrega, que CITAM o numero
// retirado. Esta etapa separa citacao de testemunha: lista os arquivos de bundle/arquivos/ que
// contem "0,020" e confere que todos sao da familia RC-T-112 ou a copia da propria entrega.
const CITANTES = /RC-T-112|tarefas\/T-112\/outbox\/resultado\.md$/;
function listarArquivos(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const q = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listarArquivos(q)); else out.push(q);
  }
  return out;
}
function etapaCitacao() {
  const base = path.join(RAIZ, "bundle", "arquivos");
  const todos = listarArquivos(base);
  const achados = [];
  for (const q of todos) {
    const rel = path.relative(base, q).split(path.sep).join("/");
    const n = lerLF(q).split("0,020").length - 1;
    if (n > 0) achados.push({ arquivo: rel, ocorrencias: n, citante: CITANTES.test(rel) });
  }
  return { arquivos: todos.length, achados };
}

function main() {
  console.log("=== ETAPA 1 — faixa congelada (receita da secao 1.7, LF) ===");
  const f = etapaFaixa();
  console.log("copia r4 do bundle: sha256 do arquivo " + f.r4_arquivo_sha256);
  console.log("faixa r4: linhas 1.." + f.r4.ultimaLinha + ", " + f.r4.bytes + " B, sha256 " + f.r4.sha + ", sem atualizado_em " + f.r4.shaSemAtualizado);
  console.log("faixa r5: linhas 1.." + f.r5.ultimaLinha + ", " + f.r5.bytes + " B, sha256 " + f.r5.sha + ", sem atualizado_em " + f.r5.shaSemAtualizado);
  console.log("linhas da faixa que diferem entre r4 e r5: " + f.diferentes.map((d) => d.linha + " [" + d.r4 + " -> " + d.r5 + "]").join("; "));
  confere("a copia r4 do bundle e a r4 julgada em RC-T-112-r4", f.r4_arquivo_sha256 === R4_SHA256);
  confere("a faixa da r4 reproduz o sha256 publicado em RC-T-112-r4 achado 2", f.r4.sha === FAIXA_R4);
  confere("a faixa da r4 sem atualizado_em reproduz o pino das Instrucoes (identico em r1..r4)", f.r4.shaSemAtualizado === FAIXA_SEM_ATUALIZADO);
  confere("a faixa da r5 sem atualizado_em e a mesma da r1..r4", f.r5.shaSemAtualizado === FAIXA_SEM_ATUALIZADO);
  confere("a fronteira da faixa continua na mesma linha", f.r5.ultimaLinha === f.r4.ultimaLinha);
  confere("a unica linha da faixa que difere da r4 e a de atualizado_em", f.diferentes.length === 1 && /^atualizado_em:/.test(f.diferentes[0].r5 || ""));
  console.log("faixa r5 difere de r1..r3 (" + FAIXA_R1_R3.slice(0, 8) + ") e da r4 (" + FAIXA_R4.slice(0, 8) + "): " + (f.r5.sha !== FAIXA_R1_R3 && f.r5.sha !== FAIXA_R4));

  console.log("\n=== ETAPA 2 — classe de afirmacao de ausencia, por vocabulario ===");
  const v = etapaVocabulario();
  console.log("regex efetivo: " + v.regex);
  console.log("copia r4: " + v.r4Hits + " ocorrencias; fragmentos retirados em: " + v.r4Retiradas.map((r) => "[" + r.frase + "] linhas " + r.linhas.join(",")).join("; "));
  confere("controle positivo: a varredura acusa as linhas 210 e 643 na copia r4", v.r4Acusa);
  console.log("entrega atual: " + v.atualHits.length + " ocorrencias");
  for (const h of v.atualHits) console.log("  L" + h.linha + " [" + h.termo + "] (" + h.secao.slice(0, 40) + ") " + (v.tab.mapa.get(h.linha) || "SEM DISPOSICAO"));
  for (const r of v.atualRetiradas) console.log("  fragmento retirado [" + r.frase + "]: " + r.dentro17 + " citacao(oes) na secao 17; fora dela: " + (r.fora17.length ? r.fora17.join(",") : "nenhuma"));
  confere("controle positivo: os fragmentos retirados reaparecem citados na secao 17", v.atualRetiradas.every((r) => r.dentro17 >= 1));
  confere("os fragmentos retirados nao aparecem fora da secao 17", v.atualRetiradas.every((r) => r.fora17.length === 0));
  console.log("tabela de disposicoes encontrada: " + v.tab.encontrada + " (" + v.tab.mapa.size + " linhas); por disposicao: " + JSON.stringify(v.porDisposicao));
  console.log("ocorrencias sem disposicao: " + (v.semDisposicao.join(",") || "nenhuma"));
  console.log("disposicoes que apontam para linha sem ocorrencia: " + (v.disposicaoSemOcorrencia.join(",") || "nenhuma"));
  console.log("rotulos fora do vocabulario de disposicao: " + (v.rotuloInvalido.join(",") || "nenhum"));
  confere("toda ocorrencia tem disposicao declarada", v.tab.encontrada && v.semDisposicao.length === 0);
  confere("toda disposicao aponta para uma ocorrencia real", v.disposicaoSemOcorrencia.length === 0);
  confere("todo rotulo de disposicao e um dos cinco declarados", v.rotuloInvalido.length === 0);
  confere("a propria tabela nao contem o vocabulario (nao se cobre a si mesma)", v.tabelaComVocabulario.length === 0);

  console.log("\n=== ETAPA 3 — '0,020' no bundle remontado: citacao ou testemunha? ===");
  const c = etapaCitacao();
  console.log("arquivos em bundle/arquivos: " + c.arquivos);
  for (const x of c.achados) console.log("  " + x.arquivo + ": " + x.ocorrencias + (x.citante ? " (familia RC-T-112 ou copia da entrega)" : " (OUTRA FONTE)"));
  confere("todo arquivo do bundle que carrega 0,020 cita o numero retirado (familia RC-T-112 ou copia da entrega)", c.achados.length > 0 && c.achados.every((x) => x.citante));

  const ok = conferencias.filter(([, b]) => b).length;
  console.log("\n=== CONFERENCIAS: " + ok + " de " + conferencias.length + " (cobertura = a varredura inteira, nao uma lista nomeada) ===");
  for (const [n, b] of conferencias) console.log("  [" + (b ? "ok" : "FALHOU") + "] " + n);
  if (ok !== conferencias.length) process.exitCode = 1;
  return { f, v, conferencias };
}

module.exports = { etapaCitacao, VOCABULARIO, faixa, etapaFaixa, varrer, etapaVocabulario, tabelaDeDisposicoes, main };
if (require.main === module) main();
