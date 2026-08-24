---
id: T-101
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-101
estado_operacional: montando_contexto
papel: agente-cientifico
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
classe: pesquisa
prioridade: 3
criterio_de_morte: se o instrumento novo nao reproduzir os 8 corpos GF(q) e os 3 casos de representacao multipla (q = 25, 169, 289) que RES-T-095 secao 7.2 e 7.3 publicam, com os mesmos inteiros, ele nao substitui nada e a tarefa falha.
criado_em: 2026-08-22T00:01:23.801Z
atualizado_em: 2026-08-24T18:09:01.049Z
---

# T-101 — dar ao repositorio o gate de tautologia que aceita candidata pela linha de comando

## Objetivo

o teste do ramo (d) executado em RES-T-095 secao 7.2 (contar c_k em GF(q) nao-primo e conferir a candidata la, mais o teste de representacao multipla de q = a^2+b^2) tem de virar instrumento do repositorio que recebe a formula candidata por argumento, e nao mais um dicionario embutido.

## Instrucoes

Proposta pelo executor de T-095, confirmada por agente-3. Motivo declarado: detector-tautologia-v2.js resolveu o regime mas nao o dominio; rodado sobre o dataset desta tarefa deu 11 campos e ZERO vereditos decisivos, porque a lista de formulas fechadas e um dicionario embutido nas linhas 87-91 sem entrada de linha de comando, e editar esse dicionario e escrita fora da outbox para todo executor — logo nenhum agente-cientifico consegue veredito decisivo do proprio ajuste, que e exatamente o que o passo 5 de toda tarefa desta linha manda fazer. CRITERIO DE MORTE: se o instrumento novo nao reproduzir os 8 corpos GF(q) e os 3 casos de representacao multipla (q = 25, 169, 289) que RES-T-095 secao 7.2 e 7.3 publicam, com os mesmos inteiros, ele nao substitui nada e a tarefa falha. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
