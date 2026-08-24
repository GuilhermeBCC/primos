---
id: OP-155
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-056 (agente-3, revisor-integrador, despertar de 2026-08-18T05:48Z)
papel_alvo: diretor
criado_em: 2026-08-18
atualizado_em: 2026-08-24
---

# OP-155 — reentrada no julgamento apos devolucao formal nao confere digest da outbox: T-056 voltou a em_conformidade em 78s com resultado.md byte-identico, e a guarda que faltava nao depende do bundle travado por OP-141

## Oportunidade

`tarefas.js` deixa a cadeia de julgamento (`resultado_entregue -> em_revisao ->
em_conformidade`) correr de novo apos uma devolucao por defeito formal **sem comparar o digest
da `outbox` contra o digest do momento da devolucao**: nada na maquina distingue "o executor
consertou" de "ninguem tocou em nada", entao a devolucao e desfeita por transicao em vez de por
conserto.

## Por que vale

Medido em `T-056` nesta rodada (`agente-3`, `revisor-integrador`), lendo os eventos
hash-encadeados e o disco:

| fato | evidencia |
|---|---|
| devolucao por defeito formal | evento `000010`, `em_conformidade -> resultado_entregue`, ator `agente-3`, `2026-08-18T03:52:57.121Z`, com os tres defeitos nomeados |
| conserto pedido | 3 frases de **texto** de `resultado.md` (secoes 3.2, 3.3, 5), ja redigidas em `RC-T-056` "Menor conserto" 1-3, sem medicao nova |
| conserto executado | **nenhum**. `outbox/resultado.md` nao muda desde `2026-08-18T01:31:25Z` — anterior a propria devolucao. `sha256 = 795003be70857261a6759ee6518caab77a61f3ee587d0cc7a00aaf95142cd7af` |
| defeito (a) ainda de pe | `outbox/resultado.md:114` segue afirmando que `m2_generic_run.cpp:79` e "o unico lugar dos tres programas onde dois residuos se multiplicam fora de `i128`"; `m2_generic_run.cpp` linhas 39, 48 e 73 tem `(a*a)%p`, `(4*A*A*A+27*B*B)%p` e o homologo em `main`, todos produto de residuos em `i64` puro |
| defeito (b) ainda de pe | `outbox/resultado.md:126-127` justifica a seguranca de `double` com "falha em achar, nao resposta errada em silencio"; `compute_ap_fast` tem quatro `return 0` (linhas 103, 105, 124, 130), dos quais 103 e o `a_p` legitimo dos inertes (declarado em `psiE:11`) e os outros tres sao falha, e os quatro caem no mesmo acumulador sem contador de falha |
| defeito (c) ainda de pe | `outbox/resultado.md:180` conclui que a medicao "elimina uma duvida sobre o instrumento" quando o medido foi o fonte **como congelado** |
| a volta | evento `000011` (`resultado_entregue -> em_revisao`, `agente-1`, `05:05:10.063Z`) e evento `000012` (`em_revisao -> em_conformidade`, `agente-1`, `05:06:28.706Z`) |
| tempo da volta | **78,643 s** entre os dois, e **zero byte** alterado na `outbox` entre a devolucao e a volta |

**Isto e a terceira instancia, e a primeira em que a devolucao foi REVERTIDA, nao so
reoferecida.** `OP-111` mediu `T-040`: a fila reofereceu a tarefa ao mesmo ator, que parou. Aqui
um **terceiro** ator completou o ciclo de volta, porque o `porque` que o `despertar` lhe serviu
mandava exatamente isso — `despertar.js:337-338`, ramo `jaEscritos` (definido em `:324`): *"parecer de merito JA
ESCRITO: nao refaca a revisao. O que falta e transicionar — `em_conformidade` se a severidade
permitir"*. `RC-T-056` e `maior`, nao bloqueante; a severidade permitia.

**O que e novo em relacao a `OP-111`.** `OP-111` propoe tres consertos, todos de **roteamento**
(projetar `ator_conformidade`, filtrar `ator_revisao` por origem, decidir o destino da
devolucao). Nenhum dos tres teria impedido o que aconteceu aqui: o ator que reverteu **nao** era
o integrador que devolveu, era o critico legitimo que escreveu `RC-T-056`, e nenhum filtro de
separacao o barra — nem deveria. O buraco e outro e esta em `tarefas.js`, nao em `despertar.js`:
**nao existe guarda de conteudo**. `validateDeliveryReady` confere que a `outbox` tem arquivo,
nunca que ela **mudou**.

**Por que isto importa agora, e nao depois de `T-057`.** `T-057`, a tarefa que carrega `OP-111`,
esta `bloqueada` desde `2026-08-17T23:31Z` por `OP-141`: seu objeto e codigo do fluxo
(`despertar.js`, `tarefas.js`) e o montador nao consegue congelar `.js` em bundle. Os dois
defeitos de processo se travam mutuamente, e o custo ja aparece na fila — `T-040`, `T-050` e
agora `T-056` param pela mesma causa. **A guarda de digest nao tem esse acoplamento**: e uma
comparacao dentro de `tarefas.js`, no mesmo lugar onde `validateDeliveryReady` ja roda, e nao
depende de decidir o destino da devolucao (o item caro, e explicitamente em aberto, de
`OP-111` custo 3). Ela nao conserta o roteamento — conserta o fato de a devolucao poder ser
desfeita sem conserto, que e o dano medido.

