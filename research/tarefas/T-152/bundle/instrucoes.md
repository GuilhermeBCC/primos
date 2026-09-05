---
id: bundle:1076503b-007b-4886-8b45-b4edbe809d50:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:1076503b-007b-4886-8b45-b4edbe809d50
---

# Instrucoes

ORIGEM: proposta 1 da outbox de T-150, confirmada por agente-1 no parecer de merito
RC-T-150; dirigida a agente-1 por ordem direta do dono em 2026-09-05, que declarou o motivo
("a escada tem faixas acima que levariam dezenas de rodadas") e que promover FERRAMENTA e coisa
diferente de promover CLAIM.

PORTAO DE PRECEDENCIA (§0.2 do papel) — NAO SE APLICA, E A RAZAO FICA ESCRITA. Esta tarefa e
`classe: plataforma` e nao afirma novidade cientifica: o objeto e um arquivo .js de ferramenta e
os pontos de instalacao dele. Nao ha claim, constante nem termo tecnico do acervo a reivindicar.
O que substitui o portao aqui e a REPRODUCAO INDEPENDENTE dos dois defeitos, exigida abaixo.

A TRAVA, E ELA E A RAZAO DE A TAREFA EXISTIR COM ESTE CUIDADO. `busca-literal.js` tem DOIS
defeitos bloqueantes, reproduzidos por dois atores independentes (agente-1 no parecer, agente-3
no degrau 7). Promove-la como esta instalaria no fluxo um instrumento que emite AUSENCIA
ATESTADA FALSA — pior que o defeito de OP-598 que ela existe para consertar, porque o zero falso
passa a vir com certificado. RC-T-150 e OP-607 registram a trava textualmente:
"T-152 nao deve promover `busca-literal.js` enquanto os Achados 1 e 2 estiverem abertos".

O QUE FAZER:

1. REPRODUZIR OS DOIS, ANTES DE CONSERTAR, e por caminho proprio. Nao aceite o numero do dono,
   nem do parecer, nem das oportunidades. OP-606: cinco casos em que `buscar` devolve
   `total_hits: 0` com `controle_positivo.passou: true` enquanto o motor acha a linha. OP-607:
   cinco grafias (`-C1`, `-A3`, `-B2`, `-m2`, `-C2` com `-iF`) em que `auditarGrep` responde
   `seguro: true` para comando que aborta com status 1536 e stderr vazio. Se ALGUM nao
   reproduzir, o criterio de morte da oportunidade correspondente disparou: publique e pare, sem
   consertar o que nao esta quebrado.

2. CONSERTAR OS DOIS. O menor conserto de cada um esta escrito nas oportunidades e no parecer;
   a forma final e sua, e divergir deles exige medicao (§9.1 do papel). O piso: (a) o descarte
   silencioso de `varrerComRg` deixa de ser silencioso — contador, campo no resultado, e recusa
   quando o refiltro descarta tudo; (b) `auditarGrep` consome o argumento seguinte SO quando a
   letra de valor for a ultima da palavra.

3. CONSERTAR O TESTE DO CONTRATO. agente-3 mediu que um mutante que sempre devolve zero com
   atestado forjado PASSA em `zero-vem-com-atestado` (Rival B de RC-T-150, confirmada). Consertar
   o codigo sem consertar esse caso deixa a guarda sem guarda.

4. TODO TESTE NOVO TEM DE FALHAR CONTRA O CODIGO DE HOJE, e a demonstracao vai na entrega.
   Exigencia do dono, repetida de T-150. E cuide para nao repetir o defeito que RC-T-150 achado 5
   mediu no `0/12` original: dez dos doze casos reprovavam POR CONSTRUCAO (`auditar: () => null`,
   `motor: null`, `atestado: null`, `if (impl !== novo) return false`), nao por medirem o defeito.
   Um caso novo tem de reprovar contra o codigo REAL de hoje, nao contra um stub que nega a
   funcionalidade.

5. SO ENTAO PROMOVER. `research/ferramentas/busca-literal.js` e
   `research/testes/busca-literal.test.js` existem, `test/run.js` roda o segundo, e
   `package.json` expoe `research:buscar`. Depois disso: `npm test` e
   `npm run research:preflight` passam.

