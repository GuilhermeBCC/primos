#!/usr/bin/env node
// research-meta
// id: research.tarefa.T-152.reproduzir-op606-op607
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// Reproducao independente de OP-606 e OP-607, medindo LADO A LADO a versao congelada que
// `T-150` entregou na outbox e a versao promovida por `T-152`. Nada aqui aceita numero do
// parecer nem das oportunidades: o lado "verdade" de OP-606 e o proprio motor externo chamado
// por este script sobre o mesmo arquivo, no mesmo instante, e o lado "verdade" de OP-607 e o
// `grep` real chamado por `spawnSync`.
//
// Rode: `node research/tarefas/T-152/outbox/codigo/reproduzir-op606-op607.js`
// Grave:  ... `> research/tarefas/T-152/outbox/tabelas/antes-depois-op606-op607.txt`
//
// O script NAO escreve em lugar nenhum do repositorio: fixtures vao para um diretorio
// temporario e a saida vai para stdout.

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");
const ANTES = path.join(RAIZ, "research/tarefas/T-150/outbox/codigo/busca-literal.js");
const DEPOIS = path.join(RAIZ, "research/ferramentas/busca-literal.js");

const impl = {
  antes: fs.existsSync(ANTES) ? require(ANTES) : null,
  depois: fs.existsSync(DEPOIS) ? require(DEPOIS) : null,
};
if (!impl.antes) console.log("[aviso] a versao congelada de T-150 nao esta no disco; a coluna ANTES sai vazia");
if (!impl.depois) { console.error("[erro] a versao promovida nao esta em research/ferramentas/busca-literal.js"); process.exit(1); }

let TMP = null;

// ------------------------------------------------------------------------------- OP-606

// O corpus tem sempre DUAS linhas: a primeira existe so para que `derivarControle` tenha de
// onde tirar um controle positivo — e e ela que fazia o zero sair ATESTADO em vez de nu.
const CASOS_606 = [
  { id: "micro-sign", arquivo: "u1.txt", corpus: ["cabecalho do corpus de teste", "a constante µ(n) aparece aqui"], termo: "μ", regex: false, nota: "corpus tem MICRO SIGN U+00B5; consulta e mu grego U+03BC" },
  { id: "sigma-final", arquivo: "u2.txt", corpus: ["cabecalho do corpus de teste", "o desvio ς fecha a palavra"], termo: "σ", regex: false, nota: "corpus tem sigma final U+03C2; consulta e sigma U+03C3" },
  { id: "long-s", arquivo: "u3.txt", corpus: ["cabecalho do corpus de teste", "a densidade ſpectral do operador"], termo: "spectral", regex: false, nota: "corpus tem LONG S U+017F; consulta e ASCII" },
  { id: "regex-p-greek", arquivo: "u4.txt", corpus: ["cabecalho do corpus de teste", "a funcao μ(n) de Moebius"], termo: "\\p{Greek}", regex: true, nota: "classe unicode de rg no modo regex" },
  { id: "regex-pL", arquivo: "u5.txt", corpus: ["cabecalho do corpus de teste", "a funcao μ(n) de Moebius"], termo: "\\pL\\(n\\)", regex: true, nota: "abreviacao \\pL de rg no modo regex" },
  { id: "ctrl-perron", arquivo: "c1.txt", corpus: ["cabecalho do corpus de teste", "o operador de PERRON aparece aqui"], termo: "perron", regex: false, controle: true, nota: "CONTROLE: dobra de caixa ASCII, os dois matchers concordam" },
  { id: "ctrl-kelvin", arquivo: "c2.txt", corpus: ["cabecalho do corpus de teste", "a constante K de Kelvin"], termo: "k", regex: false, controle: true, nota: "CONTROLE: KELVIN SIGN U+212A, o JavaScript tambem dobra" },
];

function motorExterno() {
  try { const m = impl.depois.resolverMotor("rg"); return m.nome === "node" ? null : m; } catch { return null; }
}

