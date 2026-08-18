#!/usr/bin/env node
// verificar-loop.js — audita a COERENCIA do loop de pesquisa.
//
// Principio (AGENTS.md §40): "regras que dependem de disciplina falham; regras
// que detectam violacoes automaticamente funcionam." O `audit.js` verifica a
// integridade do brain; este verifica a do loop.
//
// Ele NAO le conteudo cientifico e NAO julga pesquisa. Ele simula a LEITURA que
// diretor e executor fazem e falha quando ela e ambigua ou impossivel — que foi
// exatamente como nasceu o bug de 2026-07-26 (historico de tarefas sob o mesmo
// cabecalho da tarefa viva, fazendo o diretor reprocessar um veredito).
//
// Uso:  node obsidian/labs/_governanca/ferramentas/verificar-loop.js
// Saida: exit 0 = OK (avisos permitidos), exit 1 = ERRO.

const fs = require("fs");
const path = require("path");

const LABS = path.resolve(__dirname, "..", "..");
const GOV = path.join(LABS, "_governanca");
const BRAIN = path.resolve(LABS, "..", "brain");

const erros = [];
const avisos = [];
const oks = [];

const err = (m) => erros.push(m);
const avi = (m) => avisos.push(m);
const ok = (m) => oks.push(m);

const ler = (p) => (fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null);

