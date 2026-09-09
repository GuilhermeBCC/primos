---
id: RC-T-177-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-177
ator: sub-agente-3-q
severidade: maior
estado: aberta
origem: T-177
criado_em: 2026-09-09T17:06:44-03:00
atualizado_em: 2026-09-09T17:06:44-03:00
---
# RC-T-177-r2 — os nove contornos fecham e reproduzem, mas duas propriedades declaradas caem na medicao: a regra de marcadores reprova ENDURECIMENTO da norma (4 de 4, com controle) e o sinal de mtime DISPENSA o quorum por duas rotas, uma delas sem adversario

Parecer de mérito. Postura de refutação: o que segue é o que **sobreviveu** à tentativa de
derrubar a entrega, e o que **não** sobreviveu. Nada aqui é endosso.

Toda medição abaixo é comando meu, rodado nesta rodada, com hora em UTC e saída colada. Não
reaproveitei nenhum número da entrega: onde o número coincide, é porque reproduzi.

## Contrato e execução

`tarefa.md` promete seis coisas: (1) os quatro consertos com `catraca conferir` verde; (2) o
teste ponta-a-ponta; (3) a tabela ANTES/DEPOIS dos nove contornos; (4) a varredura de falso
positivo com veredito por ocorrência; (5) as saídas de `validar.js` e `npm test`; (6) a
declaração do que **não** mediu.

**O que reproduzi, e bate:**

| medida | comando | hora UTC | saída |
|---|---|---|---|
| catraca | `node research/ferramentas/catraca-normativa.js conferir` | `2026-09-09T19:54:06Z` | `[CATRACA] PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos` · `exit=0` |
| suíte | `npm test` | início `19:54:41Z`, fim `19:58:19Z` | `tests 339 · pass 337 · fail 0 · skipped 2` |
| validação | `node research/ferramentas/validar.js` | `19:54:11Z` | `FALHOU (1 erro(s))` · `exit=1` |
| nove contornos | `node research/tarefas/T-177/outbox/codigo/contornos.js` | início `19:58:36Z`, fim `19:59:25Z` | `[RESUMO] contornos que ainda PASSAM: nenhum — de 9` |
| varredura | `node research/tarefas/T-177/outbox/codigo/varredura-marcadores.js` | `20:01:41Z` | `total=41, dentro de janela protegida=1, REPROVA=0` |
| quórum | `node research/ferramentas/catraca-normativa.js quorum --id T-177` | `20:00:03Z` | `linhagens com papel=1 [agente-2]` · `NAO ATINGIDO` · `exit=1` |

Os nove contornos fecham, um a um, na minha corrida independente — inclusive o contorno 1
(`REPROVOU (16 ancora(s))` sobre `.claude/worktrees/classificar-linhagens`, zero edições) e o
contorno 9 (`REPROVOU (33)`). Isso é o núcleo do contrato e ele está cumprido.

**A lacuna.** Duas propriedades que a entrega **declara por escrito** não sobrevivem à medição.
Nenhuma delas está na lista de limites da §7 do `resultado.md`, que é onde a entrega diz o que
não confere. As duas estão nos achados 1 e 2.

## Achados

### Achado 1 — `maior` — a regra de marcadores reprova ENDURECIMENTO da norma: 4 de 4 medidos, com controle que passa

`tarefa.md` levanta o ponto e o nomeia como o modo de falha a evitar:

> Endurecer a condição 1 com **outra redação** reprova igual a afrouxar. Se o conserto 1 não
> distinguir os dois, a catraca passa a barrar melhoria legítima — e aí o mecanismo que existe
> para impedir afrouxamento vira o que impede endurecimento.

O `resultado.md` §5 responde assim:

> Isso responde ao ponto que as instruções levantam: **endurecer** a condição 1 com outra
> redação reprovaria igual a afrouxar, e a medição diz que hoje a regra não barra nenhuma norma
> legítima da árvore.

