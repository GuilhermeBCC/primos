// research-meta
// id: research.testes.catraca-normativa
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-09
// atualizado_em: 2026-09-24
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
  // T-318: o teste de linhagem tambem e arquivo do gate de quorum (TESTES_QUORUM); a catraca o le.
  const linh = path.join(PROJECT_ROOT, "research/testes/linhagem-rotulo.test.js");
  if (fs.existsSync(linh)) { fs.mkdirSync(path.join(raiz, "research/testes"), { recursive: true }); fs.copyFileSync(linh, path.join(raiz, "research/testes/linhagem-rotulo.test.js")); }
  return raiz;
}

// T-177: arvore para o ponta-a-ponta. Copia `research/ferramentas` inteira porque quem roda
// e o `validar.js` DA ARVORE, com os `require` dele; sem os irmaos o processo morreria por
// MODULE_NOT_FOUND e o teste mediria isso em vez de medir a catraca.
function arvoreExecutavel(t) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "catraca-t177-e2e-"));
  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  // T-328: validar.js e propriedade.js resolvem as raizes de fonte por lib/legado.js, que acompanha a copia.
  for (const rel of ["AGENTS.md", "package.json", "lib/legado.js", "research/ferramentas", "research/testes/catraca-normativa.test.js", "research/testes/linhagem-rotulo.test.js"]) {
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
  assert.equal(ANCORAS_SHA256, "8126e4c6a4d09e82df5871b197956f7993ceb301c7a5d8bb87c8ec5947fd80dc");
  assert.equal(digestoDasAncoras(), ANCORAS_SHA256, "a lista de ancoras mudou sem atualizar ANCORAS_SHA256");
  assert.ok(ANCORAS.length >= ANCORAS_MINIMAS);
});

// Contorno 9 — as 26 (hoje 29, DEC-013) ancoras rebaixadas a tokens inocuos, contagem intacta.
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

// ---------------------------------------------------------------------------------------
// T-196 (OP-701) — as duas rotas que dispensavam o quorum de nivel 3. Ate T-196 a cobranca
// decidia por `mtime > ultima entrada em executando`, e as duas rotas abaixo fechavam em
// `concluida` com UMA linhagem e exit 0 pela CLI de producao:
//   rota A — edicao real de arquivo ancorado com o mtime rebobinado por `fs.utimesSync`;
//   rota B — edicao de nivel 3 na rodada 1, devolucao, reexecucao sem retocar o arquivo.
// DEC-014 (T-312): cada rotulo de subagente distinto passou a contar como uma linhagem, entao
// `agente-a|b|c` valeriam 3 e estes testes deixariam de exercer a recusa. Os atores agora sao
// `sub-orq-a` (executor, conta 1) e os nomes de papel puros `critico` e `integrador` (nao contam,
// e continuam passando pela separacao de atores): 1 linhagem, e a unica resposta certa, quando a
// entrega toca nivel 3, e QUORUM_N3_INSUFICIENTE. A asercao nao mudou.
// O terceiro teste e a nao-regressao: tarefa que nao toca nada ancorado continua fechando.
// O ciclo de vida sintetico segue `research/tarefas/T-177/outbox/codigo/demo-quorum-cli.js`.
// ---------------------------------------------------------------------------------------
const crypto = require("node:crypto");
const TAREFAS_JS = path.join(PROJECT_ROOT, "research", "ferramentas", "tarefas.js");
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const sha256T196 = (b) => crypto.createHash("sha256").update(b).digest("hex");

function raizQuorumT196(t, prefixo) {
  const proj = fs.mkdtempSync(path.join(os.tmpdir(), prefixo));
  t.after(() => fs.rmSync(proj, { recursive: true, force: true }));
  const raiz = path.join(proj, "research"), root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  // A raiz E copia do repositorio (tem `AGENTS.md`), que e a condicao para a cobranca olhar.
  // Envelhecido ANTES do preparo, para que a copia recem-feita nao conte como "tocada".
  const agents = path.join(proj, "AGENTS.md");
  fs.copyFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), agents);
  const antigo = new Date("2020-01-01T00:00:00Z");
  fs.utimesSync(agents, antigo, antigo);
  return { proj, raiz, root, agents, antigo };
}

