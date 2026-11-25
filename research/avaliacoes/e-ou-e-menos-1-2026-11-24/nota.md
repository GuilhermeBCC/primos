---
id: research.avaliacoes.e-ou-e-menos-1-2026-11-24.nota
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# O correto é e ou e − 1?

**Autor intelectual:** Guilherme Farias Lima. A pergunta e a hipótese são dele. O agente
organizou, calculou e redigiu.

> [!aviso] Isto é **nota exploratória**, não claim, parecer nem resultado. Não recebe `C-ID` e
> não sustenta promoção. A maior parte do conteúdo é matemática clássica, marcada `[relato]`.

Marcadores: `[saída §X]` é a seção de `calcular.saida.txt` que dá o número; `[relato]` é fato
conhecido que não foi conferido aqui; `[juízo]` e `[hipótese]` são inferências do agente.

Regenerar os números:

```bash
node research/avaliacoes/e-ou-e-menos-1-2026-11-24/calcular.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/calcular.saida.txt
```

## 1. A pergunta

A hipótese do Guilherme: a constante fundamental talvez devesse ser
`e − 1 = 1.718281828459045` e não `e = 2.718281828459045` `[saída §A]`.

Ela surgiu depois de uma conversa sobre ζ(2), ζ(1) e o produto de Euler, em que o padrão
"tirar o primeiro termo" (o termo do n = 1, ou o 1/0!) apareceu várias vezes
`[relato: conversa em chat com o Guilherme, 2026-11-24]`.

## 2. Escolher constante é escolher convenção

Não há prova de que um número é "o correto": trocar `e` por `c = e − 1` reescreve as fórmulas
e não muda nenhum fato `[juízo]`. O que se pode provar é **qual das duas deixa as fórmulas
mais simples**. O teste fica assim: pegar uma lista de fórmulas, reescrever cada uma com `c`
e contar se ficou mais curta ou mais longa. Esse teste **não foi feito** aqui.

## 3. Onde e − 1 é natural

| leitura | e | e − 1 | fonte |
|---|---|---|---|
| soma de 1/k! | começando em k = 0: `2.718281828458995` | começando em k = 1: `1.7182818284589947` | `[saída §A]` |
| juros contínuos, n = 10⁶ | saldo: `2.7182804690957534` | lucro: `1.7182804690957534` | `[saída §A]` |
| regra de partida | f(0) = 1, f′ = f → `2.71828046931947` | g(0) = 0, g′ = g + 1 → `1.71828046931936` | `[saída §B]` |

Leitura proposta pelo agente ao defender a hipótese, posta como axioma: **e parte de "já ter
1"; e − 1 parte do nada**. Conjunto vazio, lucro zero e distância zero são pontos de partida
comuns `[hipótese]`.

Também conta a favor que eˣ − 1 tem função própria nas bibliotecas, como `Math.expm1`
`[juízo, a partir da existência dessa função]`. Para x = 10⁻¹²:
`Math.exp(x)-1 = 1.000088900582341e-12`, que já erra na quinta casa decimal da mantissa, e
`Math.expm1(x) = 1.0000000000005e-12` `[saída §D]`.

## 4. ζ(s) − 1: o mesmo gesto na zeta

ζ(s) − 1 tira o termo do n = 1, que vale 1 para todo s: `1/1^2 = 1`, `1/1^3 = 1`,
`1/1^10 = 1` `[saída §E]`.

| s | ζ(s) − 1 `[saída §E]` |
|---|---|
| 2 | `0.644934` |
| 3 | `0.202057` |
| 4 | `0.082323` |
| 5 | `0.036928` |
| 10 | `0.000995` |

**Identidade:** Σ_{s≥2} (ζ(s) − 1) = 1 `[relato: identidade conhecida]`. A prova cabe em três
passos:

1. Somar a tabela dupla 1/nˢ (n ≥ 2, s ≥ 2) **por linha**. Os termos são positivos, então a
   ordem não muda o total `[relato: Tonelli]`.
