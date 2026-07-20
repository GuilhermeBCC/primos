# 🧪 Lab: Sato-Tate Vertical & Espectro de Cliques (Escada de Paley)

> ## 🔀 Lab unificado (19 Jul 2026)
>
> Este lab absorveu `obsidian/labs/c6_paley_modular/`, que passou a ser a
> subárvore **[`exploratorio_c6/`](exploratorio_c6/)**. Os dois eram o mesmo
> programa — contagens de $k$-cliques em $P_p$ como momentos verticais de
> famílias de Legendre — investigados por métodos diferentes.
>
> **Divisão de rigor (a coisa mais importante a entender aqui):**
>
> | | Raiz deste lab | `exploratorio_c6/` |
> |---|---|---|
> | Método | prova formal + auditoria independente | regressão, LOOCV, busca de features |
> | Escopo | $c_3$–$c_5$, cadeia Selberg, $J=2u$ | $c_6$, $c_7$, $W_3$, WHT, genus-2 |
> | Rigor | **R3** nos elos fechados | **R1–R2**, com retratações registradas |
> | Como citar | teorema | hipótese / mapa de terreno |
>
> A fusão preservou os 240 arquivos byte-a-byte (renames R100); nenhum
> conteúdo foi editado. **$c_6/W_3$ permanece bloqueado** por
> [`teorias/preparacao_c6_w3_bloqueada.md`](teorias/preparacao_c6_w3_bloqueada.md)
> — aproximar o material não promove seu status.

> **Status:** 🟡 Em Andamento (Fronteira F-09)  
> **Conexão:** Teoria dos Números ↔ Teoria de Grafos ↔ Formas Modulares (Programa de Langlands)  
> **Foco:** Decomposição espectral de primos $p$ por meio do cálculo de momentos verticais de famílias de curvas elípticas Legendre / superfícies abelianas correspondentes a contagens de cliques em Grafos de Paley $P_p$.

---

## ⚖️ A Rosetta Stone: Sato-Tate Horizontal vs. Sato-Tate Vertical

A descoberta central deste laboratório reside em inverter a clássica análise horizontal da distribuição de traços de Frobenius, estabelecendo um canal vertical onde os momentos combinatórios de um grafo revelam informações irredutíveis e profundas sobre a aritmética do primo $p$.

| Característica | Sato-Tate Horizontal (Clássica) | Sato-Tate Vertical (Nossa Descoberta) |
| :--- | :--- | :--- |
| **O que varia** | O primo $p$ (primos variam tendendo ao infinito) | O parâmetro $v$ da família de curvas (sobre $\mathbb{F}_p$ fixo) |
| **O que é fixo** | Uma curva elíptica $E/\mathbb{Q}$ | O primo $p$ (com corpo finito $\mathbb{F}_p$) |
| **Família/Objeto** | Única curva elíptica $E_0$ | Família de Legendre $E_{0,1,v}: Y^2 = X(X-1)(X-v)$ |
| **Distribuição** | Semicircular (Sato-Tate clássico para curvas sem CM) | Perfis de momentos governados por cliques do grafo $P_p$ |
| **Aritmética Revelada** | Comportamento global assintótico de L-funções | Decomposição em camadas espectrais de $F_p$ ($c_k$ cliques) |

---

## 📐 Hierarquia Aritmética das Cliques ($c_k$)

Para um primo $p \equiv 1 \pmod 4$ fixado, o grafo de Paley $P_p$ codifica a aritmética de $\mathbb{F}_p$. As contagens de $k$-cliques ($c_k$) correspondem a **momentos verticais** de traços de Frobenius $a_v$ da família de curvas de Legendre:

### 1. Camada $c_3$ e $c_4$ (Abeliana / GL(1))
* **Fórmula base validada para 3-cliques ($c_3$)**:
  $$c_3(P_p) = \frac{p(p-1)(p-5)}{48}$$
  **Status:** validado em `validacoes/validacao_c3_c4_character_sums.py` e `validacoes/validacao_c3_c4_character_expansion.py`.
* **Decomposição Gaussiana**:
  Representação quadrática clássica $p = a^2 + b^2$, fornecendo o termo $u = a^2 - b^2$ ($a$ ímpar, $b$ par).

### 2. Camada $c_5$ (Peso 2 / GL(2))
* **Conexão**: O número de 5-cliques decompõe-se usando o segundo momento da distribuição de Frobenius das curvas elípticas de Legendre.
* **Fórmula de redução validada por incidência**:
  $$c_5(P_p) = \frac{p(p-1)}{40} c_3(\Gamma)$$
  onde o número de triângulos na vizinhança comum de uma aresta $\Gamma$ é:
  $$3072 \cdot c_3(\Gamma) = p^3 - 54p^2 + 866p - 3579 + 12u(p-19) + 15 T_5$$
  **Status:** fator $1/40$ validado em `validacoes/validacao_momentos_legendre_c5.py` e red-teamado em `validacoes/red_team_normalizacao_c5.py`. O fator $1/20$ foi refutado para a normalização não orientada usada neste lab.
