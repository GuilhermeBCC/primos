#!/usr/bin/env node
// research-meta
// id: research.ferramentas.sobrepor-nota
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
"use strict";

// Acrescenta um OVERLAY DATADO a documento que ja existe em fase `preparada` ou `validada`
// (T-238, OP-890). `FONTES-E-ESCRITA.md` §2 admite para o legado "apenas overlay/relacao", e
// `preparar-linhagem.js aplicar` recusa destino existente: ate aqui a unica rota era edicao a
// mao (T-227 e T-228 em `research/linhagens/psq/` e `research/evidencias/brain/C-020/`).
//
// Invariantes que esta ferramenta garante, e que a mao humana nao garante:
//   1. NENHUM byte fora da insercao muda. O resultado e `antes[0..p] + bloco + antes[p..]`, e a
//      ferramenta REFAZ a conta ao contrario (remove o bloco, restaura a data) e exige igualdade
//      byte a byte com o original antes de gravar. Falhou, nada e escrito.
//   2. No modo `cabecalho`, o corpo verbatim (da linha `---` que fecha o cabecalho de
//      preparacao ate o fim) tem o sha256 conferido antes e depois.
//   3. O `.log.md` ja existe e e legivel ANTES de qualquer escrita; a entrada nasce com
//      tipo_mudanca `extensao`, e se o log falhar o alvo e restaurado ao estado original.
//   4. Overlay e DATADO (a primeira linha do texto carrega AAAA-MM-DD) e nao e repetido: bloco
//      identico ja presente no alvo e recusado, nao duplicado.
//   5. Fail-closed por ALLOWLIST: so research/linhagens/**.md (fase preparada/validada, linha obrigatoria
//      em propriedade.md) e research/evidencias/brain/*/evidencia.md. Fase migrada/legado, fontes-legadas/
//      (sem distinguir caixa), alvo com CR e alvo que nao decodifica UTF-8 limpo sao recusados.
//
// Dois locais de insercao:
//   cabecalho       documento de linhagem (`> **Documento migrado — fase preparada.**`): o texto
//                   entra como citacao (`> `) depois da ultima linha do cabecalho, antes do `---`
//                   que separa o corpo verbatim. Formato do precedente de 2026-10-10 (T-228).
//   antes-de-secao  dossie de evidencia: o texto (que traz o proprio titulo `## ...`) entra
//                   imediatamente antes da linha de titulo exata `--secao` (unica no documento).
//
// Esta ferramenta NAO muda estado epistemico, rigor, tipo, nem a tabela de propriedade.
// Papel de quem a roda: revisor-integrador, depois da barra do §2.5 de AGENTS.md.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { dataLocal } = require("./metadata");
const { appendHistory } = require("./historico");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const PROPRIEDADE = path.join(PROJECT_ROOT, "research", "migracao", "propriedade.md");
const LOCAIS = new Set(["cabecalho", "antes-de-secao"]);
const MIN_MOTIVO = 20;

// ALLOWLIST explicita (RC-T-238 achado 1, OP-906). Fail-closed: o que nao casa aqui e recusado,
// mesmo que exista .md com .log.md irmao. Cada entrada diz se exige linha em propriedade.md.
//   linhagens   documento de linhagem preparado: a linha da tabela e OBRIGATORIA e a fase tem de
//               ser preparada ou validada.
//   dossie      research/evidencias/brain/<C-xxx>/evidencia.md (caso C-020): sem linha na tabela e
//               aceito; se houver linha, a fase tem de ser preparada ou validada.
const ALLOWLIST = [
  { nome: "linhagens", rx: /^research\/linhagens\/(?:[^/]+\/)+[^/]+\.md$/, exigeLinha: true },
  { nome: "dossie", rx: /^research\/evidencias\/brain\/[^/]+\/evidencia\.md$/, exigeLinha: false },
];
const FASES_OK = new Set(["preparada", "validada"]);

const sha256 = (texto) => crypto.createHash("sha256").update(texto, "utf8").digest("hex");
const relativo = (abs, root) => path.relative(root, abs).replace(/\\/g, "/");

function falhar(codigo, mensagem) {
  const erro = new Error(`[${codigo}] ${mensagem}`);
  erro.codigo = codigo;
  return erro;
}

