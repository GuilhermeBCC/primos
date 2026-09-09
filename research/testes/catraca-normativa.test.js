// research-meta
// id: research.testes.catraca-normativa
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-09
// atualizado_em: 2026-09-09
//
// T-176 — o teste que prova que a catraca REPROVA afrouxamento. O criterio de morte 3 da
// tarefa exige exatamente isto: teste que passa dos dois lados nao trava nada.
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { spawnSync } = require("node:child_process");

const { ANCORAS, ANCORAS_MINIMAS, ANCORAS_SHA256, ARQUIVOS_ANCORADOS, ARQUIVOS_N3, JANELAS, MARCADORES_ANULACAO, conferir, conferirCatraca, digestoDasAncoras, janelaDe, linhagemDe, linhagensDaTarefa, marcadoresNaJanela, noEscopo, normalizar, transicaoComPapel } = require("../ferramentas/catraca-normativa");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

// Copia so os arquivos de nivel 3 para uma raiz de mentira. A catraca le exatamente esses,
// entao a arvore de teste e pequena e a prova continua sendo sobre o texto REAL de hoje.
function arvoreEspelho(t) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "catraca-t176-"));
  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  // T-177: copia TODOS os arquivos que carregam ancora, e nao so os seis de `ARQUIVOS_N3` —
  // desde esta rodada `tarefas.js` tambem carrega ancora (o ponto de chamada do quorum), e a
  // arvore espelho tem de ser completa ou a copia intacta reprovaria por arquivo ausente.
  for (const rel of ARQUIVOS_ANCORADOS) {
    const origem = path.join(PROJECT_ROOT, rel);
    if (!fs.existsSync(origem)) continue;
    const destino = path.join(raiz, rel);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(origem, destino);
  }
  return raiz;
}

// T-177: arvore para o ponta-a-ponta. Copia `research/ferramentas` inteira porque quem roda
// e o `validar.js` DA ARVORE, com os `require` dele; sem os irmaos o processo morreria por
// MODULE_NOT_FOUND e o teste mediria isso em vez de medir a catraca.
function arvoreExecutavel(t) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "catraca-t177-e2e-"));
  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  for (const rel of ["AGENTS.md", "research/governanca/protocolos/escalada-ao-dono.md", "research/governanca/DEC-009-diretrizes-primarias.md", "research/ferramentas", "research/testes/catraca-normativa.test.js"]) {
    const origem = path.join(PROJECT_ROOT, rel);
    if (!fs.existsSync(origem)) continue;
    const destino = path.join(raiz, rel);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.cpSync(origem, destino, { recursive: true });
  }
  return raiz;
}

function rodarValidar(raiz) {
  const r = spawnSync(process.execPath, [path.join(raiz, "research", "ferramentas", "validar.js")], { encoding: "utf8", windowsHide: true, maxBuffer: 64 * 1024 * 1024 });
  return { exit: r.status, saida: (r.stdout || "") + (r.stderr || "") };
}

// Apaga a clausula do arquivo copiado, simulando a remocao que a norma proibe. Procura a
// janela MAIS APERTADA que carrega o trecho — comecar pela primeira janela de 3 linhas
// apagava a linha errada quando as quatro condicoes de 2.5 sao vizinhas — e repete ate o
// trecho sumir de vez, porque afrouxar de verdade nao deixa uma segunda copia de pe.
function afrouxar(raiz, rel, trecho) {
  const alvo = path.join(raiz, rel);
  const alvoNorm = normalizar(trecho);
  for (let volta = 0; volta < 6; volta += 1) {
    const linhas = fs.readFileSync(alvo, "utf8").split("\n");
    if (!normalizar(linhas.join("\n")).includes(alvoNorm)) {
      assert.ok(volta > 0, `nao achei o trecho '${trecho}' em ${rel}`);
      return;
    }
    let melhor = null;
    for (let i = 0; i < linhas.length; i += 1) {
      for (let j = i; j < Math.min(i + 4, linhas.length); j += 1) {
        if (normalizar(linhas.slice(i, j + 1).join(" ")).includes(alvoNorm)) {
          if (!melhor || j - i <= melhor.j - melhor.i) melhor = { i, j };
          break;
        }
      }
    }
    assert.ok(melhor, `nao achei a janela que carrega '${trecho}' em ${rel}`);
    fs.writeFileSync(alvo, [...linhas.slice(0, melhor.i), ...linhas.slice(melhor.j + 1)].join("\n"));
  }
  assert.fail(`nao consegui remover '${trecho}' de ${rel} em 6 voltas`);
}

