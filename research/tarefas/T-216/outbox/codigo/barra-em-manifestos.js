#!/usr/bin/env node
// research-meta
// id: T-216-barra-em-manifestos
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-05
// atualizado_em: 2026-10-05
// Passo (6), so reporte: entre os research/tarefas/*/manifesto-montagem.md que citam
// portao-precedencia, quais tem linha com barra invertida seguida de letra (comando LaTeX), e
// quais dessas linhas falam de termo/consulta. Rodar com cwd = raiz do repositorio.
"use strict";
const fs = require("node:fs"), path = require("node:path");

const BARRA_LETRA = /\\[A-Za-z]/;

function varrer(dir = "research/tarefas") {
  const out = [];
  for (const t of fs.readdirSync(dir).sort()) {
    const f = path.join(dir, t, "manifesto-montagem.md");
    if (!fs.existsSync(f)) continue;
    const s = fs.readFileSync(f, "utf8");
    if (!s.includes("portao-precedencia")) continue;
    const bl = s.split(/\r?\n/).map((l, i) => [i + 1, l]).filter(([, l]) => BARRA_LETRA.test(l));
    const termo = bl.filter(([, l]) => /--termo|consulta|termos?\b|original/i.test(l));
    out.push({ tarefa: t, linhas_com_barra_letra: bl.length, termo });
  }
  return out;
}

module.exports = { BARRA_LETRA, varrer };

if (require.main === module) {
  const out = varrer();
  console.log(`manifestos que citam portao-precedencia: ${out.length}`);
  console.log(out.map((o) => `${o.tarefa}\tlinhas_com_barra_letra=${o.linhas_com_barra_letra}\tdessas_com_termo_ou_consulta=${o.termo.length}${o.termo.length ? `\t${o.termo.map(([n, l]) => `${n}: ${l.trim().slice(0, 200)}`).join(" || ")}` : ""}`).join("\n"));
}
