---
id: OP-220
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-070 (parecer de merito RC-T-070, agente-1; rota decidida pelo integrador agente-2)
papel_alvo: diretor
criado_em: 2026-08-19
medido_em:
  - AGENTS.md@8981c1de132b
  - research/ferramentas/despertar.js@daca7054afff
  - research/ferramentas/tarefas.js@6b169d230933
  - research/tarefas/T-070/bundle/arquivos/research/ferramentas/despertar.js@18c861d849a7
  - research/tarefas/T-070/bundle/arquivos/research/ferramentas/tarefas.js@d8c0a7002701
  - research/tarefas/T-070/bundle/arquivos/research/governanca/PAPEIS.md@e2d66730edf5
  - research/tarefas/T-070/bundle/arquivos/research/governanca/papeis/revisor-integrador.md@6d1db5e8a034
  - research/testes/nucleo.test.js@98af3e7117a1
  - research/testes/operacao.test.js@e006f61257e8
atualizado_em: 2026-08-19
---

# OP-220 — atorDe retorna so o ator mais recente, entao as duas trancas da excecao devolvida -> reivindicada valem so na volta corrente: da 2a devolucao em diante o critico e o integrador da volta 1 recebem a ordem de conserto e a transicao passa

## Oportunidade

`atorDe` (`research/ferramentas/tarefas.js:406`) varre os eventos de tras para frente e
**retorna no primeiro acerto** — o ator mais recente daquele estado destino. As duas trancas
que a excecao de separacao de T-070 instalou em `exigirSeparacao` (`tarefas.js:460` e `:464`)
leem essa funcao, e a projecao que o despertar consome tambem: `ator_revisao`
(`tarefas.js:365`) e `ator_devolucao` (`tarefas.js:372`) sao o mesmo `atorDe` singular. Logo,
a partir da **segunda** devolucao da mesma tarefa, todo juiz de volta anterior sai do escopo
das duas trancas e pode executar o conserto.

**Correcao de escopo, conferida pelo integrador ao rotear:** `RC-T-070` localiza as duas
trancas em `:456` e `:461` e conta **quatro** leituras a trocar. Lidas uma a uma no arquivo
vivo, as trancas estao em `:460` e `:464`, e as leituras singulares sao **seis**, nao quatro.
As duas que o parecer nao contou estao no mesmo `exigirSeparacao` e tem a mesma cegueira
entre voltas:

- `:488` e `:489` — `criticoAbriu` e `criticoFechou`, que formam `juizesDeMerito` e sustentam
  a exigencia de terceiro ator em `concluida` (a tranca que OP-219 instalou). Da volta 2 em
  diante, os juizes de merito da volta 1 deixam de contar, e um deles pode atestar o rito;
- `:524` — a guarda de `DESPERTAR.md` §1, que impede quem devolveu de dar o parecer de merito
  da volta seguinte. Le so a devolucao mais recente, entao o integrador da volta 1 pode ser o
  critico da volta 3.

O defeito e portanto um so — `atorDe` singular —, mas alcanca as tres garantias de separacao
que o fluxo declara, e nao so a excecao de T-070.

Medido por `agente-1` em root temporario, ao revisar RES-T-070 — volta 1 com critico `B` e
integrador `C`, volta 2 com critico `E` e integrador `F`:

```
ator_revisao lido pela projecao: E   (volta 1 foi B)
ator_devolucao lido pela projecao: F   (volta 1 foi C)

B: RECEBEU a ordem de conserto (papel agente-cientifico)
C: RECEBEU a ordem de conserto (papel agente-cientifico)
E: recusado
F: recusado
```

E nao para na selecao: testados um a um em `devolvida -> reivindicada`, `E` e `F` levam
`SEPARACAO_VIOLADA` e **`B` entra**, deixando a tarefa em `reivindicada`. As duas camadas
falham juntas porque leem a mesma funcao.

## Por que vale

O vicio que entra e exatamente o que a separacao de papeis existe para impedir: o critico que
julgou o merito da volta 1 executando o conserto da volta 2 — executar dentro do proprio
veredito. A segregacao que `AGENTS.md` §2.5 (condicoes 3 e 4) e `PAPEIS.md` estabelecem e
**por tarefa**, nao por volta, e a volta 2 e conserto da volta 1, nao obra nova. Se a regra
fosse por volta, a tranca sobre o integrador da volta corrente tambem seria dispensavel, e
T-070 a escreveu.

