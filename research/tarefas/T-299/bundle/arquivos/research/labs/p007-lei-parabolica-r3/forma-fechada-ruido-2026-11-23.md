---
id: research.labs.p007-lei-parabolica-r3.forma-fechada-ruido-2026-11-23
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-23
atualizado_em: 2026-11-24
---

# Forma fechada candidata para C_inf(θ) e para o ruído de multinomiais

Exploratório, em chat, sem parecer. Pergunta do lab: forma fechada de `C_inf(θ)` que reproduza a
âncora `C-091` e passe fora da amostra com r > 1. A pergunta e a linha são de Guilherme Farias Lima; derivação e conferência feitas pelo agente a pedido dele.

## Resposta curta

[hipótese, com esboço de prova e conferência numérica] Para um multinomial com k partes de
proporções θ_1..θ_k (soma 1), N = soma das partes:

```text
C_inf(θ_1..θ_k) = (k−1)/2 − ζ(1/2) · (√θ_1 + … + √θ_k − 1)
```

- Binomial binom(mn, rn): C_inf(θ) = 1/2 − ζ(1/2)(√θ + √(1−θ) − 1).
- θ = 1/2 dá 1/2 − ζ(1/2)(√2 − 1) = 1/2 + η(1/2), a âncora de `C-091`.
- k-central (`generalizacao-ruido-central`): C_k = (k−1)/2 − ζ(1/2)(√k − 1).

## Como sai (esboço)

v_p(N!/∏x_j!) = Σ_{i≥1} g(N/p^i), com g(u) = ⌊u⌋ − Σ_j ⌊θ_j u⌋, função periódica de período m
(θ_j = r_j/m) com valores inteiros entre 0 e k−1. Somando log p sobre p ≤ √N:

1. **i = 1** (u = N/p ≥ √N): a média de g em um período é Σ_j E{θ_j u} − E{u} = (k−1)/2. Se
   N/p se distribui uniformemente módulo m quando p corre os primos até √N com peso log p, a
   parcela é ((k−1)/2)·√N + o(√N).
2. **i = 2** (u = N/p² ≥ 1): pelo teorema dos números primos, a soma vira ∫ g(N/t²) dt, que com
   t = √(N/u) é (√N/2)·∫_1^∞ g(u) u^(−3/2) du + o(√N). A conta usa
   ζ(s) = s/(s−1) − s ∫_1^∞ {u} u^(−s−1) du em s = 1/2, e dá
   ∫_1^∞ g(u) u^(−3/2) du = −2 ζ(1/2) (Σ_j √θ_j − 1).
3. **i ≥ 3**: p ≤ N^(1/3) contribui O(N^(1/3)) = o(√N).

ζ(1/2) aparece porque a parcela i = 2 é a transformada de Mellin das partes fracionárias em
s = 1/2. Para θ = 1/2, a mesma soma é a série alternada que dá η(1/2).

**O que não está provado.**
- O passo 1 pede equidistribuição de N/p módulo m sobre primos p ∈ [√N/L, √N], com L fixo e
  depois L → ∞. Abaixo de √N/L a parcela é majorada por (k−1)θ(√N/L). Na faixa restante a fase
  hN/p tem derivada da ordem de 1 e os primos caem em intervalos de comprimento menor que 1: o
  teorema dos números primos não basta e falta cota de soma exponencial sobre primos. Não li
  resultado que cubra isso [vão de literatura].
- No passo 2, p ≥ √N/L tem O(L²) saltos, cada um tratado pelo teorema dos números primos; o resto
  pesa no máximo (k−1)θ(√N/L) e a cauda da integral é O(1/L). Falta só escrever com constantes.

## Conferência numérica

`node research/labs/p007-lei-parabolica-r3/experimentos/forma-fechada-ruido.js`, saída em
`experimentos/forma-fechada-ruido.saida.txt`. Contagem exata de v_p por Legendre; a soma de
log p é ponto flutuante. ζ(1/2) é constante tabelada no script; o script de correção abaixo a
recalcula (controle `zeta(1/2)=-1.4603545088`). Erro relativo de C(N) contra a forma:

| caso | previsto | N=1e8 | N=1e12 | N=1e14 |
|---|---|---|---|---|
| binom θ=1/2 (âncora `C-091`) | 1.1049 | 2.96% | 0.43% | 0.15% |
| binom θ=2/5 (fora da amostra) | 1.0944 | 0.39% | 0.69% | 0.23% |
| binom θ=3/7 (fora da amostra) | 1.0996 | 1.55% | 0.79% | 0.17% |
| binom θ=1/10 | 0.8869 | 2.41% | 0.97% | 0.16% |
| central k=3 | 2.0691 | 3.21% | 0.42% | 0.19% |
| central k=6 | 4.6168 | 1.53% | 0.43% | 0.16% |
| multinomial 1:2:4 | 1.9761 | 1.74% | 0.62% | 0.13% |

