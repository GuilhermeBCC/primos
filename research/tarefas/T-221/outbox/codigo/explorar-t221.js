#!/usr/bin/env node
// research-meta
// id: research.tarefas.t-221.explorar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// T-221 (agente-1). EXPLORATORIO, escrito DEPOIS de ver que a medicao pre-registrada tem zero
// itens (as 2 OPs com marca `retrospectiva:` estao `encerrada`). Contrafactual: reescreve a
// `origem` de TODA oportunidade para `retrospectiva:contrafactual (<criado_em>)`, de modo que
// toda OP nao terminal vire item, e roda as duas versoes de `medirNaoAplicado` sobre isso. Mede
// o que o candidato mudaria se a secao lesse o acervo inteiro. Nao sustenta o estado da entrega.
//
// Uso: node explorar-t221.js --base= --cand= --viva= [--saida=]

const fs = require("node:fs");
const path = require("node:path");
const { ler, carimbosProprios } = require("./medir-t221.js");

function explorar({ base, cand, viva }) {
  const agora = Date.now();
  const { oportunidades, rootTarefas, tarefas } = ler(viva, base);
  const ops = oportunidades.map((o) => ({ ...o, origem: `retrospectiva:contrafactual (${o.criado_em || ""})` }));
  const velho = require(path.join(base, "research", "ferramentas", "retrospectiva.js")).medirNaoAplicado;
  const novo = require(path.join(cand, "research", "ferramentas", "retrospectiva.js")).medirNaoAplicado;
  const A = velho(ops.map(({ arquivo, ...r }) => r), rootTarefas, tarefas, agora);
  const B = novo(ops, rootTarefas, tarefas, agora);
  const arq = new Map(ops.map((o) => [o.id, o.arquivo]));
  const nomeada = (s) => (String(s).match(/T-\d{3,}/) || [null])[0];
  const itens = B.itens.map((b, k) => {
    const a = A.itens[k];
    const car = carimbosProprios(arq.get(b.id));
    const ultimo = car.length ? car[car.length - 1] : null;
    const nomeiaTarefa = b.estado === "em_tarefa" || b.estado === "sem_desfecho";
    return {
      id: b.id, estado: b.estado, vinculo: b.vinculo, carimbos_decisao: car,
      antes: nomeada(a.situacao), depois: nomeada(b.situacao), mudou: a.situacao !== b.situacao,
      situacao_antes: a.situacao, situacao_depois: b.situacao,
      p4: ultimo && nomeiaTarefa ? nomeada(b.situacao) === ultimo : null,
    };
  });
  const relevantes = itens.filter((i) => i.estado === "em_tarefa" || i.estado === "sem_desfecho");
  return {
    instante: new Date(agora).toISOString(),
    exploratorio: true,
    mesmos_ids: JSON.stringify(A.itens.map((i) => i.id)) === JSON.stringify(B.itens.map((i) => i.id)),
    itens: B.itens.length,
    por_estado: itens.reduce((m, i) => ((m[i.estado] = (m[i.estado] || 0) + 1), m), {}),
    nomeiam_tarefa: relevantes.length,
    por_vinculo_nos_que_nomeiam: relevantes.reduce((m, i) => ((m[String(i.vinculo)] = (m[String(i.vinculo)] || 0) + 1), m), {}),
    mudaram: itens.filter((i) => i.mudou).length,
    mudaram_ids: itens.filter((i) => i.mudou).map((i) => `${i.id}: ${i.antes} -> ${i.depois}`),
    mudaram_fora_dos_que_nomeiam: itens.filter((i) => i.mudou && !(i.estado === "em_tarefa" || i.estado === "sem_desfecho")).map((i) => i.id),
    com_mais_de_um_carimbo: relevantes.filter((i) => i.carimbos_decisao.length > 1).map((i) => ({ id: i.id, carimbos: i.carimbos_decisao })),
    p4_avaliados: itens.filter((i) => i.p4 !== null).length,
    p4_falhas: itens.filter((i) => i.p4 === false).map((i) => i.id),
    detalhe: itens.filter((i) => i.mudou),
  };
}

function main(argv = process.argv.slice(2)) {
  const arg = (k) => (argv.find((a) => a.startsWith(`--${k}=`)) || "").slice(k.length + 3) || null;
  const base = arg("base"), cand = arg("cand"), viva = arg("viva");
  if (!base || !cand || !viva) { process.stderr.write("uso: --base= --cand= --viva= [--saida=]\n"); return 2; }
  const r = explorar({ base: path.resolve(base), cand: path.resolve(cand), viva: path.resolve(viva) });
  if (arg("saida")) fs.writeFileSync(arg("saida"), `${JSON.stringify(r, null, 2)}\n`, "utf8");
  const { detalhe, ...resumo } = r;
  process.stdout.write(`${JSON.stringify(resumo, null, 2)}\n`);
  return 0;
}

if (require.main === module) process.exitCode = main();
module.exports = { explorar, main };