6. MEDIR O QUE O PARECER DEIXOU EM ABERTO: `resolverMotor("auto")` faz sonda de versao a cada
   chamada, piso medido de 49,1 ms (RC-T-150 achado 6). Remedir depois do conserto e dizer se
   ainda e assim.

LIMITES DE AUTORIDADE, E ELES SAO DIFERENTES DOS DE T-150 — LEIA COM CUIDADO:

- A EXCECAO AO §10 DO PAPEL E ESTA TAREFA, E ELA E EXPLICITA. `agente-cientifico.md` §10 proibe
  "escrever fora da `outbox/`", e foi por isso que T-150 deixou a ferramenta na outbox e propos a
  promocao — conduta que RC-T-150 conferiu e aprovou. T-152 e o instrumento que o proprio fluxo
  criou para essa promocao: o `objetivo` da tarefa NOMEIA os caminhos de destino
  (`research/ferramentas/busca-literal.js`, `research/testes/busca-literal.test.js`,
  `package.json` expondo `research:buscar`), e o dono, que e a autoridade de norma
  (`zelador.md` §5), ordenou a execucao em 2026-09-05 distinguindo promover FERRAMENTA de
  promover CLAIM. Os quatro caminhos autorizados por esta montagem, e SOMENTE eles, sao:
  `research/ferramentas/busca-literal.js`, `research/testes/busca-literal.test.js`,
  `test/run.js` (uma linha na lista ARQUIVOS) e `package.json` (uma linha em `scripts`).
  O CONFLITO NAO ESTA ESCONDIDO: ele esta declarado aqui, e a tensao entre §10 do papel e o
  objetivo da tarefa e materia de parecer, nao de silencio. Quem revisar tem os dois lados
  escritos.

- MUDAR NORMA CONTINUA NAO SENDO SEU. `AGENTS.md` §2.10 e T-153, e T-153 NAO e desta rodada.
  Se o conserto exigir linha de norma, `zelador.md` §5 manda PROMOVER em vez de consertar: vira
  proposta em `outbox/propostas.md`, nunca uma edicao.

- NAO PROMOVA CLAIM. NAO escreva em `obsidian/`, `legacy/` nem `fontes-legadas/`.

- NAO TOQUE em T-151, T-120, T-148 nem no lab de fine-structure: ha outro ator em T-151 agora.

CRITERIO DE ACEITACAO: a entrega MEDE. Nao basta declarar que os defeitos foram consertados —
a entrega mostra, para cada um dos dez casos (5 de OP-606, 5 de OP-607), o resultado ANTES e
DEPOIS, produzido por script regeneravel, e mostra o placar da suite contra o codigo de hoje e
contra o conserto. Onde a medicao contrariar a instrucao ou a premissa do dono, publique a
medicao (§9.1). Se algum dos dez casos NAO reproduzir contra o codigo de hoje, isso e resultado
e vai na entrega — nao se conserta o que nao quebrou.

Use somente o bundle. Nao leia o repositorio nem escreva fora dos caminhos autorizados acima e
da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.


### Anexos — fontes que a ferramenta de montagem recusa congelar, transcritas

Os dois caminhos abaixo estao FORA de `research/` e ausentes de `research/migracao/propriedade.md`,
entao `resolveSources` os classifica como propriedade nao resolvida e nao os copia para
`bundle/arquivos/`. A recusa e conhecida e esta registrada: OP-609, aberta. A montagem NAO passou
por cima dela — o conflito esta em `Referencias nao resolvidas`, e os bytes entram por
transcricao com `sha256` pinado ANTES de qualquer medicao, o mesmo caminho que T-148 e T-150 ja
usaram.

Forma da transcricao, e ela e uma transformacao declarada: cada linha recebe o prefixo `> `
(linha vazia vira `>`), porque a secao `## Instrucoes` do manifesto e cortada por
`body.split(/^## /m)` e uma linha comecando com `## ` dentro do anexo truncaria a secao em
silencio. Para recuperar os bytes: remova de cada linha o prefixo `> `, ou o unico caractere
`>` quando a linha for so isso, e junte com `\n`. Confira contra o `sha256` declarado antes de
usar.

