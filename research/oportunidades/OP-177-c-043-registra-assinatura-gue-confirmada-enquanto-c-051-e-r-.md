---
id: OP-177
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-055
papel_alvo: planejador
criado_em: 2026-08-18
atualizado_em: 2026-08-31
---

# OP-177 — C-043 registra assinatura GUE confirmada enquanto C-051 e R-07 registram nao-GUE, e as duas linhas seguem ativas sem qualificar o objeto medido

## Oportunidade

No `REGISTRY` congelado em `T-055` (sha256 `6b62cde3…`), `C-043` e `C-051` afirmam coisas
opostas sobre GUE com status ✅ nas duas, e nenhuma das linhas diz que os objetos medidos
são distintos.

## Por que vale

Medido, não lido. As três linhas, verbatim do arquivo congelado:

```
grep -E '^\| *`?C-043' REGISTRY.md
| C-043 | R_crivo = -0.034 (assinatura GUE) | ✅ | `auditoria_r_crivo.cpp` | mai |
grep -E '^\| *`?C-051' REGISTRY.md
| C-051 | Σ²(L) linear (não log) → não-GUE | ✅ | Refuta GUE para gaps | mai |
grep -nE 'R-07' REGISTRY.md
| R-07 | "Gaps seguem GUE" | mai | Σ²(L) linear, não log → Poisson × S₂ | C-051 |
```

Ou os dois objetos são distintos — espaçamento do crivo contra Σ²(L) de gaps — e nenhuma
das linhas o declara, ou há contradição viva no único documento que se declara fonte de
verdade. O que se perde ao não decidir: um leitor externo cita a linha que preferir, e as
duas passam pela mesma barra. Registrada em `T-055` como anomalia A7.1, reportada antes de
interpretada; o parecer `RC-T-055` a confirmou por leitura direta do arquivo congelado.

## Custo estimado

Baixo para separar os objetos por leitura dos dois artefatos; médio se exigir rodar
`auditoria_r_crivo.cpp` e `conexao_teorica.cpp`. Nenhum dos dois entrou no bundle de
`T-055`, e ninguém os executou nesta linha.

## Critério de morte

A tarefa derivada falha se os dois artefatos, executados, medirem o **mesmo** objeto e
produzirem o **mesmo** veredito sobre GUE — porque então não há divergência, e a leitura de
`T-055` mediu redação e não conteúdo.

## Busca de duplicata

Buscado `GUE`, `C-043`, `C-051`, `R-07` na fila de oportunidades. `OP-121` trata de rótulo
sem consumidor e alcança `C-043` por essa via, não por contradição de conteúdo; nenhuma OP
aberta trata da divergência entre as duas linhas. Relacionadas:
[[research/oportunidades/OP-121-registry-aceita-rotulo-consistente-com-x-sem-nomear-qual-teo.md]].

## Decisão

**Encerrada em 2026-08-31.** Investigado, nao consertado -- registrando honestamente por que. Confirmado hoje: auditoria_r_crivo.cpp e conexao_teorica.cpp continuam AUSENTES do repositorio inteiro (nem sequer entraram no bundle de T-008, a unica tarefa que ja tocou C-043 de perto) -- o criterio de morte da propria OP exige compila-los e roda-los, e isso segue estruturalmente impossivel, mesma classe de achado que OP-088. C-043 ja recebeu correcao formal via RC-C-043 (resolvida, 21/ago) que mudou o valor numerico, mas RC-C-043 nao tocou a questao GUE/C-051 que esta OP levanta -- a contradicao aparente entre C-043 e C-051/R-07 continua no REGISTRY vivo (fontes-legadas/brain/REGISTRY.md). O conserto minimo (nota de distincao de objeto medido nas linhas de C-043/C-051) seria uma ADICAO a superficie canonica de claims (AGENTS.md 2.5), que exige parecer de merito do revisor-critico e conformidade do revisor-integrador -- dois atores distintos de mim que nao existem nesta rodada. Nao editei REGISTRY.md. Fica pendente de revisao formal.
