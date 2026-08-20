#!/usr/bin/env node
// T-066 - varredura de consumidor nas 8 linhas do passivo de T-055.
//
// Parte A (ground truth, papel secao 3): reconfere o sha256 de TODA fonte
// listada em bundle/prova-contexto.md contra os bytes congelados. Se qualquer
// linha divergir, nenhum resultado desta varredura vale.
//
// Parte B: para cada uma das 8 linhas, roda as consultas PRE-REGISTRADAS
// (termo tecnico exato tirado da celula do REGISTRY, nunca tema) sobre
// bundle/arquivos/ e imprime cada acerto com caminho, numero de linha e
// contexto de +/- 3 linhas, para que a decisao de consumidor seja tomada
// sobre texto exibido e nao sobre memoria.
//
// uso: node outbox/codigo/varredura.js   (a partir de research/tarefas/T-066/)

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const RAIZ = process.cwd();
const ARQ = path.join(RAIZ, 'bundle', 'arquivos');
const PROVA = path.join(RAIZ, 'bundle', 'prova-contexto.md');

const out = [];
const log = (s) => { out.push(s); console.log(s); };

// ---------------------------------------------------------------- Parte A
log('=== PARTE A - ground truth: sha256 das fontes congeladas ===');

const provaTxt = fs.readFileSync(PROVA, 'utf8');
const secao = provaTxt.split('## Exclusoes')[0];
const linhas = secao.split('\n').filter((l) => l.startsWith('| ') && l.includes('|'));

let conferem = 0, divergem = 0, ausentes = 0, total = 0;
const falhas = [];

for (const l of linhas) {
  const c = l.split('|').map((x) => x.trim());
  // | entidade | path | origin | sha256 | bytes |
  if (c.length < 7) continue;
  const [, ent, rel, , sha, bytesDecl] = c;
  if (!/^[0-9a-f]{64}$/.test(sha)) continue;
  total++;
  const abs = path.join(ARQ, rel);
  if (!fs.existsSync(abs)) { ausentes++; falhas.push(`AUSENTE  ${ent}  ${rel}`); continue; }
  const buf = fs.readFileSync(abs);
  const got = crypto.createHash('sha256').update(buf).digest('hex');
  if (got === sha) {
    conferem++;
    if (String(buf.length) !== String(bytesDecl)) falhas.push(`BYTES    ${ent} decl=${bytesDecl} lido=${buf.length}`);
  } else {
    divergem++;
    falhas.push(`DIVERGE  ${ent}  ${rel}\n         decl=${sha}\n         lido=${got}`);
  }
}

log(`fontes com sha256 na tabela: ${total}`);
log(`conferem: ${conferem}   divergem: ${divergem}   ausentes: ${ausentes}`);
if (falhas.length) { log('--- falhas ---'); falhas.forEach((f) => log(f)); }
else log('nenhuma divergencia: os bytes varridos na Parte B sao os bytes provados.');

// -------------------------------------------------- indice de arquivos
function listar(dir) {
  const acc = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) acc.push(...listar(p));
    else acc.push(p);
  }
  return acc;
}
const ARQUIVOS = listar(ARQ).map((p) => ({
  rel: path.relative(ARQ, p).split(path.sep).join('/'),
  linhas: fs.readFileSync(p, 'utf8').split('\n'),
}));

log('');
log(`arquivos varridos em bundle/arquivos/: ${ARQUIVOS.length}`);

