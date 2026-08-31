---
id: MER-P-002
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
> - **origem legada:** `obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-002-expoente-residuo-absoluto-revisada.md`
> - **digest da origem:** `4c5856b93018b2e2…`
> - **o original declara:** *"Status: RETIRADA em 2026-07-20 (motivo completo em `propostas/fila.md`, secao"*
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
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: pesquisa-ajustar-segunda-ordem.js, B001-floaterror.js, pesquisa-veredito.js, pesquisa-gerar-nulos.js, pesquisa-oraculo-exato.js

---
# P-002. Expoente correto do residuo absoluto de Mertens: 1/ln(p)^3 vs 1/ln(p)^2 (revisao de P-001)

Status: RETIRADA em 2026-07-20 (motivo completo em `propostas/fila.md`, secao
"Retiradas") apos devolucao do revisor adversarial (T-003). Sob o Artigo 6.3,
esta foi a 2a e ULTIMA tentativa da ideia central do residual absoluto — a
ideia esta ARQUIVADA EM DEFINITIVO (2/2 tentativas), sem 3a tentativa. Blocos
`criterios` e "Parecer do revisor adversarial" preservados abaixo para registro.
Classe: R3 (provisorio — decide entre duas leis de potencia rivais para o
mesmo residual; confirmacao final da classe cabe ao diretor apos o parecer)
Custo estimado: baixo (reaproveita scripts existentes + um corte novo ate
10^7, dentro do limite computacional padrao do orcamento)
Nota de origem: N-001 (`pesquisa/lab/notas/N-001-residuo-segunda-ordem.md`)
Proposta anterior: P-001 (`propostas/P-001-expoente-residuo-absoluto.md`),
RETIRADA em 2026-07-20 apos devolucao do revisor adversarial (T-002). Esta
proposta reaproveita a hipotese central e os criterios r1-r7 do parecer de
P-001 (o revisor nao os rejeitou), fechando os pontos que motivaram a
devolucao (D-004 em `direcoes.md`). Sob o Artigo 6.3, esta e a 2a e ultima
tentativa da ideia central antes do arquivamento definitivo.

## Hipotese-alvo

Refinamento de H3 (`hipoteses.md`). H3, como originalmente escrita, conjectura
que o residual absoluto

`residual(p) = total_inf(p) - (1 - e^-gamma/ln(p)) = e^-gamma/ln(p) - restante(p)`

e bem explicado por um unico termo `c2 / ln(p)^2`.

N-001 mostrou, na faixa 10^2..10^6 (contaminada):

1. Um ajuste de um so termo `c2/ln(p)^2` NAO estabiliza: o `c2_local`
   medido por bin de `ln(p)` cai monotonicamente com `p` (nao e constante).
2. Adicionar um segundo termo `c3/ln(p)^3` reduz o MAE ~2.2x de forma
   consistente nas tres escalas testadas e remove quase toda a tendencia do
   residuo remanescente (slope vs `1/ln` cai de r2=0.54 para r2=0.07).

O levantamento bibliografico L-001 (`direcoes.md`) registrou o resultado
classico de Rosser & Schoenfeld (1962): a correcao RELATIVA do produto de
Mertens em torno de `e^-gamma/ln(x)` e `O(1/ln(x)^2)`. Como o termo principal
ja e `O(1/ln(x))`, isso implica que a correcao ABSOLUTA — exatamente a
quantidade que H3 tenta ajustar — deveria ser `O(1/ln(x)^3)`, nao
`O(1/ln(x)^2)`. Dusart da um resultado ainda mais forte para
`x >= 2.278.383` (dentro da faixa de confirmacao abaixo).

**Proposta**: o termo dominante do residual absoluto e `c3/ln(p)^3`
(um unico parametro livre), nao `c2/ln(p)^2`. A instabilidade de `c2`
observada em N-001 e o sintoma esperado de ajustar a lei de potencia errada
numa faixa onde `1/ln(p)` ainda e grande — nao evidencia de uma correcao de
segunda ordem genuina em `1/ln(p)^2`.

## Resolucao dos defeitos apontados na revisao de P-001

O parecer de P-001 (preservado integralmente no arquivo retirado) NAO
rejeitou a hipotese central nem os criterios r1-r7 que ele mesmo escreveu.
Esta secao fecha, um a um, os pontos que motivaram a devolucao (D-004 em
`direcoes.md`):

