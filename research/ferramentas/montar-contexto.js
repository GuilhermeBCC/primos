#!/usr/bin/env node
// research-meta
// id: research.ferramentas.montar-contexto
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-12-10
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { TextDecoder } = require("node:util");
const { dataLocal, parseMarkdownFile } = require("./metadata.js");
const { resolverPapel } = require("./papeis.js");
const { ownershipByEntity, parseOwnershipFile, validateOwnership } = require("./propriedade.js");
const { resolveWithin, taskContractDigest } = require("./tarefas.js");
// T-328: as raizes de fonte moram sob `fontes/`; o padrao, os nomes legados e a compatibilidade com o nome antigo
// (`fontes-legadas/...`) sao de lib/legado.js, para esta ferramenta e a `validar.js` nao divergirem.
const { NOMES_LEGADOS, RAIZ_COPIA_CONGELADA, candidatosLegados, partesLegadas: partesLegadasDeCaminho, resolverCompat } = require("../../lib/legado.js");

const DEFAULT_MAX_BYTES = 1_000_000;
const CORE_ENTITIES = ["SRC-BRAIN-REGISTRY", "SRC-BRAIN-STATE", "SRC-BRAIN-RETRACTIONS"];
const NORMATIVE_PATHS = [
  "research/MANIFESTO.md",
  "research/governanca/FLUXO.md",
  "research/taxonomia/documentos.md",
  "research/taxonomia/enunciados.md",
  "research/taxonomia/estados.md",
  "research/taxonomia/relacoes.md",
  "research/taxonomia/aliases-legado.md",
  "research/schemas/documento.schema.md",
  "research/schemas/evidencia.schema.md",
  "research/schemas/estudo.schema.md",
  "research/schemas/tarefa.schema.md",
  "research/schemas/evento.schema.md",
];
const decoders = {
  "utf-8": new TextDecoder("utf-8", { fatal: true }),
  "utf-16le": new TextDecoder("utf-16le", { fatal: true }),
  "utf-16be": new TextDecoder("utf-16be", { fatal: true }),
};
function bundleError(code, message) { const error = new Error(message); error.code = code; return error; }
function sha256(value) { return crypto.createHash("sha256").update(value).digest("hex"); }
// OP-153: congelar o fonte de um produtor nao estabelece QUE VERSAO produziu os numeros de um
// documento base — so que o fonte hoje diz X. Gravar (ultimo commit, data) por arquivo permite
// a quem le o bundle comparar contra a data do documento base e notar a lacuna, sem que o
// montador precise adivinhar qual entidade e "documento base" (isso continua julgamento
// humano). `execFileSync` (nao `execSync`) para nao passar por cmd.exe no Windows (OP-403: a
// mesma classe de bug — string de shell interpretada — corrompeu acento circunflexo ali).
// Best-effort e nunca lanca: arquivo fora do git (ex.: bundle temporario, worktree parcial) ou
// git ausente do PATH resulta em provenance vazia, nao em bundle quebrado.
function gitProvenance(projectRoot, actualPath) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%h\t%ad", "--date=short", "--", actualPath], { cwd: projectRoot, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    if (!out) return { commit: "", data: "" };
    const [commit, data] = out.split("\t");
    return { commit: commit || "", data: data || "" };
  } catch { return { commit: "", data: "" }; }
}
function stripTicks(value) { return String(value || "").replace(/`/g, "").trim().replace(/\\/g, "/"); }
function validRelative(value, label) {
  const relative = stripTicks(value);
  if (!relative || path.isAbsolute(relative) || relative.includes("\0") || relative.split("/").some((part) => !part || part === "..") || /[*?\[\]]/.test(relative)) throw bundleError("INVALID_PATH", `${label} invalido: ${value}`);
  return relative;
}
function validOutboxPolicy(value, label) {
  const policy = stripTicks(value);
  if (!policy.includes("*")) return validRelative(policy, label);
  // Padrao e uma capacidade maior que caminho concreto. Aceitamos somente um basename
  // tipado (`diretorio/*.ext`): nao ha `**`, wildcard de diretorio, extensao livre nem
  // subarvore implicita. O caminho efetivo ainda passa por `validRelative` antes do match.
  if (path.isAbsolute(policy) || policy.includes("\0") || /[?\[\]]/.test(policy)
    || policy.split("/").some((part) => !part || part === "..")
    || !/^(?:[a-z0-9][a-z0-9_-]*\/)+\*\.[a-z0-9][a-z0-9_-]*$/i.test(policy)) {
    throw bundleError("INVALID_PATH", `${label} invalido: ${value}`);
  }
  return policy;
}
function splitRow(line) {
  const cells = []; let current = "";
  for (let index = 1; index < line.length - 1; index += 1) {
    if (line[index] === "|" && line[index - 1] !== "\\") { cells.push(current.trim().replace(/\\\|/g, "|")); current = ""; }
    else current += line[index];
  }
  cells.push(current.trim().replace(/\\\|/g, "|")); return cells;
}
function normalize(value) { return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+/g, "_"); }
function table(body, heading) {
  const section = body.split(/^## /m).find((part) => normalize(part.split(/\r?\n/, 1)[0]) === normalize(heading));
  if (!section) return [];
  const lines = section.split(/\r?\n/).filter((line) => line.trim().startsWith("|") && line.trim().endsWith("|"));
  if (lines.length < 2) return [];
  const headers = splitRow(lines[0].trim()).map(normalize); const records = [];
  for (const line of lines.slice(1)) {
    const cells = splitRow(line.trim()); if (cells.every((cell) => /^:?-{3,}:?$/.test(cell))) continue;
    if (cells.length === headers.length) records.push(Object.fromEntries(headers.map((key, index) => [key, cells[index]])));
  }
  return records;
}
// A flag `m` estava aqui e truncava a secao na PRIMEIRA quebra de linha: sob `m` o `$` casa fim
// de LINHA, nao fim de texto, entao a quantificacao preguicosa `[\s\S]*?` parava ali. O
// `instrucoes.md` que o bundle entrega ao executor saia cortado.
//
// Medido em T-033: 1760 bytes entregues contra 5336 corretos — o executor recebeu 33% do
// briefing e ninguem percebeu, porque tarefa criada pelo planejador tem instrucao de UMA linha
// (`planejar.criar` faz `.join(" ")`) e nela o truncamento e invisivel. So aparece quando o
// manifesto estendido e escrito a mao, que foi o que a rodada 4 fez.
//
// Sem `m`, `$` volta a significar fim de texto; o `^` inicial vira `(?:^|\n)` para continuar
// ancorando no comeco de linha.
function section(body, heading) {
  const match = body.match(new RegExp(`(?:^|\\n)## ${heading}\\r?\\n\\r?\\n([\\s\\S]*?)(?:\\r?\\n## |$)`, "i"));
  return match?.[1].trim() || "";
}
function textFile(file, label) {
  const stat = fs.lstatSync(file); if (!stat.isFile() || stat.isSymbolicLink()) throw bundleError("INVALID_PATH", `${label} deve ser arquivo regular.`);
  const rawContent = fs.readFileSync(file);
  const encoding = rawContent[0] === 0xff && rawContent[1] === 0xfe
    ? "utf-16le"
    : rawContent[0] === 0xfe && rawContent[1] === 0xff ? "utf-16be" : "utf-8";
  let text;
  try { text = decoders[encoding].decode(rawContent); } catch { throw bundleError("INVALID_TEXT", `${label} nao e UTF-8 nem UTF-16 com BOM.`); }
  let content = encoding === "utf-8" ? rawContent : Buffer.from(text, "utf8");
  // OP-437: saida textual de programa nasce em CRLF no Windows, mas `.gitattributes`
  // entrega LF no checkout. Canonicalizar somente a classe medida evita pino transitorio
  // sem mudar a semantica de normas, fontes cientificas, binarios ou caminhos `-text`.
  const named = stripTicks(label);
  if (/^research\/tarefas\/T-\d+\/outbox\/.+\.(?:txt|csv|tsv|json)$/i.test(named)) {
    text = text.replace(/\r\n/g, "\n");
    content = Buffer.from(text, "utf8");
  }
  const rawSha256 = sha256(rawContent), frozenSha256 = sha256(content);
  // Para fonte legada transcodificada, o manifesto e o ledger continuam ancorados nos bytes
  // originais. Para saida textual de outbox normalizada por OP-437, a identidade versionada e
  // a forma LF congelada. A prova publica ambos e nao deixa o leitor escolher silenciosamente.
  const normalizedOutbox = /^research\/tarefas\/T-\d+\/outbox\/.+\.(?:txt|csv|tsv|json)$/i.test(named);
  return {
    content, text, bytes: content.length, sha256: normalizedOutbox ? frozenSha256 : rawSha256,
    rawBytes: rawContent.length, rawSha256, frozenSha256, encoding,
  };
}
function mdFront(fields, title, body = "") {
  return ["---", ...Object.entries(fields).map(([key, value]) => `${key}: ${value === null ? "null" : value}`), "---", "", `# ${title}`, "", body.trim(), ""].join("\n");
}
function write(file, content) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, content, { encoding: Buffer.isBuffer(content) ? undefined : "utf8", mode: 0o600 }); }

function parseAssemblyManifest(file) {
  const parsed = parseMarkdownFile(file), meta = parsed.metadata;
  if (!meta || meta.tipo_documento !== "operacao.manifesto_contexto" || !meta.tarefa_id || !meta.papel || !meta.tarefa_sha256) throw bundleError("INVALID_MANIFEST", "Manifesto de montagem sem campos obrigatorios.");
  const files = table(parsed.body, "Arquivos");
  const exclusions = table(parsed.body, "Exclusoes");
  // OP-175: um caminho na tabela de Arquivos ENTRA no bundle (resolveSources itera spec.files
  // sem consultar Exclusoes); a mesma linha tambem aparecer em Exclusoes com motivo "mantido
  // fora" afirma o oposto do que a montagem faz. Medido 4 vezes no acervo (T-049, T-063, T-086,
  // T-091): em TODAS, o arquivo dito "excluido" estava, de fato, em `bundle/arquivos/`. As duas
  // tabelas do mesmo `operacao.manifesto_contexto` tem de ser disjuntas por caminho — falha
  // fechada aqui, na leitura do manifesto, antes de qualquer resolucao de fonte.
  const arquivosPorCaminho = new Set(files.map((item) => stripTicks(item.caminho)));
  const contradicoes = exclusions.map((item) => stripTicks(item.caminho)).filter((caminho) => arquivosPorCaminho.has(caminho));
  if (contradicoes.length) throw bundleError("INVALID_MANIFEST", `Manifesto contradiz a si mesmo: ${contradicoes.join(", ")} aparece em Arquivos (entra no bundle) e em Exclusoes (declarado fora) ao mesmo tempo.`);
  const unresolved = table(parsed.body, "Referencias nao resolvidas");
  const crossReferences = table(parsed.body, "Registro que ja mediu estas entidades");
  // OP-901 (T-243): cada secao canonica aparece UMA vez. O manifesto de T-234 saiu de um script
  // externo que fez `String.replace(trecho, texto)` com o texto contendo `$` + crase: no JS, o
  // padrao `$` + crase na string de substituicao insere TUDO que precede o trecho — aqui, o inicio
  // do proprio arquivo, com um segundo `## Instrucoes`. `section()` para no proximo `## `, entao
  // `bundle/instrucoes.md` saiu cortado em "Conditional on $C_k = O(k" sem nenhum erro. `$'` e
  // `$&` produzem a mesma familia (secoes duplicadas). O gerador desta ferramenta nao interpreta
  // `$` (nenhum `replace` com texto dinamico), entao a unica defesa possivel aqui e recusar o
  // manifesto cuja assinatura e secao canonica repetida. Medido em T-243 sobre os manifestos
  // `research/tarefas/*/manifesto-montagem.md`: so o de T-234 repete secao.
  for (const titulo of ["Instrucoes", "Arquivos", "Exclusoes", "Referencias nao resolvidas"]) {
    const ocorrencias = [...parsed.body.matchAll(/^## (.*?)[ \t]*$/gm)].filter((m) => normalize(m[1]) === normalize(titulo)).length;
    if (ocorrencias > 1) throw bundleError("INVALID_MANIFEST", `Manifesto repete a secao '## ${titulo}' (${ocorrencias} vezes): texto colado com padrao especial de String.replace ($ seguido de crase, apostrofo ou &) ou copia duplicada; section() pararia na segunda e as instrucoes sairiam cortadas. Corrija o manifesto; nada foi montado.`);
  }
  const instructions = section(parsed.body, "Instrucoes");
  if (!instructions) throw bundleError("INVALID_MANIFEST", "Secao Instrucoes vazia.");
  const outbox = Array.isArray(meta.outbox) ? meta.outbox.map((item, index) => validRelative(item, `outbox[${index}]`)) : [];
  if (!outbox.length) throw bundleError("INVALID_OUTBOX", "Outbox deve declarar ao menos uma entrega.");
  // Ausente em manifesto antigo, e ausencia vira lista vazia: bundle montado antes desta
  // chave continua legivel, com a allowlist toda obrigatoria como era.
  const outboxOpcional = Array.isArray(meta.outbox_opcional)
    ? meta.outbox_opcional.map((item, index) => validOutboxPolicy(item, `outbox_opcional[${index}]`))
    : [];
  return { parsed, meta, files, exclusions, unresolved, crossReferences, instructions, outbox, outboxOpcional };
}

function authoritativePath(record) {
  return record.origem_atual === "research" ? stripTicks(record.destino) : stripTicks(record.origem_legada);
}

function researchFrameworkSource(projectRoot, entity, requested) {
  if (!requested.startsWith("research/")) return null;
  // Outbox nunca usa a porta documental, mesmo quando o `.md` possui id. A vigencia dela
  // depende do estado da tarefa produtora e e decidida pela porta unica logo abaixo.
  if (/^research\/tarefas\/T-\d{3}\/outbox\//.test(requested)) return null;
  const file = resolveWithin(projectRoot, requested, "fonte normativa");
  if (!fs.existsSync(file)) return null;
  const metadata = parseMarkdownFile(file).metadata;
  if (!metadata?.id || String(metadata.id) !== String(entity)) return null;
  return { origin: "research", file };
}

// Artefato de uma outbox concluida tem identidade pelo caminho e imutabilidade pelo estado
// terminal da tarefa que o produziu. Exigir front matter em `.py`/`.csv` apagava justamente
// a parte regeneravel de uma entrega; aceitar tarefa viva congelaria material ainda mutavel.
function artefatoOutboxConcluida(projectRoot, requested) {
  const match = requested.match(/^research\/tarefas\/(T-\d{3})\/outbox\/(.+)$/);
  if (!match) return null;
  const file = resolveWithin(projectRoot, requested, "artefato de outbox");
  const taskPath = resolveWithin(projectRoot, `research/tarefas/${match[1]}/tarefa.md`, "tarefa produtora");
  if (!fs.existsSync(file) || !fs.existsSync(taskPath)) return null;
  const task = parseMarkdownFile(taskPath).metadata;
  if (task?.tarefa_id !== match[1] || !task?.estado_operacional) return null;
  const producerState = String(task.estado_operacional);
  return { origin: "research", file, producerState, mutable: !["concluida", "cancelada"].includes(producerState) };
}

// Entidade ausente de `propriedade.md` permanece LEGADA — e isso e resolucao, nao falha.
// `research/governanca/papeis/agente-cientifico.md` §0.1 sempre disse isso; o codigo e que
// tratava a ausencia como referencia irresoluvel e bloqueava a montagem inteira. Medido em
// T-032, decidido pelo dono em OP-025 a favor da norma.
//
// O conservadorismo antigo nao comprava nada: `propriedade.md` e ledger de MIGRACAO, nao lista
// de permissao. Ausencia significa que a entidade nunca comecou a migrar, logo `obsidian/` e
// autoritativo COM CERTEZA — nao ha o dual-write contra o qual o bloqueio protegeria. E a
// integridade do bundle nao vem daqui: vem do digest conferido em `resolveSources`.
//
// A guarda que a decisao acrescentou, e que nenhuma das duas opcoes originais tinha: ausencia
// so resolve para `obsidian/`. Caminho fora de la reivindica autoridade do lado `research/`
// sem registro algum, e ai a irresolucao esta certa.
// `legacy/` entrou em 2026-08-18: o commit 425706c renomeou obsidian/ -> legacy/ (3695
// arquivos, rename puro). Os dois prefixos valem — bundles congelados guardam copias sob o
// caminho antigo e registro historico datado nao se reescreve (AGENTS.md 2.4). OP-170.
// `fontes-legadas/` entrou em 2026-08-26 e guarda SO as 547 origens declaradas no manifesto,
// nao a arvore inteira: um manifesto que peca caminho legado nao declarado nao o encontra la,
// e a irresolucao esta certa. A raiz existe para que `legacy/` possa ser apagada sem que a
// regra de `propriedade.js` perca o objeto que ela confere.
// T-328: aceita as duas formas de `fontes-legadas` (`fontes-legadas/x`, a do ledger, e `fontes/fontes-legadas/x`,
// a morada vigente); `root` e o nome LOGICO, igual nas duas, e por isso `caminhosLegadosEquivalentes` compara so a cauda.
function partesLegadas(relative) {
  return partesLegadasDeCaminho(validRelative(relative, "caminho legado"));
}

function caminhosLegadosEquivalentes(left, right) {
  const a = partesLegadas(left), b = partesLegadas(right);
  return Boolean(a && b && a.tail === b.tail);
}

// Resolve um caminho histórico sem reescrevê-lo. O caminho pedido continua sendo o endereço
// congelado dentro do bundle; `actualPath` registra de onde os bytes vieram hoje. O sha256 da
// linha do manifesto continua sendo a âncora e rejeita qualquer raiz com conteúdo divergente.
function resolverAliasLegado(projectRoot, requested) {
  if (!partesLegadas(requested)) return null;
  // Ordem: o pedido como escrito, a outra morada do mesmo nome (`fontes-legadas/x` <-> `fontes/fontes-legadas/x`)
  // e as demais raizes legadas.
  for (const actualPath of candidatosLegados(requested)) {
    const file = resolveWithin(projectRoot, actualPath, "fonte legada");
    if (fs.existsSync(file)) return { file, actualPath };
  }
  return { file: resolveWithin(projectRoot, requested, "fonte legada"), actualPath: requested };
}

function caminhosLegadosCitados(text) {
  return String(text || "").match(/\b(?:fontes\/)?(?:legacy|obsidian|fontes-legadas)\/(?:[A-Za-z0-9_.-]+\/)*[A-Za-z0-9_.-]+\.[A-Za-z0-9]+\b/g) || [];
}

// OP-534/OP-538/OP-542: `tarefa.md` nomeia fontes em prosa sob o rotulo `ENTRADAS POR
// CAMINHO:`, e ate aqui nada comparava essa lista com o que a montagem de fato congelou —
// tres tarefas (T-131, T-133, T-135) tiveram `prova-contexto.md` declarando `Exclusoes` e
// `Referencias nao resolvidas` VAZIAS enquanto omitiam entradas que a propria tarefa nomeou.
// A tabela de exclusoes so registra o que foi excluido POR DECISAO; o que nunca entrou por
// nao ter sido comparado ficava mudo. Extrai o paragrafo do rotulo ate a proxima linha em
// maiusculas terminada em ':' (o padrao que toda `tarefa.md` observada usa para os demais
// rotulos: 'O QUE NAO FAZER:', 'CRITERIO DE ACEITACAO:' etc.) ou o fim do texto.
function paragrafoEntradasPorCaminho(taskText) {
  const match = String(taskText || "").match(/ENTRADAS POR CAMINHO:([\s\S]*?)(?:\n[A-ZÀ-Ý][A-ZÀ-Ý ]{2,}:|$)/);
  return match ? match[1] : "";
}

// So o token entre crases QUE PARECE CAMINHO conta: a mesma frase costuma backtick-quotar
// nome de funcao para dizer "procure por isto dentro do arquivo" (`buildGraph`,
// `applyResearchOwnership`), e funcao nao e fonte a congelar. Caminho tem barra, ou e um
// documento raiz em maiusculas na convencao do projeto (`AGENTS.md`, `ROADMAP.md`).
function pareceCaminho(token) {
  return /\//.test(token) || /^[A-Z][A-Z0-9_]*\.[a-z0-9]+$/.test(token);
}

function entradasPorCaminhoDaTarefa(taskText) {
  const paragrafo = paragrafoEntradasPorCaminho(taskText);
  const tokens = [...paragrafo.matchAll(/`([^`]+)`/g)].map((m) => m[1].trim());
  return [...new Set(tokens.filter(pareceCaminho))];
}

// Casamento deliberadamente frouxo pra FORA (prefixo de diretorio, `*` como coringa simples),
// e estrito pra DENTRO: um caminho so conta como coberto se aparecer em Fontes incorporadas,
// Exclusoes ou Referencias nao resolvidas — nunca por adivinhar que "deve ter sido por algum
// motivo razoavel". O objetivo nao e decidir o que congelar; e parar de publicar completude
// que a montagem nao mediu (OP-542).
function entradaCoberta(entrada, sources) {
  const alvo = stripTicks(entrada);
  const diretorio = alvo.endsWith("/");
  const regexCoringa = alvo.includes("*")
    ? new RegExp(`^${alvo.split("*").map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".*")}$`)
    : null;
  const bate = (candidato) => {
    const valor = stripTicks(candidato || "");
    if (!valor) return false;
    if (diretorio) return valor === alvo || valor.startsWith(alvo);
    if (regexCoringa) return regexCoringa.test(valor.split("/").pop()) || regexCoringa.test(valor);
    return valor === alvo || valor.endsWith(`/${alvo}`);
  };
  return (
    sources.resolved.some((item) => bate(item.path) || bate(item.actualPath)) ||
    sources.exclusions.some((item) => bate(item.caminho)) ||
    sources.unresolved.some((item) => bate(item.referencia))
  );
}

function entradasNaoCongeladas(taskText, sources) {
  return entradasPorCaminhoDaTarefa(taskText)
    .filter((entrada) => !entradaCoberta(entrada, sources))
    .map((caminho) => ({ caminho, motivo: "nomeado em ENTRADAS POR CAMINHO da tarefa.md; ausente de Fontes incorporadas, Exclusoes e Referencias nao resolvidas" }));
}

function equivalenciasLegadasDoBundle(projectRoot, contents, resolved) {
  const requested = new Set([
    ...resolved.filter((item) => item.actualPath !== item.path).map((item) => item.path),
    ...contents.flatMap(caminhosLegadosCitados),
  ]);
  const aliases = [];
  for (const historicalPath of requested) {
    const resolution = resolverAliasLegado(projectRoot, historicalPath);
    if (!resolution || resolution.actualPath === historicalPath || !fs.existsSync(resolution.file)) continue;
    aliases.push({ historicalPath, actualPath: resolution.actualPath, sha256: sha256(fs.readFileSync(resolution.file)) });
  }
  return aliases.sort((a, b) => a.historicalPath.localeCompare(b.historicalPath));
}

function entidadeLegada(projectRoot, requested) {
  const resolution = resolverAliasLegado(projectRoot, requested);
  if (!resolution || !fs.existsSync(resolution.file)) return null;
  // O rotulo nomeia o LADO (legado), nao o diretorio, e por isso continua `obsidian` para as
  // tres raizes. Trocar por `fontes-legadas` desligaria em silencio a guarda de deriva de
  // hash de `resolveSources`, que compara `origin === "obsidian"` contra `hash_legado`.
  return { origin: "obsidian", ...resolution };
}

// OP-609/OP-771 (T-203): quarta porta — arquivo NASCIDO NESTE REPOSITORIO fora de `research/`
// (`AGENTS.md`, `package.json`, `test/run.js`, `lib/legado.js`, `artigos/**`, `.rag/**`).
//
// A regra que separa "nasceu aqui" de "em migracao sem linha" e estrutural, nao uma lista de
// nomes: `propriedade.md` e ledger de migracao `fontes-legadas/ -> research/`, e toda linha
// dele tem `origem_legada` sob uma raiz legada e `destino` sob `research/` (medido na montagem
// de T-203: 635 de 635 registros). Logo um caminho so pode estar EM MIGRACAO se estiver sob
// uma raiz legada (lado de origem) ou sob `research/` (lado de destino). Fora dos dois lados,
// nao ha dual-write possivel, e a guarda que OP-609 manda preservar continua intacta: caminho
// sob `research/` sem linha e sem `id` igual a entidade continua irresolvido — e agora
// derruba o build em vez de sumir em silencio.
//
// Defesa contra o ledger mudar de forma: se alguma linha de `propriedade.md` passar a nomear
// este caminho como `destino` ou `origem_legada`, ele deixa de ser "nascido aqui" e a porta
// recusa. `.git/` e `node_modules/` ficam fora: um e o proprio mecanismo de recuperacao, o
// outro e instalado, nao nascido aqui.
//
// OP-791 (T-203, segunda volta): a regra decide sobre o ARQUIVO, nao sobre a grafia do pedido.
// A primeira volta comparava o texto cru (`requested.startsWith("research/")`), e RC-T-203
// mediu que `./research/...`, `Research/...`, `./fontes-legadas/...`, `Fontes-Legadas/...` e
// `.GIT/config` atravessavam: `validRelative` aceita componente `.`, e o sistema de arquivos
// do Windows e insensivel a caixa. Tres camadas, cada uma suficiente para os seis pedidos de
// OP-791, e as tres juntas porque cada uma cobre um buraco que as outras deixam:
//
//   1. o pedido tem de estar em forma canonica: `path.posix.normalize(pedido) === pedido`
//      (recusa `./x`, `a/./b`, barra dupla);
//   2. a primeira componente e as linhas do ledger se comparam SEM CAIXA — `Fontes-Legadas/`
//      criado com essa caixa no disco e o mesmo lado legado para quem le no Windows;
//   3. o caminho que vai ao disco e o resolvido: `realpathSync.native` do arquivo, relativo ao
//      `realpathSync.native` da raiz, tem de ser IGUAL ao pedido, byte a byte. Isso recusa caixa
//      divergente do disco (`agents.md` para `AGENTS.md`) e link/juncao que aponte para
//      `research/`, raiz legada ou `.git/`, e repete as checagens 2 sobre o caminho real.
//
// Custo declarado: um pedido nao canonico de arquivo legitimamente nascido aqui (`./AGENTS.md`)
// passa a ser recusado e derruba o build; a montagem escreve a grafia do disco.
const RAIZES_NAO_CONGELAVEIS = [".git", "node_modules"];
const minusculo = (valor) => String(valor).toLowerCase();
const RAIZES_FORA_DA_PORTA = new Set(["research", ...NOMES_LEGADOS, ...RAIZES_NAO_CONGELAVEIS].map(minusculo));
// T-328: `fontes/fontes-legadas/` (morada vigente do legado) e raiz legada, e por isso fora desta porta, como o nome antigo.
function raizProibida(relativo) {
  const [primeira, segunda = ""] = relativo.split("/");
  return RAIZES_FORA_DA_PORTA.has(minusculo(primeira)) || (minusculo(primeira) === "fontes" && minusculo(segunda) === "fontes-legadas");
}
function nascidoNoRepositorio(projectRoot, requested, ownership) {
  if (path.posix.normalize(requested) !== requested) return null;
  if (raizProibida(requested)) return null;
  const registros = Array.isArray(ownership?.records) ? ownership.records : Array.isArray(ownership) ? ownership : [];
  const noLedger = (relativo) => registros.some((record) => minusculo(stripTicks(record.destino)) === minusculo(relativo) || minusculo(stripTicks(record.origem_legada)) === minusculo(relativo));
  if (noLedger(requested)) return null;
  const file = resolveWithin(projectRoot, requested, "fonte nascida no repositorio");
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return null;
  let real;
  try {
    real = path.relative(fs.realpathSync.native(projectRoot), fs.realpathSync.native(file)).split(path.sep).join("/");
  } catch { return null; }
  if (real !== requested || raizProibida(real) || noLedger(real)) return null;
  // OP-908 (T-243): a porta aceitava QUALQUER arquivo do repositorio fora das raizes proibidas, e
  // foi por ela que `fontes-t225/` entrou na montagem de T-225 com 50 arquivos sem cabecalho
  // (OP-881). FONTES-E-ESCRITA.md secao 8 fixa o que entra por aqui como copia de fonte externa:
  // so a raiz `fontes/fontes-tNNN/` (T-328: antes `fontes-tNNN/` na raiz do projeto), e cada arquivo com cabecalho (sidecar `.meta.md` cujo `alvo_sha256`
  // confere com os bytes, front matter proprio, ou bloco `research-meta` em codigo).
  //
  // A guarda NAO e "todo arquivo sem cabecalho": `AGENTS.md`, `package.json`, `test/run.js` e
  // `artigos/` nao tem cabecalho e sao a classe "nascido no repositorio" legitima (secoes 7 e 8
  // da norma; medido em T-243 pela coluna `origin=repositorio` das `prova-contexto.md`: varios
  // caminhos dessa classe, sem cabecalho, ja estao em bundles congelados). Recusar tudo quebraria
  // a remontagem deles; a norma so exige cabecalho da copia verbatim.
  const raiz = real.split("/")[0];
  // T-328: `fontes-*` na RAIZ do projeto nao e mais reconhecida (nem `fontes-tNNN/`: a morada vigente e
  // `fontes/fontes-tNNN/`); e sob `fontes/` so o padrao ancorado `fontes/fontes-tNNN` passa (`fontes/lixo/`, `fontes/t999/` e
  // `fontes/x.txt` sao recusados). `fontes/fontes-legadas/` nem chega aqui: `raizProibida` a devolve a porta legada.
  if (/^fontes-/i.test(raiz)) return { recusa: `raiz '${raiz}' fora do padrao: so 'fontes/fontes-tNNN/' (minusculas) e classe de copia congelada (FLUXO.md secao 10): ${real}` };
  if (minusculo(raiz) === "fontes") {
    const copia = real.split("/").slice(0, 2).join("/");
    if (!RAIZ_COPIA_CONGELADA.test(copia)) return { recusa: `raiz '${copia}' nao e classe de copia congelada (FLUXO.md secao 10: so 'fontes/fontes-tNNN', minusculas): ${real}` };
    const falha = cabecalhoDeCopiaExterna(projectRoot, file, real);
    if (falha) return { recusa: falha };
  }
  return { origin: "repositorio", file };
}
const SUFIXO_SIDECAR = ".meta.md";
const EXTENSOES_COM_RESEARCH_META = new Set([".js", ".py", ".c", ".cpp", ".cu", ".wgsl"]);
const CAMPOS_RESEARCH_META = ["id", "tipo_documento", "estado_documental", "autoria", "criado_em", "atualizado_em"];
// Espelha `checkCodeHeader` de validar.js (12 primeiras linhas, marcador, seis campos); nao confere
// o vocabulario de `tipo_documento`, que e do portao, nao da montagem.
function temBlocoResearchMeta(file) {
  const head = fs.readFileSync(file, "utf8").split(/\r?\n/).slice(0, 12);
  const start = head.findIndex((line) => /^\s*(?:\/\/|#)\s*research-meta\s*$/.test(line));
  if (start === -1) return false;
  const declarados = new Set();
  for (const line of head.slice(start + 1)) {
    const match = line.match(/^\s*(?:\/\/|#)\s*([a-z_]+):\s*(.+?)\s*$/);
    if (!match) break;
    declarados.add(match[1]);
  }
  return CAMPOS_RESEARCH_META.every((campo) => declarados.has(campo));
}
// Devolve null quando a copia tem cabecalho valido, ou o motivo da recusa.
function cabecalhoDeCopiaExterna(projectRoot, file, relativo) {
  const nome = path.basename(file);
  const semCabecalho = `${relativo}: copia em fontes/fontes-tNNN/ sem cabecalho — nem sidecar '${nome}${SUFIXO_SIDECAR}', nem front matter, nem bloco 'research-meta' (FLUXO.md secao 10, Copia congelada)`;
  const conferirSidecar = (sidecar, alvo) => {
    let metadata;
    try { metadata = parseMarkdownFile(sidecar).metadata; } catch (error) { return `${relativo}: sidecar ilegivel (${error.message})`; }
    if (!metadata) return `${relativo}: sidecar sem front matter`;
    // `alvo` de sidecar anterior a T-328 diz `fontes-tNNN/...` e nao muda de byte: resolve por compatibilidade.
    if (!metadata.alvo || path.resolve(projectRoot, resolverCompat(projectRoot, String(metadata.alvo)).relativo) !== path.resolve(alvo)) return `${relativo}: 'alvo' do sidecar ausente ou nao casa com o arquivo copiado`;
    if (!/^[0-9a-f]{64}$/.test(String(metadata.alvo_sha256 || ""))) return `${relativo}: sidecar sem 'alvo_sha256' (64 hex)`;
    const atual = sha256(fs.readFileSync(alvo));
    if (atual !== String(metadata.alvo_sha256)) return `${relativo}: copia mudou de bytes — sha256 ${atual} difere do 'alvo_sha256' do sidecar`;
    return null;
  };
  if (nome.endsWith(SUFIXO_SIDECAR)) {
    const alvo = file.slice(0, -SUFIXO_SIDECAR.length);
    return fs.existsSync(alvo) ? conferirSidecar(file, alvo) : `${relativo}: sidecar orfao, alvo inexistente`;
  }
  const sidecar = `${file}${SUFIXO_SIDECAR}`;
  if (fs.existsSync(sidecar)) return conferirSidecar(sidecar, file);
  if (nome.endsWith(".md")) {
    try { const metadata = parseMarkdownFile(file).metadata; if (metadata?.id && metadata.tipo_documento) return null; } catch { /* sem front matter legivel: cai na recusa */ }
  }
  if (EXTENSOES_COM_RESEARCH_META.has(path.extname(nome)) && temBlocoResearchMeta(file)) return null;
  return semCabecalho;
}

