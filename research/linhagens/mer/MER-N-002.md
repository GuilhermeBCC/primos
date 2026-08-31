---
id: MER-N-002
tipo_documento: sintese.nota_tecnica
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
> - **origem legada:** `obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/N-002-oscilacao-e-erro-de-contagem.md`
> - **digest da origem:** `4eb3a5e2949ed6c2…`
> - **o original declara:** *"Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: B002-preditores.js

---
# N-002. O que prediz a oscilacao de Mertens: lacunas ou erro de contagem?

Briefing de origem: B-002
Executada em: 2026-07-25
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

Executor: Sonnet (subagente). Nao promove nada; promocao/estrategia nao e papel
do executor. Esta nota so registra medicoes e uma recomendacao entre as tres
opcoes do formato.

Definicao do alvo:
`O(p) = restante(p)*ln(p) - e^-gamma` (= `scaledRestante - EULER_GAMMA_EXP_NEG`
no pipeline; `restante(p) = prod_{q<=p}(1 - 1/q) = 1 - total_inf(p)`).

## Faixas de dados tocadas (contaminadas)

- Sequencia/tabela gerada por crivo ate **10^6** (`gerarPrimosAteCrivo(1000000)`
  -> 78498 primos; conjunto de analise = 78473 primos com `gap` definido e
  `p >= 100`, mesma guarda de B-001 contra `ln` instavel em p pequeno).
- Cortes cumulativos usados: `10^5`, `2*10^5`, `5*10^5`, `10^6`.
- Janelas disjuntas usadas: `(100,1e5]`, `(1e5,2e5]`, `(2e5,5e5]`, `(5e5,1e6]`.
- `research:oraculo -- 1000000` executado (Artigo 4): escreveu
  `pesquisa/dados/oraculo-1000000-2026-07-25T22-29-07-199Z.json` e
  `pesquisa/relatorios/oraculo-1000000-2026-07-25T22-29-07-199Z.md`
  (faixa <=10^6, regeneravel; declarado aqui por transparencia).
- **Faixa `10^6..10^7`: NAO TOCADA.** Nenhum calculo, geracao de primos ou
  leitura nessa faixa. A estimativa de alavanca futura (secao propria) foi feita
  so por extrapolacao do ajuste em `<=10^6`, sem gerar dados la. Nao houve
  necessidade de tocar a faixa limpa para responder a pergunta do briefing.
- `research:nulos`: NAO executado (mede a nula do coeficiente de 2a ordem c2/ln^2,
  linha de B-001; nao e a estatistica central desta comparacao de preditores).
  Fica disponivel para a fase de confirmacao (Artigo 3.2).

Script de scratch (descartavel, unico artefato de calculo):
`pesquisa/lab/scratch/B002-preditores.js` (rodar: `node B002-preditores.js 1000000`).

## Convencao de `li` e sanidade

Convencao adotada: **valor principal de Cauchy**,
`li(x) = integral_0^x dt/ln t = Ei(ln x)`, com
`Ei(z) = gamma + ln z + sum_{k>=1} z^k/(k*k!)` (termo incremental
`z^k/k! = (z^{k-1}/(k-1)!)*(z/k)`, estavel, sem overflow de fatorial).
A versao com offset `Li(x) = li(x) - li(2)` so subtrai uma constante de `E(p)`;
como Pearson/R^2 sao invariantes a deslocamento, a escolha de offset NAO muda
nenhum numero desta nota. `pi(p)` = indice do primo na sequencia (contagem
exata, de graca; campo `indice`).

Verificacao de sanidade (impressa pelo script):

| x | li(x) computado | referencia |
| ---: | ---: | ---: |
| 10 | 6.1656 | ~6.1656 |
| 100 | 30.1261 | ~30.126 |
| 1000 | 177.6097 | ~177.61 |
| 10^6 | 78627.5492 | ~78627.55 |

`pi(10^6) = 78498` (bate com o valor conhecido); `li(10^6) - pi(10^6) = +129.55`
(vies de Littlewood correto: `li > pi` em toda a faixa, logo `E(p) = pi - li < 0`
sempre). Implementacao considerada valida.

## Observacoes numericas

Preditores comparados no MESMO conjunto de 78473 pontos:
`E = pi - li`; `E* = E*ln(p)/sqrt(p)` (normalizacao de Chebyshev); `gap`;
`gap/ln`; `Acount = #curtas - #longas` acumulado (corrida de lacunas, D-003, com
`d = gap - ln`, curta se `d<0`); `Asum = sum d` acumulado.

