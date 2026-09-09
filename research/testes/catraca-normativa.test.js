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

const { ANCORAS, ANCORAS_MINIMAS, ARQUIVOS_N3, conferir, conferirCatraca, linhagemDe, noEscopo, normalizar } = require("../ferramentas/catraca-normativa");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

// Copia so os arquivos de nivel 3 para uma raiz de mentira. A catraca le exatamente esses,
// entao a arvore de teste e pequena e a prova continua sendo sobre o texto REAL de hoje.
function arvoreEspelho(t) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "catraca-t176-"));
  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  for (const rel of ARQUIVOS_N3) {
    const origem = path.join(PROJECT_ROOT, rel);
    if (!fs.existsSync(origem)) continue;
    const destino = path.join(raiz, rel);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(origem, destino);
  }
  return raiz;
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
