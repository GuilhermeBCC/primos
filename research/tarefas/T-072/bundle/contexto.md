---
id: bundle:9aff507f-8a98-4f6a-9d58-eee6375e1024:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:9aff507f-8a98-4f6a-9d58-eee6375e1024
---

# Contexto — T-072

## research/ferramentas/retrospectiva.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.retrospectiva
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-08-15
"use strict";

// Mede o proprio fluxo. E a peca que separa um sistema que RODA de um que MELHORA: sem ela,
// um planejador que formula mal ou um diretor que abre lab sem rota erram indefinidamente, e
// o erro so aparece como fila que nao anda.
//
// A medida central e uma distincao que o resto da arquitetura ja tornou registravel:
//
//   morreu PELO CRITERIO      a tarefa mediu o que prometeu e o efeito nao estava la.
//                             Isso e RESULTADO, e uma taxa saudavel dele e sinal de que os
//                             criterios de morte tem dente.
//   morreu SEM criterio       a tarefa nao chegou a testar o que prometia. Defeito de
//                             formulacao — de quem escreveu a tarefa, nao de quem executou.
//
// `DEC-004` ja avisava: se a taxa de morte pelo criterio for zero, o criterio e decorativo.
// Esta ferramenta e o que torna essa frase verificavel em vez de retorica.
//
// Ela NAO conserta nada. Mede, e registra oportunidade quando o padrao passa do limiar —
// consertar e de quem tem o papel.
//
// Desde 2026-08-14 ela tambem emite o PULSO DA PESQUISA (protocolo pulso-da-pesquisa.md):
// o fluxo e meio, e um sistema pode passar em toda medida de fluxo enquanto zera a ciencia.
// O pulso mede o fim — hipoteses testadas, movimento epistemologico, labs vivos — e a regra
// do vazio do protocolo dispara por ele.

const fs = require("node:fs");
const path = require("node:path");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { listTasks, readTask } = require("./tarefas");
const { alvoCobre, bloqueios } = require("./revisao-critica");
const { ler: lerLabs } = require("./labs");
const { createOpportunity, listOpportunities } = require("./oportunidades");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const RAIZ_TAREFAS = path.join("research", "tarefas");
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);

// Limiares. Sao julgamento declarado, nao lei — mas ficam no codigo para que mudar a regua
// seja um ato visivel em vez de uma leitura generosa do relatorio.
const LIMIARES = {
  // Nenhuma morte pelo criterio depois de N falhas: os criterios nao estao mordendo.
  falhasSemNenhumaPorCriterio: 3,
  // Maioria das falhas sem chegar a testar: quem formula esta errando.
  fracaoMaFormulacao: 0.5,
  // Parecer bloqueante parado: o trabalho a jusante se acumula sobre algo contestado.
  bloqueiosAbertos: 3,
  // Lab aberto sem objeto: o diretor foi chamado e nao formulou, ou nunca foi chamado.
  labsSemObjeto: 5,
  // Horas paradas no mesmo estado sem transicao. Nao e "tarefa demorada": e tarefa que nao
  // ANDA, que e diferente e e o unico dos dois que a fila consegue ver.
  horasParadaViva: 72,
  // Quantas precisam estar paradas para o padrao deixar de ser azar e virar gargalo.
  tarefasParadas: 3,
  // Janela da espera RECENTE, em dias. `media_horas` e cumulativa vitalicia (OP-225) e nao
  // serve de gatilho: o denominador so cresce, entao ela amortece por construcao. A janela
  // conta so as passagens que FECHARAM nela, e por isso o denominador nao herda a historia.
  // 2d e escolha POS-HOC, e nao calibracao validada. Ela saiu de varrer 0,5/1/2/3/5/7/10d
  // contra os oito pontos de RES-T-047 secao 4 DEPOIS de ver a varredura, sobre os mesmos oito
  // pontos que a validam: W>=5d cobre 40 a 61 das 71 passagens e a serie recai na faixa da
  // cumulativa (amplitude 2,4x contra 3,7x); W=1d cai a n=1 num dos pontos, pequeno demais
  // para media; W=2d mantem n entre 14 e 22 e amplitude 4,4x. A propria entrega que a produziu
  // declara isso como sua limitacao principal (RES-T-072 secao 12 item 1).
  // T-106 tentou refazer a escolha FORA da amostra e NAO conseguiu: nos cinco instantes de
  // 12:00Z de 20 a 24/ago, W=0,5d tem mediana de n = 0 e W=1d mediana 6, ambos abaixo do piso
  // de 10 fechamentos por janela que o criterio de morte pre-registrado exigia, e a tarefa
  // falhou por FALTA DE DADO (medianas 3 e 6 numa grade de 6 em 6h com 21 instantes: o
  // veredito nao e do passo da grade). O valor 2 permanece por ausencia de razao medida para
  // troca-lo, e nao por ter passado em validacao fora da amostra.
  // Medido em T-072 (dentro da amostra) e em T-106 (tentativa fora da amostra, RES-T-106).
  janelaRecenteDias: 2,
  // Gatilho por RAZAO, e nao por hora absoluta: quantas vezes a espera recente supera a
  // cumulativa do mesmo estado. Razao e livre de escala, entao nao precisa ser reajustada
  // quando o repositorio envelhece — que e exatamente o defeito de um corte em horas.
  razaoEsperaRecente: 1.5,
  // Piso de amostra: media sobre menos de 5 fechamentos nao e taxa, e ruido de uma tarefa so.
  passagensRecentesMin: 5,
};

function eventosDe(root, id) {
  try { return readTask(root, id).events; } catch { return []; }
}

const HORA = 3_600_000;
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;
const JANELA_RECENTE_MS = LIMIARES.janelaRecenteDias * 24 * HORA;

// Vazao. Ate aqui a retrospectiva media se o fluxo estava CORRETO — falha por criterio contra
// ma formulacao, lab orfao, parecer parado — e nada sobre se ele estava ANDANDO. Sem isto,
// "o fluxo esta otimizado?" so se respondia lendo codigo, e nao com dado deste repositorio.
//
// A cadeia de eventos ja tinha tudo: cada transicao carrega `at`, entao o tempo em cada
// estado e a diferenca entre transicoes consecutivas. Nao foi preciso instrumentar nada —
// so parar de jogar fora o que a cadeia ja registrava.
//
// Duas medidas distintas, e confundi-las e o erro classico:
//   ESPERA POR ESTADO   quanto tempo o trabalho passou parado em cada estado. Mede gargalo.
//   PARADA AGORA        ha quanto tempo a tarefa viva nao transiciona. Mede o que esta preso.
function medirVazao(root, tarefas, agora) {
  const porEstado = new Map();
  const paradas = [];
  const concluidas = [];

  for (const t of tarefas) {
    const ev = eventosDe(root, t.id);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].payload?.estado_destino;
      const dt = Date.parse(ev[i + 1].at) - Date.parse(ev[i].at);
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const acc = porEstado.get(estado) || { estado, total_ms: 0, passagens: 0, recente_ms: 0, recentes: 0 };
      acc.total_ms += dt; acc.passagens += 1;
      // Janela por instante de FECHAMENTO: a passagem entra na taxa recente quando terminou
      // de esperar, nao quando comecou. Intervalo aberto de tarefa viva fica de fora de
      // proposito — ele nunca fechou, e incluir acrescimo de intervalo ainda aberto e o
      // defeito que OP-225 mede na serie dhoras/dpassagens. Quem ve tarefa viva presa e o
      // achado 'fila-parada', sobre a populacao disjunta de `paradas` (OP-223).
      const fim = Date.parse(ev[i + 1].at);
      if (fim > agora - JANELA_RECENTE_MS && fim <= agora) { acc.recente_ms += dt; acc.recentes += 1; }
      porEstado.set(estado, acc);
    }
    const ultimo = Date.parse(ev.at(-1).at);
    if (TERMINAIS.has(t.status)) {
      const total = ultimo - Date.parse(ev[0].at);
      if (Number.isFinite(total) && total >= 0) concluidas.push({ id: t.id, horas: horas(total), eventos: ev.length });
    } else if (Number.isFinite(ultimo)) {
      // Estado atual conta o tempo aberto: uma tarefa parada ha 5 dias nao aparece na soma
      // por estado se a gente so contar transicoes fechadas, e ela e justamente a que importa.
      const aberto = Math.max(0, agora - ultimo);
      const acc = porEstado.get(t.status) || { estado: t.status, total_ms: 0, passagens: 0, recente_ms: 0, recentes: 0 };
      acc.total_ms += aberto; acc.passagens += 1;
      porEstado.set(t.status, acc);
      paradas.push({ id: t.id, estado: t.status, horas: horas(aberto), eventos: ev.length });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()]
    .map((x) => ({
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      // Espera media das passagens fechadas na janela. `null` quando nada fechou nela: e
      // ausencia de medida, e nao zero — zero diria "esperou 0h", que e outra afirmacao.
      media_recente_horas: x.recentes ? horas(x.recente_ms / x.recentes) : null,
      passagens_recentes: x.recentes,
    }))
    .sort((a, b) => b.horas - a.horas);

  return {
    espera_por_estado: espera,
    gargalo: espera[0] || null,
    paradas,
    parada_mais_antiga: paradas[0] || null,
    concluidas: {
      total: concluidas.length,
      mediana_horas: mediana(concluidas.map((c) => c.horas)),
      mediana_eventos: mediana(concluidas.map((c) => c.eventos)),
    },
  };
}

function mediana(valores) {
  if (!valores.length) return null;
  const v = [...valores].sort((a, b) => a - b), m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : Math.round(((v[m - 1] + v[m]) / 2) * 10) / 10;
}

const DIA = 24 * HORA;

