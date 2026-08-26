// research-meta
// id: research.ferramentas.painel.indice
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
//
// Indice em memoria do acervo, para o painel de leitura. NAO ESCREVE NADA: escrita canonica
// tem ator, rito e ferramenta propria, e um segundo caminho de escrita seria o dual-write que
// o principio 7 de `research/MANIFESTO.md` proibe.
//
// O CORPO NAO ENTRA AQUI, e isso nao e economia de estilo. Medido em 2026-08-26 nesta arvore:
// 8.616 arquivos `.md` no total, 4.928 fora de `bundle/`. Guardar o corpo junto do frontmatter
// e carregar dezenas de MB que ninguem le — a tela de Documento le UM arquivo por vez, do
// disco, e o disco ja tem cache. Entrada = frontmatter inteiro + `mtimeMs` + `size` + `erro`.
// Com esse recorte a medicao deu 2.867 entradas e 54,2 MB de heapUsed.
//
// Quatro decisoes de recorte, todas com numero medido em 2026-08-26 e nenhuma por gosto:
//
// 1. `bundle`, `lease`, `outbox`, `projecoes` fora. E a MESMA lista de `historico.js:18` e do
//    `listMarkdownFiles` de `validar.js:670` — repetir o recorte com outra lista faria o painel
//    anunciar um acervo diferente do que o portao valida. 4.928 -> 4.208 arquivos.
//
// 2. `.log.md` fora do indice PRIMARIO. Sao 1.598 de 4.928 (32,4%) e servem a duas telas so.
//    Medido: varredura 501 ms com eles contra 50 ms sem eles; o parse do que sobra custa 740 ms
//    para 2.867 entradas. O companheiro nao se perde: `logDe` o carrega SOB DEMANDA, por
//    caminho, quando a tela de Documento pede.
//
// 3. `research/T-059/` e `research/T-080/` ignorados por nome. Sao diretorios orfaos com
//    `lease/mutacao/` vazio dentro e mais nada, criados por `lease.js` com raiz errada. Nao
//    contem `.md`, entao hoje nao entram por acidente — a linha existe para o dia em que
//    alguem varrer `research/T-\d+` para contar tarefas e achar 118 onde ha 116 (medido:
//    `porTipo("operacao.tarefa")` da 116).
//
// 4. `*.tmp-*` filtrado ANTES da invalidacao, e nao depois. Tres ferramentas escrevem por
//    rename atomico — `tarefas.js:423`, `migrar.js:27`, `montar-contexto.js:656` — e cada
//    escrita cria e apaga um `tarefa.md.tmp-<uuid>`. Se esse nome chega a `invalidar()`, o
//    `statSync` da ENOENT, o arquivo conta como REMOVIDO e a geracao sobe. A 4,35 eventos/s o
//    ETag `W/"idx-<geracao>"` se autodestroi e todo cliente refaz todo request. E
//    `montar-contexto.js` cria um DIRETORIO `.tmp-<uuid>` com `.md` dentro, entao o filtro olha
//    o caminho inteiro e nao so o basename.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { listMarkdownFiles, parseMarkdownFile } = require("../metadata");

const RAIZ_PADRAO = path.resolve(__dirname, "..", "..", "..");
const SUFIXO_LOG = ".log.md";
const EXCLUIDOS = ["bundle", "lease", "outbox", "projecoes"];
const ORFAOS = ["research/T-059", "research/T-080"];
const RX_TEMPORARIO = /\.tmp-/;

const estado = {
  raiz: null,
  entradas: new Map(),
  ids: new Map(),
  tipos: new Map(),
  geracao: 0,
  ms: 0,
  heapBytes: 0,
  construido: false,
};

function posix(valor) {
  return String(valor).replace(/\\/g, "/");
}

// A guarda de caminho e `path.relative` mais teste de `..`/absoluto, como `validar.js:441-442`.
// NAO e `startsWith` de string: `server.js:93` compara `filePath.startsWith(publicDir)` e por
// isso aceita `publicX/` como se fosse `public/` — prefixo de STRING nao e prefixo de CAMINHO.
function relativoSeguro(raizBase, absoluto) {
  const rel = path.relative(raizBase, path.resolve(absoluto));
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) return null;
  return posix(rel);
}