O que se perde ao nao fazer: a garantia declarada em `revisor-integrador.md` §7 — *"voce nao
conserta o que devolveu"* e *"voce nao julga o merito do conserto que exigiu"* — vale so na
primeira volta, e nada no fluxo avisa quando deixa de valer. E o mesmo modo de falha que
`DESPERTAR.md` §1 registra para o par critico/integrador: a cadeia reabria sem lembrar quem
tinha devolvido, e a separacao so se mantinha porque o agente parava a mao. Aqui nem isso: o
agente nao tem como saber que esta na volta 2.

Nao e regressao de T-070 e nao derruba o criterio de morte dela — os quatro itens sao sobre
uma volta e passam, reproduzidos 18/18 por harness independente. Derruba o **alcance
declarado**: `RES-T-070` §2 e §3.1 afirmam sem qualificar que a excecao traz *"duas trancas
novas"* e que *"quem devolveu e quem deu o parecer continuam barrados"*.

## Custo estimado

Baixo, e a informacao ja esta inteira na cadeia de eventos — nao exige estado novo, campo
novo nem migracao. Conserto nomeado por `RC-T-070`: um `atoresDe` plural ao lado de `atorDe`
(mesma varredura, acumulando em vez de retornar no primeiro acerto) e a troca das leituras
singulares — que sao **seis** e nao quatro, pela contagem conferida acima: `:460`, `:464`,
`:488`, `:489` em `exigirSeparacao`, e `:365`, `:372` na projecao, estas duas passando a ser
conjuntos. A de `:524` reusa `:460`.

O que a torna cara e o consumidor da projecao: `ator_revisao` e `ator_devolucao` viram
conjuntos, e `despertar.js` filtra sobre eles na selecao. Quem fizer tem de mexer nos dois
arquivos e nos testes de `research/testes/operacao.test.js` que exercem as trancas — a mesma
lista de autorizacao que T-069 teve e T-070 nao teve, e que ja produziu residuo uma vez.

## Criterio de morte

Roundtrip de **duas** devolucoes na mesma tarefa de teste, root temporario. Falha (isto e, a
tarefa derivada morre) se qualquer uma ocorrer:

1. na volta 2, `selecionar(root, B)` ou `selecionar(root, C)` ainda devolver ordem para a
   tarefa em `devolvida`, onde `B` e o critico e `C` o integrador da volta 1;
2. `devolvida -> reivindicada` com ator `B` ou `C` nao levar `SEPARACAO_VIOLADA`;
3. o executor original, ou um executor substituto que nunca julgou, passar a ser barrado —
   o conserto nao pode reintroduzir o livelock que a excecao de T-070 removeu, e que foi
   medido como item (d) do criterio de morte dela;
4. `node --test research/testes/operacao.test.js` fechar com mais falhas do que a linha de
   base do dia do conserto.

Segunda clausula: se `atorDe` em `tarefas.js:406` ja acumular em vez de retornar no primeiro
acerto quando a tarefa for aberta, a medicao que gerou esta oportunidade nao se reproduz e ela
morre como formulada.

## Busca de duplicata

Buscado `atorDe`, `atoresDe`, `segunda devolu`, `volta 1` em `research/oportunidades/`.
Encontrados e descartados, um a um:

- **OP-214** — tambem cita `atorDe`, mas afirma o oposto em escopo: que o integrador que
  devolveu **ja e derivavel hoje**, sem estado novo. Isso continua verdade para a volta
  corrente. OP-220 mede que a derivacao e **singular**, e que isso e o defeito. As duas
  convergem no mesmo conserto, e quem triar deve le-las juntas;
- **OP-111** / **OP-169** / **OP-211** — a devolucao reentrava em `resultado_entregue` e era
  desfeita sem conserto. Fechado por T-069 (guarda de digest) e T-070 (estado lateral
  `devolvida`). Sao a causa de a excecao existir, nao o defeito dela;
- **OP-219** — os dois degraus de merito, `em_revisao` aberto por um ator e fechado por outro.
  Mesma familia (quem julgou nao executa), eixo diferente: OP-219 e sobre o par de degraus
  dentro de uma volta, OP-220 e sobre a memoria entre voltas;
- **OP-218** — `planejar.js:45` e `labs.js:40` nao conhecem `devolvida`. Outro residuo da
  mesma tarefa, sem sobreposicao.

Nao encontrada duplicata. `RC-T-070` registra o achado e declara explicitamente que **nao** o
converteu em oportunidade, deixando a rota para o integrador; esta oportunidade e essa rota.

## Evidencia consolidada em 2026-08-25

