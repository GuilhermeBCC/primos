// research-meta
// id: T-240.fontes-externas.extrato240
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T240-s1), etapa 0
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
// finalidade: copia mecanica de blocos de linhas do pdftotext -layout (IWA-1978 e as linhas sobre Iwaniec em Hajdu-Saradha 2012 e Costello-Watts 2015), com conferencia de sha256 das entradas; imprime os blocos numerados
// uso: node research/tarefas/T-240/fontes-externas/extrato240.js <dir com dema.txt, hs.txt, cw.txt>
// /research-meta
// Os blocos sao copiados SEM reflow, com o numero da linha a esquerda. O texto de IWA-1978 e a camada OCR do PDF
// da editora e tem perda de simbolos matematicos (por exemplo, o sinal de "muito menor que" some); a leitura das
// formulas foi feita na IMAGEM da pagina e vem declarada a parte, nunca misturada com o bloco verbatim.
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ENTRADAS = {
  "dema.txt": { sha256: "0507d4b92cbb8dd775cade565c4c160ac6ea915ca6dc5e7e6c12fb25d989bce2", linhas: 290 },
  "hs.txt": { sha256: "5cd079a5bfbf0bbcd340b94340e925d4970c9ea06082fc8300abc98a732bafdc", linhas: 711 },
  "cw.txt": { sha256: "e070f9e7bcbce3282691ca13e1a45eb64560b22fcb21a96f9670323a52f9b676", linhas: 715 },
};

const BLOCOS = [
  ["dema.txt", 7, 12, "IWA-1978: titulo e abertura"],
  ["dema.txt", 31, 39, "IWA-1978: cota por Jurkat-Richert e comentario sobre o expoente 2"],
  ["dema.txt", 44, 58, "IWA-1978: C_0(r), resultado (1) de 1971, pergunta de Jacobsthal, objetivo"],
  ["dema.txt", 64, 75, "IWA-1978: Teorema e Corolario"],
  ["dema.txt", 245, 258, "IWA-1978: fecho da prova e nota 'Added in the proofs' (Vaughan)"],
  ["hs.txt", 89, 91, "Hajdu-Saradha 2012: atribuicao a Iwaniec [5]"],
  ["hs.txt", 682, 683, "Hajdu-Saradha 2012: referencia [5]"],
  ["cw.txt", 34, 38, "Costello-Watts 2015: atribuicao a Iwaniec [5]"],
  ["cw.txt", 686, 687, "Costello-Watts 2015: referencia [5]"],
];

function sha256(b) {
  return crypto.createHash("sha256").update(b).digest("hex");
}

function lerEntradas(dir) {
  const out = {};
  for (const [nome, esp] of Object.entries(ENTRADAS)) {
    const bytes = fs.readFileSync(path.join(dir, nome));
    const h = sha256(bytes);
    const txt = bytes.toString("utf8");
    const linhas = txt.split("\n");
    const n = linhas.length - 1; // convencao wc -l: numero de LF (o texto termina em FF sem LF)
    if (h !== esp.sha256 || n !== esp.linhas) {
      throw new Error("entrada " + nome + " nao confere: sha256 " + h + ", linhas " + n);
    }
    out[nome] = linhas;
  }
  return out;
}

function bloco(linhas, a, b) {
  const partes = [];
  for (let i = a; i <= b; i++) partes.push(String(i).padStart(4, " ") + "| " + linhas[i - 1]);
  return partes.join("\n");
}

function main() {
  const dir = process.argv[2];
  if (!dir) throw new Error("uso: extrato240.js <dir>");
  const e = lerEntradas(dir);
  for (const [nome, a, b, rot] of BLOCOS) {
    console.log("### " + nome + " linhas " + a + "-" + b + " - " + rot);
    console.log("```");
    console.log(bloco(e[nome], a, b));
    console.log("```");
  }
}

module.exports = { ENTRADAS, BLOCOS, lerEntradas, bloco };
if (require.main === module) main();