1. **D1 (critico — poder discriminante da escada).** Resolvido pela via que
   o proprio revisor apontou como preferivel a escalar o teto de `10^7`
   (que exigiria aprovacao do usuario sobre `orcamento.md`): a escada de
   escalas (Artigo 3.3, regras r5/r6) e tratada explicitamente aqui como
   **teste de consistencia interna do candidato** — verifica se o proprio
   erro do modelo `c3/ln^3` cai, entre duas faixas disjuntas, na taxa que
   ELE MESMO preve (`(ln p_teste/ln p_treino)^-3`). Isso satisfaz a letra do
   Artigo 3.3 ("a previsao vale em pelo menos 2 faixas disjuntas, com erro
   caindo na taxa prevista pelo proprio modelo") sem depender da alavanca de
   `ln(p)` ser grande. **A regra r2 (MAE do candidato <= 0.8x MAE do rival
   H3, direto fora-da-amostra, na faixa de treino/teste principal) e o
   discriminante real entre expoente 3 e expoente 2** — nao a escada. Este
   texto fixa essa leitura antes da execucao, para que nao seja decidida
   post hoc.
2. **D2 (moderado — bordas das escadas nao cravadas).** Bordas exatas
   fixadas abaixo (ver "Desenho do experimento"), com as duas escadas
   disjuntas entre si e disjuntas da faixa de treino/teste principal de
   r1/r2, e a ancora de `p` definida como a media geometrica dos EXTREMOS de
   cada bin (`sqrt(limite_inferior * limite_superior)`) — a mesma
   convencao que o revisor usou nos seus proprios calculos de D1 (ex.:
   `ln(sqrt(10^6 * 2*10^6)) ~= 14.16`, batendo com o valor citado no parecer
   de P-001).
3. **D3/D4 (moderado — estatistica contra as nulas e metricas derivadas).**
   Ja resolvido pelo proprio revisor em r3-r6 do parecer de P-001: a
   estatistica testada contra as nulas E a mesma vantagem preditiva do
   candidato usada em r1 (nao uma estatistica nova), e o script de
   confirmacao emite as metricas derivadas `desvioTaxaEscada1`/
   `desvioTaxaEscada2` com ancora e expoente pre-registrados. Reaproveitado
   sem alteracao.
4. **D5 (menor — vitoria sobre o nulo quase automatica).** Mantido como nota
   de leitura (nao e um criterio, e uma advertencia): r1 tende a passar para
   qualquer termo com sinal correto; r2 (candidato vs rival) e a regra que
   carrega o peso da decisao. Nenhuma alteracao de desenho necessaria.
5. **D6 (menor — replicas das nulas nao fixadas).** Fixado: **>= 1000
   replicas por modelo nulo**, com seed registrada no JSON de resultado.

## Modelos rivais

1. **Candidato**: `residual(p) ~= c3 / ln(p)^3`, `c3` ajustado por minimos
   quadrados SOMENTE na faixa de treino.
2. **Rival (H3 original)**: `residual(p) ~= c2 / ln(p)^2`, mesmo esquema de
   ajuste.
3. **Nulo** (Artigo 3): `residual(p) ~= 0`, i.e. usar `1 - e^-gamma/ln(p)`
   sem nenhum termo de correcao — representa "nao ha termo novo alem da
   assintotica classica de primeira ordem".

## Desenho do experimento

- Faixa de confirmacao: `10^6 < p <= 10^7` (nunca tocada; tudo `<= 10^6` esta
  contaminado por B-001/N-001).
- **Split principal (r1/r2, discriminante real — ver D1 acima)**: treino
  `p em (10^6, 5*10^6]`; teste (fora da amostra) `p em (5*10^6, 10^7]`.
  Ajustar `c2` e `c3` (cada um isoladamente, um parametro por modelo) so no
  treino; medir erro so no teste. Ancora de `p` para referencia:
  `pGeoTreinoPrincipal = sqrt(10^6 * 5*10^6)`,
  `pGeoTestePrincipal = sqrt(5*10^6 * 10^7)`.
- **Escada 1 (Artigo 3.3, teste de consistencia — ver D1/D2 acima)**: treino1
  `p em (10^6, 2*10^6]`, teste1 `p em (2*10^6, 4*10^6]`.
  `pGeoTreino1 = sqrt(10^6 * 2*10^6)` (`ln ~= 14.16`),
  `pGeoTeste1 = sqrt(2*10^6 * 4*10^6)` (`ln ~= 14.86`).
- **Escada 2 (Artigo 3.3, particao disjunta da escada 1 e do split
  principal)**: treino2 `p em (4*10^6, 7*10^6]`, teste2
  `p em (7*10^6, 10^7]`.
  `pGeoTreino2 = sqrt(4*10^6 * 7*10^6)`,
  `pGeoTeste2 = sqrt(7*10^6 * 10^7)`.
  (Escada 1 cobre `(10^6,4*10^6]`, escada 2 cobre `(4*10^6,10^7]`: disjuntas
  entre si por construcao.)
- Scripts: generalizar/estender `scripts/pesquisa-ajustar-segunda-ordem.js`
  (ou criar variante permanente) para ajuste de lei de potencia de um termo
  `c/ln(p)^k`, parametrizavel em `k`, com separacao explicita treino/teste.
  Nao usar scripts de `lab/scratch/` da exploracao (sao descartaveis e
  tocaram faixa contaminada).
- Rodar `research:nulos` e `research:oraculo` na MESMA faixa de confirmacao
  (10^6..10^7), com seed registrada no resultado, **>= 1000 replicas por
  modelo nulo** (D6). (Nota: execucoes previas de `research:nulos`/
  `research:oraculo` no limite 100000, geradas por um erro operacional do
  diretor durante o ciclo de P-001, estao em
  `pesquisa/dados/nulos-100000-...json` e `pesquisa/dados/oraculo-100000-...json`
  — NAO usar essas execucoes como evidencia desta proposta; estao na faixa
  contaminada e nao correspondem ao desenho acima.)
- Metricas exatas exigidas no JSON de resultado:
  - `erroPreditivoCandidato` — MAE do modelo `c3/ln^3` na faixa de teste
    principal.
  - `erroPreditivoRival` — MAE do modelo `c2/ln^2` na faixa de teste
    principal.
  - `erroPreditivoNulo` — MAE do modelo residual=0 na faixa de teste
    principal.
  - `c3Ajustado`, `c2Ajustado` — parametros ajustados so no treino principal.
  - `erroEscalaTreino1`, `erroEscalaTeste1`, `erroEscalaTreino2`,
    `erroEscalaTeste2` — erro do candidato nas duas escadas disjuntas
    fixadas acima (Artigo 3.3).
  - `desvioTaxaEscada1 := abs( (erroEscalaTeste1/erroEscalaTreino1) / (ln(pGeoTeste1)/ln(pGeoTreino1))^-3 - 1 )`,
    `desvioTaxaEscada2` (mesma formula, escada 2) — metricas derivadas
    obrigatorias, ancora e expoente pre-registrados (D3/D4/D2).
  - `percentilContraNulosCramer`, `percentilContraNulosParidade` — via
    `research:nulos` na faixa de confirmacao, estatistica = vantagem
    preditiva do candidato usada em r1 (D3), `>= 1000` replicas (D6).
  - `erroFloatMaximo`, `sinalMinimoPromovivel` — via `research:oraculo` na
    faixa de confirmacao (Artigo 4).

## Faixas contaminadas

Toda a faixa `p <= 10^6` (tocada por B-001/N-001: limites de crivo 10^5,
5*10^5, 10^6). O criterio DEVE ser avaliado exclusivamente em
`10^6 < p <= 10^7`.

## Relacao com a literatura

- Rosser & Schoenfeld (1962): correcao relativa do produto de Mertens em
  torno de `e^-gamma/ln(x)` e `O(1/ln(x)^2)` => correcao absoluta
  `O(1/ln(x)^3)`. Fonte registrada em L-001 (`direcoes.md`), com citacoes em
  https://arxiv.org/pdf/2312.05628 e https://arxiv.org/html/2112.02166.
- Dusart (2010/2018), Theorem 5.9: para `x >= 2.278.383` (dentro da faixa de
  confirmacao), correcao relativa `O(1/(5 ln(x)^3))`, implicando correcao
  absoluta ainda mais rapida, `O(1/ln(x)^4)`. Fonte em L-001, citada via
  https://arxiv.org/pdf/2002.03361 e https://arxiv.org/pdf/2406.04018.
- Postura padrao (Artigo 5): presume-se redescoberta. Se confirmado, o
  expoente 3 (ou mais rapido, na sub-faixa Dusart) e resultado classico
  conhecido, nao descoberta nova — seria registrado como "validacao
  numerica da literatura". O unico ponto potencialmente novo (secundario,
  nao o foco central) e a caracterizacao empirica de onde exatamente o
  ajuste de expoente 2 (H3 original) deixa de enganar por vazamento de
  termos de ordem superior — mas isso NAO deve ser usado para justificar
  promocao caso o resultado central (expoente 3) seja apenas confirmacao do
  classico.
