# Hipoteses registradas - `ICG`

> So entra aqui hipotese **pre-registrada** sob o rito do loop: predicao escrita ANTES do
> experimento, com **criterio de morte** explicito e numero maximo de tentativas
> (Artigo 6.3). Descricao de fenomeno **nao** e hipotese.

As hipoteses do loop estao registradas abaixo. As duas primeiras foram fechadas
antes do `E6`; a terceira foi pre-registrada antes de qualquer codigo do `E6`.

## H1 — precedencia de `mask8` (fechada em 2026-08-02)

**Pergunta:** existe enunciado publicado equivalente a medir os bits que uma
assinatura parcial local de crivo remove sobre a classe do proximo gap?

**Resultado:** precedente exato nao localizado; precedente parcial forte.
Kim (2020) fornece a distribuicao do gap no Cramer crivado por modulo primorial;
Lemke Oliver--Soundararajan (2016) fornecem os vieses condicionais de residuos
consecutivos; Lacasa et al. (2018) fornecem entropia de residuos de gaps.

**Status:** fechada bibliograficamente. A formulacao ampla "residuos do crivo
informam gaps" e conhecida. A diferenca ainda testavel fica restrita ao residual
de `mask8`/`B_excesso(y)` acima desses baselines e dos controles locais.

**Evidencia:** `pesquisa/lab/notas/N-001-precedencia-mask8-informacao-gaps.md`.

## H2a — hazard de Buchstab supera Cramér crivado (refutada em 2026-08-02)

**Hipótese:** a correção finita `h_B=1/(u*omega(u))` melhora log-loss e
calibração sobre `h_K=2^I(y)/ln(n)` para o próximo primo, inclusive longe de
`y=sqrt(n)`.

**Predição:** vitória em três janelas, com sinal abaixo de
`y/sqrt(n)=0,10`, e diferença fora do range de 20 nulos pareados.

**Critério de morte:** abandonar se `h_B` perder em duas janelas, depender de
crivo quase completo ou se o ganho real for reproduzido pelo nulo.

**Resultado:** `h_B` perdeu de `h_K` em `y=31` e `y=211` nas três escalas.
Todos os ganhos positivos em cortes maiores ficaram dentro do range do nulo
pareado por `spoke`. Critério de morte atingido pelo terceiro item.

**Status:** refutada/pivotar. Não repetir sem instrumento novo.

**Evidência:** `pesquisa/lab/notas/N-002-hazard-informacional-proximo-primo.md`.

## H3/E6 — `B_excesso` original depende fortemente de `y` (inconclusiva/arquivada em 2026-08-02)

**Hipotese:** no pipeline original `C50`, mantendo `N=300M`, folds, amostra,
suavizacao e controles fixos, `B_excesso` varia por mais de `2x` quando
`y=q_cut` percorre `{47,211,1009,2311,10007,11691,12124}`.

**Predicao:** `max(B)/min(B)>2` nos horizontes 5 e 10, com tendencia
predominantemente crescente, e reproducao do ponto historico `y=11691`.

**Criterio de morte de H-A:** razao `max/min>2` em qualquer horizonte, desde que
os ground truths e a reproducao historica passem. Razao `<=1.25` nos dois
horizontes apoia estabilidade restrita; o restante e inconclusivo.

**Numero maximo de tentativas:** 2, sendo a segunda somente para bug identificado
sem alterar grid ou criterios.

**Nivel:** R1 exploratorio; classe de refutacao D3.

**Briefing:** `pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md`.

**Resultado:** somente `y=47` foi fechado (`B5=0,543267150`,
`B10=0,549352688`). A primeira tentativa excedeu 4 GiB; a segunda projetou mais
de 60 minutos para o grid. O ponto histórico `y=11691` não foi regenerado, logo
o critério de morte de H-A não pode ser aplicado.

**Status:** inconclusiva e arquivada após as duas tentativas permitidas. Não
reabrir em Python; somente com avaliador compilado/vetorizado validado contra
`C50`. Evidência: `pesquisa/lab/notas/N-003-e6-varredura-y-pipeline-original.md`.

## H4/E7 — layout de `mask8` separa primo de P2 após controles (fechada em 2026-08-02)

**Hipótese nula operacional:** condicionado a posição, spoke e dead_count, o
layout fino de `mask8` não acrescenta pelo menos `0,001` bit/candidato de ganho
OOS para o rótulo primo versus P2 `y`-rough.

**Predição:** o ganho `L(Bd)-L(Bm)` ficará no range de 20 shuffles ou abaixo do
limiar nos horizontes 5/10, em cinco resoluções de posição.

**Critério de anomalia:** ganho >=0,001, acima do máximo dos nulos nos dois
horizontes, mesmo sinal em todos os folds e resoluções. Não promove além de R1.

**Critério de morte do ganho relevante:** valor absoluto residual <0,001 e
dentro do range nulo nos dois horizontes e cinco resoluções.

**Tentativas:** máximo 2; nível R1, classe de refutação D3 no escopo finito.

**Briefing:** `pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md`.

