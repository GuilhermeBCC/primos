#!/usr/bin/env node
// research-meta
// id: research.ferramentas.guardas-superficie
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
"use strict";

// Guardas de codigo para a norma de superficies de `FONTES-E-ESCRITA.md` (T-242; OP-907, OP-909).
// Ate aqui as secoes 7.6, 8.4 e 9.5 da norma diziam, cada uma, "nao ha guarda de codigo": o
// bloco do dono em OBJETIVOS.md, a raiz `fontes/fontes-tNNN/` e as notas datadas em `artigos/` so
// existiam no rito. Este modulo e a guarda. Destino instalado: research/ferramentas/.
//
// NAO e parte de `validar.js` (nivel 3, `ARQUIVOS_N3` de `catraca-normativa.js`): quem o liga ao
// preflight e o script `research:preflight` de `package.json`. Ver resultado.md de T-242.
//
// O que cada guarda consegue e NAO consegue (declarado, nao omitido):
//  (a) bloco do dono: compara o sha256 do bloco com o PINO gravado no historico. Pino so vale se
//      a ultima entrada que traz pino for da criacao ou de papel `dono` com origem `dono`. NAO
//      impede um agente de forjar a linha "dono": a guarda fecha a edicao silenciosa, nao a
//      falsificacao do historico (esta continua sendo rito e revisao).
//  (b) fontes/fontes-tNNN (T-328: antes na raiz do projeto): NNN tem de ter tarefa; o ator do sidecar tem de ser quem entrou em
//      `montando_contexto` em T-NNN; o sidecar tem de ser conforme; so ha copia verbatim.
//      NAO prova que a copia e verbatim da FONTE (isso exigiria refazer o download/`git show`):
//      prova que ela e verbatim do SIDECAR (bytes, sha256) e que o sidecar nao mudou depois do
//      historico. `ator` e declarado no proprio sidecar; um agente que copie o nome de outro ator passa.
//  (c) artigos/: nota datada exige `<arquivo>.log.md` com criacao + extensao e o digest da
//      ultima entrada igual ao do arquivo. NAO le o texto da nota nem confere que o resto do
//      artigo ficou intacto.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseMarkdownFile } = require("./metadata");
const { readEntries } = require("./historico");
// T-328: raizes de fonte moram sob `fontes/`; lib/legado.js e o ponto unico do padrao e da compatibilidade.
const { NOME_COPIA_CONGELADA, foraDoPadraoDeFontes, raizesDeCopiaCongelada, resolverCompat } = require("../../lib/legado.js");

// Excecao historica nomeada, FONTES-E-ESCRITA.md secao 8 item 1: conteudo misto e sidecars
// gravados por T-231 (nao por T-225). Nao e modelo, e nao se estende por analogia: a lista tem UM nome, comparado
// por igualdade exata, e vale so para o filho `fontes/fontes-t225` (T-328 moveu a pasta, nao a excecao).
const EXCECOES_FONTES_T = new Set(["fontes-t225"]);
// Nome da pasta sob `fontes/` (regex ancorada de lib/legado.js); o padrao do CAMINHO e `fontes/fontes-tNNN`.
const RAIZ_FONTE = NOME_COPIA_CONGELADA;
const OBJETIVOS = "research/objetivos/OBJETIVOS.md";
const OBJETIVOS_LOG = "research/objetivos/OBJETIVOS.log.md";
const MARC_INICIO = "<!-- inicio-texto-do-dono -->";
const MARC_FIM = "<!-- fim-texto-do-dono -->";
const PINO = /sha256 do bloco ([0-9a-f]{16,64})\b/;
const NOTA_ARTIGO = /^[ \t]*(?:%|<!--)[ \t]*-*[ \t]*nota datada[ \t]+T-\d+/m;
const EXT_ARTIGO = new Set([".tex", ".md", ".txt", ".bib", ".rst"]);
const TETO_ARTIGO = 8 * 1024 * 1024;

const sha256 = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex");
const rotulo = (root, file) => path.relative(root, file).replace(/\\/g, "/");

