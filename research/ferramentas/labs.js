#!/usr/bin/env node
// research-meta
// id: research.ferramentas.labs
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-08-26
"use strict";

// Lab como entidade de primeira classe: uma pesquisa EM ABERTO, com dados a conferir.
//
// Ate aqui o fluxo tinha uma fila global e nenhuma nocao de lab, entao "acabaram as tarefas
// DESTE lab" nao era uma pergunta que o sistema soubesse fazer — so sabia responder
// "acabaram as tarefas". Sem essa pergunta nao ha diretor, porque diretor e por lab.
//
// A anatomia vem do legado, nao foi inventada. `LOG_PESQUISA.md` de cada lab ja carregava:
// objeto (UMA quantidade), o que o lab NAO e, heranca, o que NAO fazer, linhas abandonadas.
// Os dois ultimos sao o que impede um agente de repetir tecnica ja marcada como falha — e
// perder isso na migracao custaria mais que perder os dados, porque dado se recomputa e
// tentativa fracassada se repete.

const fs = require("node:fs");
const path = require("node:path");
const { appendHistory, createHistory, historyPathFor } = require("./historico.js");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { ESTADOS_VIVOS, listTasks } = require("./tarefas");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const LABS = path.join(PROJECT_ROOT, "research", "labs");
const RAIZ_TAREFAS = path.join("research", "tarefas");

const ESTADOS = new Set(["aberta", "em_curso", "suspensa", "encerrada"]);
// Encerrar exige dizer COMO. "Resolvida" e "abandonada" contam a mesma coisa no indice e
// significam coisas opostas para quem for reabrir.
const DESFECHOS = new Set(["resolvida", "refutada", "abandonada", "superada", "absorvida"]);

const slug = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

