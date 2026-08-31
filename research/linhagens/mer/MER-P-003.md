---
id: MER-P-003
tipo_documento: investigacao.proposta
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
> - **origem legada:** `obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-003-erro-de-contagem-carrega-a-oscilacao.md`
> - **digest da origem:** `9b123c3c1537fdd7…`
> - **o original declara:** *"Status: **RETIRADA** em 2026-07-25 (Artigo 1.3 — o revisor adversarial devolveu"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: pesquisa-confirmar-preditor.js, B002-preditores.js, pesquisa-gerar-nulos.js, pesquisa-oraculo-exato.js, pesquisa-veredito.js

---
# P-003. O erro de contagem de primos carrega a oscilacao de Mertens; lacunas locais nao

Status: **RETIRADA** em 2026-07-25 (Artigo 1.3 — o revisor adversarial devolveu
a proposta em T-005 e o diretor nao pode reinterpretar devolucao como
aprovacao). Motivo completo em `propostas/fila.md`. Bloco de criterios e
parecer PRESERVADOS abaixo para reaproveitamento: o revisor declarou que, com
o defeito D-1 corrigido, o bloco entra em vigor sem mudar nome de metrica.
Sucessora: **P-004** (`P-004-erro-de-contagem-aninhado.md`), que aplica a
correcao de D-1. Sob o Artigo 6.3 esta foi a 1a das 2 tentativas desta ideia.
Classe: (a atribuir na aceitacao — o diretor propoe R3; ver "Classe proposta")
Custo estimado: 1 ciclo de confirmacao; limite computacional 10^7 (dentro do
teto de `orcamento.md`, sem necessidade de escalada)
Nota de origem: N-002 (`pesquisa/lab/notas/N-002-oscilacao-e-erro-de-contagem.md`)
Briefing de origem: B-002

> **Sem bloco de criterios (Artigo 1.1).** O bloco `criterios` e o parecer
> abaixo sao escritos EXCLUSIVAMENTE pelo revisor adversarial em contexto
> limpo. O diretor so podera aceitar ou retirar (Artigo 1.3).

## Hipotese-alvo

**H4** (`hipoteses.md`): "as lacunas locais entre primos influenciam mais a
oscilacao de segunda ordem do que a tendencia principal".

Esta proposta testa H4 na sua forma forte e util — *qual objeto local carrega a
oscilacao* — colocando lacunas contra um rival explicito. Definindo

```
O(p) = restante(p)*ln(p) - e^-gamma,    restante(p) = prod_{q<=p}(1 - 1/q)
E(p) = pi(p) - li(p),                   E*(p) = E(p)*ln(p)/sqrt(p)
```

a afirmacao a confirmar e: **a flutuacao de `O(p)` e carregada linearmente por
`E*(p)` (erro de contagem normalizado a la Chebyshev), enquanto preditores de
lacuna local nao carregam praticamente nada.** Se confirmada, H4 passa de
"aberta" a **refutada com mecanismo identificado** — desfecho qualitativamente
mais forte que a "correlacao ~0 sem explicacao" ja registrada em `avancos.md`.

## Modelos rivais

Todos ajustados na MESMA faixa de calibracao e avaliados nos MESMOS pontos de
teste, prevendo a mesma quantidade `O(p)`:

1. **Candidato**: `O(p) ~ a + b*E*(p)`, com `a, b` ajustados por minimos
   quadrados apenas em `p <= 10^6`.
2. **Nulo (Artigo 3)**: transiente da assintotica conhecida, sem termo novo —
   `O(p) ~ a0 + a1/ln(p) + a2/ln(p)^2`, mesma calibracao. E o modelo "nao ha
   preditor local nenhum, so tendencia lisa"; e o nulo honesto aqui, porque
   `O(p)` e dominada por tendencia e um rival que so acerte a tendencia ja
   ganharia de um preditor ruim.
3. **Rival de lacunas (o que H4 afirma)**: `O(p) ~ a + b*(gap(p)/ln(p))`,
   mesma calibracao. Opcionalmente tambem `O(p) ~ a + b*Acount(p)` com
   `Acount = #{q<=p: gap<ln} - #{q<=p: gap>ln}` (o desenho agregado de D-003).

Observacao de desenho, deliberada: `Asum = sum (gap - ln)` foi **excluido** dos
rivais. N-002 mostrou que ele telescopa para `(p - p_0) - sum ln`, uma funcao
lisa quase deterministica de `p`; seu R^2 alto mede alinhamento de tendencia,
nao poder preditivo. Inclui-lo seria fabricar um rival artificialmente forte.

