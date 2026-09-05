#!/usr/bin/env node
// research-meta
// id: research.ferramentas.censo-de-duplicacao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// O GERADOR DOS NUMEROS QUE DECIDIRAM O ESCOPO DE T-151.
//
// Existe porque na primeira entrega ele NAO existia: os numeros que cortaram
// `research/tarefas` (83,0% de duplicacao interna) e `research/linhagens` (92,8% identico a
// `fontes-legadas`) estavam so em prosa no `resultado.md` e em comentario de
// `indexar-corpus.js`. Numero que decide escopo e nao tem programa que o regenere e
// nao-verificado (papel `agente-cientifico` secao 6). Devolucao formal de T-151, evento
// 000010, defeito F1.
//
// NAO TOCA A REDE e nao gasta Ollama: e so `criarChunks` + `sha256`. E por isso que a
// decisao de escopo e barata — da para medir o corpus inteiro (incluindo o que NAO vai ser
// indexado) antes de gastar um unico embedding.
//
// A chunkagem e a do piloto (`research/ferramentas/rag-piloto.js`), por `require`, a MESMA
// que `indexar-corpus.js` usa. Se as duas divergissem, a contagem de chunks deste censo nao
// seria a contagem de chunks do indice.
//
// AS TRES GRANDEZAS, e elas sao diferentes (papel secao 6: todo numero nomeia a quantidade
// exata que representa):
//
//   chunks               contagem bruta de chunks produzidos pelo diretorio
//   textos_distintos     contagem de sha256 distintos do CAMPO `texto` do chunk
//   duplicacao_interna   1 - textos_distintos/chunks, DENTRO do diretorio
//   identicos_a_<X>      dos textos DISTINTOS do diretorio, quantos tem sha256 identico a
//                        algum chunk de <X> — e cruzamento entre diretorios, nao interno
//
// `duplicacao_interna` e `identicos_a_*` respondem perguntas diferentes e nao se somam:
// a primeira mede quanto o diretorio repete a si mesmo, a segunda quanto ele repete outro.
//
// USO
//   node censo-de-duplicacao.js                       # censo do escopo padrao de T-151
//   node censo-de-duplicacao.js --cruzar research/tarefas::TODOS_OS_OUTROS
//   node censo-de-duplicacao.js --cruzar research/linhagens::fontes-legadas
//   node censo-de-duplicacao.js --dirs a,b,c          # sobrescreve a lista de diretorios

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "../../../../..");
const piloto = require(path.join(RAIZ, "research/ferramentas/rag-piloto.js"));

// O corpus e VIVO: tres agendas autonomas escrevem nele o tempo todo. Sem ancora, um censo
// publicado hoje nao pode ser conferido amanha — foi assim que os 83,0% da primeira entrega
// ficaram sem populacao recuperavel. `execFileSync` com argumentos separados (papel 6.5).
function gitSha() {
  try { return execFileSync("git", ["-C", RAIZ, "rev-parse", "HEAD"], { encoding: "utf8" }).trim(); }
  catch { return null; }
}

// Os 15 diretorios que `indexar-corpus.js` declara indexados. O agregado de descarte por
// nome so faz sentido DENTRO deles: e ali que o usuario acredita que a busca olhou.
const ESCOPO_INDEXADO = [
  "research/governanca", "research/taxonomia", "research/schemas", "research/ferramentas",
  "research/evidencias", "research/oportunidades", "research/revisoes", "research/labs",
  "research/entregas", "research/zeladoria", "research/projecoes", "research/migracao",
  "research/contexto", "artigos", "fontes-legadas",
];

// As MESMAS regras de elegibilidade de `indexar-corpus.js`, replicadas aqui de proposito:
// o censo mede tambem os diretorios que o indexador NAO varre, entao nao da para reusar
// `listarArquivos` dele, que ja tem a lista de corpus embutida. As duas listas de extensao e
// de descarte tem de continuar iguais — se divergirem, o censo mede outro corpus que o
// indice, e a decisao de escopo passa a repousar sobre uma populacao que nao e a indexada.
const EXTENSOES = new Set([".md", ".js", ".json", ".tex"]);
const PREFIXOS_EXCLUIDOS = [
  "research/governanca/papeis/aposentados/",
  "research/ferramentas/harness/versoes/",
];
const DIRETORIOS_EXCLUIDOS = new Set([".git", ".rag", "node_modules", ".claude"]);
const DESCARTADOS = {
  ".log.md": (nome) => nome.endsWith(".log.md"),
  "benchmark-*.js": (nome) => /^benchmark-.*\.js$/i.test(nome),
};

