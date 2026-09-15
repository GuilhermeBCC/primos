// T-158 — implementa o portao desenhado pela "Decisao de sandbox" de OP-577 (secao homonima
// no fim de research/oportunidades/OP-577-...md): executa o codigo que outbox/codigo/* declara
// como regeneravel, dentro de uma copia temporaria fora da arvore git, com o modelo de
// permissao do proprio Node (--permission), e confere que os artefatos publicados em
// outbox/tabelas/* batem byte a byte com o que a reexecucao produz.
//
// Nao esta ligado a tarefas.js: e proposta de integracao (RC-T-158 / revisor-integrador decide
// quando e como plugar dentro de validateDeliveryReady). Ver resultado.md secao 5 para o ponto
// exato de chamada e o diff sugerido.
"use strict";

const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");
const { spawnSync } = require("child_process");

const TETO_PADRAO_S = 120;
const TETO_MAXIMO_S = 600;
const TETO_ENTREGA_S = 15 * 60;

function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

// Compara em bytes normalizados para LF (OP-437): o publicado em outbox/tabelas/*.txt|csv|tsv|json
// ja e congelado assim pelo bundle; a saida regenerada agora tambem precisa ser normalizada do
// mesmo jeito antes da comparacao, senao um CRLF de execucao no Windows nunca bateria com um
// pino gravado em checkout LF.
function normalizarSeTextual(nomeArquivo, buffer) {
  if (!/\.(txt|csv|tsv|json)$/i.test(nomeArquivo)) return buffer;
  const texto = buffer.toString("utf8").replace(/\r\n/g, "\n");
  return Buffer.from(texto, "utf8");
}

function copiarRecursivo(origem, destino) {
  const st = fs.statSync(origem);
  if (st.isSymbolicLink()) return;
  if (st.isDirectory()) {
    fs.mkdirSync(destino, { recursive: true });
    for (const nome of fs.readdirSync(origem)) copiarRecursivo(path.join(origem, nome), path.join(destino, nome));
  } else if (st.isFile()) {
    fs.copyFileSync(origem, destino);
  }
}

// Le outbox/regenerar.json quando presente. Ausencia e um estado valido: THROW so quando havia
// codigo ou tabela e regenerar.json nao existe (REGENERACAO_NAO_DECLARADA), decisao 1.
function lerRegenerarJson(directory) {
  const arquivo = path.join(directory, "outbox", "regenerar.json");
  const codigoDir = path.join(directory, "outbox", "codigo");
  const tabelasDir = path.join(directory, "outbox", "tabelas");
  const temCodigoOuTabela = (fs.existsSync(codigoDir) && fs.readdirSync(codigoDir).length > 0)
    || (fs.existsSync(tabelasDir) && fs.readdirSync(tabelasDir).length > 0);
  if (!fs.existsSync(arquivo)) {
    if (temCodigoOuTabela) {
      const erro = new Error("outbox/regenerar.json ausente com outbox/codigo ou outbox/tabelas presente.");
      erro.code = "REGENERACAO_NAO_DECLARADA";
      throw erro;
    }
    return { itens: [] };
  }
  const bruto = JSON.parse(fs.readFileSync(arquivo, "utf8"));
  const itens = Array.isArray(bruto) ? bruto : bruto.itens;
  if (!Array.isArray(itens)) {
    const erro = new Error("outbox/regenerar.json malformado: esperava lista de itens.");
    erro.code = "REGENERACAO_NAO_DECLARADA";
    throw erro;
  }
  return { itens };
}

