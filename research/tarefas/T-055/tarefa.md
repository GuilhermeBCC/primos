---
id: T-055
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-055
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 6
criterio_de_morte: Reler OP-107 e o corpus: se os artefatos (cdd5790, 5ae771b, claim_c6.py, c6_report.json) forem encontrados no repositorio, ou se aparecer no corpus medido UMA instancia que satisfaca a pratica (b), o achado 1 cai por si e o conserto vira outro — a tarefa registra isso e para, em vez de aplicar a reclassificacao.
criado_em: 2026-08-16T19:32:14.045Z
atualizado_em: 2026-08-25T22:41:19.070Z
---

# T-055 — reclassificar o ansatz de Jacobi como falsificador imaginavel e aplicar as demais reescritas de escopo de RC-T-055

## Objetivo

RC-T-055 tem um achado 1 BLOQUEANTE, e ele e textual: a secao 6.2 da entrega apresenta o ansatz de Jacobi de OP-107 como o unico falsificador EXECUTADO, mas ele produz sucesso nos casos de resposta conhecida (c3, c4) e falha nos desconhecidos (c5, c6) — controle negativo, o inverso da definicao que a propria secao 6.2 escreve — e OP-107 mede seus artefatos (cdd5790, 5ae771b, claim_c6.py, c6_report.json) como AUSENTES do repositorio. O objetivo desta tarefa passa a ser aplicar o 'Menor conserto' de `research/revisoes/RC-T-055-o-unico-exemplo-concreto-de-falsificador-executado-de-t-055-.md`, que derruba o bloqueio sem rodar nada.

## Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19 sobre OP-183 (papel_alvo diretor), fechando o bloqueio registrado no evento 000009 de T-055.

O QUE DERRUBA O BLOQUEIO (achado 1), verbatim do 'Menor conserto':

1. na secao 6.2, reclassificar o ansatz de Jacobi como FALSIFICADOR IMAGINAVEL — 'o relatorio externo declara ter executado; OP-107 mede os artefatos como ausentes e nada foi verificado' —, usando-o como o exemplo do que a pratica (b) RECUSA;
2. declarar que NENHUMA instancia satisfeita de (b) existe no corpus medido, e que o criterio de morte 3 se decide pela formulacao isolada, que continua nao-vazia (o exemplo negativo prova que ela morde).

DEPOIS QUE 1 CAIR, os demais achados do mesmo parecer, todos textuais: achado 2 (`maior`) na secao 4.1, achado 3 (`maior`) na secao 8, achado 4 (`menor`) na secao 7.3, e a lista de grafias na secao 3. Nenhum deles exige reexecucao.

O QUE NAO FAZER: nao rodar nada, nao tentar reproduzir os artefatos ausentes de OP-107, nao reescrever a conclusao da entrega alem do escopo listado, nao alterar severidade ou estado de RC-T-055 (isso e do critico, e e ele quem fecha o bloqueante), nao promover claim e nao escrever em obsidian/.

CRITERIO DE ACEITACAO: a entrega mostra, para cada item, o texto antes e o texto depois, e nomeia explicitamente que o criterio de morte 3 continua decidido pela formulacao isolada.
