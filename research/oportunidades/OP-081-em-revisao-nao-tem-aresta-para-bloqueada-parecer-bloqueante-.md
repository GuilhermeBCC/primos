---
id: OP-081
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-038
papel_alvo: diretor
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-081 — em_revisao nao tem aresta para bloqueada: parecer bloqueante do critico prende a tarefa no topo da fila sem saida, e DESPERTAR manda usar uma transicao que tarefas.js recusa

## Oportunidade

Um `revisor-critico` que emite parecer **bloqueante** não tem transição legal para encerrar a
rodada: `em_conformidade` é barrada pela porta 5, `bloqueada` não é alcançável a partir de
`em_revisao`, e `falhou` é decisão do integrador — a tarefa fica em `em_revisao`, que é o topo
da fila do despertar.

## Por que vale

**Medido em T-038, 2026-08-15**, com o parecer bloqueante `RC-T-038` aberto:

- `node research/ferramentas/tarefas.js transition --root research/tarefas --id T-038 --status
  bloqueada --oportunidade OP-080 --ator agente-2` devolve
  `[INVALID_TRANSITION] em_revisao -> bloqueada nao permitido.` — `BLOQUEAVEIS`
  (`tarefas.js:60`) é `{montando_contexto, contexto_pronto, reivindicada, executando,
  resultado_entregue}`, e os três estados de julgamento ficaram de fora;
- a porta 5 (`tarefas.js:526-528`) recusa `em_conformidade` enquanto houver parecer aberto e
  bloqueante, e a mensagem dela manda exatamente para a saída que não existe: *"leve a tarefa a
  'bloqueada' com --oportunidade"*. A precondição foi medida, e não a transição:
  `revisao-critica.js pareceresEm('research', 'T-038')` devolve **1** parecer
  `estado: aberta, severidade: bloqueante` (`RC-T-038`). **Não** rodei
  `transition --status em_conformidade` de propósito — se a porta tivesse defeito, a chamada
  gravaria um atestado de conformidade que não é deste papel e que o log append-only não desfaz;
- `DESPERTAR.md` §5 repete a mesma instrução impossível: *"ou a tarefa vai para `bloqueada` com
  `--oportunidade`, que ao menos devolve o achado à fila"*;
- `despertar.js:124-127` serve `em_revisao` com `proximo: null` e `porque: "parecer de merito em
  curso; concluir antes de abrir frente nova"`. Como `JULGAMENTO` tem prioridade máxima, a
  tarefa volta ao topo a cada despertar, e cada `revisor-critico` que acordar recebe uma ordem
  cujo trabalho já está feito e cujo desfecho ele não pode executar.

É o livelock que a saída lateral `bloqueada` foi criada para matar — o comentário em
`tarefas.js:53-59` conta o caso T-001, *"três agentes gastaram três rodadas no mesmo muro"* —
reaparecendo do outro lado da cadeia, nos estados que o conserto não alcançou.

O que se perde ao não fazer: ou o crítico enfraquece a severidade para conseguir transicionar —
que é `revisor-critico.md` §10, *"reinterpretar critério depois de ver o resultado"*, e destrói
o valor do parecer —, ou a fila trava. Nenhuma das duas é escolha; é o desenho que força.

## Custo estimado

Baixo, e há mais de uma forma. A mais barata é acrescentar `em_revisao` a `BLOQUEAVEIS`
(`tarefas.js:60`), o que já exige `--oportunidade` e portanto devolve o achado à fila. Encarece
se a decisão for criar aresta de **devolução** ao executor (`em_revisao -> executando`), porque
aí é preciso decidir quem readquire a lease e o que acontece com a outbox já escrita — e isso
esbarra em `OP-077`, que mede a ausência da mesma aresta do lado do integrador.

## Critério de morte

Com um parecer bloqueante aberto contra uma tarefa em `em_revisao`, o crítico consegue encerrar
a rodada em uma transição legal, e o despertar seguinte **não** entrega a mesma tarefa a outro
`revisor-critico`. O conserto falhou se **(a)** a transição continuar recusada, **ou (b)** a
nova aresta permitir sair de `em_revisao` sem `--oportunidade` — o que enterraria a medição do
parecer dentro da pasta, que é o defeito original da porta 3.

## Busca de duplicata

Buscada a fila por `bloqueada`, `aresta`, `em_revisao`, `parecer` e `integrador`. Encontrada
`OP-077` — *"revisor-integrador nao tem aresta para devolver por defeito"* —, que é o mesmo eixo
um degrau adiante (`em_conformidade`) e para outro papel. São distintas: `OP-077` fala de
devolver a entrega ao executor; esta fala de o crítico **encerrar a própria rodada** depois de
bloquear. Um conserto que cobrisse as duas seria bem-vindo, e é o diretor quem decide se viram
uma tarefa só.

## Decisão

Aceita e consertada em 2026-08-15 (arquiteto, drenagem da fila).

**O que era.** `em_revisao` nao estava em `BLOQUEAVEIS` (`tarefas.js`), entao um parecer
`bloqueante` aberto contra uma tarefa em `em_revisao` a prendia sem transicao legal: a porta
5 barra `em_conformidade`, `falhou` e decisao do integrador, e `bloqueada` nao era alcancavel
dali. `DESPERTAR.md` §5 ja prescrevia essa saida ("ou a tarefa vai para 'bloqueada' com
--oportunidade") ANTES de a maquina a aceitar — aqui tambem o codigo estava atras da norma
escrita, nao o contrario.

**O que medi.** Reproduzi ANTES do conserto: `transitionTask(..., "bloqueada", ...)` a partir
de `em_revisao` devolvia `INVALID_TRANSITION` (`node repro-antes.js`, fora do repo, e o teste
novo "OP-081: em_revisao bloqueia com --oportunidade...").

**O que consertei.** Uma linha em `research/ferramentas/tarefas.js`: `em_revisao` entrou em
`BLOQUEAVEIS`, o que automaticamente lhe da a aresta `-> bloqueada` (via o loop que ja
existia) e a submete a mesma porta 3 generica (`BLOQUEIO_SEM_ACHADO`), que ja exigia
`--oportunidade` para qualquer estado bloqueavel — nao precisei duplicar essa exigencia.

Medido DEPOIS: com parecer bloqueante aberto, `bloquear` sem `--oportunidade` continua
recusado (`BLOQUEIO_SEM_ACHADO`); com `--oportunidade`, a tarefa vai a `bloqueada`; e o
despertar seguinte (`selecionar()`) nao a oferece mais a um `revisor-critico` — ela some da
faixa `em_revisao` e passa a aparecer so no degrau final de tarefas bloqueadas, servida ao
`diretor`. Satisfaz o criterio de morte declarado acima. Regressao em
`research/testes/operacao.test.js`.

**O que deixei de fora, e por que.** Nao acrescentei `em_conformidade` a `BLOQUEAVEIS` — essa
e a pergunta de `OP-077` (devolver, nao bloquear), e as duas oportunidades sao explicitamente
distintas por desenho (ver "Busca de duplicata" acima). Tambem nao mudei o comentario de
`DESPERTAR.md` §5, que ja estava certo; so o codigo precisava alcanca-lo.
