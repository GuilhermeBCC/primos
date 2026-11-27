// research-meta
// id: research.tarefas.t-308.codigo.medir-escritores-aceita
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-27
// atualizado_em: 2026-11-27
//
// Criterio de morte da T-308: "morre se ja existir comando que escreve `estado: aceita`".
// Este script mede isso SEM `grep -i -F`: le cada .js de `research/ferramentas/` (recursivo) e
// conta linhas em que uma STRING escreve `estado: <X>` (aspas, apostrofo ou crase imediatamente
// antes de `estado:`), para X em aceita (alvo) e em encerrada, sem_desfecho, em_tarefa (controles
// positivos: escritores conhecidos). Um zero para `aceita` so vale se os tres controles aparecerem.
// Uso: node medir-escritores-aceita.js [raiz-do-projeto]
"use strict";
const fs = require("node:fs");
const path = require("node:path");

const ALVOS = ["aceita", "encerrada", "sem_desfecho", "em_tarefa"];
const CONTROLES = ["encerrada", "sem_desfecho", "em_tarefa"];

function arquivosJs(dir) {
  const saida = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) saida.push(...arquivosJs(p));
    else if (/\.js$/.test(e.name)) saida.push(p);
  }
  return saida;
}

// Devolve { denominador, controles_positivos, escritores_de_estado_aceita, controlesOk }.
function medir(raizProjeto) {
  const raiz = path.resolve(raizProjeto);
  const arquivos = arquivosJs(path.join(raiz, "research", "ferramentas"));
  const achados = Object.fromEntries(ALVOS.map((a) => [a, []]));
  let ilegiveis = 0;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  for (const arq of arquivos) {
    let texto;
    try {
      texto = decoder.decode(fs.readFileSync(arq));
    } catch {
      ilegiveis += 1;
      continue;
    }
    texto.split(/\r?\n/).forEach((linha, i) => {
      for (const a of ALVOS) {
        // string que escreve o par: aspas/apostrofo/crase, depois "estado:", espaco opcional, o estado
        if (new RegExp("[\"'`]estado: ?" + a + "\\b").test(linha)) achados[a].push(`${path.relative(raiz, arq).split(path.sep).join("/")}:${i + 1}`);
      }
    });
  }
  return {
    motor: `node ${process.version}, RegExp sobre texto UTF-8 (sem grep)`,
    denominador: { raiz: "research/ferramentas (recursivo)", arquivos_js: arquivos.length, ilegiveis },
    controles_positivos: Object.fromEntries(CONTROLES.map((a) => [a, achados[a].length])),
    escritores_de_estado_aceita: achados.aceita,
    controlesOk: CONTROLES.every((a) => achados[a].length > 0),
  };
}

if (require.main === module) {
  const r = medir(process.argv[2] || process.cwd());
  const { controlesOk, ...saida } = r;
  console.log(JSON.stringify(saida, null, 2));
  if (!controlesOk) {
    console.error("CONTROLE POSITIVO AUSENTE: o zero nao vale");
    process.exitCode = 2;
  }
}

module.exports = { medir, arquivosJs, ALVOS, CONTROLES };
