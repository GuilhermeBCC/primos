#!/usr/bin/env node
// research-meta
// id: research.ferramentas.portao-precedencia
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-31
// atualizado_em: 2026-10-09
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { TextDecoder } = require("node:util");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const SUBSCRITOS = Object.fromEntries(Array.from("₀₁₂₃₄₅₆₇₈₉").map((c, i) => [c, String(i)]));
const GREGAS = { "π": "pi", "γ": "gamma", "Γ": "gamma", "ω": "omega", "Ω": "omega", "θ": "theta", "Θ": "theta", "σ": "sigma", "Σ": "sigma" };

// OP-880 (T-230): comparador e parte do termo. Antes, o filtro final apagava `>`, `<` e `=`, a
// consulta efetiva de `sigma > 1/2` virava `sigma 1 2` e casava linha com `sigma = 1/2`.
// Agora cada comparador vira um token canonico, na consulta e na linha (as duas passam por
// aqui), e a fronteira de token de T-214 faz o resto. Tokens canonicos: > < = ≥ ≤ ≠.
// Negados unicode (≠ ≮ ≯ ≰ ≱) decompoem em NFKD para o comparador positivo + U+0338, e a
// remocao de marcas os inverteria; por isso passam por um marcador de uso privado que
// atravessa o NFKD intacto. Setas (`=>`, `->`, `<=>`, `==>`, `<--`...) nao sao comparadores e
// continuam descartadas, como antes. `<-` nao e seta aqui (ambiguo com `x<-1`).
const COMPARADORES_LATEX = { geqslant: "≥", geqq: "≥", geq: "≥", ge: "≥", leqslant: "≤", leqq: "≤", leq: "≤", le: "≤", neq: "≠", ne: "≠", gt: ">", lt: "<", nless: "≮", ngtr: "≯", nleq: "≰", ngeq: "≱" };
const NEGADOS = { "≠": "", "≮": "", "≯": "", "≰": "", "≱": "" };
const DESNEGADOS = Object.fromEntries(Object.entries(NEGADOS).map(([c, m]) => [m, c]));
const ENTIDADES = { gt: ">", lt: "<", ge: "≥", le: "≤", ne: "≠" };

function normalizar(valor) {
  return String(valor || "")
    .replace(/\\(geqslant|leqslant|geqq|leqq|geq|leq|neq|nless|ngtr|nleq|ngeq|ge|le|ne|gt|lt)(?![A-Za-z])/g, (_, cmd) => ` ${COMPARADORES_LATEX[cmd]} `)
    .replace(/&(gt|lt|ge|le|ne);/gi, (_, ent) => ` ${ENTIDADES[ent.toLowerCase()]} `)
    .replace(/[≠≮≯≰≱]/g, (c) => ` ${NEGADOS[c]} `)
    .replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/gi, "$1/$2")
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (c) => SUBSCRITOS[c])
    .replace(/[πγΓωΩθΘσΣ]/g, (c) => GREGAS[c])
    .replace(/\\([A-Za-z]+)/g, " $1 ")
    .normalize("NFKD").replace(/\p{M}/gu, "")
    .replace(/[-]/g, (m) => DESNEGADOS[m])
    .replace(/<=+>|<-+>|=+>|-+>|\|->|<==+|<--+/g, " ")
    .replace(/>=/g, " ≥ ").replace(/<=/g, " ≤ ").replace(/!=|=\/=/g, " ≠ ").replace(/==+/g, " = ")
    .replace(/[⩾]/g, " ≥ ").replace(/[⩽]/g, " ≤ ")
    .replace(/[<>=≤≥≠≮≯≰≱]/g, " $& ")
    .replace(/(\d),(\d)/g, "$1.$2")
    .replace(/([\p{L}])(\d)/gu, "$1 $2").replace(/(\d)([\p{L}])/gu, "$1 $2")
    .toLowerCase().replace(/[^\p{L}\p{N}<>=≤≥≠≮≯≰≱]+/gu, " ").trim().replace(/\s+/g, " ");
}

// OP-896 (RC-T-230 achado 1): casamento ASSIMETRICO. Consulta SEM comparador e normalizada e
// casada exatamente como antes de OP-880 (comparadores e comandos LaTeX de comparacao viram
// espaco ou palavra), para nao perder hit verdadeiro em que um comparador separa os tokens do
// termo (`sigma 1/2` tem de achar `σ = 1/2` e `σ > 1/2`; `geq` tem de achar `\geq`). So a
// consulta COM comparador exige o comparador na linha. Garantia: para termo sem comparador, os
// hits sao identicos aos da versao anterior.
function normalizarSemComparador(valor) {
  return String(valor || "")
    .replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/gi, "$1/$2")
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (c) => SUBSCRITOS[c])
    .replace(/[πγΓωΩθΘσΣ]/g, (c) => GREGAS[c])
    .replace(/\\([A-Za-z]+)/g, " $1 ")
    .normalize("NFKD").replace(/\p{M}/gu, "")
    .replace(/(\d),(\d)/g, "$1.$2")
    .replace(/([\p{L}])(\d)/gu, "$1 $2").replace(/(\d)([\p{L}])/gu, "$1 $2")
    .toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/\s+/g, " ");
}

const TOKEN_COMPARADOR = /(^| )[<>=≤≥≠≮≯≰≱]( |$)/u;

function temComparador(efetiva) { return TOKEN_COMPARADOR.test(efetiva); }