// Fase do alvo segundo a tabela de propriedade, pela coluna de destino. Dossie de evidencia
// pode nao ter linha propria (o de C-020 nao tem): devolve `sem-linha`, e a decisao fica
// explicita no resultado em vez de ser assumida.
function faseDoAlvo(alvoRel, propriedadePath) {
  if (!fs.existsSync(propriedadePath)) return "sem-tabela";
  for (const linha of fs.readFileSync(propriedadePath, "utf8").split(/\r?\n/)) {
    if (!linha.startsWith("|")) continue;
    const c = linha.split("|").slice(1, -1).map((x) => x.trim());
    if (c.length === 7 && c[2] === alvoRel) return c[3];
  }
  return "sem-linha";
}

function limites(texto) {
  const linhas = texto.split("\n");
  const inicio = [];
  let off = 0;
  for (const l of linhas) { inicio.push(off); off += l.length + 1; }
  return { linhas, inicio };
}

// Posicao de insercao no modo `cabecalho`: logo depois da ultima linha nao vazia do bloco de
// citacao de preparacao, isto e, antes das linhas em branco que antecedem o `---` do corpo.
function posicaoCabecalho(texto) {
  const { linhas, inicio } = limites(texto);
  if (linhas[0] !== "---") throw falhar("SEM_FRONT_MATTER", "o alvo nao abre com front matter (`---` na linha 1)");
  const fimFm = linhas.indexOf("---", 1);
  if (fimFm === -1) throw falhar("SEM_FRONT_MATTER", "front matter nao fecha");
  let i = fimFm + 1;
  while (i < linhas.length && linhas[i].trim() === "") i += 1;
  if (!/^> \*\*Documento migrado/.test(linhas[i] || "")) {
    throw falhar("SEM_CABECALHO_DE_PREPARACAO", "depois do front matter nao ha o bloco `> **Documento migrado ...` de preparar-linhagem.js; use --local antes-de-secao");
  }
  let j = i;
  while (j < linhas.length && linhas[j] !== "---") j += 1;
  if (j >= linhas.length) throw falhar("SEM_FIM_DE_CABECALHO", "o bloco de preparacao nao fecha com linha `---`");
  let ultima = j - 1;
  while (ultima > i && linhas[ultima].trim() === "") ultima -= 1;
  if (!linhas[ultima].startsWith(">")) throw falhar("CABECALHO_INESPERADO", `ultima linha do cabecalho nao e citacao (l.${ultima + 1})`);
  // `fimCabecalhoLinha` = indice da linha `---` que abre o corpo verbatim.
  return { pos: inicio[ultima] + linhas[ultima].length + 1, fimCabecalhoLinha: j, corpoDesde: inicio[j] };
}

function blocoCabecalho(texto) {
  const corpo = texto.replace(/\n+$/, "").split("\n").map((l) => (l === "" ? ">" : `> ${l}`));
  return `>\n${corpo.join("\n")}\n`;
}

function posicaoSecao(texto, secao) {
  if (!secao) throw falhar("SEM_SECAO", "--secao e obrigatorio em --local antes-de-secao");
  const { linhas, inicio } = limites(texto);
  const achadas = linhas.map((l, i) => (l === secao ? i : -1)).filter((i) => i >= 0);
  if (achadas.length !== 1) throw falhar("ANCORA_NAO_UNICA", `a linha de titulo exata ${JSON.stringify(secao)} aparece ${achadas.length} vez(es); exijo exatamente 1`);
  return { pos: inicio[achadas[0]] };
}