function linhas(root, historyPath) {
  try {
    return readEntries(historyPath).map((c) => ({
      numero: Number(c[0]), data: c[1], papel: c[2], origem: c[3], tipo: c[4], motivo: c[5], digest: c[6],
    }));
  } catch { return null; }
}

function listarArquivos(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const alvo = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listarArquivos(alvo));
    else if (e.isFile()) out.push(alvo);
  }
  return out;
}

// ---- (a) bloco do dono ------------------------------------------------------------------

// Bloco = linhas estritamente entre as duas linhas-marcador, juntas por LF. E a definicao com a
// qual o sha256 `ae711cce8a0674f0…` da entrada 1 de OBJETIVOS.log.md foi gravado (conferido).
function blocoDoDono(texto) {
  const ls = texto.replace(/\r\n/g, "\n").split("\n");
  const ini = ls.reduce((a, l, i) => (l.trim() === MARC_INICIO ? [...a, i] : a), []);
  const fim = ls.reduce((a, l, i) => (l.trim() === MARC_FIM ? [...a, i] : a), []);
  if (ini.length !== 1 || fim.length !== 1) return { erro: `marcadores do bloco do dono: ${ini.length} de inicio e ${fim.length} de fim (esperado 1 e 1)` };
  if (ini[0] >= fim[0]) return { erro: "marcador de fim do bloco do dono antes do de inicio" };
  return { bloco: ls.slice(ini[0] + 1, fim[0]).join("\n") };
}

function conferirBlocoDoDono(root, issues) {
  const arq = path.join(root, ...OBJETIVOS.split("/"));
  const log = path.join(root, ...OBJETIVOS_LOG.split("/"));
  if (!fs.existsSync(arq)) { issues.push(`${OBJETIVOS}: ausente (bloco do dono sem guarda possivel)`); return 0; }
  const r = blocoDoDono(fs.readFileSync(arq, "utf8"));
  if (r.erro) { issues.push(`${OBJETIVOS}: ${r.erro}`); return 0; }
  const digest = sha256(Buffer.from(r.bloco, "utf8"));
  const rows = fs.existsSync(log) ? linhas(root, log) : null;
  if (!rows) { issues.push(`${OBJETIVOS_LOG}: ausente ou ilegivel`); return 1; }
  const comPino = rows.filter((x) => PINO.test(x.motivo));
  if (!comPino.length) { issues.push(`${OBJETIVOS_LOG}: nenhuma entrada traz 'sha256 do bloco <hex>' — bloco do dono sem pino`); return 1; }
  const ultima = comPino[comPino.length - 1];
  const pino = ultima.motivo.match(PINO)[1];
  const papel = ultima.papel.trim().toLowerCase();
  const origemDono = /\bdono\b/i.test(ultima.origem);
  const baseline = ultima.numero === 1 && ultima.tipo === "criacao";
  if (!baseline && !(papel === "dono" && origemDono)) {
    issues.push(`${OBJETIVOS_LOG}: o pino mais recente do bloco do dono (entrada ${ultima.numero}) foi gravado por papel '${ultima.papel}' / origem '${ultima.origem}' — so a criacao (entrada 1) ou papel 'dono' com origem 'dono' fixa o bloco (FLUXO.md secao 10, Objetivos)`);
  }
  if (!digest.startsWith(pino)) {
    issues.push(`${OBJETIVOS}: o bloco do dono mudou — sha256 ${digest.slice(0, 16)}… difere do pino ${pino} da entrada ${ultima.numero} de ${OBJETIVOS_LOG}; so o dono altera o bloco, e a alteracao entra no historico com papel 'dono'`);
  }
  return 1;
}

// ---- (b) fontes-tNNN --------------------------------------------------------------------

function atoresDeMontagem(root, tarefa) {
  const dir = path.join(root, "research", "tarefas", tarefa, "eventos");
  const atores = new Set();
  if (!fs.existsSync(dir)) return atores;
  for (const nome of fs.readdirSync(dir).filter((n) => n.endsWith(".md"))) {
    try {
      const m = parseMarkdownFile(path.join(dir, nome)).metadata || {};
      if (m.estado_destino === "montando_contexto" && m.ator) atores.add(String(m.ator));
    } catch { /* evento ilegivel: o portao de tarefas ja o acusa */ }
  }
  return atores;
}

