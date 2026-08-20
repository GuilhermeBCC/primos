#!/usr/bin/env node
// T-084 — cruzamento numero x programa nas tabelas de C-012.
//
// Le SOMENTE arquivos congelados em research/tarefas/T-084/bundle/arquivos/.
// Nao acessa rede, nao le o repositorio fora do bundle, nao escreve fora de outbox/.
//
// Ordem de execucao (papel agente-cientifico §3: ground truth PRIMEIRO):
//   BLOCO 0  integridade  — sha256 de cada fonte contra prova-contexto.md
//   BLOCO 1  ground truth — crivo proprio conferido contra pi(x) tabelado
//   BLOCO 2  programas    — escala declarada e acumuladores declarados, lidos do fonte
//   BLOCO 3  tabelas      — numeros extraidos verbatim de :8-12 e :45-48
//   BLOCO 4  cruzamento   — cada linha das tabelas contra cada programa
//   BLOCO 5  clausulas    — as tres clausulas do criterio de morte
//
// Se BLOCO 0 ou BLOCO 1 falhar, o script aborta e NENHUM numero abaixo vale (§3).

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const BUNDLE = path.resolve(__dirname, '..', '..', 'bundle', 'arquivos');
const out = [];
const P = (s) => { const t = s === undefined ? '' : s; out.push(t); console.log(t); };

// ---------------------------------------------------------------------------
// BLOCO 0 — integridade
// ---------------------------------------------------------------------------
// sha256 esperados: bundle/prova-contexto.md, exceto os dois marcados (*), que
// estao em bundle/manifesto.md, secao "Fontes congeladas por copia direta".
const FONTES = {
  DOC16:  ['legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md',
           '26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae'],
  DOC14:  ['legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md',
           '3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8'],
  LOGBR:  ['legacy/brain/pesquisas/primos_curva_eliptica/LOG_PESQUISA.md',
           'f65578820a015a75f5fdba9f9ae80ecea0630929b538ab2d914f0ef4e3372821'],
  PREPR:  ['legacy/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md',
           '1cb0139d06fa6aad65565262851fd03428db5a42f83925e00e4cd4b072a69bb6'],
  FAST:   ['legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp',
           '4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e'],
  PSIE:   ['legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp',
           'b8b6ea9a7fea1113e893452096dfabfbfa4953be4da0093b7c819e30b45383ab'],
  DETR:   ['legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp',
           'f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210'],
  SCHOOF: ['legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_schoof.cpp',
           '81f8412f7dd1ae7dd36c7d2c1905ae72eb5320ecfdcb82ef27b6e1f503988b77'],
  GRH:    ['legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_elliptic_grh.cpp',
           '4f006615cd976d9921f0482895d4f96e685c9283b6cea9f4c1e18162d5c66bfa'],
  HECKE:  ['legacy/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js',
           '6ece5c5fdbe0206291c89f579e444fc106255be4f90aeca5b030a6d33bebc48f'],
  // (*) fora do digest automatico — UTF-16LE recusado pelo congelador (OP-098)
  SCHRES: ['legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_schoof_results.txt',
           '308f95bb599b3173876449f139862a9ee758b269963a2e3993b16624090c872a'],
  SCHU8:  ['montagem/m2_schoof_results.utf8.txt',
           '2da45341d9f3d5cc4ecbd48c1f13bbd6f8dae2503078928eff4f340920e16b3f'],
};

P('='.repeat(78));
P('BLOCO 0 - INTEGRIDADE DAS FONTES CONGELADAS (sha256)');
P('='.repeat(78));
P('');
P('rotulo   | bytes  | sha256(8) | esperado(8) | veredito');
P('---------|--------|-----------|-------------|---------');

