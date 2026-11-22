// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.varredura-fonte
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Varre o TEXTO do fonte Lean anunciado. So le: nao compila, nao executa e nao substitui #print axioms.
// Limites: so arquivos .lean sob <src> (lakefile fica fora); um padrao por linha; as iscas provam que
// cada padrao casa, e os CONTROLE provam que o corpus foi lido. Nao provam ausencia de forma equivalente.
// Uso: node varredura-fonte.js <pasta src do pacote baixado>
'use strict';
const fs = require('fs'), path = require('path');
const raiz = process.argv[2];
if (!raiz) { console.error('uso: node varredura-fonte.js <src>'); process.exit(2); }
// cada padrao vem com as iscas que ele tem de pegar
const P = {
  sorry: [/(?<![\w.'])sorry(?![\w'])/, ['  sorry']],
  admit: [/(?<![\w.'])admit(?![\w'])|admitGoal/, ['  admit', 'g.admitGoal']],
  axiom: [/(?<![\w.'])axiom(?![\w'])/, ['axiom X : False']],
  sorryAx: [/sorryAx|mkSorry|mkLabeledSorry/, ['sorryAx _', 'mkLabeledSorry t']],
  native_decide: [/native_decide/, ['  native_decide']],
  ofReduceBool: [/ofReduceBool/, ['Lean.ofReduceBool']],
  implemented_by: [/implemented_by/, ['@[implemented_by f]']],
  extern: [/@\[[^\]]*\bextern\b|\bextern\s+"/, ['@[extern "f"]', '  extern "f"]']],
  opaque_decl: [/(?:^\s*(?:(?:private|protected|noncomputable|public|meta|local|scoped) )*|\]\s*)opaque\s+\S/, ['opaque x : Nat', '@[inline] opaque x : Nat']],
  unsafe_decl: [/(?<![\w.'])unsafe\s+(?:def|inductive|structure|abbrev|instance|opaque|theorem)\b/, ['unsafe def x := x', '@[inline] unsafe def x := x']],
  skipKernel: [/skipKernelTC|debug\.skip|debug\.byAsSorry/, ['set_option debug.skipKernelTC true']],
  api_de_axioma: [/axiomDecl|AxiomVal/, ['.axiomDecl d']],
  sombra_enunciado: [/\b(def|abbrev|structure|class|inductive|opaque|theorem|lemma)\s+(\S+\.)?(RiemannHypothesis|riemannZeta)(?![\w.'₀-₉])/, ['def RiemannHypothesis : Prop := True']],
  apelido_enunciado: [/\b(alias|export|notation|macro|macro_rules|syntax)\b.*\b(RiemannHypothesis|riemannZeta)\b/, ['notation "RiemannHypothesis" => True']],
  mexe_ambiente: [/modifyEnv|setEnv|addDecl|addAndCompile/, ['addDecl d']],
  roda_no_build: [/^\s*(?:run_cmd|run_elab|run_meta|#eval|initialize|builtin_initialize)(?![\w'])/, ['run_cmd x', '#eval x', 'initialize x']],
  define_tatica_ou_macro: [/^\s*(?:(?:local|scoped) )?(?:elab|elab_rules|macro|macro_rules)(?![\w'])/, ['elab "x" : tactic => y', 'macro "x" : tactic => y']],
  CONTROLE_import: [/^import Mathlib/, ['import Mathlib']],
  CONTROLE_teorema_final: [/^theorem riemannHypothesis : RiemannHypothesis/, ['theorem riemannHypothesis : RiemannHypothesis := x']],
};
const nomes = Object.keys(P);
let iscas = 0;
for (const k of nomes) for (const i of P[k][1]) {
  if (!P[k][0].test(i)) { console.error('INSTRUMENTO CEGO: ' + k + ' em ' + i); process.exit(1); }
  iscas++;
}
const regs = nomes.map(k => P[k][0]);
const achou = nomes.map(() => []);

(async () => {
  const lista = [];
  let links = 0;
  const pilha = [raiz];
  while (pilha.length) {
    const lote = pilha.splice(-64);
    const lidos = await Promise.all(lote.map(d => fs.promises.readdir(d, { withFileTypes: true })));
    lidos.forEach((entradas, i) => {
      for (const e of entradas) {
        const p = path.join(lote[i], e.name);
        if (e.isSymbolicLink()) links++;
        else if (e.isDirectory()) pilha.push(p);
        else if (e.name.endsWith('.lean')) lista.push(p);
      }
    });
  }
  let arquivos = 0, linhas = 0, naoDecodificados = 0;
  for (let i = 0; i < lista.length; i += 512) {
    const lote = lista.slice(i, i + 512);
    const textos = await Promise.all(lote.map(p => fs.promises.readFile(p, 'utf8').catch(() => null)));
    textos.forEach((t, j) => {
      if (t === null) { naoDecodificados++; return; }
      if (t.includes('�')) naoDecodificados++;
      arquivos++;
      const L = t.split('\n');
      linhas += L.length - 1;
      for (let n = 0; n < L.length; n++) for (let k = 0; k < regs.length; k++) {
        if (regs[k].test(L[n])) achou[k].push(`${path.relative(raiz, lote[j]).split(path.sep).join('/')}:${n + 1}`);
      }
    });
  }
  console.log(`motor=node ${process.version} raiz=src arquivos_lean=${arquivos} linhas=${linhas} nao_decodificados=${naoDecodificados} links_ignorados=${links} padroes=${nomes.length} iscas_ok=${iscas}`);
  nomes.forEach((k, i) => {
    console.log(`${k}=${achou[i].length}`);
    if (!k.startsWith('CONTROLE')) for (const h of achou[i].sort().slice(0, 12)) console.log('  ' + h);
  });
  const vazio = k => !achou[nomes.indexOf(k)].length;
  if (vazio('CONTROLE_import') || vazio('CONTROLE_teorema_final')) { console.error('CONTROLE NO CORPUS FALHOU'); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
