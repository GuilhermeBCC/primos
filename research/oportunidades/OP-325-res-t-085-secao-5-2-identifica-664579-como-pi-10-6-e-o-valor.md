---
id: OP-325
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-088 (proposta 1 do executor agente-3, confirmada por agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-085/outbox/resultado.md@015153ab50b4
  - research/tarefas/T-088/bundle/arquivos/legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md@3bcd27e773f6
atualizado_em: 2026-08-31
---

# OP-325 — RES-T-085 secao 5.2 identifica 664579 como pi(10^6) e o valor e pi(10^7), o que dissolve a divergencia de escala que OP-310 registra

## Oportunidade

RES-T-085 secao 5.2 (`research/tarefas/T-085/outbox/resultado.md:193`) afirma que
`664579` e pi(10^6); o valor tabelado de pi(10^6) e 78498, e 664579 e pi(10^7).

## Por que vale

O proprio RES-T-085 se contradiz: a linha 54 do mesmo documento escreve
"pi(10^6) = 78498", e a linha 193 chama 664579 de pi(10^6). Nenhuma das duas foi
comparada com a outra.

Com o valor certo, as duas escalas que RES-T-085 secao 5.2 declara **incompativeis**
para `m2_ec_detrended.cpp` deixam de ser duas: "10M primos" e o teto
`MAX_P = 10^7` (`m2_ec_detrended.cpp:98`) e "664K primos" e pi desse mesmo teto.
`resultados_m2_ec_2026-05-14.md:10` ja traz as duas na mesma celula
(`theta_EC(detrended, 664K) | 0.96 | 0.78 | Run anterior (10M)`) — uma execucao
descrita por teto e por contagem, nao duas execucoes.

O que se perde ao nao corrigir: **OP-310** (aberta, `papel_alvo: agente-cientifico`)
fica na fila como divergencia de corpus quando a medicao ja a resolve, e o proximo
executor gasta rodada procurando um run ate 10^6 que o teste errado de RES-T-085
secao 5.2 previu e que nenhum fonte do bundle tem.

## Custo estimado

Baixo — uma rodada de leitura. Cara so se a correcao de RES-T-085 exigir reabrir o
veredito daquela tarefa, e nao apenas anotar a errata.

## Criterio de morte

Morre se pi(10^6) = 664579 — isto e, se um crivo independente devolver 664579 como a
contagem de primos ate 10^6. Morre tambem se `m2_ec_detrended.cpp` tiver `MAX_P`
diferente de 10^7, porque entao "10M" e "664K" nao sao teto e contagem da mesma
corrida e a divergencia de OP-310 permanece.

## Busca de duplicata

Buscado `664579` no corpus: aparece em RES-T-085:193 (o erro) e na tabela de
`resultados_m2_ec_2026-05-14.md:10`. OP-310 registra a divergencia de escala que este
achado dissolve, mas nao aponta o valor errado — sao complementares, nao duplicatas.
Nenhuma OP existente nomeia a contradicao interna de RES-T-085 (linha 54 contra 193).

## Decisao

**Encerrada em 2026-08-31 junto com `OP-310` e `OP-309`.** `RES-T-085` §5.2 não identifica
mais `664579` com `π(10⁶)`: agora publica os valores crivados por `T-088`, distingue teto de
contagem e declara que `10M`/`664K` descrevem a mesma execução. Isso corrige o erro local e
dissolve a divergência que mantinha `OP-310` aberta.

A regressão focada do lote passou e recusa a antiga igualdade no ponto corrigido. Digests:
`RES-T-085` `09c807e598df` e `RES-T-088` `0502cef31891`.