## Desenho do experimento

**Script permanente** a criar: `scripts/pesquisa-confirmar-preditor.js`
(o script de scratch `pesquisa/lab/scratch/B002-preditores.js` e descartavel e
NAO deve ser promovido nem reaproveitado como artefato de confirmacao).

Parametros exatos:

- **Calibracao (in-fit)**: todos os primos `100 <= p <= 10^6`. Nenhum parametro
  pode ser tocado depois de ver a faixa de teste.
- **Teste (out-of-fit, faixa limpa)**: `10^6 < p <= 10^7`, dividida em DUAS
  sub-faixas disjuntas, com bordas cravadas (Artigo 3.3, e para nao repetir o
  defeito D2 de P-001):
  - faixa T1: `10^6 < p <= 3.16*10^6` (~meia decada, `sqrt(10)*10^6`);
  - faixa T2: `3.16*10^6 < p <= 10^7`.
- `pi(p)` = indice do primo na sequencia (contagem exata). `li` = valor
  principal de Cauchy, `li(x) = Ei(ln x)`, `Ei(z) = gamma + ln z + sum_{k>=1}
  z^k/(k*k!)`, com a mesma verificacao de sanidade de N-002 (`li(10)`,
  `li(100)`, `li(1000)`, `li(10^6)`) emitida no JSON. A escolha de offset
  (`li` vs `Li = li - li(2)`) e irrelevante para o resultado (desloca `E` por
  uma constante, absorvida por `a`), mas deve ser declarada.
- **Erro preditivo**: MAE de `O(p)` sobre os pontos da faixa de teste.
- **Nulas (Artigo 3.2)**: >= 1000 replicas por modelo nulo, seed registrada no
  JSON, para **>= 2 modelos distintos** — reutilizar os DOIS geradores ja
  existentes em `scripts/pesquisa-gerar-nulos.js` (`gerarSequenciaCramer` e
  `gerarSequenciaParidade`), mas **recalculando a estatistica DESTA proposta**
  em cada replica.
  > **Atencao explicita (fecha o defeito B2 que matou P-002):** NAO se pode
  > reaproveitar a saida de `npm run research:nulos` como evidencia aqui.
  > Aquele script mede o coeficiente `c` de segunda ordem auto-calibrado
  > (expoente 2, linha de B-001) e emite `percentilContraNulosCramer` /
  > `percentilContraNulosParidade` para *aquela* estatistica — que nao e a
  > desta proposta. O script novo deve gerar sua propria distribuicao nula,
  > com nomes de metrica proprios (abaixo), da MESMA estatistica usada na
  > vitoria preditiva.
- **Estatistica unica testada contra as nulas**: a vantagem preditiva do
  candidato sobre o nulo na faixa de teste, `1 - MAE_candidato/MAE_nulo`,
  calculada em cada replica exatamente como nos primos reais.

**Metricas que o JSON de resultado DEVE conter (nomes exatos):**

| nome | significado |
| --- | --- |
| `maeCandidatoT1`, `maeCandidatoT2`, `maeCandidatoTeste` | MAE do candidato em T1, T2 e na uniao |
| `maeNuloT1`, `maeNuloT2`, `maeNuloTeste` | idem, modelo nulo de tendencia |
| `maeLacunaT1`, `maeLacunaT2`, `maeLacunaTeste` | idem, rival `gap/ln` |
| `maeLacunaAgregadaTeste` | idem, rival `Acount` (D-003) |
| `razaoCandidatoNuloTeste` | `maeCandidatoTeste / maeNuloTeste` |
| `razaoCandidatoLacunaTeste` | `maeCandidatoTeste / maeLacunaTeste` |
| `r2CandidatoT1`, `r2CandidatoT2` | R^2 do candidato em cada sub-faixa |
| `r2LacunaT1`, `r2LacunaT2` | R^2 do rival de lacuna em cada sub-faixa |
| `vantagemPreditivaReal` | `1 - maeCandidatoTeste/maeNuloTeste` |
| `percentilVantagemContraNulosCramer` | percentil de `vantagemPreditivaReal` na nula Cramer |
| `percentilVantagemContraNulosParidade` | idem, nula de paridade |
| `replicasPorModeloNulo`, `seedNulos` | contagem e seed |
| `maxErroRelFloat`, `sinalMinimoPromovivel` | copiados de `research:oraculo` na faixa de teste (nomes ja emitidos por `pesquisa-oraculo-exato.js` — conferidos, para nao repetir o defeito B4 de P-002) |
| `rmsOscilacaoTeste` | RMS de `O(p)` na faixa de teste (para comparar com `sinalMinimoPromovivel`) |
| `liSanidade` | objeto com `li(10)`, `li(100)`, `li(1000)`, `li(10^6)` |

