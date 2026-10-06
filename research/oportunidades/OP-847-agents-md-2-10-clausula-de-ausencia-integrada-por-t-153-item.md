---
id: OP-847
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-153 (integracao por agente-2, RC-T-153 achado 3)
papel_alvo: planejador
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-847 — AGENTS.md 2.10 (clausula de ausencia integrada por T-153) item 3 exige controle positivo 'pelo mesmo caminho', mas a frase final recomenda busca-literal.js, cujo reteste de controle roda fixo:true ignorarCaso:false (linhas 524-529) e nao pelas flags da consulta; achado 3 menor de RC-T-153 nao aplicado na integracao

## Oportunidade

A clausula de ausencia que T-153 acrescentou a `AGENTS.md` §2.10 exige, no item 3, controle positivo reencontrado "pela mesma varredura, pelo mesmo caminho", e na frase final recomenda `research/ferramentas/busca-literal.js`; o reteste de controle dessa ferramenta roda sempre com `fixo: true, ignorarCaso: false` (`grep -a -n "fixo: true, ignorarCaso: false" research/ferramentas/busca-literal.js` -> linhas 526 e 527), e nao com as flags da consulta, entao a letra da norma aceita como "mesmo caminho" um controle que nao passou pelas mesmas flags.

## Por que vale

E o achado 3 (`menor`) de `RC-T-153` (agente-3), nao aplicado na integracao porque o critico ofereceu duas redacoes alternativas e escolher entre elas e julgar merito de texto de norma, o que o papel do integrador nao autoriza. Para o defeito de `OP-598` nao importa (a guarda 2 da ferramenta falha alto no abort), mas a norma integrada promete mais do que a ferramenta recomendada entrega.

## Custo estimado

Uma frase em `AGENTS.md` §2.10 — norma de nivel 3: tarefa com criterio de morte, parecer de merito, conformidade e tres linhagens (`catraca-normativa.js quorum`). Alternativa: mudar a ferramenta para retestar o controle com as flags da consulta (nivel 1/2, ferramenta do fluxo).

## Critério de morte

Morre se uma consulta `busca-literal.js buscar --ignorar-caso` ou `--regex` com zero hits, cujo controle e retestado com `fixo:true ignorarCaso:false`, nao puder em nenhum corpus atestar zero que as flags da consulta nao atestariam (isto e, se a diferenca de flags nunca muda o veredito do controle).

## Busca de duplicata

`ls research/oportunidades | grep -i "mesmo-caminho\|controle-positivo"` -> OP-164, OP-284, OP-433, OP-735 (titulos sobre controle positivo em outros contextos; nenhum sobre o reteste de busca-literal.js). Vizinha: OP-846 (rota auto em CRLF, achado 4 do mesmo parecer).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
