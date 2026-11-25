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

- grupo 1: as 10 fórmulas que já estavam nesta nota ou na conversa **antes** do teste
  `[relato: conversa em chat de 2026-11-24; o repositório não registra a conversa]`;
- grupo 2: 15 fórmulas famosas escolhidas pelo agente **ao escrever** o script, que podem
  carregar viés.

**Resultado** `[saída contar-formulas]`:

| grupo | fórmulas | tokens A | tokens B | mais curta em A | mais curta em B | empate |
|---|---|---|---|---|---|---|
| 1 (herdado) | 10 | 134 | 154 | 7 | 1 | 2 |
| 2 (escolhido) | 15 | 202 | 220 | 7 | 3 | 5 |
| total | 25 | 336 | 374 | | | |

A primeira rodada deu 377 no total de B. O revisor achou uma forma B de Mertens mais curta,
`(1+E(-g))/ln(x)`, que foi adotada e baixou o total para 374. O script e a saída são os da
segunda rodada.

**Onde B ganha** `[saída contar-formulas]`: em quatro fórmulas que contêm `exp(x) − 1`.
São elas Bose-Einstein (10 → 6), a função geradora de Bernoulli (10 → 6), tanh (21 → 17) e
g′ = g + 1 (11 → 9). Ter `exp(x) − 1` não basta: Bell, `exp(exp(x)-1)`, empata (9 → 9).

**Onde B perde mais**: na soma no expoente, `exp(a+b) = exp(a)·exp(b)` (16 → 26), e com 4
tokens a mais em Stirling, desarranjos, Dobinski, Mertens, densidade normal, Poisson,
decaimento e Gama. Sigmoide, sinh e Fermi-Dirac empatam, mesmo tendo `exp(−x)` ou `+1`.

**Leitura** `[juízo]`, válida só para esta amostra de 25 fórmulas e para a métrica de tokens:

- A fica mais curta no agregado.
- B vence nas quatro fórmulas em que `exp(x) − 1` aparece sozinho como peça. A classe
  "incremento" foi nomeada depois de ver os dados, então é descrição e não predição.
- A maior perda de B parece estrutural: `exp` transforma soma em produto e `E` não.

**Limites do teste:**

- tokens não medem clareza;
- a forma B de cada fórmula foi escrita à mão, e pode existir uma forma B mais curta que não
  foi tentada;
- nos pares constantes (juros, desarranjos, Dobinski, ln) a conferência numérica é
  tautológica;
- algumas conferências são parciais:
  - Dobinski compara só o fator 1/e e não calcula a soma;
  - Gama compara só o integrando;
  - Poisson usa k = 3 fixo;
  - na fórmula de Euler só a parte real foi conferida.

## 9. Literatura: o padrão "tirar o 1" tem nome

Busca feita em 2026-11-24 com a ferramenta WebSearch do Claude Code, modo `standard`, que não
expõe versão. Foram quatro consultas, com 10 a 18 links devolvidos em cada uma. Os links foram
lidos só pelos trechos que a ferramenta resumiu.

Controle positivo: a consulta sobre "e − 1" devolveu a definição padrão de e (Britannica,
MathWorld), que comprovadamente existe. Isso mostra que a ferramenta estava lendo, não que o
resto está ausente.

A profundidade de cada leitura vai junto de cada item.

- **Σ_{s≥2}(ζ(s) − 1) = 1 é equivalente à variante com repetições do teorema de
  Goldbach–Euler.**
  - O enunciado clássico: a soma de 1/(p − 1) sobre as potências perfeitas p > 1, sem
    repetição, vale 1. Euler publicou em 1737 e atribuiu a Goldbach.
  - A fonte também diz que a soma vale 1 contando as potências repetidas. Isso é a tabela
    dupla 1/nˢ do §4.
  - A fonte **não** escreve a identidade na forma ζ(s) − 1. A equivalência é derivação do
    agente `[juízo]`.
  - `[LIDO — verbete "Goldbach–Euler theorem" da Wikipedia, aberto pelo revisor com WebFetch;
    prova de Zeilberger em sites.math.rutgers.edu/~zeilberg/goldbach.pdf não lida]`.
  - Isso completa o §4, que marcava a identidade só como `[relato: identidade conhecida]`.
