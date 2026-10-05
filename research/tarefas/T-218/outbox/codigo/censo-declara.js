#!/usr/bin/env node
/* research-meta
id: T-218.outbox.codigo.censo-declara
tipo_documento: operacao.script
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
criado_em: 2026-10-05
*/
// T-218 (OP-819): censo da linha `o original declara:` das linhagens `validada` e `preparada`
// contra o `transcrever` do scanner vivo (copia congelada no bundle, sha256 acad415e...df82).
//
// Le SO o que a lista fechada M2 do bundle autoriza, por objeto git no pino 03af18d1:
//   (i) propriedade.md; (ii) destinos; (iii) origens (caminho recomposto por lib/legado.js);
//   (iv) git log / git show do scanner antigo; (vi) lib/legado.js conferido por sha256.
// Nao escreve fora de outbox/. Nao altera arvore nem historico.
//
// Uso: node research/tarefas/T-218/outbox/codigo/censo-declara.js > research/tarefas/T-218/outbox/tabelas/censo-saida.txt
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const os = require('node:os');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..', '..', '..', '..', '..');
const TASK = path.resolve(__dirname, '..', '..');
const BUNDLE = path.join(TASK, 'bundle', 'arquivos');
const OUTBOX = path.join(TASK, 'outbox');
const PINO = '03af18d1529443b5eaaf6c298e8ab193a7c4f71c';
const ARV_LINHAGENS = '391d211551fda05f987e5118d7b45f83bae550ca';
const ARV_FONTES = 'c2158edcad2f7cce06d5330ee56886ad888e157d';
const SHA_SCANNER = 'acad415ee8819cca06c790afff040e50973768bc1a66d57c2bc8002dae4adf82';
const SHA_LEGADO = '718a8bad76137a5358206b6f46381819eb5de6fa1c547b88eac2458074277dbe';
const SHA_PROPRIEDADE = 'c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e';

