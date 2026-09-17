---
id: RES-T-163
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
criado_em: 2026-09-17
atualizado_em: 2026-09-17
tarefa_id: T-163
papel: agente-cientifico
ator: agente-1
bundle_id: bundle:768c853e-8163-4c30-9f99-0506b8dc80f9
estado_execucao: passou
rigor: R2
---

# RES-T-163 — varredura completa dos oito pontos sob MEDIANA, com o `T` de 15/ago corrigido

> **Nao promovo claim.** A barra e `AGENTS.md` §2.5 e quem a atravessa e o
> `revisor-integrador`. Nada abaixo e veredito de merito.

## 0. Aceite do bundle (papel, secao 1)

- **digest do bundle**: `bundle:768c853e-8163-4c30-9f99-0506b8dc80f9`, montado em
  `2026-09-16T11:50:44.620Z`. `totalBytes` comparado ao teto (`prova-contexto.md`):
  **884.838 de 1.000.000** (88,5%), decomposto em tarefa 2.513 + papel congelado 29.491 +
  manifesto de montagem 24.382 + instrucoes 8.125 + fontes congeladas 820.327;
- **nao-truncamento**: `grep -c SENTINELA-T-163-INSTRUCOES-COMPLETAS bundle/instrucoes.md` = 1;
- **objetivo unico**: um (varrer os oito pontos sob mediana); **criterio de morte**: presente
  no front matter e no corpo de `bundle/tarefa.md`; **outbox declarada**: `resultado.md`
  obrigatoria mais `codigo/*.js`, `tabelas/*.txt|csv|json|tsv`, `propostas.md` opcionais;
- **entradas acessiveis**: as duas entradas criticas foram conferidas por `sha256` pelo
  proprio programa, que aborta se divergirem — cadeia congelada de T-114
  `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919` e instrumento
  `replay.js` (T-106) `dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`. Nao
  abortou (`outbox/tabelas/medicao.txt` §0.1);
- **conflito bloqueante aberto contra T-163**: nenhum conhecido dentro do bundle.

## 1. Hipotese (papel, secao 2)

- **Hipotese**: trocar o numerador de `r` de `media_recente_horas` para
  `mediana_recente_horas`, no mesmo estado e no mesmo limiar de producao, muda **quais**
  estados cruzam por ponto, e nao apenas quantos — como ja aconteceu na comparacao pontual de
  `RES-T-105` §7.2 (so para `criada`, so nas 17 travessias sob media).
- **Predicao**: ao rodar os oito pontos sob mediana, o conjunto que cruza por ponto sera
  diferente do conjunto publicado por `RES-T-105` §5 (sob media) em pelo menos um ponto.
- **Criterio de sucesso**: apoiada se o conjunto sob mediana divergir do conjunto sob media em
  >=1 dos oito pontos.
- **Criterio de morte** (pre-registrado em `tarefa.md`, textual): *"se sob mediana o conjunto
  que cruza for identico a `{top-1}` nos oito pontos, entao o resultado de T-105 e propriedade
  da FORMA e nao do fluxo, e a tarefa reporta isso como veredito. A tarefa falha se nao
  conseguir rodar os oito pontos sob mediana com a mesma cadeia congelada e o mesmo ground
  truth de `criada`."*
- **Rigor pretendido**: R2 (varredura determinista sobre dado real congelado, com controle
  shuffle; sem estimativa sobre amostra sintetica).

## 2. Instrumento e o unico ponto que mudou de codigo (papel, secao 0.6/2)

`outbox/codigo/varredura-estados.js` (35.945 bytes,
sha256 `898bc7b8a0ae39ca1be3acfb210f46bc8e65a7b668c572f7e26da1102dbaed46`) e a copia de
`bundle/arquivos/research/tarefas/T-105/outbox/codigo/varredura-estados.js`
(sha256 `88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84`). `vazaoAsOf`,
`mediana`, `horas`, `GRADE_W` e `cadeiasDoCsv` permanecem byte a byte identicos — conferido
pelo extrator canonico dentro do proprio programa (`medicao.txt` §0.2: `vazaoAsOf` e `mediana`
IDENTICOS por bytes; `horas` e `GRADE_W` IDENTICOS por linha). `PONTOS`, `W`, `RAZAO_MIN` e
`N_MIN` nao foram recalibrados (`OP-371` continua aberta e proibe).

