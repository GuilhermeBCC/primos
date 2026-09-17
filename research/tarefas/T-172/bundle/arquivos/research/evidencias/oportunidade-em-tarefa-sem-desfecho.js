#!/usr/bin/env node
// research-meta
// id: research.evidencias.oportunidade-em-tarefa-sem-desfecho
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// Mede quantas oportunidades ficaram em `em_tarefa` depois de a tarefa delas terminar.
//
// A maquina de estados da OPORTUNIDADE (`research/governanca/protocolos/oportunidades.md`
// secao 5) tem `aberta -> aceita -> em_tarefa -> encerrada`. `planejar.js` escreve a entrada
// em `em_tarefa`; nenhuma ferramenta deste repositorio escreve a saida quando a tarefa
// derivada atinge um estado TERMINAL de `tarefas.js` (`concluida`, `falhou`, `cancelada`).
// Este script conta o residuo que sobra disso, por DOIS caminhos de vinculo independentes,
// e declara quantas OPs nenhum dos dois alcanca.
//
// Rodar: `node research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`
// Saida: JSON no stdout. `--verboso` acrescenta a lista item a item.
//
// Somente-leitura: nao escreve arquivo nenhum, nao transiciona nada.

const fs = require("node:fs");
const path = require("node:path");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const DIR_OPS = path.join(PROJECT_ROOT, "research", "oportunidades");
const DIR_TAREFAS = path.join(PROJECT_ROOT, "research", "tarefas");

// Copiado de `research/ferramentas/tarefas.js` de proposito, e a copia e declarada: este
// script e evidencia e tem de continuar rodando igual mesmo que a ferramenta mude depois.
// Se divergir, o numero publicado envelheceu e quem reler tem de reconferir a lista.
const TERMINAL_TAREFA = new Set(["concluida", "falhou", "cancelada"]);

function campo(texto, chave) {
  const m = texto.match(new RegExp(`^${chave}:[ \\t]*(.*)$`, "m"));
  return m ? m[1].trim() : null;
}

