#!/usr/bin/env node
// research-meta
// id: research.ferramentas.teste-busca-literal
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// Suite de T-150. O ponto dela NAO e passar: e a MESMA suite reprovar contra o caminho de hoje
// e passar contra o conserto. Um teste que so passa nao prova que mede alguma coisa — e essa
// exigencia e do dono, textual: "todo teste novo tem de falhar contra o codigo de hoje".
//
// Por isso ha DUAS implementacoes e um so conjunto de casos:
//
//   `hoje`     — o que o fluxo de fato fazia: montar `grep` na mao, rodar sob pipe, ler stdout,
//                e tratar status diferente de zero como "nenhuma ocorrencia" (a convencao do
//                grep: exit 1 = nao casou). Nao e um espantalho; e a transcricao do comando que
//                `T-148` rodou (`grep -n -i -F -e Perron "$F" | head -20`) e do que `T-120`
//                publicou (`grep -icF`);
//   `conserto` — `busca-literal.js`.
//
// Rode: `node teste-busca-literal.js`. Sai 1 se o CONSERTO reprovar em qualquer caso. Que
// `hoje` reprove e o resultado esperado e esta impresso, nao escondido.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");

const conserto = require("./busca-literal.js");

const AQUI = __dirname;
// O corpus de regressao e reconstruido do ANEXO A de `bundle/instrucoes.md` e conferido contra
// o sha256 pinado na montagem, ANTES de qualquer medicao. Nada aqui le o repositorio: a etapa 1
// opera sobre o bundle (secao 10 do papel).
const BUNDLE = path.resolve(AQUI, "..", "..", "bundle", "instrucoes.md");
const SHA_ANEXO_A = "625d154837c4150fec47a9918c1a983fb3bb561cfd144123ab450141fc31d8d0";
const TMP = fs.mkdtempSync(path.join(require("node:os").tmpdir(), "t150-"));

function sha(b) { return crypto.createHash("sha256").update(b).digest("hex"); }