## Faixas contaminadas

- **Contaminada: `p <= 10^6`** — tocada por B-001/N-001 e por B-002/N-002
  (cortes 10^5, 2*10^5, 5*10^5, 10^6; janelas disjuntas correspondentes;
  `research:oraculo -- 1000000`). Usada aqui **somente para calibrar**, nunca
  para avaliar criterio.
- **Limpa: `10^6 < p <= 10^7`** — N-002 declara explicitamente NAO ter tocado
  essa faixa, nem para a estimativa de alavanca (feita por extrapolacao). E a
  faixa de teste desta proposta. Preservacao verificavel: a nota nao gerou
  primos acima de 10^6 e o unico artefato de calculo foi
  `lab/scratch/B002-preditores.js` rodado com limite `1000000`.
- Nulas sao regeneraveis (seed nova) e nao contam como contaminacao.

## Relacao com a literatura

**Postura padrao do Artigo 5.1 aplicada sem atenuacao: isto e presumido
REDESCOBERTA, e muito provavelmente sera classificado como CONHECIDO.**

Pelo levantamento L-004 (`direcoes.md`), o mecanismo aqui testado e o
documentado: Diamond & Pintz (*Oscillation of Mertens' product formula*, JTNB
21 (2009) 523-533) provam a troca de sinal por analogia declarada com
Littlewood sobre `pi(x) - li(x)`; Lamzouri (*A bias in Mertens' product
formula*, arXiv:1410.3777, IJNT 12 (2016)) mostra, sob RH+LI, que a funcao de
erro normalizada tem **a mesma distribuicao limite** da corrida `li(x)` vs
`pi(x)` (Rubinstein-Sarnak), com densidade logaritmica de positividade
`0.99999973`.

Consequencias que o diretor assume por escrito, para o revisor nao ter de
extrai-las:

1. Um resultado CONFIRMADO aqui deve ser registrado como **"validacao numerica
   da literatura" (Artigo 5.3), nunca como descoberta.** Nao ha pedido de
   promocao a "descoberta" nesta proposta, e o Artigo 7.1 nao deve ser
   acionado por ela.
2. O valor real da proposta e outro e nao depende de novidade: **fechar H4 com
   mecanismo** e produzir a **primeira confirmacao concluida do laboratorio**,
   destravando a cadencia do Artigo 6.1 pelo caminho legitimo.
3. A ressalva de L-004 continua valendo: a leitura de Diamond & Pintz e por
   abstract e palavras-chave, nao pelo corpo do artigo (PDF nao extraivel pelas
   ferramentas disponiveis). O parecer bibliografico do Artigo 5 deve tratar
   isso como limitacao conhecida.

**Fraqueza que o diretor levanta contra a propria proposta** (obrigacao de
honestidade; o revisor deve pesar isto com severidade): existe um caminho
analitico que torna a relacao testada *quase uma identidade*, nao uma lei
empirica. De `ln restante(p) = sum_{q<=p} ln(1-1/q) = -sum 1/q - sum 1/(2q^2)
- ...` e do teorema de Mertens com somacao parcial, o termo de erro de
`sum_{q<=p} 1/q` e uma transformada integral de `(pi(t) - li(t))/t^2`. Logo
`O(p)` deveria mesmo seguir uma *integral* de `E`. O conteudo empirico
remanescente e que a versao **pontual** `E*(p)` acompanha essa integral tao de
perto (R^2 ~0.98 em janela, N-002 [D2]) — o que nao e consequencia imediata da
identidade. Se o revisor julgar que o desenho mede predominantemente a
identidade e nao esse conteudo, isso e motivo legitimo de devolucao, e o
diretor prefere ouvir isso agora.

## Analise de erro numerico prevista

Artigo 4 cumprido com folga confortavel, ja medido em `<=10^6` por N-002 via
`research:oraculo -- 1000000`:

- `maxErroRelFloat` medido = **1.34e-14**; `sinalMinimoPromovivel` (1000x) =
  **2.09e-13** absoluto;