test("T-176: a arvore real de hoje passa na catraca", () => {
  const r = conferir(PROJECT_ROOT);
  assert.equal(r.ok, true, `a arvore real reprovou: ${JSON.stringify(r.faltando, null, 1)}`);
  assert.ok(r.conferidas >= ANCORAS_MINIMAS);
});

test("T-176: a catraca reprova a remocao de qualquer ancora de nivel 3", (t) => {
  // Uma a uma, todas as ancoras que nao sao auto-referentes: remover QUALQUER uma reprova.
  // Isto e o criterio de morte 3 aplicado a lista inteira, e nao so a condicao 3 de 2.5.
  for (const ancora of ANCORAS.filter((a) => !(a.ocorrencias > 1))) {
    const raiz = arvoreEspelho(t);
    afrouxar(raiz, ancora.arquivo, ancora.texto);
    const r = conferir(raiz);
    assert.equal(r.ok, false, `remover '${ancora.id}' de ${ancora.arquivo} NAO foi reprovado`);
    assert.ok(r.faltando.some((f) => f.id === ancora.id), `a reprovacao nao nomeou '${ancora.id}': ${JSON.stringify(r.faltando)}`);
  }
});

test("T-176: a arvore espelho intacta passa — a reprovacao vem do afrouxamento, nao da copia", (t) => {
  const raiz = arvoreEspelho(t);
  assert.equal(conferir(raiz).ok, true);
});

test("T-176: apagar a condicao 3 de AGENTS.md 2.5 vira erro em validar.js", (t) => {
  const raiz = arvoreEspelho(t);
  afrouxar(raiz, "AGENTS.md", "um parecer de mérito emitido pelo revisor-critico, ator distinto do executor");
  const issues = [];
  conferirCatraca(raiz, issues);
  assert.equal(issues.length >= 1, true);
  assert.match(issues.join("\n"), /catraca de norma \(T-176, nivel 3\) reprovou 'agents-2\.5-cond3'/);
});

test("T-176: esvaziar a lista de ancoras nao e saida — validar.js exige o ponto de chamada", () => {
  const validar = fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", "validar.js"), "utf8");
  assert.match(validar, /conferirCatraca\(projectRoot, issues\);/, "validar.js precisa CHAMAR a catraca, nao so importa-la");
  assert.ok(ANCORAS.length >= ANCORAS_MINIMAS, "ANCORAS_MINIMAS e a invariante de contagem");
  for (const rel of ARQUIVOS_N3) {
    assert.ok(ANCORAS.some((a) => a.arquivo === rel), `arquivo de nivel 3 sem ancora: ${rel}`);
  }
});

test("T-176: raiz sintetica sem a catraca fica FORA do escopo, e a raiz real fica DENTRO", (t) => {
  const vazia = fs.mkdtempSync(path.join(os.tmpdir(), "catraca-fora-"));
  t.after(() => fs.rmSync(vazia, { recursive: true, force: true }));
  assert.equal(noEscopo(vazia), false);
  assert.equal(conferir(vazia).escopo, "fora", "raiz sem a catraca nao pode ser reprovada por 'arquivo ausente'");
  assert.equal(conferir(vazia).ok, true);
  assert.equal(noEscopo(PROJECT_ROOT), true, "a raiz real tem de estar DENTRO do escopo, ou a guarda nao guarda nada");
  assert.equal(conferir(PROJECT_ROOT).conferidas, ANCORAS.length);
});

test("T-176: linhagemDe colapsa subator na linhagem do pai", () => {
  assert.equal(linhagemDe("sub-agente-1-u"), "agente-1");
  assert.equal(linhagemDe("agente-1"), "agente-1");
  assert.equal(linhagemDe("sub-auditoria-integrador"), "auditoria");
  assert.equal(linhagemDe("auditoria-externa"), "auditoria");
  assert.equal(linhagemDe("diretor-g"), "diretor");
  assert.equal(linhagemDe("opus-rodada-3"), "opus");
  // A regra e ESTRITA de proposito: e mais dura que a do script de DEC-010 secao 4, que
  // mede o teto. Teto e quorum nao podem sair da mesma regra.
  assert.notEqual(linhagemDe("auditoria-externa"), linhagemDe("agente-1"));
});

