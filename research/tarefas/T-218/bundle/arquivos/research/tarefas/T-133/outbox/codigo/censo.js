// research-meta
// id: T-133-codigo-censo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-02
// atualizado_em: 2026-10-02
//
// T-133 — censo das linhagens em fase `validada` e medicao da amostra pre-registrada de 25.
//
// O QUE LE: somente objetos git, por `execFileSync("git", [...])` (sem shell):
//   (i)   blobs de research/linhagens/ no commit pinado COMMIT;
//   (ii)  o blob de research/migracao/propriedade.md no commit pinado;
//   (iii) os mesmos caminhos no commit de controle CONTROLE (onde RC-T-133 mediu);
// e, do bundle congelado: propriedade.md (conferencia de sha256), documentos.md, enunciados.md.
// NAO le a arvore de trabalho de research/linhagens nem de research/migracao.
//
// O QUE ESCREVE (so em outbox/tabelas/): censo-374.csv, amostra-25.csv, censo-saida.txt.
// NAO classifica nada: mede sinais na linha `o original declara:` e no corpo verbatim.
// As regras estao em outbox/tabelas/adendo-pre-registro.txt (A1..A10), escrito antes da 1a execucao.
//
// Uso (de qualquer diretorio):  node research/tarefas/T-133/outbox/codigo/censo.js
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');

const OUTBOX = path.resolve(__dirname, '..');
const TAREFA = path.resolve(OUTBOX, '..');
const RAIZ = path.resolve(TAREFA, '..', '..', '..');
const BUNDLE = path.join(TAREFA, 'bundle', 'arquivos', 'research');

const COMMIT = '1c853935024d0b5f85313d0298168cb10adf426b';
const ARVORE = '391d211551fda05f987e5118d7b45f83bae550ca';
const CONTROLE = '3c7686f1d4b699bd329472a8b1f698577a225dc8';
const ARVORE_CONTROLE = 'bddbe2c57c62f2435ab87ddd96828e3a8ed220a1';
const PROPRIEDADE = 'research/migracao/propriedade.md';
const N_AMOSTRA = 25;
// Scanner CONGELADO no bundle (fonte de hoje de preparar-linhagem.js), usado so na secao [10], exploratoria.
const SCANNER = path.join(BUNDLE, 'ferramentas', 'preparar-linhagem.js');

// ---------- regras (adendo A2..A8) ----------
const RE_DECLARA = /^> - \*\*o original declara:\*\*\s*(.*)$/;
const RE_NEGATIVA_NOVA = /^> - \*\*nenhum rotulo de status ou rigor reconhecido\*\*/;
const RE_BLOCO = /^> \*\*Classifica..o proposta/;
const NULOS = ['nada sobre status ou rigor', 'nao declara rigor nem status'];
const RE_STATUS_ITEM = /(^|[^a-z0-9_])status(_[a-z]+)?\s*\**\s*[:：]/i;
const RE_STATUS_CAB = /^#{1,6}\s*\**\s*status\b/i;
const RE_RIGOR_TOKEN = /\bR[0-4]\b/g;
const RE_RIGOR_ITEM = /(n[íi]vel de rigor|n[íi]vel_rigor|n[íi]vel|rigor)\s*\**\s*[:：]/i;
const RE_RIGOR_CAB = /^#{1,6}\s*\**\s*(n[íi]vel de )?rigor\b/i;
const LISTA = ['PASSOU', 'CONFIRMED', 'RETRACTED', 'FALHOU'];
const LISTA_ESTENDIDA = ['REFUTADO', 'INCONCLUSIVO'];
// A5: imagem em `estado_epistemico` sem informacao adicional (lendo estados.md). null = sem imagem.
const IMAGEM_ESTADO = { PASSOU: null, FALHOU: null, CONFIRMED: null, RETRACTED: 'retratado' };
// A6: tabela tipo_documento -> tipo_enunciado, escrita como DADO antes de aplicar.
const MAPA_TIPO = {
  'investigacao.pergunta': 'pergunta',
  'investigacao.conjectura': 'conjectura_matematica',
  'investigacao.tese_argumentativa': 'tese_argumentativa',
  'formal.contraexemplo': 'contraexemplo',
  'formal.obstrucao_no_go': 'no_go',
  'avaliacao.veredito': 'veredito',
  'avaliacao.correcao': 'correcao',
  'avaliacao.retratacao': 'retratacao',
};
const RE_PROXY_R = /\bR[0-4]\b/;
const RE_PROXY = /rigor|status|passou|falhou|confirmad[oa]|confirmed|refutad[oa]|retratad[oa]|retracted|inconclusiv[oa]|validad[oa]/i;
// Nove nomes do achado 4 de RC-T-133 (amostra reconstruida pelo parecer).
const NOVE_RC = [
  'CCL-c16-predicao-multiescala', 'CCL-c31-estabilidade-janelas', 'CCL-c51-decomposicao-mask8-horizonte',
  'CCL-c69-controle-aleatorio-agregado-300m-alpha0675', 'CCL-validacao-rotacao-complemento-cascata',
  'IPR-N-008', 'p-009-hecke-eisenstein-m2-scale10-proposta', 'PSQ-ponte-mat-cs-readme', 'PSQ-roadmap-rh',
];

