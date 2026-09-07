// errata-r2.js — regenera TODOS os numeros da secao 14 (errata datada) de outbox/resultado.md.
//
// Existe porque a devolucao formal de 2026-09-07 (evento 000013, sub-agente-3-j) mediu tres
// defeitos na entrega r1, e o papel secao 6 exige que todo numero publicado cite o script que o
// gera. Este script NAO recomputa Q e NAO le o bundle de dados: ele opera sobre os numeros que a
// entrega ja publicou. Ele mede (a) o pino da faixa congelada, (b) a ordenacao do subconjunto
// m >= 5, (c) os limiares de inversao dentro da caixa de arredondamento e (d) se a permutacao de
// referencia e alcancavel dentro dessa caixa — que e a unica etapa que toca o veredito, e o
// CONFIRMA em vez de o mover: ela substitui um argumento errado por uma medicao.
//
// A funcao kendallTauB vem de invariancia-forma.js, o instrumento ja entregue e ja hasheado:
// reimplementa-la aqui produziria uma segunda definicao de tau na mesma entrega, que e
// exatamente o defeito que a interface reutilizavel de RC-T-072 achado 3 existe para evitar.
//
// Uso: node outbox/codigo/errata-r2.js   (a partir de research/tarefas/T-112/)

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const { kendallTauB } = require(path.resolve(__dirname, "invariancia-forma.js"));

const RESULTADO = path.resolve(__dirname, "..", "resultado.md");
const HASH_DECLARADO = "bb95975c2cbcab63ce52e90b294e85461642473268361fc799a4510456befd00";
const BYTES_DECLARADOS = 8934;
const PLACEHOLDER = "PLACEHOLDER_SHA256_SECAO_1";
const MARCADOR = "Nada acima desta linha foi alterado";

const sha = (s) => crypto.createHash("sha256").update(Buffer.from(s, "utf8")).digest("hex");
const bytes = (s) => Buffer.byteLength(s, "utf8");
const num = (x, c) => x.toFixed(c).replace(".", ",");

// ---------------------------------------------------------------------------
// ETAPA 1 — o pino da faixa congelada (DEFEITO 1 da devolucao)
// ---------------------------------------------------------------------------
// A receita da secao 1.7 tem quatro passos. O passo 3 ("troque a linha do hash de volta por
// PLACEHOLDER") admite duas leituras — trocar o token de 64 hex, ou trocar a linha inteira — e
// eu executo AS DUAS, mais a leitura sem troca nenhuma, para que o negativo nao dependa de
// escolher a interpretacao que me favorece.
function faixaCongelada() {
  const bruto = fs.readFileSync(RESULTADO);
  const lf = Buffer.from(bruto.toString("utf8").replace(/\r\n/g, "\n"), "utf8");
  const s = lf.toString("utf8");
  const inicio = s.indexOf("\n" + MARCADOR) + 1;
  if (inicio === 0) throw new Error("marcador da faixa congelada nao encontrado");
  const fim = s.indexOf("\n", inicio) + 1; // linha do marcador INCLUSIVE, com a quebra
  const faixa = s.slice(0, fim);
  const linhaDoHash = new RegExp("^`" + HASH_DECLARADO + "`$", "m");
  return {
    brutoBytes: bruto.length,
    lfBytes: lf.length,
    jaEraLF: bruto.equals(lf),
    inicioDoMarcador: inicio,
    fimDaFaixa: fim,
    leituras: [
      ["troca do token de 64 hex", faixa.replace(HASH_DECLARADO, PLACEHOLDER)],
      ["troca da linha inteira", faixa.replace(linhaDoHash, PLACEHOLDER)],
      ["sem troca nenhuma", faixa],
    ].map(([nome, v]) => ({ nome, bytes: bytes(v), sha: sha(v) })),
  };
}

// Varre TODO prefixo do arquivo sob as tres leituras. E o que transforma "a faixa que eu escolhi
// nao reproduz" em "nenhuma faixa reproduz": sem isso, o negativo mediria a minha escolha de
// fronteira, e nao o pino.
function varrerPrefixos() {
  const s = fs.readFileSync(RESULTADO, "utf8").replace(/\r\n/g, "\n");
  const linhaDoHash = new RegExp("^`" + HASH_DECLARADO + "`$", "m");
  const achados = [];
  for (let n = 0; n <= s.length; n++) {
    const pre = s.slice(0, n);
    const cands = [
      pre.replace(HASH_DECLARADO, PLACEHOLDER),
      pre.replace(linhaDoHash, PLACEHOLDER),
      pre,
    ];
    for (const v of cands) if (sha(v) === HASH_DECLARADO) achados.push({ n, bytes: bytes(v) });
  }
  return { prefixos: s.length + 1, leituras: 3, achados };
}