const TXT = {};
let integridadeOk = true;
let nFontes = 0;
for (const rotulo of Object.keys(FONTES)) {
  const rel = FONTES[rotulo][0];
  const esperado = FONTES[rotulo][1];
  const abs = path.join(BUNDLE, rel);
  if (!fs.existsSync(abs)) {
    P(rotulo.padEnd(8) + ' | AUSENTE');
    integridadeOk = false;
    continue;
  }
  const buf = fs.readFileSync(abs);
  const got = crypto.createHash('sha256').update(buf).digest('hex');
  const ok = got === esperado;
  if (!ok) integridadeOk = false; else nFontes++;
  // m2_schoof_results.txt e UTF-16LE; os demais sao UTF-8.
  TXT[rotulo] = rotulo === 'SCHRES' ? buf.toString('utf16le') : buf.toString('utf8');
  P(rotulo.padEnd(8) + ' | ' + String(buf.length).padStart(6) + ' | ' + got.slice(0, 8) +
    '  | ' + esperado.slice(0, 8) + '    | ' + (ok ? 'OK' : 'DIVERGE'));
}
P('');

const gravar = () => fs.writeFileSync(
  path.resolve(__dirname, '..', 'tabelas', 'saida_medicao.txt'), out.join('\n') + '\n');

if (!integridadeOk) {
  P('ABORTADO: ao menos uma fonte diverge do digest. Nenhum numero abaixo vale.');
  gravar();
  process.exit(1);
}
P(nFontes + ' fontes conferidas, ' + nFontes + ' OK.');
P('');

const linhas = (k) => TXT[k].split(/\r?\n/);

// ---------------------------------------------------------------------------
// BLOCO 1 — ground truth (papel §3)
// ---------------------------------------------------------------------------
P('='.repeat(78));
P('BLOCO 1 - GROUND TRUTH: crivo proprio conferido contra pi(x) tabelado');
P('='.repeat(78));
P('');
P('Valores tabelados de pi(10^6) e pi(10^7): tabela do papel agente-cientifico §3');
P('(bundle/arquivos/research/governanca/papeis/agente-cientifico.md).');
P('O crivo abaixo e deste script; ele confere ANTES de qualquer atribuicao.');
P('');

const N = 10000000;
const t0 = Date.now();
const comp = new Uint8Array(N + 1);
comp[0] = 1; comp[1] = 1;
for (let i = 2; i * i <= N; i++) if (!comp[i]) for (let j = i * i; j <= N; j += i) comp[j] = 1;
let acumulado = 0;
const piDoCrivo = {};
for (let i = 2; i <= N; i++) {
  if (!comp[i]) acumulado++;
  if (i === 1000000 || i === 10000000) piDoCrivo[i] = acumulado;
}
const dtCrivo = (Date.now() - t0) / 1000;

const TABELADO = { 1000000: 78498, 10000000: 664579 };
let gtOk = true;
P('quantidade | esperado (tabela) | obtido (crivo deste script) | veredito');
P('-----------|-------------------|-----------------------------|---------');
for (const x of [1000000, 10000000]) {
  const ok = piDoCrivo[x] === TABELADO[x];
  if (!ok) gtOk = false;
  const nome = 'pi(10^' + Math.round(Math.log10(x)) + ')';
  P(nome.padEnd(10) + ' | ' + String(TABELADO[x]).padStart(17) + ' | ' +
    String(piDoCrivo[x]).padStart(27) + ' | ' + (ok ? 'OK' : 'FALHOU'));
}
P('');
P('crivo ate 10^7 em ' + dtCrivo.toFixed(1) + ' s (node ' + process.version + ', ' + process.platform + ')');
P('');
if (!gtOk) {
  P('ABORTADO: ground truth falhou. Nenhum numero abaixo vale (papel §3).');
  gravar();
  process.exit(1);
}

// pi(10^8) e pi(10^9) NAO sao recomputados aqui. Fonte declarada de cada um:
const PI = {
  '10^6': { valor: 78498,    fonte: 'crivo deste script (BLOCO 1)' },
  '10^7': { valor: 664579,   fonte: 'crivo deste script (BLOCO 1)' },
  '10^8': { valor: 5761455,  fonte: 'crivo de T-056/outbox/contador-primos.md, saida L128' },
  '10^9': { valor: 50847534, fonte: 'tabela do papel agente-cientifico §3 - NAO reconferido aqui' },
};
P('Escalas nao recomputadas por este script, e a fonte de cada uma:');
for (const k of Object.keys(PI)) {
  P('  pi(' + k + ') = ' + String(PI[k].valor).padStart(8) + '  <- ' + PI[k].fonte);
}
P('');

