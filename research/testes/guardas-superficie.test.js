// research-meta
// id: research.testes.guardas-superficie
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
"use strict";

// Suite de `research/ferramentas/guardas-superficie.js` (T-242; OP-907, OP-909). Layout apos a
// instalacao: research/ferramentas/guardas-superficie.js e research/testes/guardas-superficie.test.js.
// Fixtures vivem em diretorio temporario do sistema; o repositorio vivo so e LIDO (ultimo teste).

const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const g = require("../ferramentas/guardas-superficie.js");

const RAIZ_VIVA = path.resolve(__dirname, "..", "..");
const sha = (t) => crypto.createHash("sha256").update(Buffer.from(t, "utf8")).digest("hex");

const BLOCO = "## Estado Atual\n\n### Objetivo 1\n**Status: ALCANCADO**";
const objetivos = (bloco = BLOCO, notas = "") =>
  `---\nid: x.obj\n---\n\n# Objetivos\n\n<!-- inicio-texto-do-dono -->\n${bloco}\n<!-- fim-texto-do-dono -->\n\n## Notas datadas\n${notas}`;
const linhaLog = (n, papel, origem, tipo, motivo, digest = "0".repeat(12)) => `| ${n} | 2026-10-12 | ${papel} | ${origem} | ${tipo} | ${motivo} | ${digest} |`;
const log = (alvo, linhasTexto) => [
  "---", `id: x.log.${sha(alvo).slice(0, 6)}`, "tipo_documento: operacao.historico_arquivo", "estado_documental: ativo",
  "autoria: Guilherme Farias Lima", `alvo: ${alvo}`, "criado_em: 2026-10-12", "atualizado_em: 2026-10-12", "---", "",
  "## Entradas", "", "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
  "|--:|------|-------|--------|--------------|--------|---------------|", ...linhasTexto, ""].join("\n");

