#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-167.medir-orfas
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// T-167, medidor INDEPENDENTE do gerador de OP-651
// (`research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`). Escrito do zero por
// agente-2 na etapa 1, DEPOIS do pre-registro congelado em outbox/resultado.md secao 0.
//
// Em que ele e independente, e por que isso importa:
//
// 1. O ESTADO DA TAREFA sai da REDUCAO DOS EVENTOS (`readEvents` + `reduceEvents` de
//    `research/ferramentas/tarefas.js`), NAO da projecao `tarefa.md`. O gerador de OP-651 le a
//    projecao e declara isso como limite. Aqui a projecao entra so como o OUTRO lado da
//    comparacao: o portao `PROJECTION_MISMATCH` (`tarefas.js:966`) e rodado de verdade, por
//    `readTask`, sobre cada tarefa, e a divergencia — se houver — e reportada por tarefa.
// 2. O FRONT MATTER sai de `parseMarkdownFile` (o parser canonico do projeto), nao de uma
//    regex `^chave:` linha a linha. Front matter mal formado aparece como campo ausente aqui e
//    como `null` la; a diferenca fica visivel na contagem por estado.
// 3. Ha um TERCEIRO caminho de vinculo (caminho C), que o gerador nao tem.
//
// Rodar: `node research/tarefas/T-167/outbox/codigo/medir-orfas.js [--verboso]`
// Saida: JSON no stdout. Somente-leitura: nao escreve arquivo nenhum, nao transiciona nada.

const fs = require("node:fs");
const path = require("node:path");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const DIR_OPS = path.join(PROJECT_ROOT, "research", "oportunidades");
const RAIZ_TAREFAS = path.join(PROJECT_ROOT, "research", "tarefas");
const { parseMarkdownFile } = require(path.join(PROJECT_ROOT, "research", "ferramentas", "metadata.js"));
const tarefasJs = require(path.join(PROJECT_ROOT, "research", "ferramentas", "tarefas.js"));
const { TERMINAL, ESTADOS_VIVOS, readEvents, reduceEvents, readTask } = tarefasJs;

// NAO copiado: importado da propria ferramenta. Se `tarefas.js` mudar a lista, este medidor
// muda junto — o oposto da escolha do gerador de OP-651, que congelou a copia de proposito.
// As duas escolhas sao defensaveis; o que nao pode e a divergencia ficar invisivel, entao o
// conteudo de TERMINAL vai publicado na saida.
const TERMINAIS = [...TERMINAL].sort();