**A mudanca autorizada pelas Instrucoes** esta isolada na funcao `razao`: o numerador trocou
de `j.media_recente_horas` para `j.mediana_recente_horas`. `cruza` nao mudou de codigo — ela
so chama `razao` e confere `j.n`, que e a contagem de passagens na janela e nao depende de
qual estatistica resume essa janela.

**Correcao do `T` de 15/ago** (`RC-T-105` achado 1, bloqueante, resolvida): o unico campo
alterado em `PONTOS` foi `T` do ponto de 15/ago, de `2026-08-15T04:15:00Z` para
`2026-08-15T16:16:00Z`. Os outros sete pontos permanecem os de `RES-T-105` §1/§2, sem
alteracao.

**Duas adicoes de codigo, nao modificacoes**, exigidas pelas Instrucoes e declaradas aqui
porque a instrucao literal ("a unica mudanca de codigo autorizada e nas funcoes razao/cruza")
fala de mudanca nas funcoes existentes, e estas duas sao codigo novo que nao altera nenhum dos
itens protegidos:

1. **Secao 1.3 da saida** — ground truth dos nove estados (todos menos `criada`) em 15/ago,
   no `T` corrigido, contra a tabela "Vazao" de `retrospectiva-2026-08-15.md`. E relatorio
   novo que chama `vazaoAsOf` sem modifica-la;
2. **`kEmbaralhadoMediana`** — o controle shuffle (papel, secao 4) tem de rodar **sob a forma
   que esta tarefa mede**. `kEmbaralhado`, reusado de T-105, so sabe calcular a media da
   janela embaralhada; foi mantida intacta e uma funcao nova, `kEmbaralhadoMediana`, roda ao
   lado dela reusando `mediana()` (verbatim de `replay.js`) em vez de reimplementar a
   mediana. As duas aparecem lado a lado em `medicao.txt` §4.

Se o `revisor-critico` entender que estas duas adicoes excedem o escopo autorizado, isso e
achado contra esta entrega, nao contra as Instrucoes: eu preferi produzir os dois ground
truths e o controle que o papel exige a omiti-los citando a letra da frase sobre razao/cruza.

## 3. Ground truth, antes de qualquer numero novo (papel, secao 3; instrucoes do bundle)

Toda a secao 1 de `outbox/tabelas/medicao.txt` roda **antes** da varredura (secao 2) e o
programa **aborta com excecao** se a secao 1.3 encontrar celula divergente — o portao que as
Instrucoes pedem ("se alguma celula divergir, pare e devolva") esta em codigo, nao em prosa.
A execucao nao abortou.

### 3.1 Os nove estados em 15/ago, `T` corrigido, contra `retrospectiva-2026-08-15.md`

27 celulas (9 estados x horas/passagens/media), **27 iguais, 0 divergentes**
(`medicao.txt` §1.3). O `T` corrigido de `2026-08-15T16:16:00Z` reproduz exatamente a tabela
"Vazao" congelada para os nove estados que `RES-T-105` §3.3 tinha declarado (falsamente,
achado 1 de `RC-T-105`) como nunca publicados. Isso fecha o pre-requisito que as Instrucoes
impoem antes de contar qualquer coisa sob mediana.

### 3.2 `criada` nos oito pontos, `T` corrigido, contra `RES-T-047` §4 e `RES-T-072` §6

`medicao.txt` §1.1: 24 celulas, 23 iguais, **1 divergente** — 12/ago, `193.5` publicado contra
`193.4` obtido. E o mesmo residuo de arredondamento de `0,1h` que `RES-T-105` §3.1 ja tinha
declarado; nao e novo e nao se origina da correcao do `T`.