const REFERENCIA_VALIDA = [
  /https?:\/\/\S+/i,
  /git show [0-9a-f]{40}[\^~0-9]*:\S+/i,
  /git cat-file [^\n]*[0-9a-f]{40}/i,
];

function conferirRaizFonte(root, nome, issues) {
  const base = path.join(root, "fontes", nome);
  const tarefa = `T-${nome.replace(/^fontes-t/, "")}`;
  const montadores = atoresDeMontagem(root, tarefa);
  if (!fs.existsSync(path.join(root, "research", "tarefas", tarefa))) {
    issues.push(`fontes/${nome}/: sem tarefa ${tarefa} em research/tarefas — NNN e a tarefa que cria a raiz (FLUXO.md secao 10, Copia congelada)`);
  } else if (!montadores.size) {
    issues.push(`fontes/${nome}/: ${tarefa} nao tem evento de entrada em montando_contexto — nao ha ator de etapa 0 para a raiz`);
  }
  const todos = listarArquivos(base);
  const conjunto = new Set(todos.map((f) => path.resolve(f)));
  const ehSidecar = (f) => f.endsWith(".meta.md");
  const ehHistorico = (f) => {
    if (!f.endsWith(".log.md")) return false;
    const alvo = f.slice(0, -".log.md".length);
    // historico de .md copiado (`x.log.md` -> `x.md`) ou de sidecar (`x.md.meta.log.md` -> `x.md.meta.md`)
    return conjunto.has(path.resolve(`${alvo}.md`)) && !conjunto.has(path.resolve(`${f}.meta.md`));
  };
  for (const f of todos) {
    if (ehHistorico(f)) continue;
    const r = rotulo(root, f);
    if (ehSidecar(f)) { conferirSidecar(root, f, tarefa, montadores, issues); continue; }
    if (!conjunto.has(path.resolve(`${f}.meta.md`))) {
      issues.push(`${r}: arquivo sem sidecar em fontes/${nome}/ — so copia verbatim com sidecar entra na raiz; script, saida e extrato do projeto nao entram (FLUXO.md secao 10, Copia congelada)`);
    }
  }
}

function conferirSidecar(root, sidecar, tarefa, montadores, issues) {
  const r = rotulo(root, sidecar);
  const alvo = sidecar.slice(0, -".meta.md".length);
  if (!fs.existsSync(alvo)) return; // sidecar orfao: validar.js ja acusa
  let m;
  try { m = parseMarkdownFile(sidecar).metadata || {}; } catch (e) { issues.push(`${r}: sidecar ilegivel (${e.message})`); return; }
  const bytes = fs.readFileSync(alvo);
  if (!/^[0-9a-f]{64}$/.test(String(m.alvo_sha256 || ""))) issues.push(`${r}: sem 'alvo_sha256' valido`);
  else if (sha256(bytes) !== String(m.alvo_sha256)) issues.push(`${rotulo(root, alvo)}: a copia nao e verbatim do sidecar — sha256 ${sha256(bytes).slice(0, 16)}… difere do alvo_sha256`);
  if (String(m.alvo_bytes) !== String(bytes.length)) issues.push(`${r}: 'alvo_bytes' (${m.alvo_bytes}) difere do tamanho da copia (${bytes.length})`);
  if (String(m.tarefa_id || "") !== tarefa) issues.push(`${r}: 'tarefa_id' (${m.tarefa_id || "ausente"}) difere da tarefa dona da raiz (${tarefa}) — tarefa posterior nao acrescenta arquivo a raiz alheia`);
  if (String(m.gerado_por || "") !== "agente-cientifico") issues.push(`${r}: 'gerado_por' deve ser 'agente-cientifico' (etapa 0), veio '${m.gerado_por || "ausente"}'`);
  if (!m.ator) issues.push(`${r}: sem 'ator' — nao ha como conferir quem criou a copia`);
  else if (montadores.size && !montadores.has(String(m.ator))) issues.push(`${r}: 'ator' ${m.ator} nao entrou em montando_contexto de ${tarefa} (montadores: ${[...montadores].join(", ")}) — a copia foi criada por ator diferente da tarefa da raiz`);
  const ref = String(m.fonte_referencia || "");
  if (!ref.trim()) issues.push(`${r}: sem 'fonte_referencia' (URL, ou comando de recuperacao com commit por extenso)`);
  else if (!REFERENCIA_VALIDA.some((re) => re.test(ref))) issues.push(`${r}: 'fonte_referencia' nao e URL nem 'git show <commit de 40 hex>:<caminho>'`);
  // Historico do sidecar: o sidecar nao muda de byte sem entrada nova; correcao de copia e nova raiz.
  const log = `${sidecar.slice(0, -3)}.log.md`;
  const rows = fs.existsSync(log) ? linhas(root, log) : null;
  if (!rows || !rows.length) { issues.push(`${r}: sem historico '${path.basename(log)}' legivel`); return; }
  if (rows.some((x) => x.tipo === "correcao")) issues.push(`${rotulo(root, log)}: entrada 'correcao' num sidecar de copia verbatim — os bytes sao imutaveis, correcao e nova copia em nova raiz (secao 8 item 5)`);
  const ultima = rows[rows.length - 1];
  if (/^[0-9a-f]{12}$/.test(ultima.digest) && sha256(fs.readFileSync(sidecar)).slice(0, 12) !== ultima.digest) {
    issues.push(`${r}: o sidecar mudou depois da ultima entrada do historico (digest_depois ${ultima.digest}) — editar alvo_sha256 e o gesto que esconde troca de bytes`);
  }
}

