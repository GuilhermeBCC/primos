#!/usr/bin/env node
// research-meta
// id: research.ferramentas.zeladoria
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
//
// A fila de ZELADORIA. Existe porque a fila de oportunidades virou caderno.
//
// Medido em 2026-08-26 sobre 458 OPs: 240 abertas, e **238 delas nunca receberam decisao do
// planejador**. A OP foi desenhada para comprar uma decisao de outro papel; estava sendo usada
// como o unico lugar onde um agente podia escrever um achado. Entao tudo virava OP — inclusive
// campo truncado em 54 caracteres e data gravada como `undefined`.
//
// A separacao e por ALVO DO CONSERTO, declarado por quem cria e nao inferido depois. A pergunta
// e uma so: **qual arquivo o conserto muda?**
//
//   research/ferramentas/*.js, lib/, bin/, test/, brain.js, server.js, package.json -> OP (ferramenta)
//   research/linhagens/, research/evidencias/, research/entregas/, fontes-legadas/,
//   legacy/, REGISTRY, claim, veredito                                              -> OP (ciencia)
//   research/governanca/, schemas/, taxonomia/, AGENTS.md, texto de documento        -> ZELADORIA
//
// Dois alvos: vence o mais alto. Sem alvo: nao e achado, e suspeita.
//
// A REGRA QUE DEFINE ESTA FILA: ela termina toda rodada em zero. Cada item sai por `resolver`
// ou `promover`, e nao ha terceira porta. Por isso a fila e triagem, nao estoque.
//
// --- correcoes de 2026-08-26, todas de uma revisao adversarial da primeira versao ------------
// F1: `listar` ignorava a raiz e lia sempre o diretorio real. Como `selecionar` a chama antes
//     de tudo, UM item aberto derrubava 22 dos 107 testes de operacao, que usam `--root` para
//     se isolar. A raiz agora e parametro.
// F2: `criar` nao criava o `.log.md`, e o preflight ficava vermelho por construcao. O irmao
//     `oportunidades.js:194` tem o comentario "OP-017 nasceu assim" sobre exatamente isto — a
//     primeira versao copiou a mensagem do lembrete e descartou a chamada.
// F4: `resolver`/`promover` nao tinham lock nem guarda de transicao: quatro `resolver`
//     simultaneos no mesmo item davam quatro sucessos, e um item `promovida` era rebaixado a
//     `resolvida` em silencio — o achado morria.
// F5: `--ator` e `--motivo` eram exigidos e jogados no console. Nada ficava no disco, e a
//     regra "o zelador responde pelos atos" nao tinha artefato.
// F6: `promover` mudava o estado e mandava criar a OP, sem verificar que ela nasceu. Medido:
//     `Z-001` ficou `promovida` e NENHUMA OP o cita. Agora `--op` e obrigatorio e conferido.
// F8: `listar` comparava `estado === "aberta"` por igualdade exata, entao um comentario na
//     linha fazia o item sumir da fila sem passar por porta nenhuma — a terceira porta.
// F9: o roteamento nao normalizava `./`, caminho absoluto, `arquivo:linha` (que e o formato
//     que o proprio template pede) nem diretorio, e nao conhecia `fontes-legadas/`.
// F10: o titulo saia truncado na projecao por regex gulosa — o mesmo defeito de campo
//     truncado que motivou a criacao desta fila.
//
// --- correcao de 2026-08-26, medida por reproducao dupla ------------------------------------
// F11: `projetar` resolvia o destino por constante e escrevia em
//     `research/projecoes/fila-zeladoria.md` SEJA QUAL FOR a raiz. `criar` chama `projetar`, e
//     a fixture do teste F2 cria `Z-001` numa raiz descartavel — entao uma rodada de
//     `node test/run.js` publicava a fila de teste por cima da fila real, e o repositorio
//     passava a anunciar `Z-001 | AGENTS.md`, 1 aberta e 0 fechadas. Projecao divergente e
//     DEFEITO pelo `MANIFESTO.md` §4, e o autocommit deste repositorio ja absorveu mudanca
//     acidental como rotina duas vezes (`OP-113`, `OP-170`). O irmao `execucoes.js:437` ja
//     recusava a mesma combinacao e cita este defeito pelo nome; aqui ela passa a ser recusada
//     tambem.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { appendHistory, createHistory } = require("./historico");
const { dataLocal } = require("./metadata");