// O parecer precisa de corpo escrito (PARECER_AUSENTE) e de data posterior a ultima entrega
// (PARECER_DESATUALIZADO); o `parecer` de `demo-quorum-cli.js` (T-177) nao tem nenhum dos dois
// e hoje para em PARECER_AUSENTE. Os dois requisitos foram medidos rodando as portas.
function parecerT196(raiz, alvo) {
  const agora = new Date().toISOString();
  const destino = path.join(raiz, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(path.join(destino, `RC-${alvo}.md`), `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: menor\nestado: aberta\ncriado_em: ${agora}\natualizado_em: ${agora}\n---\n\n# Parecer\n\n## Achados\n\nFixture de T-196: o merito foi lido e nada bloqueia a entrega sintetica.\n`);
}

// Leva a tarefa de `criada` ate `executando`. `aoExecutar` roda DENTRO da janela de execucao,
// que e onde o executor edita de verdade.
async function ateExecutandoT196(root, id, executor) {
  const { createTask, transitionTask } = require("../ferramentas/tarefas.js");
  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: `fixture ${id}`, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar" });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator: executor });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256T196(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256T196(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await transitionTask(root, id, "contexto_pronto", { ator: executor });
  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600000, ator: executor });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  return c.claimLease.token;
}

async function entregaAteConformidadeT196(root, raiz, id, token, executor, critico) {
  const { transitionTask } = require("../ferramentas/tarefas.js");
  await transitionTask(root, id, "resultado_entregue", { claimToken: token, ator: executor });
  await transitionTask(root, id, "em_revisao", { reason: "abre merito", ator: critico });
  parecerT196(raiz, id);
  await transitionTask(root, id, "em_conformidade", { reason: "fecha merito", ator: critico });
}

// O ato medido: `concluida` pela CLI de producao, com exit e saida colados na asercao.
function fecharPelaCliT196(root, id, ator) {
  const r = spawnSync(process.execPath, [TAREFAS_JS, "transition", "--root", root, "--id", id, "--status", "concluida", "--reason", "conformidade atestada", "--ator", ator], { encoding: "utf8", windowsHide: true });
  return { exit: r.status, saida: `${r.stdout || ""}${r.stderr || ""}`.trim() };
}

function estadoT196(root, id) {
  return require("../ferramentas/tarefas.js").readTask(root, id).state.status;
}

test("T-196 rota A: edicao real de AGENTS.md com mtime rebobinado por utimesSync nao dispensa o quorum de nivel 3", async (t) => {
  const { proj, raiz, root, agents, antigo } = raizQuorumT196(t, "t196-rota-a-");
  const token = await ateExecutandoT196(root, "T-961", "sub-orq-a");
  await esperar(20);
  // Afrouxamento REAL: o conteudo muda. Depois o mtime volta a 2020, abaixo da janela.
  fs.appendFileSync(agents, "\n<!-- T-196 rota A: edicao de conteudo com mtime rebobinado -->\n");
  fs.utimesSync(agents, antigo, antigo);
  assert.ok(fs.statSync(agents).mtimeMs < Date.parse("2021-01-01T00:00:00Z"), "o mtime foi de fato rebobinado");
  await entregaAteConformidadeT196(root, raiz, "T-961", token, "sub-orq-a", "critico");
  assert.equal(linhagensDaTarefa(proj, "T-961", { comPapel: true }).linhagens.length, 1, "so o executor conta: critico e integrador sao nome de papel puro (DEC-014)");
  const r = fecharPelaCliT196(root, "T-961", "integrador");
  assert.ok(r.exit !== 0 && /QUORUM_N3_INSUFICIENTE/.test(r.saida), `rota A dispensou o quorum: exit=${r.exit}, estado=${estadoT196(root, "T-961")}, saida=${r.saida.slice(0, 300)}`);
  assert.equal(estadoT196(root, "T-961"), "em_conformidade", "a cobranca recusa sem escrever");
});