- **eˣ − 1 é uma espécie combinatória com nome: E₊, a espécie dos conjuntos não vazios.**
  - Partições de conjunto = E(E₊), com função geradora exp(eˣ − 1) `[LIDO — verbete
    "Combinatorial species" da Wikipedia, aberto pelo revisor com WebFetch]`.
  - Listas de blocos (ballots) = L ∘ E₊, com 1/(2 − eˣ). Isso **não** está no verbete: veio do
    trecho de outro resultado da busca, que não foi aberto `[LIDO — só o trecho da busca]`.
    Também sai por composição, já que L(x) = 1/(1 − x) `[juízo]`.
  - As duas aparecem na contagem do §8 (Bell e sobrejeções).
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

- Nesta amostra de 25 fórmulas e na métrica de tokens, a convenção e fica mais curta no
  agregado (336 contra 374). A convenção e − 1 vence em 4 fórmulas, todas com eˣ − 1 como
  peça isolada `[saída contar-formulas]`.
- O "lado e − 1" aparece na literatura como **peça**, não como base. Todos os itens abaixo
  vêm de verbetes ou trechos, não de texto completo:
  - E₊ (conjuntos não vazios) na combinatória;
  - expm1 no cálculo numérico;
  - na teoria dos números, a variante com repetições de Goldbach–Euler, que é equivalente a
    Σ(ζ(s) − 1) = 1 por derivação do agente.
- A hipótese do Guilherme fica reformulada assim `[hipótese]`: e e e − 1 não competem. Um
  dá a base e o outro dá o átomo "não vazio", e a relação entre eles é exp = 1 + E.
- Em aberto, se valer a pena:
  - ler o texto completo de Zeilberger e do verbete de espécies;
  - procurar se existe uma teoria que use E₊ e ζ − 1 juntos, como os "não vazios" da
    multiplicação;
  - medir clareza, e não só tokens.

## 11. O "novo ln" com c = e − 1

Pedido do Guilherme em 2026-11-24: explorar a diferença entre o ln e o logaritmo que viria
com c. Regenerar:

```bash
node research/avaliacoes/e-ou-e-menos-1-2026-11-24/explorar-ln.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/explorar-ln.saida.txt
```

Há **dois** candidatos, e eles respondem perguntas diferentes `[juízo]`:

- **(a) logaritmo na base c**, L(x) = ln x / ln c: o inverso de cˣ;
- **(b) P(y) = ln(1 + y)**, o `log1p`: o inverso de E(x) = eˣ − 1, que é a primitiva do mundo
  B no §8.

### 11a. Base c: é só o ln esticado

- ln c = `0.541325`, e L(x)/ln(x) = `1.847320` para todo x testado `[saída explorar-ln §A]`.
  Ou seja, L = 1,847… × ln: mesma curva, outra escala.
- Ele continua transformando produto em soma: L(21) − L(3) − L(7) = `8.88e-16`, que é erro de
  arredondamento `[saída §A]`.
- A derivada fica feia: em x = 2, a derivada de L dá `0.923660`, que é 1/(x ln c), e não
  1/x = `0.500000` `[saída §A]`.
- **Nos primos**, π(x) · L(x)/x dá `2.143820`, `2.040032` e `1.978802` em x = 10³, 10⁵ e 10⁷
  `[saída §C]`. Os valores descem rumo a 1/ln c, e não a 1. Três pontos não mostram o limite:
  ele sai do Teorema dos Números Primos, porque L = ln / ln c. É o mesmo teorema escrito com
  uma constante a mais: π(x) ~ x / (ln c · L(x)) `[juízo]`.

### 11b. log1p: o ln natural do mundo "começa do zero"

- P(c) = `1.000000` e P(0) = `0` `[saída §B]`. O c tem nesse mundo o papel que o e tem no
  mundo do ln.
- P e E se desfazem: E(P(y)) = y e P(E(y)) = y para y = 0,5, 1 e 3 `[saída §B]`.
- A derivada é limpa: 1/(1 + y), que dá `1.000000` em y = 0 `[saída §B]`.
- A série é a de Mercator, y − y²/2 + y³/3 − …, e dá `0.262364` em y = 0,3, igual a P(0,3)
  `[saída §B]` `[relato: série de Mercator]`.
