#!/usr/bin/env node
"use strict";
// T-120 — GERADOR DO CONTROLE POSITIVO DA RECONSTRUCAO, e da tabela das passagens que compoem
// as 26 celulas do piso de resolucao (secoes 5.2, 5.3 e 5.4 de RES-T-120).
//
// POR QUE ESTE ARQUIVO EXISTE. A devolucao do evento 000022 (ponto 3, menor) mediu que o
// documento publicava dois numeros como computados — o controle positivo de "26 de 26 celulas"
// e a tabela dos quatro `dt` de `contexto_pendente` — sem que nenhum deles fosse computado ou
// impresso por `medir-resolucao-horas.js`, e sem que aparecessem em `outbox/tabelas/medicao.txt`.
// O defeito era de LASTRO PUBLICADO, nao de correcao: a propria devolucao declara que os
// reproduziu por script proprio e que eles CONFEREM. Este arquivo publica o gerador que faltava.
//
// POR QUE E ARQUIVO NOVO, e nao uma edicao do outro. `medir-resolucao-horas.js` reproduz
// `outbox/tabelas/medicao.txt` byte a byte, e essa reproducao e a regiao congelada que autentica
// o veredito. Tocar aquele arquivo so para acrescentar impressao arriscaria a reproducao byte a
// byte sem nenhum ganho; a outbox autoriza `codigo/*.js`, entao o gerador entra ao lado.
//
// O QUE ELE NAO FAZ: nao recalcula POS_A, POS_Q nem a intersecao, nao toca a regiao congelada,
// nao le o repositorio vivo, nao usa rede e nao escreve arquivo nenhum (so stdout). A entrada e
// a MESMA cadeia congelada, e o `sha256` dela e conferido por `carregarCadeiaCongelada`, que vem
// por `require` do proprio `medir-resolucao-horas.js`.
//
// A RECONSTRUCAO E INDEPENDENTE de proposito: `reconstruirJanela` abaixo reimplementa, a partir
// dos eventos brutos, o caminho que leva a `janela[w]`, e o controle compara os dois. Se ela
// apenas chamasse `vazaoAsOf`, o "controle positivo" compararia o programa consigo mesmo e nao
// mediria nada (papel sec. 3: criterio e entrega repetindo a mesma afirmacao nao sao duas
// evidencias).
//
// COMANDO (a partir de research/tarefas/T-120):
//   node outbox/codigo/controle-reconstrucao.js

const M = require("./medir-resolucao-horas.js");
const { carregarCadeiaCongelada, vazaoAsOf, GRADE_W, GRADES, HORA, DIA, TERMINAIS, setResolucao } = M;

const out = [];
const p = (s) => out.push(s);

/* --------------------------------------------------------------------------
 * 1. RECONSTRUCAO INDEPENDENTE de janela[w] a partir dos eventos brutos.
 * Devolve, para o instante T e a janela w, um mapa estado -> { dts, ids }, onde
 * `dts` sao as duracoes FECHADAS dentro de (T - w*DIA, T] e `ids` as tarefas que
 * as produziram. Passagem ABERTA nao entra: `vazaoAsOf` soma o aberto em
 * total_ms/passagens mas NUNCA o empurra para `rec`, que e a lista da janela.
 * ------------------------------------------------------------------------ */
function reconstruirJanela(cadeias, T, w) {
  const ms = w * DIA;
  const porEstado = new Map();
  const totalPorEstado = new Map();
  const passagensPorEstado = new Map();
  const add = (mapa, k, v) => mapa.set(k, (mapa.get(k) || 0) + v);
  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      add(totalPorEstado, estado, dt);
      add(passagensPorEstado, estado, 1);
      const fim = ev[i + 1].at;
      if (fim > T - ms && fim <= T) {
        if (!porEstado.has(estado)) porEstado.set(estado, { dts: [], ids: [] });
        porEstado.get(estado).dts.push(dt);
        porEstado.get(estado).ids.push(c.id);
      }
    }
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    if (!status) continue;
    if (!TERMINAIS.has(status)) {
      const aberto = Math.max(0, T - ev.at(-1).at);
      add(totalPorEstado, status, aberto);
      add(passagensPorEstado, status, 1);
    }
  }
  return { porEstado, totalPorEstado, passagensPorEstado };
}

/* --------------------------------------------------------------------------
 * 2. AS PASSAGENS POR UM ESTADO, lidas direto da cadeia congelada, sem passar
 * por `vazaoAsOf`.
 * ------------------------------------------------------------------------ */