// Pulso da pesquisa (pulso-da-pesquisa.md). O periodo e "desde o pulso anterior", e o pulso
// anterior vive na propria projecao: a marca legivel por maquina no rodape da secao. Sem
// marca no anterior — primeiro pulso, ou retrospectiva pre-pulso — a regra do vazio nao tem
// como contar dois consecutivos, e nao dispara. Isso e deliberado: a regra exige DOIS zeros
// MEDIDOS, e zero nao-medido nao e zero.
function pulsoAnterior(hoje) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return null;
  const datas = fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).filter((d) => d < hoje).sort();
  if (!datas.length) return null;
  let hipoteses = null;
  try {
    const marca = fs.readFileSync(path.join(dir, `retrospectiva-${datas.at(-1)}.md`), "utf8")
      .match(/<!-- pulso hipoteses_testadas=(\d+)/);
    if (marca) hipoteses = Number(marca[1]);
  } catch { /* projecao ilegivel: validar.js reporta */ }
  return { data: datas.at(-1), hipoteses };
}

// A regra do vazio (`pulso-da-pesquisa.md` §3) tem consequencia AUTOMATICA na ordem de
// escolha do planejador, entao precisa ser legivel de FORA deste modulo. Mora aqui, e nao em
// `planejar.js`, porque quem sabe ler um pulso e quem os escreve: um segundo leitor do
// marcador divergiria deste na primeira mudanca de formato. Foi exatamente o que aconteceu
// em 2026-08-15 entre `historico.js` e a copia do parser dentro de `validar.js`.
function ultimosPulsos(limite = 2) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).sort()
    .map((data) => {
      let hipoteses = null;
      try {
        const marca = fs.readFileSync(path.join(dir, `retrospectiva-${data}.md`), "utf8")
          .match(/<!-- pulso hipoteses_testadas=(\d+)/);
        if (marca) hipoteses = Number(marca[1]);
      } catch { /* projecao ilegivel: validar.js reporta */ }
      return { data, hipoteses };
    })
    .filter((p) => p.hipoteses !== null)
    .slice(-limite);
}

// Em vigor exige DOIS pulsos medidos e consecutivos com zero. Um pulso so nao basta, e
// ausencia de pulso tampouco: a regra inverte a ordem de escolha do planejador, e inverter
// por falta de dado seria a mesma falha que ela existe para acusar.
function regraDoVazio() {
  const pulsos = ultimosPulsos(2);
  const emVigor = pulsos.length === 2 && pulsos.every((p) => p.hipoteses === 0);
  return { emVigor, pulsos };
}

function medirPulso(root, tarefas, oportunidades, agora, hoje, bloqueados = new Set()) {
  const anterior = pulsoAnterior(hoje);
  // A data civil do projeto e -03:00 (metadata.js, FUSO_MINUTOS). Date.parse("YYYY-MM-DD")
  // sozinho daria meia-noite UTC e roubaria 3h da fronteira do periodo.
  const inicio = anterior ? Date.parse(`${anterior.data}T00:00:00-03:00`) : null;

  const noPeriodo = (t) => {
    if (inicio === null) return true; // primeiro pulso: o periodo e toda a historia, e a projecao declara
    const ev = eventosDe(root, t.id);
    const ultimo = ev.length ? Date.parse(ev.at(-1).at) : NaN;
    return Number.isFinite(ultimo) && ultimo >= inicio;
  };

  const terminais = tarefas.filter((t) => TERMINAIS.has(t.status) && noPeriodo(t));
  const porClasse = {};
  for (const t of terminais) {
    const k = t.classe || "sem_classe";
    porClasse[k] = (porClasse[k] || 0) + 1;
  }

  // Hipotese testada: tarefa de classe `pesquisa` terminal que respondeu a propria pergunta —
  // concluida, ou falhou PELO criterio de morte. Resultado negativo e resultado; `cancelada`
  // e ma formulacao nao respondem nada. E terminal com parecer bloqueante aberto NAO conta:
  // resposta em disputa nao e resposta — vira `contestada`, visivel mas fora do numero que a
  // regra do vazio le. A primeira medicao real ja mordeu isto: T-033 contou como testada no
  // mesmo relatorio que a listava entre os quatro bloqueios abertos.
  const respondidas = terminais.filter((t) => {
    if (t.classe !== "pesquisa") return false;
    if (t.status === "concluida") return true;
    if (t.status !== "falhou") return false;
    const ev = eventosDe(root, t.id).filter((e) => e.payload?.estado_destino === "falhou").at(-1);
    return ev?.payload?.por_criterio_de_morte === "sim";
  });
  // Cobertura por alvoCobre, nao por igualdade: parecer em lote (T-008..T-015) e formato
  // real deste repositorio, e Set.has nao enxerga faixa.
  const bloqueada = (t) => [...bloqueados].some((alvo) => alvoCobre(alvo, t.id));
  const hipoteses = respondidas.filter((t) => !bloqueada(t));
  const contestadas = respondidas.filter(bloqueada);

  // Movimento epistemologico: cada linha de propriedade.log.md e um lote registrado de
  // mudanca de fase ou estado. Conta-se o registro; intencao sem registro nao conta.
  const movimentos = [];
  let movimentosSemData = 0;
  try {
    const txt = fs.readFileSync(path.join(PROJECT_ROOT, "research", "migracao", "propriedade.log.md"), "utf8");
    for (const linha of txt.split("\n")) {
      const c = linha.split("|").map((x) => x.trim());
      if (c.length < 9 || !/^\d+$/.test(c[1])) continue; // linha completa: 2 bordas + 7 celulas
      // Data ilegivel ("undefined", defeito do escritor) nao se descarta em silencio: sem
      // data nao ha periodo, entao conta a parte, sempre — numero suspeito nunca vira
      // omissao (AGENTS.md 2.4). A primeira medicao publicou 3 onde o log tinha 9.
      if (!/^\d{4}-\d{2}-\d{2}$/.test(c[2])) { movimentosSemData += 1; continue; }
      if (anterior && c[2] < anterior.data) continue; // datas civis comparam como texto
      movimentos.push({ data: c[2], tipo: c[5] });
    }
  } catch { /* sem manifesto de propriedade: nada a contar */ }

  // Atividade de lab: a ultima entrada datada do lab.log.md. Arquivo mexido sem entrada de
  // historico nao conta — mudanca sem historico ja e defeito por outro protocolo.
  const labs = lerLabs();
  const ativos = labs.filter((l) => {
    try {
      const txt = fs.readFileSync(path.join(PROJECT_ROOT, l.arquivo.replace(/lab\.md$/, "lab.log.md")), "utf8");
      const datas = [...txt.matchAll(/^\|\s*\d+\s*\|\s*(\d{4}-\d{2}-\d{2})\s*\|/gm)].map((x) => x[1]);
      return datas.length > 0 && (!anterior || datas.at(-1) >= anterior.data);
    } catch { return false; }
  });

  const pesquisaOPs = oportunidades.filter((o) => o.tipo === "pesquisa");
  const abertas = pesquisaOPs.filter((o) => o.estado === "aberta");
  const idades = abertas
    .map((o) => (o.criado_em ? Math.round((agora - Date.parse(o.criado_em)) / DIA) : null))
    .filter((x) => Number.isFinite(x));

  return {
    periodo: { inicio: anterior ? anterior.data : null, fim: hoje },
    hipoteses_testadas: hipoteses.map((t) => ({ id: t.id, status: t.status })),
    contestadas: contestadas.map((t) => ({ id: t.id, status: t.status })),
    terminais_por_classe: Object.entries(porClasse).sort((a, b) => b[1] - a[1]).map(([classe, n]) => ({ classe, n })),
    movimentos_epistemologicos: movimentos.length,
    movimentos_sem_data: movimentosSemData,
    labs_ativos: { n: ativos.length, total: labs.length, ids: ativos.map((l) => l.id) },
    oportunidades_pesquisa: {
      abertas: abertas.length,
      aceitas: pesquisaOPs.filter((o) => o.estado === "aceita" || o.estado === "em_tarefa").length,
      idade_mediana_dias: mediana(idades),
    },
    hipoteses_pulso_anterior: anterior ? anterior.hipoteses : null,
  };
}