Os dez casos da saída ficam acima do previsto, com erro que cai com N mas não monotonamente
(θ = 2/5 sobe de 1e8 para 1e10).

**Por que converge devagar.** As parcelas i ≥ 3 somam, pelo mesmo cálculo de Mellin em s = 1/i,
−ζ(1/i)·N^(1/i)·(Σ_j θ_j^(1/i) − 1) cada [heurística; o erro do teorema dos números primos é
ignorado]. Divididas por √N, decaem como N^(−1/6), N^(−1/4), … e são positivas. Achado do revisor
adversarial; o script `experimentos/forma-fechada-ruido-correcao.js` soma essas parcelas:

| caso | erro contra o limite, N=1e14 | erro contra o limite + parcelas i ≥ 3 |
|---|---|---|
| binom θ=1/2 | 0.15% | -0.11% |
| binom θ=2/5 | 0.23% | -0.03% |
| binom θ=3/7 | 0.17% | -0.09% |
| central k=3 | 0.19% | -0.07% |
| multinomial 1:2:4 | 0.13% | -0.12% |

Com a correção o resíduo troca de sinal entre casos e entre N, sem deriva visível. O "~1,14" do
lab em N pequeno é esse termo N^(−1/6), não outro limite.

## O que muda

- Critério (a) do lab: a forma existe e os dois testes fora da amostra exigidos (θ = 2/5 via
  binom(5n,2n) e θ = 3/7) ficam a menos de 0,5% em N = 1e14. O lab **não** fecha por isso: falta a
  barra, falta o passo 1 e falta precedência.
- A parábola 0,76 + 1,65·θ(1−θ) (já descartada) dá 0,76 em θ → 0; a forma dá 1/2.
- `generalizacao-ruido-central` encerrou esperando `C(θ)`; com a forma, C_k sai direto. Os valores
  empíricos de N = 10.000 registrados lá (C_3 ~ 2,19 etc.) ficam acima do previsto, como aqui.
- `R-04` (lei linear (k−1)C retratada) continua retratada: a forma tem um termo linear (k−1)/2 e
  um termo em √k, e não é (k−1)·C(1/2).

## Relação com a prova anunciada da RH

O estudo de [[research/avaliacoes/estudo-prova-rh-2026-11-22/nota-de-leitura.md]] reduziu o
"ganho" a `ASK0 = w Σ_{n≤x} Λ(n)(x/n − 1)`: soma de log p contra uma função de x/p^i, avaliada pelo
teorema dos números primos. A soma deste lab tem a mesma forma, com g degrau no lugar da rampa. Foi
ler o ASK0 que sugeriu tratar a soma como integral de Mellin. **Nada da prova é usado**: só o
teorema dos números primos. O erro visível já tem termo dominante explícito (i ≥ 3, N^(−1/6)); o
papel da RH no resto do erro não foi estudado [hipótese].

## Precedência

Quatro buscas web em 2026-11-23 (duas do arquiteto, duas do revisor), lidos só os trechos
devolvidos pelo buscador e um abstract; nenhum corpo de artigo. Nenhum resultado listou a constante. A mais próxima, Du e
Lagarias, "Partial factorizations of products of binomial coefficients" (arXiv 2006.15439), trata o
produto da linha inteira com corte proporcional a n [LIDO — só abstract]. Isso **não** sustenta
ausência. O caso θ = 1/2 já estava no projeto (`C-091`), e a fonte analítica dele não foi achada.

## Buracos

- Passo 1 sem prova (equidistribuição de N/p módulo m sobre primos).
- Passo 2 em esboço.
- Precedência rasa.
- Sem parecer formal. Revisão adversarial por subagente (Sonnet) em 2026-11-23: PASSA COM
  CORREÇÕES, sem contraexemplo; contador independente (dígitos de Kummer) bateu com a saída e com
  casos novos (θ = 3/10, 1:1:2, 1:2:3:4) a menos de 0,3% em N = 1e14 [relato: revisor]. Correções
  aplicadas: descrição do passo 1, passo 2 quase fechado, causa da convergência lenta, precedência.

**Atualização T-288 (2026-11-23).** Nota datada aplicada pelo `revisor-integrador`; o corpo acima
não foi reescrito (registro datado se clarifica por nota). Base: `RES-T-288`, parecer `RC-T-288`.