- RMS de `O(p)` em `<=10^6` = **~3.0e-4**, e o residuo de flutuacao carregado
  por `E` tem RMS ~2.7e-4 — cerca de **10^9-10^10 vezes** o piso;
- na faixa de teste `O(p)` encolhe (`~1e-5` perto de 10^7), mantendo ainda
  ~10^7-10^8x de margem. A confirmacao deve mesmo assim rodar
  `research:oraculo` na faixa de teste e copiar `maxErroRelFloat` e
  `sinalMinimoPromovivel` para o JSON, comparando com `rmsOscilacaoTeste`;
- alarme do Artigo 4.2 (divergencia float vs Kahan) deve ser lido do proprio
  relatorio do oraculo; qualquer divergencia relevante pausa a promocao.

## Alavanca disponivel (o defeito que matou P-001 e P-002 NAO se aplica aqui)

Declarado explicitamente com os numeros de N-002, secoes [D] e [D2], porque as
duas propostas anteriores morreram exatamente por falta disto:

- dentro de janela disjunta, o erro de contagem explica **0.958-0.973** da
  variancia de `O` no nivel bruto e **0.982-0.987** da flutuacao apos detrend
  local, em TODAS as janelas acima de 10^5;
- no mesmo conjunto de pontos, `gap/ln` explica **0.001-0.003** e `gap`
  **0.002-0.012**;
- separacao de **2 a 3 ordens de grandeza em R^2**, ja visivel na faixa
  contaminada, com o R^2 do vencedor **plano** ao longo da decada medida
  (0.986 -> 0.982 -> 0.987), isto e, sem sinal de ganho transiente;
- de 10^6 a 10^7, `ln(p)` varia por fator 1.167 — pouca alavanca de `ln`,
  **mas isso e irrelevante aqui**: diferentemente de P-001/P-002, esta proposta
  nao tenta separar duas potencias de `1/ln` quase colineares; ela separa dois
  preditores cujo R^2 difere por 2-3 ordens de grandeza. A extrapolacao e de
  curta distancia e o patamar do vencedor e plano.
- **contrapartida honesta**: a alavanca que seria PEQUENA e a que tentasse
  distinguir `E` de `E*` (0.96 vs 0.98 — mesma familia, mesmo mecanismo). Por
  isso nenhuma parte desta proposta pre-registra pergunta que dependa dessa
  distincao fina.

## Classe proposta

**R3** — decide entre modelos rivais explicitos e pode refutar uma hipotese
ativa (H4). O diretor registra a classe aqui apenas como sugestao para a fila;
a atribuicao definitiva ocorre na aceitacao, apos o parecer.

## Criterios (escrito EXCLUSIVAMENTE pelo revisor adversarial)

> **VEREDITO DO REVISOR: DEVOLUCAO** (fundamentos em "Parecer do revisor
> adversarial", defeito D-1). O bloco abaixo NAO esta operativo. Ele e uma
> **pre-registro condicional** — preservado, como em P-001/P-002, para ser
> reaproveitado SE e QUANDO o diretor corrigir o defeito de desenho D-1
> (aninhar os modelos candidato/rival na MESMA base de tendencia do nulo,
> `{1, 1/ln, 1/ln^2}`, e/ou calibrar em janela vizinha da faixa de teste).
> Enquanto o candidato for `a + b*E*` (cego a tendencia) calibrado sobre a
> faixa cheia `100..10^6`, as regras de MAE preditivo (r1, r3, r8, r9 —
> Artigo 3.1/3.3) NAO medem o que declaram: ver descricao de cada regra e o
> parecer. Os nomes de metrica sao os EXATOS da tabela "Metricas que o JSON
> ... DEVE conter" e permanecem validos apos a correcao de D-1 (a correcao muda
> a DEFINICAO dos modelos, nao os nomes das saidas). Semantica dos comparadores
> conforme `scripts/pesquisa-veredito.js` (Artigo 2.4: falha relativa >= 0.25 em
> qualquer regra => REFUTADO; menor => INCONCLUSIVO). Todas as metricas devem
> sair num UNICO JSON consolidado, sob a chave `metricas` ou no topo (o leitor
> aceita `payload.metricas || payload`).