function medir(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const agora = options.agora ? Date.parse(options.agora) : Date.now();
  const tarefas = listTasks(root);
  const porEstado = {};
  for (const t of tarefas) porEstado[t.status] = (porEstado[t.status] || 0) + 1;

  const falhas = [];
  for (const t of tarefas.filter((x) => x.status === "falhou")) {
    const ev = eventosDe(root, t.id).filter((e) => e.payload?.estado_destino === "falhou").at(-1);
    falhas.push({
      id: t.id,
      lab: t.lab || null,
      porCriterio: ev?.payload?.por_criterio_de_morte === "sim",
      oportunidade: ev?.payload?.oportunidade || null,
      motivo: ev?.payload?.motivo || "",
    });
  }
  const porCriterio = falhas.filter((f) => f.porCriterio);
  const maFormulacao = falhas.filter((f) => !f.porCriterio);

  const labs = lerLabs();
  const semObjeto = labs.filter((l) => {
    try { return /Objeto nao declarado/.test(fs.readFileSync(path.join(PROJECT_ROOT, l.arquivo), "utf8")); }
    catch { return false; }
  });

  // Falha absorvida: o lab registrou a tecnica descartada nomeando a tarefa. Falha que nao
  // foi absorvida e conhecimento que o sistema pagou para obter e nao guardou.
  const naoAbsorvidas = falhas.filter((f) => {
    if (!f.lab) return false;
    const lab = labs.find((l) => l.id === f.lab);
    if (!lab) return true;
    try { return !fs.readFileSync(path.join(PROJECT_ROOT, lab.arquivo), "utf8").includes(f.id); }
    catch { return true; }
  });

  const oportunidades = [];
  const dirOP = path.join(PROJECT_ROOT, "research", "oportunidades");
  if (fs.existsSync(dirOP)) {
    for (const a of listMarkdownFiles(dirOP)) {
      if (a.endsWith(".log.md")) continue;
      try {
        const m = parseMarkdownFile(a).metadata || {};
        if (m.tipo_documento === "investigacao.oportunidade") oportunidades.push({ id: String(m.id), estado: String(m.estado), tipo: String(m.tipo || ""), classe: m.classe_defeito ? String(m.classe_defeito) : null, destino: m.destino ? String(m.destino) : "tarefa", criado_em: m.criado_em ? String(m.criado_em) : null });
      } catch { /* ignorado: validar.js ja reporta arquivo ilegivel */ }
    }
  }

  const hoje = dataLocal();
  const bloqueiosLista = [...bloqueios(PROJECT_ROOT)].map(([alvo, lista]) => ({ alvo, pareceres: lista.length }));
  return {
    data: hoje,
    pulso: medirPulso(root, tarefas, oportunidades, agora, hoje, new Set(bloqueiosLista.map((b) => b.alvo))),
    tarefas: { total: tarefas.length, porEstado },
    falhas: {
      total: falhas.length,
      por_criterio: porCriterio.length,
      ma_formulacao: maFormulacao.length,
      nao_absorvidas_pelo_lab: naoAbsorvidas.map((f) => ({ id: f.id, lab: f.lab })),
    },
    // Transicao que era valida quando aconteceu e nao existe mais no `NEXT`. Nao e defeito
    // da tarefa: e a regua tendo mudado depois. Vale medir porque acumular muitas significa
    // que a maquina de estados esta girando mais rapido que o trabalho.
    vazao: medirVazao(root, tarefas, agora),
    transicoes_historicas: tarefas.reduce((n, t) => n + (t.transicoes_historicas || []).length, 0),
    bloqueios: bloqueiosLista,
    labs: { total: labs.length, abertos: labs.filter((l) => l.estado_lab === "aberta" || l.estado_lab === "em_curso").length, sem_objeto: semObjeto.length },
    oportunidades: {
      total: oportunidades.length,
      abertas: oportunidades.filter((o) => o.estado === "aberta").length,
      para_lab: oportunidades.filter((o) => o.destino === "lab" && o.estado !== "encerrada").length,
      // Agregacao por CLASSE, e `nao_classificada` aparece explicito em vez de sumir. Fingir
      // cobertura total sobre defeito encerrado antes do campo existir seria atribuir causa que
      // ninguem observou.
      por_classe: (() => {
        const vivos = oportunidades.filter((o) => o.tipo === "defeito" && !["encerrada", "recusada"].includes(o.estado));
        const m = {};
        for (const o of vivos) { const k = o.classe || "nao_classificada"; m[k] = (m[k] || 0) + 1; }
        return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([classe, n]) => ({ classe, n }));
      })(),
    },
  };
}

// Achado e o que vira acao. Cada um nomeia o limiar que cruzou e QUEM conserta — retrospectiva
// que aponta problema sem dono produz relatorio, nao melhoria.
function achados(m) {
  const saida = [];
  const f = m.falhas;
  if (f.total >= LIMIARES.falhasSemNenhumaPorCriterio && f.por_criterio === 0) {
    saida.push({
      chave: "criterio-decorativo", tipo: "defeito", severidade: "alta", dono: "planejador e diretor",
      texto: `${f.total} tarefas falharam e NENHUMA morreu pelo proprio criterio. O criterio de morte esta decorativo: se ele nunca dispara, nao esta medindo nada. Quem formula tarefa precisa escrever criterio que possa de fato ser atingido.`,
    });
  }
  if (f.total && f.ma_formulacao / f.total >= LIMIARES.fracaoMaFormulacao) {
    saida.push({
      chave: "ma-formulacao", tipo: "defeito", severidade: "alta", dono: "quem formula a tarefa",
      texto: `${f.ma_formulacao} de ${f.total} falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.`,
    });
  }
  if (f.nao_absorvidas_pelo_lab.length) {
    saida.push({
      chave: "falha-nao-absorvida", tipo: "defeito", severidade: "media", dono: "diretor do lab",
      texto: `${f.nao_absorvidas_pelo_lab.length} falha(s) nao foram absorvidas pelo lab: ${f.nao_absorvidas_pelo_lab.map((x) => `${x.id}->${x.lab}`).join(", ")}. Enquanto a tecnica nao entrar em 'Tecnicas descartadas', o proximo diretor pode repetir a tentativa — o sistema pagou pela informacao e nao guardou.`,
    });
  }
  if (m.bloqueios.length >= LIMIARES.bloqueiosAbertos) {
    saida.push({
      chave: "bloqueios-abertos", tipo: "defeito", severidade: "alta", dono: "quem consegue produzir o artefato",
      texto: `${m.bloqueios.length} entidade(s) com parecer bloqueante aberto: ${m.bloqueios.map((b) => b.alvo).join(", ")}. Trabalho a jusante segue se apoiando no que esta contestado.`,
    });
  }
  if (m.labs.sem_objeto >= LIMIARES.labsSemObjeto) {
    saida.push({
      chave: "labs-sem-objeto", tipo: "registro", severidade: "media", dono: "diretor",
      texto: `${m.labs.sem_objeto} de ${m.labs.total} labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.`,
    });
  }
  // Gargalo nao e "tarefa demorada": e trabalho parado no MESMO estado, que a fila enxerga e
  // ninguem move. A distincao importa porque tarefa longa pode ser tarefa difícil, e tarefa
  // parada e sempre defeito de fluxo — de formulacao, de autoridade ou de falta de ator.
  //
  // Ate T-073 estas eram UMA condicao so: `vazao.gargalo` era lido dentro do `if` de
  // `presas`, e o unico texto que o citava era o de 'fila-parada'. As duas grandezas, porem,
  // olham populacoes DISJUNTAS (OP-223): `paradas` ve so tarefa viva, no estado ATUAL, com o
  // tempo aberto desde o ultimo evento; `espera_por_estado` ve TODA tarefa, em intervalos
  // fechados. Encadea-las fazia a segunda depender do portao da primeira, e o portao
  // `horasParadaViva` (72h) nunca foi cruzado de 12 a 19/ago (OP-224): o gargalo ficava
  // INERTE, nao apenas silencioso. Agora sao dois achados com gatilhos proprios.
  const presas = (m.vazao?.paradas || []).filter((p) => p.horas >= LIMIARES.horasParadaViva);
  if (presas.length >= LIMIARES.tarefasParadas) {
    saida.push({
      chave: "fila-parada", tipo: "defeito", severidade: "alta", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `${presas.length} tarefa(s) viva(s) paradas ha mais de ${LIMIARES.horasParadaViva}h no mesmo estado: ${presas.slice(0, 6).map((p) => `${p.id} em '${p.estado}' ha ${p.horas}h`).join(", ")}. Tarefa parada nao e tarefa dificil: e fila que nao anda, e a causa esta em quem formulou ou em falta de ator com autoridade.`,
    });
  }
  // Gargalo por estado, com gatilho proprio. O gatilho e a EXISTENCIA da medida, e nao um
  // limiar numerico: qual grandeza pesar (soma vitalicia x espera media) e onde cortar e o
  // objeto declarado de T-072, e escolher aqui seria decidir por ela. Por isso severidade
  // `baixa`, que fica FORA de EMITEM ({alta, media}): este achado NOMEIA o estado na
  // projecao e nao abre oportunidade. Os dois numeros vao juntos e rotulados porque medem
  // coisas diferentes — `horas` e soma vitalicia absoluta sobre todas as passagens, e
  // `media_horas` e essa soma dividida pelas passagens, cumulativa e amortecida por
  // construcao, e nao taxa recente (OP-225).
  const g = m.vazao?.gargalo;
  if (g && g.passagens > 0) {
    saida.push({
      chave: "gargalo-por-estado", tipo: "registro", severidade: "baixa", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `O estado que mais acumula espera e '${g.estado}': ${g.horas}h somadas em ${g.passagens} passagens, media cumulativa de ${g.media_horas}h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se '${g.estado}' e defeito ainda nao existe.`,
    });
  }
  // Gargalo com LIMIAR proprio — o que T-073 deixou explicitamente em aberto. O registro
  // acima nomeia o estado; este decide se ele e defeito, e a decisao nao pode ser tomada
  // sobre `horas` nem sobre `media_horas`:
  //   `horas`        e soma vitalicia monotona (`:95` e `:107` nunca decrementam). Qualquer
  //                  corte nela dispara em toda rodada a partir do dia em que for cruzado.
  //   `media_horas`  e essa soma dividida pelas passagens, cumulativa e amortecida (OP-225).
  //                  Medida nos oito pontos de RES-T-047 secao 4, ela vale 5,7 / 16 / 19,1 /
  //                  19,7 / 18,7 / 20,9 / 19,9 / 19,1: de 14/ago em diante a faixa e
  //                  18,7-20,9, amplitude 1,12x, enquanto a espera por passagem nova variava
  //                  de 2,0 a 34,4 no mesmo periodo. Um corte em ~18h ali dispara em 6 dos 8
  //                  e detecta apenas o degrau unico de 12/ago — passa no criterio e nao mede
  //                  nada. OP-225 previu esse desfecho por escrito, e T-072 o reproduziu.
  // A grandeza deste gatilho e `media_recente_horas`: media das passagens que FECHARAM na
  // janela, contra a cumulativa do mesmo estado. Medida nos mesmos oito pontos, com W=2d ela
  // vale 9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8 — amplitude 4,4x, e a razao
  // dispara em 3 dos 8 (12, 14 e 15/ago). Controle shuffle com 30 seeds, embaralhando qual
  // dt pertence a cada instante de fechamento: <k> = 1,13 +/- 0,34, max 2. O 3 real fica
  // acima das 30 realizacoes embaralhadas, entao o padrao e dependencia temporal e nao
  // estrutura da marginal.
  const gr = m.vazao?.gargalo;
  if (gr && gr.passagens_recentes >= LIMIARES.passagensRecentesMin
        && gr.media_recente_horas != null && gr.media_horas > 0
        && gr.media_recente_horas / gr.media_horas >= LIMIARES.razaoEsperaRecente) {
    const r = Math.round((gr.media_recente_horas / gr.media_horas) * 100) / 100;
    saida.push({
      chave: "gargalo-espera-recente", tipo: "defeito", severidade: "media", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `A espera recente em '${gr.estado}' esta ${r}x acima da propria media historica: ${gr.media_recente_horas}h por passagem fechada nos ultimos ${LIMIARES.janelaRecenteDias} dia(s) (${gr.passagens_recentes} fechamentos) contra ${gr.media_horas}h de media cumulativa em ${gr.passagens} passagens. As duas grandezas correm sobre o MESMO estado, entao a razao nao depende de escala nem da idade do repositorio; o que ela mede e que quem passou por '${gr.estado}' nesta janela esperou mais do que quem passou por ele na historia inteira. A soma \`horas\` nao serve de gatilho porque so cresce, e a media cumulativa nao serve porque amortece (OP-225): esta e a unica das tres que pode cair.`,
    });
  }
  if (m.oportunidades.para_lab) {
    saida.push({
      chave: "op-para-lab", tipo: "registro", severidade: "baixa", dono: "curador",
      texto: `${m.oportunidades.para_lab} oportunidade(s) marcada(s) para virar lab e ainda sem lab.`,
    });
  }
  // Regra do vazio (pulso-da-pesquisa.md §3): dois pulsos consecutivos MEDIDOS com zero
  // hipotese testada tem consequencia automatica na ordem do planejador, e o achado e o que
  // a declara em vigor. Um zero so, ou zero contra anterior nao-medido, nao dispara.
  const p = m.pulso;
  if (p && p.hipoteses_testadas.length === 0 && p.hipoteses_pulso_anterior === 0) {
    saida.push({
      chave: "regra-do-vazio", tipo: "defeito", severidade: "alta", dono: "planejador",
      texto: `Dois pulsos consecutivos com ZERO hipotese testada (ate ${p.periodo.fim}). A regra do vazio esta EM VIGOR: oportunidade de pesquisa com artefato pronto passa a frente de defeito de rastreabilidade na ordem de escolha, ate um pulso registrar ao menos uma hipotese testada (planejador.md secao 4). O rito esta andando e a ciencia nao.`,
    });
  }
  if (p && p.hipoteses_testadas.length === 0 && p.oportunidades_pesquisa.abertas === 0) {
    saida.push({
      chave: "funil-de-pesquisa-seco", tipo: "defeito", severidade: "alta", dono: "curador e diretor",
      texto: `Zero hipoteses testadas no periodo E zero oportunidades de pesquisa abertas na fila. Nao ha o que o planejador aceite para reverter o quadro: o funil de ideias secou, que o protocolo pulso-da-pesquisa.md secao 3 registra como o achado pior que o vazio simples.`,
    });
  }
  return saida;
}