// ---------------------------------------------------------------- Parte B
// Consultas PRE-REGISTRADAS. Cada termo sai da celula Claim/Evidencia do
// REGISTRY para a linha, ou do ID dela. Nenhum termo e tematico.
const CONSULTAS = {
  'C-013': ['C-013', '0.894', 'theta_EC', 'θ_EC', 'detrend linear', 'detrend_linear'],
  'C-020': ['C-020', 'Lei Ressonador', 'Lei do Ressonador', 'SAT→UNSAT', 'SAT->UNSAT', '3 frentes', 'tres frentes', 'unificacao_3frentes', 'np_cm_transition'],
  'C-021': ['C-021', 'k(k-1)/((k-2)(k-3))', '4 pilares', 'quatro pilares', 'Ihara PNT', 'Ihara-PNT', 'ihara_zeta_pnt', 'Isomorfismo Crivo'],
  'C-040': ['C-040', '0.503', 'θ_Riemann', 'theta_Riemann', 'termometro_m2', 'Termometro M2', 'Termômetro M₂'],
  'C-043': ['C-043', '-0.034', 'R_crivo', 'auditoria_r_crivo', 'assinatura GUE'],
  'C-045': ['C-045', '6 equival', 'seis equival', 'equivalências RH', 'equivalencias RH'],
  'C-050': ['C-050', 'Bacias compostas', 'Bacias Compostas', 'Poisson × S₂', 'Poisson x S2', 'Poisson×S₂', '799'],
  'C-078': ['C-078', '7 padrões universais', '7 padroes universais', 'pattern_search', 'ω₀∝ln(p)', 'ω₀ ∝ ln', 'P7(', 'omega_0'],
};

const CTX = 3;
const resumo = {};

for (const [id, termos] of Object.entries(CONSULTAS)) {
  log('');
  log('='.repeat(78));
  log(`=== PARTE B - ${id} - termos: ${termos.map((t) => JSON.stringify(t)).join(' ')}`);
  log('='.repeat(78));
  const porArquivo = new Map();
  let n = 0;
  for (const f of ARQUIVOS) {
    for (let i = 0; i < f.linhas.length; i++) {
      const alvo = f.linhas[i];
      const casou = termos.filter((t) => alvo.includes(t));
      if (!casou.length) continue;
      n++;
      if (!porArquivo.has(f.rel)) porArquivo.set(f.rel, []);
      porArquivo.get(f.rel).push({ ln: i + 1, termos: casou, ctx: f.linhas.slice(Math.max(0, i - CTX), i + CTX + 1), i });
    }
  }
  resumo[id] = { acertos: n, arquivos: porArquivo.size };
  log(`acertos: ${n} em ${porArquivo.size} arquivo(s)`);
  for (const [rel, hits] of porArquivo) {
    log('');
    log(`--- ${rel}  (${hits.length} acerto(s)) ---`);
    for (const h of hits) {
      log(`  [${rel}:${h.ln}] termo(s): ${h.termos.join(', ')}`);
      h.ctx.forEach((c, k) => {
        const ln = Math.max(1, h.i - CTX + 1) + k;
        const marca = ln === h.ln ? '>>' : '  ';
        log(`   ${marca} ${String(ln).padStart(5)}| ${c.slice(0, 400)}`);
      });
      log('');
    }
  }
}

log('');
log('=== RESUMO DE ACERTOS ===');
for (const [id, r] of Object.entries(resumo)) log(`${id}: ${r.acertos} acerto(s) em ${r.arquivos} arquivo(s)`);

fs.mkdirSync(path.join(RAIZ, 'outbox', 'tabelas'), { recursive: true });
fs.writeFileSync(path.join(RAIZ, 'outbox', 'tabelas', 'saida_varredura.txt'), out.join('\n') + '\n');

// ---------------------------------------------------------------- Parte C
// Controle de negativo falso. As linhas que sairam SEM consumidor na Parte B
// sao varridas de novo com um conjunto de termos deliberadamente MAIS LARGO
// (inclui tema, e nao so termo tecnico exato). Um negativo que sobrevive a
// varredura larga e negativo medido; um que so sobrevive a varredura estreita
// seria negativo por recorte - o defeito que OP-074, OP-093 e OP-253 mediram.
log('');
log('#'.repeat(78));
log('### PARTE C - controle de negativo falso (varredura LARGA, inclui tema)');
log('#'.repeat(78));

