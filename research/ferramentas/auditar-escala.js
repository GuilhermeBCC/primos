#!/usr/bin/env node
// research-meta
// id: research.ferramentas.auditar-escala
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-11
// atualizado_em: 2026-08-11
"use strict";

// Varre os claims procurando UMA classe de defeito: grandeza afirmada no enunciado que o
// artefato citado nao alcanca.
//
// A classe foi descoberta a mao em `C-041` — o claim afirma 50,8 milhoes de primos citando
// um script que varre 10^7 (~620 mil); o numero vem de outro script, nao citado. Achar isso
// exigiu ler o fonte. Esta ferramenta existe para que a proxima ocorrencia nao precise de
// ninguem lendo fonte.
//
// O que ela NAO faz, e e importante: nao decide se o claim esta certo. Um claim pode estar
// correto e mal citado (`C-041` esta), e pode estar errado com citacao impecavel. Ela mede
// so o elo entre a grandeza afirmada e o alcance declarado no artefato.
//
// Falso positivo e aceitavel e esperado; silencio nao e. Toda incerteza vira
// `nao_verificavel` COM MOTIVO, nunca omissao.

const fs = require("node:fs");
const path = require("node:path");
const { parseRegistryFile } = require("../../lib/registry-parser");
const { RAIZES_PRESERVADAS, caminhoLegado, raizLegada } = require("../../lib/legado");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
// A varredura cobre SO a raiz do legado (`legacy/` hoje, `obsidian/` antes de 425706c), e a
// mensagem emitida abaixo dizia "nao encontrado no
// repositorio" — afirmacao sobre o repositorio inteiro tirada de um indice de um diretorio.
// Ha codigo executavel fora daqui: `lib/`, `bin/`, `brain.js`, `server.js` e 61 `.cpp` em
// `primesieve_src/`. T-010 herdou a frase e concluiu "artefato citado nao existe no
// repositorio" para 3 claims, sem qualificar o escopo, e o parecer unico nao pegou.
//
// Mesma classe do defeito da negativa em `preparar-linhagem.js`: relatar a varredura, nao
// o mundo. Se a lista mudar, a mensagem acompanha sozinha.
// A raiz vem de `legado.js` e nao de literal: a varredura e o denominador da mensagem
// ("nao encontrado em X"), e uma raiz errada aqui produz negativa verdadeira sobre lugar
// nenhum. Foi o que aconteceu entre 18 e 21/ago, quando `obsidian/` deixou de existir.
const BUSCA = [raizLegada(PROJECT_ROOT)];

// E uma raiz AUSENTE produz a mesma negativa, so que sem nenhum sinal. Medido em 2026-08-26
// numa revisao adversarial da liberacao de `OP-414`: com `legacy/` presente, os 80 claims saem
// como `{nao_verificavel:78, nao_alcanca:1, alcanca:1}`; com a pasta removida, saem como
// `{nao_verificavel:80}` — o unico `alcanca` e o unico `nao_alcanca` somem — e o processo
// termina com codigo 0 nos dois casos. Veredito trocado em silencio e pior que veredito
// ausente: quem le a saida nao tem como distinguir "auditei e nao alcanca" de "nao tinha o
// que auditar".
//
// `fontes-legadas/` nao resolve isto e nao foi feita para resolver: ela guarda as 547 origens
// DECLARADAS no manifesto, e esta varredura precisa da arvore inteira. Entao a checagem e
// explicita e barulhenta, e a decisao de seguir mesmo assim tem de ser escrita na linha de
// comando.
// A checagem NAO e `existsSync(BUSCA[0])`. Sem `legacy/`, `raizLegada` cai para
// `fontes-legadas/`, que existe — e uma guarda por existencia passaria batido enquanto varria
// 548 arquivos no lugar de 4.043. O que decide e se a raiz resolvida e a arvore COMPLETA.
const raizResolvida = BUSCA[0];
const raizParcial = RAIZES_PRESERVADAS.includes(raizResolvida); // T-328: `fontes/fontes-legadas` ou, antes do movimento, `fontes-legadas`
const raizSumida = !fs.existsSync(path.join(PROJECT_ROOT, raizResolvida));
const varreduraIncompleta = raizParcial || raizSumida;

