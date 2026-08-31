---
id: IPR-h5c-pressao-exclusao-colapso-beta
tipo_documento: investigacao.hipoteses
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5c_pressao_exclusao_colapso_beta.md`
> - **digest da origem:** `4ad88922ee7e7451…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp05_pressao_exclusao.js

---
# H5c — O déficit de cliques como "pressão de exclusão" com colapso de escala (beta)

## Autor

Guilherme Farias Lima

## Status

~~Hipótese (predição registrada ANTES do experimento — §33)~~
**INCONCLUSIVA pelo critério pré-registrado (2026-07-17)** — mas os dados revelaram um
achado mais simples que a hipótese: ver desfecho no fim deste arquivo e
`validacoes/exp05_pressao_exclusao_resultado.md`.

## Nível de Rigor

R1 (medição exploratória multi-escala com critérios quantitativos declarados)

## Contexto

O Exp04 refutou a predição do Exp03 com reversão de sinal: dado a sequência de graus,
a coprimalidade **reduz** cliques (δ_graus(k,n) = N_k(TCG)/⟨N_k(null grau-preservado)⟩ < 1
para todo k≥3). A Exploração Proativa do LOG (2026-07-17) propôs tratar esse déficit como
análogo de uma **pressão de exclusão** de gás de rede: a restrição "no máximo 1 múltiplo
por primo" é formalmente uma hard-core constraint, e o null grau-preservado faz o papel de
"gás ideal" com os mesmos potenciais (graus).

## Hipótese Central

Se o déficit é governado por um mecanismo único de exclusão (não por acidentes de cada
escala), **então** a pressão normalizada — P(k,n) = −ln δ_graus(k,n) normalizada pelo
número de pares C(k,2) ou pelo número de elementos k — deve **colapsar numa curva única**
quando k é reescalado por uma escala característica de n (candidatas: ω(n)=π(n)+1 ou o
crossover k*_δ(n) onde δ=0.5), **porque** mecanismos de exclusão com limite termodinâmico
produzem funções de escala universais.

## Predição

Ao medir δ_graus(k,n) para n=30..60 (20 realizações do null por escala), pelo menos uma
combinação de observável {−ln δ/C(k,2), −ln δ/k} × reescala {k/ω(n), k/k*_δ(n)} produzirá
colapso: as curvas de n diferentes coincidem dentro da faixa comum de x.

## Critério de Sucesso

Colapso declarado se o **coeficiente de variação médio** entre escalas (CV = σ/μ através
dos n, na grade comum de x, média sobre a grade) de alguma combinação reescalada for
**< 0.15** E pelo menos **2× menor** que o CV da mesma observável sem reescala (x=k).

## Critério de Morte da Hipótese

**Hipótese:** o déficit tem função de escala universal (pressão de exclusão).
**Critério de morte:** abandonar se NENHUMA combinação atingir CV < 0.25 com redução ≥1.5×
vs sem reescala. Nesse caso o déficit depende da escala de forma não-universal e a analogia
termodinâmica fica rebaixada a metáfora.
**Número máximo de tentativas antes de pivotar:** 1 rodada (com as 2×2 combinações declaradas).
**Sinal mínimo para continuar:** CV < 0.25 com redução ≥1.5× em pelo menos 1 combinação.
**Custo estimado de continuar:** baixo (minutos de compute).

## Perguntas secundárias (registradas junto — LOG 2026-07-17)

- Existe k crítico onde o TCG passa de "igual ao null" (δ=1, exato em k=2) a deficitário?
  Já se sabe que δ(3)≈0.95 — o déficit começa imediatamente. Medir a taxa de partida.
- k*_δ(n) (onde δ=0.5) coincide ou escala junto com o k*(n) do Exp03 (desvio do produto
  de Euler)?

## Validação Computacional

- Arquivo: `codigo/exp05_pressao_exclusao.js`
- Escalas: n=30,35,40,45,50,55,60; 20 realizações do null (§28); mesmo null do Exp04
  (double-edge swap com alvo de 20·m aceitos, convergência já sondada no Exp04).