- Nota (L-002, `direcoes.md`): ha uma pista NAO verificada sobre conectar a
  expansao assintotica completa de `S_k(x)` (arXiv:2607.04366) ao produto de
  Mertens, o que poderia dar um `c3` teorico exato para comparacao futura.
  Isso NAO faz parte desta proposta (a conexao matematica nao foi
  verificada) e nao deve ser usado no arbitro bibliografico ate essa
  verificacao ser feita.

## Analise de erro numerico previsto

N-001 mediu, via `B001-floaterror.js` em `10^6`: erro relativo de float
`5.13e-15`, sinal minimo promovivel (1000x) = `2.09e-13`, com o residual
medido em `10^6` (`1.63e-6`) ja ~4 ordens de grandeza acima desse piso.
Extrapolando a tendencia decrescente do residual, em `10^7` o sinal
absoluto sera menor ainda — a confirmacao DEVE rodar `research:oraculo` na
propria faixa 10^6..10^7 (nao reaproveitar o calculo de N-001 em 10^6) para
verificar, nao presumir, que o residual medido continua >= 1000x o erro de
float nessa faixa (Artigo 4).

## Criterios (escrito EXCLUSIVAMENTE pelo revisor adversarial)

Julgamento independente em contexto limpo (Artigo 1.1/1.2). Os r1-r7 do
parecer de P-001 foram RECONSTRUIDOS e AJUSTADOS aqui (nao copiados as
cegas): r1/r2 mantidos na forma preditiva; r3/r4 mantidos como portao
generico das nulas (com a ressalva B2 do parecer); r5/r6 mantidos como
portao de consistencia da escada (com a ressalva B3); r7 mantido como
guarda numerica do Artigo 4 com nome de metrica corrigido. Todos os nomes
de metrica abaixo DEVEM sair exatamente com essa grafia no JSON de
resultado consolidado, senao `pesquisa-veredito.js` lanca excecao.