const LOCK_RETRIES = 50;
const LOCK_WAIT_MS = 20;
const ESTADOS = new Set(["aberta", "resolvida", "promovida"]);

function projectRoot() {
  return path.resolve(__dirname, "..", "..");
}

// F11: a raiz canonica e o destino canonico ficam nomeados porque `projetar` precisa
// RECONHECER quando a raiz que recebeu nao e esta. Sem o nome, nao havia com o que comparar.
const RAIZ_PADRAO = path.join(projectRoot(), "research", "zeladoria");
const PROJECAO = path.join(projectRoot(), "research", "projecoes", "fila-zeladoria.md");

// F1: a raiz e parametro. Sem isto, todo teste que isola o despertar com `--root` continuava
// lendo a fila viva do repositorio.
function dirs(raiz) {
  const base = raiz ? path.resolve(raiz) : path.join(projectRoot(), "research", "zeladoria");
  return { raiz: base, ledger: path.join(base, ".ledger.jsonl"), lock: path.join(base, ".lock") };
}

function stripDiacritics(text) {
  return String(text).normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function slugify(text) {
  return stripDiacritics(text).toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
}

// Mesmo idioma de `oportunidades.js`: lockfile exclusivo. Aqui ele cobre a reserva de ID **e**
// a troca de estado — a primeira versao so cobria a reserva, e a troca ficava sem guarda.
function withLock(action, raiz) {
  const { lock } = dirs(raiz);
  fs.mkdirSync(path.dirname(lock), { recursive: true });
  let handle = null;
  for (let attempt = 0; attempt < LOCK_RETRIES; attempt += 1) {
    try { handle = fs.openSync(lock, "wx"); break; } catch (error) {
      if (error.code !== "EEXIST") throw error;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, LOCK_WAIT_MS);
    }
  }
  if (handle === null) throw new Error("lock de reserva ocupado; tente novamente");
  try { fs.writeSync(handle, `${process.pid}`); return action(); }
  finally { fs.closeSync(handle); fs.rmSync(lock, { force: true }); }
}

function lerLedger(raiz) {
  const { ledger } = dirs(raiz);
  if (!fs.existsSync(ledger)) return [];
  return fs.readFileSync(ledger, "utf8").split(/\r?\n/).filter(Boolean)
    .map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
}

function anotarLedger(registro, raiz) {
  const { ledger } = dirs(raiz);
  fs.appendFileSync(ledger, `${JSON.stringify(registro)}\n`, "utf8");
}