#### ANEXO A — `package.json`

Um dos dois pontos de instalacao. A promocao acrescenta UMA linha em `scripts`:
`"research:buscar": "node research/ferramentas/busca-literal.js"`, na vizinhanca das outras
`research:*`. Nenhuma outra chave muda.

bytes INTEGRAIS; sha256 (CRLF->LF) = `efaf2c78a9865a666c86dcaf8316b204667dbd5694398cfe0abe9fc266a7ca8c`. Arquivo de 3713 B.

> {
>   "name": "primos",
>   "version": "1.0.0",
>   "private": true,
>   "description": "Tabela e grafico da acumulacao da coluna total_inf para numeros primos.",
>   "scripts": {
>     "test": "node test/run.js",
>     "research:validate": "node research/ferramentas/validar.js",
>     "research:preflight": "npm run research:validate",
>     "research:task": "node research/ferramentas/tarefas.js",
>     "research:despertar": "node research/ferramentas/despertar.js",
>     "research:planejar": "node research/ferramentas/planejar.js",
>     "research:labs": "node research/ferramentas/labs.js",
>     "research:propor": "node research/ferramentas/propor.js",
>     "research:retrospectiva": "node research/ferramentas/retrospectiva.js",
>     "research:fila": "node research/ferramentas/tarefas.js list --root research/tarefas",
>     "research:revisao": "node research/ferramentas/revisao-critica.js",
>     "research:context": "node research/ferramentas/montar-contexto.js",
>     "research:context:e2e": "node research/ferramentas/benchmark-contexto-ponta-a-ponta.js",
>     "research:historico": "node research/ferramentas/historico.js",
>     "research:oportunidade": "node research/ferramentas/oportunidades.js",
>     "research:zeladoria": "node research/ferramentas/zeladoria.js",
>     "research:painel": "node research/ferramentas/painel/servidor.js",
>     "research:project": "node research/ferramentas/projetar.js",
>     "research:rag": "node research/ferramentas/rag-piloto.js",
>     "research:rag:auto": "node research/ferramentas/rag-orquestrador-local.js",
>     "research:rag:benchmark": "node research/ferramentas/benchmark-rag-piloto.js",
>     "research:rag:index": "node research/ferramentas/rag-piloto.js indexar",
>     "research:rag:stress": "node research/ferramentas/benchmark-rag-complexo.js",
>     "research:search:benchmark": "node research/ferramentas/benchmark-busca-contexto.js",
>     "research:migrate": "node research/ferramentas/migrar.js",
>     "legado:registry": "node lib/legado-cmd.js legacy/scripts/validate_registry.js",
>     "legado:audit": "node lib/legado-cmd.js legacy/scripts/audit.js",
>     "legado:operacao": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/verificar-ledgers.js",
>     "legado:verificar": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/verificar-loop.js",
>     "legado:contradicoes": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/detectar-contradicoes.js",
>     "legado:preflight": "npm run legado:registry && npm run legado:operacao && npm run legado:audit && npm run legado:verificar && npm run legado:contradicoes",
>     "legado:mertens-export": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-exportar-sequencia.js",
>     "legado:mertens-analyze": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-analisar-sequencia.js",
>     "legado:mertens-cycle": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-ciclo.js",
>     "legado:mertens-second-order": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-ajustar-segunda-ordem.js",
>     "legado:mertens-veredito": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-veredito.js",
>     "legado:mertens-oraculo": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-oraculo-exato.js",
>     "legado:mertens-nulos": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-gerar-nulos.js",
>     "legado:mertens-confirmar": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-confirmar-preditor.js",
>     "start": "node server.js",
>     "table": "node gerar-tabela.js"
>   }
> }
>

#### ANEXO B — `test/run.js`

O outro ponto de instalacao. O runner nao descobre arquivo: a lista `ARQUIVOS` e explicita de
proposito, e o comentario de cabecalho diz por que (OP-414). A promocao acrescenta UMA entrada,
`"research/testes/busca-literal.test.js"`, ao lado das outras seis de `research/testes/`.
Note tambem o portao de projecoes no fim do arquivo: nenhum teste pode escrever em
`research/projecoes/` — o teste novo tem de trabalhar em diretorio temporario.

