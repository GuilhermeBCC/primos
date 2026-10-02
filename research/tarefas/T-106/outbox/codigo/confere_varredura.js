#!/usr/bin/env node
"use strict";
// Conferidor da tabela publicada `outbox/tabelas/varredura_w.txt` — T-106, segunda volta.
//
// Por que existe: as Instrucoes da segunda volta (bundle 5fa1f6ba, secao 3) mandam conferir,
// por comando do executor e ANTES de trocar a causa na prosa, os tres numeros em que o conserto
// de RC-T-106 achado 1 se apoia — e avisam que a montagem leu a tabela mas nao contou os zeros
// por programa nem recalculou mediana nenhuma. Este arquivo conta e recalcula.
//
// O que faz: le o TEXTO da tabela publicada, e so ele. Para cada linha de cada bloco, recalcula
// a mediana da coluna `n por instante` e a contagem de instantes com `n >= 1`, e compara com as
// colunas `mediana n` e `n>=1` impressas na mesma linha. Para a linha `W = 0.5` da grade
// secundaria, imprime a serie, a maior corrida de zeros contiguos e o que vem antes e depois.
//
// O que NAO faz: nao le a cadeia de eventos, nao chama `replay.js`, nao mede nada novo, nao
// grava nada (a saida vai para stdout). Conferir a tabela contra ela mesma prova coerencia
// interna do que foi publicado em 2026-08-25; NAO prova que `replay.js` contou certo — isso foi
// conferido em RES-T-106 secao 2 e por RC-T-106, e nao e refeito aqui.
//
// Uso: node confere_varredura.js [caminho/para/varredura_w.txt]
// Interface reutilizavel: { mediana, groundTruth, lerBlocos, conferirLinha, maiorCorridaDeZeros }.

const fs = require("fs");
const path = require("path");

function mediana(v) {
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

// Ground truth do proprio conferidor (papel, secao 3): mediana contra valores sabidos de cabeca.
const GT = [
  [[1, 2, 3], 2],
  [[5, 1, 4, 2, 3], 3],
  [[1, 2, 3, 4], 2.5],
  [[0, 0, 0, 7, 9], 0],
  [[10], 10],
];

function groundTruth() {
  return GT.map(([v, esperado]) => {
    const obtido = mediana(v);
    return { v, esperado, obtido, ok: obtido === esperado };
  });
}

// Devolve os blocos `### ...` da tabela, cada um com as linhas de `W` ja interpretadas.
function lerBlocos(texto) {
  let bloco = null;
  const blocos = [];
  texto.split("\n").forEach((linha, i) => {
    const numero = i + 1;
    if (linha.startsWith("### ")) {
      bloco = { titulo: linha.slice(4), linha: numero, linhas: [] };
      blocos.push(bloco);
      return;
    }
    if (!bloco || !linha.startsWith("|")) return;
    const c = linha.split("|").slice(1, -1).map((x) => x.trim());
    if (c.length !== 7 || !/^[0-9.]+$/.test(c[0])) return;
    bloco.linhas.push({
      numero,
      W: c[0],
      n: c[1].split("/").map((x) => Number(x.trim())),
      medianaImpressa: Number(c[2]),
      positivosImpressos: Number(c[6]),
    });
  });
  return blocos;
}

function conferirLinha(l) {
  const med = mediana(l.n);
  const pos = l.n.filter((x) => x >= 1).length;
  return { med, pos, confere: med === l.medianaImpressa && pos === l.positivosImpressos };
}

function maiorCorridaDeZeros(v) {
  let melhor = { ini: -1, len: 0 };
  let ini = -1;
  v.forEach((x, i) => {
    if (x === 0) {
      if (ini < 0) ini = i;
      const len = i - ini + 1;
      if (len > melhor.len) melhor = { ini, len };
    } else ini = -1;
  });
  return melhor;
}

function main(argv) {
  let gtOk = true;
  for (const g of groundTruth()) {
    if (!g.ok) gtOk = false;
    console.log(`GT mediana(${JSON.stringify(g.v)}) esperado ${g.esperado} obtido ${g.obtido} ${g.ok ? "OK" : "FALHOU"}`);
  }
  if (!gtOk) {
    console.log("GROUND TRUTH FALHOU — nenhum resultado abaixo vale.");
    return 1;
  }

  const alvo = argv[0] || path.join(__dirname, "..", "tabelas", "varredura_w.txt");
  const texto = fs.readFileSync(alvo, "utf8");
  console.log(`\narquivo: ${path.basename(alvo)}, ${texto.split("\n").length - 1} linhas`);

  const blocos = lerBlocos(texto);
  let divergencias = 0;
  for (const b of blocos) {
    console.log(`\n## ${b.titulo} (linha ${b.linha})`);
    console.log("linha | W | instantes | mediana recalculada | mediana impressa | n>=1 recalculado | n>=1 impresso | piso 10 | confere");
    for (const l of b.linhas) {
      const { med, pos, confere } = conferirLinha(l);
      if (!confere) divergencias += 1;
      console.log(
        `${l.numero} | ${l.W} | ${l.n.length} | ${med} | ${l.medianaImpressa} | ${pos} | ${l.positivosImpressos} | ${med < 10 ? "ABAIXO" : "ok"} | ${confere ? "sim" : "NAO"}`
      );
    }
    const abaixo = b.linhas.filter((l) => mediana(l.n) < 10).map((l) => l.W);
    console.log(`W com mediana recalculada abaixo de 10: ${abaixo.join(", ") || "nenhum"} (${abaixo.length} de ${b.linhas.length})`);
  }

  const sec = blocos.find((b) => b.titulo.startsWith("secundaria"));
  const meio = sec && sec.linhas.find((l) => l.W === "0.5");
  if (meio) {
    const v = meio.n;
    const melhor = maiorCorridaDeZeros(v);
    const zeros = v.filter((x) => x === 0).length;
    console.log(`\n## serie n(0,5d) da grade secundaria (linha ${meio.numero})`);
    console.log(`serie: ${v.join(" / ")}`);
    console.log(`instantes: ${v.length}; zeros no total: ${zeros}; maior corrida de zeros contiguos: ${melhor.len}, posicoes ${melhor.ini + 1} a ${melhor.ini + melhor.len} (de 1 a ${v.length})`);
    console.log(`antes da corrida (${melhor.ini} valores): ${v.slice(0, melhor.ini).join(" / ")}`);
    console.log(`depois da corrida (${v.length - melhor.ini - melhor.len} valor(es)): ${v.slice(melhor.ini + melhor.len).join(" / ")}`);
    console.log(`zeros fora da corrida: ${zeros - melhor.len}`);
  }

  console.log(`\nblocos lidos: ${blocos.length}; linhas de W lidas: ${blocos.reduce((a, b) => a + b.linhas.length, 0)}; divergencias entre recalculado e impresso: ${divergencias}`);
  return divergencias ? 1 : 0;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));
module.exports = { mediana, groundTruth, lerBlocos, conferirLinha, maiorCorridaDeZeros };