- **A regra-chave.** P não transforma produto em soma. Ele transforma **u ⊕ v = u + v + uv**
  em soma. Para u = 0,5 e v = 2, P(u + v + uv) = `1.504077` = P(u) + P(v) `[saída §B]`.
  - A operação ⊕ é a multiplicação "vista a partir do zero": u ⊕ v = (1 + u)(1 + v) − 1
    `[juízo]`.
  - Isso é a versão em log da regra feia do §8, E(a+b) = E(a) + E(b) + E(a)E(b).
- Para y grande, P(y) − ln(y) = `1.000e-6` em y = 10⁶ `[saída §B]`. A diferença some como 1/y.
- **Nos primos**, π(x) · P(x)/x dá `1.071175` em x = 10⁷, igual ao valor com ln até a sexta
  casa. Em x = 10³ ainda difere: `1.160671` contra `1.160503` `[saída §C]`. A razão geral é
  P(x) − ln x = ln(1 + 1/x) ≈ 1/x. Por isso o Teorema dos Números Primos não muda nesse mundo
  `[juízo]`.

### 11c. Zeta no mundo B: cada primo contribui com as suas potências "não vazias"

Com u_p = 1/(pˢ − 1) = p⁻ˢ + p⁻²ˢ + p⁻³ˢ + …, o produto de Euler fica

ζ(s) = ∏_p (1 + u_p),   então   ζ(s) − 1 = ⊕_p u_p   e   ln ζ(s) = Σ_p P(u_p).

A identidade é exata, porque 1 + u_p = 1/(1 − p⁻ˢ). A conta abaixo é só um controle numérico,
feito com os 664579 primos até 10⁷, para s = 2 e s = 3, com seis casas `[saída §D]`:

| s | ζ(s) − 1 | ∏(1 + u_p) − 1 | ln ζ(s) | Σ P(u_p) |
|---|---|---|---|---|
| 2 | `0.644934` | `0.644934` | `0.497700` | `0.497700` |
| 3 | `0.202057` | `0.202057` | `0.184034` | `0.184034` |

**Leitura** `[juízo]`:

- u_p é a soma das potências **não vazias** de p, ou seja k ≥ 1. É o mesmo gesto de E₊ do §9,
  feito em cada primo.
- O ζ − 1 do §4 é a "soma ⊕" desses átomos.
- O log1p é a ferramenta que soma essas peças, assim como o ln soma os fatores de Euler.
- O 1/(pˢ − 1) tem a mesma forma do 1/(m − 1) de Goldbach–Euler, mas aqui o m é potência de
  primo, e lá é potência perfeita. A semelhança **não** foi explorada `[hipótese]`.

É reescrita elementar do produto de Euler. Não se afirma novidade: a literatura não foi
buscada para esta forma.

### 11d. Estado

- O "ln de e − 1" bom **não** é o logaritmo na base c. Esse é só o ln multiplicado por
  1,847… e suja a derivada e o Teorema dos Números Primos.
- O bom é o **log1p**. Ele tem derivada limpa, vale 1 em c, coincide com ln na escala dos
  primos e soma as potências não vazias da zeta `[juízo]`.
- Em aberto: investigar a ponte entre 1/(pˢ − 1) e o 1/(m − 1) de Goldbach–Euler. → §12.

## 12. A ponte entre 1/(pˢ − 1) e Goldbach–Euler

Pedido do Guilherme em 2026-11-24: resolver o que ficou aberto no §11d. Regenerar:

```bash
node research/avaliacoes/e-ou-e-menos-1-2026-11-24/ponte-goldbach.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/ponte-goldbach.saida.txt
```

### 12a. O mesmo átomo, duas fatorações

Chame de **átomo** u_b(s) = 1/(bˢ − 1) = b⁻ˢ + b⁻²ˢ + b⁻³ˢ + …, as potências não vazias de b.
Existem duas maneiras de quebrar todo inteiro n ≥ 2 em peças únicas:

| fatoração | peças (as "bases") | escrita única | o que ela dá para ζ(s) − 1 |
|---|---|---|---|
| multiplicativa | primos p | n = ∏ p^(a_p) | **⊕** dos átomos: ζ(s) − 1 = ⊕_p u_p(s) |
| exponencial | r que **não** é potência perfeita | n = r^k, k ≥ 1 | **soma comum** dos átomos: ζ(s) − 1 = Σ_r u_r(s) |

