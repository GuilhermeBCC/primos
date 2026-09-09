---
id: OP-691
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: DEC-011, licao 1 (prova formal)
papel_alvo: planejador
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# OP-691 — piloto de prova formal em Lean 4 das formulas exatas c3 e c4 de cliques do grafo de Paley: a condicao 1 da barra ja admite prova formal completa e nenhum claim do acervo a usa

## Oportunidade

**Enunciado falseável:** as fórmulas exatas de contagem de 3-cliques (`c3`) e 4-cliques (`c4`)
do grafo de Paley `P_p`, que a raiz de `research/labs/sato-tate-vertical-cliques/` carrega como
R3 com auditoria independente, podem ser **enunciadas e provadas em Lean 4 sobre Mathlib com zero
`sorry`**, e o par `arquivo .lean` + `lake build` satisfaz a condição 1 de `AGENTS.md` §2.5 na
modalidade *"prova formal completa"* — modalidade que a barra admite desde que existe e que
**nenhum** claim do acervo usa. Falsifica-se de duas formas: a formalização não fecha dentro do
orçamento da §Custo, ou o enunciado exato exigido pelo Lean revela hipótese que o claim não
escreve (e isso não mata a oportunidade — é o achado dela, ver §Critério de morte).

Este é um **piloto**, não uma norma: ele não torna Lean obrigatório para nada. Mede se a
modalidade "prova formal completa" é atingível por este fluxo, com que custo, e o que ela pega
que o gate de tautologia não pega.

## Por que vale

**Alinhamento à diretriz 1 (`DEC-009` §7):** a pesquisa que fica mais confiável é o carro-chefe.
`c3`/`c4` são a base da escada de Paley; `c5`/`c6`/`W3` herdam delas, e `c6`/`W3` é a fronteira
declarada do lab. Prova formal na base é o que separa "fórmula exata que bateu em 35 primos" de
teorema — e o papel `revisor-critico.md` §3 registra, verbatim, o que a diferença já custou:

> Custou um R3: uma "fórmula exata" com erro absoluto zero em 35 primos, incluindo 5 predições
> cegas out-of-sample, era uma identidade em `Z[p]`.

O gate de tautologia (§3 do mesmo papel) pega esse erro **depois**, avaliando em `p` não-primo.
Lean pega **antes**, por construção: para enunciar `c3(p)` é preciso escrever `p.Prime` e
`p % 4 = 1` no tipo do teorema, e uma identidade polinomial vazia não fecha contra `ZMod p` com
caractere de Legendre — ela só fecha em `Z[p]`. É a mesma proteção, movida da auditoria para o
enunciado.

**A régua externa mudou em 2026-09-08, e é medida em `DEC-011` §3:** as duas provas de blow-up
anunciadas naquela semana (OpenAI para Navier–Stokes forçado; Alpöge–Buckmaster para IPM,
Boussinesq e Euler 3D) foram entregues **com formalização em Lean**, e é a formalização que
sustentou a prioridade de Alpöge–Buckmaster quando o anúncio deles foi ultrapassado em 12 horas.
`DEC-011` retém a publicação até um problema do milênio resolvido; quando ela liberar, prova
formal é o que a comunidade e o Clay Mathematics Institute vão pedir primeiro, e o projeto não
tem uma linha de Lean.

**O que se perde ao não fazer:** a condição 1 da barra continua satisfeita, para teoremas, por
"script + comando + saída" — que regenera **números**, não a **prova**. Um claim de fórmula
exata fica sustentado por auditoria humana e por um gate que só corre quando alguém lembra de
correr.

**Medido em 2026-09-09, a partir da raiz do repositório:**

```sh
grep -n "prova formal" AGENTS.md
# 81: 1. **artefato regenerável** — script + comando + saída, prova formal completa, ou fonte

grep -rli "lean 4\|lean4\|mathlib" research/labs research/governanca research/evidencias research/MANIFESTO.md AGENTS.md | wc -l
# 0

which lean lake elan
# nenhum dos três no PATH
```

## Custo estimado

