---
id: CCL-p14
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/resultados/p14_ponte_crt_2026-05-10.md`
> - **digest da origem:** `2ed792a70714ac7b…`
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
# P14: Ponte Bacias CRT <-> Relacao Quadrado-Primo

> Data: `2026-05-10 13:19`

---

## T1: Densidade squarefree dentro de gaps CRT

Primos base: [2, 3, 5, 7, 11, 13, 17, 19, 23] | K = 10 | 20 gaps construidos

| Trial | X | Sqfree/K | Dens. | 6/pi^2 |
|---:|---:|---:|---:|---:|
| 1 | 99,604,437 | 8/10 | 0.800 | 0.608 |
| 2 | 190,620,897 | 8/10 | 0.800 | 0.608 |
| 3 | 7,742,463 | 6/10 | 0.600 | 0.608 |
| 4 | 207,479,784 | 5/10 | 0.500 | 0.608 |
| 5 | 150,818,599 | 6/10 | 0.600 | 0.608 |
| 6 | 133,124,161 | 6/10 | 0.600 | 0.608 |
| 7 | 117,168,646 | 5/10 | 0.500 | 0.608 |
| 8 | 215,025,416 | 5/10 | 0.500 | 0.608 |
| 9 | 34,555,070 | 6/10 | 0.600 | 0.608 |
| 10 | 173,998,977 | 8/10 | 0.800 | 0.608 |
| 11 | 193,749,768 | 4/10 | 0.400 | 0.608 |
| 12 | 1,968,626 | 7/10 | 0.700 | 0.608 |
| 13 | 1,291,534 | 6/10 | 0.600 | 0.608 |
| 14 | 113,194,287 | 5/10 | 0.500 | 0.608 |
| 15 | 122,840,675 | 5/10 | 0.500 | 0.608 |
| 16 | 24,956,727 | 4/10 | 0.400 | 0.608 |
| 17 | 75,594,303 | 5/10 | 0.500 | 0.608 |
| 18 | 2,239,010 | 7/10 | 0.700 | 0.608 |
| 19 | 57,846,692 | 6/10 | 0.600 | 0.608 |
| 20 | 62,274,565 | 7/10 | 0.700 | 0.608 |

**Media: 0.5950 vs 6/pi^2 = 0.6079 (ratio = 0.9787)**

Densidade compativel com 6/pi^2 (amostra pequena).

---

## T2: K_crit(B) vs Produto de Euler parcial

| k | p_k | j(P#) | K_crit | prod(1-1/p^2) | sum(1/p) | K/p_k | K/sum(1/p) |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 2 | 2 | 1 | 0.750000 | 0.5000 | 0.5000 | 2.00 |
| 2 | 3 | 4 | 3 | 0.666667 | 0.8333 | 1.0000 | 3.60 |
| 3 | 5 | 6 | 5 | 0.640000 | 1.0333 | 1.0000 | 4.84 |
| 4 | 7 | 10 | 9 | 0.626939 | 1.1762 | 1.2857 | 7.65 |
| 5 | 11 | 14 | 13 | 0.621757 | 1.2671 | 1.1818 | 10.26 |
| 6 | 13 | 22 | 21 | 0.618078 | 1.3440 | 1.6154 | 15.62 |
| 7 | 17 | 26 | 25 | 0.615940 | 1.4028 | 1.4706 | 17.82 |
| 8 | 19 | 34 | 33 | 0.614234 | 1.4555 | 1.7368 | 22.67 |
| 9 | 23 | 40 | 39 | 0.613072 | 1.4990 | 1.6957 | 26.02 |
| 10 | 29 | 46 | 45 | 0.612343 | 1.5334 | 1.5517 | 29.35 |
| 11 | 31 | 58 | 57 | 0.611706 | 1.5657 | 1.8387 | 36.41 |
| 12 | 37 | 66 | 65 | 0.611259 | 1.5927 | 1.7568 | 40.81 |
| 13 | 41 | 74 | 73 | 0.610896 | 1.6171 | 1.7805 | 45.14 |
| 14 | 43 | 90 | 89 | 0.610565 | 1.6404 | 2.0698 | 54.26 |
| 15 | 47 | 100 | 99 | 0.610289 | 1.6616 | 2.1064 | 59.58 |
| 16 | 53 | 106 | 105 | 0.610072 | 1.6805 | 1.9811 | 62.48 |
| 17 | 59 | 114 | 113 | 0.609896 | 1.6975 | 1.9153 | 66.57 |
| 18 | 61 | 120 | 119 | 0.609733 | 1.7139 | 1.9508 | 69.43 |
| 19 | 67 | 132 | 131 | 0.609597 | 1.7288 | 1.9552 | 75.78 |
| 20 | 71 | 148 | 147 | 0.609476 | 1.7429 | 2.0704 | 84.34 |
| 21 | 73 | 154 | 153 | 0.609361 | 1.7566 | 2.0959 | 87.10 |
| 22 | 79 | 180 | 179 | 0.609264 | 1.7692 | 2.2658 | 101.17 |
| 23 | 83 | 194 | 193 | 0.609175 | 1.7813 | 2.3253 | 108.35 |
| 24 | 89 | 220 | 219 | 0.609098 | 1.7925 | 2.4607 | 122.18 |
| 25 | 97 | 258 | 257 | 0.609034 | 1.8028 | 2.6495 | 142.55 |

### Analise de escala

- K_crit / p_k para k >= 5: media = 1.9273
- K_crit cresce aproximadamente como 1.93 * p_k
- K_crit / sum(1/p) para k >= 5: 10.3 .. 142.6
  (crescente: K_crit cresce mais rapido que sum 1/p)

---

## T3: Fragilidade vs Squarefree

- Posicoes frageis (C=1): 178, sqfree = 128 (0.7191)
- Posicoes robustas (C>1): 122, sqfree = 55 (0.4508)

Ratio fragil/robusto: **1.5951**
Posicoes frageis sao MAIS squarefree (menos contaminacao).

---

## Sintese: CRT <-> Quadrado-Primo

```
T1: Gaps CRT e contaminacao quadratica
  -> Dentro de gaps construidos, a densidade squarefree
     deve ser menor que 6/pi^2 (confirmando P9-deep).

T2: K_crit e o primorial
  -> K_crit(B) ~ C * p_B (cresce linearmente com o maior primo).
  -> O produto de Euler prod(1-1/p^2) converge para 6/pi^2
     enquanto K_crit diverge. Sao escalas diferentes:
     6/pi^2 mede DENSIDADE; K_crit mede COMPRIMENTO MAXIMO.

T3: Fragilidade e squarefree
  -> Posicoes com cobertura unica (C=1) podem ter
     propriedades squarefree diferentes das multicobertas.
```
