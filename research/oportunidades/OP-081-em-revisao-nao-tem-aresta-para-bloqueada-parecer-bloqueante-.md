---
id: OP-081
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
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

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
