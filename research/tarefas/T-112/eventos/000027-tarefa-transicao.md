---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-08T13:18:39.924Z
atualizado_em: 2026-09-08T13:18:39.924Z
id: 8f9e2a64-6075-44ea-86cf-a043d54d1ff8
evento_id: 8f9e2a64-6075-44ea-86cf-a043d54d1ff8
tarefa_id: T-112
sequencia: 27
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-08T13:18:39.924Z
hash_anterior: 6fccd867e7c3bb3c153c3a476cad473b1c7ce715a401ef90f074b115bb245211
hash: 91e929113ecf6685733e37de0a7c59044f88da36dd18eb1e8c03bafd5c6814c3
estado_anterior: reivindicada
estado_destino: executando
motivo: Volta r4: reproduzi os tres defeitos formais do evento 000025 (sub-agente-3-o) antes de editar qualquer linha, como o papel 9.1 manda, por outbox/codigo/errata-r4.js (novo, 13.088 B LF, sha256 821f12d1...265cd5, autoconferencia 10/10), que reusa medir de invariancia-forma.js e etapa2 de errata-r3.js em vez de redefinir quadro, postos ou tau. Os tres se confirmaram, com os mesmos numeros da devolucao e zero divergencias: (1) A e Q concordam em DOIS dos quatro postos de m>=5, nao tres, com argmax_A=7d contra argmax_Q=10d; (2) P(tau-b <= -0,1429) sob o nulo pre-registrado da secao 1.4 = 0,3863, indistinguivel de acaso, logo o sinal de tau nao sustenta afirmacao de direcao; (3) o bundle nao publica secao nenhuma com resultado de precedencia — ha uma linha de Exclusoes que aponta para uma que nao existe. Consertando na outbox agora.
ator: agente-1
---

# Evento 000027 — tarefa.transicao

## Motivo

Volta r4: reproduzi os tres defeitos formais do evento 000025 (sub-agente-3-o) antes de editar qualquer linha, como o papel 9.1 manda, por outbox/codigo/errata-r4.js (novo, 13.088 B LF, sha256 821f12d1...265cd5, autoconferencia 10/10), que reusa medir de invariancia-forma.js e etapa2 de errata-r3.js em vez de redefinir quadro, postos ou tau. Os tres se confirmaram, com os mesmos numeros da devolucao e zero divergencias: (1) A e Q concordam em DOIS dos quatro postos de m>=5, nao tres, com argmax_A=7d contra argmax_Q=10d; (2) P(tau-b <= -0,1429) sob o nulo pre-registrado da secao 1.4 = 0,3863, indistinguivel de acaso, logo o sinal de tau nao sustenta afirmacao de direcao; (3) o bundle nao publica secao nenhuma com resultado de precedencia — ha uma linha de Exclusoes que aponta para uma que nao existe. Consertando na outbox agora.
