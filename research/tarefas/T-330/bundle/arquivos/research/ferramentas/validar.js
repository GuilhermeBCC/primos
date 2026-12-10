// research-meta
// id: research.ferramentas.validar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-12-09
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { parseOwnershipFile, validateOwnership } = require("./propriedade");
const { findRetiredDatabaseArtifacts } = require("./artefatos-aposentados");
const { bloqueios, bloqueiosDoAlvo } = require("./revisao-critica");
const { readEntries: readHistoryEntries } = require("./historico");
// T-328: as raizes de fonte moram sob `fontes/`; o ponto unico de resolucao (e da compatibilidade com o
// nome antigo `fontes-legadas/` e `fontes-tNNN/`) e lib/legado.js, o mesmo que o resto das ferramentas usa.
const { foraDoPadraoDeFontes, raizesDeCopiaCongelada, resolverCompat } = require("../../lib/legado.js");
// T-176 — a catraca do nivel 3 do esquema de quorum graduado de `DEC-010`. Ate esta linha
// existir, `grep -n "AGENTS" research/ferramentas/validar.js` devolvia 3 ocorrencias, TODAS
// em comentario, e `grep -c "escalada-ao-dono\|DEC-009"` devolvia 0: nao havia guarda nenhuma
// contra afrouxar `AGENTS.md` 2.5, a lista fechada de `escalada-ao-dono.md` 1 ou `DEC-009` 5.
const { conferirCatraca } = require("./catraca-normativa");

const DOCUMENT_TYPES = new Set([
  ...["norma", "constituicao", "protocolo", "papel", "template", "decisao"].map((v) => `governanca.${v}`),
  ...["tarefa", "briefing", "fila", "estado", "roadmap", "log", "diario", "manifesto_contexto", "evento", "lease", "historico_arquivo"].map((v) => `operacao.${v}`),
  ...["pergunta", "objetivo", "hipoteses", "conjectura", "tese_argumentativa", "proposta", "pre_registro", "plano_estudo", "oportunidade", "lab", "proposta_trabalho", "execucao"].map((v) => `investigacao.${v}`),
  ...["definicoes", "modelo_teorico", "derivacao", "rascunho_demonstracao", "prova", "contraexemplo", "obstrucao_no_go"].map((v) => `formal.${v}`),
  ...["protocolo", "relatorio", "registro_execucao"].map((v) => `estudo.${v}`),
  ...["dossie", "dataset", "dados_entrada", "codigo", "workflow", "ambiente", "saida_bruta", "resultado_processado", "figura_tabela", "fonte_primaria", "fonte_secundaria"].map((v) => `evidencia.${v}`),
  ...["relatorio_validacao", "red_team", "revisao_adversarial", "revisao_critica", "retrospectiva", "parecer", "auditoria", "veredito", "reproducao_independente", "correcao", "retratacao"].map((v) => `avaliacao.${v}`),
  ...["nota_tecnica", "revisao_narrativa", "revisao_sistematica", "estado_da_arte", "meta_analise", "relatorio_final"].map((v) => `sintese.${v}`),
  ...["preprint", "artigo", "tese_academica", "dissertacao", "suplemento", "apresentacao", "poster"].map((v) => `publicacao.${v}`),
]);

const STATEMENT_TYPES = new Set([
  "definicao", "notacao", "escopo", "premissa", "metodo", "pergunta", "intuicao",
  "hipotese_experimental", "conjectura_matematica", "predicao", "tese_argumentativa",
  "axioma", "lema", "proposicao_demonstrada", "teorema", "corolario", "identidade",
  "equivalencia", "limite", "afirmacao_condicional", "contraexemplo", "no_go", "observacao",
  "medicao", "estimativa", "resultado_computacional", "resultado_experimental",
  "resultado_estatistico", "resultado_benchmark", "resultado_negativo",
  "reproducao_resultado_conhecido", "interpretacao", "limitacao", "afirmacao_precedencia",
  "afirmacao_originalidade", "veredito", "correcao", "retratacao",
]);

const ALLOWED = {
  estado_documental: new Set(["rascunho", "em_revisao", "ativo", "final", "substituido", "arquivado"]),
  estado_epistemico: new Set(["nao_testado", "em_teste", "apoiado", "apoiado_parcialmente", "confirmado_no_escopo", "inconclusivo", "contestado", "refutado", "retratado", "superado"]),
  estado_prova: new Set(["nao_iniciada", "rascunho", "incompleta", "completa", "verificada_independentemente", "invalidada"]),
  estado_execucao: new Set(["nao_executado", "executando", "passou", "falhou", "inconclusivo", "erro"]),
  originalidade: new Set(["nao_avaliada", "conhecida", "reconstrucao_independente", "adjacente", "candidata_original", "originalidade_aprovada"]),
  estado_publicacao: new Set(["interno", "rascunho", "preprint_pronto", "nao_submeter", "submetido", "publicado", "retirado"]),
  rigor: new Set(["R0", "R1", "R2", "R3", "R4"]),
  fase_estudo: new Set(["planejamento", "exploratorio", "confirmatorio", "reproducao", "replicacao", "sintese"]),
  desenho_estudo: new Set(["experimento", "observacional", "simulacao", "benchmark", "estudo_de_caso", "prova_de_conceito", "verificacao_exaustiva", "analise_formal", "revisao_literatura", "meta_analise"]),
  forca_refutacao: new Set(["D1", "D2", "D3"]),
};

const RELATIONS = new Set([
  "define", "depende_de", "deriva_de", "apoia", "apoia_parcialmente", "refuta",
  "demonstra", "reproduz", "replica", "valida", "contradiz", "corrige", "retrata",
  "substitui", "cita", "gera",
]);

const SUPPORT_MODES = new Set([
  "definicional", "referencia_primaria", "referencia_secundaria", "argumento_teorico",
  "evidencia_computacional", "evidencia_experimental", "evidencia_observacional",
  "evidencia_estatistica", "demonstracao_formal", "contraexemplo", "hibrida",
  "nao_aplicavel",
]);

function flattenValues(value, key = "", output = []) {
  if (Array.isArray(value)) value.forEach((item) => flattenValues(item, key, output));
  else if (value && typeof value === "object") {
    for (const [childKey, childValue] of Object.entries(value)) flattenValues(childValue, childKey, output);
  } else output.push({ key, value });
  return output;
}

// Conteudo em `research/linhagens/` e copia VERBATIM do legado: carrega os wikilinks e
// block IDs escritos na convencao do Obsidian, e NAO carrega campo epistemologico algum,
// porque a preparacao transcreve e nao atribui. Exigir aqui que os links resolvam obrigaria
// a reescrever o corpo, e exigir rigor/estado obrigaria o migrador a inventar classificacao
// — as duas coisas que a migracao proibe.
//
// A isencao e limitada pela FASE, nao pelo caminho: vale enquanto a entidade esta em
// `preparada`/`validada`, quando o legado ainda e autoritativo. Ao passar para `migrada` a
// entidade sai da isencao e as regras plenas voltam a valer — que e justamente o que
// distingue transferir autoridade de apenas copiar. Documento sob `linhagens/` que nao
// esteja no manifesto nao e isento: sem registro de fase, nao ha o que isentar.
const FASES_ISENTAS = new Set(["preparada", "validada"]);

