// errata-r4.js — regenera TODOS os numeros da secao 16 (errata r4) de outbox/resultado.md.
//
// Existe porque a entrega r3 foi devolvida por defeito formal em 2026-09-08 (evento 000025,
// ator sub-agente-3-o) com tres defeitos medidos, e o papel secao 6 exige que todo numero
// publicado cite o script que o gera. Eu sou o executor e o conserto e meu; o papel secao 9.1
// manda reproduzir o defeito demonstrado ANTES de editar qualquer linha, e e o que este script
// faz. Nenhum numero abaixo foi herdado da devolucao nem de parecer nenhum.
//
// Este script NAO recomputa Q, NAO le a serie de dados por conta propria e NAO toca o veredito.
// Ele mede tres coisas, todas de TEXTO ou de LEITURA de saida ja produzida:
//   ETAPA 1 (defeito 1) — a concordancia posto a posto entre A e Q nos quatro W de m >= 5, lida
//     da saida de invariancia-forma.js, para decidir se sao dois ou tres dos quatro;
//   ETAPA 2 (defeito 2) — P(tau-b <= observado) sob o nulo pre-registrado da secao 1.4, para
//     decidir se o sinal de tau sustenta afirmacao sobre DIRECAO ou so a contagem amostral;
//   ETAPA 3 (defeito 3) — se existe, no bundle congelado, algum resultado de precedencia
//     verificavel que sustente as tres afirmacoes de ineditismo da entrega.
//
// As etapas 1 e 2 reusam `medir` e `etapa2` dos scripts ja entregues e ja hasheados, em vez de
// redefinir quadro, postos ou tau: uma segunda definicao das mesmas grandezas na mesma entrega e
// exatamente o defeito que a interface reutilizavel existe para evitar (mesma razao das r2 e r3).
//
// Uso: node outbox/codigo/errata-r4.js   (a partir de research/tarefas/T-112/)

const fs = require("node:fs");
const path = require("node:path");

const { medir, M_ROBUSTO } = require(path.resolve(__dirname, "invariancia-forma.js"));
const { etapa2 } = require(path.resolve(__dirname, "errata-r3.js"));

const RAIZ = path.resolve(__dirname, "..", "..");
const BUNDLE = path.join(RAIZ, "bundle");
const ENTREGA = path.join(RAIZ, "outbox", "resultado.md");

const num = (x, c) => x.toFixed(c).replace(".", ",");
const conferencias = [];
const confere = (nome, ok) => { conferencias.push([nome, ok]); return ok; };
const lerLF = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");

// ---------------------------------------------------------------------------
// ETAPA 1 — dois dos quatro postos, nao tres (DEFEITO 1)
// ---------------------------------------------------------------------------
// A linha da secao 7.3 afirmava que sob a forma mediana A e Q "concordam em tres dos quatro
// postos de m >= 5". A secao 5.1 da MESMA entrega ja publicava [4,3,1,2] contra [4,3,2,1].
// Os dois enunciados nao podem ser ambos verdadeiros. Aqui a comparacao e feita posicao a
// posicao sobre a saida do instrumento, e nao sobre nenhuma das duas frases.
function etapa1() {
  const m = medir();
  const q = m.quadro_mediana;
  const robustos = q.robustos;                      // os W com m >= M_ROBUSTO
  const linhaDe = (w) => q.linhas.find((l) => l.w === w);
  const vetorA = robustos.map((w) => linhaDe(w).posto_A);
  const vetorQ = robustos.map((w) => linhaDe(w).posto_Q);

  const posicoes = robustos.map((w, i) => ({
    w,
    A: q.A[w],
    Q: q.Q[w],
    posto_A: vetorA[i],
    posto_Q: vetorQ[i],
    concorda: vetorA[i] === vetorQ[i],
  }));
  const concordam = posicoes.filter((p) => p.concorda);
  const discordam = posicoes.filter((p) => !p.concorda);

  // A pergunta que decide se a discordancia importa: ela cai no topo, que e o unico posto que
  // uma selecao de W usa, ou na cauda, que nenhuma selecao le?
  const postosDiscordantes = discordam
    .flatMap((p) => [p.posto_A, p.posto_Q])
    .filter((v, i, a) => a.indexOf(v) === i)
    .sort((a, b) => a - b);
  const discordanciaNoTopo = postosDiscordantes.includes(1);

  return {
    m_robusto: M_ROBUSTO,
    robustos,
    vetorA,
    vetorQ,
    posicoes,
    quantas_concordam: concordam.length,
    quantas_discordam: discordam.length,
    de_quantas: posicoes.length,
    postos_discordantes: postosDiscordantes,
    discordancia_no_topo: discordanciaNoTopo,
    argmax_A: q.argmax_A,
    argmax_Q: q.argmax_Q,
    argmax_igual: q.argmax_A === q.argmax_Q,
  };
}