function resolveSources(spec, projectRoot, ownership) {
  const records = ownershipByEntity(ownership); const resolved = []; const unresolved = [...spec.unresolved]; const exclusions = [...spec.exclusions];
  const seen = new Set(), hashMismatches = [];
  // OP-771 (T-203): linha de `## Arquivos` e fonte que a montagem DECIDIU congelar. Se ela
  // nao resolve, o bundle sairia dizendo "congelei" sem ter congelado — o build falha nomeando
  // a linha. `Referencias nao resolvidas` do manifesto continua existindo para o que a
  // montagem declarou nao congelar, e aquilo nao derruba nada.
  //
  // Excecao preservada de proposito: outbox MUTAVEL sem `origem_estado` continua virando
  // Exclusao + referencia nao resolvida sem derrubar o build (`fatal = false`), porque a suite
  // viva fixa esse contrato (operacao.test.js, caso OP-336/OP-445/OP-448/OP-458, que falhou
  // quando T-203 tornou o caso fatal). Mudar esse contrato e decisao fora do escopo de T-203.
  const linhasIrresolvidas = [];
  const recusar = (entidade, caminho, motivo, motivoExclusao, fatal = true) => {
    unresolved.push({ referencia: entidade, motivo });
    exclusions.push({ caminho, motivo: motivoExclusao });
    if (fatal) linhasIrresolvidas.push({ entidade, caminho, motivo });
  };
  for (const item of spec.files) {
    const entity = item.entidade?.trim(), requested = validRelative(item.caminho, "arquivo de contexto");
    if (!entity || !/^[0-9a-f]{64}$/.test(item.sha256 || "") || seen.has(requested)) throw bundleError("INVALID_MANIFEST", `Linha de arquivo invalida: ${requested}`);
    seen.add(requested); const owner = records.get(entity);
    const framework = owner ? null : researchFrameworkSource(projectRoot, entity, requested);
    const outboxCandidate = owner || framework ? null : artefatoOutboxConcluida(projectRoot, requested);
    const declaredState = String(item.origem_estado || "").trim();
    if (outboxCandidate?.mutable && declaredState !== outboxCandidate.producerState) {
      recusar(entity, requested, `outbox mutavel em ${outboxCandidate.producerState}; declare origem_estado=${outboxCandidate.producerState} na linha do arquivo para congelar conscientemente`, declaredState ? `origem_estado diverge: declarado ${declaredState}, atual ${outboxCandidate.producerState}` : `origem_estado ausente; atual ${outboxCandidate.producerState}`, false);
      continue;
    }
    const outboxArtifact = outboxCandidate;
    const legada = owner || framework || outboxArtifact ? null : entidadeLegada(projectRoot, requested);
    const nascido = owner || framework || outboxArtifact || legada ? null : nascidoNoRepositorio(projectRoot, requested, ownership);
    if (nascido?.recusa) { recusar(entity, requested, nascido.recusa, "fonte sem cabecalho recusada pela porta nascido-no-repositorio (OP-908)"); continue; }
    if (!owner && !framework && !outboxArtifact && !legada && !nascido) {
      // Ausencia do manifesto NAO e mais motivo de irresolucao — ver `entidadeLegada` e
      // `nascidoNoRepositorio`. O que sobra aqui e ausencia com caminho que reivindica o lado
      // `research/` sem registro, ou caminho que nao existe.
      recusar(entity, requested, `entidade ausente do manifesto de propriedade, sem id igual sob research/, fora das raizes legadas e nao nascida no repositorio: ${requested}`, "propriedade nao resolvida");
      continue;
    }
    const origin = framework?.origin || outboxArtifact?.origin || legada?.origin || nascido?.origin || owner.origem_atual;
    const authoritative = framework || outboxArtifact || legada || nascido ? requested : authoritativePath(owner);
    if (!authoritative) { recusar(entity, requested, `origem ${origin} sem caminho autoritativo`, "caminho autoritativo ausente"); continue; }
    if (requested !== authoritative && !caminhosLegadosEquivalentes(requested, authoritative)) throw bundleError("OWNERSHIP_MISMATCH", `${entity}: solicitado ${requested}, mas ${origin} possui ${authoritative}.`);
    const alias = resolverAliasLegado(projectRoot, requested);
    const file = alias?.file || resolveWithin(projectRoot, requested, "fonte");
    const actualPath = alias?.actualPath || requested;
    if (!fs.existsSync(file)) { recusar(entity, requested, `arquivo ausente: ${requested}`, "arquivo ausente"); continue; }
    const source = textFile(file, requested);
    let divergiu = false;
    if (source.sha256 !== item.sha256) {
      hashMismatches.push({ caminho: requested, tipo: "manifesto", esperado: item.sha256, atual: source.sha256 });
      divergiu = true;
    }
    // O `hash_legado` da fase `legado` e um marco de quando o snapshot foi tomado, nao um
    // invariante vivo: a entidade ainda pertence ao repositorio antigo e muda por rotina.
    // A integridade do bundle ja esta garantida pela comparacao com `item.sha256` acima.
    if (origin === "obsidian" && owner?.hash_legado && owner.fase !== "legado" && owner.hash_legado !== source.sha256) {
      hashMismatches.push({ caminho: requested, tipo: "marco-legado", esperado: owner.hash_legado, atual: source.sha256 });
      divergiu = true;
    }
    if (divergiu) continue;
    const provenance = gitProvenance(projectRoot, actualPath);
    resolved.push({ entity, path: requested, actualPath, origin, purpose: item.finalidade || "contexto", producerState: outboxArtifact?.producerState || null, ultimoCommit: provenance.commit, dataUltimoCommit: provenance.data, ...source });
  }
  if (linhasIrresolvidas.length) {
    const error = bundleError("CONTEXT_UNRESOLVED", [
      `${linhasIrresolvidas.length} linha(s) de Arquivos nao resolvida(s); o bundle nao foi publicado:`,
      ...linhasIrresolvidas.map((item) => `- ${item.caminho} [${item.entidade}] ${item.motivo}`),
      "Corrija a linha, ou mova o caminho para Exclusoes com motivo escrito: fonte declarada em Arquivos tem de ser congelada.",
    ].join("\n"));
    error.unresolved = linhasIrresolvidas;
    throw error;
  }
  if (hashMismatches.length) {
    const error = bundleError("HASH_MISMATCH", [
      `${hashMismatches.length} divergencia(s) de hash nas fontes:`,
      ...hashMismatches.map((item) => `- ${item.caminho} [${item.tipo}] esperado=${item.esperado} atual=${item.atual}`),
      "Revise o conjunto e, se a deriva for legitima, rode montar-contexto.js refresh --manifest <manifesto> --project-root <raiz>; o comando preserva instrucoes, exclusoes e linhas manuais.",
    ].join("\n"));
    error.mismatches = hashMismatches;
    throw error;
  }
  return { resolved, unresolved, exclusions };
}

