#!/usr/bin/env node
// research-meta
// id: research.ferramentas.indexar-corpus
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-10-06
"use strict";

// Gerador de indice semantico sobre o CORPUS DE PRECEDENCIA, sucessor de escopo (nao de
// codigo) de `research/ferramentas/rag-piloto.js`. Reaproveita `criarChunks`, `tokens`,
// `idsEm` e `normalizar` do piloto por `require`, para que a chunkagem seja BIT A BIT a
// mesma que produziu o indice de 2026-08-30 e os cinco benchmarks do `.rag/` — trocar a
// chunkagem junto com o corpus tornaria impossivel atribuir qualquer mudanca de ranking a
// uma das duas coisas.
//
// TRES DIFERENCAS DE FORMATO, e cada uma tem uma medicao por tras (T-151):
//
// 1. VETORES EM float32 BINARIO, fora do JSON. O `index.json` do piloto guarda 1024 floats
//    como texto JSON: 14.667 B/chunk medidos. 1024 float32 ocupam 4.096 B. No corpus desta
//    tarefa (18.624 chunks) isso e 260,5 MiB contra 72,8 MiB de vetores — 97 MiB com meta e
//    lexico —, e o `JSON.parse` da carga deixa de dominar a latencia de consulta, que e o
//    criterio de morte 3. Numeros calculados por `medir-formato-indice.js` e publicados em
//    `tabelas/formato-json-vs-float32.txt`; o indice real mede 90,02 MiB.
// 2. VETORES JA NORMALIZADOS (L2). Cosseno vira produto interno; nao ha norma a recalcular
//    por consulta.
// 3. INDICE LEXICAL INVERTIDO. O piloto recomputa `frequencias(chunk.termos)` para CADA
//    chunk a CADA consulta e ordena a lista inteira duas vezes: O(N) com alocacao por chunk.
//    Aqui o BM25 percorre so as postings dos termos da consulta. E o que mantem a latencia
//    sublinear quando o corpus cresce 35x.
//
// O que NAO muda: a saida continua sendo PONTEIRO (arquivo, linhas, secao, sha256), nunca o
// corpo do trecho. `conteudo_fonte_persistido: false` continua verdadeiro.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const RAIZ = path.resolve(__dirname, "..", "..");
const piloto = require(path.join(RAIZ, "research/ferramentas/rag-piloto.js"));
const { parseOwnershipFile, validateOwnership } = require(path.join(RAIZ, "research/ferramentas/propriedade.js"));
// T-155 reentrega 2: a copia preservada do legado mora em `fontes/fontes-legadas` desde T-328
// (2026-12-09); `propriedade.md` continua escrevendo `fontes-legadas/...`. `nomeCanonico` casa os
// dois nomes; `RAIZ_PRESERVADA` e a morada que EXISTE (como em `research/ferramentas/indexar-corpus.js`).
const { nomeCanonico, RAIZES_PRESERVADAS } = require(path.join(RAIZ, "lib/legado.js"));
const RAIZ_PRESERVADA = RAIZES_PRESERVADAS.find((r) => fs.existsSync(path.join(RAIZ, ...r.split("/")))) || RAIZES_PRESERVADAS[0];

const DIRETORIO_INDICE = path.join(RAIZ, ".rag");
const CAMINHO_PROPRIEDADE = path.join(RAIZ, "research/migracao/propriedade.md");
const MODELO = process.env.RAG_EMBED_MODEL || "qwen3-embedding:0.6b";
const OLLAMA_URL = process.env.RAG_OLLAMA_URL || "http://127.0.0.1:11434";

// `.tex` entra, e ISTO E UM CONSERTO, nao uma preferencia. `rag-piloto.js:23` declara
// EXTENSOES = {.md, .js, .json}. `paper_spectralsquarefree.tex` — um dos dois alvos do
// criterio de morte 1 de T-151 — e invisivel ao indexador por EXTENSAO, antes e
// independentemente de qualquer decisao de diretorio. Acrescentar `artigos/` a lista de
// diretorios sem acrescentar `.tex` aqui nao teria mudado nada.
const EXTENSOES = new Set([".md", ".js", ".json", ".tex"]);

