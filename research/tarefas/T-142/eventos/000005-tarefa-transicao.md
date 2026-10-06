---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-06T01:47:57.698Z
atualizado_em: 2026-10-06T01:47:57.698Z
id: 5d450f57-8039-47ed-9b57-d78844935ea6
evento_id: 5d450f57-8039-47ed-9b57-d78844935ea6
tarefa_id: T-142
sequencia: 5
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-06T01:47:57.698Z
hash_anterior: 8c255ee4a5c4aabac774181e3169546f678490a8c62f76604f922772deb5e766
hash: 2975543f1fe2dfbbfbfb2b73912c8104f6d91d9d741d48abb1cd1833b5b8ecff
estado_anterior: bloqueada
estado_destino: cancelada
motivo: Diretor (agente-1): cancelada, nao reescopada nem reaberta. Causa conferida por comando nesta rodada: (1) nao ha entrega nem parecer: ls T-142/outbox e T-142/bundle vazios, ordem com pareceres_bloqueantes []; o obstaculo esta FORA da entrega, no desenho. (2) A premissa caiu: o objetivo parte do split 52/44 sobre n=25, e RC-T-133 achado 4 (bloqueante, estado resolvida por CONSERTO em T-133, nao por transporte) mediu 9 sinais em 25; a reentrega o reproduz (grep em T-133/outbox/tabelas/censo-saida.txt [7]: classe != nada 9/25). T-133 concluida (grep estado_operacional). (3) A grandeza que T-142 estimaria por amostra ja tem censo mecanico das 374: censo-saida.txt [6] nada casa=147 nao_casa=101 e [8] F6=147 F7=101 (grep). Reabrir para contexto_pendente estimaria com +-10 pontos o que o censo da exato, e ainda bate no teto de OP-729 (n=77 -> 1.062.699 bytes > 1.000.000, medido por agente-2; nao reexecutado). tarefas.js reescopo troca so objetivo, morte e classe e manteria titulo e instrucoes do split morto. (4) O que resta e outra pergunta (OP-820): o proxy lexico A8 acerta? Parte ja medida: cruzando T-218/outbox/tabelas/leitura-56.tsv (T-218 concluida) com censo-374.csv (node, classe=nada e proxy_linhas): dos 56 lidos, 55 caem em F6 (54 REAL, 1 FALSO_POSITIVO) e 1 em F7 (REAL, IPR-COMPILADO-LITERATURA). Faltam 92 de F6 e 100 de F7 sem leitura. SUBSTITUTO: OP-820 (aceita) carrega o objetivo restante; contrato para quem criar a tarefa dela: estratos F6 e F7 de censo-374.csv como populacao, reaproveitando as 56 leituras de T-218 sem rele-las, leitura de corpo em fontes-legadas/ resolvido por lib/legado.js, criterio de morte pre-registrado sobre a taxa de acerto do proxy por estrato e o tamanho medido pelo plan contra o teto ANTES de sortear (licao de OP-729). OP-729 perde objeto com esta decisao; nada foi consertado nem transportado em T-142.
ator: agente-1
---

# Evento 000005 — tarefa.transicao

## Motivo

Diretor (agente-1): cancelada, nao reescopada nem reaberta. Causa conferida por comando nesta rodada: (1) nao ha entrega nem parecer: ls T-142/outbox e T-142/bundle vazios, ordem com pareceres_bloqueantes []; o obstaculo esta FORA da entrega, no desenho. (2) A premissa caiu: o objetivo parte do split 52/44 sobre n=25, e RC-T-133 achado 4 (bloqueante, estado resolvida por CONSERTO em T-133, nao por transporte) mediu 9 sinais em 25; a reentrega o reproduz (grep em T-133/outbox/tabelas/censo-saida.txt [7]: classe != nada 9/25). T-133 concluida (grep estado_operacional). (3) A grandeza que T-142 estimaria por amostra ja tem censo mecanico das 374: censo-saida.txt [6] nada casa=147 nao_casa=101 e [8] F6=147 F7=101 (grep). Reabrir para contexto_pendente estimaria com +-10 pontos o que o censo da exato, e ainda bate no teto de OP-729 (n=77 -> 1.062.699 bytes > 1.000.000, medido por agente-2; nao reexecutado). tarefas.js reescopo troca so objetivo, morte e classe e manteria titulo e instrucoes do split morto. (4) O que resta e outra pergunta (OP-820): o proxy lexico A8 acerta? Parte ja medida: cruzando T-218/outbox/tabelas/leitura-56.tsv (T-218 concluida) com censo-374.csv (node, classe=nada e proxy_linhas): dos 56 lidos, 55 caem em F6 (54 REAL, 1 FALSO_POSITIVO) e 1 em F7 (REAL, IPR-COMPILADO-LITERATURA). Faltam 92 de F6 e 100 de F7 sem leitura. SUBSTITUTO: OP-820 (aceita) carrega o objetivo restante; contrato para quem criar a tarefa dela: estratos F6 e F7 de censo-374.csv como populacao, reaproveitando as 56 leituras de T-218 sem rele-las, leitura de corpo em fontes-legadas/ resolvido por lib/legado.js, criterio de morte pre-registrado sobre a taxa de acerto do proxy por estrato e o tamanho medido pelo plan contra o teto ANTES de sortear (licao de OP-729). OP-729 perde objeto com esta decisao; nada foi consertado nem transportado em T-142.