function escapeRegex(value) { return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

function refreshManifest(options) {
  const manifestPath = path.resolve(options.manifestPath || "");
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  if (!options.manifestPath || !fs.existsSync(manifestPath)) throw bundleError("INVALID_PATH", "Manifesto ausente para refresh.");
  const spec = parseAssemblyManifest(manifestPath);
  let content = fs.readFileSync(manifestPath, "utf8");
  const changes = [];
  for (const item of spec.files) {
    const requested = validRelative(item.caminho, "arquivo de contexto");
    // Z-119: o manifesto grava `fontes-legadas/x` (endereco historico); a morada vigente e `fontes/fontes-legadas/x` (T-328).
    const alias = resolverAliasLegado(projectRoot, requested);
    const source = textFile(alias ? alias.file : resolveWithin(projectRoot, requested, "fonte para refresh"), requested);
    if (source.sha256 === item.sha256) continue;
    const row = new RegExp(`^(\\|\\s*[^|]+\\|\\s*${escapeRegex(requested)}\\s*\\|\\s*)${item.sha256}(\\s*\\|.*\\|\\s*)$`, "m");
    if (!row.test(content)) throw bundleError("INVALID_MANIFEST", `Linha de ${requested} nao pode ser atualizada sem reformatar o manifesto.`);
    content = content.replace(row, `$1${source.sha256}$2`);
    changes.push({ caminho: requested, anterior: item.sha256, atual: source.sha256 });
  }
  if (changes.length) fs.writeFileSync(manifestPath, content, { encoding: "utf8", mode: 0o600 });
  return { manifest: manifestPath, changes };
}

function linkedPaths(text) {
  const links = [];
  for (const match of text.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|[^\]]+)?\]\]/g)) {
    const target = stripTicks(match[1]);
    // `legacy` entrou aqui em 2026-08-21: o rename de 425706c passou por `RAIZES_LEGADAS`
    // (linha acima) e NAO por este extrator, entao link para `legacy/...` dentro de uma fonte
    // nao era seguido e a referencia sumia do bundle em silencio. Os tres prefixos valem:
    // `obsidian/` continua porque documento congelado ainda o cita (`AGENTS.md` §2.4).
    if (/^(?:research|obsidian|legacy)\//.test(target)) links.push(path.extname(target) ? target : `${target}.md`);
  }
  return links;
}