// A retrospectiva media e escrevia prosa numa projecao — e projecao nao e fila. O achado
// ficava correto e parado: ninguem o consumia, porque o unico caminho que vira trabalho e a
// fila de oportunidades. Em 12/ago a fila estava com ZERO abertas enquanto a retrospectiva
// apontava tres pareceres bloqueantes e 17 labs sem objeto.
//
// `--emitir` fecha esse laco. A execucao deixa de ser a unica fonte de oportunidade, que era
// a fragilidade estrutural: com a execucao parada, o sistema nao gerava mais trabalho.
//
// Dedup por CHAVE, nao por titulo: o titulo carrega numeros que mudam a cada rodada, e
// deduplicar por ele criaria uma OP nova toda vez que o contador mexesse.
const MARCA = "retrospectiva:";
const EMITEM = new Set(["alta", "media"]);

function emitir(achadosLista, data) {
  const vivas = listOpportunities().filter(({ metadata }) => metadata.estado !== "encerrada" && metadata.estado !== "recusada");
  const jaAberta = new Set(vivas.map(({ metadata }) => {
    const m = String(metadata.origem || "").match(/retrospectiva:([a-z-]+)/);
    return m ? m[1] : null;
  }).filter(Boolean));

  const criadas = [], ignoradas = [];
  for (const achado of achadosLista) {
    if (!EMITEM.has(achado.severidade)) { ignoradas.push({ chave: achado.chave, motivo: `severidade ${achado.severidade}` }); continue; }
    if (jaAberta.has(achado.chave)) { ignoradas.push({ chave: achado.chave, motivo: "ja ha oportunidade viva com esta chave" }); continue; }
    const titulo = achado.texto.split(".")[0].trim().slice(0, 110);
    const r = createOpportunity({
      titulo, tipo: achado.tipo || "defeito", data,
      origem: `${MARCA}${achado.chave} (${data})`,
      secoes: {
        oportunidade: achado.texto,
        porque: `Limiar cruzado na retrospectiva de ${data}. Dono nomeado pela medicao: ${achado.dono}.`,
        custo: "Nao estimado pela retrospectiva: ela mede, nao dimensiona. Quem triar estima.",
        duplicata: `Deduplicado por chave \`${achado.chave}\` contra oportunidades nao encerradas. Nenhuma viva com esta chave no momento da emissao.`,
      },
      motivoHistorico: `limiar '${achado.chave}' cruzado na retrospectiva de ${data}: o achado precisava virar fila, e projecao nao e fila`,
    });
    criadas.push({ chave: achado.chave, id: r.id });
  }
  return { criadas, ignoradas };
}

function renderizar(m, a) {
  const l = [
    "---",
    `id: RETRO-${m.data}`,
    "tipo_documento: avaliacao.retrospectiva",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${m.data}`,
    `atualizado_em: ${m.data}`,
    "---",
    "",
    `# Retrospectiva do fluxo — ${m.data}`,
    "",
    "> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção",
    "> `## Pulso da pesquisa`, o fim que o fluxo serve.",
    "",
    "## Pulso da pesquisa",
    "",
    "> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a",
    "> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui",
    "> é hipótese **não testada**, nunca hipótese que caiu.",
    "",
    `- período: ${m.pulso.periodo.inicio ? `de **${m.pulso.periodo.inicio}** (pulso anterior)` : "**toda a história** (primeiro pulso)"} até **${m.pulso.periodo.fim}**`,
    `- **hipóteses testadas: ${m.pulso.hipoteses_testadas.length}**${m.pulso.hipoteses_testadas.length ? ` — ${m.pulso.hipoteses_testadas.map((h) => `${h.id} (\`${h.status}\`)`).join(", ")}` : ""} — fonte: eventos das tarefas de classe \`pesquisa\` terminais que responderam à própria pergunta (\`falhou\` só conta pelo critério de morte; parecer bloqueante aberto não conta)`,
    ...(m.pulso.contestadas.length
      ? [`- contestadas, fora da conta: ${m.pulso.contestadas.map((h) => `${h.id} (\`${h.status}\`, bloqueante aberto)`).join(", ")} — resposta em disputa não é resposta`]
      : []),
    `- tarefas terminais no período, por classe: ${m.pulso.terminais_por_classe.map((c) => `\`${c.classe}\` ${c.n}`).join(", ") || "_nenhuma_"} — fonte: campo \`classe\` de \`tarefa.md\``,
    `- movimentos de fase/estado epistemológico: **${m.pulso.movimentos_epistemologicos}** lote(s) no período${m.pulso.movimentos_sem_data ? ` + **${m.pulso.movimentos_sem_data}** com data ilegível no log, contados à parte por não terem período` : ""} — fonte: \`research/migracao/propriedade.log.md\``,
    `- labs com atividade registrada: **${m.pulso.labs_ativos.n}** de ${m.pulso.labs_ativos.total}${m.pulso.labs_ativos.n ? ` — ${m.pulso.labs_ativos.ids.join(", ")}` : ""} — fonte: última entrada datada de cada \`lab.log.md\``,
    `- oportunidades de pesquisa: abertas **${m.pulso.oportunidades_pesquisa.abertas}**${m.pulso.oportunidades_pesquisa.idade_mediana_dias != null ? ` (idade mediana ${m.pulso.oportunidades_pesquisa.idade_mediana_dias} dia(s))` : ""}, aceitas/em tarefa ${m.pulso.oportunidades_pesquisa.aceitas} — fonte: front matter em \`research/oportunidades/\``,
    "",
    `<!-- pulso hipoteses_testadas=${m.pulso.hipoteses_testadas.length} periodo=${m.pulso.periodo.inicio || "inicio"}..${m.pulso.periodo.fim} -->`,
    "",
    "## Tarefas",
    "",
    `- total: **${m.tarefas.total}**`,
    ...Object.entries(m.tarefas.porEstado).sort().map(([k, v]) => `- \`${k}\`: ${v}`),
    "",
    "## Falhas — e a distinção que importa",
    "",
    `| | |`, `|---|--:|`,
    `| falhas totais | ${m.falhas.total} |`,
    `| **morreram pelo próprio critério** (resultado) | **${m.falhas.por_criterio}** |`,
    `| morreram sem chegar a testar (formulação) | ${m.falhas.ma_formulacao} |`,
    `| não absorvidas pelo lab | ${m.falhas.nao_absorvidas_pelo_lab.length} |`,
    "",
    "## Labs e fila",
    "",
    `- labs: ${m.labs.total}, abertos ${m.labs.abertos}, sem objeto **${m.labs.sem_objeto}**`,
    `- oportunidades: ${m.oportunidades.total}, abertas ${m.oportunidades.abertas}, marcadas para lab ${m.oportunidades.para_lab}`,
    `- pareceres bloqueantes: **${m.bloqueios.length}**`,
    `- transições históricas (válidas quando ocorreram, fora do \`NEXT\` atual): ${m.transicoes_historicas}`,
    "",
    ...(m.oportunidades.por_classe && m.oportunidades.por_classe.length
      ? ["## Defeitos vivos, por classe",
         "",
         "> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados",
         "> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.",
         "> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como",
         "> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.",
         "",
         "| classe | vivos |",
         "|---|--:|",
         ...m.oportunidades.por_classe.map((c) => `| \`${c.classe}\` | ${c.n} |`),
         ""]
      : []),
    "## Vazão — o fluxo está andando?",
    "",
    "> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada",
    "> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;",
    "> parada agora mede **o que está preso**. São perguntas diferentes.",
    "",
    `- concluídas: **${m.vazao.concluidas.total}**, mediana de **${m.vazao.concluidas.mediana_horas ?? "—"}h** e **${m.vazao.concluidas.mediana_eventos ?? "—"}** transições da criação ao fim`,
    `- gargalo: **\`${m.vazao.gargalo?.estado ?? "—"}\`** com ${m.vazao.gargalo?.horas ?? 0}h somadas em ${m.vazao.gargalo?.passagens ?? 0} passagens`,
    `- viva parada há mais tempo: ${m.vazao.parada_mais_antiga ? `**${m.vazao.parada_mais_antiga.id}** em \`${m.vazao.parada_mais_antiga.estado}\` há ${m.vazao.parada_mais_antiga.horas}h` : "_nenhuma_"}`,
    "",
    "> `média` é cumulativa e vitalícia — soma dividida por todas as passagens, amortecida por",
    "> construção (OP-225). `recente` é a média das passagens que **fecharam** na janela de",
    `> ${LIMIARES.janelaRecenteDias} dia(s), e é a única das duas que pode cair. \`—\` é nada fechou na janela, não zero.`,
    "",
    `| estado | espera acumulada | passagens | média | recente (${LIMIARES.janelaRecenteDias}d) | fechamentos |`,
    "|---|--:|--:|--:|--:|--:|",
    ...m.vazao.espera_por_estado.map((e) => `| \`${e.estado}\` | ${e.horas}h | ${e.passagens} | ${e.media_horas}h | ${e.media_recente_horas == null ? "—" : `${e.media_recente_horas}h`} | ${e.passagens_recentes} |`),
    "",
    "## Achados",
    "",
  ];
  if (!a.length) l.push("Nenhum limiar cruzado nesta rodada. Isso não é atestado de saúde: os limiares cobrem o que se sabia medir.", "");
  for (const x of a) l.push(`### ${x.severidade} — dono: ${x.dono}`, "", x.texto, "");
  return l.join("\n");
}

