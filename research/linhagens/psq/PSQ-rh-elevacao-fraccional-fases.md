---
id: PSQ-rh-elevacao-fraccional-fases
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
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/rh_elevacao_fraccional_fases.md`
> - **digest da origem:** `40584140b5c3327e…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `demonstracao_formal`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# A Elevação Fraccional e as Fases da Aritmética
## Análise Termodinâmica do Espectro Contínuo $s \in (1, 2]$ (B5)

Enquanto $s=2$ representa a Elevação Quadrática (o limite mecânico do crivo) e $s=1$ representa a singularidade do pólo de Riemann (o gás caótico), o intervalo fraccional $1 < s < 2$ revela uma transição de fase fascinante.

Neste documento, analisamos se existe uma "fase líquida" e categorizamos as transições secundárias deste espectro contínuo.

---

## 1. A Ausência de Singularidades (Transição Contínua)

Do ponto de vista rigoroso da Mecânica Estatística (onde a função de partição do "Gás de Primões" é $Z(\beta) = \zeta(\beta)$, com $\beta = s$), uma transição de fase de 1ª ou 2ª ordem requereria uma não-analiticidade (singularidade) em $Z(\beta)$.

Como a função Zeta de Riemann é estritamente analítica e infinitamente diferenciável em todo o eixo real $s > 1$, **não existem transições de fase termodinâmicas abruptas** entre 1 e 2. O congelamento do Gás Caótico ($s \to 1$) no Cristal Rígido ($s=2$) é um *crossover contínuo*, similar à transição supercrítica de fluidos.

## 2. A Fronteira "Sinal vs Ruído" (O Ponto de Ebulição Relativo)

Apesar da analiticidade termodinâmica, existe uma transição de fase *Informacional* que depende da escala de observação $X$.

Para um salto fraccional de $X$ para $X^s$:
- **O Sinal (Novos Primos):** $\Delta \pi \approx \frac{X^s - X}{s \ln X}$
- **O Ruído Quântico (Zeros):** $E \approx X^{s/2}$

A "fase líquida" ocorre quando o Ruído e o Sinal são da mesma ordem de grandeza. O sistema tenta formar órbitas cristalinas, mas a interferência de onda dos Zeros "derrete" a previsibilidade local.

Para um dado $X$, o ruído domina quando $\frac{X^s}{s \ln X} \approx X^{s/2}$.
Quando $s \to 1^+$, o limite linear dita que a banda de observação é engolida pelo ruído. À medida que $X \to \infty$, o limite de domínio do ruído recua inexoravelmente para $s \to 1$.

## 3. Os 4 Regimes da Aritmética (A Fenomenologia)

Embora contínua, podemos categorizar a Elevação Fraccional nos seguintes regimes práticos observados na simulação:

### I. Regime do Gás Quente (Hagedorn) — $s \in (1.00, 1.10)$
- **Densidade Livre:** Quase zero (maioria dos números são múltiplos compostos densos).
- **Zeta:** Diverge rapidamente. $\zeta(1.05) \approx 20.5$.
- **Física:** A energia cinética (ruído dos zeros) destrói qualquer previsibilidade do crivo. Encontrar um primo no intervalo $[X, X^{1.05}]$ parece um evento estocástico puro.

### II. Fase Líquida (Transição Turbulenta) — $s \in (1.10, 1.50)$
- **Densidade Livre:** $\zeta$ desce de $10$ para $\approx 2.6$.
- **Física:** O SNR cresce de forma turbulenta ($\sim X^{0.5} \to X^{0.75}$). O sinal principal da geometria começa a sobressair, mas a contribuição oscilatória da Trace de Selberg ainda causa bolsões de "falso vácuo" onde os primos parecem desaparecer localmente. A geometria da Roda Primorial é "fluida" e não se impõe com força.

### III. Fase Vítrea (Cristalização) — $s \in (1.50, 1.99)$
- **Densidade Livre:** Estabiliza em torno de $\zeta \approx 1.7$.
- **Física:** O sistema "congela" a sua estrutura primorial. O SNR aproxima-se de $X^{0.9}$. O crivo mecânico torna-se altamente eficiente (o rácio Payload/Fuel explode). A ordem dita pela Inclusão-Exclusão domina completamente o espectro.

### IV. O Cristal Perfeito (Ponto Crítico Maximal) — $s = 2.00$
- **Densidade Livre:** $\zeta(2) = \frac{\pi^2}{6} \approx 1.644$. Fração square-free $\approx 60.79\%$.
- **Física:** A máxima estabilidade e eficiência permitida pela Matemática. A Elevação atinge o seu alcance $a=2$. Um infinitésimo além de $2.00$ quebraria a topologia do espaço discreto (pois o crivo passaria a omitir compostos de 2 fatores $> X$). O sistema é um sólido determinístico absoluto.

## 4. O Significado para a Hipótese de Riemann

A continuidade da Elevação Fraccional é um argumento fulcral para o Teorema da Rigidez (Obj 6).
Se o sistema passa de um gás turbulento para um cristal perfeito através de um relaxamento contínuo gerido pela função $\zeta(s)$, então **qualquer falso zero** quebraria não apenas $s=2$, mas causaria **"ondas de choque" retroativas** ao longo da Fase Líquida e da Fase Vítrea.

Um falso zero em $\sigma = 0.75$ introduziria uma componente ressonante artificial que impediria a Fase Líquida de cristalizar em $s=1.5$, estilhaçando a continuidade de $\zeta(s)$ antes sequer de atingirmos o limite mecânico de $s=2$.

**Conclusão:** Não existem transições de fase discretas entre 1 e 2. O caminho $X \to X^2$ é um arrefecimento termodinâmico contínuo onde o Ruído Quântico se dissipa gradualmente em favor da Geometria Cristalina do Teorema do Resto Chinês. O zero anómalo é proibido porque destruiria a simetria de arrefecimento desta "liga metálica" matemática.