// Decide o modo pela forma com comparadores: se ela nao tem token comparador, a consulta
// inteira (efetiva publicada e linha) usa a normalizacao anterior.
function consultaDe(original) {
  const com = normalizar(original);
  return temComparador(com)
    ? { efetiva: com, casamento: "com_comparador", normalizarLinha: normalizar }
    : { efetiva: normalizarSemComparador(original), casamento: "sem_comparador", normalizarLinha: normalizarSemComparador };
}

function casaLinha(consulta, linha, cache) {
  const chave = consulta.casamento;
  if (!cache.has(chave)) cache.set(chave, ` ${consulta.normalizarLinha(linha)} `);
  return cache.get(chave).includes(` ${consulta.efetiva} `);
}

function resolver(relativo, projectRoot = PROJECT_ROOT) {
  if (!relativo || path.isAbsolute(relativo) || relativo.includes("\0")) throw new Error(`caminho invalido: ${relativo}`);
  const base = path.resolve(projectRoot), alvo = path.resolve(base, relativo), prefixo = `${base}${path.sep}`;
  if (alvo !== base && !alvo.startsWith(prefixo)) throw new Error(`caminho escapa do projeto: ${relativo}`);
  return alvo;
}

function arquivosEm(relativos, projectRoot) {
  const saida = [];
  const visitar = (alvo) => {
    const st = fs.lstatSync(alvo);
    if (st.isSymbolicLink()) return;
    if (st.isFile()) { saida.push(alvo); return; }
    if (!st.isDirectory()) return;
    for (const nome of fs.readdirSync(alvo).sort()) visitar(path.join(alvo, nome));
  };
  for (const rel of relativos) visitar(resolver(rel, projectRoot));
  return [...new Set(saida)].sort();
}

function lerUtf8(arquivo) {
  try { return new TextDecoder("utf-8", { fatal: true }).decode(fs.readFileSync(arquivo)); }
  catch { return null; }
}

function codePoints(valor) {
  return Array.from(String(valor)).map((c) => `U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`);
}

function buscar({ termos, raizes, controles = [], maxHits = 200, projectRoot = PROJECT_ROOT }) {
  const internas = termos.map((original) => ({ original, ...consultaDe(original) }));
  const consultas = internas.map(({ original, efetiva, casamento }) => ({ original, efetiva, casamento, code_points: codePoints(original) }));
  if (!consultas.length || consultas.some((q) => !q.efetiva)) throw new Error("ao menos um termo nao vazio e obrigatorio");
  const hits = [], ignorados = [], arquivos = arquivosEm(raizes, projectRoot);
  for (const arquivo of arquivos) {
    const texto = lerUtf8(arquivo);
    if (texto === null) { ignorados.push(path.relative(projectRoot, arquivo).split(path.sep).join("/")); continue; }
    for (const [i, linha] of texto.split(/\r?\n/).entries()) {
      const cache = new Map();
      for (const consulta of internas) if (casaLinha(consulta, linha, cache)) hits.push({ termo: consulta.original, arquivo: path.relative(projectRoot, arquivo).split(path.sep).join("/"), linha: i + 1, trecho: linha.trim() });
    }
  }
  const controlesResultado = controles.map(({ termo, arquivo }) => {
    const alvo = resolver(arquivo, projectRoot), texto = lerUtf8(alvo), consulta = consultaDe(termo);
    const passou = texto !== null && texto.split(/\r?\n/).some((linha) => casaLinha(consulta, linha, new Map()));
    return { termo, arquivo, passou };
  });
  if (ignorados.length) { const e = new Error(`arquivos nao UTF-8 impedem negativo: ${ignorados.join(", ")}`); e.code = "ARQUIVOS_IGNORADOS"; throw e; }
  if (controlesResultado.some((c) => !c.passou)) { const e = new Error("controle positivo nao reapareceu"); e.code = "CONTROLE_FALHOU"; throw e; }
  if (hits.length > maxHits) { const e = new Error(`${hits.length} hits excedem o teto ${maxHits}`); e.code = "HITS_ACIMA_DO_TETO"; throw e; }
  return { consultas, raizes, arquivos_varridos: arquivos.length, controles: controlesResultado, hits, total_hits: hits.length, conclusao: hits.length ? "ocorrencias para as consultas declaradas" : "zero hits para as consultas declaradas; ausencia de precedente nao estabelecida" };
}

function flags(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    const k = argv[i].slice(2), v = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : "true";
    (out[k] ||= []).push(v);
  }
  return out;
}

function main(argv = process.argv.slice(2)) {
  const [comando, ...resto] = argv, o = flags(resto);
  if (comando !== "buscar") throw new Error("uso: portao-precedencia.js buscar --termo T [--termo T] --em CAMINHO [--em CAMINHO] [--controle TERMO::ARQUIVO] [--max-hits N]");
  const controles = (o.controle || []).map((item) => { const at = item.indexOf("::"); if (at < 1) throw new Error(`controle invalido: ${item}`); return { termo: item.slice(0, at), arquivo: item.slice(at + 2) }; });
  const resultado = buscar({ termos: o.termo || [], raizes: o.em || [], controles, maxHits: Number(o["max-hits"]?.[0] || 200) });
  process.stdout.write(`${JSON.stringify(resultado, null, 2)}\n`);
}

if (require.main === module) { try { main(); } catch (e) { process.stderr.write(`[PORTAO_PRECEDENCIA:${e.code || "ERRO"}] ${e.message}\n`); process.exitCode = 2; } }

module.exports = { buscar, codePoints, consultaDe, normalizar, normalizarSemComparador, temComparador };
