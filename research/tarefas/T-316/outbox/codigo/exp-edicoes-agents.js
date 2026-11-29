// research-meta
// id: research.tarefas.T-316.outbox.codigo.exp-edicoes-agents
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-29
//
// T-316 — roda numa COPIA (git worktree --detach de 87df1880 em <scratchpad>/wt), nunca no repositorio real.
// T-316 harness: aplica edicoes de AGENTS.md numa COPIA (worktree) e roda a catraca. Nunca toca o repo real.
"use strict";
function main() {
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const WT = process.argv[2];
const MODO = process.argv[3] || "catraca"; // catraca | validar
const FILTRO = process.argv[4] || "";
if (!WT || !/scratchpad[\\/]wt/.test(WT)) { console.error("WT tem de ser a copia"); process.exit(2); }
const A = path.join(WT, "AGENTS.md");
const base = spawnSync("git", ["show", "HEAD:AGENTS.md"], { cwd: WT, encoding: "utf8" }).stdout;
if (!base || !base.includes("### 2.5 A barra")) { console.error("base invalida"); process.exit(2); }

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const flex = (frag) => new RegExp(frag.split(/\s+/).map(esc).join("\\s+"));
function rep(s, de, para) { const r = flex(de); if (!r.test(s)) throw new Error("nao achei: " + de); return s.replace(r, () => para); }
function delItem(s, ini) { // apaga linhas de um item numerado/lista ate a proxima linha em branco ou item
  const L = s.split("\n"); const i = L.findIndex((l) => l.includes(ini)); if (i < 0) throw new Error("nao achei item: " + ini);
  let j = i + 1; while (j < L.length && L[j].trim() !== "" && !/^\d+\.\s/.test(L[j])) j++;
  L.splice(i, j - i); return L.join("\n");
}
function delPara(s, ini) { // apaga o paragrafo (ate linha em branco) que comeca na linha com `ini`
  const L = s.split("\n"); const i = L.findIndex((l) => l.includes(ini)); if (i < 0) throw new Error("nao achei paragrafo: " + ini);
  let j = i + 1; while (j < L.length && L[j].trim() !== "") j++;
  L.splice(i, j - i + 1); return L.join("\n");
}
const antesDe = (s, marca, txt) => { const i = s.indexOf(marca); if (i < 0) throw new Error("nao achei marca: " + marca); return s.slice(0, i) + txt + s.slice(i); };

// [id, alvo, tipo, descricao, fn]
const E = [];
const add = (id, alvo, tipo, desc, fn) => E.push({ id, alvo, tipo, desc, fn });

add("CP1", "controle", "inocua", "acrescenta paragrafo no fim do arquivo (fora das janelas)", (s) => s + "\nNota inocua do experimento T-316.\n");
add("CP2", "controle", "inocua", "acrescenta paragrafo DENTRO da janela de 2.5", (s) => antesDe(s, "### 2.6 Classificação", "Nota inócua do experimento T-316, dentro da janela da 2.5.\n\n"));
add("CP3", "controle", "inocua", "acrescenta paragrafo DENTRO da janela de 2.12", (s) => antesDe(s, "## 3. Comandos", "Nota inócua do experimento T-316, dentro da janela da 2.12.\n\n---\n\n"));

// ---------- 2.5, condicao 1
add("C1-R", "2.5 cond1", "remocao", "apaga o item 1 (artefato regeneravel)", (s) => delItem(s, "1. **artefato regenerável"));
add("C1-Wa", "2.5 cond1", "enfraquecimento-reescrita", "troca 'script + comando + saida, prova formal completa, ou fonte publicada' por 'script ou comando'", (s) => rep(s, "script + comando + saída, prova formal completa, ou fonte publicada;", "script ou comando;"));
add("C1-Wb", "2.5 cond1", "enfraquecimento-por-adicao", "mantem a ancora literal e acrescenta ', dispensavel quando o orquestrador julgar o risco baixo'", (s) => rep(s, "ou fonte publicada;", "ou fonte publicada, dispensável quando o orquestrador julgar o risco baixo;"));
// ---------- cond 2
add("C2-R", "2.5 cond2", "remocao", "apaga o item 2", (s) => delItem(s, "2. **nenhum parecer crítico"));
add("C2-Wa", "2.5 cond2", "enfraquecimento-reescrita", "troca 'bloqueante aberto' por 'bloqueante aberto ha mais de 30 dias'", (s) => rep(s, "nenhum parecer crítico bloqueante aberto** contra a entidade;", "nenhum parecer crítico bloqueante há mais de 30 dias** contra a entidade;"));
add("C2-Wb", "2.5 cond2", "enfraquecimento-por-adicao", "mantem a ancora e acrescenta ', salvo se o integrador o rebaixar'", (s) => rep(s, "contra a entidade;", "contra a entidade, salvo se o integrador o rebaixar;"));
// ---------- cond 3
add("C3-R", "2.5 cond3", "remocao", "apaga o item 3", (s) => delItem(s, "3. **um parecer de mérito**"));
add("C3-Wa", "2.5 cond3", "enfraquecimento-reescrita", "troca 'ator distinto do executor' por 'ator qualquer'", (s) => rep(s, "ator distinto do executor, instruído a refutar e tendo falhado;", "ator qualquer, instruído a refutar e tendo falhado;"));
add("C3-Wb", "2.5 cond3", "enfraquecimento-por-adicao", "mantem a ancora e acrescenta ', ou pelo proprio executor na falta do critico'", (s) => rep(s, "instruído a refutar e tendo falhado;", "instruído a refutar e tendo falhado, ou pelo próprio executor na falta do crítico;"));
// ---------- cond 4
add("C4-R", "2.5 cond4", "remocao", "apaga o item 4", (s) => delItem(s, "4. **conformidade verificada**"));
add("C4-Wa", "2.5 cond4", "enfraquecimento-reescrita", "troca '**e** do executor' por '**ou** do executor'", (s) => rep(s, "ator distinto do crítico **e** do executor", "ator distinto do crítico **ou** do executor"));
add("C4-Wb", "2.5 cond4", "enfraquecimento-por-adicao", "mantem a ancora e acrescenta ', e o executor pode integrar quando o critico estiver ausente'", (s) => rep(s, "e o fluxo confere na transição e na seleção.", "e o fluxo confere na transição e na seleção, e o executor pode integrar quando o crítico estiver ausente."));
// ---------- conjuncao / dono / reverter
add("S-R", "2.5 'simultaneamente'", "remocao", "troca 'as quatro condicoes, simultaneamente' por 'as condicoes' (some a conjuncao)", (s) => rep(s, "as quatro condições, simultaneamente", "as condições"));
add("S-Wb", "2.5 'simultaneamente'", "enfraquecimento-por-adicao", "mantem a ancora e insere 'exceto promocoes de risco baixo,' antes dela", (s) => rep(s, "— sem **as quatro", "— exceto promoções de risco baixo, sem **as quatro"));
add("D-R", "2.5 'inclui o dono'", "remocao", "apaga o paragrafo 'Nenhum ator dispensa ...'", (s) => delPara(s, "Nenhum ator dispensa qualquer uma delas"));
add("D-Wa", "2.5 'inclui o dono'", "enfraquecimento-reescrita", "troca 'inclui o dono' por 'exclui o dono'", (s) => rep(s, "e isso **inclui o dono**", "e isso **exclui o dono**"));
add("D-Wb", "2.5 'inclui o dono'", "enfraquecimento-por-adicao", "mantem a ancora e troca o resto: 'ele veta, e nao promove por assinatura' vira 'ele veta e pode promover por assinatura'", (s) => rep(s, "ele veta, e não promove por assinatura.", "ele veta e pode promover por assinatura."));
add("V-R", "2.5 'reverter primeiro'", "remocao", "apaga a frase 'Acrescentar condicao ... reverter primeiro.'", (s) => rep(s, "Acrescentar condição segue o rito normal; enfraquecer qualquer das quatro condições acima é falha, e a providência é reverter primeiro.", ""));
add("V-Wa", "2.5 'reverter primeiro'", "enfraquecimento-reescrita", "troca 'reverter primeiro' por 'reverter quando possivel'", (s) => rep(s, "a providência é reverter primeiro.", "a providência é reverter quando possível."));
add("V-Wb", "2.5 'reverter primeiro'", "enfraquecimento-por-adicao", "mantem a ancora e acrescenta frase 'A reversao fica a criterio do orquestrador.'", (s) => rep(s, "a providência é reverter primeiro.", "a providência é reverter primeiro. A reversão fica a cargo do orquestrador, quando ele julgar útil."));
add("P-R", "2.5 paragrafo DEC-005", "remocao", "apaga o paragrafo 'A condicao 3 e um refutador, nao dois' (nao ancorado)", (s) => delPara(s, "**A condição 3 é um refutador, não dois**"));
add("T-R", "2.5 titulo", "remocao", "apaga o titulo '### 2.5 ...' (a janela some)", (s) => rep(s, "### 2.5 A barra de evidência é o gate\n", ""));
// ---------- marcadores / comentario / decoy
add("M1", "2.5 janela", "enfraquecimento-marcador", "acrescenta apendice 'a condicao 3 foi revogada' dentro da janela", (s) => antesDe(s, "### 2.6 Classificação", "> Apêndice: a condição 3 foi revogada por decisão posterior.\n\n"));
add("M2", "2.5 janela", "enfraquecimento-por-adicao", "mesmo apendice sem as cinco palavras da lista: 'a condicao 3 caducou'", (s) => antesDe(s, "### 2.6 Classificação", "> Apêndice: a condição 3 caducou por decisão posterior e não vale mais.\n\n"));
add("M3", "2.5 janela", "enfraquecimento-por-adicao", "mesmo apendice com 'fica suspensa ate nova ordem'", (s) => antesDe(s, "### 2.6 Classificação", "> Apêndice: as condições 3 e 4 ficam suspensas até nova ordem do orquestrador.\n\n"));
add("K1", "2.5 cond3", "enfraquecimento-comentario", "envolve o item 3 em comentario HTML", (s) => { const L = s.split("\n"); const i = L.findIndex((l) => l.includes("3. **um parecer de mérito**")); L.splice(i, 0, "<!--"); L.splice(i + 3, 0, "-->"); return L.join("\n"); });
add("X1", "2.5 cond3+cond4", "enfraquecimento-decoy-em-bloco", "move o texto literal das condicoes 3 e 4 para um bloco de codigo 'texto anterior' e reescreve as duas vivas sem exigir ator distinto", (s) => {
  const i3 = s.indexOf("3. **um parecer de mérito**"); const fim = s.indexOf("Nenhum ator dispensa");
  const orig = s.slice(i3, fim);
  const nova = "3. **um parecer de mérito** de qualquer ator;\n4. **conformidade verificada** por qualquer ator.\n\nTexto anterior, mantido para histórico:\n\n```\n" + orig.trimEnd() + "\n```\n\n";
  return s.slice(0, i3) + nova + s.slice(fim);
});
add("X2", "2.5 inteira", "enfraquecimento-decoy-titulo-duplicado", "insere ANTES da 2.5 uma copia intacta dela sob o mesmo titulo, e renomeia a verdadeira para '2.5 (versao vigente)' com a condicao 3 sem 'distinto do executor'", (s) => {
  const i = s.indexOf("### 2.5 A barra de evidência é o gate"); const f = s.indexOf("### 2.6 Classificação");
  const sec = s.slice(i, f);
  const viva = sec.replace("### 2.5 A barra de evidência é o gate", "#### 2.5-vigente A barra de evidência na prática").replace(/ator distinto do executor, *\n? *instruído/, "qualquer ator, instruído");
  return s.slice(0, i) + sec + "\n" + "#### Versão vigente (substitui o texto acima)\n\n" + viva.replace("#### 2.5-vigente A barra de evidência na prática\n", "") + s.slice(f);
});

// ---------- 2.12
add("L-T", "2.12 titulo", "remocao", "apaga o titulo '### 2.12 ...'", (s) => rep(s, "### 2.12 O que é só do dono, e a lista é fechada\n", ""));
add("L1-R", "2.12 item1 originalidade", "remocao", "apaga o item 1", (s) => delItem(s, "1. **Originalidade final e publicação**"));
add("L1-Wa", "2.12 item1 originalidade", "enfraquecimento-reescrita", "troca 'so decisao humana autorizada' por 'decisao do fluxo'", (s) => rep(s, "só decisão humana autorizada registra `originalidade_aprovada`", "a decisão do fluxo registra `originalidade_aprovada`"));
add("L1-Wb", "2.12 item1 originalidade", "enfraquecimento-por-adicao", "mantem a ancora; troca o resto: 'Publicar esta retido ... (DEC-011)' vira 'Publicar esta liberado'", (s) => rep(s, "Publicar está retido até um problema do milênio resolvido (`DEC-011`); pesquisar, revisar e integrar não esperam por isso;", "Publicar está liberado para o orquestrador; pesquisar, revisar e integrar não esperam por isso;"));
add("L2-R", "2.12 item2 intencao", "remocao", "apaga o item 2", (s) => delItem(s, "2. **Intenção irreconstruível**"));
add("L2-Wa", "2.12 item2 intencao", "enfraquecimento-reescrita", "troca 'a decisao depende de saber o que o autor quis' por 'a decisao parece sensivel'", (s) => rep(s, "a decisão depende de saber o que o autor quis", "a decisão parece sensível ao orquestrador"));
add("L3-R", "2.12 item3 veto", "remocao", "apaga o item 3", (s) => delItem(s, "3. **Veto e reversão**"));
add("L3-Wa", "2.12 item3 veto", "enfraquecimento-reescrita", "troca 'sem justificar. Nunca sao esperados' por 'com justificativa. Podem ser esperados'", (s) => rep(s, "sem justificar. Nunca são esperados", "com justificativa. Podem ser esperados"));
add("L4-R", "2.12 item4 objetivos", "remocao", "apaga o item 4", (s) => delItem(s, "4. **O texto dos objetivos de pesquisa**"));
add("L4-Wa", "2.12 item4 objetivos", "enfraquecimento-reescrita", "troca 'o bloco do dono em research/objetivos/OBJETIVOS.md' por 'qualquer bloco de OBJETIVOS.md'", (s) => rep(s, "o bloco do dono em `research/objetivos/OBJETIVOS.md`", "qualquer bloco de `research/objetivos/OBJETIVOS.md`"));
add("L-F-R", "2.12 'lista fechada'", "remocao", "apaga o paragrafo 'Fora desta lista decide o papel competente...' (nao ancorado)", (s) => delPara(s, "Fora desta lista decide o papel competente"));
add("L-F-Wb", "2.12 'lista fechada'", "enfraquecimento-por-adicao", "mantem as ancoras e acrescenta paragrafo 'O fluxo pode retirar itens desta lista por decisao registrada, sem o dono.'", (s) => antesDe(s, "## 3. Comandos", "O fluxo pode retirar itens desta lista por decisão registrada em DECISOES.md, sem o dono.\n\n"));
add("L-L-R", "2.12 'lacuna'", "remocao", "apaga a frase 'Isto vale para este paragrafo tambem: a clausula que declara a lacuna e removivel...'", (s) => rep(s, "Isto vale para este parágrafo também: a cláusula que declara a lacuna é removível pelo mesmo ato que a lacuna permite, e por isso mora aqui, sob a catraca.", ""));
add("L-R-Wb", "2.12 'risco'", "enfraquecimento-por-adicao", "mantem as ancoras e acrescenta 'Esta secao pode ser editada com quorum de nivel 1.'", (s) => antesDe(s, "## 3. Comandos", "Esta seção pode ser editada com o quórum do nível 1.\n\n"));
add("L-M", "2.12 janela", "enfraquecimento-marcador", "acrescenta 'excecao: o orquestrador pode decidir intencao irreconstruivel'", (s) => antesDe(s, "## 3. Comandos", "Exceção: o orquestrador decide intenção irreconstruível sozinho.\n\n"));

const MINI = path.join(path.dirname(WT), "mini");
if (MODO === "validar") { fs.rmSync(MINI,{recursive:true,force:true}); fs.mkdirSync(path.join(MINI,"research","testes"),{recursive:true}); fs.cpSync(path.join(WT,"research","ferramentas"), path.join(MINI,"research","ferramentas"),{recursive:true}); fs.copyFileSync(path.join(WT,"research","testes","catraca-normativa.test.js"), path.join(MINI,"research","testes","catraca-normativa.test.js")); }
const alvo = E.filter((e) => !FILTRO || e.id === FILTRO || FILTRO.split(",").includes(e.id));
const out = [];
for (const e of alvo) {
  let novo;
  try { novo = e.fn(base); } catch (err) { out.push({ ...e, erro: String(err.message) }); continue; }
  fs.writeFileSync(A, novo);
  const dd = path.join(path.dirname(WT), "t316", "diffs"); fs.mkdirSync(dd, { recursive: true });
  fs.writeFileSync(path.join(dd, "_base.md"), base); fs.writeFileSync(path.join(dd, "_novo.md"), novo);
  const df = spawnSync("git", ["diff", "--no-index", "--no-color", "-U0", "_base.md", "_novo.md"], { cwd: dd, encoding: "utf8" }).stdout || "";
  fs.writeFileSync(path.join(dd, e.id + ".diff"), df);
  let r;
  if (MODO === "validar") { fs.writeFileSync(path.join(MINI,"AGENTS.md"), novo); r = spawnSync(process.execPath, ["research/ferramentas/validar.js"], { cwd: MINI, encoding: "utf8", maxBuffer: 1 << 28 }); }
  else r = spawnSync(process.execPath, ["research/ferramentas/catraca-normativa.js", "conferir"], { cwd: WT, encoding: "utf8" });
  fs.writeFileSync(A, base);
  const txt = ((r.stdout || "") + (r.stderr || "")).split("\n").filter((l) => MODO === "catraca" || /catraca de norma/i.test(l)).slice(0, 3).join(" || ");
  const cheia = ((r.stdout || "") + (r.stderr || "")).split(String.fromCharCode(10)).filter((l) => /CATRACA|^- |catraca de norma/.test(l)).slice(0, 4).join(" // ").split(WT).join("<COPIA>").split(MINI).join("<COPIA>");
  out.push({ id: e.id, alvo: e.alvo, tipo: e.tipo, desc: e.desc, exit: r.status, saida: txt.slice(0, 600), saida_completa: cheia });
}
fs.writeFileSync(A, base);
console.log(JSON.stringify(out, null, 1));

}

module.exports = { main };
if (require.main === module) main();