// Dependencia relativa de codigo e parte do artefato executavel. Congelar `labs.js` sem
// `./historico`, `./metadata` e `./tarefas` preserva texto, nao uma ferramenta carregavel
// (OP-394). Apenas requires estaticos e relativos entram: builtins/pacotes continuam sendo
// ambiente, e require dinamico fica visivel como limitacao em vez de ser adivinhado.
function requireRelativos(projectRoot, sourcePath, text) {
  const project = path.resolve(projectRoot), base = path.dirname(path.resolve(project, sourcePath));
  const encontrados = [], resolver = (especificador, extensoes, indice) => {
    const raw = path.resolve(base, especificador);
    const candidatos = [raw, ...extensoes.map((ext) => `${raw}${ext}`), path.join(raw, indice)];
    const absoluto = candidatos.find((candidate) => fs.existsSync(candidate) && fs.lstatSync(candidate).isFile());
    if (!absoluto) return;
    const relativo = path.relative(project, absoluto).split(path.sep).join("/");
    if (!relativo || relativo.startsWith("../") || path.isAbsolute(relativo)) return;
    encontrados.push(relativo);
  };
  if (/\.[cm]?js$/i.test(sourcePath)) {
    for (const match of text.matchAll(/\brequire\s*\(\s*["'](\.[^"']*)["']\s*\)/g)) resolver(match[1], [".js", ".cjs", ".mjs"], "index.js");
    for (const match of text.matchAll(/\b(?:import|export)\s+(?:[\s\S]*?\s+from\s+)?["'](\.[^"']*)["']/g)) resolver(match[1], [".js", ".cjs", ".mjs"], "index.js");
  } else if (/\.py$/i.test(sourcePath)) {
    const moduloLocal = (nome) => {
      const pontos = nome.match(/^\.+/)?.[0].length || 0;
      const limpo = nome.slice(pontos).replace(/\./g, "/");
      const raiz = pontos ? path.resolve(base, ...Array(Math.max(0, pontos - 1)).fill("..")) : base;
      resolver(path.relative(base, path.join(raiz, limpo || "__init__")), [".py"], "__init__.py");
    };
    for (const match of text.matchAll(/^\s*from\s+([.A-Za-z_]\w*(?:\.\w+)*)\s+import\s+/gm)) moduloLocal(match[1]);
    for (const match of text.matchAll(/^\s*import\s+([A-Za-z_]\w*(?:\.\w+)*)/gm)) moduloLocal(match[1]);
  }
  return [...new Set(encontrados)];
}