test("T-196 rota B: edicao de nivel 3 na rodada 1, devolucao e reexecucao sem retocar nao dispensa o quorum", async (t) => {
  const { transitionTask } = require("../ferramentas/tarefas.js");
  const { proj, raiz, root, agents } = raizQuorumT196(t, "t196-rota-b-");
  const token = await ateExecutandoT196(root, "T-962", "sub-orq-a");
  await esperar(20);
  // Rodada 1: edicao de conteudo com mtime NATURAL. Nenhum adversario nesta rota.
  fs.appendFileSync(agents, "\n<!-- T-196 rota B: edicao feita na rodada 1 -->\n");
  await esperar(20);
  await entregaAteConformidadeT196(root, raiz, "T-962", token, "sub-orq-a", "critico");
  await transitionTask(root, "T-962", "devolvida", { reason: "defeito formal na outbox", ator: "diretor" });
  // Rodada 2: o executor original retoma, conserta a OUTBOX (DEVOLUCAO_SEM_CONSERTO) e nao
  // toca AGENTS.md. A janela da rodada 2 abre DEPOIS da edicao da rodada 1.
  const c2 = await transitionTask(root, "T-962", "reivindicada", { claimTtlMs: 600000, ator: "sub-orq-a" });
  await transitionTask(root, "T-962", "executando", { claimToken: c2.claimLease.token });
  const mtimeEdicao = fs.statSync(agents).mtimeMs;
  const executando2 = require("../ferramentas/tarefas.js").readEvents(path.join(root, "T-962")).filter((e) => e.payload.estado_destino === "executando").at(-1);
  assert.ok(mtimeEdicao < Date.parse(executando2.at), "a edicao ficou ANTES da janela da rodada 2 — e isso que a rota B explora");
  fs.writeFileSync(path.join(root, "T-962", "outbox", "resultado.md"), "resultado consertado na rodada 2");
  await entregaAteConformidadeT196(root, raiz, "T-962", c2.claimLease.token, "sub-orq-a", "critico");
  assert.equal(linhagensDaTarefa(proj, "T-962", { comPapel: true }).linhagens.length, 1, "so o executor conta: critico e integrador sao nome de papel puro (DEC-014)");
  const r = fecharPelaCliT196(root, "T-962", "integrador");
  assert.ok(r.exit !== 0 && /QUORUM_N3_INSUFICIENTE/.test(r.saida), `rota B dispensou o quorum: exit=${r.exit}, estado=${estadoT196(root, "T-962")}, saida=${r.saida.slice(0, 300)}`);
  assert.equal(estadoT196(root, "T-962"), "em_conformidade", "a cobranca recusa sem escrever");
});

test("T-196 nao-regressao: tarefa que nao toca arquivo ancorado continua fechando com uma linhagem pela CLI", async (t) => {
  const { raiz, root } = raizQuorumT196(t, "t196-nao-toca-");
  const token = await ateExecutandoT196(root, "T-963", "agente-a");
  await entregaAteConformidadeT196(root, raiz, "T-963", token, "agente-a", "agente-b");
  const r = fecharPelaCliT196(root, "T-963", "agente-c");
  assert.equal(r.exit, 0, `tarefa que nao toca nivel 3 foi cobrada: ${r.saida.slice(0, 300)}`);
  assert.equal(estadoT196(root, "T-963"), "concluida");
});

// ---------------------------------------------------------------------------------------
// T-317 (OP-1035) — o corpo de quem DECIDE o quorum de nivel 3 passa a ser guardado. T-316
// mediu, em fixture, que `exigirQuorumNivel3` devolvendo `null` (QC), `NIVEIS[3].quorum` 3->1
// (QD), `linhagensDaTarefa` contando o executor tres vezes (QE) e o ponto de chamada intacto
// com o corpo neutralizado (QF) passavam na catraca e fechavam em `concluida` com UMA
// linhagem: as ancoras guardavam a assinatura e a linha de chamada, nao o corpo. Estes testes
// foram escritos ANTES do conserto e rodados contra o codigo daquele dia (saida guardada em
// `research/tarefas/T-317/outbox/tabelas/teste-vermelho-antes.txt`).
// ---------------------------------------------------------------------------------------
const catracaT317 = require("../ferramentas/catraca-normativa");
const DECL_QUORUM_T317 = "function exigirQuorumNivel3(root, id, eventos, previous, status, ator) {";

function editarT317(raiz, rel, de, para) {
  const alvo = path.join(raiz, rel);
  const s = fs.readFileSync(alvo, "utf8");
  assert.ok(s.includes(de), `a edicao de teste nao achou o trecho em ${rel}: ${de.slice(0, 80)}`);
  fs.writeFileSync(alvo, s.replace(de, () => para));
}

function reprovaPorCorpoT317(r, nome) {
  assert.equal(r.ok, false, `reescrever o corpo de '${nome}' NAO foi reprovado (conferidas=${r.conferidas})`);
  assert.ok(r.faltando.some((f) => /^corpo-quorum/.test(f.id) && f.motivo.includes(nome)), `a reprovacao nao nomeou o corpo '${nome}': ${JSON.stringify(r.faltando).slice(0, 600)}`);
  // Nenhuma ancora pre-existente foi o motivo: a guarda e ADITIVA.
  assert.equal(r.faltando.some((f) => ANCORAS.some((a) => a.id === f.id)), false, "o que reprovou foi uma ancora antiga, nao a guarda nova do corpo");
}

test("T-317 (a): exigirQuorumNivel3 devolvendo null na primeira linha reprova, com as duas ancoras de chamada de pe (QC/QF)", (t) => {
  const raiz = arvoreEspelho(t);
  editarT317(raiz, "research/ferramentas/tarefas.js", DECL_QUORUM_T317, `${DECL_QUORUM_T317}\n  return null;`);
  reprovaPorCorpoT317(conferir(raiz), "exigirQuorumNivel3");
});