// Corpus. Decidido por CENSO MEDIDO em T-151, nao por gosto — ver `resultado.md`.
const ARQUIVOS_RAIZ = ["AGENTS.md", "package.json", "research/MANIFESTO.md"];
const DIRETORIOS = [
  // o corpus que o piloto ja cobria (a norma)
  "research/governanca", "research/taxonomia", "research/schemas", "research/ferramentas",
  // o corpus de precedencia, que e o objeto de OP-602
  "research/evidencias", "research/oportunidades", "research/revisoes",
  "research/labs", "research/entregas", "research/zeladoria", "research/projecoes",
  "research/migracao", "research/contexto", "artigos", RAIZ_PRESERVADA,
  // T-155: `research/linhagens` VOLTA a entrar. Em T-151 ficara de fora porque 92,8% dos
  // seus textos distintos sao byte a byte identicos a um chunk de `fontes-legadas` — esperado,
  // porque linhagem de fase `preparada`/`validada` transcreve o original VERBATIM por
  // protocolo — e duplicata exata envenenava o ranking (dois arquivos com o mesmo texto
  // ocupando duas vagas do top-10 em vez de uma). A consequencia declarada em T-151 era pior
  // que o custo de tempo: para entidade em fase `migrada`, `propriedade.md` diz que o lado
  // `research/` e o autoritativo, mas o indice so tinha o ponteiro LEGADO — dual-write que a
  // secao 0.1 do papel `agente-cientifico` proibe. `deduplicarChunks`, abaixo, resolve as
  // duas coisas juntas: remove a duplicata exata por sha256 do TEXTO do chunk e, quando os
  // dois lados de uma mesma entidade aparecem no mesmo grupo de duplicatas, mantem o lado que
  // `propriedade.md` declara autoritativo para a fase daquela entidade.
];
// O QUE FICA DE FORA. Esta lista vai inteira para `meta.corpus.nao_indexado` e e a unica
// coisa que diz ao usuario o que a busca NAO olhou. Ate a devolucao formal de T-151 (evento
// 000010, defeito F3) ela declarava so os diretorios e omitia os arquivos que
// `listarArquivos()` descarta POR NOME dentro dos diretorios declarados indexados.
//
// `research/linhagens` SAIU desta lista em T-155 — ver o comentario em `DIRETORIOS`. O que
// continua de fora, e por que, esta medido em `censo-de-duplicacao.js` (T-151) e em
// `medir-dedup-t155.js` (T-155, `outbox/codigo/`), ambos ancorados por `git_head`.
const NAO_INDEXADO = [
  "research/tarefas (113.826 chunks, 82,8% de duplicacao interna medida em 2026-09-05)",
  "*.log.md — arquivos DENTRO dos diretorios indexados, descartados por nome",
  "benchmark-*.js — arquivos DENTRO dos diretorios indexados, descartados por nome",
];
// `research/tarefas` FICA DE FORA, e o motivo e medido: 113.826 chunks (81% do corpus
// inteiro) para 19.618 textos distintos — 82,8% de duplicacao INTERNA, medida por sha256 do
// texto de cada chunk. O argumento do dono em OP-602 era "bundles congelados que duplicam
// conteudo"; ele esta certo, e a medicao tem gerador publicado em `censo-de-duplicacao.js`.
//   node censo-de-duplicacao.js > ../tabelas/censo-de-duplicacao.json
const PREFIXOS_EXCLUIDOS = [
  "research/governanca/papeis/aposentados/",
  "research/ferramentas/harness/versoes/",
];
const DIRETORIOS_EXCLUIDOS = new Set([".git", ".rag", "node_modules", ".claude"]);
const BATCH_EMBEDDINGS = Number(process.env.RAG_BATCH || 64);
const DIMENSOES = 1024;