function criar(options) {
  const nome = String(options.nome || "").trim();
  if (!nome) throw new Error("--nome obrigatorio");
  const objeto = String(options.objeto || "").trim();
  if (objeto.length < 20) throw new Error("--objeto obrigatorio, e ele e UMA quantidade ou pergunta, nao um tema");
  const encerramento = String(options.encerramento || "").trim();
  if (encerramento.length < 20) {
    throw new Error("--encerramento obrigatorio: sem criterio de encerramento o lab nunca fecha, e lab que nunca fecha vira deposito");
  }
  const id = `LAB-${slug(nome).toUpperCase()}`;
  const dir = path.join(LABS, slug(nome));
  const arquivo = path.join(dir, "lab.md");
  if (fs.existsSync(arquivo)) throw new Error(`lab ja existe: ${path.relative(PROJECT_ROOT, arquivo)}`);
  fs.mkdirSync(dir, { recursive: true });
  const data = options.data && options.data !== "true" ? options.data : dataLocal();

  const corpo = [
    "---",
    `id: ${id}`,
    "tipo_documento: investigacao.lab",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `estado_lab: ${options.estado && ESTADOS.has(options.estado) ? options.estado : "aberta"}`,
    options.origem_legada ? `origem_legada: ${options.origem_legada}` : null,
    options.origem ? `origem: ${options.origem}` : "origem: criado pelo curador a partir da fila de oportunidades",
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    `# ${id} — ${nome}`,
    "",
    "## Objeto",
    "",
    objeto,
    "",
    "## O que este lab NÃO é",
    "",
    options.nao_e || "<!-- escopo negativo: os objetos vizinhos que pertencem a OUTROS labs, nomeados. Sem isto o lab absorve tudo que encosta nele. -->",
    "",
    "## Herança",
    "",
    options.heranca || "<!-- de onde vem: lab anterior, oportunidade, claim, retratação. -->",
    "",
    "## Critério de encerramento",
    "",
    encerramento,
    "",
    "## Técnicas descartadas",
    "",
    "<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.",
    "     Existe para impedir que um agente repita tentativa já marcada como falha —",
    "     dado se recomputa, tentativa fracassada se repete. -->",
    "",
    "## Dados a conferir",
    "",
    options.dados || "<!-- artefatos que este lab produziu e que ainda não foram verificados. -->",
    "",
  ].filter((l) => l !== null).join("\n");

  fs.writeFileSync(arquivo, corpo, "utf8");
  try {
    createHistory(arquivo, {
      motivo: `lab ${id} criado com objeto e criterio de encerramento declarados`,
      papel: options.ator && options.ator !== "true" ? options.ator : "diretor",
      origem: options.origem && options.origem !== "true" ? options.origem : "labs.js criar",
      data,
      root: PROJECT_ROOT,
    });
  } catch (error) {
    fs.rmSync(arquivo, { force: true });
    throw error;
  }
  return { id, arquivo: path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/") };
}

function ler() {
  const saida = [];
  if (!fs.existsSync(LABS)) return saida;
  for (const arquivo of listMarkdownFiles(LABS)) {
    if (!arquivo.endsWith(`${path.sep}lab.md`)) continue;
    let parsed;
    try { parsed = parseMarkdownFile(arquivo); } catch { continue; }
    const meta = parsed.metadata || {};
    if (meta.tipo_documento !== "investigacao.lab") continue;
    saida.push({
      id: String(meta.id),
      estado_lab: String(meta.estado_lab),
      desfecho: meta.desfecho ? String(meta.desfecho) : null,
      origem_legada: meta.origem_legada ? String(meta.origem_legada) : null,
      slug: path.basename(path.dirname(arquivo)),
      arquivo: path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/"),
    });
  }
  return saida.sort((a, b) => a.id.localeCompare(b.id));
}

// A pergunta que o fluxo nao sabia fazer. Lab aberto sem tarefa viva e o gatilho do diretor:
// nao ha o que executar ali, e alguem precisa decidir o que vem em seguida.
function semTarefaViva(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const tarefas = listTasks(root).filter((t) => ESTADOS_VIVOS.has(t.status));
  const porLab = new Map();
  for (const t of tarefas) {
    const lab = t.lab || null;
    if (!lab) continue;
    porLab.set(lab, (porLab.get(lab) || 0) + 1);
  }
  return ler()
    .filter((l) => l.estado_lab === "aberta" || l.estado_lab === "em_curso")
    .map((l) => ({ ...l, tarefas_vivas: porLab.get(l.id) || 0 }))
    .filter((l) => l.tarefas_vivas === 0);
}

// Fatiar por LINHA, nao por regex. Ate 2026-08-26 as duas ancoras de secao desta funcao
// fechavam com `(?=^## |\Z)`, e `\Z` NAO EXISTE em JavaScript: e o caractere literal `Z`
// (o habito vem de Python, Ruby e PCRE, onde ele e ancora de fim-de-texto). Com ele o
// lookahead so fecha quando vem OUTRA secao `## `, entao a ULTIMA secao do arquivo nunca
// casa. Medido nos 18 `lab.md` do repositorio: `## Dados a conferir` e a ultima em TODOS, e
// falhava em todos — `atualizar --dados` morria em "secao 'Dados a conferir' ausente".
// `--descartar` casava so porque `## Técnicas descartadas` nao e a ultima; e como aquele
// caminho usa `replace`, o dia em que ela virasse a ultima o registro do diretor seria
// descartado EM SILENCIO.
//
// Trocar `\Z` por `$(?![\s\S])` conserta o casamento e abre outra armadilha: com a flag `m`
// o grupo do corpo casa VAZIO, e a substituicao empilha o corpo novo dentro do cabecalho
// antigo em vez de trocar (tres chamadas, tres copias). Achar o cabecalho e andar ate o
// proximo `## ` nao tem sutileza nenhuma. `execucoes.js` chegou nesta mesma saida pelo mesmo
// caminho (`fatiarSecao`/`comSecao`); a copia e deliberada, porque `execucoes.js` ja requer
// ESTE arquivo e a volta fecharia um ciclo de require.
function fatiarSecao(linhas, titulo) {
  const inicio = linhas.findIndex((l) => l.trim() === `## ${titulo}`);
  if (inicio === -1) return null;
  let fim = inicio + 1;
  while (fim < linhas.length && !linhas[fim].startsWith("## ")) fim += 1;
  return { inicio, fim, corpo: linhas.slice(inicio + 1, fim) };
}

// Troca o corpo da secao e devolve o texto inteiro. Idempotente por construcao: o cabecalho
// fica onde estava, o corpo novo entra com uma linha em branco de cada lado, e todo o resto
// do arquivo passa byte a byte — inclusive quando a secao e a ultima do arquivo.
function comCorpoDeSecao(texto, titulo, corpo, slugLab) {
  const linhas = texto.split("\n");
  const fatia = fatiarSecao(linhas, titulo);
  if (!fatia) throw new Error(`secao '${titulo}' ausente em ${slugLab}`);
  return [...linhas.slice(0, fatia.inicio + 1), "", ...corpo, "", ...linhas.slice(fatia.fim)].join("\n");
}

// O diretor precisa poder ESCREVER o objeto e o criterio que o papel dele manda formular.
// Sem isto ele acordava, lia que a primeira entrega era formular o objeto, e nao tinha onde.
function atualizar(slugLab, campos) {
  const arquivo = path.join(LABS, slugLab, "lab.md");
  if (!fs.existsSync(arquivo)) throw new Error(`lab nao encontrado: ${slugLab}`);
  const textoAnterior = fs.readFileSync(arquivo, "utf8");
  if (!fs.existsSync(historyPathFor(arquivo))) {
    throw new Error(`historico ausente: ${path.relative(PROJECT_ROOT, historyPathFor(arquivo))} — use 'criar'`);
  }
  let texto = textoAnterior;
  const secoes = { objeto: "Objeto", encerramento: "Critério de encerramento", dados: "Dados a conferir", nao_e: "O que este lab NÃO é", heranca: "Herança" };
  for (const [chave, titulo] of Object.entries(secoes)) {
    if (!campos[chave]) continue;
    texto = comCorpoDeSecao(texto, titulo, String(campos[chave]).split("\n"), slugLab);
  }
  // Tecnica descartada e append-only: e o registro que impede o proximo diretor de repetir
  // tentativa ja marcada como falha, e sobrescreve-lo apagaria exatamente isso. Secao ausente
  // agora REPROVA em vez de virar no-op: perder a licao em silencio e o modo de falha que
  // este caminho existe para impedir.
  if (campos.descartar) {
    const titulo = "Técnicas descartadas";
    const fatia = fatiarSecao(texto.split("\n"), titulo);
    if (!fatia) throw new Error(`secao '${titulo}' ausente em ${slugLab}`);
    const anterior = fatia.corpo.slice();
    while (anterior.length && anterior[0].trim() === "") anterior.shift();
    while (anterior.length && anterior[anterior.length - 1].trim() === "") anterior.pop();
    texto = comCorpoDeSecao(texto, titulo, [...anterior, "", `- ${campos.descartar}`], slugLab);
  }
  if (campos.estado) {
    if (!ESTADOS.has(campos.estado)) throw new Error(`estado_lab invalido '${campos.estado}'`);
    texto = texto.replace(/^estado_lab: .*$/m, `estado_lab: ${campos.estado}`);
  }
  if (campos.desfecho) {
    if (!DESFECHOS.has(campos.desfecho)) throw new Error(`desfecho invalido '${campos.desfecho}'`);
    texto = /^desfecho: /m.test(texto)
      ? texto.replace(/^desfecho: .*$/m, `desfecho: ${campos.desfecho}`)
      : texto.replace(/^estado_lab: (.*)$/m, `estado_lab: $1\ndesfecho: ${campos.desfecho}`);
  }
  texto = texto.replace(/^atualizado_em: .*$/m, `atualizado_em: ${campos.data || dataLocal()}`);

  // Chamada que nao muda um byte nao e um evento. Sem esta guarda, repetir a mesma
  // atualizacao empilhava uma entrada de historico por chamada, descrevendo uma mudanca que
  // nao houve — e historico que registra nao-mudanca deixa de servir para achar a mudanca.
  // Mesma guarda de `execucoes.js indexarLab`, pela mesma razao.
  if (texto === textoAnterior) return path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/");

  fs.writeFileSync(arquivo, texto, "utf8");

  // `lab.md` tem historico proprio, e `validar.js` compara o digest do arquivo com a ultima
  // entrada dele. Esta funcao reescrevia secoes e nunca registrava, entao TODA formulacao de
  // objeto pelo diretor deixava o aviso *"mudou fora do protocolo"* para tras — 14 labs de
  // uma vez, na rodada de 14/ago. Quem escreve registra; foi o mesmo conserto que
  // `preparar-linhagem.js aplicar` recebeu no mesmo dia, pela mesma causa.
  try {
    appendHistory(arquivo, {
      motivo: `campos atualizados: ${Object.keys(campos).filter((k) => campos[k] && !["ator", "data", "origem_historico"].includes(k)).join(", ")}`,
      tipo: "correcao",
      papel: campos.ator || "diretor",
      origem: campos.origem_historico || "labs.js atualizar",
      data: campos.data || dataLocal(),
    });
  } catch (error) {
    fs.writeFileSync(arquivo, textoAnterior, "utf8");
    throw error;
  }

  return path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/");
}

function encerrar(slugLab, campos) {
  const arquivo = path.join(LABS, slugLab, "lab.md");
  if (!fs.existsSync(arquivo)) throw new Error(`lab nao encontrado: ${slugLab}`);
  const atual = parseMarkdownFile(arquivo).metadata || {};
  if (atual.estado_lab === "encerrada") {
    throw new Error(`lab '${slugLab}' ja esta encerrado como '${atual.desfecho || "sem desfecho"}'`);
  }
  if (!campos.desfecho) {
    throw new Error("--desfecho obrigatorio: 'resolvida' e 'abandonada' contam a mesma coisa no indice e significam coisas opostas para quem for reabrir");
  }
  return atualizar(slugLab, { ...campos, estado: "encerrada", origem_historico: "labs.js encerrar" });
}

function main(argv) {
  const [comando, ...resto] = argv;
  const o = {};
  for (let i = 0; i < resto.length; i += 1) {
    if (!resto[i].startsWith("--")) continue;
    o[resto[i].slice(2)] = resto[i + 1] && !resto[i + 1].startsWith("--") ? resto[(i += 1)] : "true";
  }
  if (comando === "criar") { const r = criar(o); console.log(`${r.id} -> ${r.arquivo}`); return 0; }
  if (comando === "listar") {
    const labs = ler();
    for (const l of labs) console.log(`${l.id.padEnd(42)} ${l.estado_lab.padEnd(10)} ${l.origem_legada || ""}`);
    console.log(`${labs.length} lab(s)`);
    return 0;
  }
  if (comando === "atualizar") { console.log(`atualizado: ${atualizar(o.lab, o)}`); return 0; }
  if (comando === "encerrar") {
    console.log(`encerrado: ${encerrar(o.lab, o)}`);
    return 0;
  }
  if (comando === "sem-tarefa") {
    const labs = semTarefaViva({ root: o.root });
    for (const l of labs) console.log(`${l.id.padEnd(42)} ${l.estado_lab} — sem tarefa viva, precisa de diretor`);
    console.log(`${labs.length} lab(s) sem tarefa viva`);
    return 0;
  }
  console.log("uso: labs.js <criar|listar|atualizar|encerrar|sem-tarefa> [--lab slug] [--objeto O] [--encerramento E] [--descartar T] [--desfecho D]");
  return 1;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (e) { console.error(`[LABS] ${e.message}`); process.exitCode = 1; }
}

module.exports = { DESFECHOS, ESTADOS, atualizar, criar, encerrar, ler, semTarefaViva };