function main(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    o[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  const m = medir({ root: o.root });
  const a = achados(m);
  if (o.json === "true") { process.stdout.write(`${JSON.stringify({ ...m, achados: a }, null, 2)}\n`); return 0; }
  const destino = path.join(PROJECT_ROOT, "research", "projecoes", `retrospectiva-${m.data}.md`);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, renderizar(m, a), "utf8");
  console.log(`gerado: ${path.relative(PROJECT_ROOT, destino).split(path.sep).join("/")}`);
  a.forEach((x) => console.log(`[${x.severidade}] ${x.dono}: ${x.texto.split(".")[0]}.`));
  console.log(`${a.length} achado(s)`);
  if (o.emitir === "true") {
    const r = emitir(a, m.data);
    r.criadas.forEach((c) => console.log(`emitida ${c.id} para '${c.chave}'`));
    r.ignoradas.forEach((c) => console.log(`nao emitida '${c.chave}': ${c.motivo}`));
    console.log(`${r.criadas.length} oportunidade(s) emitida(s). Rode 'oportunidades.js fila' para regenerar a projecao.`);
  }
  return 0;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (e) { console.error(`[RETROSPECTIVA] ${e.message}`); process.exitCode = 1; }
}

module.exports = { LIMIARES, achados, emitir, medir, medirPulso, medirVazao, regraDoVazio, renderizar, ultimosPulsos };

## research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md

---
id: RC-T-072
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-072
ator: agente-3
severidade: bloqueante
estado: aberta
origem: T-072 / RES-T-072, revisao de merito
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# RC-T-072 — os 14 fechamentos que acendem o alarme ao vivo tem mediana 0,05h contra media 53h: 6 sao tarefas represadas 115-128h soltas em lote, e a complementaridade com fila-parada declarada na secao 4 nao vale

Parecer de **merito** sobre `RES-T-072`. Conformidade e do `revisor-integrador` e nao esta
julgada aqui.

## Contrato e execução

**O que a entrega promete.** Que `media_recente_horas` (media dos `dt` das passagens que
FECHARAM numa janela de 2 dias pelo estado `vazao.gargalo`), comparada por razao contra
`media_horas` do mesmo estado, e um gatilho que mede a espera recente e nao a soma vitalicia;
que ela dispara em 3 dos 8 pontos pre-registrados, logo o criterio de morte nao disparou; e
que ela e complementar — nao sobreposta — ao achado `fila-parada` porque **exclui intervalo
aberto de tarefa viva** (secao 4, propriedade 2).

**O que o artefato de fato mede.** Reimplementei o replay as-of por conta propria, em
~40 linhas sobre `listTasks`/`readTask` de `research/ferramentas/tarefas.js`, e rodei nos oito
`T` que a secao 2 publica:

| ponto | `media_rec` reproduzida | `media_rec` de RES-T-072 §6 | `n` reproduzido | `n` de §6 |
|---|--:|--:|--:|--:|
| 12/ago | 9,6 | 9,6 | 20 | 20 |
| 13/ago | 10,1 | 10,1 | 22 | 22 |
| 14/ago | 41,8 | 41,8 | 14 | 14 |
| 15/ago | 32,0 | 32 | 19 | 19 |
| 16/ago | 26,9 | 26,9 | 22 | 22 |
| 18/ago | 27,4 | 27,4 | 16 | 16 |
| 19/ago | 20,7 | 20,7 | 18 | 18 |
| 19/ago (vivo) | 14,8 | 14,8 | 18 | 18 |

**Os 16 valores batem, casa a casa.** A secao 9.1 tambem reproduz: rodei o replay as-of em
passo horario de 12/ago a 24/ago 22:00Z sobre a soma vitalicia por estado (intervalo fechado
mais intervalo aberto, como `medirVazao`) e ha exatamente **duas** trocas de `vazao.gargalo`
em toda a serie — `criada` na inicializacao e `contexto_pendente` em **`2026-08-22T16:00Z`**,
o mesmo instante ao minuto. O instrumento do executor esta certo, e o digo antes de qualquer
achado.

**A lacuna.** A entrega mede a **media** da janela e nunca mede a **forma** da distribuicao
dentro dela. Nos oito pontos de calibracao isso nao custa nada — reproduzi a mediana de cada
janela e ela acompanha a media (8,5 / 8,5 / 48,4 / 43,3 / 30,9 / 28,9 / 16,5 / 6,9 contra
9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8), e a maior passagem de cada janela vale
entre 8,1% e 21,6% da soma dela. Na **unica** medicao fora da amostra em que o alarme acende
— a viva da secao 8, que a secao 12 item 1 nomeia como a unica evidencia fora da amostra — a
forma e outra, e a entrega nao a mediu.

## Achados

### 1. `bloqueante` — a media de 53h que acende o alarme ao vivo e um lote de represamento, e a propriedade de complementaridade declarada na secao 4 nao vale

A secao 8 apresenta o disparo vivo (`contexto_pendente`, 53h em 14 fechamentos, `r = 2,72`)
como a evidencia de que o alarme mede o fenomeno e de que *"a grandeza cumulativa nao teria
acendido"*. Listei as 14 passagens que compoem esses 53h, com o mesmo criterio de janela do
codigo (`fim > agora - 2d && fim <= agora`), e elas nao sao uma taxa:

| # | tarefa | entrou | saiu | horas |
|--:|---|---|---|--:|
| 1 | T-098 | 24/ago 17:59:40 | 24/ago 18:00:08 | 0,0 |
| 2 | T-099 | 24/ago 18:02:34 | 24/ago 18:03:46 | 0,0 |
| 3 | T-100 | 24/ago 18:04:18 | 24/ago 18:05:12 | 0,0 |
| 4 | T-101 | 24/ago 18:07:49 | 24/ago 18:09:01 | 0,0 |
| 5 | **T-040** | **19/ago 12:10:00** | 24/ago 18:24:06 | **126,2** |
| 6 | T-102 | 24/ago 19:19:09 | 24/ago 19:20:05 | 0,0 |
| 7 | T-103 | 24/ago 19:35:59 | 24/ago 19:36:40 | 0,0 |
| 8 | **T-056** | **19/ago 12:10:00** | 24/ago 19:40:48 | **127,5** |
| 9 | **T-062** | **19/ago 12:10:00** | 24/ago 20:02:43 | **127,9** |
| 10 | **T-067** | **19/ago 12:10:00** | 24/ago 20:14:52 | **128,1** |
| 11 | **T-071** | 19/ago 23:21:11 | 24/ago 20:24:59 | **117,1** |
| 12 | T-067 | 24/ago 20:55:20 | 24/ago 20:56:22 | 0,0 |
| 13 | T-103 | 24/ago 20:54:46 | 24/ago 20:58:43 | 0,1 |
| 14 | **T-072** | 20/ago 02:05:35 | 24/ago 21:48:27 | **115,7** |

- **media 53,0h, mediana 0,05h.** Oito das 14 esperaram `<= 0,1h`; seis esperaram
  `>= 115,7h`. Nao ha nenhuma passagem entre 0,1h e 115,7h;
- **quatro das seis longas entraram no estado no mesmo segundo** — `2026-08-19T12:10:00`,
  com milissegundos `.155`, `.299`, `.335`, `.379`. E carimbo de lote, nao de fluxo;
- as seis saem em **3h24 do dia 24/ago**, entre 18:24 e 21:48.

**Explicacao mais barata, e nao excluida:** um lote de seis tarefas represadas desde 19/ago
foi solto em uma tarde. O alarme nao mediu que *"quem passou por `contexto_pendente` nesta
janela esperou mais do que quem passou por ele na historia inteira"* — que e o texto que ele
proprio emite (`retrospectiva.js:494`). A mediana diz que **quem passou nesta janela esperou
0,05h**; a media diz 53h porque seis represadas foram liberadas juntas.

Isso derruba, por medicao, a propriedade 2 da secao 4 — a que justifica a escolha de grandeza:

