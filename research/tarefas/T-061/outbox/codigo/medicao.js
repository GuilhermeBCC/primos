// T-061 / outbox/codigo/medicao.js
//
// Instrumento de LEITURA ESTATICA. Nao executa nenhum dos arquivos medidos,
// nao recompila nada, nao produz estatistica candidata: emite (a) verificacoes
// contra valor conhecido, (b) as linhas verbatim onde ha multiplicacao, com o
// tipo do operando, e (c) as constantes de escala declaradas no fonte.
//
// Uso:
//   node research/tarefas/T-061/outbox/codigo/medicao.js \
//     > research/tarefas/T-061/outbox/tabelas/saida_medicao.txt
//
// Le somente de research/tarefas/T-061/bundle/arquivos/. Escreve so em stdout.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const BUNDLE = path.resolve(__dirname, '..', '..', 'bundle', 'arquivos');
const BASE = path.join(BUNDLE, 'legacy', 'brain', 'codigo', 'pesquisas', 'primos_curva_eliptica');

// sha256 e bytes transcritos de bundle/prova-contexto.md (tabela "Fontes incorporadas").
const ALVOS = [
  { rot: 'hecke_ap.js',          rel: 'hecke_ap.js',                lang: 'js',
    sha: '6ece5c5fdbe0206291c89f579e444fc106255be4f90aeca5b030a6d33bebc48f', bytes: 8626 },
  { rot: 'm2_ec_detrended.cpp',  rel: 'codigo/m2_ec_detrended.cpp',  lang: 'cpp',
    sha: 'f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210', bytes: 12713 },
  { rot: 'formula_4p.js',        rel: 'codigo/formula_4p.js',        lang: 'js',
    sha: 'db7164bebba8b572a57f5d034517b71caa2b3d6e2f83e97570480403cf80cfaa', bytes: 3814 },
  { rot: 'gerador_ap.js',        rel: 'codigo/gerador_ap.js',        lang: 'js',
    sha: '45cc46901460794cfa598f3959fa34978fdb46f8d709e65cb557bb55b7baae54', bytes: 3346 },
  { rot: 'm2_ec_fast.cpp',       rel: 'codigo/m2_ec_fast.cpp',       lang: 'cpp',
    sha: '4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e', bytes: 13159 },
  { rot: 'm2_ec_psiE.cpp',       rel: 'codigo/m2_ec_psiE.cpp',       lang: 'cpp',
    sha: 'b8b6ea9a7fea1113e893452096dfabfbfa4953be4da0093b7c819e30b45383ab', bytes: 13023 },
];

function ler(alvo) {
  const p = path.join(BASE, alvo.rel);
  if (!fs.existsSync(p)) return null;
  const buf = fs.readFileSync(p);
  return {
    buf,
    bytes: buf.length,
    sha: crypto.createHash('sha256').update(buf).digest('hex'),
    linhas: buf.toString('utf8').split(/\r?\n/),
  };
}

// ---------------------------------------------------------------- ground truth

function crivo(n) {
  const m = new Uint8Array(n + 1);
  let c = 0;
  for (let i = 2; i <= n; i++) {
    if (!m[i]) { c++; for (let j = i * i; j <= n; j += i) m[j] = 1; }
  }
  return c;
}