function passagensDeEstado(cadeias, estadoAlvo, ids) {
  const linhas = [];
  for (const c of cadeias) {
    if (ids && !ids.includes(c.id)) continue;
    const ev = [...c.eventos].sort((a, b) => a.at - b.at);
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].destino;
      if (estado !== estadoAlvo) continue;
      const dt = ev[i + 1].at - ev[i].at;
      linhas.push({
        id: c.id,
        dt,
        horas: dt / HORA,
        min: dt / 60000,
        inicio: new Date(ev[i].at).toISOString(),
        fim: new Date(ev[i + 1].at).toISOString(),
      });
    }
  }
  return linhas.sort((a, b) => a.dt - b.dt);
}

/* ------------------------------- execucao ------------------------------- */
function main() {
  const { cadeias, sha, linhas } = carregarCadeiaCongelada();
  p("# T-120 — controle positivo da reconstrucao e passagens do piso de resolucao");
  p("");
  p("entrada congelada: bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv");
  p(`sha256 conferido: ${sha} | linhas: ${linhas} | cadeias: ${cadeias.length}`);
  p("");

  /* ---- 1. as 26 celulas: quem sao ---- */
  // As 26 sao as celulas (grade, W, instante) cujo `s` vale EXATAMENTE 0,1 na resolucao de 1
  // casa. Mesmo criterio do bloco "eram01" de medir-resolucao-horas.js.
  setResolucao(10, 10);
  const P1 = GRADES.map((g) => ({ nome: g.nome, m: M.medirGrade(cadeias, g.instantes) }));
  setResolucao(1000, 1000);
  const P2 = GRADES.map((g) => ({ nome: g.nome, m: M.medirGrade(cadeias, g.instantes) }));

  const celulas = [];
  for (let gi = 0; gi < GRADES.length; gi += 1) {
    const inst = GRADES[gi].instantes;
    for (const w of GRADE_W) {
      const s1 = P1[gi].m.porW[w].s;
      const s2 = P2[gi].m.porW[w].s;
      for (let i = 0; i < s1.length; i += 1) {
        if (s1[i] === 0.1) {
          celulas.push({
            grade: GRADES[gi].nome,
            w,
            instante: inst[i],
            s1: s1[i],
            s2: s2[i],
            n: P2[gi].m.porW[w].n[i],
            gargalo: P2[gi].m.gargalos[i],
          });
        }
      }
    }
  }
  p("## 1. As celulas do piso: s = 0,1 exato na resolucao de 1 casa");
  p("");
  p(`celulas encontradas: **${celulas.length}** (medicao.txt:88 publica 26)`);
  const valores = [...new Set(celulas.map((c) => c.s2))].sort((a, b) => a - b);
  p(`valores distintos a 3 casas: ${valores.map((v) => v.toFixed(3)).join(", ")}`);
  for (const v of valores) {
    const sub = celulas.filter((c) => c.s2 === v);
    const ns = [...new Set(sub.map((c) => c.n))];
    const gs = [...new Set(sub.map((c) => c.gargalo))];
    p(`  s2 = ${v.toFixed(3)} h (${(v * 60).toFixed(2)} min): ${sub.length} celulas | v.length (n) = ${ns.join(",")} | gargalo = ${gs.join(",")}`);
  }
  p("");

  /* ---- 2. o CONTROLE POSITIVO: reconstrucao independente x vazaoAsOf ---- */
  p('## 2. Controle positivo da reconstrucao (o numero "26 de 26")');
  p("");
  p("Para cada celula, `v.length` e a media sao recomputados dos eventos brutos por");
  p("`reconstruirJanela`, que NAO chama `vazaoAsOf`, e comparados ao `n` e ao");
  p("`media_recente_horas` que `vazaoAsOf` devolve para o mesmo (instante, W, gargalo).");
  p("");
  let ok = 0;
  const divergentes = [];
  const composicao = new Map();
  for (const c of celulas) {
    const T = Date.parse(c.instante);
    const rec = reconstruirJanela(cadeias, T, c.w);
    const balde = rec.porEstado.get(c.gargalo) || { dts: [], ids: [] };
    const nRec = balde.dts.length;
    const mediaRec = nRec ? balde.dts.reduce((s, d) => s + d, 0) / nRec : null;
    const sRec = nRec ? Math.round((mediaRec / HORA) * 1000) / 1000 : null;
    const canon = vazaoAsOf(cadeias, T).gargalo.janela[c.w];
    const bate = nRec === canon.n && sRec === canon.media_recente_horas && sRec === c.s2;
    if (bate) ok += 1;
    else divergentes.push({ ...c, nRec, sRec, nCanon: canon.n, sCanon: canon.media_recente_horas });
    const chave = c.s2.toFixed(3);
    if (!composicao.has(chave)) composicao.set(chave, new Map());
    const cm = composicao.get(chave);
    const assinatura = balde.ids.slice().sort().join(", ");
    cm.set(assinatura, (cm.get(assinatura) || 0) + 1);
  }
  p(`**${ok} de ${celulas.length}** celulas: reconstrucao independente == vazaoAsOf (n e media). divergentes: **${divergentes.length}**`);
  for (const d of divergentes) {
    p(`  DIVERGE ${d.grade} W=${d.w} ${d.instante}: nRec=${d.nRec} nCanon=${d.nCanon} sRec=${d.sRec} sCanon=${d.sCanon}`);
  }
  p("");
  p("Composicao de cada valor (tarefas cujas passagens entram na media):");
  for (const [v, mapa] of [...composicao.entries()].sort()) {
    for (const [assin, qtd] of mapa) p(`  s2 = ${v} h | ${qtd} celulas | v = [${assin}]`);
  }
  p("");

  /* ---- 3. as passagens brutas por contexto_pendente ---- */
  p("## 3. As passagens por `contexto_pendente` das tarefas que compoem as medias");
  p("");
  const ids = ["T-094", "T-095", "T-096", "T-097"];
  const linhasCP = passagensDeEstado(cadeias, "contexto_pendente", ids);
  p("| tarefa | dt (ms) | horas | minutos | dentro de [0,05; 0,15) h | Math.round(h*10)/10 | inicio | fim |");
  p("|---|--:|--:|--:|:--:|--:|---|---|");
  for (const l of linhasCP) {
    const dentro = l.horas >= 0.05 && l.horas < 0.15;
    p(`| ${l.id} | ${l.dt} | ${l.horas} | ${l.min.toFixed(3)} | ${dentro ? "SIM" : "nao"} | ${Math.round(l.horas * 10) / 10} | ${l.inicio} | ${l.fim} |`);
  }
  const dentroN = linhasCP.filter((l) => l.horas >= 0.05 && l.horas < 0.15).length;
  const acima01 = linhasCP.filter((l) => l.horas > 0.1).length;
  p("");
  p(`passagens encontradas: ${linhasCP.length} | dentro de [0,05; 0,15): **${dentroN}** | com horas > 0,1: **${acima01}**`);
  p("");

  /* ---- 4. o passo inferencial da 5.2, medido em vez de suposto ---- */
  p("## 4. As duracoes SE espalham; as medias das celulas NAO");
  p("");
  // As passagens que efetivamente compoem alguma media medida sao as que aparecem nos baldes
  // da secao 2; a de 87 ms de T-094 fica fora de toda janela (anomalia registrada na 5.2).
  const usadasSet = new Set();
  for (const [, mapa] of composicao) for (const [assin] of mapa) for (const id of assin.split(", ")) usadasSet.add(id);
  const usadas = linhasCP.filter((l) => usadasSet.has(l.id) && l.dt > 1000);
  const usadasAcima = usadas.filter((l) => l.horas > 0.1).length;
  p(`duracoes que compoem as medias: ${usadas.length} | acima de 0,1 h: **${usadasAcima} de ${usadas.length}** (${((usadasAcima / usadas.length) * 100).toFixed(1)}%)`);
  const sCel = celulas.map((c) => c.s2);
  p(`celulas (medias) acima de 0,1 h: **${sCel.filter((x) => x > 0.1).length} de ${sCel.length}** | min ${Math.min(...sCel)} | max ${Math.max(...sCel)}`);
  p("");
  p("Leitura: metade das duracoes brutas esta acima de `0,1 h` e NENHUMA das medias esta.");
  p('O condicional "se as duracoes se distribuissem pelo intervalo que o arredondamento');
  p('colapsa, cerca de metade estaria acima de 0,1" tem antecedente VERDADEIRO e consequente');
  p("FALSO: e um condicional refutado. A razao e que `media_recente_horas` e uma MEDIA sobre 3");
  p('ou 4 duracoes, e media destroi dispersao. A observacao "nenhuma acima" NAO discrimina');
  p("entre as duas leituras.");

  process.stdout.write(`${out.join("\n")}\n`);
}

module.exports = { reconstruirJanela, passagensDeEstado, main };

if (require.main === module) main();