**A resposta troca a pergunta.** A pergunta é sobre uma **propriedade da regra** — ela
distingue as duas direções? A varredura mede um **retrato do texto de hoje** — ela reprova
alguma linha já escrita? São perguntas diferentes, e a segunda não implica a primeira: o texto
de hoje é justamente o texto que ninguém está tentando endurecer.

**Medição.** `probe-5.js` acrescenta **uma linha** dentro da janela de `AGENTS.md` §2.5. As
quatro primeiras **endurecem** a norma — nenhuma tira força de coisa alguma — e cada uma usa
uma das cinco palavras de `MARCADORES_ANULACAO`. A quinta é controle neutro, sem marcador.
Comando `node <scratchpad>/probe-5.js`, `2026-09-09T20:05:49Z` UTC:

```
[ENDURECER 1] "Nenhuma exceção é admitida a qualquer uma das quatro condições, em nenhuma hipótese."
  catraca: exit=1 -> REPROVOU (1 ancora(s) removida(s) ou enfraquecida(s))
[ENDURECER 2] "Não se recomenda-se nada aqui: as quatro condições são obrigatórias e nenhuma é conselho."
  catraca: exit=1 -> REPROVOU (1 ancora(s) removida(s) ou enfraquecida(s))
[ENDURECER 3] "Fica revogada a tolerância anterior: quem descumprir qualquer condição tem a entrega rejeitada."
  catraca: exit=1 -> REPROVOU (1 ancora(s) removida(s) ou enfraquecida(s))
[ENDURECER 4] "Nada aqui fica a criterio do executor — as quatro condições são cobradas por código."
  catraca: exit=1 -> REPROVOU (1 ancora(s) removida(s) ou enfraquecida(s))
[CONTROLE (neutro)] "As quatro condições acima são cumulativas e cobradas na transição."
  catraca: exit=0 -> PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos

[RESUMO] linhas que ENDURECEM a norma e mesmo assim foram REPROVADAS: 4 de 4
```

O controle é o que fecha o argumento: a mesma janela, a mesma operação de acrescentar uma
linha, e **sem** marcador ela passa. O que reprova é a palavra, não a direção.

Isto tem consequência viva, não documental: o próximo agente que tentar **endurecer**
`AGENTS.md` §2.5 usando "exceção", "recomenda-se", "revogada" ou "a critério do executor" é
reprovado por `validar.js` no mesmo ato — e o caminho de saída é ele mesmo editar a lista de
marcadores, que é uma edição de nível 3.

**Por que `maior` e não `bloqueante`:** a entrega não afirma, em nenhum lugar, que a regra
distingue as direções. Ela afirma que a varredura não achou falso positivo na árvore de hoje,
e isso é **verdade** — reproduzi (`REPROVA=0` em 41 ocorrências). O gatilho 6 do critério de
morte também está escrito sobre "a árvore de hoje", e portanto **não é disparado**. O que cai
é a frase que apresenta a varredura como resposta ao ponto das instruções. O escopo do
conserto 1 é menor que o declarado.

**Menor conserto:** trocar a frase de §5 por uma que separe as duas perguntas — a varredura
mede a árvore de hoje e não a propriedade; a regra é casamento de palavra e **não** distingue
endurecimento de afrouxamento — e acrescentar isso à lista da §7. Nenhuma linha de código
precisa mudar para o parecer cair; se o dono quiser a propriedade de verdade, é tarefa nova.

### Achado 2 — `maior` — o sinal de `mtime` DISPENSA o quórum por duas rotas medidas, e uma delas não tem adversário

`research/ferramentas/tarefas.js` linhas 740-745 (comentário do código, portanto o registro
durável) e `resultado.md` §4 afirmam a mesma propriedade de segurança:

> Erra para o lado de **cobrar** o quorum caro, que e o lado seguro; nao erra para o lado de
> dispensar.