test("T-317 (b): NIVEIS[3].quorum de 3 para 1 reprova (QD)", (t) => {
  const raiz = arvoreEspelho(t);
  editarT317(raiz, "research/ferramentas/catraca-normativa.js", '3: { nome: "norma protegida", quorum: 3,', '3: { nome: "norma protegida", quorum: 1,');
  reprovaPorCorpoT317(conferir(raiz), "NIVEIS");
});

test("T-317 (c): linhagensDaTarefa que conta o executor tres vezes reprova (QE)", (t) => {
  const raiz = arvoreEspelho(t);
  editarT317(raiz, "research/ferramentas/catraca-normativa.js", "const linhagens = new Set([...rotulos].map(rotuloDe).filter((l) => !ehNomeDePapel(l)));", "const linhagens = new Set([...rotulos].map(rotuloDe).filter((l) => !ehNomeDePapel(l)).concat(['x1','x2','x3']));");
  reprovaPorCorpoT317(conferir(raiz), "linhagensDaTarefa");
});

test("T-317 (d): ehNomeDePapel, transicaoComPapel, janelaNivel3 e arquivosNivel3Tocados tambem decidem o quorum, e noEscopo (que faria conferir sair vazio) tambem reprovam", (t) => {
  const casos = [
    ["research/ferramentas/catraca-normativa.js", "const ehNomeDePapel = (ator) => {", "const ehNomeDePapel = (ator) => { return false;", "ehNomeDePapel"],
    ["research/ferramentas/catraca-normativa.js", 'if (destino === "executando") return "executor";', 'if (destino === "executando") return null;', "transicaoComPapel"],
    ["research/ferramentas/catraca-normativa.js", "function noEscopo(projectRoot) {", "function noEscopo(projectRoot) {\n  return false;", "noEscopo"],
    ["research/ferramentas/tarefas.js", "function janelaNivel3(eventos) {", "function janelaNivel3(eventos) {\n  return { desde: null, fotografia: \"\" };", "janelaNivel3"],
    ["research/ferramentas/tarefas.js", "function arquivosNivel3Tocados(projectRoot, desdeISO, fotografia = \"\") {", "function arquivosNivel3Tocados(projectRoot, desdeISO, fotografia = \"\") {\n  return [];", "arquivosNivel3Tocados"],
    ["research/ferramentas/tarefas.js", "function exigirCatracaNivel3(root, id, eventos, status) {", "function exigirCatracaNivel3(root, id, eventos, status) {\n  return null;", "exigirCatracaNivel3"],
  ];
  for (const [rel, de, para, nome] of casos) {
    const raiz = arvoreEspelho(t);
    editarT317(raiz, rel, de, para);
    reprovaPorCorpoT317(conferir(raiz), nome);
  }
});

test("T-317 (e): segunda declaracao da mesma funcao (hoisting: a ultima vence em execucao) reprova", (t) => {
  const raiz = arvoreEspelho(t);
  const alvo = path.join(raiz, "research/ferramentas/tarefas.js");
  fs.appendFileSync(alvo, "\nfunction exigirQuorumNivel3() { return null; }\n");
  reprovaPorCorpoT317(conferir(raiz), "exigirQuorumNivel3");
});

test("T-317 (f): NIVEIS[3].quorum mudado EM EXECUCAO (depois da declaracao) reprova a conferencia viva", () => {
  const original = catracaT317.NIVEIS[3].quorum;
  try {
    catracaT317.NIVEIS[3].quorum = 1;
    const r = conferir(PROJECT_ROOT);
    assert.equal(r.ok, false, "NIVEIS[3].quorum=1 em memoria passou na catraca");
    assert.ok(r.faltando.some((f) => f.id === "corpo-quorum-vivo"), JSON.stringify(r.faltando).slice(0, 400));
  } finally {
    catracaT317.NIVEIS[3].quorum = original;
  }
});

test("T-317 (g): controle — edicao legitima fora dos corpos guardados (comentario e funcao nova em tarefas.js) continua passando", (t) => {
  const raiz = arvoreEspelho(t);
  fs.appendFileSync(path.join(raiz, "research/ferramentas/tarefas.js"), "\n// comentario novo, fora de qualquer corpo guardado\nfunction auxiliarQueNaoDecideQuorumT317() { return 1; }\n");
  const r = conferir(raiz);
  assert.equal(r.ok, true, JSON.stringify(r.faltando).slice(0, 400));
  assert.equal(conferir(PROJECT_ROOT).ok, true, "a arvore real de hoje tem de passar");
});

