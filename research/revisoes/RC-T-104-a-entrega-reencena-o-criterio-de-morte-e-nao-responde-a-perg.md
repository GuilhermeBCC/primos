---
id: RC-T-104
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-104
ator: sub-wf1210-7
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-12-20T16:37:53-03:00
atualizado_em: 2026-12-20T16:37:53-03:00
---

# RC-T-104 — a entrega reencena o criterio de morte e nao responde a pergunta do objetivo: o enquadramento de que o deslocamento nao e o ajuste sobre a faixa inteira contradiz o proprio controle

## Contrato e execução

O objetivo (`tarefa.md`) e decidir se o residuo 3 de `T-096:resultado` §10 (coeficientes `mu`, `A`, `B` ajustados
sobre a faixa inteira) **explica a diferenca que sobrou entre a serie restrita e a livre**. O criterio de morte
pre-registrado e mais estreito: morre se a serie duplamente restrita reproduzir a de `T-096` §6 dentro de `1e-5` nos
4 pontos. A entrega mediu o criterio: 3 de 4 pontos fora (`tabelas/tabela_serie_dd.txt`), criterio nao disparou,
`passou`. Conferi os numeros da `tabela_serie_dd.txt`, `tabela_controle_muR1.txt`, `tabela_coeficientes.txt` e
`saida_diffs.txt` contra o texto de `resultado.md`: batem, exceto o item 3 abaixo. A lacuna: o criterio pode ser
satisfeito sem que a pergunta do objetivo (restrita versus livre) seja respondida, e `resultado.md` nao a responde.

## Achados

1. **maior. A pergunta do objetivo (restrita x livre) nao e respondida, e a tabela da propria entrega a responde de forma
   mista que o texto nao reporta.** `tabela_comparacao_t096.txt` traz a coluna livre (T-094 §11). Calculei
   `|dd - livre|` contra `|restrito - livre|` (`node -e` sobre os valores dessa tabela): 1e6 `1.707e-3` contra `0`;
   1e7 `5.73e-5` contra `6.72e-5`; 1e8 `1.02e-3` contra `3.43e-3`; 1e9 `5.51e-4` contra `8.27e-4`. A serie
   duplamente restrita chega mais perto da livre em 3 escalas e se afasta em 1e6, onde restrita e livre ja coincidem. Este
   resultado misto e o dado que a pergunta pede, e `resultado.md` §3-§4 nao o menciona. Menor conserto: acrescentar essa
   comparacao e declarar que, a 1e6, o deslocamento de `1.707e-3` nao pode vir da restricao de janelas (no-op, Defeito 2 do
   bundle) e portanto e artefato da leitura R2 de `mu` (faixa `X_primeira` a `X_ultima`).
2. **maior. O enquadramento de §4 contradiz o controle que o sustenta.** §4 conclui que o deslocamento "e produzido pela
   leitura R2 de `mu`, ... nao o ajuste do detrending sobre a faixa inteira". Mas `mu` e um dos tres coeficientes do
   residuo 3, e R2 e justamente a leitura "ajustado so sobre as amostras das janelas". O controle mostra que trocar `mu`
   de faixa inteira (R1) para faixa restrita (R2) move `alpha` em `1e-3` a `2.4e-3`, e que `A` e `B` nao movem nada:
   isto e "o residuo 3 contribui, por `mu`, e nao por `A`/`B`", nao "o residuo 3 nao contribui". A frase
   "o criterio teria disparado nos 4 pontos com R1" e verdadeira por construcao (R1 e o `mu` de `T-096`, e o modo
   LINEAR le so `mu`, `dd.cpp` linha 267 por leitura), logo nao e medicao. Menor conserto: reescrever §0 e §4 dizendo que o
   residuo 3 contribui via `mu` sob R2 e e nulo via `A` e `B` no modo LINEAR, sem chamar R2 de escolha de montagem alheia ao residuo.
3. **menor. Numero fora da faixa declarada.** §5.1 diz que `mu_R2` e `mu_R1` diferem em "~2e-4 a 4e-4 (relativo ~0.2% a 0.3%)".
   Calculei por `node -e` sobre as 8 linhas de `tabela_coeficientes.txt`: a diferenca absoluta vai de `1.92e-4` (ambas 1e6)
   a `5.57e-4` (ambas 1e8) e a relativa de 0.15% a 0.44%. Menor conserto: corrigir a faixa.
4. **menor. O ponto 1e7 do veredito `DENTRO` (margem de 1.1% sobre `1e-5`).** A entrega ja o declara coincidencia e nao o usa
   como evidencia (§5.2); registro apenas que o veredito por ponto, nesse caso, e frageil a qualquer perturbacao de
   arredondamento, e que ele nao altera a conclusao.

Nao e achado: execucao unica por celula (declarada), tempos de parede (declarados nao-denominador), 1e9 sem repro (declarado).

## Explicação rival

Rival mais barata para "3 de 4 fora": nao o residuo 3, mas qualquer mudanca de `mu` entre faixa inteira e faixa das
amostras, inclusive um recorte que nao e a restricao de janelas (a 1e6 a restricao e no-op e o ponto sai `FORA` por `1.7e-3`).
A entrega a trata no controle e a exclui como bug de aparato (R1 reproduz `T-096` em 12 digitos nas 8 corridas), mas nao a
separa de "efeito da restricao de janelas sobre `mu`": a diferenca entre `X_primeira`/`X_ultima` e as janelas nao foi
isolada. Isso limita o que se diz sobre o "porque", nao o que foi medido.

## O que não caiu

O aparato: o controle `mu = R1` reproduz `T-096` em 12 digitos nas 8 corridas (conferido em `tabela_controle_muR1.txt`),
a reproducao `_repro` dá 0 linhas diferentes em 6 corridas (`saida_diffs.txt`), `total_primos` bate `pi(10^k)`, e os
digests e o patch estao declarados. O criterio pre-registrado foi lido e aplicado como escrito, e o controle esta
rotulado pos-hoc. A anomalia de 1.1% no ponto 1e7 foi declarada. Nenhuma das 10 perguntas pega afirmacao de ausencia
ou ineditismo sem corpo conferido; a exclusao em bloco de oportunidades em `prova-contexto.md` nao muda a conclusao.

## Oportunidades

Nenhuma nova. A pergunta aberta (o modo LOGFIT, que usa `A` e `B`) a entrega ja a deixa registrada em §7.