const out = (s) => process.stdout.write(`${s}\n`);
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const git = (args, opts = {}) => execFileSync('git', args, { cwd: ROOT, maxBuffer: 256 * 1024 * 1024, ...opts });
const aborta = (m) => { out(`ABORTA: ${m}`); process.exit(1); };
function blob(caminho) {
  try { return git(['cat-file', 'blob', `${PINO}:${caminho}`], { stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return null; }
}

// ---------- 2. parser do destino (mesma convencao de T-133 censo.js) ----------
const RE_DECLARA = /^> - \*\*o original declara:\*\*\s*(.*)$/;
const RE_NEGATIVA_NOVA = /^> - \*\*nenhum rotulo de status ou rigor reconhecido\*\*/;
const RE_BLOCO = /^> \*\*Classifica..o proposta/;
const NULOS = ['nada sobre status ou rigor', 'nao declara rigor nem status'];
const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
function partes(texto) {
  const L = texto.split('\n');
  let i = 0;
  if (L[0] === '---') { i = 1; while (i < L.length && L[i] !== '---') i += 1; i += 1; }
  while (i < L.length && !L[i].trim()) i += 1;
  let j = i;
  const cab = [];
  for (; j < L.length; j += 1) { if (L[j].startsWith('>') || !L[j].trim()) cab.push(L[j]); else break; }
  let k = j;
  if (k < L.length && L[k].trim() === '---') k += 1;
  const corpo = L.slice(k);
  const ib = cab.findIndex((l) => RE_BLOCO.test(l));
  const antes = ib >= 0 ? cab.slice(0, ib) : cab;
  const linhasDecl = [];
  const valores = [];
  for (const l of antes) {
    const m = l.match(RE_DECLARA);
    if (m) { linhasDecl.push(l); valores.push(m[1].trim()); } else if (RE_NEGATIVA_NOVA.test(l)) { linhasDecl.push(l); valores.push('<NEGATIVA_NOVA>'); }
  }
  return { cab, corpo, linhasDecl, valores, temBloco: ib >= 0 };
}
const ehNulo = (v) => v === '<NEGATIVA_NOVA>' || NULOS.includes(semAcento(v).toLowerCase().replace(/\.$/, '').trim());
const formatar = (achados) => (achados.length ? achados.map((d) => `*"${d}"*`).join(' · ') : 'nada sobre status ou rigor');
// a linha INTEIRA que o scanner vivo escreveria (linhas 299-312 da copia congelada)
const NEG_VIVA = '> - **nenhum rotulo de status ou rigor reconhecido** nas 80 primeiras linhas. Isto e sobre a varredura, nao sobre o original: ele pode declarar em prosa ou em forma nao prevista, e a leitura cabe a fase `migrada`.';
const linhaViva = (achados) => (achados.length ? `> - **o original declara:** ${formatar(achados)}` : NEG_VIVA);


function main() {
// ---------- 0. pino e ground truth das entradas ----------
const arvL = git(['rev-parse', `${PINO}:research/linhagens`]).toString().trim();
const arvF = git(['rev-parse', `${PINO}:fontes-legadas`]).toString().trim();
out(`[0] pino ${PINO}; arvore research/linhagens=${arvL}; arvore fontes-legadas=${arvF}`);
if (arvL !== ARV_LINHAGENS || arvF !== ARV_FONTES) aborta('arvore do pino diverge do bundle');
const scannerPath = path.join(BUNDLE, 'research', 'ferramentas', 'preparar-linhagem.js');
const shaScanner = sha(fs.readFileSync(scannerPath));
out(`[0] scanner congelado: sha256(bytes) de bundle/arquivos/research/ferramentas/preparar-linhagem.js = ${shaScanner}`);
if (shaScanner !== SHA_SCANNER) aborta('scanner congelado diverge de acad415e');
const legadoPath = path.join(ROOT, 'lib', 'legado.js');
const shaLegado = sha(fs.readFileSync(legadoPath));
out(`[0] lib/legado.js vivo: sha256 = ${shaLegado}`);
if (shaLegado !== SHA_LEGADO) aborta('lib/legado.js diverge do pinado na montagem');
const { RAIZES, relativoLegado } = require(legadoPath);
const { transcrever } = require(scannerPath);
const propPino = blob('research/migracao/propriedade.md');
const propBundle = fs.readFileSync(path.join(BUNDLE, 'research', 'migracao', 'propriedade.md'));
out(`[0] propriedade.md: sha256 no pino = ${sha(propPino)}; na copia congelada = ${sha(propBundle)}`);
if (sha(propPino) !== SHA_PROPRIEDADE || sha(propBundle) !== SHA_PROPRIEDADE) aborta('propriedade.md diverge');

// ground truth do scanner: tres entradas cuja saida e conhecida pela leitura do codigo
const gt = [
  ['Status: PASSOU\n', ['Status: PASSOU']],
  ['# T\n\n## Status\n\nREFUTADO\n', ['Status: REFUTADO']],
  ['texto sem rotulo\n', []],
];
let gtOk = 0;
for (const [txt, esp] of gt) if (JSON.stringify(transcrever(txt)) === JSON.stringify(esp)) gtOk += 1; else out(`[0] FALHA ground truth: ${JSON.stringify(txt)} -> ${JSON.stringify(transcrever(txt))}`);
out(`[0] ground truth do transcrever: ${gtOk} de ${gt.length}`);
if (gtOk !== gt.length) aborta('ground truth do scanner falhou');

// ---------- 1. linhas do manifesto de propriedade ----------
const linhas = [];
for (const l of propPino.toString('utf8').split(/\r?\n/)) {
  if (!l.startsWith('|')) continue;
  const c = l.split('|').slice(1, -1).map((x) => x.trim());
  if (c.length < 7) continue;
  if (c[3] === 'validada' || c[3] === 'preparada') linhas.push({ entidade: c[0], destino: c[2], fase: c[3], origemCol: c[4] });
}
const porFase = (f) => linhas.filter((x) => x.fase === f);
out(`[1] linhas em propriedade.md (pino): validada=${porFase('validada').length}, preparada=${porFase('preparada').length}`);

// recompoe a origem por lib/legado.js: recorta o prefixo de raiz e pede a raiz duravel
function origemRel(col) {
  const partes = col.split('/');
  if (!RAIZES.includes(partes[0])) return { erro: `prefixo fora de RAIZES: ${partes[0]}` };
  return { rel: relativoLegado(ROOT, ...partes.slice(1)) };
}

// ---------- 3. censo ----------
const docs = [];
for (const x of linhas) {
  const d = { ...x };
  const o = origemRel(x.origemCol);
  d.origem = o.rel || null;
  d.origemIgualColuna = o.rel === x.origemCol;
  const bd = blob(x.destino);
  const bo = o.rel ? blob(o.rel) : null;
  d.destAusente = !bd; d.origAusente = !bo;
  if (bd) {
    const tx = bd.toString('utf8');
    const p = partes(tx);
    d.nDecl = p.linhasDecl.length; d.temBloco = p.temBloco;
    d.valor = p.valores[0] ?? null; d.linhaGravada = p.linhasDecl[0] ?? null;
    d.nulo = d.valor !== null && ehNulo(d.valor);
    d.achadosCorpo = transcrever(p.corpo.join('\n'));
    if (bo) d.terminaComOrigem = tx.endsWith(bo.toString('utf8'));
  }
  if (bo) d.achadosOrigem = transcrever(bo.toString('utf8'));
  docs.push(d);
}

function relatorio(fase) {
  const F = docs.filter((x) => x.fase === fase);
  const vivos = F.filter((x) => !x.destAusente && !x.origAusente);
  const com = vivos.filter((x) => x.nDecl >= 1);
  const c = (arr, f) => arr.filter(f).length;
  out(`[${fase}] total=${F.length}; destino ausente no pino=${c(F, (x) => x.destAusente)}; origem ausente no pino=${c(F, (x) => x.origAusente)}; origem recomposta por relativoLegado != coluna=${c(F, (x) => !x.origemIgualColuna)}`);
  out(`[${fase}] linhas declaradas por destino (antes do bloco): zero=${c(vivos, (x) => x.nDecl === 0)}, uma=${c(vivos, (x) => x.nDecl === 1)}, mais de uma=${c(vivos, (x) => x.nDecl > 1)}; negativa nova gravada=${c(com, (x) => x.valor === '<NEGATIVA_NOVA>')}; com bloco 'Classificacao proposta'=${c(vivos, (x) => x.temBloco)}`);
  out(`[${fase}] destino termina byte a byte com a origem (dest.endsWith(origem)): ${c(vivos, (x) => x.terminaComOrigem)} de ${vivos.length}`);
  out(`[${fase}] transcrever(corpo do destino) == transcrever(origem): ${c(vivos, (x) => JSON.stringify(x.achadosCorpo) === JSON.stringify(x.achadosOrigem))} de ${vivos.length}`);
  const nul = com.filter((x) => x.nulo);
  for (const [rot, k] of [['corpo do destino (convencao de T-133 [10])', 'achadosCorpo'], ['origem no pino (convencao de agente-4 na OP-819)', 'achadosOrigem']]) {
    out(`[${fase}] -- scanner sobre ${rot}`);
    out(`[${fase}]    valor gravado != valor que o scanner produziria (nulo normalizado para 'nada sobre status ou rigor'): ${c(com, (x) => x.valor !== formatar(x[k]))} de ${com.length}`);
    out(`[${fase}]    cabecalho nulo em que o scanner acha >=1 declaracao: ${c(nul, (x) => x[k].length > 0)} de ${nul.length}`);
    out(`[${fase}]    cabecalho nao nulo em que o scanner nao acha nada: ${c(com.filter((x) => !x.nulo), (x) => x[k].length === 0)}`);
    out(`[${fase}]    linha INTEIRA gravada != linha inteira que o scanner vivo escreveria (forma negativa viva incluida; criterio M3 literal): ${c(com, (x) => x.linhaGravada !== linhaViva(x[k]))} de ${com.length}`);
  }
  return { F, com, nul };
}
const V = relatorio('validada');
const P = relatorio('preparada');

// ---------- 4. listas nominais ----------
const csv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
function gravarLista(fase, R) {
  const cab = ['entidade', 'destino', 'origem', 'nulo_gravado', 'valor_gravado', 'n_achados_corpo', 'n_achados_origem', 'diverge_corpo', 'diverge_origem', 'achados_origem'];
  const rows = R.com.filter((x) => x.valor !== formatar(x.achadosCorpo) || x.valor !== formatar(x.achadosOrigem))
    .map((x) => [x.entidade, x.destino, x.origem, x.nulo ? 1 : 0, x.valor, x.achadosCorpo.length, x.achadosOrigem.length,
      x.valor !== formatar(x.achadosCorpo) ? 1 : 0, x.valor !== formatar(x.achadosOrigem) ? 1 : 0, formatar(x.achadosOrigem)].map(csv).join(';'));
  fs.writeFileSync(path.join(OUTBOX, 'tabelas', `divergentes-${fase}.csv`), `${cab.join(';')}\n${rows.join('\n')}\n`);
  out(`[lista] tabelas/divergentes-${fase}.csv: ${rows.length} linhas (divergente por qualquer das duas convencoes)`);
}
gravarLista('validada', V);
gravarLista('preparada', P);

// ---------- 5. alvos de leitura: validada, nulo, scanner acha na origem ----------
// para cada declaracao achada, as linhas do blob de origem onde o trecho comeca (localizacao
// mecanica para a leitura humana; a classificacao e feita lendo o blob, nao por este script)
const norm = (s) => s.replace(/[*_`#>|]/g, '').replace(/\s+/g, ' ').trim();
const alvos = V.nul.filter((x) => x.achadosOrigem.length > 0 || x.achadosCorpo.length > 0);
const lin = [];
for (const x of alvos) {
  const L = blob(x.origem).toString('utf8').split('\n');
  x.achadosOrigem.forEach((a, n) => {
    const chave = norm(a).slice(0, 30);
    const onde = [];
    L.forEach((l, i) => { if (chave && norm(l).includes(chave)) onde.push(i + 1); });
    if (!onde.length) { const rot = norm(a).split(':')[0].slice(0, 20); L.forEach((l, i) => { if (rot && norm(l).includes(rot) && i < 85) onde.push(`~${i + 1}`); }); }
    lin.push([x.entidade, x.origem, n + 1, onde.join(',') || 'NAO LOCALIZADA', a].map(csv).join(';'));
  });
}
fs.writeFileSync(path.join(OUTBOX, 'tabelas', 'alvos-leitura-validada.csv'), `entidade;origem;n;linhas_no_blob;declaracao_achada\n${lin.join('\n')}\n`);
out(`[alvos] validada, cabecalho nulo, scanner acha na origem ou no corpo: ${alvos.length} documentos, ${lin.length} declaracoes -> tabelas/alvos-leitura-validada.csv`);
out(`[alvos] so no corpo e nao na origem: ${alvos.filter((x) => x.achadosOrigem.length === 0).length}; so na origem e nao no corpo: ${alvos.filter((x) => x.achadosCorpo.length === 0).length}`);

// ---------- 6. versao do scanner que gravou cada linha (validada) ----------
// commit que introduziu a linha gravada (git log -S, somente leitura) e blob do scanner nesse commit
const versoes = new Map();
const porDoc = [];
for (const x of V.com) {
  let commit = '';
  try {
    commit = git(['log', '--format=%H', '--reverse', '-S', x.linhaGravada, PINO, '--', x.destino]).toString().trim().split('\n')[0] || '';
  } catch { commit = ''; }
  let scan = '';
  if (commit) { try { scan = git(['rev-parse', `${commit}:research/ferramentas/preparar-linhagem.js`], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { scan = 'AUSENTE'; } }
  x.commitLinha = commit; x.scannerBlob = scan;
  versoes.set(scan, (versoes.get(scan) || 0) + 1);
  porDoc.push([x.entidade, x.destino, x.nulo ? 1 : 0, commit, scan].map(csv).join(';'));
}
fs.writeFileSync(path.join(OUTBOX, 'tabelas', 'versao-scanner-validada.csv'), `entidade;destino;nulo;commit_que_introduziu_a_linha;blob_scanner_no_commit\n${porDoc.join('\n')}\n`);
const blobVivo = git(['hash-object', scannerPath]).toString().trim();
out(`[versao] blob git do scanner vivo (hash-object da copia congelada) = ${blobVivo}`);
for (const [b, n] of [...versoes.entries()].sort((p, q) => q[1] - p[1])) {
  const cs = [...new Set(V.com.filter((x) => x.scannerBlob === b).map((x) => x.commitLinha))];
  const datas = cs.filter(Boolean).map((h) => git(['show', '-s', '--format=%h %cI', h]).toString().trim());
  out(`[versao] blob do scanner no commit que introduziu a linha: ${b || 'SEM COMMIT (git log -S vazio)'} -> ${n} documentos; commits: ${datas.join(', ')}`);
}

// ---------- 7. as versoes antigas acham as declaracoes? (somente nos alvos) ----------
// carrega o transcrever de cada blob antigo com require stub para ./metadata e ./historico
const tmp = fs.mkdtempSync(path.join(process.env.T218_TMP || os.tmpdir(), 't218-scanner-'));
function transcreverDe(blobId) {
  const src = git(['cat-file', 'blob', blobId]).toString('utf8').replace(/^#!.*\n/, '\n');
  const f = path.join(tmp, `${blobId}.js`);
  fs.writeFileSync(f, src);
  const Module = require('node:module');
  const m = new Module(f, module);
  m.filename = f; m.paths = Module._nodeModulePaths(tmp);
  const req = (id) => (id === './metadata' ? { dataLocal: () => '' } : id === './historico' ? { appendHistory() {}, createHistory() {} } : require(id));
  const wrapper = Module.wrap(src);
  const fn = require('node:vm').runInThisContext(wrapper, { filename: f });
  fn.call(m.exports, m.exports, req, m, f, tmp);
  return m.exports.transcrever;
}
for (const b of [...versoes.keys()].filter((k) => k && k !== 'AUSENTE')) {
  let t;
  try { t = transcreverDe(b); } catch (e) { out(`[antigo] ${b}: nao carregou (${e.message.split('\n')[0]})`); continue; }
  if (typeof t !== 'function') { out(`[antigo] ${b}: nao exporta transcrever`); continue; }
  const alvosB = alvos.filter((x) => x.scannerBlob === b);
  const nulB = V.nul.filter((x) => x.scannerBlob === b);
  const acha = nulB.filter((x) => t(blob(x.origem).toString('utf8')).length > 0).length;
  const igual = V.com.filter((x) => x.scannerBlob === b && x.valor === formatar(t(blob(x.origem).toString('utf8')))).length;
  out(`[antigo] scanner ${b}: dos ${nulB.length} cabecalhos nulos gravados sob ele, acha declaracao na origem em ${acha}; dos ${alvosB.length} alvos, ${alvosB.filter((x) => t(blob(x.origem).toString('utf8')).length > 0).length}; reproduz o valor gravado em ${igual} de ${V.com.filter((x) => x.scannerBlob === b).length}`);
}
fs.rmSync(tmp, { recursive: true, force: true });
out('[fim] censo concluido');
}

module.exports = { PINO, partes, ehNulo, formatar, linhaViva, main };
if (require.main === module) main();
