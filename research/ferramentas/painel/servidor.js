#!/usr/bin/env node
// research-meta
// id: research.ferramentas.painel.servidor
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-09-07
//
// Servidor do painel de leitura. `node:http` puro, zero dependencia: `package.json` nao tem
// `dependencies` nem `devDependencies`, e a primeira dependencia do projeto nao vai ser para
// servir arquivo estatico.
//
// SO LEITURA, e isso e regra e nao configuracao: nao existe rota de escrita, nao existe
// `writeFileSync` neste arquivo. Escrita canonica tem ator, rito e ferramenta propria, e um
// segundo caminho de escrita seria o dual-write que o principio 7 de `research/MANIFESTO.md`
// proibe.
//
// Porta 3100 porque a 3000 e do app (`server.js:9`), com a mesma queda de `EADDRINUSE` de
// `server.js:113-125`. E padrao copiado e nao importado: `server.js` NAO tem `module.exports`.
//
// --- tres regras que vieram de defeito medido em outro lugar deste repositorio -------------
//
// A. TODA resposta JSON carrega `geracao`, e toda LISTA carrega `completo:false` mais as raizes
//    excluidas — permanentemente, nao so quando algo quebra. `brain.js:20-40` registra a
//    medicao que forcou isto: com `legacy/` ausente, `caminhoLegado` cai para
//    `fontes-legadas/brain`, que EXISTE, entao o `existsSync` de guarda nunca dispara e as
//    rotas respondem 200 com lista PARCIAL — `/api/brain/claims/C-001/doc` devolvia 9 dos 11
//    documentos. A frase de la e a regra daqui: "Lista parcial servida como 200 e pior que
//    lista vazia: quem consome nao tem como saber que falta algo." O painel exclui de
//    proposito 4 raizes, os `.log.md` e dois diretorios orfaos; portanto ele SEMPRE serve lista
//    parcial, e portanto sempre diz isso.
//
// B. TODA visao carrega o aviso de projecao. `projetar.js:327` estampa
//    `GERADO AUTOMATICAMENTE. Nao editar; nao e fonte cientifica.` em toda projecao do
//    projeto. O painel e uma projecao do acervo — logo se declara, no campo `aviso` do JSON e
//    no cabecalho da pagina. Projecao que nao se declara e a que alguem edita achando que e
//    fonte, e projecao divergente e DEFEITO pelo `MANIFESTO.md` §4.
//
// C. A guarda de caminho e `path.relative` mais teste de `..`/absoluto, como
//    `validar.js:441-442`. NAO e a guarda de `server.js:93`, que faz
//    `filePath.startsWith(publicDir)` e por isso aceita `publicX/` como se fosse `public/`:
//    prefixo de STRING nao e prefixo de CAMINHO. Alem da guarda, o que sai por `/raw/` passa
//    por uma lista fechada de raizes servivies — `node_modules/` e `.git/` estao dentro da raiz
//    do projeto e nao tem nada que ser lidos por aqui.
"use strict";

const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const indice = require("./indice");
const quadro = require("./quadro");
const atividade = require("./atividade");
const buscaLiteral = require("../busca-literal");
const { renderizar } = require("./markdown");
const { parseMarkdown } = require("../metadata");
const { normalizeWikiTarget } = require("../validar");

const RAIZ_PADRAO = path.resolve(__dirname, "..", "..", "..");
const PUBLICO = path.join(__dirname, "publico");
const PORTA_PADRAO = Number(process.env.PORTA_PAINEL) || 3100;
const AVISO = "GERADO AUTOMATICAMENTE. Nao editar; nao e fonte cientifica.";

// Lista FECHADA. `research/` e o acervo; `fontes/fontes-legadas/` entra porque a queda de wikilink
// legado resolve para la (ver `resolverLinkDe`), e servir o alvo de um link que o proprio
// painel declarou resolvido e o minimo. Qualquer outra raiz do projeto — `node_modules/`,
// `.git/`, `primesieve_src/` — fica fora por omissao, que e o default certo.
// T-328: `fontes-legadas` (morada anterior, so numa arvore ainda nao movida) continua na lista; as raizes
// `fontes/fontes-tNNN/` NAO entram (nunca foram servidas, e a lista e fechada).
const RAIZES_SERVIVEIS = ["research", "fontes/fontes-legadas", "fontes-legadas"];

const LIMITE_PADRAO = 50;
const LIMITE_MAX = 500;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".csv": "text/csv; charset=utf-8",
  ".tex": "text/plain; charset=utf-8",
  ".py": "text/plain; charset=utf-8",
  ".c": "text/plain; charset=utf-8",
};

// A lista de exclusoes e DERIVADA das constantes do indice, nunca reescrita. Duas listas com o
// mesmo proposito e o defeito de `lib/legado.js:13-15`: a raiz do legado estava escrita a mao
// em dois lugares, o rename de 425706c mudou um so, e `brain.js` leu o grafo de diretorio
// inexistente por tres dias (OP-317). Aqui o preco de divergir seria o painel anunciar como
// excluido algo que ele indexa, ou o contrario.
const EXCLUIDOS_DECLARADOS = [
  ...indice.EXCLUIDOS.map((dir) => `research/**/${dir}/`),
  ...indice.ORFAOS.map((dir) => `${dir}/`),
  `**/*${indice.SUFIXO_LOG}`,
  "**/*.tmp-*",
];

