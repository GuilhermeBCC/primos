---
id: bundle:5fa6fc5d-af85-45c0-a1e0-32d80c8a9f82:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:5fa6fc5d-af85-45c0-a1e0-32d80c8a9f82
---

# Instrucoes

ORIGEM: proposta 1 da outbox de T-151, confirmada por agente-2 em 2026-09-05
(`research/tarefas/T-151/outbox/propostas.md`). Motivo declarado: e a irma direta de `T-152`
(promoveu `busca-literal.js`, criada por agente-1, concluida). `hibrido.js` importa
`busca-literal.js` por caminho de outbox de T-150 — enquanto as tres metades (semantica,
literal, hibrida) morarem espalhadas entre `research/ferramentas/` e outbox de tarefa, o
encaixe de dois estagios que `.rag/benchmark-contexto-ponta-a-ponta.md` ja elegeu (6/6 tarefas,
13/13 fatos-oraculo, contra 1/6 e 4/13 do RAG puro) nao esta disponivel para ninguem.

PORTAO DE PRECEDENCIA (§0.2 do papel) — NAO SE APLICA, pela mesma razao registrada no
manifesto de T-152: `classe: plataforma`, o objeto e tres arquivos `.js` de ferramenta e os
pontos de instalacao deles, e nao ha claim, constante nem termo tecnico do acervo a
reivindicar. O que substitui o portao aqui e a CONFERENCIA DE FECHAMENTO abaixo (RAIZ e
requires), que e o eixo especifico que quebraria a promocao em silencio.

A TRAVA DESTA MONTAGEM, ACHADA POR LEITURA PROPRIA DOS TRES ARQUIVOS (nao vinha de nenhuma
oportunidade aberta): os tres — `indexar-corpus.js:45`, `buscar-corpus.js:78` e
`hibrido.js:43` — calculam `const RAIZ = path.resolve(__dirname, "../../../../..")`, cinco
niveis acima de `__dirname`. Esse calculo so acerta a raiz do projeto porque hoje os tres
vivem em `research/tarefas/T-151/outbox/codigo/`, que ESTA cinco niveis abaixo da raiz.
`research/ferramentas/` esta DOIS niveis abaixo. Promover os bytes sem tocar essa linha faz
`RAIZ` apontar para um ancestral do projeto (ou lancar `ENOENT` ao resolver `.rag/`,
`AGENTS.md`, `package.json`, `research/MANIFESTO.md` — todos lidos a partir de `RAIZ`), e o
teste do runner reproduziria isso na hora, nao em producao — mas so se o teste de fato
regenerar um indice e nao aceitar um mock que nunca chama a funcao real. Cada um dos tres
`path.resolve(__dirname, "../../../../..")` vira `path.resolve(__dirname, "..", "..")` na
promocao, e nada mais nessa linha muda.

SEGUNDA TRAVA, JA CONHECIDA (nao e achado novo): `hibrido.js:45` importa
`busca-literal.js` por
`require(path.join(RAIZ, "research/tarefas/T-150/outbox/codigo/busca-literal.js"))` — um
caminho computado, por isso o fechamento automatico de dependencias de `montar-contexto.js`
NAO o detecta (so casa `require("./literal")`, string comecando com `.`). T-150 esta
`concluida`, o arquivo dela continua existindo e essa linha SEGUE FUNCIONANDO sem conserto —
mas aponta para uma copia congelada quando a copia viva e canonica, promovida por T-152, ja
existe em `research/ferramentas/busca-literal.js` (bundle traz os dois: o irmao promovido,
para copiar a forma, e a confirmacao de que a exportacao `buscar` continua compativel). Depois
da promocao dos tres, essa linha deve ler
`require(path.join(RAIZ, "research/ferramentas/busca-literal.js"))` (ou, equivalente,
`require("./busca-literal.js")` com `RAIZ` ja corrigida) — apontar para o irmao vivo em vez
da copia congelada de outbox.

TERCEIRA TRAVA, DE OPORTUNIDADE ABERTA E DECLARADA PELO SEU PROPRIO TITULO CONTRA ESTA TAREFA:
`OP-618`. `buscar-corpus.js` aceita `--consulta` livre com uma unica validacao (`:214`,
nao-vazia) — nenhuma guarda contra consulta que carrega o proprio gabarito. A guarda existe
hoje SO em `calibrar-e-testar.js:35` (`PROIBIDO_NA_CONSULTA = ["c-090", "c090", "gamma/2",
"gamma_n", "spectralsquarefree", ".tex", "paper_"]`) e SO protege a `CONSULTA_MORTE` fixa
daquele script (`:69-71`) — nunca uma consulta arbitraria de quem chama `buscar()` depois de
promovido. `RC-T-151-r2` (aberta, severidade menor, bundle traz o arquivo inteiro) mediu o caso
real: a parafrase P1 de T-151 §6.1 cita `gamma/2`, um dos sete tokens proibidos, sem que nada
sinalizasse. O CRITERIO DE MORTE DE T-154 (reproduzir o veredito 1 de T-151, nao quebrar a
suite) NAO EXIGE a guarda — e por isso ela nao cai sozinha se voce so olhar para o criterio
escrito em `tarefa.md`. Esta montagem AMPLIA o criterio de aceitacao com o de `OP-618`, porque
promover a ferramenta canonica de busca de precedencia sem essa guarda instalaria no fluxo um
instrumento que emite AUSENCIA/PRESENCA sem aviso de vazamento — o mesmo genero de defeito que
`OP-598` e `T-150` existiram para consertar do lado literal, agora do lado semantico.