```json criterios
{
  "proposta": "P-002",
  "regras": [
    {
      "id": "r1",
      "descricao": "vitoria preditiva sobre o nulo (Artigo 3.1): MAE do candidato c3/ln^3 <= 0.8x MAE do modelo residual=0, na faixa de teste principal (5e6,1e7]. Portao de sanidade — o proprio texto (D5) admite passagem quase automatica; NAO carrega peso discriminante.",
      "metrica": "erroPreditivoCandidato",
      "comparador": "<=",
      "referencia": "erroPreditivoNulo",
      "fator": 0.8
    },
    {
      "id": "r2",
      "descricao": "DISCRIMINANTE REAL declarado (D1): MAE do candidato c3/ln^3 <= 0.8x MAE do rival c2/ln^2, ambos ajustados so no treino (1e6,5e6] e medidos so no teste (5e6,1e7]. Ver ressalva B1: poder discriminante nao demonstrado nesta faixa estreita de ln.",
      "metrica": "erroPreditivoCandidato",
      "comparador": "<=",
      "referencia": "erroPreditivoRival",
      "fator": 0.8
    },
    {
      "id": "r3",
      "descricao": "distribuicao nula Cramer (Artigo 3.2): percentil do real >= 99 via research:nulos na faixa de confirmacao, >=1000 replicas. Ver ressalva B2: a estatistica que o script mede NAO e a vantagem preditiva do candidato — este portao atesta apenas 'existe estrutura de 2a ordem alem do acaso', nao 'o expoente e 3'.",
      "metrica": "percentilContraNulosCramer",
      "comparador": ">=",
      "valor": 99
    },
    {
      "id": "r4",
      "descricao": "distribuicao nula paridade (Artigo 3.2, 2o modelo nulo): percentil do real >= 99, >=1000 replicas. Mesma ressalva B2 de r3.",
      "metrica": "percentilContraNulosParidade",
      "comparador": ">=",
      "valor": 99
    },
    {
      "id": "r5",
      "descricao": "consistencia da escada 1 (Artigo 3.3, NAO discriminante — D1): o desvio entre a queda de erro observada e a taxa que o proprio candidato preve ((ln pGeoTeste1/ln pGeoTreino1)^-3) fica <= 0.30. Portao de consistencia interna. Ver ressalva B3: metrica mal-especificada (compara MAE fora-da-amostra, dominado por termos nao modelados, com o decaimento funcional do proprio modelo).",
      "metrica": "desvioTaxaEscada1",
      "comparador": "<=",
      "valor": 0.30
    },
    {
      "id": "r6",
      "descricao": "consistencia da escada 2 (Artigo 3.3, disjunta da escada 1): desvioTaxaEscada2 <= 0.30. Mesma ressalva B3 de r5.",
      "metrica": "desvioTaxaEscada2",
      "comparador": "<=",
      "valor": 0.30
    },
    {
      "id": "r7",
      "descricao": "guarda numerica (Artigo 4): o sinal absoluto do residual explicado (MAE do nulo = |residual| medio) na faixa de confirmacao deve ser >= 1000x o erro de float, i.e. >= sinalMinimoPromovivel emitido por research:oraculo na MESMA faixa 10^6..10^7 (nao reaproveitar 10^6).",
      "metrica": "erroPreditivoNulo",
      "comparador": ">=",
      "referencia": "sinalMinimoPromovivel",
      "fator": 1
    }
  ]
}
```

