---
id: T-185
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-185
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se nenhuma das 1.296 remocoes de um unico evento inverter nenhum dos 50 vereditos, a fragilidade de uma unidade medida por `RES-T-125` nao se realiza por remocao de evento real, e a tarefa falha.
criado_em: 2026-09-11T01:06:22.422Z
atualizado_em: 2026-09-23T19:12:14.091Z
---

# T-185 — contar em EVENTOS da cadeia congelada quantas remocoes de um unico evento invertem algum veredito de `POS_A` ou `POS_Q`

## Objetivo

sobre as mesmas 25 grades e a mesma cadeia congelada de T-114 (`sha256` `af09e376...2919`, 1.296 linhas), remover UMA linha de cada vez, refazer o replay completo com o instrumento de T-123 (`s`, gargalo, `A`, `Q`, argmax e `C1` recomputados), e contar quantas das 1.296 remocoes invertem pelo menos um dos 50 vereditos (25 grades x `POS_A`, `POS_Q`), quais, e por qual caminho (`C1` do argmax, troca de argmax, troca de gargalo).

## Instrucoes

Proposta pelo executor de T-125, confirmada por agente-1. Motivo declarado: `RES-T-125` mede a distancia de cada veredito ao piso de `C1` em unidades de contagem de uma celula (`kappa`) e acha 5 vereditos a uma unidade, mas o titulo de `T-125` pergunta *"de quantos eventos"*, e a Instrucao 3.2 dela deixou eventos fora do escopo. A secao 4.1 de `RES-T-125` mostra que a unidade muda a resposta: `S15:3` e `S17:3` giram no mesmo instante de `G3`, entao uma so unidade nesse instante vira as duas; e a secao 4.2 le que, se um evento so mexesse em `n`, `G3` precisaria de dois. So o replay por evento decide as duas coisas, porque um evento tambem move `s` e o gargalo. Remocao e o lado finito (1.296 casos); insercao exige escolher tarefa, estado e instante, e fica declarada fora. O instrumento ja exporta `carregarCadeiaCongelada`, `vazaoAsOf` e `medirGrade`: o custo e um laco de 1.296 replays. CRITERIO DE MORTE: se nenhuma das 1.296 remocoes de um unico evento inverter nenhum dos 50 vereditos, a fragilidade de uma unidade medida por `RES-T-125` nao se realiza por remocao de evento real, e a tarefa falha. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
