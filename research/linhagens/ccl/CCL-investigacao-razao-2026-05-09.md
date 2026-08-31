---
id: CCL-investigacao-razao-2026-05-09
tipo_documento: estudo.registro_execucao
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/resultados/investigacao_razao_2026-05-09.md`
> - **digest da origem:** `81a0dc140ffbc86a…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `referencia_primaria`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Investigacao: Razao Compostos Squarefree / Primos

> Correcao do bug P7: omega agora calculado corretamente para todos os primos.
> Data: `2026-05-09 19:48`

---

## 1. Razao Compostos Squarefree / Primos por Escala

A razao teorica e:

```
R(N) = Q(N) / pi(N) - 1 = (6/pi^2) * ln(N) - 1
```

onde Q(N) = squarefree ate N, pi(N) = primos ate N.

| N | Primos | Squarefree | Comp. SqFree | Razao medida | Razao teorica | Erro |
|---:|---:|---:|---:|---:|---:|---:|
| 10,000 | 1,229 | 6,083 | 4,853 | 3.9487 | 4.5992 | 0.6505 |
| 100,000 | 9,592 | 60,794 | 51,201 | 5.3379 | 5.9990 | 0.6611 |
| 1,000,000 | 78,498 | 607,926 | 529,427 | 6.7445 | 7.3988 | 0.6544 |
| 10,000,000 | 664,579 | 6,079,291 | 5,414,711 | 8.1476 | 8.7986 | 0.6510 |

### Observacao

A razao **cresce como ln(N)**. Isso significa que, em escalas maiores,
os primos se tornam uma fracao cada vez menor do universo squarefree.

Isso e consistente com o PNT: pi(N) ~ N/ln(N), enquanto Q(N) ~ (6/pi^2)*N.

```
primos / squarefree ~ (N/ln(N)) / ((6/pi^2)*N) = pi^2 / (6*ln(N))
```

Para N = 10^7:  primos ~ 10.93% dos squarefree
Para N = 10^10: primos ~ 7.14% dos squarefree (estimado)
Para N = 10^20: primos ~ 3.57% dos squarefree (estimado)

---

## 2. Distribuicao de omega(n) nos Squarefree (N = 10,000,000)

| omega | Nome | Contagem | % dos squarefree | % dos inteiros |
|---:|---|---:|---:|---:|
| 0 | Unidade (n=1) | 1 | 0.0000% | 0.0000% |
| 1 | **Primos** (p) | 664,579 | 10.9319% | 6.6458% |
| 2 | Semiprimos (pq) | 1,903,878 | 31.3174% | 19.0388% |
| 3 | Triplos (pqr) | 2,086,746 | 34.3255% | 20.8675% |
| 4 | Quadruplos (pqrs) | 1,103,888 | 18.1582% | 11.0389% |
| 5 | Quintuplos | 286,758 | 4.7170% | 2.8676% |
| 6 | Sextuplos | 32,396 | 0.5329% | 0.3240% |
| 7 | Septuplos | 1,044 | 0.0172% | 0.0104% |
| 8 | Octuplos | 1 | 0.0000% | 0.0000% |

### Camada dominante

A camada com mais inteiros e **omega=3** (Triplos (pqr)) com 2,086,746 inteiros (34.33% dos squarefree).

### Conexao com Erdos-Kac

O teorema de Erdos-Kac diz que omega(n) e aproximadamente normal
com media ln(ln(N)) = 2.7799 e variancia ln(ln(N)).

Valores medidos dos squarefree:

- Media de omega: **2.7608** (Erdos-Kac prediz: 2.7799)
- Variancia de omega: **1.1142** (Erdos-Kac prediz: 2.7799)

---

## 3. Primos como Fracao do Squarefree — Evolucao com N

| N | Primos | % dos squarefree | Predicao pi^2/(6*ln(N)) |
|---:|---:|---:|---:|
| 10,000 | 1,229 | 20.2038% | 17.8596% |
| 100,000 | 9,592 | 15.7779% | 14.2877% |
| 1,000,000 | 78,498 | 12.9124% | 11.9064% |
| 10,000,000 | 664,579 | 10.9319% | 10.2055% |

### Interpretacao

```
Os primos sao a camada omega=1 do universo squarefree.
Sua fracao DIMINUI com N como 1/ln(N).

Isso significa:
  - Em escalas pequenas, primos dominam os squarefree.
  - Em escalas grandes, compostos squarefree (pq, pqr, ...) dominam.
  - 6/pi^2 mede o universo TOTAL sem repeticoes,
    do qual os primos sao apenas a ponta visivel.
```

---

## 4. Conexao com a Tese Quadrado-Primo

### O que estes dados mostram

1. **Primos = atomos do squarefree**: todo squarefree e produto de primos
   distintos. Os primos sao os atomos irredutiveis.

2. **A razao cresce como ln(N)**: a cada escala, mais compostos squarefree
   aparecem. Os primos sao diluidos pela combinatoria de pq, pqr, etc.

3. **6/pi^2 mede o fundo completo**: nao so os primos, mas todas as
   combinacoes sem repeticao. Os primos sao a primeira camada (omega=1)
   de um espectro que vai ate omega ~ ln(ln(N)).

4. **Sem repeticao e o principio unificador**: o que une primos, semiprimos
   squarefree, triplos squarefree etc. e a ausencia de repeticao na
   fatoracao. O detector e mu(n)^2.

### Correcao da leitura anterior

O resultado P7 original mostrava razao ~ 2 (compostos/primos).
Isso era ARTEFATO de um bug: primos > sqrt(N) tinham omega=0.

A razao real em N=10,000,000 e **8.15** (nao 2).

A razao teorica e (6/pi^2)*ln(N) - 1 e cresce sem limite.