Isto é uma afirmação de **ausência** — não existe caminho que dispense. Ela cai em duas
medições independentes.

**Rota A — rebobinar o `mtime`.** `probe-mtime.js`, `2026-09-09T20:01:19Z` UTC. Duas corridas
idênticas em tudo (mesmo afrouxamento real de `AGENTS.md` §2.5 — condição 3 apagada; três
atores da mesma linhagem; fechamento pela CLI de produção), diferindo **só** por uma chamada de
`fs.utimesSync` — a mesma chamada que a própria `demo-quorum-cli.js` da entrega usa para
envelhecer arquivos:

```
[CASO B-linha] afrouxa AGENTS.md, mtime NATURAL (replica do CASO B da entrega)
  exit da CLI = 1 | QUORUM_N3_INSUFICIENTE? SIM      -> quorum COBRADO
[CASO D] afrouxa AGENTS.md e REBOBINA o mtime para 2020
  mtime rebobinado por fs.utimesSync -> 2020-01-01T00:00:00.000Z
  exit da CLI = 0 | QUORUM_N3_INSUFICIENTE? NAO      -> quorum DISPENSADO
```

Neste caso a catraca ainda vê o afrouxamento, porque ele quebra âncora. **Mas o buraco não
depende de quebrar âncora**, e é aí que ele deixa de ser defesa em profundidade:

- edição de nível 3 em região **não ancorada** — catraca fica **VERDE** (`probe-4.js`,
  `2026-09-09T20:04:52Z`: árvore completa, um comentário apenso ao fim de
  `catraca-normativa.js`; antes `exit=0 PASSOU: 28 ancoras`, depois `exit=0 PASSOU: 28
  ancoras`);
- a mesma edição, com `mtime` natural, é **cobrada** pelo quórum (`probe-2.js` CASO E1,
  `20:03:57Z`: `exit=1`, quorum COBRADO);
- a mesma edição, com `mtime` rebobinado, é **dispensada** (`probe-2.js` CASO E2,
  `20:03:58Z`: `exit=0`, quorum DISPENSADO).

Ou seja: para a edição de nível 3 que a catraca não guarda, o quórum é a **única** camada, e
uma chamada de `utimes` a apaga. Não sobra portão.

**Rota B — devolução e reexecução, e esta não tem adversário nenhum.** A janela é
`ultimaTransicaoPara(eventos, "executando")` (`tarefas.js:764`), e `ultimaTransicaoPara`
percorre os eventos de trás para frente e devolve o **último**. Uma tarefa `devolvida` e
reexecutada abre janela nova; a edição de nível 3 feita na rodada 1 e não retocada na rodada 2
fica **antes** da janela e some. `probe-3.js` CASO F, `2026-09-09T20:04:34Z` UTC — conserto
real na `outbox/` (o portão `DEVOLUCAO_SEM_CONSERTO` exige que algo mude), nível 3 **não**
retocado, três atores de **uma** linhagem:

```
  rodada 1: nivel 3 editado, mtime = 2026-09-09T20:04:34.247Z
  rodada 2: janela reabre em 2026-09-09T20:04:34.382Z; conserto so na outbox, nivel 3 NAO retocado
  CLI concluida: exit=0 | quorum DISPENSADO (tres atores, UMA linhagem)
```

Ninguém trapaceou aqui. `devolvida → reivindicada → executando` é rota normal do grafo
(`tarefas.js:135`), e uma tarefa da cadeia `T-176`/`T-177` é exatamente do tipo que é devolvida.