Metrica de tamanho de efeito escolhida: **R^2 = (Pearson r)^2** = fracao da
variancia de `O(p)` explicada por uma reta no preditor. Justificativa: a relacao
alvo e "quanto de O cada preditor carrega", e R^2 e comparavel entre preditores
de escalas diferentes. `O(p)` e fortemente dominada por uma **tendencia lisa
monotona** (`O` vai de -1.9e-2 em p~100 a -1.9e-5 perto de 10^6, uma varredura
de ~1000x — e o termo de 2a ordem de Mertens/B-001, ~c/ln^2, todo `O<0`). Por
isso reporto R^2 em tres recortes, que contam historias diferentes e todas
necessarias:

**[A] Nivel bruto, faixa cheia (variancia dominada pela tendencia lisa):**

| preditor | r | R^2 |
| --- | ---: | ---: |
| E = pi - li | -0.3848 | 0.1481 |
| E* = E*ln/sqrt(p) | +0.1367 | 0.0187 |
| gap | +0.0662 | 0.0044 |
| gap/ln | +0.0063 | 0.0000 |
| Acount (#curt-#long) | +0.2916 | 0.0850 |
| Asum (sum d) | +0.3571 | 0.1275 |

**[B] Flutuacoes, faixa cheia (residuo apos remover trend em `1, 1/ln, 1/ln^2`
de O e de cada preditor):**

| preditor | r | R^2 |
| --- | ---: | ---: |
| E = pi - li | -0.3803 | 0.1447 |
| E* | -0.3198 | 0.1023 |
| gap | +0.0267 | 0.0007 |
| gap/ln | +0.0330 | 0.0011 |
| Acount | +0.3964 | 0.1571 |
| Asum | +0.3739 | 0.1398 |

**[C] R^2 (nivel bruto) por corte cumulativo `p<=corte`:**

| corte | n | E | E* | gap | gap/ln | Acount | Asum |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 10^5 | 9567 | 0.312 | 0.024 | 0.012 | 0.000 | 0.187 | 0.267 |
| 2*10^5 | 17959 | 0.245 | 0.024 | 0.009 | 0.000 | 0.158 | 0.209 |
| 5*10^5 | 41513 | 0.173 | 0.016 | 0.006 | 0.000 | 0.098 | 0.147 |
| 10^6 | 78473 | 0.148 | 0.019 | 0.004 | 0.000 | 0.085 | 0.128 |

**[D] R^2 (nivel bruto) por janela DISJUNTA (remove a tendencia entre janelas):**

| janela | n | E | E* | gap | gap/ln | Acount | Asum |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| (100, 1e5] | 9567 | 0.312 | 0.024 | 0.012 | 0.000 | 0.187 | 0.267 |
| (1e5, 2e5] | 8392 | **0.973** | 0.684 | 0.004 | 0.003 | 0.243 | 0.968 |
| (2e5, 5e5] | 23554 | **0.963** | 0.681 | 0.002 | 0.001 | 0.349 | 0.957 |
| (5e5, 1e6] | 36960 | **0.958** | 0.683 | 0.002 | 0.001 | 0.224 | 0.951 |

**[D2] R^2 das FLUTUACOES por janela disjunta (detrend local em `1,1/ln,1/ln^2`):**

| janela | n | E | E* | gap/ln | Acount |
| --- | ---: | ---: | ---: | ---: | ---: |
| (100, 1e5] | 9567 | 0.157 | 0.247 | 0.008 | 0.039 |
| (1e5, 2e5] | 8392 | 0.967 | **0.986** | 0.004 | 0.001 |
| (2e5, 5e5] | 23554 | 0.954 | **0.982** | 0.002 | 0.284 |
| (5e5, 1e6] | 36960 | 0.963 | **0.987** | 0.001 | 0.146 |

**[E] Estrutura do residuo apos remover o melhor preditor (faixa cheia, reta
`O ~ a + b*preditor`):**

| removido | RMS residuo | frac>0 | trocas de sinal | R^2(res ~ 1/ln) | R^2(res ~ gap/ln) |
| --- | ---: | ---: | ---: | ---: | ---: |
| E | 2.75e-4 | 0.619 | 960 | 0.227 | 0.0000 |
| E* | 2.95e-4 | 0.678 | 1645 | 0.482 | 0.0002 |

Guarda numerica (Artigo 4, oraculo em 10^6): erro relativo maximo do float do
pipeline = **1.34e-14**; sinal minimo promovivel (1000x) = **2.09e-13** absoluto.
A oscilacao `O(p)` tem RMS ~3.0e-4 e o residuo de flutuacao carregado por `E` tem
RMS ~2.7e-4 — cerca de **10^9 a 10^10 vezes** acima do piso de ruido numerico. O
sinal desta comparacao esta folgadamente acima do minimo do Artigo 4.

## O que parece estrutura

- **A oscilacao e carregada pelo erro de contagem `pi - li`, nao por lacunas.**
  Em toda janela acima de 10^5, o erro de contagem explica ~96% da variancia de
  `O` no nivel bruto ([D]) e ~96-99% da flutuacao apos detrend local ([D2],
  `E*` = 0.986-0.987, `E` = 0.95-0.97). A relacao e aproximadamente **linear**
  (R^2 alto de reta simples). Isso confirma empiricamente o reenquadramento de
  L-004 (mecanismo de corrida de Chebyshev, Lamzouri; mesma distribuicao limite
  de `li - pi`).
- **A dominancia do erro de contagem CRESCE/ESTABILIZA com p, nao e transiente.**
  A janela (100,1e5] e a unica fraca (`E`=0.31, `E*` detrend=0.25), porque la `O`
  ainda e dominada pela tendencia lisa de 2a ordem (regime pre-assintotico). De
  1e5 em diante o R^2 e praticamente **plano** por toda a decada (`E*` detrend
  0.986 -> 0.982 -> 0.987). Estrutura estavel, nao ganho passageiro.
- **A normalizacao de Chebyshev `E* = E*ln/sqrt(p)` e a forma limpa da flutuacao.**
  No nivel bruto de faixa cheia `E` (com sua propria tendencia ~sqrt(p)/ln) casa
  melhor com a tendencia de `O` (R^2 0.148 vs `E*` 0.019), mas isso e artefato de
  tendencia; ao isolar flutuacao (detrend/janela) `E*` e o vencedor (0.986). Ou
  seja: a FLUTUACAO de O ~ `-E*` de forma quase exata; a TENDENCIA de O e outra
  coisa (2a ordem de Mertens, linha B-001).
- **Decomposicao limpa de `O`:** tendencia lisa (~c/ln^2, termo de 2a ordem,
  ~1000x de amplitude ao longo da faixa) MAIS uma flutuacao explicada ~97% pelo
  erro de contagem. Apos remover `E*`, o residuo ([E]) e dominado por tendencia
  lisa remanescente (R^2 res~1/ln = 0.48) e por ruido oscilante (1645 trocas de
  sinal), com **contribuicao de lacunas nula** (R^2 res~gap/ln = 0.0002). Nada
  do que sobra apos o erro de contagem se parece com lacuna.

## O que parece ruido ou transiente

- **Lacuna bruta `gap` e `gap/ln`: preditor essencialmente nulo em toda escala e
  recorte** (R^2 entre 0.000 e 0.012). Reproduz e confirma, no mesmo conjunto de
  pontos, o baseline "~0" de `avancos.md` — nao e memoria de relatorio antigo, e
  medicao propria. Lacuna local e proxy ruidoso da flutuacao.
- **Desequilibrio agregado de lacunas (D-003):**
  - `Acount` (corrida #curtas - #longas): fraco a moderado (R^2 nivel 0.08-0.35;
    flutuacao detrend 0.04-0.28, instavel entre janelas). Carrega bem menos que o
    erro de contagem e nao estabiliza. NAO sustenta o desenho de D-003 como
    mecanismo primario.
  - `Asum = sum d`: R^2 alto em janela (0.95-0.97), mas isso e **artefato**:
    `sum(gap - ln) = (p - p_0) - sum ln` telescopa para uma funcao lisa quase
    deterministica de p, entao seu R^2 apenas mede alinhamento de tendencia, nao
    poder preditivo de flutuacao. Descartar como preditor genuino.
  - Veredito empirico sobre D-003: as lacunas agregadas NAO explicam `O` melhor
    que o erro de contagem (0.08-0.35 vs 0.96). Isso corrobora o rebaixamento
    feito por L-004; nao e o caso "achado" em que as lacunas venceriam.
- **Janela pre-assintotica (p < 1e5):** o R^2 baixo do erro de contagem ali e
  transiente (regime dominado pela 2a ordem), nao um limite do mecanismo.

## Alavanca esperada em `10^6..10^7` (extrapolada, SEM tocar a faixa limpa)

Feita so a partir do ajuste em `<=10^6`. De 10^6 a 10^7, `ln(p)` vai de 13.82 a
16.12 (fator 1.167) — variacao de alavanca comparavel a da propria decada
10^5->10^6 ja medida (fator ~1.20 em ln), entao a extrapolacao e de curta
distancia e bem apoiada.

- **Separacao erro-de-contagem vs lacunas: GRANDE e estavel.** Dentro de janela,
  `E`/`E*` explicam ~0.96-0.99 da flutuacao de `O` enquanto `gap/ln` fica em
  ~0.001-0.004 — uma separacao de **~2 a 3 ordens de grandeza em R^2**, ja em
  `<=10^6`, e o R^2 do vencedor e PLANO ao longo da decada medida. Projetando o
  mesmo patamar para 10^6..10^7, espera-se que o erro de contagem continue
  explicando ~96-99% e a lacuna ~0. **Digo com todas as letras: a separacao
  prevista e GRANDE, nao pequena** — o oposto do defeito de alavanca fraca que
  matou P-001 e P-002 (onde ln variava pouco e os rivais quase empatavam).
- **Ressalva honesta e essencial para quem for decidir promocao:** essa alavanca
  grande e entre *erro de contagem* e *lacunas*, e o vencedor (erro de contagem /
  corrida de Chebyshev) e exatamente o mecanismo **documentado** por L-004
  (Lamzouri; Rubinstein-Sarnak). Confirmar "o erro de contagem carrega `O`" tende
  a ser **validacao numerica da literatura (Artigo 5.3), nao descoberta**. A
  alavanca que seria PEQUENA e a que tentasse distinguir `E` de `E*` (0.96 vs
  0.98 — mesma familia, mesmo mecanismo): nao pre-registrar uma pergunta que
  dependa dessa distincao fina.
- Guarda numerica ja verificada acima: sinal ~10^9x acima do piso do Artigo 4,
  logo a faixa 10^6..10^7 (onde `O` e ainda menor, ~1e-5) continua muito acima do
  ruido de float — a confirmacao nao esbarraria no Artigo 4.

## Recomendacao

**Propor** — com pergunta estritamente pre-registrada, e com o alerta de teto de
recompensa abaixo anexado para o diretor/revisor ponderarem.

Resultado central para a linha H4: a hipotese de que a **geometria local de
lacunas** carrega a oscilacao esta **empiricamente refutada COM mecanismo
identificado** (gap R^2 ~0; erro de contagem R^2 ~0.96-0.99), muito mais forte
que o "correlacao ~0 sem explicacao" de `avancos.md`. Isso ja e um desfecho
informativo por si.

Pergunta que uma proposta deveria pre-registrar (uma so, mecanica, testavel na
faixa limpa reservada):

> Calibrando em `p <= 10^6` o coeficiente linear `b` de
> `O(p) ~ a + b*E*(p)` com `E*(p) = (pi(p)-li(p))*ln(p)/sqrt(p)`, o erro
> preditivo de `O(p)` desse modelo na faixa limpa `10^6..10^7` (fora do ajuste)
> e `<= 0.8x` o do modelo nulo E do baseline de lacuna `gap/ln`, satisfazendo
> simultaneamente Artigo 3.1 (vitoria preditiva out-of-fit), 3.2 (alem do p99 de
> >=2 nulas via `research:nulos`) e 3.3 (erro caindo na taxa prevista em >=2
> faixas disjuntas)?

Anexos obrigatorios para a proposta (para nao repetir os erros de P-001/P-002):
1. A alavanca ja e grande (secao acima) — o defeito de "rivais quase empatam"
   NAO se aplica; declarar isso explicitamente com os numeros de [D]/[D2].
2. Teto de recompensa: pela L-004, um resultado positivo e provavelmente
   "validacao numerica da literatura" (Artigo 5.3), nunca descoberta — o parecer
   bibliografico do Artigo 5 deve classificar o achado como *conhecido* antes de
   qualquer promocao. Se o objetivo do lab for descoberta, essa proposta tem teto
   baixo e talvez a energia deva ir para uma pergunta ADJACENTE (ex.: a estrutura
   remanescente no residuo apos `E*`, que [E] mostra ser a 2a ordem de Mertens da
   linha B-001, nao lacunas) — decisao estrategica que cabe ao diretor, nao ao
   executor.

(Alternativa "descartar" seria defensavel so pela otica de novidade: o mecanismo
e conhecido. Escolhi "propor" porque o briefing pediu a comparacao formal e a
refutacao de H4 com mecanismo, e porque a alavanca para confirmar isso limpo e,
pela primeira vez no lab, folgada — o valor esta em fechar H4 com rigor, nao em
alegar descoberta.)

## Desfecho

Virou **P-003** (`pesquisa/propostas/P-003-erro-de-contagem-carrega-a-oscilacao.md`)
em 2026-07-25, no mesmo dia da entrega — sem bloco de criterios (Artigo 1.1),
despachada para revisao adversarial em contexto limpo (T-005). O diretor
adotou a recomendacao "propor" e a pergunta pre-registrada sugerida, com tres
ajustes registrados na proposta: (a) rival `Asum` excluido por telescopagem;
(b) alerta de Artigo 5 incorporado ao corpo da proposta, que se declara
presumida redescoberta e pede registro como "validacao numerica da
literatura", sem pedir promocao a descoberta; (c) o diretor acrescentou uma
fraqueza contra a propria proposta (o caminho analitico que torna a relacao
quase uma identidade) e pediu ao revisor que a avalie com severidade.
