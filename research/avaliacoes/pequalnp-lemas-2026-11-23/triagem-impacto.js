// research-meta
// id: research.avaliacoes.pequalnp-lemas-2026-11-23.triagem-impacto
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-23
// atualizado_em: 2026-11-24
// Triagem por palavra-chave: marca cada lema de checados.json com as frentes do projeto que o
// titulo ou o enunciado em ingles mencionam. E TRIAGEM, nao julgamento: um termo presente nao
// prova impacto, e um termo ausente nao prova falta de impacto. O julgamento esta em impacto.md.
// Controle positivo: o termo "clean circuits" esta no titulo de L-meta-1407 e tem de dar 1.
// Uso: node triagem-impacto.js > triagem-impacto.saida.txt
//      node triagem-impacto.js delta.json novos_checados "<controle>" > ...   (v3: outro arquivo e campo)
'use strict';
const path = require('path');
const ARQ = process.argv[2] || 'checados.json', CAMPO = process.argv[3] || 'lemas';
const d = require(path.join(__dirname, ARQ));
const arr = d[CAMPO];

// frente do projeto -> padroes (minusculas, com fronteira de palavra no inicio)
const FRENTES = [
  // v2 (2026-11-24): "cover", "covers", "covering", "matching" e "tau" entraram depois que o revisor mediu que
  // L-pcx-107 e L-pcx-109 (os centrais da nota) caiam em D-nenhuma por so dizerem "cover", sem "vertex"
  ['A1-clique', ['clique', 'independent set', 'independence number', 'vertex cover', 'stable set', 'k-clique', 'cover', 'covers', 'covering', 'matching', 'tau']],
  ['A2-monotono', ['monotone']],
  ['A3-prova-ramificacao', ['resolution', 'refutation', 'tree-like', 'proof size', 'cutting planes', 'branching', 'decision tree', 'decision-tree', 'leaf', 'leaves', 'probe']],
  ['A4-posto-comunicacao', ['rank', 'communication', 'fooling set', 'rectangle']],
  ['A5-sat-eth', ['sat', 'cnf', 'exponential time', 'eth', 'k-sat', '3-sat']],
  ['A6-polinomio-algebrico', ['permanent', 'determinant', 'arithmetic circuit', 'algebraic circuit', 'vp', 'vnp']],
  ['B-teoria-dos-numeros', ['prime', 'primes', 'primality', 'factor', 'factoring', 'finite field', 'mod p', 'modulo', 'integer', 'divis', 'zeta', 'riemann', 'quadratic residue', 'legendre', 'character', 'elliptic', 'discrete log', 'gcd', 'chinese remainder']],
  ['C-barreira', ['natural proof', 'relativiz', 'algebriz', 'barrier', 'oracle']],
];
const CONTROLE = process.argv[4] || 'clean circuits';
const re = (w) => new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b');
const REGEX = FRENTES.map(([f, ws]) => [f, ws.map(w => [w, re(w)])]);

const texto = (l) => (l.title + ' \n ' + (l.plain_statement || '')).toLowerCase();
const controle = arr.filter(l => texto(l).includes(CONTROLE)).map(l => l.id);
console.log(`fonte: ${ARQ}${CAMPO === 'lemas' ? '' : ' campo ' + CAMPO} version ${d.version} generated_at ${d.generated_at}`);
console.log(`lemas lidos: ${arr.length}; sem plain_statement: ${arr.filter(l => !l.plain_statement).length}`);
console.log(`controle positivo "${CONTROLE}": ${controle.length} (${controle.join(',')})`);
// controle de recall (v2): os lemas centrais da nota tem de cair fora de D-nenhuma
const CENTRAIS = ['L-pcx-107', 'L-pcx-109', 'L-meta-103', 'L-lib-031', 'L-lib-032', 'L-lib-112', 'L-pcx-009', 'L-meta-164', 'L-meta-727'];

const cont = {}; const porPrograma = {};
const linhas = [];
for (const l of arr) {
  const t = texto(l);
  const hits = [];
  for (const [f, ps] of REGEX) { const ws = ps.filter(([, r]) => r.test(t)).map(([w]) => w); if (ws.length) hits.push(`${f}[${ws.join('|')}]`); }
  const fr = hits.length ? hits.map(h => h.split('[')[0]) : ['D-nenhuma'];
  for (const f of fr) { cont[f] = (cont[f] || 0) + 1; porPrograma[l.program + ' ' + f] = (porPrograma[l.program + ' ' + f] || 0) + 1; }
  linhas.push(`${l.id}\t${l.program}\t${l.kind}\t${hits.join(' ') || 'D-nenhuma'}\t${l.title.replace(/\s+/g, ' ')}`);
}
const presentes = CENTRAIS.filter(id => arr.some(l => l.id === id));
const emD = presentes.filter(id => linhas.some(x => x.startsWith(id + '\t') && x.split('\t')[3] === 'D-nenhuma'));
console.log(presentes.length === 0 ? 'controle de recall: nao se aplica (nenhum central neste arquivo)' : `controle de recall: ${presentes.length - emD.length} de ${presentes.length} centrais fora de D-nenhuma${emD.length ? ' | FALHA: ' + emD.join(',') : ''}`);
console.log('\n## contagem por frente (um lema pode cair em varias)');
for (const k of Object.keys(cont).sort()) console.log(`${k}\t${cont[k]}`);
console.log('\n## contagem por programa x frente');
for (const k of Object.keys(porPrograma).sort()) console.log(`${k}\t${porPrograma[k]}`);
console.log('\n## por lema: id, programa, tipo, frentes[termos], titulo');
for (const x of linhas) console.log(x);