> *"exclui intervalo **aberto** de tarefa viva. Essa exclusao e deliberada [...] as duas
> medidas ficam complementares em vez de sobrepostas."*

Nao ficam. O intervalo aberto de uma tarefa represada **vira** intervalo fechado no instante
em que ela e destravada, e entra inteiro na janela recente naquele momento. `fila-parada` ve a
tarefa **enquanto** ela esta presa; `gargalo-espera-recente` a ve **quando** ela e solta. As
duas medidas nao sao complementares: a segunda e um eco atrasado e concentrado da primeira. E
como `gargalo-espera-recente` esta em `EMITEM` (`severidade: media`), esse eco **abre
oportunidade** na proxima execucao com `--emitir`.

Agrava, e registro sem interpretar alem do medido: **a passagem #14 e a propria T-072**, cujas
115,7h entram nos 53h que a entrega usa como sua unica evidencia fora da amostra. Sem ela a
media cai a 48,2h e `r = 2,46`, entao o disparo sobrevive — a autoinclusao nao e o que
sustenta este achado, e nao a uso como tal.

**Menor conserto:** medir a forma da janela junto com a media e nao emitir quando ela e
degenerada. O mais barato que fecha isto: exigir, alem de `passagens_recentes >= 5`, que a
**mediana** da janela tambem cruze o limiar (hoje: 0,05h contra 19,6h → `r_mediana = 0,003`,
mudo), e levar `n`, mediana e maximo ao texto do achado. Nao pede experimento novo: os `dt`
ja estao no laco de `medirVazao` que acumula `recente_ms`, e a mediana sai de guardar o vetor
em vez da soma.

### 2. `maior` — o numerador exclui intervalo aberto e o denominador o inclui: no gargalo, 47,1% da soma cumulativa e intervalo aberto, e a razao publicada (2,71) e 1,7x menor que a simetrica (4,63)

`media_recente_horas` conta **so passagens fechadas** (`retrospectiva.js:113-116`).
`media_horas` e `total_ms / passagens`, e o bloco de `medirVazao` que trata tarefa viva
(`acc.total_ms += aberto; acc.passagens += 1`) **soma o intervalo aberto ao numerador e ao
denominador da cumulativa**. A razao `r` compara, portanto, duas populacoes diferentes, e a
entrega nao declara isso em lugar nenhum — a secao 4 declara a exclusao so do lado do
numerador.

Medido hoje, com a mesma cadeia de eventos, separando as duas parcelas:

| estado | soma | passagens | abertas | % da soma que e intervalo aberto | `r` publicada | `r` simetrica (so fechadas no denominador) |
|---|--:|--:|--:|--:|--:|--:|
| `contexto_pendente` (gargalo) | 2446,0h | 125 | 12 | **47,1%** | 2,71 | **4,63** |
| `criada` | 1672,9h | 104 | 1 | 0,0% | 2,86 | 2,84 |
| `em_conformidade` | 1290,8h | 67 | 7 | 27,6% | 1,99 | 2,46 |
| `bloqueada` | 910,0h | 51 | 9 | 40,9% | 0,04 | 0,06 |
| `reivindicada` | 211,4h | 93 | 1 | 48,4% | **1,42** | **2,73** |
| `montando_contexto` | 158,5h | 113 | 1 | 74,3% | 0,05 | 0,18 |

O vies tem sinal fixo e direcao ruim: quanto mais tarefa viva presa no estado, mais inflado o
denominador e **menos sensivel** o alarme — exatamente onde ele deveria ser mais sensivel. O
efeito nao e teorico: `reivindicada` fica **mudo** com a razao publicada (1,42 < 1,50) e
**dispararia** com a simetrica (2,73). Isso alcanca a secao 9.2 e o criterio de morte da
tarefa `T-105` que confirmei nesta rodada, cujo enunciado depende de qual conjunto de estados
cruza o limiar: com a razao simetrica o conjunto de hoje tem **cinco** estados, e nao quatro.

Nao invalida a resposta ao criterio de morte: nos oito pontos o gargalo e `criada`, cuja soma
tem 0,0% de intervalo aberto, entao as duas razoes coincidem ali e o 3/8 nao muda.

**Menor conserto:** uma linha — usar no denominador a media das passagens **fechadas**
(`(total_ms - aberto_ms) / (passagens - abertas)`), ou declarar a assimetria na secao 4 e nas
limitacoes. Qualquer das duas resolve o achado; a primeira tambem conserta o vies.

### 3. `menor` — o replay que produz as secoes 4 a 9 nao esta no repositorio nem na entrega, e a `outbox` podia te-lo recebido

A secao 2 declara que o replay foi *"escrito **fora** do repositorio, em diretorio de trabalho
temporario"*. Conferido: `ls research/tarefas/T-072/outbox/` devolve `propostas.md` e
`resultado.md`, e `grep -rln "as-of|as_of|replay" research/ferramentas/` nao devolve nada.
Todo numero novo da entrega — as sete series de `W`, o shuffle de 30 seeds, a varredura de
estados, o replay horario — vem de um programa que nao existe mais.

Registro como `menor` e nao mais, por dois motivos medidos: **(a)** reimplementei o metodo a
partir da prosa da secao 4 em ~40 linhas e reproduzi os 16 valores da tabela acima casa a
casa, entao a barreira e real mas baixa; **(b)** `instrucoes.md` item 6 proibiu o executor de
escrever qualquer arquivo do repositorio alem do `.js`, e ele obedeceu. O defeito e da
montagem, nao da execucao — e `OP-251` mede que o montador **pode** ampliar a allowlist da
outbox pelo front matter do manifesto, com precedente em `T-077`, que passou em
`validate-outbox` com `codigo/analise.js` e `tabelas/saida_analise.txt`.

**Menor conserto:** colar o fonte do replay num apendice de `outbox/resultado.md`, que a
`MANIFESTO.md` do bundle ja autoriza (`- resultado.md`). Nao exige experimento novo nem
alteracao de allowlist.

### 4. `menor` — o texto que o achado emite afirma sobre "quem passou pelo estado" o que a media nao sustenta

`retrospectiva.js:494` emite *"o que ela mede e que quem passou por '<estado>' nesta janela
esperou mais do que quem passou por ele na historia inteira"*. Com a janela de hoje, oito dos
14 que passaram esperaram `<= 0,1h`. A frase generaliza para a populacao uma media que a
populacao nao tem, e e a frase que o planejador ou o diretor vao ler ao decidir. Mesma familia
do achado 1, e por isso `menor` e nao bloqueante: o conserto do 1 conserta este.

**Menor conserto:** trocar a frase por uma que nomeie a estatistica — *"a media dos N
fechamentos desta janela e X h (mediana Y h, maior Z h)"*.

## Explicação rival

**Construida e nao excluida — e por isso o achado 1 e bloqueante.** A alternativa mais barata
que produz o disparo vivo de `r = 2,72` sem que a espera do fluxo tenha piorado: **seis
tarefas represadas desde 19/ago foram destravadas em lote na tarde de 24/ago**, quatro delas
tendo entrado no estado no mesmo segundo (`2026-08-19T12:10:00.155/.299/.335/.379`). Sob essa
explicacao a media de 53h nao mede espera recente: mede o **tamanho do represamento que
acabou de ser liberado**, e o alarme acende depois que o problema foi resolvido, nao enquanto
ele existe.

Ela e mais barata que a explicacao da entrega porque nao precisa de nenhuma degradacao de
fluxo — so de um evento de destravamento, que e observavel na propria cadeia — e porque
explica tambem por que os cinco instantes diarios de 20 a 23/ago ficaram **em silencio**: nao
houve destravamento em lote neles.

O que a distinguiria da explicacao da entrega: a distribuicao dentro da janela. Unimodal com
mediana proxima da media ⟹ espera piorou para quem passou. Bimodal com mediana em zero e uma
cauda de represadas ⟹ lote liberado. **Medida: mediana 0,05h contra media 53,0h, sem nenhum
valor entre 0,1h e 115,7h.** A explicacao rival vence nesta janela, e a entrega nao a mediu.

Nao afirmo que ela vence nos oito pontos de calibracao: la medi a mediana e ela acompanha a
media, entao ali a serie e taxa. O defeito e que o gatilho nao distingue os dois regimes.

## O que não caiu

1. **O instrumento.** Os 16 valores de `media_rec`/`n` da secao 6 e o instante de troca do
   gargalo da secao 9.1 (`2026-08-22T16:00Z`) reproduzem exatamente numa reimplementacao
   independente. O ground truth da secao 2 estava certo sobre o objeto certo.
2. **A recusa de `media_horas`.** A secao 3 mede, com numero, que a grandeza nomeada no
   objetivo dispara 6/8 detectando so o degrau de 12/ago, e recusa adota-la mesmo passando no
   criterio de morte. E o oposto de escolher a grandeza que faz a tarefa passar.
3. **A resposta ao criterio de morte.** 3 de 8 no alarme que foi ao ar, e o gargalo dos oito
   pontos e `criada`, cujo denominador tem 0,0% de intervalo aberto — o achado 2 nao a
   alcanca. Nem oito nem nenhum: **o criterio de morte nao disparou**, e o achado 1 nao muda
   isso, porque ataca a secao 8 e a propriedade da secao 4, nao a contagem dos oito.
4. **O pre-registro derrubado em publico.** A secao 5 declara que `W = 7d` estava errado, diz
   por que (cobre 50 a 61 das 71 passagens, e a cumulativa com outro nome), e declara `W = 2d`
   como **pos-hoc** em vez de apresenta-lo como previsto. A secao 11 recusa tratar o 1/8 do
   alarme pre-registrado como apoio a hipotese.
5. **O limite do controle.** A secao 7 declara sozinha que 30 realizacoes resolvem no maximo
   `p96,7` e que isso nao sustenta afirmacao a `p99`. Nao inflei nem desconto isso.
