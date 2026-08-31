---
id: MER-P-001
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
> - **origem legada:** `obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-001-expoente-residuo-absoluto.md`
> - **digest da origem:** `1eface13430b25ed…`
> - **o original declara:** *"Status: RETIRADA (2026-07-20) — devolvida pelo revisor adversarial (T-002),"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: pesquisa-ajustar-segunda-ordem.js, B001-floaterror.js

---
# P-001. Expoente correto do residuo absoluto de Mertens: 1/ln(p)^3 vs 1/ln(p)^2

Status: RETIRADA (2026-07-20) — devolvida pelo revisor adversarial (T-002),
nao aprovada. Motivo completo em `propostas/fila.md` (secao "Retiradas").
Criterios r1-r7 e parecer abaixo ficam preservados para reaproveitamento em
proposta revisada (ver D-004 em `direcoes.md`).
Classe: R3 (provisorio — decide entre duas leis de potencia rivais para o
mesmo residual; confirmacao final da classe cabe ao diretor apos o parecer)
Custo estimado: baixo (reaproveita scripts existentes + um corte novo ate
10^7, dentro do limite computacional padrao do orcamento)
Nota de origem: N-001 (`pesquisa/lab/notas/N-001-residuo-segunda-ordem.md`)

## Hipotese-alvo

Refinamento de H3 (`hipoteses.md`). H3, como originalmente escrita, conjectura
que o residual absoluto

`residual(p) = total_inf(p) - (1 - e^-gamma/ln(p)) = e^-gamma/ln(p) - restante(p)`

e bem explicado por um unico termo `c2 / ln(p)^2`.

N-001 mostrou duas coisas na faixa 10^2..10^6 (contaminada):

1. Um ajuste de um so termo `c2/ln(p)^2` NAO estabiliza: o `c2_local`
   medido por bin de `ln(p)` cai monotonicamente com `p` (nao e constante).
2. Adicionar um segundo termo `c3/ln(p)^3` reduz o MAE ~2.2x de forma
   consistente nas tres escalas testadas e remove quase toda a tendencia do
   residuo remanescente (slope vs `1/ln` cai de r2=0.54 para r2=0.07).

Separadamente, o levantamento bibliografico L-001 (`direcoes.md`, ciclo
ocioso anterior) registrou o resultado classico de Rosser & Schoenfeld
(1962): a correcao RELATIVA do produto de Mertens em torno de
`e^-gamma/ln(x)` e `O(1/ln(x)^2)`. Como o termo principal ja e `O(1/ln(x))`,
isso implica que a correcao ABSOLUTA — exatamente a quantidade que H3
tenta ajustar — deveria ser `O(1/ln(x)^3)`, nao `O(1/ln(x)^2)`. Dusart da um
resultado ainda mais forte para `x >= 2.278.383` (dentro da faixa de
confirmacao proposta abaixo).

**Proposta**: o termo dominante do residual absoluto e `c3/ln(p)^3`
(um unico parametro livre), nao `c2/ln(p)^2`. A instabilidade de `c2`
observada em N-001 e o sintoma esperado de ajustar a lei de potencia errada
numa faixa onde `1/ln(p)` ainda e grande — nao evidencia de uma correcao de
segunda ordem genuina em `1/ln(p)^2`.

Isto e testavel diretamente por predicao fora da amostra, sem precisar de
nova exploracao: e exatamente o par treino/teste que D-002 (`direcoes.md`)
ja reservava para a faixa 10^6..10^7.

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
- Treino: `p em (10^6, 5*10^6]`. Teste (fora da amostra): `p em (5*10^6, 10^7]`.
  Ajustar `c2` e `c3` (cada um isoladamente, um parametro por modelo) so no
  treino; medir erro so no teste.
- Escada de escalas (Artigo 3.3): repetir o mesmo par treino/teste numa
  segunda particao disjunta dentro da mesma faixa limpa, por exemplo
  `(10^6, 2*10^6]` treino / `(2*10^6, 4*10^6]` teste, e comparar se a razao
  de queda do erro entre as duas escadas bate com a taxa prevista por cada
  modelo (`(ln p_teste / ln p_treino)^-3` para o candidato,
  `^-2` para o rival).
- Scripts: generalizar/estender `scripts/pesquisa-ajustar-segunda-ordem.js`
  (ou criar variante permanente) para ajuste de lei de potencia de um termo
  `c/ln(p)^k`, parametrizavel em `k`, com separacao explicita treino/teste.
  Nao usar scripts de `lab/scratch/` da exploracao (sao descartaveis e
  tocaram faixa contaminada).
