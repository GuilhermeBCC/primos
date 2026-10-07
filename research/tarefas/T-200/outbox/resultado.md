---
id: RES-T-200
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-200
ator: agente-4
criado_em: 2026-09-24
atualizado_em: 2026-10-06
---

# RES-T-200 — saidas sem ator, quorum nos terminais de merito e falhou por morte no integrador (reentrega de 2026-10-06)

Esta e a reentrega depois do reescopo do diretor `agente-1` (eventos `000011-tarefa-reescopo.md` e `000012-tarefa-transicao.md`, por
`ls research/tarefas/T-200/eventos` na montagem). A
entrega de 2026-09-24 (`codex-ator-b`, sha256 `6e5e3649...` deste arquivo) esta congelada em
`bundle/arquivos/research/tarefas/T-200/outbox/resultado.md` e nao se reaproveita: partiu de
`tarefas.js` `c5e9933e...`, e o vivo congelado neste bundle e `0a58e4cc...`
(bundle `bundle:8c0ef019-4d1e-4c2e-b612-9628c946efd8`).

## 1. Pre-registro (escrito antes de qualquer sonda ou corrida)

**Hipotese.** Se, na copia de `tarefas.js`, (i) `bloqueada` e `cancelada` exigirem `--ator`
antes de qualquer retorno, sem herdar as exclusoes de separacao em `bloqueada`; (ii) `falhou`
e `cancelada` saindo de `em_revisao` ou de `em_conformidade` passarem pela mesma guarda de
executor e de `QUORUM_INSUFICIENTE` que hoje cobre `concluida` e `devolvida`; e (iii)
`REGRA_CRITERIO_MORTE` de `montar-contexto.js` e o comentario de
`NEXT.em_revisao.add("falhou")` atribuirem `falhou --por-criterio-de-morte` ao
`revisor-integrador` a partir de `em_conformidade`, entao nenhuma clausula do criterio de
morte dispara, porque as quatro portas sondadas passam a ler o ator e os juizes de merito
que hoje ignoram, e nenhuma aresta de `NEXT` e tocada.

**Predicoes (congelado -> copia), uma sonda por clausula, em raiz temporaria sob o
scratchpad, cada celula uma chamada:**

| # | sonda | congelado | copia |
|---|---|---|---|
| S1 | `contexto_pendente -> bloqueada --oportunidade`, sem ator, dry-run | ok | ATOR_OBRIGATORIO |
| S2 | `criada -> cancelada --reason`, sem ator, dry-run | ok | ATOR_OBRIGATORIO |
| S3 | `em_revisao -> cancelada`, sem ator, dry-run | ok | ATOR_OBRIGATORIO |
| S4 | `em_revisao -> falhou --por-criterio-de-morte` pelo ator que abriu `em_revisao`, dry-run | ok | QUORUM_INSUFICIENTE |
| S5 | `em_revisao -> cancelada` pelo ator que abriu `em_revisao`, dry-run | ok | QUORUM_INSUFICIENTE |
| S6 | `em_conformidade -> falhou --por-criterio-de-morte` pelo ator que abriu `em_revisao`, dry-run | ok | QUORUM_INSUFICIENTE |
| S7 | idem pelo ator que fechou `em_revisao -> em_conformidade` | ok | QUORUM_INSUFICIENTE |
| S8 | `em_conformidade -> cancelada` pelo ator que abriu `em_revisao`, dry-run | ok ou INVALID_TRANSITION (a medir se a aresta existe) | QUORUM_INSUFICIENTE ou o mesmo INVALID_TRANSITION |
| S9 | idem pelo ator que fechou `em_revisao` | idem S8 | idem S8 |
| S10 | `em_conformidade -> falhou --por-criterio-de-morte` por integrador distinto do executor e dos dois juizes, transicao real | ok, estado final `falhou` | ok, estado final `falhou` |
| S11 | `em_revisao -> bloqueada --oportunidade` pelo critico que abriu, dry-run (forma de OP-081) | ok | ok |
| S12 | `NEXT` serializado (estado -> lista ordenada de destinos) | — | identico ao congelado |
| S13 | `REGRA_CRITERIO_MORTE` extraida por `extrair-declaracao-js.js` | contem "revisor-critico praticar" | nao atribui `falhou` ao `revisor-critico`; atribui ao `revisor-integrador` a partir de `em_conformidade` |
| S14 | testes OP-081, OP-714 e OP-362 da copia de `operacao.test.js`, com as copias instaladas por hook | — | 3/3 verdes |
| S15 | `npm test` com as tres copias por hook x corrida de controle sem hook, mesmo HEAD, mesma arvore | — | nenhum `fail` que o controle nao tenha |