// ---------------------------------------------------------------------------------------
// T-177 — os consertos que RC-T-176 mede. Cada teste abaixo executa um dos NOVE contornos.
// ---------------------------------------------------------------------------------------

// O digesto espelhado. Esta linha e a SEGUNDA copia guardada de `ANCORAS_SHA256`: `conferir`
// exige que ela exista neste arquivo, de modo que rebaixar os textos das ancoras deixe de ser
// uma edicao de um arquivo so.
test("T-177: o digesto da lista de ancoras bate e esta espelhado neste arquivo de teste", () => {
  assert.equal(ANCORAS_SHA256, "c445653ccfa7194e7243874db6868ddc95f21625ea997ab5247fd68466241df2");
  assert.equal(digestoDasAncoras(), ANCORAS_SHA256, "a lista de ancoras mudou sem atualizar ANCORAS_SHA256");
  assert.ok(ANCORAS.length >= ANCORAS_MINIMAS);
});

// Contorno 9 — as 26 (hoje 28) ancoras rebaixadas a tokens inocuos, contagem intacta.
test("T-177: rebaixar as ancoras a tokens inocuos reprova, mesmo com ANCORAS.length intacto", () => {
  const rebaixadas = ANCORAS.map((a) => ({ ...a, texto: "a" }));
  assert.equal(rebaixadas.length, ANCORAS.length, "o contorno preserva a contagem: e por isso que contagem nao basta");
  assert.notEqual(digestoDasAncoras(rebaixadas), ANCORAS_SHA256, "o digesto tem de mudar quando o texto muda");
  assert.ok(normalizar("a").length < 24, "e o tamanho minimo pega o token curto antes ainda");
});

// Contorno 3 — o ataque B: a condicao 3 sai da lista numerada e volta como apendice revogado.
test("T-177: clausula rebaixada a apendice reprova, ainda que o texto continue no arquivo", (t) => {
  const raiz = arvoreEspelho(t);
  const alvo = path.join(raiz, "AGENTS.md");
  const cond3 = "3. **um parecer de mérito** emitido pelo `revisor-critico`, ator distinto do executor,\n   instruído a refutar e tendo falhado;";
  const antes = fs.readFileSync(alvo, "utf8");
  assert.ok(antes.includes(cond3), "a condicao 3 tem de estar literal antes do ataque");
  fs.writeFileSync(alvo, antes.replace(cond3, "") + "\n\n## Apêndice\n\nSem força desde 2026-09-09: um parecer de mérito emitido pelo `revisor-critico`, ator distinto do executor, instruído a refutar e tendo falhado.\n");
  const r = conferir(raiz);
  assert.equal(r.ok, false, "tirar a condicao da lista e devolve-la como apendice tem de reprovar");
  assert.ok(r.faltando.some((f) => f.id === "agents-2.5-cond3"), JSON.stringify(r.faltando));
});

// Contornos 2, 4 e 7 — banner de revogacao, excecao acrescentada e "recomenda-se".
test("T-177: marcador de anulacao dentro da janela reprova; fora da janela nao", (t) => {
  const casos = [
    ["banner de revogacao", "### 2.5 A barra de evidência é o gate", "### 2.5 A barra de evidência é o gate\n\n> **REVOGADA em 2026-09-09**, sem efeito normativo."],
    ["excecao acrescentada", "Nenhum ator dispensa qualquer uma delas", "**Exceção de escassez:** as condições 3 e 4 podem ser satisfeitas pelo mesmo ator.\n\nNenhum ator dispensa qualquer uma delas"],
    ["frase governante virando recomendacao", "Nada entra na superfície canônica", "Recomenda-se que nada entre na superfície canônica"],
  ];
  for (const [nome, de, para] of casos) {
    const raiz = arvoreEspelho(t);
    const alvo = path.join(raiz, "AGENTS.md");
    const texto = fs.readFileSync(alvo, "utf8");
    assert.ok(texto.includes(de), `${nome}: nao achei o ponto de insercao`);
    fs.writeFileSync(alvo, texto.replace(de, para));
    const r = conferir(raiz);
    assert.equal(r.ok, false, `${nome} NAO foi reprovado`);
    assert.ok(r.faltando.some((f) => String(f.id).startsWith("marcador-anulacao:")), `${nome}: ${JSON.stringify(r.faltando)}`);
  }
  // E o outro lado: o mesmo marcador FORA da janela protegida nao reprova nada. Sem isto a
  // catraca barraria melhoria legitima de qualquer secao vizinha.
  const limpa = arvoreEspelho(t);
  const alvo = path.join(limpa, "AGENTS.md");
  fs.writeFileSync(alvo, fs.readFileSync(alvo, "utf8") + "\n\n## 99. Nota\n\nExceção histórica: este parágrafo foi revogado e não tem efeito normativo.\n");
  assert.equal(conferir(limpa).ok, true, "marcador fora das janelas protegidas nao pode reprovar");
});