`medicao.txt` §1.2: 24 celulas, 21 iguais, **3 divergentes**, todas em 15/ago — `rec2d`
(32 pub x 30,6 obt), `n` (19 pub x 20 obt) e `r` sob media (1,62 pub x 1,55 obt). Isso e
**esperado e nao interpretado como erro**: os valores publicados de `rec2d/n/r` para 15/ago
sao os de `RES-T-105` (herdados de `RES-T-072`), calculados no `T` **nao corrigido**;
recalcular no `T` corrigido necessariamente muda a janela de 2 dias e os `dt` que caem nela.
Registro a divergencia, como as Instrucoes pedem, e nao a promovo como defeito: e o efeito
direto e esperado de corrigir o `T`.

## 4. A varredura sob mediana (`medicao.txt` §2)

Para os oito pontos (sete originais + 15/ago corrigido), `W=2d`, `RAZAO_MIN=1,5`, `N_MIN=5`,
`r = mediana_recente_horas / media_horas` do mesmo estado:

| ponto | conjunto que cruza (mediana) | top-1 cruza? | conjunto sob media (`RES-T-105` §5, T nao corrigido) |
|---|---|---|---|
| 12/ago | `{}` | nao | `{criada}` |
| 13/ago | `{}` | nao | `{}` |
| 14/ago | `{criada, em_revisao}` | sim | `{criada, resultado_entregue, contexto_pronto, reivindicada}` |
| 15/ago | `{criada}` | sim | `{criada, resultado_entregue, reivindicada}` |
| 16/ago | `{criada}` | sim | `{contexto_pronto, em_revisao}` |
| 18/ago | `{}` | nao | `{em_conformidade, montando_contexto, reivindicada}` |
| 19/ago | `{}` | nao | `{montando_contexto, reivindicada}` |
| 19/ago (vivo) | `{bloqueada}` | **nao** | `{bloqueada, reivindicada}` |

A tabela completa (todos os estados por ponto, com `n`, `mediana2d` e `r`) esta em
`outbox/tabelas/medicao.txt` §2.

**O ponto mais visivel: 19/ago (vivo).** Sob mediana, `criada` — o top-1 por soma vitalicia em
8 de 8 pontos — **nao cruza em nenhum dos oito pontos exceto tres** (14, 15, 16/ago); no ponto
vivo, o unico estado que cruza e `bloqueada`, que **nao e o top-1**. Isso e o oposto do padrao
sob media, em que `criada` cruzava em 4 dos 8 pontos e o alarme atual (`gargalo`, chaveado no
top-1) coincidia com o estado que de fato cruzava na maioria dos pontos onde algo cruzava.

## 5. Criterio de morte, na forma pre-registrada (`medicao.txt` §3)

**O conjunto que cruza sob mediana e identico a `{top-1}` em 2 dos 8 pontos** (15/ago e
16/ago). Nos outros seis, ou o conjunto e vazio (12, 13, 18, 19/ago), ou tem mais de um
elemento com o top-1 dentro (14/ago), ou tem um elemento que **nao** e o top-1 (19/ago vivo).

**Veredito do criterio de morte: NAO FALHOU.** A varredura sob mediana acrescenta informacao
em pelo menos um ponto — na verdade em seis dos oito. O resultado de `RES-T-105` (que existe
multiplicidade alem do top-1) **nao e propriedade exclusiva da forma MEDIA**: a forma MEDIANA
produz multiplicidade tambem, so que uma multiplicidade **diferente**, com um caso (19/ago
vivo) em que o top-1 deixa de cruzar e um estado nao-top-1 passa a ser o unico que cruza.

Contagem que o criterio nao exige mas que a leitura pede: o conjunto sob mediana e **identico**
ao conjunto sob media publicado por `RES-T-105` §5 em **apenas 1 dos 8 pontos** (13/ago, onde
os dois sao vazios). Nos outros 7, a **identidade** dos estados que acendem muda — nao so a
contagem. `RES-T-105` §7.2 tinha medido essa troca de identidade so para `criada`, so nas 17
travessias que existem sob media (12/ago sai, 16/ago entra); a varredura completa mostra que a
troca de identidade e a regra, nao a excecao, quando se compara a forma inteira.

## 6. Controle obrigatorio — shuffle, sob mediana (papel, secao 4; `medicao.txt` §4)