function conferirFontesExternas(root, issues) {
  if (!fs.existsSync(root)) return 0;
  // T-328: so o padrao `fontes/fontes-tNNN` e reconhecido. `fontes/<outra-coisa>/` e `fontes-tNNN/` na raiz do projeto
  // (lugar antigo) reprovam aqui, e nao passam em silencio por nao casar o padrao.
  for (const achado of foraDoPadraoDeFontes(root)) issues.push(`${achado.caminho}/: ${achado.motivo} (FLUXO.md secao 10, Copia congelada)`);
  let raizes = 0;
  for (const dir of raizesDeCopiaCongelada(root)) {
    const nome = path.basename(dir);
    if (!RAIZ_FONTE.test(nome) || EXCECOES_FONTES_T.has(nome)) continue;
    raizes += 1;
    conferirRaizFonte(root, nome, issues);
  }
  return raizes;
}

// ---- (c) notas datadas em artigos/ ------------------------------------------------------

function companheiro(file) {
  return file.endsWith(".md") ? `${file.slice(0, -3)}.log.md` : `${file}.log.md`;
}

function conferirNotasEmArtigos(root, issues) {
  const dir = path.join(root, "artigos");
  const resumo = { varridos: 0, ignorados: 0, comNota: 0 };
  for (const f of listarArquivos(dir)) {
    if (f.endsWith(".log.md") || !EXT_ARTIGO.has(path.extname(f).toLowerCase())) continue;
    let texto;
    try {
      const b = fs.readFileSync(f);
      if (b.length > TETO_ARTIGO) { resumo.ignorados += 1; continue; }
      texto = new TextDecoder("utf-8", { fatal: true }).decode(b);
    } catch { resumo.ignorados += 1; continue; }
    resumo.varridos += 1;
    if (!NOTA_ARTIGO.test(texto)) continue;
    resumo.comNota += 1;
    const r = rotulo(root, f);
    const log = companheiro(f);
    const rl = rotulo(root, log);
    const rows = fs.existsSync(log) ? linhas(root, log) : null;
    if (!rows) { issues.push(`${r}: tem nota datada e nao tem historico companheiro '${path.basename(log)}' (FLUXO.md secao 10, artigos/)`); continue; }
    if (!rows.length) { issues.push(`${rl}: historico sem entradas`); continue; }
    if (rows[0].tipo !== "criacao") issues.push(`${rl}: a primeira entrada deve ser 'criacao' (estado anterior a regra)`);
    if (!rows.some((x) => x.tipo === "extensao")) issues.push(`${rl}: nenhuma entrada 'extensao' registra a nota datada de ${r}`);
    const ultima = rows[rows.length - 1];
    const atual = sha256(fs.readFileSync(f)).slice(0, 12);
    if (ultima.digest !== atual) issues.push(`${r}: mudou fora do historico — sha256 ${atual} difere do digest_depois ${ultima.digest} da ultima entrada de ${path.basename(log)}`);
  }
  return resumo;
}

