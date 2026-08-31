---
id: SHD-dna-primorial-tabela4-v2
tipo_documento: formal.modelo_teorico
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
> - **origem legada:** `obsidian/brain/shared/teorias/dna_primorial_tabela4_v2.md`
> - **digest da origem:** `c5bde4a0ab60a622…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_organizacao_teorias.py

---
# DNA Primorial e Tabela 4 — v2

> Autoria da pesquisa: Guilherme Farias Lima.
> Versão organizada a partir de `tabela4.md`, `dna_primorial_tabela4.md` e `geometria_tabela4.md`.
> Validação computacional desta organização: `validar_organizacao_teorias.py`.

---

## 1. Status dos documentos-fonte

`tabela4.md` e `dna_primorial_tabela4.md` são duplicatas exatas por hash. O conteúdo bruto das duas fontes foi preservado. Esta v2 é a leitura canônica, organizada em:

1. representação em base primorial mista;
2. padrões estruturais observados;
3. portais de conjugação;
4. geometria multidimensional;
5. implicações e alertas.

---

## 2. Representação em base primorial mista

A decomposição usada pela Tabela 4 é greedy da maior base para a menor:

```text
curr = N
para cada base, da maior para a menor:
    k = curr ÷ base
    curr = curr mod base
semente = curr final
```

Exemplo de forma geral:

$$P = k_1 \times 2 + k_2 \times 6 + k_3 \times 30 + k_4 \times 210 + \cdots + 1$$

Os coeficientes são coordenadas de uma base primorial mista. A base não é homogênea como a decimal; os pesos são $2,6,30,210,\ldots$.

---

## 3. Padrões estruturais

### 3.1. SEMENTE SEMPRE = 1

Todo primo maior que 2 decomposto nessa base termina com semente 1. A razão é:

- primos maiores que 2 são ímpares;
- na menor base, a paridade é resolvida pela decomposição módulo 2;
- a classe coprima sobrevivente na etapa final é o resto 1.

### 3.2. Fator 1 na Base 2: coeficiente em {0, 2}

O coeficiente da Base 2 aparece como 0 ou 2 para primos nas observações da fonte:

- $k=0$: cauda congruente a 1 no passo final;
- $k=2$: contribuição $2\times2=4$, produzindo cauda do tipo 5;
- $k=1$ produziria paridade incompatível com primos maiores que 2.

### 3.3. Coeficiente máximo

Para cada coluna, a fonte registra:

$$K_{\max} = P_{next} - 1$$

| Coluna | Base | $K_{\max}$ | $P_{next}-1$ |
|---|---:|---:|---:|
| Base 2 | 2 | 2 | 3 - 1 = 2 |
| Base 6 | 6 | 4 | 5 - 1 = 4 |
| Base 30 | 30 | 6 | 7 - 1 = 6 |

Interpretação: a Tabela 4 atua como sistema de raiz mista em que cada coluna recebe uma faixa controlada pelo próximo primo.

---

## 4. Portais de conjugação dos compostos 30k+1

Se $N \equiv 1 \pmod{30}$ e $N=f_1f_2$, então:

$$
(f_1 \bmod 30)(f_2 \bmod 30) \equiv 1 \pmod{30}
$$

Os 6 portais de pares de spokes na Base 30 são:

| # | Par | Produto | Tipo | Cauda T4 de $s_1$ | Cauda T4 de $s_2$ |
|---:|---|---|---|---|---|
| 1 | (1, 1) | $1×1 \equiv 1$ | identidade | `0×6 + 0×2 + 1` | `0×6 + 0×2 + 1` |
| 2 | (7, 13) | $7×13=91\equiv1$ | cruzado inverso | `1×6 + 0×2 + 1` | `2×6 + 0×2 + 1` |
| 3 | (11, 11) | $121\equiv1$ | auto-inverso | `1×6 + 2×2 + 1` | `1×6 + 2×2 + 1` |
| 4 | (17, 23) | $391\equiv1$ | cruzado inverso | `2×6 + 2×2 + 1` | `3×6 + 2×2 + 1` |
| 5 | (19, 19) | $361\equiv1$ | auto-inverso | `3×6 + 0×2 + 1` | `3×6 + 0×2 + 1` |
| 6 | (29, 29) | $841\equiv1$ | espelho negativo | `4×6 + 2×2 + 1` | `4×6 + 2×2 + 1` |

A cauda da Tabela 4 é formada pelos coeficientes menores que a Base 30: Base 6, Base 2 e semente. Ela determina o spoke módulo 30.

Exemplos preservados:

```text
59    = 1×30 + [4×6 + 2×2 + 1]          cauda = 29
509   = 2×210 + 2×30 + [4×6 + 2×2 + 1]  cauda = 29
30031 = 59 × 509                         portal 29×29
```

```text
7   = [1×6 + 0×2 + 1]          cauda = 7
43  = 1×30 + [2×6 + 0×2 + 1]   cauda = 13
301 = 7 × 43                   portal 7×13
```

Frequência registrada para compostos $30k+1$, $k=1..100$:

| Portal | Frequência | Percentual |
|---|---:|---:|
| 7×13 | 18 | 36.7% |
| 11×11 | 9 | 18.4% |
| 17×23 | 8 | 16.3% |
| multi-fator | 5 | 10.2% |
| 19×19 | 4 | 8.2% |
| 29×29 | 3 | 6.1% |
| 1×1 | 2 | 4.1% |

---

## 5. Generalização hierárquica

O padrão dos portais se repete por nível:

| Base | Portais registrados |
|---|---:|
| 6 | 2 |
| 30 | 6 |
| 210 | 48 |
| 2310 | 480 |

Para compostos com três ou mais fatores, a regra vira:

$$
\prod_i (f_i \bmod 30) \equiv 1 \pmod{30}
$$

Exemplos preservados:

- $510511 = 19 \times 97 \times 277$; resíduos $19,7,7$; produto $19\times7\times7=931\equiv1\pmod{30}$.
- $240241 = 37 \times 43 \times 151$; resíduos $7,13,1$; produto $7\times13\times1=91\equiv1\pmod{30}$.

---

## 6. Geometria Multidimensional

Na interpretação geométrica, os números são coordenadas em base primorial mista. Exemplo preservado:

$$239 = 1\times210 + 0\times30 + 4\times6 + 2\times2 + 1$$

Coordenada:

```text
[1, 0, 4, 2, 1]
```

Leituras principais:

- A roda é a sombra 1D de uma estrutura modular multidimensional.
- O vazio é o conjunto de coordenadas cuja projeção nas bases menores permanece coprima.
- Os spokes são túneis sobreviventes aos cortes por $2,3,5,\ldots$.
- O lixo aparece quando primos maiores que a base se multiplicam dentro desses túneis.

---

## 7. Relações com padrões observados

### 7.1. Ressonância de primos gêmeos

No ciclo da Base 30:

```text
spoke 29 no ciclo k:     k×30 + 4×6 + 2×2 + 1
spoke 1 no ciclo k+1: (k+1)×30 + 0×6 + 0×2 + 1
```

O salto de 29 para 1 é o transbordo do odômetro das bases menores. Entre eles não cabe múltiplo de 2, 3 ou 5.

### 7.2. Clustering

Os compostos intra-vazio são gerados por primos superiores multiplicando-se. Quando um primo superior atinge uma posição de um ciclo, ele não cobre todos os spokes daquele ciclo ao mesmo tempo. Isso induz bolsões locais de sobrevivência.

### 7.3. Ortogonalidade entre ciclos

O avanço de $k\times30$ para $(k+1)\times30$ segue o eixo da Base 30, mas os primos que eliminam compostos têm períodos como 7, 11 e 13. Como $30 \bmod 7 = 2$, $30 \bmod 11 = 8$ e assim por diante, o próximo ciclo não é definido por uma cópia local simples do anterior.

---

## 8. Implicação para fatoração

Se $N=pq$, então os spokes de $p$ e $q$ precisam ser compatíveis com o spoke de $N$ em cada base. Para $N\equiv1\pmod{30}$, por exemplo, os fatores só podem estar nos portais listados na seção 4.

Isso transforma parte da busca por fatores em alinhamento de coordenadas primoriais:

$$N = (\text{polinômio primorial de }p)(\text{polinômio primorial de }q)$$

As caudas dos dois polinômios precisam obedecer às restrições modulares do spoke de $N$.

---

## 9. Alertas e limites

- A redução de espaço por portais é uma restrição modular; ela não é, sozinha, um algoritmo completo de fatoração.
- A frequência dos portais foi registrada para uma janela pequena de compostos $30k+1$; ela não deve ser extrapolada sem novo teste computacional.
- A fonte bruta contém trechos de conversa e comandos; esta v2 reorganiza o conteúdo matemático, mas preserva os arquivos originais.
- A aplicação a RSA precisa passar por validação específica no objetivo 3 antes de ser tratada como avanço algorítmico.

---

## 10. Referências internas

- `tabela4.md` — fonte bruta, duplicata exata de `dna_primorial_tabela4.md`.
- `dna_primorial_tabela4.md` — fonte bruta, duplicata exata de `tabela4.md`.
- `geometria_tabela4.md` — interpretação geométrica.
- `dominios_primoriais_v2.md` — conexão com DP, intrusos e zona segura.
- `serie_geometrica_primorial_v3.md` — conexão com séries geométricas e Produto de Euler.