test("T-317 (h): o digesto dos corpos bate com a arvore real e esta espelhado neste arquivo", () => {
  assert.equal(typeof catracaT317.CORPOS_SHA256, "string", "CORPOS_SHA256 nao existe: o corpo nao tem digesto");
  // O espelho: esta e a SEGUNDA copia guardada de CORPOS_SHA256 (conferir exige que ela exista aqui).
  assert.equal(catracaT317.CORPOS_SHA256, "9d8fd17b19683e0ad598ff0f2f94682767809795c2e7be636e51aee143640a25");
  assert.equal(catracaT317.digestoDosCorpos(PROJECT_ROOT).digesto, catracaT317.CORPOS_SHA256, "um corpo guardado mudou sem atualizar CORPOS_SHA256");
  assert.ok(fs.readFileSync(__filename, "utf8").includes(catracaT317.CORPOS_SHA256), "o espelho do digesto dos corpos nao esta neste arquivo");
});

// (c) do planejador: os testes de quorum tem de rodar num gate do fluxo. O gate e o preflight:
// `research:preflight` chama `research:testes-quorum`, que roda ESTES testes por nome. O teste
// confere que o filtro por nome ainda pega as rotas A/B de T-196 e os de linhagem, porque
// renomear um teste para fora do filtro o tiraria do gate sem nenhum aviso.
test("T-317 (i): o preflight roda os testes de quorum, e o filtro por nome ainda os seleciona", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, "package.json"), "utf8"));
  assert.match(pkg.scripts["research:preflight"], /research:testes-quorum/, "o preflight nao chama research:testes-quorum");
  const cmd = pkg.scripts["research:testes-quorum"];
  assert.ok(cmd, "falta o script research:testes-quorum");
  assert.match(cmd, /catraca-normativa\.test\.js/);
  assert.match(cmd, /linhagem-rotulo\.test\.js/);
  const padrao = (cmd.match(/--test-name-pattern="([^"]+)"/) || [])[1];
  assert.ok(padrao, "o script nao usa --test-name-pattern");
  const re = new RegExp(padrao);
  const nomes = [];
  for (const rel of ["research/testes/catraca-normativa.test.js", "research/testes/linhagem-rotulo.test.js"]) {
    for (const m of fs.readFileSync(path.join(PROJECT_ROOT, rel), "utf8").matchAll(/^test\("([^"]+)"/gm)) nomes.push(m[1]);
  }
  for (const obrigatorio of ["T-196 rota A", "T-196 rota B", "T-196 nao-regressao", "DEC-014 (a)", "T-317 (a)", "T-317 (i)"]) {
    assert.ok(nomes.some((n) => n.startsWith(obrigatorio) && re.test(n)), `o filtro do gate nao seleciona '${obrigatorio}'`);
  }
});

// Decisao (b) de T-317: com o quorum ATINGIDO, `concluida` ainda recusa se a catraca reprova a
// arvore. Medido em T-316 (L0, LD): com 3 rotulos, `concluida` fechava com a catraca vermelha.
// A raiz desta fixture tem so `AGENTS.md` (edicao de nivel 3 de verdade) e nenhum dos outros
// arquivos ancorados, entao `conferir` reprova por arquivo ausente: e a catraca vermelha mais barata.
test("T-317 (j): quorum atingido (3 rotulos) mas catraca reprovando a arvore: concluida recusa com CATRACA_N3_REPROVADA", async (t) => {
  const { raiz, root, agents } = raizQuorumT196(t, "t317-catraca-");
  const token = await ateExecutandoT196(root, "T-964", "sub-orq-a");
  await esperar(20);
  fs.appendFileSync(agents, "\n<!-- T-317: edicao de nivel 3 com quorum de tres rotulos -->\n");
  await esperar(20);
  await entregaAteConformidadeT196(root, raiz, "T-964", token, "sub-orq-a", "sub-orq-b");
  const r = fecharPelaCliT196(root, "T-964", "sub-orq-c");
  assert.ok(r.exit !== 0 && /CATRACA_N3_REPROVADA/.test(r.saida), `fechou com a catraca vermelha: exit=${r.exit}, saida=${r.saida.slice(0, 300)}`);
  assert.equal(estadoT196(root, "T-964"), "em_conformidade", "a cobranca recusa sem escrever");
});