// ---- (d) claims nativos -----------------------------------------------------------------

// T-300 (OP-1001): claim NATIVO e o dossie `research/evidencias/brain/C-NNN/evidencia.md` sem `legado_id`.
// Esta guarda so ACRESCENTA conferencia e torna VISIVEL, no preflight, o que o rito de
// `research/governanca/protocolos/claim-nativo.md` manda existir. Mora aqui e nao em `validar.js`
// porque `validar.js` e nivel 3 (`ARQUIVOS_N3` de `catraca-normativa.js`) — mesma razao desta
// ferramenta existir. LIMITE DECLARADO: confere PRESENCA e COERENCIA dos campos de proveniencia
// (arquivo existe, `alvo_entidade` bate, tres atores distintos), nao a verdade deles: o merito
// continua sendo do parecer e a conformidade do integrador. Dossie com `legado_id` (os 76 de hoje)
// continua sob `migracao-entidade.md` e so e conferido quanto a K1: o `legado_id` tem de bater com a
// pasta e o ID tem de existir no REGISTRY legado ou em propriedade.md (do contrario e nativo disfarcado).
// K2: o `conformidade_evento` tem de ser o evento de aceite (concluida) da tarefa de origem.
// T-304 (OP-1008): o `ator` do parecer apontado por `parecer_merito` tem de ser `ator_critico`, e o `ator` do evento tem de ser distinto de
// `ator_executor` e de `ator_critico`. Antes disso a separacao dos tres atores era conferida so entre tres campos de texto livre do dossie.
const CAMPOS_NATIVOS = ["origem_claim", "tarefa_origem", "parecer_merito", "conformidade_evento", "ator_executor", "ator_critico", "ator_criacao", "rascunho_sha256"];