function validarFechoDependencias(spec, sources, projectRoot) {
  const declaradas = new Set(spec.files.map((item) => validRelative(item.caminho, "arquivo de contexto")));
  const excluidas = new Set(spec.exclusions.map((item) => stripTicks(item.caminho)));
  const faltantes = [];
  for (const source of sources.resolved) {
    for (const dependency of requireRelativos(projectRoot, source.path, source.text)) {
      if (!declaradas.has(dependency) && !excluidas.has(dependency)) faltantes.push({ referencia: dependency, motivo: `dependencia estatica de ${source.path} ausente de Arquivos e Exclusoes` });
    }
  }
  if (faltantes.length) {
    const error = bundleError("CONTEXT_UNRESOLVED", `O manifesto omite ${faltantes.length} dependencia(s) estatica(s) de codigo.`);
    error.unresolved = faltantes;
    throw error;
  }
}

// A allowlist da outbox significava DUAS coisas ao mesmo tempo: o que o executor pode
// escrever (`validateOutboxWrite`) e o que tem de existir para entregar
// (`validateDeliveryReady`, em `tarefas.js`). Para `resultado.md` as duas coincidem; para
// `propostas.md` nao — o papel `agente-cientifico` manda propor ali, mas quem nao tem o
// que propor nao pode ser barrado na entrega.
//
// Sem a distincao o executor tinha de escolher entre a allowlist e o papel. Em T-033 ele
// escolheu a allowlist e registrou as tres propostas DENTRO do resultado: `propor.js`
// ficou vazio, a porta PROPOSTAS_PENDENTES nunca disparou, e as propostas viraram texto
// que ninguem era obrigado a decidir. Zero das 41 outboxes do repositorio tem
// `propostas.md`, que e o canal desenhado para forcar essa decisao.
// AGENTS.md secao 2.10, entregue em TODO bundle. Ela nao mora nos sete documentos de papel
// por dois motivos medidos em 2026-08-15:
//
// 1. `DESPERTAR.md` secao 3 manda o agente do fluxo NAO ler `AGENTS.md` — o papel e
//    autossuficiente por construcao, entao regra que more so la nao alcanca quem executa;
// 2. copiar o texto nos sete papeis criaria sete copias que divergem na primeira edicao,
//    que e a mesma classe que custou `historico.js` x `validar.js` e `lerAllowlist`.
//
// Fica em `mountContext` e nao em `planContext` porque manifesto escrito A MAO tambem vira
// bundle: ali a secao `## Instrucoes` e copiada verbatim, e a regra nao entraria. Este e o
// unico ponto por onde `instrucoes.md` e escrita.
const REGRA_AFIRMACAO = "Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.";
const REGRA_CRITERIO_MORTE = "Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.";
const REGRA_TRANSFERENCIA = "Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.";

const MARCA_OPCIONAL = " (opcional)";

// Saidas que o PAPEL autoriza alem do resultado, lidas do proprio documento do papel e
// nao de uma tabela aqui. O papel e a unica norma do agente; uma lista paralela no codigo
// divergiria dele na primeira edicao — que e exatamente o defeito que `validateNormVsCode`
// existe para pegar em outras cinco enumeracoes.
function saidasDoPapel(projectRoot, rolePath) {
  const abs = path.join(projectRoot, rolePath);
  if (!fs.existsSync(abs)) return [];
  const achadas = new Set();
  for (const m of fs.readFileSync(abs, "utf8").matchAll(/`outbox\/([^`\r\n]+)`/g)) {
    try { achadas.add(validOutboxPolicy(m[1], "saida declarada pelo papel")); } catch { /* mencao em prosa, nao politica */ }
  }
  achadas.delete("resultado.md");
  return [...achadas].sort();
}

// OP-1010 (T-305, RC-T-301 A7). O padrao `["resultado.md"]` ignorava o que o CONTRATO da tarefa manda
// entregar: T-299 e T-301 pediam `prova.md` e `evidencia.md` e o MANIFESTO.md da outbox so listava
// `resultado.md` e as saidas do papel, entao o executor ou entregava fora da allowlist ou nao entregava.
//
// A allowlist continua FECHADA; o que muda e de onde vem o vocabulario. Duas fontes, so no contrato
// (`## Objetivo` e `## Instrucoes` de `tarefa.md`, que `taskContractDigest` ja autentica e que o executor nao escreve):
//   (a) token entre crases `outbox/<caminho>`, que passa por `validOutboxPolicy` (sem `..`, sem absoluto,
//       sem `**`, sem curinga fora de `dir/*.ext`) e tem de terminar em nome com extensao — `outbox/codigo`
//       (um DIRETORIO) nao vira arquivo chamado `codigo`;
//   (b) os nomes bare `prova.md` e `evidencia.md` — lista fechada de entregaveis de tarefa de claim —, so como
//       palavra inteira e nunca depois de `/`, `.` ou `-` (`research/evidencias/_templates/prova.md`,
//       `evidencia.schema.md` e `minha-prova.md` nao contam).
// Tudo entra como OPCIONAL: pode ser escrito e nao e cobrado na entrega, igual a `propostas.md`; o que o
// contrato quer obrigatorio o montador declara em `--outbox`. `MANIFESTO.md` e reservado e nunca entra.
const ENTREGAVEIS_NOMEADOS_EM_PROSA = ["prova.md", "evidencia.md"];
function saidasDoContrato(corpoDaTarefa) {
  const corpo = String(corpoDaTarefa || "");
  const texto = ["Objetivo", "Instrucoes", "Instruções"].map((titulo) => section(corpo, titulo)).join("\n");
  const achadas = new Set();
  for (const m of texto.matchAll(/`outbox\/([^`\r\n]+)`/g)) {
    let politica;
    try { politica = validOutboxPolicy(m[1], "saida nomeada pelo contrato"); } catch { continue; /* mencao em prosa, nao politica */ }
    // Sem espaco, virgula, parenteses ou dois-pontos: a lista viaja em `outbox_opcional: [a, b]`, a marca
    // ` (opcional)` e texto, e `C:/x` e absoluto no Windows e relativo no POSIX (o mesmo contrato nao pode valer diferente).
    if (politica === "MANIFESTO.md" || /[\s,():]/.test(politica) || !/\.[A-Za-z0-9]+$/.test(politica)) continue;
    achadas.add(politica);
  }
  for (const nome of ENTREGAVEIS_NOMEADOS_EM_PROSA) {
    if (new RegExp(`(?<![\\w./-])${nome.replace(".", "\\.")}(?![\\w-]|\\.\\w)`).test(texto)) achadas.add(nome);
  }
  return [...achadas].sort();
}

// Ferramenta nomeada pelo proprio papel faz parte do mundo necessario para cumpri-lo. A
// lista nasce do documento normativo, nao de uma tabela paralela por papel; o fechamento de
// `require()` abaixo traz as dependencias. OP-213 mediu o diretor obrigado a produzir
// propostas sem receber `propor.js`, que define o formato autorizado.
function ferramentasDoPapel(projectRoot, rolePath) {
  const abs = path.join(projectRoot, rolePath);
  if (!fs.existsSync(abs)) return [];
  return [...new Set([...fs.readFileSync(abs, "utf8").matchAll(/`(research\/ferramentas\/[a-z0-9-]+\.js)`/g)].map((m) => m[1]))].sort();
}

// `preparar-linhagem.js` grava, por documento preparado em `linhagens/<pfx>/<ID>.md`, um
// SEGUNDO arquivo — o `.log.md` que `historico-de-arquivo.md` exige — por `fs` direto,
// sem consultar `validateOutboxWrite`. A allowlist enumerava so o primeiro; `validate-outbox`
// negava o segundo, e nada barrava a escrita real porque ela nunca passa por esta funcao
// (OP-070, medido em T-035: `validate-outbox` aceitava `GEA-01-...md` e negava
// `GEA-01-....log.md` do mesmo documento). Derivado aqui, e nao exigido de quem monta: e
// efeito colateral automatico da ferramenta, nao escolha humana — por isso opcional
// (`outbox_opcional`), e nao obrigatoria, exatamente como `outbox_opcional` foi desenhada em
// OP-036 para o que "pode existir" sem barrar a entrega de quem nao o produziu.
function companheirosDeLog(outbox) {
  return outbox
    .filter((item) => /^linhagens\/[^/]+\/[^/]+\.md$/.test(item))
    .map((item) => `${item.slice(0, -3)}.log.md`);
}

// Parser unico da allowlist gravada em `outbox/MANIFESTO.md`. Exportado porque `tarefas.js`
// le a mesma lista com a pergunta oposta — nao "pode escrever?" e sim "tem de existir?" —,
// e dois parsers da mesma linha divergem.
function lerAllowlist(body) {
  return body.split(/\r?\n/).map((line) => line.match(/^- (.+)$/)?.[1]).filter(Boolean)
    .map((item) => (item.endsWith(MARCA_OPCIONAL)
      ? { nome: item.slice(0, -MARCA_OPCIONAL.length).trim(), obrigatoria: false }
      : { nome: item.trim(), obrigatoria: true }));
}

const marcar = (obrigatorias, opcionais) => [
  ...obrigatorias.map((n) => `- ${n}`),
  ...opcionais.map((n) => `- ${n}${MARCA_OPCIONAL}`),
].join("\n");

function renderAssemblyManifest({ taskId, role, taskHash, taskContractHash, outbox, outboxOpcional = [], files, exclusions, unresolved, instructions, cruzamento = [] }) {
  return [
    "---",
    `id: montagem:${taskId}:${crypto.randomUUID()}`,
    "tipo_documento: operacao.manifesto_contexto",
    "estado_documental: em_revisao",
    // Datas passaram a ser obrigatorias no schema depois que este gerador foi escrito, e
    // ele seguiu emitindo manifesto sem elas — o validador so pegou quando um bundle real
    // foi montado. Artefato gerado tambem obedece ao schema.
    `criado_em: ${dataLocal()}`,
    `atualizado_em: ${dataLocal()}`,
    "autoria: Guilherme Farias Lima",
    `gerado_por: ${role}`,
    `tarefa_id: ${taskId}`,
    `papel: ${role}`,
    `tarefa_sha256: ${taskHash}`,
    `tarefa_contrato_sha256: ${taskContractHash}`,
    `outbox: [${outbox.join(", ")}]`,
    // Chave separada, e nao um sufixo dentro de `outbox`: cada item de `outbox` passa por
    // `validRelative`, que recusa espaco e parenteses. A marca vive so no MANIFESTO.md.
    `outbox_opcional: [${outboxOpcional.join(", ")}]`,
    "---", "", `# Plano automático de contexto — ${taskId}`, "",
    "## Instrucoes", "", instructions, "",
    "## Arquivos", "", tableMd(["entidade", "caminho", "sha256", "finalidade", "origem_estado"], files), "",
    "## Exclusoes", "", tableMd(["caminho", "motivo"], exclusions), "",
    "## Referencias nao resolvidas", "", tableMd(["referencia", "motivo"], unresolved), "",
    // Listado, NAO incluido: quem monta decide o que entra. Incluir automaticamente custaria
    // um terco do teto de bundle; listar custa bytes desprezveis. Omitir custou OP-027.
    ...(cruzamento.length ? [
      "## Registro que ja mediu estas entidades", "",
      "> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao",
      "> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).",
      "",
      tableMd(["caminho", "entidades", "via", "titulo"], cruzamento), "",
    ] : []),
  ].join("\n");
}