function posix(v) { return v.split(path.sep).join("/"); }
function sha256(v) { return crypto.createHash("sha256").update(v).digest("hex"); }

function listarArquivos() {
  const achados = new Set();
  for (const rel of ARQUIVOS_RAIZ) {
    const abs = path.join(RAIZ, rel);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) achados.add(posix(rel));
  }
  function visitar(rel) {
    const abs = path.join(RAIZ, rel);
    if (!fs.existsSync(abs)) return;
    for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
      if (e.isDirectory() && (DIRETORIOS_EXCLUIDOS.has(e.name) || e.name.startsWith("."))) continue;
      const filho = posix(path.join(rel, e.name));
      if (PREFIXOS_EXCLUIDOS.some((p) => `${filho}/`.startsWith(p))) continue;
      if (e.isDirectory()) visitar(filho);
      // Os dois descartes POR NOME. TEM de aparecer em NAO_INDEXADO e no texto de `limite`
      // de `buscar-corpus.js`. Se alguem acrescentar um terceiro descarte aqui, os dois
      // lugares mudam junto — senao a busca volta a mentir sobre o proprio escopo (T-151,
      // defeito F3).
      else if (
        e.isFile() && EXTENSOES.has(path.extname(e.name).toLowerCase())
        && !e.name.endsWith(".log.md") && !/^benchmark-.*\.js$/i.test(e.name)
      ) achados.add(filho);
    }
  }
  for (const d of DIRETORIOS) visitar(d);
  return [...achados].sort();
}