const LARGO = {
  'C-020': ['Ressonador', 'SAT', 'UNSAT', 'Jacobsthal', 'K_crit', 'NP×CM', 'NP x CM', 'frentes', 'Transicao de Fase', 'Transição de Fase'],
  'C-045': ['equival', 'RH validad', 'sem violac', 'sem violaç', 'Framework Condicional', 'framework condicional', 'Compilacao de testes', 'Compilação de testes'],
};

for (const [id, termos] of Object.entries(LARGO)) {
  log('');
  log(`=== PARTE C - ${id} - termos largos: ${termos.map((t) => JSON.stringify(t)).join(' ')}`);
  let n = 0;
  const porArquivo = new Map();
  for (const f of ARQUIVOS) {
    for (let i = 0; i < f.linhas.length; i++) {
      const casou = termos.filter((t) => f.linhas[i].includes(t));
      if (!casou.length) continue;
      n++;
      if (!porArquivo.has(f.rel)) porArquivo.set(f.rel, []);
      porArquivo.get(f.rel).push({ ln: i + 1, termos: casou, txt: f.linhas[i] });
    }
  }
  log(`acertos largos: ${n} em ${porArquivo.size} arquivo(s)`);
  for (const [rel, hits] of porArquivo) {
    log(`--- ${rel} (${hits.length}) ---`);
    for (const h of hits) log(`  ${rel}:${h.ln} [${h.termos.join(',')}] ${h.txt.trim().slice(0, 300)}`);
  }
}

// ---------------------------------------------------------------- Parte D
// Duas contagens que a entrega cita e que precisam ser recomputaveis.
log('');
log('#'.repeat(78));
log('### PARTE D - contagens citadas pela entrega');
log('#'.repeat(78));

// D1 - Conflito 3: "Artigo 799 linhas" (localizador indireto de C-050)
const ART = path.join(ARQ, 'legacy/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md');
const artBuf = fs.readFileSync(ART);
const artTxt = artBuf.toString('utf8');
const terminadores = (artTxt.match(/\n/g) || []).length;
const terminaEmNL = artBuf[artBuf.length - 1] === 0x0a;
const registros = terminaEmNL ? terminadores : terminadores + 1;
log('D1 - contagem de linhas do artigo de C-050');
log(`  arquivo: legacy/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md`);
log(`  bytes: ${artBuf.length}`);
log(`  terminadores \n: ${terminadores}`);
log(`  ultimo byte e \n: ${terminaEmNL}`);
log(`  linhas visiveis (registros separados por \n, contando a ultima sem terminador se houver): ${registros}`);
log(`  REGISTRY:174 declara: "Artigo 799 linhas"  ->  diferenca: ${799 - registros}`);

// D2 - a entrada de bibliografia do artigo de C-050 e citada no corpo do .tex?
const TEX = path.join(ARQ, 'legacy/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex');
const texL = fs.readFileSync(TEX, 'utf8').split('\n');
const bibitem = texL.map((l, i) => [i + 1, l]).filter(([, l]) => l.includes('\\bibitem{BaciasCompostasCRT}'));
const citados = texL.map((l, i) => [i + 1, l]).filter(([, l]) => /\\cite\{[^}]*BaciasCompostasCRT/.test(l));
log('');
log('D2 - draft_artigo_fase1.tex cita a entrada bibliografica do artigo de C-050 no corpo?');
log(`  \\bibitem{BaciasCompostasCRT}: ${bibitem.length} ocorrencia(s) ${bibitem.map(([n]) => 'L' + n).join(',')}`);
log(`  \cite{...BaciasCompostasCRT...}: ${citados.length} ocorrencia(s)`);
const todosCite = new Set();
for (const l of texL) for (const m of l.matchAll(/\\cite\{([^}]*)\}/g)) m[1].split(',').forEach((k) => todosCite.add(k.trim()));
log(`  chaves efetivamente citadas no corpo: ${[...todosCite].sort().join(', ')}`);

fs.writeFileSync(path.join(RAIZ, 'outbox', 'tabelas', 'saida_varredura.txt'), out.join('\n') + '\n');