**Resultado:** 17.181.417 candidatos completos em `[700M,1B)`, dos quais
14.594.603 primos e 2.586.814 P2. Em 20 bins, o ganho bruto foi negativo:
`-0,001926150` (h=5) e `-0,001253210` (h=10). Os 20 nulos reproduziram essas
perdas; os excessos foram somente `-2,7467e-5` e `-1,2088e-5` bit/candidato.
Nas dez combinações de bins/horizonte, o valor real ficou dentro do range nulo e
o maior excesso absoluto foi `3,6320e-5 < 0,001`.

**Status:** critério de morte do ganho relevante atingido; apoio exploratório
ao baseline no escopo finito, R1. A perda bruta crescente com bins é artefato de
esparsidade reproduzido pelo nulo. Não é prova de independência assintótica nem
da barreira de paridade. Evidência:
`pesquisa/lab/notas/N-004-e7-primos-versus-p2.md`.

## H5/B005 — a exclusão finita produz a escala, não sozinha a constante (fechada em 2026-08-03)

**Hipótese de trabalho:** ao crivar até `sqrt(x)`, o produto marginal de Mertens
produz a ordem `1/ln x`, mas excede a densidade prima por uma constante
assintótica `2e^{-gamma}`. A correção até o coeficiente 1 exige a informação
global codificada pelo PNT/Buchstab na borda `u=2`.

**Predições:**

\[
M/(x/\ln x)\to2e^{-\gamma},\quad
S/(x/\ln x)\to1,\quad S/M\to e^\gamma/2.
\]

**Critério de morte:** abandonar a interpretação se a identidade exata
`S=1+pi(x)-pi(sqrt(x))` falhar ou se o produto não mostrar ordem `1/ln x` em
três escalas consecutivas. Máximo de duas tentativas.

**Nível:** R1, verificação de resultados conhecidos. Não é hipótese de
originalidade nem rota para RH.

**Briefing:** `pesquisa/lab/briefings/B-005-ponte-fatoracao-um-sobre-log.md`.

**Resultado:** todos os ground truths e as identidades diretas passaram. Em
`10^9`, `Phi/(x/ln x)=1,0536565`, enquanto o produto marginal deu
`1,1225135`, já próximo do alvo assintótico errado na borda,
`2e^-gamma=1,1229190`. A razão `Phi/M=0,9386582` caminhou em todas as escalas
desde `10^6` para `e^gamma/2=0,8905362`.

**Status:** fechada como sanity check R1 de resultados conhecidos. A exclusão
finita + Mertens explica a ordem `1/ln x`; a constante 1 exige a normalização
global `psi(x)~x` do PNT. Buchstab organiza a correção, mas em `u=2` não é prova
independente. Evidência: `pesquisa/lab/notas/N-005-ponte-fatoracao-um-sobre-log.md`.

## H6/E8 — residual estruturado após descontar Mertens–Buchstab (pré-registrada em 2026-08-03)

**Objeto:** para `P(y)=prod_{p<=y}p`, usar
`Phi(x,y)=#{n<=x:gcd(n,P(y))=1}` e
`M(x,y)=x*prod_{p<=y}(1-1/p)`, com `u=ln(x)/ln(y)`.

**Baseline conhecido:** no regime uniforme apropriado,
`Phi(x,y)/M(x,y) ~ e^gamma*omega(u)`. Isso corrige a diferença entre a
densidade no período CRT completo e a janela inicial; não é descoberta local.

**H0:** depois dessa correção e de posição, `spoke` e `dead_count`, o residual
local de `mask8` fica dentro da banda dos nulos pareados em uma coorte comum
`y_max`-rough. Reorganizar os mesmos resíduos não cria cancelamento novo.

**H1 testável:** existe um termo residual explícito, sem parâmetro ajustado,
fixado antes da confirmação, que prevê sinal e escala do residual em
`u={2,3,4,6}`, pelo menos duas escalas e três posições.

**Predição de H1:** a curva real−nulo mantém o sinal e a forma predita fora das
bandas simultâneas dos controles, sem depender de um único corte, faixa ou seed.

**Critério de morte de H1:** abandonar se (a) nenhum termo explícito puder ser
escrito antes de tocar faixas limpas; (b) o residual ficar dentro da banda de
equivalência em todos os cortes/escalas; (c) a curva mudar de sinal sem previsão;
ou (d) o bound necessário reduzir-se à variância fechada por `C-109`.

**Número máximo de tentativas:** duas; a segunda somente para bug ou defeito
formal identificado sem alterar a hipótese após os dados.

**Nível:** R0 enquanto o instrumento é formalizado; no máximo R1 após a
exploração `B-006`. Qualquer confirmação futura exige proposta e revisão
adversarial próprias.

**Status:** ativa; tarefa `T-006` pendente. Briefing:
`pesquisa/lab/briefings/B-006-objeto-sobreviventes-residual-buchstab.md`.

> **Esqueleto criado em 02/ago pelo diretor**, nao pelo agente que inscreveu o lab: os quatro
> arquivos que o `verificar-loop.js` exige (`diario`, `hipoteses`, `avancos`, `direcoes`)
> estavam ausentes e **faziam o preflight FALHAR para todos os labs**, nao so para este. O
> conteudo abaixo e esqueleto neutro — nenhuma decisao cientifica sobre o `ICG` foi tomada
> aqui. Quem estiver conduzindo a inscricao pode sobrescrever a vontade.