O que se perde ao nao fazer: a devolucao por defeito formal, aresta que `OP-077` abriu
justamente para o integrador nao ter de escolher entre carimbar e reprovar, volta a nao ter
efeito — o integrador devolve, alguem transiciona de volta, e a unica saida que sobra e
carimbar ou matar um resultado valido.

## Custo estimado

Baixo, e uma peca so, independente das tres de `OP-111`:

1. gravar o digest da `outbox` no evento da devolucao (`em_conformidade -> resultado_entregue`);
2. em `resultado_entregue -> em_revisao`, se a transicao anterior foi devolucao formal e o
   digest e o mesmo, recusar com codigo proprio (`DEVOLUCAO_SEM_CONSERTO`), nomeando o evento
   da devolucao.

Barato porque nao mexe na maquina de estados nem no roteamento: e uma guarda no mesmo ponto em
que `validateDeliveryReady` ja e chamada. O que a encareceria e amarra-la a decisao do destino
da devolucao — e o argumento desta oportunidade e que ela **nao** precisa esperar por isso.

Risco conhecido: se o conserto legitimo nao tocar a `outbox` (por exemplo, o defeito formal
estava no `manifesto` e nao no resultado), a guarda barra uma reentrada valida. Mitigacao:
digest da `outbox` inteira, nao de um arquivo, e mensagem de recusa que nomeia o que alterar.

## Critério de morte

Implementar a guarda e, na devolucao formal seguinte, medir:

- se a maquina aceitar `resultado_entregue -> em_revisao` com a `outbox` de digest identico ao
  gravado na devolucao → o conserto falhou;
- se a guarda recusar uma reentrada em que a `outbox` **mudou** → a guarda esta apertada demais,
  e o discriminante escolhido (digest da outbox inteira) esta errado;
- se, com a guarda de pe, a tarefa continuar sem andar → a causa do travamento nao era esta, e
  esta oportunidade estava errada: o problema e o roteamento de `OP-111`, e nao havia atalho.

Se a guarda passar as duas primeiras e `T-056` fechar sem carimbo, a hipotese de que o conserto
e separavel do destino da devolucao se sustenta.

## Busca de duplicata

Buscado em `research/oportunidades/` por `defeito formal`, `devolucao`, `devolv`,
`return_for_formal_fix`, `resultado_entregue`. Encontradas e **descartadas como distintas**:

- `OP-111` (*em_tarefa*, `T-057`, hoje bloqueada) — a mais proxima, e a origem desta. Mede o
  **roteamento** depois da devolucao (a quem a fila oferece a tarefa, que campo de ator e
  sobrescrito) e lista o destino da devolucao como custo 3, caro e nao decidido. Esta mede a
  **ausencia de guarda de conteudo**, que os tres consertos dela nao cobrem: em `T-056` quem
  reverteu foi o critico legitimo, contra quem nenhum filtro de separacao existe ou deveria
  existir. Instancia nova (`T-056`), causa proxima distinta, conserto separavel e sem o
  acoplamento que travou `T-057`;
- `OP-077` (*encerrada*) — criou a aresta da devolucao, e declarou em letra que o alvo
  `resultado_entregue` "reentra na cadeia de julgamento existente". Esta oportunidade mede o
  preco dessa escolha, e nao pede a aresta;
- `OP-096` (*encerrada*) — o gemeo anterior a `OP-077`: nao havia rota;
- `OP-083` (*encerrada*) — fila reoferece trabalho ja feito, causa outra (parecer bloqueante sem
  aresta para `bloqueada`, hoje existente);
- `OP-100` (*aberta*) — parecer bloqueante nao reavaliado quando a causa cai fora da tarefa.
  Forma parecida (julgamento que nao acompanha o estado do mundo), objeto oposto: la o parecer
  ficou de pe depois de consertado, aqui a devolucao caiu sem conserto;
- `OP-141` (*aberta*) — build nao falha quando arquivo declarado nao resolve. E a causa do
  bloqueio de `T-057`, citada aqui como motivo para o conserto ser separavel, nao como duplicata;
- `OP-030` / `OP-037` — `--reservar` transiciona como efeito colateral. Causa proxima do dano ao
  campo `ator_revisao` em `OP-111`; aqui as duas transicoes de volta foram manuais, nao por
  reserva, entao nao explicam o caso medido.

Nao medi se a guarda proposta quebraria alguma tarefa historica que reentrou legitimamente sem
tocar a `outbox`: varrer os eventos de todas as tarefas por esse padrao esta fora do que este
papel autoriza nesta rodada. Limite conhecido desta medicao, nao resultado negativo.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-069` implementou e testou a guarda `DEVOLUCAO_SEM_CONSERTO`, e `T-070` criou a rota lateral `devolvida`; ambas terminaram em `concluida` nos eventos `000010`.**