// ---------------------------------------------------------------- inscritos
function labsInscritos() {
  const txt = ler(path.join(GOV, "LABS-INSCRITOS.md"));
  if (!txt) {
    err("LABS-INSCRITOS.md ausente — o loop nao sabe quais labs atender.");
    return [];
  }
  const secao = txt.split(/^## /m).find((s) => s.startsWith("Inscritos"));
  if (!secao) {
    err("LABS-INSCRITOS.md sem secao '## Inscritos'.");
    return [];
  }
  const labs = [];
  for (const linha of secao.split("\n")) {
    const m = linha.match(/^\|\s*`([A-Z]{2,4})`\s*\|\s*`([^`]+)`\s*\|/);
    if (m) labs.push({ prefixo: m[1], dir: m[2] });
  }
  return labs;
}

// -------------------------------------------------- secao "Tarefa delegada"
// Reproduz a leitura do executor: da linha "## Tarefa delegada" ate o PROXIMO
// cabecalho "## ". Se historico vazar para dentro, este recorte o pega.
function secaoTarefa(txt) {
  const linhas = txt.split("\n");
  const i = linhas.findIndex((l) => /^##\s+Tarefa delegada/i.test(l));
  if (i === -1) return null;
  const resto = linhas.slice(i + 1);
  const j = resto.findIndex((l) => /^##\s+/.test(l));
  return (j === -1 ? resto : resto.slice(0, j)).join("\n");
}

// ------------------------------------------------------------------ checks
function verificarLab({ prefixo, dir }) {
  const raiz = path.join(LABS, dir);
  const pesq = path.join(raiz, "pesquisa");

  if (!fs.existsSync(raiz)) {
    err(`[${prefixo}] pasta do lab nao existe: ${dir}`);
    return;
  }

  // 1. arquivos que o diretor le no Passo 2
  const exigidos = [
    ["LOG_PESQUISA.md", raiz],
    ["estado.md", pesq],
    ["diario.md", pesq],
    ["hipoteses.md", pesq],
    ["avancos.md", pesq],
    ["direcoes.md", pesq],
    [path.join("propostas", "fila.md"), pesq],
  ];
  for (const [f, base] of exigidos) {
    if (!fs.existsSync(path.join(base, f))) {
      err(`[${prefixo}] falta ${path.relative(LABS, path.join(base, f))} — o diretor le este arquivo e nao vai encontra-lo.`);
    }
  }

  // 2. a secao de tarefa tem de ser NAO-AMBIGUA
  const estado = ler(path.join(pesq, "estado.md"));
  if (!estado) return;

  const sec = secaoTarefa(estado);
  if (sec === null) {
    err(`[${prefixo}] estado.md sem "## Tarefa delegada" — executor nao tem o que ler.`);
    return;
  }

  // ATENCAO: usar [ \t]* e nao \s* depois dos dois-pontos — \s inclui \n, e com
  // campo vazio o regex engolia a quebra e capturava a linha seguinte. Este bug
  // foi encontrado pelo proprio verificador na primeira execucao.
  const status = [...sec.matchAll(/^-[ \t]*status:[ \t]*(.*)$/gm)].map((m) => m[1].trim());
  const ids = [...sec.matchAll(/^-[ \t]*id:[ \t]*(.*)$/gm)].map((m) => m[1].trim());
  const bloqueios = [...sec.matchAll(/^-[ \t]*bloqueio:[ \t]*(.*)$/gm)].map((m) => m[1].trim());

  if (status.length > 1) {
    err(
      `[${prefixo}] a secao "Tarefa delegada" tem ${status.length} campos "- status:" ` +
        `(ids: ${ids.filter(Boolean).join(", ") || "sem id"}). O executor le o PRIMEIRO e ` +
        `o diretor decide por ele — historico deve ficar sob outro cabecalho "## ".`
    );
  } else if (status.length === 1) {
    // Acentos sao NORMALIZADOS antes de casar (03/ago). O protocolo escreve os
    // status sem acento (`em execucao`, `concluida`), mas a grafia correta em
    // portugues e acentuada — e foi exatamente o que um executor escreveu:
    // `- status: em execução` derrubou o preflight inteiro com
    // "status de tarefa nao reconhecido", travando os DEZ labs por um cedilha.
    // Rejeitar a grafia certa e fragilidade de casamento de string, da mesma
    // familia do furo do "## Desfecho" (`OP-051`). NFD + remocao de diacriticos
    // aceita as duas formas sem afrouxar nada: o que e exigido do campo continua
    // sendo exigido — em particular `em execucao` SEM o ` desde <ISO>` continua
    // invalido, e deve continuar, porque o watchdog de 6h do executor precisa do
    // timestamp para ter contra o que comparar.
    const s = status[0]
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "");
    const valido =
      s === "" ||
      /^(pendente|concluida|falhou\b|bloqueada\b)/.test(s) ||
      /^em execucao desde /.test(s);
    if (!valido) {
      err(`[${prefixo}] status de tarefa nao reconhecido: "${status[0]}".`);
    } else {
      ok(`[${prefixo}] tarefa delegada legivel (status: ${status[0] || "vazio"}).`);
    }
    if (/^bloqueada\b/.test(s) && (bloqueios.length !== 1 || !bloqueios[0])) {
      err(`[${prefixo}] tarefa bloqueada exige exatamente um campo "- bloqueio:" nao vazio.`);
    }
    // falha FORMAL nao pode contar como tentativa — so avisa se faltar o prefixo
    if (/^falhou/.test(s) && !/formal:/i.test(s) && /(declaracao|ambigu|conflito|retratad)/i.test(s)) {
      avi(`[${prefixo}] falha parece FORMAL mas nao tem o prefixo "FORMAL:" — pode consumir tentativa do Artigo 6.3 indevidamente.`);
    }
  } else {
    ok(`[${prefixo}] tarefa delegada vazia.`);
  }

  // 2b. ARTIGO 6.4 — nota de exploracao nao convertida em proposta em N ciclos e
  // arquivada com motivo. A regra existia e NAO era aplicada: em 29/jul/2026 o lab
  // `IPR` tinha CINCO notas (N-001..N-005) com o campo "## Desfecho" ainda no texto
  // do template, zero propostas escritas e zero notas arquivadas — porque cada nota
  // nova substituia a anterior na atencao do diretor e o relogio da antiga nunca
  // fechava. Chamamos isso de ESTEIRA DE CONFUNDIDORES: cada ciclo acha um
  // confundidor legitimo, despacha mais uma exploracao, e nada nunca conclui.
  //
  // Contagem de ciclos: usamos o numero de notas com indice ESTRITAMENTE MAIOR.
  // E deliberadamente conservador e nao depende de parsing de data (que e ambiguo —
  // ha dois ciclos no mesmo dia). Cada nota entregue = um ciclo de exploracao
  // concluido, logo "4 notas depois" implica ">= 4 ciclos depois". E tambem mede
  // exatamente o mecanismo do furo: encadear notas e o que gera notas posteriores.
  const dirNotas = path.join(pesq, "lab", "notas");
  if (fs.existsSync(dirNotas)) {
    const notas = fs
      .readdirSync(dirNotas)
      .filter((f) => /^N-(\d+).*\.md$/.test(f))
      .map((f) => ({ f, n: Number(f.match(/^N-(\d+)/)[1]) }))
      .sort((a, b) => a.n - b.n);

    // O cabecalho pode vir NUMERADO ("## 12. Desfecho"), como na `N-001` do `CTB` —
    // o padrao antigo era /^##\s+Desfecho/i e nao reconhecia essa forma.
    const RE_DESFECHO = /^##\s+(?:\d+\s*[.)\-]\s*)?Desfecho\b/i;

    // FURO CORRIGIDO EM 2026-08-03 (`OP-051`), e eram dois defeitos que se somavam:
    //
    // (1) o cabecalho numerado nao casava, e
    // (2) quando o cabecalho nao era encontrado, o laco de auditoria fazia `continue`
    //     (pulando o teste de vencimento, logo NUNCA gerando `err`) enquanto o
    //     contador `abertas` fazia `return false` — ou seja, tratava a AUSENCIA da
    //     secao como "nota fechada". As duas coisas juntas significavam que a nota
    //     que mais precisa do Artigo 6.4 — a que nem seguiu o template — era
    //     exatamente a unica que nunca bloqueava o preflight, por mais ciclos que
    //     passassem. O sintoma era a saida se contradizer na mesma execucao:
    //     "sem secao Desfecho" e "0 aberta(s)" lado a lado.
    //
    // Correcao: ausencia de secao conta como **ABERTA**, e entra no MESMO relogio
    // (aviso em `validade`, erro em `2*validade`). Nao vira erro imediato de
    // proposito — uma nota recem-entregue sem a secao ainda nao esta vencida, e
    // bloquear o loop por isso seria trocar um furo por um falso bloqueio.
    //
    // As duas leituras viviam duplicadas em dois lugares e foi assim que
    // divergiram; agora ha uma funcao so, e as duas usam ela.
    const estadoDesfecho = (arquivo) => {
      const txt = ler(path.join(dirNotas, arquivo)) || "";
      const linhas = txt.split("\n");
      const i = linhas.findIndex((l) => RE_DESFECHO.test(l));
      if (i === -1) return { txt, temSecao: false, aberta: true };
      // corpo = da secao ate o fim do arquivo ou o proximo "## "
      const resto = linhas.slice(i + 1);
      const j = resto.findIndex((l) => /^##\s+/.test(l));
      const corpo = (j === -1 ? resto : resto.slice(0, j)).join("\n").trim();
      // aberta = vazia ou ainda com o placeholder do template
      const aberta = corpo === "" || /preenchido depois|virou P-XXX/i.test(corpo);
      return { txt, temSecao: true, aberta };
    };

    for (const { f, n } of notas) {
      const { txt, temSecao, aberta } = estadoDesfecho(f);

      if (!temSecao) {
        avi(
          `[${prefixo}] nota "${f}" sem secao "## Desfecho" — o Artigo 6.4 nao tem onde ser ` +
            `registrado. O cabecalho pode ser numerado ("## 12. Desfecho"). Contada como ABERTA ` +
            `ate ganhar a secao.`
        );
      }
      if (!aberta) continue;

      const validade = Number((txt.match(/^Validade:\s*(\d+)\s*ciclos/im) || [])[1] || 3);
      const posteriores = notas.filter((o) => o.n > n).length;
      const motivo = temSecao ? `"## Desfecho" nao preenchido` : `sem a secao "## Desfecho"`;

      if (posteriores >= 2 * validade) {
        err(
          `[${prefixo}] Artigo 6.4 VIOLADO: nota "${f}" esta aberta (${motivo}) ` +
            `e ja ha ${posteriores} notas posteriores (validade declarada: ${validade} ciclos). ` +
            `REMEDIO, e nao e delegacao: preencha o "## Desfecho" dela com "virou <PREFIXO>-P-NNN" ou ` +
            `"arquivada em <data> por <motivo>". Enquanto houver nota vencida, o lab acumula exploracao ` +
            `sem nunca concluir (esteira de confundidores).`
        );
      } else if (posteriores >= validade) {
        avi(
          `[${prefixo}] Artigo 6.4: nota "${f}" esta aberta (${motivo}) e ja ha ${posteriores} notas ` +
            `posteriores (validade ${validade}). Converta em proposta ou arquive com motivo no ` +
            `"## Desfecho" — vira ERRO em ${2 * validade} posteriores.`
        );
      }
    }

    const abertas = notas.filter(({ f }) => estadoDesfecho(f).aberta).length;
    if (notas.length) {
      ok(`[${prefixo}] ${notas.length} nota(s) de exploracao, ${abertas} aberta(s) (Artigo 6.4).`);
    }
  }

  // 3. prefixo de proposta: nada de P-NNN sem prefixo (colide com o brain, §41)
  const props = path.join(pesq, "propostas");
  if (fs.existsSync(props)) {
    for (const f of fs.readdirSync(props)) {
      if (/^P-\d+/.test(f)) {
        avi(`[${prefixo}] proposta "${f}" usa numeracao sem prefixo — reservada ao brain (§41). Historicas: ok; novas devem ser ${prefixo}-P-NNN.`);
      }
    }
  }

  // 4. script de veredito declarado tem de existir
  const inscr = ler(path.join(GOV, "LABS-INSCRITOS.md")) || "";
  const linha = inscr.split("\n").find((l) => l.includes(`\`${dir}\``));
  if (linha) {
    const m = linha.match(/`([^`]*veredito[^`]*\.js)`/);
    if (m) {
      const cand = [path.join(raiz, m[1]), path.join(LABS, m[1]), path.join(GOV, "..", m[1])];
      if (!cand.some((c) => fs.existsSync(c))) {
        err(`[${prefixo}] script de veredito declarado nao existe: ${m[1]} (Artigo 8.2: sem ele o lab nao pode promover nada).`);
      } else {
        ok(`[${prefixo}] script de veredito encontrado.`);
      }
    }
  }
}