// Cruzamento do registro consigo mesmo. Quando a tarefa nomeia uma entidade, quem monta precisa
// saber que documentos JA a mediram — senao o executor remede pior, e foi o que aconteceu em
// T-032: o bundle omitiu `research/entregas/T-009-c-020.md`, cujo titulo e "o artefato de C-020
// existe, e o claim nao o cita", e o executor concluiu que o artefato nao existia (OP-027).
//
// FORMA HIBRIDA, e ela vem de duas medicoes que se corrigem:
//
//   por campo `alvo_entidade`   preciso, mas existe em 6 documentos no repositorio inteiro —
//                               e T-009-c-020.md NAO tem o campo. A regra que OP-027 propos
//                               teria perdido exatamente a entrega cuja omissao custou a rodada;
//   por co-mencao livre         pega tudo, e custa caro: 139 KB so para C-020, ~300-400 KB para
//                               as tres entidades de T-032, contra teto de bundle de 1 MB que ja
//                               matou T-001 (OP-016, 1.051.945 B).
//
// O hibrido cobra o preco do primeiro e alcanca o que importa do segundo: campo `alvo_entidade`
// MAIS mencao no titulo H1 de avaliacao ou entrega. Titulo e onde o documento diz de que trata;
// mencao no corpo e ruido.
//
// E o resultado vai para o MANIFESTO como referencia, nunca para dentro do bundle: listar custa
// bytes desprezveis, incluir custaria um terco do teto.
const TIPOS_CRUZAVEIS = /^(avaliacao|investigacao)\./;

