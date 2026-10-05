#!/usr/bin/env node
// research-meta
// id: T-216-controle-oraculo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-05
// atualizado_em: 2026-10-05
// Controle obrigatorio do oraculo, rodado ANTES de V2: os 7 hits LaTeX do criterio (1) tem de
// sair TOKEN INTEIRO; ao menos uma ocorrencia de `primos` (termo primo) e de `gaps` (termo gap)
// tem de sair PREFIXO/INTERIOR. Le as linhas cruas de fontes-legadas/.
// Correcao registrada antes de V2: a 1a versao procurava `primos`/`gaps` so em REGISTRY.md e
// nao achou linha em que o termo curto nao aparecesse tambem como token inteiro; o controle
// falhou por escolha do arquivo, nao do oraculo. Agora procura, em ordem de caminho, nos .md de
// fontes-legadas/brain/. O oraculo (oraculo.js) nao mudou.
"use strict";
const fs = require("node:fs"), path = require("node:path");
const { classificar } = require("./oraculo.js");
const ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const linha = (rel, n) => fs.readFileSync(path.join(ROOT, rel), "utf8").split(/\r?\n/)[n - 1];
const casos = [
  ["ln", "fontes-legadas/brain/REGISTRY.md", 156], ["ln", "fontes-legadas/brain/REGISTRY.md", 157],
  ...[43, 76, 195, 338].map((n) => ["zeta", "fontes-legadas/labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md", n]),
  ["omega", "fontes-legadas/brain/shared/teorias/duas_forcas_padrao_N.md", 382],
];
// Reempacotado depois da primeira entrega (CODIGO_SEM_INTERFACE de tarefas.js): corpo dentro de
// `controlar()`, exportado, main sob `require.main === module`; logica igual a pre-registrada.
function controlar() {
let ok = true;
for (const [t, a, n] of casos) { const c = classificar(t, linha(a, n)); if (c !== "TOKEN INTEIRO") ok = false; console.log(`${t}\t${a}:${n}\t${c}`); }
const listar = (rel) => fs.readdirSync(path.join(ROOT, rel), { withFileTypes: true })
  .sort((a, b) => (a.name < b.name ? -1 : 1))
  .flatMap((d) => (d.isDirectory() ? listar(path.posix.join(rel, d.name)) : /\.md$/.test(d.name) ? [path.posix.join(rel, d.name)] : []));
const md = listar("fontes-legadas/brain");
for (const [t, flex] of [["primo", "primos"], ["gap", "gaps"]]) {
  let achado = null;
  for (const rel of md) {
    const ls = fs.readFileSync(path.join(ROOT, rel), "utf8").split(/\r?\n/);
    const i = ls.findIndex((l) => l.toLowerCase().includes(flex) && classificar(t, l) === "PREFIXO/INTERIOR");
    if (i >= 0) { achado = [rel, i + 1, ls[i]]; break; }
  }
  if (!achado) ok = false;
  console.log(`${t} (em ${flex})\t${achado ? `${achado[0]}:${achado[1]}` : "-"}\t${achado ? classificar(t, achado[2]) : "NAO ENCONTRADO"}`);
}
console.log(ok ? "CONTROLE DO ORACULO: PASSOU" : "CONTROLE DO ORACULO: FALHOU");
return ok;
}

module.exports = { controlar };

if (require.main === module) process.exitCode = controlar() ? 0 : 1;