// ------------------------------------------------------------- governanca
function verificarGovernanca(labs) {
  for (const f of ["constituicao.md", "protocolo.md", "orcamento.md", "LICOES-TRANSFERIVEIS.md"]) {
    if (!fs.existsSync(path.join(GOV, f))) err(`_governanca/${f} ausente.`);
  }

  // prefixos unicos
  const vistos = new Map();
  for (const l of labs) {
    if (vistos.has(l.prefixo)) {
      err(`prefixo "${l.prefixo}" usado por dois labs: ${vistos.get(l.prefixo)} e ${l.dir}.`);
    }
    vistos.set(l.prefixo, l.dir);
  }

  // teto global vs soma dos tetos por lab
  const orc = ler(path.join(GOV, "orcamento.md")) || "";
  const porLab = (orc.match(/ciclos por semana:\s*\*{0,2}(\d+)/i) || [])[1];
  const global = (orc.match(/teto global:\s*\*{0,2}(\d+)/i) || [])[1];
  if (porLab && global && labs.length) {
    const soma = Number(porLab) * labs.length;
    if (soma > Number(global)) {
      avi(
        `orcamento sobrevendido: ${labs.length} labs x ${porLab} = ${soma} > teto global ${global}. ` +
          `Esperado — o protocolo arbitra por prioridade (reserva a partir de ${Math.round(Number(global) * 0.8)}).`
      );
    }
  }

  // brain: os arquivos do portao
  for (const f of [".research/STATE.md", ".research/RETRACTIONS.md", "REGISTRY.md", "ROADMAP.md"]) {
    if (!fs.existsSync(path.join(BRAIN, f))) err(`brain/${f} ausente — o portao do brain nao pode ser cumprido.`);
  }

  // ROADMAP: as quatro secoes que o ciclo de OP usa.
  // §4 (Encaminhadas a lab inscrito) entrou em 01/ago/2026: sem ela, uma OP madura cujo
  // OBJETO pertence a lab inscrito nao tem destino nenhum e fica em §1 para sempre.
  // O numero e 4, e nao "1b", porque detectar-contradicoes.js identifica secao pela regex
  // /^##\s*§(\d)\./ — UM digito. Um cabecalho "§1b" nao casa e as OPs abaixo dele seriam
  // contadas silenciosamente como §1, sem erro e sem aviso.
  const rm = ler(path.join(BRAIN, "ROADMAP.md")) || "";
  for (const s of ["§1", "§2", "§3", "§4"]) {
    if (!new RegExp(`^##\\s*${s}\\.`, "m").test(rm)) {
      err(`ROADMAP.md sem secao ${s} — o curador move linhas entre elas e vai falhar.`);
    }
  }
}

// ------------------------------------------------------------------- main
const labs = labsInscritos();
verificarGovernanca(labs);
labs.forEach(verificarLab);

const b = (s) => `\x1b[1m${s}\x1b[0m`;
console.log(`\n${b("VERIFICACAO DO LOOP DE PESQUISA")}\n`);
console.log(`  labs inscritos: ${labs.map((l) => l.prefixo).join(", ") || "(nenhum)"}\n`);
for (const m of oks) console.log(`  \x1b[32mok\x1b[0m    ${m}`);
for (const m of avisos) console.log(`  \x1b[33maviso\x1b[0m ${m}`);
for (const m of erros) console.log(`  \x1b[31mERRO\x1b[0m  ${m}`);

console.log(
  `\n  ${oks.length} ok | ${avisos.length} avisos | ${erros.length} erros\n`
);
if (erros.length) {
  console.log(`  \x1b[31m\x1b[1mFALHOU\x1b[0m — corrija antes de delegar tarefa.\n`);
  process.exit(1);
}
console.log(`  \x1b[32m\x1b[1mPASSOU\x1b[0m — o loop esta coerente.\n`);
