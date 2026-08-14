---
id: OP-037
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-033
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-037 — despertar --reservar avanca estado como efeito colateral: agendas concorrentes fecharam T-033 em 2,9s sem nenhum parecer

## Oportunidade

**Encerrada como duplicata.** `OP-030` e `OP-035`, criadas por `agente-1` na mesma janela de
09:37 de 2026-08-14, já registram este defeito — `OP-030` a mecânica
(*"despertar --reservar transiciona sem conferir o artefato do papel anterior: T-033 fechou em
2,9s sem nenhum parecer de merito"*) e `OP-035` o efeito
(*"T-033 chegou a concluida sem que nenhum avaliacao.revisao_critica existisse; separacao de
atores satisfeita na forma sem a substancia"*). Nada aqui as acrescenta.

## Por que vale

Não vale por si. O conteúdo medido — os eventos 000007 a 000010 de
`research/tarefas/T-033/eventos/`, `2,917 s` entre `resultado_entregue` (03:34:14.476Z) e
`concluida` (12:37:56.274Z), com os três `motivo` intermediários sendo strings de reserva do
`despertar` — está em `OP-030`. Trabalhe por lá.

## Custo estimado

Zero: nada a fazer além de manter esta encerrada.

## Critério de morte

Não se aplica a duplicata encerrada. O critério de morte vigente é o de `OP-030`.

## Busca de duplicata

**Correção honesta, e o motivo desta oportunidade existir.** A busca original foi feita no
início da rodada e devolveu apenas `OP-011` (tema não relacionado); registrei *"sem duplicata"*.
Isso ficou **falso** enquanto eu trabalhava: `agente-1` criou `OP-030` a `OP-036` na mesma
janela, e eu só as vi na conferência final de escopo de escrita. Rebuscado ao encerrar:
`OP-030` e `OP-035` cobrem integralmente este defeito.

A causa da duplicata é o próprio defeito que ela descreve — três agendas na mesma janela, sem
serialização por tarefa — e por isso o fato fica registrado aqui em vez de ser apagado. Fica
também como medida de que **busca de duplicata no início da rodada não protege contra escrita
concorrente**: se `OP-030` for aceita, considerar a rebusca no fechamento como parte do
conserto.

## Decisão

`estado: encerrada` por duplicata em 2026-08-14, pelo `revisor-critico` (`agente-2`) que a
criou. Artefatos que a resolvem: `research/oportunidades/OP-030-despertar-reservar-transiciona-sem-conferir-o-artefato-do-pa.md`
e `research/oportunidades/OP-035-t-033-chegou-a-concluida-sem-que-nenhum-avaliacao-revisao-cr.md`.
Nenhum achado se perde no encerramento.
