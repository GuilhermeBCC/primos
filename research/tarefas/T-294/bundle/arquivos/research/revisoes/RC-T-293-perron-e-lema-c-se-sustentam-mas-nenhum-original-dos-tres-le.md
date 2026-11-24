---
id: RC-T-293
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-293
ator: critico-t293
severidade: maior
estado: aberta
origem: T-293
criado_em: 2026-11-23T19:34:12-03:00
atualizado_em: 2026-11-23T19:34:12-03:00
---

# RC-T-293 — Perron e Lema C se sustentam, mas nenhum original dos tres lemas foi lido: o criterio de morte nao protege essa metade e passou nao fecha os lemas

## Contrato e execução

**Prometido (`RES-T-293`, `tarefa.md`).** (i) Escrever por inteiro a separação de `D < mn ≤ 2D` por Perron truncado (`T = D²`, `c = 1/ln x`, extremos meio-inteiros); (ii) **reler no original** Vaaler, a contagem de Fouvry–Iwaniec e o teste da segunda derivada, conferindo `α` e `C`. Critério de morte: erro de truncamento `≫ x^(11/24)` em `D ≈ √x`, **ou** algum dos três lemas, "lido no original", exigir hipótese violada.

**Medido por mim** (Node v26.7.0, Windows; `pdftotext` do MSYS; nenhum `grep` com `-i` e `-F` juntos).

- **Reprodução.** Os cinco scripts (`expoentes-t293`, `contagem-elementar`, `perron-numerico`, `perron-custo`, `lemas-numerico`) rodados de novo: saída **idêntica** (`diff` após `tr -d '\r'`) às cinco `tabelas/*.saida.txt`; cinco `IGUAL`, todos com saída 0.
- **Perron, refeito linha a linha (Lema P1 e Prop. P2).** Fecho do retângulo à esquerda (`y>1`) e à direita (`y<1`): os dois lados horizontais dão `y^c/(2πT|ln y|)` cada, o lado vertical vai a zero, o resíduo é `1`: `|I(y) − 1_{y>1}| ≤ y^c/(πT|ln y|)` **sem `min(1,·)`**, correto. `y` perto de 1: `Y` meio-inteiro e `k` inteiro dão `|Y−k| ≥ 1/2` e `|ln(Y/k)| ≥ |Y−k|/max(Y,k)` (de `ln(1+u) ≥ u/(1+u)`), com `max ≤ 8,004D`; logo `T|ln(Y/k)| ≥ T/(16,02D)` e o termo não explode. A troca com Vaaler está na ordem certa: Perron primeiro fornece a caixa inteira `m∈(M,2M]`, `n∈(N,2N]`, onde `R_H ≥ 0` soma sem restrição hiperbólica; as fases `m^(−it)`, `n^(−it)` entram nos coeficientes com `|a_m m^(−c−it)| ≤ |a_m|`, uniformemente em `|t| ≤ T`; o Cauchy–Schwarz do tipo II aceita coeficientes complexos limitados por `x^ε`, e a cota é uniforme em `t`, então o `sup` é legítimo. Custo `F = Y^c asinh(T/c)/π ≍ ln x`: confere (`∫_{−T}^{T} dt/√(c²+t²) = 2 asinh(T/c)`). `E1 ≪ x^(3ε) ln x /D`: confere. **Não achei falha.**
- **Teste independente de P1** (`ind.js` no scratchpad, escrito por mim, Simpson com 2·10⁶ nós): `x = 10⁴`, `D = 50`, `T = D² = 2500`, `Y ∈ {50,5; 75,5; 99,5}`, 18 razões `y = Y/k` incluindo `k = Y ± 1/2` (`y` mais próximo de 1). Maior razão `|I(y) − 1_{y>1}| / [y^c/(πT|ln y|)] = 0,990`: a cota vale e é **quase justa**; não é folga fabricada.
- **Lema C, refeito linha a linha.** `k = 0`: `g = mdc`, `b = tα`, `b' = tα'`, `α ≤ 2S`, contagens `< 5α/2`, `≤ 3A/α`, `≤ 3B/α`, `22,5·AB·Σ1/α ≤ 27·AB(1+ln 2S)`: confere. `k ≠ 0`: `≤ 2K/g` valores de `k`, progressão de razão `a/g` com `≤ Bg/a + 1` termos, `Σ 1/mdc ≤ 4ζ(3)A² < 5A²`, `A² ≤ AB` com `A ≤ B`, `K = 4ΔB²` e o caso `A > B` por simetria `(a,a') ↔ (b,b')`: confere, **salvo um passo mal escrito** (achado 3). Contagem independente por força bruta com `A, B` não inteiros e `A ≠ B` (que o script do executor não cobre, pois usa potências de 2): `(1,5;1,5)`, `(1,5;1)`, `(1;7,5)`, `(7,5;1,2)`, `(1,9;3)`, `(3;1,1)`, `(1,01;1,01)`, `(12,3;2,5)`, seis `Δ` de `0` a `3`: maior `N/cota = 0,0473`, **0 violações**.
- **Formato da contagem em `RES-T-292` §4.3 (c).** O que (c) usa: pares `(h,m),(h',m')`, `h,h'∼H'`, `m,m'∼M`; `|u−u'| ≤ 1/M²` dá `≪ H'M x^ε` e `|u−u'| ∈ (Δ₀,2Δ₀]` dá `≪ H'M³Δ₀`. O Lema C com `A = H'`, `B = M` entrega `27H'M(1+ln 2S) + 48,8ΔH'M³`: é a forma que (c) usa, com o `ln` absorvido em `x^ε`, e vale com `H' ≠ M` por construção (a prova usa `S = min` e simetria). **Confere.**
- **Teste da segunda derivada, em fonte aberta (eu mesmo).** Baixei por `curl` e abri por `pdftotext -layout` os arXiv 2211.10621 (Lema 2.1), 1611.08044 (Teorema 10) e 1203.5309 (Teorema 3.1). `[LIDO — enunciado, texto com perda de símbolos]`: os três escrevem `λ ≤ |f''| ≤ αλ` (o `α` é hipótese; em 2211.10621 `α > 1`, em 1203.5309 `α ≥ 1`) e a cota na forma `… |I| … λ^(1/2) + λ^(−1/2)` (em 2211.10621, `(b−a)λ^(1/2)`), com **um glifo perdido imediatamente antes de `|I|` / `(b−a)` nos três**, na posição em que `α` entra. É a mesma extração falha que o executor declara, e **eu também não recuperei o símbolo**: a posição de `α` multiplicando o comprimento é **consistente** com o que vejo, **não demonstrada** por mim. Os três são citações secundárias; o livro de Graham–Kolesnik não foi aberto por mim.