1. O passo 2 deixa de ser "esboço": está provado, com constantes, no Teorema A de `RES-T-288`
   (seção 3). O passo 1 ganha a média sobre `n` (Proposição B, seção 4.2); o pontual continua H1.
2. A tabela de erros desta nota usa `Math.floor(N / q)` em ponto flutuante (linha 20 de
   `experimentos/forma-fechada-ruido.js`); `T-288` usa floor com correção de inteiro
   (`fl`, linha 39 de `ruido-kummer-componentes.js`). Comparação feita por
   `node` sobre as duas saídas (script do integrador): as 45 células de erro contra o limite
   que existem nas duas (casos binom 1/2, 2/5, 3/7, 1/3, 1/10, centrais k=3, 4, 6 e 1:2:4, em
   N ≈ 1e8, 1e10, 1e12, 1e13, 1e14) coincidem a duas casas decimais; central k=5 não tem linha
   equivalente em `T-288`. Os cinco resíduos da segunda tabela (N = 1e14) também coincidem
   com a coluna `rel` de `T-288`, lidos lado a lado.

**Atualização T-290 (2026-11-23).** Nota datada aplicada pelo `revisor-integrador`; o corpo acima e a nota de `T-288` não foram reescritos. Base: `RES-T-290`, parecer `RC-T-290` (sem bloqueante).

O buraco do passo 1 (H1 pontual) ganha fonte: `RES-T-290` o cobre por citação da Proposição 4.1, eq. (4.3), de Liu–Wu–Yang (arXiv 2105.10844 v1) com `δ = 0`, `Σ_{p≤√N} ln p ψ(aN/p) = O(N^(6/13+ε))` (expoente final `6/13`). Isso é **condicional à Proposição 4.1 de LWY**: a forma fechada vale incondicionalmente **se** ela estiver certa, e H1 segue hipótese até que a citação seja verificada. Preprint v1 sem referência publicada que o crítico tenha achado; termo tipo I delegado a Ma–Wu eq. (5.16), não lido; o crítico o refez por conta própria sem achar defeito. Fica aberto: a verificação independente da citação (`T-292`) e a precedência da constante (`T-291`). Conferência numérica compatível, não independente, até `x = 8e15`; a anomalia de `4,11σ` foi explicada por medida em `RC-T-290`.
3. O parágrafo "Precedência" fica como está (rasa); a leitura mais funda de `T-288` está em
   `RES-T-288` seção 5 e também não estabelece ausência (`T-291` a continua).
4. O limiar de 0,3 % de `RES-T-288` é descritivo, não pré-registrado (ver a nota datada em
   `lab.md`, seção "Resultado intermediário").

**Atualização T-293 (2026-11-23).** Nota datada aplicada pelo `revisor-integrador`; o corpo acima e as notas de `T-288` e `T-290` não foram reescritos. Base: `RES-T-293`, parecer `RC-T-293` (sem bloqueante). A "Atualização T-292" do lab (`lab.md`) registra que `T-292` falhou pelo critério de morte e que a derivação própria ficou sem integração; esta nota não a repete, e **nenhum grau de certeza muda**.

Dois dos pontos que `RES-T-292` deixava como esboço ou citação não lida foram fechados em `T-293`: a separação por Perron (`T = D²`) ficou escrita por inteiro e **não** dispara o critério de morte (erro de truncamento `≪ x^(−1/2+ε)`, contra o limite `x^(11/24)`); a contagem de Fouvry–Iwaniec foi **substituída por prova direta, só para `α = β = 1`** (Lema C, constante `≈ 48,9` e não `48,8`, `RC-T-293` achado 3), testada com `H' ≠ M`. **Continua aberto, e não foi cumprido:** reler no original Vaaler e van der Corput (o objetivo da tarefa). Os originais não abriram (HTTP 403 em `ams.org`, reproduzido pelo integrador; livro de Graham–Kolesnik), os enunciados vêm de fontes secundárias, a posição de `α` no teste da segunda derivada é consistente e não demonstrada, e a cláusula 2 do critério de morte ("lido no original") não pôde disparar sem leitura. Ma–Wu (5.16) segue não lido (`OP-985`). A derivação ainda é reconstrução de um agente. H1 segue **hipótese**; a forma segue hipótese do Guilherme Farias Lima; precedência da constante segue com `T-291`.

**Atualização T-294 (2026-11-23).** Nota datada aplicada pelo `revisor-integrador`; o corpo acima e as notas de `T-288`, `T-290` e `T-293` não foram reescritos. Base: `RES-T-294`, parecer `RC-T-294` (sem bloqueante, um maior de escopo, já incorporado aqui). **Nenhum grau de certeza sobe a claim.**