// Recupera os bytes de um anexo: cada linha do anexo tem prefixo `> `, ou e so `>` quando a
// linha original era vazia. A transformacao esta declarada no proprio manifesto de montagem.
function extrairAnexo(letra) {
  const texto = fs.readFileSync(BUNDLE, "utf8").split(/\r?\n/);
  const inicio = texto.findIndex((l) => l.startsWith(`#### ANEXO ${letra} `));
  if (inicio < 0) throw new Error(`ANEXO ${letra} ausente de ${BUNDLE}`);
  const corpo = [];
  let vendo = false;
  for (let i = inicio + 1; i < texto.length; i += 1) {
    const l = texto[i];
    if (l.startsWith("#### ANEXO ") || /^#{1,3} /.test(l)) break;
    if (l === ">") { corpo.push(""); vendo = true; continue; }
    if (l.startsWith("> ")) { corpo.push(l.slice(2)); vendo = true; continue; }
    if (vendo && l.trim() === "") continue;
  }
  return corpo.join("\n");
}

// ------------------------------------------------------------------ implementacao `hoje`

// Reproduz o caminho de hoje, inclusive o pipe. `bash -c` existe aqui (Git Bash); se nao
// existisse, o caso seria declarado impossivel em vez de fingir que passou.
function hojeBuscar({ termos, arquivos, ignorarCaso }) {
  const flags = ["-n", ...(ignorarCaso ? ["-i"] : []), "-F"];
  const cmd = `grep ${flags.join(" ")} ${termos.map((t) => `-e '${t}'`).join(" ")} ${arquivos.map((a) => `'${a}'`).join(" ")} | head -200`;
  const r = spawnSync("bash", ["-c", cmd], { encoding: "utf8", windowsHide: true, maxBuffer: 32 * 1024 * 1024 });
  // Como o fluxo lia: status 0 -> deu certo; linhas -> ocorrencias. Nao ha motor declarado,
  // nao ha atestado de zero, e o status do pipeline e o do `head`.
  const hits = (r.stdout || "").split(/\r?\n/).filter((l) => l.trim()).map((l) => ({ trecho: l }));
  return { hits, status: r.status, motor: null, atestado: null, comando: cmd };
}

const hoje = {
  nome: "hoje (grep montado a mao, sob pipe)",
  buscar: hojeBuscar,
  auditar: () => null,                                   // nao existe guarda de flags hoje
  interpretar: (r) => ({ hits: r.status === 0 ? (r.stdout || "").split("\n").filter(Boolean) : [] }),
};

const novo = {
  nome: "conserto (busca-literal.js)",
  buscar: ({ termos, arquivos, ignorarCaso, controle, permitirIlegiveis }) => {
    const r = conserto.buscar({ termos, arquivos, ignorarCaso, fixo: true, controle, permitirIlegiveis, projectRoot: TMP });
    return { hits: r.hits, motor: r.motor, atestado: r.controle_positivo, comando: `busca-literal.js buscar (motor ${r.motor})` };
  },
  auditar: (argv) => conserto.auditarGrep(argv),
  interpretar: (r) => ({ hits: conserto.conferirProcesso(r, "grep sob teste").split("\n").filter(Boolean) }),
};

// ---------------------------------------------------------------------------- os casos

const GRAFIAS = [
  ["separada", ["grep", "-c", "-i", "-F", "Perron", "alvo.txt"]],
  ["fundida", ["grep", "-icF", "Perron", "alvo.txt"]],
  ["invertida", ["grep", "-Fi", "Perron", "alvo.txt"]],
  ["longa", ["grep", "--ignore-case", "--fixed-strings", "-e", "Perron", "alvo.txt"]],
  ["intercalada", ["grep", "-n", "-i", "-m", "5", "-F", "-e", "Perron", "alvo.txt"]],
];

function casos(ctx) {
  return [
    {
      id: "regressao-perron",
      afirma: "buscar 'perron' sem distincao de caixa no paper_spectralsquarefree.tex acha o trecho que OP-598 declarou ausente (criterio de morte 3 de OP-598)",
      rodar: (impl) => {
        const r = impl.buscar({ termos: ["perron"], arquivos: [ctx.texRel], ignorarCaso: true });
        return { passou: r.hits.length > 0, observado: `${r.hits.length} ocorrencia(s); motor=${r.motor || "(nenhum declarado)"}` };
      },
    },
    {
      id: "zero-vem-com-atestado",
      afirma: "um ZERO so e devolvido acompanhado de controle positivo reencontrado; zero sem atestado nao vale como ausencia (o dano de OP-598/OP-599)",
      rodar: (impl) => {
        let r; try { r = impl.buscar({ termos: [ctx.termoAusente], arquivos: [ctx.texRel], ignorarCaso: true }); }
        catch (e) { return { passou: false, observado: `lancou ${e.code || e.message}` }; }
        const ok = r.hits.length === 0 && Boolean(r.atestado?.passou);
        return { passou: ok, observado: r.hits.length ? `${r.hits.length} hits (esperava zero)` : (r.atestado ? `zero com atestado '${r.atestado.termo}' em ${r.atestado.arquivo}` : "zero SEM atestado nenhum") };
      },
    },
    {
      id: "resultado-nomeia-o-motor",
      afirma: "o resultado nomeia o instrumento que o produziu (AGENTS.md 2.10): sem isso o leitor nao pode reconferir nem saber se o motor existia",
      rodar: (impl) => {
        const r = impl.buscar({ termos: ["perron"], arquivos: [ctx.texRel], ignorarCaso: true });
        return { passou: Boolean(r.motor), observado: r.motor ? `motor=${r.motor}` : "resultado nao nomeia motor nenhum" };
      },
    },
    {
      id: "abort-falha-alto",
      afirma: "processo que aborta (status 134 / SIGABRT) vira ERRO, nunca lista vazia",
      rodar: (impl) => {
        const r = spawnSync("grep", ["-c", "-i", "-F", "Perron", ctx.texAbs], { encoding: "utf8", windowsHide: true });
        // 134 = 128+6 (POSIX, via shell); 1536 = 6<<8 (MSYS/Cygwin, via spawnSync do Node).
        const morreu = r.signal === "SIGABRT" || r.status === 134 || r.status === 1536;
        if (!morreu) return { passou: false, observado: `PREMISSA CAIU: grep -c -i -F saiu com status ${r.status}, sinal ${r.signal} — o defeito nao reproduz nesta maquina` };
        try { const out = impl.interpretar(r); return { passou: false, observado: `nao lancou; devolveu ${out.hits.length} linha(s) para um processo que abortou` }; }
        catch (e) { return { passou: e.code === "BUSCA_ABORTOU", observado: `lancou ${e.code || e.message} (status bruto ${r.status})` }; }
      },
    },
    ...GRAFIAS.map(([grafia, argv]) => ({
      id: `guarda-flags-${grafia}`,
      afirma: `a grafia '${grafia}' de -i com -F e RECUSADA ou CORRIGIDA antes de rodar`,
      rodar: (impl) => {
        const a = impl.auditar(argv);
        if (!a) return { passou: false, observado: "nao existe guarda de flags" };
        if (a.seguro) return { passou: false, observado: "guarda deixou passar" };
        return { passou: true, observado: a.correcao ? `recusada e corrigida para: ${a.correcao.join(" ")}` : `recusada: ${a.motivo.slice(0, 60)}` };
      },
    })),
    {
      id: "correcao-roda-e-conta-certo",
      afirma: "a correcao emitida pela guarda EXECUTA nesta maquina e devolve a contagem certa — recusar sem oferecer saida so move o problema",
      rodar: (impl) => {
        const a = impl.auditar(["grep", "-c", "-i", "-F", "Perron", ctx.texAbs]);
        if (!a || !a.correcao) return { passou: false, observado: a ? "guarda nao ofereceu correcao" : "nao existe guarda de flags" };
        const r = spawnSync(a.correcao[0], a.correcao.slice(1), { encoding: "utf8", windowsHide: true });
        const n = Number((r.stdout || "").trim());
        return { passou: r.status === 0 && n === ctx.perronEsperado, observado: `status=${r.status} contagem=${r.stdout.trim()} (esperado ${ctx.perronEsperado})` };
      },
    },
    {
      id: "guarda-nao-e-falso-positivo",
      afirma: "comando seguro (-i com -E) NAO e recusado: uma guarda que recusa tudo nao e guarda",
      rodar: (impl) => {
        const a = impl.auditar(["grep", "-c", "-i", "-E", "Perron", "alvo.txt"]);
        if (!a) return { passou: false, observado: "nao existe guarda de flags" };
        return { passou: a.seguro === true, observado: a.seguro ? "aceito" : `recusado indevidamente: ${a.motivo.slice(0, 60)}` };
      },
    },
    {
      id: "paridade-entre-motores",
      afirma: "os motores disponiveis devolvem o MESMO conjunto de ocorrencias no mesmo corpus; sem isso a rota de reserva mediria outra coisa",
      rodar: (impl) => {
        if (impl !== novo) return { passou: false, observado: "nao ha conceito de motor no caminho de hoje" };
        const chaves = (r) => r.hits.map((h) => `${h.arquivo}:${h.linha}:${h.termo}`).sort().join("|");
        const a = conserto.buscar({ termos: ["perron", "zeta"], arquivos: [ctx.texRel], ignorarCaso: true, motor: "node", projectRoot: TMP });
        let b; try { b = conserto.buscar({ termos: ["perron", "zeta"], arquivos: [ctx.texRel], ignorarCaso: true, motor: "rg", projectRoot: TMP }); }
        catch (e) { return { passou: false, observado: `motor rg indisponivel: ${e.code}` }; }
        return { passou: chaves(a) === chaves(b), observado: `node=${a.total_hits} (${a.motor}) rg=${b.total_hits} (${b.motor})` };
      },
    },
  ];
}

// ------------------------------------------------------------------------------ execucao

function main() {
  const tex = extrairAnexo("A");
  const digest = sha(Buffer.from(tex, "utf8"));
  const texAbs = path.join(TMP, "paper_spectralsquarefree.tex");
  fs.writeFileSync(texAbs, tex);

  console.log("# Suite T-150 — busca literal confiavel\n");
  console.log(`corpus de regressao reconstruido do ANEXO A de bundle/instrucoes.md`);
  console.log(`  sha256 recuperado : ${digest}`);
  console.log(`  sha256 pinado     : ${SHA_ANEXO_A}`);
  console.log(`  confere           : ${digest === SHA_ANEXO_A ? "SIM" : "NAO"}`);
  if (digest !== SHA_ANEXO_A) { console.log("\nABORTADO: os bytes reconstruidos nao batem com o pino da montagem."); process.exitCode = 1; return; }

  // contagem esperada de `Perron` (sem distincao de caixa), medida em Node sobre os bytes
  // conferidos — nao copiada de lugar nenhum.
  const perronEsperado = tex.split(/\r?\n/).filter((l) => l.toLowerCase().includes("perron")).length;
  const termoAusente = "zzqx-termo-que-nao-existe-em-lugar-nenhum-t150";
  console.log(`  linhas com 'perron' (contadas em Node sobre os bytes conferidos): ${perronEsperado}\n`);

  const ctx = { texAbs, texRel: "paper_spectralsquarefree.tex", perronEsperado, termoAusente };
  const lista = casos(ctx);
  const placar = {};

  for (const impl of [hoje, novo]) {
    console.log(`\n## ${impl.nome}\n`);
    let passou = 0;
    for (const caso of lista) {
      let r; try { r = caso.rodar(impl); } catch (e) { r = { passou: false, observado: `EXCECAO ${e.code || ""} ${e.message}`.trim() }; }
      if (r.passou) passou += 1;
      console.log(`  [${r.passou ? "PASSA" : "FALHA"}] ${caso.id.padEnd(30)} ${r.observado}`);
    }
    placar[impl.nome] = { passou, total: lista.length };
    console.log(`\n  ${passou}/${lista.length} casos passam.`);
  }

  console.log("\n## Placar\n");
  for (const [nome, p] of Object.entries(placar)) console.log(`  ${String(p.passou).padStart(2)}/${p.total}  ${nome}`);
  const h = placar[hoje.nome], n = placar[novo.nome];
  console.log(`\nO conserto so vale se ambas as linhas abaixo forem verdadeiras:`);
  console.log(`  hoje reprova em ao menos um caso : ${h.passou < h.total ? "SIM" : "NAO"} (${h.total - h.passou} falha[s])`);
  console.log(`  conserto passa em todos          : ${n.passou === n.total ? "SIM" : "NAO"}`);
  if (n.passou !== n.total || h.passou === h.total) process.exitCode = 1;

  fs.rmSync(TMP, { recursive: true, force: true });
}

if (require.main === module) main();
module.exports = { extrairAnexo, casos, hoje, novo };
