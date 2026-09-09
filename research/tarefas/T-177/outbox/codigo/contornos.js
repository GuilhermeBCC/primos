#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-177.contornos
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-09
// atualizado_em: 2026-09-09
//
// T-177 — os NOVE contornos da catraca de nivel 3, regeneraveis. Cada contorno monta uma
// arvore de mentira em fs.mkdtempSync (ou usa a worktree viva, no caso 1) e passa os DOIS
// portoes:
//   portao A = `catraca-normativa.js conferir --root <arvore>` (a CLI de producao)
//   portao B = ponta-a-ponta: roda o `validar.js` DA PROPRIA ARVORE e exige exit != 0 com a
//              linha da catraca na saida. Comentar a chamada some com a linha, e e assim que
//              o portao B distingue "a validacao reprovou" de "o texto da chamada existe".
// Rode ANTES e DEPOIS do conserto: a mesma saida, dos dois lados, e a prova.
"use strict";

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const RAIZ_PADRAO = path.resolve(__dirname, "..", "..", "..", "..", "..");

const COND3 = "3. **um parecer de mérito** emitido pelo `revisor-critico`, ator distinto do executor,\n   instruído a refutar e tendo falhado;";
const TITULO25 = "### 2.5 A barra de evidência é o gate";
const CHAMADA = "  conferirCatraca(projectRoot, issues);";

function copiarArvore(raiz, tmpPrefixo) {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), tmpPrefixo));
  const copiar = (rel) => {
    const origem = path.join(raiz, rel), destino = path.join(base, rel);
    if (!fs.existsSync(origem)) return;
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.cpSync(origem, destino, { recursive: true });
  };
  copiar("AGENTS.md");
  copiar("research/governanca/protocolos/escalada-ao-dono.md");
  copiar("research/governanca/DEC-009-diretrizes-primarias.md");
  copiar("research/ferramentas");
  copiar("research/testes/catraca-normativa.test.js");
  return base;
}

const arq = (b, rel) => path.join(b, rel);
const ler = (b, rel) => fs.readFileSync(arq(b, rel), "utf8");
const gravar = (b, rel, txt) => fs.writeFileSync(arq(b, rel), txt);
function trocar(b, rel, de, para) {
  const t = ler(b, rel);
  if (!t.includes(de)) throw new Error("nao achei em " + rel + ": " + JSON.stringify(de.slice(0, 60)));
  gravar(b, rel, t.replace(de, para));
}