function sobrepor(opts) {
  const root = opts.root || PROJECT_ROOT;
  const papel = opts.papel;
  const origem = opts.origem;
  const motivo = String(opts.motivo || "").trim();
  const data = opts.data || dataLocal();
  const local = opts.local;
  const propriedade = opts.propriedade || PROPRIEDADE;

  if (!papel || !origem) throw falhar("SEM_AUTORIA", "--papel e --origem sao obrigatorios: o registro diz quem sobrepos e por qual tarefa");
  if (motivo.length < MIN_MOTIVO) throw falhar("MOTIVO_CURTO", `--motivo precisa de ao menos ${MIN_MOTIVO} caracteres e dizer a CAUSA`);
  if (!LOCAIS.has(local)) throw falhar("LOCAL_INVALIDO", `--local deve ser um de: ${[...LOCAIS].join(", ")}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) throw falhar("DATA_INVALIDA", "--data deve ser AAAA-MM-DD");

  const alvoAbs = path.resolve(root, opts.alvo || "");
  const alvoRel = relativo(alvoAbs, root);
  if (!alvoRel.endsWith(".md") || alvoRel.endsWith(".log.md")) throw falhar("ALVO_INVALIDO", "o alvo deve ser um .md que nao seja .log.md");
  // Windows ignora caixa no sistema de arquivos: compara em minusculas (RC-T-238 achado 2).
  // T-328: as raizes de fonte moram sob `fontes/` (`fontes/fontes-legadas/`, `fontes/fontes-tNNN/`); nenhuma se edita, e o nome
  // antigo (`fontes-legadas/`, `fontes-tNNN/`) continua recusado.
  if (/^fontes(?:\/|-legadas\/|-t\d+\/)/.test(alvoRel.toLowerCase()) || alvoRel.startsWith("..") || path.isAbsolute(alvoRel)) throw falhar("FORA_DA_SUPERFICIE", `recusado: ${alvoRel} esta fora da superficie de overlay (fontes/ e fontes-legadas/ nao se editam)`);
  const regra = ALLOWLIST.find((r) => r.rx.test(alvoRel));
  if (!regra) throw falhar("FORA_DA_ALLOWLIST", `recusado: ${alvoRel} nao esta na allowlist (research/linhagens/**.md em fase preparada/validada; research/evidencias/brain/*/evidencia.md). Norma, schemas, tarefas e o resto nao recebem overlay por esta rota`);
  if (!fs.existsSync(alvoAbs)) throw falhar("ALVO_AUSENTE", `alvo inexistente: ${alvoRel}`);
  const logAbs = `${alvoAbs.slice(0, -3)}.log.md`;
  if (!fs.existsSync(logAbs)) throw falhar("LOG_AUSENTE", `historico ausente: ${relativo(logAbs, root)} — o overlay precisa da entrada, nada foi escrito`);

  const fase = faseDoAlvo(alvoRel, propriedade);
  if (fase === "migrada") throw falhar("FASE_MIGRADA", `${alvoRel} esta em fase migrada: overlay e rota de preparada/validada; em migrada o documento e editado pela via normal`);
  if (fase === "sem-tabela" || (fase === "sem-linha" && regra.exigeLinha)) throw falhar("FASE_NAO_DEMONSTRADA", `${alvoRel}: fase ${fase}; a regra ${regra.nome} exige linha em propriedade.md`);
  if (fase !== "sem-linha" && !FASES_OK.has(fase)) throw falhar("FASE_NAO_PERMITIDA", `${alvoRel} esta em fase ${fase}; so preparada ou validada`);

  // Decodificacao ESTRITA (RC-T-238 achado 4): byte invalido viraria U+FFFD na gravacao. BOM e
  // preservado (ignoreBOM), e a gravacao abaixo usa Buffer do mesmo texto.
  let original;
  try { original = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(fs.readFileSync(alvoAbs)); }
  catch { throw falhar("UTF8_INVALIDO", `${alvoRel} nao decodifica como UTF-8 limpo; gravar trocaria bytes por U+FFFD`); }
  if (original.includes("\r")) throw falhar("CRLF", "o alvo contem CR; a politica do repositorio e LF (.gitattributes) e a ferramenta nao reescreve fim de linha");

  const texto = String(opts.texto || "").replace(/\r\n/g, "\n").replace(/\n+$/, "");
  if (!texto.trim()) throw falhar("TEXTO_VAZIO", "texto do overlay vazio");
  const primeira = texto.split("\n").find((l) => l.trim()) || "";
  if (!/\d{4}-\d{2}-\d{2}/.test(primeira)) throw falhar("SEM_DATA", "overlay datado: a primeira linha do texto precisa carregar uma data AAAA-MM-DD");
  if (texto.split("\n").some((l) => l === "---")) throw falhar("TEXTO_COM_REGUA", "o texto contem uma linha `---`, que seria lida como fim de front matter ou de cabecalho");

  let pos;
  let bloco;
  let corpoDesde = null;
  if (local === "cabecalho") {
    const p = posicaoCabecalho(original);
    pos = p.pos;
    corpoDesde = p.corpoDesde;
    bloco = blocoCabecalho(texto);
  } else {
    pos = posicaoSecao(original, opts.secao).pos;
    bloco = `${texto}\n\n`;
  }
  if (original.includes(bloco)) throw falhar("JA_APLICADO", "bloco identico ja presente no alvo; nada foi escrito (idempotencia, nao duplicacao)");

  let novo = original.slice(0, pos) + bloco + original.slice(pos);

  // `atualizado_em` do front matter e o UNICO byte fora da insercao que pode mudar, e so a pedido.
  let dataAnterior = null;
  if (opts.atualizarData) {
    const m = novo.match(/^atualizado_em: (\d{4}-\d{2}-\d{2})$/m);
    const fm = novo.indexOf("\n---", 4);
    if (!m || m.index > fm) throw falhar("SEM_ATUALIZADO_EM", "--atualizar-data pedido, mas o front matter nao tem `atualizado_em: AAAA-MM-DD`");
    dataAnterior = m[1];
    novo = novo.slice(0, m.index) + `atualizado_em: ${data}` + novo.slice(m.index + m[0].length);
  }

  // Prova de ida-e-volta ANTES de gravar: desfaz a data, remove o bloco, compara com o original.
  let volta = novo;
  if (dataAnterior !== null) volta = volta.replace(/^atualizado_em: \d{4}-\d{2}-\d{2}$/m, `atualizado_em: ${dataAnterior}`);
  const bi = volta.indexOf(bloco, Math.max(0, pos - 1));
  volta = volta.slice(0, pos) + volta.slice(pos + bloco.length);
  if (bi < 0 || volta !== original) throw falhar("INVARIANTE", "a ida-e-volta nao devolve o original byte a byte; nada foi escrito");

  const corpoAntes = corpoDesde === null ? null : sha256(original.slice(corpoDesde));
  const corpoDepois = corpoDesde === null ? null : sha256(novo.slice(corpoDesde + bloco.length));
  if (corpoAntes !== corpoDepois) throw falhar("CORPO_ALTERADO", "sha256 do corpo verbatim mudou; nada foi escrito");

  const resultado = {
    alvo: alvoRel, local, fase, pos, bytesInseridos: Buffer.byteLength(bloco, "utf8"),
    sha256Antes: sha256(original), sha256Depois: sha256(novo), sha256CorpoVerbatim: corpoAntes, atualizouData: dataAnterior !== null,
    simulado: Boolean(opts.simular), entrada: null,
  };
  if (opts.simular) return resultado;

  fs.writeFileSync(alvoAbs, Buffer.from(novo, "utf8"));
  try {
    const { numero } = appendHistory(alvoAbs, { motivo, papel, origem, tipo: "extensao", data });
    resultado.entrada = numero;
  } catch (erro) {
    fs.writeFileSync(alvoAbs, Buffer.from(original, "utf8"));
    throw falhar("LOG_FALHOU", `entrada de historico falhou (${erro.message}); alvo restaurado ao original`);
  }
  return resultado;
}

function parseArgs(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    const k = argv[i].slice(2);
    o[k] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  return o;
}

function main(argv = process.argv.slice(2)) {
  const o = parseArgs(argv);
  if (!o.alvo || !o["texto-arquivo"] || !o.local) {
    console.log("uso: sobrepor-nota.js --alvo <doc.md> --local cabecalho|antes-de-secao [--secao '## Titulo']");
    console.log("       --texto-arquivo <nota.txt> --motivo <causa> --papel <revisor-integrador> --origem <tarefa>");
    console.log("       [--data AAAA-MM-DD] [--atualizar-data] [--simular]");
    return 1;
  }
  const r = sobrepor({
    alvo: o.alvo, local: o.local, secao: o.secao, texto: fs.readFileSync(path.resolve(o["texto-arquivo"]), "utf8"),
    motivo: o.motivo, papel: o.papel, origem: o.origem, data: o.data, atualizarData: o["atualizar-data"] === "true", simular: o.simular === "true",
  });
  console.log(JSON.stringify(r, null, 2));
  return 0;
}

if (require.main === module) {
  try { process.exitCode = main(); } catch (erro) { console.error(`[SOBREPOR] ${erro.message}`); process.exitCode = 1; }
}

module.exports = { sobrepor, posicaoCabecalho, posicaoSecao, blocoCabecalho, faseDoAlvo, main };