Comparadores e semantica conforme `pesquisa-veredito.js` (Artigo 2.4: falha
relativa >= 0.25 em qualquer regra => REFUTADO). O JSON de resultado deve
consolidar, com os nomes EXATOS acima, as metricas do ajuste
(`erroPreditivoCandidato`, `erroPreditivoRival`, `erroPreditivoNulo`,
`desvioTaxaEscada1`, `desvioTaxaEscada2`), de `research:nulos`
(`percentilContraNulosCramer`, `percentilContraNulosParidade`) e de
`research:oraculo` (`sinalMinimoPromovivel`). Atencao: `research:oraculo`
emite a metrica de float como `maxErroRelFloat` (NAO `erroFloatMaximo`,
como o corpo da proposta grafa — ver B4); o sinal minimo ja vem pronto como
`sinalMinimoPromovivel`, e essa a chave usada em r7.

## Parecer do revisor adversarial

Revisao em contexto limpo (Artigo 1.2, maxima severidade). Nao li N-001,
L-001, L-002 nem o parecer de P-001 antes de formar este juizo; os r1-r7
citados por P-002 foram tratados como referencia nao vinculante e
reconstruidos de forma independente.

### Metodologia verificada

Li os scripts que a proposta reaproveita: `pesquisa-veredito.js` (semantica
das regras e da margem 0.25 do Artigo 2.4), `pesquisa-ajustar-segunda-ordem.js`,
`pesquisa-gerar-nulos.js` e `pesquisa-oraculo-exato.js`. As afirmacoes
tecnicas abaixo saem da leitura desses arquivos, nao de suposicao.

### O que ESTA bem fechado

- **D2 (bordas e ancora das escadas): SUFICIENTE.** As duas escadas
  (`(10^6,2e6]`->`(2e6,4e6]` e `(4e6,7e6]`->`(7e6,10^7]`) sao disjuntas
  entre si e do split principal `(10^6,5e6]`/`(5e6,10^7]`; a ancora
  `sqrt(inf*sup)` esta cravada e e verificavel. Sem ambiguidade de borda.
- **D6 (>=1000 replicas): SUFICIENTE quanto a definicao.** `research:nulos`
  aceita `replicas` (argv 3) e `seed` (argv 4) e grava ambos no JSON;
  `-- 10000000 1000 <seed>` satisfaz a letra do pedido. Ressalva de custo
  em B5.