// ---------------------------------------------------------------------------
// BLOCO 2 — escala e quantidades declaradas por programa (lidas do fonte)
// ---------------------------------------------------------------------------
P('='.repeat(78));
P('BLOCO 2 - O QUE CADA PROGRAMA DECLARA (lido do fonte congelado)');
P('='.repeat(78));
P('');

// Marcadores procurados no TEXTO do fonte. Nenhum programa e compilado ou rodado.
const MARCA = {
  // c1 casa em DUAS grafias, e as duas estao documentadas porque a primeira versao
  // deste marcador so procurava a declaracao do acumulador e deu FALSO NEGATIVO em
  // m2_elliptic_grh.cpp, que declara "double S1 = 0, S2 = 0, S3 = 0;" (L98) sem
  // comentario por soma e so nomeia S1 no rotulo de saida (L197).
  //   forma A (declaracao):  double S1 = 0;  // Σ a_p
  //   forma B (rotulo):      θ (S1 = Σ a_p) = ...
  // O lookahead (?![·*\/]) impede que "Σ a_p·log p" ou "Σ a_p/√p" casem como S1.
  'S1 = Sigma a_p':           /S1\s*=\s*0;[^\n]*Σ\s*a_p(?![·*\/])|S1\s*=\s*Σ\s*a_p(?![·*\/])/,
  'psi_E = Sigma a_p log p':  /Σ\s*a_p[·*]log/,
  'S3 = Sigma a_p / sqrt p':  /Σ\s*a_p\s*\/\s*√/,
  'imprime R2':               /R²/,
  'imprime RAW e DETRENDED':  /DETRENDED/,
  'faz detrend (subtrai mu)': /mu\s*\*|mu_total|Drift μ/,
  'le escala de argv':        /argc\s*>\s*1/,
};

const PROGRAMAS = [
  { rotulo: 'm2_ec_detrended.cpp', k: 'DETR',   re: /const\s+int\s+MAX_P\s*=\s*(\d+)/ },
  { rotulo: 'm2_ec_fast.cpp',      k: 'FAST',   re: /const\s+i64\s+MAX_P\s*=\s*(\d+)LL/ },
  { rotulo: 'm2_ec_psiE.cpp',      k: 'PSIE',   re: /i64\s+MAX_P\s*=\s*(\d+)LL/ },
  { rotulo: 'm2_schoof.cpp',       k: 'SCHOOF', re: /const\s+i64\s+MAX_P\s*=\s*(\d+)/ },
  { rotulo: 'm2_elliptic_grh.cpp', k: 'GRH',    re: /int\s+LIMIT\s*=\s*(\d+)/ },
  { rotulo: 'hecke_ap.js',         k: 'HECKE',  re: /const\s+LIMIT\s*=\s*(\d+)n/ },
];

const perfil = {};
P('programa             | linha | constante de escala   | pi(escala)  | grafia');
P('---------------------|-------|-----------------------|-------------|--------');
for (const prog of PROGRAMAS) {
  const ls = linhas(prog.k);
  let nlin = null, teto = null;
  for (let i = 0; i < ls.length; i++) {
    const m = ls[i].match(prog.re);
    if (m) { nlin = i + 1; teto = Number(m[1]); break; }
  }
  const lg = teto ? Math.log10(teto) : null;
  const expo = (lg !== null && lg % 1 === 0) ? '10^' + lg : null;
  const piv = (expo && PI[expo]) ? PI[expo].valor : null;
  const grafia = piv ? (piv >= 1e6 ? (piv / 1e6).toFixed(2) + 'M' : Math.round(piv / 1000) + 'K') : '-';
  perfil[prog.rotulo] = { teto: teto, nlin: nlin, expo: expo, pi: piv, k: prog.k };
  P(prog.rotulo.padEnd(20) + ' | L' + String(nlin).padStart(4) + ' | ' +
    String(teto).padStart(21) + ' | ' + String(piv === null ? '-' : piv).padStart(11) + ' | ' + grafia);
}
P('');
P('Quantidades que cada programa declara no fonte (X = presente, . = ausente):');
P('');
const cols = Object.keys(MARCA);
for (let ci = 0; ci < cols.length; ci++) P('  col ' + (ci + 1) + ' = ' + cols[ci]);
P('');
P('programa             | ' + cols.map((_, i) => ('c' + (i + 1)).padEnd(4)).join('| '));
P('---------------------|' + cols.map(() => '-----').join('|'));
for (const prog of PROGRAMAS) {
  const txt = TXT[prog.k];
  const marcas = {};
  for (const c of cols) marcas[c] = MARCA[c].test(txt);
  perfil[prog.rotulo].marcas = marcas;
  P(prog.rotulo.padEnd(20) + ' | ' + cols.map((c) => (marcas[c] ? 'X' : '.').padEnd(4)).join('| '));
}
P('');

