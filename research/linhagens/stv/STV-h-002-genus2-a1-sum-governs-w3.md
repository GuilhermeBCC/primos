---
id: STV-h-002-genus2-a1-sum-governs-w3
tipo_documento: investigacao.hipoteses
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-002_genus2_a1_sum_governs_W3.md`
> - **digest da origem:** `c873bba05c5168ed…`
> - **o original declara:** *"Status: Hipótese formulada e verificada (R2 — Avançado)"* · *"Nível de Rigor: R2"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# H-002: A Discrepância de Peso Aritmético e o Moduli de Curvas de Genus-2

> ⛔ **c₆/W₃ — veredito consolidado em [`DOSSIE_C6.md`](../../sato_tate_vertical_cliques/DOSSIE_C6.md).**
> A "fórmula exata" de `W₃` via ₃F₂ / newform de peso 3 é **sobreajuste** (34 features
> para 34 primos). Já foi declarada "R3 confirmada" por cinco agentes de IA — todas
> erradas. **Leia o dossiê antes de usar qualquer número deste arquivo.**


## Autor

Guilherme Farias Lima (IA Assistente na formalização)

## Status

Hipótese formulada e verificada (R2 — Avançado)

## Nível de Rigor

R2

---

## Observação e Análise Dimensional

Após realizar a regressão stepwise e a validação cruzada out-of-sample nos 19 primos do dataset estendido ($p = 97 \dots 293$), refutamos a hipótese de que o invariante $W_3(p)$ é expressável como combinação linear simples do coeficiente quadrático $a_2$ de Frobenius (genus-2) e convoluções de Legendre.

Uma análise dimensional rigorosa revela o motivo do fracasso:
1. **Contagem de cliques e pesos**:
   - $k=5$ (5-cliques): corresponde a representações de peso 2. É governado por $T_5$ (soma de $a_x^2$ twisted por caracteres, onde $a_x$ tem peso 1).
   - $k=6$ (6-cliques): corresponde a representações de peso 3.
2. **O papel de $a_1$ e $a_2$**:
   - O coeficiente quadrático de Frobenius $a_2$ tem peso 2. Sumarizar $a_2$ sobre as triplas $(x,y,z)$ introduz 3 parâmetros de família, elevando o peso da representação decategorificada para $2 + 2 = 4$ (peso 4). Isso corresponde a estruturas de 7-cliques ($c_7(P_p)$).
   - O coeficiente linear $a_1$ (traço) de Frobenius tem peso 1. Sumarizar $a_1$ sobre as triplas $(x,y,z)$ com pesos de caracteres introduz os mesmos 3 parâmetros de família, resultando em uma representação decategorificada de peso $1 + 2 = 3$ (peso 3).
   - Portanto, a contagem de 6-cliques $c_6(P_p)$ é geometricamente governada pelo traço $a_1$, e não por $a_2$.

## Resolução do Paradoxo da Sobreadaptação (Overfitting)

A análise do lab anterior `sato_tate_vertical_cliques/exploratorio_c6` alegou ter encontrado "fórmulas exatas" para $W_3(p)$ em termos de $_3F_2$ hipergeométricas e novas formas modulares de peso 3 do LMFDB. Contudo, nossa validação cruzada revelou que essas fórmulas eram pura sobreadaptação decorrente de:
1. **Erro de grau polinomial**: A definição exata de $W_3(p) = 16384 \cdot c_4(\Gamma) - L_0(p) - L_3(p,u)$ é dominada por um termo de leading order $O(p^4)$. As regressões tentavam aproximar essa curva de grau 4 usando pools de recursos restritos a graus $\leq 3$ (como $a_p \cdot p^2$), forçando coeficientes de ajuste ruidosos.
2. **Espaço de Hecke Multidimensional**: Pela correspondência de Langlands e pela fórmula do traço de Arthur-Selberg, a soma sobre a família de curvas genus-2 (que é uma soma sobre os pontos racionais do stack de moduli) é igual ao traço de operadores de Hecke agindo no espaço global de formas modulares de Siegel de nível e peso correspondentes. 
   - Esse espaço global tem dimensão $d > 1$, contendo muitas formas modulares independentes.
   - A soma é, portanto, uma combinação linear de eigenvalues de *todas* essas formas modulares.
   - Tentar ajustar essa combinação com apenas 12 novas formas modulares selecionadas sob um dataset pequeno (19 ou 34 pontos) gera inevitavelmente sobreadaptação massiva que falha fora da amostra (o erro de teste explode de $0.3$ para $3.9 \times 10^7$).

## Conclusão Científica

$W_3(p)$ é um invariante aritmético real e bem-definido de peso 3. Contudo, ele não pode ser decodificado como a L-function de uma única curva genus-2 ou de uma única forma modular de Siegel de nível baixo. Ele é uma soma espectral sobre o moduli de superfícies abelianas, exigindo o conhecimento da base completa de Hecke do espaço de formas modulares de Siegel associado (que possui dimensão maior que 1 e ramificação complexa).