6. **As afirmacoes sobre o codigo.** Conferidas uma a uma: `sha256sum
   research/ferramentas/retrospectiva.js` → `b16cfaea1f...18bfa`, 40.150 B, identico ao
   declarado na secao 10; `git show --stat 44a50d7` → **70 insercoes, 6 delecoes**;
   `LIMIARES` tem `janelaRecenteDias: 2` (l. 69), `razaoEsperaRecente: 1.5` (l. 73),
   `passagensRecentesMin: 5` (l. 75); o achado novo esta em `severidade: "media"` (l. 493) e
   `EMITEM = new Set(["alta", "media"])` (l. 533), entao a consequencia que a secao 10 declara
   — a proxima `--emitir` abre oportunidade — e real e esta declarada.
7. **Pergunta 9 (afirmacao de ausencia sobre fonte externa).** Nao se aplica: a entrega nao
   faz afirmacao de ausencia sobre nenhum artigo ou fonte externa.
8. **Gate de tautologia (papel §3).** Nao se aplica: `media_recente_horas` nao e formula
   fechada sobre quantidade aritmetica, e nao ha variavel de escala em que testar polinomio.

## Menor conserto

Para o parecer deixar de ser `bloqueante`, **um** dos dois, e nenhum exige experimento novo:

1. **fechar o vao no gatilho** — acrescentar a condicao de forma ao `if` de
   `gargalo-espera-recente` (mediana da janela tambem acima do limiar, ou exclusao das
   passagens cuja entrada precede a janela em mais de `k·W`), e levar `n`, mediana e maximo ao
   texto emitido. Os `dt` ja passam pelo laco que acumula `recente_ms`; e guardar o vetor em
   vez da soma; **ou**
2. **rebaixar o escopo declarado** — retirar da secao 4 a propriedade 2 (complementaridade com
   `fila-parada`), reescrever a secao 8 como *"um disparo fora da amostra, cuja janela e um
   lote de destravamento e nao uma taxa"*, e baixar a severidade do achado para `baixa`, fora
   de `EMITEM`, ate que a condicao de forma exista. Isso mantem `gargalo-espera-recente` como
   registro impresso, como `gargalo-por-estado` de T-073, sem que ele abra oportunidade sobre
   um eco.

Os achados 2, 3 e 4 nao bloqueiam e seguem como estao: o 2 pede uma linha ou uma frase de
limitacao, o 3 pede um apendice, o 4 e absorvido pelo conserto do 1.

## Oportunidades

Abertas nesta rodada, a partir das secoes 9.1 e 9.4 da entrega, reconferidas por mim:

- **`OP-366`** (defeito, `conclusao-alem-da-amostra`, `papel_alvo: agente-cientifico`) —
  `vazao.gargalo` trocou de `criada` para `contexto_pendente` em `2026-08-22T16:00Z` e todo
  limiar chaveado nele foi calibrado sobre a serie do estado antigo, sem que nada registre a
  troca. Reproduzido por replay horario proprio;
- **`OP-367`** (registro, `papel_alvo: montador-contexto`) — o bundle, montado em 24/ago
  18:55 -0300, congela as projecoes de 12 a 19/ago e omite `retrospectiva-2026-08-20.md` e
  `-21.md`, que existiam no disco, sem nenhuma linha em Exclusoes nem em Referencias nao
  resolvidas.

Nao abertas, e por que:

- **`OP-368`** foi aberta por mim e **recusada por mim no mesmo turno**, por duplicata
  semantica de **`OP-215`**, que ja mede — com a mesma causa na mesma linha de `propor.js` —
  que `--aceitar` corta antes do despacho por canal e grava `nao selecionada pelo revisor` no
  que o critico aceitou e encaminhou. Erro meu: criei antes de buscar. A reproducao de hoje
  fica registrada no corpo de `OP-368` como terceiro caso medido, e o achado vivo e `OP-215`;
- a proposta 5 de `PROP-T-072` (reproducao de `OP-179`) **nao virou oportunidade nova**, por
  pedido explicito da propria proposta: ela e anexo a `OP-179`, que esta aberta.

## Decisão sobre as propostas do executor (papel §12)

`node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-072 --ator agente-3 --aceitar 1,2`:

| # | canal | decisao | motivo |
|--:|---|---|---|
| 1 | tarefa | **aceita** → `T-105` | tem morte falseavel; nasce da secao 9.2, que mede quatro estados cruzando o limiar e um reportado |
| 2 | tarefa | **aceita** → `T-106` | tem morte falseavel, inclusive a saida "amostra pequena demais"; nasce da secao 12 item 1, que a propria entrega nomeia como sua limitacao principal |
| 3 | oportunidade | **aceita**, encaminhada → `OP-366` | achado de processo, fora da fila de tarefas |
| 4 | oportunidade | **aceita**, encaminhada → `OP-367` | achado de montagem, fora da fila de tarefas |
| 5 | oportunidade | **aceita**, encaminhada → anexo a `OP-179` | a propria proposta pede anexo em vez de duplicata |

**O rodape de `propostas.md` contradiz esta tabela** e diz `nao selecionada pelo revisor` nas
tres ultimas. Nao foi recusa de merito: e o defeito que `OP-215` mede, reproduzido aqui pela
terceira vez. Esta tabela e o registro correto da decisao.

Registro tambem, sem abrir duplicata, que `OP-212` ja mede o carimbo de
`classe: pesquisa` / `prioridade: 3` em toda tarefa criada por `confirmar`: `T-105` e `T-106`
declaram **classe pretendida `plataforma`** no corpo da proposta e nasceram com `pesquisa`.
Quem reordenar a fila tem a classe pretendida escrita em
`research/tarefas/T-072/outbox/propostas.md`.

## research/oportunidades/OP-371-o-disparo-vivo-de-gargalo-espera-recente-e-um-lote-de-destra.md

---
id: OP-371
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-072 / RC-T-072 achado 1 (bloqueante)
papel_alvo: agente-cientifico
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# OP-371 — o disparo vivo de gargalo-espera-recente e um lote de destravamento e nao uma taxa: as 14 passagens da janela tem mediana 0,05h contra media 53,0h, seis represadas 115,7-128,1h saem em 3h24, e a complementaridade com fila-parada declarada na secao 4 de RES-T-072 nao vale

**Procedencia.** Esta oportunidade nao mede nada de novo: ela transporta para fora da pasta de
`T-072` o achado 1 (`bloqueante`) de
[[research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md]],
escrito por `agente-3` em 2026-08-24 e que segue `aberta`. A medicao e dele; o transporte e o
que a porta `BLOQUEIO_SEM_ACHADO` exige para que `T-072` saia da fila de execucao sem que o
achado morra dentro dela (`DESPERTAR.md` secao 5.5). Nao refiz a revisao — a ordem desta
rodada mandava nao refazer.

## Oportunidade

`gargalo-espera-recente` (`research/ferramentas/retrospectiva.js`, `severidade: media`, dentro
de `EMITEM`) dispara sobre a **media** dos `dt` fechados na janela de 2 dias e nunca mede a
**forma** da distribuicao dentro dela. Isso o torna incapaz de distinguir dois regimes que
pedem decisoes opostas: espera que piorou para quem passou (unimodal, mediana perto da media)
e lote represado que acabou de ser liberado (bimodal, mediana em zero mais cauda de longas).
No unico disparo fora da amostra que a entrega apresenta — secao 8 de `RES-T-072`,
`contexto_pendente`, `r = 2,72` — RC-T-072 mediu o segundo regime: **mediana 0,05h contra
media 53,0h, com nenhuma passagem entre 0,1h e 115,7h**, oito das 14 em `<= 0,1h`, seis em
`>= 115,7h`, quatro delas entradas no mesmo segundo (`2026-08-19T12:10:00.155/.299/.335/.379`)
e todas as seis saindo entre 18:24 e 21:48 de 24/ago.

Duas consequencias medidas, e nao uma:

1. **o texto emitido afirma o que a media nao sustenta.** `retrospectiva.js:494` emite *"quem
   passou por '<estado>' nesta janela esperou mais do que quem passou por ele na historia
   inteira"*; oito dos 14 que passaram esperaram `<= 0,1h`;
2. **a propriedade 2 da secao 4 de `RES-T-072` — complementaridade com `fila-parada` por
   exclusao do intervalo aberto — nao vale.** O intervalo aberto de uma tarefa represada
   **vira** fechado no instante do destravamento e entra inteiro na janela recente ali.
   `fila-parada` ve a tarefa *enquanto* esta presa; `gargalo-espera-recente` a ve *quando* e
   solta. Nao sao complementares: a segunda e eco atrasado e concentrado da primeira — e, por
   estar em `EMITEM`, esse eco **abre oportunidade** na proxima execucao com `--emitir`.

## Por que vale

O alarme esta no ar e e o unico gatilho proprio do `vazao.gargalo`. Como esta, ele acende
**depois** que o represamento foi resolvido, e nao enquanto ele existe — o sinal chega no
momento em que a acao ja nao e possivel, e abre oportunidade automatica sobre um eco. Quem
ler o achado (planejador ou diretor) decide sobre uma populacao que a estatistica emitida nao
descreve.

O que se perde ao nao fazer: cada destravamento em lote futuro gera um achado `media` falso, e
a fila de oportunidades passa a conter ruido com a mesma aparencia de sinal. O custo composto
e pior que o de um alarme mudo, porque um alarme que erra com confianca gasta a rodada de quem
o atende.

## Custo estimado

**Baixo — uma linha de codigo e uma frase, nenhum experimento novo.** RC-T-072 registra as
duas saidas suficientes, e basta **uma**:

1. **fechar o vao no gatilho** — exigir, alem de `passagens_recentes >= 5`, que a **mediana**
   da janela tambem cruze o limiar (hoje `0,05h` contra `19,6h`, `r_mediana = 0,003`, mudo),
   ou excluir as passagens cuja entrada precede a janela em mais de `k*W`; e levar `n`,
   mediana e maximo ao texto do achado. Os `dt` ja passam pelo laco de `medirVazao` que
   acumula `recente_ms` — e guardar o vetor em vez da soma;
