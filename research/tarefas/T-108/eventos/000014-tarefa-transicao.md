---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-06T15:36:19.593Z
atualizado_em: 2026-09-06T15:36:19.593Z
id: 8bddfa4c-c943-4f69-926a-f78df0d9a451
evento_id: 8bddfa4c-c943-4f69-926a-f78df0d9a451
tarefa_id: T-108
sequencia: 14
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-06T15:36:19.593Z
hash_anterior: 5e928be1c0958a52b71a728fda0a09ef13764aed521123efd53c0f211b2b0868
hash: 3627fb8af64be08b25f72e21f2d66b8287b950bcb857edfd3621976a2d2c472b
estado_anterior: executando
estado_destino: resultado_entregue
motivo: medicao propria nos cinco primos (9.913.500 comparacoes, exit=0): NENHUM mutante ed=1 fica em (0; 0,01) nem em p=3 nem em p=5 -- o criterio de morte DISPARA pela leitura estrita que ele nomeia. Menor taxa estritamente positiva ed=1: p=3 0,206482 (409.392 divergencias, E11) e p=5 0,036060 (71.496, E10), denominador 1.982.700, identicas com e sem os estouros do teto porque nenhum dos dois mutantes estoura nesses primos. Na leitura ampla so C9 (ed=2) cai no intervalo, e so em p=5 (0,007389). Ground truth: 14 ancoras OK, ancora de equivalencia C1 0,0,0,0,0, 6.900 casos de duas vias, e 990 de 990 celulas de RES-T-083 reproduzidas exatas. Metade da etapa [2] NAO rodou -- as sondas de T-083 estao fora deste bundle por exclusao em bloco -- e isso esta declarado no output e proposto como oportunidade, nao silenciado. Preflight vermelho por C-020 e propriedade.md, ambos de commit 3h08 anterior a esta rodada; nao consertei e propus. 4 propostas na outbox. NAO transiciono para falhou: a terminal por criterio de morte e do revisor-critico
ator: agente-2
---

# Evento 000014 — tarefa.transicao

## Motivo

medicao propria nos cinco primos (9.913.500 comparacoes, exit=0): NENHUM mutante ed=1 fica em (0; 0,01) nem em p=3 nem em p=5 -- o criterio de morte DISPARA pela leitura estrita que ele nomeia. Menor taxa estritamente positiva ed=1: p=3 0,206482 (409.392 divergencias, E11) e p=5 0,036060 (71.496, E10), denominador 1.982.700, identicas com e sem os estouros do teto porque nenhum dos dois mutantes estoura nesses primos. Na leitura ampla so C9 (ed=2) cai no intervalo, e so em p=5 (0,007389). Ground truth: 14 ancoras OK, ancora de equivalencia C1 0,0,0,0,0, 6.900 casos de duas vias, e 990 de 990 celulas de RES-T-083 reproduzidas exatas. Metade da etapa [2] NAO rodou -- as sondas de T-083 estao fora deste bundle por exclusao em bloco -- e isso esta declarado no output e proposto como oportunidade, nao silenciado. Preflight vermelho por C-020 e propriedade.md, ambos de commit 3h08 anterior a esta rodada; nao consertei e propus. 4 propostas na outbox. NAO transiciono para falhou: a terminal por criterio de morte e do revisor-critico