[relato: os decimais com vírgula neste parecer vêm de saídas com ponto: `0.9900`, `0.0473` e `1.1111` de `ind.js` (scratchpad); os identificadores arXiv 2211.10621, 1611.08044 e 1203.5309 foram baixados por `curl` e abertos por `pdftotext` nesta sessão; Nowak 0809.3924 não foi reaberto por mim]

## Achados

1. **maior — "nenhum original lido" deixa metade do objetivo sem cumprir, e a cláusula 2 do critério não protege essa metade.** O objetivo literal diz "reler no original o lema de Vaaler, a contagem de Fouvry–Iwaniec e o teste de van der Corput". O executor não leu nenhum (Vaaler 403, Graham–Kolesnik livro, Fouvry–Iwaniec sem texto) e declara isso com limpeza. **Leitura do critério.** Pela letra, a cláusula 2 diz "se algum dos três lemas, **lido no original**, exigir hipótese violada": sem leitura ela não dispara, e essa leitura é honesta, não contorno do texto. A diferença para `T-292` é real: lá a cláusula era "ou se o texto de Ma–Wu não puder ser obtido", disparo **por não obter**; aqui o disparo é **por ler e achar**. Não vejo reinterpretação posterior ao resultado. Mas o efeito é que um critério cuja cláusula só dispara com leitura **não protege** contra a impossibilidade de ler, e o executor o sabia ao escrever "não pode disparar". O que resta é escopo: `passou` vale para Perron e para a substituição de Fouvry–Iwaniec (prova própria, conferida acima), **não** para "reler Vaaler e van der Corput no original", que fica **não cumprido** e é o vão `OP-985`. O texto de §1 item 2 e a nota A1 dizem "conferi as hipóteses… nenhuma é violada" e "deixou de ser pendência": verdade para as hipóteses **como enunciadas em fonte secundária**, e as notas já o declaram, mas "deixou de ser pendência" é forte demais. **Menor conserto:** nas notas A1–A3, trocar "deixou de ser pendência" por "pendência de Perron e de Fouvry–Iwaniec fechada; a de ler Vaaler e van der Corput no original **continua aberta**", e em `RES-T-293` §1 item 2 acrescentar que o objetivo "reler no original" foi encerrado como vão e não cumprido. Não bloqueante: a cláusula 1 foi medida e não disparou.
2. **menor — a posição de `α` no teste da segunda derivada continua sem demonstração aberta** (acima: confirmei que `α` é hipótese e que falta um glifo no ponto esperado nos três PDFs). Não altera expoente: com `α ≤ 8,02` o uso vale nas duas posições. **Conserto:** manter a ressalva de §4.2 e acrescentar "glifo ausente antes de `|I|` nos três PDFs secundários".
3. **menor — passo mal escrito na prova do Lema C, `k ≠ 0`.** A prova escreve `Σ_{a∈(A,2A]} 1/a ≤ ln 3 < 1,1` e depois `2KB·Σ_{a,a'}1/a ≤ 2,2·KAB`, o que exige `Σ_{a,a'}1/a ≤ 1,1·A` (multiplicando por `#a' ≤ A`). Mas `#a' = ⌊2A⌋−⌊A⌋` pode superar `A` para `A` não inteiro. Medido por mim (`ind.js`, `A` de 1 a 40 em passos de 0,01): `max Σ_{a,a'}1/a / A = 1,1111` em `A = 1,50`, acima de `1,1`. É 1 % em uma constante que o executor mediu com folga de 22× (`0,0441`) e eu com `0,0473`; o resultado `N ≪ AB log + ΔAB³` **não muda**, e `48,8` passa a `≈ 48,9`. **Conserto:** escrever `2KB·(1,12·A)` e `12,3`/`48,9`, ou restringir a `A` inteiro.
4. **menor — `α, β` gerais não provados.** O Lema C cobre só `α = β = 1`, que é o que a derivação usa; "dispensa o Lema 1 de Fouvry–Iwaniec **nesta derivação**" está correto e restrito. Registro para que A1–A3 não sejam lidas como substituição geral. Sem conserto necessário.
5. **menor — pré-registro verificável só pelo cabeçalho e numérico não adversarial** (coeficientes `±1` aleatórios; `a_m = b_n = 1` não testado em Perron). Mesma limitação de `RC-T-290` e `RC-T-292`, declarada. Meu teste de P1 usou as razões `y` extremas (`k = Y ± 1/2`), o caso adversarial da cota de truncamento, e ela resistiu.