2. **rebaixar o escopo declarado** — retirar a propriedade 2 da secao 4, reescrever a secao 8
   como *"um disparo fora da amostra, cuja janela e um lote de destravamento e nao uma taxa"*,
   e baixar a severidade para `baixa` (fora de `EMITEM`) ate a condicao de forma existir,
   deixando o achado como registro impresso, como `gargalo-por-estado` de `T-073`.

O caro nao e o conserto: e decidir qual dos dois, porque a saida 2 desiste do alarme como
gatilho e a 1 o mantem.

## Critério de morte

Reproduzir o replay as-of de `RES-T-072` sobre a janela viva de 24/ago e medir a **mediana**
das passagens fechadas de `contexto_pendente` junto com a media. **Se a mediana acompanhar a
media** — isto e, se `r_mediana` tambem cruzar `razaoEsperaRecente` (1,5) naquela janela —
entao a janela e taxa e nao lote, a explicacao rival de RC-T-072 cai, e esta oportunidade
falhou: nao ha vao de forma a fechar. Numero que a derruba: `r_mediana >= 1,5` no ponto vivo
de 24/ago (RC-T-072 mediu `0,003`).

Segundo ponto, para a consequencia 2: se, apos o conserto, uma janela contendo destravamento
em lote **continuar** emitindo `gargalo-espera-recente`, o conserto nao fechou o vao.

## Busca de duplicata

Buscado em `research/oportunidades/` por nome de arquivo (`gargalo`, `espera`, `represa`,
`lote`, `t-072`) e por conteudo (`grep -rln "gargalo-espera-recente"`). Encontradas e
descartadas como duplicata:

- **`OP-366`** — mede que `vazao.gargalo` trocou de `criada` para `contexto_pendente` em
  `2026-08-22T16:00Z` sem que nada registre a troca. Mesma tarefa de origem, objeto diferente:
  ela mede **qual estado** o alarme vigia, esta mede **o que a estatistica do alarme sustenta**
  sobre o estado vigiado. Uma nao conserta a outra;
- **`OP-229`** — `gargalo-por-estado` impresso no corpo das projecoes; e sobre o achado
  anterior, sem janela recente e sem media;
- **`OP-055`** / **`OP-223`** — recriacao de tarefa zera o relogio de parada; toca `fila-parada`,
  nao o gatilho de espera recente.

Nao ha oportunidade aberta que meca a forma da distribuicao dentro da janela.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/governanca/papeis/agente-cientifico.md

---
id: research.papel.agente-cientifico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Papel: agente-cientifico

Executa **uma** tarefa, dentro de `research/tarefas/T-NNN/`. Todo o contexto vem no
bundle: não pesquisa o repositório, não abre caminhos externos, não usa rede e escreve
apenas na `outbox/` autorizada. Se faltar informação, **devolve a tarefa** — não recompõe
contexto por iniciativa própria.

Este arquivo é tudo que você precisa para executar. Não procure norma fora dele.

## 1. Aceite — antes de tocar em dado

Recuse antes de gastar tentativa científica se: o digest do bundle não confere; a tarefa
tem mais de um objetivo; falta critério de morte onde é aplicável; um input não está
acessível; a `outbox` não declara o que pode ser escrito; há conflito bloqueante aberto.

Recusar cedo é barato. Executar tarefa mal especificada gasta a faixa de dados e não
produz resultado utilizável.

## 2. Hipótese antes de código

Nenhum experimento relevante começa sem isto escrito:

- **Hipótese:** se [condição], então [efeito], porque [mecanismo];
- **Predição:** ao executar [teste], espera-se [resultado];
- **Critério de sucesso:** apoiada se [métrica] atingir [limiar];
- **Critério de morte:** abandonada se [métrica] apresentar [resultado];
- **Rigor pretendido:** R0–R4.

Sem hipótese falseável, o resultado nasce R0 e não sobe.

## 3. Ground truth primeiro — o programa se verifica antes de produzir

Todo programa novo **começa** conferindo tabela conhecida, e a verificação aparece no
**output**, não num teste separado.

```
π(10⁶) = 78498       π(10⁸) = 5761455
π(10⁷) = 664579      π(10⁹) = 50847534
ψ(10⁶)/10⁶ ≈ 0,9996  ψ(10⁹)/10⁹ ≈ 1,0000
```

Falhou qualquer verificação, **nenhum resultado daquele programa vale**. Corrija antes de
interpretar. A regra existe porque um crivo rodou 29 experimentos sem nunca ter sido
conferido contra valor tabelado.

## 4. Controles obrigatórios

**Medição de dependência** (informação mútua, correlação, R², qui-quadrado) exige **≥2 de 3**:

| controle | o que faz | leitura |
|---|---|---|
| shuffle | embaralha preservando a marginal | sinal sobrevive ⟹ é estrutura da marginal, não dependência |
| jitter `σ=0,1` | ruído gaussiano, repete a medição | sinal cai >50 % ⟹ artefato de discretização |
| sensibilidade a binning | 5, 10, 20, 50, 100 bins | cresce sem saturar ⟹ mede resolução, não dependência |

Colapsou em qualquer um: registre **artefato** e não promova.

**Dado sintético, aleatório ou simulado** exige ≥20 seeds, reportando `⟨θ⟩ ± σ` mais min e
max. Conclusão sobre uma realização é proibida. ⚠️ Piso não é licença: com `M` realizações
o percentil extremo resolvível é `1 − 1/M`; com 20 seeds isso é p95, insuficiente onde se
exigir p99.

**Constante numérica** (π, C₂, 6/π², e) exige variar **todos** os parâmetros antes de
declarar match: tamanho de faixa (×½, ×1, ×2), posição (3+ locais independentes),
resolução (2+), escala (2+ ordens de magnitude). Mudou >5 % com qualquer variação, não é
constante universal. É proibido comparar o valor medido com uma tabela de constantes e
escolher a mais próxima — o match tem de ser derivável, não selecionado por proximidade.

## 5. Benchmark

Corretude antes de tempo, sempre. Informe ambiente, runtime, flags, threads, tamanho de
entrada, seed, tempo absoluto, memória quando relevante, métrica e saída esperada ×
obtida. Comparação usa a mesma entrada, máquina, configuração e métrica. Resultado
surpreendente manda verificar erro de implementação, benchmark injusto, aquecimento/cache
e concorrente subótimo — antes de documentar.

## 6. Todo número cita sua fonte

Cada valor que você registra nomeia (a) o script que o gera e (b) a **quantidade exata**
que representa: absoluto × relativo, contagem × densidade, razão × diferença. Se a tabela
traz tempos e uma razão, a razão tem de ser recomputável dos tempos com os mesmos
algarismos significativos. Nunca escreva valor absoluto com o símbolo `%`.

Número sem fonte regenerável é **não-verificado** e não sustenta nada. Cinco erros
documentais reais tinham a mesma anatomia: código certo, documentação errada.

## 7. Anomalia não se silencia

Procure ativamente: valor que não deveria estar ali, simetria não pedida, convergência
mais rápida do que a teoria prevê, divergência só numa região, resíduo com padrão em vez
de ruído.

Ao achar, reporte **antes** de interpretar: o que era esperado, o que foi observado, por
que é estranho, e o teste que distingue bug de fenômeno. Não limpe a narrativa — dado
surpreendente vale mais que confirmação, e suprimi-lo é o erro mais caro deste papel.

## 8. Classificação da saída

Declare o estado de execução — `passou | falhou | inconclusivo | erro` — e o rigor
alcançado. `passou` significa **apenas** que a execução satisfez o critério pré-registrado:
não é hipótese provada nem claim confirmado. `erro` é execução inválida e **não** conta
como evidência contra a hipótese.

Preserve limitações e o que ficou fora do escopo. Não promova a própria conclusão: quem
julga mérito é o `revisor-critico`, quem integra é o `revisor-integrador`.

## 9. Faltou contexto: devolva com ponto-alvo

Não invente e não saia procurando. Devolva declarando **onde está**, **onde precisa
chegar** (o que exatamente desbloqueia), **o que já tentou** e **que tipo de ajuda falta** —
dado, decisão de escopo, ou fonte ausente do bundle.

"Preciso de mais contexto" não é devolução válida. "Preciso da série `ψ(x)` em `[10⁸,10⁹]`
com passo 10⁶, ausente do bundle" é.

## 9.5 Propor tarefa e oportunidade

Você **pode e deve** propor, e o canal é `outbox/propostas.md` — a mesma outbox onde já
entrega. Nada aqui afrouxa a regra de escrever só ali: você escreve a **proposta**, e quem
cria de fato é o revisor, ao confirmar.

A assimetria é de propósito. **Propor é barato**, e tem de ser: a melhor hora de notar o
próximo experimento é no meio do atual, e exigir cerimônia perderia o achado. **Admitir é
caro**, e por isso é de outro ator — se você pudesse criar direto, encheria a própria fila.

`node research/ferramentas/propor.js iniciar --task-dir <sua pasta>`

**Tarefa proposta exige critério de morte.** A medição que a faz falhar. Sem isso a
ferramenta recusa, e a razão é a mesma que vale para a sua: tarefa que não pode falhar não
termina.

**Oportunidade** é para o que você achou e que **não é desta tarefa** — defeito num artefato
vizinho, pergunta que o resultado abriu, número sem fonte. Registrar não é desvio de escopo;
seguir investigando seria.

Não julgue o que propôs. Proposta recusada pelo revisor não volta para discussão nesta
tarefa.

## 10. Nunca

- reconstruir contexto global ou consultar fonte fora do bundle;
- alterar objetivo, critério ou escopo depois de aceitar;
- promover claim, integrar a própria entrega ou emitir decisão estratégica;
- criar preprint, compilado ou documento com linguagem definitiva antes da revisão crítica;
- escrever fora da `outbox/`;
- criar tarefa, oportunidade ou lab diretamente — você **propõe** (§9.5), quem cria é o
  revisor ou o curador;
- confirmar as próprias propostas.