2. Cada linha é uma série geométrica: Σ_{s≥2} n⁻ˢ = 1/(n(n−1)). Conferido para n = 2..5:
   `0.500000`, `0.166667`, `0.083333`, `0.050000` `[saída §F]`.
3. 1/(n(n−1)) = 1/(n−1) − 1/n. A soma até M vale 1 − 1/M, e em M = 200000 dá `0.999995`
   `[saída §G]`. Com M → ∞, o total tende a 1.

**Sem tirar o 1, a soma diverge.** No chat se cogitou que daria 2. Não dá: cada ζ(s) ≥ 1,
então a soma das parcelas de s = 2 até K é pelo menos K − 1, que cresce sem limite. Para
K = 40, a soma de ζ dá `39.999999` e a de ζ − 1 dá `0.999999` `[saída §H]`.

O 1 que se tira (termo do n = 1) e o 1 do resultado (topo da escada telescópica) são
objetos diferentes. A coincidência de valor não indica derivação de um a partir do outro
`[juízo]`.

## 5. Onde e − 1 perde

- **Como base de crescimento.** A inclinação de Bˣ em x = 0 é ln B: vale `1.000000` para e e
  `0.541325` para e − 1 `[saída §C]`. Com `c` como base, toda derivada leva um fator ln c.
- **O e volta mesmo onde "− 1" é natural.** A função geradora das partições de conjuntos é
  exp(eˣ − 1) `[relato]`, mas a fórmula de Dobinski põe 1/e na frente. Bell(9) dá `21147`
  pela recorrência e pela fórmula `[saída §I]`.

## 6. Estado

- e − 1 é a peça natural para **incrementos**: o que começa do zero, como lucro, eˣ − 1 e
  ζ(s) − 1 `[juízo]`.
- e é a peça natural para **taxa de crescimento**, que domina a análise `[juízo]`.
- Esta nota não traz nem prova nem contraexemplo a favor de trocar a convenção. O teste do §2
  foi feito depois, no §8, e a busca de literatura está no §9.

## 7. Perguntas abertas (estado em 2026-11-24, primeira redação)

- Fazer o teste do §2 com uma lista fixa de fórmulas, escolhida antes de contar. → §8.
- Ver se o padrão "tirar o termo do 1" (ζ − 1, eˣ − 1, Σ_{k≥1}) tem nome e teoria na
  literatura. → §9.

## 8. Teste do §2: contar símbolos nas duas convenções

Regenerar:

```bash
node research/avaliacoes/e-ou-e-menos-1-2026-11-24/contar-formulas.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/contar-formulas.saida.txt
```

**Desenho.** No mundo A as primitivas são `e` e `exp(x)`. No mundo B são `c = e − 1` e
`E(x) = exp(x) − 1`. A tradução é `e = 1 + c` e `exp(y) = 1 + E(y)`. A métrica são os tokens
da forma linear, e um nome de várias letras conta como 1. Cada par A/B foi conferido
numericamente em quatro pontos: `traducoes_que_nao_conferem=0` `[saída contar-formulas]`.

**Dois grupos, para separar o viés de escolha:**

- grupo 1: as 10 fórmulas que já estavam nesta nota ou na conversa **antes** do teste;
- grupo 2: 15 fórmulas famosas escolhidas pelo agente **ao escrever** o script, que podem
  carregar viés.

**Resultado** `[saída contar-formulas]`:

| grupo | fórmulas | tokens A | tokens B | mais curta em A | mais curta em B | empate |
|---|---|---|---|---|---|---|
| 1 (herdado) | 10 | 134 | 157 | 7 | 1 | 2 |
| 2 (escolhido) | 15 | 202 | 220 | 7 | 3 | 5 |
| total | 25 | 336 | 377 | | | |

**Onde B ganha** `[saída contar-formulas]`: em todas as fórmulas que já contêm `exp(x) − 1`.
São elas Bose-Einstein (10 → 6), a função geradora de Bernoulli (10 → 6), tanh (21 → 17) e
g′ = g + 1 (11 → 9).

**Onde B perde mais**: na soma no expoente, `exp(a+b) = exp(a)·exp(b)` (16 → 26), em Mertens
(19 → 26) e em toda fórmula com `1/e` ou `exp(−x)`.

