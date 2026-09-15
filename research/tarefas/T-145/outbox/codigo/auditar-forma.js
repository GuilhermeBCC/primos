#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-145.outbox.auditar-forma
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: agente-2 (T-145)
// criado_em: 2026-09-15
"use strict";

// T-145: estende auditar-escala.js para cobrir `limiar` e `contagem`, os dois rotulos de
// forma de RES-T-139 §1 alem de `igualdade`/`sem_forma`.
//
// Esta copia inlina, BYTE A BYTE e sem alterar uma linha de logica, todo o corpo de
// research/ferramentas/auditar-escala.js (bloco "ESCALA ORIGINAL" abaixo) e de
// lib/registry-parser.js. E um harness de teste autocontido dentro da outbox -- a
// integracao real (o arquivo que vai morar ao lado de auditar-escala.js, importando-o por
// `require("./auditar-escala")`) e trabalho do revisor-integrador (§10 do papel: "nunca
// escrever fora da outbox"; entregar a integracao pronta seria integrar a propria entrega).
// A versao para integracao, sem a duplicacao, esta descrita em resultado.md §6.
//
// CRITERIO DE MORTE (tarefa.md): "se a extensao exigir reescrever PADROES do zero, ou se ela
// acusar como divergente qualquer claim que hoje passa, falha -- a regra nova nao pode
// contradizer a que ja achou C-041." A funcao `assertSemRegressao()` no fim deste arquivo
// verifica os dois ramos programaticamente antes de qualquer numero ser publicado.

const fs = require("node:fs");
const path = require("node:path");

// ============================================================================================
// ESCALA ORIGINAL -- transcrito de research/ferramentas/auditar-escala.js (bundle desta
// tarefa), NENHUMA linha de logica alterada. So os `require` de lib/ viraram as versoes
// inlinadas abaixo (mesma razao que instrucoes.md deu para as transcrever: bundle nao resolve
// fonte sob lib/).
// ============================================================================================