**Médio, e o que o torna caro é o ambiente, não a matemática de `c3`.**

- **Ambiente:** `elan` + Lean 4 + Mathlib nesta máquina (Windows 11). O cache de Mathlib
  (`lake exe cache get`) é de gigabytes, e nenhum ator do fluxo tem trilha de Lean registrada.
  Ordem de grandeza: um dia de tarefa de plataforma só para `lake build` de um projeto mínimo
  passar;
- **`c3` [juízo]:** o grafo de Paley entra como `SimpleGraph (ZMod p)` com adjacência pelo
  símbolo de Legendre (`legendreSym`, já em Mathlib); contar triângulos reduz a uma soma de
  caracteres quadráticos de segunda ordem, que Mathlib cobre pela maquinaria de somas de Gauss.
  Dias de tarefa, não semanas;
- **`c4` [juízo]:** a fórmula de Evans–Pulham–Sheehan (1981) depende da representação
  `p = a² + b²`, isto é, de somas de Jacobi de caracteres de ordem 4. Mathlib tem somas de Jacobi,
  mas a avaliação específica é trabalho novo. Semanas. É por isso que o piloto mínimo é `c3`, e
  `c4` é a segunda etapa condicionada ao `c3` fechar.

O custo de **não** fazer não é zero: cada claim de fórmula exata que subir daqui para a frente
paga de novo a auditoria humana que a prova formal amortizaria.

## Critério de morte

Três medições, e cada uma mata uma coisa diferente:

1. **Morre por infraestrutura:** um projeto Lean 4 mínimo com dependência de Mathlib não completa
   `lake build` nesta máquina depois de uma tarefa de plataforma inteira. Desfecho: a
   oportunidade vira `registro` ("Lean não é atingível neste ambiente") e não pesquisa;
2. **Morre por custo:** com o ambiente de pé, `c3` não chega a zero `sorry` em **três rodadas** de
   tarefa de pesquisa. Desfecho: registrar onde travou (que lema de Mathlib faltou), e parar;
3. **Não morre — é o achado:** o enunciado exato exigido pelo Lean revela hipótese que o claim de
   `c3`/`c4` não declara (paridade de `p`, sinal de `a`, escolha de raiz de `−1`). Isso **não**
   descarta a oportunidade; abre oportunidade de `registro` contra o claim afetado, com o
   enunciado corrigido. Um piloto que só acha isso já pagou o custo.

A tarefa derivada **falha** se entregar `.lean` com `sorry`, ou `.lean` que só compila contra
`Z[p]` sem `p.Prime` no tipo — que é exatamente a tautologia que o piloto existe para excluir.

## Busca de duplicata

Buscado em 2026-09-09:

```sh
# oportunidades vivas (aberta|aceita|em_tarefa|sem_desfecho) que citem Lean/formalização
for f in research/oportunidades/OP-*.md; do case "$f" in *.log.md) continue;; esac; \
  st=$(grep -m1 '^estado:' "$f" | awk '{print $2}'); \
  case "$st" in aberta|aceita|em_tarefa|sem_desfecho) grep -qi "lean 4\|lean4\|mathlib\|formaliza" "$f" && echo "$st $f";; esac; done
# nenhuma linha antes desta OP

grep -rli "lean 4\|lean4\|mathlib\|formaliza" research/labs research/governanca research/MANIFESTO.md AGENTS.md
# research/labs/inevitabilidade-estrutural-primos-ramsey/lab.md  (lab encerrada; "formaliza-las" no sentido de formular hipótese, não de prova formal)
```

Nenhuma oportunidade, lab ou norma trata de prova formal mecanizada. `revisor-critico.md` §3
(gate de tautologia) é o vizinho mais próximo e é complementar, não duplicata: ele testa a fórmula
**depois** de escrita; esta oportunidade testa o **enunciado**. `OP-693` (mesma origem) trata do
outro lado do mesmo problema — o teorema provado ser o teorema mirado — e não se sobrepõe: lá é
norma de revisão, aqui é artefato de prova.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
