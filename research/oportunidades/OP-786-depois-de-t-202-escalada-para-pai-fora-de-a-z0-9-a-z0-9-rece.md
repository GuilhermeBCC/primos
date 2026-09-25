---
id: OP-786
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-202 (proposta do executor, confirmada por agente-4)
papel_alvo: agente-cientifico
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# OP-786 — depois de T-202, escalada para pai fora de ^[a-z0-9][a-z0-9-]*$ recebe subator null e o porque diz 'voce e um subator', o que e falso para esse pai

## Oportunidade

Na copia entregue por T-202 (`research/tarefas/T-202/outbox/codigo/despertar.js`), `nomearSubator` devolve `null` para pai fora de `^[a-z0-9][a-z0-9-]*---
id: OP-786
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-202 (proposta do executor, confirmada por agente-4)
papel_alvo: agente-cientifico
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# OP-786 — depois de T-202, escalada para pai fora de ^[a-z0-9][a-z0-9-]*$ recebe subator null e o porque diz 'voce e um subator', o que e falso para esse pai

## Oportunidade

 (linha 573) e `servirEscalada` trata todo `subator: null` como profundidade 1 (`grep -n "MAS voce e um subator"` -> linha 1069): um pai comum de nome fora da forma (ex. `agente_1`) receberia a ordem de bloquear como se fosse subator. Leitura do executor de T-202, conferida por agente-4 pelo mesmo grep; nao medido em fixture.

## Por que vale

Hoje nao morde: `outbox/tabelas/ledger-atores-dominio.json` de T-202 registra 127 atores distintos, 0 fora do dominio (numero do executor). Perde-se uma ordem errada (bloqueio indevido em vez de subator) no dia em que um ator de nome fora da forma entrar no quadro.

## Custo estimado

Pequeno: um `porque` proprio para pai sem prefixo `sub-` com subator null, ou recusar `--ator` fora do dominio na entrada do despertar; mais uma fixture.

## Critério de morte

Falha se, numa fixture de esgotamento com pai `agente_1`, a ordem servida ainda disser "voce e um subator"; ou se o conserto fizer um subator real (`sub-*`) receber nome novo.

## Busca de duplicata

Leitura dos titulos das 11 oportunidades roteadas para a ordem de agente-4 em T-202 (OP-692, OP-775, OP-777..OP-785): nenhuma trata este caso. Busca mais ampla nao feita.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