**Criterio de sucesso.** S1-S11 e S13 nas colunas previstas, S12 identico, S14 3/3 e S15 sem
fail novo. **Criterio de morte** (o da tarefa, transcrito): qualquer saida sem ator ainda
passar; o juiz de merito ainda obter ok em `falhou` ou `cancelada` a partir de `em_revisao`
ou `em_conformidade`; o integrador distinto perder `em_conformidade -> falhou
--por-criterio-de-morte`; `REGRA_CRITERIO_MORTE` ou texto de briefing ou papel tocado ainda
mandar o critico praticar `falhou`; OP-081 ou OP-714 vermelhos; `NEXT` mudar; `npm test` com
fail que o controle nao tem. **Rigor pretendido:** R2 (comportamento das guardas em fixture
isolada, por sonda e por suite). Nao e prova de instalacao: `tarefas.js` esta em
`ARQUIVOS_ANCORADOS` e a instalacao passa pelo quorum de nivel 3.

**Ajuste esperado nos testes, declarado antes:** o teste "proposta sem decisao barra a
revisao, e falha sem rastro barra o encerramento" (`T-700`) faz o mesmo `critico-b` que abriu
`em_revisao` fechar `falhou`; com a copia ele deve receber `QUORUM_INSUFICIENTE`. A copia do
teste conserva `FALHA_SEM_RASTRO` e move o `falhou` para um integrador distinto, por
`em_conformidade`. O teste OP-362 passa a pinar o texto novo. Qualquer outro teste que mude de
estado e resultado, nao ajuste.

## 2. Execucao

Copias geradas a partir do bundle congelado (nunca do vivo nem da copia `d14b2a35...`):
`codigo/tarefas.js`, `codigo/montar-contexto.js` e `codigo/operacao.test.js`. Os IDs de
cabecalho das copias sao proprios da outbox (`research.tarefas.T-200.outbox.codigo.*`); ao
instalar, o integrador mantem os IDs dos arquivos de destino. Diferencas, por
`git diff --no-index --stat <congelado> <copia>`: `tarefas.js` 36 insercoes e 11 remocoes;
`montar-contexto.js` 2 e 2 (linha de ID e a constante); `operacao.test.js` 68 e 8 (versao
final, ja com o ajuste de Z-071 da secao 3).

O que mudou em `tarefas.js`, lido no diff acima:

- `exigirSeparacao` ganhou `SAIDAS_COM_ATOR = {bloqueada, cancelada}`: sem `--ator`, as duas
  devolvem `ATOR_OBRIGATORIO` antes de qualquer retorno. `bloqueada` continua retornando em
  seguida, sem herdar exclusao nenhuma (OP-081, OP-714);
- `cancelada` vinda de `em_revisao` ou `em_conformidade` (`ESTADOS_DE_JULGAMENTO`) segue o
  mesmo caminho de `falhou`: exclusao do executor e, na guarda de quorum, junto de
  `concluida` e `devolvida`, tambem `falhou` e essa `cancelada`. `EXIGEM_ATOR` e `NEXT` nao
  mudaram;
- comentarios: o de `NEXT.em_revisao.add("falhou")` deixou de dizer que merito reprovado
  "encerra na hora" e passou a dizer que a aresta segue no grafo, mas a rota do criterio de
  morte e do integrador; o de `BLOQUEAVEIS` deixou de afirmar que `cancelada` nao exige ator.