function posix(valor) {
  return String(valor).replace(/\\/g, "/");
}

function sob(raizBase, bruto) {
  const pedido = String(bruto == null ? "" : bruto);
  if (!pedido.trim()) return null;
  const absoluto = path.resolve(raizBase, pedido);
  const rel = path.relative(raizBase, absoluto);
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) return null;
  return { absoluto, rel: posix(rel) };
}

function noAcervo(rel) {
  return RAIZES_SERVIVEIS.some((raiz) => rel === raiz || rel.startsWith(`${raiz}/`));
}

function arquivoExiste(absoluto) {
  try { return fs.statSync(absoluto).isFile(); } catch { return false; }
}

function enviarJson(req, res, status, payload, etag) {
  const cabecalho = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-cache" };
  if (etag && status === 200) {
    cabecalho.ETag = etag;
    // 304 SEM CORPO. Um 304 com corpo e pior que nenhum cache: o cliente descarta o corpo e o
    // servidor pagou a serializacao inteira do JSON a toa.
    if (req.headers["if-none-match"] === etag) {
      res.writeHead(304, cabecalho);
      res.end();
      return;
    }
  }
  const corpo = Buffer.from(JSON.stringify(payload), "utf8");
  cabecalho["Content-Length"] = corpo.length;
  res.writeHead(status, cabecalho);
  res.end(req.method === "HEAD" ? undefined : corpo);
}

function enviarArquivo(req, res, absoluto, opcoes = {}) {
  let st;
  try { st = fs.statSync(absoluto); } catch { st = null; }
  if (!st || !st.isFile()) {
    enviarJson(req, res, 404, { erro: "ARQUIVO_INEXISTENTE", caminho: opcoes.rotulo || null, aviso: AVISO, geracao: indice.geracao() });
    return;
  }
  const etag = `W/"${st.mtimeMs}-${st.size}"`;
  const cabecalho = {
    "Content-Type": MIME[path.extname(absoluto).toLowerCase()] || "application/octet-stream",
    "Cache-Control": "no-cache",
    ETag: etag,
  };
  if (req.headers["if-none-match"] === etag) {
    res.writeHead(304, cabecalho);
    res.end();
    return;
  }
  const corpo = fs.readFileSync(absoluto);
  cabecalho["Content-Length"] = corpo.length;
  res.writeHead(200, cabecalho);
  res.end(req.method === "HEAD" ? undefined : corpo);
}

