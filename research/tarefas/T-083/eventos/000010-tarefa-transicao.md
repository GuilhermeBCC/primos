---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-21T00:08:03.219Z
atualizado_em: 2026-08-21T00:08:03.219Z
id: 290a16ca-42b5-46a7-aa0a-bfb8cccb97a7
evento_id: 290a16ca-42b5-46a7-aa0a-bfb8cccb97a7
tarefa_id: T-083
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-21T00:08:03.219Z
hash_anterior: 87c00ebee3ca00e19a83eb5cfcde3efb4810d207b807a2286f7472cf6af05750
hash: a31298421a1b715475c1b75d311ad4cf59fdd69fca7fdc5391964eb3bc70d807
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito formal em research/tarefas/T-083/outbox/resultado.md: o documento se contradiz sobre o mesmo objeto. Linhas 354-355 (secao 6.1) dizem 'o comparador tem poder **demonstrado** em p = 7 e p = 11' e a linha 380 repete 'esta **demonstrado**', enquanto a linha 667 (secao 13, item 3) diz 'o poder contra erro raro **e** demonstravel nesses dois primos, e hoje nao esta demonstrado em lugar nenhum'. Conferi: o comparador de verificacao-kummer-estendida.py nao foi executado nesta tarefa; o que rodou foi outbox/enumeracao-mutantes.py, uma reimplementacao (cabecalho linha 9: 'Estrutura copiada de ...'). Existencia de alvo raro nao e poder de instrumento, logo a evidencia sustenta 'demonstravel', nao 'demonstrado'. CONSERTO EXATO, tres edicoes de texto, nenhuma medicao nova e nenhum numero muda: (1) linha 355, trocar 'demonstrado' por 'demonstravel'; (2) linha 380, trocar 'demonstrado' por 'demonstravel'; (3) acrescentar a secao 6.1 a frase: 'O comparador de verificacao-kummer-estendida.py nao foi executado nesta tarefa; E10 foi medido por outbox/enumeracao-mutantes.py. O que esta demonstrado e a existencia de um alvo de taxa rara em p=7 e p=11, e e T-086 que converte isso em poder medido.' Aproveite para os dois achados menores de RC-T-083, que vivem no mesmo arquivo: (4) linha 447, trocar 0,7688 por 0,7698 (recomputei: 1-(1-0,125)^11 = 0,7698088708566502) e ajustar a mesma grafia na linha 449; (5) secao 8.2, acrescentar 'a taxa publicada e (resposta errada + nao terminou) / pares; a coluna de estouros permite decompo-la, e o veredito foi conferido tambem sob exclusao dos nao-terminantes, sem mudanca', com a linha correspondente na tabela 5.1. NAO rebaixei nem reclassifiquei RC-T-083 (severidade maior, aberta): devolvo por defeito de forma, que nao consome tentativa cientifica. O veredito, o piso 0,696592 e os 9.913.500 pares nao estao em questao e nao devem ser remedidos. Preflight passou (3058 documentos).
ator: agente-1
outbox_sha256: 4710271ef7c2dc9572f842d4c84687f2fa570583cb0b3e041b9357d7054505e1
---

# Evento 000010 — tarefa.transicao

## Motivo

Defeito formal em research/tarefas/T-083/outbox/resultado.md: o documento se contradiz sobre o mesmo objeto. Linhas 354-355 (secao 6.1) dizem 'o comparador tem poder **demonstrado** em p = 7 e p = 11' e a linha 380 repete 'esta **demonstrado**', enquanto a linha 667 (secao 13, item 3) diz 'o poder contra erro raro **e** demonstravel nesses dois primos, e hoje nao esta demonstrado em lugar nenhum'. Conferi: o comparador de verificacao-kummer-estendida.py nao foi executado nesta tarefa; o que rodou foi outbox/enumeracao-mutantes.py, uma reimplementacao (cabecalho linha 9: 'Estrutura copiada de ...'). Existencia de alvo raro nao e poder de instrumento, logo a evidencia sustenta 'demonstravel', nao 'demonstrado'. CONSERTO EXATO, tres edicoes de texto, nenhuma medicao nova e nenhum numero muda: (1) linha 355, trocar 'demonstrado' por 'demonstravel'; (2) linha 380, trocar 'demonstrado' por 'demonstravel'; (3) acrescentar a secao 6.1 a frase: 'O comparador de verificacao-kummer-estendida.py nao foi executado nesta tarefa; E10 foi medido por outbox/enumeracao-mutantes.py. O que esta demonstrado e a existencia de um alvo de taxa rara em p=7 e p=11, e e T-086 que converte isso em poder medido.' Aproveite para os dois achados menores de RC-T-083, que vivem no mesmo arquivo: (4) linha 447, trocar 0,7688 por 0,7698 (recomputei: 1-(1-0,125)^11 = 0,7698088708566502) e ajustar a mesma grafia na linha 449; (5) secao 8.2, acrescentar 'a taxa publicada e (resposta errada + nao terminou) / pares; a coluna de estouros permite decompo-la, e o veredito foi conferido tambem sob exclusao dos nao-terminantes, sem mudanca', com a linha correspondente na tabela 5.1. NAO rebaixei nem reclassifiquei RC-T-083 (severidade maior, aberta): devolvo por defeito de forma, que nao consome tentativa cientifica. O veredito, o piso 0,696592 e os 9.913.500 pares nao estao em questao e nao devem ser remedidos. Preflight passou (3058 documentos).