Em `montar-contexto.js`, so `REGRA_CRITERIO_MORTE`: o executor entrega e declara; o critico
registra no parecer e fecha `em_revisao -> em_conformidade`; quem pratica
`em_conformidade -> falhou --por-criterio-de-morte` e o `revisor-integrador`, distinto do
executor e dos juizes de merito.

Em `operacao.test.js`: OP-362 pina o texto novo e recusa o antigo (`doesNotMatch`); o teste
`T-700` move o `falhou` para `integrador-c` por `em_conformidade` e exige
`QUORUM_INSUFICIENTE` para `critico-b`; teste novo `T-200` cobre as saidas sem ator, os dois
terminais pelo juiz que abriu e pelo que fechou `em_revisao`, a saida `bloqueada` do critico
e o `falhou` do integrador; comentario de OP-714 atualizado; ajuste de Z-071 (secao 3). Para
a interface de codigo de outbox, a copia envolve o arquivo em `registerTests()` com
`module.exports` e `require.main`, como a entrega anterior fazia.

## 3. Resultado

**Sondas S1-S13** — `T200_TMP=<scratchpad>/tmp node research/tarefas/T-200/outbox/codigo/sondas-t200.js`,
saida integral em `tabelas/t200b-sondas.txt` (duas corridas; `diff` das saidas, menos a linha
de digests, vazio). sha256 em bytes: congelado `tarefas.js`
`0a58e4cc682c1ed74b146135da273e1f2cb5f5e8c0943070c8ff674611c59f49`, copia
`ff8090b9b6a9777b9f33e9d77618e40e1c1cd7f97fcf751b9c2cdcaaa6f4602a`; congelado
`montar-contexto.js` `c0b00150502d5113080f4fdd848c130ae8bf08147d6105eb4bd87634da7130a4`, copia
`f13d6d67f904867b10668aa7b25e9758b004b1dbb5070f1391b0ef76ab805f61`. Cada celula e uma chamada:

| # | congelado | copia | como previsto |
|---|---|---|---|
| S1 bloqueada sem ator | ok | ATOR_OBRIGATORIO | sim |
| S2 criada -> cancelada sem ator | ok | ATOR_OBRIGATORIO | sim |
| S3 em_revisao -> cancelada sem ator | ok | ATOR_OBRIGATORIO | sim |
| S4 em_revisao -> falhou, quem abriu | ok | QUORUM_INSUFICIENTE | sim |
| S5 em_revisao -> cancelada, quem abriu | ok | QUORUM_INSUFICIENTE | sim |
| S6 em_conformidade -> falhou, quem abriu | ok | QUORUM_INSUFICIENTE | sim |
| S7 em_conformidade -> falhou, quem fechou | ok | QUORUM_INSUFICIENTE | sim |
| S8 em_conformidade -> cancelada, quem abriu | ok | QUORUM_INSUFICIENTE | sim (a aresta existe: `em_conformidade` e o ultimo de STATES e recebe os tres terminais) |
| S9 em_conformidade -> cancelada, quem fechou | ok | QUORUM_INSUFICIENTE | sim |
| S10 em_conformidade -> falhou --por-criterio-de-morte, integrador distinto, real | ok, `falhou`, ator `integrador` | ok, `falhou`, ator `integrador` | sim |
| S11 em_revisao -> bloqueada pelo critico que abriu | ok | ok | sim |
| S12 NEXT serializado | sha256 `1ce55320...` | sha256 `1ce55320...`, identico | sim |
| S13 REGRA_CRITERIO_MORTE (extraida por `extrair-declaracao-js.js`) | manda o critico praticar | nao manda; atribui ao integrador | sim |

Tres sondas informativas, fora do pre-registro e do criterio: o executor cancelando a
partir de `em_revisao` passa de `ok` a `SEPARACAO_VIOLADA` (efeito de `cancelada` seguir o
caminho de `falhou`, que ja barrava o executor); um terceiro ator sem papel de juiz continua
com `ok` em `em_revisao -> falhou` (a aresta segue no grafo e o contrato nao a fecha); o
integrador continua com `ok` em `em_conformidade -> bloqueada` (OP-354). As chaves de
`module.exports` de `montar-contexto.js` sao identicas nas duas versoes.