- Controles internos (§30): K4=[4,6,4,1]; ω(TCG_n)=π(n)+1; graus do null idênticos;
  δ(2,n)=1 exatamente (o null preserva m — checagem de consistência).
- Filtros anti-ruído declarados: usar apenas k com N_k(TCG) ≥ 5 e σ/μ do null < 0.5.
- Resultado: `validacoes/exp05_pressao_exclusao_resultado.md` (+ `.json`)

## Red Team (antecipado)

- **Risco de artefato:** colapso trivial — curvas monótonas suaves podem "colapsar" sob
  qualquer reescala se a faixa comum de x for estreita. Mitigação: reportar a faixa comum
  e o CV sem reescala como linha de base; exigir redução ≥2× (sucesso) / ≥1.5× (sinal mínimo).
- **Risco de seleção:** 4 combinações testadas — reportar TODAS, não só a melhor (sem
  escolher a posteriori um critério que favoreça uma).
- **Explicação alternativa:** colapso por k/ω pode ser mero efeito de suporte (todas as
  curvas terminam em ω). Comparar com k/k*_δ, que não é imposto pelo suporte.

## Limitações

- n ≤ 60 (enumeração exata dos nulls fica cara além disso; DP por suporte primo não se
  aplica ao null, que não é grafo de coprimalidade).
- 7 pontos de escala; um colapso com 7 curvas é sugestivo, não prova de limite universal.

## Próximos Testes

- Se colapsar: extrair a função de escala e tentar derivá-la do produto de Euler
  condicionado aos graus (unificação Exp03+Exp04).
- Se não colapsar: registrar como não-universal e pivotar para o DP exato por suporte
  primo (direção D3/D5 original).

---

## Desfecho (2026-07-17) — INCONCLUSIVA pelo critério; achado inesperado nos dados

Pelo critério pré-registrado: **INCONCLUSIVO**. Melhor combinação P1 vs k/k*: CV 0.067
(< 0.15 ✓) mas redução só 1.6× (< 2×). Nenhuma cruzou o critério de sucesso; o sinal
mínimo foi cruzado, então não é morte — mas a leitura honesta é que a redução de 1.6×
é pouco informativa, pelo motivo abaixo.

**O achado real (anomalia §35, mais simples que a hipótese):** a linha de base já estava
quase colapsada. O CV sem reescala nenhuma (x=k) é 0.104, porque **δ_graus(k,n) é
aproximadamente invariante em n a k fixo** na faixa n=30..60:

- δ(3) = 0.938–0.952 (7 escalas); δ(4) = 0.83–0.86; δ(5) = 0.69–0.74 (fonte:
  `exp05_pressao_exclusao_resultado.json`, campo `scales[].rows`).
- k*_δ(n) ≈ 6.3–6.8 **sem tendência** enquanto ω(n) cresce 11→18; k*/ω cai 0.60→0.37.
- A reescala k/ω **piora** o colapso (CV 0.238) — a escala característica do déficit
  NÃO acompanha ω. A reescala k/k* é quase a identidade (k* ~ constante), daí seu CV
  baixo ser pouco informativo (risco de colapso trivial já antecipado no Red Team).
- Estrutura fina: para k≥7 há um salto não-monotônico de δ entre n=40 e n=45
  (ex.: δ(8): 0.270→0.357) — coincide com a entrada dos primos 41 e 43; depois deriva
  suave para baixo. Não é ruído (20 realizações; padrão coerente entre k adjacentes).

**Reformulação sugerida (nova hipótese, não testada):** existe limite pontual
δ_∞(k) = lim_n δ_graus(k,n) para k fixo — o déficit por nível converge para uma
constante universal por k (com correções finitas moduladas pela entrada de primos).
Isso é mais forte e mais limpo que o colapso por reescala originalmente hipotetizado,
e é diretamente testável com mais escalas (precisa de amostragem ou DP para n>60).

**Decisão de protocolo:** não promover; registrar como R1 inconclusivo com anomalia
documentada. Novas reescalas (k/√n, k/ln n) só mediante nova hipótese registrada antes
(anti-garimpo, §33).
