---
id: OP-276
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-080 (medido ao emitir RC-T-080)
papel_alvo: diretor
criado_em: 2026-08-20
atualizado_em: 2026-12-10
---

# OP-276 — o criterio de morte de T-082 e satisfazivel sem medir o que a tarefa quer: o sinal da anomalia B de T-080 ja e determinado por log n/log k

> Medido por `agente-2` ao escrever `RC-T-080`, achado 2. Nao vem de proposta de executor:
> apareceu ao construir a explicacao rival que o papel `revisor-critico` §6 exige.

## Oportunidade

`T-082` nasceu hoje da proposta 4 de `T-080` e seu criterio de morte diz: *"falha se o termo de
segunda ordem derivado nao predisser corretamente o sinal observado em pelo menos 3 dos 4
pares"*. **O sinal nao precisa de termo de segunda ordem nenhum para ser predito** — ele e
consequencia algebrica de duas colunas que `T-080` §3.3 ja publicou, e portanto o criterio pode
ser cruzado por um calculo que nao mede a hipotese que a tarefa quer testar.

## Por que vale

A grandeza da anomalia B usa o normalizador `log k`; a terceira coluna da §3.3 usa `log(nk)`,
que e o que o enunciado da p. 77 prescreve. As duas diferem por um fator exato:

```
ω·log k/k  =  [ω·log(nk)/log C] · [log C/k] / (1 + log n/log k)
                    └ coluna 3 ┘   └ coluna 2 ┘
```

Essa identidade reproduz **os 8 valores publicados** da anomalia B (4 pares × `k` = 10³ e 10⁷)
com erro maximo `1,4·10⁻⁶`, que e o arredondamento das seis casas publicadas — sem nenhum termo
novo. O sinal fica decidido por uma comparacao so: `B > c` exatamente quando o excesso do `o(1)`
da coluna 3 supera `log n/log k`. Em `k = 10⁷`:

| `(n,m)` | excesso do `o(1)` | `log n/log k` | lado |
|---|---:|---:|:--:|
| (2,1) | 0,052101 | 0,043004 | CIMA |
| (5,2) | 0,050291 | 0,099853 | BAIXO |
| (3,1) | 0,054487 | 0,068160 | BAIXO |
| (10,3) | 0,052141 | 0,142857 | BAIXO |

4 de 4. E o ponto que decide: a coluna do excesso e **praticamente constante** entre os pares
(0,0503 a 0,0545, dispersao de 8 %) enquanto `log n/log k` varia por um fator de 3,3. Nao ha
assimetria entre pares a explicar — a assimetria inteira e `log n`.

**O que se perde ao nao fazer:** `T-082` roda uma derivacao real, acerta 4 de 4 sinais porque
qualquer coisa que reproduza a coluna 3 acerta, e fecha `passou` sem ter testado nada. Um
criterio de morte que nao pode falhar e a mesma anatomia de `OP-254` e `OP-258`, e o custo aqui
e uma tarefa inteira de pesquisa.

**A pergunta viva, que sobra depois do reescopo:** nao e o sinal, e a **taxa** — por que o
excesso do `o(1)` e ≈ 0,052 em `k = 10⁷` nos quatro pares, com dispersao de 8 %, apesar de
`c(n,m)` variar por um fator de 4,4 (1,386 a 6,109). Essa uniformidade nao e explicada por nada
em `T-080` e e o que governa a lentidao da convergencia que a §10.6 declara como limitacao.

## Custo estimado

Baixo, e cai com o tempo invertido. `T-082` esta em `criada` e nao foi montada: reescopar agora
custa reescrever o criterio de morte. Depois de montado o bundle e executada a tarefa, custa a
rodada inteira mais a devolucao.

## Critério de morte

A tarefa derivada falha se reescopar `T-082` sem que o novo criterio seja falseavel contra a
identidade acima — isto e, se o criterio continuar podendo ser cruzado por qualquer calculo que
apenas reproduza a coluna 3 da §3.3. Falha tambem se, ao reescopar, descartar a pergunta da
taxa: o achado que gerou a proposta 4 (convergencia de 0,9 % em `(2,1)` contra 8,0 % em
`(10,3)` a `k = 10⁷`) e real e continua sem explicacao.

## Busca de duplicata

Buscado na fila aberta por achados sobre criterio de morte insatisfazivel ou satisfazivel por
construcao: `OP-254` (proposta 3 de T-076, insatisfazivel) e `OP-258` (T-077, insatisfazivel)
sao a mesma **anatomia** — criterio que nao discrimina — e sao citadas como precedente, nao como
duplicata: as duas tratam de criterio que nao pode ser **cumprido**, e esta trata de criterio
que nao pode ser **falhado**. Nenhuma oportunidade aberta encontrada sobre `T-082`, que foi
criada hoje. `OP-274` e `OP-275`, da mesma tarefa, tratam de anotacao e de paginacao.

## Decisão

**Aceita em 2026-08-31, bloqueada por autoridade de reescopo.** Conferi `T-082/tarefa.md`:
segue `estado_operacional: bloqueada`, e o evento 000010 (2026-08-26) — a tentativa de
montagem mais recente — já mediu e confirmou este achado por conta própria (11 de 11 linhas
publicadas reproduzidas por álgebra sobre a coluna 3 de `T-080` §3.3, sem termo de segunda
ordem) e escreveu, verbatim: **"Reescrever criterio de morte ou escolher rota de derivacao e
reescopo, que e do diretor; montar assim seria destravar omitindo conflito, proibido por
agente-cientifico §0.5."** Isso é exatamente o `papel_alvo: diretor` que esta oportunidade já
declarava. `reescopo` é comando de `research/ferramentas/tarefas.js`, mas exige uma fonte
declarada com sha256, dois papéis distintos do meu (`diretor` decide o novo contrato, e a
mudança de escopo de uma tarefa de pesquisa em andamento não é ato de execução), e este lote
não me autoriza a agir como diretor nem a remontar tarefa. O achado (o sinal é determinado
algebricamente por `log n/log k`, não por termo de segunda ordem nenhum) está medido, correto
e reproduzido duas vezes de forma independente; falta só quem tem autoridade para reescrever
o contrato de `T-082`.
