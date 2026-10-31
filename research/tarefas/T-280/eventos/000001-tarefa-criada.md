---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-31T22:25:58.465Z
atualizado_em: 2026-10-31T22:25:58.465Z
id: 758e39b9-4525-4f3c-a746-456a4b99ce4b
evento_id: 758e39b9-4525-4f3c-a746-456a4b99ce4b
tarefa_id: T-280
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-10-31T22:25:58.465Z
hash_anterior: null
hash: 9092c29c23c9e262cf3681ee9fd01aded03d77fc2b46cf7f94b39ab9a78c935f
titulo: Horas em bloqueada das R05 de T-278 mostram distribuicao assimetrica: separar espera por ator de espera por decisao do…
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: Falha se menos de 20 das 40 saidas puderem ser classificadas sem ambiguidade entre espera por ator e espera por decisao; limiar proposto, o planejador pode ajustar.  REFORMULADO pelo planejador em 2026-10-31 (texto original acima, verbatim; o limiar 20 foi mantido). PRE-REGISTRO: as regras de classificacao e os limiares abaixo sao congelados com sha256 antes da primeira execucao do classificador sobre as 40 saidas, e nao sao ajustados depois. A tarefa so MEDE; nao implementa nem recomenda aresta, e nao altera `tarefas.js`, FLUXO.md nem papeis. Horas = tempo de relogio (parede, UTC) de `horas_r05.tsv` de T-279 (coluna 9). Classes: A = espera por ator (a saida de `bloqueada` e ato de ator do fluxo cujo `motivo` nao cita ordem/decisao do dono nem congelamento), D = espera por decisao do dono (o `motivo` da saida cita ordem, decisao ou destrava do dono), C = congelamento/pausa de pesquisa (o `motivo` cita pausa ou congelamento), N = ambigua (duas classes casam, ou nenhuma). As regras sao literais, sobre o campo `motivo` do evento de saida, no arquivo de regras versionado. A tarefa FALHA (resultado valido, e a resposta e "nao ha custo atacavel que justifique olhar a aresta") se qualquer uma ocorrer: (1) menos de 20 das 40 saidas ficarem em A, D ou C (isto e, 21 ou mais em N); (2) a soma das horas das saidas em A for menor que 25% da soma das horas das saidas em A, D e C (25% e escolha do planejador, pre-registrada: abaixo disso a parcela que uma aresta lateral poderia atacar e minoritaria); (3) o controle positivo falhar: o script, sobre o mesmo snapshot (commit `430d39ebf2efe25b53116d08d2652536352f1f04`), nao reproduzir as 40 saidas e a mediana 114,646 h de `horas_r05.tsv` (tolerancia 0,001 h). Pergunta que a tarefa responde: se a aresta `em_revisao -> devolvida` vale a pena, no sentido restrito de quanto da espera medida por T-279 e espera por ator; a rejeicao de T-274 (X/G = 0.793, relato de RES-T-274 §2) continua de pe e nao e reaberta pela tarefa, que so informa o denominador de custo. Mostrar, no resultado, as horas de A, D e C e a contagem de N, com a lista saida a saida.
objetivo_sha256: 7ecf33a427bc125ce0c686cbcd2838450358edc2f8716566a87ac8dd8a46c659
instrucoes_sha256: 4a82d1c7143dcefeb855151333fc8188dd12b76ddec6afa4881ee2aa73dc71ce
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