## Explicação rival

Para "Perron fecha ao custo `2F ≈ 1,2 ln x` e erro `≪ x^(−1/2+ε)`": a rival mais barata é que a cota use `T|ln y|` grande sem garantir `y` longe de 1. Excluída: os extremos meio-inteiros dão `|Y−k| ≥ 1/2`, e o teste de P1 com `k = Y ± 1/2` mostra a cota quase justa (`0,990`). Para "Lema C substitui Fouvry–Iwaniec": a rival é erro de contagem que o teste do executor (potências de 2) esconda; excluída em parte pela força bruta com `A, B` não inteiros e `A ≠ B` (`0,0473`) e pela releitura da prova; resta o passo do achado 3, que é de constante. Para `passou`: a rival é que o critério seja inofensivo por construção para a metade "ler o original", discutida no achado 1.

## O que não caiu

- **Lema P1** (Perron truncado sem `min`) e **Proposição P2** (separação, ordem Perron antes de Vaaler, coeficientes uniformes em `t`, estrutura bilinear preservada para Cauchy–Schwarz com coeficientes complexos).
- **Custo `F`, erro `E1 ≪ x^(3ε) ln x /D`**, e a conclusão de que a cláusula 1 do critério de morte não dispara.
- **Lema C**, forma `27AB(1+ln 2S) + 48,8ΔAB³`, e a adequação ao formato de `RES-T-292` §4.3 (c) com `H' ≠ M`.
- **Reprodução** das cinco saídas por `diff`; ground truth no output (`π(10⁶) = 78498`).
- **Pergunta 9:** o executor não afirma ausência de literatura; cada fonte externa traz profundidade (`[LIDO — enunciado]`, `[NÃO LIDO]`). **Pergunta 10:** `prova-contexto.md` exclui só o escopo alheio e `RES-T-28x/29x`; nenhuma exclusão mudaria a conclusão. **Gate de tautologia:** não se aplica (cota analítica). Notas A1–A3: declaram "originais não lidos" e "H1 segue hipótese"; o único excesso é "deixou de ser pendência" (achado 1).

## Veredito

A separação por Perron e a contagem direta (Lema C) **se sustentam**: refiz as duas provas, reproduzi os cinco scripts e conferi P1 e a contagem com testes meus. Nenhum achado bloqueante. O escopo a corrigir é o do achado 1: a releitura dos três **originais** não foi feita e o critério não pode disparar sem ela; Vaaler e van der Corput continuam com enunciado de fonte secundária.

## Oportunidades

- Propostas do executor (`propostas.md`): **B1** (leitura dos três originais por quem tem acesso) é o mesmo vão de `OP-985` e a própria proposta diz que só nasce se o dono ou quem tem acesso a pedir: **recusada** como tarefa, absorvida por `OP-985`. **C1** (acrescentar a `OP-985` o 403 e a busca de Fouvry–Iwaniec) e **C2** (defeito de constante `λ₂` em `RES-T-292` §4.2 (ii)) seguem para o fluxo de oportunidades; **C3** é `OP-986`, já aberta. Não dupliquei `T-289`, `T-291`, `OP-982` a `OP-986`.
- Defeito do achado 3 (constante do Lema C): menor, vai no conserto, sem oportunidade própria.