```json criterios
{
  "proposta": "P-003",
  "regras": [
    {
      "id": "r1",
      "descricao": "Artigo 3.1 (vitoria preditiva sobre o nulo): MAE do candidato <= 0.8x MAE do nulo de tendencia na uniao da faixa de teste. RESSALVA D-1: soh e uma comparacao legitima se o candidato for ANINHADO na base de tendencia do nulo (candidato = {1,1/ln,1/ln^2,E*}), caso em que r1 mede o VALOR INCREMENTAL preditivo de E*. Com o candidato 'a+b*E*' cego a tendencia (como escrito), esta regra e confundida pela tendencia nao-modelada e pode reprovar (REFUTADO) uma refutacao verdadeira de H4, ou passar trivialmente contra um nulo espantalho (concern (a), identidade). Portao exigido pela constituicao, mas NAO carrega o conteudo — ver r2.",
      "metrica": "razaoCandidatoNuloTeste",
      "comparador": "<=",
      "valor": 0.8
    },
    {
      "id": "r2",
      "descricao": "DISCRIMINANTE REAL de H4 (lacuna vs erro de contagem): MAE do candidato <= 0.7x MAE do rival gap/ln na faixa de teste. Sob aninhamento (D-1 corrigido) candidato e rival compartilham a base de tendencia, entao a razao isola E* vs gap/ln — exatamente o que H4 afirma. gap/ln e nao-cumulativo (sem artefato de tendencia), logo esta comparacao NAO e reencenacao da identidade O~integral(E): a identidade nada diz sobre lacunas. Alvo severo: N-002 preve razao ~0.2-0.3 (R^2 0.98 vs 0.003).",
      "metrica": "razaoCandidatoLacunaTeste",
      "comparador": "<=",
      "valor": 0.7
    },
    {
      "id": "r3",
      "descricao": "Rival de lacuna agregada (Acount, D-003): MAE do candidato <= 0.9x MAE do rival Acount na faixa de teste. Portao SECUNDARIO e deliberadamente lasso: Acount e cumulativo, logo capta PARTE da tendencia de O (artefato, como Asum em menor grau — N-002 [D2] mostra R^2 detrend de Acount instavel 0.001-0.284). Sob aninhamento seu valor incremental cai; fator 0.9 evita bloqueio espurio por um rival parcialmente contaminado por tendencia. Mesma ressalva D-1 de r1 sobre MAE cru.",
      "metrica": "maeCandidatoTeste",
      "comparador": "<=",
      "referencia": "maeLacunaAgregadaTeste",
      "fator": 0.9
    },
    {
      "id": "r4",
      "descricao": "Lacuna carrega ~nada, sub-faixa T1 (invariante a offset): R^2 do rival gap/ln em T1 <= 0.05. R^2 = (Pearson)^2 e invariante a deslocamento, logo IMUNE ao defeito de tendencia D-1 — este portao vale mesmo no desenho as-is. N-002 mede 0.001-0.004. Refuta a geometria local de lacunas como preditor.",
      "metrica": "r2LacunaT1",
      "comparador": "<=",
      "valor": 0.05
    },
    {
      "id": "r5",
      "descricao": "Lacuna carrega ~nada, sub-faixa T2 (invariante a offset): R^2 do rival gap/ln em T2 <= 0.05. Segunda faixa disjunta (Artigo 3.3). Mesma robustez de r4.",
      "metrica": "r2LacunaT2",
      "comparador": "<=",
      "valor": 0.05
    },
    {
      "id": "r6",
      "descricao": "Erro de contagem carrega a oscilacao, sub-faixa T1 (invariante a offset): R^2 do candidato E* em T1 >= 0.5. Piso conservador: N-002 mede R^2 CRU dentro de janela ~0.68 (0.98 e apos detrend); 0.5 e severo mas alcancavel out-of-fit. Invariante a offset, logo robusto a D-1 — junto com r4 e o par que sustenta empiricamente a refutacao de H4 mesmo antes de corrigir D-1.",
      "metrica": "r2CandidatoT1",
      "comparador": ">=",
      "valor": 0.5
    },
    {
      "id": "r7",
      "descricao": "Erro de contagem carrega a oscilacao, sub-faixa T2 (invariante a offset): R^2 do candidato E* em T2 >= 0.5. Segunda faixa disjunta (Artigo 3.3). Estabilidade T1~T2 e a evidencia de 'taxa prevista pelo proprio modelo' para uma relacao de carregamento (N-002: patamar plano 0.986->0.982->0.987).",
      "metrica": "r2CandidatoT2",
      "comparador": ">=",
      "valor": 0.5
    },
    {
      "id": "r8",
      "descricao": "Escada de escalas (Artigo 3.3), faixa disjunta T1: MAE do candidato <= 0.8x MAE do nulo em T1. Vitoria preditiva na 1a das 2 faixas disjuntas. Mesma ressalva D-1 de r1 (MAE cru confundido por tendencia enquanto o candidato nao for aninhado).",
      "metrica": "maeCandidatoT1",
      "comparador": "<=",
      "referencia": "maeNuloT1",
      "fator": 0.8
    },
    {
      "id": "r9",
      "descricao": "Escada de escalas (Artigo 3.3), faixa disjunta T2: MAE do candidato <= 0.8x MAE do nulo em T2. Vitoria na 2a faixa disjunta; r8 E r9 juntas satisfazem 'vale em >=2 faixas disjuntas'. Mesma ressalva D-1.",
      "metrica": "maeCandidatoT2",
      "comparador": "<=",
      "referencia": "maeNuloT2",
      "fator": 0.8
    },
    {
      "id": "r10",
      "descricao": "Distribuicao nula Cramer (Artigo 3.2): percentil da vantagem preditiva real (1 - MAE_cand/MAE_nulo) >= 99 contra >=1000 replicas Cramer, com a estatistica DESTA proposta RECALCULADA em cada replica (fecha B2 de P-002). Nome de metrica proprio (nao reaproveita 'percentilContraNulos*' de research:nulos, que mede o coeficiente c de 2a ordem, estatistica distinta).",
      "metrica": "percentilVantagemContraNulosCramer",
      "comparador": ">=",
      "valor": 99
    },
    {
      "id": "r11",
      "descricao": "Distribuicao nula Paridade (Artigo 3.2, 2o modelo distinto): percentil da mesma vantagem preditiva real >= 99 contra >=1000 replicas de paridade. r10 E r11 exigidas em conjunto. Fecha B2 igual a r10.",
      "metrica": "percentilVantagemContraNulosParidade",
      "comparador": ">=",
      "valor": 99
    },
    {
      "id": "r12",
      "descricao": "Guarda numerica (Artigo 4.1): o sinal da oscilacao na faixa de teste, rmsOscilacaoTeste, deve ser >= sinalMinimoPromovivel (=1000x o erro de float) medido por research:oraculo na PROPRIA faixa 10^6..10^7 (nao reaproveitar 10^6). maxErroRelFloat e sinalMinimoPromovivel confirmados como saidas de pesquisa-oraculo-exato.js (objeto 'metricas'). O alarme do Artigo 4.2 (divergencia float vs Kahan) e lido do relatorio do oraculo e NAO e regra mecanica (a constituicao manda 'pausar ate diagnostico', juizo nao-escalar).",
      "metrica": "rmsOscilacaoTeste",
      "comparador": ">=",
      "referencia": "sinalMinimoPromovivel",
      "fator": 1
    }
  ]
}
```

