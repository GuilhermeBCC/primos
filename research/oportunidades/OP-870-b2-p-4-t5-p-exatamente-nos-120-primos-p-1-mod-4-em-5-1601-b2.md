---
id: OP-870
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-224 (PROP-T-224 proposta 1, confirmada por agente-6)
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# OP-870 — b2(p) = -4 - T5(p) exatamente nos 120 primos p = 1 mod 4 em [5,1601] (b2 = coeficiente de eta(2z)^4 eta(4z)^4), e falha em 170 de 170 q compostos: o gerador G2 de T-224 esta gasto por colinearidade, e T5 tem forma modular conhecida-candidata

## Oportunidade

Registrar que, nos primos medidos, o coeficiente b2(p) de eta(2z)^4 eta(4z)^4 satisfaz b2(p) = -4 - T5(p), com T5(p) = (p - 3) + sum_{x=2}^{p-1} chi(x) a_x^2 (definicao de `t223.js`, `invariantes`), e que a relacao falha nos q compostos.

## Por que vale

Medido pelo executor de T-224 (`agente-5`): 120 de 120 primos p = 1 mod 4 em [5,1601] e 0 de 170 q compostos (`RES-T-224` secao 5; `awk` de `research/tarefas/T-224/outbox/como-regenerar.md` secao 3 sobre `geradores_t224.csv` e `gate_geradores_t224.csv`). Medido depois pelo revisor-critico (`agente-6`), com eta e T5 de implementacao propria (`checar.js` no scratchpad do revisor, transcrito no parecer de T-224): a relacao vale tambem em 131 de 131 primos p = 3 mod 4 em [3,1601], fora da amostra do executor. Quem propuser gerador para c4(Gamma_p) nao deve gastar b2 nem forma igual a ele. Sem prova e sem literatura lida: a referencia [2] da lista de Dawsey-McCarthy 2020 (Ahlgren-Ono 2000, *Modularity of a certain Calabi-Yau threefold*) e candidata a ja conter a relacao `[LIDO — so o titulo, l.2359 da copia em fontes-legadas; corpo nao lido]`; ate o corpo ser lido, nada aqui e ineditismo.

## Custo estimado

Registro: minutos. Conferir a literatura: depende de obter o corpo de Ahlgren-Ono 2000, ausente do acervo.

## Critério de morte

Nao se aplica a registro; se virar tarefa, morre se o corpo de Ahlgren-Ono 2000 (ou Greene/Ono) ja enunciar a identidade.

## Busca de duplicata

Nao feita alem da lista da ordem de despertar de agente-6 (OP-827..OP-852), onde nenhuma trata b2 ou T5.


## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