- A primeira linha é o §11c.
- A segunda sai de agrupar os termos n⁻ˢ pela base r: cada n é r^k de um jeito só, e
  Σ_{k≥1} r⁻ᵏˢ = u_r(s).
- A unicidade de n = r^k foi conferida para n = 2..20000, com
  `escritas fora de 1 = 0` `[saída ponte-goldbach §0]`.

**Goldbach–Euler sai da segunda linha.**

1. Some a segunda linha em s ≥ 2. O lado esquerdo vale 1 pela prova em três passos do §4,
   que não depende de fonte externa.
2. No lado direito, cada par (r, s ≥ 2) dá a potência perfeita m = rˢ, e cada potência
   perfeita aparece uma vez só.
3. Então Σ_{m potência perfeita} 1/(m − 1) = 1, que é o teorema.

A conta é a de uma linha a mais: trocar a ordem da soma é permitido porque os termos são
positivos `[juízo]`.

### 12b. Conferência numérica `[saída ponte-goldbach]`

| s | ζ(s) − 1, com n ≤ 5·10⁶ | ⊕ sobre primos ≤ 2·10⁶ | Σ sobre r não PP ≤ 2·10⁶ |
|---|---|---|---|
| 3 | `0.202056903` | `0.202056903` | `0.202056903` |
| 4 | `0.082323234` | `0.082323234` | `0.082323234` |
| 2 | `0.644933867` | `0.644934014` | `0.644933567` |

- Em s = 2, as três colunas diferem na sétima casa por causa do corte de cada soma.
- O valor exato é π²/6 − 1 = `0.6449340668482264`, de
  `node -e "console.log(Math.PI**2/6-1)"`.
- As três ficam abaixo dele, como deve ser: duas são somas truncadas de termos positivos, e a
  outra é um produto truncado de fatores maiores que 1 `[juízo]`.
- A coluna ζ trunca em n = 5·10⁶ (ver a função `zeta` no script), e as outras duas em 2·10⁶.
  A falta da coluna ζ, 1,998·10⁻⁷, é perto de 1/(5·10⁶) `[juízo]`.

**Goldbach–Euler, contando direto** (soma de 1/(m − 1) sobre potências perfeitas m ≤ M, sem
repetição):

| M | potências | soma | 1 − soma | 1/√M |
|---|---|---|---|---|
| 10⁴ | 124 | `0.988948026` | `1.105e-2` | `1.000e-2` |
| 10⁸ | 10490 | `0.999897595` | `1.024e-4` | `1.000e-4` |
| 10¹² | 1010195 | `0.999998995` | `1.005e-6` | `1.000e-6` |

- A falta acompanha 1/√M, porque os quadrados dominam a cauda `[juízo]`.
- Pela ponte, a soma dupla com r ≤ 2·10⁶ dá `0.999999500`, com falta de `4.999e-7`. A falta
  fica perto de 1/R = 5·10⁻⁷, que é a cauda dos termos com s = 2 e r > R, Σ 1/r² ≈ 1/R
  `[juízo]`.

### 12c. Precedência: a segunda linha é de Zeilberger

`[LIDO — texto completo da prova, extraído com pdftotext do PDF baixado de
sites.math.rutgers.edu/~zeilberg/goldbach.pdf, sha256 c3cd463c1b65…]`

- A prova de Zeilberger, "A Proof of the Celebrated Goldbach's Theorem", usa exatamente o
  conjunto R dos inteiros > 1 que não são potência perfeita.
  - Ela usa as duas escritas únicas: potência perfeita = rˢ com s ≥ 2, e inteiro ≥ 2 = rˢ com
    s ≥ 1.
  - Ela expande 1/(rˢ − 1) na série das potências, que é o átomo do §12a.
- A prova **não** escreve ζ. Para cada r, ela soma primeiro em s, como série geométrica, e
  depois telescopa. É a mesma soma dupla do §4, em outra ordem, e ζ(s) − 1 não aparece como
  etapa.
- A Wikipedia diz que o crivo da prova original de Goldbach se parece com o método do produto
  de Euler `[LIDO — verbete "Goldbach–Euler theorem", texto completo, lido por subagente com
  WebFetch]`. A semelhança é de método, e o verbete não dá fórmula.