// Executa UM item declarado em regenerar.json. `directory` e a pasta REAL da tarefa
// (research/tarefas/T-NNN); a execucao roda numa copia temporaria, nunca na arvore real —
// decisao 2 e 8 (nenhuma escrita na arvore git, cwd e a unica area de escrita).
function executarItem(directory, item, opcoes = {}) {
  const projectRoot = opcoes.projectRoot || path.resolve(directory, "..", "..", "..");
  const relTaskDir = path.relative(projectRoot, directory).split(path.sep).join("/");

  if (!Array.isArray(item.comando) || item.comando.length === 0 || item.comando[0] !== "node") {
    // decisao 3: escopo v1 so cobre `comando[0] === "node"`. Item fora do escopo nao e
    // executado; cada arquivo que ele declara em `produz` fica `nao_conferida`, nao aprovado.
    return {
      item, executado: false, motivo: item.fora_do_sandbox || "comando[0] != 'node' (fora do escopo v1)",
      artefatos: (item.produz || []).map((p) => ({ caminho: p, estado: "nao_conferida" })),
    };
  }

  const tetoS = Math.min(Number(item.teto_s) || TETO_PADRAO_S, TETO_MAXIMO_S);
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "portao-regeneracao-"));
  const copiaTaskDir = path.join(tmpRoot, relTaskDir);

  try {
    copiarRecursivo(directory, copiaTaskDir);

    const args = [
      "--permission",
      `--allow-fs-read=${projectRoot}`,
      `--allow-fs-read=${tmpRoot}`,
      `--allow-fs-write=${tmpRoot}`,
      ...item.comando.slice(1),
    ];
    const started = Date.now();
    const resultado = spawnSync(process.execPath, args, {
      cwd: tmpRoot,
      timeout: tetoS * 1000,
      encoding: "buffer",
      env: { ...process.env, PRIMOS_RAIZ: projectRoot },
      windowsHide: true,
    });
    const elapsedMs = Date.now() - started;

    if (resultado.error && resultado.error.code === "ETIMEDOUT") {
      return { item, executado: true, estourou: true, elapsedMs, tetoS, exit: null };
    }
    const exit = resultado.status;
    if (item.stdout) {
      fs.mkdirSync(path.dirname(path.join(copiaTaskDir, item.stdout)), { recursive: true });
      fs.writeFileSync(path.join(copiaTaskDir, item.stdout), resultado.stdout || Buffer.alloc(0));
    }
    if (exit !== 0) {
      return {
        item, executado: true, estourou: false, elapsedMs, tetoS, exit,
        stderrTrecho: (resultado.stderr || Buffer.alloc(0)).toString("utf8").slice(0, 2000),
        artefatos: [],
      };
    }

    const deterministico = item.deterministico !== false;
    const artefatos = (item.produz || []).map((relArtefato) => {
      const regenerado = path.join(copiaTaskDir, relArtefato);
      const publicado = path.join(directory, relArtefato);
      if (!fs.existsSync(regenerado)) return { caminho: relArtefato, estado: "nao_gerado_pela_execucao" };
      if (!fs.existsSync(publicado)) return { caminho: relArtefato, estado: "publicado_ausente" };
      const shaRegen = sha256(normalizarSeTextual(relArtefato, fs.readFileSync(regenerado)));
      const shaPub = sha256(normalizarSeTextual(relArtefato, fs.readFileSync(publicado)));
      if (shaRegen === shaPub) return { caminho: relArtefato, estado: "regenera", sha256: shaPub };
      if (!deterministico) return { caminho: relArtefato, estado: "diverge_mas_declarado_nao_deterministico", shaRegenerado: shaRegen, shaPublicado: shaPub };
      return { caminho: relArtefato, estado: "ARTEFATO_NAO_REGENERA", shaRegenerado: shaRegen, shaPublicado: shaPub };
    });

    return { item, executado: true, estourou: false, elapsedMs, tetoS, exit, artefatos };
  } finally {
    try { fs.rmSync(tmpRoot, { recursive: true, force: true }); } catch { /* melhor esforco: nunca deixa a copia bloquear a transicao */ }
  }
}