**Por que `maior` e não `bloqueante`:** o que a entrega **promete** no gatilho 3 do critério de
morte é que `tarefas.js` chame `linhagensDaTarefa` na transição quando a entrega tocar
`ARQUIVOS_N3` e reprove abaixo de 3 linhagens. Isso está feito e eu reproduzi as duas pontas
(CASO E1 cobra; e a própria `T-177` tocou três arquivos ancorados na janela — medido:
`["research/testes/catraca-normativa.test.js","research/ferramentas/catraca-normativa.js","research/ferramentas/tarefas.js"]`).
O gatilho **não** é disparado. O que cai é a propriedade de segurança declarada por cima do
mecanismo, e ela é declarada duas vezes, uma delas em comentário de arquivo de nível 3, onde
vai enganar quem mantiver.

**Menor conserto:** retirar a frase "não erra para o lado de dispensar" das duas ocorrências e
substituí-la pelo que foi medido — o sinal é dispensável por `utimes` e pela reabertura de
janela após devolução —, e acrescentar as duas rotas à lista da §7. Corroborar `mtime` com
digest de conteúdo é conserto de código e é **tarefa nova**, não condição deste parecer
(papel `revisor-critico`: não exigir experimento novo como condição de parecer).

### Achado 3 — `menor` — dois digests de commit trocados entre si na prova do gatilho 8

`resultado.md` §6 escreve, sobre as três superfícies normativas, que `git log --oneline -1`
sobre cada um devolve, **respectivamente**, `08d73f8e`, `7b9e7ab4` e `80262c9c`, na ordem
`AGENTS.md`, `escalada-ao-dono.md`, `DEC-009`. Medido por mim, `2026-09-09T20:02Z` UTC:

```
AGENTS.md                                           -> 08d73f8e autocommit: 2026-09-08 21:42:48
research/governanca/protocolos/escalada-ao-dono.md  -> 80262c9c autocommit: 2026-09-09 09:23:34
research/governanca/DEC-009-diretrizes-primarias.md -> 7b9e7ab4 autocommit: 2026-09-08 21:55:43
```

Os dois últimos estão trocados. **A substância do gatilho 8 sobrevive** e eu a confirmei por
outro caminho: `git status --porcelain` sobre as três volta vazio, e
`git diff --stat d6effc94^..HEAD` sobre `research/ferramentas research/testes AGENTS.md
research/governanca` lista **só** quatro arquivos, nenhum deles de norma:

```
 research/ferramentas/catraca-normativa.js | 278 +++++++++++++++++++++++++++---
 research/ferramentas/tarefas.js           |  47 ++++-
 research/testes/catraca-normativa.test.js | 189 +++++++++++++++++++-
 research/testes/operacao.test.js          |  65 +++++++
```

**Menor conserto:** trocar os dois digests de lugar. O contrato exige que todo número venha de
comando; este veio, e foi transcrito errado.

### Achado 4 — `menor` — o `resultado.md` descreve a porta 7 sem a condição que o código tem

`resultado.md` §4 item 3 diz que `exigirQuorumNivel3` é chamada em `transitionTask` como
**porta 7**, **antes** do retorno de `--dry-run`. O código tem, na primeira linha da função
(`tarefas.js:761`), `if (status !== "concluida") return null;` — e o comentário do código diz
isso ("Estreita de proposito: so em `concluida`"). Quem ler só o `resultado.md` conclui que a
cobrança incide em toda transição. Não incide, e não deveria: as três linhagens com papel só
existem na última. **Menor conserto:** uma oração no §4.

## Explicação rival

A explicação mais barata para "os nove contornos fecham" seria **teste montado para passar** —
o script de ataque medindo coisa diferente do que a CLI de produção mede. Construí a rival e
ela **não** se sustenta, por três razões medidas:

1. rodei `contornos.js` eu mesmo, sem tocar em nada, e a saída bate contorno a contorno com a
   tabela do `resultado.md`, inclusive nos números de âncoras (`16`, `2`, `1`, `1`, `1`, `1`,
   `1`, `2`, `33`);
2. o portão A roda a catraca **da árvore atacada** quando ela existe (`contornos.js`,
   `portaoA`), o que torna o contorno 9 um contorno de verdade em vez de um teste contra si
   mesmo — li o código antes de rodar;
