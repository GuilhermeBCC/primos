---
id: CCL-p15
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/resultados/p15_p16_c2_t3_escala_2026-05-10.md`
> - **digest da origem:** `02413b294342454f…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# P15 + P16: C2 como funcao de 6/pi^2 + T3 em escala

> Data: `2026-05-10 13:53`

---

## P15: Decomposicao de C2

### Formula exata

```
C2 = 2 * prod_{p>=3} (1 - 1/(p-1)^2)

Fator por fator:
  1 - 1/(p-1)^2 = [1 - 1/p^2] * R(p)

onde R(p) = p^3(p-2) / [(p-1)^3(p+1)]

Portanto:
  C2 = 2 * prod_{p>=3}(1-1/p^2) * prod_{p>=3} R(p)
     = 2 * (8/pi^2) * prod R(p)
     = (16/pi^2) * prod_{p>=3} R(p)
```

### Verificacao numerica (primos ate 10000)

- C2 (direto): **1.3203365930**
- C2 (reconstruido): 1.3203236330
- Erro: 1.30e-05
- 6/pi^2 = 0.6079271019
- 16/pi^2 = 1.6211389383
- prod R(p) = 0.8144419962
- (16/pi^2) * prod R(p) = 1.3203236330 = C2  ✓

### Tabela de R(p) vs aproximacao cubica

| p | R(p) exato | 1 - 2/p^3 | Erro |
|---:|---:|---:|---:|
| 3 | 0.84375000 | 0.92592593 | 8.22e-02 |
| 5 | 0.97656250 | 0.98400000 | 7.44e-03 |
| 7 | 0.99247685 | 0.99416910 | 1.69e-03 |
| 11 | 0.99825000 | 0.99849737 | 2.47e-04 |
| 13 | 0.99896660 | 0.99908967 | 1.23e-04 |
| 17 | 0.99955241 | 0.99959292 | 4.05e-05 |
| 19 | 0.99968278 | 0.99970841 | 2.56e-05 |
| 23 | 0.99982391 | 0.99983562 | 1.17e-05 |
| 29 | 0.99991345 | 0.99991800 | 4.55e-06 |
| 31 | 0.99992940 | 0.99993287 | 3.47e-06 |
| 37 | 0.99995883 | 0.99996052 | 1.69e-06 |
| 41 | 0.99996987 | 0.99997098 | 1.12e-06 |
| 43 | 0.99997393 | 0.99997484 | 9.20e-07 |
| 47 | 0.99998009 | 0.99998074 | 6.42e-07 |
| 53 | 0.99998617 | 0.99998657 | 3.95e-07 |

### Aproximacao cubica

- prod(1 - 2/p^3) para p>=3 = 0.9025236503
- prod R(p) exato = 0.8144419962
- Correcao quartica = 0.9024051569

```
RESULTADO P15:

  C2 = (16/pi^2) * 0.81444200
     = 1.621139 * 0.81444200
     = 1.320337

  A constante C2 dos twin primes e EXATAMENTE:
    C2 = (6/pi^2) * (8/3) * prod_{p>=3} R(p)

  Onde R(p) ~ 1 - 2/p^3 e a CORRECAO CUBICA.

  O fundo quadratico 6/pi^2 esta DENTRO de C2.
  A correcao cubica mede a 'deformacao' causada
  pela restricao de twin primes (gap=2).

  Conexao com P9-deep:
    P9-deep mostrou que gap=2 tem sqfree density ~ 3/pi^2.
    C2 contem 6/pi^2 como fator.
    O ratio 3/pi^2 aparece quando 6/pi^2 e dividido por 2
    (a restricao de paridade dos twins).
```

---

## P16: T3 em escala — Fragilidade CRT vs Squarefree

| Config | Trials | Frac. fragil | Frac. robusto | Ratio |
|---|---:|---:|---:|---:|
| B=23,K=10 | 50 | 0.6944 (209/301) | 0.4673 (93/199) | **1.4858** |
| B=31,K=15 | 40 | 0.7101 (245/345) | 0.4627 (118/255) | **1.5346** |
| B=37,K=20 | 30 | 0.7168 (243/339) | 0.4674 (122/261) | **1.5335** |

```
RESULTADO P16:

  Ratio medio fragil/robusto: 1.5180

  CONFIRMADO em escala: posicoes frageis (C=1) sao
  consistentemente MAIS squarefree que robustas (C>1).

  Interpretacao: redundancia de cobertura modular
  AUMENTA a probabilidade de contaminacao por p^2.
```
