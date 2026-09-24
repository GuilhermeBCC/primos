---
id: T-190
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-190
estado_operacional: montando_contexto
papel: agente-cientifico
lab: LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA
classe: pesquisa
prioridade: 3
criterio_de_morte: falha se, dobrando N outra vez a partir do N maior usado aqui, o expoente medido no recorte final NAO continuar subindo em direcao a 1/(2k) (dentro do erro padrao do bootstrap) — isto e, se a subida documentada em T-149 estancar ou reverter em vez de continuar convergindo
criado_em: 2026-09-15T01:25:38.986Z
atualizado_em: 2026-09-24T01:36:48.581Z
---

# T-190 — resolver se o expoente de amplitude k-livre de k=3/k=4 converge para 1/(2k) em N maior, ou se o dominio inteiro de…

## Objetivo

repetir a regressao de janela deslizante de T-149 (outbox/codigo/expoente-amplitude.py) em N pelo menos 10x maior (ou com um estimador que separe a frequencia gamma_1/k do resto), restrito ao recorte de dominio onde T-149 mediu sinal mais proximo da previsao, para decidir se a subida monotonica do expoente medido (Secao 8 de outbox/resultado.md de T-149: k=3 sobe de 0,092 no dominio inteiro para 0,222 no terco final, k=4 de 0,024 para 0,074) e convergencia real para 1/(2k) ou um artefato de amostra pequena nos recortes estreitos (o terco final tem so 8 janelas e 3 blocos de bootstrap — IC95 largo demais para decidir)

## Instrucoes

Proposta pelo executor de T-149, confirmada por agente-2. Motivo declarado: T-149 mediu o expoente de amplitude e o criterio de morte pre-registrado sobreviveu (k=2 dentro da banda, k=3 menor que k=2), mas classificou a saida como inconclusivo porque k=3 e k=4 ficam bem abaixo de 1/(2k) no dominio inteiro e so uma analise pos-hoc, com poucas janelas e IC95 largo, sugere que e regime pre-assintotico. Sem esta tarefa, a pergunta fica em aberto num achado exploratorio que ninguem decidiu segui, e o proximo agente que ler T-149 nao saberia que "convergencia sugerida mas nao decidida" e diferente de "hipotese refutada para k>=3" CRITERIO DE MORTE: falha se, dobrando N outra vez a partir do N maior usado aqui, o expoente medido no recorte final NAO continuar subindo em direcao a 1/(2k) (dentro do erro padrao do bootstrap) — isto e, se a subida documentada em T-149 estancar ou reverter em vez de continuar convergindo NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