Embaralha qual `dt` pertence a cada instante de fechamento, dentro de cada estado,
preservando a marginal e o conjunto de instantes; 30 seeds (as mesmas de `RES-T-105` §6,
`seed = s*2654435761`), medindo `k` = quantos estados cruzam sob mediana.

| ponto | k real (mediana) | media shuffle | sigma | max | acima das 30 realizacoes? |
|---|--:|--:|--:|--:|---|
| 12/ago | 0 | 0,00 | 0,00 | 0 | nao |
| 13/ago | 0 | 0,00 | 0,00 | 0 | nao |
| 14/ago | 2 | 0,23 | 0,42 | 1 | **SIM** |
| 15/ago | 1 | 0,00 | 0,00 | 0 | **SIM** |
| 16/ago | 1 | 0,00 | 0,00 | 0 | **SIM** |
| 18/ago | 0 | 0,10 | 0,30 | 1 | nao |
| 19/ago | 0 | 0,00 | 0,00 | 0 | nao |
| 19/ago (vivo) | 1 | 0,07 | 0,25 | 1 | nao |

`M = 30`, percentil extremo resolvivel `p96,7` — nada aqui sustenta afirmacao a `p99`.

**Leitura, sem promover:** nos tres pontos em que algo cruza de forma nao-trivial sob mediana
(14, 15, 16/ago), `k` real fica **acima** de todas as 30 realizacoes embaralhadas — mesmo
padrao qualitativo de `RES-T-105` §6 nesses pontos (onde o shuffle tambem nao separou o `k`
real da media de 30 embaralhamentos e `RES-T-105` classificou como **artefato**, sem promover
multiplicidade). Aqui a leitura e a mesma: `k=1` ou `k=2` acima de uma nuvem cujo maximo em 30
realizacoes e 0 ou 1 nao separa estrutura de ruido com confianca melhor que `p96,7`. **Nao
promovo o `k>max` como evidencia de dependencia real; registro como o mesmo limite que
`RES-T-105` §6 ja declarou, agora tambem presente sob mediana.**

Nos pontos em que o conjunto e vazio (12, 13, 18, 19/ago) e no ponto em que so `bloqueada`
cruza (19/ago vivo), `k` real fica dentro ou empatado com a nuvem embaralhada — nao ha sinal
de estrutura ali.

## 7. Anomalia (papel, secao 7; `medicao.txt` §5)

1. **`em_revisao` em 14/ago cruza sob mediana com `media_horas = 0,1h`** (`medicao.txt` §5.1)
   — mesma assinatura de piso de arredondamento que `RES-T-105` §7.1 documentou sob media (`r`
   inteiro por construcao quando o denominador esta no piso de `0,1h` de `horas()`). Repete-se
   sob a outra forma, no mesmo estado da mesma anomalia de instrumento;
2. **O top-1 nunca troca de identidade** ao longo dos oito pontos (sempre `criada`,
   `medicao.txt` §5.2) — isso e por construcao, ja que o top-1 e definido pela soma vitalicia
   (`horas`), que nao depende de media ou mediana; nao e achado novo, e registrado para que o
   leitor nao confunda com o achado da secao 5;
3. **A anomalia mais forte e a de 19/ago (vivo)**, ja destacada na secao 4: e o **unico** dos
   oito pontos em que o conjunto que cruza tem exatamente um elemento e esse elemento **nao e
   o top-1**. Sob media esse mesmo ponto tinha `{bloqueada, reivindicada}` — `bloqueada`
   tambem cruzava ali sob media (`medicao.txt` §5.5: `r(media)=2,62`). O que muda sob mediana
   e que `criada` deixa de cruzar (`r` cai de `0,77` para `0,36`) e `reivindicada` tambem
   (`r` de `2,00` para `0,67`), sobrando so `bloqueada`. Nao investiguei a causa mecanica
   dessa queda alem do que a tabela de §5.4/5.5 ja publica — fica registrado como pergunta em
   aberto, nao como conclusao.

## 8. O que NAO foi medido (papel, secao 8; instrucoes do bundle)