function ignorado(rel) {
  if (!rel.startsWith("research/")) return true;
  if (RX_TEMPORARIO.test(rel)) return true;
  if (ORFAOS.some((orfao) => rel === orfao || rel.startsWith(`${orfao}/`))) return true;
  return rel.split("/").some((parte) => EXCLUIDOS.includes(parte));
}

function indexavel(rel) {
  const alvo = posix(rel);
  return alvo.endsWith(".md") && !alvo.endsWith(SUFIXO_LOG) && !ignorado(alvo);
}

function desligar(entrada) {
  if (entrada.id && estado.ids.get(entrada.id) === entrada.caminho) estado.ids.delete(entrada.id);
  const lista = estado.tipos.get(entrada.tipo);
  if (!lista) return;
  const pos = lista.indexOf(entrada.caminho);
  if (pos !== -1) lista.splice(pos, 1);
  if (!lista.length) estado.tipos.delete(entrada.tipo);
}

function ligar(entrada) {
  if (entrada.id && !estado.ids.has(entrada.id)) estado.ids.set(entrada.id, entrada.caminho);
  if (!estado.tipos.has(entrada.tipo)) estado.tipos.set(entrada.tipo, []);
  const lista = estado.tipos.get(entrada.tipo);
  if (!lista.includes(entrada.caminho)) lista.push(entrada.caminho);
}

function remover(rel) {
  const antiga = estado.entradas.get(rel);
  if (!antiga) return false;
  desligar(antiga);
  estado.entradas.delete(rel);
  return true;
}

// `erro` e CAMPO da entrada, nao excecao engolida. `metadata.js` LANCA em YAML invalido, e
// `montar-contexto.js` chamava `parseMarkdownFile` sem try/catch, entao um `.c` com prosa
// comentada abortava o build inteiro em vez de virar referencia nao resolvida (OP-197). Aqui o
// documento entra degradado, com o motivo a vista, e `estatisticas().degradados` diz quantos
// sao: acervo que esconde o proprio arquivo quebrado mente sobre o proprio tamanho.
function indexar(absoluto, rel, st) {
  remover(rel);
  let metadata = null;
  let erro = null;
  try {
    metadata = parseMarkdownFile(absoluto).metadata;
  } catch (falha) {
    erro = String(falha && falha.message ? falha.message : falha);
  }
  const entrada = {
    caminho: rel,
    absoluto: path.resolve(absoluto),
    metadata: metadata || null,
    id: metadata && metadata.id ? String(metadata.id) : null,
    tipo: metadata && metadata.tipo_documento ? String(metadata.tipo_documento) : "(sem tipo)",
    titulo: metadata && metadata.titulo ? String(metadata.titulo) : null,
    estado_documental: metadata && metadata.estado_documental ? String(metadata.estado_documental) : null,
    mtimeMs: st.mtimeMs,
    size: st.size,
    erro,
  };
  estado.entradas.set(rel, entrada);
  ligar(entrada);
  return entrada;
}

function construir(opcoes = {}) {
  const raizAlvo = path.resolve(opcoes.raiz || RAIZ_PADRAO);
  const inicio = Date.now();
  estado.raiz = raizAlvo;
  estado.entradas = new Map();
  estado.ids = new Map();
  estado.tipos = new Map();
  for (const absoluto of listMarkdownFiles(path.join(raizAlvo, "research"), { exclude: EXCLUIDOS })) {
    const rel = relativoSeguro(raizAlvo, absoluto);
    if (!rel || !indexavel(rel)) continue;
    let st;
    try { st = fs.statSync(absoluto); } catch { continue; }
    indexar(absoluto, rel, st);
  }
  estado.ms = Date.now() - inicio;
  estado.heapBytes = process.memoryUsage().heapUsed;
  estado.geracao += 1;
  estado.construido = true;
  if (!opcoes.silencioso) {
    // A medicao sai em `stderr` no boot pelo mesmo motivo de `brain.js:45`: quem sobe o
    // processo tem de VER o custo e a degradacao. Indice que dobra de tempo sem ninguem notar
    // vira a explicacao que ninguem acha tres semanas depois.
    process.stderr.write(
      `[painel] indice: ${estado.entradas.size} entradas em ${estado.ms} ms, ` +
      `heapUsed ${(estado.heapBytes / 1048576).toFixed(1)} MB, geracao ${estado.geracao}\n`);
  }
  return estatisticas();
}