// ---------------------------------------------------------------------------
// BLOCO 3 — numeros das duas tabelas, verbatim
// ---------------------------------------------------------------------------
P('='.repeat(78));
P('BLOCO 3 - NUMEROS DAS TABELAS DE :8-12 E :45-48, VERBATIM');
P('='.repeat(78));
P('');
const L16 = linhas('DOC16');
P('Cabecalho do experimento da 1a tabela:');
P('  :4  ' + L16[3]);
P('');
P('Tabela 1 (:8-12) - verbatim:');
for (let i = 8; i <= 12; i++) P('  :' + String(i).padStart(2) + ' ' + L16[i - 1]);
P('');
P('Tabela 2 (:45-48) - verbatim:');
for (let i = 45; i <= 48; i++) P('  :' + String(i).padStart(2) + ' ' + L16[i - 1]);
P('');

const numerosDaTabela = [];
for (const faixa of [[8, 12], [45, 48]]) {
  for (let i = faixa[0]; i <= faixa[1]; i++) {
    const linha = L16[i - 1];
    if (/^\|[\s:|-]+\|$/.test(linha)) continue; // separador markdown
    const ms = linha.match(/\d+\.?\d*[MK]?/g) || [];
    for (const tok of ms) numerosDaTabela.push({ linha: i, token: tok, texto: linha });
  }
}
// A extracao acima e deliberadamente crua: pega TODO digito da linha. Isso faz
// entrar o "2" de "m2_ec_fast" e o "3" e o "2" de "X^{3/2}", que nao sao dados
// medidos. Sao classificados como fragmento e contados a parte, em vez de
// filtrados em silencio: a contagem bruta e a filtrada ficam as duas na saida.
const especie = (t, texto) => {
  if (/[MK]$/.test(t)) return 'contagem de primos (escala)';
  if (t === '0.9999') return 'R2 (qualidade do ajuste)';
  if (t === '2' && /m2_/.test(texto)) return 'fragmento do nome "m2_..." - nao e dado';
  if (/^[23]$/.test(t) && /X\^\{3\/2\}/.test(texto)) return 'fragmento do expoente X^{3/2} - nao e dado';
  const v = Number(t);
  if (v > 0.4 && v < 2.0) return 'theta (expoente)';
  return 'outro';
};
const ehDado = (n) => !/nao e dado/.test(especie(n.token, n.texto));
P('Numeros extraidos das duas tabelas: ' + numerosDaTabela.length +
  ' brutos, ' + numerosDaTabela.filter(ehDado).length + ' apos remover fragmentos');
P('(o cabecalho :4 e contado a parte)');
P('');
P('linha | token   | especie');
P('------|---------|--------');
for (const n of numerosDaTabela) {
  P(':' + String(n.linha).padStart(4) + ' | ' + n.token.padEnd(7) + ' | ' + especie(n.token, n.texto));
}
P('');

// ---------------------------------------------------------------------------
// BLOCO 4 — cruzamento
// ---------------------------------------------------------------------------
P('='.repeat(78));
P('BLOCO 4 - CRUZAMENTO: cada linha das tabelas contra a escala e as');
P('          quantidades declaradas de cada programa');
P('='.repeat(78));
P('');
P('Regra do cruzamento, declarada ANTES de aplicar:');
P('  (i)   a escala da linha tem de bater com pi(MAX_P) declarado do programa;');
P('  (ii)  a quantidade da linha tem de ser uma que o programa declara acumular;');
P('  (iii) se a linha traz R2, so casa com programa que imprime R2.');
P('  Uma linha "sobra para m2_ec_detrended.cpp" se e so se (i),(ii),(iii) casarem');
P('  com ele e NAO casarem com m2_ec_fast.cpp nem com m2_ec_psiE.cpp.');
P('');