- Rodar `research:nulos` e `research:oraculo` na MESMA faixa de confirmacao
  (10^6..10^7), com seed registrada no resultado. (Nota: execucoes previas
  de `research:nulos`/`research:oraculo` no limite 100000, geradas por um
  erro operacional do diretor nesta sessao, estao em
  `pesquisa/dados/nulos-100000-...json` e `pesquisa/dados/oraculo-100000-...json`
  — NAO usar essas execucoes como evidencia desta proposta; estao na faixa
  contaminada e nao correspondem ao desenho acima.)
- Metricas exatas exigidas no JSON de resultado:
  - `erroPreditivoCandidato` — MAE do modelo `c3/ln^3` na faixa de teste.
  - `erroPreditivoRival` — MAE do modelo `c2/ln^2` na faixa de teste.
  - `erroPreditivoNulo` — MAE do modelo residual=0 na faixa de teste.
  - `c3Ajustado`, `c2Ajustado` — parametros ajustados so no treino.
  - `erroEscalaTreino1`, `erroEscalaTeste1`, `erroEscalaTreino2`,
    `erroEscalaTeste2` — erro do candidato nas duas escadas disjuntas
    (Artigo 3.3).
  - `percentilContraNulosCramer`, `percentilContraNulosParidade` — via
    `research:nulos` na faixa de confirmacao.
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
  confirmacao proposta), correcao relativa `O(1/(5 ln(x)^3))`, implicando
  correcao absoluta ainda mais rapida, `O(1/ln(x)^4)`. Fonte em L-001,
  citada via https://arxiv.org/pdf/2002.03361 e https://arxiv.org/pdf/2406.04018.
- Postura padrao (Artigo 5): presume-se redescoberta. Se confirmado, o
  expoente 3 (ou mais rapido, na sub-faixa Dusart) e resultado classico
  conhecido, nao descoberta nova — seria registrado como "validacao
  numerica da literatura". O unico ponto potencialmente novo (secundario,
  nao o foco central) e a caracterizacao empirica de onde exatamente o
  ajuste de expoente 2 (H3 original) deixa de enganar por vazamento de
  termos de ordem superior — mas isso NAO deve ser usado para justificar
  promocao caso o resultado central (expoente 3) seja apenas confirmacao do
  classico.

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

```json criterios
{
  "proposta": "P-001",
  "regras": [
    {
      "id": "r1",
      "descricao": "Vitoria preditiva sobre o nulo (Artigo 3.1): MAE do candidato c3/ln^3 no teste fora-da-amostra <= 0.8x o MAE do nulo residual=0 no mesmo teste.",
      "metrica": "erroPreditivoCandidato",
      "comparador": "<=",
      "referencia": "erroPreditivoNulo",
      "fator": 0.8
    },
    {
      "id": "r2",
      "descricao": "Vitoria preditiva sobre o rival H3 (c2/ln^2): MAE do candidato no teste fora-da-amostra <= 0.8x o MAE do rival no mesmo teste. Esta e a regra discriminante entre expoente 3 e 2; r1 sozinha nao decide.",
      "metrica": "erroPreditivoCandidato",
      "comparador": "<=",
      "referencia": "erroPreditivoRival",
      "fator": 0.8
    },
    {
      "id": "r3",
      "descricao": "Distribuicao nula 1 (Artigo 3.2): estatistica real (vantagem preditiva do candidato sobre o nulo, MESMA estatistica usada em r1) alem do percentil 99 da nula de Cramer, via research:nulos na faixa de confirmacao 10^6..10^7.",
      "metrica": "percentilContraNulosCramer",
      "comparador": ">=",
      "valor": 99
    },
    {
      "id": "r4",
      "descricao": "Distribuicao nula 2, distinta da anterior (Artigo 3.2): mesma estatistica alem do percentil 99 da nula de Paridade, via research:nulos na mesma faixa. r3 E r4 exigidas em conjunto (AND) — controla comparacoes multiplas por conjuncao conservadora.",
      "metrica": "percentilContraNulosParidade",
      "comparador": ">=",
      "valor": 99
    },
    {
      "id": "r5",
      "descricao": "Escada 1 (Artigo 3.3): a razao de queda observada erroEscalaTeste1/erroEscalaTreino1 bate com a razao prevista PELO CANDIDATO (expoente 3) ancorada nas medias geometricas de p de cada bin. desvioTaxaEscada1 := abs( (erroEscalaTeste1/erroEscalaTreino1) / (ln(pGeoTeste1)/ln(pGeoTreino1))^-3 - 1 ) deve ser <= 0.25 (alinhado a margem de refutacao do Artigo 2.4). Metrica derivada obrigatoria no JSON de resultado.",
      "metrica": "desvioTaxaEscada1",
      "comparador": "<=",
      "valor": 0.25
    },
    {
      "id": "r6",
      "descricao": "Escada 2, particao disjunta da escada 1 (Artigo 3.3): desvioTaxaEscada2 := abs( (erroEscalaTeste2/erroEscalaTreino2) / (ln(pGeoTeste2)/ln(pGeoTreino2))^-3 - 1 ) <= 0.25. Metrica derivada obrigatoria no JSON de resultado.",
      "metrica": "desvioTaxaEscada2",
      "comparador": "<=",
      "valor": 0.25
    },
    {
      "id": "r7",
      "descricao": "Guarda numerica (Artigo 4.1, achado de 2a ordem): o sinal modelado — magnitude media do residual no teste, que e exatamente erroPreditivoNulo (MAE do modelo residual=0) — deve ser >= sinalMinimoPromovivel (1000x o erro de float medido por research:oraculo na MESMA faixa 10^6..10^7).",
      "metrica": "erroPreditivoNulo",
      "comparador": ">=",
      "referencia": "sinalMinimoPromovivel",
      "fator": 1
    }
  ]
}
```

