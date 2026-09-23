---
id: OP-715
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-181
criado_em: 2026-09-10
atualizado_em: 2026-09-23
---

# OP-715 — a exclusao do diretorio harness e o comentario sobre research/execucoes/ no validador ficaram mortos com a remocao feita por T-181, e so podem sair numa edicao de nivel 3 que ja pague quorum

## Oportunidade

`research/ferramentas/validar.js:465` exclui o nome de diretório `"harness"` da varredura, e o comentário das linhas 461-464 justifica a exclusão com a cópia congelada do motor e com vereditos registrados em `research/execucoes/`. Depois de `T-181` nada disso existe. `find research -type d -name harness -not -path '*/bundle/*'` não devolve nada (medido em 2026-09-10, entre 15:38:38Z e 15:39:46Z), `bundle/` já é excluído pelo mesmo Set, e `research/execucoes/` não existe. A exclusão ficou inerte e o comentário virou prosa falsa sobre o repositório. Tirar `"harness"` do Set e as quatro linhas de comentário resolve, com efeito zero na varredura.

## Por que vale

Comentário que descreve diretório inexistente é o tipo de prosa que o próximo leitor toma por fato: ele afirma que há vereditos registrados em `research/execucoes/`. Se for de carona, o conserto sai de graça.

## Custo estimado

Trivial em bytes, caro em rito. `validar.js` é nível 3 (`ARQUIVOS_N3`, `research/ferramentas/catraca-normativa.js` linha 64): editar exige quorum de 3 linhagens, e `tarefas.js` recusa `concluida` abaixo disso. Por decisão do planejador, escrita no contrato de `T-181`, a tarefa não pagou esse quorum para apagar uma string inerte. O conserto deve ir de carona na próxima edição de `validar.js` que já pague quorum; `OP-683` (aberta) mexe na mesma linha 465 e é a candidata natural.

## Critério de morte

Se `find research -type d -name harness -not -path '*/bundle/*'` devolver algum diretório, a exclusão não é inerte e esta oportunidade não tem objeto.

## Busca de duplicata

Busca no corpo de `research/oportunidades/` por `validar.js:46x`, `excluded ... harness` e `"harness"`: achou só `OP-683` (aberta), cujo objeto é a exclusão de `outbox` na varredura de digest, e não a de `harness`. Ela cita a mesma linha, então os dois consertos podem ir juntos, mas são achados distintos.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. O próprio achado diz que a remoção só se paga dentro de uma edição de nível 3 de `validar.js` que já pague quórum. Quem planejar a próxima tarefa que edite `validar.js` deve incluir esta remoção no contrato dela. `T-192` (de `OP-755`) já foi criada nesta rodada com escopo fechado e **não** a inclui.

Seis perguntas: (1) vivo: a morte é o `find` que a OP rodou em 2026-09-10; não reexecutei; (2) morte observável; (3) —; (4) sem duplicata; (5) conserto nomeado (remover exclusão e comentário mortos); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