// F9: normaliza antes de rotear. Um agente cita caminho como `./x`, `x:414`, absoluto, ou o
// diretorio — e todos esses caiam na fila errada por nao casar nenhuma regex.
function normalizarAlvo(alvo) {
  let a = String(alvo || "").replace(/\\/g, "/").trim().replace(/^`|`$/g, "");
  if (!a) return "";
  const raiz = projectRoot().replace(/\\/g, "/");
  if (a.toLowerCase().startsWith(raiz.toLowerCase())) a = a.slice(raiz.length);
  a = a.replace(/^\/+/, "").replace(/^\.\//, "");
  a = a.replace(/:\d+(?::\d+)?$/, "");   // `arquivo.js:414` — o formato que o template pede
  a = a.replace(/\/+$/, "");             // diretorio com barra final
  return a;
}

// A FILA DE OPORTUNIDADES E SO CIENCIA. Ferramenta do fluxo, norma, processo e texto sao desta
// fila. Regra do dono, 2026-08-26, e ela substitui a anterior, em que ferramenta tambem ia para
// a oportunidade.
//
// O CORTE E "DO PROPRIO FLUXO", NAO "E CODIGO". Foi a distincao que a medicao forcou. Roteando
// por extensao, 53 das 238 oportunidades abertas migravam — e a leitura mostrou que a maioria
// era ciencia com alvo `.c` ou `.py`: `OP-198` mede o teto da grade de `find_theta` na base do
// claim C-013; `OP-161` pergunta se os seis scripts de Kummer medem o que o teorema afirma.
// Esses arquivos sao INSTRUMENTO CIENTIFICO. Mandar o achado para a zeladoria tiraria ciencia
// da fila de ciencia, que e o oposto do que a regra quer.
//
// Ferramenta do fluxo e o conjunto que o fluxo usa para se operar: o que esta em
// `research/ferramentas/`, `lib/`, `test/`, `bin/`, `scripts/`, mais `brain.js` e `server.js`.
// Codigo de experimento — `m2_ec_fast.c`, `hecke_ap.js`, `kummer_row_carry.py` — nao entra.
//
// PROMOCAO E A EXCECAO, e ela e deliberada. `promover --op` continua criando oportunidade mesmo
// para item que nao e ciencia, porque a oportunidade e o instrumento de COMPRAR DECISAO de
// outro papel, e promover e exatamente isso: o zelador leu e descobriu que o item exige
// julgamento que nao e dele. Sem a excecao a segunda porta viraria parede, e a fila deixaria de
// terminar em zero — a unica propriedade que a define.

// Os 24 nomes de `research/ferramentas/` mais os dois da raiz. Listados por nome puro porque o
// corpus cita arquivo sem caminho o tempo todo — foi o defeito que mandou `despertar.js` e
// `REGISTRY.md` para a fila errada na primeira versao.
const FERRAMENTA_NOME = new Set([
  "artefatos-aposentados.js", "auditar-escala.js", "despertar.js", "evidencia.js",
  "historico.js", "labs.js", "lease.js", "metadata.js", "migrar.js", "montar-contexto.js",
  "oportunidades.js", "papeis.js", "planejar.js", "preparar-linhagem.js",
  "projetar-espinha.js", "projetar.js", "propor.js", "propriedade.js", "recertificar.js",
  "retrospectiva.js", "revisao-critica.js", "tarefas.js", "validar.js", "zeladoria.js",
  "brain.js", "server.js", "package.json", "package-lock.json", "settings.json",
]);
const FERRAMENTA_CAMINHO = new RegExp("^(research[/](ferramentas|testes)|lib|test|bin|scripts|public)([/]|$)");

// Norma, processo, texto.
const NORMA_CAMINHO = new RegExp("^(research[/](governanca|schemas|taxonomia)|docs|[.]claude)([/]|$)");
const NORMA_NOME = new Set([
  "AGENTS.md", "CLAUDE.md", "README.md", "DESPERTAR.md", "PAPEIS.md", "MANIFESTO.md",
  "estados.md", "melhoria-continua.md", "escalada-ao-dono.md", "pulso-da-pesquisa.md",
  "curador.md", "diretor.md", "planejador.md", "dono.md", "zelador.md",
  "agente-cientifico.md", "revisor-critico.md", "revisor-integrador.md",
  "montador-contexto.md", "tarefa.schema.md",
]);

// Devolve `null` quando o alvo e da zeladoria, ou o nome da fila que deveria receber.
function filaDoAlvo(alvo) {
  const a = normalizarAlvo(alvo);
  if (!a) return "SEM_ALVO";
  const nome = a.split("/").pop();

  if (FERRAMENTA_CAMINHO.test(a) || FERRAMENTA_NOME.has(nome)) return null;
  if (NORMA_CAMINHO.test(a) || NORMA_NOME.has(nome)) return null;

  // Todo o resto e ciencia: artefato de tarefa, dossie, claim, registro, fonte legada, e o
  // codigo de experimento que produz os numeros.
  return "OP-ciencia";
}

// F8: le o estado com tolerancia — corta comentario e normaliza caixa. Igualdade exata fazia o
// item sumir da fila sem passar por porta nenhuma.
function lerEstado(texto) {
  const m = texto.match(/^estado:\s*(.+)$/m);
  if (!m) return "";
  return m[1].split("#")[0].trim().toLowerCase();
}

// Z-066. O ESTADO DE UM ITEM E O LEDGER; o front matter e a projecao dele.
//
// Ate aqui `listar` lia so `estado:` do proprio `.md`, e `trocarEstado` decidia em cima disso —
// inclusive a guarda que diz, com todas as letras, *"reabrir e ato deliberado, nao efeito
// colateral de um segundo agente"*. A guarda nao tinha como cumprir a frase: ela conferia o
// campo que qualquer reescrita do arquivo apaga, e reescrever o `.md` para preencher o corpo e
// exatamente o que o proprio `criar` manda fazer ("preencha o corpo antes da triagem").
//
// MEDIDO EM MIM, e e por isso que esta rodada existe. `Z-065` foi promovida em `OP-671` as
// 00:08:47Z (`.ledger.jsonl` linha 128, ator `agente-1`), gravando `estado: promovida`,
// `ator_fechamento` e `op`. As 00:16:49Z o corpo do item foi reescrito para preencher as secoes,
// e a reescrita levou o front matter junto: `git show 0cb73739` traz `-estado: promovida` /
// `+estado: aberta` e a queda de `ator_fechamento` e de `op: OP-671`. Sem nenhum ato no ledger,
// o item voltou a ser trabalho aberto — as 00:25:01Z o despertar o serviu como a ordem desta
// rodada, e as 00:26:12Z ele recebeu um SEGUNDO evento terminal.
//
// ALCANCE, conferido as 00:40Z cruzando o ledger com os 63 itens que tem fechamento: 1 com mais
// de um fechamento (`Z-065`), 1 com `op` no ledger e ausente no arquivo (`Z-065`), e **0 com o
// estado do arquivo divergindo do ultimo evento**. Entao a reconciliacao abaixo nao muda nenhum
// item do acervo hoje: ela so fecha o caminho por onde este passou. Isso e deliberado e e a
// mesma condicao de escopo que `Z-065` impos a si mesmo — guarda que reprova acervo por
// acidente ja teve de ser refeita neste repositorio.
//
// A PRECEDENCIA NAO E GOSTO. E a mesma que `oportunidades.js` ja aplica ao ler o estado reduzido
// da cadeia de eventos em vez da projecao: *"a projecao e derivada, e conferir o par contra o
// derivado seria conferir contra a copia"*. Aqui o derivado e o front matter.
//
// O QUE ISTO NAO FAZ: nao reescreve arquivo nenhum e nao repara `Z-065`. A divergencia fica
// exposta em `divergencia` para quem projeta ou audita; consertar o documento e ato de quem o
// reescreveu, e reparar por baixo produziria de novo uma mudanca sem rastro.
function fechamentoNoLedger(id, eventos) {
  const fechados = eventos.filter((e) => e.id === id && (e.evento === "promovida" || e.evento === "resolvida"));
  return fechados.length ? fechados[fechados.length - 1] : null;
}

function listar(opcoes = {}) {
  const { raiz } = dirs(opcoes.raiz);
  if (!fs.existsSync(raiz)) return [];
  let nomes;
  try { nomes = fs.readdirSync(raiz, { withFileTypes: true }); } catch { return []; }
  // uma leitura do ledger para a fila inteira, e nao uma por item: a reconciliacao nao pode
  // custar O(itens x eventos) numa funcao que a projecao e o despertar chamam a cada rodada.
  const eventos = lerLedger(opcoes.raiz);
  const itens = [];
  for (const e of nomes) {
    if (!e.isFile()) continue;                       // F7: diretorio com nome de item
    if (!/^Z-\d+.*\.md$/.test(e.name) || e.name.endsWith(".log.md")) continue;
    let t;
    try { t = fs.readFileSync(path.join(raiz, e.name), "utf8"); } catch { continue; }
    const campo = (k) => (t.match(new RegExp(`^${k}:\\s*(.+)$`, "m")) || [, ""])[1].trim();
    // F10: `\S+` no lugar de `.+` — a versao gulosa casava o ultimo travessao da linha e
    // devolvia uma palavra por item na projecao.
    const titulo = (t.match(/^# \S+ — (.+)$/m) || t.match(/^# \S+ - (.+)$/m) || [, ""])[1].trim();
    const item = {};
    item.arquivo = path.relative(projectRoot(), path.join(raiz, e.name)).replace(/\\/g, "/");
    const idItem = campo("id");
    const noArquivo = lerEstado(t);
    const fechamento = fechamentoNoLedger(idItem, eventos);
    const divergencia = fechamento && noArquivo !== fechamento.evento
      ? { estado_no_arquivo: noArquivo, evento_no_ledger: fechamento.evento, ator: fechamento.ator || null, op: fechamento.op || null, em: fechamento.em || null }
      : null;
    item.id = idItem;
    item.estado = divergencia ? fechamento.evento : noArquivo;
    item.alvo = campo("alvo");
    item.op = campo("op") || (fechamento && fechamento.op) || "";
    item.titulo = titulo;
    item.divergencia = divergencia;
    itens.push(item);
  }
  return itens.sort((a, b) => a.id.localeCompare(b.id));
}

function criar({ titulo, alvo, origem, data, raiz, saida }) {
  if (!titulo || titulo.trim().length < 15) throw new Error("--titulo obrigatorio, minimo 15 caracteres");
  const rota = filaDoAlvo(alvo);
  if (rota === "SEM_ALVO") {
    throw new Error("--alvo obrigatorio: o caminho do arquivo que o conserto muda.\n"
      + "Sem saber qual arquivo muda, isto nao e um achado — e uma suspeita, e suspeita nao entra em fila.");
  }
  if (rota) {
    throw new Error(`alvo '${normalizarAlvo(alvo)}' pertence a fila de oportunidades (${rota}), nao a zeladoria.\n`
      + "Use: node research/ferramentas/oportunidades.js criar --tipo defeito ...");
  }
  const hoje = data || dataLocal();
  const alvoNorm = normalizarAlvo(alvo);
  const { raiz: base } = dirs(raiz);
  const registro = withLock(() => {
    fs.mkdirSync(base, { recursive: true });
    const numero = lerLedger(raiz).reduce((max, e) => Math.max(max, e.numero || 0), 0) + 1;
    const r = { numero, id: `Z-${String(numero).padStart(3, "0")}`, evento: "reserva", em: new Date().toISOString() };
    anotarLedger(r, raiz);
    return r;
  }, raiz);

  const arquivo = path.join(base, `${registro.id}-${slugify(titulo)}.md`);
  const doc = ["---", `id: ${registro.id}`, "tipo_documento: operacao.fila", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "estado: aberta", `alvo: ${alvoNorm}`,
    `origem: ${origem || "manual"}`, `criado_em: ${hoje}`, `atualizado_em: ${hoje}`, "---", "",
    `# ${registro.id} — ${titulo}`, "",
    "## O que esta errado", "", "<!-- uma frase, com arquivo e linha -->", "",
    "## O menor conserto", "", "<!-- o ato exato que resolve; se nao couber num ato, promova -->", ""].join("\n");
  fs.writeFileSync(arquivo, doc, "utf8");

  // F2: historico no MESMO ato. A primeira versao imprimia o lembrete e nao criava o log, que
  // e literalmente o defeito que `oportunidades.js:194` documenta como origem de `OP-017`.
  try {
    createHistory(arquivo, {
      motivo: `achado em ${origem || "manual"}: ${titulo}`,
      papel: "sistema", origem: origem || "manual", data: hoje, root: base === path.join(projectRoot(), "research", "zeladoria") ? undefined : path.resolve(base, "..", ".."),
    });
  } catch (error) {
    console.error(`[ZELADORIA] historico nao criado para ${registro.id}: ${error.message}`);
  }
  try { projetar({ raiz, saida }); } catch (error) {
    console.error(`[ZELADORIA] projecao nao regenerada: ${error.message}`);
  }
  return { id: registro.id, arquivo: path.relative(projectRoot(), arquivo).replace(/\\/g, "/") };
}

// F4 + F5 + F6. Sob lock, com guarda de transicao, gravando ator e motivo no documento E no
// ledger — sem isso as regras 3 e 4 do papel eram declaracao sem lastro.
function trocarEstado(id, novo, { ator, motivo, op, raiz } = {}) {
  if (!ESTADOS.has(novo) || novo === "aberta") throw new Error(`estado de destino invalido '${novo}'`);
  if (!ator || ator === "true") throw new Error("--ator obrigatorio: quem responde pelo ato");
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres");

  if (novo === "promovida") {
    if (!op || op === "true") {
      throw new Error("--op obrigatorio ao promover: o id da oportunidade que recebeu o achado.\n"
        + "Promover sem OP tira o item da fila e perde o achado — a segunda porta viraria um ralo.");
    }
    const dirOp = path.join(projectRoot(), "research", "oportunidades");
    const existe = fs.existsSync(dirOp) && fs.readdirSync(dirOp).some((f) => f.startsWith(`${op}-`) && f.endsWith(".md") && !f.endsWith(".log.md"));
    if (!existe) throw new Error(`oportunidade '${op}' nao encontrada em research/oportunidades/. Crie-a antes de promover.`);
  }

  return withLock(() => {
    const alvo = listar({ raiz }).find((z) => z.id === id);
    if (!alvo) throw new Error(`item nao encontrado: ${id}`);
    if (alvo.estado !== "aberta") {
      // Z-066: quando o estado vem do ledger e o arquivo discorda, a mensagem NOMEIA a
      // divergencia. Dizer so "ja esta 'promovida'" a quem abriu o `.md` e leu `aberta` manda
      // procurar o defeito no lugar errado — ele esta no documento, nao no ato.
      const d = alvo.divergencia;
      throw new Error(`${id} ja esta '${alvo.estado}'; so item 'aberta' pode ser fechado. `
        + "Reabrir e ato deliberado, nao efeito colateral de um segundo agente."
        + (d ? ` O front matter diz 'estado: ${d.estado_no_arquivo}', mas o ledger registra `
            + `'${d.evento_no_ledger}' por ${d.ator || "?"}${d.op ? ` em ${d.op}` : ""} em ${d.em}, `
            + "e o ledger e o ato: o documento foi reescrito sem passar por porta nenhuma. "
            + "Conserte o front matter do item para casar com o ledger." : ""));
    }
    const abs = path.join(projectRoot(), alvo.arquivo);
    let t = fs.readFileSync(abs, "utf8");
    t = t.replace(/^estado:\s*.+$/m, `estado: ${novo}`)
         .replace(/^atualizado_em:\s*.+$/m, `atualizado_em: ${dataLocal()}`)
         .replace(/^origem:\s*(.+)$/m, (linha, valor) => `origem: ${valor}\nator_fechamento: ${ator}${op ? `\nop: ${op}` : ""}`);
    fs.writeFileSync(abs, t, "utf8");
    // O documento mudou, entao o historico companheiro tem de mudar junto: sem isto o
    // preflight acusa "mudou fora do protocolo" em TODO item fechado, para sempre. Foi o que
    // aconteceu com os quatro primeiros — o ledger recebia o ato e o .log.md nao.
    try {
      appendHistory(abs, {
        motivo: `${novo === "promovida" ? "promovido" : "resolvido"} por ${ator}: ${String(motivo).trim()}`,
        papel: "zelador", origem: `zeladoria.js ${novo === "promovida" ? "promover" : "resolver"}`,
        tipo: "reclassificacao",
      });
    } catch (error) {
      console.error(`[ZELADORIA] historico nao registrado para ${id}: ${error.message}`);
    }
    anotarLedger({ numero: null, id, evento: novo, de: "aberta", ator, motivo: String(motivo).trim(), op: op || null, em: new Date().toISOString() }, raiz);
    return { id, estado: novo, arquivo: alvo.arquivo, ator, op: op || null };
  }, raiz);
}

// F11. A projecao e projecao da superficie CANONICA, e por isso raiz de teste exige `--saida`.
//
// Recusar e deliberado, e a alternativa foi considerada e descartada: derivar a raiz do projeto
// a partir da raiz da fila (`raiz/../..`, como `criar` ja faz para o historico) escreveria em
// `C:/research/projecoes/` para um `mkdtemp` de dois niveis — trocaria uma escrita errada por
// outra, mais longe e mais dificil de notar. Quem quer a projecao de uma fila isolada sabe onde
// a quer, e diz.
function projetar(opcoes = {}) {
  const { raiz } = dirs(opcoes.raiz);
  const pedido = opcoes.saida && opcoes.saida !== "true" ? String(opcoes.saida) : null;
  if (raiz !== RAIZ_PADRAO && !pedido) {
    throw new Error(`raiz '${raiz}' nao e a fila canonica: projetar sem --saida gravaria fila de teste em research/projecoes/fila-zeladoria.md.\n`
      + "Passe --saida com o destino, ou omita --raiz para projetar a fila real.");
  }
  const saida = pedido ? path.resolve(pedido) : PROJECAO;
  const itens = listar(opcoes);
  const abertas = itens.filter((z) => z.estado === "aberta");
  fs.mkdirSync(path.dirname(saida), { recursive: true });
  const fechadas = itens.filter((z) => z.estado !== "aberta");
  const linhas = ["---", "id: research.projecao.fila-zeladoria", "tipo_documento: operacao.fila",
    "estado_documental: ativo", "autoria: Guilherme Farias Lima",
    `criado_em: ${dataLocal()}`, `atualizado_em: ${dataLocal()}`, "---", "",
    "# Fila de zeladoria", "",
    "> Projecao regeneravel por `node research/ferramentas/zeladoria.js fila`. Nao edite.", "",
    `**Abertas: ${abertas.length}.** Esta fila termina toda rodada em zero — ver`,
    "[[research/governanca/papeis/zelador.md]].", "",
    "| item | alvo do conserto | titulo |", "|---|---|---|"];
  for (const z of abertas) linhas.push(`| ${z.id} | \`${z.alvo}\` | ${z.titulo} |`);
  if (!abertas.length) linhas.push("| — | — | *fila zerada* |");
  linhas.push("", `## Fechadas: ${fechadas.length}`, "",
    "Ficam listadas para que `promovida` sem oportunidade seja visivel — ver `F6`.", "",
    "| item | estado | oportunidade |", "|---|---|---|");
  for (const z of fechadas) linhas.push(`| ${z.id} | ${z.estado} | ${z.op ? `\`${z.op}\`` : (z.estado === "promovida" ? "**AUSENTE**" : "—")} |`);
  if (!fechadas.length) linhas.push("| — | — | — |");
  fs.writeFileSync(saida, `${linhas.join("\n")}\n`, "utf8");
  return {
    abertas: abertas.length,
    fechadas: fechadas.length,
    // O destino REAL, e nao a constante que a versao anterior devolvia mesmo tendo escrito
    // noutro lugar — um relatorio que confirmava a suposicao em vez de medir o ato.
    saida: path.relative(projectRoot(), saida).replace(/\\/g, "/"),
  };
}

function parseArgs(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    const k = argv[i].slice(2);
    o[k] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  return o;
}

function main(argv) {
  const [cmd, ...rest] = argv;
  const o = parseArgs(rest);
  const val = (k) => (o[k] !== "true" ? o[k] : null);
  if (cmd === "criar") {
    const r = criar({ titulo: val("titulo"), alvo: val("alvo"), origem: val("origem") });
    console.log(`${r.id} -> ${r.arquivo}`);
    console.log("historico e projecao criados no mesmo ato; preencha o corpo antes da triagem");
    return 0;
  }
  if (cmd === "fila") {
    const r = projetar({ raiz: val("raiz"), saida: val("saida") });
    console.log(`${r.abertas} aberta(s), ${r.fechadas} fechada(s) | ${r.saida}`);
    return 0;
  }
  if (cmd === "listar") { for (const z of listar({ raiz: val("raiz") })) console.log(`${z.id} [${z.estado}] ${z.alvo} — ${z.titulo}`); return 0; }
  if (cmd === "resolver" || cmd === "promover") {
    const r = trocarEstado(val("id"), cmd === "resolver" ? "resolvida" : "promovida",
      { ator: val("ator"), motivo: val("motivo"), op: val("op") });
    console.log(`${r.id} -> ${r.estado} (${r.ator})${r.op ? ` [${r.op}]` : ""}`);
    projetar();
    return 0;
  }
  console.log("uso: zeladoria.js <criar|fila|listar|resolver|promover> [--titulo T] [--alvo caminho] [--id Z-NNN] [--ator A] [--motivo M] [--op OP-NNN] [--raiz dir] [--saida arquivo]");
  console.log("  --raiz isola a fila; com ela, `fila` EXIGE --saida — projetar raiz de teste no caminho canonico e o defeito F11.");
  return 1;
}

if (require.main === module) {
  try { process.exit(main(process.argv.slice(2))); }
  catch (error) { console.error(String(error.message)); process.exit(1); }
}

module.exports = { criar, filaDoAlvo, listar, normalizarAlvo, projetar, trocarEstado };
