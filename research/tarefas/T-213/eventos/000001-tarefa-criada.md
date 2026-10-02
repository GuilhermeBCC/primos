---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-02T22:36:39.816Z
atualizado_em: 2026-10-02T22:36:39.816Z
id: edb61db4-bb55-45f9-a193-c253e8ff091e
evento_id: edb61db4-bb55-45f9-a193-c253e8ff091e
tarefa_id: T-213
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-10-02T22:36:39.816Z
hash_anterior: null
hash: 598e88fcfea11d0226e2ef2eb32c37e4cbcd56e57cc7a70afe0740b22525d179
titulo: OP-805: medir a Fase 4 do instrumento de T-092 em p <= 10^7 com o oraculo ligado na faixa inteira
papel: agente-cientifico
classe: pesquisa
prioridade: 2
criterio_de_morte: a tarefa falha se (1) `./divap_escala.exe 10000000 100000` (terceiro argumento ausente, oraculo ligado na faixa inteira) nao terminar em 4 horas de tempo de parede de um unico processo nesta maquina, contadas do inicio ao fim do processo; (2) antes da corrida longa, `./divap_escala.exe 1000000 100000` nao reproduzir research/tarefas/T-092/outbox/tabelas/saida_10e6_controle_congelado.txt em toda linha exceto a de `tempo total`; (3) na saida de 10^7 com oraculo, alguma linha FORA do bloco da Fase 4 e da linha `tempo total` diferir de research/tarefas/T-092/outbox/tabelas/saida_10e7.txt sem que a entrega nomeie, linha a linha, por que a diferenca decorre de o oraculo estar ligado; (4) o sha256 de um dos dois fontes compilados diferir de 1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf (T-091) ou c1301f7d53310f3bbac215da6368ce8c2a4f970d71b85308462a8578a1129996 (T-092). O criterio so nomeia gatilho observavel; a leitura de causa vai na entrega
objetivo_sha256: 963d38204010bda8993a355e043081635cf01eb289b45f249e13007fcea277eb
instrucoes_sha256: b5213b81342b9bb064312569ec5278991c4426d07353583b0fe0e1d63b75c218
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