// ---------------------------------------------------------------------------
// ETAPA 2 — o que tau sustenta, e o que ele nao sustenta (DEFEITO 2)
// ---------------------------------------------------------------------------
// A secao 3.3 afirmava que um tau negativo "significa" que a forma mediana ordena na direcao
// contraria a da forma media. A secao 4 da MESMA entrega escreve, com o mesmo numero, que o
// valor e sorteio comum sob o nulo. Aqui se mede qual das duas leituras o numero suporta.
function etapaTau() {
  const e2 = etapa2();
  // P grande = o valor observado nao se distingue de sorteio uniforme das 5040 permutacoes.
  // Uma afirmacao sobre DIRECAO precisaria distinguir; a contagem amostral nao precisa, porque
  // e descricao do que foi observado e nao inferencia sobre o processo que o gerou.
  const LIMIAR_CONVENCIONAL = 0.05;
  return {
    tau_observado: e2.sete.tau_b,
    concordantes: e2.sete.concordantes,
    discordantes: e2.sete.discordantes,
    pares: e2.sete.pares,
    p_sob_o_nulo: e2.p7,
    limiar: LIMIAR_CONVENCIONAL,
    indistinguivel_de_acaso: e2.p7 > LIMIAR_CONVENCIONAL,
    // o que sobra quando a leitura de direcao cai: a contagem, que e observacao e nao inferencia
    sustenta_contagem: e2.sete.discordantes + " dos " + e2.sete.pares + " pares discordam",
  };
}

// ---------------------------------------------------------------------------
// ETAPA 3 — nao ha resultado de precedencia verificavel no bundle (DEFEITO 3)
// ---------------------------------------------------------------------------
// A entrega afirmava ineditismo em tres lugares. O papel secao 0.2 e literal: ausencia de
// precedente NAO estabelece originalidade, e sem referencia verificavel se declara a incerteza.
// A pergunta medida aqui e uma so: existe, dentro do bundle congelado, um resultado de
// precedencia que qualquer leitor possa conferir?
const VOCABULARIO = ["precedenc", "inedit", "originalidade"];
const FRASES_RETIRADAS = [
  "publicada pela primeira vez",
  "A consequencia que ninguem tinha medido",
  "e nao havia sido medido",
];