## Parecer do revisor adversarial

Revisao em contexto limpo (Artigo 1.2, mandato de maxima severidade). Antes de
julgar, li a proposta, a nota de origem N-002 e os scripts que a confirmacao
tocaria: `pesquisa-veredito.js` (semantica das regras / margem 0.25 do Artigo
2.4), `pesquisa-oraculo-exato.js` e `pesquisa-gerar-nulos.js`. As afirmacoes
tecnicas abaixo saem da leitura desses arquivos, nao de suposicao.

### Veredito: DEVOLUCAO

Fundamento unico e suficiente: **defeito de desenho D-1** (abaixo), que os
criterios NAO consertam porque exige respecificar o modelo candidato (tarefa do
diretor, Artigo 1.1/1.3 — o revisor so escreve criterios). Os demais pontos que
o diretor pediu para checar (b–e) estao, ao contrario, BEM resolvidos, e os
credito explicitamente para que a correcao de D-1 seja cirurgica, sem retrabalho
do que ja esta certo.

### D-1 (CRITICO — comparacao candidato/nulo nao aninhada; candidato cego a tendencia sobre um alvo dominado por tendencia)

O nulo recebe a base de tendencia `{1, 1/ln, 1/ln^2}` (3 parametros); o candidato
`O ~ a + b*E*` recebe so `{1, E*}`. Mas `E*(p) = (pi-li)*ln/sqrt(p)` e, por
construcao (normalizacao de Chebyshev), uma quantidade `O(1)` ~ constante mais
flutuacao, SEM tendencia em `p` (verificavel: N-002 da `li(10^6)-pi(10^6)=+129.55`,
`E*(10^6) ~ -1.8`; a mesma conta em 10^7 da `E* ~ -1.7` — praticamente plano).
Logo `a + b*E*` = (constante) + (flutuacao escalada) e **estruturalmente incapaz
de representar a tendencia lisa de `O`** (o termo de 2a ordem de Mertens, que a
propria proposta e N-002 dizem DOMINAR `O`). O nulo representa; o candidato nao.
A comparacao nao e aninhada.