const escalaDe = (r) => perfil[r].pi;
const LINHAS_ALVO = [
  { l: 10, q: 'S1 = Sigma a_p',          theta: '1.423', r2: '0.9999', escala: escalaDe('m2_ec_psiE.cpp'), origemEscala: ':4 "5.76M primos ate 10^8"' },
  { l: 11, q: 'psi_E = Sigma a_p log p', theta: '1.500', r2: '0.9999', escala: escalaDe('m2_ec_psiE.cpp'), origemEscala: ':4 "5.76M primos ate 10^8"' },
  { l: 12, q: 'S3 = Sigma a_p / sqrt p', theta: '0.918', r2: '0.9999', escala: escalaDe('m2_ec_psiE.cpp'), origemEscala: ':4 "5.76M primos ate 10^8"' },
  { l: 47, q: 'S3 = Sigma a_p / sqrt p', theta: '1.10',  r2: null,     escala: 50847534, origemEscala: 'a propria linha: "50.8M"' },
  { l: 48, q: 'psi_E = Sigma a_p log p', theta: '1.50',  r2: null,     escala: 5761455,  origemEscala: 'a propria linha: "5.7M"' },
];

const CANDIDATOS = ['m2_ec_detrended.cpp', 'm2_ec_fast.cpp', 'm2_ec_psiE.cpp'];
const veredito = [];
P('linha | quantidade               | escala   | detrend | fast | psiE | atribuida a');
P('------|--------------------------|----------|---------|------|------|------------');
for (const alvo of LINHAS_ALVO) {
  const casa = {};
  for (const c of CANDIDATOS) {
    const p = perfil[c];
    const escalaBate = p.pi === alvo.escala;
    const quantidadeBate = !!p.marcas[alvo.q];
    const r2Bate = alvo.r2 === null ? true : !!p.marcas['imprime R2'];
    casa[c] = escalaBate && quantidadeBate && r2Bate;
  }
  const vencedores = CANDIDATOS.filter((c) => casa[c]);
  const atrib = vencedores.length === 1 ? vencedores[0]
    : vencedores.length === 0 ? 'NENHUM' : vencedores.join(' + ');
  veredito.push({ linha: alvo.l, atribuida: atrib, casa: casa });
  const mk = (c) => (casa[c] ? 'CASA' : 'nao');
  P(':' + String(alvo.l).padStart(4) + ' | ' + alvo.q.padEnd(24) + ' | ' +
    String(alvo.escala).padStart(8) + ' | ' + mk('m2_ec_detrended.cpp').padEnd(7) + ' | ' +
    mk('m2_ec_fast.cpp').padEnd(4) + ' | ' + mk('m2_ec_psiE.cpp').padEnd(4) + ' | ' + atrib);
}
P('');
P('Origem da escala de cada linha (nenhuma foi inferida por proximidade):');
for (const a of LINHAS_ALVO) P('  :' + String(a.l).padStart(2) + ' <- ' + a.origemEscala);
P('');
const sobramParaDetrended = veredito.filter((v) => v.casa['m2_ec_detrended.cpp']);
const semDono = veredito.filter((v) => v.atribuida === 'NENHUM');
P('Linhas que casam com m2_ec_detrended.cpp: ' + sobramParaDetrended.length);
P('Linhas sem nenhum dono entre os tres:     ' + semDono.length);
P('');
P('Controle - por que m2_ec_detrended.cpp nao casa com nenhuma:');
P('  escala declarada dele .......... pi(10^7) = ' + perfil['m2_ec_detrended.cpp'].pi +
  '  (' + perfil['m2_ec_detrended.cpp'].teto + ', L' + perfil['m2_ec_detrended.cpp'].nlin + ')');
P('  escalas presentes nas tabelas .. ' +
  Array.from(new Set(LINHAS_ALVO.map((a) => a.escala))).join(', '));
P('  a escala 664579 aparece nas tabelas? ' +
  (LINHAS_ALVO.some((a) => a.escala === 664579) ? 'SIM' : 'NAO'));
P('');

