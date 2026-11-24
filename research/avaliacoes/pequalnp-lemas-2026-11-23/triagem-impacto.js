// research-meta
// id: research.avaliacoes.pequalnp-lemas-2026-11-23.triagem-impacto
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-23
// atualizado_em: 2026-11-23
// Triagem por palavra-chave: marca cada lema de checados.json com as frentes do projeto que o
// titulo ou o enunciado em ingles mencionam. E TRIAGEM, nao julgamento: um termo presente nao
// prova impacto, e um termo ausente nao prova falta de impacto. O julgamento esta em impacto.md.
// Controle positivo: o termo "clean circuits" esta no titulo de L-meta-1407 e tem de dar 1.
// Uso: node triagem-impacto.js > triagem-impacto.saida.txt
'use strict';
const path = require('path');
const d = require(path.join(__dirname, 'checados.json'));

// frente do projeto -> padroes (minusculas, com fronteira de palavra no inicio)
const FRENTES = [
  ['A1-clique', ['clique', 'independent set', 'independence number', 'vertex cover', 'stable set', 'k-clique']],
  ['A2-monotono', ['monotone']],
  ['A3-prova-ramificacao', ['resolution', 'refutation', 'tree-like', 'proof size', 'cutting planes', 'branching']],
  ['A4-posto-comunicacao', ['rank', 'communication', 'fooling set', 'rectangle']],
  ['A5-sat-eth', ['sat', 'cnf', 'exponential time', 'eth', 'k-sat', '3-sat']],
  ['A6-polinomio-algebrico', ['permanent', 'determinant', 'arithmetic circuit', 'algebraic circuit', 'vp', 'vnp']],
  ['B-teoria-dos-numeros', ['prime', 'primes', 'primality', 'factor', 'factoring', 'finite field', 'mod p', 'modulo', 'integer', 'divis', 'zeta', 'riemann', 'quadratic residue', 'legendre', 'character', 'elliptic', 'discrete log', 'gcd', 'chinese remainder']],
  ['C-barreira', ['natural proof', 'relativiz', 'algebriz', 'barrier', 'oracle']],
];
const CONTROLE = 'clean circuits';
const re = (w) => new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b');
const REGEX = FRENTES.map(([f, ws]) => [f, ws.map(w => [w, re(w)])]);

const texto = (l) => (l.title + ' \n ' + (l.plain_statement || '')).toLowerCase();
const controle = d.lemas.filter(l => texto(l).includes(CONTROLE)).map(l => l.id);
console.log(`fonte: checados.json version ${d.version} generated_at ${d.generated_at}`);
console.log(`lemas lidos: ${d.lemas.length}; sem plain_statement: ${d.lemas.filter(l => !l.plain_statement).length}`);
console.log(`controle positivo "${CONTROLE}": ${controle.length} (${controle.join(',')})`);

const cont = {}; const porPrograma = {};
const linhas = [];
for (const l of d.lemas) {
  const t = texto(l);
  const hits = [];
  for (const [f, ps] of REGEX) { const ws = ps.filter(([, r]) => r.test(t)).map(([w]) => w); if (ws.length) hits.push(`${f}[${ws.join('|')}]`); }
  const fr = hits.length ? hits.map(h => h.split('[')[0]) : ['D-nenhuma'];
  for (const f of fr) { cont[f] = (cont[f] || 0) + 1; porPrograma[l.program + ' ' + f] = (porPrograma[l.program + ' ' + f] || 0) + 1; }
  linhas.push(`${l.id}\t${l.program}\t${l.kind}\t${hits.join(' ') || 'D-nenhuma'}\t${l.title.replace(/\s+/g, ' ')}`);
}
console.log('\n## contagem por frente (um lema pode cair em varias)');
for (const k of Object.keys(cont).sort()) console.log(`${k}\t${cont[k]}`);
console.log('\n## contagem por programa x frente');
for (const k of Object.keys(porPrograma).sort()) console.log(`${k}\t${porPrograma[k]}`);
console.log('\n## por lema: id, programa, tipo, frentes[termos], titulo');
for (const x of linhas) console.log(x);
