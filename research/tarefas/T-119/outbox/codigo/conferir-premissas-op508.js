/* research-meta
id: T-119.outbox.codigo.conferir-premissas-op508
tipo_documento: operacao.script
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-119
bundle_id: bundle:20351c51-8f8b-4a57-8b12-c10518f9e1fb
criado_em: 2026-10-01
*/
// Segunda volta de T-119 (evento de sequencia 10, OP-508). NAO MEDE a cadeia congelada e NAO
// roda medirGrade: le texto ja publicado e compara. Confere as duas premissas do criterio de
// morte de OP-508 e publica o denominador das afirmacoes de novidade da entrega.
//
// Uso (os caminhos saem de __dirname, entao vale de qualquer diretorio):
//   node research/tarefas/T-119/outbox/codigo/conferir-premissas-op508.js \
//     > research/tarefas/T-119/outbox/tabelas/conferencia-premissas-op508.txt
//
// Entradas (congeladas no bundle 20351c51, mais dois CSVs pinados da outbox):
//   MEDICAO  bundle/arquivos/research/tarefas/T-116/outbox/tabelas/medicao.txt
//   RC116    bundle/arquivos/research/revisoes/RC-T-116-*.md
//   MEDIANAS outbox/tabelas/grades_medianas.csv   (pino da secao 14 de RES-T-119)
//   CURVA    outbox/tabelas/curva_piso_c1.csv     (pino da secao 14 de RES-T-119)
// Saida deterministica: nao imprime relogio nem caminho absoluto.
//
// Interface reutilizavel (module.exports, no fim): mediana, lerGrades, lerCsv, pisosCitados,
// valoresPublicados, deduzirContagem, executar. `executar()` devolve { texto, falhas } sem
// escrever em lugar nenhum; so o bloco `require.main === module` imprime e sai.
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const TAREFA = path.resolve(__dirname, "..", "..");
const ARQ = {
  MEDICAO: "bundle/arquivos/research/tarefas/T-116/outbox/tabelas/medicao.txt",
  RC116: "bundle/arquivos/research/revisoes/RC-T-116-a-fragilidade-do-piso-10-foi-instrumentada-so-no-sentido-que.md",
  MEDIANAS: "outbox/tabelas/grades_medianas.csv",
  CURVA: "outbox/tabelas/curva_piso_c1.csv",
};
// Pinos: MEDICAO e RC116 de bundle/prova-contexto.md (coluna frozen_sha256); MEDIANAS e CURVA da
// secao 14 de RES-T-119. Bytes brutos do disco.
const PINO = {
  MEDICAO: "94ecab1f3428f64db54a8d85f7ce8b228c9fe1782fd6607c5f79036124be2524",
  RC116: "c643e0ed638caf7aaa722bc3db5605958f26efe12cfe32b8d6c8ad73d5b163a9",
  MEDIANAS: "1cacc0725977294830b7582511a543959fbe75eb8515bf9082e5e43b309d9de3",
  CURVA: "123e0860f19c3728995a94687a94ac4e50700e7a2fef6a85f5d516d789a257fd",
};
const W_ESPERADOS = ["0.5", "1", "2", "3", "5", "7", "10"];
const NOMES = ["G1", "G2", "G3", ...Array.from({ length: 22 }, (_, i) => `S${i + 1}`)];

function mediana(v) {
  const a = [...v].sort((x, y) => x - y);
  const n = a.length;
  return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2;
}

