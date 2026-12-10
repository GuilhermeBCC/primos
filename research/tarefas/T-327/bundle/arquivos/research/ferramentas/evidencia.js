// research-meta
// id: research.ferramentas.evidencia
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-25
// atualizado_em: 2026-09-07
"use strict";

// Aferição de evidência: uma oportunidade é uma MEDIÇÃO, e medição só vale enquanto o que
// foi medido não se mexeu.
//
// O defeito que originou este módulo (`OP-412`, medido em 2026-08-25): nada ligava a OP aos
// arquivos que ela mediu. O conteúdo envelhecia, o documento continuava `aberta`, e a fila
// carregava afirmações que já não eram verdade. Medido sobre as 243 abertas com o histórico
// do git: 90 de 219 (41%) tinham tido pelo menos um arquivo citado alterado DEPOIS de a OP
// nascer, e a proporção subia com a idade — 23% nas de 0-2 dias, 42% nas de 3-7, 47% nas de
// 8-14. A `OP-404` foi o caso que estourou na mão: afirmava que a aresta
// `em_conformidade -> bloqueada` não existia; `OP-354` a criara no dia anterior.
//
// O idioma já existia no repositório e não foi inventado aqui: `propriedade.md` certifica o
// arquivo legado por `hash_legado`, e `recertificar.js` regrava quando ele se move. Este
// módulo é o mesmo contrato aplicado à oportunidade — e a frase que `recertificar.js` usa
// vale igual: recertificar é afirmar "olhei o arquivo hoje e é este".
//
// O que este módulo NÃO faz, de propósito:
//
// - não decide se a OP continua CERTA. Digest movido não quer dizer afirmação falsa; quer
//   dizer afirmação NÃO CONFERIDA. Quem conferiu foi quem escreveu, e o que ele leu mudou;
// - não inventa `estado` de aferição. `aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada`
//   são os seis canônicos (o sexto veio de `DEC-006`, por T-170, e é da MÁQUINA DE
//   OPORTUNIDADES, não desta aferição), e um estado guardado aqui envelheceria exatamente como
//   o conteúdo que ele pretende vigiar. A aferição é CALCULADA na hora, contra o disco, toda
//   vez. A frase anterior dizia "não inventa um sexto estado" e contava cinco: era verdadeira
//   sobre a lista de 2026-08 e virou falsa quando a lista cresceu — o argumento nunca dependeu
//   do número, e agora não depende mais dele por escrito;
// - não exige `medido_em` de quem já existe. Retroativo obrigatório já mordeu este
//   repositório duas vezes — `OP-019` (16 de 18 labs receberam texto vazio, a métrica passou
//   a contar o vazio, e virou a `T-034` que segue sem executor) e `OP-028`, que descartou o
//   campo novo justamente pelo custo da migração. Ausência de `medido_em` significa
//   "não aferível por declaração", não "aprovada".

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const TAMANHO_DIGEST = 12;

// Separador `@` e não `:` porque caminho de Windows carrega `:` na letra do drive, e o
// front matter guarda caminho relativo ao raiz do projeto justamente para não carregar.
const SEPARADOR = "@";
const AUSENTE = "ausente";

function digestDe(caminhoRelativo) {
  const absoluto = path.resolve(PROJECT_ROOT, caminhoRelativo);
  // Fora do projeto não é evidência deste repositório: recusar em vez de digerir.
  const raiz = PROJECT_ROOT + path.sep;
  if (absoluto !== PROJECT_ROOT && !absoluto.startsWith(raiz)) return null;
  try {
    return crypto.createHash("sha256").update(fs.readFileSync(absoluto)).digest("hex").slice(0, TAMANHO_DIGEST);
  } catch {
    return null;
  }
}

// Aceita `caminho@digest` e também `caminho` pelado — declarar o arquivo sem digest é
// dizer "a medição depende disto e eu não anotei o que li". Isso é aferível como AUSENTE
// de baseline, não como intacto: contar digest que ninguém gravou como "confere" seria o
// carimbo que este módulo existe para não dar.
function lerDeclaracao(metadata) {
  const bruto = metadata && metadata.medido_em;
  if (!bruto) return [];
  const itens = Array.isArray(bruto) ? bruto : [bruto];
  return itens
    .map((item) => String(item).trim())
    .filter(Boolean)
    .map((item) => {
      const corte = item.lastIndexOf(SEPARADOR);
      if (corte <= 0) return { caminho: item, gravado: null };
      return { caminho: item.slice(0, corte), gravado: item.slice(corte + 1) };
    });
}

function formatarDeclaracao(caminho, digest) {
  return `${caminho}${SEPARADOR}${digest || AUSENTE}`;
}

// O veredito, calculado contra o disco de agora:
//
//   intacto   — digest gravado bate com o de hoje. A medição continua de pé;
//   movido    — o arquivo mudou desde que a OP foi escrita. A afirmação não foi conferida
//               contra o que está lá agora;
//   sumido    — o arquivo não existe mais. Caso extremo de movido, separado porque o
//               conserto é outro: reapontar ou encerrar, não reler;
//   sem_base  — declarado sem digest, ou gravado como `ausente`. Não dá para aferir.
function aferir(metadata) {
  const declarados = lerDeclaracao(metadata);
  const intactos = [];
  const movidos = [];
  const sumidos = [];
  const semBase = [];
  for (const { caminho, gravado } of declarados) {
    const agora = digestDe(caminho);
    if (!gravado || gravado === AUSENTE) { semBase.push({ caminho, agora }); continue; }
    if (agora === null) { sumidos.push({ caminho, gravado }); continue; }
    if (agora === gravado) intactos.push({ caminho, digest: agora });
    else movidos.push({ caminho, gravado, agora });
  }
  return {
    declarou: declarados.length > 0,
    intactos,
    movidos,
    sumidos,
    semBase,
    // `desatualizada` é a pergunta que a fila faz. Sem declaração ela é `false`: não
    // sabemos que envelheceu, e afirmar que envelheceu seria inventar o que não medimos.
    desatualizada: movidos.length > 0 || sumidos.length > 0,
  };
}

// Uma linha por OP, do jeito que a fila e o triador precisam ler.
function resumo(veredito) {
  if (!veredito.declarou) return "sem `medido_em` — não aferível por declaração";
  if (veredito.sumidos.length) {
    return `evidência SUMIU: ${veredito.sumidos.map((x) => x.caminho).join(", ")}`;
  }
  if (veredito.movidos.length) {
    return `evidência MOVIDA desde a medição: ${veredito.movidos.map((x) => x.caminho).join(", ")}`;
  }
  if (veredito.semBase.length) {
    return `${veredito.semBase.length} arquivo(s) declarados sem digest — sem base de comparação`;
  }
  return `evidência intacta (${veredito.intactos.length} arquivo(s))`;
}

module.exports = { AUSENTE, PROJECT_ROOT, aferir, digestDe, formatarDeclaracao, lerDeclaracao, resumo };