// Todo diretorio de topo do repositorio que contem texto, indexado ou nao. O censo cobre os
// dois lados porque a decisao de escopo compara quem entra com quem fica de fora.
const DIRETORIOS_PADRAO = [
  "research/tarefas", "research/linhagens", "fontes-legadas", "research/oportunidades",
  "research/revisoes", "research/evidencias", "artigos", "research/projecoes",
  "research/migracao", "research/zeladoria", "research/labs", "research/entregas",
  "research/governanca", "research/ferramentas", "research/schemas", "research/taxonomia",
  "research/contexto",
];

function posix(v) { return v.split(path.sep).join("/"); }
function sha256(v) { return crypto.createHash("sha256").update(v).digest("hex"); }

function listar(raizRelativa) {
  const achados = [];
  const descartados = { ".log.md": { n: 0, bytes: 0 }, "benchmark-*.js": { n: 0, bytes: 0 } };
  (function visitar(rel) {
    const abs = path.join(RAIZ, rel);
    if (!fs.existsSync(abs)) return;
    for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
      if (e.isDirectory() && (DIRETORIOS_EXCLUIDOS.has(e.name) || e.name.startsWith("."))) continue;
      const filho = posix(path.join(rel, e.name));
      if (PREFIXOS_EXCLUIDOS.some((p) => `${filho}/`.startsWith(p))) continue;
      if (e.isDirectory()) { visitar(filho); continue; }
      if (!e.isFile() || !EXTENSOES.has(path.extname(e.name).toLowerCase())) continue;
      let marcado = false;
      for (const [rotulo, teste] of Object.entries(DESCARTADOS)) {
        if (teste(e.name)) {
          descartados[rotulo].n += 1;
          try { descartados[rotulo].bytes += fs.statSync(path.join(RAIZ, filho)).size; } catch { /* ignora */ }
          marcado = true;
          break;
        }
      }
      if (!marcado) achados.push(filho);
    }
  })(raizRelativa);
  return { arquivos: achados.sort(), descartados };
}

// Devolve, por diretorio: contagem de chunks, bytes de texto, Set dos sha256 distintos, e a
// contagem de arquivos descartados pelas duas regras de exclusao por nome.
function censoDe(dirRelativo) {
  const { arquivos, descartados } = listar(dirRelativo);
  const distintos = new Set();
  let chunks = 0;
  let bytesTexto = 0;
  for (const rel of arquivos) {
    let texto;
    try { texto = fs.readFileSync(path.join(RAIZ, rel), "utf8"); } catch { continue; }
    for (const c of piloto.criarChunks(rel, texto)) {
      chunks += 1;
      bytesTexto += Buffer.byteLength(c.texto, "utf8");
      distintos.add(sha256(c.texto));
    }
  }
  return {
    diretorio: dirRelativo,
    arquivos: arquivos.length,
    chunks,
    bytes_texto: bytesTexto,
    mb_texto: bytesTexto / 1e6,
    chunks_por_arquivo: arquivos.length ? chunks / arquivos.length : 0,
    textos_distintos: distintos.size,
    duplicacao_interna: chunks ? 1 - distintos.size / chunks : 0,
    descartados_por_nome: {
      ".log.md": descartados[".log.md"],
      "benchmark-*.js": descartados["benchmark-*.js"],
    },
    _distintos: distintos,
  };
}