bytes INTEGRAIS; sha256 (CRLF->LF) = `1f5ec12630f758565ad3789e9a931b3ea4d46a19688939ec16e08d5bd4585a10`. Arquivo de 6177 B.

> #!/usr/bin/env node
> // Runner da suite. Existe por um motivo so: a lista de arquivos de teste incluia tres que
> // moram DENTRO de `legacy/labs/_governanca/tests/`, e `node --test` nao carrega arquivo que
> // nao existe — entao apagar a pasta legada quebrava `npm test` por ausencia de arquivo, nao
> // por regressao. Registrado em `OP-414`.
> //
> // A regra aqui e estreita de proposito: so pula arquivo que NAO EXISTE, e diz em voz alta
> // quais pulou. Teste que existe e falha continua reprovando. Silenciar falha seria trocar um
> // portao por um enfeite.
> "use strict";
>
> const fs = require("node:fs");
> const path = require("node:path");
> const crypto = require("node:crypto");
> const { spawnSync } = require("node:child_process");
>
> const RAIZ = path.resolve(__dirname, "..");
>
> const ARQUIVOS = [
>   "research/testes/nucleo.test.js",
>   "research/testes/operacao.test.js",
>   "research/testes/zeladoria.test.js",
>   "research/testes/planejar.test.js",
>   "research/testes/painel.test.js",
>   "research/testes/rag-piloto.test.js",
>   // Codigo VIVO, e por isso rodam sempre. Estiveram em DEPENDEM_DO_LEGADO ate 2026-08-26 so
>   // porque liam entradas de `legacy/`; as entradas que importam foram preservadas em
>   // `fontes-legadas/`, e o unico teste sem substituto se pula sozinho dizendo por que.
>   "test/brain-file-backend.test.js",
>   "test/registry-parser.test.js",
> ];
>
> // Arquivos cujo OBJETO de teste vive dentro de `legacy/`. Enquanto a pasta existir eles rodam
> // normalmente e reprovam como qualquer outro; quando ela sair, saem junto, porque nao sobra o
> // que exercitar. A lista e explicita para que a dependencia fique declarada em vez de virar
> // falha misteriosa no dia da exclusao.
> //
> // - os tres de `_governanca/tests` moram dentro da pasta e testam `lease-lock.js` e
> //   `ledger-operacional.js`, que so existem la, entao nao sobra o que exercitar.
> //
> // `brain-file-backend` e `registry-parser` SAIRAM desta lista em 2026-08-26. Os 15 testes
> // exercitam codigo VIVO (`brain.js`, `lib/registry-parser.js`) e nao o legado; estavam aqui
> // so porque liam entradas de `legacy/`. Medido: `brain/REGISTRY.md` foi preservado em
> // `fontes-legadas/` e `caminhoLegado` o encontra; `legacy/data/` nunca existe num clone limpo
> // e o teste ja tratava a ausencia como a forma FORTE da garantia. Sobra um unico teste preso
> // a uma CLI legada, e ele se pula sozinho dizendo por que.
> //
> // Deixa-los aqui custava 15 testes de codigo vivo no dia da exclusao — que e exatamente o
> // tipo de perda silenciosa que o programa de exclusao existe para nao cometer.
> const DEPENDEM_DO_LEGADO = [
>   "legacy/labs/_governanca/tests/lease-lock.test.js",
>   "legacy/labs/_governanca/tests/ledger-operacional.test.js",
>   "legacy/labs/_governanca/tests/template_contract.test.js",
> ];
>
> const legadoPresente = fs.existsSync(path.join(RAIZ, "legacy"));
> const candidatos = legadoPresente ? [...ARQUIVOS, ...DEPENDEM_DO_LEGADO] : ARQUIVOS;
>
> const presentes = candidatos.filter((rel) => fs.existsSync(path.join(RAIZ, rel)));
> const ausentes = candidatos.filter((rel) => !presentes.includes(rel));
>
> if (!legadoPresente) {
>   console.log(`[suite] \`legacy/\` ausente: ${DEPENDEM_DO_LEGADO.length} arquivo(s) cujo objeto de teste vive la nao foram executados:`);
>   for (const rel of DEPENDEM_DO_LEGADO) console.log(`  - ${rel}`);
> }
>
> if (ausentes.length) {
>   console.log(`[suite] ${ausentes.length} arquivo(s) de teste ausente(s), pulados:`);
>   for (const rel of ausentes) console.log(`  - ${rel}`);
> }
>
> if (!presentes.length) {
>   console.error("[suite] nenhum arquivo de teste encontrado");
>   process.exit(1);
> }
>
> // A SUITE NAO PUBLICA ESTADO. Medido em 2026-08-26, por reproducao dupla: `zeladoria.js`
> // resolvia o destino da projecao por constante de modulo e escrevia em
> // `research/projecoes/fila-zeladoria.md` seja qual for a raiz — entao a fixture de teste `Z-001`
> // era publicada por cima da fila real a cada `npm test`, e o autocommit deste repositorio ja
> // absorveu mudanca acidental como rotina duas vezes (`OP-113`, `OP-170`). Projecao divergente e
> // DEFEITO pelo `MANIFESTO.md` §4.
> //
> // O conserto ficou em `zeladoria.js` (F11). Este portao e outra coisa: ele nao sabe nada sobre
> // zeladoria, e por isso o PROXIMO vazamento — de qualquer ferramenta que escreva aqui — nasce
> // vermelho em vez de silencioso. Selo de conteudo, nao de mtime: reescrever o mesmo byte nao e
> // vazamento, e mtime muda sem que nada mude.
> const PROJECOES = path.join(RAIZ, "research", "projecoes");
>
> function selarProjecoes() {
>   const selo = new Map();
>   if (!fs.existsSync(PROJECOES)) return selo;
>   for (const nome of fs.readdirSync(PROJECOES).sort()) {
>     const arquivo = path.join(PROJECOES, nome);
>     if (!fs.statSync(arquivo).isFile()) continue;
>     selo.set(nome, crypto.createHash("sha256").update(fs.readFileSync(arquivo)).digest("hex"));
>   }
>   return selo;
> }
>
> const seloAntes = selarProjecoes();
> const r = spawnSync(process.execPath, ["--test", ...presentes], { cwd: RAIZ, stdio: "inherit" });
> const seloDepois = selarProjecoes();
>
> const mexidas = [...new Set([...seloAntes.keys(), ...seloDepois.keys()])]
>   .filter((nome) => seloAntes.get(nome) !== seloDepois.get(nome)).sort();
>
> if (mexidas.length) {
>   console.error(`[suite] ${mexidas.length} projecao(oes) mudaram DURANTE a suite. Teste nao publica estado do repositorio:`);
>   for (const nome of mexidas) {
>     const como = !seloAntes.has(nome) ? "criada" : (!seloDepois.has(nome) ? "apagada" : "reescrita");
>     console.error(`  - research/projecoes/${nome}  (${como})`);
>   }
>   console.error("[suite] leia o diff antes de mexer em codigo. Duas causas possiveis, e so uma e defeito:");
>   console.error("[suite]   1. a ferramenta resolve o destino por constante e ignora a raiz que recebeu — e o defeito F11");
>   console.error("[suite]      de `research/ferramentas/zeladoria.js`; conserte igual, e nos testes passe `--saida` para a raiz descartavel.");
>   console.error("[suite]   2. outro agente regenerou a projecao de verdade enquanto a suite rodava — falso positivo, nao mude nada.");
>   console.error("[suite] restaure com: git checkout -- research/projecoes/");
>   process.exit(1);
> }
>
> process.exit(r.status === null ? 1 : r.status);
>

#### ANEXO C — a recusa de `montar-contexto.js`, verbatim de `OP-609`

Transcrito para que a razao da irresolucao dos dois anexos acima nao dependa de leitura fora do
bundle.

> `montar-contexto.js` recusa congelar qualquer caminho fora de `research/` que nao conste de
> `research/migracao/propriedade.md` nem da raiz legada `fontes-legadas/`. `.rag/**`,
> `artigos/**`, `AGENTS.md` e `package.json` caem todos nessa recusa — e nenhum deles e
> entidade em migracao: nasceram neste repositorio.

## Equivalencias de caminhos legados

- `legacy/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `legacy/brain/.research/STATE.md` -> `fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