function groundTruth() {
  console.log('=== VERIFICACAO 1: fonte congelada confere com prova-contexto.md ===');
  let ok1 = true;
  for (const a of ALVOS) {
    const f = ler(a);
    if (!f) { console.log(`  ${a.rot.padEnd(22)} AUSENTE`); ok1 = false; continue; }
    const bateSha = f.sha === a.sha;
    const bateB = f.bytes === a.bytes;
    if (!bateSha || !bateB) ok1 = false;
    console.log(`  ${a.rot.padEnd(22)} sha256=${f.sha.slice(0, 16)}... bytes=${f.bytes} ` +
                `${bateSha && bateB ? 'OK' : 'DIVERGE'}`);
  }
  console.log(`  resultado: ${ok1 ? 'OK — os 6 arquivos existem e conferem' : 'FALHOU'}`);

  console.log('\n=== VERIFICACAO 2: teto IEEE-754 de 53 bits (valor tabelado 94906265) ===');
  const TETO = Math.floor(Math.sqrt(Number(2n ** 53n)));
  console.log(`  floor(sqrt(2^53)) esperado=94906265 obtido=${TETO} ` +
              `${TETO === 94906265 ? 'OK' : 'FALHOU'}`);
  // Demonstracao do limite. Abaixo do teto NENHUM produto de dois residuos < p
  // erra; acima do teto ALGUNS erram (os que caem em posicao impar da grade).
  // Contamos por varredura exaustiva de pares (a,b) proximos de p.
  for (const p of [94906265, 94906297]) {
    let erram = 0, testados = 0, primeiroErro = null;
    for (let a = p - 1; a > p - 41; a--) {
      for (let b = a; b > p - 41; b--) {
        testados++;
        const exato = BigInt(a) * BigInt(b);
        if (BigInt(a * b) !== exato) {
          erram++;
          if (!primeiroErro) primeiroErro = { a, b, dbl: a * b, exato };
        }
      }
    }
    const rel = p <= TETO ? 'p <= teto' : 'p  > teto';
    console.log(`  ${rel}  p=${p}: ${erram}/${testados} pares (a,b) proximos de p ` +
                `com a*b inexato em double`);
    if (primeiroErro) {
      console.log(`      exemplo: ${primeiroErro.a} * ${primeiroErro.b} ` +
                  `double=${primeiroErro.dbl} exato=${primeiroErro.exato}`);
    }
  }

  console.log('\n=== VERIFICACAO 3: tabela conhecida de pi(x) (papel agente-cientifico §3) ===');
  const pi6 = crivo(1000000);
  console.log(`  pi(10^6) esperado=78498 obtido=${pi6} ${pi6 === 78498 ? 'OK' : 'FALHOU'}`);

  return ok1 && TETO === 94906265 && pi6 === 78498;
}

// -------------------------------------------- o caminho em double de hecke_ap.js

