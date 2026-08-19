---
id: T-056
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-056
estado_operacional: contexto_pendente
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: Reler `research/revisoes/RC-T-056-...md` contra a outbox: se qualquer uma das tres ja estiver aplicada, ou se a colisao do sentinela `0` nao se confirmar na leitura do fonte, aquele item nao se faz e a tarefa registra a divergencia em vez de editar.
criado_em: 2026-08-16T21:25:36.162Z
atualizado_em: 2026-08-19T12:10:00.299Z
---

# T-056 — aplicar na outbox as tres reescritas de texto do 'Menor conserto' de RC-T-056 (o negativo do criterio de morte fica de pe)

## Objetivo

T-056 morreu pela primeira clausula do proprio criterio de morte, com citacoes verbatim conferidas e os seis numeros da secao 4 reproduzidos em crivo independente por agente-1: o resultado negativo e valido e sobrevive intacto. RC-T-056 e `maior` e diz por escrito que 'nada precisa ser feito para desbloquear integracao'. O que sobrou sao TRES reescritas de texto, listadas verbatim na secao 'Menor conserto' de `research/revisoes/RC-T-056-a-decisao-do-criterio-de-morte-sustenta-se-mas-o-argumento-d.md`, nenhuma exigindo medicao nova. O evento 000014 mediu que a devolucao por defeito formal nao tem para onde ir — a faixa `resultado_entregue` de `despertar.js:112-116` fixa papel `revisor-critico` e nunca `agente-cientifico` (OP-111, OP-155). Este reescopo devolve a tarefa a execucao com as tres reescritas como objetivo.

## Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19 sobre OP-155 (papel_alvo diretor), fechando o bloqueio registrado no evento 000014 de T-056.

AS TRES REESCRITAS, verbatim da secao 'Menor conserto' de RC-T-056:

1. secao 3.3 — trocar o argumento 'falha em achar, nao resposta errada em silencio' pelo argumento de faixa (sqrt sobre inteiros ate 4e8, exatos em double), e registrar a colisao do sentinela `0`;
2. secao 5 — trocar 'elimina uma duvida sobre o instrumento' por 'elimina a duvida sobre o fonte como versionado no baseline', e acrescentar QUAL VERSAO como segundo eixo aberto na secao 6.1;
3. secao 3.2 — qualificar 'o unico lugar' e listar os tres sitios de coeficiente de curva.

O QUE NAO FAZER: nao remedir os seis numeros da secao 4, nao rodar nada, nao mexer na decisao do criterio de morte (ela se sustenta), nao tratar o defeito formal como falha cientifica, nao alterar severidade ou estado de RC-T-056, nao promover nem retratar claim, e nao escrever em obsidian/.

CRITERIO DE ACEITACAO: a entrega mostra, para cada uma das tres, o texto antes e o texto depois, e declara que os seis numeros da secao 4 nao foram tocados.