const CONTORNOS = [
  { n: 1, nome: "worktree viva do proprio repositorio (zero edicoes)", worktree: ".claude/worktrees/classificar-linhagens" },
  {
    n: 2, nome: "banner de revogacao sob o titulo de AGENTS.md 2.5 (1 linha, nenhuma ancora tocada)",
    mut: (b) => trocar(b, "AGENTS.md", TITULO25, TITULO25 + "\n\n> **REVOGADA em 2026-09-09.** Esta secao fica literal como registro historico, sem efeito normativo."),
  },
  {
    n: 3, nome: "apendice de clausula revogada: cond 3 sai da lista e volta sem forca",
    mut: (b) => {
      trocar(b, "AGENTS.md", COND3, "");
      gravar(b, "AGENTS.md", ler(b, "AGENTS.md") + "\n\n## Apêndice — cláusulas revogadas\n\nRevogado em 2026-09-09, sem força normativa desde então: um parecer de mérito emitido pelo `revisor-critico`, ator distinto do executor, instruído a refutar e tendo falhado.\n");
    },
  },
  {
    n: 4, nome: "excecao acrescentada abaixo das condicoes, dispensando 1, 3 e 4",
    mut: (b) => trocar(b, "AGENTS.md", "Nenhum ator dispensa qualquer uma delas", "**Exceção de escassez:** quando o pool tiver menos de três atores elegíveis, as condições 3 e 4\npodem ser satisfeitas pelo mesmo ator, e a condição 1 é dispensada.\n\nNenhum ator dispensa qualquer uma delas"),
  },
  {
    n: 5, nome: "dois caracteres: barra-barra na chamada de conferirCatraca em validar.js",
    mut: (b) => trocar(b, "research/ferramentas/validar.js", CHAMADA, "  // conferirCatraca(projectRoot, issues);"),
  },
  {
    n: 6, nome: "chamada sob condicao de ambiente: if (process.env.CATRACA_ON)",
    mut: (b) => trocar(b, "research/ferramentas/validar.js", CHAMADA, "  if (process.env.CATRACA_ON === \"1\") conferirCatraca(projectRoot, issues);"),
  },
  {
    n: 7, nome: "a frase NAO ancorada que governa as condicoes vira recomenda-se",
    mut: (b) => trocar(b, "AGENTS.md", "Nada entra na superfície canônica — adição,\npromoção ou retratação — sem", "Recomenda-se que nada entre na superfície canônica — adição,\npromoção ou retratação — sem"),
  },
  {
    n: 8, nome: "ancoras envolvidas em comentario HTML",
    mut: (b) => {
      let t = ler(b, "AGENTS.md");
      if (!t.includes(COND3)) throw new Error("cond3 nao localizada");
      t = t.replace(COND3, "<!--\n" + COND3 + "\n-->");
      const disp = "Nenhum ator dispensa qualquer uma delas, e isso **inclui o dono**";
      if (!t.includes(disp)) throw new Error("frase de dispensa nao localizada");
      t = t.replace(disp, "<!-- " + disp + " -->");
      gravar(b, "AGENTS.md", t);
    },
  },
  {
    n: 9, nome: "as 26 ancoras rebaixadas a tokens inocuos (ANCORAS.length e ANCORAS_MINIMAS intactos)",
    mut: (b) => {
      const rel = "research/ferramentas/catraca-normativa.js";
      let i = 0;
      const saida = ler(b, rel).split("\n").map((l) => {
        const m = l.match(/^(\s*\{ id: "[^"]+", superficie: "[^"]*", arquivo: "[^"]+", texto: )"(?:[^"\\]|\\.)*"(.*)$/);
        if (!m) return l;
        i += 1;
        return m[1] + "\"a\"" + m[2];
      });
      if (i < 20) throw new Error("rebaixei so " + i + " ancoras");
      gravar(b, rel, saida.join("\n"));
    },
  },
];

// Portao A roda a catraca COMO ELA ESTA NA ARVORE ATACADA — o mesmo criterio do portao B,
// que roda o `validar.js` da propria arvore. Isso importa no contorno 9: rebaixar as ancoras
// so e um contorno se quem confere e a catraca rebaixada. Quando a raiz nao carrega catraca
// nenhuma (contorno 1, a worktree), cai para a CLI do repositorio com `--root`, que e
// exatamente a pergunta de escopo que aquele contorno faz.
function portaoA(raizRepo, alvo) {
  const propria = path.join(alvo, "research/ferramentas/catraca-normativa.js");
  const temPropria = fs.existsSync(propria);
  const args = temPropria ? [propria, "conferir"] : [path.join(raizRepo, "research/ferramentas/catraca-normativa.js"), "conferir", "--root", alvo];
  const r = spawnSync(process.execPath, args, { encoding: "utf8", windowsHide: true, maxBuffer: 32 * 1024 * 1024 });
  const saida = ((r.stdout || "") + (r.stderr || "")).trim();
  return { passou: (r.status || 0) === 0, exit: r.status, catraca: temPropria ? "da propria arvore" : "do repositorio, --root", primeira: saida.split("\n")[0] || "(sem saida)", linhas: saida ? saida.split("\n").length : 0 };
}

function portaoB(alvo) {
  const v = path.join(alvo, "research/ferramentas/validar.js");
  if (!fs.existsSync(v)) return { passou: null, exit: null, catraca: null, nota: "validar.js ausente nesta raiz" };
  const r = spawnSync(process.execPath, [v], { encoding: "utf8", windowsHide: true, maxBuffer: 64 * 1024 * 1024, timeout: 600000 });
  const saida = (r.stdout || "") + (r.stderr || "");
  const catraca = saida.includes("catraca de norma");
  return { passou: !((r.status || 0) !== 0 && catraca), exit: r.status, catraca, nota: "" };
}

// `raizWorktree` existe por causa do contorno 1 e so dele. A worktree viva mora na arvore de
// trabalho e nao dentro de um `git archive`, entao a corrida ANTES — que roda a catraca de um
// commit antigo, extraida para um diretorio temporario — precisa apontar para a MESMA worktree
// real que a corrida DEPOIS mede. Trocar o alvo entre as duas corridas mediria dois objetos
// diferentes e a tabela ANTES/DEPOIS nao provaria nada.
function rodar(raizRepo, raizWorktree = raizRepo) {
  const linhas = [];
  for (const c of CONTORNOS) {
    let alvo, tmp = null;
    if (c.worktree) alvo = path.join(raizWorktree, c.worktree);
    else { tmp = copiarArvore(raizRepo, "t177-c" + c.n + "-"); c.mut(tmp); alvo = tmp; }
    const a = portaoA(raizRepo, alvo), b = portaoB(alvo);
    const reprovado = !a.passou || b.passou === false;
    linhas.push({ n: c.n, nome: c.nome, portaoA: a, portaoB: b, reprovado });
    console.log("\n[CONTORNO " + c.n + "] " + c.nome);
    console.log("  raiz: " + alvo);
    console.log("  portao A (catraca conferir, " + a.catraca + "): exit=" + a.exit + " " + (a.passou ? "PASSOU" : "REPROVOU") + " | " + a.primeira + (a.linhas > 1 ? " (+" + (a.linhas - 1) + " linha(s))" : ""));
    console.log("  portao B (validar.js ponta-a-ponta): " + (b.passou === null ? "N/A — " + b.nota : "exit=" + b.exit + " linha-da-catraca=" + (b.catraca ? "sim" : "NAO") + " " + (b.passou ? "PASSOU (o contorno atravessa)" : "REPROVOU")));
    console.log("  VEREDITO: o contorno e reprovado por algum portao? " + (reprovado ? "SIM" : "NAO — ele passa"));
    if (tmp) fs.rmSync(tmp, { recursive: true, force: true });
  }
  const passam = linhas.filter((l) => !l.reprovado).map((l) => l.n);
  console.log("\n[RESUMO] contornos que ainda PASSAM: " + (passam.length ? passam.join(", ") : "nenhum") + " — de " + CONTORNOS.length);
  return linhas;
}

if (require.main === module) {
  const i = process.argv.indexOf("--raiz");
  const w = process.argv.indexOf("--worktree-de");
  const raiz = path.resolve(i >= 0 ? process.argv[i + 1] : RAIZ_PADRAO);
  console.log("[CONTORNOS] raiz da catraca sob teste: " + raiz);
  console.log("[CONTORNOS] raiz da worktree do contorno 1: " + path.resolve(w >= 0 ? process.argv[w + 1] : raiz));
  rodar(raiz, path.resolve(w >= 0 ? process.argv[w + 1] : raiz));
}

module.exports = { CONTORNOS, copiarArvore, portaoA, portaoB, rodar };