- **Isto nao recalibra `W`, `RAZAO_MIN` ou `N_MIN`.** Os tres permanecem os de producao;
  `OP-371` continua aberta e a decisao sobre qual forma (media ou mediana) e a correta para o
  alarme **nao e feita aqui**;
- **Isto nao decide `OP-371`.** Mede o insumo que faltava — o que a forma alternativa faz com
  a varredura completa — e devolve a decisao a quem for julgar `OP-371`;
- **Nao recontei o denominador simetrico** de `RC-T-105` achado 2 (`media_horas_fechadas`)
  sob mediana. O campo continua calculado e nao lido no instrumento (mesma situacao de
  T-105), e cruzar as duas correcoes (forma + denominador) ao mesmo tempo nao foi pedido pelas
  Instrucoes desta tarefa;
- **Nao investiguei a causa mecanica** da queda de `r(criada)` e `r(reivindicada)` em 19/ago
  (vivo) sob mediana (secao 7.3 acima) alem dos numeros publicados;
- **Nao toquei em `research/ferramentas/retrospectiva.js`** (fora do bundle, proibido de ler
  ou executar) nem em `legacy/`/`fontes-legadas/`.

## 9. Classificacao da saida (papel, secao 8)

**Estado de execucao: `passou`.** Isso significa apenas que a execucao satisfez o criterio
pre-registrado (os oito pontos rodaram sob mediana com a mesma cadeia congelada e o mesmo
ground truth de `criada`, sem abortar) — **nao** que a hipotese esta provada nem que qualquer
claim esta confirmado. **Rigor: R2** (dado real congelado, determinista, com controle shuffle
de 30 seeds; sem estimativa multi-seed sobre dado sintetico, que exigiria R3).

**Hipotese**: apoiada. O conjunto que cruza sob mediana diverge do conjunto sob media em 7 dos
8 pontos, e o criterio de morte pre-registrado nao disparou.

## 10. Transferencia (papel, secao 8, final)

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.**

- **Estrutura abstrata**: uma metrica de "quais unidades cruzam um limiar fixo" pode ser
  sensivel, na **identidade** das unidades que cruzam (nao so na contagem), a qual estatistica
  de tendencia central resume a mesma janela de dados — media e mediana concordam no valor
  tipico mas discordam nas caudas, e um limiar fixo (`RAZAO_MIN=1,5`) e comparado contra essa
  cauda, nao contra o centro;
- **Frentes candidatas**: qualquer alarme ou classificador do fluxo que aplique um limiar fixo
  sobre uma estatistica de janela recente calculada por estado/categoria — por exemplo
  `research/ferramentas/retrospectiva.js` §`gargalo-espera-recente` (a propria origem desta
  cadeia de tarefas) teria o mesmo risco se algum dia trocasse `LIMIARES.razaoEsperaRecente`
  de base ou a janela `janelaRecenteDias`;
- **Custo real de testar**: baixo quando ja existe uma cadeia congelada e um instrumento
  reusavel como aqui (uma tarde de execucao); alto se exigir recongelar uma cadeia nova ou
  instrumentar um alarme em producao sem o equivalente de "cadeia congelada + `sha256`";
- **Risco de falsa analogia**: esta tarefa mediu UM limiar fixo (`RAZAO_MIN=1,5`) sobre UMA
  cadeia de 114 tarefas. Generalizar "toda metrica de limiar fixo e sensivel a forma" a partir
  de um unico limiar e uma unica cadeia e sobre-generalizar; o que se sustenta e mais estreito:
  **este** limiar, sobre **esta** cadeia, muda de identidade sob a outra forma. Transferencia
  gera hipotese para a proxima frente, nao prova.

## 11. Proposta

Nenhuma proposta nesta rodada — `outbox/propostas.md` nao foi criado. As duas anomalias
abertas (secao 7.3, e a pergunta se `research/ferramentas/retrospectiva.js` §`gargalo` teria
o mesmo comportamento) sao candidatas a oportunidade, mas prefiro deixar essa decisao ao
`revisor-critico` desta entrega, que ja vai ler a tarefa com o contexto completo de `OP-371` e
decidir se vale abrir achado novo ou anexar como nota a `OP-371`.