// Le os blocos "### <grade> — N instantes" de medicao.txt de T-116. Para cada grade devolve as
// celulas por W (n por instante, mediana n, veredito de C1, numero da linha) e o argmax(cheia).
function lerGrades(linhas) {
  const grades = [];
  let atual = null;
  linhas.forEach((ln, i) => {
    const nlin = i + 1;
    const cab = /^### ([GS]\d+) — (\d+) instantes:/.exec(ln);
    if (cab) { atual = { grade: cab[1], instantes: Number(cab[2]), linhaCab: nlin, porW: {}, ordemW: [] }; grades.push(atual); return; }
    if (/^## /.test(ln)) { atual = null; return; }
    if (!atual) return;
    // quatro grafias da coluna C1: ok | ok [vacuo] | **reprova** | **reprova** [vacuo]
    const cel = /^\| ([0-9.]+)( \*)? \| ([0-9/]+) \| ([0-9.]+) \| (ok(?: \[vacuo\])?|\*\*reprova\*\*(?: \[vacuo\])?) \|/.exec(ln);
    if (cel) {
      atual.porW[cel[1]] = { nPorInstante: cel[3].split("/").map(Number), medianaN: Number(cel[4]), c1: cel[5], linha: nlin };
      atual.ordemW.push(cel[1]);
      return;
    }
    const am = /^argmax\(cheia\) = ([0-9.]+) \(indice (\d)\/7\)/.exec(ln);
    if (am) { atual.argmax = am[1]; atual.indice = Number(am[2]); atual.linhaArgmax = nlin; }
  });
  return grades;
}

// CSV simples: os campos entre aspas ficam no fim da linha e nao sao usados aqui.
function lerCsv(s) {
  const ls = s.split("\n").filter((l) => l.length);
  const cab = ls[0].split(",");
  return ls.slice(1).map((l) => {
    const v = l.split(",");
    const o = {};
    cab.forEach((c, i) => (o[c] = v[i]));
    return o;
  });
}

// Todo numero que aparece logo depois da palavra "piso(s)". Devolve [[numero, [linhas]], ...].
function pisosCitados(linhas) {
  const m = new Map();
  linhas.forEach((l, i) => {
    const re = /pisos?\s+`?\*{0,2}(\d+)/gi;
    let x;
    while ((x = re.exec(l))) { const k = Number(x[1]); if (!m.has(k)) m.set(k, []); m.get(k).push(i + 1); }
  });
  return [...m.entries()].sort((a, b) => a[0] - b[0]);
}

// Pisos para os quais um parecer publica VALOR de contagem, em duas grafias reconhecidas.
function valoresPublicados(linhas) {
  const publicados = new Map(); // piso -> {valor, linha, forma}
  linhas.forEach((l, i) => {
    const n = i + 1;
    let m;
    // tabela do achado 1: | 9 | **9** | S6, ... |   ou   | **10** | **14** | G3, ...
    if ((m = /^\| \*{0,2}(\d+)\*{0,2} \| \*{0,2}(\d+)\*{0,2} \| [GS]\d/.exec(l))) publicados.set(Number(m[1]), { valor: Number(m[2]), linha: n, forma: "tabela do achado 1, com as grades nomeadas" });
    // prosa: **7** (piso 5)
    const re = /\*\*(\d+)\*\* \(piso (\d+)\)/g;
    while ((m = re.exec(l))) if (!publicados.has(Number(m[2]))) publicados.set(Number(m[2]), { valor: Number(m[1]), linha: n, forma: "prosa, so o numero" });
  });
  return publicados;
}

// contagem(p) = quantas medianas sao < p (a EDF que a secao 5 de RES-T-119 declara).
function deduzirContagem(medianas, piso) {
  return medianas.filter((v) => v < piso).length;
}

function executar() {
  const out = [];
  const p = (s = "") => out.push(s);
  let falhas = 0;
  const exigir = (cond, msg) => { p(`${cond ? "OK   " : "FALHA"} ${msg}`); if (!cond) falhas++; return cond; };
  const fim = () => ({ texto: out.join("\n") + "\n", falhas });

  p("# T-119, segunda volta — conferencia das duas premissas de OP-508");
  p("# programa: outbox/codigo/conferir-premissas-op508.js | nao mede a cadeia, so le texto publicado");
  p();
  p("## 0. GROUND TRUTH DO INSTRUMENTO — antes de qualquer comparacao");
  p();
  const txt = {};
  for (const k of Object.keys(ARQ)) {
    const buf = fs.readFileSync(path.join(TAREFA, ARQ[k]));
    const h = crypto.createHash("sha256").update(buf).digest("hex");
    exigir(h === PINO[k], `0.1 sha256 de ${ARQ[k]} = ${h} (${buf.length} B) ${h === PINO[k] ? "igual ao" : "DIFERENTE do"} pino`);
    txt[k] = buf.toString("utf8").replace(/\r\n/g, "\n");
  }
  if (falhas) { p(); p("ENTRADA FORA DO PINO: nenhuma comparacao abaixo vale. Abortado."); return fim(); }

  const linhasM = txt.MEDICAO.split("\n");
  const grades = lerGrades(linhasM);
  exigir(grades.length === 25 && grades.map((g) => g.grade).join() === NOMES.join(),
    `0.2 blocos de grade lidos: ${grades.length}; nomes na ordem G1,G2,G3,S1..S22: ${grades.map((g) => g.grade).join() === NOMES.join() ? "sim" : "NAO"}`);
  const total = { celulas: 0, wOk: 0, medOk: 0, c1Ok: 0, instOk: 0, argOk: 0 };
  for (const g of grades) {
    if (g.ordemW.join() === W_ESPERADOS.join()) total.wOk++;
    if (g.argmax !== undefined && W_ESPERADOS[g.indice - 1] === g.argmax) total.argOk++;
    for (const w of g.ordemW) {
      const c = g.porW[w];
      total.celulas++;
      if (mediana(c.nPorInstante) === c.medianaN) total.medOk++;
      if ((c.medianaN >= 10) === c.c1.startsWith("ok")) total.c1Ok++;
      if (c.nPorInstante.length === g.instantes) total.instOk++;
    }
  }
  exigir(total.wOk === 25, `0.3 grades com as sete linhas W = {0.5,1,2,3,5,7,10}, nesta ordem: ${total.wOk} de 25`);
  exigir(total.celulas === 175, `0.4 celulas (grade, W) lidas: ${total.celulas} (esperado 25 x 7 = 175)`);
  exigir(total.instOk === total.celulas, `0.5 'n por instante' com tantos valores quantos instantes o cabecalho da grade declara: ${total.instOk} de ${total.celulas}`);
  exigir(total.medOk === total.celulas, `0.6 coluna 'mediana n' = mediana recalculada aqui a partir de 'n por instante' da mesma linha: ${total.medOk} de ${total.celulas} iguais`);
  exigir(total.c1Ok === total.celulas, `0.7 coluna 'C1 (>=10)' diz ok sse 'mediana n' >= 10: ${total.c1Ok} de ${total.celulas} coerentes`);
  exigir(total.argOk === 25, `0.8 linha 'argmax(cheia) = W (indice k/7)' com W igual ao k-esimo da grade de W: ${total.argOk} de 25`);
  p();
  p("O que 0.6 e 0.7 exercitam: que a coluna lida como 'mediana n' e de fato a mediana da coluna");
  p("'n por instante' e a que C1 compara com 10 — isto e, que o parser pegou a coluna certa.");
  p("NAO exercitam a cadeia congelada nem medirGrade: se medicao.txt de T-116 estivesse errado na");
  p("origem, estas conferencias passariam do mesmo jeito.");
  if (falhas) { p(); p("GROUND TRUTH DO INSTRUMENTO FALHOU: nenhuma comparacao abaixo vale. Abortado."); return fim(); }

  const csvMed = lerCsv(txt.MEDIANAS);
  const csvCurva = lerCsv(txt.CURVA);

  // -------------------------------------------------------------------------------------------
  p();
  p("## 1. PREMISSA 1 de OP-508 — as 25 medianas no argmax, extraidas de medicao.txt de T-116");
  p();
  p("Regra: para cada grade, W = o da linha 'argmax(cheia) = W'; valor = coluna 'mediana n' da linha");
  p("'| W |' do mesmo bloco. Comparado com as colunas argmax_A e mediana_t_n_argmax de");
  p("outbox/tabelas/grades_medianas.csv.");
  p();
  p("| grade | linha argmax | W argmax (medicao.txt) | linha da celula | mediana n (medicao.txt) | argmax_A (csv) | mediana_t_n_argmax (csv) | igual |");
  p("|---|--:|--:|--:|--:|--:|--:|:-:|");
  let iguais = 0, divergentes = 0, conferidas = 0;
  const extraidas = [];
  if (csvMed.length !== 25) falhas++; // a nota vai impressa depois da tabela
  const notaCsv = `linhas de dados em grades_medianas.csv: ${csvMed.length} (esperado 25)`;
  for (const g of grades) {
    const r = csvMed.find((x) => x.grade === g.grade);
    const c = g.porW[g.argmax];
    conferidas++;
    const ok = !!r && Number(r.argmax_A) === Number(g.argmax) && Number(r.mediana_t_n_argmax) === c.medianaN;
    if (ok) iguais++; else divergentes++;
    extraidas.push(c.medianaN);
    p(`| ${g.grade} | ${g.linhaArgmax} | ${g.argmax} | ${c.linha} | ${c.medianaN} | ${r ? r.argmax_A : "AUSENTE"} | ${r ? r.mediana_t_n_argmax : "AUSENTE"} | ${ok ? "sim" : "**NAO**"} |`);
  }
  p();
  p(notaCsv);
  p(`RESULTADO PREMISSA 1: ${conferidas} conferidas, ${iguais} iguais, ${divergentes} divergentes.`);
  p(divergentes === 0
    ? "Gatilho 1 do criterio de morte de OP-508 (qualquer das 25 divergir): NAO DISPARA."
    : "Gatilho 1 do criterio de morte de OP-508 (qualquer das 25 divergir): DISPARA.");

  const mult = new Map();
  for (const v of extraidas) mult.set(v, (mult.get(v) || 0) + 1);
  const multOrd = [...mult.entries()].sort((a, b) => a[0] - b[0]);
  p();
  p("Multiplicidade de cada valor entre as 25 medianas extraidas (valor:vezes), em ordem de valor:");
  p(multOrd.map(([v, n]) => `${v}:${n}`).join("  "));
  const maxMult = Math.max(...mult.values());
  p(`valores distintos: ${multOrd.length} | maior multiplicidade: ${maxMult}, no(s) valor(es) ${multOrd.filter(([, n]) => n === maxMult).map(([v]) => v).join(", ")} | segunda maior: ${Math.max(...[...mult.values()].filter((n) => n !== maxMult))}`);

  // -------------------------------------------------------------------------------------------
  p();
  p("## 2. As 25 medianas determinam os 26 pisos? (deducao, sem tocar na cadeia)");
  p();
  p("contagem_deduzida(p) = quantas das 25 medianas extraidas na secao 1 sao < p. Comparada com a");
  p("coluna contagem_literal de outbox/tabelas/curva_piso_c1.csv.");
  p();
  p("| piso | deduzida das 25 medianas de medicao.txt | contagem_literal (csv) | igual |");
  p("|--:|--:|--:|:-:|");
  let pisosIguais = 0;
  const curva = new Map();
  for (let piso = 5; piso <= 30; piso++) {
    const ded = deduzirContagem(extraidas, piso);
    const r = csvCurva.find((x) => Number(x.piso) === piso);
    const ok = !!r && Number(r.contagem_literal) === ded;
    if (ok) pisosIguais++;
    if (r) curva.set(piso, Number(r.contagem_literal));
    p(`| ${piso} | ${ded} | ${r ? r.contagem_literal : "AUSENTE"} | ${ok ? "sim" : "**NAO**"} |`);
  }
  p();
  p(`RESULTADO: 26 pisos conferidos, ${pisosIguais} iguais, ${26 - pisosIguais} divergentes.`);

  // -------------------------------------------------------------------------------------------
  p();
  p("## 3. PREMISSA 2 de OP-508 — o que RC-T-116 DECLARA e o que RC-T-116 PUBLICA COM VALOR");
  p();
  const linhasR = txt.RC116.split("\n");
  const achar = (re) => linhasR.map((l, i) => ({ n: i + 1, l })).filter((x) => re.test(x.l));
  p("3.1 Declaracao de varredura (linhas de RC-T-116 que contem '5 a 20', com ou sem negrito):");
  const decl = achar(/\*{0,2}5 a 20\*{0,2}/);
  for (const d of decl) p(`  linha ${d.n}: ${d.l.trim()}`);
  p(`  ocorrencias: ${decl.length}`);
  p();
  p("3.2 Pisos para os quais RC-T-116 publica um VALOR de contagem:");
  const publicados = valoresPublicados(linhasR);
  const pubOrd = [...publicados.entries()].sort((a, b) => a[0] - b[0]);
  p("| piso | contagem em RC-T-116 | linha de RC-T-116 | forma | contagem_literal (curva_piso_c1.csv) | igual |");
  p("|--:|--:|--:|---|--:|:-:|");
  let pubIguais = 0;
  for (const [piso, v] of pubOrd) {
    const ok = curva.get(piso) === v.valor;
    if (ok) pubIguais++;
    p(`| ${piso} | ${v.valor} | ${v.linha} | ${v.forma} | ${curva.get(piso)} | ${ok ? "sim" : "**NAO**"} |`);
  }
  p();
  p(`pisos com valor publicado em RC-T-116 pelas duas formas reconhecidas: ${pubOrd.length} (${pubOrd.map(([x]) => x).join(", ")}); iguais ao csv: ${pubIguais}; divergentes: ${pubOrd.length - pubIguais}`);
  const p5 = publicados.get(5), p20 = publicados.get(20);
  const prem2 = decl.length >= 1 && !!p5 && p5.valor === 7 && !!p20 && p20.valor === 18;
  p(`RESULTADO PREMISSA 2: RC-T-116 diz '5 a 20' em ${decl.length} linha(s); publica contagem(5) = ${p5 ? p5.valor : "AUSENTE"} e contagem(20) = ${p20 ? p20.valor : "AUSENTE"}; curva_piso_c1.csv tem contagem(5) = ${curva.get(5)} e contagem(20) = ${curva.get(20)}.`);
  p(prem2 && curva.get(5) === 7 && curva.get(20) === 18
    ? "Gatilho 2 do criterio de morte de OP-508 (RC-T-116 nao dizer '5 a 20' com 7 e 18): NAO DISPARA."
    : "Gatilho 2 do criterio de morte de OP-508 (RC-T-116 nao dizer '5 a 20' com 7 e 18): DISPARA.");
  p();
  p("TENTATIVA DE REFUTAR a leitura '16 pisos publicados':");
  const dentro = pubOrd.filter(([x]) => x >= 5 && x <= 20).map(([x]) => x);
  const semValor = [];
  for (let x = 5; x <= 20; x++) if (!publicados.has(x)) semValor.push(x);
  p(`  pisos de 5 a 20 declarados varridos: 16 | com valor publicado em RC-T-116: ${dentro.length} (${dentro.join(", ")}) | sem valor publicado: ${semValor.length} (${semValor.join(", ")})`);
  p("  Logo a fonte sustenta: DECLARACAO de varredura sobre 16 pisos, VALOR publicado em " + dentro.length + " deles.");
  p("  Limite do instrumento: 3.2 reconhece duas grafias (linha de tabela '| piso | contagem | grades' e");
  p("  prosa '**N** (piso P)'). Um valor escrito em outra grafia nao seria contado; 3.3 lista toda");
  p("  linha com a palavra 'piso' seguida de numero para o leitor conferir fora do instrumento.");
  p();
  p("3.3 Todo numero que aparece logo depois da palavra 'piso' em RC-T-116 (controle de leitura):");
  const citR = pisosCitados(linhasR);
  for (const [k, ls] of citR) p(`  piso ${k}: linhas ${ls.join(", ")}`);

  // -------------------------------------------------------------------------------------------
  p();
  p("## 4. DENOMINADOR das afirmacoes de novidade — o que foi procurado, onde, e com que regra");
  p();
  p("Fontes procuradas: DUAS, as unicas deste bundle anteriores a entrega de 2026-08-27 —");
  p("medicao.txt de T-116 e RC-T-116. Nenhuma outra fonte foi lida por este programa.");
  p();
  const citM = pisosCitados(linhasM);
  p(`4.1 Numeros depois de 'piso' em medicao.txt de T-116: ${citM.length ? citM.map(([k, ls]) => `${k} (${ls.length} linha(s))`).join(", ") : "nenhum"}`);
  p(`    Numeros depois de 'piso' em RC-T-116: ${citR.map(([k, ls]) => `${k} (${ls.length} linha(s))`).join(", ")}`);
  const acima20 = [...citM, ...citR].filter(([k]) => k >= 21 && k <= 30);
  p(`    CONTROLE POSITIVO: a mesma regra reencontra 'piso 9' em RC-T-116? ${citR.some(([k]) => k === 9) ? "sim" : "NAO"} | 'piso 20'? ${citR.some(([k]) => k === 20) ? "sim" : "NAO"}`);
  p(`    ocorrencias de 'piso N' com N de 21 a 30, nas duas fontes: ${acima20.length}`);
  p();
  const contar = (linhas, re) => linhas.filter((l) => re.test(l)).length;
  const termos = [
    ["EDF", /\bEDF\b/],
    ["distribuicao empirica / funcao de distribuicao", /distribui[cç][aã]o emp[ií]rica|fun[cç][aã]o de distribui[cç][aã]o/i],
    ["multiplicidade", /multiplicidade/i],
    ["episodio(s)", /epis[oó]dios?/i],
    ["theta", /theta/i],
    ["delta", /delta/i],
    ["saturada(s)", /saturadas?/i],
    ["gargalo misto", /gargalo misto/i],
    ["mediana (controle positivo: tem de aparecer nas duas)", /mediana/i],
  ];
  p("4.2 Linhas que contem cada termo (contagem de linhas, nao de ocorrencias):");
  p("| termo | medicao.txt de T-116 | RC-T-116 |");
  p("|---|--:|--:|");
  let controle = true;
  for (const [nome, re] of termos) {
    const a = contar(linhasM, re), b = contar(linhasR, re);
    if (nome.startsWith("mediana") && (a === 0 || b === 0)) controle = false;
    p(`| ${nome} | ${a} | ${b} |`);
  }
  exigir(controle, "4.3 controle positivo de 4.2 ('mediana' aparece nas duas fontes)");
  p();
  p("Leitura de 4.2: zero linhas significa zero linhas PARA ESTA GRAFIA NESTAS DUAS FONTES. Termo");
  p("presente (theta, delta, saturada, gargalo misto) NAO diz em que piso ele foi publicado; isso e");
  p("leitura de texto e esta declarado como leitura em RES-T-119.");
  p();
  p(falhas ? `FIM — ${falhas} conferencia(s) do instrumento FALHARAM.` : "FIM — todas as conferencias do instrumento passaram.");
  return fim();
}

module.exports = { mediana, lerGrades, lerCsv, pisosCitados, valoresPublicados, deduzirContagem, executar, ARQ, PINO };

if (require.main === module) {
  const r = executar();
  process.stdout.write(r.texto);
  process.exit(r.falhas ? 1 : 0);
}