// ---------- utilidades ----------
const git = (args) => execFileSync('git', ['-C', RAIZ, ...args], { maxBuffer: 64 * 1024 * 1024 });
const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const paraLF = (buf) => Buffer.from(buf.toString('latin1').replace(/\r\n/g, '\n'), 'latin1');
const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const csv = (v) => {
  const s = String(v === null || v === undefined ? '' : v).replace(/\r?\n/g, ' ');
  return /[",;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const pct = (k, n) => (n ? (100 * k / n).toFixed(1).replace('.', ',') : 'n/d');
function wilson(k, n) {
  const z = 1.959964, p = k / n, d = 1 + z * z / n;
  const c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
  return [Math.max(0, c - h), Math.min(1, c + h)];
}
const fmtW = (k, n) => {
  const [a, b] = wilson(k, n);
  return `${k}/${n} = ${pct(k, n)} % (Wilson 95 % aprox.: ${(100 * a).toFixed(1).replace('.', ',')} % a ${(100 * b).toFixed(1).replace('.', ',')} %)`;
};
function blob(commit, caminho) {
  try { return git(['cat-file', 'blob', `${commit}:${caminho}`]); } catch (e) { return null; }
}

// ---------- parsers ----------
function lerPropriedade(texto) {
  const linhas = [];
  for (const l of texto.split(/\r?\n/)) {
    if (!l.startsWith('|')) continue;
    const c = l.split('|').slice(1, -1).map((x) => x.trim());
    if (c.length !== 7) continue;
    if (c[0] === 'Entidade' || /^-+$/.test(c[0])) continue;
    linhas.push({ entidade: c[0], destino: c[2], fase: c[3] });
  }
  return linhas;
}

function partes(texto) {
  const L = texto.split(/\r?\n/);
  let i = 0;
  const fm = {};
  if (L[0] === '---') {
    for (i = 1; i < L.length && L[i] !== '---'; i += 1) {
      const m = L[i].match(/^([A-Za-z_]+):\s*(.*)$/);
      if (m) fm[m[1]] = m[2].trim();
    }
    i += 1;
  }
  while (i < L.length && !L[i].trim()) i += 1;
  const cab = [];
  let j = i;
  for (; j < L.length; j += 1) {
    if (L[j].startsWith('>') || !L[j].trim()) cab.push(L[j]); else break;
  }
  let k = j;
  if (k < L.length && L[k].trim() === '---') k += 1;
  const corpo = L.slice(k);
  const inicioBloco = cab.findIndex((l) => RE_BLOCO.test(l));
  const antes = inicioBloco >= 0 ? cab.slice(0, inicioBloco) : cab;
  const declaradas = [];
  for (const l of antes) {
    const m = l.match(RE_DECLARA);
    if (m) declaradas.push(m[1].trim());
    else if (RE_NEGATIVA_NOVA.test(l)) declaradas.push('<NEGATIVA_NOVA>');
  }
  const declaradasNoBloco = inicioBloco >= 0
    ? cab.slice(inicioBloco).filter((l) => RE_DECLARA.test(l) || RE_NEGATIVA_NOVA.test(l)).length : 0;
  return { fm, cab, corpo, temBloco: inicioBloco >= 0, declaradas, declaradasNoBloco };
}

function sinais(valor) {
  const nuloNorm = semAcento(valor).toLowerCase().replace(/\.$/, '').trim();
  const nulo = valor === '<NEGATIVA_NOVA>' || NULOS.includes(nuloNorm);
  const itens = valor.split(' · ').map((x) => x.trim().replace(/^\*"/, '').replace(/"\*$/, ''));
  let marcadorStatus = false, statusComValor = false, marcadorRigor = false;
  if (!nulo) {
    for (const it of itens) {
      const m = it.match(RE_STATUS_ITEM);
      const cabS = RE_STATUS_CAB.test(it);
      if (m || cabS) {
        marcadorStatus = true;
        const resto = m ? it.slice(m.index + m[0].length) : it.replace(RE_STATUS_CAB, '');
        if (/[\p{L}\p{N}]/u.test(resto)) statusComValor = true;
      }
      if (RE_RIGOR_ITEM.test(it) || RE_RIGOR_CAB.test(it)) marcadorRigor = true;
    }
  }
  const niveis = nulo ? [] : [...new Set(valor.match(RE_RIGOR_TOKEN) || [])].sort();
  const palavra = (w) => new RegExp(`(^|[^\\p{L}\\p{N}_])${w}($|[^\\p{L}\\p{N}_])`, 'iu').test(valor);
  const lista = nulo ? [] : LISTA.filter(palavra);
  const estendida = nulo ? [] : LISTA_ESTENDIDA.filter(palavra);
  const rotuloRigor = niveis.length > 0;
  let classe;
  if (nulo) classe = 'nada';
  else if (marcadorStatus && rotuloRigor) classe = 'ambos';
  else if (marcadorStatus) classe = 'so_status';
  else if (rotuloRigor) classe = 'so_rigor';
  else classe = 'outra_forma';
  const imagens = lista.map((w) => IMAGEM_ESTADO[w]).filter(Boolean);
  return {
    nulo, itens, classe, marcadorStatus, statusVazio: marcadorStatus && !statusComValor, marcadorRigor, niveis,
    lista, estendida,
    eixoRigorLiteral: rotuloRigor, eixoRigorEstrito: niveis.length === 1,
    eixoEstadoLista: lista.length > 0, eixoEstadoMapeia: imagens.length > 0, imagemEstado: imagens.join('+'),
    estadoAmplo: marcadorStatus && statusComValor,
  };
}

function proxyProsa(corpo) {
  let n = 0, primeiraN = '', primeira = '';
  corpo.forEach((l, idx) => {
    if (RE_PROXY_R.test(l) || RE_PROXY.test(l)) {
      n += 1;
      if (!primeira) { primeiraN = idx + 1; primeira = l.trim().slice(0, 160); }
    }
  });
  return { n, primeiraN, primeira };
}

function vocabulario(arquivo) {
  const t = fs.readFileSync(arquivo, 'utf8');
  const v = [];
  for (const l of t.split(/\r?\n/)) {
    const m = l.match(/^\| `([a-z_.0-9]+)` \|/);
    if (m) v.push(m[1]);
  }
  return v;
}

// ---------- ground truth dos parsers (controles positivos; aborta se falhar) ----------
function groundTruth(out) {
  const casos = [
    ['nada sobre status ou rigor', 'nada'],
    ['nao declara rigor nem status', 'nada'],
    ['*"Status: R3 CONDICIONAL — pronto para proposta de insercao no REGISTRY"*', 'ambos'],
    ['*"Nivel de rigor: R2 forte."* · *"Status:"*', 'ambos'],
    ['*"Status:** APROVADA PELO RED TEAM"* · *"Nível de Rigor:** R3"*', 'ambos'],
    ['*"Status:"*', 'so_status'],
    ['*"status_global: PASSOU"*', 'so_status'],
    ['*"Nivel de rigor: R2."*', 'so_rigor'],
    ['*"Validade: 3 ciclos"*', 'outra_forma'],
    ['*"R-13 retratou; R13 e R5 nao sao niveis"*', 'outra_forma'],
  ];
  let ok = 0;
  for (const [v, esperado] of casos) if (sinais(v).classe === esperado) ok += 1; else out(`  FALHA parser classe: ${v} -> ${sinais(v).classe}, esperado ${esperado}`);
  const extras = [
    [sinais('*"Status:"*').statusVazio === true, 'Status: sem valor e STATUS_VAZIO'],
    [sinais('*"Status: ✅ Validado"*').statusVazio === false, 'Status com valor nao e vazio'],
    [sinais('*"status_global: PASSOU"*').eixoEstadoLista === true, 'PASSOU entra em E_LISTA'],
    [sinais('*"status_global: PASSOU"*').eixoEstadoMapeia === false, 'PASSOU nao entra em E_MAPEIA'],
    [sinais('*"Status: RETRACTED"*').eixoEstadoMapeia === true, 'RETRACTED entra em E_MAPEIA'],
    [sinais('*"Status: ultrapassou o teto"*').eixoEstadoLista === false, 'ultrapassou nao e PASSOU'],
    [sinais('*"Status: R1 para X, R3 condicional"*').eixoRigorEstrito === false, 'dois niveis falham no estrito'],
    [sinais('*"Status: R1 para X, R3 condicional"*').eixoRigorLiteral === true, 'dois niveis passam no literal'],
    [wilson(9, 25)[0] > 0.2 && wilson(9, 25)[0] < 0.21 && wilson(9, 25)[1] > 0.554 && wilson(9, 25)[1] < 0.556, 'Wilson(9,25) ~ [0,2025; 0,5548] (conta a mao: centro 0,37865, meia-largura 0,17617)'],
  ];
  for (const [c, nome] of extras) if (c) ok += 1; else out(`  FALHA controle: ${nome}`);
  const total = casos.length + extras.length;
  out(`GROUND TRUTH DOS PARSERS: ${ok} de ${total} controles sinteticos conferem`);
  return ok === total;
}

function main() {
  const saida = [];
  const out = (s = '') => { saida.push(s); process.stdout.write(`${s}\n`); };
  const gravar = (nome, texto) => fs.writeFileSync(path.join(OUTBOX, 'tabelas', nome), texto, 'utf8');

  // 0. adendo, ANTES de qualquer contagem
  const adendo = path.join(OUTBOX, 'tabelas', 'adendo-pre-registro.txt');
  out(`[0] sha256 (LF) de tabelas/adendo-pre-registro.txt: ${sha256(paraLF(fs.readFileSync(adendo)))}`);
  out(`[0] sha256 (LF) da entrega original congelada (bundle/arquivos/research/tarefas/T-133/outbox/resultado.md): ${sha256(paraLF(fs.readFileSync(path.join(BUNDLE, 'tarefas', 'T-133', 'outbox', 'resultado.md'))))}`);

  // 1. pino e ground truth
  const arvore = git(['rev-parse', `${COMMIT}:research/linhagens`]).toString().trim();
  out(`[1] commit do corpus: ${COMMIT}`);
  out(`[1] git rev-parse ${COMMIT.slice(0, 8)}:research/linhagens = ${arvore} (esperado ${ARVORE})`);
  if (arvore !== ARVORE) { out('ABORTA: a arvore do corpus nao e a pinada.'); process.exit(1); }
  const arvoreC = git(['rev-parse', `${CONTROLE}:research/linhagens`]).toString().trim();
  out(`[1] controle: git rev-parse ${CONTROLE.slice(0, 8)}:research/linhagens = ${arvoreC} (esperado ${ARVORE_CONTROLE})`);
  if (arvoreC !== ARVORE_CONTROLE) { out('ABORTA: a arvore do controle nao e a declarada.'); process.exit(1); }
  const nArq = git(['ls-tree', '-r', '--name-only', COMMIT, 'research/linhagens']).toString().split('\n').filter(Boolean).length;
  out(`[1] arquivos em research/linhagens no commit pinado (git ls-tree -r): ${nArq}`);
  if (!groundTruth(out)) { out('ABORTA: ground truth dos parsers falhou; nenhum numero abaixo valeria.'); process.exit(1); }

  const propBlob = blob(COMMIT, PROPRIEDADE);
  const propCong = fs.readFileSync(path.join(BUNDLE, 'migracao', 'propriedade.md'));
  const hBlob = sha256(propBlob), hCong = sha256(paraLF(propCong));
  out(`[1] sha256 do blob ${PROPRIEDADE} no commit pinado: ${hBlob}`);
  out(`[1] sha256 (LF) da copia congelada no bundle:           ${hCong}  -> ${hBlob === hCong ? 'IGUAIS' : 'DIFEREM'}`);
  if (hBlob !== hCong) { out('ABORTA: propriedade.md do commit difere da copia congelada.'); process.exit(1); }

  const prop = lerPropriedade(propBlob.toString('utf8'));
  const fases = {};
  for (const p of prop) fases[p.fase] = (fases[p.fase] || 0) + 1;
  out(`[1] linhas da tabela de propriedade: ${prop.length}; por fase: ${Object.keys(fases).sort().map((f) => `${f}=${fases[f]}`).join(', ')}`);
  out(`[1]   (as Instrucoes de 2026-08-31 dizem 630 = 256 preparada + 374 validada + 0 migrada)`);
  const validadas = prop.filter((p) => p.fase === 'validada');
  const destinos = validadas.map((p) => p.destino);
  out(`[1] destinos em fase validada: ${destinos.length}; distintos: ${new Set(destinos).size}; fora de research/linhagens/: ${destinos.filter((d) => !d.startsWith('research/linhagens/')).length}`);
  const propC = lerPropriedade(blob(CONTROLE, PROPRIEDADE).toString('utf8'));
  const destC = propC.filter((p) => p.fase === 'validada').map((p) => p.destino).sort();
  const ord = [...destinos].sort();
  out(`[1] lista ordenada dos destinos validada: sha256 = ${sha256(Buffer.from(ord.join('\n'), 'utf8'))}; no controle ${CONTROLE.slice(0, 8)}: ${destC.length} destinos, lista ${JSON.stringify(destC) === JSON.stringify(ord) ? 'IDENTICA' : 'DIFERENTE'}`);

  const docVocab = vocabulario(path.join(BUNDLE, 'taxonomia', 'documentos.md'));
  const enuVocab = vocabulario(path.join(BUNDLE, 'taxonomia', 'enunciados.md'));
  out(`[1] vocabulario congelado: ${docVocab.length} valores de tipo_documento (documentos.md), ${enuVocab.length} valores de tipo_enunciado (enunciados.md)`);
  const mapaOk = Object.entries(MAPA_TIPO).filter(([d, e]) => docVocab.includes(d) && enuVocab.includes(e)).length;
  out(`[1] tabela A6: ${Object.keys(MAPA_TIPO).length} linhas; ${mapaOk} com origem em documentos.md e imagem em enunciados.md`);
  if (mapaOk !== Object.keys(MAPA_TIPO).length) { out('ABORTA: a tabela A6 cita valor fora do vocabulario congelado.'); process.exit(1); }

  const { transcrever } = require(SCANNER);
  out(`[1] scanner congelado para a secao [10]: sha256 (LF) de bundle/arquivos/research/ferramentas/preparar-linhagem.js = ${sha256(paraLF(fs.readFileSync(SCANNER)))}`);

  // 2. leitura dos blobs
  const entPorDestino = new Map(validadas.map((p) => [p.destino, p.entidade]));
  const docs = [];
  let ausentes = 0, bytes = 0, maior = 0;
  for (const d of ord) {
    const b = blob(COMMIT, d);
    if (!b) { ausentes += 1; docs.push({ destino: d, ausente: true }); continue; }
    bytes += b.length; maior = Math.max(maior, b.length);
    const p = partes(b.toString('utf8'));
    const bc = blob(CONTROLE, d);
    const pc = bc ? partes(bc.toString('utf8')) : null;
    const valor = p.declaradas.length ? p.declaradas[0] : null;
    const s = valor === null ? null : sinais(valor);
    const tipo = p.fm.tipo_documento || '';
    const tipoEnu = MAPA_TIPO[tipo] || '';
    const px = proxyProsa(p.corpo);
    const achados = transcrever(p.corpo.join('\n'));
    const rescanValor = achados.length ? achados.map((d) => `*"${d}"*`).join(' · ') : 'nada sobre status ou rigor';
    const rs = sinais(rescanValor);
    docs.push({
      destino: d, entidade: entPorDestino.get(d), id: p.fm.id || '', tipo, tipoNoVocab: docVocab.includes(tipo), tipoEnu,
      eixoTipo: Boolean(tipoEnu), nDecl: p.declaradas.length, declNoBloco: p.declaradasNoBloco, valor, s, temBloco: p.temBloco,
      bytes: b.length, corpoLinhas: p.corpo.length, px, rescanN: achados.length, rescanValor, rs,
      controleExiste: Boolean(bc), controleTemBloco: pc ? pc.temBloco : null,
      linhaIgualControle: pc ? JSON.stringify(pc.declaradas) === JSON.stringify(p.declaradas) : null,
      valorControle: pc && pc.declaradas.length ? pc.declaradas[0] : null,
      corpoIgualControle: pc ? sha256(Buffer.from(pc.corpo.join('\n'))) === sha256(Buffer.from(p.corpo.join('\n'))) : null,
    });
  }
  const vivos = docs.filter((x) => !x.ausente);
  const N = vivos.length;
  const cont = (f) => vivos.filter(f).length;
  out(`[2] blobs lidos no commit pinado: ${N} de ${ord.length}; ausentes: ${ausentes}; soma de bytes: ${bytes}; maior blob: ${maior}`);
  out(`[2] linhas declaradas por documento (antes do bloco): zero=${cont((x) => x.nDecl === 0)}, uma=${cont((x) => x.nDecl === 1)}, mais de uma=${cont((x) => x.nDecl > 1)}; linhas 'o original declara' DENTRO do bloco: ${vivos.reduce((a, x) => a + x.declNoBloco, 0)}`);
  out(`[2] documentos com o bloco "Classificacao proposta" (regex ${RE_BLOCO}): ${cont((x) => x.temBloco)} de ${N}; no controle: ${cont((x) => x.controleTemBloco)}`);
  out(`[2] CONTROLE A10: linha declarada identica no commit ${CONTROLE.slice(0, 8)} e no pinado: ${cont((x) => x.linhaIgualControle === true)} de ${N}; diferem: ${cont((x) => x.linhaIgualControle === false)}; ausentes no controle: ${cont((x) => !x.controleExiste)}`);
  for (const x of vivos.filter((y) => y.linhaIgualControle === false)) out(`      DIFERE ${x.destino}: controle=${JSON.stringify(x.valorControle)} pinado=${JSON.stringify(x.valor)}`);
  out(`[2] corpo verbatim identico (sha256 do corpo) nos dois commits: ${cont((x) => x.corpoIgualControle === true)} de ${N}`);
  if (cont((x) => x.nDecl !== 1) > 0) for (const x of vivos.filter((y) => y.nDecl !== 1)) out(`      nDecl=${x.nDecl}: ${x.destino}`);
  const com = vivos.filter((x) => x.s);
  const c = (f) => com.filter(f).length;

  // 3. censo (criterio f)
  out('');
  out(`[3] CENSO DA LINHA \`o original declara:\` — ${com.length} documentos com linha declarada`);
  const classes = ['nada', 'so_status', 'so_rigor', 'ambos', 'outra_forma'];
  const nCl = Object.fromEntries(classes.map((k) => [k, c((x) => x.s.classe === k)]));
  for (const k of classes) out(`[3]   classe ${k.padEnd(12)} ${String(nCl[k]).padStart(4)}  (${pct(nCl[k], com.length)} % de ${com.length})`);
  out(`[3]   soma das cinco classes: ${classes.reduce((a, k) => a + nCl[k], 0)}`);
  const ref = { nada: 248, so_status: 102, so_rigor: 2, ambos: 11, outra_forma: 11 };
  const igual = classes.every((k) => nCl[k] === ref[k]);
  out(`[3]   HIPOTESE 248/102/2/11/11 (RC-T-133 achado 1): ${igual ? 'REPRODUZ' : 'NAO REPRODUZ'} — medido ${classes.map((k) => nCl[k]).join('/')} na mesma ordem (nada/so_status/so_rigor/ambos/outra_forma)`);
  const textosNulos = {};
  for (const x of com.filter((y) => y.s.nulo)) textosNulos[x.valor] = (textosNulos[x.valor] || 0) + 1;
  for (const [t, n] of Object.entries(textosNulos)) out(`[3]   texto nulo ${JSON.stringify(t)}: ${n}`);
  out(`[3]   com MARCADOR_STATUS: ${c((x) => x.s.marcadorStatus)}; destes STATUS_VAZIO: ${c((x) => x.s.statusVazio)}; com valor (E_AMPLO): ${c((x) => x.s.estadoAmplo)}`);
  out(`[3]   com ROTULO_RIGOR (token R0-R4): ${c((x) => x.s.eixoRigorLiteral)}; com MARCADOR_RIGOR: ${c((x) => x.s.marcadorRigor)}; MARCADOR_RIGOR sem token R0-R4: ${c((x) => x.s.marcadorRigor && !x.s.eixoRigorLiteral)}`);
  out(`[3]   com sinal em ao menos um eixo (so_status+so_rigor+ambos): ${nCl.so_status + nCl.so_rigor + nCl.ambos}; com qualquer valor nao nulo: ${com.length - nCl.nada}`);
  out('[3]   documentos da classe outra_forma (extrato):');
  for (const x of com.filter((y) => y.s.classe === 'outra_forma')) out(`        ${x.destino} :: ${x.valor}`);
  out('[3]   documentos com MARCADOR_RIGOR sem token R0-R4 (rigor por extenso, fora do vocabulario):');
  for (const x of com.filter((y) => y.s.marcadorRigor && !y.s.eixoRigorLiteral)) out(`        ${x.destino} :: ${x.valor}`);
  out('[3]   documentos das classes ambos e so_rigor (extrato):');
  for (const x of com.filter((y) => y.s.eixoRigorLiteral)) out(`        [${x.s.classe}] ${x.destino} :: tipo=${x.tipo} :: niveis=${x.s.niveis.join('+')} :: ${x.valor}`);

  // 3b. tentativa de refutar o censo FORA do instrumento (M3.2): formas que as regex de A3 nao reconhecem
  out('');
  out('[3b] TENTATIVA DE REFUTAR O CENSO FORA DAS REGEX DE A3 (so a linha declarada)');
  const naoNulos = com.filter((x) => !x.s.nulo);
  const semAspas = naoNulos.filter((x) => !x.valor.startsWith('*"'));
  out(`[3b]   valores nao nulos: ${naoNulos.length}; escritos SEM a citacao *"..."* (forma antiga da linha): ${semAspas.length}`);
  for (const x of semAspas) out(`        ${x.destino} :: ${x.valor}`);
  const rigorSolto = naoNulos.filter((x) => /rigor/i.test(x.valor) && !x.s.eixoRigorLiteral);
  out(`[3b]   palavra "rigor" (qualquer caixa) na linha, sem token R0-R4: ${rigorSolto.length}`);
  for (const x of rigorSolto) out(`        ${x.destino} :: ${x.valor}`);
  const rMinusculo = naoNulos.filter((x) => /(^|[^A-Za-z0-9_])r[0-4]($|[^A-Za-z0-9_])/.test(x.valor));
  out(`[3b]   token r0-r4 em minuscula (nao contado como ROTULO_RIGOR): ${rMinusculo.length}`);
  for (const x of rMinusculo) out(`        ${x.destino} :: ${x.valor}`);
  const statusSolto = naoNulos.filter((x) => /status/i.test(x.valor) && !x.s.marcadorStatus);
  out(`[3b]   palavra "status" na linha sem casar MARCADOR_STATUS: ${statusSolto.length}`);
  for (const x of statusSolto) out(`        ${x.destino} :: ${x.valor}`);
  const nuloSuspeito = com.filter((x) => x.s.nulo && /status:|rigor:|R[0-4]/.test(x.valor));
  out(`[3b]   valores tratados como nulos que contem marcador: ${nuloSuspeito.length}`);
  out(`[3b]   STATUS_VAZIO por classe: so_status=${c((x) => x.s.statusVazio && x.s.classe === 'so_status')}, ambos=${c((x) => x.s.statusVazio && x.s.classe === 'ambos')} (RC-T-133 achado 1 publica 38 "sem valor" de 113)`);
  out(`[3b]   leitura de agente-1 em 2026-09-04 (historico de RC-T-133, sem script): nada=250, sinal em ao menos um eixo=113, amostra=8 de 25. Medido aqui: nada=${nCl.nada}; so_status+so_rigor+ambos=${nCl.so_status + nCl.so_rigor + nCl.ambos}; MARCADOR_STATUS=${c((x) => x.s.marcadorStatus)}`);
  out('[3b]   valores de status nao vazios (E_AMPLO), contagem por valor do primeiro item com marcador — extrato para leitura:');
  const porValor = {};
  for (const x of com.filter((y) => y.s.estadoAmplo)) {
    const it = x.s.itens.find((i) => RE_STATUS_ITEM.test(i) || RE_STATUS_CAB.test(i)) || '';
    const chave = it.replace(/[A-Z0-9]+(_[A-Z0-9]+){2,}/g, '<CODIGO_OK>').slice(0, 70);
    porValor[chave] = (porValor[chave] || 0) + 1;
  }
  for (const [v, n] of Object.entries(porValor).sort((p, q) => q[1] - p[1] || (p[0] < q[0] ? -1 : 1))) out(`        ${String(n).padStart(3)}  ${v}`);

  // 4. tres eixos isolados (criterio e)
  out('');
  out(`[4] TRES EIXOS ISOLADOS sobre ${com.length} (regra 1.2 + adendo A4-A7)`);
  const eR = (x) => x.s.eixoRigorLiteral, eRs = (x) => x.s.eixoRigorEstrito;
  const eL = (x) => x.s.eixoEstadoLista, eM = (x) => x.s.eixoEstadoMapeia, eT = (x) => x.eixoTipo;
  out(`[4]   rigor            literal (>=1 token R0-R4): ${c(eR)}; estrito (exatamente um nivel): ${c(eRs)}`);
  out(`[4]   estado_epistemico E_LISTA (palavra da lista): ${c(eL)}; E_MAPEIA (com imagem em estados.md, PRIMARIA): ${c(eM)}; E_AMPLO (descritiva): ${c((x) => x.s.estadoAmplo)}`);
  for (const w of LISTA) out(`[4]       palavra ${w}: ${c((x) => x.s.lista.includes(w))}`);
  for (const w of LISTA_ESTENDIDA) out(`[4]       palavra (lista estendida, fora da regra) ${w}: ${c((x) => x.s.estendida.includes(w))}`);
  out(`[4]       E_LISTA ou lista estendida: ${c((x) => x.s.lista.length + x.s.estendida.length > 0)}`);
  out(`[4]   tipo_enunciado   (tipo_documento na tabela A6): ${c(eT)}`);
  out(`[4]   pares: rigor&E_LISTA=${c((x) => eR(x) && eL(x))}; rigor&E_MAPEIA=${c((x) => eR(x) && eM(x))}; rigor&E_AMPLO=${c((x) => eR(x) && x.s.estadoAmplo)}; rigor&MARCADOR_STATUS=${c((x) => eR(x) && x.s.marcadorStatus)}; rigor&tipo=${c((x) => eR(x) && eT(x))}; E_LISTA&tipo=${c((x) => eL(x) && eT(x))}; E_MAPEIA&tipo=${c((x) => eM(x) && eT(x))}; E_AMPLO&tipo=${c((x) => x.s.estadoAmplo && eT(x))}`);
  const conjP = (x) => eR(x) && eM(x) && eT(x), conjG = (x) => eR(x) && eL(x) && eT(x);
  out(`[4]   CONJUNCAO primaria (rigor literal & E_MAPEIA & tipo): ${c(conjP)} de ${com.length}`);
  out(`[4]   CONJUNCAO generosa (rigor literal & E_LISTA & tipo):  ${c(conjG)} de ${com.length}`);
  out(`[4]   conjuncao descritiva, fora da regra (rigor literal & E_AMPLO & tipo): ${c((x) => eR(x) && x.s.estadoAmplo && eT(x))}`);
  out('[4]   terceiro eixo, documento a documento, nos que trazem rotulo de rigor E marcador de status (classe ambos):');
  for (const x of com.filter((y) => y.s.classe === 'ambos')) out(`        ${x.destino} :: tipo_documento=${x.tipo} :: tipo_enunciado(A6)=${x.tipoEnu || 'SEM VALOR'} :: lista=${x.s.lista.join('+') || '-'} :: status_vazio=${x.s.statusVazio}`);
  { const d = {}; for (const x of com.filter((y) => y.s.classe === 'ambos')) d[x.tipo] = (d[x.tipo] || 0) + 1;
    out(`[4]   tipo_documento dos ${nCl.ambos} da classe ambos: ${Object.entries(d).sort((p, q) => q[1] - p[1]).map(([k, n]) => `${k}=${n}`).join(', ')}; com palavra da lista: ${c((x) => x.s.classe === 'ambos' && x.s.lista.length > 0)}; com status vazio: ${c((x) => x.s.classe === 'ambos' && x.s.statusVazio)}`); }
  out('[4]   documentos que passam no eixo tipo_enunciado (extrato):');
  for (const x of com.filter(eT)) out(`        ${x.destino} :: ${x.tipo} -> ${x.tipoEnu} :: classe=${x.s.classe}`);
  out('[4]   documentos em E_LISTA (extrato):');
  for (const x of com.filter(eL)) out(`        ${x.destino} :: ${x.s.lista.join('+')} :: tipo=${x.tipo} :: ${x.valor}`);

  // 5. tipo_documento (secao 3 da entrega original)
  out('');
  const porTipo = {};
  for (const x of vivos) porTipo[x.tipo] = (porTipo[x.tipo] || 0) + 1;
  const tiposOrd = Object.entries(porTipo).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  out(`[5] tipo_documento distintos nos ${N}: ${tiposOrd.length} (a entrega original publicou 23; RC-T-133 achado 7 mediu 35)`);
  out(`[5]   fora do vocabulario de documentos.md: ${cont((x) => !x.tipoNoVocab)} documentos em ${new Set(vivos.filter((x) => !x.tipoNoVocab).map((x) => x.tipo)).size} tipos`);
  for (const [t, n] of tiposOrd) out(`[5]   ${String(n).padStart(4)}  ${t}${MAPA_TIPO[t] ? `  -> ${MAPA_TIPO[t]}` : ''}${docVocab.includes(t) ? '' : '  [FORA DO VOCABULARIO]'}`);
  const top7 = tiposOrd.slice(0, 7).reduce((a, [, n]) => a + n, 0);
  out(`[5]   sete tipos mais frequentes somam ${top7}; os outros ${tiposOrd.length - 7} tipos somam ${N - top7}`);
  out(`[5]   tipos da populacao presentes na tabela A6: ${tiposOrd.filter(([t]) => MAPA_TIPO[t]).length} de ${tiposOrd.length}`);

  // 6. proxy de prosa (A8), censo
  out('');
  const temPx = (x) => x.px.n > 0;
  out(`[6] PROXY LEXICO DE PROSA NO CORPO (A8), censo sobre ${com.length}: corpo com >=1 linha que casa: ${c(temPx)}; com zero: ${c((x) => !temPx(x))}`);
  out('[6]   classe x proxy (linhas: classe do cabecalho; colunas: corpo casa / nao casa)');
  for (const k of classes) out(`[6]     ${k.padEnd(12)} casa=${String(c((x) => x.s.classe === k && temPx(x))).padStart(4)}  nao_casa=${String(c((x) => x.s.classe === k && !temPx(x))).padStart(4)}`);

  // 7. amostra de 25 (A1, A9)
  out('');
  const idx = Array.from({ length: N_AMOSTRA }, (_, i) => Math.floor(i * ord.length / N_AMOSTRA));
  const amostra = idx.map((i) => ord[i]);
  const ordPt = [...destinos].sort((a, b) => a.localeCompare(b, 'pt'));
  const ordLc = [...destinos].sort((a, b) => a.localeCompare(b));
  const amPt = idx.map((i) => ordPt[i]), amLc = idx.map((i) => ordLc[i]);
  const iguais = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  out(`[7] AMOSTRA: indices floor(i*${ord.length}/${N_AMOSTRA}), i=0..24 = ${idx.join(',')}`);
  out(`[7]   comparador usado: Array.prototype.sort() padrao (unidade de codigo UTF-16)`);
  out(`[7]   os 25 destinos sob localeCompare('pt'): ${iguais(amostra, amPt) ? 'OS MESMOS 25' : `DIFEREM em ${amostra.filter((d) => !amPt.includes(d)).length} destinos`}; sob localeCompare(): ${iguais(amostra, amLc) ? 'OS MESMOS 25' : `DIFEREM em ${amostra.filter((d) => !amLc.includes(d)).length} destinos`}`);
  if (!iguais(amostra, amPt)) { out('[7]   conjunto sob localeCompare(pt):'); for (const d of amPt) out(`        ${d}${amostra.includes(d) ? '' : '   <- nao esta no conjunto do sort() padrao'}`); }
  const achaNove = (lista) => NOVE_RC.filter((n) => lista.some((d) => d.includes(n))).length;
  out(`[7]   nove nomes do achado 4 de RC-T-133 presentes: sort() padrao ${achaNove(amostra)} de 9; localeCompare('pt') ${achaNove(amPt)} de 9`);
  const porDestino = new Map(vivos.map((x) => [x.destino, x]));
  const am = amostra.map((d) => porDestino.get(d));
  const a = (f) => am.filter(f).length;
  const motivo = (x) => {
    const m = [];
    if (!x.s.eixoRigorLiteral) m.push(x.s.nulo ? 'rigor: linha declarada nula' : (x.s.marcadorRigor ? 'rigor: marcador sem R0-R4' : 'rigor: linha declarada sem R0-R4'));
    if (!x.s.eixoEstadoMapeia) {
      if (x.s.nulo) m.push('estado: linha declarada nula');
      else if (x.s.lista.length) m.push(`estado: ${x.s.lista.join('+')} esta na lista mas nao tem imagem em estado_epistemico`);
      else if (x.s.statusVazio) m.push('estado: marcador Status sem valor');
      else if (x.s.marcadorStatus) m.push('estado: Status com valor fora da lista da regra');
      else m.push('estado: sem marcador de status');
    }
    if (!x.eixoTipo) m.push(`tipo: ${x.tipo} nao determina tipo_enunciado`);
    m.push(x.px.n ? `proxy: ${x.px.n} linha(s) do corpo falam de rigor/status` : 'proxy: nenhuma linha do corpo casa');
    return m.join('; ');
  };
  out(`[7]   classe do cabecalho na amostra: ${classes.map((k) => `${k}=${a((x) => x.s.classe === k)}`).join(', ')}`);
  out(`[7]   sinal mecanico presente (classe != nada): ${fmtW(a((x) => x.s.classe !== 'nada'), am.length)}`);
  out(`[7]   sinal em ao menos um eixo (so_status+so_rigor+ambos): ${fmtW(a((x) => ['so_status', 'so_rigor', 'ambos'].includes(x.s.classe)), am.length)}`);
  out(`[7]   classe nada e proxy casa (sem sinal, corpo fala de rigor/status pelo proxy): ${fmtW(a((x) => x.s.classe === 'nada' && temPx(x)), am.length)}`);
  out(`[7]   classe nada e proxy nao casa: ${fmtW(a((x) => x.s.classe === 'nada' && !temPx(x)), am.length)}`);
  out(`[7]   amostra, classe x eixo tipo: ${classes.map((k) => `${k}: tipo=${a((x) => x.s.classe === k && eT(x))} sem_tipo=${a((x) => x.s.classe === k && !eT(x))}`).join('; ')}; so_status com valor=${a((x) => x.s.classe === 'so_status' && !x.s.statusVazio)} vazio=${a((x) => x.s.classe === 'so_status' && x.s.statusVazio)}`);
  out(`[7]   eixos na amostra: rigor literal=${a(eR)}; E_LISTA=${a(eL)}; E_MAPEIA=${a(eM)}; E_AMPLO=${a((x) => x.s.estadoAmplo)}; tipo=${a(eT)}`);
  out(`[7]   DERIVAVEL pela regra (conjuncao primaria): ${fmtW(a(conjP), am.length)}; conjuncao generosa: ${a(conjG)}`);
  out('[7]   proporcoes na amostra x no censo (mesma grandeza, para ver se a selecao sistematica representa):');
  out(`[7]     classe != nada: amostra ${pct(a((x) => x.s.classe !== 'nada'), am.length)} % x censo ${pct(com.length - nCl.nada, com.length)} %`);
  out(`[7]     classe nada com proxy: amostra ${pct(a((x) => x.s.classe === 'nada' && temPx(x)), am.length)} % x censo ${pct(c((x) => x.s.classe === 'nada' && temPx(x)), com.length)} %`);
  out(`[7]     classe nada sem proxy: amostra ${pct(a((x) => x.s.classe === 'nada' && !temPx(x)), am.length)} % x censo ${pct(c((x) => x.s.classe === 'nada' && !temPx(x)), com.length)} %`);
  const lab = (d) => d.split('/')[2];
  const labs = {};
  for (const x of vivos) { labs[lab(x.destino)] = labs[lab(x.destino)] || [0, 0]; labs[lab(x.destino)][0] += 1; }
  for (const x of am) labs[lab(x.destino)][1] += 1;
  out(`[7]   por pasta (populacao/amostra): ${Object.keys(labs).sort().map((k) => `${k}=${labs[k][0]}/${labs[k][1]}`).join(', ')}`);
  am.forEach((x, i) => out(`[7]   ${String(i).padStart(2)} idx=${String(idx[i]).padStart(3)} ${x.destino} :: ${x.s.classe} :: ${x.valor}`));
  am.forEach((x, i) => out(`[7p]  ${String(i).padStart(2)} ${x.destino.split('/').pop()} :: tipo=${x.tipo} :: proxy_linhas=${x.px.n} de ${x.corpoLinhas} :: 1a(l.${x.px.primeiraN})=${x.px.primeira}`));

  // 8. faixas do plano (regeneraveis por filtro sobre censo-374.csv)
  out('');
  out(`[8] FAIXAS (filtros sobre tabelas/censo-374.csv; soma = ${com.length})`);
  const faixas = [
    ['F0 derivavel pela regra (conj_primaria=1)', conjP],
    ['F1 classe=ambos e nao F0', (x) => x.s.classe === 'ambos' && !conjP(x)],
    ['F2 classe=so_rigor', (x) => x.s.classe === 'so_rigor' && !conjP(x)],
    ['F3 classe=so_status com valor (status_vazio=0)', (x) => x.s.classe === 'so_status' && !x.s.statusVazio && !conjP(x)],
    ['F4 classe=so_status sem valor (status_vazio=1)', (x) => x.s.classe === 'so_status' && x.s.statusVazio],
    ['F5 classe=outra_forma', (x) => x.s.classe === 'outra_forma'],
    ['F6 classe=nada e proxy_linhas>0', (x) => x.s.classe === 'nada' && temPx(x)],
    ['F7 classe=nada e proxy_linhas=0', (x) => x.s.classe === 'nada' && !temPx(x)],
  ];
  let somaF = 0;
  for (const [nome, f] of faixas) { const n = c(f); somaF += n; out(`[8]   ${nome}: ${n}  (${pct(n, com.length)} %)`); }
  out(`[8]   soma das faixas: ${somaF}`);

  // 10. EXPLORATORIA — definida DEPOIS de ver a saida da amostra (linhas [7p] 15, 19 e 20). NAO muda veredito.
  out('');
  out('[10] MEDICAO EXPLORATORIA, NAO PRE-REGISTRADA (definida depois de ver [7p]): o scanner congelado de hoje, rodado sobre o corpo verbatim, reescreveria a linha declarada?');
  const mesmo = (x) => x.rescanValor === x.valor;
  out(`[10]   linha que o scanner de hoje produziria == linha gravada no cabecalho: ${c(mesmo)} de ${com.length}; diferente: ${c((x) => !mesmo(x))}`);
  out(`[10]   cabecalho da classe nada em que o scanner de hoje acha >=1 declaracao no corpo: ${c((x) => x.s.classe === 'nada' && x.rescanN > 0)} de ${nCl.nada}`);
  out(`[10]   cabecalho nao nulo em que o scanner de hoje nao acha nada: ${c((x) => x.s.classe !== 'nada' && x.rescanN === 0)}`);
  out('[10]   matriz classe do cabecalho gravado (linhas) x classe da linha que o scanner de hoje produziria (colunas: ' + classes.join(', ') + ')');
  for (const k of classes) out(`[10]     ${k.padEnd(12)} ${classes.map((q) => String(c((x) => x.s.classe === k && x.rs.classe === q)).padStart(4)).join(' ')}`);
  out(`[10]   classes sob o scanner de hoje: ${classes.map((k) => `${k}=${c((x) => x.rs.classe === k)}`).join(', ')}`);
  const rR = (x) => x.rs.eixoRigorLiteral, rL = (x) => x.rs.eixoEstadoLista, rM = (x) => x.rs.eixoEstadoMapeia;
  out(`[10]   eixos sob o scanner de hoje: rigor literal=${c(rR)} (estrito ${c((x) => x.rs.eixoRigorEstrito)}); E_LISTA=${c(rL)}; E_MAPEIA=${c(rM)}; E_AMPLO=${c((x) => x.rs.estadoAmplo)}; tipo=${c(eT)} (o eixo tipo nao depende do scanner)`);
  out(`[10]   pares e conjuncoes sob o scanner de hoje: rigor&E_LISTA=${c((x) => rR(x) && rL(x))}; rigor&E_AMPLO=${c((x) => rR(x) && x.rs.estadoAmplo)}; rigor&tipo=${c((x) => rR(x) && eT(x))}; E_LISTA&tipo=${c((x) => rL(x) && eT(x))}; rigor&E_MAPEIA&tipo=${c((x) => rR(x) && rM(x) && eT(x))}; rigor&E_LISTA&tipo=${c((x) => rR(x) && rL(x) && eT(x))}`);
  out(`[10]   na amostra de 25: linha diferente da gravada: ${a((x) => !mesmo(x))}; classe nada com declaracao achada hoje: ${a((x) => x.s.classe === 'nada' && x.rescanN > 0)}; rigor literal sob o scanner de hoje: ${a(rR)}`);
  out('[10]   extrato: documentos de cabecalho nada com token R0-R4 na linha que o scanner de hoje produziria');
  for (const x of com.filter((y) => y.s.classe === 'nada' && rR(y))) out(`        ${x.destino} :: tipo=${x.tipo} :: ${x.rescanValor.slice(0, 220)}`);
  out('[10]   extrato: documentos que passariam em rigor literal E em tipo sob o scanner de hoje');
  for (const x of com.filter((y) => rR(y) && eT(y))) out(`        ${x.destino} :: ${x.tipo} -> ${x.tipoEnu} :: ${x.rescanValor.slice(0, 220)}`);

  // 9. CSVs
  const b01 = (v) => (v ? 1 : 0);
  const cab = ['indice_ordenado', 'destino', 'entidade', 'id', 'tipo_documento', 'tipo_no_vocabulario', 'n_linhas_declaradas', 'linha_declarada',
    'classe', 'marcador_status', 'status_vazio', 'niveis_rigor', 'marcador_rigor', 'palavras_lista', 'palavras_lista_estendida',
    'eixo_rigor_literal', 'eixo_rigor_estrito', 'eixo_estado_lista', 'eixo_estado_mapeia', 'estado_amplo', 'tipo_enunciado_A6', 'eixo_tipo',
    'conj_primaria', 'conj_generosa', 'tem_bloco', 'linha_igual_controle', 'corpo_linhas', 'proxy_linhas', 'proxy_primeira_n', 'proxy_primeira', 'na_amostra', 'bytes_blob', 'rescan_n', 'rescan_classe', 'rescan_niveis_rigor', 'rescan_linha'];
  const linhasCsv = [cab.join(';')];
  vivos.forEach((x, i) => {
    const s = x.s || {};
    linhasCsv.push([i, x.destino, x.entidade, x.id, x.tipo, b01(x.tipoNoVocab), x.nDecl, x.valor, s.classe || 'SEM_LINHA', b01(s.marcadorStatus), b01(s.statusVazio),
      (s.niveis || []).join('+'), b01(s.marcadorRigor), (s.lista || []).join('+'), (s.estendida || []).join('+'), b01(s.eixoRigorLiteral), b01(s.eixoRigorEstrito),
      b01(s.eixoEstadoLista), b01(s.eixoEstadoMapeia), b01(s.estadoAmplo), x.tipoEnu, b01(x.eixoTipo), b01(x.s && conjP(x)), b01(x.s && conjG(x)), b01(x.temBloco),
      b01(x.linhaIgualControle), x.corpoLinhas, x.px.n, x.px.primeiraN, x.px.primeira, b01(amostra.includes(x.destino)), x.bytes, x.rescanN, x.rs.classe, x.rs.niveis.join('+'), x.rescanValor].map(csv).join(';'));
  });
  gravar('censo-374.csv', `${linhasCsv.join('\n')}\n`);
  const cabA = ['i', 'indice_ordenado', 'destino', 'entidade', 'id', 'tipo_documento', 'linha_declarada', 'classe', 'eixo_rigor_literal', 'eixo_estado_lista',
    'eixo_estado_mapeia', 'estado_amplo', 'eixo_tipo', 'tipo_enunciado_A6', 'veredito', 'motivo', 'proxy_linhas', 'proxy_primeira_n', 'proxy_primeira'];
  const linhasA = [cabA.join(';')];
  am.forEach((x, i) => linhasA.push([i, idx[i], x.destino, x.entidade, x.id, x.tipo, x.valor, x.s.classe, b01(eR(x)), b01(eL(x)), b01(eM(x)), b01(x.s.estadoAmplo), b01(eT(x)), x.tipoEnu,
    conjP(x) ? 'derivavel' : 'exige_julgamento', motivo(x), x.px.n, x.px.primeiraN, x.px.primeira].map(csv).join(';')));
  gravar('amostra-25.csv', `${linhasA.join('\n')}\n`);
  out('');
  out(`[9] gravados: tabelas/censo-374.csv (${linhasCsv.length - 1} linhas de dados), tabelas/amostra-25.csv (${linhasA.length - 1} linhas de dados), tabelas/censo-saida.txt (esta saida)`);
  out(`[9] sha256 (LF) censo-374.csv: ${sha256(Buffer.from(`${linhasCsv.join('\n')}\n`, 'utf8'))}`);
  out(`[9] sha256 (LF) amostra-25.csv: ${sha256(Buffer.from(`${linhasA.join('\n')}\n`, 'utf8'))}`);
  gravar('censo-saida.txt', `${saida.join('\n')}\n`);
  return { N, nCl };
}

module.exports = { lerPropriedade, partes, sinais, proxyProsa, wilson, MAPA_TIPO, IMAGEM_ESTADO, COMMIT, CONTROLE, main };

if (require.main === module) main();
