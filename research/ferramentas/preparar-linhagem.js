#!/usr/bin/env node
// research-meta
// id: research.ferramentas.preparar-linhagem
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-08-31
"use strict";

// Prepara uma linhagem legada para a fase `preparada`, conforme
// research/governanca/protocolos/migracao-entidade.md.
//
// Invariantes que esta ferramenta existe para garantir — e que a mao humana erra:
//   1. o corpo do destino e o original VERBATIM; nada e reescrito;
//   2. nenhum campo epistemologico e atribuido no front matter;
//   3. o que o legado declara sobre si e TRANSCRITO como citacao literal;
//   4. origem, digest e data ficam registrados no proprio documento.
//
// DOIS ATOS, e a separacao e o que OP-017 comprou. Ate 12/ago esta ferramenta escrevia direto
// em research/linhagens/ e em propriedade.md — superficie canonica — e NENHUM dos papeis do
// fluxo tem autoridade para isso: `agente-cientifico` so escreve na propria outbox, e a
// restricao e enforcada em montar-contexto.js#validateOutboxWrite. Seis tarefas de migracao
// ficaram inexecutaveis por isso: quem as aceitasse violaria o proprio papel.
//
//   preparar   executor, dentro da tarefa. Com --destino e --propriedade apontando para a
//              outbox, nada sai dela. Produz os documentos e as LINHAS de propriedade.
//   aplicar    revisor-integrador, unico papel que toca superficie canonica. Reverifica a
//              proveniencia contra o legado ANTES de mover — se o digest que o documento
//              declara nao bate com a origem hoje, a integracao para.
//
// A reverificacao e o que torna o segundo ato mais que um `mv`: e a condicao 1 da lista do
// integrador (proveniencia e hashes) aplicada a um lote que ele nao produziu.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { dataLocal } = require("./metadata");
const { appendHistory, createHistory } = require("./historico");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const OWNERSHIP = path.join(PROJECT_ROOT, "research", "migracao", "propriedade.md");