Vaaler (Teorema 18, Bull. AMS 1985; `[LIDO — p. 192 e 206–212]`) e Graham–Kolesnik (Teoremas 2.1 e 2.2, `[LIDO — págs. 6–9]`) foram **lidos** nas cópias que o dono forneceu, não o artigo nem o livro inteiros. O enunciado de Vaaler confere com o usado na derivação. No teste da segunda derivada, `α` multiplica o primeiro termo: `α|I|λ^(1/2) + λ^(−1/2)`; a constante é absoluta pela **derivação do executor** (`C = 10`, refeita em papel pelo crítico), e a convenção `≪` do capítulo 1 do livro **não foi lida**. O **texto de `RES-T-292` §4.2 tem dois deslizes de aplicação** (extremos meio-inteiros; `λ₂ = 0,25`), e o do tipo II (§4.3, com `N` real) tem o primeiro; as **somas** satisfazem o teorema com `(⌊A/m⌋, ⌊B/m⌋]` e `λ = 0,2496`, **sem mudar** `11/24` nem `3/7` (`OP-991`, `OP-987`). "Constante 1" de `RES-T-293` §4.2 vale só nas fases reais (razão `1,197` em fase quadrática adversarial). **Fica aberto:** o Teorema A.6 do livro (não lido); Ma–Wu e o LWY publicado, não lidos (`OP-985`); a derivação segue reconstrução de um agente. H1 segue **hipótese**; a forma segue hipótese do Guilherme Farias Lima; a precedência da constante segue com `T-291`.

**Atualização T-296 (2026-11-23).** Nota datada aplicada pelo `revisor-integrador`; o corpo acima e as notas de `T-288`, `T-290`, `T-293` e `T-294` não foram reescritos. Base: `RES-T-296`, parecer `RC-T-296` (menor, sem bloqueante, quatro achados menores já incorporados aqui). **Nenhum grau de certeza sobe a claim.**

A decomposição de Vaughan com `U = V = D^(1/3)` de `RES-T-292` §4.1 teve conferidas por enumeração exata (`vaughan-cotas.js`, Node v26.7.0, reexecutado pelo integrador; `D` de `27` a `3000` todos e mais `10^4`, `10^5`, `123456`, `999999`, `10^6`; `n ∈ (D, ⌊2001D/1000⌋]`; `6739839` valores de `n`) as cotas `|c(r)| ≤ log r` e `|β(e)| ≤ log e`, o rearranjo `A₁ + A₂ + A₃ = Λ(n)` coeficiente a coeficiente (vetores inteiros em `log p`, `0` falhas) e as faixas dos pares ativos (`A₃`: `b ∈ (U, B/V]`, `e ∈ (V, B/U]`; `A₂`: `r ≤ D^(2/3)`; `0` fora). Cinco controles por mutação (sinal de `A₂`, índice de `A₂`, `0,5·log r`, `0,5·log e`, faixa de `A₃`) **falham**, logo o verificador pega erro de **valor**; **não** pega erro de domínio (`B + 1`, início de `n`), que repousa nas guardas `BigInt` e no confronto com `tarefa.md`. A cota `|c(r)| ≤ log r` é justa em `r` primo `≤ V`, **não** em primo com `V < r ≤ D^(2/3)` (`c(r) = 0` ali; corrige `RES-T-296` §5 (i)). O ponto flutuante do executor usa o mesmo crivo: segunda camada, não conferência independente. Cada item tem **prova de uma a cinco linhas** (`Σ_{c|r} Λ(c) = log r`; `Σ_{b|m} μ(b) = [m=1]`), do executor e **refeitas linha a linha pelo `revisor-critico` em `RC-T-296`, sem achado de mérito**; o parecer reporta reprodução em outro código em `17` valores de `D` (não reexecutada pelo integrador). A enumeração confere a transcrição, não acrescenta evidência analítica. `T-296` terminou `passou` (estado de execução; critério não disparou). **H1\* segue hipótese.** Seguem sem comando ou sem leitura no original: a comparação com Vaughan 1980 (fórmula (3)); as cotas de soma de §§4.2–4.3 e os expoentes `11/24` e `3/7` (dadas as cotas); o A.6 de Graham–Kolesnik; Ma–Wu e o LWY publicado (`OP-985`); a divisão `D^(1/6)` (`OP-992`).

**Atualização T-291 (2026-11-24).** Nota datada aplicada pelo `revisor-integrador` (`integrador-t291`); o corpo e as notas anteriores não foram reescritos. Base: `RES-T-291`, parecer `RC-T-291` (maior, sem bloqueante, já incorporado). **Nenhum grau de certeza muda.**