function sidecar(alvo, bytes, extra = {}) {
  const c = {
    id: `fx.${sha(alvo).slice(0, 8)}`, tipo_documento: "evidencia.fonte_primaria", estado_documental: "final",
    autoria: "Guilherme Farias Lima", criado_em: "2026-10-12", atualizado_em: "2026-10-12",
    alvo, alvo_sha256: sha(bytes), alvo_bytes: Buffer.byteLength(bytes), origem: "T-777 (etapa 0)", gerado_por: "agente-cientifico",
    ator: "cientifico-T777-s1", tarefa_id: "T-777", fonte_referencia: `"https://exemplo.org/a.txt (sha256 ${sha(bytes)})"`, ...extra,
  };
  return ["---", ...Object.entries(c).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}: ${v}`), "---", "", "# sidecar", ""].join("\n");
}

function montar() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "t242-guardas-"));
  const w = (rel, conteudo) => { const f = path.join(root, ...rel.split("/")); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, conteudo, "utf8"); };
  const r = (rel) => fs.readFileSync(path.join(root, ...rel.split("/")), "utf8");
  // (a) objetivos com pino na criacao
  w("research/objetivos/OBJETIVOS.md", objetivos());
  w("research/objetivos/OBJETIVOS.log.md", log("research/objetivos/OBJETIVOS.md",
    [linhaLog(1, "revisor-integrador", "T-237", "criacao", `copia verbatim (sha256 do bloco ${sha(BLOCO).slice(0, 16)}), sem nota`)]));
  // (b) T-777 com montador cientifico-T777-s1
  w("research/tarefas/T-777/eventos/000003-tarefa-transicao.md",
    "---\ntarefa_id: T-777\ntipo_evento: tarefa.transicao\nestado_anterior: contexto_pendente\nestado_destino: montando_contexto\nator: cientifico-T777-s1\n---\n\n# e\n");
  const txt = "texto integral externo\n";
  w("fontes/fontes-t777/a.txt", txt);
  const sc = sidecar("fontes/fontes-t777/a.txt", txt);
  w("fontes/fontes-t777/a.txt.meta.md", sc);
  w("fontes/fontes-t777/a.txt.meta.log.md", log("fontes/fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-777", "criacao", "sidecar criado com a copia na etapa 0", sha(sc).slice(0, 12))]));
  // (c) artigo com nota e historico em ordem
  const antes = "\\section{A}\ntexto\n";
  const nota = "% --- nota datada T-900 / OP-900 (2026-10-12) ---\n\\paragraph{Nota} interna\n% --- fim da nota datada T-900 ---\n";
  w("artigos/x/main.tex", antes + nota);
  w("artigos/x/main.tex.log.md", log("artigos/x/main.tex", [
    linhaLog(1, "revisor-integrador", "T-900", "criacao", "arquivo anterior a regra da secao 7; estado antes da nota", sha(antes).slice(0, 12)),
    linhaLog(2, "revisor-integrador", "T-900", "extensao", "nota datada T-900 acrescentada; pdf defasado", sha(antes + nota).slice(0, 12))]));
  return { root, w, r, issues: () => g.conferirSuperficies(root, []).issues, limpar: () => fs.rmSync(root, { recursive: true, force: true }) };
}

const com = (fn) => () => { const f = montar(); try { fn(f); } finally { f.limpar(); } };
const acusa = (achados, trecho) => assert(achados.some((i) => i.includes(trecho)), `esperava '${trecho}' em ${JSON.stringify(achados)}`);

function registrar() {
  test("T-242: fixture conforme nao gera issue", com((f) => assert.deepEqual(f.issues(), [])));

  // ---- (a) bloco do dono -------------------------------------------------------------
  test("T-242 (a): bloco do dono editado sem entrada de historico reprova", com((f) => {
    f.w("research/objetivos/OBJETIVOS.md", objetivos(BLOCO.replace("ALCANCADO", "EM EXPANSAO")));
    acusa(f.issues(), "o bloco do dono mudou");
  }));

  test("T-242 (a): agente edita o bloco E grava novo pino com seu papel: reprova", com((f) => {
    const novo = BLOCO.replace("ALCANCADO", "EM EXPANSAO");
    f.w("research/objetivos/OBJETIVOS.md", objetivos(novo));
    const antigo = f.r("research/objetivos/OBJETIVOS.log.md").trimEnd();
    f.w("research/objetivos/OBJETIVOS.log.md", `${antigo}\n${linhaLog(2, "revisor-integrador", "T-999", "correcao", `ajuste (sha256 do bloco ${sha(novo).slice(0, 16)})`)}\n`);
    acusa(f.issues(), "foi gravado por papel 'revisor-integrador'");
  }));

  test("T-242 (a): papel dono com origem que nao e dono reprova", com((f) => {
    const novo = BLOCO.replace("ALCANCADO", "EM EXPANSAO");
    f.w("research/objetivos/OBJETIVOS.md", objetivos(novo));
    const antigo = f.r("research/objetivos/OBJETIVOS.log.md").trimEnd();
    f.w("research/objetivos/OBJETIVOS.log.md", `${antigo}\n${linhaLog(2, "dono", "T-999", "correcao", `ajuste (sha256 do bloco ${sha(novo).slice(0, 16)})`)}\n`);
    acusa(f.issues(), "foi gravado por papel 'dono'");
  }));

  test("T-242 (a): o dono edita o bloco e registra o pino com papel dono e origem dono: passa", com((f) => {
    const novo = BLOCO.replace("ALCANCADO", "EM EXPANSAO");
    f.w("research/objetivos/OBJETIVOS.md", objetivos(novo));
    const antigo = f.r("research/objetivos/OBJETIVOS.log.md").trimEnd();
    f.w("research/objetivos/OBJETIVOS.log.md", `${antigo}\n${linhaLog(2, "dono", "dono (Guilherme)", "correcao", `status do objetivo 1 muda (sha256 do bloco ${sha(novo).slice(0, 16)})`)}\n`);
    assert.deepEqual(f.issues(), []);
  }));

  test("T-242 (a): nota datada fora do bloco nao dispara a guarda", com((f) => {
    f.w("research/objetivos/OBJETIVOS.md", objetivos(BLOCO, "\n### Nota 1\ntexto de agente\n"));
    assert.deepEqual(f.issues(), []);
  }));

  test("T-242 (a): marcador duplicado, ausente ou invertido reprova", com((f) => {
    f.w("research/objetivos/OBJETIVOS.md", objetivos().replace("<!-- fim-texto-do-dono -->", "<!-- fim-texto-do-dono -->\n<!-- fim-texto-do-dono -->"));
    acusa(f.issues(), "marcadores do bloco do dono");
    f.w("research/objetivos/OBJETIVOS.md", "---\nid: x\n---\n\nsem marcadores\n");
    acusa(f.issues(), "marcadores do bloco do dono");
    f.w("research/objetivos/OBJETIVOS.md", "---\nid: x\n---\n<!-- fim-texto-do-dono -->\n" + BLOCO + "\n<!-- inicio-texto-do-dono -->\n");
    acusa(f.issues(), "antes do de inicio");
  }));

  test("T-242 (a): historico ausente, sem pino, e arquivo ausente reprovam", com((f) => {
    f.w("research/objetivos/OBJETIVOS.log.md", log("research/objetivos/OBJETIVOS.md", [linhaLog(1, "revisor-integrador", "T-237", "criacao", "copia verbatim sem pino algum aqui")]));
    acusa(f.issues(), "sem pino");
    fs.rmSync(path.join(f.root, "research/objetivos/OBJETIVOS.log.md"));
    acusa(f.issues(), "OBJETIVOS.log.md: ausente");
    fs.rmSync(path.join(f.root, "research/objetivos/OBJETIVOS.md"));
    acusa(f.issues(), "OBJETIVOS.md: ausente");
  }));

  test("T-242 (a): CRLF no arquivo nao muda o digest do bloco", com((f) => {
    f.w("research/objetivos/OBJETIVOS.md", objetivos().replace(/\n/g, "\r\n"));
    assert.deepEqual(f.issues(), []);
  }));

  // ---- (b) fontes-tNNN ---------------------------------------------------------------
  test("T-242 (b): raiz fontes-tNNN sem tarefa NNN reprova", com((f) => {
    const txt = "x\n"; f.w("fontes/fontes-t888/b.txt", txt);
    const sc = sidecar("fontes/fontes-t888/b.txt", txt, { tarefa_id: "T-888" });
    f.w("fontes/fontes-t888/b.txt.meta.md", sc);
    f.w("fontes/fontes-t888/b.txt.meta.log.md", log("fontes/fontes-t888/b.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-888", "criacao", "sidecar criado com a copia", sha(sc).slice(0, 12))]));
    acusa(f.issues(), "fontes/fontes-t888/: sem tarefa T-888");
  }));

  test("T-242 (b): tarefa NNN sem evento de entrada em montando_contexto reprova", com((f) => {
    fs.rmSync(path.join(f.root, "research/tarefas/T-777/eventos/000003-tarefa-transicao.md"));
    acusa(f.issues(), "nao tem evento de entrada em montando_contexto");
  }));

  test("T-242 (b): sidecar de ator que nao montou a tarefa da raiz reprova", com((f) => {
    const txt = "texto integral externo\n";
    const sc = sidecar("fontes/fontes-t777/a.txt", txt, { ator: "cientifico-T231-s1" });
    f.w("fontes/fontes-t777/a.txt.meta.md", sc);
    f.w("fontes/fontes-t777/a.txt.meta.log.md", log("fontes/fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-231", "criacao", "sidecar criado com a copia", sha(sc).slice(0, 12))]));
    acusa(f.issues(), "criada por ator diferente da tarefa da raiz");
  }));

  test("T-242 (b): tarefa_id do sidecar diferente da raiz reprova (tarefa posterior em raiz alheia)", com((f) => {
    const txt = "texto integral externo\n";
    const sc = sidecar("fontes/fontes-t777/a.txt", txt, { tarefa_id: "T-778" });
    f.w("fontes/fontes-t777/a.txt.meta.md", sc);
    f.w("fontes/fontes-t777/a.txt.meta.log.md", log("fontes/fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-778", "criacao", "sidecar criado com a copia", sha(sc).slice(0, 12))]));
    acusa(f.issues(), "difere da tarefa dona da raiz");
  }));

  test("T-242 (b): copia que nao e verbatim do sidecar reprova (bytes e tamanho)", com((f) => {
    f.w("fontes/fontes-t777/a.txt", "texto integral externo, EDITADO\n");
    const achados = f.issues();
    acusa(achados, "a copia nao e verbatim do sidecar");
    acusa(achados, "'alvo_bytes'");
  }));

  test("T-242 (b): script, saida e extrato sem sidecar na raiz reprovam", com((f) => {
    f.w("fontes/fontes-t777/scripts/excerto.js", "// script do projeto\n");
    f.w("fontes/fontes-t777/portao/saida.json", "{}\n");
    const achados = f.issues();
    acusa(achados, "fontes/fontes-t777/scripts/excerto.js: arquivo sem sidecar");
    acusa(achados, "fontes/fontes-t777/portao/saida.json: arquivo sem sidecar");
  }));

  test("T-242 (b): fonte_referencia ausente ou que nao e URL nem git show de 40 hex reprova", com((f) => {
    const txt = "texto integral externo\n";
    for (const [extra, trecho] of [[{ fonte_referencia: undefined }, "sem 'fonte_referencia'"], [{ fonte_referencia: '"git show HEAD:legacy/x"' }, "nao e URL nem 'git show"], [{ fonte_referencia: '"visto num site"' }, "nao e URL nem 'git show"]]) {
      const sc = sidecar("fontes/fontes-t777/a.txt", txt, extra);
      f.w("fontes/fontes-t777/a.txt.meta.md", sc);
      f.w("fontes/fontes-t777/a.txt.meta.log.md", log("fontes/fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-777", "criacao", "sidecar criado com a copia", sha(sc).slice(0, 12))]));
      acusa(f.issues(), trecho);
    }
    const ok = sidecar("fontes/fontes-t777/a.txt", txt, { fonte_referencia: `"git show ${"a".repeat(40)}:legacy/brain/README.md (commit ${"a".repeat(40)})"` });
    f.w("fontes/fontes-t777/a.txt.meta.md", ok);
    f.w("fontes/fontes-t777/a.txt.meta.log.md", log("fontes/fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-777", "criacao", "sidecar criado com a copia", sha(ok).slice(0, 12))]));
    assert.deepEqual(f.issues(), []);
  }));

  test("T-242 (b): sidecar editado depois do historico (troca de alvo_sha256) reprova; correcao e proibida", com((f) => {
    f.w("fontes/fontes-t777/a.txt", "texto trocado\n");
    const sc = f.r("fontes/fontes-t777/a.txt.meta.md").replace(/alvo_sha256: .*/, `alvo_sha256: ${sha("texto trocado\n")}`).replace(/alvo_bytes: .*/, `alvo_bytes: ${Buffer.byteLength("texto trocado\n")}`);
    f.w("fontes/fontes-t777/a.txt.meta.md", sc);
    acusa(f.issues(), "o sidecar mudou depois da ultima entrada do historico");
    const antigo = f.r("fontes/fontes-t777/a.txt.meta.log.md").trimEnd();
    f.w("fontes/fontes-t777/a.txt.meta.log.md", `${antigo}\n${linhaLog(2, "agente-cientifico", "T-777", "correcao", "troca a copia por outra versao", sha(sc).slice(0, 12))}\n`);
    acusa(f.issues(), "entrada 'correcao' num sidecar");
  }));

  test("T-242 (b): fontes-t225 e excecao historica nomeada; outra raiz de mesmo padrao nao e", com((f) => {
    f.w("fontes/fontes-t225/scripts/excerto.js", "// misto, como o precedente\n");
    assert.deepEqual(f.issues(), []);
    f.w("fontes/fontes-t226/scripts/excerto.js", "// nao e excecao\n");
    acusa(f.issues(), "fontes/fontes-t226/");
    assert(g.EXCECOES_FONTES_T.has("fontes-t225") && g.EXCECOES_FONTES_T.size === 1);
  }));

  // T-328: antes o diretorio fora do padrao era IGNORADO; agora `fontes/<outra-coisa>/` e `fontes-tNNN/` na raiz reprovam (a guarda nao
  // varre os arquivos dele, mas acusa a pasta). Fora de `fontes/`, pasta qualquer continua sem guarda.
  test("T-242/T-328 (b): diretorio que nao e fontes-tNNN nao e varrido, mas e acusado sob fontes/", com((f) => {
    f.w("fontes/fontes-txyz/solto.txt", "x\n"); f.w("outra/solto.txt", "x\n");
    const achados = f.issues();
    assert.equal(achados.length, 1, JSON.stringify(achados));
    acusa(achados, "fontes/fontes-txyz/: fora do padrao");
    assert(!achados.some((i) => i.includes("solto.txt")));
  }));

  // ---- (c) artigos/ ------------------------------------------------------------------
  test("T-242 (c): nota datada em artigos/ sem historico reprova (.tex e .md)", com((f) => {
    fs.rmSync(path.join(f.root, "artigos/x/main.tex.log.md"));
    acusa(f.issues(), "artigos/x/main.tex: tem nota datada e nao tem historico");
    f.w("artigos/y/README.md", "# a\n<!-- --- nota datada T-901 / OP-901 (2026-10-12) --- -->\ntexto\n<!-- --- fim da nota datada T-901 --- -->\n");
    acusa(f.issues(), "artigos/y/README.md: tem nota datada e nao tem historico companheiro 'README.log.md'");
  }));

  test("T-242 (c): historico de .md usa X.log.md e conforme passa", com((f) => {
    const md = "# a\n<!-- --- nota datada T-901 / OP-901 (2026-10-12) --- -->\ntexto\n";
    f.w("artigos/y/README.md", md);
    f.w("artigos/y/README.log.md", log("artigos/y/README.md", [
      linhaLog(1, "revisor-integrador", "T-901", "criacao", "arquivo anterior a regra da secao 7", sha("# a\n").slice(0, 12)),
      linhaLog(2, "revisor-integrador", "T-901", "extensao", "nota datada T-901 acrescentada", sha(md).slice(0, 12))]));
    assert.deepEqual(f.issues(), []);
  }));

  test("T-242 (c): historico sem extensao, sem criacao inicial ou com digest velho reprova", com((f) => {
    const tex = f.r("artigos/x/main.tex");
    f.w("artigos/x/main.tex", `${tex}% edicao posterior\n`);
    acusa(f.issues(), "mudou fora do historico");
    f.w("artigos/x/main.tex.log.md", log("artigos/x/main.tex", [linhaLog(1, "revisor-integrador", "T-900", "criacao", "arquivo anterior a regra da secao 7", sha(`${tex}% edicao posterior\n`).slice(0, 12))]));
    acusa(f.issues(), "nenhuma entrada 'extensao'");
    f.w("artigos/x/main.tex.log.md", log("artigos/x/main.tex", [linhaLog(1, "revisor-integrador", "T-900", "extensao", "nota datada sem criacao anterior", sha(`${tex}% edicao posterior\n`).slice(0, 12))]));
    acusa(f.issues(), "a primeira entrada deve ser 'criacao'");
  }));

  test("T-242 (c): artigo sem nota datada nao exige historico; binario e fora do padrao sao ignorados", com((f) => {
    f.w("artigos/z/main.tex", "\\section{B}\nsem nota\n");
    fs.writeFileSync(path.join(f.root, "artigos/z/lixo.tex"), Buffer.from([0xff, 0xfe, 0x00, 0x25]));
    f.w("artigos/z/figura.svg", "% --- nota datada T-1 ---\n");
    assert.deepEqual(f.issues(), []);
    const r = g.conferirNotasEmArtigos(f.root, []);
    assert.equal(r.ignorados, 1); assert.equal(r.comNota, 1);
  }));

  test("T-242: CLI sai com 1 e lista o issue quando uma guarda dispara (processo real)", com((f) => {
    // a CLI resolve a raiz por __dirname; copia o modulo e suas duas dependencias para a raiz temporaria
    for (const n of ["guardas-superficie", "metadata", "historico", "gate-testes-quorum"]) { // T-318: main() chama o gate de quorum (sem catraca na raiz, ele nao se aplica)
      fs.mkdirSync(path.join(f.root, "research/ferramentas"), { recursive: true });
      fs.copyFileSync(path.join(__dirname, "..", "ferramentas", `${n}.js`), path.join(f.root, "research/ferramentas", `${n}.js`));
    }
    // T-328: `guardas-superficie.js` resolve o padrao das raizes de fonte por lib/legado.js.
    fs.mkdirSync(path.join(f.root, "lib"), { recursive: true });
    fs.copyFileSync(path.join(__dirname, "..", "..", "lib", "legado.js"), path.join(f.root, "lib", "legado.js"));
    const { spawnSync } = require("node:child_process");
    const exec = () => spawnSync(process.execPath, [path.join(f.root, "research/ferramentas/guardas-superficie.js")], { encoding: "utf8" });
    const ok = exec(); assert.equal(ok.status, 0, ok.stderr); assert.match(ok.stdout, /\[SUPERFICIES\] PASSOU/);
    f.w("research/objetivos/OBJETIVOS.md", objetivos(BLOCO.replace("ALCANCADO", "X")));
    const ruim = exec(); assert.equal(ruim.status, 1); assert.match(ruim.stderr, /o bloco do dono mudou/);
  }));

  // ---- arvore real -------------------------------------------------------------------
  test("T-242: a arvore real do repositorio passa nas tres guardas", () => {
    const r = g.conferirSuperficies(RAIZ_VIVA, []);
    assert.deepEqual(r.issues, []);
    assert(r.bloco === 1 && r.artigos.comNota >= 3, `controle positivo: ${JSON.stringify(r)}`);
  });
}

if (require.main === module) registrar();

module.exports = { registrar, montar };
