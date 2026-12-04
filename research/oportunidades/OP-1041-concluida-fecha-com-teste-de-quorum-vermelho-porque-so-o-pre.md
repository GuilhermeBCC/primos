---
id: OP-1041
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-318 (OP-1040), ator sub-orq-z
criado_em: 2026-11-30
atualizado_em: 2026-11-30
---

# OP-1041 — concluida fecha com teste de quorum vermelho porque so o preflight roda o TAP: QG e QKsem4 de T-318 saem com concluida_exit 0 e gate_tap 1

## Oportunidade

Depois de T-318, o gate TAP dos testes de quorum (`gate-testes-quorum.js`) roda so no preflight (`research:superficies`); `concluida` roda so a conferencia estatica (`conferirTestesQuorum`). Medido na copia: o caso QG (quorum neutralizado, rotas A/B de T-196 vermelhas) e o QKsem4 (QK sem tirar os nomes da lista do teste (i)) saem com `concluida_exit 0` e `gate_tap_exit 1` (`research/tarefas/T-318/outbox/tabelas/quorum-e-laco-t318-depois.tsv`, linhas QG e QKsem4). Um teste de quorum VERMELHO nao bloqueia o fechamento de uma tarefa de nivel 3; so a pessoa que roda o preflight depois ve.

## Por que vale

Fecha o resto do buraco que T-316 e T-317 abriram: com 1 linhagem o quorum ainda cobra, mas com 3 rotulos e um teste de quorum quebrado `concluida` aceita. T-317 secao 6 ja declarou que o preflight e o gate; esta OP mede o que passa pela transicao enquanto isso.

## Custo estimado

Rodar o TAP dentro de `concluida` custa a rodada dos testes de quorum (29 testes; `time node research/ferramentas/gate-testes-quorum.js` mediu 17,658 s e o gate velho `duration_ms 7765` em `research/tarefas/T-318/outbox/tabelas/preflight-final.txt`, maquina disputada nas duas). A decisao e criterio de tempo contra cobertura: so quando a entrega tocou nivel 3 (a mesma condicao do quorum), como T-317 decidiu para a catraca.

## Critério de morte

Morre se, com o conserto, QG ou QKsem4 de `exp-quorum-e-laco-t318.js` ainda sairem com `concluida_exit 0` e `gate_tap_exit 1`, ou se uma tarefa que nao toca nivel 3 passar a pagar o custo (`T-196 nao-regressao` e `T-177: a cobranca de quorum de nivel 3 e estreita` tem de seguir verdes), ou se o teste novo nao for visto vermelho antes de verde.

## Busca de duplicata

Lendo `research/tarefas/T-317/outbox/resultado.md` secao 6 e a lista de OP-1034..OP-1040 em `research/projecoes/fila-oportunidades.md`: nenhuma OP trata de rodar o TAP na transicao `concluida`. Busca por texto nao feita com `busca-literal.js` com controle positivo; afirmacao de ausencia nao sustentada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
