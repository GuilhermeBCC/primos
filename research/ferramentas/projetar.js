// research-meta
// id: research.ferramentas.projetar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-10-08
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseRegistryFile } = require("../../lib/registry-parser");
const { listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { ownershipByEntity, parseOwnershipFile, validateOwnership } = require("./propriedade");
const { bloqueios } = require("./revisao-critica");
const { caminhoLegado, relativoLegado } = require("../../lib/legado");

const STATUS_MAP = {
  CONFIRMED: "confirmed",
  PARTIAL: "partial",
  RETRACTED: "retracted",
};

const EPISTEMIC_STATUS_MAP = {
  confirmado_no_escopo: "confirmed",
  apoiado: "partial",
  apoiado_parcialmente: "partial",
  em_teste: "partial",
  nao_testado: "partial",
  inconclusivo: "partial",
  contestado: "partial",
  refutado: "retracted",
  retratado: "retracted",
  superado: "partial",
};

function humanize(value) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function parseFrontiers(registryContent, claims) {
  const definitions = new Map();
  for (const line of registryContent.split(/\r?\n/)) {
    const match = line.match(/^###\s+(?:Fronteira\s+)?(F-\d+):\s*(.+)$/);
    if (match && !definitions.has(match[1])) definitions.set(match[1], match[2].trim());
  }
  const scopeIds = [...new Set(claims.map((claim) => claim.frontier || claim.scope).filter((scope) => /^F-/.test(scope)))];
  return scopeIds.map((id, index) => ({
    id,
    title: definitions.get(id) || id,
    status: "ativa",
    color: ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"][index % 6],
    icon: "F",
    claims: claims.filter((claim) => (claim.frontier || claim.scope) === id && claim.status !== "retracted").map((claim) => claim.id),
    retracted: claims.filter((claim) => (claim.frontier || claim.scope) === id && claim.status === "retracted").map((claim) => claim.id),
  }));
}

function parseObjectives(stateContent, claims) {
  const objectives = new Map();
  for (const line of stateContent.split(/\r?\n/)) {
    const match = line.match(/^(O-\d+)\s+(.+?)(?:\s{2,}|\s+[✅🔍🟢])/u);
    if (match) objectives.set(match[1], humanize(match[2].trim()));
  }
  for (const claim of claims) {
    const scope = claim.frontier || claim.scope;
    if (/^O-/.test(scope) && !objectives.has(scope)) objectives.set(scope, scope);
  }
  return [...objectives].map(([id, title]) => ({ id, title, status: "ativa", icon: "O", color: "#10b981", frontiers: [] }));
}

function applyResearchOwnership(claims, manifest, projectRoot) {
  const byEntity = ownershipByEntity(manifest);
  return claims.map((claim) => {
    const ownership = byEntity.get(claim.id);
    if (!ownership || ownership.fase !== "migrada") return claim;
    const destination = path.resolve(projectRoot, ownership.destino.replace(/`/g, ""));
    const metadata = parseMarkdownFile(destination).metadata || {};
    return {
      ...claim,
      status: EPISTEMIC_STATUS_MAP[metadata.estado_epistemico] || claim.status,
      detail: metadata.resumo || claim.detail,
      evidence_dossier: ownership.destino.replace(/`/g, ""),
      source: "research",
      rigor: metadata.rigor || null,
      statement_type: metadata.tipo_enunciado || null,
    };
  });
}

// Parecer critico bloqueante aberto e a condicao 2 da barra de AGENTS.md secao 2.5 — a que
// impede a promocao. Ela nao aparecia aqui: C-020, C-043 e C-097 sairam da projecao como
// `confirmed` limpos enquanto tinham parecer aberto contra eles, e a projecao e a superficie
// mais lida do projeto. Quem consultava nao via o que bloqueava.
//
// Isto NAO reclassifica nada: `status` continua vindo do registro canonico. O que a projecao
// ganha e um eixo separado — `contested` — porque estado epistemico e objecao aberta sao
// coisas distintas, e derivar um do outro seria a inferencia entre eixos que a taxonomia
// proibe.
function applyOpenObjections(claims, projectRoot) {
  const abertos = bloqueios(projectRoot);
  if (!abertos.size) return claims;
  return claims.map((claim) => {
    const pareceres = abertos.get(claim.id);
    return pareceres ? { ...claim, contested: true, contested_by: pareceres.map((p) => p.id), objections: pareceres } : claim;
  });
}

// O REGISTRY afirma os dois estados para os mesmos claims: a prosa da fronteira diz
// "**Claims retratados**: C-012, C-013" e a tabela diz ✅ e ⚠️. O parser le a TABELA, entao
// toda projecao derivada propagava `C-012 = confirmed` sem avisar — medido em T-014.
//
// Isto e pior que ligacao faltante: ligacao faltante e silencio, e aqui o registro afirma as
// duas coisas e a maquina escolhe uma. A projecao passa a carregar a contradicao em vez de
// resolve-la, porque resolver altera o registro canonico e depende de revisao cientifica
// (categoria (c) de T-014). Aviso, nao excecao: derrubar a projecao inteira bloquearia todo
// mundo por algo que ninguem nesta camada tem autoridade para consertar.
function applyRegistryContradictions(claims, registryContent) {
  const declaradosRetratados = new Set();
  for (const line of registryContent.split(/\r?\n/)) {
    const m = line.match(/\*\*Claims retratados\*\*:\s*(.*)$/);
    if (!m) continue;
    // Corta na travessao. Depois dele vem comentario, e comentario cita claim no papel
    // OPOSTO: "C-012, C-013 (R-09, R-10) — mecanismo agora explicado por C-108" retrata os
    // dois primeiros e nomeia o terceiro como a EXPLICACAO. Ler a linha inteira marcava
    // C-108 como contradito, que e o mesmo erro de sentido que T-014 achou no ledger.
    for (const id of m[1].split("—")[0].match(/C-\d+/g) || []) declaradosRetratados.add(id);
  }
  if (!declaradosRetratados.size) return { claims, contradictions: [] };
  const contradictions = [];
  const marcados = claims.map((claim) => {
    if (!declaradosRetratados.has(claim.id) || claim.status === "retracted") return claim;
    contradictions.push({ id: claim.id, prosa: "retratado", tabela: claim.status });
    return { ...claim, registry_contradiction: { prosa: "retratado", tabela: claim.status } };
  });
  return { claims: marcados, contradictions };
}

// Vizinhanca externa: trabalho publicado fora do projeto que incide sobre o TERRENO de um
// claim. Um claim cujo terreno tem publicacao externa e cuja pagina nao diz isso e defeito —
// foi preciso uma leitura manual em 12/ago para alguem notar que o estado da arte de zeros na
// linha critica tinha mudado, e nada no registro apontava para la.
//
// Eixo SEPARADO de `status` e de `contested`, e a distincao e o ponto:
//
//   contested            ha parecer critico bloqueante ABERTO contra a entidade. E juizo, e
//                        e a condicao 2 da barra: impede promocao.
//   vizinhanca externa   existe trabalho externo registrado no mesmo terreno. NAO e juizo:
//                        nao apoia e nao contesta. So diz "isto existe, leia antes".
//
// A tentacao de ler o selo como corroboracao e real — quem montou este registro cometeu
// exatamente esse erro ao repassar "C-108 sai reforcado" antes de ler a fonte. Por isso a
// legenda no topo do index.md diz o que o selo NAO significa, e nao so o que ele significa.
//
// O vinculo mora na FONTE (campo `entidades_vizinhas`), nunca no dossie do claim: dossie em
// fase `preparada` e transcricao do legado e nao admite atribuicao, e a projecao e regeneravel
// justamente para carregar este tipo de leitura sem tocar na superficie transcrita.
function applyExternalNeighbourhood(claims, projectRoot) {
  const dir = path.join(projectRoot, "research", "evidencias", "externas");
  if (!fs.existsSync(dir)) return { claims, fontes: [] };
  const porClaim = new Map();
  const fontes = [];
  for (const arquivo of listMarkdownFiles(dir)) {
    if (arquivo.endsWith(".log.md")) continue;
    let meta;
    try { meta = parseMarkdownFile(arquivo).metadata || {}; } catch { continue; }
    if (!String(meta.tipo_documento || "").startsWith("evidencia.fonte_")) continue;
    const vizinhas = Array.isArray(meta.entidades_vizinhas) ? meta.entidades_vizinhas : [];
    if (!vizinhas.length) continue;
    const fonte = {
      id: String(meta.id),
      titulo: meta.fonte_titulo ? String(meta.fonte_titulo) : String(meta.id),
      url: meta.fonte_url ? String(meta.fonte_url) : null,
      documento: path.relative(projectRoot, arquivo).split(path.sep).join("/"),
      entidades: vizinhas.map(String),
    };
    fontes.push(fonte);
    for (const entidade of fonte.entidades) {
      if (!porClaim.has(entidade)) porClaim.set(entidade, []);
      porClaim.get(entidade).push(fonte);
    }
  }
  if (!porClaim.size) return { claims, fontes };
  const marcados = claims.map((claim) => {
    const vizinhas = porClaim.get(claim.id);
    return vizinhas
      ? { ...claim, external_neighbours: vizinhas.map((f) => ({ id: f.id, titulo: f.titulo, url: f.url, documento: f.documento })) }
      : claim;
  });
  // Fonte que declara vizinhanca com entidade inexistente e defeito da fonte, nao do registro:
  // sinalizar e barato e o silencio custaria um link morto que ninguem revisita.
  const conhecidos = new Set(claims.map((c) => c.id));
  const orfas = [...porClaim.keys()].filter((id) => !conhecidos.has(id));
  return { claims: marcados, fontes, orfas };
}

function projectionSourceDigest(projectRoot, manifest, fixedPaths) {
  const migrated = manifest.records
    .filter((record) => record.fase === "migrada")
    .map((record) => record.destino.replace(/`/g, ""));
  const files = [...new Set([...fixedPaths, ...migrated])].sort();
  const hash = crypto.createHash("sha256");
  for (const relative of files) {
    const absolute = path.resolve(projectRoot, relative);
    hash.update(relative).update("\0").update(fs.readFileSync(absolute)).update("\0");
  }
  return hash.digest("hex");
}

function validateRetractionLedger(registryRetractions, content, source = "RETRACTIONS.md") {
  const ids = [];
  for (const line of content.split(/\r?\n/)) {
    const match = line.match(/^(R-\d+)\s*\|/);
    if (match) ids.push(match[1]);
  }
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  const registryIds = registryRetractions.map((item) => item.id);
  const missing = registryIds.filter((id) => !ids.includes(id)), extra = ids.filter((id) => !registryIds.includes(id));
  if (duplicates.length || missing.length || extra.length) {
    const error = new Error(`${source} diverge do REGISTRY (duplicadas: ${[...new Set(duplicates)].join(", ") || "nenhuma"}; ausentes: ${missing.join(", ") || "nenhuma"}; extras: ${extra.join(", ") || "nenhuma"})`);
    error.code = "RETRACTION_LEDGER_DIVERGED";
    throw error;
  }
  return ids;
}

// ENUMERAR PELA UNIAO, e nao por um lado so.
//
// Ate 2026-08-31 esta projecao montava a lista inteira de `registry.claims` e so sobrepunha
// campos do dossie quando a fase era `migrada`. Como NENHUMA entidade jamais esteve em
// `migrada`, a superficie mais lida do projeto — `index.md`, `graph.json` e a API de
// `brain.js` — era 100% legado, e a camada `research/` nao aparecia nela nem como existencia.
//
// A TROCA CEGA SERIA PIOR, e e por isso que isto nao e uma troca de fonte. Medido no dia:
// o `REGISTRY` tem 80 claims e `research/evidencias/brain/` tem 70 dossies. Enumerar so de
// `research/` publicaria 70 e sumiria com 10 sem dizer nada — e projecao que encolhe sem se
// declarar e pior que projecao legada, porque parece completa.
//
// Entao a lista e a UNIAO, e cada claim carrega de onde veio. O que a projecao ganha nao e
// mudar de fonte: e passar a MEDIR a distancia entre as duas, que e o numero que diz quando a
// leitura do legado pode cair.
//
// O QUE ISTO NAO FAZ: nao mexe em autoridade. O conteudo de entidade em fase `preparada`
// continua vindo do legado. A norma NAO e `AGENTS.md` §2.4 (essa e "Todo numero cita sua
// fonte"): a regra esta em `AGENTS.md`, sob "## 4. Onde esta a norma" — a linha e MEDIDA por
// `linhaNormaAutoridade` a cada projecao, nao escrita a mao (Z-096) —, e a
// tabela por entidade e `research/migracao/propriedade.md`. `applyResearchOwnership` sobrepoe
// so em `migrada`. Enumerar e dizer QUEM esta na lista; autoridade e dizer DE ONDE vem o
// conteudo de quem esta nela. As duas se parecem e sao coisas diferentes.
// Z-096 (2026-10-08): a projecao escrevia `AGENTS.md`:254 como literal, e cada linha acrescentada
// acima da secao 4 tirava o endereco do lugar — segunda vez (a primeira foi 252 -> 254 em T-176).
// Agora a linha e medida pelo TEXTO da norma; se o texto sumir, devolve null e a projecao cita a
// secao sem numero em vez de publicar um endereco falso.
const NORMA_AUTORIDADE = /continua autoritativo enquanto a entidade estiver em/;
function linhaNormaAutoridade(projectRoot) {
  const arquivo = path.join(projectRoot, "AGENTS.md");
  if (!fs.existsSync(arquivo)) return null;
  const indice = fs.readFileSync(arquivo, "utf8").split("\n").findIndex((linha) => NORMA_AUTORIDADE.test(linha));
  return indice < 0 ? null : indice + 1;
}

function enumerarClaims(registry, projectRoot) {
  const dir = path.join(projectRoot, "research", "evidencias", "brain");
  const dossies = new Map();
  if (fs.existsSync(dir)) {
    for (const entrada of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entrada.isDirectory()) continue;
      const arquivo = path.join(dir, entrada.name, "evidencia.md");
      if (!fs.existsSync(arquivo)) continue;
      let meta = {};
      try { meta = parseMarkdownFile(arquivo).metadata || {}; } catch { /* validar.js reporta ilegivel */ }
      // `legado_id` quando existe, nome do diretorio como fallback. Divergencia entre os dois
      // e achado, e por isso ela e REGISTRADA em vez de resolvida em silencio.
      const id = String(meta.legado_id || entrada.name).trim();
      dossies.set(id, {
        id,
        diretorio: entrada.name,
        divergencia_de_id: meta.legado_id && String(meta.legado_id).trim() !== entrada.name ? entrada.name : null,
        rigor: meta.rigor || null,
        tipo_enunciado: meta.tipo_enunciado || null,
      });
    }
  }

  const noRegistry = new Map(registry.claims.map((c) => [c.id, c]));
  const soLegado = registry.claims.filter((c) => !dossies.has(c.id)).map((c) => c.id);
  const soResearch = [...dossies.keys()].filter((id) => !noRegistry.has(id));
  const divergenciasDeId = [...dossies.values()].filter((d) => d.divergencia_de_id).map((d) => `${d.diretorio} declara ${d.id}`);

  const claims = registry.claims.map((claim) => ({
    id: claim.id,
    text: claim.claim,
    status: STATUS_MAP[claim.status],
    frontier: claim.scope,
    date: claim.date,
    detail: claim.evidence,
    evidence: claim.evidence,
    retraction: claim.retraction,
    source: "obsidian",
    presente_em: dossies.has(claim.id) ? "ambos" : "so_legado",
  }));

  // Claim que existe como dossie e nao existe no `REGISTRY` entra na lista mesmo assim, e
  // entra DECLARADO. Hoje sao zero; o dia em que deixar de ser zero e achado — significa que a
  // camada nova ganhou entidade que o legado nunca teve, e ninguem enxergaria isso se a
  // enumeracao continuasse saindo so do legado.
  for (const id of soResearch) {
    const d = dossies.get(id);
    claims.push({
      id, text: null, status: null, frontier: null, date: null,
      detail: null, evidence: null, retraction: null,
      source: "research", presente_em: "so_research",
      rigor: d.rigor, statement_type: d.tipo_enunciado,
    });
  }

  return {
    claims,
    reconciliacao: {
      total: claims.length,
      no_registry: registry.claims.length,
      com_dossie: dossies.size,
      ambos: claims.filter((c) => c.presente_em === "ambos").length,
      so_legado: soLegado,
      so_research: soResearch,
      divergencias_de_id: divergenciasDeId,
    },
  };
}

function buildGraph(options = {}) {
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const registryPath = caminhoLegado(projectRoot, "brain", "REGISTRY.md");
  const statePath = caminhoLegado(projectRoot, "brain", ".research", "STATE.md");
  const retractionsPath = caminhoLegado(projectRoot, "brain", ".research", "RETRACTIONS.md");
  const registryRel = relativoLegado(projectRoot, "brain", "REGISTRY.md");
  const stateRel = relativoLegado(projectRoot, "brain", ".research", "STATE.md");
  const retractionsRel = relativoLegado(projectRoot, "brain", ".research", "RETRACTIONS.md");
  const ownershipPath = path.join(projectRoot, "research", "migracao", "propriedade.md");
  const registry = parseRegistryFile(registryPath);
  if (fs.existsSync(retractionsPath)) validateRetractionLedger(registry.retractions, fs.readFileSync(retractionsPath, "utf8"), retractionsPath);
  const manifest = fs.existsSync(ownershipPath)
    ? validateOwnership(parseOwnershipFile(ownershipPath), projectRoot)
    : { records: [] };
  const fixedSources = [
    registryRel,
    stateRel,
    retractionsRel,
    "research/migracao/propriedade.md",
  ].filter((relative) => fs.existsSync(path.resolve(projectRoot, relative)));

  const enumeracao = enumerarClaims(registry, projectRoot);
  let claims = enumeracao.claims;
  claims = applyResearchOwnership(claims, manifest, projectRoot);
  claims = applyOpenObjections(claims, projectRoot);
  const contradicoes = applyRegistryContradictions(claims, registry.content);
  claims = contradicoes.claims;
  const vizinhanca = applyExternalNeighbourhood(claims, projectRoot);
  claims = vizinhanca.claims;
  const frontiers = parseFrontiers(registry.content, claims);
  const stateContent = fs.existsSync(statePath) ? fs.readFileSync(statePath, "utf8") : "";
  const retractions = registry.retractions.map((item) => {
    const linkedClaim = registry.claims.find((claim) => claim.retraction === item.id);
    return {
      id: item.id,
      claim: item.claim,
      reason: item.reason,
      date: item.date,
      evidence: item.evidence,
      claimId: linkedClaim?.id || null,
    };
  });
  return {
    meta: {
      title: "Segundo Cerebro — projecao dos arquivos do projeto",
      author: "Guilherme Farias Lima",
      source_digest: projectionSourceDigest(projectRoot, manifest, fixedSources),
      norma_autoridade_linha: linhaNormaAutoridade(projectRoot),
      stats: {
        objectives: parseObjectives(stateContent, claims).length,
        frontiers: frontiers.length,
        claims_confirmed: claims.filter((claim) => claim.status === "confirmed").length,
        claims_partial: claims.filter((claim) => claim.status === "partial").length,
        claims_retracted: claims.filter((claim) => claim.status === "retracted").length,
        claims_contested: claims.filter((claim) => claim.contested).length,
        claims_registry_contradiction: contradicoes.contradictions.length,
        claims_with_external_neighbours: claims.filter((claim) => claim.external_neighbours).length,
        retractions_total: retractions.length,
        // A distancia entre as duas camadas, publicada. Enquanto `so_legado` nao for vazio, a
        // leitura do `REGISTRY` nao pode cair — e o numero diz exatamente quanto falta.
        claims_so_legado: enumeracao.reconciliacao.so_legado.length,
        claims_so_research: enumeracao.reconciliacao.so_research.length,
        claims_em_ambos: enumeracao.reconciliacao.ambos,
        // A segunda metade do criterio de encerramento era prosa fixa ("nenhuma entidade
        // alcancou `migrada`"), e prosa fixa nao acompanha a promocao. Agora e contada.
        entidades_total: manifest.records.length,
        entidades_migradas: manifest.records.filter((record) => record.fase === "migrada").length,
      },
      projection: true,
      canonical_sources: [
        registryRel,
        stateRel,
        "research/migracao/propriedade.md",
        "research/evidencias/**",
      ],
    },
    reconciliacao: enumeracao.reconciliacao,
    objectives: parseObjectives(stateContent, claims),
    frontiers,
    claims,
    retractions,
    external_sources: vizinhanca.fontes,
    external_orphans: vizinhanca.orfas || [],
    connections: [],
    next_steps: [],
    completed: [],
    articles: [],
  };
}

// Nomeia QUAL das duas divergencias esta aberta. Dizer "falta dossie para N claim(s)" quando
// a divergencia e do outro lado descreveria o estado errado com o numero certo.
function descreveDivergencia(stats) {
  const partes = [];
  if (stats.claims_so_legado) partes.push(`falta dossie em \`research/\` para ${stats.claims_so_legado} claim(s)`);
  if (stats.claims_so_research) partes.push(`${stats.claims_so_research} claim(s) existem so em \`research/\`, sem linha no \`REGISTRY\``);
  return partes.join(" e ");
}

// A fase e contada do manifesto, nao afirmada em prosa: no dia da primeira promocao a linha
// acompanha sozinha.
function descreveMigracao(stats) {
  if (!stats.entidades_total) return "o manifesto de propriedade nao declara entidade alguma";
  if (!stats.entidades_migradas) return `nenhuma das ${stats.entidades_total} entidades do manifesto alcancou a fase \`migrada\``;
  if (stats.entidades_migradas === stats.entidades_total) return `as ${stats.entidades_total} entidades do manifesto estao em \`migrada\``;
  return `${stats.entidades_migradas} das ${stats.entidades_total} entidades do manifesto estao em \`migrada\``;
}

function descreveCondicaoMigracao(stats) {
  if (!stats.entidades_total) return "o manifesto declarar ao menos uma entidade";
  const restantes = stats.entidades_total - stats.entidades_migradas;
  if (restantes <= 0) return "todas as entidades permanecerem em `migrada`";
  if (restantes === stats.entidades_total) return `as ${stats.entidades_total} entidades do manifesto alcancarem a fase \`migrada\``;
  if (restantes === 1) return "a entidade restante alcancar a fase `migrada`";
  return `as ${restantes} entidades restantes alcancarem a fase \`migrada\``;
}

// T-304 (OP-1005/Z-105): claim `so_research` (dossie nativo) nasce com `text` e `status` nulos no grafo — nao ha linha de REGISTRY de onde
// tira-los. Na renderizacao, nulo vira ROTULO do dossie (id, rigor e tipo de enunciado, que o grafo ja carrega) e estado "so research",
// nunca a palavra `null`. O grafo (`graph.json`) nao muda.
function rotuloDoClaim(claim) {
  if (claim.text !== null && claim.text !== undefined) return claim.text;
  if (claim.presente_em === "so_research") {
    return `dossie nativo ${claim.id} (${[claim.rigor, claim.statement_type].filter(Boolean).join(", ") || "sem rigor declarado"}); enunciado em research/evidencias/brain/${claim.id}/evidencia.md`;
  }
  return "";
}
function estadoDoClaim(claim) {
  if (claim.status !== null && claim.status !== undefined) return claim.status;
  return claim.presente_em === "so_research" ? "so research" : "sem estado";
}

function renderIndex(graph) {
  return [
    "---",
    "id: PROJ-INDEX-PESQUISA",
    "tipo_documento: operacao.estado",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    "---",
    "",
    "# Projecao do estado de pesquisa",
    "",
    "> GERADO AUTOMATICAMENTE. Nao editar; nao e fonte cientifica.",
    "",
    `- Claims: ${graph.claims.length}`,
    `- Confirmados: ${graph.meta.stats.claims_confirmed}`,
    `- Parciais: ${graph.meta.stats.claims_partial}`,
    `- Retratados: ${graph.meta.stats.claims_retracted}`,
    `- Retratacoes registradas: ${graph.retractions.length}`,
    `- **Contestados** (parecer critico bloqueante aberto): ${graph.meta.stats.claims_contested}`,
    `- **Contradicao no REGISTRY** (prosa diz retratado, tabela diz outra coisa): ${graph.meta.stats.claims_registry_contradiction}`,
    `- **Com vizinhanca externa registrada**: ${graph.meta.stats.claims_with_external_neighbours}`,
    "",
    "## Reconciliacao das duas camadas",
    "",
    "> A lista acima e a UNIAO de `research/evidencias/brain/` com a tabela do `REGISTRY`, e nao",
    "> uma nem outra. Ate 2026-08-31 ela saia so do legado; enumerar so de `research/` teria",
    "> publicado menos claims sem dizer quais faltavam, que e pior — projecao que encolhe sem se",
    "> declarar parece completa.",
    "",
    "> **Isto nao e autoridade.** Enquanto a fase for `preparada`, o CONTEUDO do claim continua",
    `> vindo do legado (\`AGENTS.md\`${graph.meta.norma_autoridade_linha ? `:${graph.meta.norma_autoridade_linha}` : ""}, sob "## 4. Onde esta a norma"; a tabela por entidade e`,
    "> `research/migracao/propriedade.md`). O que esta secao mede e quem esta na lista, nao de onde",
    "> vem o texto de quem esta nela.",
    "",
    `- nas duas camadas: **${graph.meta.stats.claims_em_ambos}**`,
    `- so no legado, ainda sem dossie em \`research/\`: **${graph.meta.stats.claims_so_legado}**${graph.reconciliacao.so_legado.length ? ` — ${graph.reconciliacao.so_legado.join(", ")}` : ""}`,
    `- so em \`research/\`, sem linha no \`REGISTRY\`: **${graph.meta.stats.claims_so_research}**${graph.reconciliacao.so_research.length ? ` — ${graph.reconciliacao.so_research.join(", ")}` : ""}`,
    ...(graph.reconciliacao.divergencias_de_id.length
      ? [`- **diretorio e \`legado_id\` divergem** em ${graph.reconciliacao.divergencias_de_id.length}: ${graph.reconciliacao.divergencias_de_id.join("; ")}`]
      : []),
    "",
    // O gatilho e a UNIAO das duas divergencias, nao `so_legado` sozinho. Ate 2026-09-01 esta
    // condicao lia so `claims_so_legado`: no regime `so_legado == 0` com `so_research > 0` a
    // projecao publicava "as duas camadas enumeram o mesmo conjunto" DUAS LINHAS abaixo da
    // linha que lista os claims que so existem em uma delas. O mecanismo escrito para tornar
    // esse dia visivel era exatamente o que mentia nele.
    ...(graph.meta.stats.claims_so_legado + graph.meta.stats.claims_so_research
      ? ["> **Quando a leitura do legado pode cair:** quando as duas listas acima ficarem vazias",
         "> E todas as entidades estiverem em fase `migrada`. As duas condicoes, nao uma. Hoje",
         `> ${descreveDivergencia(graph.meta.stats)}, e ${descreveMigracao(graph.meta.stats)}`,
         "> — a promocao tem comando proprio desde 2026-08-31 (`migrar.js promote`) e e ato do",
         "> revisor-integrador, nao desta projecao.", ""]
      : graph.meta.stats.entidades_migradas === graph.meta.stats.entidades_total
        ? ["> **As duas camadas enumeram o mesmo conjunto e todas as entidades estao em",
           "> `migrada`.** As duas condicoes fecharam: a leitura do `REGISTRY` e redundante para",
           "> enumerar e pode cair.", ""]
        : ["> **As duas camadas enumeram o mesmo conjunto.** Falta so a fase: a leitura do legado",
           `> pode cair quando ${descreveCondicaoMigracao(graph.meta.stats)}.`, ""]),
    ...(graph.meta.stats.claims_contested
      ? ["> Claim marcado `CONTESTADO` tem parecer bloqueante ABERTO contra ele. Isso nao muda",
         "> o estado epistemico — muda o que a barra de `AGENTS.md` §2.5 permite: a condicao 2",
         "> recusa promocao enquanto durar. Nao usar como premissa sem ler o parecer.", ""]
      : []),
    // A legenda diz primeiro o que o selo NAO significa. Selo de vizinhanca lido como
    // corroboracao e o erro que esta projecao existe para nao induzir — e ele ja foi cometido
    // uma vez, por leitura apressada de fonte externa.
    ...(graph.meta.stats.claims_with_external_neighbours
      ? ["> `VIZINHANCA EXTERNA` aponta trabalho publicado FORA deste projeto que incide sobre o",
         "> mesmo terreno do claim. **Nao e apoio e nao e contestacao**: nao altera enunciado,",
         "> estado epistemico nem rigor, e nao conta para condicao alguma da barra de `AGENTS.md`",
         "> §2.5. O selo diz apenas *isto existe, leia antes de trabalhar aqui*. A avaliacao de",
         "> impacto, quando houver, e documento proprio — para `EXT-ZETA23` e `AUD-ZETA23`, que",
         "> concluiu **sem impacto medido** sobre os 79 claims.", ""]
      : []),
    ...graph.frontiers.flatMap((frontier) => [
      `## ${frontier.id} — ${frontier.title}`,
      "",
      ...graph.claims.filter((claim) => claim.frontier === frontier.id).map((claim) => {
        const selo = [claim.contested ? `**[CONTESTADO: ${claim.contested_by.join(", ")}]**` : null, claim.registry_contradiction ? `**[REGISTRY SE CONTRADIZ: prosa diz retratado, tabela diz ${claim.registry_contradiction.tabela}]**` : null, claim.external_neighbours ? `**[VIZINHANCA EXTERNA: ${claim.external_neighbours.map((f) => f.id).join(", ")}]**` : null].filter(Boolean).join(" ");
        const sufixo = selo ? ` ${selo}` : "";
        return `- ${claim.id}: ${rotuloDoClaim(claim)} (${estadoDoClaim(claim)})${sufixo}`;
      }),
      "",
    ]),
  ].join("\n");
}

function renderHtml(graph) {
  const rows = graph.claims.map((claim) => `<tr><td>${claim.id}</td><td>${estadoDoClaim(claim)}</td><td>${String(rotuloDoClaim(claim)).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c])}</td><td>${claim.source}</td></tr>`).join("\n");
  return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Projecao da pesquisa</title><body><h1>Projecao da pesquisa</h1><p><strong>Gerado automaticamente; nao e fonte cientifica.</strong></p><table border="1"><thead><tr><th>ID</th><th>Estado</th><th>Enunciado</th><th>Fonte</th></tr></thead><tbody>${rows}</tbody></table></body></html>`;
}

function writeProjections(options = {}) {
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const output = path.join(projectRoot, "research", "projecoes");
  const graph = buildGraph({ projectRoot });
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(path.join(output, "graph.json"), `${JSON.stringify(graph, null, 2)}\n`, "utf8");
  fs.writeFileSync(path.join(output, "index.md"), `${renderIndex(graph)}\n`, "utf8");
  fs.writeFileSync(path.join(output, "index.html"), renderHtml(graph), "utf8");
  return graph;
}

if (require.main === module) {
  const graph = writeProjections();
  console.log(`[PROJECAO] PASSOU: ${graph.claims.length} claims, ${graph.retractions.length} retratacoes`);
  if (graph.external_orphans?.length) console.warn(`[PROJECAO] AVISO: vizinhanca declarada para entidade inexistente: ${graph.external_orphans.join(", ")} — defeito da fonte externa, nao do registro.`);
  if (graph.meta.stats.claims_with_external_neighbours) console.log(`[PROJECAO] ${graph.meta.stats.claims_with_external_neighbours} claim(s) com vizinhanca externa registrada — selo neutro, nao e apoio nem contestacao.`);
  if (graph.meta.stats.claims_registry_contradiction) console.warn(`[PROJECAO] AVISO: ${graph.meta.stats.claims_registry_contradiction} claim(s) com contradicao no REGISTRY — a projecao marca, nao resolve: resolver e revisao cientifica sobre o registro canonico.`);
}

module.exports = { buildGraph, renderHtml, renderIndex, validateRetractionLedger, writeProjections };