- **Tamanho de amostra: NAO e defeito.** Cada faixa tem dezenas de milhares
  de primos (treino principal ~2.7e5, teste principal ~2.7e5, menor escada
  ~7e4). Poder estatistico por contagem e amplo; o problema de poder e de
  ALAVANCA em `ln(p)`, nao de N (ver B1).
- **Contaminacao: declarada corretamente.** A faixa `<=10^6` e excluida e a
  proposta instrui explicitamente a nao reusar os arquivos `*-100000-*`.

### Defeitos que BLOQUEIAM (por severidade)

**B1 (critico — D1 NAO fechado; poder discriminante de r2 nao demonstrado).**
A proposta desloca o discriminante da escada para r2, mas nao demonstra que
r2 discrimina expoente 3 de 2 na faixa `10^6..10^7`. Nessa faixa `ln(p)`
varia so de ~13.8 a ~16.1 (fator 1.17). Com uma constante livre por modelo,
tanto `c2/ln^2` quanto `c3/ln^3` sao curvas suaves quase colineares nesse
intervalo: a razao entre elas (`c3/(c2 ln)`) muda <=17% na faixa toda.
Estimativa de ordem de grandeza (usando o residual ~1.6e-6 em 10^6 citado
no proprio texto): o erro de forma do rival fora-da-amostra fica da ordem de
~5e-8, enquanto o proprio residual-do-residual do candidato (termos de ordem
`1/ln^4` nao modelados) fica na MESMA ordem (~7e-8). Ou seja
`erroPreditivoCandidato/erroPreditivoRival` tende a ~0.7-1.0 — no limiar ou
acima do corte 0.8 de r2. Isto e exatamente a "alavanca fraca de ln(p)" que
motivou a devolucao de P-001, apenas RELOCADA da escada para r2, nao
resolvida. r2 como esta desenhado tende a produzir INCONCLUSIVO/REFUTADO por
falta de poder, nao por a hipotese ser falsa.

**B2 (critico — ambiguidade experimental: a estatistica das nulas nao e a
que a proposta afirma).** A proposta (secao D3 e "Metricas") afirma que
`percentilContraNulos*` usa "estatistica = vantagem preditiva do candidato
usada em r1", reaproveitando `research:nulos` "sem alteracao". Isso e
FALSO para o script existente. `pesquisa-gerar-nulos.js` mede um coeficiente
de 2a ordem auto-calibrado `c` (funcional de EXPOENTE 2, `residual*ln^2`),
em janelas internas de 50-75% / 75-100% de TODA a sequencia `3..limite` — 
nao a vantagem preditiva do modelo `c3/ln^3`, nao no split
`(10^6,5e6]/(5e6,10^7]`, e ironicamente ancorado na forma do RIVAL. Ha
contradicao direta: ou o script e reusado como esta (e r3/r4 nao testam o
candidato nem discriminam expoente 3 vs 2 — atestam apenas "existe estrutura
de 2a ordem alem do acaso de Cramer"), ou o script precisa ser reescrito (e
ai D3 "sem alteracao" e falso e o novo desenho nao esta pre-registrado).
Pre-registro com metrica que nao mede o que declara e defeito de rigor
(Artigo 1.2, 2.1).

**B3 (moderado — metrica de consistencia da escada mal-especificada).**
`desvioTaxaEscada` compara a razao de MAE fora-da-amostra
(`erroEscalaTeste/erroEscalaTreino`) contra o decaimento FUNCIONAL do proprio
modelo (`(ln ratio)^-3`). Mas o MAE fora-da-amostra de um modelo ajustado NAO
decai a taxa `1/ln^3` do modelo — ele reflete os termos NAO modelados
(`1/ln^4`+) e o ruido, que tem outra taxa. Logo a metrica pode FALHAR para um
candidato correto e PASSAR para um incorreto. Como teste de consistencia do
Artigo 3.3 ela cumpre a letra, mas nao sustenta inferencia sobre o expoente;
mantive r5/r6 apenas como portao brando (<=0.30), explicitando que nao
decidem nada.

### Defeitos MENORES (nao bloqueiam isoladamente, mas devem ser corrigidos)