// ---------------------------------------------------------------------------
// ETAPA 2 — a ordenacao do subconjunto m >= 5 (DEFEITO 2 da devolucao)
// ---------------------------------------------------------------------------
// Vetores de posto publicados na secao 3.4, linha "restrita a m >= 5". Os quatro W sao 3d, 5d,
// 7d e 10d, nessa ordem, nos dois vetores.
const W_ROBUSTO = ["3d", "5d", "7d", "10d"];
const POSTO_MEDIA_ROBUSTO = [1, 4, 3, 2];
const POSTO_MEDIANA_ROBUSTO = [4, 3, 2, 1];
// Os sete, secao 3.3, para comparar a magnitude na MESMA metrica.
const POSTO_MEDIA_SETE = [5, 4, 1, 2, 7, 6, 3];
const POSTO_MEDIANA_SETE = [7, 5, 6, 4, 3, 2, 1];

// kendallTauB de invariancia-forma.js ja devolve os pares concordantes, discordantes, os empates
// dos dois lados e o denominador n0 junto com tau_b. Uso esses contadores em vez de recontar
// aqui: um segundo contador na mesma entrega poderia divergir do primeiro em silencio, e e o
// primeiro que produziu o -0,1429 publicado na secao 3.3.

// A transformacao de um vetor de postos no outro, descrita pelo que de fato acontece com cada
// elemento — que e o que a devolucao pede em lugar de "reversao completa".
//
// "Quantos postos absolutos mudam" e "quanto a ordem se reorganiza" sao perguntas DIFERENTES, e
// confundi-las e o que produziu o defeito original: aqui os quatro postos absolutos mudam (4 de
// 4) e mesmo assim basta remover UM elemento para as duas sequencias ficarem identicas. Reporto
// as duas leituras lado a lado para que nenhuma das duas seja lida como a outra.
function transformacao(w, a, b) {
  const ordem = (p) => w.map((nome, i) => [nome, p[i]]).sort((x, y) => x[1] - y[1]).map((x) => x[0]);
  const oa = ordem(a);
  const ob = ordem(b);
  const postosMudados = w.filter((nome, i) => a[i] !== b[i]);
  // O menor conjunto de elementos cuja remocao torna as duas sequencias identicas. Busca
  // exaustiva sobre os 2^n subconjuntos: n = 4 aqui, e o custo e irrelevante.
  let menorRemocao = null;
  for (let mask = 0; mask < (1 << w.length); mask++) {
    const fora = w.filter((_, i) => mask & (1 << i));
    const ra = oa.filter((x) => !fora.includes(x));
    const rb = ob.filter((x) => !fora.includes(x));
    if (ra.join("|") === rb.join("|")) {
      if (menorRemocao === null || fora.length < menorRemocao.length) menorRemocao = fora;
    }
  }
  const sobrevivem = oa.filter((x) => !menorRemocao.includes(x));
  return { ordemA: oa, ordemB: ob, postosMudados, menorRemocao, sobrevivem };
}

// ---------------------------------------------------------------------------
// ETAPA 3 — os limiares de inversao dentro da caixa (DEFEITO 3 da devolucao)
// ---------------------------------------------------------------------------
// P75 sob a forma mediana, secao 3.2, para os quatro W de m = 5. O P25 publicado e 0,10 para os
// quatro, mas 0,10 e o PISO DO ARREDONDAMENTO de replay.js (uma casa decimal): o valor verdadeiro
// de cada um vive, independentemente, em [0,05h; 0,15h).
const P75_MEDIANA = { "3d": 0.90, "5d": 1.80, "7d": 5.30, "10d": 5.70 };
const CAIXA = [0.05, 0.15]; // fechada embaixo, aberta em cima