**S14, testes dirigidos** (`node --require <hook> --test --test-name-pattern="T-200|OP-081|OP-714|OP-362|proposta sem decisao" research/testes/operacao.test.js`,
com `T200_USE_COPY=1`): copia 5 de 5 verdes (`tabelas/t200b-focado-copia.txt`); vivo sem hook,
4 de 4 verdes (`tabelas/t200b-focado-controle.txt`; o teste T-200 nao existe la). Controle
negativo com `T200_SO_TESTE=1` (so a copia do teste, codigo vivo): 2 de 5 verdes e 3
vermelhos — OP-362, T-700 e T-200 —, entao os testes novos reprovam o codigo nao consertado;
OP-081 e OP-714 seguem verdes nos dois lados (`tabelas/t200b-focado-so-teste.txt`). O hook
(`codigo/usar-copia.js`) compila as copias sob o nome do arquivo vivo e, so para
`montar-contexto.js` (fora de `ARQUIVOS_ANCORADOS`), desvia tambem a leitura por
`fs.readFileSync`, porque OP-362 le o texto do disco; a leitura de `tarefas.js` nao e
desviada, para nao simular a instalacao que o nivel 3 reserva. Estas corridas dirigidas
usaram a copia do teste anterior ao ajuste de Z-071, que nao entra no padrao.

**S15, `npm test`** (contagens de testes da suite impressas por `node test/run.js`; `TEMP` e
`TMP` apontados para o scratchpad):

| corrida | HEAD inicio -> fim | tests | pass | fail | skipped | testes em fail |
|---|---|---|---|---|---|---|
| controle r1, sem hook | `f8c75f01` -> `f8c75f01` | 385 | 376 | 1 | 8 | `nucleo.test.js:236` |
| copia r1, pre-registrada | `f8c75f01` -> `f8c75f01` | 386 | 376 | 2 | 8 | `nucleo.test.js:236` e **Z-071** |
| copia r2, com o ajuste de Z-071 | `f8c75f01` -> `f8c75f01` | 386 | 377 | 1 | 8 | `nucleo.test.js:236` |
| controle r2, sem hook | `f8c75f01` -> `9844e428` | 385 | 376 | 1 | 8 | `nucleo.test.js:236` |