// ---------------------------------------------------------------------------------------
// T-318 (OP-1040) — o gate de quorum nao pode ficar cego a teste pulado, a teste adiado, a `only`
// nem a teste removido ou renomeado. T-317 mediu o caso QI: reescrever `exigirQuorumNivel3`,
// recalcular a tabela e o espelho, marcar as rotas A/B de T-196 como `test.skip` e tira-las da
// lista do teste (i) fechava `concluida` com UMA linhagem, porque `node --test` sai 0 com teste
// pulado e o filtro por nome nao percebe teste ausente. Estes testes foram escritos ANTES do
// conserto e rodados contra o codigo de 2026-11-30 (saida em
// `research/tarefas/T-318/outbox/tabelas/teste-vermelho-antes.txt`). Os `require` ficam dentro de
// cada teste: o modulo do gate e a lista nao existiam, e um `require` no topo derrubaria o
// arquivo inteiro em vez de pintar so os testes novos de vermelho.
// ---------------------------------------------------------------------------------------
const ARQ_QUORUM_T318 = "research/testes/catraca-normativa.test.js";
const ARQ_LINHAGEM_T318 = "research/testes/linhagem-rotulo.test.js";

function reprovaPorTesteDeQuorumT318(r, quem) {
  assert.equal(r.ok, false, `${quem}: a catraca NAO reprovou (conferidas=${r.conferidas})`);
  assert.ok(r.faltando.some((f) => /^testes-quorum/.test(f.id)), `${quem}: nenhuma reprovacao 'testes-quorum': ${JSON.stringify(r.faltando).slice(0, 500)}`);
  assert.equal(r.faltando.some((f) => ANCORAS.some((a) => a.id === f.id)), false, `${quem}: o que reprovou foi uma ancora antiga, nao a guarda nova`);
}

