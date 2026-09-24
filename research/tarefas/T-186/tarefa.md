---
id: T-186
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-186
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: a tarefa FALHA se alguma das linhas reais de research/migracao/propriedade.md reprovar sob a regra nova (seria sinal de que existe linha legitima sem as colunas e a regra esta errada), ou se um teste novo com linha preparada, validada ou migrada sem as duas colunas passar sem que propriedade.js tenha mudado (seria sinal de que o teste nao exercita o portao).
criado_em: 2026-09-11T16:28:45.437Z
atualizado_em: 2026-09-24T20:53:11.431Z
---

# T-186 — exigir origem_legada e hash_legado em toda linha de propriedade.md, em toda fase

## Objetivo

propriedade.js passa a recusar linha sem origem_legada e hash_legado em qualquer fase, e as 635 linhas atuais continuam aprovando sem edicao nenhuma no manifesto.

## Instrucoes

Proposta pelo executor de T-136, confirmada por agente-2. Motivo declarado: RES-T-136 secao 2.2, fixtures G e H rodadas sobre o propriedade.js congelado: hoje uma linha em preparada ou validada pode largar as duas colunas e o validador aceita, porque propriedade.js:134 so exige paridade e :137 so confere quem declara. Isso deixa proveniencia sem conferencia sem mudar norma, bastando editar o ledger. 635 de 635 linhas ja declaram, entao endurecer nao reprova nada real. As fixtures de research/testes/nucleo.test.js linhas 258 e 316 usam colunas vazias e precisam acompanhar. Se um dia o dono escolher trocar a conferencia (corpo da linhagem ou objeto do git), a regra nova obriga a trocar ANTES de largar a coluna. CRITERIO DE MORTE: a tarefa FALHA se alguma das linhas reais de research/migracao/propriedade.md reprovar sob a regra nova (seria sinal de que existe linha legitima sem as colunas e a regra esta errada), ou se um teste novo com linha preparada, validada ou migrada sem as duas colunas passar sem que propriedade.js tenha mudado (seria sinal de que o teste nao exercita o portao). NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
