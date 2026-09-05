#!/usr/bin/env node
// research-meta
// id: research.ferramentas.medir-formato-indice
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// O GERADOR DA CONTESTACAO "float32 binario em vez de float em JSON".
//
// Existe por dois defeitos da primeira entrega de T-151, os dois formais:
//
// F1: `outbox/tabelas/formato-json-vs-float32.txt` descrevia o metodo em prosa e nao
//     publicava programa nenhum.
// F2: `resultado.md` publicava, para o MESMO corpus de 18.624 chunks, "JSON 381 MiB e
//     ~2,4 s, float32 106 MiB e ~0,06 s", enquanto a tabela publicava 260 MiB / ~1,6 s /
//     73 MiB / ~0,04 s. A tabela reproduz na aritmetica (14.667 x 18.624 = 260,5 MiB;
//     4.096 x 18.624 = 72,8 MiB) e o relatorio nao — fator 1,46 sem entrada publicada que
//     o gere. Um terceiro par, tambem incompativel, estava no comentario de
//     `indexar-corpus.js` ("26.356 chunks ... 387 MB contra 108 MB"): aritmetica correta
//     para um corpus que nao existe.
//
// A CAUSA RAIZ DOS TRES PARES DIFERENTES E A EXTRAPOLACAO FEITA A MAO. Aqui ela e SAIDA DE
// PROGRAMA: o numero de chunks vem de `.rag/corpus-meta.json`, os bytes por chunk vem da
// medicao, e a multiplicacao e do computador. Nao ha onde digitar errado.
//
// DUAS RAZOES DE CARGA, E ELAS RESPONDEM PERGUNTAS DIFERENTES (RC-T-151 ACHADO 2):
//   vetores  — so o arquivo de vetores contra o index.json inteiro;
//   completa — TUDO que `carregar()` de buscar-corpus.js le por processo novo
//              (meta + lexico + vetores) contra o index.json inteiro.
// A segunda e a que a consulta realmente paga. As duas ficam publicadas; a primeira
// sozinha superestima a vantagem.
//
// USO
//   node medir-formato-indice.js
//   node medir-formato-indice.js --saida ../tabelas/formato-json-vs-float32.txt

const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "../../../../..");
const RAG = path.join(RAIZ, ".rag");
const REPETICOES = 5;

function gitSha() {
  try { return execFileSync("git", ["-C", RAIZ, "rev-parse", "HEAD"], { encoding: "utf8" }).trim(); }
  catch { return null; }
}

function mediana(xs) { const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; }

function cronometrar(fn, n = REPETICOES) {
  const tempos = [];
  for (let i = 0; i < n; i += 1) {
    const t = process.hrtime.bigint();
    fn();
    tempos.push(Number(process.hrtime.bigint() - t) / 1e6);
  }
  return { mediana_ms: +mediana(tempos).toFixed(2), corridas_ms: tempos.map((x) => +x.toFixed(2)) };
}