// Le do manifesto DO PROJETO VALIDADO — nunca do projeto real quando a validacao roda
// sobre uma raiz temporaria, senao um teste herdaria as isencoes de producao.
function caminhosIsentos(projectRoot) {
  const isentos = new Set();
  const manifesto = path.join(projectRoot, "research", "migracao", "propriedade.md");
  if (!fs.existsSync(manifesto)) return isentos;
  try {
    for (const record of parseOwnershipFile(manifesto).records) {
      if (!record.destino || !FASES_ISENTAS.has(record.fase)) continue;
      isentos.add(record.destino.replace(/`/g, "").replace(/\\/g, "/").trim());
    }
  } catch { /* manifesto invalido e reportado por validateOwnership */ }
  return isentos;
}

function migradoVerbatim(file, isentos) {
  if (!isentos) return false;
  const normalizado = path.resolve(file).replace(/\\/g, "/");
  const marcador = "/research/linhagens/";
  if (!normalizado.includes(marcador)) return false;
  return isentos.has(normalizado.slice(normalizado.indexOf(marcador) + 1));
}

function validateMetadata(metadata, file, issues, isentos) {
  const label = path.relative(process.cwd(), file).replace(/\\/g, "/");
  for (const required of ["id", "tipo_documento", "estado_documental", "autoria", "criado_em", "atualizado_em"]) {
    if (!metadata[required]) issues.push(`${label}: campo obrigatorio ausente: ${required}`);
  }
  for (const dateField of ["criado_em", "atualizado_em"]) {
    if (metadata[dateField] !== undefined && !/^\d{4}-\d{2}-\d{2}([T ].+)?$/.test(String(metadata[dateField]))) {
      issues.push(`${label}: ${dateField} deve ser ISO-8601 '${metadata[dateField]}'`);
    }
  }
  if (metadata.tipo_documento && !DOCUMENT_TYPES.has(metadata.tipo_documento)) {
    issues.push(`${label}: tipo_documento desconhecido '${metadata.tipo_documento}'`);
  }
  if (metadata.tipo_enunciado && !STATEMENT_TYPES.has(metadata.tipo_enunciado)) {
    issues.push(`${label}: tipo_enunciado desconhecido '${metadata.tipo_enunciado}'`);
  }
  for (const [field, values] of Object.entries(ALLOWED)) {
    if (metadata[field] !== undefined && !values.has(String(metadata[field]))) {
      issues.push(`${label}: ${field} invalido '${metadata[field]}'`);
    }
  }
  const supportModes = Array.isArray(metadata.modo_sustentacao)
    ? metadata.modo_sustentacao
    : metadata.modo_sustentacao === undefined ? [] : [metadata.modo_sustentacao];
  for (const mode of supportModes) {
    if (!SUPPORT_MODES.has(String(mode))) issues.push(`${label}: modo_sustentacao invalido '${mode}'`);
  }
  if (metadata.relacoes !== undefined) {
    if (!metadata.relacoes || Array.isArray(metadata.relacoes) || typeof metadata.relacoes !== "object") {
      issues.push(`${label}: relacoes deve ser um mapa de relacao para alvos`);
    } else {
      for (const relation of Object.keys(metadata.relacoes)) {
        if (!RELATIONS.has(relation)) issues.push(`${label}: relacao desconhecida '${relation}'`);
      }
    }
  }
  const flattened = flattenValues(metadata);
  for (const forbidden of ["fato_cientifico", "descoberta"]) {
    if (flattened.some((entry) => entry.key === forbidden)) {
      issues.push(`${label}: '${forbidden}' e classificacao derivada e nao pode ser declarada`);
    }
  }
  const relationValues = flattened
    .filter((entry) => entry.key === "demonstra")
    .map((entry) => String(entry.value));
  if (
    relationValues.length &&
    (String(metadata.tipo_documento || "").startsWith("estudo.") || metadata.desenho_estudo === "benchmark")
  ) {
    issues.push(`${label}: estudo/benchmark nao pode usar a relacao 'demonstra'`);
  }
  if (
    metadata.tipo_enunciado === "hipotese_experimental" &&
    metadata.estado_epistemico === "confirmado_no_escopo" &&
    !new Set(["R3", "R4"]).has(metadata.rigor)
  ) {
    issues.push(`${label}: hipotese confirmada no escopo exige R3 ou R4`);
  }
  if (
    metadata.tipo_enunciado === "conjectura_matematica" &&
    metadata.estado_epistemico === "confirmado_no_escopo" &&
    metadata.estado_prova !== "verificada_independentemente"
  ) {
    issues.push(`${label}: conjectura nao vira confirmada sem prova independente`);
  }
  if (metadata.tipo_documento === "formal.prova" && !migradoVerbatim(file, isentos) && !new Set(["completa", "verificada_independentemente"]).has(metadata.estado_prova)) {
    issues.push(`${label}: formal.prova exige estado_prova completa ou verificada_independentemente`);
  }
  if (metadata.tipo_documento === "formal.prova" && /(?:^|[_-])beta(?:[_\.-]|$)/i.test(path.basename(file))) {
    issues.push(`${label}: 'prova beta' e proibida; use formal.rascunho_demonstracao`);
  }
  if (metadata.tipo_documento === "formal.rascunho_demonstracao" && new Set(["completa", "verificada_independentemente"]).has(metadata.estado_prova)) {
    issues.push(`${label}: demonstracao completa deve ser reclassificada como formal.prova`);
  }
  // Parecer de merito e o unico documento que pode BLOQUEAR promocao, entao seus campos
  // de controle sao obrigatorios: sem alvo nao ha o que bloquear, e sem estado/severidade
  // o bloqueio nao tem como ser levantado.
  if (metadata.tipo_documento === "avaliacao.revisao_critica" && !migradoVerbatim(file, isentos)) {
    for (const required of ["alvo_entidade", "severidade", "estado"]) {
      if (!metadata[required]) issues.push(`${label}: revisao_critica sem campo obrigatorio ${required}`);
    }
    if (metadata.severidade && !new Set(["bloqueante", "maior", "menor"]).has(String(metadata.severidade))) {
      issues.push(`${label}: severidade invalida '${metadata.severidade}'`);
    }
    if (metadata.estado && !new Set(["aberta", "resolvida", "retirada"]).has(String(metadata.estado))) {
      issues.push(`${label}: estado de parecer invalido '${metadata.estado}'`);
    }
  }
  // Lab e pesquisa EM ABERTO, e os dois campos abaixo sao o que impede que ele vire
  // deposito: sem objeto nao se sabe o que se investiga, e sem criterio de encerramento o
  // lab nunca fecha. Encerrar exige `desfecho`, porque "resolvida" e "abandonada" contam a
  // mesma coisa no indice e significam coisas opostas para quem for reabrir.
  if (metadata.tipo_documento === "investigacao.lab" && !migradoVerbatim(file, isentos)) {
    if (!new Set(["aberta", "em_curso", "suspensa", "encerrada"]).has(String(metadata.estado_lab))) {
      issues.push(`${label}: estado_lab invalido '${metadata.estado_lab}'`);
    }
    if (metadata.estado_lab === "encerrada" && !new Set(["resolvida", "refutada", "abandonada", "superada", "absorvida"]).has(String(metadata.desfecho))) {
      issues.push(`${label}: lab encerrado exige desfecho (resolvida|refutada|abandonada|superada|absorvida)`);
    }
  }
  // Execucao do motor de grafo de solucao. As duas guardas medem o que o motor NAO mede.
  //
  // `gatilho` fechado, e o vocabulario tem quatro valores porque o quinto candidato —
  // "nomear a fronteira" — nao existe: o proponente e deterministico e so oferece passo que
  // um metodo declarado sustenta, entao nunca gera obstaculo. Medido em 2026-08-26: duas
  // corridas terminaram em `frontier_exhausted` com ZERO obstaculos. Aceitar o gatilho aqui
  // seria deixar um documento prometer `blocking_frontier` que nunca vem.
  //
  // `par_de_controle` obrigatorio porque a MODELAGEM decide o veredito e o auditor
  // independente nao pega: trocar uma string da entrada virou `no_verified_path` em
  // `plan_found` com 4 passos citados, e o auditor aprovou as duas. A guarda e piso — obriga
  // a RESPONDER sobre o controle (`HX-NNNN` ou `pendente`), nao prova que ele exista.
  if (metadata.tipo_documento === "investigacao.execucao" && !migradoVerbatim(file, isentos)) {
    if (!new Set(["encerrar", "auditar_cadeia", "antes_de_gastar", "controle"]).has(String(metadata.gatilho))) {
      issues.push(`${label}: gatilho invalido '${metadata.gatilho}' (encerrar|auditar_cadeia|antes_de_gastar|controle)`);
    }
    // `par_de_controle:` sem valor NAO chega aqui como string vazia: `parseYamlSubset` abre um
    // container e devolve `{}`, cujo `String()` e 'object Object' e passaria por preenchido.
    // Exigir escalar nao-vazio e o que fecha a chave escrita e deixada em branco.
    const par = metadata.par_de_controle;
    if (par === undefined || par === null || typeof par === "object" || String(par).trim() === "") {
      issues.push(`${label}: execucao sem par_de_controle; uma redacao so nao separa o veredito da modelagem`);
    }
  }
  // Dossie canonico exige os eixos completos; copia em fase preparada/validada nao os tem
  // ainda (ver `migradoVerbatim`). Passam a ser exigidos quando um revisor classificar.
  if (metadata.tipo_documento === "evidencia.dossie" && !migradoVerbatim(file, isentos)) {
    for (const required of ["alvo", "tipo_enunciado", "estado_epistemico", "rigor", "originalidade", "modo_sustentacao"]) {
      if (metadata[required] === undefined || metadata[required] === "") {
        issues.push(`${label}: dossie sem campo obrigatorio ${required}`);
      }
    }
  }
}

// T-326 (OP-1074) — a ligacao entre a condicao 1 da barra (AGENTS.md 2.5, "prova formal completa") e o
// projeto Lean. O dossie declara `verificacao_formal: {teorema, modulo}`; esta conferencia le DOIS JSON
// (`lean/registro.json`, `lean/verificacao.json`) e o `.lean` em disco, e nada mais. NUNCA roda lake, lean
// nem processo filho: `lake build` leva minutos, exige Mathlib compilado, e o preflight nao pode depender
// de uma maquina que o tenha. Quem regenera o artefato e `npm run lean:verificar`.
//
// O QUE ELA PROVA: que o artefato gravado (verificacao.json) e coerente com a fonte em disco: o teorema esta
// registrado, consta como ok, sem sorryAx nem axioma fora da lista, e o .lean que o build viu tem o digesto
// de hoje. O QUE ELA NAO PROVA: que o .lean compile hoje (so o `lean:verificar` prova), que o enunciado Lean
// seja o claim (lean/README.md, secao 5: o critico le `enunciado_como_o_lean_o_imprime` contra o dossie), nem
// que verificacao.json tenha sido gerado por `lean:verificar`: um arquivo editado a mao com `ok: true` e o
// digesto recalculado passa (medido em T-326, resultado.md). Tambem nao cobre os modulos `Primos.*` que o
// .lean importe: o digesto e do arquivo do modulo.
//
// RELACAO COM `demonstracao_formal` (schema do dossie): o campo COMPLEMENTA e nao substitui. Dossie que
// lista `demonstracao_formal` em `modo_sustentacao` continua exigindo a relacao `demonstra` para uma
// `formal.prova` completa; `verificacao_formal` sozinho nao autoriza nenhum dos dois.
const AXIOMAS_LEAN_PERMITIDOS = new Set(["propext", "Classical.choice", "Quot.sound"]); // = AXIOMAS_PERMITIDOS de lean/scripts/lean.js (o teste confere)
const CAMPOS_VERIFICACAO_FORMAL = new Set(["teorema", "modulo"]);
const NOME_LEAN = /^[A-Za-z_][A-Za-z0-9_']*(?:\.[A-Za-z_][A-Za-z0-9_']*)*$/;

// Mesmo valor que `digestoLean` de lean/scripts/lean.js: sha256 hex do conteudo com CRLF -> LF (AGENTS.md 6).
function digestoLean(arquivo) {
  const bytes = fs.readFileSync(arquivo).toString("latin1").replace(/\r\n/g, "\n");
  return crypto.createHash("sha256").update(Buffer.from(bytes, "latin1")).digest("hex");
}

function lerJsonLean(projectRoot, nome) {
  const arquivo = path.join(projectRoot, "lean", nome);
  if (!fs.existsSync(arquivo)) return { erro: `lean/${nome} ausente` };
  try { return { dado: JSON.parse(fs.readFileSync(arquivo, "utf8")) }; } catch (error) { return { erro: `lean/${nome} ilegivel (${error.message})` }; }
}

// Devolve { ok, motivos } e nunca lanca: quem chama decide. `claimDoDossie` e o C-NNN do dossie (ou null).
function conferirVerificacaoFormal(verificacaoFormal, claimDoDossie, projectRoot) {
  const motivos = [];
  if (!verificacaoFormal || typeof verificacaoFormal !== "object" || Array.isArray(verificacaoFormal)) {
    return { ok: false, motivos: ["verificacao_formal deve ser um mapa com 'teorema' e 'modulo'"] };
  }
  for (const chave of Object.keys(verificacaoFormal)) {
    if (!CAMPOS_VERIFICACAO_FORMAL.has(chave)) motivos.push(`campo desconhecido '${chave}' (so teorema e modulo)`);
  }
  const { teorema, modulo } = verificacaoFormal;
  for (const [nome, valor] of [["teorema", teorema], ["modulo", modulo]]) {
    if (typeof valor !== "string" || !NOME_LEAN.test(valor)) motivos.push(`'${nome}' ausente ou nao e um nome Lean (${nome === "modulo" ? "ex.: Primos.Paley.C3" : "ex.: PrimosPaley.paley_c3"})`);
  }
  if (motivos.length) return { ok: false, motivos };

  const registro = lerJsonLean(projectRoot, "registro.json");
  if (registro.erro) return { ok: false, motivos: [`${registro.erro}; o teorema '${teorema}' nao pode ser conferido`] };
  const noRegistro = (Array.isArray(registro.dado.teoremas) ? registro.dado.teoremas : []).filter((t) => t && t.teorema === teorema && t.modulo === modulo);
  if (!noRegistro.length) return { ok: false, motivos: [`teorema '${teorema}' (modulo '${modulo}') ausente de lean/registro.json`] };
  for (const entrada of noRegistro) {
    if (claimDoDossie === null) motivos.push("nao foi possivel determinar o C-NNN do dossie (diretorio research/evidencias/brain/C-NNN/) para conferir o claim do registro");
    else if (entrada.claim !== claimDoDossie) motivos.push(`lean/registro.json liga '${teorema}' ao claim ${JSON.stringify(entrada.claim)}, nao a ${claimDoDossie}`);
  }

  const verificacao = lerJsonLean(projectRoot, "verificacao.json");
  if (verificacao.erro) return { ok: false, motivos: [...motivos, `${verificacao.erro}; rode npm run lean:verificar`] };
  const v = verificacao.dado;
  if (v.build_rc !== 0) motivos.push(`lean/verificacao.json tem build_rc ${JSON.stringify(v.build_rc)} (esperado 0)`);
  const entradas = (Array.isArray(v.teoremas) ? v.teoremas : []).filter((t) => t && t.teorema === teorema && t.modulo === modulo);
  if (!entradas.length) return { ok: false, motivos: [...motivos, `teorema '${teorema}' (modulo '${modulo}') ausente de lean/verificacao.json; rode npm run lean:verificar`] };

  const arquivo = path.join(projectRoot, "lean", ...modulo.split("."));
  const relativo = `lean/${modulo.split(".").join("/")}.lean`;
  for (const e of entradas) {
    if (e.ok !== true) motivos.push(`consta em lean/verificacao.json com ok:${JSON.stringify(e.ok)}${Array.isArray(e.motivos) && e.motivos.length ? ` (${e.motivos.join("; ")})` : ""}`);
    else if (!Array.isArray(e.motivos) || e.motivos.length) motivos.push(`consta com ok:true mas motivos nao vazios (${JSON.stringify(e.motivos)})`);
    if (!Array.isArray(e.axiomas)) motivos.push("lean/verificacao.json sem a lista de axiomas deste teorema");
    else {
      if (e.axiomas.includes("sorryAx")) motivos.push("a lista de axiomas inclui sorryAx: a prova usa sorry");
      for (const a of e.axiomas) if (a !== "sorryAx" && !AXIOMAS_LEAN_PERMITIDOS.has(a)) motivos.push(`axioma fora da lista permitida: ${a}`);
    }
    if (e.claim !== noRegistro[0].claim) motivos.push(`lean/verificacao.json desatualizado em relacao a lean/registro.json: claim ${JSON.stringify(e.claim)} contra ${JSON.stringify(noRegistro[0].claim)}; rode npm run lean:verificar`);
    if (typeof e.sha256_lean !== "string" || !/^[0-9a-f]{64}$/.test(e.sha256_lean)) {
      motivos.push("lean/verificacao.json sem sha256_lean deste teorema (formato anterior a T-326); rode npm run lean:verificar");
      continue;
    }
    if (e.arquivo_lean !== relativo) motivos.push(`lean/verificacao.json aponta o arquivo ${JSON.stringify(e.arquivo_lean)}, e o modulo '${modulo}' esta em ${relativo}`);
    const lean = `${arquivo}.lean`;
    if (!fs.existsSync(lean)) { motivos.push(`${relativo} nao existe em disco`); continue; }
    const atual = digestoLean(lean);
    if (atual !== e.sha256_lean) motivos.push(`o .lean mudou depois da verificacao: sha256 em disco ${atual} difere do gravado ${e.sha256_lean}; rode npm run lean:verificar`);
  }
  return { ok: motivos.length === 0, motivos };
}

// O C-NNN do dossie: o diretorio `research/evidencias/brain/C-NNN/` onde ele mora.
function claimDoDossie(file) {
  const m = /(?:^|\/)evidencias\/brain\/(C-\d+)\/[^/]+$/.exec(path.resolve(file).replace(/\\/g, "/"));
  return m ? m[1] : null;
}

function validateVerificacaoFormal(metadata, file, projectRoot, issues) {
  if (metadata.verificacao_formal === undefined) return;
  const label = path.relative(projectRoot, file).replace(/\\/g, "/");
  if (metadata.tipo_documento !== "evidencia.dossie") {
    issues.push(`${label}: verificacao_formal so vale em evidencia.dossie (tipo_documento '${metadata.tipo_documento}')`);
    return;
  }
  for (const motivo of conferirVerificacaoFormal(metadata.verificacao_formal, claimDoDossie(file), projectRoot).motivos) {
    issues.push(`${label}: verificacao_formal: ${motivo}`);
  }
}

const HISTORY_SUFFIX = ".log.md";
const HISTORY_CHANGE_TYPES = new Set([
  "criacao", "correcao", "extensao", "reclassificacao", "retratacao", "consolidacao", "migracao", "remocao",
]);
const OPPORTUNITY_TYPES = new Set(["pesquisa", "defeito", "registro"]);
// `sem_desfecho` (DEC-006, instalado por T-170): a tarefa derivada terminou e nada resolveu a
// oportunidade. Fica na ordem entre `em_tarefa`, de onde vem, e as duas que fecham o item.
// `arquivada` (DEC-016, T-327): a OP `aceita` cujo alvo ou premissa deixou de existir; terminal.
const OPPORTUNITY_STATES = new Set(["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "arquivada", "encerrada"]);

function shortDigest(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex").slice(0, 12);
}

// Antes lia a tabela com um `split("|")` proprio, sem respeitar o escape `\|` que
// `historico.js` grava para barra vertical dentro de celula (o mesmo defeito que OP-078
// corrigiu em `historico.js:readEntries`, mas so la — este arquivo tinha copia propria e
// desatualizada do parser, e voltou a acusar "mudou fora do protocolo" em qualquer entrada
// cujo motivo ou origem contivesse `|`, mesmo escapado corretamente). Reusar `readEntries`
// elimina a segunda copia em vez de corrigi-la de novo no mesmo lugar.
function parseHistoryEntries(file) {
  return readHistoryEntries(file).map((cells) => ({
    numero: Number(cells[0]), data: cells[1], papel: cells[2], origem: cells[3],
    tipo_mudanca: cells[4], motivo: cells[5], digest: cells[6],
  }));
}

function sectionBody(body, title) {
  const pattern = new RegExp(`^##\\s+${title}\\s*$([\\s\\S]*?)(?=^##\\s|$(?![\\s\\S]))`, "m");
  const match = body.match(pattern);
  return match ? match[1].trim() : null;
}

// Data do conserto de Z-065 mais um dia: 9 encerramentos legitimos foram gravados em 2026-09-07
// antes de `--artefato` existir, e a guarda abaixo nao pode reprovar quem nao tinha como saber.
const ENCERRADA_ARTEFATO_DESDE = "2026-09-08";

function validateOpportunity(metadata, body, file, projectRoot, issues) {
  const label = path.relative(projectRoot, file).replace(/\\/g, "/");
  const named = path.basename(file, ".md").match(/^(OP-\d+)-.+$/);
  if (!named) {
    issues.push(`${label}: oportunidade deve se chamar OP-NNN-<slug>.md`);
  } else if (String(metadata.id) !== named[1]) {
    issues.push(`${label}: id '${metadata.id}' nao casa com o nome do arquivo '${named[1]}'`);
  }
  if (!OPPORTUNITY_TYPES.has(String(metadata.tipo))) {
    issues.push(`${label}: tipo de oportunidade invalido '${metadata.tipo}'`);
  }
  if (!OPPORTUNITY_STATES.has(String(metadata.estado))) {
    issues.push(`${label}: estado de oportunidade invalido '${metadata.estado}'`);
  }
  if (!metadata.origem) issues.push(`${label}: oportunidade sem 'origem'`);
  if (metadata.destino !== undefined && !new Set(["tarefa", "lab"]).has(String(metadata.destino))) {
    issues.push(`${label}: destino invalido '${metadata.destino}' (tarefa|lab)`);
  }
  if (metadata.estado === "recusada" && (sectionBody(body, "Decis[aã]o") || "").length < 20) {
    issues.push(`${label}: estado 'recusada' exige motivo escrito em '## Decisao'`);
  }
  // `arquivada` (DEC-016, T-327) cobra o mesmo motivo escrito, com UMA diferenca medida: o guarda de
  // `recusada` acima mede o corpo da secao com o comentario-placeholder do template
  // (`<!-- preenchido pelo planejador ... -->`, mais de 20 caracteres), entao a secao NAO preenchida
  // ja o satisfaz. Aqui os comentarios HTML saem antes de medir, e o template intocado reprova.
  // O guarda de `recusada` fica como esta: consertar o que ja existe nao e escopo de T-327.
  if (metadata.estado === "arquivada" && (sectionBody(body, "Decis[aã]o") || "").replace(/<!--[\s\S]*?-->/g, "").trim().length < 20) {
    issues.push(`${label}: estado 'arquivada' exige motivo escrito em '## Decisao' (comentario HTML do template nao conta)`);
  }
  // Simetrico ao par que ja existia: `recusada` aponta o motivo, `encerrada` aponta o artefato
  // que a resolveu (schema linha 47), e `sem_desfecho` aponta a TAREFA que terminou sem
  // resolver. Sem essa exigencia o rotulo seria uma afirmacao sem referente — que e o mesmo
  // defeito de `em_tarefa` sem tarefa, medido em 25 documentos por T-167.
  //
  // A EXIGENCIA E O RASTRO DO ATO, e nao "um T-NNN em qualquer lugar". A primeira versao desta
  // guarda (T-170, rodada 1) testava `/\bT-\d{2,}\b/` contra o corpo inteiro ou o historico
  // inteiro, e `RC-T-170` achado 3 acusou que isso quase nao cobra nada. Medido por
  // `node research/tarefas/T-170/outbox/codigo/medir-guarda-sem-desfecho.js` em
  // 2026-09-07T19:04:32-03:00:
  //   {"total":663,"passariam_guarda_antiga":636,"pct_antiga":"95.9","passariam_guarda_nova":0}
  // — quase todo o acervo passava por acidente, porque quase toda oportunidade cita alguma tarefa
  // em algum lugar. Guarda que o acervo satisfaz sem saber nao impede afirmacao sem referente,
  // que era o unico servico dela.
  //
  // O que a guarda cobra agora e a linha que `oportunidades.js sem-desfecho` escreve no mesmo
  // ato em que grava o estado: `origem` do ato e `motivo` nomeando a tarefa. Isso e coerente com
  // a norma (a entrada e ATO COM RASTRO, nunca edicao a mao) e nao pune ninguem que use o
  // comando. O `passariam_guarda_nova` da saida acima e lido pelo MESMO parser de tabela que esta
  // guarda usa, e nenhum documento esta no estado hoje: a guarda nao reprova acervo nenhum — so
  // reprova o documento posto em `sem_desfecho` a mao, que e o ato que a norma proibe.
  if (metadata.estado === "sem_desfecho") {
    const historia = `${file.slice(0, -3)}${HISTORY_SUFFIX}`;
    const entradas = fs.existsSync(historia) ? parseHistoryEntries(historia) : [];
    const rastro = entradas.some((e) => /sem-desfecho/.test(String(e.origem || "")) && /\bT-\d{2,}\b/.test(String(e.motivo || "")));
    if (!rastro) {
      issues.push(`${label}: estado 'sem_desfecho' exige o rastro do ato que o escreveu — entrada no '${HISTORY_SUFFIX}' companheiro com origem 'oportunidades.js sem-desfecho' e a tarefa (T-NNN) que terminou sem resolver no motivo`);
    }
  }
  // Z-065. A METADE QUE FALTAVA do comentario acima: `recusada` virou codigo em `:297` e
  // `sem_desfecho` logo acima, mas para `encerrada` nao havia verificacao nenhuma, e do outro
  // lado `oportunidades.js encerrar` nao pedia artefato. Medido em 2026-09-07 varrendo o front
  // matter de `research/oportunidades/`: 398 documentos em `encerrada`, 180 com entrada de
  // historico do ato, 218 sem nenhuma.
  //
  // POR QUE ESTA GUARDA E DATADA, e a de `sem_desfecho` nao e. Aquela pode cobrar sem data
  // porque nenhum documento estava no estado: ela reprova acervo zero por construcao. Esta, no
  // molde exato, reprovaria os 218 — o oposto do servico, e o mesmo acidente que ja obrigou a
  // refazer a versao anterior daquela guarda. Entao ela cobra o rastro SO do ato de encerramento
  // posterior ao corte, que e mudanca de codigo e nao de norma: a retroatividade dos 218 e
  // decisao de escopo que ninguem tomou, e fabrica-la aqui seria decidir por baixo.
  //
  // O corte e `2026-09-08`, um dia depois do conserto, porque 9 encerramentos legitimos foram
  // gravados em 2026-09-07 antes dele. Conferido depois de escrita: a guarda acusa 0 dos 398.
  //
  // BURACO DECLARADO: documento posto em `encerrada` A MAO depois do corte nao tem ato nenhum,
  // logo nao e alcancado — indistinguivel dos 218 pelo unico sinal disponivel. Fecha-lo exige
  // decidir o retroativo, que e o que esta guarda evita decidir.
  if (metadata.estado === "encerrada") {
    const historia = `${file.slice(0, -3)}${HISTORY_SUFFIX}`;
    const entradas = fs.existsSync(historia) ? parseHistoryEntries(historia) : [];
    const atos = entradas.filter((e) => /oportunidades\.js encerrar/.test(String(e.origem || "")));
    const posteriores = atos.filter((e) => String(e.data || "") >= ENCERRADA_ARTEFATO_DESDE);
    if (posteriores.length && !posteriores.some((e) => /\bartefato:\s*\S/.test(String(e.motivo || "")))) {
      issues.push(`${label}: estado 'encerrada' exige o artefato que a resolveu (oportunidade.schema.md:47) — o ato de encerramento em ${posteriores[posteriores.length - 1].data} nao o nomeia. Use 'oportunidades.js encerrar --artefato <o que resolveu>', que grava 'artefato: ...' no motivo da entrada do '${HISTORY_SUFFIX}' companheiro`);
    }
  }
  if (metadata.tipo === "pesquisa" && sectionBody(body, "Crit[eé]rio de morte") === null) {
    issues.push(`${label}: tipo 'pesquisa' exige a secao '## Criterio de morte'`);
  }
}

// Isento quem ja tem historia por construcao: evento e imutavel, e `tarefa.md` e
// `manifesto-montagem.md` sao projecao do fluxo de eventos, gerados pelas ferramentas.
// Exigir `.log.md` deles seria a escrituracao dupla que a arquitetura proibe.
function exemptFromHistory(file) {
  const normalized = file.replace(/\\/g, "/");
  return /\/eventos\//.test(normalized) || ["tarefa.md", "manifesto-montagem.md"].includes(path.basename(normalized));
}

// Um escritor publica `X.md` e `X.log.md` em duas operacoes sincronas, mas nenhum sistema de
// arquivos oferece rename atomico de DOIS nomes. Um preflight concorrente pode listar entre
// as duas escritas (OP-353). A espera e curta, limitada e exclusiva para essa ausencia
// transitoria; qualquer companheiro que nao apareca em 100 ms continua sendo erro real.
function historyExistsAfterBriefRetry(target, attempts = 5, intervalMs = 20) {
  const history = `${target.slice(0, -3)}${HISTORY_SUFFIX}`;
  for (let attempt = 0; attempt <= attempts; attempt += 1) {
    if (fs.existsSync(history)) return true;
    if (attempt < attempts) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, intervalMs);
  }
  return false;
}

function validateHistories(files, projectRoot, issues, warnings) {
  const documented = new Set();
  const label = (file) => path.relative(projectRoot, file).replace(/\\/g, "/");

  for (const file of files.filter((candidate) => candidate.endsWith(HISTORY_SUFFIX))) {
    const target = `${file.slice(0, -HISTORY_SUFFIX.length)}.md`;
    if (!fs.existsSync(target)) {
      issues.push(`${label(file)}: historico orfao, alvo inexistente`);
      continue;
    }
    documented.add(path.resolve(target));
    let parsed;
    try { parsed = parseMarkdownFile(file); } catch { continue; }
    const metadata = parsed.metadata || {};
    if (!metadata.alvo) {
      issues.push(`${label(file)}: campo obrigatorio ausente: alvo`);
    // T-328: historico de copia em fontes/ guarda `alvo: fontes-tNNN/...` (anterior ao movimento, imutavel): resolve por compatibilidade.
    } else if (path.resolve(projectRoot, resolverCompat(projectRoot, String(metadata.alvo)).relativo) !== path.resolve(target)) {
      issues.push(`${label(file)}: 'alvo' declarado nao casa com o arquivo documentado`);
    }
    const rows = parseHistoryEntries(file);
    if (!rows.length) {
      issues.push(`${label(file)}: historico sem entradas`);
      continue;
    }
    rows.forEach((row, index) => {
      if (row.numero !== index + 1) {
        issues.push(`${label(file)}: numeracao fora de sequencia na entrada ${row.numero} (esperado ${index + 1})`);
      }
      if (!HISTORY_CHANGE_TYPES.has(row.tipo_mudanca)) {
        issues.push(`${label(file)}: tipo_mudanca invalido '${row.tipo_mudanca}' na entrada ${row.numero}`);
      }
      if (row.motivo.length < 20) {
        issues.push(`${label(file)}: motivo insuficiente na entrada ${row.numero} — descreva a causa, nao o ato`);
      }
    });
    if (rows[0].tipo_mudanca !== "criacao") {
      issues.push(`${label(file)}: a primeira entrada deve ser 'criacao'`);
    }
    const last = rows.at(-1);
    if (/^[0-9a-f]{12}$/.test(last.digest) && shortDigest(target) !== last.digest) {
      warnings.push(`${label(target)}: mudou fora do protocolo — digest nao bate com a ultima entrada do historico`);
    }
  }

  for (const file of files.filter((candidate) => !candidate.endsWith(HISTORY_SUFFIX))) {
    if (exemptFromHistory(file)) continue;
    if (!documented.has(path.resolve(file)) && !historyExistsAfterBriefRetry(file)) {
      issues.push(`${label(file)}: sem historico companheiro '${path.basename(file, ".md")}${HISTORY_SUFFIX}'`);
    }
  }
}

const CODE_EXTENSIONS = new Set([".js", ".py", ".c", ".cpp", ".cu", ".wgsl"]);

function listCodeFiles(root, excluded = new Set()) {
  const result = [];
  if (!fs.existsSync(root)) return result;
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (excluded.has(entry.name) || entry.name.startsWith(".")) continue;
    const target = path.join(root, entry.name);
    if (entry.isDirectory()) result.push(...listCodeFiles(target, excluded));
    else if (entry.isFile() && CODE_EXTENSIONS.has(path.extname(entry.name))) result.push(target);
  }
  return result;
}

// research/schemas/cabecalho.schema.md: o vocabulario e um so; muda o portador.
// Extraida de validateCodeHeaders em T-231 (RC-T-231 achado 3) para que `fontes-tNNN/` confira
// o bloco research-meta com os MESMOS campos que `research/` confere, e nao so a linha-marcador.
// Comportamento em research/ inalterado. Devolve false quando o bloco nao existe.
function checkCodeHeader(file, label, issues, { exigirBloco = true } = {}) {
  const head = fs.readFileSync(file, "utf8").split(/\r?\n/).slice(0, 12);
  const start = head.findIndex((line) => /^\s*(?:\/\/|#)\s*research-meta\s*$/.test(line));
  if (start === -1) {
    if (exigirBloco) issues.push(`${label}: sem bloco de cabecalho 'research-meta'`);
    return false;
  }
  const declared = new Map();
  for (const line of head.slice(start + 1)) {
    const match = line.match(/^\s*(?:\/\/|#)\s*([a-z_]+):\s*(.+?)\s*$/);
    if (!match) break;
    declared.set(match[1], match[2]);
  }
  for (const required of ["id", "tipo_documento", "estado_documental", "autoria", "criado_em", "atualizado_em"]) {
    if (!declared.has(required)) issues.push(`${label}: cabecalho sem campo obrigatorio '${required}'`);
  }
  const type = declared.get("tipo_documento");
  if (type && !DOCUMENT_TYPES.has(type)) issues.push(`${label}: tipo_documento desconhecido '${type}'`);
  const state = declared.get("estado_documental");
  if (state && !ALLOWED.estado_documental.has(state)) issues.push(`${label}: estado_documental invalido '${state}'`);
  return true;
}

function validateCodeHeaders(projectRoot, issues) {
  const root = path.join(projectRoot, "research");
  // "harness" entra pelo mesmo motivo de "bundle": e copia congelada de fonte externa.
  // Acrescentar cabecalho research-meta ali mudaria os bytes, e os bytes de
  // solution_graph.py/independent_audit.py/atom_flow.py SAO o engine_sha256 -- mudar um
  // deles suspende todo veredito ja registrado em research/execucoes/.
  const excluded = new Set(["projecoes", "bundle", "lease", "outbox", "node_modules", "harness"]);
  for (const file of listCodeFiles(root, excluded)) {
    const label = path.relative(projectRoot, file).replace(/\\/g, "/");
    checkCodeHeader(file, label, issues);
  }
}

// T-231 (OP-881) — raizes de fonte externa na raiz do projeto. `fontes-t225/` nasceu na etapa 0
// de T-225 pela porta "nascido no repositorio" de `montar-contexto.js`, com 50 arquivos sem
// cabecalho nem historico, e este portao dizia PASSOU sobre ela porque so varria `research/`.
// (T-328, 2026-12-09: a copia FOI movida para `fontes/fontes-t225/` a pedido do dono; o paragrafo abaixo e o
// registro de por que ela nao se movia antes. O sidecar nao muda de byte: seu `alvo` continua dizendo
// `fontes-tNNN/...` e e resolvido por compatibilidade, nao reescrito.)
// A copia NAO e movida: o caminho `fontes-t225/` e lido na arvore viva por
// `T-228/outbox/codigo/conferir-oam.js` (l.25, sem argumento), pelos `verifica-*.js` de T-225,
// T-227 e T-228 quando recebem a raiz viva em `argv[2]` (por padrao leem o bundle), e pelos
// comandos de `T-225/outbox/como-regenerar.md`; e `integral/`, que RC-T-225 cita por numero
// de linha, nao esta em bundle nenhum (medido em T-231, resultado.md 3). Os bytes sao evidencia
// (sha256 em `SHA256SUMS-repo.txt` e nos bundles de T-225..T-230). Por isso o
// cabecalho mora em sidecar `<arquivo>.meta.md` para QUALQUER classe — inclusive `.md` e `.js`,
// cujo portador preferido mudaria os bytes —, e o sidecar declara `alvo_sha256`: a copia que
// mudar de byte reprova aqui, que e o que a torna citavel por digest.
//
// Vale para todo diretorio de primeiro nivel com nome `fontes-tNNN`, e nao so para `fontes-t225`:
// a porta continua aberta, e o proximo `fontes-tNNN/` sem cabecalho reprova em vez de passar
// calado (OP-881, terceiro item de "Por que vale").
// T-328: o padrao reconhecido e SO `fontes/fontes-tNNN` (regex ancorada em lib/legado.js, `RAIZ_COPIA_CONGELADA`);
// `fontes/<outra-coisa>/` e `fontes-tNNN/` na raiz do projeto sao acusadas por `validateExternalSourceRoots`.
const SIDECAR_SUFFIX = ".meta.md";

function listAllFiles(root) {
  const result = [];
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const target = path.join(root, entry.name);
    if (entry.isDirectory()) result.push(...listAllFiles(target));
    else if (entry.isFile()) result.push(target);
  }
  return result;
}

function externalSourceRoots(projectRoot) {
  return raizesDeCopiaCongelada(projectRoot);
}

function validateExternalSourceRoots(projectRoot, issues, warnings, ids, isentos) {
  const label = (file) => path.relative(projectRoot, file).replace(/\\/g, "/");
  const markdown = [];
  for (const achado of foraDoPadraoDeFontes(projectRoot)) {
    issues.push(`${achado.caminho}/: ${achado.motivo} (FLUXO.md secao 10, Copia congelada)`);
  }
  for (const root of externalSourceRoots(projectRoot)) {
    for (const file of listAllFiles(root)) {
      const name = path.basename(file);
      const sidecar = `${file}${SIDECAR_SUFFIX}`;
      if (name.endsWith(".md")) markdown.push(file);
      let metadata = null;
      if (name.endsWith(".md")) {
        try { metadata = parseMarkdownFile(file).metadata; } catch (error) { issues.push(error.message); continue; }
      }
      if (metadata) {
        validateMetadata(metadata, file, issues, isentos);
        if (metadata.id) {
          if (ids.has(metadata.id)) issues.push(`${label(file)}: id duplicado com ${ids.get(metadata.id)}`);
          else ids.set(metadata.id, label(file));
        }
        if (name.endsWith(SIDECAR_SUFFIX)) {
          const target = file.slice(0, -SIDECAR_SUFFIX.length);
          if (!fs.existsSync(target)) {
            issues.push(`${label(file)}: sidecar orfao, alvo inexistente`);
          } else if (!metadata.alvo || path.resolve(projectRoot, resolverCompat(projectRoot, String(metadata.alvo)).relativo) !== path.resolve(target)) {
            issues.push(`${label(file)}: 'alvo' do sidecar ausente ou nao casa com '${label(target)}'`);
          } else if (!/^[0-9a-f]{64}$/.test(String(metadata.alvo_sha256 || ""))) {
            issues.push(`${label(file)}: sidecar de fonte externa sem 'alvo_sha256' (64 hex)`);
          } else {
            const atual = crypto.createHash("sha256").update(fs.readFileSync(target)).digest("hex");
            if (atual !== String(metadata.alvo_sha256)) {
              issues.push(`${label(target)}: copia de fonte externa mudou de bytes — sha256 ${atual} difere do 'alvo_sha256' do sidecar`);
            }
          }
        }
        continue;
      }
      if (fs.existsSync(sidecar)) continue;
      // Codigo com bloco research-meta: mesmos campos que em research/ (checkCodeHeader), nao so
      // a linha-marcador (RC-T-231 achado 3).
      if (CODE_EXTENSIONS.has(path.extname(name)) && checkCodeHeader(file, label(file), issues, { exigirBloco: false })) continue;
      issues.push(`${label(file)}: sem cabecalho — nem front matter, nem bloco 'research-meta', nem sidecar '${name}${SIDECAR_SUFFIX}' (AGENTS.md 2.6)`);
    }
  }
  validateHistories(markdown, projectRoot, issues, warnings);
  return markdown.length;
}

function normalizeWikiTarget(file, rawTarget, projectRoot) {
  const target = rawTarget.trim().replace(/\\/g, "/");
  if (!target) return file;
  // `obsidian` continua na lista de proposito: o rename de 2026-08-18 (commit 425706c) moveu a
  // fonte legada para `legacy/`, mas os bundles congelados em research/tarefas/*/bundle/arquivos/
  // guardam copias sob o caminho antigo, e registro historico datado nao se reescreve
  // (AGENTS.md 2.4). Sem `legacy` aqui, 70 wikilinks ja corrigidos continuavam sem resolver.
  // OP-170.
  //
  // `fontes-legadas/` entrou em 2026-08-26: e a copia byte a byte das 547 origens DECLARADAS no
  // manifesto de propriedade, feita para que `legacy/` possa ser apagada sem que a regra de
  // `propriedade.js` (a origem tem de existir e bater o hash) perca o objeto que confere. Sem
  // ela nesta lista, wikilink para a nova raiz resolvia relativo ao arquivo que o cita e nunca
  // fechava — o caveat que `AGENTS.md` declarava como limitacao conhecida.
  //
  // Os quatro prefixos sao raizes de projeto; qualquer outro resolve relativo ao arquivo.
  //
  // `fontes/` entrou em 2026-12-09 (T-328): as raizes de fonte moram sob `fontes/`. O nome ANTIGO
  // (`fontes-legadas/...`) continua sendo raiz de projeto e, se o arquivo nao existe ali, resolve para
  // `fontes/fontes-legadas/...` por `resolverCompat` — wikilink de registro historico nao se reescreve.
  const base = /^(?:research|obsidian|legacy|fontes-legadas|fontes)\//.test(target) ? projectRoot : path.dirname(file);
  let resolved = path.resolve(base, target);
  if (!path.extname(resolved)) resolved += ".md";
  const relative = path.relative(projectRoot, resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) return null;
  if (base === projectRoot) {
    const compat = resolverCompat(projectRoot, relative.split(path.sep).join("/"));
    if (compat.compat) return compat.absoluto;
  }
  return resolved;
}


function validateLinksAndBlocks(files, projectRoot, issues, isentos) {
  const blockOwners = new Map();
  const parsedFiles = new Map();
  for (const file of files.filter((f) => !migradoVerbatim(f, isentos))) {
    let parsed;
    try { parsed = parseMarkdownFile(file); } catch { continue; }
    parsedFiles.set(path.resolve(file), parsed);
    for (const match of parsed.body.matchAll(/^\^([A-Za-z0-9][A-Za-z0-9-]*)\s*$/gm)) {
      const id = match[1];
      if (blockOwners.has(id)) issues.push(`${path.relative(projectRoot, file)}: block ID ^${id} duplicado com ${path.relative(projectRoot, blockOwners.get(id))}`);
      else blockOwners.set(id, file);
    }
  }
  for (const [file, parsed] of parsedFiles) {
    const label = path.relative(projectRoot, file).replace(/\\/g, "/");
    // OP-755 (T-192): arquivo append-only nao tem canal de correcao. Evento de tarefa
    // (research/tarefas/*/eventos/**) e historico `.log.md` nao se reescrevem, entao um wikilink
    // quebrado gravado ali deixava o preflight vermelho para sempre — medido em 2026-09-23:
    // 5 erros, todos o texto literal de exemplo da sintaxe, sem crase, em T-179/eventos/000004,
    // OP-755.log.md (2), Z-076.log.md e Z-077.log.md. So a RESOLUCAO de wikilink e pulada; a
    // varredura de block ID duplicado acima continua valendo para eles. Custo declarado: o unico
    // wikilink real medido em `.log.md` (OP-001-120-causas-raiz.log.md) deixa de ser conferido.
    if (label.endsWith(".log.md") || /^research\/tarefas\/[^/]+\/eventos\//.test(label)) continue;
    const bodyWithCodeMasked = maskMarkdownCode(parsed.body);
    for (const match of bodyWithCodeMasked.matchAll(/\[\[([^\]|#]+)?(?:#(\^[^\]|]+|[^\]|]+))?(?:\|[^\]]+)?\]\]/g)) {
      const [, rawTarget = "", anchor = ""] = match;
      const target = normalizeWikiTarget(file, rawTarget, projectRoot);
      if (!target || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
        issues.push(`${label}: Wikilink nao resolvido '${match[0]}'`);
        continue;
      }
      if (anchor.startsWith("^")) {
        const targetParsed = parsedFiles.get(path.resolve(target)) || (() => { try { return parseMarkdownFile(target); } catch { return null; } })();
        if (!targetParsed || !new RegExp(`^\\^${anchor.slice(1).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m").test(targetParsed.body)) {
          issues.push(`${label}: block ID nao resolvido em '${match[0]}'`);
        }
      }
    }
  }
}

// Wikilink dentro de codigo e exemplo literal, nao uma referencia declarada pelo documento.
// Mascara sem remover quebras de linha para que futuras mensagens possam conservar posicao.
function maskMarkdownCode(body) {
  const lines = body.split(/(?<=\n)/);
  let fence = null;
  const masked = lines.map((line) => {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (fence) {
      const closes = marker && marker[1][0] === fence.char && marker[1].length >= fence.length;
      if (closes) fence = null;
      return line.replace(/[^\r\n]/g, " ");
    }
    if (marker) {
      fence = { char: marker[1][0], length: marker[1].length };
      return line.replace(/[^\r\n]/g, " ");
    }
    if (/^(?: {4}|\t)/.test(line)) return line.replace(/[^\r\n]/g, " ");
    return line.replace(/(`+)([\s\S]*?)\1/g, (literal) => literal.replace(/[^\r\n]/g, " "));
  });
  return masked.join("");
}

function validateAssertionBlocks(body, file, issues) {
  const label = path.relative(process.cwd(), file).replace(/\\/g, "/");
  const regex = />\s*\[!afirmacao\]\s+(A-[A-Z0-9-]+)/g;
  for (const match of body.matchAll(regex)) {
    const id = match[1];
    const excerpt = body.slice(match.index, match.index + 1400);
    if (!new RegExp(`\\^${id}(?![A-Z0-9-])`).test(excerpt)) {
      issues.push(`${label}: afirmacao ${id} sem block ID correspondente`);
    }
    if (!/\[\[research\/evidencias\/[\s\S]+?\/evidencia\.md(?:#[^\]]+)?\]\]/.test(excerpt)) {
      issues.push(`${label}: afirmacao ${id} sem dossie canonico em research/evidencias`);
    }
  }
}

// A porta. `C-043` acumulou uma auditoria que o contradizia enquanto seguia marcado como
// confirmado — porque nada ligava o parecer ao estado do claim. Aqui a ligacao e mecanica:
// enquanto houver parecer aberto e bloqueante contra a entidade, ela nao passa de
// `validada`. Levantar o bloqueio exige fechar o parecer, nao contorna-lo.
function validateCriticalReviews(projectRoot, issues) {
  const manifesto = path.join(projectRoot, "research", "migracao", "propriedade.md");
  if (!fs.existsSync(manifesto)) return;
  let registros;
  try { registros = parseOwnershipFile(manifesto).records; } catch { return; }
  const abertos = bloqueios(projectRoot);
  if (!abertos.size) return;
  for (const record of registros) {
    if (record.fase !== "migrada") continue;
    const pareceres = bloqueiosDoAlvo(abertos, record.entidade);
    if (!pareceres.length) continue;
    issues.push(`research/migracao/propriedade.md:${record.line}: ${record.entidade} em fase ${record.fase} com parecer bloqueante aberto: ${pareceres.map((p) => p.arquivo).join(", ")}`);
  }
}


// Comparador norma <-> codigo. Compara ENUMERACOES, nunca listas de campo obrigatorio, e a
// restricao e o que torna isto util em vez de ruidoso: campo obrigatorio tem excecao legada
// documentada — 20 das 34 tarefas nasceram antes de `classe`, `prioridade` e
// `criterio_de_morte` existirem, e preenche-los dispara BUNDLE_NOT_READY. Um comparador de
// campos produziria ~60 achados que ninguem pode consertar, e preflight com achado inconsertavel
// vira preflight que ninguem le.
//
// Enumeracao e outra coisa: tem fonte unica no codigo, e divergir dela e defeito da norma. A
// propria `taxonomia/estados.md` ja declara isso — "a lista autoritativa e STATES/NEXT em
// tarefas.js; divergir dela e defeito desta secao".
//
// Nasceu da medicao de 7 divergencias norma<->codigo numa sessao so, todas achadas por leitura
// humana porque nada as comparava.
function enumeracaoDe(texto, marcador) {
  const linha = texto.split(/\r?\n/).find((l) => l.includes(marcador));
  if (!linha) return null;
  const m = linha.match(/<([^>]+)>/);
  return m ? m[1].split("|").map((v) => v.trim()).filter(Boolean) : null;
}

// `classe_defeito` e validada quando PRESENTE, nunca exigida de documento ja escrito. Exigir
// retroativamente daria 18 erros de preflight sobre documentos que ninguem tem autoridade para
// reclassificar — e preflight vermelho por defeito inconsertavel e preflight que ninguem le.
function validateDefectClass(projectRoot, issues) {
  const dir = path.join(projectRoot, "research", "oportunidades");
  if (!fs.existsSync(dir)) return;
  const { CLASSES_DEFEITO } = require("./oportunidades.js");
  for (const nome of fs.readdirSync(dir)) {
    if (!nome.endsWith(".md") || nome.endsWith(".log.md")) continue;
    let meta;
    try { meta = parseMarkdownFile(path.join(dir, nome)).metadata || {}; } catch { continue; }
    const classe = meta.classe_defeito;
    if (classe && !CLASSES_DEFEITO.has(String(classe))) {
      issues.push(`research/oportunidades/${nome}: classe_defeito invalida '${classe}'`);
    }
  }
}

function validateOpportunityReservations(projectRoot, issues) {
  const dir = path.join(projectRoot, "research", "oportunidades");
  if (!fs.existsSync(dir)) return;
  const ledger = path.join(dir, "RESERVAS.jsonl");
  const reservados = new Set();
  if (fs.existsSync(ledger)) {
    const linhas = fs.readFileSync(ledger, "utf8").split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < linhas.length; i += 1) {
      try {
        const entrada = JSON.parse(linhas[i]);
        if (entrada.id) reservados.add(String(entrada.id));
      } catch {
        issues.push(`research/oportunidades/RESERVAS.jsonl:${i + 1}: reserva JSON invalida`);
      }
    }
  }
  for (const nome of fs.readdirSync(dir)) {
    if (!nome.endsWith(".md") || nome.endsWith(".log.md")) continue;
    let meta;
    try { meta = parseMarkdownFile(path.join(dir, nome)).metadata || {}; } catch { continue; }
    if (meta.tipo_documento !== "investigacao.oportunidade") continue;
    const id = String(meta.id || "");
    if (/^OP-\d+$/.test(id) && !reservados.has(id)) {
      issues.push(`research/oportunidades/${nome}: ${id} ausente de RESERVAS.jsonl; oportunidade escrita fora da reserva canonica`);
    }
  }
}

function validateNormVsCode(projectRoot, issues) {
  const ler = (rel) => {
    const p = path.join(projectRoot, rel);
    return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
  };

  // Par 1 — estados.md contra STATES uniao TERMINAL. Comparar so contra STATES daria 3 falsos
  // positivos permanentes (os terminais), que foi o erro da primeira especificacao deste par.
  const estados = ler("research/taxonomia/estados.md");
  const tarefasJs = ler("research/ferramentas/tarefas.js");
  if (estados && tarefasJs) {
    const naNorma = new Set((estados.match(/^`criada[\s\S]*?`/m) || [""])[0]
      .replace(/`/g, "").split("|").map((v) => v.trim()).filter(Boolean));
    const emStates = new Set([
      ...(tarefasJs.match(/const STATES = \[([\s\S]*?)\]/) || ["", ""])[1].match(/"([a-z_]+)"/g) || [],
      ...(tarefasJs.match(/const TERMINAL = new Set\(\[([\s\S]*?)\]\)/) || ["", ""])[1].match(/"([a-z_]+)"/g) || [],
    ].map((v) => v.replace(/"/g, "")));
    if (naNorma.size && emStates.size) {
      const soNorma = [...naNorma].filter((v) => !emStates.has(v));
      const soCodigo = [...emStates].filter((v) => !naNorma.has(v));
      if (soNorma.length) issues.push(`research/taxonomia/estados.md: estado listado na norma e ausente de STATES/TERMINAL: ${soNorma.join(", ")}`);
      if (soCodigo.length) issues.push(`research/taxonomia/estados.md: estado vivo em tarefas.js e ausente da norma: ${soCodigo.join(", ")}`);
    }
  }

  // Papeis: a listagem de arquivos e a fonte. A tabela de FLUXO.md secao 1 e o schema sao projecoes dela.
  const dirPapeis = path.join(projectRoot, "research", "governanca", "papeis");
  const listarPapeis = (dir) => (fs.existsSync(dir)
    ? new Set(fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.endsWith(".log.md")).map((f) => f.slice(0, -3)))
    : new Set());
  const papeisReais = listarPapeis(dirPapeis);
  // `papeis/aposentados/` e o cemiterio, e existe por causa de `montador-contexto`: o papel
  // foi absorvido pela etapa 0 de `agente-cientifico` em 2026-08-25, mas 30 tarefas
  // TERMINAIS ja tinham gravado `papel: montador-contexto` na propria `tarefa.md`. Reescrever
  // esses arquivos falsificaria registro datado (`AGENTS.md` §2.4); apagar o papel faria o
  // Par 5 gritar 30 vezes por historia que esta certa. Papel aposentado nao entra nos pares
  // 2 e 3 -- nao pode ser declarado em PAPEIS.md nem no enum do schema, e nenhuma tarefa
  // NOVA pode nascer com ele --, mas continua reconhecido pelo Par 5.
  // DEC-013 (2026-11-28): o arquivo do papel aposentado saiu (texto no commit 348f3182), e a
  // lista passa a vir tambem de `papeis.js`, que ja era quem traduz o nome antigo.
  const papeisAposentados = new Set([
    ...listarPapeis(path.join(dirPapeis, "aposentados")),
    ...Object.keys(require("./papeis").APOSENTADOS),
  ]);

  // Par 2 — a tabela de papeis de `FLUXO.md` secao 1 contra os arquivos de papel. Ate DEC-013
  // a tabela era `PAPEIS.md`. A linha da tabela abre com o papel entre crases e, na coluna
  // seguinte, o wikilink para `research/governanca/papeis/` — e isso que a separa das outras
  // tabelas do arquivo.
  const fluxoMd = ler("research/governanca/FLUXO.md");
  if (fluxoMd && papeisReais.size) {
    const declarados = new Set([...fluxoMd.matchAll(/^\| `([a-z-]+)` \| \[\[research\/governanca\/papeis\//gm)].map((m) => m[1]));
    const soNorma = [...declarados].filter((p) => !papeisReais.has(p));
    const soArquivo = [...papeisReais].filter((p) => !declarados.has(p));
    if (soNorma.length) issues.push(`research/governanca/FLUXO.md: papel declarado sem arquivo em governanca/papeis/: ${soNorma.join(", ")}`);
    if (soArquivo.length) issues.push(`research/governanca/FLUXO.md: papel com arquivo e nao declarado na tabela da secao 1: ${soArquivo.join(", ")}`);
  }

  // Par 3 — o enum de `papel` do schema de tarefa contra os papeis que existem. Este e o par
  // que substituiu "schema contra renderTask": aquele comparava listas de campo, achava zero, e
  // gritaria pelos 20 legados. Este acha divergencia real — o schema declarava 3 de 7 papeis
  // enquanto `papel: diretor` ja rodava em producao.
  const schemaTarefa = ler("research/schemas/tarefa.schema.md");
  if (schemaTarefa && papeisReais.size) {
    const enumPapel = enumeracaoDe(schemaTarefa, "papel:");
    if (enumPapel) {
      const faltando = [...papeisReais].filter((p) => !enumPapel.includes(p));
      const sobrando = enumPapel.filter((p) => !papeisReais.has(p));
      if (faltando.length) issues.push(`research/schemas/tarefa.schema.md: enum de 'papel' nao inclui papel existente: ${faltando.join(", ")}`);
      if (sobrando.length) issues.push(`research/schemas/tarefa.schema.md: enum de 'papel' cita papel inexistente: ${sobrando.join(", ")}`);
    }
  }

  // Par 4 — o enum de `classe` do schema contra CLASSES em tarefas.js.
  if (schemaTarefa && tarefasJs) {
    const enumClasse = enumeracaoDe(schemaTarefa, "classe:");
    const noCodigo = (tarefasJs.match(/const CLASSES = new Set\(\[([\s\S]*?)\]\)/) || ["", ""])[1].match(/"([a-z]+)"/g);
    if (enumClasse && noCodigo) {
      const codigo = noCodigo.map((v) => v.replace(/"/g, ""));
      const dif = [...enumClasse.filter((v) => !codigo.includes(v)), ...codigo.filter((v) => !enumClasse.includes(v))];
      if (dif.length) issues.push(`research/schemas/tarefa.schema.md: enum de 'classe' diverge de CLASSES em tarefas.js: ${dif.join(", ")}`);
    }
  }

  // Par 5 — o valor de `papel` usado nas tarefas vivas contra os papeis que existem. Pega
  // producao, nao so documento: e o que teria mostrado `papel: diretor` fora do enum.
  const raizTarefas = path.join(projectRoot, "research", "tarefas");
  if (fs.existsSync(raizTarefas) && papeisReais.size) {
    for (const dir of fs.readdirSync(raizTarefas).filter((d) => /^T-\d+$/.test(d))) {
      const arquivo = path.join(raizTarefas, dir, "tarefa.md");
      if (!fs.existsSync(arquivo)) continue;
      const papel = (fs.readFileSync(arquivo, "utf8").match(/^papel: (.+)$/m) || [])[1];
      if (papel && !papeisReais.has(papel.trim()) && !papeisAposentados.has(papel.trim())) issues.push(`research/tarefas/${dir}/tarefa.md: papel '${papel.trim()}' nao tem arquivo em governanca/papeis/`);
    }
  }

  // Par 6 — o enum de `estado` de OPORTUNIDADE no schema contra OPPORTUNITY_STATES (a copia
  // de codigo que valida cada arquivo, em `validateOpportunity`) e contra STATES de
  // `oportunidades.js` (a lista que a CLI usa para criar e mutar oportunidades). Os Pares 1-5
  // ja cobriam estado de tarefa, papeis e classe; nenhum cobria estado de OPORTUNIDADE, e foi
  // exatamente essa ausencia que deixou `DEC-006` secao 4 contar "4 pontos" enquanto o
  // inventario de `T-170` achava dezoito superficies, sem nada acusar a divergencia (`T-171`).
  const schemaOportunidade = ler("research/schemas/oportunidade.schema.md");
  if (schemaOportunidade) {
    const enumEstado = enumeracaoDe(schemaOportunidade, "estado:");
    if (enumEstado) {
      const { STATES: estadosCodigoOportunidades } = require("./oportunidades.js");
      const naNorma = new Set(enumEstado);
      const todos = new Set([...naNorma, ...OPPORTUNITY_STATES, ...estadosCodigoOportunidades]);
      for (const estado of todos) {
        const emNorma = naNorma.has(estado);
        const emValidar = OPPORTUNITY_STATES.has(estado);
        const emOportunidades = estadosCodigoOportunidades.has(estado);
        if (emNorma && emValidar && emOportunidades) continue;
        const ausenteDe = [];
        if (!emNorma) ausenteDe.push("schema (research/schemas/oportunidade.schema.md)");
        if (!emValidar) ausenteDe.push("OPPORTUNITY_STATES (validar.js)");
        if (!emOportunidades) ausenteDe.push("STATES (oportunidades.js)");
        issues.push(`estado de oportunidade '${estado}' ausente de: ${ausenteDe.join(", ")}`);
      }
    }
  }
}

function validateResearch(projectRoot) {
  const root = path.join(projectRoot, "research");
  const issues = [];
  const warnings = [];
  const ids = new Map();
  const files = listMarkdownFiles(root, { exclude: ["projecoes", "bundle", "lease", "outbox"] });
  const isentos = caminhosIsentos(projectRoot);
  for (const file of files) {
    let parsed;
    try {
      parsed = parseMarkdownFile(file);
    } catch (error) {
      issues.push(error.message);
      continue;
    }
    const label = path.relative(projectRoot, file).replace(/\\/g, "/");
    if (!parsed.metadata) {
      issues.push(`${label}: documento sem front matter`);
      continue;
    }
    validateMetadata(parsed.metadata, file, issues, isentos);
    validateVerificacaoFormal(parsed.metadata, file, projectRoot, issues);
    validateAssertionBlocks(parsed.body, file, issues);
    if (parsed.metadata.tipo_documento === "investigacao.oportunidade") {
      validateOpportunity(parsed.metadata, parsed.body, file, projectRoot, issues);
    }
    if (parsed.metadata.id) {
      if (ids.has(parsed.metadata.id)) issues.push(`${label}: id duplicado com ${ids.get(parsed.metadata.id)}`);
      else ids.set(parsed.metadata.id, label);
    }
  }
  validateLinksAndBlocks(files, projectRoot, issues, isentos);
  validateHistories(files, projectRoot, issues, warnings);
  validateCodeHeaders(projectRoot, issues);
  const externos = validateExternalSourceRoots(projectRoot, issues, warnings, ids, isentos);
  validateCriticalReviews(projectRoot, issues);
  validateNormVsCode(projectRoot, issues);
  conferirCatraca(projectRoot, issues);
  validateDefectClass(projectRoot, issues);
  validateOpportunityReservations(projectRoot, issues);
  const ownershipPath = path.join(root, "migracao", "propriedade.md");
  if (!fs.existsSync(ownershipPath)) issues.push("research/migracao/propriedade.md: ausente");
  else {
    try {
      validateOwnership(parseOwnershipFile(ownershipPath), projectRoot, { warnings });
    } catch (error) {
      issues.push(...(error.issues || [error.message]));
    }
  }
  const retiredArtifacts = findRetiredDatabaseArtifacts(projectRoot);
  if (retiredArtifacts.length) issues.push(`artefatos SQLite aposentados reapareceram: ${retiredArtifacts.join(", ")}`);
  const packagePath = path.join(projectRoot, "package.json");
  if (fs.existsSync(packagePath) && /better-sqlite3|research:reindex|rebuild_db|sync_registry/.test(fs.readFileSync(packagePath, "utf8"))) {
    issues.push("package.json: dependencia ou comando SQLite aposentado reapareceu");
  }
  return { ok: issues.length === 0, issues, warnings, files: files.length, ids: ids.size, externos };
}

if (require.main === module) {
  const projectRoot = path.resolve(__dirname, "..", "..");
  const result = validateResearch(projectRoot);
  result.warnings.forEach((warning) => console.warn(`[AVISO] ${warning}`));
  if (!result.ok) {
    console.error(`[RESEARCH] FALHOU (${result.issues.length} erro(s))`);
    result.issues.forEach((issue) => console.error(`- ${issue}`));
    process.exitCode = 1;
  } else {
    const suffix = result.warnings.length ? `, ${result.warnings.length} aviso(s)` : "";
    const externos = result.externos ? `, ${result.externos} em fontes/fontes-tNNN/` : "";
    console.log(`[RESEARCH] PASSOU: ${result.files} documentos, ${result.ids} IDs${externos}${suffix}`);
  }
}

// `normalizeWikiTarget` foi exportada em 2026-08-26 para o painel de leitura. O comportamento
// nao muda; o que muda e que a lista de raizes de projeto (`research|obsidian|legacy|
// fontes-legadas`) passa a ter UM dono. Copia-la para `painel/servidor.js` repetiria o defeito
// que `lib/legado.js:13-15` documenta — raiz do legado escrita a mao em dois lugares, o rename
// de 425706c mudou um so, e `brain.js` leu o grafo de diretorio inexistente por tres dias
// (OP-317). Wikilink que resolve no portao e nao resolve no painel seria a mesma divergencia.
module.exports = { ALLOWED, AXIOMAS_LEAN_PERMITIDOS, conferirVerificacaoFormal, digestoLean, validateNormVsCode, validateOpportunityReservations, DOCUMENT_TYPES, RELATIONS, STATEMENT_TYPES, SUPPORT_MODES, historyExistsAfterBriefRetry, normalizeWikiTarget, validateResearch };