O parágrafo "Precedência" acima (quatro buscas web, só abstract) é superado por `RES-T-291`: Portão local sobre `26 949` arquivos UTF-8 com controles (`93` não-UTF-8 não lidos) e vinte e duas consultas externas com leituras declaradas. **Conhecido, com crédito:** a parcela `η(1/2)·√N` de `C_inf(1/2)` é o teorema de Sárközy (J. Number Theory 20, 1985), enunciado por Sander (Mathematika 39, 1992, §1 e Teorema 1) `[LIDO pelo crítico — §1 e Teorema 1, pp. 25–26]`: o maior quadrado que divide `C(2n,n)` é `s(n)²`, `ln s(n) ∼ (√2/2 − 1)ζ(1/2)√n`, ou seja `ln(maior quadrado) = η(1/2)√N` com `N = 2n`; Sárközy no original **não foi lido**. A fonte secundária do `RES-T-291` (MathWorld) escreve `s` como o próprio quadrado, e é por isso que o rótulo "fonte secundária, original não lido" cai para essa parcela. **Não achado (não é "inédito"):** o `1/2`, a soma `1/2 + η(1/2)` inteira, a forma geral `C_inf(θ)` e os multinomiais; o `1/2` não sai de Sárközy. Du–Lagarias e Du–Lagarias–Yangjit, lidos no corpo com a profundidade do `RES-T-291` §4, não têm a constante. A frase "parcela `i ≥ 2` mais a correção de paridade" de uma proposta anterior mistura duas decomposições: `η(1/2)√N` é o limite de `S_smooth − S_sf`, e a equivalência com `i ≥ 2` vale só se `S_g1 − S_sf = o(√N)` (`S_g1/√N` e `S_sf/√N` medem `0,49981` e `0,49992`). Pista de H1 aberta, **não afirmada**: Sander, J. reine angew. Math. 430 (1992), Teorema 3 (`OP-993`; só o enunciado foi lido, pelo crítico). `OP-986` não foi tocada. Comando: `node research/tarefas/T-291/outbox/codigo/sarkozy-conferencia.js`.

**Atualização T-298 (2026-11-24).** Nota datada aplicada pelo `revisor-integrador` (`integrador-t298`); o corpo e as notas anteriores não foram reescritos. Base: `RES-T-298`, parecer `RC-T-298` (maior, sem bloqueante). **Nenhum grau de certeza muda.** A "pista de H1 aberta, não afirmada" da nota de `T-291` (Sander, J. reine angew. Math. 430, Teorema 3) foi **lida no corpo** `[LIDO — Crelle 430, pp. 1–16 pela imagem; Lemas 1–8 e Teorema 2 tomados como publicados, Karatsuba [8] não lido]`: o teorema não impõe classe sobre `x`, define `A(P,x) = (log P / log x)²` na §2 (p. 2) e, com `J = 1`, `P = ⌊√N⌋`, `x ≥ θ₀N`, o erro é `o(π(P))` (potência `N^(−c/8)`, `c = c(ε)` não explícito; cota qualitativa, sem constante explícita e não testável nas escalas do projeto). Dele, pela dedução do §5 de `RES-T-298` (identidade de camadas em `σ` mais soma de Abel com peso `ln p`), **revista pelo crítico**, sai `Σ_{p≤√N} ln p · ψ(x/p) = O(N^(1/2 − δ))`, ou seja **H1\* com `δ` não efetivo**. A uniformidade do `O(·)` em `σ`, que o enunciado não afirma, foi lida da prova (eqs. (31)–(38)) pelo crítico e sobreviveu; a borda `σ > 1 − 4Δ`, ausente da prova impressa, fecha por monotonia de `D(σ)`. Fontes citadas por Sander e não lidas: Karatsuba [8], Titchmarsh 4.2 e 4.8, Vaughan. A parcela `η(1/2)·√N` de `C_inf(1/2)` confere com Mathematika 39, Teorema 1 `[LIDO — pp. 1–4]`; o `1/2` não consta nos Teoremas 1 e 2 nem em busca no texto extraído das pp. 5–12 (GNU grep 3.0, 1 arquivo, controle `q_a`), que não foram lidas linha a linha. **H1\* segue hipótese** (dedução sustentada no mérito, `RC-T-298`; falta a promoção pela barra de `AGENTS.md` §2.5); a forma segue hipótese do Guilherme Farias Lima. `T-289` deixa de ser o único caminho (`OP-984`); priorizá-la ou arquivá-la é decisão do planejador. Comando: `node research/tarefas/T-298/outbox/codigo/sander-conversao.js`.