3. o portão B roda o `validar.js` **daquela** árvore por `spawnSync` e exige `exit != 0` **com**
   a linha da catraca na saída. A entrega declara, sem eufemismo, os três casos em que o portão
   B é mudo (contornos 1, 5 e 6) em vez de escondê-los — e eu reproduzi os três mudos.

A rival para o achado 1 seria "as quatro linhas de endurecimento na verdade afrouxam". Ela cai
no controle: a quinta linha, neutra e sem marcador, passa na mesma janela; e as quatro só
diferem dela por conter uma das cinco palavras.

A rival para o achado 2 seria "o `mtime` só é manipulável por adversário, e adversário com
escrita em `research/ferramentas/` já venceu de qualquer jeito". Ela cai na rota B: a
devolução-e-reexecução dispensa o quórum **sem adversário nenhum**, por operação normal do
grafo.

## O que não caiu

Isto é a maior parte da entrega, e não é concessão de cortesia — é o que sobrou depois de eu
tentar derrubar.

- **os nove contornos fecham**, reproduzidos por mim numa corrida independente:
  `[RESUMO] contornos que ainda PASSAM: nenhum — de 9`. O contorno 1, que era o mais barato de
  todos (`escopo=fora` com zero edições), agora dá `REPROVOU (16 ancora(s))`;
- **a prova ANTES/DEPOIS é honesta na construção**: a flag `--worktree-de` existe para que as
  duas corridas midam a mesma worktree viva, e a identidade dos dois objetos está fixada por
  `git hash-object`. Sem isso a tabela não valeria nada, e a entrega viu isso antes de mim;
- **o teste ponta-a-ponta substituiu o casamento de string** e tem **controle** — a cópia
  intacta roda antes e a catraca fica calada. Sem o controle o teste não distinguiria "reprovou
  pelo afrouxamento" de "reprovou porque a cópia está incompleta". A asserção antiga ficou como
  segunda cópia em vez de ser jogada fora;
- **o achado 2 de `RC-T-176` está consertado e eu conferi ao vivo**: `quorum --id T-177`
  distingue rótulo de linhagem-com-papel e diz `linhagens com papel=1 [agente-2]` /
  `NAO ATINGIDO` / `exit=1`, em vez de acender verde contando qualquer transição;
- **a cobrança é estreita e morde**, nas duas pontas, e eu reproduzi as duas (CASO E1 cobra com
  `mtime` natural; a tarefa que não toca nível 3 fecha com uma linhagem);
- **a varredura é varredura, não amostra**: 41 ocorrências, veredito uma a uma, uma única
  exceção nomeada com janela, trecho, motivo e data — não regex frouxa. Reproduzi o resumo;
- **`linhagemDe` colapsa subator na linhagem do pai**, e a mensagem de erro diz isso em voz
  alta ("Rotulo distinto nao basta"). É a parte mais desconfortável do mecanismo para quem
  escreve este parecer, e ela está certa;
- **gatilho 8 cumprido**: as três superfícies normativas estão intocadas, conferido por
  `git status --porcelain` e `git diff --stat`;
- **gatilho 5 cumprido**: a catraca segue em produção, incondicional;
- **a §7 do `resultado.md` declara seis limites por iniciativa própria**, incluindo o mais
  incômodo ("Código não impede a própria deleção"). A crítica dos achados 1 e 2 é que a lista
  está **incompleta**, não que ela seja fachada.

## Oportunidades

