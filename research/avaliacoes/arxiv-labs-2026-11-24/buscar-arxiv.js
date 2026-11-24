// research-meta
// id: research.avaliacoes.arxiv-labs-2026-11-24.buscar-arxiv
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
// Consulta a API publica do arXiv (export.arxiv.org/api/query), uma consulta por tema de lab aberto, ordenada por data
// de submissao, e guarda em arxiv.json os artigos submetidos a partir de DESDE. So palavras de matematica vao na URL.
// Controle positivo: a primeira consulta (abs:"Paley graph", sem filtro de data) tem de ter total > 0, ou nada e
// gravado. Defeito de 2026-11-24: a regex de leitura estava num template literal, onde a barra antes de s some,
// e tudo saia com total 0. O controle e o que pegou isso.
// Uso: node buscar-arxiv.js   (respeita 3 s entre consultas, como a API pede)
'use strict';
const fs = require('fs'), path = require('path');
const DESDE = '2026-05-01';
const CONSULTAS = [
  ['CONTROLE', 'abs:"Paley graph"'],
  ['clique-maximo-espacos', 'abs:"maximum clique" AND (abs:algorithm OR abs:exact)'],
  ['clique-maximo-espacos', 'abs:"maximum independent set" AND abs:"exact algorithm"'],
  ['clique-maximo-espacos', 'abs:clique AND abs:"query complexity"'],
  ['clique-maximo-espacos', 'abs:"branch and bound" AND abs:clique'],
  ['crivagem-kummer-altas-dimensoes', 'abs:"multinomial coefficients" AND (abs:"p-adic" OR abs:squarefree OR abs:"square-free" OR abs:divisibility)'],
  ['p007-lei-parabolica-r3', 'abs:"binomial coefficient" AND (abs:"prime factorization" OR abs:Kummer OR abs:squarefree OR abs:"square-free")'],
  ['crivo-tensorial-bridge', 'abs:"primes in arithmetic progressions" AND abs:variance'],
  ['crivo-tensorial-bridge', 'abs:primorial AND abs:primes'],
  ['curvas-elipticas-schoof', 'abs:"elliptic curve" AND abs:"number of points" AND abs:divisib*'],
  ['curvas-elipticas-schoof', 'abs:Koblitz AND abs:conjecture'],
  ['generalizacao-espectral-algebrica', 'abs:"coprime graph" OR abs:"coprimality graph"'],
  ['mertens-oscilacao-segunda-ordem', 'abs:Mertens AND (abs:product OR abs:theorem) AND abs:oscillat*'],
  ['sato-tate-vertical-cliques', 'abs:"Paley graph"'],
  ['sato-tate-vertical-cliques', 'abs:"Sato-Tate" AND abs:"Legendre"'],
  ['unificacao-fine-structure-alpha', 'abs:squarefree AND abs:"error term" AND abs:zeros'],
  ['informacao-crivo-gaps', 'abs:"prime gaps" AND (abs:entropy OR abs:"residue classes" OR abs:"local statistics")'],
  ['crivagem-kummer-altas-dimensoes', 'abs:"multinomial coefficient" AND cat:math.NT'],
  ['curvas-elipticas-schoof', 'abs:"elliptic curves" AND abs:"Lang-Trotter"'],
  ['curvas-elipticas-schoof', 'abs:"Schoof" AND abs:"point counting"'],
  ['mertens-oscilacao-segunda-ordem', 'abs:Mertens AND cat:math.NT'],
  ['sato-tate-vertical-cliques', 'abs:"Sato-Tate" AND cat:math.NT'],
  ['unificacao-fine-structure-alpha', 'abs:squarefree AND abs:"Riemann" AND cat:math.NT'],
  ['informacao-crivo-gaps', 'abs:"prime gaps" AND cat:math.NT'],
  ['programa-milenio-rota-ao-enunciado-oficial', 'abs:"Riemann hypothesis" AND abs:proof AND cat:math.NT'],
];
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const tira = (s, tag) => { const m = s.match(new RegExp('<' + tag + '[^>]*>([^<]*)</' + tag + '>')); return m ? m[1].replace(/\s+/g, ' ').trim() : null; };
(async () => {
  const saida = { fonte: 'http://export.arxiv.org/api/query', desde: DESDE, rodado_em: new Date().toISOString(), consultas: [] };
  for (const [lab, q] of CONSULTAS) {
    const url = 'http://export.arxiv.org/api/query?search_query=' + encodeURIComponent(q).replace(/%3A/g, ':') + '&sortBy=submittedDate&sortOrder=descending&max_results=100';
    let xml = null;
    for (let t = 0; t < 3 && !xml; t++) { try { const r = await fetch(url); if (r.ok) xml = await r.text(); } catch (e) {} if (!xml) await sleep(5000); }
    const total = xml ? Number(tira(xml, 'opensearch:totalResults')) : null;
    const artigos = (xml ? xml.split('<entry>').slice(1) : []).map(e => ({
      id: tira(e, 'id'), publicado: tira(e, 'published'), titulo: tira(e, 'title'),
      autores: [...e.matchAll(/<name>([^<]*)<\/name>/g)].map(m => m[1]),
      categoria: (e.match(/<arxiv:primary_category[^>]*term="([^"]+)"/) || [])[1] || null,
      resumo: tira(e, 'summary'),
    })).filter(a => a.publicado >= DESDE);
    saida.consultas.push({ lab, consulta: q, ok: !!xml, total_no_arxiv: total, recentes: artigos.length, artigos });
    console.log(`${xml ? 'ok ' : 'ERRO'} | ${lab} | total ${total} | desde ${DESDE}: ${artigos.length} | ${q}`);
    await sleep(3200);
  }
  const c = saida.consultas[0];
  if (!c.ok || !(c.total_no_arxiv > 0)) { console.error('CONTROLE FALHOU: a API nao achou abs:"Paley graph"; nada gravado'); process.exit(2); }
  fs.writeFileSync(path.join(__dirname, 'arxiv.json'), JSON.stringify(saida, null, 1) + '\n');
})();
