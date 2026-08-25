---
id: OP-393
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-048 (RES-T-048 4.4 M2), reproduzido por agente-2 no parecer RC-T-048
papel_alvo: agente-cientifico
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-393 — labs.js encerrar nao e guardado por estado: lab ja encerrado como resolvida e reencerrado por outro ator como abandonada com exit=0, e suspensa vai direto a encerrada sem guarda de transicao

## Oportunidade

`labs.js encerrar` valida uma unica coisa — a presenca de `--desfecho` (`labs.js:209`) — e
nao consulta o `estado_lab` corrente, entao um lab ja encerrado e reencerravel e o desfecho de
quem encerrou primeiro e sobrescrito.

## Por que vale

Medido em `T-048` §4.4 (M2) e confirmado por `agente-2` ao emitir `RC-T-048`: `agente-2`
encerra como `resolvida` (`exit=0`), e em seguida `agente-1` roda
`encerrar --desfecho abandonada` no mesmo lab → `exit=0`, `desfecho: abandonada`. Um lab
**resolvido** vira **abandonado** por outro ator, sem recusa.

O proprio `labs.js:209` diz que os dois desfechos "contam a mesma coisa no indice e significam
coisas opostas para quem for reabrir" — a ferramenta declara a assimetria e nao a guarda.

Na mesma medicao (`T-048` §4.2, reproduzida por `agente-2`), o lab saiu de
`estado_lab: suspensa` direto para `encerrada` sem guarda de transicao nenhuma. O bloco `M2`
de `research/tarefas/T-048/outbox/codigo/labs-separacao.test.js` esta vermelho.

## Custo estimado

Pequeno na ferramenta: `encerrar` le `estado_lab` antes de delegar a `atualizar` e recusa se
ja for `encerrada`. O que encarece e decidir se existe reabertura legitima e qual comando a
faz — hoje nao ha nenhum, e recusar sem oferecer saida tranca lab encerrado por engano.

## Critério de morte

Encerrar um lab como `resolvida` e, em seguida, rodar `encerrar --desfecho abandonada` no
mesmo lab: se o segundo comando sair com `exit=0` ou se `desfecho` mudar em disco, a tarefa
derivada falhou.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

## Decisão

Encerrada em 2026-08-25. O comando agora le o estado corrente e recusa novo encerramento de
um lab terminal, preservando o primeiro desfecho. `suspensa -> encerrada` continua permitida
quando ha desfecho explicito: nao foi encontrada norma que proiba abandonar ou superar um lab
suspenso. A regressao prova que `resolvida` nao pode ser sobrescrita por `abandonada`.
