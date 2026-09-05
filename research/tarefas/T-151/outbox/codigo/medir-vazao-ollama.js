#!/usr/bin/env node
// research-meta
// id: research.ferramentas.medir-vazao-ollama
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// O GERADOR DA TABELA DE VAZAO.
//
// Existe porque `outbox/tabelas/vazao-ollama.txt` dizia, na linha de proveniencia,
// "Gerado por: script de amostragem descrito em resultado.md secao 2". Descricao nao e
// programa: quem quiser refazer a medicao tem de reescrever o script a partir da prosa, e
// duas reescritas nao produzem a mesma amostra. Devolucao formal de T-151, evento 000010,
// defeito F1.
//
// A AMOSTRA E DETERMINISTICA E ISSO E O PONTO. `listarArquivos()` de `indexar-corpus.js`
// devolve a lista ORDENADA do escopo; tomamos cada k-esimo com k = floor(N/60). Sem seed,
// sem sorteio: duas corridas na mesma arvore pegam os mesmos arquivos, e o que variar entre
// elas e a maquina, nao a amostra.
//
// A chunkagem e `criarChunks` do piloto, a mesma do indexador — chunk sintetico mediria a
// vazao de um texto que o indexador nunca ve.
//
// USO
//   node medir-vazao-ollama.js                        # 60 arquivos, batches 16/32/64
//   node medir-vazao-ollama.js --arquivos 30 --batches 16
//   node medir-vazao-ollama.js --saida ../tabelas/vazao-ollama.txt

const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "../../../../..");
const piloto = require(path.join(RAIZ, "research/ferramentas/rag-piloto.js"));
const indexador = require("./indexar-corpus.js");

const MODELO = process.env.RAG_EMBED_MODEL || "qwen3-embedding:0.6b";
const OLLAMA_URL = process.env.RAG_OLLAMA_URL || "http://127.0.0.1:11434";
const AQUECIMENTO = 4;

// Corrida 1: os numeros publicados na PRIMEIRA entrega de T-151, por um script que nao foi
// publicado e que portanto NAO e regeneravel. Ficam aqui, marcados como historicos, porque
// nada some por conveniencia — mas nao sao saida deste programa.
const CORRIDA_1_NAO_REGENERAVEL = [
  { batch: 16, parede_s: 104.88, ms_por_chunk: 179.6, chunks_por_s: 5.57, chars_por_s: 4391 },
  { batch: 32, parede_s: 92.48, ms_por_chunk: 158.3, chunks_por_s: 6.32, chars_por_s: 4979 },
  { batch: 64, parede_s: 89.60, ms_por_chunk: 153.4, chunks_por_s: 6.52, chars_por_s: 5139 },
];
const OP602_MS_POR_CHUNK = 2048;

function validarUrlLocal(url) {
  const alvo = new URL(url);
  if (!new Set(["127.0.0.1", "localhost", "::1"]).has(alvo.hostname)) {
    throw new Error("RAG_OLLAMA_URL precisa apontar para loopback; o corpus nao sai da maquina");
  }
  return alvo.origin;
}

async function embeddings(entradas) {
  const origem = validarUrlLocal(OLLAMA_URL);
  const r = await fetch(`${origem}/api/embed`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ model: MODELO, input: entradas, truncate: false }),
  }).catch((e) => { throw new Error(`Ollama local indisponivel em ${origem}: ${e.message}`); });
  if (!r.ok) throw new Error(`Ollama /api/embed respondeu ${r.status}: ${await r.text()}`);
  const o = await r.json();
  if (!Array.isArray(o.embeddings) || o.embeddings.length !== entradas.length) {
    throw new Error(`Ollama devolveu ${(o.embeddings || []).length} embeddings para ${entradas.length} entradas`);
  }
  return o.embeddings;
}

// Secao 5 do papel / OP-440: tempo de parede sem estado de maquina nao e denominador.
// `execFileSync` com argumentos separados, nao `execSync` com string (secao 6.5).
function ps(comando) {
  try {
    return execFileSync("powershell", ["-NoProfile", "-NonInteractive", "-Command", comando], {
      encoding: "utf8", timeout: 30000,
    }).trim();
  } catch { return ""; }
}