if (varreduraIncompleta && !process.argv.includes("--sem-legado")) {
  console.error(`[auditar-escala] varredura incompleta: raiz resolvida = ${raizResolvida}`);
  console.error("");
  if (raizParcial) {
    console.error("`fontes/fontes-legadas/` guarda apenas as 547 origens DECLARADAS no manifesto, nao a");
    console.error("arvore legada inteira. Esta ferramenta procura o artefato citado por cada claim,");
    console.error("e a maioria deles nao e origem declarada de entidade nenhuma.");
  } else {
    console.error("Nenhuma raiz legada existe em disco.");
  }
  console.error("");
  console.error("Rodar assim faz TODO claim sair como `nao_verificavel` — o que nao e um");
  console.error("resultado, e a ausencia de um. Medido em 2026-08-26: com a arvore completa os");
  console.error("80 claims saem `{nao_verificavel:78, nao_alcanca:1, alcanca:1}`; sem ela, saem");
  console.error("`{nao_verificavel:80}`. Dois vereditos trocados, e antes desta guarda o processo");
  console.error("terminava com codigo 0 nos dois casos.");
  console.error("");
  console.error("Se a intencao e mesmo auditar sem a arvore legada, declare: --sem-legado");
  process.exit(2);
}
if (varreduraIncompleta) {
  console.error(`[auditar-escala] AVISO: --sem-legado ativo; raiz resolvida = ${raizResolvida}.`);
  console.error("[auditar-escala] Todo `nao_verificavel` abaixo significa `nao procurado`, nao `procurado e nao achado`.");
}

// --- grandezas afirmadas no enunciado -------------------------------------------------
// Ordem importa: 10^12 casa antes de 12 solto.
const PADROES = [
  { re: /(\d+(?:[.,]\d+)?)\s*[·x×*]?\s*10\s*\^?\s*\{?(\d+)\}?/gi, valor: (m) => Number(String(m[1]).replace(",", ".")) * 10 ** Number(m[2]) },
  { re: /10([⁰-⁹²³¹]+)/g, valor: (m) => 10 ** Number([...m[1]].map(sobrescrito).join("")) },
  { re: /(\d+(?:[.,]\d+)?)\s*(?:milh(?:o|õ)es|milhao|milhões|M)\b/gi, valor: (m) => Number(String(m[1]).replace(",", ".")) * 1e6 },
  { re: /(\d+(?:[.,]\d+)?)\s*(?:bilh(?:o|õ)es|bilhao|B)\b/gi, valor: (m) => Number(String(m[1]).replace(",", ".")) * 1e9 },
  { re: /(\d{1,3}(?:\.\d{3}){2,})/g, valor: (m) => Number(m[1].split(".").join("")) },
  { re: /\b(\d{4,})\b/g, valor: (m) => Number(m[1]) },
];

const SOBRESCRITOS = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
function sobrescrito(caractere) { return SOBRESCRITOS[caractere] ?? ""; }

function grandezas(texto) {
  const achados = [];
  for (const { re, valor } of PADROES) {
    re.lastIndex = 0;
    for (const m of texto.matchAll(re)) {
      const v = valor(m);
      if (Number.isFinite(v) && v >= 1000) achados.push({ trecho: m[0].trim(), valor: v });
    }
  }
  return achados;
}

