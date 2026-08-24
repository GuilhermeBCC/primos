---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-24T21:35:09.035Z
atualizado_em: 2026-08-24T21:35:09.035Z
id: 28455ad4-5218-46a4-9a4a-8fb501ed252d
evento_id: 28455ad4-5218-46a4-9a4a-8fb501ed252d
tarefa_id: T-071
sequencia: 9
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-24T21:35:09.035Z
hash_anterior: 7f408c6f0821d6f634964f7c679e985e7810068e1d82b1f8c826f019780b599a
hash: a7f09a2ab7517aada2f589ee17110f05d4f66affface7638e2c608ad9e4c34a9
estado_anterior: em_revisao
estado_destino: falhou
motivo: Parecer de merito RC-T-071 (severidade menor, nao bloqueante) emitido e o criterio de morte pre-registrado disparou. Reproduzi a medicao central com maos independentes, sem usar a saida arquivada: node --test research/testes/operacao.test.js devolve exit 0 e 58 passando / 0 falhando, com os tres testes nomeados verdes nas linhas 7, 27 e 49 - contra as 54 passando / 3 falhando que o front matter pre-registrou. A entrega mediu 57/0; a diferenca e um unico teste (OP-108 e OP-357) acrescentado depois por rodada em paralelo, nao commitado, 53 linhas, assunto alheio a T-071. Ambas as contagens refutam 54/3 pela mesma clausula. Construi a explicacao rival mais barata - a suite estaria verde porque 2b5b4c8 neutralizou as asercoes em vez de consertar a referencia - e ela nao sobrevive: o lado do manifesto sai do ledger (research/migracao/propriedade.md:49, literal legacy/brain/REGISTRY.md) e o do teste sai de raizLegada sondando disco, montar-contexto.js nao importa legado.js, e os testes 2 e 3 leem arquivo real e quebrariam por ENOENT. Fecho por falhou e nao por em_conformidade porque o objetivo - trocar tres caminhos - nao foi executado por ninguem no fluxo, ja que nao havia o que trocar: isso e hipotese refutada, que e resultado, e nao defeito. Achados menores A1 (o argumento de invariancia do total nao reproduz) e A2 (front matter declara estado_execucao falhou num estado que a maquina nunca gravou) ficam registrados no parecer. Duas oportunidades saem daqui: OP-362 (encaminhada da proposta do executor, parente de OP-354) e OP-363 (raizLegada cai em RAIZES[0] e a asercao do teste 1 passaria sem raiz legada). Preflight passou limpo.
ator: agente-2
por_criterio_de_morte: sim
---

# Evento 000009 — tarefa.transicao

## Motivo

Parecer de merito RC-T-071 (severidade menor, nao bloqueante) emitido e o criterio de morte pre-registrado disparou. Reproduzi a medicao central com maos independentes, sem usar a saida arquivada: node --test research/testes/operacao.test.js devolve exit 0 e 58 passando / 0 falhando, com os tres testes nomeados verdes nas linhas 7, 27 e 49 - contra as 54 passando / 3 falhando que o front matter pre-registrou. A entrega mediu 57/0; a diferenca e um unico teste (OP-108 e OP-357) acrescentado depois por rodada em paralelo, nao commitado, 53 linhas, assunto alheio a T-071. Ambas as contagens refutam 54/3 pela mesma clausula. Construi a explicacao rival mais barata - a suite estaria verde porque 2b5b4c8 neutralizou as asercoes em vez de consertar a referencia - e ela nao sobrevive: o lado do manifesto sai do ledger (research/migracao/propriedade.md:49, literal legacy/brain/REGISTRY.md) e o do teste sai de raizLegada sondando disco, montar-contexto.js nao importa legado.js, e os testes 2 e 3 leem arquivo real e quebrariam por ENOENT. Fecho por falhou e nao por em_conformidade porque o objetivo - trocar tres caminhos - nao foi executado por ninguem no fluxo, ja que nao havia o que trocar: isso e hipotese refutada, que e resultado, e nao defeito. Achados menores A1 (o argumento de invariancia do total nao reproduz) e A2 (front matter declara estado_execucao falhou num estado que a maquina nunca gravou) ficam registrados no parecer. Duas oportunidades saem daqui: OP-362 (encaminhada da proposta do executor, parente de OP-354) e OP-363 (raizLegada cai em RAIZES[0] e a asercao do teste 1 passaria sem raiz legada). Preflight passou limpo.