function conferirClaimsNativos(root, issues) {
  const dir = path.join(root, "research", "evidencias", "brain");
  if (!fs.existsSync(dir)) return 0;
  // T-328: o REGISTRY legado mora em `fontes/fontes-legadas/brain/`; arvore ainda nao movida resolve pelo nome antigo.
  const registryPath = resolverCompat(root, "fontes-legadas/brain/REGISTRY.md").absoluto;
  const registry = fs.existsSync(registryPath) ? fs.readFileSync(registryPath, "utf8") : "";
  // leitura por linha de tabela, sem `propriedade.js`: o teste CLI de T-242 copia so tres modulos para a raiz temporaria
  const propriedadePath = path.join(root, "research", "migracao", "propriedade.md");
  const propriedade = fs.existsSync(propriedadePath) ? fs.readFileSync(propriedadePath, "utf8") : "";
  let nativos = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || !/^C-\d+$/.test(e.name)) continue;
    const arquivo = path.join(dir, e.name, "evidencia.md");
    if (!fs.existsSync(arquivo)) continue;
    let parsed;
    try { parsed = parseMarkdownFile(arquivo); } catch { continue; }
    const meta = parsed.metadata || {};
    if (meta.legado_id) {
      // K1: `legado_id` nao pode ser a porta dos fundos. Dossie que se diz legado tem de ter o ID na pasta,
      // no REGISTRY ou em propriedade.md; senao e um nativo disfarcado e sai da guarda sem prova nenhuma.
      const rl = `research/evidencias/brain/${e.name}/evidencia.md`;
      const noRegistry = new RegExp(`^\\| ${e.name} \\|`, "m").test(registry);
      const noManifesto = new RegExp(`^\\| ${e.name} \\|`, "m").test(propriedade);
      if (String(meta.legado_id) !== e.name) issues.push(`${rl}: legado_id ${meta.legado_id} difere da pasta ${e.name}`);
      if (!noRegistry && !noManifesto) issues.push(`${rl}: legado_id ${meta.legado_id} sem linha no REGISTRY legado nem em propriedade.md; dossie sem origem legada e nativo e paga o rito de claim-nativo.md`);
      continue;
    }
    nativos += 1;
    const n = e.name;
    const r = `research/evidencias/brain/${n}/evidencia.md`;
    // RC-T-304 achado 2: presenca = texto nao vazio. `parseYamlSubset` devolve `{}` (truthy) para chave sem valor, e um `ator_executor:` vazio
    // deixaria os cruzamentos de ator vacuosos.
    const textoNaoVazio = (v) => typeof v === "string" && v.trim() !== "";
    for (const campo of CAMPOS_NATIVOS) if (!textoNaoVazio(meta[campo])) issues.push(`${r}: claim nativo (sem legado_id) sem campo ${campo}`);
    if (meta.origem_claim && meta.origem_claim !== "nativa") issues.push(`${r}: origem_claim deve ser 'nativa'`);
    if (meta.id !== `EVD-A-BRAIN-${n}`) issues.push(`${r}: id deve ser EVD-A-BRAIN-${n}`);
    if (meta.alvo !== `[[research/evidencias/brain/${n}/evidencia.md#^A-BRAIN-${n}]]`) issues.push(`${r}: alvo deve ser a ancora do proprio dossie`);
    if (!new RegExp(`^\\^A-BRAIN-${n}\\s*$`, "m").test(parsed.body)) issues.push(`${r}: falta o block ID ^A-BRAIN-${n}`);
    if (new RegExp(`^\\| ${n} \\|`, "m").test(registry)) issues.push(`${r}: ${n} existe no REGISTRY legado; claim nativo nao reutiliza ID (dual-write)`);
    if (new RegExp(`^\\| ${n} \\|`, "m").test(propriedade)) issues.push(`${r}: ${n} tem linha em propriedade.md; claim nativo nao tem origem legada a declarar`);
    if (!new Set(["R3", "R4"]).has(String(meta.rigor))) issues.push(`${r}: rigor ${meta.rigor} nao entra na superficie canonica; claim nativo exige R3 ou R4, em qualquer estado_documental (revisor-integrador secao 5)`);
    const tarefa = String(meta.tarefa_origem || "");
    if (tarefa && !fs.existsSync(path.join(root, "research", "tarefas", tarefa, "tarefa.md"))) issues.push(`${r}: tarefa_origem ${tarefa} nao existe`);
    if (meta.conformidade_evento) {
      const ev = String(meta.conformidade_evento);
      if (!ev.startsWith(`research/tarefas/${tarefa}/eventos/`)) issues.push(`${r}: conformidade_evento deve estar em research/tarefas/${tarefa}/eventos/`);
      else if (!fs.existsSync(path.join(root, ev))) issues.push(`${r}: conformidade_evento ${ev} nao existe`);
      else {
        // K2: o evento tem de ser o de aceite (estado_destino concluida) DA tarefa de origem; o evento de criacao nao serve.
        let em = {};
        try { em = parseMarkdownFile(path.join(root, ev)).metadata || {}; } catch { /* ilegivel: cai nos achados abaixo */ }
        if (String(em.estado_destino) !== "concluida") issues.push(`${r}: conformidade_evento tem estado_destino '${em.estado_destino}'; o evento de aceite exige 'concluida'`);
        if (String(em.tarefa_id) !== tarefa) issues.push(`${r}: conformidade_evento tem tarefa_id '${em.tarefa_id}' diferente de tarefa_origem ${tarefa}`);
        // T-304 (OP-1008): o ATOR do evento de aceite, lido do proprio evento (nao do dossie), tem de ser distinto do executor e do
        // critico (condicao 4 de AGENTS.md 2.5). Nao se exige igualdade com `ator_criacao`: o contrato pede so a distincao.
        const atorEvento = em.ator === undefined || em.ator === null ? "" : String(em.ator);
        if (!atorEvento) issues.push(`${r}: conformidade_evento sem ator; a condicao 4 exige conferir o ator do evento de aceite contra ator_executor e ator_critico`);
        else {
          if (meta.ator_executor && atorEvento === String(meta.ator_executor)) issues.push(`${r}: ator do conformidade_evento (${atorEvento}) e o ator_executor; a condicao 4 exige ator distinto do executor`);
          if (meta.ator_critico && atorEvento === String(meta.ator_critico)) issues.push(`${r}: ator do conformidade_evento (${atorEvento}) e o ator_critico; a condicao 4 exige ator distinto do critico`);
        }
      }
    }
    if (meta.parecer_merito) {
      const pasta = path.join(root, "research", "revisoes");
      const candidatos = fs.existsSync(pasta) ? fs.readdirSync(pasta).filter((f) => f.startsWith(`${meta.parecer_merito}-`) && f.endsWith(".md") && !f.endsWith(".log.md")) : [];
      const doParecer = candidatos
        .map((f) => { try { return parseMarkdownFile(path.join(pasta, f)).metadata || {}; } catch { return {}; } })
        .filter((p) => p.id === meta.parecer_merito && p.alvo_entidade === tarefa);
      if (!doParecer.length) issues.push(`${r}: parecer_merito ${meta.parecer_merito} nao existe com alvo_entidade ${tarefa}`);
      // T-304 (OP-1008; RC-T-304 achado 1): o ator que assinou o parecer tem de ser o `ator_critico` declarado no dossie, e isso vale para
      // TODO parecer de mesmo id e alvo (`every`): medido, nenhum id de parecer se repete hoje (0 repetidos em 383 ids distintos), entao nao ha rodada legitima a tolerar,
      // e `some` deixaria um parecer do executor passar ao lado de um do critico. Limite declarado (achado 3): o `ator` e comparado como
      // texto cru (`String`), sem normalizar caixa nem tipo; lista ou caixa diferente em evento FORJADO escapa.
      else if (meta.ator_critico && !doParecer.every((p) => p.ator !== undefined && p.ator !== null && String(p.ator) === String(meta.ator_critico))) {
        issues.push(`${r}: ator_critico ${meta.ator_critico} difere do ator do parecer ${meta.parecer_merito} (${[...new Set(doParecer.map((p) => p.ator ?? "sem ator"))].join(", ")})`);
      }
    }
    const atores = [meta.ator_executor, meta.ator_critico, meta.ator_criacao].filter(Boolean);
    if (atores.length === 3 && new Set(atores).size !== 3) issues.push(`${r}: ator_executor, ator_critico e ator_criacao devem ser tres atores distintos`);
  }
  return nativos;
}