// ---------------------------------------------------------------------------
// BLOCO 5 — as tres clausulas do criterio de morte
// ---------------------------------------------------------------------------
P('='.repeat(78));
P('BLOCO 5 - CLAUSULAS DO CRITERIO DE MORTE PRE-REGISTRADO');
P('='.repeat(78));
P('');

const todasCasamFastOuPsiE = veredito.every((v) => v.casa['m2_ec_fast.cpp'] || v.casa['m2_ec_psiE.cpp']);
const c1 = todasCasamFastOuPsiE && sobramParaDetrended.length === 0;
P('CLAUSULA 1 - "morre se toda linha casar com m2_ec_fast.cpp ou m2_ec_psiE.cpp');
P('              e nenhuma sobrar para m2_ec_detrended.cpp"');
P('  toda linha casa com fast ou psiE .... ' + (todasCasamFastOuPsiE ? 'SIM' : 'NAO'));
P('  linhas que sobram para detrended ..... ' + sobramParaDetrended.length);
P('  >> CLAUSULA 1: ' + (c1 ? 'DISPARA' : 'nao dispara'));
P('');

P('CLAUSULA 2 - "morre tambem se pi(10^7) = 664579 aparecer em alguma linha"');
P('  Entregue nas DUAS leituras, conforme bundle/instrucoes.md, Conflito 2.');
P('  As duas sao reportadas: nenhuma foi escolhida depois de ver o resultado.');
P('');

// Leitura A: literal, no escopo declarado (as duas tabelas do doc de 16/mai).
const escopoDeclarado = [];
for (const faixa of [[8, 12], [45, 48]]) {
  for (let i = faixa[0]; i <= faixa[1]; i++) escopoDeclarado.push({ l: i, t: L16[i - 1] });
}
const achadosA = escopoDeclarado.filter((r) => /664579/.test(r.t));
P('  LEITURA A - literal "664579", so nas tabelas de :8-12 e :45-48:');
P('    linhas varridas: ' + escopoDeclarado.length + '   ocorrencias: ' + achadosA.length);
P('    >> ' + (achadosA.length > 0 ? 'DISPARA' : 'nao dispara'));
const achadosDocInteiro = L16.map((t, i) => ({ l: i + 1, t: t }))
  .filter((r) => /664579|664K|10M|0\.96/.test(r.t));
P('    controle - "664579|664K|10M|0.96" no documento base INTEIRO (68 linhas): ' +
  achadosDocInteiro.length + ' linha(s)');
P('');

