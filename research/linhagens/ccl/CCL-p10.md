---
id: CCL-p10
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/resultados/p10_p17_p18_espectro_resolucao_2026-05-10.md`
> - **digest da origem:** `e50aad32349ab349…`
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
# P10 + P17 + P18: Espectro, Resolucao Fina, Ponte Primorial

> Limite: `100,000` | Data: `2026-05-10 22:59`

---

## P10: Espectro de Fourier de mu(n)^2

Media de mu^2 = 0.607940 (esperado: 6/pi^2 = 0.607927)

### Picos nas frequencias teoricas (1/p^2)

| p | p^2 | freq | Power | Rank |
|---:|---:|---:|---:|---:|
| 2 | 4 | 0.250000 | 410751338 | 1 |
| 3 | 9 | 0.111110 | 55501856 | 3 |
| 5 | 25 | 0.040000 | 6523844 | 9 |
| 7 | 49 | 0.020410 | 1469915 | 49 |
| 11 | 121 | 0.008260 | 112029 | 310 |
| 13 | 169 | 0.005920 | 109197 | 322 |

### Top 10 picos espectrais

| Rank | Freq | Periodo | Power |
|---:|---:|---:|---:|
| 1 | 0.250000 | 4.00 | 410751338 |
| 2 | 0.500000 | 2.00 | 410467600 |
| 3 | 0.111110 | 9.00 | 55501856 |
| 4 | 0.222220 | 4.50 | 48910904 |
| 5 | 0.333330 | 3.00 | 39546664 |
| 6 | 0.444440 | 2.25 | 28696395 |
| 7 | 0.444450 | 2.25 | 18477697 |
| 8 | 0.333340 | 3.00 | 9846506 |
| 9 | 0.040000 | 25.00 | 6523844 |
| 10 | 0.240000 | 4.17 | 6476913 |

### Interpretacao

Frequencia 1/4 (p=2) tem rank **1** no espectro.
**CONFIRMADO**: o pico dominante e 1/4 = freq de 2^2.
A camada p^2 domina o espectro de mu^2!

---

## P17: R_sq(n)/n por omega(n) — Resolucao Fina

Constante base: prod(1-2/p^2) ~ 0.323810

| Tipo | N | Media R_sq/n |
|---|---:|---:|
| 4|n (non-sqfree) | 24,998 | **0.492903** |
| 9|n (non-sqfree) | 8,333 | **0.369679** |
| outro non-sqfree | 5,872 | **0.331177** |
| primo (w=1) | 9,588 | **0.322825** |
| semiprimo pq (w=2) | 23,312 | **0.322740** |
| sqfree w>=4 | 7,969 | **0.322657** |
| triplo pqr (w=3) | 19,919 | **0.322688** |

### Analise

- Primo vs semiprimo: 0.322825 vs 0.322740 (diff = 0.000086)
  **INDISTINGUIVEIS** dentro do universo squarefree.
- Triplo pqr: 0.322688

---

## P18: R_sq no Vazio Primorial

### Primorial P = 6 (2 spokes, phi/P = 0.3333)

| Regiao | N | Media R_sq/n |
|---|---:|---:|
| Vazio (spokes) | 33,331 | **0.323493** |
| Fora do vazio | 66,663 | 0.392782 |
| Vazio + sqfree | -- | 0.322746 |
| Vazio + non-sqfree | -- | 0.331231 |

### Primorial P = 30 (8 spokes, phi/P = 0.2667)

| Regiao | N | Media R_sq/n |
|---|---:|---:|
| Vazio (spokes) | 26,658 | **0.322916** |
| Fora do vazio | 73,312 | 0.386670 |
| Vazio + sqfree | -- | 0.322731 |
| Vazio + non-sqfree | -- | 0.326427 |

### Spoke-by-spoke (P=30)

| Spoke (n mod 30) | Media R_sq/n |
|---:|---:|
| 1 | 0.322682 |
| 7 | 0.322921 |
| 11 | 0.322944 |
| 13 | 0.322971 |
| 17 | 0.322983 |
| 19 | 0.322877 |
| 23 | 0.322999 |
| 29 | 0.323037 |

### Interpretacao P18

Spread entre spokes: 0.000356
**R_sq e UNIFORME dentro do vazio primorial.**
Os 8 spokes de mod 30 tem a mesma constante R_sq/n.
Confirmacao: a convolucao sqfree nao ve a estrutura do vazio.

---

## Sintese P10+P17+P18

```
P10: mu^2 tem picos em 1/p^2 — a camada quadratica e ESPECTRAL.
P17: Dentro do sqfree, primos = semiprimos = triplos (indistinguiveis).
P18: R_sq e uniforme nos spokes primoriais.

Conclusao: A convolucao squarefree 've' apenas duas coisas:
  1. Se n e squarefree ou nao (constantes diferentes)
  2. Quais p^2 dividem n (correcoes multiplicativas)

NAO ve: omega(n), primalidade, posicao no vazio primorial.
A camada p^2 e a UNICA estrutura visivel na convolucao.
```