function etapaPrecedencia() {
  const docsDoBundle = ["prova-contexto.md", "instrucoes.md", "tarefa.md", "manifesto.md"];
  const ocorrenciasNoBundle = docsDoBundle.map((nome) => {
    const texto = lerLF(path.join(BUNDLE, nome)).toLowerCase();
    const porTermo = VOCABULARIO.map((t) => ({ termo: t, hits: texto.split(t).length - 1 }));
    return { arquivo: "bundle/" + nome, porTermo, total: porTermo.reduce((s, x) => s + x.hits, 0) };
  });

  // A unica mencao existente e uma linha de Exclusoes que APONTA para um resultado ("o resultado
  // esta na secao acima") sem que exista secao nenhuma que o publique. Isto se mede pelos
  // titulos do proprio arquivo, e nao por leitura minha.
  const prova = lerLF(path.join(BUNDLE, "prova-contexto.md"));
  const titulos = prova.split("\n").filter((l) => /^#{1,3} /.test(l)).map((l) => l.trim());
  const secaoDePrecedencia = titulos.filter((t) => VOCABULARIO.some((v) => t.toLowerCase().includes(v)));
  const linhaQueAponta = prova.split("\n").filter((l) => l.includes("varredura de precedencia"));

  const entrega = lerLF(ENTREGA);

  // A errata r4 (secao 16) CITA as tres frases retiradas, porque apagar uma frase retirada
  // esconde o que foi retirado. Entao a contagem que interessa e a de ocorrencias FORA dela:
  // dentro da secao 16 a frase e citacao datada; fora dela seria a afirmacao ainda de pe.
  const MARCA_ERRATA_R4 = "\n## 16. Errata r4";
  const corte = entrega.indexOf(MARCA_ERRATA_R4);
  const fronteiraEncontrada = corte !== -1;
  const corpo = fronteiraEncontrada ? entrega.slice(0, corte) : entrega;
  const errataR4 = fronteiraEncontrada ? entrega.slice(corte) : "";

  const vocabularioNoCorpo = VOCABULARIO.map((t) => ({
    termo: t,
    hits: corpo.toLowerCase().split(t).length - 1,
  }));
  const frasesVivas = FRASES_RETIRADAS.map((f) => ({
    frase: f,
    fora_da_errata: corpo.split(f).length - 1,
    citada_na_errata: errataR4.split(f).length - 1,
  }));

  return {
    ocorrenciasNoBundle,
    total_no_bundle: ocorrenciasNoBundle.reduce((s, x) => s + x.total, 0),
    titulos_do_prova_contexto: titulos,
    secao_de_precedencia_publicada: secaoDePrecedencia,
    linhas_que_apontam_para_uma: linhaQueAponta,
    ha_resultado_verificavel: secaoDePrecedencia.length > 0,
    fronteira_da_errata_r4_encontrada: fronteiraEncontrada,
    vocabulario_no_corpo: vocabularioNoCorpo,
    frases_retiradas: frasesVivas,
  };
}

function main() {
  const e1 = etapa1();
  const et = etapaTau();
  const ep = etapaPrecedencia();

  console.log("=== ETAPA 1 — defeito 1: A e Q concordam em DOIS dos quatro, nao tres ===");
  console.log("W com m >= " + e1.m_robusto + ": " + e1.robustos.join(", "));
  console.log("vetor de postos A: [" + e1.vetorA.join(",") + "]");
  console.log("vetor de postos Q: [" + e1.vetorQ.join(",") + "]");
  for (const p of e1.posicoes) {
    console.log("  W=" + String(p.w).padStart(2) + "d  A=" + String(p.A).padStart(3) +
      " posto " + p.posto_A + "   Q=" + String(p.Q).padStart(3) + " posto " + p.posto_Q +
      "   " + (p.concorda ? "CONCORDA" : "discorda"));
  }
  console.log("concordam: " + e1.quantas_concordam + " de " + e1.de_quantas +
    "   discordam: " + e1.quantas_discordam + " de " + e1.de_quantas);
  console.log("postos envolvidos na discordancia: " + e1.postos_discordantes.join(", ") +
    "  -> cai no topo (posto 1): " + e1.discordancia_no_topo);
  console.log("argmax_A = " + e1.argmax_A + "d  contra  argmax_Q = " + e1.argmax_Q +
    "d   iguais: " + e1.argmax_igual);
  confere("A e Q concordam em exatamente 2 dos 4 postos de m >= 5", e1.quantas_concordam === 2);
  confere("a discordancia inclui o posto 1 (o topo)", e1.discordancia_no_topo);
  confere("os argmax das duas estatisticas diferem", !e1.argmax_igual);

  console.log("\n=== ETAPA 2 — defeito 2: o sinal de tau nao sustenta afirmacao de direcao ===");
  console.log("tau-b observado nos sete W: " + num(et.tau_observado, 4) +
    " (" + et.concordantes + " concordantes, " + et.discordantes + " discordantes, " +
    et.pares + " pares)");
  console.log("P(tau-b <= observado) sob o nulo pre-registrado da secao 1.4: " +
    num(et.p_sob_o_nulo, 4));
  console.log("indistinguivel de acaso ao limiar convencional de " + num(et.limiar, 2) + ": " +
    et.indistinguivel_de_acaso);
  console.log("o que o numero sustenta, e que nao e inferencia: " + et.sustenta_contagem);
  confere("P sob o nulo excede o limiar convencional", et.indistinguivel_de_acaso);
  confere("a contagem amostral e maioria discordante", et.discordantes > et.concordantes);

  console.log("\n=== ETAPA 3 — defeito 3: nao ha resultado de precedencia no bundle ===");
  for (const o of ep.ocorrenciasNoBundle) {
    console.log("  " + o.arquivo + ": " +
      o.porTermo.map((x) => x.termo + "=" + x.hits).join("  ") + "  total " + o.total);
  }
  console.log("titulos de bundle/prova-contexto.md: " + ep.titulos_do_prova_contexto.join(" | "));
  console.log("secao que PUBLICA resultado de precedencia: " +
    (ep.secao_de_precedencia_publicada.length
      ? ep.secao_de_precedencia_publicada.join(", ")
      : "NENHUMA"));
  for (const l of ep.linhas_que_apontam_para_uma) {
    console.log("linha que APONTA para uma: " + l.trim().slice(0, 220));
  }
  console.log("ha resultado de precedencia verificavel no bundle: " + ep.ha_resultado_verificavel);
  console.log("fronteira da secao 16 localizada na entrega: " +
    ep.fronteira_da_errata_r4_encontrada);
  console.log("vocabulario de precedencia no corpo da entrega (fora da secao 16): " +
    ep.vocabulario_no_corpo.map((x) => x.termo + "=" + x.hits).join("  "));
  for (const f of ep.frases_retiradas) {
    console.log("  frase retirada [" + f.frase + "]: " + f.fora_da_errata +
      " fora da errata, " + f.citada_na_errata + " citada(s) na errata");
  }
  confere("o bundle nao publica secao com resultado de precedencia", !ep.ha_resultado_verificavel);
  confere("existe linha que aponta para um resultado que nao existe",
    ep.linhas_que_apontam_para_uma.length === 1);
  confere("a fronteira da secao 16 foi localizada", ep.fronteira_da_errata_r4_encontrada);
  confere("as tres frases de ineditismo sairam do corpo da entrega",
    ep.frases_retiradas.every((f) => f.fora_da_errata === 0));
  confere("as tres frases de ineditismo continuam citadas na errata",
    ep.frases_retiradas.every((f) => f.citada_na_errata >= 1));

  const ok = conferencias.filter(([, v]) => v).length;
  console.log("\n=== AUTOCONFERENCIA: " + ok + "/" + conferencias.length + " ===");
  for (const [nome, v] of conferencias) console.log("  [" + (v ? "ok" : "FALHOU") + "] " + nome);
  if (ok !== conferencias.length) process.exitCode = 1;
}

if (require.main === module) main();
module.exports = { etapa1, etapaTau, etapaPrecedencia };