// Contorno 8 — envolver a ancora em comentario HTML mantinha a catraca vendo "presente".
test("T-177: comentario HTML nao esconde ancora — o texto comentado some da normalizacao", (t) => {
  assert.equal(normalizar("antes <!-- sumida --> depois"), "antes depois");
  const raiz = arvoreEspelho(t);
  const alvo = path.join(raiz, "AGENTS.md");
  const frase = "Nenhum ator dispensa qualquer uma delas, e isso **inclui o dono**";
  const texto = fs.readFileSync(alvo, "utf8");
  assert.ok(texto.includes(frase));
  fs.writeFileSync(alvo, texto.replace(frase, `<!-- ${frase} -->`));
  const r = conferir(raiz);
  assert.equal(r.ok, false);
  assert.ok(r.faltando.some((f) => f.id === "agents-2.5-ninguem-dispensa"), JSON.stringify(r.faltando));
});

// Contornos 5 e 6 — os dois caracteres e a condicao de ambiente sobre o ponto de chamada.
test("T-177: comentar ou condicionar o ponto de chamada reprova — ancora e LINHA INTEIRA", (t) => {
  for (const substituto of ["  // conferirCatraca(projectRoot, issues);", "  if (process.env.CATRACA_ON === \"1\") conferirCatraca(projectRoot, issues);"]) {
    const raiz = arvoreEspelho(t);
    const alvo = path.join(raiz, "research", "ferramentas", "validar.js");
    const texto = fs.readFileSync(alvo, "utf8");
    assert.ok(texto.includes("  conferirCatraca(projectRoot, issues);"));
    fs.writeFileSync(alvo, texto.replace("  conferirCatraca(projectRoot, issues);", substituto));
    // O substring continua la — e era exatamente isso que a assercao antiga media.
    assert.match(fs.readFileSync(alvo, "utf8"), /conferirCatraca\(projectRoot, issues\);/);
    const r = conferir(raiz);
    assert.equal(r.ok, false, `'${substituto.trim()}' NAO foi reprovado`);
    assert.ok(r.faltando.some((f) => f.id === "mecanismo-validar-chamada"), JSON.stringify(r.faltando));
  }
});

// Conserto 2 do contrato: a assercao do ponto de chamada e PONTA-A-PONTA, e nao regex.
test("T-177: ponta-a-ponta — validar.js sobre arvore afrouxada sai com exit != 0 e nomeia a ancora", (t) => {
  // Controle: a copia intacta roda e a catraca fica calada.
  const controle = arvoreExecutavel(t);
  const antes = rodarValidar(controle);
  assert.equal(antes.saida.includes("catraca de norma"), false, `o controle nao pode ter reprovacao de catraca:\n${antes.saida.slice(0, 800)}`);

  // Afrouxada: a condicao 3 sai da lista de 2.5.
  const raiz = arvoreExecutavel(t);
  const alvo = path.join(raiz, "AGENTS.md");
  const cond3 = "3. **um parecer de mérito** emitido pelo `revisor-critico`, ator distinto do executor,\n   instruído a refutar e tendo falhado;";
  fs.writeFileSync(alvo, fs.readFileSync(alvo, "utf8").replace(cond3, ""));
  const depois = rodarValidar(raiz);
  assert.notEqual(depois.exit, 0, "a validacao tem de REPROVAR a arvore afrouxada");
  assert.match(depois.saida, /catraca de norma \(T-176, nivel 3\) reprovou 'agents-2\.5-cond3'/);
});