// O resolvedor injetado no renderizador. A resolucao de wikilink e a de `normalizeWikiTarget`
// (`validar.js:422`) e nao uma copia: o portao e o painel tem de concordar sobre o que resolve,
// senao o painel pinta de quebrado um link que `npm run research:validate` aceita.
//
// UM passo a mais que o validador nao da: se o alvo cai em `legacy/` e nao existe, tenta
// `fontes-legadas/`. Medido em 2026-08-26 sobre os 18 labs — `legacy/` nao existe mais nesta
// arvore, e os 18 `origem_legada` apontam para la; a queda recupera 10 deles em
// `fontes-legadas/`, e os 8 restantes (`labs_archive/caminho_B/`,
// `labs_archive/ecdlp_orbit_investigation/`, `labs/p007_lei_parabolica_r3/`,
// `labs_archive/ramsey_isomorfismo_5v/`, `labs_archive/ramsey_paley_clique/`,
// `labs_archive/relacao_primo_quadrado_avancado/`, `labs/survey_3_faces_crt/`,
// `labs/unificacao_fine_structure_alpha/`) nao tem copia e recebem o motivo
// `RAIZ_LEGADA_EXCLUIDA` — que diz POR QUE nao resolve, em vez de mentir "inexistente".
function resolverLinkDe(raiz, arquivoAbsoluto) {
  return (alvoBruto, ancora) => {
    const bruto = String(alvoBruto == null ? "" : alvoBruto).trim();
    const destino = bruto ? normalizeWikiTarget(arquivoAbsoluto, bruto, raiz) : arquivoAbsoluto;
    if (!destino) return { resolvido: false, motivo: "FORA_DA_RAIZ" };
    const dentro = sob(raiz, path.relative(raiz, destino));
    if (!dentro) return { resolvido: false, motivo: "FORA_DA_RAIZ" };

    let rel = dentro.rel;
    let existe = arquivoExiste(dentro.absoluto);
    if (!existe && rel.startsWith("legacy/")) {
      // T-328: a copia preservada mora em `fontes/fontes-legadas/` (morada vigente) ou, numa arvore ainda nao
      // movida, em `fontes-legadas/`.
      const alternativo = ["fontes/fontes-legadas/", "fontes-legadas/"]
        .map((prefixo) => rel.replace(/^legacy\//, prefixo))
        .find((candidato) => arquivoExiste(path.join(raiz, candidato)));
      if (alternativo) {
        rel = alternativo;
        existe = true;
      } else {
        return { resolvido: false, motivo: "RAIZ_LEGADA_EXCLUIDA" };
      }
    }
    if (!existe) return { resolvido: false, motivo: "ARQUIVO_INEXISTENTE" };
    if (!noAcervo(rel)) return { resolvido: false, motivo: "FORA_DA_RAIZ" };

    const fragmento = ancora ? `#${encodeURIComponent(String(ancora).replace(/^\^/, ""))}` : "";
    return { resolvido: true, href: `/raw/${rel.split("/").map(encodeURIComponent).join("/")}${fragmento}` };
  };
}

function lerDocumento(raiz, rel) {
  const absoluto = path.join(raiz, rel);
  const st = fs.statSync(absoluto);
  const bruto = fs.readFileSync(absoluto, "utf8");
  let metadata = null;
  let corpo = bruto;
  const avisos = [];
  try {
    const lido = parseMarkdown(bruto, rel);
    metadata = lido.metadata;
    corpo = lido.body;
  } catch (falha) {
    // Documento com YAML invalido continua LEGIVEL, degradado e com o motivo a vista. Lancar
    // aqui repetiria OP-197, onde uma excecao de `parseMarkdownFile` abortou o build inteiro
    // em vez de virar uma referencia nao resolvida.
    avisos.push(`frontmatter nao pode ser lido: ${falha && falha.message ? falha.message : falha}`);
  }
  const render = renderizar(corpo, {
    caminhoDoArquivo: absoluto,
    resolverLink: resolverLinkDe(raiz, absoluto),
    nivelBaseHeading: 2,
  });
  return { st, metadata, avisos: [...avisos, ...render.avisos], html: render.html, ancoras: render.ancoras };
}

function rotaIndice(ctx, req, res) {
  const est = indice.estatisticas();
  enviarJson(req, res, 200, {
    geracao: est.geracao,
    total: est.total,
    porTipo: est.porTipo,
    degradados: est.degradados,
    ms: est.ms,
    heapBytes: est.heapBytes,
    completo: false,
    excluidos: EXCLUIDOS_DECLARADOS,
    aviso: AVISO,
  }, `W/"idx-${est.geracao}"`);
}

// A BUSCA NO CORPO. Ate 2026-09-07 o painel so casava `caminho`, `id` e `titulo`, e servia o
// zero como "nenhum documento no filtro". Medido no acervo vivo naquele dia: `SIGABRT` dava 0
// com 4 documentos no disco, `engine_sha256` 0 com 6, `controle positivo` 1 com 128. O rotulo
// honesto existia no `placeholder` do campo — e sumia justamente quando alguem digitava.
//
// Esse zero e a falha que `busca-literal.js` foi escrita para eliminar (OP-598, OP-599, OP-606,
// promovida por T-152). O painel era o ultimo lugar do fluxo que ainda o emitia. Aqui ele passa
// a vir com o mesmo ATESTADO que a ferramenta exige de qualquer outro consumidor: `buscar()`
// nao devolve zero sem reencontrar um controle positivo com o mesmo motor, no mesmo corpus.
//
// MOTOR FIXO EM `node`, e nao `auto`. Medido: `auto` resolve aqui para `rg-harness`, um ripgrep
// embutido no executavel do Claude Code, e o cabecalho da propria ferramenta chama esse caminho
// de "rota FRAGIL: o caminho e versionado e some quando o harness atualizar". Um servidor que
// fica de pe por dias nao pode ter a busca amarrada ao numero de versao de outro programa. O
// motor `node` nao lanca processo nenhum e custa ~600 ms no acervo de hoje.
//
// O CORPUS e o do indice, e nao a raiz `research/`: assim todo acerto e um documento que a visao
// Documento consegue abrir. Buscar em `bundle/` e `outbox/` acharia texto atras de porta que o
// painel nao tem.
const BUSCA_MIN = 3;
const BUSCA_TETO_HITS = 4000;
const BUSCA_MAX_LINHAS_POR_DOC = 3;

// Memo de UMA consulta. A varredura custa ~600 ms e paginar o resultado a repetiria inteira; a
// chave leva a geracao, entao acervo que muda invalida sozinho.
let memoBusca = null;

function agruparHits(hits, indexadas) {
  const porDoc = new Map();
  for (const h of hits) {
    if (!porDoc.has(h.arquivo)) porDoc.set(h.arquivo, { caminho: h.arquivo, linhas: [], total_linhas: 0 });
    const doc = porDoc.get(h.arquivo);
    doc.total_linhas += 1;
    // So as primeiras linhas de cada documento: um documento com 200 acertos nao pode empurrar
    // os outros para fora da tela. `total_linhas` continua dizendo quantas existem.
    if (doc.linhas.length < BUSCA_MAX_LINHAS_POR_DOC) doc.linhas.push({ linha: h.linha, trecho: h.trecho });
  }
  return [...porDoc.values()].map((doc) => {
    const e = indexadas.get(doc.caminho);
    return { ...doc, id: e ? e.id : null, tipo: e ? e.tipo : null, titulo: e ? e.titulo : null };
  }).sort((a, b) => b.total_linhas - a.total_linhas || a.caminho.localeCompare(b.caminho));
}

function rotaBusca(ctx, req, res, url) {
  const q = (url.searchParams.get("q") || "").trim();
  const { limite, offset } = limiteDe(url);

  // Piso de 3 caracteres: `a` casa 211.557 linhas neste acervo, e a resposta util para isso e
  // "restrinja", nao meio megabyte de JSON.
  if (q.length < BUSCA_MIN) {
    return enviarJson(req, res, 400, { erro: `a busca no corpo exige ao menos ${BUSCA_MIN} caracteres` });
  }

  const chave = `${indice.geracao()}|${q}`;
  if (!memoBusca || memoBusca.chave !== chave) {
    const indexadas = new Map(indice.todas().map((e) => [e.caminho, e]));
    try {
      const r = buscaLiteral.buscar({
        termos: [q], arquivos: [...indexadas.keys()], fixo: true, ignorarCaso: true,
        projectRoot: ctx.raiz, motor: "node", maxHits: BUSCA_TETO_HITS,
      });
      memoBusca = { chave, documentos: agruparHits(r.hits, indexadas), r };
    } catch (erro) {
      // As excecoes de `buscar` NAO sao falha do servidor: sao a ferramenta se recusando a
      // afirmar o que nao pode. Cada uma vira a frase que o leitor precisa, e nunca um 500 —
      // 500 diria "o painel quebrou" onde o certo e "esta pergunta nao foi respondida".
      const porCodigo = {
        HITS_ACIMA_DO_TETO: [400, `'${q}' aparece em mais de ${BUSCA_TETO_HITS} linhas: restrinja o termo`],
        CONTROLE_IMPOSSIVEL: [409, "zero ocorrencias, mas nenhum controle positivo pode ser derivado: a ausencia NAO foi estabelecida"],
        CONTROLE_FALHOU: [409, "zero ocorrencias e o controle positivo nao reapareceu: o instrumento nao leu o corpus, e o zero nao vale como ausencia"],
        CORPUS_ILEGIVEL: [409, "zero ocorrencias sobre corpus com arquivo que nao decodifica como UTF-8: isso nao e ausencia"],
      };
      const par = porCodigo[erro.code] || [500, `falha na busca: ${erro.message}`];
      return enviarJson(req, res, par[0], { erro: par[1], codigo: erro.code || null });
    }
  }

  const documentos = memoBusca.documentos;
  const r = memoBusca.r;
  enviarJson(req, res, 200, envelope({
    consulta: q,
    documentos: documentos.slice(offset, offset + limite),
    total: documentos.length,
    total_linhas: r.total_hits,
    offset,
    limite,
    motor: r.motor,
    arquivos_varridos: r.arquivos_varridos,
    arquivos_ilegiveis: r.arquivos_ilegiveis,
    // O atestado so existe quando o resultado e ZERO — e e exatamente ai que ele importa.
    controle_positivo: r.controle_positivo,
    conclusao: r.conclusao,
  }), etagDe(`busca|${q}|${limite}|${offset}`));
}

function rotaEntidades(ctx, req, res, url) {
  const tipo = (url.searchParams.get("tipo") || "").trim();
  const q = (url.searchParams.get("q") || "").trim().toLowerCase();
  const limiteBruto = Number(url.searchParams.get("limite"));
  const offsetBruto = Number(url.searchParams.get("offset"));
  const limite = Number.isFinite(limiteBruto) && limiteBruto > 0 ? Math.min(Math.floor(limiteBruto), LIMITE_MAX) : LIMITE_PADRAO;
  const offset = Number.isFinite(offsetBruto) && offsetBruto > 0 ? Math.floor(offsetBruto) : 0;

  let itens = tipo ? indice.porTipo(tipo) : indice.todas();
  if (q) {
    itens = itens.filter((e) => `${e.caminho} ${e.id || ""} ${e.titulo || ""}`.toLowerCase().includes(q));
  }
  itens = itens.slice().sort((a, b) => a.caminho.localeCompare(b.caminho));
  const total = itens.length;
  const pagina = itens.slice(offset, offset + limite).map((e) => ({
    caminho: e.caminho,
    id: e.id,
    tipo: e.tipo,
    titulo: e.titulo,
    estado_documental: e.estado_documental,
    mtimeMs: e.mtimeMs,
    size: e.size,
    erro: e.erro,
  }));

  // O ETag desta rota leva a consulta ALEM da geracao. `W/"idx-<geracao>"` sozinho seria o
  // mesmo validador para `?tipo=operacao.tarefa` e `?tipo=investigacao.lab`, e a representacao
  // e outra — validador que nao muda quando a representacao muda e cache errado, nao cache.
  const chave = `${tipo}|${q}|${limite}|${offset}`;
  const etag = `W/"idx-${indice.geracao()}-${Buffer.from(chave, "utf8").toString("base64url")}"`;

  enviarJson(req, res, 200, {
    itens: pagina,
    total,
    offset,
    limite,
    geracao: indice.geracao(),
    completo: false,
    excluidos: EXCLUIDOS_DECLARADOS,
    aviso: AVISO,
  }, etag);
}

// ETag de rota filtrada. `W/"idx-<geracao>"` sozinho seria o MESMO validador para
// `?status=bloqueada` e `?status=concluida`, e a representacao e outra — validador que nao
// muda quando a representacao muda e cache errado, nao cache. Mesma razao de `rotaEntidades`.
//
// `geracaoDados` existe por causa do stale-while-revalidate dos memos: enquanto a
// reconstrucao de fundo trabalha, o corpo servido e o da geracao ANTERIOR mais o rotulo
// `renovando:true` — e quando ela termina, a MESMA geracao do indice passa a servir o corpo
// fresco sem rotulo. Se o validador fosse so `idx-<geracao atual>`, o cliente que recebeu o
// corpo velho levaria 304 no corpo novo: o sufixo `-r<atual>` separa as duas representacoes.
function etagDe(consulta, geracaoDados) {
  const atual = indice.geracao();
  const g = geracaoDados === undefined ? atual : geracaoDados;
  const base = g === atual ? `idx-${g}` : `idx-${g}-r${atual}`;
  if (!consulta) return `W/"${base}"`;
  return `W/"${base}-${Buffer.from(consulta, "utf8").toString("base64url")}"`;
}

// O rotulo de frescor que acompanha todo dado vindo dos memos stale-while-revalidate.
// `renovando:true` significa: este corpo veio do memo da geracao `geracao_dados`, e uma
// reconstrucao esta em voo. Dado velho SEM este rotulo seria a mesma mentira de lista
// parcial servida como completa (`brain.js:20-40`), so que no eixo do tempo.
function frescorDe(geracaoDados) {
  return { geracao_dados: geracaoDados, renovando: geracaoDados !== indice.geracao() };
}

// O envelope de TODA lista deste painel: `geracao`, `aviso` de projecao, `completo:false` e as
// raizes excluidas. Nao e cerimonia — e a regra A do cabecalho deste arquivo, e a unica coisa
// que impede a lista parcial de 200 (a licao de `brain.js:20-40`) de passar por lista inteira.
function envelope(extra) {
  return {
    ...extra,
    geracao: indice.geracao(),
    completo: false,
    excluidos: EXCLUIDOS_DECLARADOS,
    aviso: AVISO,
  };
}

// A home. Devolve o processo inteiro em colunas de estado, na ordem canonica que `tarefas.js`
// declara — nao numa ordem escolhida aqui. E a primeira rota que a pagina bate.
function rotaQuadro(ctx, req, res) {
  const q = quadro.montarQuadro(ctx.raiz);
  enviarJson(req, res, 200, envelope({ ...q, ...frescorDe(q.geracao) }), etagDe(null, q.geracao));
}

function limiteDe(url) {
  const bruto = Number(url.searchParams.get("limite"));
  const off = Number(url.searchParams.get("offset"));
  return {
    limite: Number.isFinite(bruto) && bruto > 0 ? Math.min(Math.floor(bruto), LIMITE_MAX) : LIMITE_MAX,
    offset: Number.isFinite(off) && off > 0 ? Math.floor(off) : 0,
  };
}

function rotaTarefas(ctx, req, res, url) {
  const filtros = {
    status: (url.searchParams.get("status") || "").trim(),
    papel: (url.searchParams.get("papel") || "").trim(),
    lab: (url.searchParams.get("lab") || "").trim(),
    classe: (url.searchParams.get("classe") || "").trim(),
  };
  const todas = quadro.filtrarTarefas(ctx.raiz, filtros);
  const { limite, offset } = limiteDe(url);
  const ordem = ordemDe(url);
  const ordenadas = quadro.ordenarItens(todas, ordem.chave, ordem.desc);
  const consulta = `tarefas|${filtros.status}|${filtros.papel}|${filtros.lab}|${filtros.classe}|${limite}|${offset}|${ordem.chave}|${ordem.desc ? "d" : "a"}`;
  enviarJson(req, res, 200, envelope({
    itens: ordenadas.slice(offset, offset + limite),
    total: todas.length,
    offset,
    limite,
    filtros,
    ordem: { vivos: quadro.VIVOS, laterais: quadro.LATERAIS, terminais: quadro.TERMINAIS },
    // As facetas saem do UNIVERSO e nao da pagina filtrada: um `<select>` montado sobre o
    // resultado ja filtrado perde toda opcao que zeraria a lista, e quem esta filtrando fica
    // sem como voltar. Contagem por valor junto, que e o que faz a opcao valer o clique.
    facetas: quadro.facetas(quadro.coletar(ctx.raiz).tarefas, ["status", "papel", "lab", "classe"]),
    degradadas: todas.filter((t) => t.erro).length,
  }), etagDe(consulta));
}

/* A ordem vem da URL e e aplicada ANTES do `slice`. Ver `quadro.ordenarItens`: com 512
   oportunidades e teto de 500, ordenar depois de fatiar escondia 12 itens em silencio. */
function ordemDe(url) {
  return {
    chave: (url.searchParams.get("ordenar") || "").trim(),
    desc: url.searchParams.get("desc") === "1",
  };
}

function rotaOportunidades(ctx, req, res, url) {
  const filtros = {
    estado: (url.searchParams.get("estado") || "").trim(),
    tipo: (url.searchParams.get("tipo") || "").trim(),
    classe_defeito: (url.searchParams.get("classe_defeito") || "").trim(),
    papel_alvo: (url.searchParams.get("papel_alvo") || "").trim(),
  };
  const todas = quadro.filtrarOportunidades(ctx.raiz, filtros);
  const { limite, offset } = limiteDe(url);
  const ordem = ordemDe(url);
  const ordenadas = quadro.ordenarItens(todas, ordem.chave, ordem.desc);
  const consulta = `ops|${filtros.estado}|${filtros.tipo}|${filtros.classe_defeito}|${filtros.papel_alvo}|${limite}|${offset}|${ordem.chave}|${ordem.desc ? "d" : "a"}`;
  enviarJson(req, res, 200, envelope({
    itens: ordenadas.slice(offset, offset + limite),
    total: todas.length,
    offset,
    limite,
    filtros,
    ordem: quadro.ORDEM_OPORTUNIDADE,
    facetas: quadro.facetas(quadro.coletar(ctx.raiz).oportunidades, ["estado", "tipo", "classe_defeito", "papel_alvo"]),
  }), etagDe(consulta));
}

function rotaLabs(ctx, req, res) {
  const itens = quadro.coletar(ctx.raiz).labs;
  enviarJson(req, res, 200, envelope({
    itens,
    total: itens.length,
    ordem: quadro.ORDEM_LAB,
    // Lab aberto com zero tarefa viva e o gatilho do diretor (`labs.semTarefaViva`). O painel
    // conta aqui para que a tela nao precise reimplementar a pergunta.
    sem_tarefa_viva: itens.filter((l) => (l.estado_lab === "aberta" || l.estado_lab === "em_curso") && l.tarefas_vivas === 0).length,
  }), etagDe("labs"));
}

// AS EVIDENCIAS. Quatro filtros, e nenhum deles e `estado_documental`: medido 2026-09-01, os
// 79 dossies estao TODOS em `em_revisao`. Um controle que nunca separa nada ocupa a mesma
// largura de um que separa, e ensina o leitor a desconfiar dos outros tres.
//
// `semClassificacao` vai no envelope em vez de virar numero escrito na tela: o acervo cresce
// ~490 .md/dia e contagem fixa se falsifica sozinha.
function rotaEvidencias(ctx, req, res, url) {
  const filtros = {
    rigor: (url.searchParams.get("rigor") || "").trim(),
    estado_epistemico: (url.searchParams.get("estado_epistemico") || "").trim(),
    tipo_enunciado: (url.searchParams.get("tipo_enunciado") || "").trim(),
    originalidade: (url.searchParams.get("originalidade") || "").trim(),
  };
  const todas = quadro.filtrarEvidencias(ctx.raiz, filtros);
  const { limite, offset } = limiteDe(url);
  const ordem = ordemDe(url);
  const ordenadas = quadro.ordenarItens(todas, ordem.chave, ordem.desc);
  const acervo = quadro.coletar(ctx.raiz).evidencias;
  enviarJson(req, res, 200, envelope({
    itens: ordenadas.slice(offset, offset + limite),
    total: todas.length,
    offset,
    limite,
    filtros,
    ordem: quadro.ORDEM_RIGOR,
    semClassificacao: acervo.filter((e) => e.rigor === quadro.SEM_ESTADO).length,
    facetas: quadro.facetas(acervo, ["rigor", "estado_epistemico", "tipo_enunciado", "originalidade"]),
  }), etagDe(`evidencias|${filtros.rigor}|${filtros.estado_epistemico}|${filtros.tipo_enunciado}|${filtros.originalidade}|${limite}|${offset}|${ordem.chave}|${ordem.desc ? "d" : "a"}`));
}

function rotaRevisoes(ctx, req, res, url) {
  const filtros = {
    estado: (url.searchParams.get("estado") || "").trim(),
    severidade: (url.searchParams.get("severidade") || "").trim(),
  };
  const todas = quadro.filtrarRevisoes(ctx.raiz, filtros);
  const { limite, offset } = limiteDe(url);
  const ordem = ordemDe(url);
  const ordenadas = quadro.ordenarItens(todas, ordem.chave, ordem.desc);
  enviarJson(req, res, 200, envelope({
    itens: ordenadas.slice(offset, offset + limite),
    total: todas.length,
    offset,
    limite,
    filtros,
    ordem: quadro.ORDEM_SEVERIDADE,
    facetas: quadro.facetas(quadro.coletar(ctx.raiz).revisoes, ["estado", "severidade"]),
  }), etagDe(`revisoes|${filtros.estado}|${filtros.severidade}|${limite}|${offset}|${ordem.chave}|${ordem.desc ? "d" : "a"}`));
}

function rotaZeladoria(ctx, req, res) {
  const itens = quadro.coletar(ctx.raiz).zeladoria;
  enviarJson(req, res, 200, envelope({
    itens,
    total: itens.length,
    ordem: quadro.ORDEM_ZELADORIA,
  }), etagDe("zeladoria"));
}

/* O feed nao le nada novo: eventos ja estao no indice, e os `.log.md` sao lidos por
   `historico.readEntries`, a mesma funcao que o resto do projeto usa. Zero estrutura nova. */
function rotaAtividade(ctx, req, res, url) {
  const q = url.searchParams;
  const filtros = {
    raiz: ctx.raiz,
    fonte: q.get("fonte") || "",
    quem: q.get("quem") || "",
    tipo: q.get("tipo") || "",
    alvo: q.get("alvo") || "",
    desde: q.get("desde") || "",
    limite: q.get("limite"),
    offset: q.get("offset"),
  };
  const p = atividade.pagina(filtros);
  enviarJson(req, res, 200, envelope(p), etagDe(
    `atividade|${filtros.fonte}|${filtros.quem}|${filtros.tipo}|${filtros.alvo}|${filtros.desde}|${p.limite}|${p.offset}`));
}

function rotaDocumento(ctx, req, res, url) {
  const pedido = url.searchParams.get("caminho");
  const alvo = sob(ctx.raiz, pedido);
  if (!alvo || !noAcervo(alvo.rel)) {
    enviarJson(req, res, 403, {
      erro: alvo ? "FORA_DO_ACERVO" : "FORA_DA_RAIZ",
      caminho: pedido,
      raizes: RAIZES_SERVIVEIS,
      geracao: indice.geracao(),
      aviso: AVISO,
    });
    return;
  }
  if (!alvo.rel.endsWith(".md")) {
    enviarJson(req, res, 415, { erro: "NAO_E_MARKDOWN", caminho: alvo.rel, geracao: indice.geracao(), aviso: AVISO });
    return;
  }
  if (!arquivoExiste(alvo.absoluto)) {
    enviarJson(req, res, 404, { erro: "ARQUIVO_INEXISTENTE", caminho: alvo.rel, geracao: indice.geracao(), aviso: AVISO });
    return;
  }

  const doc = lerDocumento(ctx.raiz, alvo.rel);
  const etag = `W/"${doc.st.mtimeMs}-${doc.st.size}"`;
  if (req.headers["if-none-match"] === etag) {
    res.writeHead(304, { ETag: etag, "Cache-Control": "no-cache" });
    res.end();
    return;
  }

  const companheiro = indice.logDe(alvo.rel);
  let historico = null;
  if (companheiro) {
    const abs = path.join(ctx.raiz, companheiro.caminho);
    const render = renderizar(companheiro.corpo, {
      caminhoDoArquivo: abs,
      resolverLink: resolverLinkDe(ctx.raiz, abs),
      nivelBaseHeading: 3,
    });
    historico = {
      caminho: companheiro.caminho,
      metadata: companheiro.metadata,
      html: render.html,
      avisos: render.avisos,
      mtimeMs: companheiro.mtimeMs,
      size: companheiro.size,
      erro: companheiro.erro,
    };
  }

  enviarJson(req, res, 200, {
    caminho: alvo.rel,
    metadata: doc.metadata,
    html: doc.html,
    avisos: doc.avisos,
    ancoras: doc.ancoras,
    historico,
    geracao: indice.geracao(),
    mtimeMs: doc.st.mtimeMs,
    size: doc.st.size,
    bruto: `/raw/${alvo.rel.split("/").map(encodeURIComponent).join("/")}`,
    // `indexado:false` num arquivo que existe nao e erro: e um `.log.md`, um `bundle/` ou um
    // orfao — exatamente o que `excluidos` declara. Sem este campo a tela nao teria como
    // distinguir "nao existe" de "existe e esta fora do recorte".
    indexado: Boolean(indice.entradaDe(alvo.rel)),
    aviso: AVISO,
  }, etag);
}

function rotaRaw(ctx, req, res, url) {
  let pedido;
  try { pedido = decodeURIComponent(url.pathname.slice("/raw/".length)); } catch { pedido = ""; }
  const alvo = sob(ctx.raiz, pedido);
  if (!alvo || !noAcervo(alvo.rel)) {
    enviarJson(req, res, 403, {
      erro: alvo ? "FORA_DO_ACERVO" : "FORA_DA_RAIZ",
      caminho: pedido,
      raizes: RAIZES_SERVIVEIS,
      geracao: indice.geracao(),
      aviso: AVISO,
    });
    return;
  }
  enviarArquivo(req, res, alvo.absoluto, { rotulo: alvo.rel });
}

function rotaEstatica(ctx, req, res, url) {
  let pedido;
  try { pedido = decodeURIComponent(url.pathname); } catch { pedido = "/"; }
  if (pedido === "/" || pedido === "/app" || pedido === "/app/") pedido = "index.html";
  else pedido = pedido.replace(/^\/app\//, "").replace(/^\//, "");
  const alvo = sob(PUBLICO, pedido);
  if (!alvo) {
    enviarJson(req, res, 403, { erro: "FORA_DA_RAIZ", caminho: pedido, geracao: indice.geracao(), aviso: AVISO });
    return;
  }
  enviarArquivo(req, res, alvo.absoluto, { rotulo: alvo.rel });
}

function criarServidor(opcoes = {}) {
  const ctx = { raiz: path.resolve(opcoes.raiz || RAIZ_PADRAO) };
  indice.construir({ raiz: ctx.raiz, silencioso: Boolean(opcoes.silencioso) });

  return http.createServer((req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      // Nao ha verbo de escrita porque nao ha escrita. A recusa e explicita para que um POST
      // acidental de cliente falhe alto, em vez de cair no roteador estatico e virar 404.
      enviarJson(req, res, 405, { erro: "SOMENTE_LEITURA", metodo: req.method, geracao: indice.geracao(), aviso: AVISO });
      return;
    }
    let url;
    try { url = new URL(req.url, `http://${req.headers.host || "localhost"}`); } catch {
      enviarJson(req, res, 400, { erro: "URL_INVALIDA", aviso: AVISO, geracao: indice.geracao() });
      return;
    }
    try {
      if (url.pathname === "/api/indice") return rotaIndice(ctx, req, res, url);
      if (url.pathname === "/api/quadro") return rotaQuadro(ctx, req, res, url);
      if (url.pathname === "/api/tarefas") return rotaTarefas(ctx, req, res, url);
      if (url.pathname === "/api/oportunidades") return rotaOportunidades(ctx, req, res, url);
      if (url.pathname === "/api/labs") return rotaLabs(ctx, req, res, url);
      if (url.pathname === "/api/evidencias") return rotaEvidencias(ctx, req, res, url);
      if (url.pathname === "/api/revisoes") return rotaRevisoes(ctx, req, res, url);
      if (url.pathname === "/api/zeladoria") return rotaZeladoria(ctx, req, res, url);
      if (url.pathname === "/api/atividade") return rotaAtividade(ctx, req, res, url);
      if (url.pathname === "/api/busca") return rotaBusca(ctx, req, res, url);
      if (url.pathname === "/api/entidades") return rotaEntidades(ctx, req, res, url);
      if (url.pathname === "/api/documento") return rotaDocumento(ctx, req, res, url);
      if (url.pathname.startsWith("/raw/")) return rotaRaw(ctx, req, res, url);
      return rotaEstatica(ctx, req, res, url);
    } catch (falha) {
      // Erro de rota vira 500 COM motivo. `brain.js:20-40` mede o preco de degradar em
      // silencio; aqui o silencio seria uma conexao pendurada ate o timeout do cliente.
      enviarJson(req, res, 500, {
        erro: "FALHA_INTERNA",
        motivo: String(falha && falha.message ? falha.message : falha),
        geracao: indice.geracao(),
        aviso: AVISO,
      });
    }
  });
}

// Observador de arquivo. Existe porque `geracao` esta em TODA resposta e no ETag: sem alguem
// chamando `invalidar`, a geracao ficaria congelada na vida do processo e o ETag passaria a
// afirmar "nada mudou" sobre um acervo que mudou — cache que mente e pior que cache ausente.
// O lote e debounced em 250 ms porque uma escrita canonica toca `X.md`, `X.log.md` e um evento
// de tarefa em rajada, e `invalidar` ja descarta o que nao mudou por `mtimeMs`/`size`.
function observar(ctx) {
  const pendentes = new Set();
  let agendado = null;
  const drenar = () => {
    agendado = null;
    const lote = [...pendentes];
    pendentes.clear();
    if (!lote.length) return;
    const r = indice.invalidar(lote);
    if (r.refeitos || r.removidos) {
      process.stderr.write(`[painel] indice: +${r.refeitos} ~${r.removidos} -> geracao ${r.geracao}\n`);
    }
  };
  try {
    const observador = fs.watch(path.join(ctx.raiz, "research"), { recursive: true }, (_evento, nome) => {
      if (!nome) return;
      pendentes.add(path.join(ctx.raiz, "research", String(nome)));
      if (!agendado) agendado = setTimeout(drenar, 250);
    });
    observador.on("error", (erro) => {
      process.stderr.write(`[painel] observador parou: ${erro.message}. A geracao congela; reinicie o painel apos mudancas.\n`);
    });
  } catch (erro) {
    // Falha do observador NAO derruba o painel — mas tem de FALAR, porque a partir daqui a
    // geracao para de subir e o ETag vira uma afirmacao falsa sobre frescor.
    process.stderr.write(`[painel] sem observador de arquivos: ${erro.message}. A geracao congela.\n`);
  }
}

function iniciar(porta, servidor, ctx) {
  // Escuta so em loopback: o painel serve /raw/ do repositorio inteiro e anuncia leitura local;
  // sem host o Node escutaria em todas as interfaces (Z-031). Os testes ja sobem com 127.0.0.1.
  servidor.listen(porta, "127.0.0.1");
  servidor.once("error", (erro) => {
    if (erro.code === "EADDRINUSE") {
      const proxima = Number(porta) + 1;
      console.warn(`Porta ${porta} ocupada. Tentando ${proxima}...`);
      setTimeout(() => iniciar(proxima, servidor, ctx), 100);
      return;
    }
    throw erro;
  });
}

if (require.main === module) {
  const ctx = { raiz: RAIZ_PADRAO };
  const servidor = criarServidor(ctx);
  servidor.on("listening", () => {
    const endereco = servidor.address();
    const porta = typeof endereco === "object" && endereco ? endereco.port : PORTA_PADRAO;
    console.log(`[painel] ${AVISO}`);
    console.log(`[painel] leitura em http://127.0.0.1:${porta}/`);
  });
  observar(ctx);
  iniciar(PORTA_PADRAO, servidor, ctx);
}

module.exports = {
  AVISO,
  EXCLUIDOS_DECLARADOS,
  PORTA_PADRAO,
  RAIZES_SERVIVEIS,
  criarServidor,
  etagDe,
  noAcervo,
  observar,
  resolverLinkDe,
  sob,
};
