// research-meta
// id: research.tarefas.t-309.codigo.medir-criterio-de-morte
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28
//
// Criterio de morte de T-309: "morre se tarefas.js create ja aceitar --oportunidade e mover a OP".
// Mede isso na BASE: roda o CLI `tarefas.js create --oportunidade OP-951 --ator x` da copia SEM o
// diff (o `tarefas.js` de HEAD, posto na copia por cima do novo e depois restaurado) contra uma
// raiz temporaria com uma OP `aberta`, e le (a) a saida, (b) o estado da OP depois, (c) o payload
// do evento `tarefa.criada`. Uso: node medir-criterio-de-morte.js <copia> <tarefas.js-de-HEAD>
"use strict";
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

function medirCriterioDeMorte(copiaArg, baseArg) {
  const copia = path.resolve(copiaArg);
  const base = path.resolve(baseArg);
  const alvo = path.join(copia, "research", "ferramentas", "tarefas.js");
  const novo = fs.readFileSync(alvo);
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t309-morte-"));
  let medida;
  try {
    const ops = path.join(raiz, "oportunidades");
    fs.mkdirSync(ops, { recursive: true });
    const op = path.join(ops, "OP-951-causa.md");
    fs.writeFileSync(op, "---\nid: OP-951\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: aberta\norigem: fixture\ncriado_em: 2026-11-01\natualizado_em: 2026-11-01\n---\n\n# OP-951 causa\n");
    fs.writeFileSync(alvo, fs.readFileSync(base));
    const tasks = path.join(raiz, "tarefas");
    const r = spawnSync(process.execPath, [alvo, "create", "--root", tasks, "--title", "t", "--role", "agente-cientifico", "--objective", "o", "--instructions", "i", "--morte", "criterio de teste: a asercao nao se sustenta", "--oportunidade", "OP-951", "--ator", "x"], { encoding: "utf8" });
    const eventos = path.join(tasks, "T-001", "eventos");
    const evento = fs.existsSync(eventos) ? fs.readFileSync(path.join(eventos, fs.readdirSync(eventos)[0]), "utf8") : "";
    medida = {
      exit: r.status,
      estado_da_OP_depois: (fs.readFileSync(op, "utf8").match(/^estado: (.+)$/m) || [])[1],
      evento_tem_campo_oportunidade: /^oportunidade: /m.test(evento),
      tarefa_criada: fs.existsSync(path.join(tasks, "T-001")),
    };
  } finally {
    fs.writeFileSync(alvo, novo);
    fs.rmSync(raiz, { recursive: true, force: true });
  }
  return { ...medida, restaurado: fs.readFileSync(alvo).equals(novo) };
}

if (require.main === module) console.log(JSON.stringify(medirCriterioDeMorte(process.argv[2], process.argv[3])));

module.exports = { medirCriterioDeMorte };
