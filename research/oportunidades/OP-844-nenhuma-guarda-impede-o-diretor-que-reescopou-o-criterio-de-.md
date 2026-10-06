---
id: OP-844
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-157 (reescopo por agente-2, executor original, 2026-10-06; ressalva do proprio agente-2)
papel_alvo: zelador
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-844 — nenhuma guarda impede o diretor que reescopou o criterio de morte de executar a reentrega da mesma tarefa: em T-157 agente-2 executou a entrega original e reescreveu o contrato

## Oportunidade

<!-- uma frase falseável -->

O ator que, como `diretor`, reescopa o critério de morte de uma tarefa (`tarefas.js reescopo`)
pode em seguida receber e executar a reentrega dessa mesma tarefa como `agente-cientifico`,
porque nenhuma guarda de separação lê o autor do reescopo.

## Por que vale

<!-- ganho concreto, e o que se perde ao não fazer -->

Quem escreve o critério de morte e depois executa contra ele escolhe a régua pela qual vai ser
medido — é a mesma razão por que `diretor.md:87` separa quem **cria** a tarefa de quem a executa
("executa a tarefa que criou — o fluxo confere, e são atores distintos"). O reescopo reescreve o
contrato, mas não é "criar", e a leitura abaixo não acha guarda para ele.

Fatos [relato: agente-2, rodada de 2026-10-06]: `agente-2` executou a entrega original de T-157 e,
na mesma noite, como `diretor`, rodou `tarefas.js reescopo --ator agente-2` mudando o critério de
morte (dois itens novos) e transicionou `bloqueada → contexto_pendente`. O `despertar` permitiu
porque só recusa diretor a quem **produziu o bloqueio vigente** (`despertar.js:844`, lido por
`grep -n -i reescop research/ferramentas/despertar.js`).

Leitura, não execução: `grep -n -i -E "reescop.*(execut|separ)|(execut|separ).*reescop"` em
`tarefas.js`, `diretor.md` e `agente-cientifico.md` não devolveu nenhuma linha. Não foi testado se
uma reserva de `agente-2` em T-157 seria de fato aceita — é isso que o critério de morte mede.

Caso vizinho, mesmo eixo: em T-077, `agente-2` executou a 9ª passagem e reabriu a tarefa como
diretor (sem reescopo de critério), também aceito [relato: agente-2].

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

Pequeno no código: acrescentar o autor do evento de reescopo mais recente ao conjunto de atores
excluídos de `reivindicada`/`executando` em `exigirSeparacao` (`tarefas.js`, bloco já reescopado
por OP-387) e um teste. Exige zelador com autorização de escrita. Decidir se reabrir sem reescopo
também conta é juízo de norma (nível 2).

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

Morre se, num caso de teste isolado (tarefa reescopada por ator X via `tarefas.js reescopo` e
transicionada a `contexto_pendente`), a reserva ou a transição `contexto_pronto → reivindicada`
por X como executor **for recusada** pela máquina atual — isto é, se a guarda já existir por
outro caminho que a leitura não achou.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

`grep -l -i reescop research/oportunidades/OP-*.md | xargs grep -l -i execut | xargs grep -l -i -E "mesmo ator|autor do reescopo|quem reescop"`
devolveu OP-125, 169, 185, 221, 323, 387, 390. As próximas são OP-387 (`encerrada`, eixo juiz de
mérito × executor), OP-390 (`encerrada`, crítico do bloqueante × executor) e OP-221/323 (eixo
montador × executor). Nenhuma trata do eixo **autor do reescopo × executor**; esta acrescenta uma
linha à mesma tabela de porta × recusa que OP-323 recomendou.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Evidência nova (2026-10-06, arquiteto)

Mesmo eixo, outro degrau: em T-153, `agente-2` reescopou a tarefa como diretor (evento 000007) e
depois a integrou como `revisor-integrador` (evento 000015, `em_conformidade → concluida`), num
ato que escreveu em `AGENTS.md` (norma de nível 3). Ele declarou o fato no `--reason` e nenhuma
guarda o excluiu [relato: agente-2]. Conferido pelo arquiteto: `catraca-normativa.js quorum --id T-153`
→ ATINGIDO com executor agente-4, crítico agente-3, integrador agente-2; `git diff -- AGENTS.md`
→ 24 inserções, 0 remoções; hash do bloco §2.5 igual em HEAD e na árvore (`fa585ad4…`). O caso
não violou a barra, mas mostra que o autor do reescopo também não é excluído da **integração**,
não só da execução.
