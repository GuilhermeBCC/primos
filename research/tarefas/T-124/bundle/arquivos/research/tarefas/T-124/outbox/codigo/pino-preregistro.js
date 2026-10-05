#!/usr/bin/env node
"use strict";
// T-124 — pino do pre-registro de RES-T-124.
//
// Publica o sha256 da REGIAO DE PRE-REGISTRO de `outbox/resultado.md`: do primeiro byte do
// arquivo ate o fim da linha da sentinela `<!-- FIM-PRE-REGISTRO -->`, inclusive, mais o LF
// que a fecha. Tudo que vier depois da sentinela (inclusive o proprio valor publicado) fica
// FORA da regiao, que e o que torna o hash reproduzivel — `RC-T-117` achado 2 mediu o caso
// em que uma nota inserida ACIMA da sentinela fez o documento deixar de reproduzir o proprio
// hash.
//
// Convencao de bytes: CRLF normalizado para LF antes do digest (papel do `agente-cientifico`,
// secao 6: arquivo versionado sob `* text=auto eol=lf` tem o pino calculado sobre os bytes que
// um checkout limpo entrega). O valor publicado ao lado diz "LF".
//
// Uso:  node outbox/codigo/pino-preregistro.js <caminho do resultado.md>
// Sem argumento, resolve `../resultado.md` a partir do diretorio deste arquivo.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const SENTINELA = "<!-- FIM-PRE-REGISTRO -->";

function pinar(caminho) {
  const bruto = fs.readFileSync(caminho, "utf8");
  const lf = bruto.replace(/\r\n/g, "\n");
  // A sentinela e reconhecida SO como linha inteira. O documento cita a mesma string dentro
  // de um paragrafo de prosa (a secao 1 explica onde a regiao fecha), e um `indexOf` cru
  // fecharia a regiao naquela mencao — 404 B em vez do documento inteiro. Exigir linha
  // inteira e o que distingue a marca da citacao dela.
  const linhas = lf.split("\n");
  const ondes = [];
  for (let i = 0; i < linhas.length; i += 1) if (linhas[i].trim() === SENTINELA) ondes.push(i);
  if (ondes.length !== 1) {
    throw new Error(`sentinela ${SENTINELA} deve aparecer em EXATAMENTE uma linha inteira; achei ${ondes.length}`);
  }
  // inclui a linha da sentinela e o LF que a fecha
  const regiao = linhas.slice(0, ondes[0] + 1).join("\n") + "\n";
  return {
    caminho,
    bytesRegiao: Buffer.byteLength(regiao, "utf8"),
    linhasRegiao: regiao.split("\n").length - 1,
    sha256: crypto.createHash("sha256").update(regiao, "utf8").digest("hex"),
    convencao: "LF (CRLF normalizado antes do digest)",
  };
}

function main() {
  const alvo = process.argv[2] || path.resolve(__dirname, "..", "resultado.md");
  const r = pinar(alvo);
  console.log(`arquivo:    ${r.caminho}`);
  console.log(`sentinela:  ${SENTINELA}`);
  console.log(`regiao:     ${r.bytesRegiao} B, ${r.linhasRegiao} linhas`);
  console.log(`convencao:  ${r.convencao}`);
  console.log(`sha256:     ${r.sha256}`);
}

// OP-482: a interface e reutilizavel por qualquer entrega que feche pre-registro por sentinela;
// `main()` fica sob a guarda para que importar o modulo nao escreva em stdout.
module.exports = { pinar, SENTINELA, main };

if (require.main === module) main();