// --- alcance declarado no artefato ----------------------------------------------------
// Le limites literais do fonte. Nao executa nada: o objetivo e comparar o que o codigo
// DECLARA com o que o claim AFIRMA, e executar mudaria a pergunta.
// Dois niveis, e a ordem entre eles e o conserto de um erro que a primeira versao cometeu.
//
// A primeira versao tomava o MAIOR literal numerico do fonte. Em `frente_a_nicolas.cpp` isso
// pegou um `1e18` — que nao e o limite da varredura, e sim uma constante de comparacao — e
// concluiu que o script alcancava 10^18. O script varre 10^7. A ferramenta deu 'alcanca'
// exatamente no caso para o qual foi construida.
//
// Limite NOMEADO (LIMIT, NMAX, BOUND...) e uma declaracao de intencao do autor; literal solto
// e ruido. Quando ha nomeado, so ele vale.
const LIMITES_NOMEADOS = [
  /\b(?:[A-Z_]*(?:LIMIT|LIMITE|MAX|BOUND|CEIL|TOPO)[A-Z_]*)\s*=\s*([0-9][0-9_']*)(?:ULL|UL|LL|L|u)?/g,
  /\b(?:[A-Z_]*(?:LIMIT|LIMITE|MAX|BOUND)[A-Z_]*)\s*=\s*1e(\d+)\b/gi,
  /\b(?:[A-Z_]*(?:LIMIT|LIMITE|MAX|BOUND)[A-Z_]*)\s*=\s*10\s*\*\*\s*(\d+)/g,
];
const LIMITES_SOLTOS = [
  /\brange\s*\(\s*(?:[0-9_]+\s*,\s*)?([0-9][0-9_]*)\s*\)/g,
  /\b10\s*\*\*\s*(\d+)\b/g,
  /\b1e(\d+)\b/gi,
];

function coletar(fonte, padroes, exponencial) {
  let maior = 0;
  const evidencias = [];
  for (const re of padroes) {
    re.lastIndex = 0;
    for (const m of fonte.matchAll(re)) {
      const v = exponencial(re) ? 10 ** Number(m[1]) : Number(String(m[1]).replace(/[_']/g, ""));
      if (!Number.isFinite(v) || v < 1000) continue;
      if (v > maior) maior = v;
      evidencias.push(`${m[0].trim()} -> ${v.toExponential(2)}`);
    }
  }
  return { maior, evidencias: evidencias.slice(0, 4) };
}

function alcance(fonte) {
  const nomeados = coletar(fonte, LIMITES_NOMEADOS, (re) => /1e|\*\*/.test(re.source));
  if (nomeados.maior) return { ...nomeados, origem: "limite nomeado" };
  const soltos = coletar(fonte, LIMITES_SOLTOS, (re) => /1e|\*\*/.test(re.source));
  return { ...soltos, origem: soltos.maior ? "literal solto (sem limite nomeado no fonte)" : "nenhum" };
}

// O claim conta PRIMOS; o script declara um limite em x. Comparar os dois numeros crus
// compara unidades diferentes. Quando o enunciado fala em primos, o alcance efetivo do
// script e pi(limite), nao o limite — e a diferenca e de duas ordens de grandeza.
const contaPrimos = (texto) => /\bprimos?\b/i.test(texto);
const piAprox = (x) => (x < 3 ? 0 : x / Math.log(x));

// --- localizacao do artefato ----------------------------------------------------------
function indiceDeArquivos() {
  const indice = new Map();
  const andar = (dir) => {
    let entradas;
    try { entradas = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entradas) {
      if (e.name === "node_modules" || e.name.startsWith(".git")) continue;
      const alvo = path.join(dir, e.name);
      if (e.isDirectory()) andar(alvo);
      else {
        if (!indice.has(e.name)) indice.set(e.name, []);
        indice.get(e.name).push(path.relative(PROJECT_ROOT, alvo).split(path.sep).join("/"));
      }
    }
  };
  for (const raiz of BUSCA) andar(path.join(PROJECT_ROOT, raiz));
  return indice;
}

const EXECUTAVEL = /\.(c|cc|cpp|cxx|h|hpp|py|js|mjs|ts|rs|go|java|sh)$/i;

function artefatosCitados(evidencia, indice) {
  const nomes = [...String(evidencia).matchAll(/`([^`]+)`/g)].map((m) => m[1].trim());
  const soltos = String(evidencia).match(/\b[\w.-]+\.(?:c|cc|cpp|py|js|rs|go|sh)\b/g) || [];
  const candidatos = [...new Set([...nomes, ...soltos])].map((n) => n.split("/").pop());
  const resolvidos = [];
  const ausentes = [];
  for (const nome of candidatos) {
    if (!EXECUTAVEL.test(nome)) continue;
    const caminhos = indice.get(nome);
    if (caminhos && caminhos.length) resolvidos.push({ nome, caminhos });
    else ausentes.push(nome);
  }
  return { resolvidos, ausentes, citadosNaoExecutaveis: candidatos.filter((n) => !EXECUTAVEL.test(n)) };
}

// --- auditoria ------------------------------------------------------------------------
// Tolerancia: o claim arredonda ("50.8M" para 50.847.534), e o script pode varrer um pouco
// alem. So conta como 'nao alcanca' quando a folga passa de 20% — abaixo disso e
// arredondamento, nao exagero.
const FOLGA = 1.2;

function auditar(projectRoot = PROJECT_ROOT) {
  const registry = parseRegistryFile(caminhoLegado(projectRoot, "brain", "REGISTRY.md"));
  const indice = indiceDeArquivos();
  const linhas = [];
  for (const claim of registry.claims) {
    const afirmadas = grandezas(String(claim.claim || ""));
    const { resolvidos, ausentes, citadosNaoExecutaveis } = artefatosCitados(claim.evidence, indice);

    if (!afirmadas.length) {
      linhas.push({ id: claim.id, veredito: "nao_verificavel", motivo: "enunciado nao afirma grandeza numerica >= 1000" });
      continue;
    }
    const maiorAfirmada = afirmadas.reduce((a, b) => (b.valor > a.valor ? b : a));
    if (!resolvidos.length) {
      const motivo = ausentes.length
        ? `artefato citado nao encontrado sob ${BUSCA.join(", ")}/ (escopo da varredura, nao o repositorio inteiro): ${ausentes.join(", ")}`
        : citadosNaoExecutaveis.length
          ? `evidencia cita documento, nao codigo: ${citadosNaoExecutaveis.slice(0, 3).join(", ")}`
          : "evidencia nao cita artefato executavel";
      linhas.push({ id: claim.id, veredito: "nao_verificavel", motivo, afirmada: maiorAfirmada });
      continue;
    }
    let melhor = { maior: 0, evidencias: [], caminho: null };
    for (const artefato of resolvidos) {
      for (const caminho of artefato.caminhos) {
        let fonte;
        try { fonte = fs.readFileSync(path.join(projectRoot, caminho), "utf8"); } catch { continue; }
        const a = alcance(fonte);
        if (a.maior > melhor.maior) melhor = { ...a, caminho };
      }
    }
    if (!melhor.maior) {
      linhas.push({
        id: claim.id, veredito: "nao_verificavel", afirmada: maiorAfirmada,
        motivo: `artefato encontrado mas nao declara limite literal: ${resolvidos.map((r) => r.nome).join(", ")}`,
      });
      continue;
    }
    const emPrimos = contaPrimos(String(claim.claim || ""));
    const efetivo = emPrimos ? piAprox(melhor.maior) : melhor.maior;
    const alcanca = efetivo * FOLGA >= maiorAfirmada.valor;
    linhas.push({
      id: claim.id,
      veredito: alcanca ? "alcanca" : "nao_alcanca",
      afirmada: maiorAfirmada,
      alcance: melhor.maior,
      artefato: melhor.caminho,
      evidenciasDeLimite: melhor.evidencias,
      unidade: emPrimos ? `contagem de primos; alcance efetivo pi(${melhor.maior.toExponential(2)}) = ${efetivo.toExponential(2)}` : "grandeza direta",
      motivo: alcanca
        ? `${maiorAfirmada.trecho} <= alcance efetivo ${efetivo.toExponential(2)} (${melhor.origem})`
        : `enunciado afirma ${maiorAfirmada.trecho} (${maiorAfirmada.valor.toExponential(2)}); o artefato citado alcanca ${efetivo.toExponential(2)}${emPrimos ? ` primos, de um limite ${melhor.maior.toExponential(2)}` : ""} (${melhor.origem})`,
    });
  }
  return linhas;
}

if (require.main === module) {
  const linhas = auditar();
  const contagem = {};
  for (const l of linhas) contagem[l.veredito] = (contagem[l.veredito] || 0) + 1;
  for (const l of linhas.filter((x) => x.veredito === "nao_alcanca")) {
    console.log(`[NAO ALCANCA] ${l.id}: ${l.motivo}`);
    console.log(`              artefato: ${l.artefato}`);
    console.log(`              limites lidos: ${l.evidenciasDeLimite.join(" | ")}`);
  }
  console.log("");
  console.log(`${linhas.length} claims auditados: ${JSON.stringify(contagem)}`);
  if (process.argv.includes("--tudo")) {
    for (const l of linhas.filter((x) => x.veredito !== "nao_alcanca")) console.log(`  ${l.veredito.padEnd(16)} ${l.id}  ${l.motivo}`);
  }
}

module.exports = { alcance, auditar, grandezas };