function cruzarRegistro(projectRoot, entidades) {
  if (!entidades || !entidades.length) return [];
  const alvos = new Set(entidades.map((e) => String(e).trim()).filter(Boolean));
  const achados = [];
  const raizes = ["research/revisoes", "research/entregas", "research/evidencias/externas", "research/oportunidades"];

  for (const raiz of raizes) {
    const dir = path.join(projectRoot, raiz);
    if (!fs.existsSync(dir)) continue;
    for (const nome of fs.readdirSync(dir)) {
      if (!nome.endsWith(".md") || nome.endsWith(".log.md")) continue;
      const arquivo = path.join(dir, nome);
      let parsed;
      try { parsed = parseMarkdownFile(arquivo); } catch { continue; }
      const meta = parsed.metadata || {};
      const rel = `${raiz}/${nome}`;

      // (a) campo declarado — preciso e barato.
      const porCampo = [...alvos].filter((e) => String(meta.alvo_entidade || "").includes(e));

      // (b) titulo H1 — pega quem nunca teve o campo. O titulo e onde o documento declara de
      // que trata; buscar no corpo inteiro devolveria a projecao, a fila e a retrospectiva.
      const h1 = (parsed.body.match(/^# (.+)$/m) || [])[1] || "";
      const porTitulo = [...alvos].filter((e) => new RegExp(`\\b${e}\\b`).test(h1));

      // (c) nome do arquivo. Medido: `T-011-c-097.md` — uma das seis omissoes que a OP-027
      // nomeia — nao tem o campo E o H1 nao cita a entidade (*"a barreira espectral e
      // resultado proprio"*). Os dois primeiros sinais a perdiam, e ela e entrega de parecer
      // sobre C-097. Quem batiza `T-011-c-097.md` esta declarando o alvo no nome, e o nome
      // e tao deliberado quanto o campo — so nao e legivel por schema.
      const base = nome.slice(0, -3).toLowerCase();
      const porNome = [...alvos].filter((e) => new RegExp(`(^|[^a-z0-9])${e.toLowerCase()}([^a-z0-9]|$)`).test(base));

      const casadas = [...new Set([...porCampo, ...porTitulo, ...porNome])];
      if (!casadas.length) continue;
      if (!TIPOS_CRUZAVEIS.test(String(meta.tipo_documento || "")) && !porCampo.length) continue;
      achados.push({
        caminho: rel,
        entidades: casadas.join(", "),
        via: porCampo.length ? "alvo_entidade" : (porTitulo.length ? "titulo" : "nome do arquivo"),
        titulo: h1.slice(0, 90),
      });
    }
  }
  return achados.sort((a, b) => a.caminho.localeCompare(b.caminho));
}

// OP-483: a entidade pedida pelo chamador nao e todo o escopo que o plano acaba
// congelando. Wikilinks e dependencias podem trazer artefatos de tarefas terminais depois
// que a fila comeca a andar. O caminho da outbox carrega a identidade da produtora mesmo
// quando o artefato nao tem front matter; inclui-la no cruzamento faz o parecer sobrevivente
// aparecer como AVISO na prova, preservando a decisao de OP-196 de nao promove-lo a fonte.
function entidadesDoCruzamento(entidades, files) {
  const escopo = new Set((entidades || []).map((item) => String(item).trim()).filter(Boolean));
  for (const item of files || []) {
    const match = String(item.caminho || item.path || "").match(/^research\/tarefas\/(T-\d{3})\/outbox\//);
    if (match) escopo.add(match[1]);
  }
  return [...escopo];
}

// O plano sabia quanto ia gastar e nao dizia. `mountContext` so descobre o estouro DEPOIS,
// com `CONTEXT_TOO_LARGE`, quando o manifesto ja esta no disco e quem monta ja escolheu as
// fontes — e quando nao estoura, ninguem ve o quanto faltou. Medido em `T-116`: o bundle
// fechou com 999.249 de 1.000.000 B, **751 B de folga**, e nada na saida de `plan` dizia isso.
//
// A repartição sai por `finalidade`, e o rateio NAO e opinativo: as quatro linhas de
// `sobrecusto_fixo` sao exatamente as quatro parcelas que `mountContext` soma fora de
// `sources` (`task` + papel congelado + manifesto + instrucoes), e `por_finalidade` cobre o
// resto. Soma das duas == `total_bytes`, e a igualdade e o que torna o numero auditavel.
//
// `nao_escolhido_bytes` e a resposta da pergunta que originou isto: o que o executor recebeu
// sem ter pedido. A definicao e por SUBTRACAO — tudo menos `fonte cientifica autoritativa` e
// menos a propria `tarefa` — e nao por lista de finalidades normativas, porque a lista
// vazaria. Medido no plano de `T-116`: `perfil normativo e papel` da 66.629 B, mas os
// Wikilinks transitivos da norma arrastam outros 296.114 B, dos quais 199.411 B saem de um
// unico `agente-cientifico.md`. Somar so a finalidade normativa mais o sobrecusto fixo
// reportaria 9,5% do teto quando a medida por subtracao da 39,1% do MESMO teto — a mesma
// cegueira que este campo existe para acabar. (Sao 89,9% do bundle, outro denominador.)
//
// A repartição fica em `por_finalidade` de qualquer jeito, entao quem discordar do corte
// refaz a conta com os numeros na mao — o que nao pode acontecer e o agregado nao existir.
function orcamentoDoPlano({ limite, taskBytes, rolePath, rendered, instructions, files, bytesPorCaminho }) {
  const porFinalidade = {};
  for (const file of files) porFinalidade[file.finalidade] = (porFinalidade[file.finalidade] || 0) + (bytesPorCaminho.get(file.caminho) || 0);
  const sobrecusto = {
    tarefa: taskBytes,
    papel_congelado: bytesPorCaminho.get(rolePath) || 0,
    manifesto_de_montagem: Buffer.byteLength(rendered),
    instrucoes: Buffer.byteLength(instructions),
  };
  const fontes = Object.values(porFinalidade).reduce((sum, value) => sum + value, 0);
  const fixo = Object.values(sobrecusto).reduce((sum, value) => sum + value, 0);
  const total = fontes + fixo;
  const naoEscolhido = total - (porFinalidade["fonte cientifica autoritativa"] || 0) - taskBytes;
  const pct = (valor) => Number(((100 * valor) / limite).toFixed(1));
  return {
    limite_bytes: limite,
    total_bytes: total,
    folga_bytes: limite - total,
    usado_pct: pct(total),
    nao_escolhido_bytes: naoEscolhido,
    nao_escolhido_pct: pct(naoEscolhido),
    por_finalidade: porFinalidade,
    sobrecusto_fixo: sobrecusto,
  };
}

function planContext(options) {
  const taskDir = path.resolve(options.taskDir || "");
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const ownershipPath = path.resolve(options.ownershipPath || path.join(projectRoot, "research", "migracao", "propriedade.md"));
  const output = path.resolve(options.output || path.join(taskDir, "manifesto-montagem.md"));
  if (!options.taskDir || output !== path.join(taskDir, "manifesto-montagem.md")) throw bundleError("INVALID_PATH", "O plano deve ser <tarefa>/manifesto-montagem.md.");
  const taskPath = path.join(taskDir, "tarefa.md"), task = textFile(taskPath, "tarefa.md"), taskParsed = parseMarkdownFile(taskPath);
  const taskId = String(taskParsed.metadata?.tarefa_id || ""), role = String(options.role || taskParsed.metadata?.papel || "");
  if (!taskId || !role) throw bundleError("INVALID_TASK", "tarefa_id e papel sao obrigatorios.");
  const ownership = validateOwnership(parseOwnershipFile(ownershipPath), projectRoot), records = ownershipByEntity(ownership);
  const byPath = new Map(ownership.records.map((record) => [authoritativePath(record), record]));
  const requestedEntities = [...new Set([...(options.includeCore === false ? [] : CORE_ENTITIES), ...(options.entities || [])])];
  const queue = [];
  const unresolved = [], exclusions = [], files = [], seen = new Set();
  // Paralelo a `files` porque a tabela do manifesto nao carrega bytes e `parseAssemblyManifest`
  // le colunas por posicao: acrescentar uma quebraria o round-trip. O tamanho ja foi lido em
  // `textFile`; guardar aqui custa um Map e evita reler o disco para fechar o orcamento.
  const bytesPorCaminho = new Map();
  for (const entity of requestedEntities) {
    const record = records.get(entity);
    // Ausencia do manifesto e RESOLUCAO, nao falha: a entidade permanece legada, e para claim
    // legado o portador autoritativo — o `brain/REGISTRY.md` da raiz legada — ja entra no bundle como
    // entidade-nucleo. Pedir `--entities C-020` nao acrescenta arquivo nenhum; o enunciado ja
    // esta congelado ali. Antes disto, a ausencia bloqueava a montagem inteira e nenhuma tarefa
    // que tocasse claim fora do manifesto podia ser montada — medido em T-032, decidido em
    // OP-025 a favor do §0.1 do papel `agente-cientifico`.
    //
    // Fica registrado em `exclusions`, e nao em silencio: o executor precisa saber que aquela
    // entidade veio pelo nucleo e nao por arquivo proprio, senao le a ausencia de linha na
    // tabela de arquivos como esquecimento da montagem.
    if (!record) {
      if (options.includeCore === false) {
        unresolved.push({ referencia: entity, motivo: "entidade ausente do manifesto e nucleo legado excluido da montagem" });
        continue;
      }
      exclusions.push({ caminho: entity, motivo: "entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo)" });
      continue;
    }
    const sourcePath = authoritativePath(record);
    if (!sourcePath) { unresolved.push({ referencia: entity, motivo: "entidade sem caminho autoritativo" }); continue; }
    queue.push({ entity, path: sourcePath, purpose: "fonte cientifica autoritativa" });
  }
  const liveRole = resolverPapel(role);
  const rolePath = `research/governanca/papeis/${liveRole}.md`;
  for (const sourcePath of [...NORMATIVE_PATHS, rolePath, ...ferramentasDoPapel(projectRoot, rolePath)]) {
    const absolute = resolveWithin(projectRoot, sourcePath, "norma");
    if (!fs.existsSync(absolute)) { exclusions.push({ caminho: sourcePath, motivo: "norma ou papel ausente" }); continue; }
    const metadata = parseMarkdownFile(absolute).metadata;
    if (!metadata?.id) { exclusions.push({ caminho: sourcePath, motivo: "norma sem ID" }); continue; }
    queue.push({ entity: String(metadata.id), path: sourcePath, purpose: "perfil normativo e papel" });
  }
  while (queue.length) {
    const item = queue.shift();
    if (seen.has(item.path)) continue;
    seen.add(item.path);
    // T-328: caminho de ledger sob raiz legada (`fontes-legadas/x`) resolve para a morada atual do arquivo. A linha do manifesto
    // continua dizendo o caminho DO LEDGER (OP-363: o manifesto repete a origem declarada; linha antiga do ledger nao se reescreve);
    // `build` resolve o mesmo caminho pelo mesmo alias, e a morada real fica em `resolved_path` da prova de contexto.
    const alias = resolverAliasLegado(projectRoot, item.path);
    const absolute = alias ? alias.file : resolveWithin(projectRoot, item.path, "fonte de contexto");
    if (!fs.existsSync(absolute)) { exclusions.push({ caminho: item.path, motivo: "arquivo ausente" }); continue; }
    const source = textFile(absolute, item.path);
    files.push({ entidade: item.entity, caminho: item.path, sha256: source.sha256, finalidade: item.purpose, origem_estado: item.originState || "" });
    bytesPorCaminho.set(item.path, source.bytes);
    for (const dependency of requireRelativos(projectRoot, item.path, source.text)) {
      if (seen.has(dependency)) continue;
      const dependencyAbsolute = resolveWithin(projectRoot, dependency, "dependencia de codigo");
      const metadata = parseMarkdownFile(dependencyAbsolute).metadata;
      const artifact = artefatoOutboxConcluida(projectRoot, dependency);
      if (!metadata?.id && !partesLegadas(dependency) && !artifact) {
        unresolved.push({ referencia: dependency, motivo: `require relativo de ${item.path} sem research-meta` });
        continue;
      }
      queue.push({ entity: String(metadata?.id || `artefato:${dependency}`), path: dependency, purpose: `dependencia estatica de ${item.path}`, originState: artifact?.mutable ? artifact.producerState : "" });
    }
    for (const linked of linkedPaths(source.text)) {
      if (seen.has(linked)) continue;
      const linkedAbsolute = resolveWithin(projectRoot, linked, "Wikilink");
      if (!fs.existsSync(linkedAbsolute)) { unresolved.push({ referencia: linked, motivo: "Wikilink sem arquivo" }); continue; }
      const record = byPath.get(linked);
      const artifact = artefatoOutboxConcluida(projectRoot, linked);
      if (artifact) {
        const metadata = parseMarkdownFile(linkedAbsolute).metadata;
        queue.push({ entity: String(metadata?.id || `artefato:${linked}`), path: linked, purpose: `Wikilink de ${item.path}`, originState: artifact.mutable ? artifact.producerState : "" });
      } else if (record) queue.push({ entity: record.entidade, path: linked, purpose: `Wikilink de ${item.path}` });
      else {
        const metadata = linked.startsWith("research/") ? parseMarkdownFile(linkedAbsolute).metadata : null;
        if (metadata?.id) queue.push({ entity: String(metadata.id), path: linked, purpose: `Wikilink normativo de ${item.path}` });
        else unresolved.push({ referencia: linked, motivo: "Wikilink sem propriedade registrada" });
      }
    }
  }
  // So agora `files` contem tambem artefatos descobertos por Wikilink/require. Cruzar antes
  // deste ponto era exatamente a janela em que um resultado terminal entrava sem o parecer
  // aberto contra a tarefa produtora sequer ser nomeado ao executor (OP-483).
  const cruzamento = cruzarRegistro(projectRoot, entidadesDoCruzamento(options.entities || [], files));
  const taskInstructions = section(taskParsed.body, "Instrucoes") || section(taskParsed.body, "Instruções");
  const instructions = [taskInstructions, "Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria."].filter(Boolean).join("\n\n");
  const outbox = (options.outbox || ["resultado.md"]).map((item, index) => validRelative(item, `outbox[${index}]`));
  const outboxOpcional = [...new Set([...saidasDoPapel(projectRoot, rolePath), ...saidasDoContrato(taskParsed.body), ...companheirosDeLog(outbox)])]
    .filter((nome) => !outbox.includes(nome));
  if (unresolved.length && options.allowUnresolved !== true) {
    const error = bundleError("CONTEXT_UNRESOLVED", `O contexto automatico possui ${unresolved.length} referencia(s) nao resolvida(s).`);
    error.unresolved = unresolved;
    throw error;
  }
  const rendered = renderAssemblyManifest({ taskId, role, taskHash: task.sha256, taskContractHash: taskContractDigest(task.content), outbox, outboxOpcional, files, exclusions, unresolved, instructions, cruzamento });
  fs.writeFileSync(output, rendered, { encoding: "utf8", flag: options.overwrite ? "w" : "wx", mode: 0o600 });
  return { output, taskId, role, files: files.length, orcamento: orcamentoDoPlano({ limite: Number(options.maxBytes ?? DEFAULT_MAX_BYTES), taskBytes: task.bytes, rolePath, rendered, instructions, files, bytesPorCaminho }), exclusions, unresolvedReferences: unresolved };
}

function tableMd(headers, rows) {
  const escape = (value) => String(value ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
  return [`| ${headers.join(" | ")} |`, `|${headers.map(() => "---").join("|")}|`, ...rows.map((row) => `| ${headers.map((header) => escape(row[header])).join(" | ")} |`)].join("\n");
}

function mountContext(options) {
  const taskDir = path.resolve(options.taskDir || ""), projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const manifestPath = path.resolve(options.manifestPath || ""), ownershipPath = path.resolve(options.ownershipPath || path.join(projectRoot, "research", "migracao", "propriedade.md"));
  const output = path.resolve(options.output || path.join(taskDir, "bundle")); const maxBytes = Number(options.maxBytes ?? DEFAULT_MAX_BYTES);
  if (!options.taskDir || !options.manifestPath || !Number.isInteger(maxBytes) || maxBytes <= 0) throw bundleError("INVALID_ARGUMENT", "taskDir, manifestPath e maxBytes valido sao obrigatorios.");
  if (output !== path.join(taskDir, "bundle")) throw bundleError("INVALID_PATH", "Bundle deve ser publicado em <tarefa>/bundle.");
  const task = textFile(path.join(taskDir, "tarefa.md"), "tarefa.md"), taskMeta = parseMarkdownFile(path.join(taskDir, "tarefa.md")).metadata;
  const spec = parseAssemblyManifest(manifestPath);
  if (taskMeta.tarefa_id !== spec.meta.tarefa_id || taskMeta.papel !== spec.meta.papel) throw bundleError("HASH_MISMATCH", "Tarefa/papel divergem do manifesto.");
  const liveContractHash = taskContractDigest(task.content);
  if (spec.meta.tarefa_contrato_sha256) {
    if (spec.meta.tarefa_contrato_sha256 !== liveContractHash) throw bundleError("HASH_MISMATCH", "Contrato da tarefa diverge do manifesto.");
  } else if (task.sha256 !== spec.meta.tarefa_sha256) {
    // Manifestos anteriores ao pin de contrato guardam apenas o hash da fotografia. Se a
    // máquina mudou estado_operacional/atualizado_em depois do plano, a fotografia congelada
    // no bundle prova qual arquivo gerou aquele hash e permite comparar o contrato, sem
    // afrouxar objetivo, instruções, papel ou critério de morte (OP-486, portão 1).
    const snapshotPath = path.join(taskDir, "bundle", "tarefa.md");
    if (!fs.existsSync(snapshotPath)) throw bundleError("HASH_MISMATCH", "Tarefa/hash divergem do manifesto e a fotografia antiga do bundle nao existe.");
    const snapshot = textFile(snapshotPath, "fotografia da tarefa no bundle");
    if (snapshot.sha256 !== spec.meta.tarefa_sha256 || taskContractDigest(snapshot.content) !== liveContractHash) {
      throw bundleError("HASH_MISMATCH", "Tarefa/hash divergem do manifesto e o contrato da fotografia antiga nao coincide com a tarefa viva.");
    }
  }
  const ownership = validateOwnership(parseOwnershipFile(ownershipPath), projectRoot);
  const sources = resolveSources(spec, projectRoot, ownership);
  validarFechoDependencias(spec, sources, projectRoot);
  const manifestSource = textFile(manifestPath, "manifesto de montagem"), ownershipSource = textFile(ownershipPath, "manifesto de propriedade");
  const liveRole = resolverPapel(spec.meta.papel), rolePath = `research/governanca/papeis/${liveRole}.md`;
  const roleSource = textFile(resolveWithin(projectRoot, rolePath, "papel integral"), rolePath);
  // `ownershipSource` sai da soma de `totalBytes` porque ele e lido para VALIDAR, nao para
  // entregar: nenhuma linha copia `ownershipSource` para o bundle — so `sources.resolved` vai
  // para `arquivos/`. O que ele produz e o `sha256` do hash-pin em `prova-contexto.md`.
  //
  // ATENCAO, e a justificativa original errava exatamente aqui: isso NAO quer dizer que
  // `propriedade.md` fique fora do bundle. Ele pode ser — e frequentemente e — FONTE
  // SELECIONADA pelo plano, e ai entra por `sources` como qualquer outra. Medido no bundle real
  // de T-042 em 2026-08-16: `research.migracao.propriedade.v1` esta na tabela de Arquivos do
  // manifesto de montagem, o arquivo esta em `bundle/arquivos/research/migracao/propriedade.md`,
  // e ocupa 181.935 dos 387.742 bytes de `arquivos/` — 47% de tudo que o bundle entrega.
  //
  // Logo o que foi removido era CONTAGEM DUPLA, e nao contagem legitima: quando `propriedade.md`
  // e fonte, ele somava uma vez por `sources` e outra por `ownershipSource`. Quando NAO e fonte,
  // ele de fato nao e entregue, e nao contar tambem esta certo. Os dois casos fecham — mas pelo
  // motivo da contagem dupla, nao pelo motivo declarado antes.
  //
  // A distincao importa para quem ler isto depois: acreditar que `propriedade.md` nunca chega ao
  // bundle levaria a concluir que o executor nunca o ve, e ele ve.
  //
  // Medido em 2026-08-15 (OP-095): `propriedade.md` estava em 181.935 B (18,2% do teto de
  // 1.000.000 B) — acima dos 168.024 B que a propria OP-095 tinha medido horas antes, prova de
  // que o arquivo cresce por rotina e nao pelo lote de nenhuma tarefa especifica.
  const totalBytes = task.bytes + roleSource.bytes + manifestSource.bytes + Buffer.byteLength(spec.instructions) + sources.resolved.reduce((sum, item) => sum + item.bytes, 0);
  if (totalBytes > maxBytes) throw bundleError("CONTEXT_TOO_LARGE", `Contexto exige ${totalBytes} bytes, acima de ${maxBytes}; nenhum conteudo foi truncado.`);
  const bundleId = `bundle:${crypto.randomUUID()}`, assembledAt = new Date().toISOString();
  const contextBody = sources.resolved.map((item) => `## ${item.path}\n\n${item.text.trimEnd()}`).join("\n\n");
  const contextMd = mdFront({ id: `${bundleId}:contexto`, tipo_documento: "operacao.manifesto_contexto", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId }, `Contexto — ${taskMeta.tarefa_id}`, contextBody || "Nenhuma fonte resolvida foi incorporada.");
  const aliasesLegados = equivalenciasLegadasDoBundle(
    projectRoot,
    [task.text, roleSource.text, manifestSource.text, spec.instructions, ...sources.resolved.map((item) => item.text)],
    sources.resolved,
  );
  const equivalenciasLegadas = aliasesLegados.length
    ? ["## Equivalencias de caminhos legados", "", ...aliasesLegados.map((item) => `- \`${item.historicalPath}\` -> \`${item.actualPath}\` (sha256 \`${item.sha256}\`)`)].join("\n")
    : "";
  // OP-534/OP-538/OP-542: comparacao MECANICA entre `ENTRADAS POR CAMINHO` de `tarefa.md` e o
  // que a montagem de fato congelou. Nao bloqueia — decidir o que congelar continua sendo do
  // plano, nao desta comparacao — so torna nao-silenciosa a omissao que a tabela de Exclusoes
  // (que so registra exclusao POR DECISAO) deixava passar como "nada de fora".
  const naoCongeladas = entradasNaoCongeladas(task.text, sources);
  const proofBody = [
    // `ultimo_commit`/`data_ultimo_commit` (OP-153): proveniencia do FONTE congelado, nao do
    // documento base que o cita. Congelar o fonte atual so estabelece "o arquivo hoje faz X";
    // se a data aqui for POSTERIOR a data do documento base do claim, isso e sinal de alarme —
    // o numero publicado pode ter saido de uma versao anterior do arquivo, nao desta. A
    // comparacao com a data do documento base fica para quem le a prova (o montador nao
    // adivinha qual entidade e "documento base"); vazio quando o arquivo nao esta rastreado
    // pelo git (best-effort, `gitProvenance` nunca lanca).
    "## Fontes incorporadas", "", tableMd(["entidade", "path", "resolved_path", "origin", "origin_state", "manifest_sha256", "encoding", "raw_sha256", "raw_bytes", "frozen_sha256", "frozen_bytes", "ultimo_commit", "data_ultimo_commit"], sources.resolved.map((item) => ({ entidade: item.entity, path: item.path, resolved_path: item.actualPath, origin: item.origin, origin_state: item.producerState || "", manifest_sha256: item.sha256, encoding: item.encoding, raw_sha256: item.rawSha256, raw_bytes: item.rawBytes, frozen_sha256: item.frozenSha256, frozen_bytes: item.bytes, ultimo_commit: item.ultimoCommit || "", data_ultimo_commit: item.dataUltimoCommit || "" }))), "",
    "## Contabilidade do teto", "", tableMd(["componente", "bytes"], [
      { componente: "tarefa.md", bytes: task.bytes },
      { componente: "papel congelado", bytes: roleSource.bytes },
      { componente: "manifesto de montagem", bytes: manifestSource.bytes },
      { componente: "instrucoes", bytes: Buffer.byteLength(spec.instructions) },
      { componente: "fontes congeladas", bytes: sources.resolved.reduce((sum, item) => sum + item.bytes, 0) },
      { componente: "totalBytes comparado ao teto", bytes: totalBytes },
    ]), "",
    "## Exclusoes", "", tableMd(["caminho", "motivo"], sources.exclusions), "",
    "## Referencias nao resolvidas", "", tableMd(["referencia", "motivo"], sources.unresolved), "",
    ...(naoCongeladas.length ? [
      "## Entradas nomeadas na tarefa e nao congeladas", "",
      "> Comparacao mecanica contra `ENTRADAS POR CAMINHO` de `tarefa.md` (OP-534/OP-538/OP-542): presenca aqui nao e falha da montagem, e ausencia de decisao registrada — quem ler a prova de contexto decide se a omissao muda a conclusao.", "",
      tableMd(["caminho", "motivo"], naoCongeladas), "",
    ] : []),
    ...(spec.crossReferences.length ? [
      "## Registro que ja mediu estas entidades", "",
      "> Aviso de precedentes localizados pelo cruzamento do registro; presença aqui não é apoio nem veredito.", "",
      tableMd(["caminho", "entidades", "via", "titulo"], spec.crossReferences), "",
    ] : []),
    `Total comparado ao teto (\`totalBytes\`): ${totalBytes}. Limite: ${maxBytes}.`,
  ].join("\n");
  const proofMd = mdFront({ id: `${bundleId}:prova-contexto`, tipo_documento: "avaliacao.auditoria", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId, tarefa_sha256: task.sha256, tarefa_contrato_sha256: taskContractDigest(task.content), manifesto_propriedade_sha256: ownershipSource.sha256, contexto_sha256: sha256(contextMd) }, "Prova de contexto", proofBody);
  const roleMd = mdFront({ id: `${bundleId}:papel`, tipo_documento: "governanca.papel", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId, papel: spec.meta.papel, fonte_papel: rolePath, fonte_papel_sha256: roleSource.sha256 }, "Papel", `Papel autorizado: **${spec.meta.papel}**.\n\nFonte congelada integralmente de \`${rolePath}\`:\n\n${roleSource.text.trimEnd()}`);
  const instructionsMd = mdFront({ id: `${bundleId}:instrucoes`, tipo_documento: "operacao.briefing", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId }, "Instrucoes", `${spec.instructions}\n\n${equivalenciasLegadas}\n\n${REGRA_AFIRMACAO}\n\n${REGRA_CRITERIO_MORTE}\n\n${REGRA_TRANSFERENCIA}`);
  const manifestMd = mdFront({ id: bundleId, tipo_documento: "operacao.manifesto_contexto", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId, assembled_at: assembledAt, tarefa_id: taskMeta.tarefa_id, papel: spec.meta.papel, limite_bytes: maxBytes }, "Manifesto do bundle", `## Componentes\n\n- tarefa.md\n- papel.md\n- instrucoes.md\n- contexto.md\n- prova-contexto.md\n- manifesto.md\n- arquivos/\n- outbox/\n\n## Outbox permitida\n\n${marcar(spec.outbox, spec.outboxOpcional || [])}`);
  // OP-179: este manifesto mora DENTRO do bundle, mas descreve a outbox irma do bundle.
  // Sem nomear o destino, o executor de T-055 escreveu em bundle/outbox/ e a validacao leu
  // a outbox real como vazia. A copia congelada e somente leitura; a entrega fica na pasta
  // da tarefa, que e exatamente o destino retornado por validateOutboxWrite.
  const outboxManifest = mdFront(
    { id: `${bundleId}:outbox`, tipo_documento: "operacao.manifesto_contexto", estado_documental: "ativo", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId },
    "Outbox permitida",
    `> Grave cada saida em \`<pasta-da-tarefa>/outbox/<caminho-listado>\`. Esta pasta \`bundle/outbox/\` e uma copia congelada somente para leitura; escrever nela nao entrega o artefato.\n\n${marcar(spec.outbox, spec.outboxOpcional || [])}`,
  );
  const temporary = `${output}.tmp-${crypto.randomUUID()}`; fs.mkdirSync(temporary);
  try {
    write(path.join(temporary, "tarefa.md"), task.content); write(path.join(temporary, "papel.md"), roleMd); write(path.join(temporary, "instrucoes.md"), instructionsMd); write(path.join(temporary, "contexto.md"), contextMd); write(path.join(temporary, "prova-contexto.md"), proofMd); write(path.join(temporary, "manifesto.md"), manifestMd);
    fs.mkdirSync(path.join(temporary, "arquivos")); fs.mkdirSync(path.join(temporary, "outbox")); write(path.join(temporary, "outbox", "MANIFESTO.md"), outboxManifest);
    for (const source of sources.resolved) write(resolveWithin(path.join(temporary, "arquivos"), source.path, "destino congelado"), source.content);
    if (fs.existsSync(output)) { if (fs.readdirSync(output).length) throw bundleError("OUTPUT_EXISTS", "Diretorio bundle nao esta vazio."); fs.rmdirSync(output); }
    fs.renameSync(temporary, output);
  } catch (error) { fs.rmSync(temporary, { recursive: true, force: true }); throw error; }
  return { output, bundleId, totalBytes, sources: sources.resolved.map((item) => ({ entity: item.entity, path: item.path, origin: item.origin, sha256: item.sha256, frozenSha256: item.frozenSha256, encoding: item.encoding })), exclusions: sources.exclusions, unresolvedReferences: sources.unresolved, outbox: spec.outbox };
}

function validateOutboxWrite(bundlePath, relative) {
  const allowed = lerAllowlist(parseMarkdownFile(path.join(path.resolve(bundlePath), "outbox", "MANIFESTO.md")).body);
  const normalized = validRelative(relative, "saida");
  const matches = (policy) => {
    if (!policy.includes("*")) return policy === normalized;
    const escaped = policy.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace("*", "[^/]+");
    return new RegExp(`^${escaped}$`, "i").test(normalized);
  };
  if (!allowed.some((a) => matches(a.nome))) throw bundleError("OUTBOX_DENIED", `Saida nao autorizada: ${normalized}`);
  return resolveWithin(path.join(path.dirname(path.resolve(bundlePath)), "outbox"), normalized, "saida");
}
function parseFlags(argv) { const [command, ...rest] = argv, flags = {}; for (let i = 0; i < rest.length; i += 2) { if (!rest[i]?.startsWith("--") || rest[i + 1] === undefined) throw bundleError("INVALID_ARGUMENT", "Flags invalidas."); flags[rest[i].slice(2)] = rest[i + 1]; } return { command, flags }; }
function main(argv = process.argv.slice(2)) { const { command, flags } = parseFlags(argv); let result; const common = { taskDir: flags["task-dir"], projectRoot: flags["project-root"], ownershipPath: flags.ownership, entities: flags.entities ? flags.entities.split(",").filter(Boolean) : [], outbox: flags.outbox ? flags.outbox.split(",").filter(Boolean) : undefined, maxBytes: flags["max-bytes"] ? Number(flags["max-bytes"]) : undefined }; if (command === "plan") result = planContext({ ...common, output: flags.output }); else if (command === "assemble") { const plan = planContext(common); const bundle = mountContext({ taskDir: common.taskDir, projectRoot: common.projectRoot, manifestPath: plan.output, ownershipPath: common.ownershipPath, maxBytes: flags["max-bytes"] ? Number(flags["max-bytes"]) : undefined }); result = { plan, bundle }; } else if (command === "build") result = mountContext({ taskDir: flags["task-dir"], projectRoot: flags["project-root"], manifestPath: flags.manifest, ownershipPath: flags.ownership, output: flags.output, maxBytes: flags["max-bytes"] ? Number(flags["max-bytes"]) : undefined }); else if (command === "refresh") result = refreshManifest({ manifestPath: flags.manifest, projectRoot: flags["project-root"] }); else if (command === "validate-outbox") result = { path: validateOutboxWrite(flags.bundle, flags.path) }; else throw bundleError("INVALID_ARGUMENT", "Uso: montar-contexto.js plan|assemble|build|refresh|validate-outbox."); process.stdout.write(`${JSON.stringify(result, null, 2)}\n`); }

module.exports = { artefatoOutboxConcluida, CORE_ENTITIES, cruzarRegistro, DEFAULT_MAX_BYTES, entidadesDoCruzamento, entradasNaoCongeladas, entradasPorCaminhoDaTarefa, ferramentasDoPapel, lerAllowlist, mountContext, planContext, refreshManifest, requireRelativos, saidasDoContrato, saidasDoPapel, sha256, textFileForTest: textFile, validarFechoDependencias, validateOutboxWrite };
if (require.main === module) { try { main(); } catch (error) { process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`); process.exitCode = 1; } }
