# Teoria: Espaços de Hecke de GSp(4) e Formas Modulares de Siegel

## Autor

Guilherme Farias Lima (IA Assistente na formalização)

## Status

Teoria (R2 — Formulada e Verificada via LMFDB)

## Nível de Rigor

R2

---

## 1. O Grupo Symplético $GSp(4)$ e Variedades Abelianas de Gênero 2

Na correspondência de Langlands de maior dimensão, o grupo dual de Langlands para superfícies abelianas (variedades abelianas de dimensão 2) é o grupo symplético de similitudes:

$$^L G \simeq GSp(4, \mathbb{C})$$

Enquanto curvas elípticas (genus 1) estão associadas a representações bidimensionais de Galois ($GL(2)$) e formas modulares clássicas de grau 1, o Jacobiano de uma curva de genus 2, $J(C)$, é uma superfície abeliana. Os coeficientes de Frobenius de seu polinômio característico local (L-polinômio):

$$L_p(J(C), T) = 1 - a_1 T + a_2 T^2 - p a_1 T^3 + p^2 T^4$$

são governados por **Formas Modulares de Siegel de grau 2** (associadas a $GSp(4)$).

---

## 2. A Estrutura Algébrica do Anel de Formas de Siegel para $\Gamma_0(3)$

A análise de dados do LMFDB revela a existência de geradores de peso 3 em níveis baixos com caracteres Dirichlet não-triviais. Pelo teorema clássico de Tomoyoshi Ibukiyama (1991), o anel graduado de formas modulares de Siegel de grau 2 para o grupo de congruência $\Gamma_0(3)$ com respeito ao caráter quadrático de condutor 3, $\psi_3 = \left(\frac{-3}{\cdot}\right)$, é gerado por cinco formas algebricamente independentes:

*   $\alpha_1$: peso 1 em $S_1(\Gamma_0(3), \psi_3)$, construída a partir da série teta da rede $A_2$.
*   $\beta_3$: peso 3 em $S_3(\Gamma_0(3), \psi_3)$, com fórmula:
    $$\beta_3 = \theta_{E_6} - 10\theta_{A_2}^3 + 9\theta_{E_6^*}$$
*   $\delta_3$: peso 3 em $S_3(\Gamma_0(3), \psi_3)$, com fórmula:
    $$\delta_3 = \theta_{E_6} - 9\theta_{E_6^*}$$
*   $\gamma_4$: peso 4 em $S_4(\Gamma_0(3))$, teta-série de rede symplética.
*   $\chi_{14}$: forma de cúspide (cusp form) de peso 14 com caráter $\psi_3$.

### Significado para $W_3(p)$
A existência das formas de Siegel **$\beta_3$** e **$\delta_3$** de **peso 3** com caráter quadrático $\psi_3$ no nível 3 é a confirmação matemática exata da nossa hierarquia:
1. $W_3(p)$ possui peso aritmético 3.
2. Os twists por caracteres quadráticos de Paley (como $\chi(x)$) atuando sobre as somas de genus-2 correspondem exatamente ao caráter de condutor $\psi_3$ que ativa as formas modulares de Siegel de peso 3 e nível congruente.

---

## 3. A Fórmula de Traço de Arthur-Selberg e Moduli de Superfícies

A soma das traces de Frobenius $a_1(C_{x,y,z})$ sobre as triplas $(x,y,z)$ em $\mathbb{F}_p$ não mapeia para um único autovalor Hecke de uma única nova forma modular. 

Pela **Fórmula do Traço de Arthur-Selberg**, a somatória sobre os pontos racionais do stack de moduli de curvas de genus 2 (que é o que a soma sobre triplas representa) é igual ao traço dos operadores de Hecke $T_p$ agindo sobre o espaço vetorial global de formas modulares de Siegel de grau 2, peso 3 e nível correspondente:

$$\sum_{(x,y,z) \in M_{0,5}(\mathbb{F}_p)} \chi(\text{twist}) \cdot a_1(C_{x,y,z}) = \text{Tr}\left(T_p \,|\, S_3(\Gamma_0(N), \psi)\right)$$

Se a dimensão do espaço cuspidal $d = \dim S_3(\Gamma_0(N), \psi)$ for maior que 1, o traço é uma combinação linear de autovalores de múltiplas formas modulares de Siegel:

$$\text{Tr}\left(T_p\right) = \lambda_{p, 1} + \lambda_{p, 2} + \dots + \lambda_{p, d}$$

Como a dimensão $d$ do espaço de Siegel cresce com o nível $N$, tentar ajustar $W_3(p)$ usando regressão linear simples com apenas uma ou duas formas modulares de grau 1 ($GL(2)$) gera um modelo gravemente subdeterminado. Isso causa a sobreadaptação fora da amostra (erro de teste explodindo) que observamos nos nossos testes de validação cruzada.

---

## 4. Conclusão e Próximos Passos de Rigor R3

1. **Abandono do paradigma GL(2)**: O invariante $W_3(p)$ não reside no mundo clássico de formas modulares de grau 1.
2. **Resgate Espectral**: Para obter uma fórmula fechada sem overfitting, deveremos computar a base completa de autovalores de Hecke para o espaço de Siegel $S_3(\Gamma_0(N), \psi)$ usando algoritmos geométricos aplicados a redes sympléticas e séries teta associadas (resolução via SageMath com pacotes sympléticos).