function lerOportunidades() {
  const saida = [];
  for (const nome of fs.readdirSync(DIR_OPS)) {
    if (!nome.endsWith(".md") || nome.endsWith(".log.md") || !/^OP-\d+-/.test(nome)) continue;
    const arquivo = path.join(DIR_OPS, nome);
    let parsed;
    try { parsed = parseMarkdownFile(arquivo); } catch (erro) { saida.push({ id: nome, erro: String(erro.message) }); continue; }
    const meta = parsed.metadata || {};
    const logArquivo = arquivo.replace(/\.md$/, ".log.md");
    saida.push({
      id: String(meta.id || nome),
      tipo_documento: meta.tipo_documento ? String(meta.tipo_documento) : null,
      estado: meta.estado ? String(meta.estado) : null,
      tipo: meta.tipo ? String(meta.tipo) : null,
      origem: meta.origem ? String(meta.origem) : null,
      criado_em: meta.criado_em ? String(meta.criado_em) : null,
      arquivo: `research/oportunidades/${nome}`,
      corpo: parsed.body || "",
      log: fs.existsSync(logArquivo) ? fs.readFileSync(logArquivo, "utf8") : "",
    });
  }
  return saida.sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

// Estado de tarefa por REDUCAO DOS EVENTOS, mais o veredito do portao PROJECTION_MISMATCH.
function lerTarefas() {
  const mapa = new Map();
  const mismatches = [];
  const semEvento = [];
  for (const nome of fs.readdirSync(RAIZ_TAREFAS)) {
    if (!/^T-\d{3,}$/.test(nome)) continue;
    const dir = path.join(RAIZ_TAREFAS, nome);
    const arquivoTarefa = path.join(dir, "tarefa.md");
    if (!fs.existsSync(arquivoTarefa)) continue;

    let reduzido = null, erroEventos = null;
    try { reduzido = reduceEvents(readEvents(dir), nome); }
    catch (erro) { erroEventos = `${erro.code || "ERRO"}: ${erro.message}`; }

    const parsed = parseMarkdownFile(arquivoTarefa);
    const estadoProjecao = parsed.metadata?.estado_operacional ? String(parsed.metadata.estado_operacional) : null;

    // O PORTAO DE VERDADE, e nao uma reimplementacao dele: `readTask` e a funcao que contem a
    // linha 966. Se ela lancar PROJECTION_MISMATCH, a projecao daquela tarefa diverge da cadeia.
    let portao = "ok", portaoMensagem = "";
    try { readTask(RAIZ_TAREFAS, nome); }
    catch (erro) { portao = String(erro.code || "ERRO"); portaoMensagem = String(erro.message || ""); }
    if (portao !== "ok") mismatches.push({ tarefa: nome, codigo: portao, mensagem: portaoMensagem, estado_projecao: estadoProjecao, estado_reduzido: reduzido ? reduzido.status : null });
    if (erroEventos) semEvento.push({ tarefa: nome, erro: erroEventos });

    const corpo = parsed.body || "";
    const eventosTexto = (() => {
      const dirEventos = path.join(dir, "eventos");
      if (!fs.existsSync(dirEventos)) return "";
      return fs.readdirSync(dirEventos).map((f) => fs.readFileSync(path.join(dirEventos, f), "utf8")).join("\n");
    })();

    mapa.set(nome, {
      id: nome,
      estado_reduzido: reduzido ? reduzido.status : null,
      estado_projecao: estadoProjecao,
      portao,
      // Caminho A, igual em INTENCAO ao do gerador, mas lido do corpo devolvido por
      // parseMarkdownFile e nao do arquivo cru.
      origens_linha: [...corpo.matchAll(/Oportunidade de origem:[^\r\n]*?\((OP-\d+)\)/g)].map((m) => m[1]),
      titulo: (corpo.match(/^#\s+\S+\s+—\s+(.+)$/m) || [])[1] || "",
      corpo,
      // Caminho C, material bruto: TUDO que a pasta da tarefa diz, sem o campo `oportunidade:`
      // dos eventos, que registra causa de BLOQUEIO e nao origem (descartado por OP-651).
      eventos_texto: eventosTexto.replace(/^oportunidade:.*$/gm, ""),
    });
  }
  return { mapa, mismatches, semEvento };
}

// Caminho A: da tarefa para a OP, pela linha cunhada por `planejar.js:342`.
function caminhoA(tarefas) {
  const mapa = new Map();
  for (const t of tarefas.values()) {
    for (const op of t.origens_linha) {
      if (!mapa.has(op)) mapa.set(op, new Set());
      mapa.get(op).add(t.id);
    }
  }
  return mapa;
}

// Caminho B: da OP para a tarefa, pelo carimbo de `planejar.js:379`/`:395`.
function caminhoB(op) {
  const alvos = new Set();
  for (const m of op.corpo.matchAll(/[Ee]ncaminhada para\s*`?(T-\d{3,})`?/g)) alvos.add(m[1]);
  for (const m of op.log.matchAll(/[Ee]ncaminhada para\s*`?(T-\d{3,})`?/g)) alvos.add(m[1]);
  return alvos;
}

// Caminho C, NOVO: mencao do id da OP em qualquer lugar da pasta da tarefa (corpo de
// `tarefa.md` OU texto dos eventos), com o campo `oportunidade:` dos eventos removido antes
// da busca. E deliberadamente amplo: produz CANDIDATOS, nao vinculos. Toda linha que so o C
// alcanca sai marcada `so_por_C` para leitura humana, porque mencao nao e origem.
function caminhoC(opId, tarefas) {
  const alvos = new Set();
  const re = new RegExp(`\\b${opId}\\b`);
  for (const t of tarefas.values()) {
    if (re.test(t.corpo) || re.test(t.eventos_texto)) alvos.add(t.id);
  }
  return alvos;
}

function classificar(uniao, tarefas) {
  const conhecidas = [...uniao].filter((t) => tarefas.has(t)).sort();
  const inexistentes = [...uniao].filter((t) => !tarefas.has(t)).sort();
  return { conhecidas, inexistentes };
}

function main(argv) {
  const t0 = Date.now();
  const verboso = argv.includes("--verboso");
  const ops = lerOportunidades();
  const { mapa: tarefas, mismatches, semEvento } = lerTarefas();
  const A = caminhoA(tarefas);

  const porEstado = {};
  for (const op of ops) porEstado[op.estado || "SEM_CAMPO"] = (porEstado[op.estado || "SEM_CAMPO"] || 0) + 1;

  const emTarefa = ops.filter((op) => op.estado === "em_tarefa");
  const orfas = [], vivas = [], semVinculoAB = [], vinculoQuebrado = [];

  for (const op of emTarefa) {
    const a = A.get(op.id) || new Set();
    const b = caminhoB(op);
    const uniaoAB = new Set([...a, ...b]);
    const { conhecidas, inexistentes } = classificar(uniaoAB, tarefas);
    const registro = {
      id: op.id,
      criado_em: op.criado_em,
      por_A: [...a].sort(),
      por_B: [...b].sort(),
      tarefas: conhecidas.map((t) => ({ id: t, estado_reduzido: tarefas.get(t).estado_reduzido, estado_projecao: tarefas.get(t).estado_projecao, portao: tarefas.get(t).portao })),
      tarefas_inexistentes: inexistentes,
      arquivo: op.arquivo,
    };
    if (!uniaoAB.size) { semVinculoAB.push(registro); continue; }
    if (!conhecidas.length) { vinculoQuebrado.push(registro); continue; }
    // O JULGAMENTO USA O ESTADO REDUZIDO DOS EVENTOS, nao o da projecao.
    const todasTerminais = registro.tarefas.every((t) => TERMINAL.has(t.estado_reduzido));
    (todasTerminais ? orfas : vivas).push(registro);
  }

  // PECA 4: terceiro caminho para as que A e B nao alcancam.
  const terceiroCaminho = semVinculoAB.map((r) => {
    const c = caminhoC(r.id, tarefas);
    const { conhecidas } = classificar(c, tarefas);
    return {
      id: r.id,
      criado_em: r.criado_em,
      candidatas_por_C: conhecidas.map((t) => ({ id: t, estado_reduzido: tarefas.get(t).estado_reduzido })),
      origem_declarada: (ops.find((o) => o.id === r.id) || {}).origem || null,
    };
  });

  // PECA 3: varredura SIMETRICA — oportunidade `encerrada` cuja tarefa vinculada ainda vive.
  const encerradas = ops.filter((op) => op.estado === "encerrada");
  const encerradasComTarefaViva = [];
  for (const op of encerradas) {
    const uniaoAB = new Set([...(A.get(op.id) || new Set()), ...caminhoB(op)]);
    const { conhecidas } = classificar(uniaoAB, tarefas);
    if (!conhecidas.length) continue;
    const vivasAqui = conhecidas.filter((t) => ESTADOS_VIVOS.has(tarefas.get(t).estado_reduzido));
    if (vivasAqui.length) {
      encerradasComTarefaViva.push({ id: op.id, tarefas: vivasAqui.map((t) => `${t}:${tarefas.get(t).estado_reduzido}`) });
    }
  }
  const encerradasAlcancadas = encerradas.filter((op) => {
    const uniaoAB = new Set([...(A.get(op.id) || new Set()), ...caminhoB(op)]);
    return classificar(uniaoAB, tarefas).conhecidas.length > 0;
  }).length;

  // PECA 5: a guarda de duplicata de `planejar.triar` procura `\bOP-NNN\b` no TITULO da tarefa.
  const titulosComOp = [];
  for (const t of tarefas.values()) {
    const achados = [...String(t.titulo).matchAll(/\bOP-\d{3,}\b/g)].map((m) => m[0]);
    if (achados.length) titulosComOp.push({ tarefa: t.id, titulo: t.titulo, ops_no_titulo: [...new Set(achados)], origem_pela_linha: t.origens_linha });
  }
  // Quantos desses titulos citam a PROPRIA OP de origem da tarefa (o unico caso em que a
  // guarda funcionaria como freio).
  const titulosQueCitamAPropriaOrigem = titulosComOp.filter((x) => x.ops_no_titulo.some((op) => x.origem_pela_linha.includes(op)));

  const saida = {
    medido_em: new Date().toISOString(),
    duracao_ms: Date.now() - t0,
    medidor: "research/tarefas/T-167/outbox/codigo/medir-orfas.js (agente-2, T-167)",
    estado_de_tarefa_lido_de: "reducao dos eventos (readEvents + reduceEvents), NAO da projecao tarefa.md",
    terminal_de_tarefas_js: TERMINAIS,
    total_oportunidades: ops.length,
    por_estado: porEstado,
    tarefas_lidas: tarefas.size,
    peca_2_projection_mismatch: {
      portao: "research/ferramentas/tarefas.js:966, exercitado por readTask() em cada tarefa",
      tarefas_conferidas: tarefas.size,
      divergencias: mismatches.length,
      detalhe: mismatches,
      tarefas_sem_cadeia_reduzivel: semEvento,
    },
    peca_1_contagem: {
      em_tarefa: emTarefa.length,
      orfas: orfas.length,
      vivas: vivas.length,
      vinculo_quebrado: vinculoQuebrado.length,
      sem_vinculo_por_A_ou_B: semVinculoAB.length,
    },
    orfas: orfas.map((r) => `${r.id} -> ${r.tarefas.map((t) => `${t.id}:${t.estado_reduzido}`).join(",")}`),
    vivas: vivas.map((r) => `${r.id} -> ${r.tarefas.map((t) => `${t.id}:${t.estado_reduzido}`).join(",")}`),
    vinculo_quebrado: vinculoQuebrado.map((r) => `${r.id} -> ${r.tarefas_inexistentes.join(",")}`),
    peca_4_terceiro_caminho: {
      metodo: "mencao de \\bOP-NNN\\b no corpo de tarefa.md OU no texto dos eventos da tarefa, com o campo `oportunidade:` dos eventos REMOVIDO antes da busca",
      limite: "produz CANDIDATOS, nao vinculos: mencao nao e origem. Cada candidata exige leitura para virar vinculo.",
      itens: terceiroCaminho,
    },
    peca_3_simetrica: {
      encerradas_no_acervo: encerradas.length,
      encerradas_alcancadas_por_A_ou_B: encerradasAlcancadas,
      encerradas_com_tarefa_viva: encerradasComTarefaViva.length,
      detalhe: encerradasComTarefaViva,
      limite: "so mede o que A ou B alcancam; encerrada fora do alcance dos dois caminhos nao e negada, e nao classificada",
    },
    peca_5_guarda_de_duplicata: {
      guarda: "research/ferramentas/planejar.js triar(): new RegExp(`\\\\b${op.id}\\\\b`).test(t.titulo)",
      titulos_lidos: tarefas.size,
      titulos_com_algum_OP: titulosComOp.length,
      titulos_que_citam_a_propria_op_de_origem: titulosQueCitamAPropriaOrigem.length,
      detalhe: titulosComOp,
    },
  };
  if (verboso) saida.detalhe = { orfas, vivas, sem_vinculo: semVinculoAB, vinculo_quebrado: vinculoQuebrado };
  console.log(JSON.stringify(saida, null, 2));
  return 0;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));

module.exports = { main, lerOportunidades, lerTarefas, caminhoA, caminhoB, caminhoC };
