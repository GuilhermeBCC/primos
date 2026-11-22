---
id: EVD-A-BRAIN-C-094
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-06
atualizado_em: 2026-11-22
alvo: "[[research/evidencias/brain/C-094/evidencia.md#^A-BRAIN-C-094]]"
tipo_enunciado: estimativa
estado_epistemico: apoiado_parcialmente
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-094
legado_status: PARTIAL
legado_claim_sha256: 4794861e8a54f3d28eef7ebb86197a9f07b16b86b43fa3471efe3a89adac59d8
legado_evidencia_sha256: 1d87a1a89c7c10b21d9c584d6686d1c630ecf32fb5f39d6d09a155074c7ff1ee
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[fontes-legadas/brain/REGISTRY.md]]'
---

# Dossiê preparado — C-094

> [!afirmacao] A-BRAIN-C-094 — estimativa
> Teorema da Densidade Nula de Binomiais Squarefree decaindo como $O(N^{-0.415})$
> Evidência: [[research/evidencias/brain/C-094/evidencia.md]]
^A-BRAIN-C-094

## Estado legado

- Status: PARTIAL
- Escopo: F-08
- Data: 30/mai

## Evidência registrada no legado

`19_squarefree_binomial_density.py`. **Auditoria P-012:** expoente $-0.415$ é **fit empírico sem forma fechada** → "lei de potência empírica **R2**", não "Teorema Provado". Lit. próxima: Sárközy; Granville–Ramaré

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Nota datada 2026-11-22 — o que o 0,415 é e qual é o expoente-limite para D=2 (T-287)

`T-287`, origem `OP-977`, base `RES-T-286` e `RC-T-286`. Não toca o enunciado de C-094, nem
`estado_epistemico`, `rigor` ou `legado_*`, nem a linha do REGISTRY: só registra o que o 0,415
é e o que o Corolário 1 de Granville–Ramaré diz do expoente da densidade.

- **O que o 0,415 é.** É `log2(4/3)` = `2 − log2 3` = 0,415037: o expoente da base da cota
  superior analítica `N_4(2^m)/[2^m(2^m+1)/2]` = `(3/4)^m (1+(m−1)/9) · 2/(1+2^−m)`, onde
  `N_4(2^m) = 3^m (1+(m−1)/9)` conta os `C(n,k)`, `0 ≤ k ≤ n < 2^m`, não divisíveis por 4. A
  conta está em `23_Rota_Teorema_Densidade_Nula_Squarefree_Kummer.md` do legado (recuperada de git; a
  Rota 16, que prova o `N_4`, não foi lida), e traz o fator `ln N`: `O(ln N · N^−0,415)`. **Não é
  ajuste, nem estimador sobre dados, nem valor pré-assintótico**, e nenhum dado do script legado dá
  0,415. [RES-T-287 §3.2, `C`]
- **O script não mede expoente.** `19_squarefree_binomial_density.py` (git, blob `50f813f2…`) imprime,
  para `m = 1..10` (N = 2^m linhas, até 1024), a contagem squarefree, a cota, a razão e a
  densidade; não calcula inclinação, ajuste nem erro (zero ocorrências em 1 arquivo, com controle
  positivo). A contagem exata independente reproduz as colunas `total`, `SF` e `bound` do CSV que
  ele gravou, 10 de 10 linhas, e confere `N_4 = 3^m(1+(m−1)/9)` e `SF ≤ N_4` para m = 1..10. O
  script Python não foi executado (o ambiente não tem `numpy`). [RES-T-287 §3.2, `C` e `L`]
- **A definição de densidade, dentro da nota (achado maior 2 de `RC-T-286`).** No script, a
  densidade é `squarefree / total`, com `total = N(N+1)/2` e N = 2^m: contagem de binomiais
  squarefree no triângulo de N linhas, dividida pelos N(N+1)/2 pares `(n,k)`. É a quantidade que o
  Corolário 1 controla (número de binomiais squarefree com n ≤ N, dividido pela área do triângulo);
  a diferença `n < N` contra `n ≤ N` não muda o expoente. Isto vem do código, não de hipótese.
  [RES-T-287 §3.2, comando `L`]