// Q(W) = P75(W)/d(W). Dois W trocam de posto quando P75(a)/d(a) = P75(b)/d(b), isto e, quando a
// razao d(b)/d(a) atinge P75(b)/P75(a). Se esse limiar cabe dentro da razao maxima que a caixa
// permite, a medicao NAO determina a ordem daquele par.
function limiaresDeInversao() {
  const razaoMaxDaCaixa = CAIXA[1] / CAIXA[0]; // supremo, nao atingido (caixa aberta em cima)
  const ordenados = Object.entries(P75_MEDIANA).sort((a, b) => a[1] - b[1]);
  const pares = [];
  for (let i = 0; i + 1 < ordenados.length; i++) {
    const [wa, pa] = ordenados[i];
    const [wb, pb] = ordenados[i + 1];
    const limiar = pb / pa;
    pares.push({ par: wa + " x " + wb, limiar, cabeNaCaixa: limiar < razaoMaxDaCaixa });
  }
  return { razaoMaxDaCaixa, pares };
}

// ---------------------------------------------------------------------------
// ETAPA 4 — o veredito sobrevive a caixa de arredondamento? (defende a frase de 7.1)
// ---------------------------------------------------------------------------
// A frase "nao afeta o veredito" da secao 7.1 estava apoiada num argumento ERRADO (que os quatro
// W de m = 5 dividiriam o mesmo P25, logo a ordenacao entre eles seria a de P75). A etapa 3
// derruba esse argumento. Mas derrubar o argumento nao decide a frase, e o papel secao 8 proibe
// tanto promover quanto silenciar: entao MEÇO a frase, em vez de a apagar ou a manter.
//
// MODELO DE PERTURBACAO, declarado antes de rodar. Cada quantil publicado vem de observacoes que
// replay.js arredonda a uma casa decimal, entao o valor verdadeiro de CADA quantil publicado v
// vive em [v - 0,05; v + 0,05). Trato os quantis como LIVRES E INDEPENDENTES dentro dessas
// caixas. Isso e mais FROUXO que a realidade — na realidade P25 e P75 do mesmo W saem do mesmo
// vetor de observacoes e nao se movem independentemente — e a frouxidao esta na direcao certa
// para uma afirmacao de robustez: se o veredito sobrevive ao modelo frouxo, sobrevive ao
// verdadeiro. O contrario nao valeria.
const MEIA_CASA = 0.05;

// Quadro da forma mediana, secao 3.2, na ordem da grade primaria.
const W_SETE = ["0,5d", "1d", "2d", "3d", "5d", "7d", "10d"];
const QUADRO_MEDIANA = {
  "0,5d": { p25: 0.83, p75: 1.27 },
  "1d": { p25: 0.75, p75: 1.80 },
  "2d": { p25: 0.63, p75: 1.00 },
  "3d": { p25: 0.10, p75: 0.90 },
  "5d": { p25: 0.10, p75: 1.80 },
  "7d": { p25: 0.10, p75: 5.30 },
  "10d": { p25: 0.10, p75: 5.70 },
};
// A referencia contra a qual o criterio de morte compara: RES-T-107 secao 3.2, forma media.
const POSTO_REFERENCIA = { "0,5d": 5, "1d": 4, "2d": 1, "3d": 2, "5d": 7, "7d": 6, "10d": 3 };

// Q = P75/P25 e crescente em P75 e decrescente em P25, entao os extremos do intervalo saem dos
// cantos opostos da caixa. O canto inferior de P25 e 0,05 fechado; o superior e aberto, e uso o
// supremo, que so torna o intervalo MAIOR — de novo, frouxo na direcao segura.
function intervaloQ(w) {
  const { p25, p75 } = QUADRO_MEDIANA[w];
  return { lo: (p75 - MEIA_CASA) / (p25 + MEIA_CASA), hi: (p75 + MEIA_CASA) / (p25 - MEIA_CASA) };
}