Consequencia sobre a regra que a constituicao EXIGE (Artigo 3.1, MAE preditivo
`razaoCandidatoNuloTeste <= 0.8`), agravada pela calibracao em `100..10^6`:

- Se a tendencia pesa na faixa de teste, o candidato carrega um erro de
  tendencia nao-modelada que o nulo nao tem; a calibracao sobre a faixa cheia
  (que inclui o regime pre-assintotico `p<10^5`, onde N-002 mede `E*` fraco e `O`
  varia muito) distorce a constante `a` para valores inadequados a faixa de
  teste. Resultado provavel: `razaoCandidatoNuloTeste >> 1` → **REFUTADO** de uma
  refutacao de H4 que N-002 sustenta. Este e exatamente o modo de falha que
  matou P-001/P-002 (desenho produz veredito adverso por artefato, nao por
  verdade), reaparecido em nova forma.
- Se a flutuacao domina a variancia na faixa de teste, o candidato pode ganhar —
  mas entao o nulo "so tendencia" e um espantalho que nem modela a flutuacao, e
  a vitoria e quase automatica: e a **reencenacao da identidade** que o diretor
  levantou como risco #1 (concern (a)). `O ~ integral de E` pela identidade de
  Mertens; um preditor de flutuacao qualquer bate o nulo liso.

Ou seja: no desenho as-is nao ha regime em que a regra preditiva do Artigo 3.1
entregue conteudo genuino — ela **ou reprova por artefato, ou aprova por
identidade**. O conteudo empirico remanescente que o diretor corretamente
identifica (o quanto a versao PONTUAL `E*` acompanha a integral, R^2 ~0.98) e
real, mas e capturado pelas metricas de **R^2 dentro de janela** (invariantes a
deslocamento — por isso minhas r4–r7 sao robustas e valem mesmo as-is), NAO pela
MAE preditiva de `O` cru que o Artigo 3.1 manda usar. Ha um descasamento entre o
que a constituicao exige (vitoria de MAE preditivo) e o que o desenho as-is
consegue entregar limpo (discriminacao por R^2). As r5/r6 de Artigo 3.3 (escada
por MAE) herdam o mesmo vicio.

**Ironia diagnostica (reforca D-1):** o diretor EXCLUIU `Asum` justamente porque
ele telescopa para uma funcao lisa e seu R^2 alto "mede alinhamento de tendencia,
nao poder preditivo" — a lente certa. O mesmo defeito de tendencia contamina o
par candidato/nulo (nao-aninhado) e, em menor grau, o rival `Acount` (cumulativo).
O diretor aplicou a lente a um rival mas nao ao proprio contraste candidato/nulo.

