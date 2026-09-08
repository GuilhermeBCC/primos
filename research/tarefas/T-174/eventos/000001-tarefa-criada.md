---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-08T14:02:46.909Z
atualizado_em: 2026-09-08T14:02:46.909Z
id: bcf7defa-080d-46f3-b825-b82c607d158a
evento_id: bcf7defa-080d-46f3-b825-b82c607d158a
tarefa_id: T-174
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-08T14:02:46.909Z
hash_anterior: null
hash: 672565606bbf81e6d539ef333ad1669d1b194fa253f1ade10d321d105b8ead16
titulo: Implementar DEC-008 — frente primeiro se elegivel em despertar.js, sem estado global
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: A tarefa **falha** se qualquer um destes disparar, cada um medido com comando e hora na entrega: 1. `npm test` não voltar verde depois do conserto. A linha de base desta árvore, medida em 2026-09-08T13:55:17Z, é `tests 319 / pass 317 / fail 0 / skipped 2`, saída 0; qualquer `fail` acima de 0, ou saída diferente de 0, reprova; 2. qualquer teste novo de E3 **não** reprovar na árvore sem o conserto: teste que passa dos dois lados não trava nada, e a entrega tem de mostrar as duas saídas; 3. com o arquivo da frente ausente, a saída de `selecionar` nas fixtures diferir, por igualdade estrutural, da saída do código anterior nas mesmas fixtures; 4. em fixture com a frente em `criada` e uma tarefa de manutenção em `em_conformidade`, a frente não ser servida; 5. em fixture com a frente em `bloqueada` com causa viva, o `diretor` não ser servido, ou, com a frente terminal, o lab não ser servido ao `diretor`; 6. a entrega alterar qualquer arquivo em `research/governanca/`, criar `piloto-frente-admitida.md`, ou mudar o array `PRIORIDADE` ou a linha 0 da zeladoria; 7. a implementação introduzir contador de vez, alternância ou qualquer estado persistido fora do diretório da tarefa da frente; 8. as rondas desta tarefa, contadas pela heurística de `node research/avaliacoes/fluxo-ciencia-2026-09-07/contar-rondas.js` aplicada aos eventos dela, passarem de 12, que é a cota de preparação do item 4 de DEC-008: nesse caso o piloto encerra como não viabilizado e a tarefa falha.
objetivo_sha256: 4b3d8fc1b138738284c9d1f9354faee9c6411dfc118b0342c99852152b579e06
instrucoes_sha256: 6cd615f4e0785c5e826b409f3f2a06d7787a3c41fdc4d54c5290be9e7fb14da7
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