- **O expoente medido da densidade squarefree sobe para 1.** Expoente local entre `m−1` e `m`:
  0,7605 (m=5); 0,5646 (6); 0,8505 (7); 0,7596 (8); 0,9564 (9); 1,0436 (10). OLS em m = 7..10:
  0,9235. A contagem squarefree por linha fica em 10 a 12 (m = 7..10: 10,08; 11,86; 12,20; 11,82).
  Esses valores são pré-assintóticos (N ≤ 1024) e **não** provam nada sobre o limite. [RES-T-287
  §3.2, `C`]
- **O expoente-limite para D=2 é 1, pelo Corolário 1.** Granville–Ramaré 1996, Corolário 1: há
  `~ τ₇ N` binomiais squarefree até N, `τ₇ ≈ 10,66` [LIDO — enunciado, p. 4; prova não lida]. Com
  ~N²/2 binomiais no triângulo, a densidade é `~ 2τ₇/N`: ordem exata N⁻¹. **Isto vem do Corolário
  1 publicado em 1996, não da Proposição de `T-286`**: D=2 não é novo, e a condição "se a Proposição
  passar a barra" não se aplica a C-094. A transcrição do enunciado traz `k < n` e `τ₇ = 2Σc_k`,
  que só casa com `0 ≤ k ≤ n`; `RC-T-286` (achado 3) trata o `k < n` como deslize de impressão e
  esta nota não depende do valor de `τ₇`.
- **O que fica de pé.** `O(N^−0,415)` segue verdadeiro **como cota superior**: a Rota 23 do legado
  o dá com o fator `ln N` extra, e o Corolário 1 o dá sem ele, porque N⁻¹ ≤ N⁻⁰·⁴¹⁵. É cota
  frouxa: o expoente da densidade é 1, não 0,415.
- **O que esta nota diz da etiqueta do REGISTRY.** O REGISTRY e a proposta `P-012` chamam o 0,415
  de "fit empírico sem forma fechada". Com o texto da Rota 23 e o script 19 à frente, o 0,415 **tem**
  forma fechada (`log2(4/3)`) e não é ajuste: é o expoente de uma cota. Não é uma correção do
  REGISTRY (que não se edita) nem uma retratação; é a descrição do que os artefatos lidos mostram.
  A frase da proposta `P-012` sobre "erro < 0,01" e "N ≤ 10⁷" não corresponde ao que o script 19
  recuperado calcula (registrada à parte, `RES-T-287` §5).
- **O que a nota NÃO faz.** Não muda o `apoiado_parcialmente` nem o `R2`; não afirma que a
  prova de `N_4` da Rota 16 vale (conferida só para m ≤ 10); não afirma o limite 1 sem a
  condição de que o Corolário 1 valha como transcrito (a prova dele não foi conferida por papel algum do
  fluxo); não declara originalidade.

Fontes: Granville–Ramaré, Mathematika 43 (1996) 73–107, Corolário 1 [LIDO — enunciado, p. 4; provas
não lidas; profundidade herdada de `RES-T-286` §2 e `RC-T-286`; o PDF, `sha256` `2fc57e71…ad63`, não
foi aberto por `T-287`];
[[research/tarefas/T-286/outbox/resultado.md]] (`RES-T-286` §2 e §6);
[[research/revisoes/RC-T-286-t-286-a-prova-sobrevive-nota-de-escopo-de-c-073-e-c-094-afir.md]]
(`RC-T-286`, achados 2 e 3); script legado `19_squarefree_binomial_density.py` e texto
`23_Rota_Teorema_Densidade_Nula_Squarefree_Kummer.md` (git, pai de `329f324e`, blobs `50f813f2…` e
`314909bf…`); [[research/tarefas/T-287/outbox/resultado.md]].

## Proveniência e reprodução

Fonte: [[fontes-legadas/brain/REGISTRY.md]]. SHA-256 do arquivo: `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`.