**Remedio (desenho, cabe ao diretor):** aninhar os modelos — candidato
`O ~ a0 + a1/ln + a2/ln^2 + b*E*`, rival de lacuna `O ~ a0 + a1/ln + a2/ln^2 +
b*(gap/ln)`, mesmo nulo. Assim r1/Artigo 3.1 passa a medir o VALOR INCREMENTAL de
`E*` sobre a MESMA tendencia (teste aninhado limpo, que tambem dissolve o concern
(a): o incremento `b*E*` e precisamente "o erro de contagem pontual adiciona poder
preditivo alem da tendencia lisa?"). Alternativa/complemento: calibrar numa janela
vizinha da faixa de teste (nao na faixa cheia com o regime pre-assintotico). Feito
isso, o bloco de criterios acima ja fica operativo sem mudar nome de metrica.

### O que ESTA bem resolvido (creditado, para nao devolver de novo por isto)

- **(b) Exclusao de `Asum`: JUSTIFICADA, nao rival conveniente.** `Asum =
  sum(gap-ln)` telescopa para `(p-p_0) - sum ln`, funcao quase determinista de
  `p`; seu R^2 alto e artefato de tendencia. Excluir um rival artificialmente
  FORTE e o oposto de escolher rival conveniente — e higiene. Correto. (Ressalva
  menor ja embutida em r3: `Acount` sofre uma versao atenuada do mesmo problema
  por ser cumulativo; por isso o rebaixei a portao secundario lasso.)
- **(c) Reconstrucao da nula FECHA B2.** B2 matou P-002 porque reaproveitava a
  saida de `research:nulos`, cuja estatistica e o coeficiente `c` de 2a ordem
  auto-calibrado (`residual*ln^2`), nao a vantagem preditiva desta proposta.
  P-003 manda o script novo RECALCULAR a estatistica propria (`1 - MAE_cand/
  MAE_nulo`) sobre cada replica dos geradores `gerarSequenciaCramer`/
  `gerarSequenciaParidade`, com nomes proprios (`percentilVantagemContraNulos*`).
  Isso fecha B2 no desenho. Requisito de implementacao que anoto (nao e defeito
  bloqueante): o script novo deve recomputar `li`, `E`, `E*`, `gap`, `restante`,
  `O` COERENTEMENTE sobre cada sequencia sintetica; como real e nula passam pelo
  MESMO pipeline, o percentil e uma medida relativa honesta mesmo que o pipeline
  herde o vicio de tendencia de D-1 (o vicio cancela entre real e replicas) — por
  isso r10/r11 nao dependem da correcao de D-1.
- **(d) Metricas suficientes e computaveis; nomes conferidos.** Reli
  `pesquisa-oraculo-exato.js`: emite `maxErroRelFloat` e `sinalMinimoPromovivel`
  dentro do objeto `metricas` (linhas 121–133) — os nomes que a proposta cita
  BATEM (licao B4/D4 de P-001/P-002 aprendida). Toda metrica que minhas 12 regras
  referenciam existe na tabela "Metricas que o JSON ... DEVE conter"; nenhuma
  regra pede metrica que nenhum script emitiria. O leitor de veredito aceita
  `payload.metricas || payload`, entao um JSON consolidado unico funciona.
  (Anotacao: `maxDivergenciaFloatKahan` do Artigo 4.2 NAO esta na tabela e NAO e
  usada em regra mecanica — de proposito; a constituicao pede "pausar ate
  diagnostico", juizo nao-escalar, lido do relatorio do oraculo.)
- **(e) Enquadramento do Artigo 5: correto.** A proposta se declara presumida
  REDESCOBERTA, pede registro como "validacao numerica da literatura" (5.3), nao
  pede promocao a descoberta e reconhece que o Artigo 7.1 nao deve ser acionado.
  A limitacao de L-004 (Diamond & Pintz lido por abstract) esta honestamente
  registrada. Nada a endurecer aqui. (Observo que esse enquadramento honesto
  DESARMA parte do concern (a): a proposta nao reivindica novidade em "E* carrega
  O"; mesmo assim D-1 permanece, porque o problema nao e o teto de recompensa e
  sim a validade do contraste preditivo exigido pelo Artigo 3.1.)

### Severidade consolidada

- CRITICO e bloqueante: D-1 (contraste candidato/nulo nao aninhado; candidato cego
  a tendencia sobre alvo dominado por tendencia; a regra preditiva do Artigo 3.1
  ou reprova por artefato ou aprova por identidade). Nao corrigivel por criterios.
- Bem resolvido: (b), (c), (d), (e).

### Decisao

**DEVOLUCAO.** Ajuste minimo que remeteria a proposta a aprovacao: aninhar
candidato e rival de lacuna na base de tendencia do nulo (e/ou calibrar em janela
vizinha da faixa de teste), preservando exatamente os nomes de metrica ja
tabelados. Com D-1 corrigido, o bloco de criterios acima entra em vigor como
pre-registro sem outras mudancas. Nota de processo (sem forca de decisao, Artigo
1.3): a consequencia da devolucao — retirar e reescrever, ou seguir outra direcao
— e materia do diretor/usuario, nao deste parecer; meu mandato e severidade.

## Veredito

Veredito do revisor adversarial: **DEVOLUCAO** (fundamento D-1 no parecer acima).
O veredito MECANICO do Artigo 2 (`npm run research:veredito`) so se aplica APOS a
execucao de um experimento aprovado; como esta proposta e devolvida antes de
qualquer execucao, nao ha corrida de veredito mecanico a registrar aqui. O
caminho do arquivo de veredito sera preenchido somente se e quando a proposta for
corrigida (D-1), aprovada e executada.