function estadoDaMaquina() {
  const cpu = ps("(Get-CimInstance Win32_Processor | Measure-Object -Property LoadPercentage -Average).Average");
  const mem = ps("$o=Get-CimInstance Win32_OperatingSystem; "
    + "'{0} {1}' -f $o.FreePhysicalMemory, $o.TotalVisibleMemorySize");
  const [livreKb, totalKb] = mem.split(/\s+/).map(Number);
  return {
    processadores_logicos: require("node:os").cpus().length,
    carga_cpu_percent: cpu ? Number(cpu) : null,
    memoria_livre_gb: Number.isFinite(livreKb) ? +(livreKb / 1024 / 1024).toFixed(1) : null,
    memoria_total_gb: Number.isFinite(totalKb) ? +(totalKb / 1024 / 1024).toFixed(1) : null,
  };
}

// `TotalProcessorTime.TotalSeconds` formatado por `-f` sai na cultura corrente e nesta
// maquina vira "268,14" — `Number()` devolve NaN e a contabilidade de CPU some sem erro.
// Por isso o valor sai em MILISSEGUNDOS INTEIROS: inteiro nao tem separador decimal.
function cpuDoServidor() {
  const s = ps("$p=Get-Process -Name llama-server -ErrorAction SilentlyContinue | "
    + "Sort-Object -Property StartTime | Select-Object -Last 1; "
    + "if ($p) { '{0} {1}' -f [int]$p.TotalProcessorTime.TotalMilliseconds, $p.Threads.Count } else { '' }");
  if (!s) return null;
  const [ms, threads] = s.split(/\s+/).map(Number);
  if (!Number.isFinite(ms)) return null;
  return { segundos_cpu: ms / 1000, threads };
}

function gitSha() {
  try { return execFileSync("git", ["-C", RAIZ, "rev-parse", "HEAD"], { encoding: "utf8" }).trim(); }
  catch { return null; }
}