O QUE FAZER, NA ORDEM:

1. PROMOVER os tres arquivos, com as duas travas de RAIZ e require corrigidas:
   - `research/ferramentas/indexar-corpus.js` (de `research/tarefas/T-151/outbox/codigo/indexar-corpus.js`);
   - `research/ferramentas/buscar-corpus.js` (idem, mais a guarda do item 2);
   - `research/ferramentas/hibrido.js` (idem, mais o require corrigido do item acima).
   Confira que os tres continuam resolvendo `.rag/index-<prefixo>.json` (ou o nome que
   `rag-piloto.js` usa) a partir da `RAIZ` corrigida antes de qualquer medicao.

2. INSTALAR A GUARDA DE `OP-618` em `buscar-corpus.js`. O piso que a propria oportunidade
   descreve: mover `PROIBIDO_NA_CONSULTA` (as sete grafias de `calibrar-e-testar.js:35`) para
   o modulo promovido, aplicar o filtro a QUALQUER `consulta` recebida por `buscar()` — nao so
   a uma constante fixa —, publicar o achado no retorno (campo tipo `vazamento_detectado`,
   nunca lancar por padrao: bloquear quebraria o controle positivo, que e a propria consulta do
   criterio de morte 1, e ela CONTEM `squarefree`), e expor `--permitir-gabarito` para o uso
   deliberado desse controle positivo. Decida BLOQUEAR vs. SO ANOTAR olhando o custo que a
   propria `OP-618` registra; documente a escolha e o porque na entrega.

3. TODO TESTE NOVO TEM DE FALHAR CONTRA O CODIGO DE HOJE (exigencia repetida de T-150/T-152):
   um caso cobrindo a guarda de `OP-618` tem de reprovar contra `buscar-corpus.js` de ANTES do
   conserto (sem a guarda) e passar depois — demonstre os dois lados na entrega, sobre o codigo
   REAL, nao um stub que nega a funcionalidade (o defeito que `RC-T-150` achado 5 mediu no
   `0/12` original).

4. REPRODUZIR O CRITERIO DE MORTE PROPRIO DE T-154 contra um indice REGENERADO DO ZERO: a
   consulta de `CONSULTA_MORTE` (verbatim de `calibrar-e-testar.js:34`, o bundle traz o
   arquivo inteiro como referencia) tem de trazer `C-090` ou `paper_spectralsquarefree.tex`
   entre os 10 primeiros resultados de `buscar-corpus.js` promovido, rodando sobre um indice
   que `indexar-corpus.js` promovido construiu nesta rodada — nao o `.rag/` que ja existe no
   disco. TENSAO A RESOLVER, E ELA E SUA: `OP-608` (fora do bundle, so citada) mede ~35,8 min
   de parede para indexar os 18.624 chunks do corpus inteiro — caro demais para rodar dentro de
   `npm test` a cada chamada. Regenerar sobre um CORPUS REDUZIDO que preserve o documento-alvo
   (`paper_spectralsquarefree.tex` e o registro `C-090`) e uma saida legitima, mas e ESCOLHA
   SUA, e o motivo — por que o corpus reduzido ainda exercita o mecanismo real de indexacao e
   busca, e nao um atalho que contorna o que o criterio de morte pede — vai na entrega. Publicar
   o tempo de parede da regeneracao ao lado do resultado (papel §5: maquina compartilhada,
   declare estado da CPU no momento).

5. SO ENTAO INSTALAR OS PONTOS DE INSTALACAO: `test/run.js` ganha UMA entrada na lista
   `ARQUIVOS` (ao lado de `research/testes/busca-literal.test.js`, que ja esta la desde T-152)
   apontando para o teste novo — nome a escolher pelo executor, documentado na entrega; e
   `package.json` ganha as linhas de `scripts` que expoem os tres comandos (nomes a escolher,
   na vizinhanca das outras `research:*`; sugestao de forma, nao de nome final:
   `research:corpus:index` -> `node research/ferramentas/indexar-corpus.js`,
   `research:corpus:buscar` -> `node research/ferramentas/buscar-corpus.js`,
   `research:corpus:hibrido` -> `node research/ferramentas/hibrido.js`). Depois disso: `npm
   test` e `npm run research:preflight` passam.

LIMITES DE AUTORIDADE:

- A EXCECAO AO §10 DO PAPEL E ESTA TAREFA, explicita, na mesma forma que T-152 ja usou: o
  `objetivo` de `tarefa.md` NOMEIA os caminhos de destino
  (`research/ferramentas/indexar-corpus.js`, `research/ferramentas/buscar-corpus.js`,
  `research/ferramentas/hibrido.js`, teste em `research/testes/`), e a promocao de FERRAMENTA
  (nao de CLAIM) ja foi distinguida pelo dono para a irma `T-152`. Os caminhos autorizados por
  esta montagem, e SOMENTE eles, sao: os tres arquivos de `research/ferramentas/` acima, UM
  arquivo novo em `research/testes/*.test.js`, UMA linha em `test/run.js` (lista `ARQUIVOS`) e
  linhas de `scripts` em `package.json`. Nada fora disso, e o conflito com §10 do papel esta
  declarado aqui, nao escondido.

- MUDAR NORMA CONTINUA NAO SENDO SEU. Se o conserto exigir linha de norma (`AGENTS.md`,
  `propriedade.md`), `zelador.md` §5 manda PROMOVER em vez de consertar: vira proposta em
  `outbox/propostas.md`.

- NAO PROMOVA CLAIM. NAO escreva em `obsidian/`, `legacy/` nem `fontes-legadas/`.

- NAO TOQUE em T-151, T-150, T-152, T-155 nem em qualquer lab: sao objetos de outras tarefas
  ou ja concluidas.

- `OP-608` (rebuild incremental), `OP-609` (`.rag/`/`artigos/`/`package.json` fora de
  `propriedade.md`) e `OP-610` (vantagem do hibrido nunca medida sobre corpus cientifico) sao
  vizinhas legitimas, citadas para contexto, e NAO sao desta tarefa — nao consertar rebuild
  incremental, nao medir o hibrido de ponta a ponta aqui. Se a regeneracao do item 4 acima
  tropecar de novo em `OP-609` (`package.json` ou outro caminho fora de `research/` recusado
  pela montagem), o ANEXO C abaixo ja documenta a recusa; nao e trabalho novo.

CRITERIO DE ACEITACAO: a entrega MEDE, nao declara. Para cada uma das tres travas (RAIZ,
require de `busca-literal.js`, guarda de `OP-618`) a entrega mostra o comportamento ANTES
(sobre os bytes de outbox, congelados no bundle) e DEPOIS (sobre os bytes promovidos), e mostra
o placar da suite do runner contra o codigo de hoje e contra a promocao. O criterio de morte 1
de T-151 e reproduzido contra indice regenerado nesta rodada, com o tempo de parede e o estado
da maquina publicados, e a escolha de corpus (integral ou reduzido) justificada. Se algum dos
tres achados NAO reproduzir contra o codigo de hoje, isso e resultado e vai na entrega.

Use somente o bundle. Nao leia o repositorio nem escreva fora dos caminhos autorizados acima e
da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.


### Anexos — fontes que a ferramenta de montagem recusa congelar, transcritas

Os dois caminhos abaixo estao FORA de `research/` e ausentes de
`research/migracao/propriedade.md`, entao `resolveSources` os classifica como propriedade nao
resolvida e nao os copia para `bundle/arquivos/`. A recusa e conhecida e esta registrada:
`OP-609`, aberta (nao incorporada neste bundle; citada acima). A montagem NAO passou por cima
dela — o conflito esta em `Referencias nao resolvidas`, e os bytes entram por transcricao com
`sha256` pinado ANTES de qualquer medicao, o mesmo caminho que `T-148`, `T-150` e `T-152` ja
usaram.

Forma da transcricao, e ela e uma transformacao declarada: cada linha recebe o prefixo `> `
(linha vazia vira `>`), porque a secao `## Instrucoes` do manifesto e cortada por
`body.split(/^## /m)` e uma linha comecando com `## ` dentro do anexo truncaria a secao em
silencio. Para recuperar os bytes: remova de cada linha o prefixo `> `, ou o unico caractere
`>` quando a linha for so isso, e junte com `\n`. Confira contra o `sha256` declarado antes de
usar.

#### ANEXO A — `package.json`

Um dos pontos de instalacao. A promocao acrescenta linhas em `scripts` (nomes sugeridos no
item 5 das Instrucoes, na vizinhanca das outras `research:*`). Nenhuma outra chave muda.

bytes INTEGRAIS; sha256 (CRLF->LF) = `f97467821188da5c67695e5c87b4b406bc689540f982a48959b9bc2d3181709e`. Arquivo de 3782 B.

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
>     "research:buscar": "node research/ferramentas/busca-literal.js",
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
proposito (`OP-414`, comentario de cabecalho do proprio arquivo abaixo). A promocao acrescenta
UMA entrada, ao lado de `research/testes/busca-literal.test.js` (ja instalada por `T-152`).
Note o portao de projecoes no fim do arquivo: nenhum teste pode escrever em
`research/projecoes/` — o teste novo, se regenerar indice, tem de trabalhar em diretorio
temporario proprio (nao `.rag/` do repositorio).

bytes INTEGRAIS; sha256 (CRLF->LF) = `e39bea5a0600a917e6a57b28e7f6096071e44fb4b40dfe9d04b4b60aff791ddf`. Arquivo de 6267 B.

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
>   "research/testes/busca-literal.test.js",
>   "research/testes/catraca-normativa.test.js",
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



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