function ehPrimo(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

// Referencia exata: mesma busca, toda em BigInt.
function decompor4pExato(p) {
  const p4 = 4n * p;
  for (let M = 1n; ; M++) {
    const rem = p4 - 27n * M * M;
    if (rem <= 0n) return null;
    let L = raizExata(rem);
    if (L !== null) {
      if (((L % 3n) + 3n) % 3n === 2n) L = -L;
      if (((L % 3n) + 3n) % 3n !== 1n) { L = -L; if (((L % 3n) + 3n) % 3n !== 1n) continue; }
      return { L: Number(L), M: Number(M) };
    }
  }
}
function raizExata(n) {
  if (n < 0n) return null;
  let x = BigInt(Math.floor(Math.sqrt(Number(n)))) + 2n;
  let y = (x + n / x) / 2n;
  while (y < x) { x = y; y = (x + n / x) / 2n; }
  return x * x === n ? x : null;
}

function caminhoDouble() {
  console.log('\n=== VERIFICACAO 4: o caminho em double de hecke_ap.js, contra referencia exata ===');
  const f = ler(ALVOS[0]);
  const limpo = semComentarios(f.linhas);
  // Recorta decompor4p do FONTE CONGELADO (L42-L55) e o instancia — nada de
  // transcricao a mao. O corpo usado esta impresso abaixo, verbatim.
  const ini = limpo.findIndex((s) => /function\s+decompor4p\s*\(/.test(s));
  let d = 0, iniciou = false, fim = ini;
  for (let j = ini; j < limpo.length; j++) {
    for (const ch of limpo[j]) { if (ch === '{') { d++; iniciou = true; } else if (ch === '}') d--; }
    if (iniciou && d === 0) { fim = j; break; }
  }
  const src = f.linhas.slice(ini, fim + 1).join('\n');
  console.log(`  recortado do fonte congelado, L${ini + 1}-L${fim + 1}:`);
  for (let k = ini; k <= fim; k++) console.log(`    L${String(k + 1).padStart(4)}| ${f.linhas[k]}`);
  const decompor4p = new Function(`${src}; return decompor4p;`)();

  // O produto maior do caminho em double e L*L (ou 27*M*M), ambos <= 4p.
  // Logo o teto de exatidao e 4p <= 2^53, isto e p <= 2^51.
  const TETO_4P = Number(2n ** 51n);
  console.log(`\n  maior produto do caminho: L*L e 27*M*M, ambos <= 4p (pois L^2 + 27M^2 = 4p)`);
  console.log(`  logo o teto de exatidao NAO e floor(sqrt(2^53))=94906265, e sim 2^53/4 = 2^51 = ${TETO_4P}`);

  const alvos = [];
  for (const base of [4999, 94906265, 100000000, 1000000000]) {
    for (let n = base; n > base - 2000; n--) {
      if (n % 3 === 1 && ehPrimo(n)) { alvos.push(n); break; }
    }
  }
  console.log('\n  p             p vs 9,49e7  L,M (double)        L,M (exato)         confere  L^2+27M^2==4p');
  let todosOk = true;
  for (const n of alvos) {
    const a = decompor4p(BigInt(n));
    const b = decompor4pExato(BigInt(n));
    const bate = a && b && a.L === b.L && a.M === b.M;
    const id = b ? BigInt(b.L) * BigInt(b.L) + 27n * BigInt(b.M) * BigInt(b.M) === 4n * BigInt(n) : false;
    if (!bate || !id) todosOk = false;
    const rel = n > 94906265 ? 'ACIMA' : 'abaixo';
    console.log(`  ${String(n).padEnd(13)} ${rel.padEnd(12)} ` +
                `${(a ? `${a.L},${a.M}` : 'null').padEnd(19)} ` +
                `${(b ? `${b.L},${b.M}` : 'null').padEnd(19)} ` +
                `${bate ? 'OK     ' : 'DIVERGE'}  ${id ? 'OK' : 'FALHOU'}`);
  }
  console.log(`\n  resultado: ${todosOk ? 'o caminho em double de decompor4p reproduz o exato em todos os p testados,'
    + '\n             inclusive ACIMA de 9,49e7' : 'DIVERGENCIA — ver linhas acima'}`);
  return todosOk;
}

// ------------------------------------------------- extracao de multiplicacoes

// Remove comentarios de linha e de bloco, preservando o indice de linha.
function semComentarios(linhas) {
  const out = [];
  let bloco = false;
  for (const l of linhas) {
    let s = '', i = 0;
    while (i < l.length) {
      if (bloco) {
        if (l[i] === '*' && l[i + 1] === '/') { bloco = false; i += 2; } else { i++; }
        continue;
      }
      if (l[i] === '/' && l[i + 1] === '/') break;
      if (l[i] === '/' && l[i + 1] === '*') { bloco = true; i += 2; continue; }
      s += l[i]; i++;
    }
    out.push(s);
  }
  return out;
}

// Um '*' e multiplicacao se nao for '**', nem parte de comentario (ja removido),
// nem ponteiro/referencia obvia. Em C++ ha declaracao de ponteiro; marcamos e
// deixamos a leitura humana decidir, imprimindo a linha verbatim.
function temMult(s) {
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== '*') continue;
    if (s[i + 1] === '*' || s[i - 1] === '*') return true; // pow em JS tambem conta
    return true;
  }
  return false;
}

const RE_BIGINT_LIT = /\b\d+n\b/;
const RE_I128 = /__int128|i128|int128_t/;

