---
id: SHD-legendre-anomaly
tipo_documento: evidencia.resultado_processado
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
> - **origem legada:** `obsidian/brain/shared/teorias/legendre_anomaly.md`
> - **digest da origem:** `e91877bc3312243c…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# A Anomalia da Constante de Legendre: O Pico Matemático do Erro

## Contexto Histórico

Em 1798, Adrien-Marie Legendre analisou tabelas de primos limitadas a $10^6$ e desenvolveu uma fórmula empírica para estimar a quantidade de primos até $X$:

$$ \pi(X) \approx \frac{X}{\ln(X) - B} $$

Baseado em seus dados, Legendre estimou a constante $B \approx 1.08366$. No final do século XIX, provou-se através do Teorema do Número Primo (PNT) que, assintoticamente ($X \to \infty$), o limite verdadeiro dessa constante é **1**.

## Redescoberta Empírica

Ao buscar o ponto exato $X_{\text{real}}$ onde a proporção de primos no "vazio" primorial (a fertilidade) atingia a constante de Mertens ($e^{-\gamma} \approx 0.56145$), nossos testes mostraram que $X_{\text{real}}$ era consistentemente maior que o $X_{\text{pred}}$ (calculado com PNT simples) por um fator de $\sim 2.95$.

Esse fator correspondia perfeitamente a $e^{1.08366} \approx 2.955$. Estávamos observando a exata anomalia que enganou Legendre, causada por limitarmos os testes na faixa de $10^3$ a $10^6$.

## O Verdadeiro Pico da Anomalia

Para determinar a magnitude máxima que o erro real da distribuição atinge na reta numérica, calculamos o "B efetivo" exato isolando a variável:

$$ B(X) = \ln(X) - \frac{X}{\pi(X)} $$

Varrendo os primeiros 50.000.000 de inteiros, descobrimos o ápice absoluto da função $B(X)$. O pico matemático não é 1.08366.

* **O Pico (X):** 24.137
* **Índice do Primo ($\pi(X)$):** 2.688
* **O Valor Real de B Máximo:** 1.1119625213...
* **O Fator Máximo ($e^B$):** 3.0403192349...

## A Trajetória Analítica

O motivo de Legendre ter encontrado 1.08 e não o pico de 1.11 reside na curva de acomodação do número. Após o salto pontiagudo no 24.137, o valor desce e estabiliza em um patamar muito longo ("platô"):

- No 10.000: $B \approx 1.075$
- **No 24.137: $B = 1.11196$ (Pico Absoluto)**
- No 100.000: $B \approx 1.088$
- No 1.000.000: $B \approx 1.076$

O valor 1.08366 é o ajuste da "média" ideal ao longo desse platô entre as centenas de milhares.

## A Queda ao Infinito

Utilizando dados precisos do histórico de contagem de primos até o quintilhão ($10^{18}$), provamos que o valor murcha inevitavelmente e lentamente em direção à sua verdadeira realidade (1.00000):

| $X$ | B Efetivo | Multiplicador $e^B$ |
| :--- | :--- | :--- |
| $10^5$ | 1.08757 | 2.9671 |
| $10^6$ | 1.07633 | 2.9339 |
| $10^9$ | 1.05663 | 2.8767 |
| $10^{12}$ | 1.04087 | 2.8317 |
| $10^{15}$ | 1.03184 | 2.8062 |
| $10^{18}$ | 1.02609 | 2.7901 |
| $X \to \infty$ | 1.00000 | $e \approx 2.71828$ |

A anomalia da constante de Legendre nada mais é do que um comportamento localizado de erro do $\text{Li}(x)$, magnificado nos limites da capacidade humana de cálculo no século XIX. Ela continua nos garantindo fatores úteis para testes computacionais locais.
