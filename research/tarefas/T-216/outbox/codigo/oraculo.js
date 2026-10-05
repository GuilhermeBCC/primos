#!/usr/bin/env node
// research-meta
// id: T-216-oraculo-token-inteiro
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-05
// atualizado_em: 2026-10-05
//
// Oraculo pre-registrado de T-216, INDEPENDENTE de normalizar de portao-precedencia.js.
// Para um hit (termo, linha crua): aplica so minusculas e remocao de marcas NFKD a linha
// CRUA e ao termo CRU. Classifica:
//   TOKEN INTEIRO      se alguma ocorrencia do termo na linha tem, dos dois lados, inicio/fim
//                      de linha ou caractere fora de [\p{L}\p{N}] (barra invertida,
//                      sublinhado, chave, pontuacao e espaco contam como fronteira);
//   PREFIXO/INTERIOR   se o termo ocorre na linha, mas nenhuma ocorrencia tem as duas fronteiras;
//   SEM OCORRENCIA CRUA se o termo cru nao ocorre na linha crua (o hit veio de uma equivalencia
//                      de normalizar: virgula decimal, grega, subscrito, \frac, separacao
//                      letra-digito). Este rotulo nao estava no enunciado da tarefa; e separado
//                      de PREFIXO/INTERIOR para nao esconder hits que exigem leitura manual.
"use strict";

function prep(valor) {
  return String(valor).normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
}

const ALNUM = /[\p{L}\p{N}]/u;

function classificar(termo, linha) {
  const t = prep(termo), l = prep(linha);
  if (!t) throw new Error("termo vazio");
  let pos = l.indexOf(t), achou = false;
  while (pos !== -1) {
    achou = true;
    const antes = pos === 0 ? "" : l[pos - 1];
    const depois = pos + t.length >= l.length ? "" : l[pos + t.length];
    // Code points fora do BMP: o caractere vizinho pode ser metade de um par substituto;
    // metade de par nao casa \p{L}\p{N} e conta como fronteira. Declarado como limite.
    const fronteiraAntes = antes === "" || !ALNUM.test(antes);
    const fronteiraDepois = depois === "" || !ALNUM.test(depois);
    if (fronteiraAntes && fronteiraDepois) return "TOKEN INTEIRO";
    pos = l.indexOf(t, pos + 1);
  }
  return achou ? "PREFIXO/INTERIOR" : "SEM OCORRENCIA CRUA";
}

module.exports = { classificar, prep };

if (require.main === module) {
  const [termo, linha] = process.argv.slice(2);
  process.stdout.write(`${classificar(termo, linha)}\n`);
}
