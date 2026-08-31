---
id: OP-415
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-101 (RC-T-101-r2, secao "Explicação rival")
papel_alvo: revisor-critico
medido_em:
  - research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js@d9ece5fe9ed8
criado_em: 2026-08-25
atualizado_em: 2026-08-31
---

# OP-415 — o veredito do gate de T-101 e matching.length > 0: basta uma das representacoes (a,b) bater, e nos tres q de representacao multipla (25,169,289) isso da duas chances por corpo, sem exigir convencao consistente entre corpos

## Oportunidade

O gate aceita a candidata quando **alguma** representacao `(a,b)` reproduz a contagem, e a
discriminacao entre representacoes que `OP-350` usa como evidencia de conteudo aritmetico
existe em `c_4` mas **nao** em `c_3`.

## Por que vale

Em `gate-tautologia-cli.js:255` o veredito por corpo e `matching.length > 0`: qualquer
representacao que bata basta. Medi a saida de `--regression` do artefato entregue em
2026-08-25 (sha256 `d9ece5fe...bcc8d443`) e as duas candidatas se comportam de modo
diferente exatamente nos tres corpos com duas representacoes:

| q | reps | `c_3`: valores das reps | `match` | `c_4`: valores das reps | `match` |
|---:|---:|---|---:|---|---:|
| 25 | 2 | 250 e 250 | **2** | 100 e 75 (alvo 75) | 1 |
| 169 | 2 | 97006 e 97006 | **2** | 473200 e 462553 (alvo 462553) | 1 |
| 289 | 2 | 492456 e 492456 | **2** | 4248300 e 4234428 (alvo 4234428) | 1 |

`OP-350` argumenta que "so a nao-trivial bate com a contagem verdadeira, em 3 de 3" e conclui
que isso e evidencia de mais conteudo aritmetico, nao de menos. A medicao confirma esse
argumento **para `c_4`**. Para `c_3` as duas representacoes devolvem o mesmo valor, entao
nada e discriminado ali — e o gate, que aceita por `match > 0`, nao registra a diferenca
entre os dois casos. Nao e duplicata de `OP-350`: aquela e sobre o ramo (d) do criterio de
morte, esta e sobre a regra de aceitacao do instrumento.

Ao nao consertar, o instrumento continua dando duas chances por corpo a qualquer candidata
futura nos tres `q` multiplos, e a evidencia de discriminacao — que e o ponto forte de
`OP-350` — fica invisivel na saida, porque `match=1` e `match=2` levam ao mesmo veredito.

## Custo estimado

Baixo, e sem pesquisa nova: a saida ja imprime `match=<n>` por corpo. Basta decidir e
declarar a semantica (relatar `match` na linha de veredito, ou exigir consistencia de
convencao entre corpos) e acrescentar a regressao correspondente. Nao toca contagem nenhuma.

## Critério de morte

A tarefa derivada falha se, depois da mudanca, (a) as oito contagens ou os tres casos de
representacao multipla da `T-101` deixarem de reproduzir com igualdade inteira exata, ou
(b) a candidata publicada de `c_4` deixar de ser aceita — ela e o caso em que so a
representacao nao trivial bate, e uma regra mais estrita nao pode mata-la.

## Busca de duplicata

`grep -ril "representacao multipla|matching.length|gate-tautologia"` em
`research/oportunidades` devolveu `OP-350` e este registro. Li `OP-350` inteira: ela mede os
mesmos tres corpos, mas o alvo dela e o ramo (d) do criterio de morte, e a conclusao dela
depende da discriminacao que este registro mede como parcial. Sao registros distintos e
relacionados, nao duplicados. `OP-355` e sobre a interface `name`/`target`, ja consertada.

## Decisão

**Encerrada em 2026-08-31, sem pesquisa nova.** A semantica existencial foi preservada e
declarada no instrumento: cada `q` exige ao menos uma representacao correspondente, enquanto
o perfil completo aparece no resumo `match/reps`. Exigir todas as representacoes violaria o
criterio de morte ao rejeitar a candidata publicada de `c4`.

`node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --regression` terminou com
codigo `0` e imprimiu `controle_semantica_existencial ... estado=PASSOU`, fixando
`q=25,169,289`, `c3=2/2` e `c4=1/2`. O teste focado
`node --test --test-name-pattern="OP-415/OP-416" research/testes/operacao.test.js` passou.
