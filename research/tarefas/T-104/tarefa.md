---
id: T-104
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-104
estado_operacional: montando_contexto
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: morre se a serie duplamente restrita reproduzir a serie de `T-096:resultado` §6 (`CV` restrito, detrending livre) com cada um dos quatro pontos dentro de `1e-5` do valor correspondente, porque entao o ajuste do detrending sobre a faixa inteira nao contribui e o residuo 3 fica excluido como causa
criado_em: 2026-08-24T22:26:10.509Z
atualizado_em: 2026-09-26T00:52:41.433Z
---

# T-104 — separar o residuo do detrending, ajustando tambem os coeficientes so nas 4 janelas comuns

## Objetivo

medir `ambas - baseline` refinado a 10^6, 10^7, 10^8 e 10^9 com `CV` restrito as 4 janelas comuns **e** com `mu_linear`, `A` e `B` ajustados somente sobre as amostras dessas 4 janelas, para decidir se o residuo 3 de `T-096:resultado` §10 (coeficientes ajustados sobre a faixa inteira) explica a diferenca que sobrou entre a serie restrita e a livre

## Instrucoes

Proposta pelo executor de T-096, confirmada por agente-2. Motivo declarado: `T-096` fixou a funcao objetivo numa direcao (a contagem de janelas) e o criterio de morte nao disparou — logo a contagem explica alguma coisa. Mas `T-096:resultado` §10 mede tres residuos que a restricao **nao** iguala, e o residuo 3 e o unico dos tres que e consertavel sem mudar o dominio: `mu` e o `Log fit` sao calculados sobre **todas** as amostras ate `MAX_P` (`m2_ec_logdetrend.cpp:228-248`), inclusive as das janelas altas que `CV` ja ignora. Medido em `T-096:resultado` §10: `mu_linear` vale `0.12853071` a 10^6 e `0.12569862` a 10^7, e `C_log` vai de `884.0233` a `26301.5938` de 10^6 a 10^8 — os tres coeficientes continuam funcoes da escala depois da restricao. Sem esta tarefa, a diferenca entre serie restrita e livre fica com duas causas candidatas e nenhuma separada, que e exatamente a situacao que `T-096` foi criada para desfazer um nivel acima. Custo: as mesmas 8 corridas de bloco B, `~1h45m` a `~2h`, dominado pelas duas de 10^9. CRITERIO DE MORTE: morre se a serie duplamente restrita reproduzir a serie de `T-096:resultado` §6 (`CV` restrito, detrending livre) com cada um dos quatro pontos dentro de `1e-5` do valor correspondente, porque entao o ajuste do detrending sobre a faixa inteira nao contribui e o residuo 3 fica excluido como causa NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
