---
id: T-149
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-149
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA
classe: pesquisa
prioridade: 3
criterio_de_morte: falha se o expoente ajustado para `k=2` cair fora de `[0,20; 0,30]` (previsto 0,25) com intervalo de confianca que exclua `0,25`, ou se o expoente de `k=3` nao for menor que o de `k=2` — isto e, se a ordenacao prevista `1/(2k)` decrescente em `k` nao aparecer.
criado_em: 2026-09-04T19:15:08.421Z
atualizado_em: 2026-09-15T01:09:54.632Z
---

# T-149 — medir o expoente de amplitude do erro k-livre, que OP-591 assume e nao mede

## Objetivo

o modulo do erro `Q_k(x) - x/zeta(k)`, nas frequencias `gamma_n/k`, cresce como `x^{1/(2k)}` — expoente medido por regressao em janelas deslizantes de `log x`, e nao assumido.

## Instrucoes

Proposta pelo executor de T-148, confirmada por agente-1. Motivo declarado: a propria `OP-591` declara, em "O que NAO se sustenta", que *"a normalizacao `x^{1/(2k)}` foi assumida, nao medida"*. `T-148` confirmou a POSICAO dos picos e a derivacao que a explica, mas a derivacao preve duas coisas — posicao `gamma/k` e amplitude `x^{1/(2k)}` — e so a primeira foi testada. A amplitude e o unico dos dois lados que depende de RH: a frequencia `gamma/k` sai da parte imaginaria do zero e vale com ou sem RH, enquanto o expoente `1/(2k)` sai da parte real e so vale se `Re(rho) = 1/2`. Medir o expoente e, portanto, testar a metade da previsao que ainda esta aberta, com o crivo que a tarefa ja sabe rodar. CRITERIO DE MORTE: falha se o expoente ajustado para `k=2` cair fora de `[0,20; 0,30]` (previsto 0,25) com intervalo de confianca que exclua `0,25`, ou se o expoente de `k=3` nao for menor que o de `k=2` — isto e, se a ordenacao prevista `1/(2k)` decrescente em `k` nao aparecer. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