// ---- conjunto ----------------------------------------------------------------------------

function conferirSuperficies(projectRoot, issues = []) {
  const bloco = conferirBlocoDoDono(projectRoot, issues);
  const raizes = conferirFontesExternas(projectRoot, issues);
  const artigos = conferirNotasEmArtigos(projectRoot, issues);
  const nativos = conferirClaimsNativos(projectRoot, issues);
  return { ok: issues.length === 0, issues, bloco, raizes, artigos, nativos };
}

function main() {
  const root = path.resolve(__dirname, "..", "..");
  const r = conferirSuperficies(root, []);
  if (!r.ok) {
    console.error(`[SUPERFICIES] FALHOU (${r.issues.length} erro(s))`);
    r.issues.forEach((i) => console.error(`- ${i}`));
    return 1;
  }
  console.log(`[SUPERFICIES] PASSOU: bloco do dono ${r.bloco ? "conferido" : "nao conferido"}, ${r.raizes} raiz(es) fontes/fontes-tNNN (excecao historica: ${[...EXCECOES_FONTES_T].join(", ")}), artigos/ ${r.artigos.varridos} arquivo(s) texto varridos, ${r.artigos.ignorados} ignorado(s), ${r.artigos.comNota} com nota datada, ${r.nativos} claim(s) nativo(s) conferido(s)`);
  // T-318 (OP-1040): o gate TAP dos testes de quorum roda aqui, na segunda perna do preflight, porque as duas
  // linhas de package.json que ligam `research:testes-quorum` sao ancora de nivel 3 e nao mudam. A linha abaixo tambem.
  return require("./gate-testes-quorum.js").rodarEImprimir(root);
}

if (require.main === module) process.exitCode = main();

module.exports = {
  EXCECOES_FONTES_T, blocoDoDono, conferirBlocoDoDono, conferirFontesExternas, conferirNotasEmArtigos, conferirClaimsNativos, conferirSuperficies, main,
};