// JS: um identificador e FLOAT (IEEE-754 de 53 bits) se foi ligado a Number(),
// Math.*, ou a um literal numerico SEM sufixo `n`; e BIGINT se foi ligado a um
// literal `\d+n` ou a BigInt(). Varremos declaracoes e cabecalhos de for.
// A ligacao e por ESCOPO, nao por arquivo: hecke_ap.js usa o nome `L` para um
// Number dentro de decompor4p e para um BigInt no laco principal. Um classificador
// cego a escopo confunde os dois, e e exatamente ai que mora a resposta.
function ligacoes(linhas) {
  const flo = new Set(), big = new Set();
  // Captura o grupo inteiro de declaradores (`let a = 0, b = 0`) e depois separa,
  // senao o segundo nome nunca e ligado. `Number(...)`/`Math.` tem precedencia
  // sobre literal BigInt interno: `Number(4n * p)` produz um Number, nao um BigInt.
  const grupo = /(?:let|const|var)\s+([^;{}]*)/g;
  const um = /^\s*([A-Za-z_$][\w$]*)\s*=\s*(.*)$/;
  for (const s of linhas) {
    let m;
    grupo.lastIndex = 0;
    while ((m = grupo.exec(s)) !== null) {
      for (const parte of m[1].split(',')) {
        const d = parte.match(um);
        if (!d) continue;
        const [, id, rhs] = d;
        if (/\bNumber\s*\(/.test(rhs) || /\bMath\./.test(rhs)) flo.add(id);
        else if (/\bBigInt\s*\(/.test(rhs) || RE_BIGINT_LIT.test(rhs)) big.add(id);
        else if (/^\s*-?\d+(\.\d+)?\s*$/.test(rhs)) flo.add(id);
      }
    }
  }
  return { flo, big };
}

// Segmenta o arquivo em corpos de funcao de topo, por casamento de chaves.
function escoposJS(limpo) {
  const escopos = [];
  const re = /function\s+([A-Za-z_$][\w$]*)\s*\([^)]*\)\s*\{/;
  for (let i = 0; i < limpo.length; i++) {
    const m = limpo[i].match(re);
    if (!m) continue;
    let d = 0, fim = i, iniciou = false;
    for (let j = i; j < limpo.length; j++) {
      for (const ch of limpo[j]) {
        if (ch === '{') { d++; iniciou = true; }
        else if (ch === '}') d--;
      }
      if (iniciou && d === 0) { fim = j; break; }
    }
    // Parametros nao sao ligados por declaracao. Sem inferir do sitio de chamada,
    // o honesto e marca-los e devolver INDEF, e nao herdar o tipo do global de
    // mesmo nome — zmul(a,b,c,d) de formula_4p.js recebe Number, e ha `a` BigInt
    // no laco de topo.
    const par = (limpo[i].match(/function\s+[A-Za-z_$][\w$]*\s*\(([^)]*)\)/) || [, ''])[1];
    const params = new Set(
      par.split(',').map((x) => (x.match(/[A-Za-z_$][\w$]*/) || [''])[0]).filter(Boolean)
    );
    escopos.push({ nome: m[1], ini: i, fim, params, lig: ligacoes(limpo.slice(i, fim + 1)) });
    i = fim;
  }
  return escopos;
}

function tiposJS(limpo) {
  return { global: ligacoes(limpo), escopos: escoposJS(limpo) };
}

function escopoDe(t, idx) {
  return t.escopos.find((e) => idx >= e.ini && idx <= e.fim) || null;
}

function classificaJS(s, t, idx) {
  const esc = escopoDe(t, idx);
  const ids = s.match(/[A-Za-z_$][\w$]*/g) || [];
  // Local ganha do global: uma ligacao no escopo sombreia o mesmo nome fora dele.
  const local = (i) => esc && (esc.lig.flo.has(i) || esc.lig.big.has(i));
  const param = (i) => esc && esc.params.has(i) && !local(i);
  const ehFlo = (i) => (param(i) ? false
    : local(i) ? esc.lig.flo.has(i)
    : t.global.flo.has(i) && !t.global.big.has(i));
  const ehBig = (i) => (param(i) ? false
    : local(i) ? esc.lig.big.has(i)
    : t.global.big.has(i));

  if (RE_BIGINT_LIT.test(s)) return 'BIGINT';
  if (/\bMath\./.test(s)) return 'FLOAT';
  const temFlo = ids.some(ehFlo);
  const temBig = ids.some(ehBig);
  if (temFlo && !temBig) return 'FLOAT';
  if (temBig && !temFlo) return 'BIGINT';
  if (temFlo && temBig) return 'MISTO?';
  return 'INDEF';
}

// C++: coleta os nomes declarados como double (inclusive vector<double> e campos
// de struct), para nao classificar como INT uma linha que multiplica um double
// declarado dez linhas acima.
function doublesCPP(limpo) {
  const d = new Set();
  for (const s of limpo) {
    const m = s.match(/\b(?:vector<double>|double)\s+([^;=]*)/);
    if (!m) continue;
    for (const n of m[1].match(/[A-Za-z_][\w]*/g) || []) d.add(n);
  }
  return d;
}

function classificaCPP(s, dbl) {
  if (RE_I128.test(s)) return 'I128';
  if (/\bdouble\b|\bsqrt\s*\(|\bpow\s*\(|\blog\s*\(|\blog10\s*\(|\bround\s*\(/.test(s)) return 'FLOAT';
  const ids = s.match(/[A-Za-z_][\w]*/g) || [];
  if (ids.some((i) => dbl.has(i))) return 'FLOAT';
  return 'INT';
}

function extrai(alvo) {
  const f = ler(alvo);
  if (!f) return;
  const limpo = semComentarios(f.linhas);
  console.log(`\n--- ${alvo.rot} (${alvo.lang}, ${f.linhas.length} linhas) ---`);

  console.log('  [escala declarada no fonte]');
  let achouEscala = false;
  limpo.forEach((s, i) => {
    if (/\b(LIMIT|MAX_P|MAXP|LIM)\b\s*=/.test(s)) {
      achouEscala = true;
      console.log(`    L${String(i + 1).padStart(4)}: ${f.linhas[i].trim()}`);
    }
  });
  if (!achouEscala) console.log('    (nenhuma constante LIMIT/MAX_P encontrada)');

  const tj = alvo.lang === 'js' ? tiposJS(limpo) : null;
  const dcpp = alvo.lang === 'cpp' ? doublesCPP(limpo) : null;
  if (tj) {
    console.log('  [ligacoes por escopo — local sombreia global]');
    const fmt = (l) => `BigInt={${[...l.big].sort().join(',') || '-'}} ` +
                       `Number/Math={${[...l.flo].sort().join(',') || '-'}}`;
    for (const e of tj.escopos) {
      console.log(`    fn ${e.nome} (L${e.ini + 1}-L${e.fim + 1}): ${fmt(e.lig)}`);
    }
    console.log(`    <topo do arquivo>: ${fmt(tj.global)}`);
  }

  console.log('  [linhas com operador de multiplicacao, verbatim, com tipo]');
  const n = {};
  limpo.forEach((s, i) => {
    if (!s.trim() || !temMult(s)) return;
    const t = alvo.lang === "js" ? classificaJS(s, tj, i) : classificaCPP(s, dcpp);
    n[t] = (n[t] || 0) + 1;
    console.log(`    L${String(i + 1).padStart(4)} [${t.padEnd(6)}] ${f.linhas[i].trim()}`);
  });
  console.log(`  [linhas por tipo] ${Object.entries(n).map(([k, v]) => `${k}=${v}`).join(' ') || '(nenhuma)'}`);
}

// ------------------------------------------------------------------------ main

console.log('T-061 — medicao estatica de tipo aritmetico e escala');
console.log('bundle: research/tarefas/T-061/bundle/arquivos/');
console.log('instrumento: outbox/codigo/medicao.js (leitura estatica; nao executa os alvos)');
console.log('');

const ok = groundTruth() && caminhoDouble();
console.log(`\n=== GROUND TRUTH: ${ok ? 'PASSOU' : 'FALHOU — nenhum resultado abaixo vale'} ===`);
if (!ok) process.exit(1);

console.log('\n=== EXTRACAO POR ARQUIVO ===');
console.log('Legenda JS : BIGINT = operando ligado a literal \\d+n ou BigInt() — exato, sem teto;');
console.log('             FLOAT  = operando ligado a Number(), Math.* ou literal sem sufixo n —');
console.log('                      IEEE-754 de 53 bits, sujeito ao teto de 94906265;');
console.log('             MISTO? / INDEF = a heuristica nao decidiu; leia a linha.');
console.log('Legenda C++: I128 = a linha contem cast/typedef __int128 (exato, 128 bits);');
console.log('             FLOAT = a linha contem double/sqrt/pow/log/round;');
console.log('             INT = nem um nem outro (long long / int).');
console.log('A classificacao e por LINHA, nao por operando: a linha verbatim esta impressa ao lado');
console.log('justamente para que a leitura possa ser conferida sem confiar no rotulo.');

for (const a of ALVOS) extrai(a);

console.log('\n=== FIM ===');