Saidas integrais em `tabelas/t200b-npm-test-{copia,controle}-{r1,r2}.txt` e HEADs em
`tabelas/t200b-head-*.txt`. O HEAD mudou durante o controle r2 por um autocommit de outra
sessao; `git diff --stat f8c75f01 9844e428 -- research/ferramentas research/testes test lib package.json`
deu zero linhas, e a arvore lida pelos testes e a mesma nas quatro corridas. O teste a mais
nas corridas da copia e o T-200 novo. A falha `nucleo.test.js:236` ("a norma de autoridade
tem de estar em AGENTS.md:254") esta no controle e na copia e nao e desta tarefa.

### Desvio do pre-registro em S15 — declarado, nao absorvido

O pre-registro dizia que qualquer teste alem de T-700 e OP-362 que mudasse de estado seria
**resultado, nao ajuste**. Na copia r1, **Z-071** ("tarefa vinculada que nao serve mais este
ator encerra a rodada, sem outra ordem") reprovou com `QUORUM_INSUFICIENTE`: a fixture faz
`critico-c` abrir `em_revisao` e, ele mesmo, cancelar a tarefa, so para por `T-772` em
terminal antes do segundo despertar. Isso e exatamente a conduta que o criterio de morte
manda a copia recusar (juiz de merito com `ok` em `cancelada` a partir de `em_revisao`):
recusar essa `cancelada` e nao ter `fail` novo nao cabem juntos com a fixture como esta. A
copia r2 troca o ator do cancelamento por `diretor-c`, que nao julgou; o objeto de Z-071 (a
rodada encerra sem outra ordem) fica intacto, e as asercoes dele nao mudaram.

Portanto: **no regime pre-registrado, a clausula de `npm test` do criterio de morte
disparou** (1 fail novo); com o ajuste pos-hoc de uma fixture, nao dispara. O ajuste e da
mesma natureza do de T-700, declarado antes, mas foi feito **depois** de ver a falha, e a
legitimidade dele e questao da revisao de merito, nao do executor.

## 4. Classificacao e limites

**Estado de execucao: `inconclusivo`**, rigor R2 nas portas sondadas. S1-S14 passaram como
previsto; S15 passou so com o desvio da secao 3. `passou` significaria criterio
pre-registrado satisfeito sem ajuste posterior, e nao foi. Nada foi instalado no vivo:
`tarefa.md` nao autoriza escrita fora da outbox, `tarefas.js` esta em `ARQUIVOS_ANCORADOS`
(quorum de nivel 3), e as duas copias devem entrar juntas — o OP-362 da copia so passa com o
`montar-contexto.js` da copia.

**O que nao foi medido.** (a) Chamadores de producao de `transitionTask` para `bloqueada` ou
`cancelada` sem ator fora da suite: a etapa 1 nao varre o repositorio; a proposta de
oportunidade esta em `propostas.md`. (b) Textos de norma fora do bundle (`DESPERTAR.md`,
protocolos) que mandem o critico praticar `falhou`: nos tres papeis congelados,
`grep -n -E "falhou|criterio-de-morte"` nao achou atribuicao de `falhou` ao critico
(`revisor-critico.md:172` e `revisor-integrador.md:176` dao `falhou` ao integrador), e na
montagem `grep -n falhou research/governanca/FLUXO.md` achou so a linha 256, sem atribuir ao
critico; o resto nao foi conferido. (c) O caminho com `despertar --reservar` servindo
`em_conformidade -> falhou` ao integrador: sondado so por transicao direta. (d)
`em_revisao -> falhou` por terceiro sem papel de juiz continua aberto, porque o contrato nao
muda `NEXT`.

**Arquivos da entrega anterior que continuam na outbox, como registro:**
`codigo/ensaio-tarefas.js` e `tabelas/npm-test-copia.txt`, `npm-test-copia-final.txt`,
`operacao-antes-ajueste.txt` (2026-09-24, contra `c5e9933e...`); nao sustentam nada desta
reentrega. `codigo/tarefas.js`, `codigo/operacao.test.js` e `codigo/usar-copia.js` foram
substituidos.

**A estrutura abstrata se aplica a outra frente? Sim.** Toda transicao terminal ou de rito
deve conferir a mesma lista de juizes, e toda norma de briefing que prescreve um ato deve ser
testada contra a guarda que o executa, nao so como texto. Frente candidata: as saidas de
`devolvida` (`devolvida -> cancelada` pelo integrador que devolveu nao foi sondada). Custo:
uma sonda por aresta no mesmo script. Risco de falsa analogia: algumas saidas sao
deliberadamente do diretor e tem regra propria.

## 5. Digests da outbox (sha256 em bytes; os arquivos novos sao LF)

- `codigo/tarefas.js` `ff8090b9b6a9777b9f33e9d77618e40e1c1cd7f97fcf751b9c2cdcaaa6f4602a`
- `codigo/montar-contexto.js` `f13d6d67f904867b10668aa7b25e9758b004b1dbb5070f1391b0ef76ab805f61`
- `codigo/operacao.test.js` `827cc9dca71d806af1e75acfb9587912a79ad8a5555b6b705e5b90557d1aae37`
- `codigo/sondas-t200.js` `3c0cead8db17040e2a5beba1ecfa8002574c3c5be5c504ccd0d222a46e514a52`
- `codigo/usar-copia.js` `5bfe244187150400a13d2f9e9d65ad59450928df1c4382c2b37955cbacb37043`
- `propostas.md` `dc3c181cb9e61e30bca43b5300cd8248dbc797478ce5dfe4f9a0396cfd9edda8`
- `tabelas/t200b-sondas.txt` `633307e4b4a7decdd9a6fede7e2af7892b631df2b57efacc2a49195543ff01a3`