function medir606(caso, motor) {
  const abs = path.join(TMP, caso.arquivo);
  fs.writeFileSync(abs, `${caso.corpus.join("\n")}\n`, "utf8");

  const args = ["--no-heading", "--with-filename", "--line-number", "--color", "never", "--sort", "path"];
  if (!caso.regex) args.push("--fixed-strings");
  args.push("--ignore-case", "-e", caso.termo, "--", caso.arquivo);
  const r = spawnSync(motor.prog, args, { cwd: TMP, encoding: "utf8", windowsHide: true, ...motor.extra });
  const doMotor = (r.stdout || "").split(/\r?\n/).filter((l) => l.trim()).length;

  const chamar = (mod) => {
    if (!mod) return "-";
    try {
      const s = mod.buscar({ termos: [caso.termo], arquivos: [caso.arquivo], fixo: !caso.regex, ignorarCaso: true, motor: "rg", projectRoot: TMP });
      return s.total_hits === 0 && s.controle_positivo?.passou ? "ZERO ATESTADO" : `${s.total_hits} hit(s)`;
    } catch (e) { return `lanca ${e.code || e.message}`; }
  };
  return { doMotor, antes: chamar(impl.antes), depois: chamar(impl.depois) };
}

// ------------------------------------------------------------------------------- OP-607

const CASOS_607 = [
  { id: "grep -C1 -iF Perron alvo.txt", argv: ["grep", "-C1", "-iF", "Perron", "alvo.txt"], classe: "grudada" },
  { id: "grep -A3 -iF Perron alvo.txt", argv: ["grep", "-A3", "-iF", "Perron", "alvo.txt"], classe: "grudada" },
  { id: "grep -B2 -iF Perron alvo.txt", argv: ["grep", "-B2", "-iF", "Perron", "alvo.txt"], classe: "grudada" },
  { id: "grep -m2 -iF Perron alvo.txt", argv: ["grep", "-m2", "-iF", "Perron", "alvo.txt"], classe: "grudada" },
  { id: "grep -C2 -iF Perron alvo.txt", argv: ["grep", "-C2", "-iF", "Perron", "alvo.txt"], classe: "grudada" },
  { id: "grep -m 2 -iF Perron alvo.txt", argv: ["grep", "-m", "2", "-iF", "Perron", "alvo.txt"], classe: "recusa ja correta" },
  { id: "grep -icF Perron alvo.txt", argv: ["grep", "-icF", "Perron", "alvo.txt"], classe: "recusa ja correta" },
  { id: "grep -iF Perron alvo.txt", argv: ["grep", "-iF", "Perron", "alvo.txt"], classe: "recusa ja correta" },
  { id: "grep -C1 -iE Perron alvo.txt", argv: ["grep", "-C1", "-iE", "Perron", "alvo.txt"], classe: "comando sao" },
  { id: "grep -n -i -E Perron alvo.txt", argv: ["grep", "-n", "-i", "-E", "Perron", "alvo.txt"], classe: "comando sao" },
  { id: "grep -m2 -E Perron alvo.txt", argv: ["grep", "-m2", "-E", "Perron", "alvo.txt"], classe: "comando sao" },
  { id: "grep -C 2 -i -E Perron alvo.txt", argv: ["grep", "-C", "2", "-i", "-E", "Perron", "alvo.txt"], classe: "comando sao" },
];

function medir607(caso) {
  const r = spawnSync(caso.argv[0], caso.argv.slice(1), { cwd: TMP, encoding: "utf8", windowsHide: true });
  const aborta = r.status === 134 || r.status === 1536 || r.signal === "SIGABRT";
  const ler = (mod) => { if (!mod) return "-"; try { return String(mod.auditarGrep(caso.argv).seguro); } catch (e) { return `EXCECAO ${e.code || e.message}`; } };
  return { aborta, status: r.status, stderrVazio: (r.stderr || "") === "", antes: ler(impl.antes), depois: ler(impl.depois) };
}

// ------------------------------------------------------------------- achado 3 de RC-T-150