// Ponto de entrada do portao. `directory` = pasta da tarefa (research/tarefas/T-NNN).
// Lanca erro com `.code` igual ao nome do portao que dispara, do mesmo jeito que os portoes
// vizinhos em tarefas.js (taskError). Quem integrar chama isto de dentro de
// validateDeliveryReady, DEPOIS da checagem de forma (CODIGO_SEM_INTERFACE) e ANTES de aceitar
// a transicao — ver resultado.md secao 5.
function validarRegeneracao(directory, opcoes = {}) {
  const { itens } = lerRegenerarJson(directory);
  const tabelasDir = path.join(directory, "outbox", "tabelas");
  const declaradosPorArquivo = new Set(itens.flatMap((i) => i.produz || []));
  let tempoTotalMs = 0;
  const relatorio = [];

  for (const item of itens) {
    const execucao = executarItem(directory, item, opcoes);
    relatorio.push(execucao);
    tempoTotalMs += execucao.elapsedMs || 0;
    if (tempoTotalMs > TETO_ENTREGA_S * 1000) {
      const erro = new Error(`Teto de entrega (${TETO_ENTREGA_S}s) excedido pela soma dos itens de regenerar.json.`);
      erro.code = "REGENERACAO_ESTOUROU";
      erro.relatorio = relatorio;
      throw erro;
    }
    if (execucao.estourou) {
      const erro = new Error(`${(execucao.item.comando || []).join(" ")}: excedeu o teto de ${execucao.tetoS}s.`);
      erro.code = "REGENERACAO_ESTOUROU";
      erro.relatorio = relatorio;
      throw erro;
    }
    if (execucao.executado && execucao.exit !== 0) {
      const erro = new Error(`${(execucao.item.comando || []).join(" ")}: saiu com exit=${execucao.exit}.`);
      erro.code = "REGENERACAO_FALHOU";
      erro.relatorio = relatorio;
      throw erro;
    }
    for (const artefato of execucao.artefatos || []) {
      if (artefato.estado === "ARTEFATO_NAO_REGENERA") {
        const erro = new Error(`${artefato.caminho}: sha256 regenerado (${artefato.shaRegenerado}) diverge do publicado (${artefato.shaPublicado}).`);
        erro.code = "ARTEFATO_NAO_REGENERA";
        erro.relatorio = relatorio;
        throw erro;
      }
    }
  }

  // decisao 7, segunda familia: arquivo em outbox/tabelas/* que NENHUM item de regenerar.json
  // declara em `produz`. Item nao executado (fora do escopo v1) NAO conta como gerador: o
  // arquivo fica `nao_conferida`, nunca aprovado por presenca.
  const semGerador = [];
  if (fs.existsSync(tabelasDir)) {
    for (const nome of fs.readdirSync(tabelasDir)) {
      const relArtefato = `outbox/tabelas/${nome}`;
      if (!declaradosPorArquivo.has(relArtefato)) semGerador.push(relArtefato);
    }
  }
  if (semGerador.length) {
    const erro = new Error(`Artefato(s) em outbox/tabelas/ sem gerador declarado em regenerar.json: ${semGerador.join(", ")}.`);
    erro.code = "ARTEFATO_SEM_GERADOR";
    erro.relatorio = relatorio;
    erro.semGerador = semGerador;
    throw erro;
  }

  return { relatorio, tempoTotalMs };
}

module.exports = { validarRegeneracao, executarItem, lerRegenerarJson, normalizarSeTextual, TETO_PADRAO_S, TETO_MAXIMO_S, TETO_ENTREGA_S };

if (require.main === module) {
  const directory = process.argv[2];
  if (!directory) {
    console.error("Uso: node portao-regeneracao.js <pasta-da-tarefa> [--json]");
    process.exitCode = 1;
  } else {
    try {
      const saida = validarRegeneracao(path.resolve(directory));
      if (process.argv.includes("--json")) console.log(JSON.stringify(saida, null, 2));
      else console.log(`OK: ${saida.relatorio.length} item(ns) regeneraram em ${saida.tempoTotalMs}ms.`);
    } catch (erro) {
      console.error(`${erro.code || "ERRO"}: ${erro.message}`);
      if (process.argv.includes("--json") && erro.relatorio) console.log(JSON.stringify({ erro: erro.code, mensagem: erro.message, relatorio: erro.relatorio }, null, 2));
      process.exitCode = 1;
    }
  }
}
