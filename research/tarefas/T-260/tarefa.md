---
id: T-260
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-260
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: qualquer divergencia entre v3 e a forca bruta nos 2000 primos amostrados (tabelas da outbox); com isso o desempate de T-257 deixa de ter sustentacao fora de p<=4e5 e a clausula de aceitacao "valor de v3 deve estar entre os sobreviventes de v2" passa a ser a unica guarda.
criado_em: 2026-10-14T12:01:36.777Z
atualizado_em: 2026-10-14T16:42:41.334Z
---

# T-260 — v3 contra forca bruta em primos amostrados de 4e5 a 1e9

## Objetivo

compute_ap_fast_v3 (formula sextica relatada de memoria, calibrada em p<=1000) devolve o a_p da contagem de pontos O(p) em 2000 primos p=1 mod 3 amostrados com seed declarada em [4e5, 1e9].

## Instrucoes

Proposta pelo executor de T-257, confirmada por critico-T257-s1. Motivo declarado: T-257 validou o sucessor por forca bruta so ate 4e5 (16891 primos; fonte: tabelas/teste_4e5_sucessor.txt l.5) e por mu a 1e8; o desempate por v3 so atua nas abstencoes de v2 (p=13 e p=181 ate 1e8), logo a faixa onde v3 e exercido e minuscula, e a confianca em v3 em escala vem de uma formula nao relida. CRITERIO DE MORTE: qualquer divergencia entre v3 e a forca bruta nos 2000 primos amostrados (tabelas da outbox); com isso o desempate de T-257 deixa de ter sustentacao fora de p<=4e5 e a clausula de aceitacao "valor de v3 deve estar entre os sobreviventes de v2" passa a ser a unica guarda. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