## Parecer do revisor adversarial

Revisao em contexto limpo (Artigo 1.2): li a proposta antes de qualquer nota
de origem e, como a tese central (expoente 3 vs 2 do residual absoluto) e
autocontida, NAO recorri a N-001/L-001 para julga-la. Os defeitos abaixo
foram procurados ativamente, nao sao suposicoes.

### Defeitos encontrados

**D1 — Escada com poder discriminante quase nulo (CRITICO).**
A escada (Artigo 3.3) deveria separar expoente 3 de expoente 2 pela taxa de
queda do erro. Mas na faixa de confirmacao `ln(p)` vive entre ~13.8 e ~16.1,
entao a alavanca `ln(p_teste)/ln(p_treino)` e minuscula. Ancorando nas medias
geometricas do exemplo da proposta (treino `(10^6,2*10^6]`, `ln≈14.16`;
teste `(2*10^6,4*10^6]`, `ln≈14.86`), a razao prevista e `1.049^-3 = 0.866`
para o candidato contra `1.049^-2 = 0.908` para o rival — diferenca de ~4.6%.
Mesmo usando o par treino/teste principal `(10^6,5*10^6]`/`(5*10^6,10^7]`
(`ln≈14.62` vs `15.77`), fica `0.796` vs `0.859`, ~7.3%. Ou seja: qualquer
tolerancia razoavel na escada (a minha de 0.25, herdada do Artigo 2.4) aprova
os DOIS modelos; uma tolerancia apertada o bastante para distinguir (<5%)
reprovaria por ruido. A escada, como desenhada, nao cumpre a funcao que o
Artigo 3.3 lhe atribui nesta faixa. O verdadeiro discriminante e a comparacao
direta de MAE fora-da-amostra (r2), nao a escada.

**D2 — Particoes da escada subespecificadas / jardim de caminhos que se
bifurcam (MODERADO).** As metricas exigem DUAS escadas
(`...Treino1/Teste1/Treino2/Teste2`), mas a proposta descreve so UMA particao
concreta e ainda com "por exemplo", sem fixar: as bordas exatas da segunda
escada, se ela e disjunta da primeira (o exemplo ja consome ate `4*10^6`), e
qual ancora de `p` alimenta a taxa prevista (media geometrica? extremos?).
Com bins nao pre-registrados o experimentador pode escolher, a posteriori, a
particao que passa. Minhas r5/r6 fixam a ancora (media geometrica) e o
expoente (3), mas as bordas das duas escadas precisam ser cravadas na
proposta antes da execucao.