// Leitura B: por atribuicao, em todos os documentos congelados, com o dono nomeado.
P('  LEITURA B - a quantidade pi(10^7), em qualquer grafia ("664579", "664K",');
P('              "10M primos", "(10M)", "10^7 primos"), em qualquer documento');
P('              congelado, E atribuida a um programa pela linha ou pelo bloco:');
P('');
const DOCS = {
  DOC16: 'resultados_m2_ec_2026-05-16.md',
  DOC14: 'resultados_m2_ec_2026-05-14.md',
  LOGBR: 'LOG_PESQUISA.md (brain)',
  PREPR: 'PREPRINT_SCHOOF_M2.md',
  SCHU8: 'm2_schoof_results.utf8.txt (*)',
};
const GRAFIA = /664579|664K|10M primos|\(10M\)|10⁷ primos/;
P('  documento                       | linha | grafia   | programa nomeado');
P('  --------------------------------|-------|----------|-----------------');
const ocorrenciasB = [];
for (const k of Object.keys(DOCS)) {
  const nome = DOCS[k];
  const ls = linhas(k);
  for (let i = 0; i < ls.length; i++) {
    if (!GRAFIA.test(ls[i])) continue;
    const g = ls[i].match(GRAFIA)[0];
    // Dono, em tres niveis, do mais forte ao mais fraco:
    //   (1) programa nomeado na PROPRIA linha;
    //   (2) programa nomeado no bloco de ate 6 linhas acima (banner de saida);
    //   (3) o arquivo inteiro E a saida de um programa (log de corrida).
    // O nivel (3) existe porque a primeira versao deixou 664579 de
    // m2_schoof_results.utf8.txt:89 e :91 como "NAO NOMEADO": a janela de 6 linhas
    // nao alcanca o banner da linha 2, e o arquivo inteiro e a corrida do m2_schoof.
    const janela = ls.slice(Math.max(0, i - 6), i + 1).join(' | ');
    let dono = 'NAO NOMEADO';
    if (/m2_ec_detrended/.test(ls[i]) || /detrended,\s*664K/.test(ls[i])) dono = 'm2_ec_detrended.cpp';
    else if (/funcao_L_v2/.test(ls[i])) dono = 'funcao_L_v2.cpp';
    else if (/m2_ec_fast/.test(ls[i])) dono = 'm2_ec_fast.cpp';
    else if (/m2_elliptic_grh/.test(ls[i])) dono = 'm2_elliptic_grh.cpp';
    else if (/m2_schoof|SCHOOF/i.test(janela)) dono = 'm2_schoof (banner do bloco)';
    else if (k === 'SCHU8') dono = 'm2_schoof (log da corrida inteiro)';
    ocorrenciasB.push({ doc: nome, linha: i + 1, grafia: g, dono: dono });
    P('  ' + nome.padEnd(31) + ' | ' + String(i + 1).padStart(5) + ' | ' +
      g.padEnd(8) + ' | ' + dono);
  }
}
const atribDetr = ocorrenciasB.filter((o) => o.dono === 'm2_ec_detrended.cpp');
const noDocBase = atribDetr.filter((o) => o.doc === 'resultados_m2_ec_2026-05-16.md');
const literal664579 = ocorrenciasB.filter((o) => o.grafia === '664579');
P('');
P('    ocorrencias da quantidade no corpus congelado ......... ' + ocorrenciasB.length);
P('    delas, atribuidas a m2_ec_detrended.cpp .............. ' + atribDetr.length);
P('    delas, dentro do documento base de C-012 ............. ' + noDocBase.length);
P('    ocorrencias do literal "664579" ...................... ' + literal664579.length +
  (literal664579.length ? ', dono: ' + literal664579.map((o) => o.dono).join('; ') : ''));
P('    >> ' + (noDocBase.length > 0 ? 'DISPARA' : 'nao dispara') +
  ' (o escopo que a clausula 1 declara e o documento base)');
P('');

const tresArquivos = ['m2_ec_detrended.cpp', 'm2_ec_fast.cpp', 'm2_ec_psiE.cpp'];
const existem = tresArquivos.map((r) => ({
  r: r, ok: fs.existsSync(path.join(BUNDLE, FONTES[perfil[r].k][0])),
}));
const c3 = existem.some((e) => !e.ok);
P('CLAUSULA 3 - "morre ainda se os tres arquivos nao existirem mais no repositorio"');
for (const e of existem) {
  P('  ' + e.r.padEnd(20) + (e.ok ? 'existe, sha256 conferido no BLOCO 0' : 'AUSENTE'));
}
P('  >> CLAUSULA 3: ' + (c3 ? 'DISPARA' : 'nao dispara'));
P('');
const morreu = c1 || achadosA.length > 0 || noDocBase.length > 0 || c3;
P('-'.repeat(78));
P('VEREDITO DO CRITERIO DE MORTE: ' + (morreu ? 'MORREU' : 'sobreviveu'));
P('  clausula 1 (nenhuma linha sobra) ........... ' + (c1 ? 'DISPARA' : 'nao'));
P('  clausula 2 leitura A (literal no escopo) ... ' + (achadosA.length > 0 ? 'DISPARA' : 'nao'));
P('  clausula 2 leitura B (por atribuicao) ...... ' + (noDocBase.length > 0 ? 'DISPARA' : 'nao'));
P('  clausula 3 (arquivos sumiram) .............. ' + (c3 ? 'DISPARA' : 'nao'));
P('-'.repeat(78));
P('');
P('(*) m2_schoof_results.utf8.txt e artefato de conversao da montagem, fora do');
P('    digest automatico; sha256 no BLOCO 0 e em bundle/manifesto.md.');
P('');
P('Nenhum programa .cpp foi compilado ou executado por este script. Toda leitura');
P('acima e de TEXTO do fonte congelado. Nenhum numero novo de especie estatistica');
P('foi produzido (bundle/instrucoes.md, secao "Modelo nulo").');

gravar();
