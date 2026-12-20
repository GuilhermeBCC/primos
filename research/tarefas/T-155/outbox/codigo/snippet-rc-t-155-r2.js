#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-155.snippet-rc-t-155-r2
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-20
// atualizado_em: 2026-12-20
"use strict";

// TRANSCRICAO do `snippet.js` de RC-T-155-r2 (revisor-critico agente-3), que imprimia 32 em
// `a0234de6` e que o evento 000019 manda devolver 0. E a refutacao do zero FORA do instrumento
// `instrumentar-sobrevivente-t155.js`: nao usa `porFase`, nao usa `medirPorDigest`; calcula,
// por digest, quem sobrevive e compara com o legado de cada entidade do contrafactual
// "tudo migrado". As DUAS unicas diferencas em relacao ao texto do parecer, ambas por T-328:
//   (1) a raiz do repositorio e derivada de __dirname (o parecer usava process.cwd());
//   (2) `M.coletarChunks(..., true)` rotula os chunks pelo nome canonico `fontes-legadas/x`
//       (o corpus de hoje lista `fontes/fontes-legadas/x`; o parecer media com o nome antigo).
// CONTROLE POSITIVO: `node snippet-rc-t-155-r2.js <copia-antiga-de-medir-dedup-t155.js>` compila a declaracao
// ANTIGA (um registro por origem_legada, bundle/arquivos/.../outbox/codigo/) com os indices antigos, e
// tem de imprimir 32, o valor de RC-T-155-r2; sem argumento usa a funcao desta reentrega e imprime v.
// Uso: node snippet-rc-t-155-r2.js [copia-antiga]   (imprime o inteiro v)
const RAIZ = require("node:path").resolve(__dirname, "../../../../..");
const M = require(__dirname + "/medir-dedup-t155.js");

function contarViolacoesPorDigest(copiaAntiga) {
  const { parseOwnershipFile, validateOwnership } = require(RAIZ + "/research/ferramentas/propriedade.js");
  const sha = (v) => require("crypto").createHash("sha256").update(v).digest("hex"), strip = (s) => s.replace(/`/g, "");
  const own = validateOwnership(parseOwnershipFile(RAIZ + "/research/migracao/propriedade.md"), RAIZ);
  const chunks = M.coletarChunks([...M.listarArquivosDe(M.DIRETORIOS_SEM_LINHAGENS, true), ...M.listarArquivosDe(["research/linhagens"], false)], true);
  const tx = new Map(); for (const c of chunks) (tx.get(c.arquivo) || tx.set(c.arquivo, new Set()).get(c.arquivo)).add(sha(c.texto));
  const cf = own.records.map((r) => ({ ...r, fase: "migrada", origem_atual: "research" }));
  const sob = new Map(); const antiga = copiaAntiga ? require(__dirname + "/instrumentar-sobrevivente-t155.js") : null;
  const dedupFn = antiga ? antiga.compilarDedup(copiaAntiga).fn : M.deduplicarChunks;
  const indices = antiga ? antiga.construirIndices(cf, "unico") : M.indicesPropriedade({ records: cf });
  for (const c of dedupFn(chunks, indices).chunks) sob.set(sha(c.texto), c.arquivo);
  let v = 0; for (const r of cf) { const L = strip(r.origem_legada), D = strip(r.destino);
    for (const h of tx.get(D) || []) if ((tx.get(L) || new Set()).has(h) && sob.get(h).startsWith("fontes-legadas/")) v++; }
  return v;
}

if (require.main === module) console.log(contarViolacoesPorDigest(process.argv[2]));

module.exports = { contarViolacoesPorDigest };
