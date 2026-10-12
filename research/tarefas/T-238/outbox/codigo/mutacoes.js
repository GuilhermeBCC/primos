// research-meta
// id: research.tarefas.t238.mutacoes
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
"use strict";
// Tenta REFUTAR a suite: aplica mutacoes ao candidato e exige que o teste reprove. Mutacao que a
// suite nao pega e furo da suite. Roda numa arvore temporaria; nao toca o repositorio vivo.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const MUTACOES = [
  ["M1 insere 1 byte depois do ponto certo (cabecalho)", "pos = p.pos;", "pos = p.pos + 1;"],
  ["M2 nao grava a entrada no log", "const { numero } = appendHistory(alvoAbs, { motivo, papel, origem, tipo: \"extensao\", data });", "const numero = 0;"],
  ["M3 tipo_mudanca errado no log", "tipo: \"extensao\"", "tipo: \"correcao\""],
  ["M4 aceita fase migrada", "if (fase === \"migrada\") throw", "if (false) throw"],
  ["M5 nao restaura o alvo se o log falhar", "fs.writeFileSync(alvoAbs, Buffer.from(original, \"utf8\"));\n    throw falhar(\"LOG_FALHOU\"", "throw falhar(\"LOG_FALHOU\""],
  ["M6 duplica em vez de recusar bloco repetido", "if (original.includes(bloco)) throw", "if (false) throw"],
  ["M7 simular escreve mesmo assim", "if (opts.simular) return resultado;", ""],
  ["M8 escreve em fontes-legadas/", "alvoRel.toLowerCase().startsWith(\"fontes-legadas/\") ||", ""],
  ["M9 reescreve o corpo (apara espaco final do alvo)", "let novo = original.slice(0, pos) + bloco + original.slice(pos);", "let novo = (original.slice(0, pos) + bloco + original.slice(pos)).replace(/\n+$/, \"\n\");"],
  ["M10 sem allowlist (norma recebe overlay)", "if (!regra) throw", "if (false) throw"],
  ["M11 sem-linha prossegue em linhagem", "(fase === \"sem-linha\" && regra.exigeLinha)", "false"],
  ["M12 guarda de fontes-legadas distingue caixa", "alvoRel.toLowerCase().startsWith", "alvoRel.startsWith"],
  ["M13 decodificacao tolerante (U+FFFD)", "fatal: true", "fatal: false"],
  ["M14 allowlist aceita qualquer .md de research/", "rx: /^research\\/linhagens\\/(?:[^/]+\\/)+[^/]+\\.md$/", "rx: /^research\\/.+\\.md$/"],
  ["M15 aceita fase fora de preparada/validada", "if (fase !== \"sem-linha\" && !FASES_OK.has(fase)) throw", "if (false) throw"],
];

function main() {
  const viva = path.resolve(__dirname, "..", "..", "..", "..", "..");
  const fonte = fs.readFileSync(path.join(__dirname, "sobrepor-nota.js"), "utf8");
  let ok = true;
  for (const [nome, de, para] of MUTACOES) {
    if (!fonte.includes(de)) { console.log(`${nome}: TRECHO NAO ENCONTRADO (mutacao invalida)`); ok = false; continue; }
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "t238-mut-"));
    const put = (de2, para2) => { fs.mkdirSync(path.dirname(path.join(tmp, para2)), { recursive: true }); fs.copyFileSync(de2, path.join(tmp, para2)); };
    for (const f of ["metadata.js", "historico.js"]) put(path.join(viva, "research/ferramentas", f), `research/ferramentas/${f}`);
    fs.mkdirSync(path.join(tmp, "research/ferramentas"), { recursive: true });
    fs.writeFileSync(path.join(tmp, "research/ferramentas/sobrepor-nota.js"), fonte.replace(de, para), "utf8");
    put(path.join(__dirname, "sobrepor-nota.test.js"), "research/testes/sobrepor-nota.test.js");
    put(path.join(viva, "research/migracao/propriedade.md"), "research/migracao/propriedade.md");
    for (const rel of ["research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md", "research/linhagens/psq/PSQ-teoria-rh-resumo.md", "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md", "research/evidencias/brain/C-020/evidencia.md"]) put(path.join(viva, rel), rel);
    const r = spawnSync(process.execPath, ["--test", "research/testes/sobrepor-nota.test.js"], { cwd: tmp, encoding: "utf8" });
    const falhas = (r.stdout.match(/^ℹ fail (\d+)/m) || [])[1];
    const pegou = r.status !== 0;
    if (!pegou) ok = false;
    console.log(`${nome}: ${pegou ? "PEGA" : "NAO PEGA"} (testes reprovados: ${falhas})`);
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  return ok ? 0 : 1;
}
if (require.main === module) process.exitCode = main();
module.exports = { main };