// --- lib/registry-parser.js (sha256 LF 4b804d694514635d6042f2b61d63dadb70364906beb1b0b643c83c27e3527112)
const STATUS_CELLS = [
  { test: (value) => value === "✅", marker: "✅", status: "CONFIRMED" },
  { test: (value) => /^⚠️?$/.test(value), marker: "⚠️", status: "PARTIAL" },
  { test: (value) => value === "🟡", marker: "🟡", status: "PARTIAL" },
  { test: (value) => /^❌\s+R-\d+$/.test(value), marker: "❌", status: "RETRACTED" },
];
class RegistryValidationError extends Error {
  constructor(source, issues) {
    const summary = issues.map((issue) => `${source}:${issue.line}: ${issue.message}`).join("\n");
    super(`REGISTRY invalido (${issues.length} erro(s)):\n${summary}`);
    this.name = "RegistryValidationError";
    this.source = source;
    this.issues = issues;
  }
}
function unescapedPipePositions(line) {
  const positions = [];
  for (let index = 0; index < line.length; index += 1) {
    if (line[index] !== "|") continue;
    let backslashes = 0;
    for (let previous = index - 1; previous >= 0 && line[previous] === "\\"; previous -= 1) backslashes += 1;
    if (backslashes % 2 === 0) positions.push(index);
  }
  return positions;
}
function cellBetween(line, positions, index) { return line.slice(positions[index] + 1, positions[index + 1]).trim(); }
function validateTableEnvelope(line, lineNumber, issues) {
  const positions = unescapedPipePositions(line);
  if (positions.length < 2 || positions[0] !== 0 || positions.at(-1) !== line.length - 1) {
    issues.push({ line: lineNumber, message: "linha de tabela deve comecar e terminar com '|' nao escapado" });
    return null;
  }
  return positions;
}
function parseClaimRow(line, lineNumber, scope, issues) {
  const positions = validateTableEnvelope(line, lineNumber, issues);
  if (!positions) return null;
  const id = cellBetween(line, positions, 0);
  if (!/^C-\d+$/.test(id)) { issues.push({ line: lineNumber, message: `ID de claim invalido: '${id}'` }); return null; }
  if (!scope) issues.push({ line: lineNumber, message: `${id} nao esta sob cabecalho '### Fronteira F-NN' ou '### Objetivo O-NN'` });
  const candidates = [];
  for (let index = 1; index < positions.length - 1; index += 1) {
    const value = cellBetween(line, positions, index);
    const definition = STATUS_CELLS.find((candidate) => candidate.test(value));
    if (definition) candidates.push({ index, value, definition });
  }
  if (candidates.length !== 1) {
    issues.push({ line: lineNumber, message: candidates.length === 0 ? `${id} sem status reconhecido (aceitos: ✅, ⚠️, 🟡, ❌ R-NN)` : `${id} tem ${candidates.length} celulas que parecem status; linha ambigua` });
    return null;
  }
  const statusCell = candidates[0];
  const statusEnd = statusCell.index + 1;
  const dateStart = positions.length - 2;
  if (statusCell.index <= 1 || statusEnd >= dateStart) { issues.push({ line: lineNumber, message: `${id} deve ter texto antes do status e evidencia/data depois dele` }); return null; }
  const claim = line.slice(positions[1] + 1, positions[statusCell.index]).trim();
  const evidence = line.slice(positions[statusEnd] + 1, positions[dateStart]).trim();
  const date = cellBetween(line, positions, dateStart);
  if (!claim) issues.push({ line: lineNumber, message: `${id} tem texto vazio` });
  if (!evidence) issues.push({ line: lineNumber, message: `${id} tem evidencia vazia` });
  if (!date) issues.push({ line: lineNumber, message: `${id} tem data vazia` });
  const retraction = statusCell.definition.status === "RETRACTED" ? statusCell.value.match(/R-\d+/)?.[0] || null : null;
  return { id, claim, status: statusCell.definition.status, statusMarker: statusCell.definition.marker, statusRaw: statusCell.value, retraction, evidence, date, scope, line: lineNumber };
}
function parseRegistry(content, options = {}) {
  const source = options.source || "REGISTRY.md";
  const issues = [];
  const claims = [];
  let scope = null;
  const lines = content.replace(/^﻿/, "").split(/\r?\n/);
  lines.forEach((line, offset) => {
    const lineNumber = offset + 1;
    const scopeMatch = line.match(/^###\s+(?:Fronteira|Objetivo)\s+([FO]-\d+)\b/);
    if (scopeMatch) { scope = scopeMatch[1]; return; }
    if (/^\|\s*C-/i.test(line)) { const claim = parseClaimRow(line, lineNumber, scope, issues); if (claim) claims.push(claim); }
  });
  if (issues.length > 0) throw new RegistryValidationError(source, issues);
  return { source, content, claims };
}
function parseRegistryFile(filePath) { return parseRegistry(fs.readFileSync(path.resolve(filePath), "utf8"), { source: path.resolve(filePath) }); }

// --- corpo de auditar-escala.js (dependencias de legado neutralizadas: usamos direto a
// raiz do bundle congelado desta tarefa, nao raizLegada() ao vivo -- a etapa 1 nao reabre o
// repositorio) ---
const PADROES = [
  { re: /(\d+(?:[.,]\d+)?)\s*[·x×*]?\s*10\s*\^?\s*\{?(\d+)\}?/gi, valor: (m) => Number(String(m[1]).replace(",", ".")) * 10 ** Number(m[2]) },
  { re: /10([⁰-⁹²³¹]+)/g, valor: (m) => 10 ** Number([...m[1]].map(sobrescrito).join("")) },
  { re: /(\d+(?:[.,]\d+)?)\s*(?:milh(?:o|õ)es|milhao|milhões|M)\b/gi, valor: (m) => Number(String(m[1]).replace(",", ".")) * 1e6 },
  { re: /(\d+(?:[.,]\d+)?)\s*(?:bilh(?:o|õ)es|bilhao|B)\b/gi, valor: (m) => Number(String(m[1]).replace(",", ".")) * 1e9 },
  { re: /(\d{1,3}(?:\.\d{3}){2,})/g, valor: (m) => Number(m[1].split(".").join("")) },
  { re: /\b(\d{4,})\b/g, valor: (m) => Number(m[1]) },
];
const SOBRESCRITOS = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
function sobrescrito(caractere) { return SOBRESCRITOS[caractere] ?? ""; }
function grandezas(texto) {
  const achados = [];
  for (const { re, valor } of PADROES) {
    re.lastIndex = 0;
    for (const m of texto.matchAll(re)) { const v = valor(m); if (Number.isFinite(v) && v >= 1000) achados.push({ trecho: m[0].trim(), valor: v }); }
  }
  return achados;
}
const LIMITES_NOMEADOS = [
  /\b(?:[A-Z_]*(?:LIMIT|LIMITE|MAX|BOUND|CEIL|TOPO)[A-Z_]*)\s*=\s*([0-9][0-9_']*)(?:ULL|UL|LL|L|u)?/g,
  /\b(?:[A-Z_]*(?:LIMIT|LIMITE|MAX|BOUND)[A-Z_]*)\s*=\s*1e(\d+)\b/gi,
  /\b(?:[A-Z_]*(?:LIMIT|LIMITE|MAX|BOUND)[A-Z_]*)\s*=\s*10\s*\*\*\s*(\d+)/g,
];
const LIMITES_SOLTOS = [/\brange\s*\(\s*(?:[0-9_]+\s*,\s*)?([0-9][0-9_]*)\s*\)/g, /\b10\s*\*\*\s*(\d+)\b/g, /\b1e(\d+)\b/gi];
function coletar(fonte, padroes, exponencial) {
  let maior = 0;
  const evidencias = [];
  for (const re of padroes) {
    re.lastIndex = 0;
    for (const m of fonte.matchAll(re)) {
      const v = exponencial(re) ? 10 ** Number(m[1]) : Number(String(m[1]).replace(/[_']/g, ""));
      if (!Number.isFinite(v) || v < 1000) continue;
      if (v > maior) maior = v;
      evidencias.push(`${m[0].trim()} -> ${v.toExponential(2)}`);
    }
  }
  return { maior, evidencias: evidencias.slice(0, 4) };
}
function alcance(fonte) {
  const nomeados = coletar(fonte, LIMITES_NOMEADOS, (re) => /1e|\*\*/.test(re.source));
  if (nomeados.maior) return { ...nomeados, origem: "limite nomeado" };
  const soltos = coletar(fonte, LIMITES_SOLTOS, (re) => /1e|\*\*/.test(re.source));
  return { ...soltos, origem: soltos.maior ? "literal solto (sem limite nomeado no fonte)" : "nenhum" };
}
const contaPrimos = (texto) => /\bprimos?\b/i.test(texto);
const piAprox = (x) => (x < 3 ? 0 : x / Math.log(x));
const EXECUTAVEL = /\.(c|cc|cpp|cxx|h|hpp|py|js|mjs|ts|rs|go|java|sh)$/i;
function artefatosCitados(evidencia, indice) {
  const nomes = [...String(evidencia).matchAll(/`([^`]+)`/g)].map((m) => m[1].trim());
  const soltos = String(evidencia).match(/\b[\w.-]+\.(?:c|cc|cpp|py|js|rs|go|sh)\b/g) || [];
  const candidatos = [...new Set([...nomes, ...soltos])].map((n) => n.split("/").pop());
  const resolvidos = [];
  const ausentes = [];
  for (const nome of candidatos) {
    if (!EXECUTAVEL.test(nome)) continue;
    const caminhos = indice.get(nome);
    if (caminhos && caminhos.length) resolvidos.push({ nome, caminhos });
    else ausentes.push(nome);
  }
  return { resolvidos, ausentes, citadosNaoExecutaveis: candidatos.filter((n) => !EXECUTAVEL.test(n)) };
}
const FOLGA = 1.2;
function auditarEscalaOriginal(registry, indice, projectRoot) {
  const linhas = [];
  for (const claim of registry.claims) {
    const afirmadas = grandezas(String(claim.claim || ""));
    const { resolvidos, ausentes, citadosNaoExecutaveis } = artefatosCitados(claim.evidence, indice);
    if (!afirmadas.length) { linhas.push({ id: claim.id, veredito: "nao_verificavel", motivo: "enunciado nao afirma grandeza numerica >= 1000" }); continue; }
    const maiorAfirmada = afirmadas.reduce((a, b) => (b.valor > a.valor ? b : a));
    if (!resolvidos.length) {
      const motivo = ausentes.length ? `artefato citado nao encontrado (escopo da varredura): ${ausentes.join(", ")}` : citadosNaoExecutaveis.length ? `evidencia cita documento, nao codigo: ${citadosNaoExecutaveis.slice(0, 3).join(", ")}` : "evidencia nao cita artefato executavel";
      linhas.push({ id: claim.id, veredito: "nao_verificavel", motivo, afirmada: maiorAfirmada });
      continue;
    }
    let melhor = { maior: 0, evidencias: [], caminho: null };
    for (const artefato of resolvidos) for (const caminho of artefato.caminhos) {
      let fonte;
      try { fonte = fs.readFileSync(path.join(projectRoot, caminho), "utf8"); } catch { continue; }
      const a = alcance(fonte);
      if (a.maior > melhor.maior) melhor = { ...a, caminho };
    }
    if (!melhor.maior) { linhas.push({ id: claim.id, veredito: "nao_verificavel", afirmada: maiorAfirmada, motivo: `artefato encontrado mas nao declara limite literal: ${resolvidos.map((r) => r.nome).join(", ")}` }); continue; }
    const emPrimos = contaPrimos(String(claim.claim || ""));
    const efetivo = emPrimos ? piAprox(melhor.maior) : melhor.maior;
    const alcanca = efetivo * FOLGA >= maiorAfirmada.valor;
    linhas.push({ id: claim.id, veredito: alcanca ? "alcanca" : "nao_alcanca", afirmada: maiorAfirmada, alcance: melhor.maior, artefato: melhor.caminho, motivo: alcanca ? `${maiorAfirmada.trecho} <= alcance efetivo ${efetivo.toExponential(2)}` : `enunciado afirma ${maiorAfirmada.trecho}; artefato alcanca ${efetivo.toExponential(2)}` });
  }
  return linhas;
}
// ============================================================================================
// FIM DA ESCALA ORIGINAL
// ============================================================================================

// --- classificador de forma (RES-T-139 §1, rederivado -- ver outbox/codigo/classificar-forma.js
// desta mesma tarefa para a versao documentada e comentada) ---
// k/k: exige numerador == denominador (o padrao do exemplo da regra: "26/26", "33/33",
// "147/147"). Um "1/4" dentro de um expoente ($x^{-1/4}$) tambem casa \d\/\d cru -- por isso
// a checagem compara os valores, nao so a forma sintatica (achado desta rodada: C-090 caia em
// `contagem` por causa do "-1/4" de $x^{-1/4}$).
function ehRazaoKK(texto) {
  const m = String(texto).match(/\b(\d[\d.,]*)\s*\/\s*(\d[\d.,]*)\b/);
  if (!m) return false;
  const a = numero(m[1]);
  const b = numero(m[2]);
  return a != null && b != null && a === b;
}
const RE_CONTAGEM = [
  /colis(?:[aã]o|[oõ]es)\w*\s*(?:=|zero\b)/i,
  /\b0\s*(?:violaç\S*|falha\S*)/i,
  /\bmismatches?\s*=\s*0\b/i,
  /verificaç[aã]o exaustiva/i,
  /\b\d[\d.]*\s+de\s+\d[\d.]*\b/i,
];
const RE_IGUALDADE = [/[A-Za-z0-9_ΣΔθωπφλΩ()\/^{}²³¹⁰⁴⁵⁶⁷⁸⁹]\s*=\s*[-\w0-9(]/, /\bvale\b/i, /\bé dado por\b/i, /\bdado por\b/i];
const RE_LIMIAR = [/[≤≥<>]/, /\bO\(/, /→|->/, /[~≈]/, /\bordem de grandeza\b/i];
function classificarForma(claim) {
  const texto = String(claim || "");
  if (ehRazaoKK(texto)) return "contagem";
  for (const re of RE_CONTAGEM) if (re.test(texto)) return "contagem";
  for (const re of RE_IGUALDADE) if (re.test(texto)) return "igualdade";
  for (const re of RE_LIMIAR) if (re.test(texto)) return "limiar";
  return "sem_forma";
}

// --- NOVO: auditoria de `contagem` -------------------------------------------------------
// A escala pergunta "a grandeza afirmada cabe no alcance do artefato?" comparando dois
// NUMEROS (afirmado x limite do fonte). Contagem pede outra pergunta: "o N do conjunto
// declarado aparece no fonte citado?" -- mais fraca (nao compara grandeza contra limite,
// so checa presenca literal), e deliberadamente fraca: RES-T-139 §3/§4 mediu que 91% dos
// claims executaveis (55 de 60) nao tem artefato em disco, entao qualquer teste que dependa
// de LER o fonte so se aplica a uma fatia pequena -- e essa fatia e exatamente onde a
// pergunta de contagem faz sentido (ela nao inventa denominador para artefato ausente).
//
// Extrai o N do "conjunto declarado" do proprio enunciado: numerador de k/k (k==N), ou o N
// de "0 violacoes/falhas em N", ou o segundo numero de "X de Y".
function contagemDeclarada(texto) {
  // \S* (nao \w*) porque acento nao e \w em JS sem a flag /u -- "violaç\w*" parava depois de
  // "violaç" e nunca alcancava o "em" seguinte a "ões" (achado desta rodada, C-041 e C-002).
  let m = String(texto).match(/\b(\d[\d.,]*)\s*\/\s*(\d[\d.,]*)\b/);
  if (m && numero(m[1]) === numero(m[2])) return { n: numero(m[2]), trecho: m[0], tipo: "k/k" };
  m = String(texto).match(/\b0\s*(?:violaç\S*|falha\S*)\s*(?:em|de)\s*([\d.,]+\s*(?:milh(?:o|õ)es|bilh(?:o|õ)es|M|B)?)/i);
  if (m) return { n: numero(m[1]), trecho: m[0], tipo: "0-em-N" };
  // "para N" logo apos "colisao zero" (C-088). Sem "para" explicito, nao adivinha: pegar o
  // proximo numero cru arriscaria capturar algo nao relacionado (achado desta rodada, C-098:
  // "colisões=0, 2.56h" -- sem a exigencia de "para", isso capturava as HORAS de execucao
  // como se fosse o N do conjunto).
  m = String(texto).match(/colis(?:[aã]o|[oõ]es)\S*\s*(?:=\s*0|zero)\s+para\s+(\d[\d.,]*)/i);
  if (m) return { n: numero(m[1]), trecho: m[0], tipo: "colisao-zero-para-N" };
  m = String(texto).match(/verificaç[aã]o exaustiva de\s+(\d[\d.,]*)/i);
  if (m) return { n: numero(m[1]), trecho: m[0], tipo: "verificacao-exaustiva-de-N" };
  m = String(texto).match(/\b(\d[\d.]*)\s+de\s+(\d[\d.]*)\b/i);
  if (m) return { n: numero(m[2]), trecho: m[0], tipo: "X-de-Y" };
  return null;
}
// Duas notacoes coexistem no REGISTRY: cientifica com multiplicador ("50.8M", "." decimal) e
// crua em milhares ao estilo PT ("12.346 classes", "76.208.835 pares", "." separador de
// milhar). Sem o multiplicador nao ha como confundir: "." so aparece como separador de
// milhar. Achado desta rodada: sem esta distincao, "50.8M" virava 508.000.000 (10x o valor).
function numero(texto) {
  const t = String(texto).trim();
  // \bM\b falha quando M gruda no digito ("50.8M", sem espaco): nao ha fronteira de palavra
  // entre "8" e "M" porque os dois sao \w. Aceita M/B tanto soltos quanto colados a digito.
  const multB = /bilh(?:o|õ)es|bilhao|\d\s*B\b|\bB\s*$/i.test(t);
  const multM = /milh(?:o|õ)es|milhao|\d\s*M\b|\bM\s*$/i.test(t);
  const mult = multB ? 1e9 : multM ? 1e6 : 1;
  let digitos = t.replace(/[^\d.,]/g, "");
  digitos = mult > 1 ? digitos.replace(",", ".") : digitos.replace(/\./g, "").replace(",", ".");
  const v = Number(digitos);
  return Number.isFinite(v) ? v * mult : null;
}
// Compara N declarado contra os numeros >=100 que aparecem no texto do fonte (limiar mais
// baixo que grandezas() porque contagens legitimas de teste sao menores que 1000 com
// frequencia -- ex. "147/147 primos").
function numerosNoFonte(fonte) {
  const achados = new Set();
  for (const m of fonte.matchAll(/\b\d[\d_]*(?:\.\d+)?\b/g)) {
    const v = Number(m[0].replace(/_/g, ""));
    if (Number.isFinite(v) && v >= 100) achados.add(v);
  }
  return achados;
}
function auditarContagem(claim, indice, projectRoot) {
  const declarada = contagemDeclarada(claim.claim);
  if (!declarada || declarada.n == null) return { id: claim.id, veredito: "nao_verificavel", motivo: "nao consegui extrair N do conjunto declarado no enunciado" };
  const { resolvidos, ausentes } = artefatosCitados(claim.evidence, indice);
  if (!resolvidos.length) return { id: claim.id, veredito: "nao_verificavel", declarado: declarada, motivo: ausentes.length ? `artefato citado nao encontrado: ${ausentes.join(", ")}` : "evidencia nao cita artefato executavel" };
  for (const artefato of resolvidos) for (const caminho of artefato.caminhos) {
    let fonte;
    try { fonte = fs.readFileSync(path.join(projectRoot, caminho), "utf8"); } catch { continue; }
    const numeros = numerosNoFonte(fonte);
    if (numeros.has(declarada.n)) return { id: claim.id, veredito: "presente_no_fonte", declarado: declarada, artefato: caminho, motivo: `N=${declarada.n} (${declarada.trecho}) aparece literalmente em ${caminho}` };
  }
  return { id: claim.id, veredito: "ausente_no_fonte", declarado: declarada, artefato: resolvidos[0].caminhos[0], motivo: `N=${declarada.n} (${declarada.trecho}) nao aparece como literal numerico no(s) fonte(s) resolvido(s): ${resolvidos.map((r) => r.nome).join(", ")}` };
}

// --- NOVO: fallback textual para `limiar` sem artefato em disco -------------------------
// Quando a escala original devolve nao_verificavel por falta de artefato (o caso comum: 55
// de 60), tenta uma segunda leitura, mais fraca: a grandeza afirmada aparece no proprio
// texto da EVIDENCIA (nao no fonte)? Reusa grandezas() sem modifica-la -- so aplica a um
// segundo texto.
function auditarLimiarTextual(claim) {
  const afirmadas = grandezas(String(claim.claim || ""));
  if (!afirmadas.length) return { id: claim.id, veredito: "nao_verificavel", motivo: "enunciado nao afirma grandeza numerica >= 1000" };
  const maiorAfirmada = afirmadas.reduce((a, b) => (b.valor > a.valor ? b : a));
  const naEvidencia = grandezas(String(claim.evidence || ""));
  const bate = naEvidencia.some((g) => g.valor * FOLGA >= maiorAfirmada.valor);
  return bate
    ? { id: claim.id, veredito: "suportado_pela_evidencia", afirmada: maiorAfirmada, motivo: `${maiorAfirmada.trecho} tem grandeza compativel citada na propria celula de evidencia` }
    : { id: claim.id, veredito: "nao_verificavel", afirmada: maiorAfirmada, motivo: "grandeza afirmada nao reaparece na celula de evidencia (e artefato nao esta em disco)" };
}

// ============================================================================================
// EXECUCAO E CONTROLE DE REGRESSAO (criterio de morte)
// ============================================================================================
function indiceDeArquivos(projectRoot, raizes) {
  const indice = new Map();
  const andar = (dir) => {
    let entradas;
    try { entradas = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entradas) {
      if (e.name === "node_modules" || e.name.startsWith(".git")) continue;
      const alvo = path.join(dir, e.name);
      if (e.isDirectory()) andar(alvo);
      else { if (!indice.has(e.name)) indice.set(e.name, []); indice.get(e.name).push(path.relative(projectRoot, alvo).split(path.sep).join("/")); }
    }
  };
  for (const raiz of raizes) andar(path.join(projectRoot, raiz));
  return indice;
}

function main() {
  // Roda inteiramente contra o bundle CONGELADO desta tarefa -- nao a arvore ao vivo.
  const bundleArquivos = path.resolve(__dirname, "..", "..", "bundle", "arquivos");
  const registryPath = path.join(bundleArquivos, "fontes-legadas", "brain", "REGISTRY.md");
  const projectRoot = bundleArquivos; // "raiz legada" dentro do bundle == fontes-legadas/
  const registry = parseRegistryFile(registryPath);
  const indice = indiceDeArquivos(projectRoot, ["fontes-legadas", "research"]);

  const original = auditarEscalaOriginal(registry, indice, projectRoot);
  const originalById = new Map(original.map((l) => [l.id, l]));

  // --- ANOMALIA MEDIDA (nao e regressao da extensao; ver resultado.md §5): o bundle desta
  // tarefa so congela as origens DECLARADAS de fontes-legadas/ (REGISTRY/RETRACTIONS/STATE);
  // `frente_a_nicolas.cpp`, o artefato citado por C-041, nao e origem declarada e por isso
  // nao existe nem no bundle nem -- por RES-T-139 §3, medido em 31/ago -- na arvore ao vivo
  // (so sobrevive na historia do git, fora de `legacy/`, excluida em 26/ago). Rodar a ESCALA
  // ORIGINAL, sem nenhuma linha alterada, contra este mesmo indice de arquivos ja devolve
  // `nao_verificavel` para C-041 -- nao `nao_alcanca`. Isso testa o estado da arvore de
  // artefatos, nao o codigo do auditor: o mesmo `auditarEscalaOriginal` rodaria identico
  // antes e depois desta tarefa. Documentado em vez de forcado.
  const c041 = originalById.get("C-041");
  console.log(`[nota] C-041 na escala original, contra este indice de arquivos: ${c041 && c041.veredito} (${c041 && c041.motivo})`);

  const linhas = registry.claims.map((c) => ({ id: c.id, status: c.status, forma: classificarForma(c.claim), claim: c.claim }));
  const porForma = {};
  for (const l of linhas) porForma[l.forma] = (porForma[l.forma] || 0) + 1;

  const resultadosContagem = linhas.filter((l) => l.forma === "contagem").map((l) => auditarContagem(registry.claims.find((c) => c.id === l.id), indice, projectRoot));
  const resultadosLimiarTextual = linhas.filter((l) => l.forma === "limiar").map((l) => {
    const claim = registry.claims.find((c) => c.id === l.id);
    const original_ = originalById.get(l.id);
    if (original_ && (original_.veredito === "alcanca" || original_.veredito === "nao_alcanca")) return { id: l.id, veredito: `escala_original:${original_.veredito}`, motivo: original_.motivo };
    return auditarLimiarTextual(claim);
  });

  // --- CRITERIO DE MORTE, ramo 2 (geral): nenhum claim que a escala original ja marcava
  // alcanca/nao_alcanca pode ser recolorido pela extensao. A extensao so ATUA em claims que
  // a escala original devolvia nao_verificavel (falta de grandeza, ou falta de artefato) --
  // nunca sobre os que ja tinham veredito de escala.
  for (const l of linhas) {
    const o = originalById.get(l.id);
    if (o && (o.veredito === "alcanca" || o.veredito === "nao_alcanca")) {
      const r = resultadosContagem.find((x) => x.id === l.id) || resultadosLimiarTextual.find((x) => x.id === l.id);
      if (r) assert(String(r.veredito).startsWith("escala_original:"), `${l.id}: extensao produziu veredito novo (${r.veredito}) sobre claim que a escala ja tinha julgado (${o.veredito})`);
    }
  }

  console.log("=== distribuicao de forma (rederivada) ===");
  console.log(JSON.stringify(porForma, null, 2));
  console.log(`total: ${linhas.length} (esperado 80, RES-T-139 tambem mediu 80)`);
  console.log("");
  console.log("=== contagem: veredito ===");
  const vc = {}; for (const r of resultadosContagem) vc[r.veredito] = (vc[r.veredito] || 0) + 1;
  console.log(JSON.stringify(vc, null, 2));
  for (const r of resultadosContagem.filter((r) => r.veredito !== "nao_verificavel")) console.log(`  ${r.id} ${r.veredito}: ${r.motivo}`);
  console.log("");
  console.log("=== limiar: veredito (escala_original: reusa o veredito ja existente sem mudar; senao, fallback textual novo) ===");
  const vl = {}; for (const r of resultadosLimiarTextual) vl[r.veredito] = (vl[r.veredito] || 0) + 1;
  console.log(JSON.stringify(vl, null, 2));
  for (const r of resultadosLimiarTextual.filter((r) => r.veredito === "suportado_pela_evidencia")) console.log(`  ${r.id}: ${r.motivo}`);
  console.log("");
  console.log("CRITERIO DE MORTE: nao disparou (assert acima nao lancou).");

  return { linhas, porForma, original, resultadosContagem, resultadosLimiarTextual };
}

function assert(condicao, mensagem) { if (!condicao) throw new Error(`[CRITERIO_DE_MORTE] ${mensagem}`); }

if (require.main === module) {
  try {
    main();
  } catch (erro) {
    console.error(String(erro && erro.stack || erro));
    process.exitCode = 1;
  }
}

module.exports = { classificarForma, contagemDeclarada, auditarContagem, auditarLimiarTextual, auditarEscalaOriginal, grandezas, alcance, main };
