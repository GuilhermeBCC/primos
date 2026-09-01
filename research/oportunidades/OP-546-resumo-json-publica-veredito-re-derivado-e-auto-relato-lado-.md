---
id: OP-546
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: RC-PROP-LINGUAGEM-ASERCAO, oportunidade 3
papel_alvo: diretor
criado_em: 2026-08-31
medido_em:
  - research/ferramentas/harness/motor.py@b19390bdc984
atualizado_em: 2026-08-31
---

# OP-546 — resumo.json publica veredito re-derivado e auto-relato lado a lado sem dizer qual e qual

## Oportunidade

O `resumo.json` carrega hoje tres campos de veredito com a mesma aparencia e **duas naturezas
diferentes**, e nada no artefato diz qual e qual.

## Por que vale

`research/ferramentas/harness/motor.py`, no `main()`:

```
:528   citacoes = conferir_citacoes(metodos)      # T-135  — na PORTA
:530   numeros  = conferir_numeros(...)           # T-138  — camada 1
:538   rel      = busca(...)                      # o motor
:539   codigo, veredito = audita(prob, rel)       # auditor, em SUBPROCESSO

:548   r["auditor"]  = {codigo, veredito}
:551   r["citacoes"] = citacoes
:552   r["numeros"]  = numeros
```

As duas naturezas:

| campo | quem produz | quem confere |
|---|---|---|
| `auditor` | o auditor independente | re-derivado do spec e do relatorio, em subprocesso |
| `citacoes` | o proprio driver | **ninguem** |
| `numeros` | o proprio driver | **ninguem** |

`audita()` recebe **apenas** `spec.json` e `report.json` — o comentario da funcao e explicito
sobre por que e subprocesso e nao import. As conferencias da porta leem o **disco**, que o
auditor nao ve. Logo elas sao auto-relato do driver, no sentido estrito: verdadeiras, uteis, e
**nao verificadas por ninguem que possa discordar**.

O comentario de `:549` diz *"o veredito CARREGA o fato: um `plan_found` que nao diz que as
citacoes foram conferidas nao vale mais que o de ontem"* — o que esta certo e e a razao de os
campos estarem juntos. O que falta e a outra metade da frase: **conferido pelo driver nao e o
mesmo que conferido pelo auditor.**

**Por que agora, e por que isto e `registro` e nao `defeito`.** Nada esta errado hoje. Mas
`PROP-LINGUAGEM-ASERCAO` propoe acrescentar um **quarto** veredito (`verdadeiro`/`falso`), que
tambem le disco e tambem ficaria fora do alcance do auditor. Nomear a distincao antes de
acrescentar o terceiro campo do mesmo tipo custa uma linha; depois custa uma migracao.

**O idioma ja existe no acervo irmao.** `descobrir-algo-novo` chama isso de *fronteira honesta*
e aplica a instrumentacao de custo: tempo de relogio e contagem de operacoes ficam **fora** do
relatorio auditavel porque o auditor nao tem como reconferi-los, e vao para um artefato de
metricas separado, com um teste que congela o conjunto de chaves do relatorio para a fronteira
nao ser cruzada por descuido.

## Custo estimado

Um campo por veredito dizendo sua natureza — `verificado_por: "auditor" | "driver"` — ou uma
separacao estrutural em dois blocos no `resumo.json`. E registro, nao conserto: nenhum numero
muda, nenhum veredito se move.

Nao decidido aqui: se a distincao vira **teste** (o equivalente ao que congela as chaves no
projeto irmao) ou fica so no formato. O teste e o que impede a fronteira de ser cruzada por
descuido; o formato sozinho e prosa, e este repositorio ja mediu que prosa nao segura — dez das
doze falhas registradas no `GUIA` embarcaram apesar de guia escrito.

## Critério de morte

Morre se for medido que um leitor do `resumo.json` distingue as duas naturezas sem consultar o
codigo do `motor.py` — isto e, se a distincao ja estiver legivel no artefato e este documento
estiver descrevendo um problema que nao existe.

## Busca de duplicata

Buscado por `resumo\.json|auto-relato|autorrelato` e por `fronteira honesta`:

- **`OP-536`** (aberta): *"conferir existencia da citacao nao confere sentido, e esse degrau nao
  tem dono"*. **Vizinha**, e sobre o mesmo campo `citacoes` — mas mede o que a conferencia NAO
  alcanca; esta mede que o artefato nao diz quem conferiu. Complementares: resolver aquela sem
  esta deixaria um degrau novo com a mesma ambiguidade de natureza;
- **`OP-544`** (aberta, mesma origem): poder discriminante do avaliador. E o conteudo de um
  veredito futuro; esta e a rotulagem dos que ja existem.

Nenhuma nomeia a distincao entre re-derivado e auto-relato. Nao e duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. -->