**Leitura** `[juízo]`: a convenção A fica mais curta no agregado dos dois grupos. B não é pior
em tudo: vence exatamente onde a fórmula fala de **incremento** (eˣ − 1). A maior perda de B
é estrutural, porque `exp` transforma soma em produto e `E` não.

**Limites do teste:**

- tokens não medem clareza;
- a forma B de cada fórmula foi escrita à mão, e pode existir uma forma B mais curta que não
  foi tentada;
- nos pares constantes (juros, desarranjos, Dobinski, ln) a conferência numérica é
  tautológica;
- na fórmula de Euler só a parte real foi conferida.

## 9. Literatura: o padrão "tirar o 1" tem nome

Busca feita com WebSearch em modo `standard`, em quatro consultas, em 2026-11-24. A
profundidade de cada leitura vai junto de cada item.

- **Σ_{s≥2}(ζ(s) − 1) = 1 é o teorema de Goldbach–Euler, na versão com repetições.** O
  enunciado clássico é: a soma de 1/(p − 1) sobre as potências perfeitas p > 1 vale 1.
  Euler publicou em 1737 e atribuiu a Goldbach. A soma também vale 1 contando as potências
  repetidas, que é exatamente a tabela 1/nˢ do §4 `[LIDO — trechos devolvidos pela busca:
  verbete "Goldbach–Euler theorem" da Wikipedia e prova curta de Zeilberger em
  sites.math.rutgers.edu/~zeilberg/goldbach.pdf; texto completo não lido]`.
  - Isso corrige o §4, que marcava a identidade só como `[relato: identidade conhecida]`. O
    nome dela é este.
- **eˣ − 1 é uma espécie combinatória com nome: E₊, a espécie dos conjuntos não vazios.**
  - Ela é peça padrão nas construções: partições de conjunto = E(E₊), com função geradora
    exp(eˣ − 1); e listas de blocos (ballots) = L ∘ E₊, com função geradora 1/(2 − eˣ).
  - As duas aparecem na contagem do §8 (Bell e sobrejeções).
  - `[LIDO — trechos devolvidos pela busca: verbete "Combinatorial species" da Wikipedia e
    notas de aula da QMUL; texto completo não lido]`.
- **expm1 existe por precisão numérica.** Para x pequeno, exp(x) − 1 perde dígitos por
  cancelamento. A função é padrão em C99 e POSIX.1-2001 `[LIDO — trechos devolvidos pela
  busca: man7.org expm1(3) e relatório de Beebe em math.utah.edu; texto completo não lido]`.
- **Proposta de e − 1 como base natural: a busca não achou nenhuma.**
  - Uma consulta só não sustenta afirmação de ausência (AGENTS.md §2.10 e §2.11): isto
    registra o que a busca devolveu, não o que existe.
  - O item mais próximo defende o próprio e: Po-Shen Loh, "A cute proof that makes e
    natural", arXiv:2504.10664, que caracteriza e pela inclinação 1 da tangente em x = 0. É
    o mesmo critério do §5 `[LIDO — trecho devolvido pela busca; artigo não lido]`.

## 10. Estado depois do §8 e do §9

- A convenção e fica mais curta no agregado. A convenção e − 1 vence só nas fórmulas de
  incremento `[saída contar-formulas]`.
- O "lado e − 1" já tem casa na literatura, mas como **peça**, não como base:
  - E₊ (conjuntos não vazios) na combinatória;
  - expm1 no cálculo numérico;
  - Goldbach–Euler na teoria dos números.
- A hipótese do Guilherme fica reformulada assim `[hipótese]`: e e e − 1 não competem. Um
  dá a base e o outro dá o átomo "não vazio", e a relação entre eles é exp = 1 + E.
- Em aberto, se valer a pena:
  - ler o texto completo de Zeilberger e do verbete de espécies;
  - procurar se existe uma teoria que use E₊ e ζ − 1 juntos, como os "não vazios" da
    multiplicação;
  - medir clareza, e não só tokens.