function lerOportunidades() {
  const ops = [];
  for (const nome of fs.readdirSync(DIR_OPS)) {
    if (!/^OP-\d+-.*\.md$/.test(nome) || nome.endsWith(".log.md")) continue;
    const arquivo = path.join(DIR_OPS, nome);
    const texto = fs.readFileSync(arquivo, "utf8");
    const logArquivo = arquivo.replace(/\.md$/, ".log.md");
    ops.push({
      id: campo(texto, "id"),
      arquivo: path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/"),
      estado: campo(texto, "estado"),
      tipo: campo(texto, "tipo"),
      origem: campo(texto, "origem"),
      texto,
      log: fs.existsSync(logArquivo) ? fs.readFileSync(logArquivo, "utf8") : "",
    });
  }
  return ops.sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function lerTarefas() {
  const tarefas = new Map();
  if (!fs.existsSync(DIR_TAREFAS)) return tarefas;
  for (const nome of fs.readdirSync(DIR_TAREFAS)) {
    if (!/^T-\d{3,}$/.test(nome)) continue;
    const arquivo = path.join(DIR_TAREFAS, nome, "tarefa.md");
    if (!fs.existsSync(arquivo)) continue;
    const texto = fs.readFileSync(arquivo, "utf8");
    tarefas.set(nome, {
      id: nome,
      estado: campo(texto, "estado_operacional"),
      // Caminho A: a linha que `planejar.js` cunha no corpo `## Instrucoes` da tarefa.
      origens: [...texto.matchAll(/Oportunidade de origem:[^\r\n]*?\((OP-\d+)\)/g)].map((m) => m[1]),
    });
  }
  return tarefas;
}

// Caminho A: da TAREFA para a OP, pela linha `Oportunidade de origem: ... (OP-NNN)`.
function vinculosPorTarefa(tarefas) {
  const mapa = new Map();
  for (const t of tarefas.values()) {
    for (const op of t.origens) {
      if (!mapa.has(op)) mapa.set(op, new Set());
      mapa.get(op).add(t.id);
    }
  }
  return mapa;
}

// Caminho B: da OP para a TAREFA, pelo carimbo que `planejar.js` grava na secao `## Decisao`
// do documento da oportunidade e no `.log.md` companheiro ("encaminhada para T-NNN").
// Independente do A: le outro arquivo, escrito por outra linha do mesmo ato.
function vinculosPorCarimbo(op) {
  const alvos = new Set();
  for (const m of op.texto.matchAll(/[Ee]ncaminhada para\s*`?(T-\d{3,})`?/g)) alvos.add(m[1]);
  for (const m of op.log.matchAll(/encaminhada para\s*`?(T-\d{3,})`?/g)) alvos.add(m[1]);
  return alvos;
}

function main(argv) {
  const verboso = argv.includes("--verboso");
  const ops = lerOportunidades();
  const tarefas = lerTarefas();
  const porTarefa = vinculosPorTarefa(tarefas);

  const porEstado = {};
  for (const op of ops) porEstado[op.estado] = (porEstado[op.estado] || 0) + 1;

  const emTarefa = ops.filter((op) => op.estado === "em_tarefa");
  const orfas = [], vivas = [], semVinculo = [], vinculoQuebrado = [];

  for (const op of emTarefa) {
    const a = porTarefa.get(op.id) || new Set();
    const b = vinculosPorCarimbo(op);
    const uniao = new Set([...a, ...b]);
    const conhecidas = [...uniao].filter((t) => tarefas.has(t)).sort();
    const desconhecidas = [...uniao].filter((t) => !tarefas.has(t)).sort();
    const registro = {
      id: op.id,
      origem: op.origem,
      por_tarefa: [...a].sort(),
      por_carimbo: [...b].sort(),
      so_por_carimbo: [...b].filter((t) => !a.has(t)).sort(),
      tarefas: conhecidas.map((t) => ({ id: t, estado: tarefas.get(t).estado })),
      tarefas_inexistentes: desconhecidas,
      arquivo: op.arquivo,
    };
    if (!uniao.size) { semVinculo.push(registro); continue; }
    if (!conhecidas.length) { vinculoQuebrado.push(registro); continue; }
    const todasTerminais = registro.tarefas.every((t) => TERMINAL_TAREFA.has(t.estado));
    (todasTerminais ? orfas : vivas).push(registro);
  }

  const tarefasComLinha = [...tarefas.values()].filter((t) => t.origens.length).length;
  // Alcance do UNICO medidor que ja existe para este sintoma: `retrospectiva.js`
  // (`medirNaoAplicado`, linhas 969-1009) so olha oportunidade cuja `origem` comeca por
  // `retrospectiva:` — limite que o proprio arquivo declara nas linhas 868-870 — e o que ela
  // produz e PROSA num relatorio, nao transicao de estado.
  const MARCA_RETROSPECTIVA = "retrospectiva:";
  const marcadas = ops.filter((op) => String(op.origem || "").startsWith(MARCA_RETROSPECTIVA));
  const orfasMarcadas = orfas.filter((r) => {
    const op = ops.find((o) => o.id === r.id);
    return op && String(op.origem || "").startsWith(MARCA_RETROSPECTIVA);
  });
  const saida = {
    medido_em: new Date().toISOString(),
    total_oportunidades: ops.length,
    por_estado: porEstado,
    em_tarefa: emTarefa.length,
    cobertura_do_metodo: {
      tarefas_lidas: tarefas.size,
      tarefas_com_linha_oportunidade_de_origem: tarefasComLinha,
      ops_em_tarefa_alcancadas_por_algum_caminho: emTarefa.length - semVinculo.length,
      ops_em_tarefa_que_so_o_carimbo_alcanca: emTarefa.filter((op) => {
        const a = porTarefa.get(op.id) || new Set();
        return !a.size && vinculosPorCarimbo(op).size > 0;
      }).length,
    },
    alcance_do_medidor_existente: {
      medidor: "research/ferramentas/retrospectiva.js medirNaoAplicado",
      filtro: `origem comeca por '${MARCA_RETROSPECTIVA}'`,
      ops_marcadas_no_acervo: marcadas.length,
      orfas_que_o_medidor_alcanca: orfasMarcadas.length,
      orfas_fora_do_alcance: orfas.length - orfasMarcadas.length,
      o_que_ele_faz: "escreve prosa no relatorio de pulso; nao transiciona estado nem falha portao",
    },
    contagem: {
      orfas: orfas.length,
      vivas: vivas.length,
      vinculo_quebrado: vinculoQuebrado.length,
      sem_vinculo: semVinculo.length,
    },
    orfas: orfas.map((r) => `${r.id} -> ${r.tarefas.map((t) => `${t.id}:${t.estado}`).join(",")}`),
    vivas: vivas.map((r) => `${r.id} -> ${r.tarefas.map((t) => `${t.id}:${t.estado}`).join(",")}`),
    vinculo_quebrado: vinculoQuebrado.map((r) => `${r.id} -> ${r.tarefas_inexistentes.join(",")}`),
    sem_vinculo: semVinculo.map((r) => r.id),
    limite_declarado: [
      "Sem vinculo NAO e sinonimo de orfa: sao OPs que nenhum dos dois caminhos alcanca,",
      "e a maioria e anterior a convencao da linha 'Oportunidade de origem:'. Ficam SEM",
      "CLASSIFICAR.",
      "O estado da tarefa e lido da projecao `tarefa.md`, nao reduzido dos eventos.",
    ].join(" "),
  };
  if (verboso) saida.detalhe = { orfas, vivas, vinculo_quebrado: vinculoQuebrado, sem_vinculo: semVinculo };
  console.log(JSON.stringify(saida, null, 2));
  return 0;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));

module.exports = { main, lerOportunidades, lerTarefas, TERMINAL_TAREFA };
