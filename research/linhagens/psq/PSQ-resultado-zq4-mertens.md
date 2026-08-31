---
id: PSQ-resultado-zq4-mertens
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_zq4_mertens.md`
> - **digest da origem:** `7e73915006a8738b…`
> - **o original declara:** *"Status:** Validado computacionalmente até P₁₀ (primo 29, fita de 206MB)"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: zq4_mertens_bits.cpp

---
# ZQ4: Verificação de Mertens via Popcount — Resultado Computacional

> **Autor:** Guilherme Farias Lima
> **Data:** 2026-05-08
> **Código:** `codigo/scratch/zq4_mertens_bits.cpp`
> **Status:** Validado computacionalmente até P₁₀ (primo 29, fita de 206MB)

---

## 1. O que foi feito

Construímos fitas binárias para cada nível primorial (P₃ a P₁₀) usando a
arquitetura de 3 engrenagens do Motor Binário e medimos a fração de
sobreviventes usando **apenas popcount** — sem cálculo aritmético de φ(n)
ou fatoração.

### Procedimento
1. Iniciar com fita de 1 byte (`0xFF`) representando o domínio mod 30
2. Para cada primo p (7, 11, 13, ..., 29):
   - Clonar a fita p vezes (expansão fractal: memcpy)
   - Aplicar a mask binária do primo p (operação AND)
3. Medir `popcount(fita) / (len × 30)` = fração de sobreviventes

### Identidade verificada

A 3ª identidade de Mertens [1] afirma:

$$\prod_{p \leq x}\left(1-\frac{1}{p}\right) = \frac{e^{-\gamma}}{\ln x}\left(1 + O\left(\frac{1}{\ln x}\right)\right)$$

onde γ = 0.5772... é a constante de Euler-Mascheroni.

Verificamos que `popcount(fita_k) / (len_k × 30)` converge para
`e^(-γ) / ln(P_k)` com erro decrescente:

```
Nível  P_k    popcount/total    e^-γ/ln(P)     Ratio     Erro
P₃      5     0.266666666667    0.348854391480  0.7644    23.56%
P₄      7     0.228571428571    0.288533097913  0.7922    20.78%
P₅     11     0.207792207792    0.234146791120  0.8874    11.26%
P₆     13     0.191808191808    0.218896908016  0.8762    12.38%
P₇     17     0.180525356996    0.198170563027  0.9110     8.90%
P₈     19     0.171024022417    0.190684706846  0.8969    10.31%
P₉     23     0.163588195356    0.179065705404  0.9136     8.64%
P₁₀    29     0.157947223102    0.166738983420  0.9473     5.27%
```

### Verificação cruzada

Em todos os níveis, `popcount/(len×30)` coincide com `∏(1-1/p)`
(calculado aritmeticamente) com **precisão de 15 dígitos**. Isso confirma
que a fita binária codifica exatamente o produto de Euler truncado.

---

## 2. O que isso significa

### 2.1 A fita binária É o produto de Euler

O produto de Euler para primos até P_k:

$$\prod_{p \leq P_k}\left(1-\frac{1}{p}\right) = \frac{\varphi(P_k\#)}{P_k\#}$$

No Motor Binário, cada operação `sieve &= mask_p` aplica o fator $(1-1/p)$.
A fita resultante contém exatamente φ(P_k#) bits ligados num total de
P_k# posições representadas. O popcount mede φ sem calculá-lo.

**Isso transforma uma identidade da teoria analítica dos números em uma
operação de hardware (POPCNT).**

### 2.2 A convergência de Mertens é medível sem aritmética

A 3ª identidade de Mertens é tipicamente verificada computando
∏(1-1/p) com aritmética de ponto flutuante e comparando com e^(-γ)/ln(x).
Nosso método mede o lado esquerdo usando **apenas operações inteiras**
(memcpy, AND, popcount), eliminando erros de arredondamento float.

O valor medido é exato (inteiros) e a comparação com e^(-γ)/ln(P) usa
apenas uma divisão ao final.

### 2.3 Os gaps revelam a estrutura do vazio

A distribuição dos gaps entre sobreviventes a cada nível:

```
P₄  (7):   mean=1.17  var=0.14  max=2
P₅  (11):  mean=1.28  var=0.27  max=3
P₆  (13):  mean=1.39  var=0.41  max=5
P₇  (17):  mean=1.48  var=0.54  max=7
P₈  (19):  mean=1.56  var=0.68  max=9
P₉  (23):  mean=1.63  var=0.81  max=9
P₁₀ (29):  mean=1.69  var=0.92  max=9
```

- **Mean cresce como 1/frac_vazio** — consistente com a teoria
- **Variância cresce** — o vazio se torna mais irregular
- **Max gap cresce** — "desertos" maiores entre candidatos

A variância dos gaps está conectada à distribuição de zeros da função
zeta de Riemann [2]. Se a variância cresce mais lento que o mean²,
isso é consistente com a Hipótese de Riemann.

---

## 3. Para que serve

### 3.1 Verificação experimental de identidades analíticas
Este método permite verificar identidades da teoria analítica dos números
(Mertens, Euler, constante de Mertens) usando **operações de hardware**
em vez de aritmética de ponto flutuante. A precisão é limitada apenas
pelo tamanho da fita, não pela precisão do float.

### 3.2 Ponte entre teoria dos números e arquitetura de computadores
A correspondência:
- `memcpy` = clonagem primorial (C06: construção recursiva)
- `AND` = filtro de Euler (C07: filtro × anti-filtro)
- `popcount` = medição de φ(P#) (C10: vazio como objeto)
- Hierarquia de cache = horizontes dos domínios primoriais

Isso pode abrir linhas de pesquisa em:
- **Aceleração por hardware** de verificações em teoria dos números
- **Analogias físicas** entre distribuição de primos e fenômenos de onda
- **Benchmarks teóricos** para operações de memória (o Mertens como
  benchmark de bandwidth)

### 3.3 Base para verificação computacional da Hipótese de Riemann
A variância dos gaps entre sobreviventes da fita está ligada à
distribuição de zeros da zeta [2][3]. Se pudermos medir essa variância
a escalas suficientemente grandes (usando o Motor Binário em streaming),
obtemos evidência computacional sobre a regularidade da distribuição
de primos — que é o conteúdo da Hipótese de Riemann.

### 3.4 Didática e visualização
A fita binária é uma **representação tangível** do Produto de Euler.
Pode ser usada para ensinar:
- Por que os primos rareiam (cada AND remove uma fração)
- O que é a constante de Mertens (o limite da rarefação)
- Como o Produto de Euler conecta primos individuais à função zeta

---

## 4. Referências

[1] F. Mertens, "Ein Beitrag zur analytischen Zahlentheorie",
    *Journal für die reine und angewandte Mathematik*, vol. 78, pp. 46–62, 1874.
    A 3ª identidade de Mertens: ∏(1-1/p) ~ e^(-γ)/ln(x).

[2] H.L. Montgomery, "The pair correlation of zeros of the zeta function",
    *Proc. Sympos. Pure Math.*, vol. 24, pp. 181–193, 1973.
    Conecta a distribuição de gaps entre primos com zeros da zeta.

[3] A. Granville, "Harald Cramér and the distribution of prime numbers",
    *Scandinavian Actuarial Journal*, 1995.
    Modelos probabilísticos para gaps entre primos e suas variâncias.

[4] K. Soundararajan, "The distribution of prime numbers", in
    *Equidistribution in Number Theory, An Introduction*, NATO Science Series, 2007.
    Relação entre variância de contagens de primos e RH.

---

## 5. Conexões com a pesquisa existente

| Contribuição | Conexão com ZQ4 |
|-------------|-----------------|
| C06 (Construção recursiva) | O clone (memcpy) da fita É a translação de spokes |
| C07 (Filtro × Anti-filtro) | O AND sobre a fita É o filtro; popcount mede seu efeito |
| C10 (Vazio como objeto) | A fita É o vazio materializado; popcount = |V| |
| C03 (Intrusos) | Os primos da mask são os intrusos do próximo domínio |
| C05 (Bootstrap) | Cada nível gera a fita para filtrar o próximo |

---

## 6. Limitações e próximos passos

### Limitações
- A fita de P₁₀ (primo 29) tem 206MB. P₁₁ (primo 31) teria 6.4GB.
- A convergência de Mertens é **lenta** (O(1/ln P)), precisando de muitos
  níveis para alta precisão.
- Os gaps medidos são sobre a fita (domínio da roda), não sobre
  números naturais diretamente.

### Próximos passos
1. **Streaming:** Em vez de construir a fita inteira, processar em
   janelas de 32KB e acumular popcount — escala para P₁₅+.
2. **Variância dos gaps:** Medir σ²/μ² a cada nível e comparar com
   predições baseadas na Hipótese de Riemann.
3. **Visualização:** Renderizar a fita como imagem 2D (giro × casa)
   para revelar padrões fractais.