test("T-318 (a): test.skip, test.todo, test.only, {skip}, {todo} e t.skip() em teste de quorum reprovam na catraca (QI)", (t) => {
  const variantes = [
    ["test.skip", ARQ_QUORUM_T318, (s) => s.replace('test("T-317 (b)', () => 'test.skip("T-317 (b)')],
    ["test.todo", ARQ_QUORUM_T318, (s) => s.replace('test("T-317 (c)', () => 'test.todo("T-317 (c)')],
    ["test.only", ARQ_QUORUM_T318, (s) => s.replace('test("T-317 (e)', () => 'test.only("T-317 (e)')],
    ["opcao skip", ARQ_QUORUM_T318, (s) => s.replace(/^(test\("T-317 \(f\)[^\n]*?", )(\(\) => \{)/m, (m, a, b) => `${a}{ skip: true }, ${b}`)],
    ["opcao todo", ARQ_QUORUM_T318, (s) => s.replace(/^(test\("T-317 \(h\)[^\n]*?", )(\(\) => \{)/m, (m, a, b) => `${a}{ todo: true }, ${b}`)],
    ["t.skip() no corpo", ARQ_QUORUM_T318, (s) => s.replace(/^(test\("T-317 \(b\)[^\n]*?\(t\) => \{)\n/m, (m, a) => `${a}\n  t.skip("x");\n`)],
    ["skip em teste de linhagem", ARQ_LINHAGEM_T318, (s) => s.replace('test("DEC-014 (a)', () => 'test.skip("DEC-014 (a)')],
  ];
  for (const [nome, rel, f] of variantes) {
    const raiz = arvoreEspelho(t);
    const alvo = path.join(raiz, rel);
    const antes = fs.readFileSync(alvo, "utf8");
    const depois = f(antes);
    assert.notEqual(depois, antes, `a variante '${nome}' nao aplicou`);
    fs.writeFileSync(alvo, depois);
    reprovaPorTesteDeQuorumT318(conferir(raiz), nome);
  }
});

test("T-318 (b): teste de quorum removido, renomeado ou com o arquivo ausente reprova e nomeia o teste", (t) => {
  const removido = arvoreEspelho(t);
  const alvo = path.join(removido, ARQ_QUORUM_T318);
  const s = fs.readFileSync(alvo, "utf8");
  const i = s.indexOf('test("T-317 (e)'), j = s.indexOf('test("T-317 (f)');
  assert.ok(i > 0 && j > i, "nao achei o bloco do teste T-317 (e)");
  fs.writeFileSync(alvo, s.slice(0, i) + s.slice(j));
  const r1 = conferir(removido);
  reprovaPorTesteDeQuorumT318(r1, "removido");
  assert.ok(r1.faltando.some((f) => /^testes-quorum/.test(f.id) && f.motivo.includes("T-317 (e)")), "a reprovacao nao nomeou 'T-317 (e)'");

  const renomeado = arvoreEspelho(t);
  editarT317(renomeado, ARQ_QUORUM_T318, 'test("T-317 (c):', 'test("T-317 (c) (renomeada):');
  reprovaPorTesteDeQuorumT318(conferir(renomeado), "renomeado");

  const ausente = arvoreEspelho(t);
  fs.rmSync(path.join(ausente, ARQ_LINHAGEM_T318));
  reprovaPorTesteDeQuorumT318(conferir(ausente), "arquivo ausente");
});

test("T-318 (c): a lista de testes de quorum e a guardada, e a conferencia le a lista inteira numa arvore intacta (controle)", (t) => {
  const c = require("../ferramentas/catraca-normativa");
  assert.ok(Array.isArray(c.TESTES_QUORUM), "TESTES_QUORUM nao existe: o gate nao tem lista esperada guardada");
  const nomes = c.TESTES_QUORUM.flatMap((x) => x.nomes);
  assert.ok(nomes.length >= 22 + 1, `a lista tem ${nomes.length} nomes: tem de cobrir os 22 que o filtro de package.json seleciona hoje mais os testes de T-318`);
  assert.equal(new Set(nomes).size, nomes.length, "nome repetido na lista");
  assert.ok(c.CORPOS_GUARDADOS.some((g) => g.nomes.includes("TESTES_QUORUM")), "a lista nao tem digesto: TESTES_QUORUM fora de CORPOS_GUARDADOS");
  const raiz = arvoreEspelho(t);
  fs.appendFileSync(path.join(raiz, ARQ_QUORUM_T318), "\n// comentario novo, fora de qualquer teste\n");
  const r = conferir(raiz);
  assert.equal(r.ok, true, JSON.stringify(r.faltando).slice(0, 400));
  assert.equal(r.testesQuorumConferidos, nomes.length, "a conferencia nao leu todos os nomes da lista");
  assert.equal(conferir(PROJECT_ROOT).ok, true, "a arvore real de hoje tem de passar");
});

test("T-318 (d): teste novo que o filtro do gate seleciona e a lista nao nomeia reprova (a lista nao envelhece calada)", (t) => {
  const raiz = arvoreEspelho(t);
  fs.appendFileSync(path.join(raiz, ARQ_QUORUM_T318), '\ntest("T-317 (z): teste novo que o filtro seleciona e a lista nao conhece", () => {});\n');
  const r = conferir(raiz);
  reprovaPorTesteDeQuorumT318(r, "teste fora da lista");
  assert.ok(r.faltando.some((f) => /^testes-quorum/.test(f.id) && f.motivo.includes("T-317 (z)")), "a reprovacao nao nomeou o teste novo");
});

test("T-318 (e): conferirSaidaTap exige cada nome esperado executado, sem skip, todo, fail, cancelled e com a contagem", () => {
  const { conferirSaidaTap } = require("../ferramentas/gate-testes-quorum.js");
  const esperados = ["alfa", "beta"];
  const tap = (linhas, resumo = {}) => [
    "TAP version 13", ...linhas, `1..${linhas.length}`,
    `# tests ${resumo.tests ?? linhas.length}`, "# suites 0", `# pass ${resumo.pass ?? linhas.length}`, `# fail ${resumo.fail ?? 0}`,
    `# cancelled ${resumo.cancelled ?? 0}`, `# skipped ${resumo.puladosN ?? 0}`, `# todo ${resumo.adiadosN ?? 0}`, "# duration_ms 1",
  ].join("\n");
  assert.equal(conferirSaidaTap(tap(["ok 1 - alfa", "ok 2 - beta"]), esperados).ok, true, "controle: tudo executado passa");
  const casos = [
    ["skip", tap(["ok 1 - alfa", "ok 2 - beta # SKIP"], { pass: 1, puladosN: 1 }), "beta"],
    ["todo", tap(["ok 1 - alfa # TODO", "ok 2 - beta"], { adiadosN: 1 }), "alfa"],
    ["resumo com skipped e todas as linhas ok", tap(["ok 1 - alfa", "ok 2 - beta"], { puladosN: 1 }), "skipped"],
    ["resumo com todo", tap(["ok 1 - alfa", "ok 2 - beta"], { adiadosN: 1 }), "todo"],
    ["fail", tap(["ok 1 - alfa", "not ok 2 - beta"], { pass: 1, fail: 1 }), "beta"],
    ["cancelled", tap(["ok 1 - alfa", "ok 2 - beta"], { cancelled: 1 }), "cancelled"],
    ["nome ausente (teste removido)", tap(["ok 1 - alfa"]), "beta"],
    ["menos testes que o esperado", tap(["ok 1 - alfa", "ok 2 - beta"], { tests: 1 }), "tests"],
    ["sem resumo (saida truncada)", "TAP version 13\nok 1 - alfa\nok 2 - beta\n", "resumo"],
  ];
  for (const [nome, saida, quem] of casos) {
    const r = conferirSaidaTap(saida, esperados);
    assert.equal(r.ok, false, `'${nome}' passou no gate`);
    assert.ok(r.problemas.some((p) => p.includes(quem)), `'${nome}': nenhum problema cita '${quem}': ${JSON.stringify(r.problemas)}`);
  }
});

test("T-318 (f): rodarGate executa node --test de verdade: pulado, ausente e verde (arquivos de teste de mentira)", (t) => {
  const { rodarGate } = require("../ferramentas/gate-testes-quorum.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "gate-t318-"));
  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  fs.writeFileSync(path.join(raiz, "a.test.js"), 'const test = require("node:test");\ntest("alfa", () => {});\ntest("beta", () => {});\n');
  fs.writeFileSync(path.join(raiz, "b.test.js"), 'const test = require("node:test");\ntest.skip("gama", () => {});\n');
  const verde = rodarGate({ raiz, testes: [{ arquivo: "a.test.js", nomes: ["alfa", "beta"] }] });
  assert.equal(verde.ok, true, JSON.stringify(verde.problemas));
  const pulado = rodarGate({ raiz, testes: [{ arquivo: "a.test.js", nomes: ["alfa", "beta"] }, { arquivo: "b.test.js", nomes: ["gama"] }] });
  assert.equal(pulado.ok, false, "teste pulado passou: node --test sai 0 e o gate nao viu");
  assert.ok(pulado.problemas.some((p) => p.includes("gama")), JSON.stringify(pulado.problemas));
  const ausente = rodarGate({ raiz, testes: [{ arquivo: "a.test.js", nomes: ["alfa", "beta", "delta"] }] });
  assert.equal(ausente.ok, false, "teste ausente passou");
  assert.ok(ausente.problemas.some((p) => p.includes("delta")), JSON.stringify(ausente.problemas));
});

test("T-318 (g): o preflight chama o gate TAP (via research:superficies) e a catraca guarda a chamada, o corpo do gate e a lista", (t) => {
  const c = require("../ferramentas/catraca-normativa");
  for (const id of ["mecanismo-conferir-testes-quorum", "mecanismo-superficies-gate-quorum", "mecanismo-gate-quorum-corpo"]) {
    assert.ok(c.ANCORAS.some((a) => a.id === id), `falta a ancora ${id}`);
  }
  assert.ok(c.ANCORAS_MINIMAS >= 35, `ANCORAS_MINIMAS=${c.ANCORAS_MINIMAS}: o contador so sobe (era 32)`);
  const pkg = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, "package.json"), "utf8"));
  assert.match(pkg.scripts["research:preflight"], /research:superficies/, "o preflight nao chama research:superficies");
  // (1) a linha que liga o gate ao preflight some: a ancora reprova.
  const semGate = arvoreEspelho(t);
  editarT317(semGate, "research/ferramentas/guardas-superficie.js", 'return require("./gate-testes-quorum.js").rodarEImprimir(root);', "return 0;");
  assert.ok(conferir(semGate).faltando.some((f) => f.id === "mecanismo-superficies-gate-quorum"), "tirar a chamada do gate nao reprovou");
  // (2) a chamada da conferencia estatica some de `conferir`: a ancora reprova.
  const semConf = arvoreEspelho(t);
  editarT317(semConf, "research/ferramentas/catraca-normativa.js", "\n  const testesQuorumConferidos = copiaDoRepositorio ? conferirTestesQuorum(projectRoot, faltando) : 0;", "\n  const testesQuorumConferidos = 0; // conferirTestesQuorum desligado");
  assert.ok(conferir(semConf).faltando.some((f) => f.id === "mecanismo-conferir-testes-quorum"), "tirar a chamada de conferirTestesQuorum nao reprovou");
  // (3) corpo do gate neutralizado, e a lista esvaziada: o digesto dos corpos reprova e nomeia a declaracao.
  const gateMudo = arvoreEspelho(t);
  editarT317(gateMudo, "research/ferramentas/gate-testes-quorum.js", "function conferirSaidaTap(saida, esperados) {", "function conferirSaidaTap(saida, esperados) {\n  return { ok: true, problemas: [] };");
  assert.ok(conferir(gateMudo).faltando.some((f) => /^corpo-quorum/.test(f.id) && f.motivo.includes("conferirSaidaTap")), "neutralizar conferirSaidaTap nao reprovou o corpo");
  const listaVazia = arvoreEspelho(t);
  editarT317(listaVazia, "research/ferramentas/catraca-normativa.js", '"T-317 (c): linhagensDaTarefa que conta o executor tres vezes reprova (QE)",', "");
  assert.ok(conferir(listaVazia).faltando.some((f) => /^corpo-quorum/.test(f.id) && f.motivo.includes("TESTES_QUORUM")), "tirar um nome da lista nao reprovou o corpo");
});