function obter(opcoes = {}) {
  if (!estado.construido) construir(opcoes);
  return estado;
}

// `invalidar` recebe caminho ABSOLUTO porque quem chama e observador de sistema de arquivos, e
// observador nao conhece a raiz do projeto. O filtro de `*.tmp-*` roda primeiro: decisao 4.
function invalidar(caminhosAbsolutos = []) {
  obter();
  let refeitos = 0;
  let removidos = 0;
  for (const absoluto of caminhosAbsolutos) {
    const rel = relativoSeguro(estado.raiz, absoluto);
    if (!rel || !indexavel(rel)) continue;
    let st = null;
    try { st = fs.statSync(absoluto); } catch { st = null; }
    if (!st || !st.isFile()) {
      if (remover(rel)) removidos += 1;
      continue;
    }
    const atual = estado.entradas.get(rel);
    // Reparse so quando `mtimeMs` OU `size` mudou. Sem esta comparacao um `touch` sem edicao
    // pagaria o parse inteiro e subiria a geracao — e o autocommit desta arvore toca arquivo
    // de minuto em minuto (`git log` de 2026-08-26 tem 5 autocommits em 90 minutos).
    if (atual && atual.mtimeMs === st.mtimeMs && atual.size === st.size) continue;
    indexar(absoluto, rel, st);
    refeitos += 1;
  }
  if (refeitos || removidos) estado.geracao += 1;
  return { refeitos, removidos, geracao: estado.geracao };
}

function geracao() {
  return obter().geracao;
}

function raiz() {
  return obter().raiz;
}

function entradaDe(caminhoRelativo) {
  return obter().entradas.get(posix(caminhoRelativo)) || null;
}

function porId(id) {
  const alvo = obter().ids.get(String(id));
  return alvo ? estado.entradas.get(alvo) || null : null;
}

function porTipo(tipo) {
  const lista = obter().tipos.get(String(tipo)) || [];
  return lista.map((rel) => estado.entradas.get(rel)).filter(Boolean);
}

function todas() {
  return [...obter().entradas.values()];
}

function estatisticas() {
  obter();
  const porTipoContagem = {};
  for (const [tipo, lista] of estado.tipos) porTipoContagem[tipo] = lista.length;
  return {
    total: estado.entradas.size,
    porTipo: porTipoContagem,
    degradados: [...estado.entradas.values()].filter((entrada) => entrada.erro).length,
    ms: estado.ms,
    heapBytes: estado.heapBytes,
    geracao: estado.geracao,
  };
}

// O companheiro `.log.md` sai do disco na hora em que a tela pede, e nao do indice: sao 32,4%
// do acervo servindo a duas telas (decisao 2 do cabecalho). Devolve `null` quando nao existe,
// que e o caso legitimo dos isentos de historico — `validar.js:306` isenta `eventos/`,
// `tarefa.md` e `manifesto-montagem.md`, que sao projecao do fluxo e teriam escrituracao dupla.
function logDe(caminhoRelativo) {
  const rel = posix(caminhoRelativo);
  if (!rel.endsWith(".md") || rel.endsWith(SUFIXO_LOG)) return null;
  const relLog = `${rel.slice(0, -3)}${SUFIXO_LOG}`;
  const base = obter().raiz;
  const absoluto = path.join(base, relLog);
  if (relativoSeguro(base, absoluto) !== relLog) return null;
  let st;
  try { st = fs.statSync(absoluto); } catch { return null; }
  if (!st.isFile()) return null;
  let metadata = null;
  let corpo = "";
  let erro = null;
  try {
    const lido = parseMarkdownFile(absoluto);
    metadata = lido.metadata;
    corpo = lido.body;
  } catch (falha) {
    erro = String(falha && falha.message ? falha.message : falha);
    corpo = fs.readFileSync(absoluto, "utf8");
  }
  return { caminho: relLog, metadata, corpo, mtimeMs: st.mtimeMs, size: st.size, erro };
}

module.exports = {
  EXCLUIDOS,
  ORFAOS,
  SUFIXO_LOG,
  construir,
  entradaDe,
  estatisticas,
  geracao,
  indexavel,
  invalidar,
  logDe,
  obter,
  porId,
  porTipo,
  raiz,
  relativoSeguro,
  todas,
};
