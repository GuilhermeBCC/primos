---
id: montagem:T-152:d35ed943-4e36-498c-ac69-3bd6269aef80
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-05
atualizado_em: 2026-09-05
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-152
papel: agente-cientifico
tarefa_sha256: 71193e10adfa34a0b531d15d40139de10a11ff5d02a48e9f1084309d00aaa7c2
tarefa_contrato_sha256: 97b194f1803f75fa767eb159aa79137557663d7051113b17c7a121269f2a87ff
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-152

## Instrucoes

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


## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | a29dadf6408b456db895fa289c860dbb88066f60ae88150a8cc4929e96d024dd | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 3aa7ad8aa3ffea22c53efd0cf20823835e6cef833c2e917e42243a2f2647fc5c | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | b688137baad8a4b9521353845070149b6cc1137e5425b75cc25a58924a2f0e76 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | b05a40715a870ab759a85ba8079c4ab80660a45a37aa1b3c77be18a9c2002bd5 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| bundle:457dc79c-f0c8-4e24-88f8-f08e122fff1b:instrucoes | research/tarefas/T-150/bundle/instrucoes.md | 310b0ac9486831bd6a0028b6aa29309ee49474e4645fdb5b7c2ffb6d874a0e52 | contrato que T-150 executou; carrega no ANEXO A os bytes do corpus de regressao (paper_spectralsquarefree.tex, sha256 625d1548...) que a suite reconstroi e confere |  |
| RC-T-150 | research/revisoes/RC-T-150-busca-literal-js-devolve-zero-com-controle-positivo-aprovado.md | 2bf6c8e4e4526c355341846aef45bf41a1b3c113fd80e31e3690982d9d9d4947 | o parecer de merito que gerou esta tarefa e que declara a trava de sequenciamento |  |
| OP-606 | research/oportunidades/OP-606-reconferir-o-hit-do-motor-com-um-segundo-matcher-e-descartar.md | 830db8285703f85f599ce54246972da9dda249cfc8bf0c2b493d70cb1a04d4cf | defeito bloqueante 1, com os 5 casos a reproduzir antes de qualquer promocao |  |
| OP-607 | research/oportunidades/OP-607-auditargrep-de-busca-literal-js-responde-seguro-true-para-co.md | 28dbfa187edaa4ec54953a0d589ddc1da4924d7d30ac744c5083db4ede563143 | defeito bloqueante 2, com as 5 grafias a reproduzir antes de qualquer promocao |  |
| research.ferramentas.busca-literal | research/tarefas/T-150/outbox/codigo/busca-literal.js | 0ebc499fad0fd45e6cd94b6cc62898f0cdddbf9c7c2c13736ccf2d8f9743320d | o artefato a consertar e promover | bloqueada |
| research.ferramentas.teste-busca-literal | research/tarefas/T-150/outbox/codigo/teste-busca-literal.js | 93e1a25c60782f9ff414f2dd8917b14c8ff4d84b695129862a24141b6b345a77 | a suite de 12 casos que o criterio de morte manda preservar | bloqueada |
| T-150:outbox:resultado | research/tarefas/T-150/outbox/resultado.md | 3b17a2c31355d40c1ee251de5268ba2a8bb81c572aa9ae40f02190709ee6ef30 | o que a entrega afirma, os limites declarados e os numeros publicados | bloqueada |
| T-150:outbox:propostas | research/tarefas/T-150/outbox/propostas.md | 2b5b1c2fd9ec14551a7969b7b604688c5338126549aa8f35c99556b9a3500c0d | a proposta que criou T-152, com o papel pedido e os limites de autoridade declarados | bloqueada |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-150/outbox/codigo/gerar-assinaturas-do-abort.js | gerador da tabela de assinaturas do abort; T-152 nao regenera essa tabela e nao promove esse arquivo. Excluido por escopo, nao por ausencia. |
| research/tarefas/T-150/outbox/tabelas/* | os quatro .txt/.json da entrega de T-150 (assinaturas-do-abort.txt, motor-declarado.json, suite-hoje-vs-conserto.txt, varredura-iF-no-bundle.json). Exclusao em bloco, serie inteira: sao a evidencia de T-150, ja reproduzida por caminho proprio no parecer RC-T-150, que ESTA no bundle. Nenhuma decisao desta tarefa depende deles. |
| research/testes/*.test.js (nucleo, operacao, painel, planejar, rag-piloto, zeladoria) | serie INTEIRA dos testes do runner, excluida em bloco, e a razao e medida: montar-contexto.js exige que toda dependencia estatica de codigo esteja congelada, e cada um deles arrasta a ferramenta que exercita mais as dependencias dela — rag-piloto.test.js pediu 4 arquivos a mais, planejar.test.js pediu planejar.js e este pediu outros 7. Custo entre 200 KB e 500 KB para servir de molde. O molde nao e necessario: a forma do arquivo (cabecalho `research-meta`, `require("node:test")`, teste sobre diretorio temporario) esta no ANEXO B (test/run.js, que mostra como o runner os invoca e o portao que proibe escrever em research/projecoes/) e no cabecalho de busca-literal.js, que ESTA no bundle. Declarado aqui para que a ausencia seja escolha registrada, nao esquecimento. |
| research/tarefas/T-150/bundle/arquivos/*, contexto.md, manifesto.md, papel.md, prova-contexto.md, tarefa.md, outbox/MANIFESTO.md | o resto do bundle congelado de T-150, em bloco: `instrucoes.md` traz o contrato e o ANEXO A, que e a unica parte de que esta tarefa depende. |
| research/oportunidades/OP-598, OP-599, OP-603, OP-604, OP-605, OP-608, OP-609, OP-610 | vizinhas citadas por RC-T-150 e pelas duas oportunidades incorporadas, excluidas em bloco: contexto de origem, nao entrada de decisao. OP-609 e a excecao parcial e esta transcrita no ANEXO C porque explica a recusa de package.json. |
| research/revisoes/*.md exceto RC-T-150 | serie inteira dos demais pareceres, em bloco: nenhum julga esta entrega. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| package.json | fora de `research/` e ausente de `research/migracao/propriedade.md`: `resolveSources` classifica como propriedade nao resolvida e recusa congelar (OP-609, aberta). Os bytes entram por transcricao no ANEXO A destas instrucoes, com sha256 (normalizacao CRLF->LF) pinado ANTES de qualquer medicao. |
| test/run.js | mesma recusa de OP-609. Bytes transcritos no ANEXO B, com sha256 pinado. |
| artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex | mesma recusa de OP-609. NAO transcrito de novo: os bytes ja estao congelados no ANEXO A de `research/tarefas/T-150/bundle/instrucoes.md`, que ESTA em Fontes incorporadas com sha256 proprio, e o ANEXO A de la pina o sha256 do .tex (625d154837c4150fec47a9918c1a983fb3bb561cfd144123ab450141fc31d8d0). Transcrever duas vezes o mesmo corpus custaria 34 KB para nao acrescentar nada. |
| AGENTS.md secao 2.10 | fora de `research/`, mesma recusa. NAO e entrada desta tarefa: mudar norma e T-153, que nao e minha (`zelador.md` §5). Declarada aqui para que a ausencia seja registro e nao esquecimento. |