**O que sobra para esta nota** `[juízo]`: nenhum teorema novo. Sobra a **arrumação** da tabela
do §12a, que põe lado a lado as duas fatorações com o mesmo átomo u_b(s) e mostra que elas
diferem só na operação (⊕ ou +). Não se afirma que essa arrumação seja inédita: a busca
dela não foi feita.

### 12d. Estado

- A pergunta do §11d está respondida. 1/(pˢ − 1) e 1/(m − 1) são o **mesmo átomo**
  1/(bˢ − 1), aplicado a dois conjuntos de bases:
  - primos, na fatoração por produto;
  - não potências perfeitas, na fatoração por potência.
- Goldbach–Euler é a segunda linha somada em s, e o mecanismo já está em Zeilberger.
- Pergunta que surge daqui, não respondida `[hipótese]`: o log1p transforma ⊕ em + na primeira
  linha. Existe uma operação análoga que relacione a primeira linha com a segunda? → §13.

## 13. A ferramenta que liga os dois jeitos: pesos no expoente

Pedido do Guilherme em 2026-11-25: responder a pergunta do §12d. Regenerar:

```bash
node research/avaliacoes/e-ou-e-menos-1-2026-11-24/ponte-pesos.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/ponte-pesos.saida.txt
```

### 13a. O log1p só troca os pesos do átomo

O átomo se escreve u_b(s) = Σ_{k≥1} b⁻ᵏˢ, com **peso 1** em cada k. O log1p dele é
log1p(u_b(s)) = −ln(1 − b⁻ˢ) = Σ_{k≥1} b⁻ᵏˢ / k, com **peso 1/k** `[relato: série de
Mercator]`.

Conferido para b = 2, 3 e 10. Em b = 2 e s = 2: u_b = `0.3333333333` e log1p(u_b) =
`0.2876820725`, iguais às séries com pesos 1 e 1/k `[saída ponte-pesos §4]`.

### 13b. Os dois jeitos ficam com a mesma forma

Chame de P(s) = Σ_p p⁻ˢ (primos) e R(s) = Σ_r r⁻ˢ (r não potência perfeita). Agrupando por k:

| jeito | depois de linearizar | pesos | conjunto de bases |
|---|---|---|---|
| 1, multiplicar | ln ζ(s) = Σ_k P(ks) / k | 1/k | primos |
| 2, elevar | ζ(s) − 1 = Σ_k R(ks) | 1 | não potências perfeitas |

**A resposta à pergunta.** As duas linhas da tabela e as inversas abaixo são identidades,
provadas por agrupar os termos por k e por Σ_{k|m} μ(k) = [m = 1]. A leitura delas é
`[juízo]`:

- A ferramenta comum é a **dilatação no expoente**: trocar s por ks e somar em k com um peso.
- O log1p é o que põe o primeiro jeito nessa forma. **Em cada átomo**, ele é exatamente a troca
  de peso 1 → 1/k, pelo §13a.
- Depois disso, os dois jeitos diferem em só duas coisas: o **peso** (1/k ou 1) e o **conjunto
  de bases** (primos ou não potências perfeitas).
- A dilatação se desfaz com a função de Möbius μ(k), que vale 0 quando k tem fator repetido e
  ±1 nos outros casos. Isso dá a inversa de cada linha:
  - P(s) = Σ_k μ(k)/k · ln ζ(ks);
  - R(s) = Σ_k μ(k) · (ζ(ks) − 1).

**No total**, o log1p leva um jeito no outro: ln ζ = log1p(ζ − 1) = log1p(Σ_k R(ks)).
**Termo a termo, por base**, ele não leva. Σ_r log1p(u_r) não dá ln ζ, porque o log1p não é
aditivo e as bases são outras. Os dois jeitos saem de ζ pela mesma máquina, com pesos **e**
bases diferentes `[juízo]`.

### 13c. Conferência `[saída ponte-pesos]`

Cortes: primos e r até 5·10⁶, ζ com n até 5·10⁶, e k·s ≤ 70.