// T-155. Dois mapas caminho -> registro de `propriedade.md`, um por lado da migracao. Uma
// entidade so entra aqui quando declara os DOIS campos (`origem_legada` e `destino`), que e
// exatamente quando ela pode ter sido transcrita duas vezes no corpus.
function indicesPropriedade(ownership) {
  // T-155 reentrega 2 (RC-T-155-r2, OP-845): LISTA de registros por chave. Ate 2026-10-06 isto
  // era um `Map` de um registro por `origem_legada`, e 89 entidades dividem
  // `fontes-legadas/brain/REGISTRY.md`: so a ultima ficava, e as outras 88 nunca decidiam fase.
  // As chaves de `porLegado` usam o NOME CANONICO (`fontes-legadas/x`, sem o prefixo `fontes/`
  // de T-328), porque o ledger guarda o nome antigo e o corpus passou a listar o novo.
  const porLegado = new Map();
  const porDestino = new Map();
  const acrescentar = (mapa, chave, registro) => {
    if (!mapa.has(chave)) mapa.set(chave, []);
    mapa.get(chave).push(registro);
  };
  for (const registro of ownership.records) {
    if (registro.origem_legada && registro.destino) {
      acrescentar(porLegado, nomeCanonico(registro.origem_legada.replace(/`/g, "")), registro);
      acrescentar(porDestino, registro.destino.replace(/`/g, ""), registro);
    }
  }
  return { porLegado, porDestino };
}

// T-155 — o conserto declarado no comentario de `DIRETORIOS`. Agrupa TODOS os chunks do
// corpus (nao so linhagens x fontes-legadas) por sha256 do CAMPO `texto`, que e a mesma
// grandeza que `censo-de-duplicacao.js` (T-151) ja usava para medir "textos distintos".
//
// Dentro de um grupo de duplicatas:
//   1. se dois membros do MESMO grupo sao, ao mesmo tempo, a `origem_legada` e o `destino`
//      de uma MESMA entidade de `propriedade.md`, o sobrevivente e o lado que a fase da
//      entidade declara autoritativo (`origem_atual === "research" ? destino : origem_legada`,
//      a mesma regra de `authoritativePath` em `montar-contexto.js`). Isso e o que fecha a
//      divida: para entidade em fase `migrada`, o ponteiro que sobra e o de `research/`, nunca
//      o de `fontes-legadas`.
//   2. se o grupo teve ao menos uma decisao do passo 1, o UNICO sobrevivente do digest e
//      escolhido entre os lados autoritativos decididos: primeiro um lado tornado autoritativo
//      por `origem_atual === "research"`, depois a ordem do grupo. Ate 2026-10-06 sobrevivia
//      `restantes[0]`, que em grupo de 3+ membros podia ser um terceiro arquivo alheio a
//      `propriedade.md` (RC-T-155, OP-738). Cada decisao grava em `sobrevivente` o arquivo
//      que de fato fica: quando o mesmo texto e par de varias entidades com lados
//      autoritativos distintos, `mantido !== sobrevivente` fica declarado na auditoria.
//   3. grupo SEM decisao de fase (duplicata sem par de propriedade reconhecido) e deduplicado
//      GENERICAMENTE: so o primeiro elemento, na ordem de `listarArquivos()` (que e ordem
//      alfabetica de caminho, portanto deterministica), sobrevive.
//
// Nao muta os chunks recebidos; devolve uma lista nova mais o registro de decisoes, para que
// a auditoria (`meta.dedup`) nomeie CADA remocao e o motivo, em vez de publicar so a contagem.
function deduplicarChunks(chunks, indices) {
  const grupos = new Map();
  for (const chunk of chunks) {
    const hash = sha256(chunk.texto);
    if (!grupos.has(hash)) grupos.set(hash, []);
    grupos.get(hash).push(chunk);
  }
  const mantidos = [];
  const porFase = [];
  let removidosGenericos = 0;
  let gruposComDuplicata = 0;
  let gruposComMaisDeUmAutoritativo = 0;
  for (const [hash, grupo] of grupos) {
    if (grupo.length === 1) { mantidos.push(grupo[0]); continue; }
    gruposComDuplicata += 1;
    const porArquivo = new Map(grupo.map((chunk) => [chunk.arquivo, chunk]));
    const descartados = new Set();
    const ladoResearch = new Map(); // chunk autoritativo -> true se a fase o tornou `research`
    const decisoesDoGrupo = [];
    for (const [arquivo, chunk] of porArquivo) {
      // T-155 reentrega 2 (RC-T-155-r2, OP-845): percorre a LISTA de registros da origem
      // legada, nao um registro so, e procura o lado legado pelo nome canonico.
      for (const registro of indices.porLegado.get(nomeCanonico(arquivo)) || []) {
        if (descartados.has(chunk)) break;
        const par = porArquivo.get(registro.destino);
        if (!par || descartados.has(par)) continue;
        const ladoAutoritativo = registro.origem_atual === "research" ? par : chunk;
        const perdedor = ladoAutoritativo === chunk ? par : chunk;
        descartados.add(perdedor);
        ladoResearch.set(ladoAutoritativo, ladoResearch.get(ladoAutoritativo) || registro.origem_atual === "research");
        const decisao = {
          entidade: registro.entidade,
          fase: registro.fase,
          sha256_texto: hash,
          mantido: ladoAutoritativo.arquivo,
          removido: perdedor.arquivo,
          sobrevivente: null,
        };
        porFase.push(decisao);
        decisoesDoGrupo.push(decisao);
      }
    }
    // Um sobrevivente por digest. Com decisao de fase no grupo ele e escolhido ENTRE os lados
    // autoritativos decididos, nunca um terceiro membro alheio a `propriedade.md` (RC-T-155,
    // OP-738): primeiro um lado autoritativo por fase `research` (entidade migrada), para que o
    // texto de entidade migrada nunca sobreviva em `fontes-legadas/`; depois a ordem do grupo
    // (alfabetica de caminho). Sem decisao de fase, o primeiro na ordem do grupo.
    const restantes = grupo.filter((chunk) => !descartados.has(chunk));
    const candidatos = restantes.filter((chunk) => ladoResearch.has(chunk));
    if (candidatos.length > 1) gruposComMaisDeUmAutoritativo += 1;
    const sobrevivente = candidatos.length > 0
      ? (candidatos.find((chunk) => ladoResearch.get(chunk)) || candidatos[0])
      : restantes[0];
    // A decisao registra o sobrevivente REAL do digest. Quando o mesmo texto e par de varias
    // entidades com lados autoritativos distintos, so um deles sobrevive e as demais decisoes
    // ficam com `mantido !== sobrevivente` declarado, nao escondido.
    for (const decisao of decisoesDoGrupo) decisao.sobrevivente = sobrevivente.arquivo;
    mantidos.push(sobrevivente);
    removidosGenericos += restantes.length - 1;
  }
  return {
    chunks: mantidos,
    chunksAntes: chunks.length,
    chunksDepois: mantidos.length,
    gruposComDuplicata,
    gruposComMaisDeUmAutoritativo,
    porFase,
    removidosPorFase: porFase.length,
    removidosGenericos,
  };
}

function validarUrlLocal(url) {
  const alvo = new URL(url);
  if (!new Set(["127.0.0.1", "localhost", "::1"]).has(alvo.hostname)) {
    throw new Error("RAG_OLLAMA_URL precisa apontar para loopback; o corpus nao sai da maquina");
  }
  return alvo.origin;
}

async function embeddings(entradas, modelo = MODELO) {
  const origem = validarUrlLocal(OLLAMA_URL);
  const r = await fetch(`${origem}/api/embed`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    // `truncate: false` de proposito, igual ao piloto: `subdividirPorTamanho` ja garante
    // chunk <= MAX_CARACTERES_EMBEDDING (3.200 chars, ~1k tokens contra 32k de contexto),
    // entao truncagem aqui so aconteceria por bug de chunkagem — e nesse caso tem de
    // ESTOURAR, nao encurtar em silencio. Silencio e o defeito que OP-598 mediu do outro lado.
    body: JSON.stringify({ model: modelo, input: entradas, truncate: false }),
  }).catch((e) => { throw new Error(`Ollama local indisponivel em ${origem}: ${e.message}`); });
  if (!r.ok) throw new Error(`Ollama /api/embed respondeu ${r.status}: ${await r.text()}`);
  const o = await r.json();
  if (!Array.isArray(o.embeddings) || o.embeddings.length !== entradas.length) {
    throw new Error(`Ollama devolveu ${(o.embeddings || []).length} embeddings para ${entradas.length} entradas`);
  }
  return o.embeddings;
}

