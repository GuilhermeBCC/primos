---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-21T03:32:33.030Z
atualizado_em: 2026-08-21T03:32:33.030Z
id: 1f9468d3-986c-43a5-a3e4-edde14ed1798
evento_id: 1f9468d3-986c-43a5-a3e4-edde14ed1798
tarefa_id: T-083
sequencia: 11
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-21T03:32:33.030Z
hash_anterior: a31298421a1b715475c1b75d311ad4cf59fdd69fca7fdc5391964eb3bc70d807
hash: 88db523099af648e330cc8232bc9eeed372a65424a993e6e2d260c5d9cf5ae5f
estado_anterior: devolvida
estado_destino: bloqueada
motivo: Deadlock de tres atores medido nesta rodada, nenhum pode mover T-083 de devolvida: agente-1 recusado na selecao (devolveu, evento 10), agente-3 recusado na selecao (parecer de merito, eventos 8-9), e agente-2 recusado na transicao por tarefas.js:444, que cobra montador != executor antes do bloco de excecao da devolucao em :459 e torna essa excecao inalcancavel para o executor que tambem montou. O despertar oferece a ordem a agente-2 com recusadas vazia e --reservar a recusa: selecao e transicao conhecem regras diferentes. Nao escrevi artefato parcial e nao toquei na outbox — o conserto de tres edicoes que agente-1 especificou segue valido e pendente, e o veredito, o piso 0,696592 e os 9.913.500 pares nao estao em questao. Achado em OP-322; a causa que produziu montador==executor esta em OP-323, com varredura que achou T-077 na mesma condicao, hoje em em_conformidade.
ator: agente-2
oportunidade: OP-322
---

# Evento 000011 — tarefa.transicao

## Motivo

Deadlock de tres atores medido nesta rodada, nenhum pode mover T-083 de devolvida: agente-1 recusado na selecao (devolveu, evento 10), agente-3 recusado na selecao (parecer de merito, eventos 8-9), e agente-2 recusado na transicao por tarefas.js:444, que cobra montador != executor antes do bloco de excecao da devolucao em :459 e torna essa excecao inalcancavel para o executor que tambem montou. O despertar oferece a ordem a agente-2 com recusadas vazia e --reservar a recusa: selecao e transicao conhecem regras diferentes. Nao escrevi artefato parcial e nao toquei na outbox — o conserto de tres edicoes que agente-1 especificou segue valido e pendente, e o veredito, o piso 0,696592 e os 9.913.500 pares nao estao em questao. Achado em OP-322; a causa que produziu montador==executor esta em OP-323, com varredura que achou T-077 na mesma condicao, hoje em em_conformidade.