* **Segundo Momento (Traço de Frobenius $T_5$)**:
  $$T_5 = \sum_{v \neq 0, 1} \chi(v) a_v^2 + p - 3$$
  Onde $a_v$ é o traço da curva elíptica $E_v$. Por ser uma família de genus 1, esta camada é governada por **formas modulares de peso 2**.

### 3. Camada $c_6$ (Peso 3 / GSp(4))
> **Status:** bloqueada para validação. Ver `teorias/preparacao_c6_w3_bloqueada.md`. Esta camada deve permanecer como hipótese até passar pelos gates de normalização, precedência e red team.

* **Conexão**: A contagem de 6-cliques necessita de momentos superiores e produtos cruzados (correlações 2D de Frobenius).
* **Fórmula de redução**:
  $$c_6(P_p) = \frac{p(p-1)}{60} c_4(\Gamma)$$
* **O Invariante $W_3(p)$**:
  Subtraindo o componente puramente polinomial das 64 somas de caracteres Walsh-Hadamard de $c_4(\Gamma)$, resta o invariante modular $W_3(p)$, que representa a soma de traços de superfícies abelianas (Jacobianos de curvas de genus 2):
  $$C_{x,y,z} : Y^2 = w(w-1)(x-w)(y-w)(z-w)$$
* **Hipótese modular a testar**:
  A hipótese atual é que $W_3(p)$ possa ser expresso como combinação linear de valores de funções hipergeométricas $_3F_2$ com parâmetros modulares (potencialmente relacionados a coeficientes de Fourier de formas modulares de peso 3, ex: a forma modular de nível 20 **`20.3.d.a`** do LMFDB):
  $$a_p(\text{20.3.d.a}) = S_{20}(p) \cdot {}_3F_2\left( \left. \begin{array}{ccc} 1/2, & 1/10, & 9/10 \\ & \epsilon, & \epsilon \end{array} \right| 1 \right)_p$$
* **Infraestrutura `3F2` validada:** A acao de orbitas de McCarthy-Springfield foi reproduzida para `k=2..8` em `validacoes/validacao_orbitas_3f2.py`, com `status_global: PASSOU`. Isso serve apenas para compressao de termos hipergeometricos ja mapeados para `X_k`; nao valida `W_3(p)`.

### 4. Camada $c_7$ (Momentos Torcidos)
* **Conexão**: Acoplamento de alta dimensão (Gauss $\times$ Frobenius).
* **Estrutura**:
  $$c_7 = f(...) + u \cdot \sum_v \chi(v+1)a_v^2 + u \cdot \sum_{x<y} \text{prefix} \cdot a_x a_y$$
  Introduz o segundo momento duplamente torcido e termos cruzados escalados pela parte quadrática $u$.

---

## 🕸️ O Circuito de Auto-Espelhamento do Primo

A beleza profunda deste "caminho" está na retroalimentação do primo sobre si mesmo:

```
   [ Primo p ] ──> Define o Grafo de Paley P_p
        ▲                                │
        │ (L-funções, distribuição)      ▼ (Contagem de Cliques)
   [ Fórmulas ]                      [ Espectro de Cliques {c_k} ]
        ▲                                │
        │ (Geometria de Langlands)       ▼ (Identidade de Caracteres)
   [ Formas Automorfas ] ◄─────── [ Momentos de Frobenius Verticais ]
                                 (Famílias de Curvas de Legendre)
```

> [!IMPORTANT]
> **O primo $p$ se vê no espelho:** O grafo associado a $p$ codifica contagens combinatórias de cliques que são, na verdade, os momentos de uma família de curvas sobre o próprio corpo finito de $p$. A regência desses momentos é ditada por formas modulares e funções L cujos coeficientes governam a própria distribuição global de primos.

---

## 🔮 Direções de Pesquisa Ativas (Fronteiras)

1. **A Anomalia Mod 7:**
   * Hipótese em red team: certos primos ($p = 701, 1093, 1289, 1373$) podem apresentar desvios estatísticos em uma métrica vertical. A anomalia ainda não está validada; ver `red_team/anomalia_mod7_red_team.md`.
2. **Decomposição Completa de $c_7$:**
   * Isolar e provar os termos de acoplamento quadrático-modular de $c_7$.
3. **Generalização em $\mathbb{Z}[i]$:**
   * Estender a Sato-Tate Vertical de grafos de Paley para grafos de Paley Gaussianos.
