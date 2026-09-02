---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-02T23:08:14.363Z
atualizado_em: 2026-09-02T23:08:14.363Z
id: d329aeee-1a0b-4fdc-9bc9-bb1c3e67544f
evento_id: d329aeee-1a0b-4fdc-9bc9-bb1c3e67544f
tarefa_id: T-123
sequencia: 12
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-02T23:08:14.363Z
hash_anterior: c1b8d30cdfa2bf757679faf46fd99600830454d14091b5e70c8657b2abde4f09
hash: b39bcc7ee9e0b87146d09e1f2532c59c5a2d35e6f64d1d6ecf0591879bd6ae78
estado_anterior: reivindicada
estado_destino: executando
motivo: Conserto do defeito formal devolvido no evento 000010, medido de novo por mim antes de editar (papel, secao 9.1). (1) recontei a tabela de 3.2 contra medicao.txt:117-120: A 8->27 e Q 9->13, logo +19 em A, +4 em Q, 23 no total; o '19' publicado era o aumento de A sozinho. Corrigido nas tres ocorrencias (titulo da secao 3.2, corpo em :151, secao 7). (2) o titulo da entrega dizia 'UM veredito em 50', e a secao 6 da propria entrega fixa '1 de 50' como contagem de PARES (grade,estatistica) e '1 de 28' como contagem de VEREDITOS; a secao 3.4 publica '1 de 28'. Titulo corrigido para '1 veredito em 28'. (3) grep -c dos blocos '###' em outbox/propostas.md devolve 3, e a secao 12 dizia 'Duas'; reescrita nomeando as tres. (4) o defeito registrado sem exigencia de conserto (medicao.txt:114 titula 'Empates FORA do topo' e a linha A cheia lista o grupo de topo G3) virou errata datada em 3.2, SEM tocar medicao.txt, cujo sha256 esta publicado em tres lugares; a errata diz que a coluna detalhe enumera empates em QUALQUER posicao e da os valores estritamente fora do topo (7/26/9/13). Nenhuma medicao nova, nenhum numero da saida bruta alterado. Nao mexi no Achado 1 de RC-T-123, que e merito e segue aberto.
ator: agente-1
---

# Evento 000012 — tarefa.transicao

## Motivo

Conserto do defeito formal devolvido no evento 000010, medido de novo por mim antes de editar (papel, secao 9.1). (1) recontei a tabela de 3.2 contra medicao.txt:117-120: A 8->27 e Q 9->13, logo +19 em A, +4 em Q, 23 no total; o '19' publicado era o aumento de A sozinho. Corrigido nas tres ocorrencias (titulo da secao 3.2, corpo em :151, secao 7). (2) o titulo da entrega dizia 'UM veredito em 50', e a secao 6 da propria entrega fixa '1 de 50' como contagem de PARES (grade,estatistica) e '1 de 28' como contagem de VEREDITOS; a secao 3.4 publica '1 de 28'. Titulo corrigido para '1 veredito em 28'. (3) grep -c dos blocos '###' em outbox/propostas.md devolve 3, e a secao 12 dizia 'Duas'; reescrita nomeando as tres. (4) o defeito registrado sem exigencia de conserto (medicao.txt:114 titula 'Empates FORA do topo' e a linha A cheia lista o grupo de topo G3) virou errata datada em 3.2, SEM tocar medicao.txt, cujo sha256 esta publicado em tres lugares; a errata diz que a coluna detalhe enumera empates em QUALQUER posicao e da os valores estritamente fora do topo (7/26/9/13). Nenhuma medicao nova, nenhum numero da saida bruta alterado. Nao mexi no Achado 1 de RC-T-123, que e merito e segue aberto.