const CASOS_ACHADO3 = [
  ["grep", "-iF", "-ePerron", "paper.tex"],
  ["grep", "-iF", "-eC++", "paper.tex"],
  ["grep", "-c", "-i", "-F", "Perron", "alvo.txt"],
];
const LINHA_ACHADO3 = "grep -n -i -F -e 'direcao conhecida' paper.tex";

// ------------------------------------------------------------------- achado 6 de RC-T-150

function medirCusto(mod) {
  if (!mod) return { auto: null, node: null };
  const amostra = (pref) => {
    const t = [];
    for (let i = 0; i < 9; i += 1) { const a = process.hrtime.bigint(); try { mod.resolverMotor(pref); } catch { /* conta a tentativa */ } t.push(Number(process.hrtime.bigint() - a) / 1e6); }
    return t.sort((x, y) => x - y)[4];
  };
  return { auto: amostra("auto"), node: amostra("node") };
}

// ------------------------------------------------------------------------------ relatorio

// Exportado alem de executavel: o portao de `resultado_entregue` exige interface reutilizavel,
// e ela e util de verdade — quem quiser so a tabela de OP-607 chama `medir607` sem o resto.
function principal() {
  TMP = fs.mkdtempSync(path.join(os.tmpdir(), "t152-repro-"));

  const p = (s = "") => console.log(s);

  p("# T-152 — reproducao de OP-606 e OP-607, antes e depois do conserto");
  p();
  p(`node                 : ${process.version}`);
  p(`ANTES (congelado)    : research/tarefas/T-150/outbox/codigo/busca-literal.js${impl.antes ? "" : "  [AUSENTE]"}`);
  p(`DEPOIS (promovido)   : research/ferramentas/busca-literal.js`);
  p(`CLAUDE_CODE_EXECPATH : ${process.env.CLAUDE_CODE_EXECPATH ? "presente" : "AUSENTE"}`);
  p();

  const motor = motorExterno();
  p("## OP-606 — o motor externo acha a linha e a ferramenta publica ausencia");
  p();
  if (!motor) {
    p("NAO MEDIDO: nenhum motor externo respondeu nesta maquina. Sem um segundo matcher nao ha");
    p("divergencia a medir, e declarar zero aqui seria exatamente o defeito que a tarefa conserta.");
  } else {
    p(`motor externo: ${motor.nome} (${motor.versao})`);
    p();
    p("| caso | consulta | codepoints | motor externo | ANTES | DEPOIS |");
    p("|---|---|---|---|---|---|");
    for (const caso of CASOS_606) {
      const m = medir606(caso, motor);
      const cps = [...caso.termo].map((c) => `U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`).join(" ");
      p(`| ${caso.id}${caso.controle ? " (controle)" : ""} | \`${caso.termo}\` | ${cps} | ${m.doMotor} linha(s) | ${m.antes} | ${m.depois} |`);
    }
  }
  p();

  p("## OP-607 — auditarGrep responde `seguro` sobre comando que aborta");
  p();
  const alvo = path.join(TMP, "alvo.txt");
  fs.writeFileSync(alvo, "o operador de Perron-Frobenius\n", "utf8");
  p("| comando | classe | grep real | stderr vazio | ANTES seguro | DEPOIS seguro |");
  p("|---|---|---|---|---|---|");
  for (const caso of CASOS_607) {
    const m = medir607(caso);
    p(`| \`${caso.id}\` | ${caso.classe} | ${m.aborta ? `ABORTA (status ${m.status})` : `status ${m.status}`} | ${m.stderrVazio} | ${m.antes} | ${m.depois} |`);
  }
  p();

  p("## RC-T-150 achado 3 — a correcao emitida quando o valor vem grudado, e a partida por aspas");
  p();
  p("| entrada auditada | ANTES | DEPOIS |");
  p("|---|---|---|");
  for (const argv of CASOS_ACHADO3) {
    const ler = (mod) => { if (!mod) return "-"; const a = mod.auditarGrep(argv); return a.correcao ? `\`${a.correcao.join(" ")}\`` : "(sem correcao)"; };
    p(`| \`${argv.join(" ")}\` | ${ler(impl.antes)} | ${ler(impl.depois)} |`);
  }
  {
    // Aqui a correcao sai em JSON de proposito: juntada por espaco, a diferenca DESAPARECE —
    // `["'direcao","conhecida'"]` e `["direcao conhecida"]` imprimem quase igual, e e justamente
    // a estrutura do argv que muda. Foi assim que o defeito passou despercebido.
    const ler = (mod) => { if (!mod) return "-"; const a = mod.auditarGrep(LINHA_ACHADO3); return a.correcao ? `\`${JSON.stringify(a.correcao)}\`` : "(sem correcao)"; };
    p(`| \`${LINHA_ACHADO3}\` (string, correcao em JSON) | ${ler(impl.antes)} | ${ler(impl.depois)} |`);
  }
  p();

  p("## Achado proprio de T-152 — a lista de arquivos estoura a linha de comando");
  p();
  if (!motor) {
    p("NAO MEDIDO: sem motor externo nao ha linha de comando a estourar.");
  } else {
    p("Windows corta `CreateProcess` em 32767 caracteres. A varredura passava a lista INTEIRA de");
    p("arquivos num unico `spawnSync`, entao a raiz mais obvia do fluxo nao cabia.");
    p();
    p("| raiz | arquivos | caracteres de argv | ANTES | DEPOIS | lotes DEPOIS |");
    p("|---|---|---|---|---|---|");
    for (const raiz of ["research/oportunidades", "research/revisoes", "research/governanca", "research/testes"]) {
      const abs = path.join(RAIZ, raiz);
      if (!fs.existsSync(abs)) { p(`| ${raiz} | (ausente) | - | - | - | - |`); continue; }
      const lista = [];
      (function visitar(dir) {
        for (const nome of fs.readdirSync(dir).sort()) {
          const alvo = path.join(dir, nome);
          const st = fs.lstatSync(alvo);
          if (st.isSymbolicLink()) continue;
          if (st.isDirectory()) { if (nome !== ".git" && nome !== "node_modules") visitar(alvo); }
          else if (st.isFile()) lista.push(path.relative(RAIZ, alvo).split(path.sep).join("/"));
        }
      })(abs);
      const bytes = lista.reduce((s, n) => s + n.length + 1, 0);
      const chamar = (mod) => {
        if (!mod) return { texto: "-", lotes: "-" };
        try { const s = mod.buscar({ termos: ["auditarGrep"], raizes: [raiz], ignorarCaso: true, motor: "rg", projectRoot: RAIZ }); return { texto: `${s.total_hits} hits`, lotes: s.lotes_do_motor ?? "-" }; }
        catch (e) { return { texto: e.code || e.message, lotes: "-" }; }
      };
      const a = chamar(impl.antes), d = chamar(impl.depois);
      p(`| ${raiz} | ${lista.length} | ${bytes} | ${a.texto} | ${d.texto} | ${d.lotes} |`);
    }
  }
  p();

  p("## RC-T-150 achado 6 — custo de resolverMotor (mediana de 9 chamadas, ms)");
  p();
  const cAntes = medirCusto(impl.antes), cDepois = medirCusto(impl.depois);
  p("| preferido | ANTES | DEPOIS |");
  p("|---|---|---|");
  p(`| auto | ${cAntes.auto === null ? "-" : cAntes.auto.toFixed(1)} | ${cDepois.auto.toFixed(1)} |`);
  p(`| node | ${cAntes.node === null ? "-" : cAntes.node.toFixed(1)} | ${cDepois.node.toFixed(1)} |`);
  p();
  p("Nota de leitura: a coluna DEPOIS mede a resolucao MEMOIZADA, e a primeira chamada do processo");
  p("continua pagando a sonda. O que o conserto remove e o custo por chamada de `buscar`, nao o");
  p("custo de existir. Tempo de parede nesta maquina divide nucleos com outras agendas (OP-440).");

  fs.rmSync(TMP, { recursive: true, force: true });
}

if (require.main === module) principal();

module.exports = { principal, medir606, medir607, medirCusto, motorExterno, CASOS_606, CASOS_607, CASOS_ACHADO3, LINHA_ACHADO3 };