**D3 — Estatistica testada contra as nulas nao definida (MODERADO).** A
proposta nomeia `percentilContraNulosCramer/Paridade` mas nunca diz QUAL
estatistica real e colocada contra a distribuicao nula (o MAE? o `c3`
ajustado? a reducao de slope?). Sem isso, "alem do percentil 99" e ambiguo e
escolhivel post hoc. Fixei nas r3/r4 que a estatistica DEVE ser a mesma
vantagem preditiva do candidato usada em r1, e a mesma para dados reais e para
cada replica nula; `research:nulos` precisa computar o percentil dessa mesma
quantidade. Sem essa amarracao, r3/r4 sao inauditaveis.

**D4 — Criterio de escada nao computavel a partir das metricas listadas
(MODERADO).** O motor de veredito (Artigo 2.2) so faz comparacoes escalares;
nao calcula `(ln/ln)^-3`. As metricas cruas da proposta (`erroEscala*`) nao
bastam. Por isso r5/r6 referenciam metricas DERIVADAS
(`desvioTaxaEscada1/2`) que o script de confirmacao AGORA e obrigado a emitir,
com ancora e expoente pre-registrados. Sem estender esse contrato de saida, a
regra da escada fica inexequivel (erro de metrica ausente, nao aprovacao).

**D5 — Vitoria sobre o nulo e quase automatica (MENOR, mas anti-ilusao).**
O nulo e `residual=0`; qualquer termo ajustado com sinal correto o bate. Logo
r1 tende a passar tanto para expoente 3 quanto para 2 e NAO e evidencia a
favor do expoente 3. Por isso r2 (candidato vs rival, fator 0.8) e a regra
load-bearing. Registro para que passar r1 nunca seja lido como confirmacao da
lei de potencia.

**D6 — Numero de replicas das nulas nao fixado (MENOR).** A proposta pede
seed registrada (bom), mas nao o numero de replicas. Percentil 99 com poucas
replicas e grosseiro e passavel por sorte. Exijo, para r3/r4 nao serem
acidentais, >= 1000 replicas por modelo nulo, registradas no resultado.

### Nota positiva (nao e defeito)

Higiene de contaminacao boa: a proposta exclui estritamente `p <= 10^6`
(inclui o limite de crivo `10^6` na exclusao usando `10^6 < p`), confina a
confirmacao a faixa intocada `10^6..10^7`, proibe scripts de `lab/scratch/` e
descarta explicitamente as execucoes erroneas de `research:nulos/oraculo` no
limite 100000. A selecao do expoente 3 foi informada por dados contaminados
(N-001) + literatura, o que e aceitavel para GERAR a hipotese porque a
confirmacao e estritamente fora-da-amostra — mas o ganho nao deve ser
super-reivindicado alem disso (Artigo 5: presumir redescoberta). Acrescentei
r7 para transformar a analise de erro numerico da propria proposta (o sinal
encolhe rumo ao piso de float em `10^7`) de suposicao em porta dura (Artigo 4).

### Severidade consolidada

- CRITICO: D1 (escada sem poder discriminante).
- MODERADO: D2, D3, D4.
- MENOR: D5, D6.

### Veredito final: DEVOLUCAO

A proposta e solida em higiene de contaminacao e em desenho fora-da-amostra, e
os criterios acima ja estao escritos e sao exequiveis como pre-registro. Mas
NAO deve seguir para uma confirmacao cara como esta, sob risco de um
INCONCLUSIVO que queima orcamento. Antes de aprovar, o diretor precisa:

1. (D1) Assumir explicitamente que a escada e apenas um teste de CONSISTENCIA
   e que r2 (MAE direto fora-da-amostra) e o discriminante real — OU ampliar
   a alavanca de `ln(p)` (o que o teto de `10^7` do orcamento limita). Sem uma
   dessas decisoes, o Artigo 3.3 nao esta genuinamente satisfeito.
2. (D2) Cravar as bordas exatas das DUAS escadas disjuntas e a ancora de `p`
   (media geometrica) usada na taxa prevista.
3. (D3/D4) Definir a estatistica unica testada contra as nulas e fazer o
   script de confirmacao emitir `desvioTaxaEscada1/2` (ancora + expoente 3
   pre-registrados) e o percentil dessa mesma estatistica.
4. (D6) Fixar >= 1000 replicas por modelo nulo, com seed.

## Veredito

Nao chegou a rodar confirmacao (`research:veredito`). Proposta RETIRADA pelo
diretor apos devolucao do revisor adversarial — ver `propostas/fila.md`
("Retiradas") para o motivo completo e `direcoes.md` (D-004) para o
candidato de proposta revisada.
