// research-meta
// id: T-178.outbox.medir-rito
// tipo_documento: codigo.script
// autoria: Guilherme Farias Lima
// gerado_por: agente-1 (agente-cientifico, T-178)
// uso: node research/tarefas/T-178/outbox/codigo/medir-rito.js
// Le os dois arquivos do rito CONGELADOS no bundle de T-178, roda as consultas pre-registradas em
// outbox/tabelas/preregistro.txt (normalizacao NFD sem diacriticos, minusculas, CRLF removido) e confere
// os controles positivos. Imprime digests, hits por consulta e controles. Sai com 1 se algum controle falhar.
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const BUNDLE = path.resolve(__dirname, '..', '..', 'bundle', 'arquivos', 'research');
const ARQUIVOS = {
  'revisor-critico.md': path.join(BUNDLE, 'governanca', 'papeis', 'revisor-critico.md'),
  'revisao-critica.md': path.join(BUNDLE, 'governanca', 'protocolos', 'revisao-critica.md'),
};
const CONSULTAS = ['enunciado', 'oficial', 'externo', 'canonic', 'problema', 'alvo', 'escopo', 'afirma',
  'literatura', 'conhecid', 'precedent', 'verbatim', 'pergunta', 'hipotes', 'caso', 'teorema', 'conjectura',
  'riemann', 'milenio', 'navier', 'compar', 'tautolog'];
const CONTROLES = [
  { termo: 'tautolog', arquivo: 'revisor-critico.md', linhas: [78] },
  { termo: 'enunciado', arquivo: 'revisao-critica.md', linhas: [19, 22] },
];

function normalizar(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

function linhas(arquivo) {
  const buf = fs.readFileSync(ARQUIVOS[arquivo]);
  const texto = buf.toString('utf8');
  const brutas = texto.split('\n');
  if (brutas[brutas.length - 1] === '') brutas.pop();
  return {
    sha256: crypto.createHash('sha256').update(buf).digest('hex'),
    bytes: buf.length,
    crlf: brutas.filter((l) => l.endsWith('\r')).length,
    linhas: brutas.map((l) => l.replace(/\r$/, '')),
  };
}

function medir() {
  const dados = {};
  for (const a of Object.keys(ARQUIVOS)) dados[a] = linhas(a);
  const hits = {};
  for (const q of CONSULTAS) {
    hits[q] = [];
    for (const a of Object.keys(dados)) {
      dados[a].linhas.forEach((l, i) => {
        if (normalizar(l).includes(q)) hits[q].push({ arquivo: a, linha: i + 1, texto: l.trim() });
      });
    }
  }
  const controles = CONTROLES.map((c) => {
    const achadas = hits[c.termo].filter((h) => h.arquivo === c.arquivo).map((h) => h.linha);
    return { ...c, achadas, passou: c.linhas.every((n) => achadas.includes(n)) };
  });
  return { dados, hits, controles };
}

module.exports = { medir, normalizar, CONSULTAS, CONTROLES, ARQUIVOS };

if (require.main === module) {
  const { dados, hits, controles } = medir();
  for (const a of Object.keys(dados)) {
    const d = dados[a];
    console.log(`ARQUIVO ${a} sha256=${d.sha256} bytes=${d.bytes} linhas=${d.linhas.length} linhas_crlf=${d.crlf}`);
  }
  console.log(`CONSULTAS (JSON.stringify): ${JSON.stringify(CONSULTAS)}`);
  for (const q of CONSULTAS) {
    console.log(`\n== ${JSON.stringify(q)} : ${hits[q].length} hits`);
    for (const h of hits[q]) console.log(`  ${h.arquivo}:${h.linha}: ${h.texto.slice(0, 160)}`);
  }
  console.log('\nCONTROLES');
  for (const c of controles) {
    console.log(`  ${c.termo}::${c.arquivo} esperado=${JSON.stringify(c.linhas)} achado=${JSON.stringify(c.achadas)} passou=${c.passou}`);
  }
  process.exitCode = controles.every((c) => c.passou) ? 0 : 1;
}