// Indice lexical invertido. `postings[termo]` e uma string "doc:tf doc:tf ...", que e ~3x
// menor em JSON que o array de arrays equivalente e faz um `split` so na carga.
function construirLexico(chunks) {
  const postings = new Map();
  const df = Object.create(null);
  let totalTermos = 0;
  chunks.forEach((chunk, doc) => {
    totalTermos += chunk.termos.length;
    const tf = new Map();
    for (const t of chunk.termos) tf.set(t, (tf.get(t) || 0) + 1);
    for (const [termo, n] of tf) {
      df[termo] = (df[termo] || 0) + 1;
      if (!postings.has(termo)) postings.set(termo, []);
      postings.get(termo).push(`${doc}:${n}`);
    }
  });
  const saida = Object.create(null);
  for (const [termo, lista] of postings) saida[termo] = lista.join(" ");
  return {
    documentos: chunks.length,
    media_termos: chunks.length ? totalTermos / chunks.length : 0,
    df,
    postings: saida,
  };
}

function coletarChunks(arquivos, limite = Infinity) {
  const chunks = [];
  for (const rel of arquivos) {
    let texto;
    try { texto = fs.readFileSync(path.join(RAIZ, rel), "utf8"); } catch { continue; }
    for (const c of piloto.criarChunks(rel, texto)) {
      chunks.push(c);
      if (chunks.length >= limite) break;
    }
    if (chunks.length >= limite) break;
  }
  return chunks;
}