// Uma ordem total estrita alvo e realizavel dentro dos intervalos se, percorrendo do pior para o
// melhor, sempre der para escolher um valor acima do anterior sem estourar o teto daquele W.
// Reporto tambem os pares que se contradizem de forma dura (teto de um <= piso do outro), porque
// um par nomeado e uma testemunha conferivel a mao, e a busca inteira nao e.
function vereditoPodeVirar() {
  const alvo = [...W_SETE].sort((a, b) => POSTO_REFERENCIA[a] - POSTO_REFERENCIA[b]);
  const iv = Object.fromEntries(W_SETE.map((w) => [w, intervaloQ(w)]));
  const contradicoes = [];
  for (let i = 0; i < alvo.length; i++) {
    for (let j = i + 1; j < alvo.length; j++) {
      // alvo[i] tem de ficar ACIMA de alvo[j]
      if (iv[alvo[i]].hi <= iv[alvo[j]].lo) {
        contradicoes.push({ acima: alvo[i], abaixo: alvo[j], teto: iv[alvo[i]].hi, piso: iv[alvo[j]].lo });
      }
    }
  }
  // percorre do pior para o melhor
  let atual = -Infinity;
  let realizavel = true;
  for (let k = alvo.length - 1; k >= 0; k--) {
    const w = alvo[k];
    const escolha = Math.max(iv[w].lo, atual);
    if (!(escolha < iv[w].hi) && !(atual === -Infinity && escolha <= iv[w].hi)) { realizavel = false; break; }
    if (escolha >= iv[w].hi && atual !== -Infinity) { realizavel = false; break; }
    atual = escolha;
  }
  return { alvo, intervalos: iv, contradicoes, realizavel };
}

