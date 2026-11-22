// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.varredura-fonte
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Varre o TEXTO do fonte Lean anunciado. So le: nao compila, nao executa e nao substitui #print axioms.
// Uso: node varredura-fonte.js <pasta src do pacote baixado>
'use strict';
const fs = require('fs'), path = require('path');
const raiz = process.argv[2];
if (!raiz) { console.error('uso: node varredura-fonte.js <src>'); process.exit(2); }
// cada padrao vem com uma isca que ele tem de pegar
const P = {
  sorry: [/(?<![\w.'])sorry(?![\w'])/, '  sorry'],
  admit: [/(?<![\w.'])admit(?![\w'])/, '  admit'],
  axiom: [/(?<![\w.'])axiom(?![\w'])/, 'axiom X : False'],
  sorryAx: [/sorryAx|mkSorry/, 'sorryAx _'],
  native_decide: [/native_decide/, '  native_decide'],
  ofReduceBool: [/ofReduceBool/, 'Lean.ofReduceBool'],
  implemented_by: [/implemented_by/, '@[implemented_by f]'],
  extern: [/@\[[^\]]*\bextern\b/, '@[extern "f"]'],
  opaque_decl: [/^\s*(?:(?:private|protected|noncomputable) )*opaque\s/, 'opaque x : Nat'],
  unsafe_decl: [/^\s*(?:(?:private|protected|noncomputable) )*unsafe\s/, 'unsafe def x := x'],
  skipKernel: [/skipKernelTC|debug\.skip|debug\.byAsSorry/, 'set_option debug.skipKernelTC true'],
  api_de_axioma: [/axiomDecl|AxiomVal/, '.axiomDecl d'],
  sombra_enunciado: [/\b(def|abbrev|structure|class|inductive|opaque|theorem|lemma)\s+(\S+\.)?(RiemannHypothesis|riemannZeta)(?![\w.'₀-₉])/, 'def RiemannHypothesis : Prop := True'],
  apelido_enunciado: [/\b(alias|export|notation|macro|macro_rules|syntax)\b.*\b(RiemannHypothesis|riemannZeta)\b/, 'notation "RiemannHypothesis" => True'],
  mexe_ambiente: [/modifyEnv|setEnv|addDecl/, 'addDecl d'],
  CONTROLE_import: [/^import Mathlib/, 'import Mathlib'],
  CONTROLE_teorema_final: [/^theorem riemannHypothesis : RiemannHypothesis/, 'theorem riemannHypothesis : RiemannHypothesis := x'],
};
const nomes = Object.keys(P);
for (const k of nomes) if (!P[k][0].test(P[k][1])) { console.error('INSTRUMENTO CEGO: ' + k); process.exit(1); }
const achou = Object.fromEntries(nomes.map(k => [k, []]));
let arquivos = 0, linhas = 0, naoDecodificados = 0;
(function anda(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { anda(p); continue; }
    if (!e.name.endsWith('.lean')) continue;
    let t;
    try { t = fs.readFileSync(p, 'utf8'); } catch { naoDecodificados++; continue; }
    if (t.includes('\uFFFD')) naoDecodificados++;
    arquivos++;
    const L = t.split('\n');
    linhas += L.length - 1;
    for (const k of nomes) {
      const re = P[k][0];
      for (let i = 0; i < L.length; i++) if (re.test(L[i])) achou[k].push(`${path.relative(raiz, p).split(path.sep).join('/')}:${i + 1}`);
    }
  }
})(raiz);
console.log(`motor=node ${process.version} raiz=src arquivos_lean=${arquivos} linhas=${linhas} nao_decodificados=${naoDecodificados} iscas_ok=${nomes.length}/${nomes.length}`);
for (const k of nomes) {
  console.log(`${k}=${achou[k].length}`);
  if (!k.startsWith('CONTROLE')) for (const h of achou[k].slice(0, 12)) console.log('  ' + h);
}
if (!achou.CONTROLE_import.length || !achou.CONTROLE_teorema_final.length) { console.error('CONTROLE NO CORPUS FALHOU'); process.exit(1); }
