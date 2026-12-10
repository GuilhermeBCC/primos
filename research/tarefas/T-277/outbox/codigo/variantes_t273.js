#!/usr/bin/env node
// research-meta
// id: research.tarefas.t-273.variantes
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-27
// atualizado_em: 2026-10-27
"use strict";
// T-273 — as variantes BASE, R1a, R1b, R2 e A como transformacoes de TEXTO sobre tarefas.js.
// Cada transformacao exige exatamente 1 ocorrencia do trecho trocado (senao lanca).
function trocar(src, de, para) {
  const n = src.split(de).length - 1;
  if (n !== 1) throw new Error(`patch: esperava 1 ocorrencia, achei ${n}: ${de.slice(0, 70)}`);
  return src.replace(de, () => para);
}
const PATCHES = {
  BASE: (s) => s,
  R1a: (s) => trocar(s, "const CLAIM_TTL_MS = 5 * 60 * 1000;", "const CLAIM_TTL_MS = 30 * 60 * 1000;"),
  R1b: (s) => trocar(s, "const CLAIM_TTL_MS = 5 * 60 * 1000;", "const CLAIM_TTL_MS = 4 * 60 * 60 * 1000;"),
  R2: (s) => {
    s = trocar(s, 'NEXT.criada.add("cancelada");', 'NEXT.criada.add("cancelada");\nNEXT.reivindicada.add("reivindicada");');
    // renovacao: mesmo ator, mesmo token, lease viva; nao readquire nada
    s = trocar(s, '    if (status === "reivindicada") {\n      if (options.dryRun) {',
      '    if (status === "reivindicada" && previous === "reivindicada") {\n' +
      '      const viva = requireClaimLease(directory, options.claimToken);\n' +
      '      if (!options.ator || options.ator !== viva.owner) throw taskError("SEPARACAO_VIOLADA", "renovar a claim exige o ator dono da lease.");\n' +
      '      exigirSeparacao(current.events, "reivindicada", options.ator, "contexto_pronto");\n' +
      '      if (options.dryRun) return { ok: true, modo: "SEM ESCREVER", id, estado_anterior: previous, estado_destino: status };\n' +
      '      const renovada = await renewLease(path.join(directory, "lease"), options.claimToken, CLAIM_TTL_MS);\n' +
      '      return { renovada, state: readTask(root, id).state };\n' +
      '    }\n' +
      '    if (status === "reivindicada") {\n      if (options.dryRun) {');
    return s;
  },
  A: (s) => {
    s = trocar(s, 'NEXT.criada.add("cancelada");', 'NEXT.criada.add("cancelada");\nNEXT.contexto_pronto.add("executando");');
    s = trocar(s, '  if (status === "executando") {\n    if (julgadoresDaEntrega.includes(ator)) {',
      '  if (status === "executando") {\n' +
      '    if (previous === "contexto_pronto") {\n' +
      '      const montou = atorDe(eventos, "contexto_pronto");\n' +
      '      if (!montou || montou !== ator) throw taskError("SEPARACAO_VIOLADA", `${montou || "ninguem"} assinou contexto_pronto; ${ator} nao pode entrar em executando por esta aresta.`);\n' +
      '    }\n' +
      '    if (julgadoresDaEntrega.includes(ator)) {');
    s = trocar(s, '    if (status === "reivindicada") {\n      if (options.dryRun) {',
      '    const arestaDireta = previous === "contexto_pronto" && status === "executando";\n' +
      '    if (status === "reivindicada" || arestaDireta) {\n      if (options.dryRun) {');
    s = trocar(s, 'ttlMs: options.claimTtlMs ?? CLAIM_TTL_MS });', 'ttlMs: options.claimTtlMs ?? (arestaDireta ? EXECUCAO_CLAIM_TTL_MS : CLAIM_TTL_MS) });');
    s = trocar(s, 'let claimLease = status === "executando" || status === "resultado_entregue"\n      ? requireClaimLease(directory, options.claimToken)\n      : null;',
      'let claimLease = (status === "executando" && !arestaDireta) || status === "resultado_entregue"\n      ? requireClaimLease(directory, options.claimToken)\n      : (arestaDireta ? claimed : null);');
    s = trocar(s, "const atorEfetivo = options.ator || claimLease?.owner;", "const atorEfetivo = options.ator || (arestaDireta ? undefined : claimLease?.owner);");
    s = trocar(s, '    if (status === "executando") {\n      claimLease = await renewLease(', '    if (status === "executando" && !arestaDireta) {\n      claimLease = await renewLease(');
    s = trocar(s, '    ...atoresDe(eventos, "reivindicada"),\n    ...atoresDe(eventos, "resultado_entregue", "executando"),',
      '    ...atoresDe(eventos, "reivindicada"),\n    ...atoresDe(eventos, "executando", "contexto_pronto"),\n    ...atoresDe(eventos, "resultado_entregue", "executando"),');
    return s;
  },
};

module.exports = { PATCHES, trocar };
if (require.main === module) process.stdout.write(Object.keys(PATCHES).join(" ") + " ");