**B4 (nome de metrica divergente).** O corpo da proposta lista
`erroFloatMaximo`; `research:oraculo` emite `maxErroRelFloat`. Nomes
pre-registrados sao lidos ao pe da letra por `pesquisa-veredito.js` (lanca
excecao se ausentes). Ajustei r7 para usar `sinalMinimoPromovivel` (que
casa) e documentei a divergencia no bloco de criterios.

**B5 (custo vs. "custo baixo").** >=1000 replicas de `research:nulos` em
`10^7` implicam ~2x10^10 iteracoes de geracao (cada replica varre `3..10^7`).
Feasivel, mas nao "baixo"; pode tocar `orcamento.md`. Como a alteracao de
orcamento exige o usuario (Artigo 6.2), o diretor deve confirmar antes de
executar. Nao editei orcamento nem criei tarefa.

### Decisao sobre r1-r7 do parecer de P-001

Mantidos em espirito, com ajustes: r1/r2 preservados na forma preditiva
(r2 permanece o discriminante nominal, agora com a ressalva B1 gravada
ANTES da execucao); r3/r4 preservados como portao generico das nulas, mas
rebaixados de "discriminante" para "atesta estrutura vs. acaso" enquanto B2
nao for resolvido; r5/r6 preservados como consistencia branda (Artigo 3.3),
explicitamente NAO discriminantes (B3); r7 preservado como guarda do Artigo
4 com o nome de metrica corrigido (B4). Nenhum r foi apagado; nenhum foi
copiado sem reexame.

### Sintese

D2 e D6 estao suficientemente fechados. D1 — o ponto CRITICO que motivou a
devolucao de P-001 — NAO esta: o problema de poder discriminante foi
transferido da escada para r2 sem que se demonstre que r2 tem poder na faixa
`10^6..10^7` (B1), e a definicao da estatistica das nulas contradiz o script
reaproveitado (B2). Sao dois defeitos de rigor materiais ao nucleo da
proposta. Registro tambem que, pela propria relacao com a literatura
(Rosser-Schoenfeld / Dusart), o expoente 3+ ja e conhecido: mesmo um
resultado positivo seria "validacao numerica da literatura" (Artigo 5), nunca
descoberta — logo o caminho honesto e ou (a) elevar o teto acima de `10^7`
para obter alavanca real de `ln` (o que exige aprovacao do usuario sobre
`orcamento.md`), ou (b) reenquadrar a proposta explicitamente como validacao
de literatura SEM alegar discriminacao que o desenho nao entrega. Como esta,
a proposta alega (via r2) uma discriminacao que a faixa escolhida nao
sustenta.

Veredito do revisor: **devolucao**.

Fundamentos: B1 (D1 nao fechado — poder discriminante de r2 nao demonstrado
na faixa) e B2 (ambiguidade experimental: `percentilContraNulos*` nao mede a
vantagem preditiva do candidato como a proposta afirma), com B3/B4/B5 a
corrigir. Ajustes minimos que remeteriam a proposta a aprovacao: (i) tornar
r2 realmente discriminante — banda com alavanca de `ln` suficiente
(teto > 10^7, sob aprovacao do usuario) OU reenquadrar sem alegar
discriminacao; (ii) alinhar a estatistica das nulas ao que o script mede, ou
especificar e pre-registrar o script novo; (iii) corrigir o nome
`erroFloatMaximo`->`maxErroRelFloat`; (iv) confirmar o custo das 1000
replicas contra `orcamento.md`.

Nota de processo (sem forca de decisao — cabe ao diretor, Artigo 1.3): o
`estado.md` indica que, sob o Artigo 6.3, esta e a 2a e ultima tentativa da
ideia central; a consequencia de uma devolucao e materia estrategica do
diretor/usuario, nao deste parecer. Meu mandato (Artigo 1.2) e severidade,
nao leniencia por ser a ultima tentativa.

## Veredito

Veredito do revisor adversarial: **devolucao** (ver fundamentos no parecer
acima). O veredito MECANICO do Artigo 2 (`npm run research:veredito`) so se
aplica APOS a execucao de um experimento aprovado; como esta proposta e
devolvida antes da execucao, nao ha corrida de veredito mecanico a registrar
aqui. Preenchimento futuro (caminho do arquivo de veredito) somente se e
quando a proposta for corrigida, aprovada e executada.
