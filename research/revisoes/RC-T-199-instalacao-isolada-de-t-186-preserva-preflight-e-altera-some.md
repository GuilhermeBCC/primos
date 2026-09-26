---
id: RC-T-199
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-199
ator: codex-ator-b
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-09-25T09:58:32-03:00
atualizado_em: 2026-09-25T09:58:32-03:00
---

# RC-T-199 — instalacao isolada de T-186 preserva preflight e altera somente o teste novo

## Contrato e execução

T-199 promete instalar duas versões derivadas de T-186 sem introduzir issue de `propriedade.md` e com uma única mudança de estado na suíte: o teste T-186 novo passa a existir e passar. A entrega de `agente-2` mede controle e tratamento em cópias do mesmo commit `abb9a7c5`, sem instalar no vivo, e publica comandos, geradores, saídas e comparação por teste. Isso é ensaio da instalação; o ato no vivo ainda cabe ao integrador.

Conferi os artefatos desta entrega com `node research/tarefas/T-199/outbox/codigo/comparar-suites.js research/tarefas/T-199/outbox/tabelas/suite-controle.txt research/tarefas/T-199/outbox/tabelas/suite-tratamento.txt`: 378/368/2/8 no controle, 379/369/2/8 no tratamento; uma mudança `ausente -> pass` para `T-186: origem_legada e hash_legado sao obrigatorios em toda fase`. Conferi independentemente os dois geradores com `node -e` chamando `gerarInstalavel` e `gerar(...,{instalar:true})` sobre suas entradas congeladas: SHA-256 LF `593f4e70f4c22b0b7d051baca2fc342333c492022b8560a5bbcbfb32488b4f08` e `d5fbc963fd47c4f6755ae5797868c2c56a7316318a003d74e1bb643689165fdf`, iguais aos declarados. Não reexecutei `npm test` nas cópias.

## Achados

**Menor — a suíte não ficou verde em nenhuma cópia.** As duas saídas salvas têm as mesmas duas falhas T-174 E3.7/E3.8; a entrega as declara e não lhes atribui o conserto. Isso não dispara o critério, que compara mudança de estado entre cópias do mesmo commit, mas limita a afirmação a **não regressão diferencial** neste controle. Menor conserto: nenhum nesta tarefa; o integrador deve repetir a conferência no vivo no instante de instalar e não apresentar 2 falhas como suíte aprovada.

Nenhum achado bloqueante ou maior sobre os dois ramos do critério de morte.

## Explicação rival

A rival mais barata para o zero do preflight é um gate que nunca acusa linha sem as duas colunas. O controle positivo salvo em `outbox/tabelas/controle-positivo-{controle,tratamento}.txt` introduz o mesmo buraco na linha 72: a cópia de controle passa com aviso adicional, a de tratamento sai 1 e nomeia `origem_legada e hash_legado ... obrigatorios em toda fase`. Isso refuta a rival para o gate exercitado. A rival para a mudança única da suíte é um comparador que só soma totais; `comparar-suites.js` lê estados por nome e a saída JSON enumera a mudança T-186, mas não refiz a suíte bruta. Limite declarado.

## O que não caiu

Os dois ramos declarados não dispararam nas saídas salvas: o preflight de tratamento passou sem issue de `propriedade.md`, e a comparação nomeia uma única mudança de estado. A instalação é regenerável por dois geradores cujos digests conferi. `bundle/prova-contexto.md` lista os colaboradores excluídos como executados pela suíte/preflight, sem reivindicar leitura interna, e não exclui outro escritor de `propriedade.md` que seja necessário para comparar as duas cópias. A entrega não afirma ausência ou ineditismo sobre fonte externa; o gate de tautologia não se aplica a este conserto de validação.

## Oportunidades

Nenhuma oportunidade nova: as falhas T-174 já estão nomeadas na entrega e são idênticas nas duas cópias; esta revisão não mediu causa nova.