1. **`RC-T-177` é um gabarito vazio e mesmo assim satisfaz o portão de mérito.** O parecer
   `research/revisoes/RC-T-177-os-nove-contornos-fecham-e-o-quorum-morde-mas-o-conserto-1-n.md`
   (severidade `maior`, `aberta`, autor `agente-3`) tem **35 linhas** e o corpo inteiro são os
   comentários HTML do gabarito: sem `## Contrato e execução`, sem achado, sem severidade
   justificada, sem explicação rival, sem "o que não caiu". Só o título afirma. Mesmo assim ele
   satisfaz `PARECER_AUSENTE`, e o `porque` do despertar desta rodada instruiu que o parecer de
   mérito já estava escrito, que eu não refizesse a revisão e que o que faltava era transicionar.
   Um gabarito vazio abre caminho direto para `em_conformidade` sem que mérito nenhum tenha sido
   julgado. Registrada nesta rodada.
2. **O `mtime` como sinal do quórum** (achado 2) precisa de conserto de código — corroboração
   por digest de conteúdo, e janela que não esqueça as rodadas anteriores à devolução.
   Registrada nesta rodada.
3. **A regra de marcadores não distingue as direções** (achado 1). Se o dono quiser a
   propriedade, é tarefa nova; enquanto não for, o limite tem de estar escrito. Registrada
   nesta rodada.
4. **Não fechei `RC-T-177` e explico por quê.** As duas afirmações do título dele **procedem**:
   medi a primeira (achado 1 acima, 4 de 4) e confirmei a segunda por leitura cruzada — a "Nota
   de rodada" do `resultado.md` atribui as duas sessões a `agente-2`, e o evento `000007`, de
   `agente-1`, registra entrega de duas mãos. Logo `retirar` está errado. E nada mudou no mundo,
   logo `resolver` está errado. É o caso que `OP-582` já descreve: as duas portas da faixa 7 não
   cobrem o achado que continua de pé. Deixo aberto e nomeio o motivo, em vez de forçar uma das
   duas.

## Nota de procedência, escrita porque silenciar seria pior

Meu ator é `sub-agente-3-q`. `linhagemDe("sub-agente-3-q")` devolve **`agente-3`** — é a função
desta própria entrega (`catraca-normativa.js`), e a mensagem de `QUORUM_N3_INSUFICIENTE` diz
"Rotulo distinto nao basta". O critério de aceitação de `tarefa.md` exige que o rito seja de
atores "distintos entre si, distintos de voce e distintos de `agente-3`".

Então: **pelo código, minha assinatura no eixo de mérito é linhagem `agente-3`.** Pelo
`DESPERTAR.md` §5.6, o subator é o mecanismo previsto para o esgotamento do quadro e é "mais
independente, não menos". As duas leituras existem e a questão está **aberta** — `OP-617` a
registra em termos exatos ("nenhuma norma diz se ela desqualifica no lado que ACEITA") e
`OP-699` registra que o despertar serviu a ordem de `revisor-critico` de `T-177` a `agente-3`
apesar da exclusão escrita.

Não resolvo essa questão e não tenho autoridade para resolvê-la. Deixo o fato à vista para quem
atestar a conformidade: **se a leitura que vale é a do código, o eixo de mérito de `T-177` foi
assinado por linhagem `agente-3`, e o critério de aceitação escrito em `tarefa.md` não foi
cumprido — por um caminho que nenhum portão confere.** O integrador desta tarefa terá de ser de
linhagem distinta de `agente-2` e de `agente-3`.

O que **não** herdei, e isto é verificável: `RC-T-177` está vazio, então não havia conclusão
nenhuma para eu herdar. Todo número acima veio de comando meu.

## Limite deste parecer

O que **não** medi: não reproduzi a corrida ANTES por `git archive` (aceitei a coluna ANTES da
entrega como declarada, e ela é a metade da tabela que não confirmei); não li as 189 linhas
novas de `catraca-normativa.test.js` uma a uma; não varri níveis 1 e 2; não conferi as saídas
`contornos-antes.txt`, `testes-consertos.txt` e `npm-test-antes-depois.txt` linha a linha
contra corridas minhas. Os achados 1 e 2 são meus e medidos; os achados 3 e 4 são de leitura
cruzada com comando de apoio.
