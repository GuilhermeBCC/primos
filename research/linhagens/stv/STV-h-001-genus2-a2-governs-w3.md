---
id: STV-h-001-genus2-a2-governs-w3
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-001_genus2_a2_governs_W3.md`
> - **digest da origem:** `9d1ec7f9fdf85b91…`
> - **o original declara:** *"Status: Hipótese (R2 — Promissora)"* · *"Nível de Rigor: R2"*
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
# H-001: O Invariante $W_3(p)$ e a Representação de $GSp(4)$

> ⛔ **c₆/W₃ — veredito consolidado em [`DOSSIE_C6.md`](../../sato_tate_vertical_cliques/DOSSIE_C6.md).**
> A "fórmula exata" de `W₃` via ₃F₂ / newform de peso 3 é **sobreajuste** (34 features
> para 34 primos). Já foi declarada "R3 confirmada" por cinco agentes de IA — todas
> erradas. **Leia o dossiê antes de usar qualquer número deste arquivo.**


## Autor

Guilherme Farias Lima (IA Assistente na formalização)

## Status

Hipótese (R2 — Promissora)

## Nível de Rigor

R2

---

## Hipótese

Se a contagem de 6-cliques $c_6(P_p)$ em grafos de Paley recruta a próxima camada de complexidade aritmética da correspondência de Langlands, então o invariante limitado $W_3(p)$ é uma função dos eigenvalues do Jacobiano da curva de genus-2 $C_{x,y,z}: Y^2 = w(w-1)(x-w)(y-w)(z-w)$ somados sobre triplas de vértices $(x, y, z)$, porque a correspondência para superfícies abelianas (genus-2) associa representações do grupo dual de Langlands $^L G \simeq GSp(4, \mathbb{C})$ cujos coeficientes quadráticos $a_2$ do polinômio de Frobenius capturam o comportamento não-linear não-explicado por curvas elípticas (GL(2)).

## Predição

Ao executar regressões multivariadas que incluam cross-terms da forma $\sum_{x,y,z} a_1(C_{x,y,z}) \cdot a_2(C_{x,y,z})$ ou torções não-lineares dos coeficientes quadráticos $a_2(C_{x,y,z})$ das curvas genus-2, esperamos observar o colapso do resíduo inexplicado de $W_3(p)$ para zero (ou uma variabilidade residual trivial bounded decorrente de efeitos de borda finita).

## Critério de Sucesso

A hipótese será apoiada se o erro residual $|R| = |W_3(p) - f(a_1, a_2)|$ da regressão multivariada for reduzido em pelo menos **80%** com um número de graus de liberdade (DOF) estatisticamente significativos (verificado por cross-validation Leave-One-Out) ou se o R² da regressão atingir **$\geq 0.9999$** em uma escala de pelo menos **30 primos**.

## Critério de Fracasso

A hipótese será enfraquecida/refutada se:
1. Nenhuma combinação linear ou polinomial de $a_2$ (genus-2) e $a_1$ (genus-1) reduzir o resíduo abaixo dos limites atuais obtidos no lab `sato_tate_vertical_cliques/exploratorio_c6/` (resíduo $\approx 63.3$).
2. O aumento de dados para $N \geq 50$ primos demonstrar que a correlação de qualquer recurso envolvendo $a_2$ decai monotonicamente para zero (indicando overfitting estatístico em amostras pequenas).

---

## Critério de Morte da Hipótese

* **Hipótese:** $W_3(p)$ é governável pelo coeficiente quadrático $a_2$ de Frobenius do Jacobiano de curvas de genus-2.
* **Critério de morte:** abandonar se regressões multivariadas de grau 2 com todos os momentos cruzados (genus-1 × genus-2 e genus-2 × genus-2) falharem em obter R² $\geq 0.95$ com validação cruzada robusta ($N \geq 30$ primos).
* **Número máximo de tentativas antes de pivotar:** 3 iterações (1. Regressão quadrática direta; 2. Convoluções de caracteres; 3. Torções locais de Tamagawa).
* **Sinal mínimo para continuar:** Redução do resíduo de cross-validation em relação ao baseline de $63.3$.
* **Custo estimado de continuar:** médio (requer tempo de computação das somas de Frobenius em corpos finitos para mais primos, ~10 minutos).

---

## Red Team e Controles Estatísticos (Adversarial)

* **Possível contraexemplo**: O invariante $W_3(p)$ ser um artefato estatístico do truncamento de Walsh-Hadamard de 14 fatores, ou uma contagem combinatória pura que não tem conexão direta com a geometria de curvas (por exemplo, dependente apenas da ordem dos grupos de automorfismos de subgrafos específicos de Paley).
* **Controle de Confounding**:
  * **Shuffle control**: Embaralhar as sequências de $W_3(p)$ e $a_2(p)$ para confirmar que a correlação não sobrevive (Regra 27).
  * **Bin sensitivity**: Testar se os termos de regressão dependem do número de partições da faixa de primos testada.