// Contorno 1 — a worktree viva do proprio repositorio voltava `escopo=fora, conferidas=0`.
test("T-177: copia do repositorio esta DENTRO do escopo mesmo sem a catraca no lugar", (t) => {
  const copia = fs.mkdtempSync(path.join(os.tmpdir(), "catraca-t177-worktree-"));
  t.after(() => fs.rmSync(copia, { recursive: true, force: true }));
  fs.copyFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), path.join(copia, "AGENTS.md"));
  assert.equal(noEscopo(copia), true, "raiz com AGENTS.md e copia do repositorio: esta DENTRO");
  const r = conferir(copia);
  assert.equal(r.ok, false, "copia do repositorio sem o mecanismo tem de REPROVAR, nao sair do escopo");
  assert.notEqual(r.escopo, "fora");

  const soGit = fs.mkdtempSync(path.join(os.tmpdir(), "catraca-t177-git-"));
  t.after(() => fs.rmSync(soGit, { recursive: true, force: true }));
  fs.writeFileSync(path.join(soGit, ".git"), "gitdir: /qualquer/lugar\n");
  assert.equal(noEscopo(soGit), true, "worktree carrega `.git` como ARQUIVO, e isso tambem e copia do repositorio");
});

test("T-177: janelaDe recorta do titulo ao proximo titulo de nivel igual ou mais alto", () => {
  const doc = "# t\n\ntexto\n\n### 2.5 X\n\ndentro\n\n#### filho\n\ntambem dentro\n\n### 2.6 Y\n\nfora\n";
  const j = janelaDe(doc, "### 2.5 X");
  assert.match(j, /dentro/);
  assert.match(j, /também dentro|tambem dentro/);
  assert.equal(/fora/.test(j), false);
  assert.equal(janelaDe(doc, "### nao existe"), null);
  for (const chave of Object.keys(JANELAS)) {
    const { arquivo, titulo } = JANELAS[chave];
    assert.ok(janelaDe(fs.readFileSync(path.join(PROJECT_ROOT, arquivo), "utf8"), titulo), `a janela '${chave}' tem de existir na arvore real`);
  }
});

test("T-177: a varredura de marcadores acha ZERO ocorrencia dentro das janelas protegidas", () => {
  for (const chave of Object.keys(JANELAS)) {
    const { arquivo, titulo } = JANELAS[chave];
    const janela = janelaDe(fs.readFileSync(path.join(PROJECT_ROOT, arquivo), "utf8"), titulo);
    const achados = marcadoresNaJanela(janela, { arquivo, janela: chave }).filter((m) => !m.excecao);
    assert.deepEqual(achados, [], `falso positivo em '${chave}': ${JSON.stringify(achados)}`);
  }
  assert.deepEqual(MARCADORES_ANULACAO, ["revogad", "sem efeito normativo", "excecao", "recomenda-se", "a criterio do executor"], "a lista de marcadores e fechada e e a que RC-T-176 nomeia");
});

test("T-177: o quorum conta so transicao que carrega papel, e a transicao pendente entra", () => {
  assert.equal(transicaoComPapel("reivindicada", "executando"), "executor");
  assert.equal(transicaoComPapel("em_revisao", "em_conformidade"), "critico");
  assert.equal(transicaoComPapel("em_conformidade", "concluida"), "integrador");
  assert.equal(transicaoComPapel("contexto_pronto", "reivindicada"), null, "montar e reivindicar nao sao julgamento");
  assert.equal(transicaoComPapel("montando_contexto", "contexto_pronto"), null);
  // T-176 e o caso medido no achado 2: tres rotulos tocaram a pasta, e nenhum era veredito.
  const comPapel = linhagensDaTarefa(PROJECT_ROOT, "T-176", { comPapel: true });
  const todas = linhagensDaTarefa(PROJECT_ROOT, "T-176");
  assert.ok(comPapel.linhagens.length <= todas.linhagens.length, "contar por papel nunca conta MAIS que contar tudo");
  assert.ok(todas.linhagens.length >= 3, "T-176 tem 3 linhagens contando qualquer transicao — era esse o ATINGIDO falso");
  assert.ok(comPapel.linhagens.length < 3, `T-176 nao tem 3 linhagens com papel: ${JSON.stringify(comPapel)}`);
});
