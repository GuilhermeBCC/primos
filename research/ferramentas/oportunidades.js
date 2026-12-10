// research-meta
// id: research.ferramentas.oportunidades
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-12-09
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { appendHistory, createHistory } = require("./historico");
const { aferir, digestDe, formatarDeclaracao, resumo } = require("./evidencia");
const { papelAposentado, resolverPapel } = require("./papeis");

const TYPES = new Set(["pesquisa", "defeito", "registro"]);

// Classe do defeito. Nasceu de uma revisao adversarial que mediu 19 achados numa sessao e
// mostrou que eles nao eram 19 problemas: eram poucas formas repetidas. Sem o campo, a
// retrospectiva agrega contagem e nao causa.
//
// As duas primeiras sao os eixos que sobreviveram a revisao — a taxonomia anterior, de cinco
// classes, foi derrubada por mapear os INSTRUMENTOS de descoberta em vez das falhas:
//
//   divergencia-nao-comparada   duas representacoes do mesmo fato que nada comparava, ate o
//                               primeiro exercicio real. Norma x codigo, hash x bytes do git,
//                               documento x documento, codigo x primeira execucao;
//   conclusao-alem-da-amostra   conclusao afirmada sobre universo maior que o medido. Foi o que
//                               reprovou a entrega de T-032, e o que produziu quatro erros de
//                               auditoria na mesma sessao;
//   regressao                   funcionava e parou. NAO e caminho novo — distinguir importa
//                               porque ledger de primeira execucao fica calado aqui;
//   residuo-de-conserto         criado por consertar outra coisa;
//   passivo-cientifico          o registro de pesquisa e fino, e isso nao e defeito do sistema;
//   nao-classificada            declarado, para defeito encerrado antes do campo existir.
//                               Classificar a posteriori seria atribuir causa que ninguem
//                               observou — o erro que `migradoVerbatim` existe para impedir.
const CLASSES_DEFEITO = new Set([
  "divergencia-nao-comparada",
  "conclusao-alem-da-amostra",
  "regressao",
  "residuo-de-conserto",
  "passivo-cientifico",
  "nao-classificada",
]);
// `sem_desfecho` e o sexto estado, instalado por `DEC-006` (T-170): a oportunidade cuja tarefa
// derivada chegou a estado terminal SEM resolve-la. Ele afirma duas coisas e nenhuma a mais —
// nada resolveu a oportunidade, e nao ha tarefa a caminho nem em curso. Nao afirma que a
// oportunidade esta errada, morta ou recusada: por isso nao e `encerrada` (que exige apontar o
// artefato que a resolveu, schema linha 47) nem `recusada` (que e decisao do planejador).
//
// O IDENTIFICADOR E PROPOSTA, e isto esta escrito aqui de proposito. `DEC-006` secao 3 decidiu
// a FORMA — um estado novo, fora dos cinco — e nao o nome; o "ex." de "ex. `sem_desfecho`" e
// literal. Quem selava era o dono; desde `DEC-009` (hoje `AGENTS.md` 2.12) nome de estado e do fluxo. Se ele selar
// outro nome, a troca e literal e esta contada em `research/tarefas/T-170/outbox/resultado.md`.
//
// `arquivada` e o setimo estado (`DEC-016`, T-327; ordem do dono de 2026-12-09, OP-827): a OP
// `aceita` cujo ALVO ou cuja PREMISSA deixou de existir ou foi superada — nada a resolveu e
// ninguem a recusou. Nao e `recusada` (decisao do planejador sobre OP aberta, nao trabalhada), nao e
// `encerrada` (exige o artefato que resolveu) e nao e `sem_desfecho` (a tarefa a caminho morreu).
// E TERMINAL: nao ha aresta `arquivada -> *`, e a unica aresta de entrada e `aceita -> arquivada`.
const STATES = new Set(["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "arquivada", "encerrada"]);
const LOCK_RETRIES = 50;
const LOCK_WAIT_MS = 40;

function projectRoot() {
  return path.resolve(__dirname, "..", "..");
}

function dirs() {
  const base = path.join(projectRoot(), "research", "oportunidades");
  return { base, ledger: path.join(base, "RESERVAS.jsonl"), lock: path.join(base, ".reserva.lock") };
}

function stripDiacritics(text) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function slugify(text) {
  return stripDiacritics(String(text))
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    .slice(0, 60);
}

function readLedger() {
  const { ledger } = dirs();
  if (!fs.existsSync(ledger)) return [];
  return fs.readFileSync(ledger, "utf8").split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
}

// Alocacao atomica: lockfile exclusivo. Ler o maior ID e somar 1 sem lock ja produziu
// dois OP-046 distintos em escritas concorrentes.
function withLock(action) {
  const { lock } = dirs();
  fs.mkdirSync(path.dirname(lock), { recursive: true });
  let handle = null;
  for (let attempt = 0; attempt < LOCK_RETRIES; attempt += 1) {
    try {
      handle = fs.openSync(lock, "wx");
      break;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, LOCK_WAIT_MS);
    }
  }
  if (handle === null) throw new Error("lock de reserva ocupado; tente novamente");
  try {
    fs.writeSync(handle, `${process.pid}`);
    return action();
  } finally {
    fs.closeSync(handle);
    fs.rmSync(lock, { force: true });
  }
}

function reserveId() {
  return withLock(() => {
    const { ledger } = dirs();
    const highest = readLedger().reduce((max, entry) => Math.max(max, entry.numero), 0);
    const numero = highest + 1;
    const record = { numero, id: `OP-${String(numero).padStart(3, "0")}`, reservado_em: new Date().toISOString() };
    fs.appendFileSync(ledger, `${JSON.stringify(record)}\n`, "utf8");
    return record;
  });
}

function listOpportunities() {
  const { base } = dirs();
  if (!fs.existsSync(base)) return [];
  return listMarkdownFiles(base, { exclude: ["_templates"] })
    .filter((file) => !file.endsWith(".log.md"))
    .map((file) => {
      try {
        const { metadata } = parseMarkdownFile(file);
        return metadata && metadata.tipo_documento === "investigacao.oportunidade"
          ? { file, metadata }
          : null;
      } catch { return null; }
    })
    .filter(Boolean)
    .sort((a, b) => String(a.metadata.id).localeCompare(String(b.metadata.id)));
}

// `secoes` preenche o corpo em vez do template. Oportunidade emitida por ferramenta precisa
// nascer preenchida: `planejar.triar` recusa "sem secao 'Oportunidade' preenchida", entao uma
// OP automatica com o template vazio entraria na fila para nunca sair dela.
// `papel_alvo` e OPCIONAL de proposito. A oportunidade que o pediu (`OP-028`) enxergava
// duas rotas — campo novo no schema, migrando as 27 existentes, ou casar por mencao
// literal, barato e ruidoso — e descartava a primeira pelo custo da migracao. O campo
// opcional e a terceira: quem registra declara o papel quando sabe, ausencia significa
// "nao roteada por declaracao", e nenhuma das 27 precisa mudar. Retroativo obrigatorio ja
// mordeu este repositorio uma vez, no `objeto` da OP-019.
function createOpportunity({ titulo, tipo, origem, data, destino, classe, papelAlvo, secoes = {}, motivoHistorico }) {
  if (!TYPES.has(tipo)) throw new Error(`--tipo deve ser ${[...TYPES].join(" | ")}`);
  // Exigido so de `defeito`, e so na CRIACAO. Retroativo obrigatorio ja mordeu este repositorio
  // uma vez: OP-019 exigiu `objeto` de 18 labs migrados, 16 receberam texto vazio, a metrica
  // passou a contar o texto vazio, e virou T-034 — que segue sem executor.
  if (tipo === "defeito") {
    if (!classe) throw new Error(`--classe obrigatoria em tipo 'defeito': ${[...CLASSES_DEFEITO].join(" | ")}`);
    if (!CLASSES_DEFEITO.has(classe)) throw new Error(`--classe invalida '${classe}': ${[...CLASSES_DEFEITO].join(" | ")}`);
  }
  if (!titulo) throw new Error("--titulo e obrigatorio");
  if (!origem) throw new Error("--origem e obrigatorio: nomeie a tarefa ou artefato onde apareceu");
  if (papelAlvo) {
    // Separador de caminho e recusado ANTES do `existsSync`, e nao e paranoia: desde que
    // `papeis/aposentados/` existe, `--papel-alvo aposentados/montador-contexto` encontraria
    // arquivo e a OP nasceria apontando para um papel morto, que `resolverPapel` nao traduz
    // e `planejar` cunharia numa tarefa viva. Papel e nome, nao caminho.
    if (/[\\/]/.test(papelAlvo)) throw new Error(`--papel-alvo '${papelAlvo}' e caminho, nao nome de papel: use o nome simples, sem barra`);
    if (papelAposentado(papelAlvo)) throw new Error(`--papel-alvo '${papelAlvo}' foi aposentado e nao recebe rota nova. Veja research/ferramentas/papeis.js para o papel que absorveu o trabalho.`);
    const doc = path.join(projectRoot(), "research", "governanca", "papeis", `${papelAlvo}.md`);
    if (!fs.existsSync(doc)) throw new Error(`--papel-alvo '${papelAlvo}' nao tem documento em research/governanca/papeis/: papel que nao existe nao recebe rota`);
  }
  const { base } = dirs();
  fs.mkdirSync(base, { recursive: true });
  const record = reserveId();
  const file = path.join(base, `${record.id}-${slugify(titulo)}.md`);
  const secao = (titulo_, valor, placeholder) => [`## ${titulo_}`, "", valor ? String(valor).trim() : placeholder, ""];
  // Secao presente em TODO tipo: `planejar.triar` e `criar` exigem o criterio de qualquer
  // oportunidade, e um template que so o oferece a `pesquisa` produz candidata que passa na
  // triagem e morre na criacao.
  const morte = secao("Critério de morte", secoes.morte, "<!-- obrigatório: a medição que faria a tarefa derivada falhar -->");
  fs.writeFileSync(file, [
    "---",
    `id: ${record.id}`,
    "tipo_documento: investigacao.oportunidade",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `tipo: ${tipo}`,
    ...(classe ? [`classe_defeito: ${classe}`] : []),
    "estado: aberta",
    `origem: ${origem}`,
    ...(destino === "lab" ? ["destino: lab"] : []),
    ...(papelAlvo ? [`papel_alvo: ${papelAlvo}`] : []),
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    `# ${record.id} — ${titulo}`,
    "",
    ...secao("Oportunidade", secoes.oportunidade, "<!-- uma frase falseável -->"),
    ...secao("Por que vale", secoes.porque, "<!-- ganho concreto, e o que se perde ao não fazer -->"),
    ...secao("Custo estimado", secoes.custo, "<!-- ordem de grandeza, e o que a torna cara -->"),
    ...morte,
    ...secao("Busca de duplicata", secoes.duplicata, "<!-- o que foi buscado, e o que foi encontrado -->"),
    "## Decisão", "", "<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->", "",
  ].join("\n"), "utf8");

  // Historico no MESMO ato, como manda o protocolo. Ate aqui a criacao so IMPRIMIA o lembrete
  // de criar o log depois, e o esquecimento derrubava o preflight — OP-017 nasceu assim.
  try {
    createHistory(file, {
      motivo: motivoHistorico || `achado em ${origem}: ${titulo}`,
      papel: "sistema", origem, data,
    });
  } catch (error) {
    // Historico e obrigatorio, mas nao pode desfazer a OP ja escrita: quem falha aqui deixa a
    // OP sem log e o preflight avisa, que e melhor que perder o achado.
    console.error(`[OPORTUNIDADES] historico nao criado para ${record.id}: ${error.message}`);
  }
  // OP-134: a projecao e consumida como fila, portanto criar no disco sem projeta-la no
  // mesmo ato escondia os IDs novos ate uma rodada manual de `fila`. Como no historico, uma
  // falha da projecao nao apaga o documento canonico que acabou de nascer.
  try {
    writeQueue();
  } catch (error) {
    console.error(`[OPORTUNIDADES] fila nao regenerada depois de ${record.id}: ${error.message}`);
  }
  return { id: record.id, file };
}

function renderQueue() {
  const items = listOpportunities();
  const byState = (state) => items.filter((item) => item.metadata.estado === state);
  const row = (item) => {
    const meta = item.metadata;
    const name = path.basename(item.file, ".md");
    // OP-412: a coluna existe para a fila se denunciar sozinha. Sem ela, a unica forma de
    // saber que uma linha envelheceu era abrir o documento e reconferir a mao — que e
    // precisamente o que ninguem faz em 267 linhas.
    const v = aferir(meta);
    const idade = v.desatualizada ? "**movida**" : v.declarou ? "ok" : "—";
    return `| ${meta.id} | \`${meta.tipo}\` | ${meta.estado} | ${idade} | ${meta.origem} | ${meta.criado_em} | [[research/oportunidades/${name}]] |`;
  };
  const section = (title, rows) => [
    `## ${title}`, "",
    rows.length ? "| ID | tipo | estado | evidência | origem | criada | documento |" : "_vazio._",
    ...(rows.length ? ["|:--:|:----:|:------:|:---------:|--------|:------:|-----------|", ...rows.map(row)] : []),
    "",
  ];
  return [
    "---",
    "id: research.projecao.fila-oportunidades",
    "tipo_documento: operacao.fila",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${dataLocal()}`,
    `atualizado_em: ${dataLocal()}`,
    "---",
    "",
    "# Fila de oportunidades — projeção",
    "",
    "**Gerado por** `node research/ferramentas/oportunidades.js fila`. Não editar à mão:",
    "divergência entre esta projeção e os documentos é defeito da projeção.",
    "",
    `Total: ${items.length}.`,
    "",
    "A coluna **evidência** compara os digests de `medido_em` com os arquivos no disco de",
    "hoje: `ok` = intacta, `movida` = o que a oportunidade mediu mudou depois de ela ser",
    "escrita e a afirmação **não foi conferida** contra o estado atual, `—` = sem `medido_em`,",
    "não aferível por declaração. `movida` bloqueia a triagem até alguém reler e rodar",
    "`node research/ferramentas/oportunidades.js gravar-medicao --id OP-NNN`.",
    "",
    ...section("Aguardando triagem do planejador", byState("aberta")),
    ...section("Aceitas", [...byState("aceita"), ...byState("em_tarefa")]),
    // T-170: sem esta secao a projecao ENGOLIRIA o estado novo. `section` so imprime o que
    // recebe, e a fila e o unico lugar onde as oportunidades aparecem juntas — uma faixa sem
    // secao seria invisivel exatamente como as 25 orfas que `DEC-006` mediu, que e o defeito
    // que este estado existe para acabar.
    ...section("Sem desfecho (a tarefa terminou e nada as resolveu)", byState("sem_desfecho")),
    ...section("Recusadas", byState("recusada")),
    // T-327 / `DEC-016`: sem esta secao a projecao ENGOLIRIA o estado novo, pelo mesmo motivo de
    // `sem_desfecho` acima: `section` so imprime o que recebe.
    ...section("Arquivadas (o alvo ou a premissa deixou de existir; nada as resolveu)", byState("arquivada")),
    ...section("Encerradas", byState("encerrada")),
  ].join("\n");
}

function writeQueue(output = path.join(projectRoot(), "research", "projecoes", "fila-oportunidades.md")) {
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, `${renderQueue()}\n`, "utf8");
  return output;
}

// A fila envelhece porque a OP e uma MEDICAO e nada ligava a medicao ao que foi medido.
// `aferir` recalcula na hora, contra o disco: nao guarda veredito, porque veredito guardado
// envelhece igual ao conteudo que ele pretende vigiar.
//
// `--gravar` e a recertificacao, e o verbo importa: gravar e afirmar "reli o arquivo hoje e
// e este". Quem grava sem reler carimba, e o carimbo custa mais caro que a OP velha — a OP
// velha ao menos se denuncia pela data.
function aferirFila({ estados, somenteMovidas } = {}) {
  // T-170: `sem_desfecho` entra no conjunto padrao. A afericao pergunta "o que esta OP mediu
  // continua no disco de hoje?", e para uma OP que nada resolveu a resposta importa MAIS, nao
  // menos: e dela que sai a decisao de refazer, encerrar ou recusar. Deixa-la fora repetiria a
  // invisibilidade que `DEC-006` mede. `recusada`, `arquivada` (T-327, `DEC-016`) e `encerrada`
  // seguem fora — nelas a decisao ja foi tomada e reler nao muda nada.
  const alvos = new Set(estados || ["aberta", "aceita", "em_tarefa", "sem_desfecho"]);
  const linhas = [];
  for (const item of listOpportunities()) {
    const meta = item.metadata;
    if (!alvos.has(String(meta.estado))) continue;
    const veredito = aferir(meta);
    if (somenteMovidas && !veredito.desatualizada) continue;
    linhas.push({ id: meta.id, estado: meta.estado, criado: meta.criado_em, file: item.file, veredito });
  }
  return linhas;
}

function gravarMedicao(id, caminhos) {
  const alvo = listOpportunities().find((x) => String(x.metadata.id) === id);
  if (!alvo) throw new Error(`oportunidade '${id}' nao encontrada`);
  const declarar = caminhos && caminhos.length
    ? caminhos
    : aferir(alvo.metadata).movidos.concat(aferir(alvo.metadata).intactos).map((x) => x.caminho);
  if (!declarar.length) throw new Error(`${id}: nada a gravar — passe os caminhos com --arquivos a,b,c`);
  const linhas = [...new Set(declarar)].sort().map((c) => {
    const d = digestDe(c);
    if (d === null) throw new Error(`${id}: '${c}' nao existe ou esta fora do projeto`);
    return `  - ${formatarDeclaracao(c, d)}`;
  });
  const bruto = fs.readFileSync(alvo.file, "utf8");
  const bloco = `medido_em:\n${linhas.join("\n")}`;
  const novo = /^medido_em:(?:\n[ ]+- .*)*$/m.test(bruto)
    ? bruto.replace(/^medido_em:(?:\n[ ]+- .*)*$/m, bloco)
    : bruto.replace(/^(atualizado_em: .*)$/m, `${bloco}\n$1`);
  if (novo === bruto) throw new Error(`${id}: nao consegui ancorar 'medido_em' no front matter`);
  fs.writeFileSync(alvo.file, novo, "utf8");
  return linhas.length;
}

function parseArgs(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    if (!argv[index].startsWith("--")) continue;
    const key = argv[index].slice(2);
    options[key] = argv[index + 1] && !argv[index + 1].startsWith("--") ? argv[(index += 1)] : "true";
  }
  return options;
}

// Z-003 (migrado de OP-100). Encerrar uma oportunidade NAO era um comando: mudava-se o campo
// `estado` a mao. Sem ato, nao havia onde conferir nada — e o efeito medido foi um parecer
// bloqueante que continuava aberto contra a tarefa de origem depois de a causa que ele mediu
// ter sido consertada fora dela. Ninguem reavaliava, porque ninguem era avisado.
//
// O portao NAO decide: ele recusa em silencio nenhum caso. Ou o parecer e reavaliado antes, ou
// quem encerra diz por escrito por que ele nao impede — e a frase fica no historico.
function pareceresBloqueantesDaOrigem(record, raiz = projectRoot()) {
  const origem = String(record.origem || "");
  const alvo = (origem.match(/T-[0-9]{2,}/) || [])[0];
  if (!alvo) return { alvo: null, pareceres: [] };
  // require tardio: `revisao-critica` nao depende deste modulo, mas carregar em cima ligaria
  // dois modulos que hoje so se encontram no consumidor.
  const { pareceresEm } = require("./revisao-critica");
  const raizResearch = path.join(raiz, "research");
  const pareceres = pareceresEm(raizResearch, alvo, raiz)
    .filter((p) => p.estado === "aberta" && p.severidade === "bloqueante");
  return { alvo, pareceres };
}

// T-307 (OP-1018, leitura C decidida pelo planejador). `encerrarOportunidade` so recusava
// `encerrada` e parecer bloqueante: aceitava encerrar de QUALQUER estado e de QUALQUER papel
// (medido por `T-307/outbox/codigo/medir-origem-encerrar.js`: 5 de 5 origens aceitas; e
// `papel || "sistema"` so ia para o historico). A norma (`FLUXO.md` §7) passa a
// escrever tres origens para `encerrada` — `aberta`, `aceita` e `em_tarefa` — e UM papel, o
// `revisor-integrador`, com as tres provas de `revisor-integrador.md` §1. `recusada` nao tem
// aresta para `encerrada`. A decisao `aceita` do planejador (`DEC-004`) decide
// DESTINO e nao e pre-requisito de encerrar por artefato que ja existe.
//
// T-315 (OP-1028) ACRESCENTA `sem_desfecho` como quarta origem. Ate aqui `sem_desfecho` nao tinha
// comando de saida, e `FLUXO.md` §7 e o item 10 do papel do integrador justificavam o `difere` por
// custo declarado ("uma OP parada ate a saida existir"). A saida e UMA aresta, `sem_desfecho ->
// encerrada`, pelo mesmo comando e pelas mesmas guardas de `encerrar` (so `revisor-integrador`,
// `--artefato` minimo 3, `--motivo` minimo 20): quem a usa AFIRMA que um artefato resolveu a
// pergunta que a tarefa nao resolveu, e o artefato tem de ser nomeado. Nao ha aresta de
// `sem_desfecho` para `aberta` nem `aceita` (reabriria o laco de recriacao de `FLUXO.md` §7):
// `aceitarOportunidade` continua saindo so de `aberta`. O historico marca a saida com
// `[saida de sem_desfecho]`, para que ela nao se confunda com encerrar a partir de `aberta`.
const ORIGENS_QUE_ENCERRAM = new Set(["aberta", "aceita", "em_tarefa", "sem_desfecho"]);
const PAPEL_QUE_ENCERRA = "revisor-integrador";

// Z-065. `--artefato` e obrigatorio, e nao e adorno: `oportunidade.schema.md:47` diz que
// `estado: encerrada` EXIGE apontar o artefato que a resolveu, e ate aqui nada no caminho de
// `encerrar` cobrava isso. O unico portao era `pareceresBloqueantesDaOrigem` (acima), e ele so
// dispara quando a `origem` da OP casa `/T-[0-9]{2,}/` — em `OP-018` (`origem`
// `retrospectiva:bloqueios-abertos (2026-08-12)`) o portao passou vazio e o rotulo foi gravado
// sem referente. Medido em 2026-09-07 sobre o front matter de `research/oportunidades/`: 398
// documentos em `encerrada`, 180 com entrada de historico de origem `oportunidades.js encerrar`,
// 218 sem nenhuma.
//
// O artefato vai para a MESMA linha de historico do ato que grava o estado, no molde de
// `--tarefa` em `marcarSemDesfecho`: o prefixo `artefato:` e o que a guarda de `validar.js`
// procura, entao ele e formato e nao enfeite. Nao vai para o front matter porque campo novo e
// mudanca de `oportunidade.schema.md`, e a linha 47 dele ja enuncia a exigencia — o que faltava
// era o ato cobra-la.
function encerrarOportunidade(id, { motivo, artefato, papel, mesmoComParecer, raiz = projectRoot() } = {}) {
  if (!new RegExp("^OP-\\d{3,}$").test(String(id || ""))) throw new Error("--id obrigatorio no formato OP-NNN");
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres");
  const artefatoLimpo = String(artefato == null ? "" : artefato).trim();
  if (artefatoLimpo.length < 3 || artefatoLimpo === "true") {
    throw new Error("--artefato obrigatorio: \'encerrada\' e o unico estado que aponta o artefato que resolveu a oportunidade (oportunidade.schema.md:47). Passe o caminho, id ou referencia do que a resolveu — minimo 3 caracteres");
  }
  if (papel !== PAPEL_QUE_ENCERRA) {
    throw new Error(id + ": encerrar exige --papel " + PAPEL_QUE_ENCERRA + " (research/governanca/FLUXO.md secao 7; research/governanca/papeis/revisor-integrador.md secao 1); recebido: " + (papel ? "'" + papel + "'" : "ausente"));
  }
  const dir = path.join(raiz, "research", "oportunidades");
  const nome = fs.readdirSync(dir).find((a) => a.startsWith(id + "-") && a.endsWith(".md") && !a.endsWith(".log.md"));
  if (!nome) throw new Error("oportunidade nao encontrada: " + id);
  const arquivo = path.join(dir, nome);
  const record = parseMarkdownFile(arquivo).metadata || {};
  if (record.estado === "encerrada") throw new Error(id + " ja esta encerrada");
  if (!ORIGENS_QUE_ENCERRAM.has(record.estado)) {
    throw new Error(id + ": aresta " + (record.estado || "(sem estado)") + " -> encerrada nao existe em research/governanca/FLUXO.md secao 7; " +
      "encerrar so sai de " + [...ORIGENS_QUE_ENCERRAM].join(", ") + " (ato do " + PAPEL_QUE_ENCERRA + " com tres provas).");
  }
  const { alvo, pareceres } = pareceresBloqueantesDaOrigem(record, raiz);
  if (pareceres.length && mesmoComParecer !== true) {
    const lista = pareceres.map((p) => p.id).join(", ");
    throw new Error([
      "ha " + pareceres.length + " parecer(es) bloqueante(s) aberto(s) contra " + alvo,
      "que esta oportunidade cita na origem: " + lista + ".",
      "Reconfira antes de encerrar: se a causa que o parecer mediu foi consertada, o parecer",
      "precisa ser reavaliado, e nao esquecido. Para encerrar assim mesmo, use",
      "--mesmo-com-parecer true e diga no --motivo por que o parecer nao impede.",
    ].join(" "));
  }
  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(new RegExp("^estado:\\s*.+$", "m"), "estado: encerrada")
    .replace(new RegExp("^atualizado_em:\\s*.+$", "m"), "atualizado_em: " + dataLocal());
  fs.writeFileSync(arquivo, texto, "utf8");
  const marcaSaida = record.estado === "sem_desfecho" ? "[saida de sem_desfecho] " : "";
  const sufixo = pareceres.length ? " [encerrada com " + pareceres.length + " parecer(es) bloqueante(s) aberto(s): " + pareceres.map((p) => p.id).join(", ") + "]" : "";
  try {
    appendHistory(arquivo, { motivo: "artefato: " + artefatoLimpo + " — " + marcaSaida + String(motivo).trim() + sufixo, papel: papel || "sistema", origem: "oportunidades.js encerrar", tipo: "reclassificacao" });
  } catch (error) {
    console.error("[OPORTUNIDADES] historico nao registrado para " + id + ": " + error.message);
  }
  return { id, arquivo: path.relative(raiz, arquivo).split(path.sep).join("/"), artefato: artefatoLimpo, alvo, pareceres: pareceres.map((p) => p.id) };
}

// A SAIDA QUE A MAQUINA NAO TINHA (T-170, implementando `DEC-006`).
//
// `em_tarefa` tinha entrada automatica (`planejar.marcarEmTarefa`) e nenhuma saida: quando a
// tarefa derivada chegava a estado terminal, nada movia a oportunidade, e o rotulo passava a
// mentir para a triagem seguinte. Medido em `T-167`: 25 oportunidades assim, 24 com tarefa
// `concluida`. Esta funcao e a saida, e e ATO COM RASTRO no molde de `encerrarOportunidade` —
// front matter e linha de historico no MESMO ato. Editar o documento a mao produziria de novo
// o estado sem rastro que e o defeito, e nao o conserto dele.
//
// `--tarefa` e obrigatorio e nao e adorno. O vinculo OP->tarefa nao existe em campo: `T-167`
// mediu a regex do gerador alcancando 20 de 29 pares, e inventar um vinculo foi exatamente o
// erro do caminho D (dossie secao 4.1). Entao quem move DECLARA o par, e a ferramenta confere
// a metade que ela consegue conferir — que a tarefa existe e em que estado esta.
//
// ATE T-311 SO `concluida` PASSAVA: `DEC-006` respondeu a faixa `concluida` (24 das 25 orfas) e
// deixou `falhou` e `cancelada` em aberto (secao 6b). T-311 (OP-670) decide a faixa pelo fluxo —
// `DEC-009` secao 4 derrubou o item 1 da lista fechada, e a ordem do dono de 2026-11-28 tirou
// "so o dono decide" do desenho — e a regra e esta, por caso (texto em `FLUXO.md` secao 7):
//
//   concluida                       -> sem_desfecho (como sempre).
//   falhou, por criterio de morte   -> a pergunta DA TAREFA foi respondida "nao". Se o criterio que
//                                      disparou e o que a PROPRIA OP declara, a OP foi respondida e
//                                      o rotulo e `encerrada`, por `encerrar` (artefato + tres provas,
//                                      ato do revisor-integrador): este comando RECUSA e aponta. Se
//                                      difere, nada resolveu a OP: `sem_desfecho`. A declaracao e
//                                      `--criterio-da-op coincide|difere` e e rotulo declarado, como
//                                      `--papel`: a ferramenta nao compara os dois textos.
//   falhou, com --oportunidade      -> o achado voltou para a fila, a pergunta da OP segue aberta:
//                                      `sem_desfecho`.
//   cancelada                       -> nada foi respondido: `sem_desfecho`.
//
// `sem_desfecho` e o unico destino que afirma so o que e verdade nos tres casos (nada resolveu, nao
// ha tarefa a caminho). `encerrada` exige o artefato que RESOLVEU (schema linha 47), e `aceita`/
// `aberta` reabrem o laco de recriacao: remedido em 2026-11-28, chamada de verdade (`planejar.triar`) a guarda dispara em 33 de 66 pares OP->tarefa (30 apontando a tarefa certa) e em nenhum dos quatro casos presos; `tarefasVinculadasA` acha tarefa para 0 de 67 OPs. Guarda que cobre metade
// dos pares e nenhum dos quatro presos nao fecha o laco.
//
// O CAMPO `oportunidade` DO EVENTO NAO E A ORIGEM. No evento de `falhou` ele nomeia o achado novo;
// no de `bloqueada` (que antecede `cancelada`) nomeia a CAUSA do bloqueio (`tarefasVinculadasA`
// ja o diz em comentario). Medido em 2026-11-28 sobre as 71 tarefas terminais: 0 das 38 `cancelada`
// o trazem no evento terminal. A origem e o `--id` declarado, e a recusa abaixo barra o `--id` que
// aparece como causa ou achado nos eventos da tarefa sem ser o vinculo gravado em `tarefa.criada`.
//
// E a aresta e `em_tarefa -> sem_desfecho`, e so ela. Nao ha volta para `aceita` nem `aberta`:
// `DEC-006` secao 5 as barra enquanto a guarda de duplicata de `planejar.triar` estiver cega, e
// devolver a OP a fila por aqui reabriria o laco de recriacao que este estado existe para evitar.
const TERMINAIS_DA_FAIXA = new Set(["concluida", "falhou", "cancelada"]);
const CRITERIOS_DA_OP = new Set(["coincide", "difere"]);

function desfechoDaTarefa(eventos, estadoFinal) {
  const transicoes = eventos.filter((e) => e.type === "tarefa.transicao");
  const terminal = [...transicoes].reverse().find((e) => e.payload.estado_destino === estadoFinal) || null;
  const origemDeclarada = String((eventos[0] && eventos[0].payload && eventos[0].payload.oportunidade) || "");
  const citadas = new Set();
  for (const e of transicoes) if (e.payload.oportunidade) citadas.add(String(e.payload.oportunidade));
  const bloqueio = [...transicoes].reverse().find((e) => e.payload.estado_destino === "bloqueada") || null;
  const porCriterio = !!terminal && ["sim", "true"].includes(String(terminal.payload.por_criterio_de_morte || "").toLowerCase());
  return {
    terminal, origemDeclarada, citadas,
    porCriterio,
    oportunidadeDoFalhou: terminal && terminal.payload.oportunidade ? String(terminal.payload.oportunidade) : null,
    causaDoBloqueio: bloqueio && bloqueio.payload.oportunidade ? String(bloqueio.payload.oportunidade) : null,
  };
}

function marcarSemDesfecho(id, { motivo, tarefa, papel, criterioDaOp, raiz = projectRoot() } = {}) {
  if (!new RegExp("^OP-\\d{3,}$").test(String(id || ""))) throw new Error("--id obrigatorio no formato OP-NNN");
  if (!new RegExp("^T-\\d{3,}$").test(String(tarefa || ""))) {
    throw new Error("--tarefa obrigatoria no formato T-NNN: o vinculo OP->tarefa nao existe em campo e quem move o declara");
  }
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres");

  // require tardio, pelo mesmo motivo de `pareceresBloqueantesDaOrigem`: `tarefas.js` nao
  // depende deste modulo, e carregar em cima ligaria dois modulos que so se encontram aqui.
  // A leitura e do ESTADO REDUZIDO da cadeia de eventos, nao da projecao `estado_operacional`:
  // a projecao e derivada, e conferir o par contra o derivado seria conferir contra a copia.
  const { readTask } = require("./tarefas");
  const raizTarefas = path.join(raiz, "research", "tarefas");
  let estadoTarefa = null;
  let eventos = [];
  try {
    const lida = readTask(raizTarefas, tarefa);
    estadoTarefa = lida.state.status;
    eventos = lida.events;
  } catch (error) {
    throw new Error(`tarefa ${tarefa} nao legivel em ${path.relative(raiz, raizTarefas).split(path.sep).join("/")}: ${error.message}`);
  }
  if (!TERMINAIS_DA_FAIXA.has(estadoTarefa)) {
    throw new Error([
      `${tarefa} esta '${estadoTarefa}', e este comando so trata tarefa terminal (${[...TERMINAIS_DA_FAIXA].join(", ")}).`,
      "'sem_desfecho' afirma que nao ha tarefa a caminho nem em curso; com a tarefa viva a frase seria falsa.",
    ].join(" "));
  }
  let rotuloDoDesfecho = "'concluida'";
  if (estadoTarefa !== "concluida") {
    const d = desfechoDaTarefa(eventos, estadoTarefa);
    // O `--id` declarado nao pode ser a CAUSA do bloqueio nem o ACHADO NOVO da falha: o campo
    // `oportunidade` do evento nomeia isso, e nao a origem (ver o comentario da funcao). A unica
    // excecao e a OP que a propria tarefa grava como vinculo em `tarefa.criada`.
    if (d.citadas.has(id) && d.origemDeclarada !== id) {
      throw new Error([
        `${id} aparece no campo 'oportunidade' de um evento de ${tarefa}, que nomeia a CAUSA do bloqueio ou o achado novo da falha — nao a origem —,`,
        "e nao e o vinculo gravado em 'tarefa.criada'. Mover esta OP confundiria causa com origem. Declare a OP de que a tarefa nasceu.",
      ].join(" "));
    }
    if (estadoTarefa === "falhou" && d.porCriterio) {
      if (!CRITERIOS_DA_OP.has(String(criterioDaOp || ""))) {
        throw new Error([
          `${tarefa} falhou por criterio de morte: a pergunta DA TAREFA foi respondida 'nao', e se a OP fica respondida depende de o criterio que disparou ser o que a PROPRIA ${id} declara.`,
          "Declare --criterio-da-op coincide|difere (FLUXO.md secao 7): 'difere' leva a sem_desfecho; 'coincide' leva a 'encerrada', por 'encerrar'.",
        ].join(" "));
      }
      if (criterioDaOp === "coincide") {
        throw new Error([
          `${tarefa} falhou pelo criterio de morte que ${id} declara: a pergunta da OP foi respondida, e 'sem_desfecho' afirmaria que nada a resolveu.`,
          "O rotulo certo e 'encerrada', que aponta o artefato que a resolveu: oportunidades.js encerrar --id " + id + " --artefato <outbox da tarefa> --papel " + PAPEL_QUE_ENCERRA + " --motivo ...",
          "(ato do revisor-integrador, com as tres provas de revisor-integrador.md secao 1; esta recusa nao move nada).",
        ].join(" "));
      }
      rotuloDoDesfecho = "'falhou' (por criterio de morte; criterio da OP: difere do que disparou)";
    } else if (estadoTarefa === "falhou") {
      rotuloDoDesfecho = `'falhou' (com a oportunidade ${d.oportunidadeDoFalhou || "(nao lida no evento)"}: o achado voltou para a fila, a pergunta da OP segue aberta)`;
    } else {
      rotuloDoDesfecho = `'cancelada' (nada foi respondido${d.causaDoBloqueio ? `; ${d.causaDoBloqueio} e a causa do bloqueio, nao a origem` : ""})`;
    }
  }

  const dir = path.join(raiz, "research", "oportunidades");
  const nome = fs.readdirSync(dir).find((a) => a.startsWith(id + "-") && a.endsWith(".md") && !a.endsWith(".log.md"));
  if (!nome) throw new Error("oportunidade nao encontrada: " + id);
  const arquivo = path.join(dir, nome);
  const record = parseMarkdownFile(arquivo).metadata || {};
  const anterior = String(record.estado || "");
  if (anterior !== "em_tarefa") {
    throw new Error(`${id} esta '${anterior || "sem estado"}': a unica aresta para 'sem_desfecho' sai de 'em_tarefa'`);
  }

  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(new RegExp("^estado:\\s*.+$", "m"), "estado: sem_desfecho")
    .replace(new RegExp("^atualizado_em:\\s*.+$", "m"), "atualizado_em: " + dataLocal());
  fs.writeFileSync(arquivo, texto, "utf8");
  try {
    appendHistory(arquivo, {
      motivo: `${tarefa} chegou a ${rotuloDoDesfecho} sem resolver ${id}: ${String(motivo).trim()}`,
      papel: papel || "sistema",
      origem: "oportunidades.js sem-desfecho",
      tipo: "reclassificacao",
    });
  } catch (error) {
    console.error("[OPORTUNIDADES] historico nao registrado para " + id + ": " + error.message);
  }
  return { id, arquivo: path.relative(raiz, arquivo).split(path.sep).join("/"), tarefa, estado_tarefa: estadoTarefa, estado_anterior: anterior, estado: "sem_desfecho" };
}

// T-308 (Z-109 parte a, `OP-1018`). A aresta `aberta -> aceita` de `FLUXO.md` secao 7 era
// a unica sem comando: nenhum arquivo de `research/ferramentas/` escrevia `estado: aceita`
// (medido por `T-308/outbox/codigo/medir-escritores-aceita.js`; `planejar.marcarEmTarefa` salta
// de `aberta` direto para `em_tarefa`). Quem decidia aceitar sem criar tarefa na hora editava o
// campo a mao — estado sem rastro, o defeito que `encerrar` e `sem-desfecho` ja fecharam.
//
// No molde de `marcarSemDesfecho`: estado, `atualizado_em` e a linha do `.log.md` no MESMO ato.
// `--motivo` e o criterio declarado que a secao 5 pede (`DEC-004`). `--papel planejador` e rotulo
// declarado, comparado como texto, como `encerrar` faz desde `T-307`: a ferramenta nao autentica
// quem o escreve, e a separacao de atores continua sendo do rito. Origem unica: `aberta`. As
// outras cinco recusam nomeando aresta e secao — `aceita` repetida, `em_tarefa`, `sem_desfecho`,
// `recusada` e `encerrada` ja passaram por uma decisao, e voltar a `aceita` seria criar arestas
// que a norma nao escreve (`sem_desfecho` nao volta sozinha; `aceita -> recusada` segue sem decisao).
// O portao de parecer bloqueante e o de `encerrar`, com o mesmo contorno `--mesmo-com-parecer`.
const PAPEL_QUE_ACEITA = "planejador";
function aceitarOportunidade(id, { motivo, papel, mesmoComParecer, raiz = projectRoot() } = {}) {
  if (!new RegExp("^OP-\\d{3,}$").test(String(id || ""))) throw new Error("--id obrigatorio no formato OP-NNN");
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres: o criterio de aceite declarado (DEC-004)");
  if (papel !== PAPEL_QUE_ACEITA) {
    throw new Error(id + ": aceitar exige --papel " + PAPEL_QUE_ACEITA + " (research/governanca/FLUXO.md secao 7; DEC-004); recebido: " + (papel ? "'" + papel + "'" : "ausente"));
  }
  const dir = path.join(raiz, "research", "oportunidades");
  const nome = fs.readdirSync(dir).find((a) => a.startsWith(id + "-") && a.endsWith(".md") && !a.endsWith(".log.md"));
  if (!nome) throw new Error("oportunidade nao encontrada: " + id);
  const arquivo = path.join(dir, nome);
  const record = parseMarkdownFile(arquivo).metadata || {};
  const anterior = String(record.estado || "");
  if (anterior !== "aberta") {
    throw new Error(id + ": aresta " + (anterior || "(sem estado)") + " -> aceita nao existe em research/governanca/FLUXO.md secao 7; aceitar so sai de aberta.");
  }
  const { alvo, pareceres } = pareceresBloqueantesDaOrigem(record, raiz);
  if (pareceres.length && mesmoComParecer !== true) {
    throw new Error([
      "ha " + pareceres.length + " parecer(es) bloqueante(s) aberto(s) contra " + alvo,
      "que esta oportunidade cita na origem: " + pareceres.map((p) => p.id).join(", ") + ".",
      "Reconfira antes de aceitar: se a causa que o parecer mediu foi consertada, o parecer",
      "precisa ser reavaliado, e nao esquecido. Para aceitar assim mesmo, use",
      "--mesmo-com-parecer true e diga no --motivo por que o parecer nao impede.",
    ].join(" "));
  }
  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(new RegExp("^estado:\\s*.+$", "m"), "estado: aceita")
    .replace(new RegExp("^atualizado_em:\\s*.+$", "m"), "atualizado_em: " + dataLocal());
  fs.writeFileSync(arquivo, texto, "utf8");
  const sufixo = pareceres.length ? " [aceita com " + pareceres.length + " parecer(es) bloqueante(s) aberto(s): " + pareceres.map((p) => p.id).join(", ") + "]" : "";
  try {
    appendHistory(arquivo, { motivo: String(motivo).trim() + sufixo, papel, origem: "oportunidades.js aceitar", tipo: "reclassificacao" });
  } catch (error) {
    console.error("[OPORTUNIDADES] historico nao registrado para " + id + ": " + error.message);
  }
  return { id, arquivo: path.relative(raiz, arquivo).split(path.sep).join("/"), estado_anterior: anterior, estado: "aceita", alvo, pareceres: pareceres.map((p) => p.id) };
}

// T-327 (`DEC-016`; OP-827; ordem do dono de 2026-12-09: "crie um estado arquivado e passe as
// obsoletas para la"). O VAO: uma OP `aceita` cujo alvo ou premissa deixou de existir nao tinha
// aresta. `encerrar` exige o artefato que a RESOLVEU e aqui nada resolveu; `sem-desfecho` sai so de
// `em_tarefa`; `recusada` e decisao sobre OP `aberta` e nao tem aresta desde `aceita` (a linha de
// `aceitarOportunidade` acima: "`aceita -> recusada` segue sem decisao"). Sobrava editar o campo a
// mao — estado sem rastro, o defeito que os outros atos ja fecharam.
//
// ARESTA UNICA: `aceita -> arquivada`, ato do `planejador` (rotulo `--papel`, comparado como texto,
// como `aceitar` e `encerrar` fazem: a ferramenta nao autentica quem o escreve). `--motivo` (min.
// 20) diz o que mudou e o comando que prova, e vai para DOIS lugares no mesmo ato: a secao
// `## Decisao` do documento e a linha do `.log.md`. `aceitar` grava so o historico; aqui a secao
// tambem, porque `validar.js` cobra o motivo escrito na secao (como cobra de `recusada`) e o ato
// que grava o estado tem de gravar o que o validador exige. O texto que ja estiver na secao (marca
// de `marcar-em-tarefa.js`, nota do planejador) e PRESERVADO: o paragrafo novo entra depois dele.
//
// TERMINAL: nao ha aresta `arquivada -> *`. O parecer bloqueante aberto da origem NAO barra o
// ato (diferente de `aceitar` e `encerrar`): arquivar nao afirma resolucao nem aceitacao, e o
// motivo carrega a razao. O que o ato NAO confere: se ha tarefa viva citando a OP.
const PAPEL_QUE_ARQUIVA = "planejador";
const COMENTARIO_HTML = /<!--[\s\S]*?-->/g;

function registrarDecisaoDeArquivo(texto, paragrafo) {
  const eol = texto.includes("\r\n") ? "\r\n" : "\n";
  const cabecalho = /^##[ \t]+Decis[aã]o[ \t]*$/m.exec(texto);
  if (!cabecalho) return texto.replace(/\s*$/, "") + eol + eol + "## Decisão" + eol + eol + paragrafo + eol;
  const inicioCorpo = cabecalho.index + cabecalho[0].length;
  const proximo = /^##[ \t]/m.exec(texto.slice(inicioCorpo));
  const fimCorpo = proximo ? inicioCorpo + proximo.index : texto.length;
  const corpo = texto.slice(inicioCorpo, fimCorpo);
  // So o comentario-placeholder do template sai; texto real da secao fica onde esta.
  const util = corpo.replace(COMENTARIO_HTML, "").trim();
  const depois = texto.slice(fimCorpo);
  return texto.slice(0, inicioCorpo) + eol + eol + (util ? corpo.trim() + eol + eol : "") + paragrafo + eol + (depois ? eol + depois : "");
}

function arquivarOportunidade(id, { motivo, papel, raiz = projectRoot() } = {}) {
  if (!new RegExp("^OP-\\d{3,}$").test(String(id || ""))) throw new Error("--id obrigatorio no formato OP-NNN");
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres: o que mudou, com o comando que prova (DEC-016)");
  if (papel !== PAPEL_QUE_ARQUIVA) {
    throw new Error(id + ": arquivar exige --papel " + PAPEL_QUE_ARQUIVA + " (research/governanca/FLUXO.md secao 7; DEC-016); recebido: " + (papel ? "'" + papel + "'" : "ausente"));
  }
  const dir = path.join(raiz, "research", "oportunidades");
  const nome = fs.readdirSync(dir).find((a) => a.startsWith(id + "-") && a.endsWith(".md") && !a.endsWith(".log.md"));
  if (!nome) throw new Error("oportunidade nao encontrada: " + id);
  const arquivo = path.join(dir, nome);
  const record = parseMarkdownFile(arquivo).metadata || {};
  const anterior = String(record.estado || "");
  if (anterior !== "aceita") {
    throw new Error(id + ": aresta " + (anterior || "(sem estado)") + " -> arquivada nao existe em research/governanca/FLUXO.md secao 7; arquivar so sai de aceita.");
  }
  const motivoLimpo = String(motivo).trim().replace(/\s*\r?\n\s*/g, " ");
  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(new RegExp("^estado:\\s*.+$", "m"), "estado: arquivada")
    .replace(new RegExp("^atualizado_em:\\s*.+$", "m"), "atualizado_em: " + dataLocal());
  texto = registrarDecisaoDeArquivo(texto, "**Arquivada pelo planejador em " + dataLocal() + ".** " + motivoLimpo);
  fs.writeFileSync(arquivo, texto, "utf8");
  try {
    appendHistory(arquivo, { motivo: motivoLimpo, papel, origem: "oportunidades.js arquivar", tipo: "reclassificacao" });
  } catch (error) {
    console.error("[OPORTUNIDADES] historico nao registrado para " + id + ": " + error.message);
  }
  return { id, arquivo: path.relative(raiz, arquivo).split(path.sep).join("/"), estado_anterior: anterior, estado: "arquivada" };
}

// A fila de oportunidades e SO CIENCIA (regra do dono, 2026-08-26). Ferramenta do proprio
// fluxo, norma, processo e texto sao da zeladoria. A regra existia so dentro de
// `zeladoria.js criar` — que recusa o que nao e dela — e nada nesta ponta. Resultado medido no
// mesmo dia: `OP-466` nasceu aqui sobre `tarefas.js`, ferramenta do fluxo. A regra vazava a
// cada rodada dos agentes.
//
// ROTEIA, NAO RECUSA. Recusar faria o agente perder o achado no meio da rodada, e achado
// perdido e pior que achado na fila errada. O item nasce na zeladoria ja preenchido e a saida
// diz onde foi parar.
//
// O julgamento e conservador de proposito, porque so ha o TITULO para ler:
//   - nenhum arquivo nomeado  -> oportunidade (nao da para julgar, e o padrao e nao mexer);
//   - algum alvo de ciencia   -> oportunidade (dois alvos, vence o mais alto);
//   - TODOS de fluxo ou norma -> zeladoria.
// Assim o desvio so acontece quando o titulo e inequivoco.
//
// LIMITE DECLARADO: o desvio vive na CLI, nao em `createOpportunity`. Quem cria por codigo —
// hoje so `retrospectiva.js emitir` — continua produzindo oportunidade. E deliberado:
// `emitir` deduplica procurando por chave em `research/oportunidades/`, entao um achado
// roteado para a zeladoria sumiria da busca e seria recriado a CADA retrospectiva. Trocar a
// fila sem trocar a deduplicacao junto compraria um defeito pior que o que resolve.
//
// Tamanho do residuo, medido em 2026-08-26: das 3 oportunidades ja nascidas por essa via, 1
// seria desviada. Os agentes usam a CLI, que e o caminho que vazava de verdade.
const ARQUIVO_NO_TITULO = /(?:^|[\s`(\[,])((?:[A-Za-z0-9_.-]+\/)*[A-Za-z0-9_.-]+\.(?:js|mjs|cjs|md|json|py|c|h|cpp|cu|sh|tex))(?::\d+)?/g;

// DECLARACAO VENCE HEURISTICA, e ate 2026-09-07 vencia ao contrario. `--papel-alvo
// agente-cientifico` e o autor dizendo, por escrito, que o achado e da fila de ciencia; o
// desvio le so o TITULO, que e heuristica por construcao — e o titulo perdia. A precedencia
// certa ja esta escrita em `DESPERTAR.md` secao 2 para a rota de oportunidades: "as declaradas
// em `papel_alvo` primeiro — alguem as declarou, contra a mencao, que e heuristica".
//
// Medido em `Z-057`/`Z-058`: `agente-3` decidiu a proposta 3 de `T-105` como oportunidade com
// `papel-alvo: agente-cientifico`, e o roteador a mandou para a zeladoria porque o titulo
// nomeia `retrospectiva.js`. O achado so voltou para a fila certa porque um zelador o promoveu
// a mao uma rodada depois.
//
// O CORTE E ESTREITO DE PROPOSITO: so `agente-cientifico` bloqueia o desvio, e nao um
// `--papel-alvo` qualquer. Achado de fluxo tem papel-alvo de fluxo (`diretor`, `planejador`,
// `zelador`), e esses continuam sendo desviados normalmente — a fila de oportunidades e so
// ciencia, e e o papel cientifico que a nomeia.
//
// O QUE ISTO NAO CONSERTA, e a medicao esta em `Z-058`: o roteador continua cego a alvo de
// ciencia sem extensao de arquivo. `RES-T-105` e artefato de tarefa e nao casa
// `ARQUIVO_NO_TITULO`, que exige extensao, entao a clausula "algum alvo de ciencia ->
// oportunidade" nao roda para ele. Medido sobre os 57 itens da zeladoria em 2026-09-07: 20
// citam um `T-NNN` no titulo e 2 citam `RES-T-NNN`, e em ambos os grupos a maioria cita a
// tarefa como ONDE FOI MEDIDO, nao como o que o conserto muda — `Z-050` nomeia `RES-T-148` e e
// legitimamente de fluxo (`montar-contexto.js` cunha bundle_id novo). Alargar o token trocaria
// um desvio errado por outro, e escolher qual erro custa menos e decisao de escopo, que o
// zelador nao toma (papel, secao 5).
const PAPEL_DE_CIENCIA = new Set(["agente-cientifico"]);

function rotaDoTitulo(titulo, papelAlvo) {
  if (papelAlvo && PAPEL_DE_CIENCIA.has(String(papelAlvo).trim())) return null;
  const { filaDoAlvo } = require("./zeladoria");
  const alvos = [];
  let m;
  ARQUIVO_NO_TITULO.lastIndex = 0;
  while ((m = ARQUIVO_NO_TITULO.exec(String(titulo || "")))) alvos.push(m[1]);
  if (!alvos.length) return null;
  const rotas = alvos.map((a) => filaDoAlvo(a)).filter((r) => r !== "SEM_ALVO");
  if (!rotas.length || rotas.some((r) => r === "OP-ciencia")) return null;
  return { fila: "zeladoria", alvo: alvos[0] };
}

function main(argv) {
  const [command, ...rest] = argv;
  const options = parseArgs(rest);

  if (command === "criar") {
    const titulo = options.titulo !== "true" ? options.titulo : null;
    const papelAlvoBruto = options["papel-alvo"] !== "true" ? options["papel-alvo"] : undefined;
    const rota = options["forcar-op"] === "true" ? null : rotaDoTitulo(titulo, papelAlvoBruto);
    if (rota) {
      const { criar: criarZeladoria } = require("./zeladoria");
      const z = criarZeladoria({
        titulo, alvo: rota.alvo,
        origem: options.origem !== "true" ? options.origem : "roteado de oportunidades.js",
      });
      console.log(`${z.id} -> ${z.arquivo}`);
      console.log(`ROTEADO: o titulo nomeia so \`${rota.alvo}\`, que e ferramenta do fluxo ou norma.`);
      console.log("A fila de oportunidades e so ciencia; este achado nasceu na zeladoria, que termina toda rodada em zero.");
      console.log("Se o roteamento estiver errado, refaca com --forcar-op true e diga no corpo por que e ciencia.");
      return 0;
    }
    const created = createOpportunity({
      titulo,
      tipo: options.tipo,
      classe: options.classe !== "true" ? options.classe : undefined,
      origem: options.origem !== "true" ? options.origem : null,
      destino: options.destino !== "true" ? options.destino : undefined,
      papelAlvo: papelAlvoBruto,
      data: options.data && options.data !== "true" ? options.data : dataLocal(),
    });
    console.log(`${created.id} -> ${path.relative(projectRoot(), created.file).replace(/\\/g, "/")}`);
    console.log("historico criado no mesmo ato; preencha o corpo do documento antes de a fila ser triada");
    return 0;
  }

  if (command === "fila") {
    const output = writeQueue();
    console.log(`projecao regenerada: ${path.relative(projectRoot(), output).replace(/\\/g, "/")}`);
    return 0;
  }

  if (command === "aferir") {
    const somenteMovidas = Boolean(options.movidas);
    const linhas = aferirFila({ somenteMovidas });
    for (const l of linhas) {
      const marca = l.veredito.desatualizada ? "MOVIDA " : l.veredito.declarou ? "ok     " : "-      ";
      console.log(`${marca} ${l.id} [${l.estado}] criada ${l.criado} — ${resumo(l.veredito)}`);
    }
    const todas = aferirFila({});
    const movidas = todas.filter((l) => l.veredito.desatualizada).length;
    const semDecl = todas.filter((l) => !l.veredito.declarou).length;
    console.log("");
    console.log(`${todas.length} na fila | ${movidas} com evidencia movida | ${semDecl} sem 'medido_em'`);
    // Sai 0 de proposito: envelhecer nao e erro de build, e um portao vermelho por 83 OPs
    // velhas viraria portao ignorado. O numero e o sinal.
    return 0;
  }

  if (command === "gravar-medicao") {
    const id = options.id !== "true" ? options.id : null;
    if (!id) throw new Error("uso: gravar-medicao --id OP-NNN [--arquivos a,b,c]");
    const arquivos = options.arquivos && options.arquivos !== "true"
      ? String(options.arquivos).split(",").map((x) => x.trim()).filter(Boolean) : null;
    const n = gravarMedicao(id, arquivos);
    console.log(`${id}: ${n} arquivo(s) recertificados contra o disco de hoje`);
    return 0;
  }

  if (command === "encerrar") {
    const r = encerrarOportunidade(options.id, { motivo: options.motivo, artefato: options.artefato, papel: options.papel !== "true" ? options.papel : null, mesmoComParecer: options["mesmo-com-parecer"] === "true" || options["mesmo-com-parecer"] === true });
    console.log(r.id + " -> encerrada" + (r.pareceres.length ? " (por cima de " + r.pareceres.join(", ") + ")" : ""));
    return 0;
  }

  if (command === "sem-desfecho") {
    const r = marcarSemDesfecho(options.id !== "true" ? options.id : null, {
      motivo: options.motivo !== "true" ? options.motivo : null,
      tarefa: options.tarefa !== "true" ? options.tarefa : null,
      papel: options.papel !== "true" ? options.papel : null,
      criterioDaOp: options["criterio-da-op"] !== "true" ? options["criterio-da-op"] : null,
    });
    console.log(`${r.id}: ${r.estado_anterior} -> ${r.estado} (${r.tarefa} ${r.estado_tarefa} sem resolver)`);
    console.log(`historico escrito no mesmo ato em ${r.arquivo.replace(/\.md$/, ".log.md")}`);
    return 0;
  }
  if (command === "aceitar") {
    const r = aceitarOportunidade(options.id !== "true" ? options.id : null, {
      motivo: options.motivo !== "true" ? options.motivo : null,
      papel: options.papel !== "true" ? options.papel : null,
      mesmoComParecer: options["mesmo-com-parecer"] === "true" || options["mesmo-com-parecer"] === true,
    });
    console.log(`${r.id}: ${r.estado_anterior} -> ${r.estado}${r.pareceres.length ? " (por cima de " + r.pareceres.join(", ") + ")" : ""}`);
    console.log(`historico escrito no mesmo ato em ${r.arquivo.replace(/\.md$/, ".log.md")}`);
    return 0;
  }
  if (command === "arquivar") {
    const r = arquivarOportunidade(options.id !== "true" ? options.id : null, {
      motivo: options.motivo !== "true" ? options.motivo : null,
      papel: options.papel !== "true" ? options.papel : null,
    });
    console.log(`${r.id}: ${r.estado_anterior} -> ${r.estado}`);
    console.log(`secao '## Decisao' e historico escritos no mesmo ato em ${r.arquivo} e ${r.arquivo.replace(/\.md$/, ".log.md")}`);
    return 0;
  }
  if (command === "listar") {
    // Os dois filtros existem porque a ordem do despertar passou a citar este comando: ela
    // cabe 12 oportunidades e diz quantas ficaram de fora, e "veja o resto" so vale se o
    // comando indicado mostrar O RESTO daquela ordem — nao as 460 do arquivo inteiro,
    // encerradas junto. `--papel-alvo` traduz papel aposentado, como o roteador faz.
    const alvo = options["papel-alvo"] ? resolverPapel(options["papel-alvo"]) : null;
    const estado = options.estado ? String(options.estado).trim() : null;
    const items = listOpportunities().filter(({ metadata }) => {
      if (estado && metadata.estado !== estado) return false;
      if (alvo && resolverPapel(metadata.papel_alvo) !== alvo) return false;
      return true;
    });
    items.forEach(({ metadata }) => console.log(`${metadata.id} [${metadata.tipo}/${metadata.estado}] ${metadata.origem}`));
    const filtro = [alvo && `papel-alvo=${alvo}`, estado && `estado=${estado}`].filter(Boolean).join(", ");
    console.log(`${items.length} oportunidade(s)${filtro ? ` (${filtro})` : ""}`);
    return 0;
  }

  // A enumeracao aqui e PROSA, e prosa nao aparece na varredura literal da lista de estados —
  // foi por isso que ela ficou fora dos "4 pontos" de `DEC-006` secao 4 e entrou pelo
  // inventario de T-170. `sem_desfecho` entra na lista de `--estado` junto com as outras.
  console.log("uso: oportunidades.js <criar|fila|listar|aceitar|arquivar|encerrar|sem-desfecho|aferir|gravar-medicao> [--titulo T] [--tipo pesquisa|defeito|registro] [--origem O] [--destino tarefa|lab] [--papel-alvo P] [--estado aberta|aceita|em_tarefa|sem_desfecho|recusada|arquivada|encerrada] [--id OP-NNN] [--tarefa T-NNN] [--criterio-da-op coincide|difere: so em sem-desfecho de tarefa falhou por criterio de morte] [--motivo M] [--artefato A: obrigatorio em encerrar, o que resolveu a OP] [--papel P: quem age em aceitar/encerrar/sem-desfecho; aceitar exige planejador (aberta -> aceita, --motivo = criterio), arquivar exige planejador (aceita -> arquivada, --motivo = o que mudou e o comando que prova, min. 20 caracteres), encerrar exige revisor-integrador; sem ela o historico de sem-desfecho grava 'sistema' e o ator se perde] [--mesmo-com-parecer true: vale em aceitar e encerrar]");
  return 1;
}

if (require.main === module) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    console.error(`[OPORTUNIDADES] ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { rotaDoTitulo, aceitarOportunidade, arquivarOportunidade, PAPEL_QUE_ARQUIVA, encerrarOportunidade, marcarSemDesfecho, pareceresBloqueantesDaOrigem, CLASSES_DEFEITO, STATES, TYPES, aferirFila, createOpportunity, gravarMedicao, listOpportunities, main, renderQueue, reserveId, writeQueue };