// ---------------------------------------------------------------------------
function main() {
  const out = [];
  const p = (s) => out.push(s);

  p("ERRATA R2 DE T-112 — regeneracao dos numeros da secao 14");
  p("gerado por outbox/codigo/errata-r2.js; tau vem de invariancia-forma.js (instrumento entregue)");
  p("");

  p("== ETAPA 1: o pino da faixa congelada da secao 1.7 ==");
  const f = faixaCongelada();
  p("arquivo: " + f.brutoBytes + " B brutos, " + f.lfBytes + " B em LF, bruto == LF: " + f.jaEraLF);
  p("linha do marcador comeca no offset " + f.inicioDoMarcador + "; a faixa termina em " + f.fimDaFaixa);
  p("declarado na secao 1.7: " + BYTES_DECLARADOS + " B / " + HASH_DECLARADO);
  for (const l of f.leituras) {
    p("  leitura \"" + l.nome + "\": " + l.bytes + " B / " + l.sha
      + " -> " + (l.sha === HASH_DECLARADO ? "CONFERE" : "NAO CONFERE"));
  }
  const v = varrerPrefixos();
  p("varredura de " + v.prefixos + " prefixos x " + v.leituras + " leituras: "
    + v.achados.length + " reproduzem o hash declarado");
  const menorLF = Math.min(...f.leituras.map((l) => l.bytes));
  p("porta CRLF: " + BYTES_DECLARADOS + " B declarados < " + menorLF
    + " B (menor leitura em LF); CRLF so aumenta,");
  p("  logo nao ha faixa em CRLF que produza " + BYTES_DECLARADOS
    + " B. O pino nao e recuperavel por errata de convencao.");
  p("");

  p("== ETAPA 2: a ordenacao do subconjunto m >= 5 ==");
  const kR = kendallTauB(POSTO_MEDIA_ROBUSTO, POSTO_MEDIANA_ROBUSTO);
  const kS = kendallTauB(POSTO_MEDIA_SETE, POSTO_MEDIANA_SETE);
  const tauR = kR.tau_b;
  const tauS = kS.tau_b;
  p("m >= 5 (4 W, " + kR.pares + " pares): " + kR.concordantes + " concordantes, "
    + kR.discordantes + " discordantes, " + (kR.empates_a + kR.empates_b) + " empates, tau-b = " + num(tauR, 4));
  p("os sete   (7 W, " + kS.pares + " pares): " + kS.concordantes + " concordantes, "
    + kS.discordantes + " discordantes, " + (kS.empates_a + kS.empates_b) + " empates, tau-b = " + num(tauS, 4));
  p("reversao completa daria tau-b = -1,0000; medido no subconjunto: " + num(tauR, 4));
  p("comparacao na mesma metrica: " + num(tauR, 4) + " e MENOS negativo que " + num(tauS, 4) + ",");
  p("  logo o regime robusto reordena MENOS que o conjunto dos sete, e nao mais.");
  const t = transformacao(W_ROBUSTO, POSTO_MEDIA_ROBUSTO, POSTO_MEDIANA_ROBUSTO);
  p("ordem sob a media  (melhor -> pior posto): [" + t.ordemA.join(", ") + "]");
  p("ordem sob a mediana(melhor -> pior posto): [" + t.ordemB.join(", ") + "]");
  p("W cujo posto absoluto muda: " + t.postosMudados.length + " de " + W_ROBUSTO.length
    + " (" + t.postosMudados.join(", ") + ")");
  p("menor remocao que torna as duas sequencias identicas: " + t.menorRemocao.length
    + " elemento(s) [" + t.menorRemocao.join(", ") + "]");
  p("os " + t.sobrevivem.length + " restantes [" + t.sobrevivem.join(", ")
    + "] conservam a ordem relativa nas duas formas");
  p("");

  p("== ETAPA 3: os limiares de inversao dentro da caixa de arredondamento ==");
  const li = limiaresDeInversao();
  p("caixa do valor verdadeiro de P25: [" + num(CAIXA[0], 2) + "h; " + num(CAIXA[1], 2) + "h)");
  p("razao maxima entre dois denominadores dentro da caixa: < " + num(li.razaoMaxDaCaixa, 3));
  for (const q of li.pares) {
    p("  par vizinho " + q.par + ": inverte quando a razao dos denominadores atinge "
      + num(q.limiar, 3) + " -> "
      + (q.cabeNaCaixa ? "CABE na caixa (ordem nao determinada)" : "nao cabe"));
  }
  const quantosCabem = li.pares.filter((q) => q.cabeNaCaixa).length;
  p(quantosCabem + " de " + li.pares.length + " pares vizinhos podem inverter sem sair da caixa.");
  p("");

  p("== ETAPA 4: o veredito sobrevive a caixa de arredondamento? ==");
  const vv = vereditoPodeVirar();
  p("modelo: cada quantil publicado v livre e independente em [v - 0,05; v + 0,05) — mais frouxo");
  p("  que a realidade, portanto seguro para afirmar robustez (e so para isso).");
  p("intervalos de Q sob a forma mediana:");
  for (const w of W_SETE) {
    const i = vv.intervalos[w];
    p("  " + w.padEnd(5) + " Q em [" + num(i.lo, 3) + "; " + num(i.hi, 3) + "]");
  }
  p("permutacao alvo (a referencia de RES-T-107, melhor -> pior): [" + vv.alvo.join(", ") + "]");
  p("pares que se contradizem de forma dura (teto do de cima <= piso do de baixo): "
    + vv.contradicoes.length);
  for (const c of vv.contradicoes) {
    p("  " + c.acima + " teria de ficar acima de " + c.abaixo + ", mas teto(" + c.acima + ") = "
      + num(c.teto, 3) + " <= piso(" + c.abaixo + ") = " + num(c.piso, 3));
  }
  p("a permutacao de referencia e realizavel dentro das caixas? " + (vv.realizavel ? "SIM" : "NAO"));
  p(vv.realizavel
    ? "  -> o veredito NAO esta protegido pelo arredondamento; a frase de 7.1 cai."
    : "  -> o veredito sobrevive: nenhuma escolha de valores dentro das caixas reproduz a");
  if (!vv.realizavel) p("     referencia, logo 'dispara: false' nao depende do arredondamento.");
  p("");

  p("== AUTOCONFERENCIA (papel, secao 3: o programa se verifica antes de produzir) ==");
  const checks = [
    ["tau-b dos sete reproduz o -0,1429 da secao 3.3", num(tauS, 4) === "-0,1429"],
    ["tau-b dos sete tem 9 concordantes e 12 discordantes", kS.concordantes === 9 && kS.discordantes === 12],
    ["nenhum prefixo reproduz o hash declarado", v.achados.length === 0],
    ["a faixa declarada e menor que a menor leitura em LF", BYTES_DECLARADOS < menorLF],
    ["os tres pares vizinhos cabem na caixa", quantosCabem === 3],
    ["remover um so elemento iguala as duas sequencias de m >= 5", t.menorRemocao.length === 1],
    ["a etapa 4 nomeia ao menos um par que impede a permutacao de referencia", vv.contradicoes.length > 0],
  ];
  for (const [nome, ok] of checks) p("  [" + (ok ? "ok" : "FALHOU") + "] " + nome);
  const todas = checks.every((c) => c[1]);
  p("autoconferencia: " + checks.filter((c) => c[1]).length + "/" + checks.length
    + (todas ? " -> os numeros acima valem" : " -> NENHUM numero acima vale"));

  const texto = out.join("\n") + "\n";
  process.stdout.write(texto);
  if (!todas) process.exitCode = 1;
  return texto;
}

if (require.main === module) main();

module.exports = { faixaCongelada, varrerPrefixos, transformacao, limiaresDeInversao, intervaloQ, vereditoPodeVirar, main };