| s | ln ζ(s) | Σ P(ks)/k | ζ(s) − 1 | Σ R(ks) |
|---|---|---|---|---|
| 3 | `0.1840341754` | `0.1840341754` | `0.2020569032` | `0.2020569032` |
| 4 | `0.0791098731` | `0.0791098731` | `0.0823232337` | `0.0823232337` |

| s | P(s) direto | Möbius | R(s) direto | Möbius |
|---|---|---|---|---|
| 3 | `0.1747626393` | `0.1747626393` | `0.1826782013` | `0.1826782013` |
| 4 | `0.0769931398` | `0.0769931398` | `0.0779988929` | `0.0779988929` |

- Em s = 3 e s = 4, tudo bate nas dez casas.
- Em s = 2, as diferenças aparecem na sétima casa, nas duas comparações:
  - ln ζ(2) dá `0.4977001809` e Σ P(2k)/k dá `0.4977002903`;
  - P(2) direto dá `0.4522474078` e por Möbius dá `0.4522472985`.
- A causa são os cortes. A conta do revisor foi refeita pelo script `caudas.js` no scratchpad
  da sessão:
  - a cauda perdida em ln ζ(2) vale `1.2159e-7`;
  - a cauda perdida em P(2) vale cerca de 1/(N ln N) = `1.2966e-8`;
  - a diferença prevista é `1.0862e-7`;
  - a observada é `1.0930e-7` em P(2) e `1.0940e-7` em ln ζ(2).
- O corte k·s ≤ 70 é o `k * s > 70` do script.
- Em s = 2, a concordância de ζ − 1 com Σ R(2k) não é evidência independente: os dois lados
  perdem a mesma cauda.

### 13d. Precedência

Busca em 2026-11-25 com a ferramenta WebSearch do Claude Code, modo `standard`, em duas
consultas com 10 links cada. Os links foram lidos só pelos trechos resumidos pela ferramenta.

- **P(s) = Σ μ(k)/k · ln ζ(ks) é clássica.**
  - O MathWorld atribui a notação P(s) e o nome "prime zeta function" a Fröberg (1968).
  - `[relato: MathWorld, aberto pelo revisor]` O MathWorld credita a fórmula de Möbius a Glaisher (1891),
    Fröberg (1968) e Cohen (2000). O revisor (subagente) abriu a página com WebFetch e leu o
    texto completo.
  - Ela é usada para calcular P(s) com alta precisão.
  - `[LIDO — trechos devolvidos pela busca: mathworld.wolfram.com/PrimeZetaFunction.html e
    arXiv:0811.4739; texto completo não lido]`.
- **R(s) = Σ μ(k) (ζ(ks) − 1) aparece no OEIS para s = 2.**
  - A sequência A335590 é a soma dos inversos dos quadrados das potências perfeitas, com a
    fórmula Σ_{k≥2} μ(k)(1 − ζ(2k)).
  - Chamando essa soma de A, R(2) = ζ(2) − 1 − A.
    - O script `a335590.js` no scratchpad da sessão deu A = `0.1004753272` e
      ζ(2) − 1 − A = `0.5444587396`. R(2) direto dá `0.5444585397` `[saída ponte-pesos]`.
    - A diferença, cerca de 2·10⁻⁷, é a cauda do corte de R `[juízo]`.
    - A primeira redação desta nota dizia "somar", o que dá `0.7454093940`. O revisor pegou o
      erro de sinal.
  - `[LIDO — oeis.org/A335590, aberto pelo revisor (subagente) com WebFetch: o nome e a
    fórmula conferem]`.
  - A forma geral em s, como está no §13b, não apareceu nos trechos `[juízo: derivação do
    agente]`.

**O que sobra para esta nota** `[juízo]`: nenhum teorema novo. As duas inversas são
conhecidas. Sobra a leitura de que **o log1p é a troca de peso 1 → 1/k** e de que, por isso,
os dois jeitos do §12 são a mesma máquina de dilatação com pesos e bases diferentes. A
novidade dessa leitura não foi buscada.

### 13e. Estado

- A pergunta do §12d está respondida no sentido do §13b `[juízo]`.
- Pergunta que surge daqui `[hipótese]`: e se o peso for outro? Por exemplo, μ(k), ou 1/k²,
  sobre os primos ou sobre os não potências perfeitas. Isso daria uma família de funções
  entre P e R, e talvez uma delas tenha forma fechada.