// Linhas que declaram estado no legado. Casam o rotulo; o valor vai verbatim.
const PADROES_DECLARACAO = [
  // `status_global:` e `status_final:` sao o mesmo rotulo com sufixo, e o padrao exigia
  // que os dois-pontos viessem colados em `status` (OP-092).
  /^\s*[*_>#\s-]*\**\s*status(?:_[a-z]+)?\s*\**\s*[:：]/i,
  /^\s*[*_>#\s-]*\**\s*n[íi]vel de rigor\s*\**\s*[:：]/i,
  // Forma de chave usada dentro de blocos cercados por documentos do lote STV.
  // Sem ela, `status_global:` da linha seguinte era transcrito, mas `nivel_rigor:`
  // era descartado apesar de estar na mesma cerca (OP-158).
  /^\s*[*_>#\s-]*\**\s*n[íi]vel_rigor\s*\**\s*[:：]/i,
  // `Nível:` seco, sem "de Rigor". `B-005` declara `Nível: R1 — verificacao numerica de
  // teoremas conhecidos` e `N-002` declara `**Nível:** R1 exploratorio`; o padrao acima
  // exige as palavras "de rigor" entre o rotulo e os dois-pontos e perdia os dois.
  /^\s*[*_>#\s-]*\**\s*n[íi]vel\s*\**\s*[:：]/i,
  /^\s*[*_>#\s-]*\**\s*rigor\s*\**\s*[:：]/i,
  /^\s*[*_>#\s-]*\**\s*validade\s*\**\s*[:：]/i,
  /^\s*[*_>#\s-]*\**\s*classe de refuta[cç][aã]o\s*\**\s*[:：]/i,
];

// Declaracao escrita como CABECALHO, com o valor na linha seguinte — `## Status` e nao
// `Status:`. Os padroes acima exigem dois-pontos e perdiam essas, e o documento preparado
// passava a afirmar "o original declara: nada sobre status ou rigor" sobre original que
// declarava (OP-039). Transcrever de menos e pior que nao transcrever: afirma ausencia.
const PADROES_CABECALHO = [
  /^\s{0,3}#{1,6}\s*\**\s*status\s*\**\s*$/i,
  /^\s{0,3}#{1,6}\s*\**\s*(n[íi]vel de )?rigor\s*\**\s*$/i,
  /^\s{0,3}#{1,6}\s*\**\s*validade\s*\**\s*$/i,
  /^\s{0,3}#{1,6}\s*\**\s*classe de refuta[cç][aã]o\s*\**\s*$/i,
];

const sha256 = (file) => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const rel = (abs) => path.relative(PROJECT_ROOT, abs).replace(/\\/g, "/");

// Transcricao: cita literalmente o que o original declara. Nao interpreta.
// Uma declaracao pode vir no MEIO da linha, separada por barras: o legado escreve
// `> **Claim C-019** | Data: 22/mai/2026 | Status: ✅ Validado`, e um padrao ancorado no
// inicio perde o `Status:` que esta depois da segunda barra. A linha inteira vem primeiro
// para que o caso comum siga sendo o caso comum.
// Alem da barra, o travessao separa declaracao do resto do titulo: o legado escreve
// `# Auditoria de Tautologia do dataset W3 (c6) — status_global: PASSOU` na LINHA 1, e
// nenhuma das duas rotas alcancava — a de cabecalho exige que o cabecalho contenha so o
// rotulo, e a de segmento so quebrava em `|` (OP-092).
const SEPARADORES = /[|—–]/;
function segmentos(linha) {
  return SEPARADORES.test(linha) ? [linha, ...linha.split(SEPARADORES)] : [linha];
}

// O veredito costuma vir em negrito, com prosa de continuacao na MESMA linha:
// `**INCONCLUSIVO por orcamento computacional; R1.** Nenhuma afirmacao sobre a`. Levar a
// linha toda transcreveria meia frase cortada e o proprio `**` junto; o vao em negrito e
// a declaracao, e a prosa depois dele e comentario.
function valorDeclarado(linha) {
  const negrito = linha.match(/^\s*\*\*(.+?)\*\*/);
  if (negrito) return negrito[1].trim();
  return linha.replace(/^[\s*_>-]+/, "").replace(/\s+$/, "");
}

// O negrito que envolve o ROTULO nao e conteudo: `**Nível:**` e `**Status**:` deixam um
// `**` orfao colado nos dois-pontos quando so a decoracao da esquerda e removida. Estas
// duas formas sao tratadas pelo comeco da linha de proposito — negrito no VALOR
// (`Status: **VALIDADO**`) e conteudo do original, e sai verbatim.
function limparRotulo(trecho) {
  return trecho
    .replace(/^(\s*)\*\*([^*]*?[:：])\*\*/, "$1$2")
    .replace(/^(\s*)\*\*([^*]*?)\*\*(\s*[:：])/, "$1$2$3");
}

// Rotulo casado sem sobra na propria linha: o valor pode estar no bloco cercado
// logo abaixo (```...```), nao numa linha de prosa — o legado escreve `Status:`
// sozinho, uma linha em branco, e o valor dentro da cerca. Sem isto o achado citava
// so o rotulo, como `auditoria_promocao_s512_c3_k5_v1.md` (`Status:` vazio, perdendo
// `status: PASSOU`) e `c10_assinatura_hiperplanos_2026-05-10.md` (perdendo
// `C10_ASSINATURA_HIPERPLANOS_OK`) — medido em 46/402 preparados canonicos (OP-079).
function valorEmCerca(linhas, apartirDe) {
  let j = apartirDe;
  while (j < linhas.length && !linhas[j].trim()) j += 1;
  if (j >= linhas.length || !/^\s*```/.test(linhas[j])) return null;
  const conteudo = [];
  for (j += 1; j < linhas.length && !/^\s*```/.test(linhas[j]); j += 1) conteudo.push(linhas[j]);
  const texto = conteudo.join(" ").trim();
  return texto || null;
}

function transcrever(conteudo) {
  const achados = [];
  // A VARREDURA de rotulos para em 80 linhas (custo de escanear o documento inteiro
  // por declaracao). Mas o valor de um rotulo achado perto da borda pode estar numa
  // linha alem dela — em `auditoria_promocao_s512_c3_k5_v1.md` o rotulo `Status:` e a
  // linha 78 e o valor esta na cerca que fecha na 82; cortar o LOOKAHEAD no mesmo
  // teto da varredura reproduzia o defeito de OP-079 so nesta borda. `linhas` fica
  // capado para a varredura; `todas` alimenta os lookaheads de janela e cerca.
  const todas = conteudo.split(/\r?\n/);
  const linhas = todas.slice(0, 80);
  for (const [i, linha] of linhas.entries()) {
    // Cabecalho: o rotulo esta nesta linha e o valor na proxima nao vazia.
    if (PADROES_CABECALHO.some((p) => p.test(linha))) {
      const janela = todas.slice(i + 1, i + 4);
      const inicio = janela.findIndex((l) => l.trim());
      if (inicio !== -1) {
        // Acumula as linhas nao-vazias ate a proxima linha em branco (ou o fim da
        // janela de 3 linhas): o legado quebra o paragrafo por LARGURA, nao por
        // sentido, e `find()` levava so a primeira linha fisica, cortando a
        // continuacao sem marca de elisao — em `prova_composicao_j_2u_v1` a frase
        // perdida era "Promovido a R3 como identidade global." (OP-075).
        const paragrafo = [];
        for (let j = inicio; j < janela.length && janela[j].trim(); j += 1) paragrafo.push(janela[j].trim());
        const valor = paragrafo.join(" ");
        const rotulo = linha.replace(/^[\s#*_-]+/, "").replace(/[\s*_]+$/, "");
        const par = `${rotulo}: ${valorDeclarado(valor)}`;
        if (!achados.includes(par)) achados.push(par);
      }
      // O caso medido por OP-158 tem cinco declarações legítimas: os quatro rótulos
      // já transcritos e `nivel_rigor:` dentro da cerca. Parar em quatro fazia o
      // novo rótulo expulsar o status cercado posterior, regredindo OP-079.
      if (achados.length >= 5) break;
      continue;
    }
    for (const trecho of segmentos(linha)) {
      if (!PADROES_DECLARACAO.some((p) => p.test(trecho))) continue;
      let limpa = limparRotulo(trecho).replace(/^[\s*_>#-]+/, "").replace(/\s+$/, "");
      if (/[:：]\s*$/.test(limpa)) {
        const cerca = valorEmCerca(todas, i + 1);
        if (cerca) limpa = `${limpa} ${cerca}`;
      }
      if (limpa && !achados.includes(limpa)) achados.push(limpa);
      break; // uma declaracao por linha: o segmento vence a linha inteira
    }
    if (achados.length >= 5) break;
  }
  return achados;
}

const slugificar = (texto) => texto.normalize("NFD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Corte silencioso fazia o ID parecer completo e podia apagar justamente o sufixo que
// distingue versao ou estado (`v1`, `beta`). Preservamos o teto, mas todo corte passa a
// carregar uma marca visivel e um digest do slug INTEIRO. `idsUnicos` ainda e a guarda
// final contra a remota colisao do prefixo de digest.
function slugLimitado(texto, tamanho) {
  const inteiro = slugificar(texto);
  if (inteiro.length <= tamanho) return inteiro;
  const marca = `-e-${crypto.createHash("sha256").update(inteiro).digest("hex").slice(0, 10)}`;
  const prefixo = inteiro.slice(0, tamanho - marca.length).replace(/-+$/g, "");
  return `${prefixo}${marca}`;
}

// O ID preserva o ID local quando existe (a norma exige: IDs locais recebem apenas
// namespace qualificador). Quando nao existe, deriva do basename — que NAO e unico:
// quatro `RESUMO.md` em frentes diferentes colidem. Por isso `idsUnicos` abaixo
// reprocessa os colididos a partir do caminho, antes de qualquer escrita.
function idPara(prefixo, caminhoRel) {
  const base = path.basename(caminhoRel, ".md");
  const local = base.match(/^((?:[A-Z]{1,3}-)?(?:N|B|PP|P|exp)[-_]?\d+[a-z]?)/i);
  if (local) return `${prefixo}-${local[1].replace(/_/g, "-")}`;
  return `${prefixo}-${slugLimitado(base, 50)}`;
}

// Desambigua pelo caminho relativo a raiz comum da linhagem, e falha se ainda colidir —
// nunca grava com ID duplicado, e nunca grava nada se algum ID for irresoluvel.
function idsUnicos(prefixo, caminhos) {
  const segmentos = caminhos.map((c) => c.split("/").slice(0, -1));
  let comum = 0;
  while (segmentos.every((s) => s[comum] && s[comum] === segmentos[0][comum])) comum += 1;

  const ids = new Map();
  const contagem = {};
  for (const c of caminhos) {
    const id = idPara(prefixo, c);
    contagem[id] = (contagem[id] || 0) + 1;
    ids.set(c, id);
  }
  for (const [c, id] of ids) {
    if (contagem[id] === 1) continue;
    const rel = c.split("/").slice(comum).join("/").replace(/\.md$/, "");
    ids.set(c, `${prefixo}-${slugLimitado(rel, 70)}`);
  }
  const vistos = new Map();
  for (const [c, id] of ids) {
    if (vistos.has(id)) throw new Error(`ID duplicado irresoluvel '${id}': ${vistos.get(id)} e ${c}`);
    vistos.set(id, c);
  }
  return ids;
}

// O campo `motivo` do inventario as vezes carrega INSTRUCAO DE RECORTE — "apenas a secao
// 'O que NAO fazer' deve migrar" — e nenhuma ferramenta do fluxo recorta: a preparacao
// grava o arquivo inteiro por invariante (`dest.endsWith(conteudo)`), e essa invariante e
// o que torna a transcricao verificavel. Recortar aqui seria trocar transcricao por
// edicao, que e exatamente o que a fase `preparada` proibe.
//
// O que se perdia era a INTENCAO: `KUM-log-pesquisa.md` saiu com os 2575 bytes integrais e
// nada no preparado dizia que 3 licoes eram o alvo e o resto andaime de um rito
// descontinuado. Quem classificasse na fase `migrada` leria o documento inteiro sem saber.
// Agora a intencao viaja junto, como transcricao e nao como acao — mesma regra que vale
// para status e rigor.
//
// Medido no inventario inteiro antes de escrever isto: **1 linha em 1218** pede recorte
// (`crivagem_kummer_altas_dimensoes/LOG_PESQUISA.md`). E classe e nao caso — reaparece em
// qualquer lote onde o classificador escreva recorte —, mas a incidencia justifica
// carregar a intencao, nao construir um motor de corte.
const RX_RECORTE = /\b(apenas|somente|s[óo])\s+(a|as|o|os)?\s*(se[cç][aã]o|li[cç][oõ]es|parte|trecho|item|primeira|ultima)/i;
const pedeRecorte = (motivo) => RX_RECORTE.test(String(motivo || ""));

function normalizarLastroNaoMarkdown(valor) {
  if (valor === undefined) return [];
  if (!Array.isArray(valor)) throw new Error("lastro_nao_markdown deve ser lista");
  return valor.map((item, i) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) throw new Error(`lastro_nao_markdown[${i}] deve ser objeto`);
    const caminho = String(item.caminho_historico || "").trim();
    const estado = String(item.estado || "").trim();
    const funcao = String(item.funcao || "").trim();
    if (!caminho || !estado || !funcao) throw new Error(`lastro_nao_markdown[${i}] exige caminho_historico, estado e funcao`);
    if (!new Set(["preservado", "nao_preservado"]).has(estado)) throw new Error(`lastro_nao_markdown[${i}].estado invalido: ${estado}`);
    return { caminho, estado, funcao };
  });
}

function prepararUm(prefixo, origemRel, tipoDocumento, destDir, data, idResolvido, papel, motivo, lastroNaoMarkdown) {
  const origemAbs = path.join(PROJECT_ROOT, origemRel);
  const conteudo = fs.readFileSync(origemAbs, "utf8");
  const digest = sha256(origemAbs);
  const id = idResolvido || idPara(prefixo, origemRel);
  const destAbs = path.join(destDir, `${id}.md`);
  const declaracoes = transcrever(conteudo);
  const lastros = normalizarLastroNaoMarkdown(lastroNaoMarkdown);

  const cabecalho = [
    "---",
    `id: ${id}`,
    `tipo_documento: ${tipoDocumento}`,
    "estado_documental: em_revisao",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    "> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase",
    "> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou",
    "> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,",
    "> não atribui (`research/governanca/protocolos/migracao-entidade.md`).",
    ">",
    // `criado_em`/`atualizado_em` no front matter datam ESTE artefato preparado — a data
    // do ato de migracao —, nao a origem legada. Sem isto, uma origem sem front matter
    // (ex.: `01_hipotese_espectral_aneis.md`, que abre direto em `# Hipotese...`) fica
    // carimbada com a data de hoje e a ordem cronologica se inverte: quem le so o
    // preparado le uma pergunta datada de agosto que na verdade foi respondida em maio
    // (C-072). Testado tambem contra origem COM `criado_em` proprio no front matter: a
    // ferramenta sobrescreve nos dois casos — o defeito e mais largo do que "so origem
    // sem front matter" media a principio (OP-071). Preservar a data original exigiria
    // um campo novo (`preparado_em`) e decidir o passivo ja integrado; a saida barata e
    // esta linha, que nao inventa campo nem mexe no que ja foi migrado.
    "> - **`criado_em`/`atualizado_em` datam esta preparação, não a origem legada** — a datação original, se existir, está no corpo verbatim abaixo (ou no bloco `o original declara`, quando reconhecida).",
    `> - **origem legada:** \`${origemRel}\``,
    `> - **digest da origem:** \`${digest.slice(0, 16)}…\``,
    declaracoes.length
      ? `> - **o original declara:** ${declaracoes.map((d) => `*"${d}"*`).join(" · ")}`
      // A negativa dizia *"o original declara: nada sobre status ou rigor"* — afirmacao
      // sobre o DOCUMENTO feita a partir de uma lista de padroes. Toda vez que o legado
      // declarava numa forma nao prevista, o preparado mentia com a assinatura da
      // ferramenta: aconteceu com cabecalho Markdown (OP-039), com rotulo depois de barra
      // e com veredito em negrito (OP-042/045/049), com rotulo apos travessao no titulo
      // (OP-092) e com rigor declarado em prosa (OP-080). Cada conserto anterior
      // acrescentou um padrao e deixou a mentira de pe para o proximo formato.
      //
      // Agora a linha relata a VARREDURA, que e o que a ferramenta de fato sabe. Nao
      // fecha OP-080 — prosa continua sem ser reconhecida —, mas transforma uma asercao
      // falsa numa verdadeira, e passa a decisao a quem classifica na fase `migrada`.
      : "> - **nenhum rotulo de status ou rigor reconhecido** nas 80 primeiras linhas. Isto e sobre a varredura, nao sobre o original: ele pode declarar em prosa ou em forma nao prevista, e a leitura cabe a fase `migrada`.",
    ...(pedeRecorte(motivo)
      ? [`> - **o inventario pediu recorte, e a preparacao NAO recorta:** *"${String(motivo).trim()}"* — o corpo abaixo e o original inteiro, e a selecao e trabalho da fase \`migrada\`.`]
      : []),
    ...(lastros.length
      ? lastros.map((item) => `> - **lastro não-Markdown declarado pelo inventário:** caminho histórico \`${item.caminho}\`; estado \`${item.estado}\`; função: ${item.funcao}`)
      : ["> - **lastro não-Markdown não aferido pelo inventário** — esta ausência de lista não significa que o documento não dependa de programa, dado ou saída fora do Markdown."]),
    "",
    "---",
    "",
  ].join("\n");

  fs.writeFileSync(destAbs, cabecalho + conteudo, "utf8");
  if (!fs.readFileSync(destAbs, "utf8").endsWith(conteudo)) {
    throw new Error(`corpo nao preservado verbatim em ${id}`);
  }
  createHistory(destAbs, {
    motivo: `migrado do legado na fase preparada; corpo verbatim, sem atribuir rigor nem estado epistemologico`,
    // O papel deixou de ser fixo em "arquiteto": quando isto roda dentro de uma tarefa, quem
    // prepara e o executor dela, e o historico tem de dizer quem foi de verdade.
    papel: papel || "arquiteto",
    origem: `preparacao da linhagem ${prefixo}`,
    data,
    root: PROJECT_ROOT,
  });
  return { id, entidade: `${prefixo}-${id.slice(prefixo.length + 1)}`.toUpperCase(), origemRel, destRel: rel(destAbs), digest, declaracoes, lastros };
}

const linhaPropriedade = (r, data, destRel) =>
  `| ${r.entidade} | obsidian | ${destRel || r.destRel} | preparada | ${r.origemRel} | ${r.digest} | ${data}T00:00:00-03:00 |`;

// Splice na tabela canonica. So o integrador chega aqui.
function registrarPropriedade(linhasNovas) {
  const conteudo = fs.readFileSync(OWNERSHIP, "utf8");
  const linhas = conteudo.split(/\r?\n/);
  let ultima = -1;
  for (let i = 0; i < linhas.length; i += 1) {
    if (/^\|\s*[A-Z]/.test(linhas[i]) && linhas[i].split("|").length === 9) ultima = i;
  }
  if (ultima === -1) throw new Error("tabela de propriedade nao localizada");
  linhas.splice(ultima + 1, 0, ...linhasNovas);
  fs.writeFileSync(OWNERSHIP, linhas.join("\n"), "utf8");
}

// Arquivo que o executor deixa na outbox: as linhas de propriedade que a integracao vai
// aplicar, e o destino canonico pretendido de cada documento. Nao e a tabela: e o pedido.
const PENDENTE = "propriedade-pendente.md";

function escreverPendente(arquivo, registros, data, prefixo) {
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  fs.writeFileSync(arquivo, [
    "---",
    `id: PROP-PENDENTE-${prefixo}`,
    "tipo_documento: operacao.manifesto_contexto",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    `prefixo: ${prefixo}`,
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    `# Propriedade pendente — linhagem ${prefixo}`,
    "",
    "> Escrito pelo executor na `outbox/`. **Não é a tabela canônica**: é o pedido de",
    "> integração. Quem aplica é o `revisor-integrador`, com",
    "> `preparar-linhagem.js aplicar`, que reverifica cada digest contra o legado antes de",
    "> mover qualquer coisa.",
    "",
    "| entidade | destino_canonico | linha |",
    "|---|---|---|",
    ...registros.map((r) => `| ${r.entidade} | ${r.destinoCanonico} | ${linhaPropriedade(r, data, r.destinoCanonico).replace(/\|/g, "¦")} |`),
    "",
  ].join("\n"), "utf8");
}

function lerPendente(arquivo) {
  const texto = fs.readFileSync(arquivo, "utf8");
  const registros = [];
  for (const linha of texto.split(/\r?\n/)) {
    const m = linha.match(/^\|\s*([A-Z][^|]*?)\s*\|\s*([^|]+?)\s*\|\s*(¦[^|]*¦)\s*\|$/);
    if (m) registros.push({ entidade: m[1].trim(), destinoCanonico: m[2].trim(), linha: m[3].replace(/¦/g, "|").trim() });
  }
  if (!registros.length) throw new Error(`${rel(arquivo)} nao declara nenhuma entidade a integrar`);
  return registros;
}

// O ato do integrador. Reverifica ANTES de mover: o documento preparado declara o digest da
// origem, e a origem e lida de novo agora. Se divergirem, o legado mudou depois da preparacao
// e integrar seria registrar proveniencia falsa.
function aplicar({ outbox, ator }) {
  if (!ator) throw new Error("--ator obrigatorio: aplicar e ato de revisor-integrador, e o registro diz quem foi");
  const outAbs = path.resolve(outbox);
  const pendente = path.join(outAbs, PENDENTE);
  if (!fs.existsSync(pendente)) throw new Error(`sem ${PENDENTE} em ${rel(outAbs)}: nada declarado para integrar`);
  const registros = lerPendente(pendente);

  const movimentos = [];
  for (const r of registros) {
    const destino = path.resolve(PROJECT_ROOT, r.destinoCanonico);
    const raizLinhagens = path.join(PROJECT_ROOT, "research", "linhagens");
    if (!destino.startsWith(`${raizLinhagens}${path.sep}`)) {
      throw new Error(`${r.entidade}: destino fora de research/linhagens/ (${r.destinoCanonico}) — recusado`);
    }
    if (fs.existsSync(destino)) throw new Error(`${r.entidade}: destino ja existe (${r.destinoCanonico}) — nada foi movido`);
    const origemNaOutbox = path.join(outAbs, "linhagens", path.basename(path.dirname(destino)), path.basename(destino));
    if (!fs.existsSync(origemNaOutbox)) throw new Error(`${r.entidade}: declarado no pendente e ausente da outbox (${rel(origemNaOutbox)})`);

    // Reverificacao de proveniencia: o preparado declara origem e digest; conferimos contra
    // o legado como ele esta AGORA.
    const corpo = fs.readFileSync(origemNaOutbox, "utf8");
    const origemDecl = (corpo.match(/^> - \*\*origem legada:\*\* `(.+?)`$/m) || [])[1];
    const digestDecl = (corpo.match(/^> - \*\*digest da origem:\*\* `([0-9a-f]+)…`$/m) || [])[1];
    // O digest COMPLETO vem da linha de propriedade do pendente, nao do documento preparado:
    // o cabecalho do documento so carrega 16 hex (`digest.slice(0, 16)`), e comparar 64 bits com
    // `startsWith` era reverificacao de fachada — 2^-64 de colisao e melhor que nada, mas os 256
    // bits ja estavam ali, parseados por esta mesma ferramenta, e nunca eram olhados (OP-040).
    const celulas = r.linha.split("|").slice(1, -1).map((c) => c.trim());
    if (celulas.length !== 7 || celulas[0] !== r.entidade || celulas[2] !== r.destinoCanonico ||
        celulas[4] !== origemDecl || !/^[0-9a-f]{64}$/.test(celulas[5])) {
      throw new Error(`${r.entidade}: linha de propriedade do pendente diverge da entidade, destino, origem ou hash declarados`);
    }
    const digestPleno = celulas[5];
    if (!origemDecl || !digestDecl) throw new Error(`${r.entidade}: documento preparado nao declara origem e digest — nao integravel`);
    const origemAbs = path.join(PROJECT_ROOT, origemDecl);
    if (!fs.existsSync(origemAbs)) throw new Error(`${r.entidade}: origem legada declarada nao existe (${origemDecl})`);
    const digestAgora = sha256(origemAbs);
    if (!digestPleno) {
      throw new Error(`${r.entidade}: a linha de propriedade do pendente nao carrega digest de 64 hex — sem ele a reverificacao seria so o prefixo de 16, e prefixo nao certifica.`);
    }
    if (digestAgora !== digestPleno) {
      throw new Error(`${r.entidade}: PROVENIENCIA DIVERGE. O pendente declara ${digestPleno.slice(0, 16)}… e a origem ${origemDecl} hoje tem ${digestAgora.slice(0, 16)}…. O legado mudou depois da preparacao; integrar registraria proveniencia falsa.`);
    }
    if (!digestPleno.startsWith(digestDecl)) {
      throw new Error(`${r.entidade}: o documento preparado declara ${digestDecl}… e o pendente declara ${digestPleno.slice(0, 16)}…. As duas metades do pedido de integracao discordam entre si.`);
    }
    movimentos.push({ ...r, destino, origemNaOutbox });
  }

  // So depois de TUDO conferido e que alguma coisa se move. Estado parcial na superficie
  // canonica e pior que integracao nenhuma.
  for (const m of movimentos) {
    fs.mkdirSync(path.dirname(m.destino), { recursive: true });
    fs.copyFileSync(m.origemNaOutbox, m.destino);
    // O `.log.md` nasceu na outbox e `createHistory` derivou `alvo` e `id` DAQUELE caminho —
    // que deixa de existir quando a tarefa fecha. Copiar sem reescrever deixaria o historico
    // integrado apontando para um caminho transitorio, e `validateHistories` compara `alvo`
    // com o arquivo ao lado (OP-047).
    const logOrigem = `${m.origemNaOutbox.slice(0, -3)}.log.md`;
    if (fs.existsSync(logOrigem)) {
      const destinoLog = `${m.destino.slice(0, -3)}.log.md`;
      const relDestino = rel(m.destino);
      const slug = path.basename(m.destino, ".md").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const texto = fs.readFileSync(logOrigem, "utf8")
        .replace(/^alvo: .*$/m, `alvo: ${relDestino}`)
        .replace(/^id: .*$/m, `id: research.historico.${slug}`);
      fs.mkdirSync(path.dirname(destinoLog), { recursive: true });
      fs.writeFileSync(destinoLog, texto, "utf8");
    }
  }
  registrarPropriedade(movimentos.map((m) => m.linha));

  // `propriedade.md` tem historico proprio, e `validar.js` compara o digest do arquivo com
  // a ultima entrada dele. Escrever a tabela sem registrar deixava o aviso *"mudou fora do
  // protocolo"* atras de cada integracao — e ele foi fechado a mao uma vez, o que e pior
  // que nao fechar: some o sintoma e a causa fica. Quem move a linha registra o movimento.
  appendHistory(OWNERSHIP, {
    motivo: `integracao de ${movimentos.length} entidade(s) na fase preparada: ${movimentos.map((m) => m.entidade).join(", ")}`,
    tipo: "criacao",
    papel: ator,
    origem: `preparar-linhagem.js aplicar --outbox ${rel(outAbs)}`,
  });

  return { integradas: movimentos.length, entidades: movimentos.map((m) => m.entidade), ator };
}

function main(argv) {
  const opts = {};
  const comando = argv[0] && !argv[0].startsWith("--") ? argv[0] : "preparar";
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i].startsWith("--")) opts[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }

  if (comando === "aplicar") {
    if (!opts.outbox) {
      console.log("uso: preparar-linhagem.js aplicar --outbox <tarefa>/outbox --ator <voce>");
      console.log("  ato do revisor-integrador: reverifica proveniencia e move para research/linhagens/.");
      return 1;
    }
    const r = aplicar({ outbox: opts.outbox, ator: opts.ator !== "true" ? opts.ator : null });
    console.log(`${r.integradas} entidade(s) integradas por ${r.ator}: ${r.entidades.join(", ")}`);
    console.log("propriedade.md atualizado na fase 'preparada'");
    return 0;
  }

  if (!opts.prefixo || !opts.lista) {
    console.log("uso: preparar-linhagem.js --prefixo IPR --lista <arquivo.jsonl> [--data 2026-08-05]");
    console.log("                          [--destino <dir>] [--ator <voce>]");
    console.log("  a lista e JSON Lines com {caminho, tipo_documento, migrar}; so `migrar: sim` e preparado.");
    console.log("");
    console.log("  DENTRO de uma tarefa, passe --destino <tarefa>/outbox/linhagens: nenhum papel do");
    console.log("  fluxo pode escrever fora da propria outbox. A integracao e o segundo ato:");
    console.log("    preparar-linhagem.js aplicar --outbox <tarefa>/outbox --ator <integrador>");
    return 1;
  }
  const data = opts.data && opts.data !== "true" ? opts.data : dataLocal();
  const prefixo = opts.prefixo.toUpperCase();
  const papel = opts.ator && opts.ator !== "true" ? opts.ator : null;
  // Sem --destino, escreve na superficie canonica: e o caminho do dono/arquiteto, que existe
  // desde antes do fluxo de tarefas e continua valido. Com --destino, escreve onde mandarem —
  // e dentro de tarefa isso e a outbox, que e o unico lugar onde o executor pode escrever.
  const dirCanonico = path.join(PROJECT_ROOT, "research", "linhagens", prefixo.toLowerCase());
  const destDir = opts.destino && opts.destino !== "true"
    ? path.resolve(opts.destino, prefixo.toLowerCase())
    : dirCanonico;
  const redirecionado = destDir !== dirCanonico;
  fs.mkdirSync(destDir, { recursive: true });

  const itens = fs.readFileSync(path.resolve(opts.lista), "utf8").split(/\r?\n/).filter(Boolean)
    .map((l) => JSON.parse(l)).filter((o) => o.migrar === "sim");

  // Lista multi-populacao prepara documento de lab alheio sob um unico prefixo, em silencio.
  // A ferramenta filtrava so por `migrar === "sim"` e nunca olhava de onde o item vinha (OP-048).
  const populacoes = [...new Set(itens.map((i) => String(i.caminho).split("/").slice(0, 3).join("/")))];
  if (populacoes.length > 1 && opts["aceitar-multi-populacao"] !== "true") {
    throw new Error(`--lista abrange ${populacoes.length} populacoes distintas (${populacoes.join(", ")}). Preparar tudo sob o prefixo ${prefixo} misturaria labs. Fatie a lista, ou passe --aceitar-multi-populacao true se a mistura for deliberada.`);
  }

  const mapaIds = idsUnicos(prefixo, itens.map((i) => i.caminho));
  // Falha antes de gravar qualquer coisa: uma corrida anterior deixou 4 arquivos
  // orfaos ao morrer no meio, e estado parcial e pior que nenhum.
  for (const [, id] of mapaIds) {
    if (fs.existsSync(path.join(destDir, `${id}.md`))) {
      throw new Error(`destino ja existe: ${id}.md — nada foi gravado`);
    }
  }
  const registros = [];
  for (const item of itens) {
    const r = prepararUm(prefixo, item.caminho, item.tipo_documento, destDir, data, mapaIds.get(item.caminho), papel, item.motivo, item.lastro_nao_markdown);
    // O destino canonico e sempre o mesmo, tenha a escrita ido para a outbox ou nao. E o que
    // a integracao usa depois, e o que impede o pendente de apontar para qualquer lugar.
    r.destinoCanonico = `research/linhagens/${prefixo.toLowerCase()}/${r.id}.md`;
    registros.push(r);
  }

  if (redirecionado) {
    const pendente = path.join(path.resolve(opts.destino, ".."), PENDENTE);
    escreverPendente(pendente, registros, data, prefixo);
    console.log(`${registros.length} documentos preparados em ${rel(destDir)} (outbox)`);
    console.log(`${registros.filter((r) => r.declaracoes.length).length} com declaracao de estado transcrita`);
    console.log(`pedido de integracao em ${rel(pendente)} — propriedade.md NAO foi tocado`);
    console.log(`o integrador aplica com: node research/ferramentas/preparar-linhagem.js aplicar --outbox ${rel(path.resolve(opts.destino, ".."))} --ator <ele>`);
    return 0;
  }

  registrarPropriedade(registros.map((r) => linhaPropriedade(r, data)));
  console.log(`${registros.length} documentos preparados em research/linhagens/${prefixo.toLowerCase()}/`);
  console.log(`${registros.filter((r) => r.declaracoes.length).length} com declaracao de estado transcrita`);
  console.log(`${registros.length} entidades registradas em propriedade.md como 'preparada'`);
  return 0;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (error) { console.error(`[LINHAGEM] ${error.message}`); process.exitCode = 1; }
}

module.exports = { PENDENTE, aplicar, escreverPendente, idPara, idsUnicos, lerPendente, prepararUm, transcrever };