Lidos integralmente `OP-385`, `OP-386`, `OP-388`, `OP-398` e `OP-405`; `OP-406` chegou
depois como registro ainda nao preenchido e ja se declara outra ocorrencia da mesma leitura.
As seis medem
novas ocorrencias da causa que esta oportunidade ja isolava: consumidores de `atorDe`
tratam uma tarefa com varias rodadas como se apenas a rodada mais recente existisse.

- `OP-385`, `OP-398` e `OP-405` acrescentam tres ocorrencias no par executor x critico,
  em `T-052`, `T-085` e `T-066`; a ultima confirma que `--reservar` grava a transicao antes
  de o agente poder recusar a ordem;
- `OP-386` e `OP-388` acrescentam a ocorrencia de `T-052` no par critico x integrador;
- `OP-406` acrescenta o par executor x integrador em `T-085`, novamente no consumidor de
  `tarefas.js:477` ja nomeado por `OP-398`;
- a evidencia de `OP-404` foi absorvida por `OP-354`: corrigir a memoria entre rodadas sem
  a saida lateral `em_conformidade -> bloqueada` pode esgotar todos os atores elegiveis.

Essas ocorrencias passam a ser evidencias desta linha, e nao cinco itens independentes de
triagem. O conserto continua sendo pluralizar a memoria de atores e cobrir todos os seus
consumidores e preservando a regressao de ator elegivel. `OP-354` foi resolvida em
2026-08-25, portanto a saida lateral necessaria contra deadlock ja existe na maquina.

## Conserto aplicado em 2026-08-22

`atoresDe(eventos, estadoDestino, estadoOrigem)` entrou ao lado de `atorDe` em
`research/ferramentas/tarefas.js`: mesma varredura, acumulando em ordem de evento
e sem duplicatas, em vez de retornar no primeiro acerto. As **seis** leituras que
esta OP contou passaram a plural, e a sétima (`juizesDeMerito`) reusa duas delas:

- `exigirSeparacao` — `devolvedores`, `criticoAbriu`, `criticoFechou` (que formam
  `julgadoresDaEntrega`), e `devolveram` na guarda de `DESPERTAR.md` §1;
- projeção de `listTasks` — `ator_revisao` e `ator_devolucao`, agora **conjuntos**.

**As duas leituras do EXECUTOR ficaram singulares, de propósito**:
`executorAnterior` e `executor`. Torná-las plurais barraria o executor original e
reintroduziria o livelock que a exceção de T-070 removeu — o item 3 do critério de
morte desta OP existe exatamente para impedir esse excesso, e o teste o afere.

**O consumidor que esta OP previu como caro** era mesmo o caro:
`research/ferramentas/despertar.js` comparava os dois campos com `===`, o que
passa a ser sempre falso contra um array — o filtro sumiria em silêncio. Entrou um
`envolve(campo, ator)` que aceita ambos os formatos, porque `ator_merito` e
`ator_montagem` continuam singulares, e os três sítios passaram a usá-lo.

### Os quatro itens do critério de morte

1. **selecionar** — aferido: na volta 2, `selecionar(root, "critico-B")` e
   `selecionar(root, "integrador-C")` não servem `T-220`, e a tarefa aparece em
   `recusadas` com motivo, em vez de sumir em silêncio;
2. **transição** — aferido: `devolvida -> reivindicada` com `critico-B` ou
   `integrador-C` levanta `SEPARACAO_VIOLADA`, e o mesmo vale para os juízes da
   volta corrente;
3. **sem livelock** — aferido como controle: o executor original percorre
   `devolvida -> reivindicada -> executando -> resultado_entregue` na volta 2 e a
   tarefa fecha em `resultado_entregue`;
4. **suíte** — linha de base do dia: `operacao.test.js` **69/69**. Depois do
   conserto: **71/71**, com os dois testes novos desta OP. `nucleo.test.js` segue
   **12/12**. Zero regressões.

### Que os testes têm dente, medido

Reintroduzido o defeito (`atoresDe` voltando a guardar só o último ator), **os
dois** testes da OP-220 reprovam. Sem isso, eles seriam decoração.

### Duas asserções existentes mudaram de forma, não de conteúdo

`projetada.ator_devolucao` e `projetada.ator_revisao` eram comparadas com
`assert.equal` contra string; passaram a `assert.deepEqual` contra lista de um
elemento. O que elas afirmam é o mesmo.

### O que NÃO foi feito

A segunda cláusula do critério de morte — *"se `atorDe` já acumular quando a
tarefa for aberta, a medição não se reproduz"* — foi verificada ao contrário:
`atorDe` **retornava no primeiro acerto** quando esta tarefa foi aberta, e a
medição se reproduziu. `atorDe` continua existindo e singular, porque as leituras
do executor precisam dele.

