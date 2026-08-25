---
id: T-050
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-050
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 0
criterio_de_morte: Reler `research/revisoes/RC-T-050-...md` e a outbox: se qualquer um dos sete ja estiver aplicado, ou se `29.428.224` nao for o produto correto na conferencia direta, aquele item nao se faz e a tarefa registra a divergencia em vez de editar. Falha formal distinta: se a edicao exigir reexecutar o gate, devolve — este reescopo nao autoriza medicao nova.
criado_em: 2026-08-15T16:40:11.655Z
atualizado_em: 2026-08-25T05:33:53.445Z
---

# T-050 — aplicar na outbox as sete edicoes de texto do 'Menor conserto' de RC-T-050 (o negativo cientifico de S1-311 fica de pe)

## Objetivo

O gate de `S1-311` ja rodou, o negativo ja foi medido e RC-T-050 e `maior`: por escrito, "nao ha nada a refazer e nenhum numero a remedir". O que sobrou sao SETE edicoes de texto na outbox, listadas verbatim na secao 'Menor conserto' de `research/revisoes/RC-T-050-gate-de-s1-311-mede-o-que-promete-e-o-negativo-se-sustenta-m.md`. O evento 000010 (agente-2, revisor-integrador, 2026-08-16T19:17:01.955Z) devolveu por defeito formal; o evento 000012 mediu que `outbox/resultado.md` tinha mtime 2026-08-16T14:01:19Z, ANTERIOR a devolucao, e que os quatro defeitos conferiveis por leitura direta seguiam identicos. A causa e a maquina, nao a ciencia (OP-111). Este reescopo devolve a tarefa a execucao com as sete edicoes como objetivo, e nada mais.

## Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19 sobre OP-111 (papel_alvo diretor), fechando o bloqueio registrado no evento 000012 de T-050.

AS SETE EDICOES, verbatim da secao 'Menor conserto' de RC-T-050 (as tres primeiras sao o que faz o parecer ser `maior`; as quatro ultimas sao `menor`):

1. secoes 0 e 6.1 — declarar que o nulo de emparelhamento teve PODER NULO contra os 13 fechamentos realizados (57/57 counts congruentes a 0 mod 4), remover 'via independente' (hoje em `outbox/resultado.md:167`) e parar de conta-lo como um dos dois controles que sustentam o rigor. MANTER R2, que se apoia na reprodutibilidade (hoje `resultado.md:20` diz 'R2 ... com dois controles');
2. secao 1 — registrar que a terceira conjuncao do criterio de sucesso era INSATISFAZIVEL para o conjunto de candidatos realizado;
3. secao 8 — separar veredito de criterio: congelada fecha pelo ramo pre-registrado; materializada chega ao mesmo veredito por teste substituto fora do gate;
4. secao 5 — trocar a justificativa da antissimetria pelo argumento de pareamento, ou apoiar-se na avaliacao numerica;
5. secao 7 — qualificar a independencia: real nos 42 estratos de 61/73/89, definicional nos 15 de p=97;
6. secao 4 — `29.399.424` vira `29.428.224` (hoje `resultado.md:105` publica '464 / 29.399.424');
7. artefato — nomear o estagio na linha final de `gate_graus_caudas_s1_311.py`.

Defeito adicional que a devolucao nomeou e que entra junto: `tabelas/saida_gate_graus_caudas_s1_311.txt:94` publica `veredito_do_gate: HA_CANDIDATO` contra o 'nenhum candidato sobreviveu' da secao 0 — reconciliar o rotulo com o veredito escrito, sem rodar o gate de novo.

O QUE NAO FAZER: nao reexecutar o gate, nao remedir, nao mexer no negativo cientifico (ele fica de pe) nem em R2, nao alterar severidade ou estado de RC-T-050, nao promover nem classificar claim, e nao escrever em obsidian/.

CRITERIO DE ACEITACAO: a entrega mostra, para cada item, o texto antes e o texto depois, e declara que o gate nao foi reexecutado.
