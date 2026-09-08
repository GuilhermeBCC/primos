// gerar.js — escreve censo.csv e a tabela markdown do censo na outbox de T-173
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const REPO = "C:\\Users\\guilh\\projects\\javascript\\primos";
const OUT = path.join(REPO, "research", "tarefas", "T-173", "outbox", "censo-citacoes-registry");
fs.mkdirSync(OUT, { recursive: true });

const d = JSON.parse(fs.readFileSync(path.join(__dirname, "censo.json"), "utf8"));

function csvCell(v) {
  const s = v === undefined || v === null ? "" : String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
const COLS = ["claim", "linha_registry", "caminho_citado", "veredito", "commit_recuperacao", "caminho_recuperacao", "comando_recuperacao", "encontrado_em", "match_por_basename_apenas", "so_copia_congelada", "observacao"];
const linhas = [COLS.join(",")];
for (const r of d.resultados) {
  linhas.push([
    r.claim,
    r.linha,
    r.citado,
    r.veredito,
    r.commit_recuperacao || "",
    r.caminho_recuperacao || "",
    r.comando || "",
    r.encontrado_em ? r.encontrado_em.join(" ; ") : "",
    r.match_por_basename_apenas === undefined ? "" : String(r.match_por_basename_apenas),
    r.so_copia_congelada === undefined ? "" : String(r.so_copia_congelada),
    r.observacao || "",
  ].map(csvCell).join(","));
}
fs.writeFileSync(path.join(OUT, "censo.csv"), linhas.join("\n") + "\n");
console.log("censo.csv:", linhas.length - 1, "linhas de dado");

// tabela markdown, agrupada por veredito
function tabela(veredito, colunas, montar) {
  const rs = d.resultados.filter((r) => r.veredito === veredito);
  const out = ["| " + colunas.join(" | ") + " |", "|" + colunas.map(() => "---").join("|") + "|"];
  for (const r of rs) out.push("| " + montar(r).join(" | ") + " |");
  return { texto: out.join("\n"), n: rs.length };
}
const tPres = tabela("presente", ["claim", "linha", "caminho citado", "veredito", "encontrado em (arvore)"], (r) => [r.claim, String(r.linha), "`" + r.citado + "`", r.veredito, "`" + r.encontrado_em[0] + "`" + (r.n_matches_arvore > 1 ? " (+" + (r.n_matches_arvore - 1) + ")" : "") + (r.so_copia_congelada ? " **so copia congelada de bundle**" : "")]);
const tRec = tabela("ausente_recuperavel_do_git", ["claim", "linha", "caminho citado", "veredito", "commit", "caminho de recuperacao"], (r) => [r.claim, String(r.linha), "`" + r.citado + "`", r.veredito, "`" + r.commit_recuperacao.slice(0, 8) + "`", "`" + r.rev_recuperacao.slice(0, 8) + "~1:" + r.caminho_recuperacao + "`".replace(/^/, "")]);
const tIrr = tabela("ausente_irrecuperavel", ["claim", "linha", "caminho citado", "veredito", "caminhos no historico"], (r) => [r.claim, String(r.linha), "`" + r.citado + "`", r.veredito, String(r.n_caminhos_no_historico)]);

fs.writeFileSync(path.join(__dirname, "tabelas.md"),
  "### presentes (" + tPres.n + ")\n\n" + tPres.texto +
  "\n\n### ausente_recuperavel_do_git (" + tRec.n + ")\n\n" + tRec.texto +
  "\n\n### ausente_irrecuperavel (" + tIrr.n + ")\n\n" + tIrr.texto + "\n");
console.log("tabelas.md gravado; presentes=" + tPres.n + " recuperaveis=" + tRec.n + " irrecuperaveis=" + tIrr.n);
console.log(JSON.stringify(d.resumo, null, 1));