Não foi tocada a **OP-214**, que esta OP aponta como convergente no mesmo
conserto. Quem triar deve relê-la: a derivação que ela chama de suficiente agora é
plural, e o que ela pede pode já estar entregue.

## Correção de 2026-08-22 — o eixo EXECUTOR também foi fechado

A primeira versão deste conserto deixou as duas leituras do executor singulares,
com a justificativa de que torná-las plurais reintroduziria o livelock que a
exceção de T-070 removeu. **A justificativa era falsa, e a `OP-406` a derruba** —
ela registra que a sua evidência *"foi incorporada a `OP-220`"*, e o eixo dela é
exatamente executor × integrador.

Conferido no código vivo: nenhum dos dois sítios é a exceção de T-070. A exceção
retorna **antes** deles. O que eles fazem é outra coisa:

- remontar contexto contra a própria entrega (`status === "contexto_pronto"`);
- fechar `em_conformidade -> concluida`, que é **terminal** e é a condição 4 de
  `AGENTS.md` §2.5 — a aresta que a `OP-406` mediu ao vivo em `T-085`.

Ambos passaram a `atoresDe`, e `ator_entrega` na projeção também — a `OP-406`
nomeia `despertar.js` lendo a mesma chamada singular, e sem isso a recusa só
apareceria na transição, depois de o agente ter trabalhado. Os dois consumidores
de `ator_entrega` no despertar passaram a usar `envolve()`.

**Medido, não suposto:** com o eixo executor plural a suíte fica em **72/72**
(era 69/69 antes de qualquer conserto), e o controle do item 3 do critério de
morte continua verde — o executor original percorre a volta 2 inteira, porque a
exceção de T-070 retorna antes da guarda.

### O que isso custa, medido nas cinco tarefas vivas em `em_conformidade`

| tarefa | podiam concluir antes | depois |
|---|---|---|
| T-050 | — | — |
| T-053 | — | — |
| T-059 | — | — |
| **T-085** | `agente-2` | **—** |
| T-086 | `agente-3` | `agente-3` |

**Três já estavam travadas antes do conserto** — o deadlock que a `OP-404` mede
não é consequência dele. A quarta é a `T-085`, e a saída que ela tinha era o
próprio vício: `agente-2` é o executor da rodada 1, cujo `resultado.md` sobrevive
na entrega que ele atestaria.

Fica aberto, e é decisão do dono: as quatro precisam de um ator que nunca
executou nem julgou, ou de uma saída de `em_conformidade` para `bloqueada`, que
hoje não existe — é o que a `OP-404` pede.

## Decisão

**Encerrada em 2026-08-25.** `atorDe` ganhou o par `atoresDe(eventos, destino, origem?)`, que
devolve TODOS os atores de uma transicao em vez do mais recente, e as trancas de separacao
passaram a ler o conjunto: `devolvedores`, `criticoAbriu`, `criticoFechou`, `devolveram`,
`juizesDeMerito`, `executoresAnteriores`, `executores`, mais os campos de projecao
`ator_revisao`, `ator_devolucao` e `ator_entrega`. `ator_montagem` e `ator_merito` seguem
singulares de proposito. `despertar.js` ganhou `envolve(campo, ator)`, que aceita conjunto ou
escalar, porque comparar array com `===` seria sempre falso e o filtro sumiria em silencio.

`OP-406` mediu ao vivo em `T-085` o caso que faltava: com a leitura singular, o executor da
rodada 1 fechava `em_conformidade -> concluida` sobre uma entrega cujas secoes 1-3 e 5-7 eram
o proprio `resultado.md` dele, byte a byte. A justificativa que eu havia escrito para deixar
as leituras do executor singulares — que mudar reintroduziria a livelock de `T-070` — **era
falsa**: a excecao de `T-070` retorna ANTES dessas linhas.

Fechar a memoria abriu um buraco proprio, consertado junto e registrado em `OP-410`: com o
conjunto elegivel esgotado, cinco tarefas vivas em `em_conformidade` deixavam de ter ator, e
a recusa na SELECAO nao era contada — entao o muro nunca disparava e elas sumiam da fila.

Suite: 128/128, com tres testes novos para `OP-220`/`OP-406` e dois para `OP-410`.

Esta OP ficou `aberta` seis dias depois de consertada, e so foi fechada quando a medicao de
`OP-412` a mostrou entre as dez piores — 30 mudancas na propria evidencia desde 2026-08-19.
E o mesmo envelhecimento, visto de dentro.
