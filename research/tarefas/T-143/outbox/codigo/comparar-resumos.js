#!/usr/bin/env node
// T-143 — instrumento do ramo (a) do criterio de morte: "nenhum veredito ou contagem mudou de
// valor". Declaracao sem instrumento e a mesma prosa que o ramo (b) recusa para a fronteira.
//
// `resumo.json` e escrito com `json.dumps(..., indent=2, sort_keys=True)` e `newline="\n"`
// (o lambda `escreve` em `main()` de motor.py), portanto e byte-deterministico para a mesma
// entrada — EXCETO por `instrumentacao.tempos_volateis.total_segundos`, que e tempo de relogio
// e muda a cada corrida por construcao (o proprio docstring de `instrumentacao()` diz isso).
// Esse campo e EXCLUIDO explicitamente, nunca silenciado: o script imprime o valor dos dois
// lados para que a exclusao fique a vista.
//
//   node comparar-resumos.js <resumo-antes.json> <resumo-depois.json>
//
// Sai 0 se todo par folha/valor bate fora do campo volatil; 1 se algum valor mudou.
"use strict";
const fs = require("node:fs");
const crypto = require("node:crypto");

// O caminho do campo volatil, como lista de passos. Fica exportado porque quem reusar este
// comparador precisa poder ver — e discutir — QUAL exclusao esta em vigor.
const CAMPO_VOLATIL = ["instrumentacao", "tempos_volateis", "total_segundos"];

// Serializacao canonica: chaves ordenadas em toda profundidade, para que a comparacao seja de
// VALOR e nao de ordem de escrita. Se a forma mudasse (item 1 na variante (ii)), esta seria a
// unica comparacao valida; com a forma (i) ela concorda com o digest do arquivo, e o resultado
// publica as duas.
function canonico(v) {
  if (Array.isArray(v)) return "[" + v.map(canonico).join(",") + "]";
  if (v && typeof v === "object") {
    return "{" + Object.keys(v).sort().map((k) => JSON.stringify(k) + ":" + canonico(v[k])).join(",") + "}";
  }
  return JSON.stringify(v);
}

function retira(objeto, caminho) {
  let no = objeto;
  for (const passo of caminho.slice(0, -1)) {
    if (!no || typeof no !== "object") return undefined;
    no = no[passo];
  }
  if (!no || typeof no !== "object") return undefined;
  const folha = caminho[caminho.length - 1];
  const valor = no[folha];
  delete no[folha];
  return valor;
}

function lerResumo(caminho) {
  const bruto = fs.readFileSync(caminho, "utf8");
  return {
    objeto: JSON.parse(bruto),
    digestArquivo: crypto.createHash("sha256").update(bruto, "utf8").digest("hex"),
  };
}

// A interface reutilizavel. Devolve os dois digests de arquivo, os dois digests de VALOR (sem o
// campo volatil), os dois valores volateis para inspecao, e o veredito booleano. Nao imprime e
// nao sai do processo: quem chama decide o que fazer com o resultado.
function compararResumos(caminhoAntes, caminhoDepois, campoVolatil = CAMPO_VOLATIL) {
  const antes = lerResumo(caminhoAntes);
  const depois = lerResumo(caminhoDepois);
  const volatilAntes = retira(antes.objeto, campoVolatil);
  const volatilDepois = retira(depois.objeto, campoVolatil);
  const valorAntes = crypto.createHash("sha256").update(canonico(antes.objeto), "utf8").digest("hex");
  const valorDepois = crypto.createHash("sha256").update(canonico(depois.objeto), "utf8").digest("hex");
  return {
    campoVolatil: campoVolatil.join("."),
    arquivoAntes: antes.digestArquivo,
    arquivoDepois: depois.digestArquivo,
    volatilAntes,
    volatilDepois,
    valorAntes,
    valorDepois,
    nenhumValorMudou: valorAntes === valorDepois,
  };
}

module.exports = { compararResumos, canonico, CAMPO_VOLATIL };

if (require.main === module) {
  const [a, b] = process.argv.slice(2);
  if (!a || !b) {
    console.error("uso: comparar-resumos.js <antes.json> <depois.json>");
    process.exit(2);
  }
  const r = compararResumos(a, b);
  console.log(`arquivo antes   sha256 ${r.arquivoAntes}`);
  console.log(`arquivo depois  sha256 ${r.arquivoDepois}`);
  console.log(`EXCLUIDO ${r.campoVolatil}: antes=${r.volatilAntes} depois=${r.volatilDepois}  (VOLATIL por construcao, nao e "valor que mudou")`);
  console.log(`valor antes     sha256 ${r.valorAntes}`);
  console.log(`valor depois    sha256 ${r.valorDepois}`);
  console.log(`NENHUM VALOR MUDOU: ${r.nenhumValorMudou}`);
  process.exit(r.nenhumValorMudou ? 0 : 1);
}