function amostrar(nArquivos) {
  const todos = indexador.listarArquivos();
  const k = Math.max(1, Math.floor(todos.length / nArquivos));
  const escolhidos = [];
  for (let i = 0; i < todos.length && escolhidos.length < nArquivos; i += k) escolhidos.push(todos[i]);
  const chunks = [];
  for (const rel of escolhidos) {
    let texto;
    try { texto = fs.readFileSync(path.join(RAIZ, rel), "utf8"); } catch { continue; }
    for (const c of piloto.criarChunks(rel, texto)) chunks.push(c);
  }
  return { populacao: todos.length, passo: k, arquivos: escolhidos, chunks };
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (n, p) => { const i = args.indexOf(`--${n}`); return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : p; };
  const nArquivos = Number(flag("arquivos", 60));
  const batches = String(flag("batches", "16,32,64")).split(",").map(Number);

  const { populacao, passo, arquivos, chunks } = amostrar(nArquivos);
  const entradas = chunks.map((c) => `${c.arquivo}\n${c.secao}\n${c.texto}`);
  const chars = entradas.reduce((a, s) => a + s.length, 0);

  const antes = estadoDaMaquina();
  const cpuAntes = cpuDoServidor();
  const tGlobal0 = Date.now();

  const t0 = Date.now();
  await embeddings(entradas.slice(0, AQUECIMENTO));
  const msAquecimento = Date.now() - t0;

  const linhas = [];
  for (const batch of batches) {
    const t = Date.now();
    for (let i = 0; i < entradas.length; i += batch) await embeddings(entradas.slice(i, i + batch));
    const parede = (Date.now() - t) / 1000;
    linhas.push({
      batch,
      parede_s: +parede.toFixed(2),
      ms_por_chunk: +(parede * 1000 / chunks.length).toFixed(1),
      chunks_por_s: +(chunks.length / parede).toFixed(2),
      chars_por_s: Math.round(chars / parede),
    });
  }

  const paredeTotal = (Date.now() - tGlobal0) / 1000;
  const depois = estadoDaMaquina();
  const cpuDepois = cpuDoServidor();
  const cpuGasta = cpuAntes && cpuDepois ? cpuDepois.segundos_cpu - cpuAntes.segundos_cpu : null;

  const melhor = linhas.find((l) => l.batch === 16) || linhas[0];
  const out = [];
  out.push("# Vazao do Ollama nesta maquina — T-151");
  out.push("#");
  out.push("# Gerado por: research/tarefas/T-151/outbox/codigo/medir-vazao-ollama.js");
  out.push(`# Comando:    node medir-vazao-ollama.js ${args.join(" ")}`.trimEnd());
  out.push(`# Gerado em:  ${new Date().toISOString()}   git HEAD ${gitSha() || "(indisponivel)"}`);
  out.push("#");
  out.push(`# amostra deterministica: cada ${passo}-esimo arquivo da lista ORDENADA de`);
  out.push(`#          indexar-corpus.js listarArquivos() (populacao ${populacao} arquivos)`);
  out.push(`#          ${arquivos.length} arquivos, ${chunks.length} chunks, ${chars.toLocaleString("pt-BR")} caracteres,`);
  out.push(`#          ${Math.round(chars / chunks.length)} chars/chunk medio`);
  out.push(`# chunkagem: criarChunks de research/ferramentas/rag-piloto.js (a mesma do indexador)`);
  out.push(`# modelo:   ${MODELO}  via ${OLLAMA_URL}/api/embed, truncate:false`);
  out.push(`# aquecimento: ${AQUECIMENTO} chunks em ${msAquecimento} ms — FORA das linhas abaixo`);
  out.push("#");
  out.push("# ESTADO DA MAQUINA (secao 5 do papel, OP-440):");
  out.push(`#   ${antes.processadores_logicos} processadores logicos, ${antes.memoria_total_gb} GB RAM`);
  out.push(`#   carga de CPU ${antes.carga_cpu_percent}% antes / ${depois.carga_cpu_percent}% depois;`);
  out.push(`#   memoria livre ${antes.memoria_livre_gb} GB antes / ${depois.memoria_livre_gb} GB depois`);
  if (cpuGasta !== null) {
    out.push(`#   llama-server: ${cpuGasta.toFixed(1)} s de CPU em ${paredeTotal.toFixed(1)} s de parede`);
    out.push(`#     -> cpu/parede = ${(cpuGasta / paredeTotal).toFixed(2)}  (${cpuDepois.threads} threads no processo)`);
  } else {
    out.push("#   llama-server: contabilidade de CPU indisponivel nesta corrida");
  }
  out.push("");
  out.push("batch   parede_s   ms_por_chunk   chunks_por_s   chars_por_s");
  for (const l of linhas) {
    out.push(`${String(l.batch).padEnd(6)}${l.parede_s.toFixed(2).padStart(10)}`
      + `${l.ms_por_chunk.toFixed(1).padStart(15)}${l.chunks_por_s.toFixed(2).padStart(15)}`
      + `${String(l.chars_por_s).padStart(14)}`);
  }
  out.push("");
  out.push("# CORRIDA 1 (2026-09-05, primeira entrega de T-151). NAO REGENERAVEL: o script que a");
  out.push("# produziu nao foi publicado, e e por isso que este arquivo existe. Fica registrada");
  out.push("# para que a comparacao entre as duas corridas seja possivel, nao como saida deste");
  out.push("# programa. A amostra era 60 arquivos / 584 chunks / 788 chars/chunk.");
  for (const l of CORRIDA_1_NAO_REGENERAVEL) {
    out.push(`#   batch ${String(l.batch).padStart(2)}  ${l.parede_s.toFixed(2).padStart(7)} s`
      + `  ${l.ms_por_chunk.toFixed(1).padStart(6)} ms/chunk  ${String(l.chars_por_s).padStart(5)} chars/s`);
  }
  out.push("#");
  out.push(`# COMPARACAO COM OP-602: a oportunidade mediu ${OP602_MS_POR_CHUNK} ms/chunk com subagentes`);
  out.push(`# rodando e declarou o numero "teto pessimista, provavelmente por fator grande". No mesmo`);
  out.push(`# batch 16 que rag-piloto.js usa esta corrida mede ${melhor.ms_por_chunk} ms/chunk =`);
  out.push(`# ${(OP602_MS_POR_CHUNK / melhor.ms_por_chunk).toFixed(1)}x mais rapido.`);
  out.push("#");
  out.push("# LIMITE: parede de UMA sessao. Esta maquina roda agendas concorrentes e o proprio");
  out.push("# estado acima mostra a carga; duas corridas do MESMO script diferem por carga, nao por");
  out.push("# codigo. RC-T-151 ACHADO 4 mede, por variacao controlada de tamanho de chunk, que o");
  out.push("# custo e AFIM (fixo por chunk + proporcional ao caractere) e que chars/s so e estavel");
  out.push("# dentro da faixa de tamanho amostrada — esse achado e de merito e nao foi reescrito aqui.");

  const texto = `${out.join("\n")}\n`;
  const destino = flag("saida", null);
  if (destino) { fs.writeFileSync(path.resolve(destino), texto, "utf8"); process.stderr.write(`gravado em ${destino}\n`); }
  process.stdout.write(texto);
}

if (require.main === module) {
  main().catch((e) => { process.stderr.write(`[MEDIR-VAZAO] ${e.message}\n`); process.exit(1); });
}

module.exports = { amostrar, embeddings, estadoDaMaquina };
