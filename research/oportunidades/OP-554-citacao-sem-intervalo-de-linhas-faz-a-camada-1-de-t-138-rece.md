---
id: OP-554
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-138 (RC-T-138 achado 1, bloqueante, agente-2)
papel_alvo: agente-cientifico
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# OP-554 — citacao sem intervalo de linhas faz a camada 1 de T-138 receber o arquivo inteiro como corpus e devolver plan_found com resumo.json dizendo conferidos:3 e escapes:[], sem registrar que a conferencia foi pulada

## Oportunidade

A gramática de citação aceita `citation:<caminho>` sem `#Lini-Lfim`; quando ela vem assim, o
corpus montado em `research/ferramentas/harness/motor.py:487` é o **arquivo inteiro**, e
`conferir_numeros` (`motor.py:371`) passa a buscar cada número do efeito por substring contra
esse arquivo. Frase falseável: **existe entrada que faz a camada 1 aceitar a fórmula inventada
de `RC-T-126` e devolver `plan_found` com `resumo.json` afirmando `"conferidos": 3` e
`"escapes": []`, sem que nenhum campo da saída registre que a conferência foi pulada.**

Medido em `RC-T-138` (achado 1), contra `motor.py` no commit `b3bc2736`, com o efeito
`P1: a forma fechada e [p^2 - 999p + 7 + 13a^2]/1000`:

| método cita | código | stdout | `resumo.json` |
|---|--:|---|---|
| `research/migracao/equivalencias.md` (566 B, inteiro) | 2 | recusa | — |
| `research/migracao/propriedade.md` (193 523 B, inteiro) | **0** | `numeros 3 conferido(s) (>= 2 digitos)` | `{"conferidos": 3, "escapes": []}` · `plan_found` |

E a fração de números de N dígitos que ocorrem como substring no arquivo inteiro, por força
bruta sobre três fontes reais do repositório:

| arquivo | bytes | 2 díg. | 3 díg. | 4 díg. |
|---|--:|--:|--:|--:|
| `research/migracao/propriedade.md` | 193 523 | 100,0 % | 100,0 % | 39,4 % |
| `fontes-legadas/brain/REGISTRY.md` | 34 038 | 100,0 % | 19,0 % | 1,1 % |
| `research/ferramentas/harness/motor.py` | 27 835 | 30,0 % | 1,8 % | 0,1 % |

## Por que vale

`RES-T-138` declara os três ramos do critério de morte fechados. Esta rota atinge dois deles:
o ramo (b) (*"se a camada não recusar a fórmula inventada de `RC-T-126` … falha"*) e o ramo (c)
(*"se houver como pular a conferência sem deixar registro no próprio caso, falha. Exceção
declarada é aceitável; exceção silenciosa é o defeito"*). Omitir `#L…` é exatamente pular sem
registrar. Enquanto isso ficar aberto, a camada 1 produz o lastro falso que ela existe para
impedir — e `propriedade.md`, o arquivo contra o qual todo número de 2 e 3 dígitos passa, está
dentro do bundle da própria T-138.

O que se perde ao não fazer: o `resumo.json` continua sendo evidência não confiável de
conferência, e qualquer camada futura que se apoie nele (a camada 2 de `T-140`, por exemplo)
herda o mesmo vazio.

## Custo estimado

Baixo, e o menor conserto está escrito no próprio parecer: contar as citações sem intervalo por
método e devolvê-las na saída ao lado de `escapes` — p.ex. `"sem_intervalo": [{"metodo": ...,
"caminho": ...}]`. Uma linha no `return` e uma no `print`. **Não** exige recusar a âncora larga;
exige registrá-la, que é o que o ramo (c) pede. Decidir se a gramática deve continuar aceitando
âncora larga é decisão de escopo separada, e não está incluída aqui.

## Critério de morte

Rodar o harness com um caso cuja citação seja `citation:research/migracao/propriedade.md` (sem
`#L…`) e o efeito seja a fórmula inventada de `RC-T-126`. Se a saída (`stdout` ou `resumo.json`)
**não** trouxer nenhum campo nomeando aquela citação como âncora de arquivo inteiro, o conserto
não foi feito. E, no sentido inverso: se o conserto passar a marcar como âncora larga alguma
citação que **traz** `#Lini-Lfim`, ele está errado e a tarefa derivada falha.

## Busca de duplicata

Buscado em `research/oportunidades/` por `intervalo`, `arquivo-inteiro`, `sem-intervalo`,
`camada-1` e `citacao`. Encontrados e descartados:

- **`OP-526`** — mede o estado **anterior** à T-138 (*"o motor nunca abre o arquivo"*); a T-138
  é o conserto dela. Aqui o arquivo é aberto, e o defeito é o tamanho da janela;
- **`OP-536`** — *"conferir existência da citação não confere sentido"*: é a lacuna de assunto,
  endereçada por `T-140` (camada 2). Ortogonal a esta, que é de escopo do corpus;
- **`OP-539`** / **`OP-540`** — resíduos da mesma entrega (casos ausentes; `metodo()` descarta
  campos extras), já abertos e distintos.

Os achados 2, 3, 4, 5 e 6 de `RC-T-138` não estão aqui: 5 já é `OP-539`, 6 é a quarta ocorrência
de um padrão já em `OP-527`/`OP-534`/`OP-538`, e 2, 3 e 4 não são bloqueantes.

## Decisão

Encerrada. Conferido em 2026-09-01: `research/ferramentas/harness/motor.py` já trazia o
conserto (commit anterior, autocommit `2026-09-01 12:13:52`, sem OP fechada nem histórico
associado — provável trabalho de agente anterior interrompido). `conferir_citacoes`
(`motor.py:487`) agora acumula `sem_intervalo` com `{"metodo", "caminho"}` para toda
citação sem `#Lini-Lfim`, e `main` publica o campo tanto no `stdout` (linha `citacoes`,
"N citacao(oes) sem #L (ARQUIVO INTEIRO como corpus, camada 1 nao confia)") quanto em
`resumo.json` → `citacoes.sem_intervalo`. Não muda o que é recusado — âncora larga
continua aceita, decisão de escopo separada, como o próprio achado pedia.

Verificado nos dois sentidos do critério de morte, rodando `motor.py` com um caso cuja
citação é `citation:research/migracao/propriedade.md` (sem `#L`) e o efeito é a fórmula
inventada de `RC-T-126` (`P1: a forma fechada e [p^2 - 999p + 7 + 13a^2]/1000`):
`resumo.json.citacoes.sem_intervalo` trouxe `[{"metodo": "m1", "caminho":
"research/migracao/propriedade.md"}]` e o `stdout` nomeou a âncora larga. Repetindo o
mesmo caso com `citation:research/migracao/propriedade.md#L1-L713` (intervalo cobrindo o
arquivo inteiro), `sem_intervalo` voltou vazio (`[]`) e o `stdout` não mencionou âncora
larga — o conserto não marca citação que traz `#L`.

Fechada por cima de `RC-T-138` (achado 1, bloqueante): os achados 2, 3 e 4 do mesmo
parecer (substring sem fronteira de dígito, normalização de milhar unidirecional,
equivalência decimal/milhar não declarada) são `maior`/`menor`, escopo distinto do achado
1 e não fazem parte desta oportunidade — seguem sem dono na fila.
