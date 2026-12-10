#!/usr/bin/env node
// research-meta
// id: research.tarefas.t-277.variante-b
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-10
// atualizado_em: 2026-12-10
"use strict";
// T-277 - a opcao B (reivindicada -> reivindicada pelo dono da claim vencida) como transformacao de
// TEXTO sobre tarefas.js. Cada troca exige exatamente 1 ocorrencia. Serve a dois usos: construir a
// variante B para o harness e aplicar a MESMA transformacao ao arquivo vivo (aplicar_b_t277.js).
function trocar(src, de, para) {
  const n = src.split(de).length - 1;
  if (n !== 1) throw new Error(`patch: esperava 1 ocorrencia, achei ${n}: ${de.slice(0, 70)}`);
  return src.replace(de, () => para);
}
const BLOCO_B =
  '    // T-277 (OP-935): `reivindicada -> reivindicada` e a readquirida da claim VENCIDA pelo seu proprio dono.\n' +
  '    // Nao e renovacao: lease viva recusa (LEASE_BUSY) ate do dono, e a janela segue CLAIM_TTL_MS.\n' +
  '    // O dono e o ator do ultimo evento `reivindicada` e tambem o owner gravado na lease; quem nao e\n' +
  '    // o dono nao readquire (a aresta nao abre a tarefa a terceiros), e julgador continua barrado\n' +
  '    // por exigirSeparacao, que roda adiante com este mesmo ator.\n' +
  '    if (status === "reivindicada" && previous === "reivindicada") {\n' +
  '      const ator = String(options.ator || "").trim();\n' +
  '      if (!ator) throw taskError("ATOR_OBRIGATORIO", "Readquirir a claim vencida exige --ator: so o dono dela pode readquiri-la.");\n' +
  '      const ativa = leaseAtiva(directory);\n' +
  '      if (ativa) throw taskError("LEASE_BUSY", `Lease viva de ${ativa.owner || "ator desconhecido"} ate ${ativa.expira_em}: a claim so se readquire depois de vencida.`);\n' +
  '      const dono = atorDe(current.events, "reivindicada");\n' +
  '      const gravada = readLease(path.join(directory, "lease"));\n' +
  '      if (!gravada) throw taskError("CLAIM_SEM_DONO", "Nao ha lease de claim para readquirir: a claim foi liberada ou nunca existiu.");\n' +
  '      if (!dono || dono !== ator || (gravada.owner && gravada.owner !== ator)) {\n' +
  '        throw taskError("SEPARACAO_VIOLADA", `A claim vencida e de ${dono || "ator desconhecido"}; ${ator} nao pode readquiri-la.`);\n' +
  '      }\n' +
  '    }\n';
function aplicarB(s) {
  s = trocar(s, 'NEXT.montando_contexto.add("montando_contexto");',
    'NEXT.montando_contexto.add("montando_contexto");\n' +
    '// T-277 (OP-935): o dono da claim de 5 min vencida a readquire (aresta guardada em transitionTask).\n' +
    'NEXT.reivindicada.add("reivindicada");');
  s = trocar(s, '    if (status === "reivindicada") {\n      if (options.dryRun) {', BLOCO_B + '    if (status === "reivindicada") {\n      if (options.dryRun) {');
  return s;
}
module.exports = { aplicarB, trocar };
if (require.main === module) process.stdout.write("aplicarB trocar ");