function main() {
  const args = process.argv.slice(2);
  const flag = (n, p) => { const i = args.indexOf(`--${n}`); return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : p; };
  const dirs = String(flag("dirs", DIRETORIOS_PADRAO.join(","))).split(",").map((s) => s.trim()).filter(Boolean);

  const censos = dirs.map(censoDe);
  const porDir = {};
  for (const c of censos) {
    const { _distintos, ...publico } = c;
    porDir[c.diretorio] = publico;
  }

  // Cruzamentos. `A::B` conta quantos dos textos DISTINTOS de A existem tambem em B;
  // `A::TODOS_OS_OUTROS` usa a uniao de todos os outros diretorios do censo como B.
  const cruzamentos = {};
  const pedidos = args.reduce((acc, a, i) => (a === "--cruzar" && args[i + 1] ? acc.concat(args[i + 1]) : acc), []);
  const padrao = ["research/tarefas::TODOS_OS_OUTROS", "research/linhagens::fontes-legadas"];
  for (const pedido of (pedidos.length ? pedidos : padrao)) {
    const [a, b] = pedido.split("::");
    const ca = censos.find((c) => c.diretorio === a);
    if (!ca) continue;
    let alvo;
    if (b === "TODOS_OS_OUTROS") {
      alvo = new Set();
      for (const c of censos) if (c.diretorio !== a) for (const h of c._distintos) alvo.add(h);
    } else {
      const cb = censos.find((c) => c.diretorio === b);
      if (!cb) continue;
      alvo = cb._distintos;
    }
    let n = 0;
    for (const h of ca._distintos) if (alvo.has(h)) n += 1;
    cruzamentos[pedido] = {
      textos_distintos_de_a: ca._distintos.size,
      identicos_em_b: n,
      fracao: ca._distintos.size ? n / ca._distintos.size : 0,
      exclusivos_de_a: ca._distintos.size - n,
    };
  }

  const totais = censos.reduce((acc, c) => ({
    arquivos: acc.arquivos + c.arquivos,
    chunks: acc.chunks + c.chunks,
    mb_texto: acc.mb_texto + c.mb_texto,
  }), { arquivos: 0, chunks: 0, mb_texto: 0 });

  // Agregado do que `listarArquivos()` descarta POR NOME dentro dos diretorios que a
  // ferramenta declara indexados. A primeira entrega nao publicava este numero em lugar
  // nenhum — nem em NAO_INDEXADO, nem no `limite` que o usuario le ao receber abstencao.
  const descarteNoEscopo = { ".log.md": { n: 0, bytes: 0 }, "benchmark-*.js": { n: 0, bytes: 0 }, por_diretorio: {} };
  for (const dir of ESCOPO_INDEXADO) {
    const c = censos.find((x) => x.diretorio === dir) || censoDe(dir);
    const d = c.descartados_por_nome;
    if (d[".log.md"].n || d["benchmark-*.js"].n) descarteNoEscopo.por_diretorio[dir] = d;
    for (const k of [".log.md", "benchmark-*.js"]) {
      descarteNoEscopo[k].n += d[k].n;
      descarteNoEscopo[k].bytes += d[k].bytes;
    }
  }
  descarteNoEscopo[".log.md"].mib = +(descarteNoEscopo[".log.md"].bytes / 1048576).toFixed(3);

  console.log(JSON.stringify({
    gerado_por: "research/tarefas/T-151/outbox/codigo/censo-de-duplicacao.js",
    comando: `node censo-de-duplicacao.js ${args.join(" ")}`.trim(),
    gerado_em: new Date().toISOString(),
    git_head: gitSha(),
    corpus_e_vivo: "o repositorio muda entre corridas; este censo vale para o git_head acima e "
      + "so e conferivel contra ele. Numero de censo sem ancora nao e reproduzivel.",
    chunkagem: "criarChunks de research/ferramentas/rag-piloto.js (a mesma de indexar-corpus.js)",
    elegibilidade: "extensoes .md/.js/.json/.tex; descarta *.log.md e benchmark-*.js; "
      + "exclui research/governanca/papeis/aposentados/ e research/ferramentas/harness/versoes/",
    grandezas: {
      chunks: "contagem bruta de chunks",
      bytes_texto: "soma de Buffer.byteLength(chunk.texto) — NAO e o tamanho dos arquivos",
      textos_distintos: "sha256 distintos do campo texto do chunk",
      duplicacao_interna: "1 - textos_distintos/chunks, dentro do diretorio",
      "cruzamentos[A::B].fracao": "dos textos DISTINTOS de A, fracao com sha256 tambem presente em B",
    },
    totais,
    descartados_por_nome_no_escopo_indexado: descarteNoEscopo,
    por_diretorio: porDir,
    cruzamentos,
  }, null, 2));
}

if (require.main === module) main();

module.exports = { censoDe, listar, EXTENSOES, DESCARTADOS };
