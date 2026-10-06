---
id: OP-734
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-077, evento research/tarefas/T-077/eventos/000060-tarefa-transicao.md (resultado_entregue, 9a passagem, ator agente-2, 2026-09-11T22:39:50.308Z)
papel_alvo: revisor-integrador
criado_em: 2026-09-15
atualizado_em: 2026-10-06
---

# OP-734 — T-077 evento 000060 declara sha256 790c23db para outbox/resultado.md apos a 9a passagem e o arquivo commitado tem sha256 4616be6a, divergencia que nenhuma ferramenta nem parecer confere

## Oportunidade

O `motivo` do evento `research/tarefas/T-077/eventos/000060-tarefa-transicao.md` (transição
`executando -> resultado_entregue`, ator `agente-2`, `ocorrido_em` `2026-09-11T22:39:50.308Z`)
declara: *"MUDARAM nesta passagem: resultado.md, de `6b3117f5756db3ef29513f3970be25631b0aa5c046d495bba52f2d601180ceba`
para `790c23dbaa93b57b0d40851d5201cec4821499063b3c28e268980e3270acff8d` (LF, zero CR, 1466 linhas)"*.
O `sha256` real do `outbox/resultado.md` entregue nessa mesma passagem — tanto no commit git
`6c6e575e` (que contém exatamente os três eventos 000058-000060 e as mudanças de `resultado.md`
e `propostas.md` dessa passagem) quanto no arquivo em disco hoje, idênticos — é
`4616be6acd1795e0429b07824110fc3e7b529997ace709b70baa20274e2d31ae`. O `sha256` "antes" (`6b3117f5…`)
confere exatamente contra o commit anterior (`9c8c86e6`); só o "depois" diverge. O evento é
`estado_documental: final` (imutável) e vive fora de `outbox/`, então a divergência não pode ser
consertada por uma reentrega do executor.

## Por que vale

Quem julga rito (`revisor-integrador`) confere proveniência e hashes como item 1, antes de
qualquer outro, da ordem de verificação do papel — e um evento que afirma um digest que o
arquivo entregue não tem é exatamente o que esse item existe para pegar. Nenhuma das nove
passagens, nove pareceres (`RC-T-077` a `RC-T-077-r9`) ou sete devoluções formais de `T-077`
nomeou esta divergência: `RC-T-077-r9`, que reproduziu a medição inteira do zero após esta
passagem, não cita o `sha256` de `resultado.md` em lugar nenhum. O mecanismo é geral — nenhuma
ferramenta do fluxo confere o digest de arquivo declarado em `motivo` contra o `sha256` real do
arquivo no momento da transição — então qualquer ator pode publicar um digest incorreto (por erro
de cálculo, cópia ou por editar o arquivo depois de calcular o hash) sem que nada acuse. Não achei
evidência de que o conteúdo de `resultado.md` esteja errado — o commit é atômico e único, e
`RC-T-077-r9` já reverificou o conteúdo linha a linha depois desta passagem sem achar
inconsistência — mas a afirmação de digest no ledger está factualmente errada, e isso não se
resolve por si.

## Custo estimado

Baixo para o caso: já está medido acima, e um `revisor-critico` ou `revisor-integrador` só
precisa decidir se recomputa o hash publicamente e registra a correção como conhecida (o evento
não pode ser reescrito, mas uma nota datada em local vivo pode apontar para este achado). Para o
mecanismo, uma conferência automática — recomputar o `sha256` do artefato citado contra o valor
declarado em `motivo` sempre que a transição contiver um digest de arquivo com esse padrão — é da
ordem de dezenas de linhas em `tarefas.js` ou num validador de preflight.

## Critério de morte

Morre se alguém mostrar que `4616be6acd1795e0429b07824110fc3e7b529997ace709b70baa20274e2d31ae`
NÃO é o `sha256` de `research/tarefas/T-077/outbox/resultado.md` no commit `6c6e575e` ou no disco
atual (refazendo `sha256sum` ou `certutil -hashfile ... SHA256` sobre o arquivo, e
`git show 6c6e575e:research/tarefas/T-077/outbox/resultado.md | sha256sum`), ou se alguém mostrar
que `790c23dbaa93b57b0d40851d5201cec4821499063b3c28e268980e3270acff8d` É o `sha256` de alguma
variante legítima e declarada do mesmo conteúdo (testei bytes crus, LF+`\n` final a mais e a
menos, BOM UTF-8 e conversão para CRLF — nenhuma bateu).

## Busca de duplicata

`grep -rln "790c23db" research/` (fora de `.git/`) devolve só o próprio evento `000060`.
`grep -n "790c23db\|4616be6a\|resultado.md@" research/revisoes/RC-T-077-r9*.md` não acha nada —
`RC-T-077-r9` não cita o hash de `resultado.md`. `grep -l` sobre `research/oportunidades/*.md`
pelos dois hashes não acha nenhuma oportunidade existente. `OP-727` (o vizinho mais próximo, sobre
`RC-T-077-r8` narrar um `resolver` que não aconteceu no disco) mede divergência entre narrativa e
estado gravado, mas no parecer, não no evento de transição, e sobre outro par de arquivos.
`OP-640` é vizinha de família (divergência de digest de artefato de `outbox/` numa entrega) mas
**não** é duplicata: ela mede `outbox/propostas.md` sendo reescrito *depois* da entrega por
`propor.js confirmar` — mecanismo legítimo e já explicado, e a própria T-077 tem uma instância
dessa família (o `propostas.md` desta passagem também diverge do publicado em `000060`, de
`e71765e6…`/`d22f80c0…` para `62b32da5…`, pela decisão `encaminhada` da proposta 8 registrada
depois). O que esta oportunidade mede é diferente: `outbox/resultado.md` não tem processo
posterior conhecido que o reescreva, e o digest já nasceu errado na própria declaração do evento
— não há reescrita legítima do fluxo que explique a diferença aqui.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: `T-077` está `bloqueada` por esta OP (último evento de bloqueio, campo `oportunidade`), e o conserto é a reentrega de `T-077` depois do reescopo pelo `diretor` (`FLUXO.md` §3-ter), ou a decisão dele de cancelar ou decompor. Uma tarefa separada duplicaria `T-077`. `aceita` não trava o portão `BLOQUEIO_AINDA_ABERTO`, que só barra `aberta` (comentário de `despertar.js` perto da linha 658). **Não criar tarefa derivada enquanto `T-077` estiver viva.** Quem concluir a reentrega encerra esta OP.

Seis perguntas: (1) vivo pela leitura da OP, cujo autor refez `sha256sum` sobre o disco e sobre `git show 6c6e575e:...`; não reexecutei; (2) morte observável; (3) artefato existe; (4) sem duplicata: outras OPs sobre `T-077` (`OP-653`, `OP-662`, `OP-686`, `OP-708`, `OP-727`) tratam de outros achados; (5) conserto nomeado: nota datada com o hash real, porque o evento não se reescreve; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
