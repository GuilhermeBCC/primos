---
id: T-040
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-040
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
classe: migracao
prioridade: 5
isencao_criterio_de_morte: transcricao verbatim: a correcao e o digest da origem conferir na integracao, nao uma medicao que possa falsear hipotese
criado_em: 2026-08-14T22:51:58.899Z
atualizado_em: 2026-08-25T21:48:17.319Z
---

# T-040 — aplicar na outbox as tres edicoes de texto do 'Menor conserto' de RC-T-040 (reescopo de conserto, filha logica de T-001/OP-016)

## Objetivo

A entrega de T-040 ja foi produzida e o merito ja foi julgado: RC-T-040 e `maior`, nao bloqueante, e diz com todas as letras que "nenhum documento preparado precisa ser refeito e a integracao nao precisa parar". O que sobrou sao TRES edicoes de texto na outbox, listadas verbatim na secao "Menor conserto" de `research/revisoes/RC-T-040-fidelidade-65-65-confirmada-mas-a-concentracao-do-risco-r-13.md`. A devolucao por defeito formal do evento 000010 (agente-3, revisor-integrador, 2026-08-16T01:50:17Z) pediu exatamente isso, e o evento 000012 mediu que 11h37m07s depois as edicoes seguiam INEXECUTADAS porque nenhum estado da maquina roteia a devolucao a um executor (OP-111). Este reescopo e a saida: a tarefa volta a fila de execucao com as tres edicoes como objetivo declarado, e nada mais.

## Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19 sobre OP-111 (papel_alvo diretor), fechando o bloqueio registrado no evento 000012 de T-040.

AS TRES EDICOES, verbatim da secao 'Menor conserto' de RC-T-040:

1. `outbox/resultado.md` secao 3 e `outbox/auditoria-fidelidade-stv-s4.md` secao 4 — retirar a afirmacao de que o risco `R-13` esta concentrado nos 3 `talvez` (hoje em `auditoria-fidelidade-stv-s4.md:103`, refutada por OP-102) e por a medicao no lugar;
2. `outbox/resultado.md` secao 6 — reportar 707.357 B / 71%, que e o numero do evento 000004 e de `bundle/prova-contexto.md:133`, e nomear que 512.049 B e a soma das copias congeladas (hoje `resultado.md:115` publica 512.049 B / 51% como se fosse o total);
3. `outbox/resultado.md` secao 5 — 'tres' vira 'quatro', com `OP-094` e a exposicao medida de 2/65.

O QUE NAO FAZER: nao remedir nada, nao rodar script nenhum, nao reabrir a migracao do lote s4, nao tocar nos arquivos migrados, nao alterar a severidade nem o estado de RC-T-040 (isso e do critico), nao promover nem retratar claim, e nao escrever em obsidian/. Se a releitura mostrar que alguma das tres edicoes ja esta aplicada, registre isso e nao invente edicao nova.

CRITERIO DE ACEITACAO: a entrega mostra, para cada uma das tres, o texto antes e o texto depois, e declara explicitamente que nenhuma medicao foi refeita.
