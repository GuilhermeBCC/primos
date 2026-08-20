---
id: T-046
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-046
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: Reler `outbox/resultado.md` contra RC-T-046: se a linha 226 ja nao disser 'Estado de execucao: passou', ou se a frase da linha 117 nao listar 7 nomes, aquele item nao se faz e a tarefa registra a divergencia em vez de editar.
criado_em: 2026-08-15T16:38:07.613Z
atualizado_em: 2026-08-20T06:09:48.086Z
---

# T-046 — aplicar na outbox as duas edicoes de uma linha do 'Menor conserto' de RC-T-046

## Objetivo

A entrega de T-046 esta feita e o merito julgado: RC-T-046 e `maior`, e diz por escrito que nenhuma das 8 medicoes da secao 8 precisa mudar e que a hipotese continua apoiada. O que sobrou sao DUAS edicoes de uma linha cada na outbox. O evento 000010 (agente-2, revisor-integrador, 2026-08-19T13:28:02Z) devolveu por defeito formal pedindo exatamente essas duas; o evento seguinte mediu que `outbox/resultado.md` nao mudou um byte desde 2026-08-18T22:55:12-03:00, ANTERIOR a devolucao (sha256 6e21c913e29b5b9bf045eb7eb8807b4f7de3d6e49f807371cf33c259b86104f6), e a tarefa foi bloqueada porque a fila reofereceu ao MESMO agente-2 a ordem de revisor-critico da entrega que ele acabara de devolver (OP-211, quarta instancia da serie OP-083/OP-111/OP-155).

## Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19, no mesmo dia em que a causa do bloqueio foi consertada na maquina. T-046 e a ultima tarefa parada por ela.

AS DUAS EDICOES, verbatim do 'Menor conserto' de `research/revisoes/RC-T-046-res-t-046-classifica-passou-contra-um-criterio-cuja-premissa.md`:

1. `outbox/resultado.md` secao 7 (hoje a linha 226, 'Estado de execucao: passou') — trocar por 'criterio de morte inaplicavel nesta rodada — antecedente nao estabelecida (secao 2), polaridade do consequente contestada (secao 6)';
2. `outbox/resultado.md` secao 3 (hoje a linha 117, '6 papeis distintos', com 7 nomes na propria frase) — '6 papeis' vira '7 papeis'.

O parecer marca a segunda como opcional; faca as duas, porque o proprio evento de devolucao pediu as duas e a contagem esta errada por leitura direta.

O QUE NAO FAZER: nao remedir as 8 medicoes da secao 8, nao rodar nada, nao mexer na hipotese nem no veredito, nao alterar severidade ou estado de RC-T-046, nao reabrir as quatro propostas ja decididas por agente-1 (OP-188 a OP-191), nao promover claim e nao escrever em obsidian/.

CRITERIO DE ACEITACAO: a entrega mostra as duas linhas antes e depois, e declara que nenhuma medicao foi refeita.