function main() {
  const args = process.argv.slice(2);
  const flag = (n, p) => { const i = args.indexOf(`--${n}`); return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : p; };

  const fJson = path.join(RAG, "index.json");
  const fBaseVec = path.join(RAG, "baseline-vetores.f32");
  const fBaseMeta = path.join(RAG, "baseline-meta.json");
  const fBaseLex = path.join(RAG, "baseline-lexico.json");
  const fCorpusMeta = path.join(RAG, "corpus-meta.json");
  for (const f of [fJson, fBaseVec, fBaseMeta, fBaseLex]) {
    if (!fs.existsSync(f)) throw new Error(`ausente: ${path.relative(RAIZ, f)} — rode indexar-corpus.js e a conversao do baseline`);
  }

  const indice = JSON.parse(fs.readFileSync(fJson, "utf8"));
  const chunksPiloto = indice.documentos.length;
  const dim = indice.documentos[0].embedding.length;

  // Quanto do index.json e o vetor, em bytes de TEXTO JSON — nao o vetor em memoria.
  let bytesEmbeddingTexto = 0;
  for (const c of indice.documentos) bytesEmbeddingTexto += Buffer.byteLength(JSON.stringify(c.embedding), "utf8");

  const tamJson = fs.statSync(fJson).size;
  const tamBaseVec = fs.statSync(fBaseVec).size;
  const tamBaseMeta = fs.statSync(fBaseMeta).size;
  const tamBaseLex = fs.statSync(fBaseLex).size;

  const cargaJson = cronometrar(() => { JSON.parse(fs.readFileSync(fJson, "utf8")); });
  const cargaVec = cronometrar(() => {
    const b = fs.readFileSync(fBaseVec);
    return new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4);
  });
  const cargaCompleta = cronometrar(() => {
    JSON.parse(fs.readFileSync(fBaseMeta, "utf8"));
    JSON.parse(fs.readFileSync(fBaseLex, "utf8"));
    const b = fs.readFileSync(fBaseVec);
    return new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4);
  });

  // Custo de precisao f64 -> f32, sobre os vetores NORMALIZADOS (que e o que o formato novo
  // grava). Mede o erro por componente, nao o erro do cosseno.
  let errMax = 0; let errSoma = 0; let n = 0;
  for (const c of indice.documentos.slice(0, 200)) {
    let norma = 0;
    for (const v of c.embedding) norma += v * v;
    norma = Math.sqrt(norma) || 1;
    for (const v of c.embedding) {
      const alvo = v / norma;
      const e = Math.abs(Math.fround(alvo) - alvo);
      if (e > errMax) errMax = e;
      errSoma += e; n += 1;
    }
  }

  // A EXTRAPOLACAO, CALCULADA — nao digitada. O numero de chunks vem do indice real.
  const chunksAlvo = fs.existsSync(fCorpusMeta)
    ? JSON.parse(fs.readFileSync(fCorpusMeta, "utf8")).chunks
    : null;
  const bytesChunkJson = tamJson / chunksPiloto;
  const bytesChunkVec = dim * 4;
  const bytesChunkNovo = (tamBaseVec + tamBaseMeta + tamBaseLex) / chunksPiloto;
  const MiB = 1048576;
  const extrapolacao = chunksAlvo ? {
    chunks_alvo: chunksAlvo,
    fonte_do_numero: ".rag/corpus-meta.json campo `chunks`",
    json_mib: +(bytesChunkJson * chunksAlvo / MiB).toFixed(1),
    json_carga_s: +(cargaJson.mediana_ms * chunksAlvo / chunksPiloto / 1000).toFixed(2),
    float32_vetores_mib: +(bytesChunkVec * chunksAlvo / MiB).toFixed(1),
    float32_vetores_carga_s: +(cargaVec.mediana_ms * chunksAlvo / chunksPiloto / 1000).toFixed(3),
    formato_novo_completo_mib: +(bytesChunkNovo * chunksAlvo / MiB).toFixed(1),
    formato_novo_completo_carga_s: +(cargaCompleta.mediana_ms * chunksAlvo / chunksPiloto / 1000).toFixed(3),
  } : null;

  const o = [];
  o.push("# Contestacao do argumento (a) de OP-602 — \"float32 binario em vez de float em JSON\"");
  o.push("#");
  o.push("# Gerado por: research/tarefas/T-151/outbox/codigo/medir-formato-indice.js");
  o.push(`# Comando:    node medir-formato-indice.js ${args.join(" ")}`.trimEnd());
  o.push(`# Gerado em:  ${new Date().toISOString()}   git HEAD ${gitSha() || "(indisponivel)"}`);
  o.push("#");
  o.push(`# Medido sobre os MESMOS ${chunksPiloto} chunks reais do indice do piloto (.rag/index.json),`);
  o.push(`# dimensao ${dim}. O formato novo desses mesmos chunks esta em .rag/baseline-*.`);
  o.push(`# Cronometragem: process.hrtime, mediana de ${REPETICOES} corridas NO MESMO PROCESSO, com o`);
  o.push("# cache de pagina do SO ja quente — mede parse e alocacao, nao I/O frio.");
  o.push("");
  o.push("                               JSON (piloto)   float32 (vetores)   formato novo (completo)");
  o.push(`bytes totais                  ${String(tamJson).padStart(14)}${String(tamBaseVec).padStart(20)}`
    + `${String(tamBaseVec + tamBaseMeta + tamBaseLex).padStart(26)}`);
  o.push(`bytes por chunk               ${bytesChunkJson.toFixed(0).padStart(14)}${String(bytesChunkVec).padStart(20)}`
    + `${bytesChunkNovo.toFixed(0).padStart(26)}`);
  o.push(`carga, mediana de ${REPETICOES} (ms)     ${cargaJson.mediana_ms.toFixed(2).padStart(14)}`
    + `${cargaVec.mediana_ms.toFixed(2).padStart(20)}${cargaCompleta.mediana_ms.toFixed(2).padStart(26)}`);
  o.push("");
  o.push(`razao de tamanho  JSON / float32 (so vetores)     ${(bytesChunkJson / bytesChunkVec).toFixed(2)}x`);
  o.push(`razao de tamanho  JSON / formato novo completo    ${(bytesChunkJson / bytesChunkNovo).toFixed(2)}x`);
  o.push(`razao de carga    JSON / float32 (so vetores)     ${(cargaJson.mediana_ms / cargaVec.mediana_ms).toFixed(1)}x`);
  o.push(`razao de carga    JSON / formato novo completo    ${(cargaJson.mediana_ms / cargaCompleta.mediana_ms).toFixed(1)}x  <- a que a consulta paga`);
  o.push("");
  o.push(`corridas JSON (ms):            ${JSON.stringify(cargaJson.corridas_ms)}`);
  o.push(`corridas float32 vetores (ms): ${JSON.stringify(cargaVec.corridas_ms)}`);
  o.push(`corridas novo completo (ms):   ${JSON.stringify(cargaCompleta.corridas_ms)}`);
  o.push("");
  o.push(`# O embedding ocupa ${bytesEmbeddingTexto} B de ${tamJson} B do index.json = `
    + `${(100 * bytesEmbeddingTexto / tamJson).toFixed(1)}% do arquivo.`);
  o.push("#");
  if (extrapolacao) {
    o.push("# EXTRAPOLACAO LINEAR, CALCULADA POR ESTE PROGRAMA (nao digitada a mao):");
    o.push(`#   chunks alvo: ${extrapolacao.chunks_alvo}  (de ${extrapolacao.fonte_do_numero})`);
    o.push(`#   JSON                    : ${extrapolacao.json_mib} MiB, carga ~${extrapolacao.json_carga_s} s`);
    o.push(`#   float32 (so vetores)    : ${extrapolacao.float32_vetores_mib} MiB, carga ~${extrapolacao.float32_vetores_carga_s} s`);
    o.push(`#   formato novo (completo) : ${extrapolacao.formato_novo_completo_mib} MiB, carga ~${extrapolacao.formato_novo_completo_carga_s} s`);
    o.push("#");
    o.push("# A LINHA QUE IMPORTA E A TERCEIRA. A segunda conta so o arquivo de vetores e ignora");
    o.push("# meta e lexico, que `carregar()` tambem le a cada processo novo; publicada sozinha, ela");
    o.push("# superestima a vantagem. RC-T-151 ACHADO 2 mediu isso por caminho proprio.");
    o.push("#");
    o.push("# A extrapolacao supoe custo LINEAR no numero de chunks e e OTIMISTA PARA O JSON:");
    o.push("# JSON.parse degrada com pressao de heap e a view sobre Float32Array nao. O numero");
    o.push("# MEDIDO do indice real (nao extrapolado) esta em tamanho-e-latencia-do-indice.txt.");
  }
  o.push("#");
  o.push(`# CUSTO DE PRECISAO f64 -> f32, sobre 200 chunks x ${dim} dimensoes ja normalizados:`);
  o.push(`#   erro maximo por componente  ${errMax.toExponential(2)}`);
  o.push(`#   erro medio por componente   ${(errSoma / n).toExponential(2)}`);
  o.push("# Sobre cossenos de ordem 0,5 isso e ~1e-8 relativo: nao muda ordenacao de ranking.");

  const texto = `${o.join("\n")}\n`;
  const destino = flag("saida", null);
  if (destino) { fs.writeFileSync(path.resolve(destino), texto, "utf8"); process.stderr.write(`gravado em ${destino}\n`); }
  process.stdout.write(texto);
}

if (require.main === module) {
  try { main(); } catch (e) { process.stderr.write(`[MEDIR-FORMATO] ${e.message}\n`); process.exit(1); }
}

// `cronometrar` e `mediana` saem porque a proxima medicao de carga tem de usar A MESMA
// cronometragem — mediana de N no mesmo processo — ou os numeros nao sao comparaveis com
// estes. `main` sai para quem quiser rodar o gerador de dentro de outro script.
module.exports = { cronometrar, mediana, main };
