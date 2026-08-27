#!/usr/bin/env node
// research-meta
// id: research.ferramentas.execucoes
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
"use strict";

// Execucao como entidade de primeira classe: UMA pergunta levada ao motor de grafo de
// solucao, com o veredito e o selo do motor gravados no mesmo ato.
//
// O motor esta congelado em `research/ferramentas/harness/` e decide se um destino SEGUE de
// um corpus declarado por metodos citados. O que ele responde nao cabe num numero: alem do
// `status`, ele separa "provei que nao ha caminho" (`search_exhaustive: true` com
// `termination_reason: frontier_exhausted`) de "desisti", e diz se o caminho encostou em
// passo conjectural. Registrar so o status perderia as tres distincoes de uma vez.
//
// A ferramenta existe para que ninguem transcreva digest a mao. `run_id`, `input_sha256`,
// `contract_sha256`, `motor_sha256` e `verdict_epoch` saem do `saida/resumo.json` da propria
// corrida; digest copiado por humano e digest que ninguem confere.
//
// --- as tres correcoes MEDIDAS no piloto de 2026-08-26 -------------------------------------
//
// 1. O gatilho "nomear a fronteira" NAO EXISTE, e a ausencia foi medida. Ver `GATILHOS`.
// 2. `plan_found` sozinho engana. Ver `toca_conjectural` e a coluna propria da projecao.
// 3. A modelagem decide o veredito e o auditor independente nao pega. Ver `MSG_SEM_REVISOR`
//    e a secao `## Decisoes de modelagem` do documento gerado.

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { appendHistory, createHistory } = require("./historico.js");
const { dataLocal, parseMarkdownFile } = require("./metadata");
const { aferir: aferirEvidencia, digestDe, formatarDeclaracao, resumo: resumoEvidencia } = require("./evidencia.js");
const labs = require("./labs.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const HARNESS = path.join(__dirname, "harness");
const MOTOR = path.join(HARNESS, "motor.py");
// As copias congeladas do motor externo, LADO A LADO. `motor.py` fica fora daqui de
// proposito: e codigo do primos, nao do motor, e versiona-lo junto misturaria duas
// autorias num digest so.
const VERSOES = path.join(HARNESS, "versoes");
const MANIFESTO = path.join(HARNESS, "PROVENIENCIA.md");
const RAIZ_PADRAO = path.join(PROJECT_ROOT, "research", "execucoes");
const PROJECAO = path.join(PROJECT_ROOT, "research", "projecoes", "execucoes.md");
const PROJECAO_LAB = path.join(PROJECT_ROOT, "research", "projecoes", "execucoes-por-lab.md");
const SECAO_EXEC = "Execuções";

// O driver do motor e Python e continua sendo o unico executor da busca — esta ferramenta
// nao reimplementa nada dele. `PYTHON` e sobrescrivivel porque o nome do interpretador nao e
// o mesmo em toda maquina, e errar nisso nao pode virar "o motor falhou".
const PYTHON = process.env.PYTHON || "python";

// Por que a busca foi paga. Quatro valores, e o quinto que NAO existe:
//
// `nomear_fronteira` esta fora de proposito. O proponente do motor e deterministico e so
// oferece passo que um metodo declarado sustenta — logo nunca propoe passo que falhe, e
// portanto NUNCA gera obstaculo. Medido em 2026-08-26: duas corridas terminaram em
// `frontier_exhausted` com ZERO obstaculos. `blocking_frontier` vazio quer dizer "nenhuma
// rota declarada", nunca "achei o que falta". Nomear o que falta exige um proponente que
// TENTE, e isso hoje quer dizer modelo de linguagem, com custo e com o corpus inteiro
// exposto. Criar o gatilho seria prometer a saida que este motor nao produz.
const GATILHOS = new Map([
  ["encerrar", "decidir se o corpus declarado ja estabelece o objeto do lab"],
  ["auditar_cadeia", "conferir se uma cadeia ja escrita se sustenta sobre as citacoes que alega"],
  ["antes_de_gastar", "perguntar, antes de comprar computacao, se o destino ja segue do publicado"],
  ["controle", "o par deliberado de outra execucao, com uma escolha de modelagem trocada de proposito"],
]);

const STATUS = new Set(["plan_found", "no_verified_path"]);

// O grau de leitura de cada item do corpus. `a_declarar` e recusa de registro, nao
// neutralidade: quem nao diz o grau esta declarando corpus sem dizer o que leu.
const GRAUS_DE_LEITURA = ["integral", "trecho_citado", "abstract", "nao_lido"];
const GRAU_A_DECLARAR = "a_declarar";

// `par_de_controle` nunca fica vazio, porque vazio nao se distingue de esquecido. `pendente`
// e uma resposta: a corrida de controle ainda nao foi feita, e alguem tem de fazer.
const PAR_PENDENTE = "pendente";

// A recusa mais importante desta ferramenta, e ela nao e opiniao. Medido em 2026-08-26:
// trocar UMA string da entrada virou `no_verified_path`/`frontier_exhausted` em `plan_found`
// com 4 passos, todos com `citation:` — e o auditor independente aprovou as DUAS. Ele confere
// consistencia interna, nao fidelidade da modelagem a fonte. O unico controle disponivel e
// humano, e por isso e obrigatorio.
const MSG_SEM_REVISOR = "--revisor obrigatorio: a modelagem decide o veredito e o auditor independente nao pega isso — medido em 2026-08-26, trocar UMA string da entrada virou no_verified_path em plan_found com 4 passos citados, e o auditor aprovou as duas";
const MSG_SEM_AUTOR = "--autor obrigatorio: sem saber quem escreveu a entrada nao ha como recusar revisor igual ao autor, e a recusa e o controle";

const slug = (t) => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

// Celula de tabela markdown: `historico.js:escapeCell` resolveu o mesmo problema para o
// ledger (OP-078), e corpus cientifico carrega barra vertical com a mesma facilidade.
const celula = (v) => String(v).replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();

const texto = (v) => (v && v !== "true" ? String(v).trim() : null);
const relativo = (p) => path.relative(PROJECT_ROOT, p).split(path.sep).join("/");

function dirs(raiz) {
  return { raiz: raiz && raiz !== "true" ? path.resolve(raiz) : RAIZ_PADRAO };
}

function ler(opcoes = {}) {
  const { raiz } = dirs(opcoes.raiz);
  const saida = [];
  if (!fs.existsSync(raiz)) return saida;
  for (const entrada of fs.readdirSync(raiz, { withFileTypes: true })) {
    if (!entrada.isDirectory()) continue;
    const arquivo = path.join(raiz, entrada.name, "execucao.md");
    if (!fs.existsSync(arquivo)) continue;
    let parsed;
    try { parsed = parseMarkdownFile(arquivo); } catch { continue; }
    const meta = parsed.metadata || {};
    if (meta.tipo_documento !== "investigacao.execucao") continue;
    saida.push({ ...meta, meta, dir: path.join(raiz, entrada.name), arquivo: relativo(arquivo) });
  }
  return saida.sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

// O proximo `HX-NNNN` e o maximo entre a raiz pedida E a raiz canonica. Um teste isolado por
// `--raiz` nao pode emitir um id que ja vive em `research/execucoes/`: `validar.js` recusa id
// duplicado, e o choque so apareceria quando alguem movesse o diretorio para o lugar certo.
function proximoId(raiz) {
  let maior = 0;
  for (const base of new Set([raiz, RAIZ_PADRAO])) {
    if (!fs.existsSync(base)) continue;
    for (const nome of fs.readdirSync(base)) {
      const m = nome.match(/^HX-(\d{4})/);
      if (m) maior = Math.max(maior, Number(m[1]));
    }
  }
  return `HX-${String(maior + 1).padStart(4, "0")}`;
}

// O comando de conferencia e o que `PROVENIENCIA.md` publica, palavra por palavra. Rodar
// outra coisa aqui seria aferir contra um numero que o documento nao promete.
function digestMotor() {
  const corrida = spawnSync(PYTHON, ["-c", "import sys; sys.path.insert(0,'.'); from src import solution_graph as p; print(p.engine_sha256())"],
    { cwd: HARNESS, encoding: "utf8" });
  if (corrida.error || corrida.status !== 0) return null;
  const linha = String(corrida.stdout || "").trim().split(/\r?\n/).pop();
  return /^[0-9a-f]{64}$/.test(linha) ? linha : null;
}

// ---------------------------------------------------------------------------
// o documento
// ---------------------------------------------------------------------------

function secaoCorpus(spec) {
  const linhas = [
    "<!-- grau de leitura, vocabulario fechado: " + GRAUS_DE_LEITURA.join(" | ") + ".",
    `     '${GRAU_A_DECLARAR}' e recusa de registro, nao neutralidade: quem nao diz o grau esta`,
    "     declarando corpus sem dizer o que leu. -->",
    "",
    "| # | grau de leitura | afirmacao declarada |",
    "|--:|---|---|",
  ];
  (spec.corpus || []).forEach((item, i) => {
    linhas.push(`| ${i + 1} | ${GRAU_A_DECLARAR} | ${celula(item)} |`);
  });
  return linhas;
}

function secaoModelagem(spec) {
  const linhas = [
    "<!-- MEDIDO em 2026-08-26, e e a razao desta secao existir: trocar UMA string da entrada",
    "     — de \"C4-parcial: entropia aplicada a classes de gaps\" para",
    "     \"C4: quantidade informacional equivalente a H(G) - H(G|assinatura)\" — virou o mesmo",
    "     corpus de no_verified_path/frontier_exhausted para plan_found com 4 passos, todos",
    "     com citation: e toca_conjectural: false. O AUDITOR INDEPENDENTE APROVOU AS DUAS.",
    "     Ele confere consistencia interna do relatorio; nao confere se a redacao representa a",
    "     fonte com fidelidade. Escreva aqui cada escolha de redacao que foi carga. -->",
    "",
    "Metodos declarados na entrada — a materia-prima da redacao:",
    "",
    "| metodo | rotulo | pre-condicoes | efeitos | evidencia |",
    "|---|---|---|---|---|",
  ];
  for (const m of spec.metodos || []) {
    linhas.push(`| \`${celula(m.id)}\` | ${celula(m.rotulo)} | ${(m.pre || []).map(celula).join("<br>")} | ${(m.efeitos || []).map(celula).join("<br>")} | ${(m.evidencia || []).map(celula).join("<br>")} |`);
  }
  linhas.push("", "Escolhas de redacao que foram carga:", "",
    "- <!-- uma linha por escolha: o que foi escrito, que alternativa foi descartada, e por que",
    "       a fonte sustenta esta e nao a outra. Corpus deixado de fora conta como escolha. -->");
  return linhas;
}

function secaoResultado(r) {
  const exaustiva = r.search_exhaustive
    ? (r.termination_reason === "frontier_exhausted"
      ? "**sim** (`frontier_exhausted`) — a fronteira inteira foi percorrida e nenhuma rota declarada fecha o destino. Isto e \"nao ha caminho PELO CORPUS DECLARADO\", nao \"desisti\"."
      : `**sim** (\`${r.termination_reason}\`) — exaustiva, mas a parada nao foi \`frontier_exhausted\`; leia a razao antes de concluir.`)
    : `**nao** (\`${r.termination_reason}\`) — a busca parou antes de esgotar a fronteira, entao ausencia de caminho aqui nao seria demonstravel.`;
  const linhas = [
    `- **status:** \`${r.status}\`${r.status === "plan_found" && r.toca_conjectural ? " ⚠ — o caminho encosta em passo conjectural, ver abaixo" : ""}`,
    `- **busca exaustiva:** ${exaustiva}`,
    `- **passos do caminho otimo:** ${r.atomic_steps === null || r.atomic_steps === undefined ? 0 : r.atomic_steps}`,
    `- **toca conjectural:** ${r.toca_conjectural ? "**sim**" : "nao"}`,
    `- **transicoes verificadas pelo auditor:** ${(r.auditor && r.auditor.veredito && r.auditor.veredito.transitions_checked) || 0}`,
    "",
    "### Caminho verificado",
    "",
  ];
  if ((r.caminho || []).length) {
    linhas.push("| # | passo | referencias |", "|--:|---|---|");
    r.caminho.forEach((p, i) => {
      const refs = (p.referencias || []).map((x) => `\`${celula(x)}\``).join(", ");
      const marca = (p.referencias || []).some((x) => String(x).startsWith("conjectural:")) ? " ⚠" : "";
      linhas.push(`| ${i + 1} | ${celula(p.rotulo)}${marca} | ${refs} |`);
    });
  } else {
    linhas.push("*Nenhum caminho verificado.*");
  }
  linhas.push("", "### Obstaculos nomeados", "",
    `${(r.blocking_frontier || []).length} — e este motor **nunca** nomeia obstaculo. Ver \`## Limitacoes\`, item 4.`);
  return linhas;
}

const SECAO_LIMITACOES = [
  "1. **`PASSOU` nao e prova** — principio 4 do [[research/MANIFESTO.md]]. `plan_found` diz que o",
  "   destino segue do corpus DECLARADO pelos metodos DECLARADOS. Num corpus que e literatura, a",
  "   honestidade do corpus e do autor, nunca do motor.",
  "2. **O motor aceita evidencia NAO-VAZIA, nao evidencia boa.** Um unico passo marcado",
  "   `conjectural:` fecha o caminho e o motor aprova — aconteceu no piloto de 2026-08-26. Por",
  "   isso `toca_conjectural` e campo do front matter e coluna propria da projecao.",
  "3. **O auditor independente nao confere fidelidade.** Ele confere consistencia interna do",
  "   relatorio. Medido: uma string trocada na entrada virou o veredito, e o auditor aprovou as",
  "   duas corridas. O controle contra isso e humano — `revisor_da_entrada` e",
  "   `## Decisoes de modelagem`.",
  "4. **Fronteira exaurida nao nomeia o que falta.** O proponente e deterministico e so oferece",
  "   passo que um metodo declarado sustenta, logo nunca gera obstaculo. `frontier_exhausted`",
  "   com zero obstaculos significa \"nenhuma rota declarada\", nao \"achei o que falta\".",
];

function secaoProveniencia(ctx) {
  return [
    `- **entrada congelada:** \`${ctx.entradaRel}\` — copia byte a byte do JSON dado a \`nova\`.`,
    `- **comando:** \`${PYTHON} ${relativo(MOTOR)} ${ctx.entradaRel} --saida ${ctx.dirRel}\``,
    `- **regeneravel por:** \`node research/ferramentas/execucoes.js nova --lab ${ctx.lab} --gatilho ${ctx.gatilho} --entrada ${ctx.entradaRel} --autor <ator> --revisor <outro ator>\``,
    `- **motor:** \`${ctx.motor}\`, epoca de veredito \`${ctx.epoca}\`. Origem, digests por arquivo e comando de`,
    "  conferencia em [[research/ferramentas/harness/PROVENIENCIA.md]]. Digest diferente do de hoje",
    "  **suspende este veredito** ate re-execucao; `execucoes.js aferir` faz a comparacao.",
    `- **quem escreveu a entrada:** \`${ctx.autor}\``,
    `- **quem revisou a entrada:** \`${ctx.revisor}\` — obrigatoriamente outro ator, ver \`## Decisoes de modelagem\`.`,
    `- **auditor independente:** \`independent_audit.py\`, em subprocesso, codigo ${ctx.codigoAuditor}.`,
    "- `relatorio.json` fica no diretorio e e **derivado**: gitignorado, regeneravel pelo comando",
    "  acima, e por isso fora de `medido_em`.",
  ];
}

function documento(ctx) {
  const r = ctx.resumo;
  const spec = ctx.spec;
  const frente = [
    "---",
    `id: ${ctx.id}`,
    "tipo_documento: investigacao.execucao",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `lab: ${ctx.lab}`,
    `gatilho: ${ctx.gatilho}`,
    `par_de_controle: ${ctx.par}`,
    `revisor_da_entrada: ${ctx.revisor}`,
    `status: ${r.status}`,
    `search_exhaustive: ${Boolean(r.search_exhaustive)}`,
    `termination_reason: ${r.termination_reason}`,
    `toca_conjectural: ${Boolean(r.toca_conjectural)}`,
    `run_id: ${r.run_id}`,
    `input_sha256: ${r.input_sha256}`,
    `contract_sha256: ${r.contract_sha256}`,
    `motor_sha256: ${r.engine_sha256}`,
    `verdict_epoch: ${r.verdict_epoch}`,
    "medido_em:",
    ...ctx.medidoEm.map((d) => `  - ${d}`),
    `criado_em: ${ctx.data}`,
    `atualizado_em: ${ctx.data}`,
    "---",
  ];
  return [
    ...frente,
    "",
    `# ${ctx.id} — ${spec.enunciado}`,
    "",
    "## Pergunta",
    "",
    spec.enunciado,
    "",
    `- **Destino:** ${spec.destino}`,
    `- **Criterio de sucesso:** ${spec.criterio}`,
    `- **Dimensoes iniciais:** ${(spec.dimensoes || ["estado da arte declarado"]).join("; ")}`,
    `- **Lab:** [[research/labs/${slug(ctx.lab.replace(/^LAB-/, ""))}/lab.md|${ctx.lab}]]`,
    `- **Gatilho:** \`${ctx.gatilho}\` — ${GATILHOS.get(ctx.gatilho)}.`,
    `- **Par de controle:** \`${ctx.par}\`${ctx.par === PAR_PENDENTE ? " — execucao de uma redacao so ate que o par exista." : ""}`,
    "",
    "## Corpus declarado",
    "",
    ...secaoCorpus(spec),
    "",
    "## Decisoes de modelagem",
    "",
    ...secaoModelagem(spec),
    "",
    "## Resultado",
    "",
    ...secaoResultado(r),
    "",
    "## Limitacoes",
    "",
    ...SECAO_LIMITACOES,
    "",
    "## Proveniencia e reproducao",
    "",
    ...secaoProveniencia(ctx),
    "",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// subcomandos
// ---------------------------------------------------------------------------

function nova(o) {
  const lab = texto(o.lab);
  if (!lab) throw new Error("--lab obrigatorio: execucao sem lab e pergunta sem dono");
  const conhecidos = new Set(labs.ler().map((l) => l.id));
  if (conhecidos.size && !conhecidos.has(lab)) {
    throw new Error(`lab desconhecido '${lab}' — nao ha arquivo em research/labs/ com esse id`);
  }
  const gatilho = texto(o.gatilho);
  if (!GATILHOS.has(gatilho)) {
    throw new Error(`--gatilho invalido '${gatilho || ""}' (${[...GATILHOS.keys()].join("|")}); 'nomear_fronteira' nao existe porque este motor nunca gera obstaculo`);
  }
  // `--ator` e aceito como sinonimo de `--autor` porque e o nome que labs.js e zeladoria.js
  // ja usam para "quem esta fazendo isto"; o par autor/revisor e que precisa ser explicito.
  const autor = texto(o.autor) || texto(o.ator);
  if (!autor) throw new Error(MSG_SEM_AUTOR);
  const revisor = texto(o.revisor);
  if (!revisor) throw new Error(MSG_SEM_REVISOR);
  if (revisor === autor) {
    throw new Error(`--revisor '${revisor}' e o mesmo ator de --autor: revisao da entrada por quem a escreveu nao e revisao`);
  }
  const entradaArg = texto(o.entrada);
  if (!entradaArg) throw new Error("--entrada obrigatorio: o JSON com corpus, metodos, destino e criterio");
  const entradaAbs = path.resolve(entradaArg);
  if (!fs.existsSync(entradaAbs)) throw new Error(`entrada inexistente: ${entradaArg}`);
  let spec;
  try { spec = JSON.parse(fs.readFileSync(entradaAbs, "utf8")); } catch (e) {
    throw new Error(`entrada nao e JSON valido: ${e.message}`);
  }
  for (const campo of ["enunciado", "destino", "criterio", "corpus", "metodos"]) {
    if (!spec[campo]) throw new Error(`entrada sem campo obrigatorio '${campo}'`);
  }
  const par = texto(o.par) || PAR_PENDENTE;
  if (par !== PAR_PENDENTE && !/^HX-\d{4}$/.test(par)) throw new Error(`--par invalido '${par}' (HX-NNNN)`);

  const { raiz } = dirs(o.raiz);
  const id = proximoId(raiz);
  const dir = path.join(raiz, `${id}-${slug(lab.replace(/^LAB-/, ""))}`);
  if (fs.existsSync(dir)) throw new Error(`diretorio ja existe: ${dir}`);
  const desfazer = () => fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(path.join(dir, "entrada"), { recursive: true });

  const corrida = spawnSync(PYTHON, [MOTOR, entradaAbs, "--saida", dir], { encoding: "utf8" });
  if (corrida.stdout) process.stdout.write(corrida.stdout);
  if (corrida.error) {
    desfazer();
    throw new Error(`'${PYTHON}' nao executou (${corrida.error.message}); exporte PYTHON=<interpretador>`);
  }
  // Codigo diferente de zero com `resumo.json` no lugar e o auditor independente REPROVANDO:
  // o relatorio e internamente inconsistente. Registrar isso poria na superficie canonica um
  // veredito que ninguem verificou — quem produz nao integra (principio 8). Sem `resumo.json`
  // o motor nem chegou a concluir, e a distincao importa para quem for consertar. Nos dois
  // casos o diretorio inteiro sai, porque foi o diretorio que nasceu aqui.
  const arquivoResumo = path.join(dir, "saida", "resumo.json");
  if (corrida.status !== 0) {
    const reprovou = fs.existsSync(arquivoResumo);
    desfazer();
    throw new Error(`motor saiu com codigo ${corrida.status}: ${reprovou ? "o auditor independente REPROVOU, e execucao reprovada nao se registra" : "o motor nao concluiu a busca"}\n${String(corrida.stderr || "").trim()}`);
  }

  if (!fs.existsSync(arquivoResumo)) { desfazer(); throw new Error("motor nao escreveu saida/resumo.json"); }
  const r = JSON.parse(fs.readFileSync(arquivoResumo, "utf8"));
  if (!STATUS.has(String(r.status))) { desfazer(); throw new Error(`status desconhecido '${r.status}' (${[...STATUS].join("|")})`); }

  fs.copyFileSync(entradaAbs, path.join(dir, "entrada", "entrada.json"));

  // `medido_em` cobre os quatro artefatos VERSIONADOS da corrida. `relatorio.json` fica de
  // fora de proposito: e derivado e gitignorado, e aferir digest de arquivo que nao esta no
  // repositorio daria `sumido` em todo clone.
  const medidoEm = ["entrada/entrada.json", "entrada/problema.json", "entrada/contrato.json", "saida/resumo.json"]
    .map((rel) => relativo(path.join(dir, rel)))
    .map((rel) => formatarDeclaracao(rel, digestDe(rel)));

  const ctx = {
    id, lab, gatilho, par, autor, revisor, spec, resumo: r,
    data: texto(o.data) || dataLocal(),
    medidoEm,
    dirRel: relativo(dir),
    entradaRel: relativo(path.join(dir, "entrada", "entrada.json")),
    motor: r.engine_sha256,
    epoca: r.verdict_epoch,
    codigoAuditor: (r.auditor && r.auditor.codigo) === undefined ? "?" : r.auditor.codigo,
  };
  const arquivo = path.join(dir, "execucao.md");
  fs.writeFileSync(arquivo, documento(ctx), "utf8");

  // Rollback do diretorio inteiro, e nao so do `.md`: o que nasceu aqui foi o diretorio, e
  // execucao sem historico companheiro derruba o preflight por construcao (labs.js:109-112).
  try {
    createHistory(arquivo, {
      motivo: `execucao ${id} registrada: gatilho ${gatilho}, ${r.status}, motor ${String(r.engine_sha256).slice(0, 12)} epoca ${r.verdict_epoch}`,
      papel: autor,
      origem: "execucoes.js nova",
      data: ctx.data,
      root: PROJECT_ROOT,
    });
  } catch (error) {
    desfazer();
    throw error;
  }

  return {
    id, arquivo: relativo(arquivo), status: r.status, par,
    exaustiva: Boolean(r.search_exhaustive), conjectural: Boolean(r.toca_conjectural),
    canonica: path.resolve(raiz) === RAIZ_PADRAO,
  };
}

function vereditoArquivo(meta) {
  const v = aferirEvidencia(meta);
  if (!v.declarou) return { curto: "nao declarado", texto: resumoEvidencia(v), problema: false };
  if (v.sumidos.length) return { curto: "SUMIDO", texto: resumoEvidencia(v), problema: true };
  if (v.movidos.length) return { curto: "MOVIDO", texto: resumoEvidencia(v), problema: true };
  if (v.semBase.length) return { curto: "sem_base", texto: resumoEvidencia(v), problema: false };
  return { curto: "intacto", texto: resumoEvidencia(v), problema: false };
}

// CORRECAO 2, medida: `plan_found` com `toca_conjectural: true` chegou ao destino por passo
// conjectural, e o motor aceitou porque a regra e evidencia NAO-VAZIA. Sair igual a um
// `plan_found` limpo faria a tabela afirmar o contrario do que o corpus sustenta.
function rotuloResultado(meta) {
  return meta.status === "plan_found" && meta.toca_conjectural === true ? "plan_found ⚠" : String(meta.status);
}

// A projecao e projecao da superficie CANONICA, e por isso `--raiz` de teste exige `--saida`.
//
// Nao e precaucao: MEDIDO em 2026-08-26 no irmao `zeladoria.js`, cujo `projetar` escreve em
// `research/projecoes/fila-zeladoria.md` seja qual for a raiz. Uma rodada de `node test/run.js`
// projetou a raiz de teste por cima da fila real, e o arquivo passou a anunciar 1 aberta e 0
// fechadas — fixture de teste publicada como estado do repositorio. Aqui a combinacao que
// produz isso e recusada.
function projetar(opcoes = {}) {
  const { raiz } = dirs(opcoes.raiz);
  const saida = texto(opcoes.saida);
  if (raiz !== RAIZ_PADRAO && !saida) {
    throw new Error(`--raiz '${relativo(raiz)}' nao e a raiz canonica: projetar sem --saida gravaria execucao de teste em ${relativo(PROJECAO)}`);
  }
  const alvo = saida ? path.resolve(saida) : PROJECAO;
  const itens = ler(opcoes);
  const motorHoje = digestMotor();
  const data = texto(opcoes.data) || dataLocal();
  const linhas = ["---", "id: research.projecao.execucoes", "tipo_documento: operacao.fila",
    "estado_documental: ativo", "autoria: Guilherme Farias Lima",
    `criado_em: ${data}`, `atualizado_em: ${data}`, "---", "",
    "# Execucoes do motor de grafo de solucao", "",
    "> Projecao regeneravel por `node research/ferramentas/execucoes.js projetar`. Nao edite.", "",
    `**Registradas: ${itens.length}.** Selo do motor hoje: \`${motorHoje ? motorHoje.slice(0, 12) : "indisponivel"}\` — ver`,
    "[[research/ferramentas/harness/PROVENIENCIA.md]].", "",
    "`plan_found ⚠` chegou ao destino por passo **conjectural**: o motor exige evidencia",
    "nao-vazia, nunca evidencia boa. Nunca leia essa linha como `plan_found` limpo.", "",
    "`exaustiva: sim` com `frontier_exhausted` e \"nao ha caminho pelo corpus declarado\". **Nao**",
    "nomeia o que falta: este motor nunca gera obstaculo.", "",
    "| id | lab | gatilho | resultado | exaustiva | conjectural | arquivo | motor |",
    "|---|---|---|---|---|---|---|---|"];
  for (const it of itens) {
    const arquivo = vereditoArquivo(it.meta);
    const motor = motorHoje === null ? "?" : (String(it.motor_sha256) === motorHoje ? "intacto" : "**MUDOU**");
    const exaustiva = it.search_exhaustive === true ? `sim (\`${celula(it.termination_reason)}\`)` : `nao (\`${celula(it.termination_reason)}\`)`;
    linhas.push(`| \`${it.id}\` | ${celula(it.lab)} | ${celula(it.gatilho)} | ${rotuloResultado(it)} | ${exaustiva} | ${it.toca_conjectural === true ? "**⚠ sim**" : "nao"} | ${arquivo.curto} | ${motor} |`);
  }
  if (!itens.length) linhas.push("| — | — | — | — | — | — | — | — |");
  fs.mkdirSync(path.dirname(alvo), { recursive: true });
  fs.writeFileSync(alvo, `${linhas.join("\n")}\n`, "utf8");
  return { total: itens.length, saida: relativo(alvo) };
}


// ---------------------------------------------------------------------------
// a copia congelada contra a origem
// ---------------------------------------------------------------------------

// Copia congelada NAO se atualiza sozinha, e isso e o desenho. Uma copia que seguisse a
// origem em silencio deixaria todo veredito ja registrado sem quem o produzisse, e ninguem
// notaria — e o modo de falha exato que o `engine_sha256` existe para tornar visivel.
// O que falta a uma copia congelada nao e sincronia: e SABER que esta atrasada. E isso.
const CONGELADOS = [
  ["src/solution_graph.py", "o planejador"],
  ["src/independent_audit.py", "o auditor, que **não** importa o planejador"],
  ["tools/atom_flow.py", "pré-voo de fluxo de átomos"],
  ["src/discovery_harness.py", "CLI e resumo compacto"],
  ["src/__init__.py", "pacote"],
  ["schemas/problem.schema.json", "contrato de entrada"],
];

const sha256 = (arquivo) => require("node:crypto")
  .createHash("sha256").update(fs.readFileSync(arquivo)).digest("hex");

// Nunca chutar em silencio: nao achando a origem, quem chamar recebe null e o comando DIZ
// que nao achou. Mesma disciplina de `lib/legado.js`, que prefere falhar apontando para o
// caminho esperado a fingir que resolveu.
function raizOrigem(opcoes = {}) {
  const dado = texto(opcoes.origem) || texto(process.env.HARNESS_ORIGEM);
  const candidatos = dado ? [dado] : [
    path.resolve(PROJECT_ROOT, "..", "..", "descobrir-algo-novo"),
    path.resolve(PROJECT_ROOT, "..", "descobrir-algo-novo"),
  ];
  return candidatos.find((c) => fs.existsSync(path.join(c, "src", "solution_graph.py"))) || null;
}

function gitDaOrigem(raiz) {
  const r = spawnSync("git", ["-C", raiz, "log", "-1", "--format=%H%n%ad", "--date=iso"],
    { encoding: "utf8" });
  if (r.status !== 0) return { commit: null, data: null, sujo: null };
  const [commit, data] = String(r.stdout).trim().split("\n");
  const st = spawnSync("git", ["-C", raiz, "status", "--porcelain"], { encoding: "utf8" });
  return { commit, data, sujo: st.status === 0 ? String(st.stdout).trim().length > 0 : null };
}

function conferirMotor(opcoes = {}) {
  const origem = raizOrigem(opcoes);
  const local = CONGELADOS.map(([rel, papel]) => {
    const aqui = path.join(HARNESS, rel);
    return { rel, papel, aqui: fs.existsSync(aqui) ? sha256(aqui) : null };
  });
  if (!origem) return { origem: null, arquivos: local, atrasados: null };
  const arquivos = local.map((f) => {
    const la = path.join(origem, f.rel);
    return { ...f, la: fs.existsSync(la) ? sha256(la) : null };
  });
  return {
    origem,
    git: gitDaOrigem(origem),
    arquivos,
    atrasados: arquivos.filter((f) => f.aqui !== f.la),
  };
}

// Reescreve so os tres blocos marcados. A prosa do PROVENIENCIA.md e humana e nao se toca:
// e ela que explica por que a copia existe, e uma ferramenta que a reescrevesse apagaria a
// razao junto com o dado.
function trocaBloco(texto_md, nome, corpo) {
  const ini = `<!-- inicio:${nome}`;
  const fim = `<!-- fim:${nome} -->`;
  const a = texto_md.indexOf(ini);
  const b = texto_md.indexOf(fim);
  if (a === -1 || b === -1) throw new Error(`marcador '${nome}' ausente em PROVENIENCIA.md`);
  const fimDaAbertura = texto_md.indexOf("-->", a) + 3;
  return texto_md.slice(0, fimDaAbertura) + "\n" + corpo + "\n" + texto_md.slice(b);
}

function atualizarMotor(opcoes = {}) {
  const antes = conferirMotor(opcoes);
  if (!antes.origem) throw new Error("origem nao encontrada: passe --origem <dir> ou defina HARNESS_ORIGEM");
  if (antes.git.sujo) {
    throw new Error(`a origem em ${antes.origem} tem modificacao pendente: congelar arvore suja grava um commit que nao reproduz o que foi copiado`);
  }
  const selosAntes = ler(opcoes).map((it) => ({ id: it.id, motor: String(it.motor_sha256) }));

  for (const [rel] of CONGELADOS) {
    const destino = path.join(HARNESS, rel);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(path.join(antes.origem, rel), destino);
  }
  const motorNovo = digestMotor();
  if (!motorNovo) throw new Error("nao consegui recalcular o engine_sha256 depois de copiar");

  const hoje = texto(opcoes.data) || dataLocal();
  const g = antes.git;
  const md = path.join(HARNESS, "PROVENIENCIA.md");
  let t = fs.readFileSync(md, "utf8");
  t = trocaBloco(t, "origem", [
    "| campo | valor |", "|---|---|",
    "| repositório | `https://github.com/GuilhermeBCC/descobrir-algo-novo.git` |",
    `| commit | \`${g.commit || "desconhecido"}\` |`,
    `| data do commit | ${g.data || "desconhecida"} |`,
    "| árvore de origem | limpa, sem modificação pendente |",
    `| congelado em | ${hoje} |`,
  ].join("\n"));
  t = trocaBloco(t, "digests", [
    "| arquivo | sha256 | papel |", "|---|---|---|",
    ...CONGELADOS.map(([rel, papel]) => `| \`${rel}\` | \`${sha256(path.join(HARNESS, rel))}\` | ${papel} |`),
  ].join("\n"));
  t = trocaBloco(t, "selo", [
    "```", `engine_sha256   ${motorNovo}`, "verdict_epoch   1", "versão          1.0.0", "```",
  ].join("\n"));
  t = t.replace(/^atualizado_em: .*$/m, `atualizado_em: ${hoje}`);
  fs.writeFileSync(md, t, "utf8");
  // Sem isto, toda atualizacao deixa o aviso "mudou fora do protocolo" para tras: o
  // validador compara o digest do arquivo com a ultima entrada do historico dele. Quem
  // escreve registra — a mesma licao que labs.js:atualizar pagou com 14 labs de uma vez.
  appendHistory(md, {
    motivo: `motor recongelado do commit ${(g.commit || "?").slice(0, 12)} da origem: ${antes.atrasados.length} arquivo(s) estavam atrasados e os vereditos ja registrados ficam suspensos ate re-execucao`,
    tipo: "correcao",
    papel: texto(opcoes.ator) || "agente-cientifico",
    origem: "execucoes.js motor --atualizar",
    data: hoje,
  });

  return {
    origem: antes.origem,
    commit: g.commit,
    trocados: antes.atrasados.map((f) => f.rel),
    motorNovo,
    suspensos: selosAntes.filter((s) => s.motor !== motorNovo).map((s) => s.id),
  };
}

// ---------------------------------------------------------------------------
// indice por lab
// ---------------------------------------------------------------------------

const CAB_TABELA = "| id | gatilho | resultado | exaustiva | conjectural |";
const SEP_TABELA = "|---|---|---|---|---|";

function linhaDe(it) {
  const exaustiva = it.search_exhaustive === true
    ? `sim (\`${celula(it.termination_reason)}\`)` : `nao (\`${celula(it.termination_reason)}\`)`;
  return `| \`${it.id}\` | ${celula(it.gatilho)} | ${rotuloResultado(it)} | ${exaustiva} | ${it.toca_conjectural === true ? "**⚠ sim**" : "nao"} |`;
}

// As linhas que a secao `## Execuções` de um lab deve conter, na ordem canonica. Uma funcao
// so, usada tanto para ESCREVER a secao quanto para AFERIR se ela divergiu: duas
// implementacoes divergiriam entre si, que e o defeito que esta checagem existe para achar.
function linhasDoLab(labId, itens) {
  const meus = itens.filter((it) => String(it.lab) === labId);
  if (!meus.length) return ["*Nenhuma execucao registrada para este lab.*"];
  return [CAB_TABELA, SEP_TABELA, ...meus.map(linhaDe)];
}

// Projecao agrupada. Lista TODOS os labs, inclusive os sem execucao: um indice que esconde os
// vazios nao responde "este lab ja foi ao motor?", que e a pergunta que ele existe para
// responder. Hoje sao 18 labs e zero execucoes — o indice todo e feito de vazios.
function projetarPorLab(opcoes = {}) {
  const { raiz } = dirs(opcoes.raiz);
  const saida = texto(opcoes.saidaLab);
  if (raiz !== RAIZ_PADRAO && !saida) {
    throw new Error(`--raiz '${relativo(raiz)}' nao e a raiz canonica: projetar sem --saida-lab gravaria execucao de teste em ${relativo(PROJECAO_LAB)}`);
  }
  const alvo = saida ? path.resolve(saida) : PROJECAO_LAB;
  const itens = ler(opcoes);
  const data = texto(opcoes.data) || dataLocal();
  const todos = labs.ler();
  const linhas = ["---", "id: research.projecao.execucoes-por-lab", "tipo_documento: operacao.fila",
    "estado_documental: ativo", "autoria: Guilherme Farias Lima",
    `criado_em: ${data}`, `atualizado_em: ${data}`, "---", "",
    "# Execucoes por lab", "",
    "> Projecao regeneravel por `node research/ferramentas/execucoes.js projetar`. Nao edite.", "",
    `**${itens.length} execucao(oes) em ${todos.length} lab(s).** A tabela plana, com a coluna`,
    "de lab e as afericoes, esta em [[research/projecoes/execucoes.md]].", "",
    "`plan_found ⚠` chegou ao destino por passo **conjectural**: o motor exige evidencia",
    "nao-vazia, nunca evidencia boa. Nunca leia essa linha como `plan_found` limpo.", "",
    "`exaustiva: sim` com `frontier_exhausted` e \"nao ha caminho pelo corpus declarado\". **Nao**",
    "nomeia o que falta: este motor nunca gera obstaculo.", ""];
  for (const lab of todos) {
    linhas.push(`### ${lab.id}`, "");
    linhas.push(`estado: \`${lab.estado_lab}\`${lab.desfecho ? ` · desfecho: \`${lab.desfecho}\`` : ""} · [[${lab.arquivo}|abrir o lab]]`, "");
    linhas.push(...linhasDoLab(lab.id, itens), "");
  }
  fs.mkdirSync(path.dirname(alvo), { recursive: true });
  fs.writeFileSync(alvo, `${linhas.join("\n")}\n`, "utf8");
  return { total: itens.length, labs: todos.length, saida: relativo(alvo) };
}

// Fatiar por LINHA, nao por regex. Duas tentativas de regex falharam aqui em 2026-08-26:
// `\Z` nao existe em JavaScript (e o caractere literal Z — labs.js:167 e :174 carregam o
// mesmo defeito), e trocar por `$(?![\s\S])` com a flag `m` fez o grupo do corpo casar
// VAZIO, entao cada rodada empilhava outra copia do corpo dentro do mesmo cabecalho.
// Achar o cabecalho e andar ate o proximo `## ` nao tem sutileza nenhuma.
function fatiarSecao(texto, titulo) {
  const linhas = texto.split("\n");
  const i = linhas.findIndex((l) => l.trim() === `## ${titulo}`);
  if (i === -1) return null;
  let j = i + 1;
  while (j < linhas.length && !linhas[j].startsWith("## ")) j += 1;
  return { inicio: i, fim: j, corpo: linhas.slice(i + 1, j) };
}

// Cria a secao se faltar, substitui se existir, e os dois caminhos terminam no MESMO byte —
// e o que torna `indexar-lab` idempotente e impede uma entrada de historico por chamada.
function comSecao(texto, titulo, corpo) {
  const linhas = texto.split("\n");
  const fatia = fatiarSecao(texto, titulo);
  const novo = ["", ...corpo.split("\n"), ""];
  const partes = fatia
    ? [...linhas.slice(0, fatia.inicio + 1), ...novo, ...linhas.slice(fatia.fim)]
    : [...texto.replace(/\s*$/, "").split("\n"), "", `## ${titulo}`, ...novo];
  return `${partes.join("\n").replace(/\s*$/, "")}\n`;
}

const AVISO_SECAO = [
  "<!-- Regenerada por `node research/ferramentas/execucoes.js indexar-lab --lab <ID>`.",
  "     NAO edite a mao: e dado DERIVADO de research/execucoes/, e o MANIFESTO §4 chama",
  "     projecao divergente de defeito. `execucoes.js aferir` compara esta secao com a",
  "     projecao e acusa a divergencia. A visao completa, com todos os labs, esta em",
  "     research/projecoes/execucoes-por-lab.md. -->",
];

// Escreve a secao `## Execuções` no lab.md. NAO e chamada por `projetar`: escrever em
// documento canonico do lab e ato deliberado, com historico proprio — o mesmo motivo pelo
// qual `propor.js` encaminha para `labs.js` em vez de criar lab sozinho.
function indexarLab(opcoes = {}) {
  const labId = texto(opcoes.lab);
  if (!labId) throw new Error("--lab obrigatorio");
  const lab = labs.ler().find((l) => l.id === labId);
  if (!lab) throw new Error(`lab desconhecido '${labId}' — nao ha arquivo em research/labs/ com esse id`);
  const arquivo = path.join(PROJECT_ROOT, lab.arquivo);
  const anterior = fs.readFileSync(arquivo, "utf8");

  const corpo = [...AVISO_SECAO, "", ...linhasDoLab(labId, ler(opcoes))].join("\n");
  const texto_novo = comSecao(anterior, SECAO_EXEC, corpo);

  if (texto_novo === anterior) return { arquivo: lab.arquivo, mudou: false };
  fs.writeFileSync(arquivo, texto_novo, "utf8");
  try {
    appendHistory(arquivo, {
      motivo: "indice de execucoes do motor regenerado: a secao e derivada de research/execucoes/ e sem ela o lab nao mostra se ja foi ao motor",
      tipo: "correcao",
      papel: texto(opcoes.ator) || "agente-cientifico",
      origem: "execucoes.js indexar-lab",
      data: texto(opcoes.data) || dataLocal(),
    });
  } catch (error) {
    fs.writeFileSync(arquivo, anterior, "utf8");
    throw error;
  }
  return { arquivo: lab.arquivo, mudou: true };
}

// A secao do lab e copia; a projecao e a fonte. Divergiu, alguem editou a mao ou esqueceu de
// regenerar — nos dois casos e defeito, nunca segunda verdade.
function divergencias(opcoes = {}) {
  const itens = ler(opcoes);
  const fora = [];
  for (const lab of labs.ler()) {
    const arquivo = path.join(PROJECT_ROOT, lab.arquivo);
    if (!fs.existsSync(arquivo)) continue;
    const fatia = fatiarSecao(fs.readFileSync(arquivo, "utf8"), SECAO_EXEC);
    if (!fatia) continue;
    const naSecao = fatia.corpo.map((l) => l.trim())
      .filter((l) => l.startsWith("|") || l.startsWith("*Nenhuma"));
    const esperado = linhasDoLab(lab.id, itens).map((l) => l.trim());
    if (naSecao.join("\n") !== esperado.join("\n")) fora.push(lab.id);
  }
  return fora;
}

// Duas afericoes, e elas respondem perguntas diferentes: `arquivo` pergunta se os artefatos
// da corrida continuam os que foram medidos; `motor` pergunta se o veredito ainda foi
// produzido pelo motor que esta no disco. Digest de motor diferente NAO diz que o resultado
// mudou — diz que ninguem sabe, e so re-executar estabelece.
function aferir(opcoes = {}) {
  const itens = ler(opcoes);
  const motorHoje = digestMotor();
  const saida = [];
  for (const it of itens) {
    const arquivo = vereditoArquivo(it.meta);
    const motorOk = motorHoje !== null && String(it.motor_sha256) === motorHoje;
    saida.push({
      id: String(it.id),
      arquivo: arquivo.curto,
      detalhe: arquivo.texto,
      motor: motorHoje === null ? "indisponivel" : (motorOk ? "intacto" : "MUDOU"),
      problema: arquivo.problema || (motorHoje !== null && !motorOk),
    });
  }
  return { motorHoje, itens: saida, divergentes: divergencias(opcoes) };
}

function main(argv) {
  const [comando, ...resto] = argv;
  const o = {};
  for (let i = 0; i < resto.length; i += 1) {
    if (!resto[i].startsWith("--")) continue;
    o[resto[i].slice(2)] = resto[i + 1] && !resto[i + 1].startsWith("--") ? resto[(i += 1)] : "true";
  }

  if (comando === "nova") {
    const r = nova(o);
    console.log(`${r.id} -> ${r.arquivo}`);
    console.log(`resultado: ${r.status}${r.conjectural ? " ⚠ toca passo conjectural" : ""}, exaustiva ${r.exaustiva}`);
    if (r.par === PAR_PENDENTE) {
      console.log("par_de_controle: pendente — uma redacao so nao separa o veredito da modelagem; rode o controle");
    }
    // A projecao e projecao da superficie CANONICA. Regenera-la a partir de uma raiz de teste
    // gravaria execucao de teste no arquivo que o repositorio le como verdade.
    if (r.canonica) {
      const p = projetar(); console.log(`projecao: ${p.saida} (${p.total})`);
      const l = projetarPorLab(); console.log(`projecao: ${l.saida} (${l.labs} labs)`);
      console.log(`o lab.md so muda por ato deliberado: node research/ferramentas/execucoes.js indexar-lab --lab ${r.lab || "<ID>"}`);
    }
    else console.log("raiz nao-canonica: projecao NAO regenerada");
    return 0;
  }

  if (comando === "listar") {
    const itens = ler(o);
    for (const it of itens) {
      console.log(`${String(it.id).padEnd(8)} ${String(it.lab).padEnd(34)} ${String(it.gatilho).padEnd(16)} ${rotuloResultado(it).padEnd(16)} exaustiva=${it.search_exhaustive}`);
    }
    console.log(`${itens.length} execucao(oes)`);
    return 0;
  }

  if (comando === "projetar") {
    const r = projetar(o);
    console.log(`${r.total} execucao(oes) | ${r.saida}`);
    // Uma chamada gera as duas: plana e por lab. Regenerar so uma deixa a outra mentindo.
    const l = projetarPorLab({ ...o, saidaLab: o["saida-lab"] });
    console.log(`${l.total} execucao(oes) em ${l.labs} lab(s) | ${l.saida}`);
    return 0;
  }

  if (comando === "indexar-lab") {
    const r = indexarLab(o);
    console.log(r.mudou ? `secao '## ${SECAO_EXEC}' regenerada em ${r.arquivo}` : `${r.arquivo}: ja estava em dia`);
    return 0;
  }

  if (comando === "motor") {
    if (o.atualizar) {
      const r = atualizarMotor(o);
      console.log(`origem: ${r.origem}`);
      console.log(`commit: ${r.commit}`);
      console.log(`arquivos trocados: ${r.trocados.length ? r.trocados.join(", ") : "nenhum"}`);
      console.log(`engine_sha256: ${r.motorNovo.slice(0, 12)}`);
      // Copiar e a parte facil. A parte que importa e dizer o que ficou suspenso: o veredito
      // antigo foi produzido por outro motor e nao vale para este ate alguem re-executar.
      if (r.suspensos.length) {
        console.log(`VEREDITO SUSPENSO em ${r.suspensos.length} execucao(oes): ${r.suspensos.join(", ")}`);
        console.log("re-execute cada uma antes de ler a lista como verdade — 'aferir' vai marcar motor=MUDOU ate la");
      } else {
        console.log("nenhuma execucao registrada: nada a re-executar");
      }
      return 0;
    }
    const r = conferirMotor(o);
    if (!r.origem) {
      console.log("origem nao encontrada — passe --origem <dir> ou defina HARNESS_ORIGEM");
      console.log(`congelado aqui: ${digestMotor() || "indisponivel"}`);
      return 1;
    }
    console.log(`origem: ${r.origem}`);
    console.log(`commit da origem: ${r.git.commit ? r.git.commit.slice(0, 12) : "?"}${r.git.sujo ? "  (ARVORE SUJA)" : ""}`);
    for (const f of r.arquivos) {
      const igual = f.aqui === f.la;
      console.log(`${igual ? "em dia  " : "ATRASADO"} ${f.rel}`);
    }
    if (!r.atrasados.length) { console.log("a copia congelada esta em dia com a origem"); return 0; }
    console.log(`${r.atrasados.length} arquivo(s) atrasado(s) — 'motor --atualizar' traz, e SUSPENDE os vereditos ja registrados`);
    return 1;
  }

  if (comando === "aferir") {
    const r = aferir(o);
    console.log(`motor hoje: ${r.motorHoje ? r.motorHoje.slice(0, 12) : "indisponivel"}`);
    for (const it of r.itens) console.log(`${it.id.padEnd(8)} arquivo=${it.arquivo.padEnd(13)} motor=${it.motor.padEnd(12)} ${it.detalhe}`);
    const problemas = r.itens.filter((it) => it.problema).length;
    for (const id of r.divergentes) {
      console.log(`DIVERGENTE ${id}: a secao '## ${SECAO_EXEC}' do lab.md nao bate com as execucoes — rode 'indexar-lab --lab ${id}'`);
    }
    console.log(`${r.itens.length} execucao(oes), ${problemas} com veredito suspenso, ${r.divergentes.length} lab(s) divergente(s)`);
    return problemas || r.divergentes.length ? 1 : 0;
  }

  console.log("uso: execucoes.js <nova|listar|projetar|indexar-lab|aferir|motor> [--lab LAB-X] [--gatilho encerrar|auditar_cadeia|antes_de_gastar|controle] [--entrada arquivo.json] [--autor A] [--revisor R] [--par HX-NNNN] [--raiz dir] [--saida arquivo.md] [--saida-lab arquivo.md] [--ator A] [--origem dir] [--atualizar]");
  return 1;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (e) { console.error(`[EXECUCOES] ${e.message}`); process.exitCode = 1; }
}

module.exports = { GATILHOS, GRAUS_DE_LEITURA, PAR_PENDENTE, SECAO_EXEC, STATUS, aferir, atualizarMotor, conferirMotor, divergencias, indexarLab, ler, nova, projetar, projetarPorLab };