function carregarIndicesPropriedade() {
  const ownership = validateOwnership(parseOwnershipFile(CAMINHO_PROPRIEDADE), RAIZ);
  return indicesPropriedade(ownership);
}

async function indexar({ limite = Infinity, prefixo = "corpus" } = {}) {
  const inicio = Date.now();
  const arquivos = listarArquivos();
  process.stderr.write(`[INDEX] ${arquivos.length} arquivos elegiveis\n`);

  const chunksBrutos = coletarChunks(arquivos, limite);
  process.stderr.write(`[INDEX] ${chunksBrutos.length} chunks brutos\n`);

  const dedup = deduplicarChunks(chunksBrutos, carregarIndicesPropriedade());
  const chunks = dedup.chunks;
  process.stderr.write(
    `[INDEX] ${chunks.length} chunks apos dedup `
    + `(${dedup.removidosPorFase} por fase, ${dedup.removidosGenericos} genericos)\n`,
  );

  const vetores = new Float32Array(chunks.length * DIMENSOES);
  const tChunk0 = Date.now();
  for (let i = 0; i < chunks.length; i += BATCH_EMBEDDINGS) {
    const lote = chunks.slice(i, i + BATCH_EMBEDDINGS);
    const vs = await embeddings(lote.map((c) => `${c.arquivo}\n${c.secao}\n${c.texto}`));
    vs.forEach((v, k) => {
      // normaliza L2 na gravacao: cosseno vira produto interno na consulta
      let norma = 0;
      for (let d = 0; d < DIMENSOES; d += 1) norma += v[d] * v[d];
      norma = Math.sqrt(norma) || 1;
      const base = (i + k) * DIMENSOES;
      for (let d = 0; d < DIMENSOES; d += 1) vetores[base + d] = v[d] / norma;
    });
    const feitos = Math.min(i + lote.length, chunks.length);
    const decorrido = (Date.now() - tChunk0) / 1000;
    const restante = decorrido / feitos * (chunks.length - feitos);
    process.stderr.write(
      `[INDEX] ${feitos}/${chunks.length} (${(100 * feitos / chunks.length).toFixed(1)}%) `
      + `${(decorrido / feitos * 1000).toFixed(0)} ms/chunk  falta ~${(restante / 60).toFixed(1)} min\n`,
    );
  }

  const lexico = construirLexico(chunks);
  const meta = {
    versao: 3,
    gerado_em: new Date().toISOString(),
    comando: "node indexar-corpus.js",
    modelo: MODELO,
    arquivos: arquivos.length,
    chunks: chunks.length,
    dimensoes: DIMENSOES,
    vetores_normalizados: true,
    conteudo_fonte_persistido: false,
    segundos_indexacao: (Date.now() - inicio) / 1000,
    corpus: {
      arquivos_raiz: ARQUIVOS_RAIZ,
      diretorios: DIRETORIOS,
      extensoes: [...EXTENSOES],
      prefixos_excluidos: PREFIXOS_EXCLUIDOS,
      diretorios_excluidos: [...DIRETORIOS_EXCLUIDOS],
      nao_indexado: NAO_INDEXADO,
    },
    // T-155: registro da deduplicacao. `chunks_antes_do_dedup` e a contagem bruta ANTES de
    // remover qualquer duplicata (inclui research/linhagens inteiro); `removidos_por_fase`
    // conta so as remocoes decididas por par origem_legada/destino de propriedade.md — cada
    // uma nomeada em `decisoes_por_fase`, que e o que a pergunta "alguma entidade migrada
    // continua apontando para fontes-legadas?" precisa para ser auditavel sem reler o codigo.
    dedup: {
      metodo: "sha256(chunk.texto); ponteiro sobrevivente por fase de propriedade.md quando "
        + "origem_legada e destino da MESMA entidade aparecem no mesmo grupo de duplicatas; "
        + "residual mantem so o primeiro em ordem alfabetica de caminho",
      chunks_antes_do_dedup: dedup.chunksAntes,
      chunks_depois_do_dedup: dedup.chunksDepois,
      grupos_com_duplicata: dedup.gruposComDuplicata,
      removidos_por_fase: dedup.removidosPorFase,
      removidos_genericos: dedup.removidosGenericos,
      grupos_com_mais_de_um_autoritativo: dedup.gruposComMaisDeUmAutoritativo,
      decisoes_por_fase: dedup.porFase,
    },
    documentos: chunks.map((c) => ({
      id: c.id,
      arquivo: c.arquivo,
      linha_inicio: c.linha_inicio,
      linha_fim: c.linha_fim,
      secao: c.secao,
      sha256_arquivo: c.sha256_arquivo,
      ids: c.ids,
      papeis: c.papeis,
      n_termos: c.termos.length,
    })),
  };

  fs.mkdirSync(DIRETORIO_INDICE, { recursive: true });
  const fMeta = path.join(DIRETORIO_INDICE, `${prefixo}-meta.json`);
  const fLex = path.join(DIRETORIO_INDICE, `${prefixo}-lexico.json`);
  const fVec = path.join(DIRETORIO_INDICE, `${prefixo}-vetores.f32`);
  fs.writeFileSync(fMeta, `${JSON.stringify(meta)}\n`, "utf8");
  fs.writeFileSync(fLex, `${JSON.stringify(lexico)}\n`, "utf8");
  fs.writeFileSync(fVec, Buffer.from(vetores.buffer, vetores.byteOffset, vetores.byteLength));

  const tam = (f) => fs.statSync(f).size;
  return {
    arquivos: arquivos.length,
    chunks: chunks.length,
    dedup: meta.dedup,
    segundos: (Date.now() - inicio) / 1000,
    ms_por_chunk: (Date.now() - tChunk0) / chunks.length,
    bytes: { meta: tam(fMeta), lexico: tam(fLex), vetores: tam(fVec), total: tam(fMeta) + tam(fLex) + tam(fVec) },
    bytes_por_chunk: (tam(fMeta) + tam(fLex) + tam(fVec)) / chunks.length,
  };
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (nome, padrao) => {
    const i = args.indexOf(`--${nome}`);
    return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : padrao;
  };
  if (args[0] === "censo") {
    // conta chunks sem tocar a rede: e o que torna a decisao de escopo barata. T-155 aplica
    // o MESMO dedup que `indexar()` aplicaria, para que este numero seja o que o indice real
    // produziria sem gastar um unico embedding.
    const arquivos = listarArquivos();
    const brutos = coletarChunks(arquivos);
    const dedup = deduplicarChunks(brutos, carregarIndicesPropriedade());
    const porDir = {};
    for (const c of dedup.chunks) {
      const p = c.arquivo.split("/");
      const topo = p.length === 1 ? "(raiz)" : (p[0] === "research" ? p.slice(0, 2).join("/") : p[0]);
      porDir[topo] = (porDir[topo] || 0) + 1;
    }
    console.log(JSON.stringify({
      arquivos: arquivos.length,
      chunks_antes_do_dedup: dedup.chunksAntes,
      chunks: dedup.chunks.length,
      removidos_por_fase: dedup.removidosPorFase,
      removidos_genericos: dedup.removidosGenericos,
      por_diretorio: porDir,
    }, null, 2));
    return;
  }
  const r = await indexar({ limite: Number(flag("limite", Infinity)), prefixo: flag("prefixo", "corpus") });
  console.log(JSON.stringify(r, null, 2));
}

if (require.main === module) {
  main().catch((e) => { process.stderr.write(`[INDEXAR-CORPUS] ${e.message}\n`); process.exit(1); });
}

module.exports = {
  EXTENSOES, DIRETORIOS, construirLexico, indexar, listarArquivos,
  deduplicarChunks, indicesPropriedade, coletarChunks, carregarIndicesPropriedade,
};
