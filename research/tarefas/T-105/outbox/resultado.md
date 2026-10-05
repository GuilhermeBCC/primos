---
id: RES-T-105
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-10-05
tarefa_id: T-105
papel: agente-cientifico
ator: agente-2
bundle_id: bundle:a426ef21-6c0f-4e56-bd53-9e23ef7b8fde
estado_execucao: passou
rigor: R2
---

# RES-T-105 — varrer todos os estados, e nao so o top-1 por soma vitalicia (reentrega)

> **Nao promovo claim.** A barra e `AGENTS.md` §2.5 e quem a atravessa e o
> `revisor-integrador`. Nada abaixo e veredito de merito.

> **Esta e a REENTREGA (volta 2, 2026-10-05).** A primeira entrega (v1, 2026-09-07) esta
> congelada intacta em `bundle/arquivos/research/tarefas/T-105/outbox/resultado.md` (sha256
> `5d23ec90...`) e e citavel por la. Ela foi bloqueada por `RC-T-105` (bloqueante) e reaberta
> pelo `diretor` (evento `000017`). A secao R abaixo lista, item a item, o que mudou; as secoes
> 0 a 11 sao a entrega inteira, ja corrigida.

## R. O que esta reentrega muda em relacao a v1

Todos os numeros novos saem de um unico comando, rodado da pasta da tarefa:

```
node outbox/codigo/reentrega.js > outbox/tabelas/reentrega.txt
```

`reentrega.js` (sha256 `ae4e2c1f2736613c798f487e69ddb5c012ba26b5b324f5461db1e14f8a58ac10`,
15990 B) **importa** o programa da v1 sem altera-lo e usa a interface que ele ja exportava.
`reentrega.txt` (sha256 `7fb914279175475e8b904b694f712914cb83e5ce7779aea9d9cfcd79d0791ab6`,
22720 B) e deterministica: duas corridas deram o mesmo digest (`node outbox/codigo/reentrega.js
| sha256sum`). Os dois arquivos estao em LF (`grep -c $'\r'` = 0 nos dois), entao o digest bruto e
o LF coincidem.

| item | achado | v1 dizia | a reentrega mede (`reentrega.txt`) | muda o veredito? |
|---|---|---|---|---|
| R1 | `RC-T-105` achado 1, `OP-648` | §3.3: os numeros dos outros nove estados *"nunca foram publicados por ninguem"* | **falso**: as sete projecoes publicam **204** celulas; **174 iguais, 30 divergentes** (12/ago 1, 15/ago 21, 19/ago 8) — §1 | nao |
| R2 | criterio de morte de `OP-648` | `T` de 15/ago = `04:15Z` | `04:15Z` fecha **9/30**; `16:16Z` fecha **30/30**; o criterio **nao disparou** — §2 | nao |
| R3 | propagacao de 15/ago | §7.3: `2.04` x `1.62`; §7.1: 8 das 14 no piso | §7.3: **`1.61` x `1.55`**; §7.1: **8 das 14, inalterado** (o conjunto de 15/ago tem os mesmos membros) — §3, §5, §6 | nao |
| R4 | `RC-T-105` achado 2, `OP-650` | §8.2: *"o efeito pratico esta medido"*; §5: **sete** estados | so o achado 1 tinha sido medido. Sob o denominador simetrico o conjunto **muda em 4 de 8** pontos e os estados distintos sao **oito**; criterio de morte de `OP-650` **nao disparou** — §4, §5 | nao (fica mais forte: 0 de 8) |
| R5 | `RC-T-105` achado 3 | §7.5: `r == 1` porque a janela cobre a historia inteira | a janela cobre toda passagem **fechada** (0 fechadas fora da janela em todos os estados de 12 e 13/ago), e `r` so e 1 onde nao ha intervalo **aberto**; `criada` tem 14 e 12 abertas — §7 | nao |
| controle | — | shuffle nao separa em nenhum dos 8 | no `T` corrigido de 15/ago o `k` real (3) fica **acima** das 30 realizacoes (max 2): 1 de 8 pontos — §8 | nao; anomalia declarada em 7.6 |
| R6 | jusante | — | `T-162` e `T-163`: nenhum conjunto publicado por elas muda de membros; valores citados de 15/ago e a ausencia do denominador simetrico vao como proposta — §10.1 e `outbox/propostas.md` | — |

**O que nao foi alterado:** o programa da v1 (`varredura-estados.js`, sha256 `88994fcb...`), a
tabela da v1 (`medicao.txt`, sha256 `621c8570...`), os oito pontos, o limiar, a forma da
grandeza e `W`. A saida da v1 foi regenerada nesta volta e e byte a byte a mesma
(`node outbox/codigo/varredura-estados.js | sha256sum` → `621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827`;
o mesmo digest aparece na linha 5 de `reentrega.txt`, computado em memoria pelo `require`).
**Nenhum `T` alem do de 15/ago foi trocado.**

## 0. Aceite do bundle (papel, secao 1)

- **digest do bundle**: `bundle:a426ef21-6c0f-4e56-bd53-9e23ef7b8fde`, montado nesta rodada por
  mim (etapa 0). `totalBytes` comparado ao teto: **889821 de 1000000**, decomposto em tarefa
  1206 + papel congelado 29491 + manifesto de montagem 44041 + instrucoes 10867 + fontes
  congeladas 804216 (`prova-contexto.md`, *Contabilidade do teto*; a soma confere);
- **72 fontes congeladas**; `sha256sum -c` das 72 copias contra a tabela do build: 72 OK, 0
  falha; `unresolvedReferences: []` na saida do `build`;
- **nao-truncamento**: `grep -c SENTINELA-T-105-INSTRUCOES-REENTREGA-COMPLETAS bundle/instrucoes.md` = 1;
- **objetivo unico, criterio de morte presente, outbox declarada**: como na v1;
- **entradas acessiveis**: o programa da v1 conferiu cadeia (`af09e376...`) e instrumento
  (`dd7b0433...`) e nao abortou;
- **conflito bloqueante aberto contra T-105**: nenhum. `RC-T-105` esta `resolvida` (por
  transporte a `OP-648`/`OP-650`, nao por conserto); esta reentrega e o conserto.

**Aceito.**

## 1. Hipotese, pre-registrada (papel, secao 2)

Inalterada desde a v1 (copia congelada, secao 1): se o achado e chaveado no top-1 por soma
vitalicia, existem instantes em que o estado de maior degradacao recente nao e o top-1, porque as
duas grandezas tem denominadores diferentes. **Criterio de morte (contrato, nao reescrito):**
*"Se o conjunto de estados que cruza o limiar for identico ao top-1 nos oito pontos, a varredura
nao acrescenta informacao e a tarefa falhou."* Rigor pretendido: R2.

Nesta volta ha ainda dois criterios de morte **alheios e pre-registrados** que rodo sem
reescrever: o de `OP-648` (R2) e o de `OP-650` (R4).

**Nao decidido por mim:** os oito pontos (`RES-T-047` §4), os `T` (`RES-T-072` §2), o `T`
corrigido de 15/ago (`2026-08-15T16:16Z`, do criterio de morte de `OP-648`) e o limiar
(`retrospectiva.js` congelado, `LIMIARES` inalterados desde a v1 — o fonte vivo mudou a
`severidade` do achado para `baixa`, o que nao toca o limiar que esta tarefa mede).

## 2. Instrumento, entrada e a copia verbatim

Como na v1: programa `outbox/codigo/varredura-estados.js` (sha256 `88994fcb...`, copia verbatim
de `vazaoAsOf`, `mediana`, `horas`, `GRADE_W` conferida pelo extrator canonico — `medicao.txt`
§0.2), entrada unica `cadeia_congelada.csv` de T-114 (sha256 `af09e376...`, 1296 linhas, 114
tarefas, de `2026-08-11T20:57:50063Z` a `2026-08-26T14:05:36457Z`). Novo nesta volta:
`outbox/codigo/reentrega.js`, que faz `require("./varredura-estados.js")` e le, alem da cadeia
(via o modulo da v1, que aborta se o sha256 divergir), so as sete projecoes congeladas em
`bundle/arquivos/research/projecoes/`, com o sha256 de cada uma publicado em `reentrega.txt` §0.
A tabela `| estado | espera acumulada | passagens | média |` e lida por programa e o programa
aborta se nao a achar exatamente uma vez por arquivo.

**Ambiente** (informativo, nao base de custo, `OP-440`): Node `v26.7.0`, Windows, 12 nucleos,
12845 MB livres de 24280 MB. Uma corrida de `reentrega.js` (inclui a v1 inteira, 2 x 1440
varreduras minuto a minuto e 60 embaralhamentos): **0.497 s** de parede (`time`, `real 0m0.497s`).

## 3. Ground truth — antes de qualquer numero novo (papel, secao 3)

### 3.1 Contra `RES-T-047` secao 4

Inalterado: **23 de 24** celulas de `criada` iguais, unica divergencia `193.4` x `193.5` em 12/ago
(v1 §3.1). No `T` corrigido de 15/ago o trio de `criada` continua `808 | 41 | 19.7`, **3/3
iguais** (`reentrega.txt` §2.2) — por isso o ponto passou na ancoragem da v1 no `T` errado.

### 3.2 Contra `RES-T-072` secao 6

No `T` da v1: **24 de 24** (v1 §3.2). No `T` corrigido de 15/ago, a linha de 15/ago **diverge em
3 celulas**: `rec2d` 32 → **30.6**, `n` 19 → **20**, `r` 1.62 → **1.55** (`reentrega.txt` §2.2).
Isso e **esperado pela causa**: a linha publicada de `RES-T-072` §6 foi computada no `T` antigo,
e mover `T` 12h01 move a janela de 2 dias. Nao e falha do programa. Na versao corrigida o total
desta ancoragem e **21 de 24**, com as 3 divergencias todas explicadas por essa linha.

### 3.3 O que o ancoramento exercita — e a conferencia que a v1 dispensou

**A v1 errou aqui, e corrijo.** A v1 escreveu que os numeros dos outros nove estados *"nunca
foram publicados por ninguem"*. As sete projecoes congeladas no proprio bundle publicam, na secao
*Vazao*, `horas | passagens | media` para todos os estados. A conferencia, por programa
(`reentrega.txt` §1), nos `T` da v1:

| ponto | `T` | celulas | iguais | divergentes |
|---|---|--:|--:|--:|
| 2026-08-12 | `22:31Z` | 27 | 26 | 1 |
| 2026-08-13 | `08-14T01:21Z` | 27 | 27 | 0 |
| 2026-08-14 | `23:46Z` | 30 | 30 | 0 |
| 2026-08-15 | `04:15Z` | 30 | **9** | **21** |
| 2026-08-16 | `13:56Z` | 30 | 30 | 0 |
| 2026-08-18 | `15:16Z` | 30 | 30 | 0 |
| 2026-08-19 | `03:45Z` | 30 | **22** | **8** |
| **total** | | **204** | **174** | **30** |

O denominador 204 e o do programa (9 estados em 12 e 13/ago, 10 nos outros cinco), e nenhum
estado aparece so de um lado (colunas *"so na projecao"* e *"so na varredura"* vazias nos sete
pontos). Reproduz o `204 / 174 / 30` de `RC-T-105` celula por celula; as 30 divergentes estao
listadas com os dois valores em `reentrega.txt` §1.1. O oitavo ponto ("19/ago vivo") **nao tem
projecao** e nao e conferivel por este caminho.

O que isso diz sobre o ancoramento (`OP-447`): as 48 celulas de `criada` validavam o laco e
`criada`; a conferencia das 204 valida os outros estados **em 5 dos 7 pontos com projecao**
(12/ago com o residuo de 0.1h; 13, 14, 16 e 18/ago exatos), acusa um `T` errado em 15/ago
(secao 4.1) e deixa 19/ago **parcialmente auditavel** (secao 4.2).

## 4. A varredura — todos os estados, nos oito pontos

Limiar de producao: `W = 2d`, `r >= 1.5`, `n >= 5`, `r = media_recente_horas / media_horas`.
Tabelas completas, com `abertas`, `media_horas_fechadas` e `r_sim`, em `reentrega.txt` §4.

### 4.1 15/ago: o `T` declarado estava 12h01 adiantado (criterio de morte de `OP-648`)

`OP-648` pre-registrou: rodar com `T = 2026-08-15T16:16Z`; *"se as 30 celulas do ponto nao
fecharem 30/30 nesse instante"*, a causa nomeada esta errada. **Medido** (`reentrega.txt` §2):
`04:15Z` → **9/30**; `16:16Z` → **30/30**. **O criterio de morte de `OP-648` nao disparou.**
Varrendo o dia minuto a minuto (1440 instantes, `for (let m = 0; m < 1440; ...)` em `reentrega.js`), so **dois** minutos fecham 30/30: `16:16Z` e
`16:17Z`. Uso `16:16Z`, o pre-registrado.

Tabela de 15/ago, `T = 16:16Z` (`reentrega.txt` §3):

| estado | `horas` | `pass` | `media_h` | `n(2d)` | `rec2d` | `r` | cruza |
|---|--:|--:|--:|--:|--:|--:|---|
| `criada` (TOP-1) | 808 | 41 | 19.7 | 20 | 30.6 | **1.55** | **SIM** |
| `contexto_pronto` | 54.8 | 22 | 2.5 | 12 | 3.6 | 1.44 | nao |
| `resultado_entregue` | 38.4 | 21 | 1.8 | 13 | 2.9 | **1.61** | **SIM** |
| `em_revisao` | 19.6 | 21 | 0.9 | 10 | 0.2 | 0.22 | nao |
| `reivindicada` | 2.7 | 21 | 0.1 | 12 | 0.2 | **2.00** | **SIM** |

(os outros cinco estados nao cruzam; tabela inteira em `reentrega.txt` §3). Na v1 (`04:15Z`) o
conjunto era `{criada 1.62; resultado_entregue 2.04; reivindicada 2}`; agora e
`{criada 1.55; resultado_entregue 1.61; reivindicada 2}` — **mesmos tres membros, valores
diferentes**.

### 4.2 19/ago: parcialmente auditavel, e o `T` nao foi trocado

No `T` declarado (`03:45Z`) 22 de 30 celulas batem. Varrendo o dia minuto a minuto, **nenhum
minuto fecha 30/30**; a melhor pontuacao e **28/30**, em um unico minuto, `04:03Z`
(`reentrega.txt` §2.1). Sem instante que reproduza a projecao, nao ha `T` a trocar, e as
Instrucoes proibem trocar `T` fora de 15/ago. As 8 celulas divergentes (`reentrega.txt` §1.1)
sao todas de estados que **nao cruzam** e de `montando_contexto` (horas e passagens, `32.8` x
`32.6`, `62` x `61`) — `montando_contexto` cruza em 19/ago com `r = 3.00`, e a divergencia dele
e de uma passagem. Declaro 19/ago como **parcialmente auditavel**: o conjunto publicado ali nao
foi reproduzido pela projecao, e por isso ele sustenta menos que os pontos de 13 a 18/ago.

### 4.3 Os outros pontos

Inalterados (v1 §4; `reentrega.txt` §4). Em 16/ago `{contexto_pronto 1.59; em_revisao 1.79}`,
em 18/ago `{em_conformidade 1.60; montando_contexto 3.17; reivindicada 2.00}`, em 19/ago
`{montando_contexto 3.00; reivindicada 2.67}`, em 19/ago-vivo `{bloqueada 2.62; reivindicada
2.00}` — o top-1 `criada` nao cruza em nenhum deles. Em 14/ago `{criada 2.19; resultado_entregue
2.25; contexto_pronto 2.00; reivindicada 2.00}`.

## 5. Resposta ao criterio de morte, na forma pre-registrada

**Pergunta:** o conjunto que cruza e identico ao top-1 nos oito pontos? Respondo sob as duas
versoes de 15/ago e sob os dois denominadores (`reentrega.txt` §5). **O que responde ao contrato
e a linha "corrigida, producao"**: o achado de producao usa `media_horas`, e 15/ago so e
auditavel no `T` corrigido.

| ponto | `T` | corrigida, producao | corrigida, simetrico |
|---|---|---|---|
| 2026-08-12 | `22:31Z` | `{criada}` — **= top-1** | `{}` |
| 2026-08-13 | `08-14T01:21Z` | `{}` | `{}` |
| 2026-08-14 | `23:46Z` | `{criada, resultado_entregue, contexto_pronto, reivindicada}` | idem |
| 2026-08-15 | **`16:16Z`** | `{criada, resultado_entregue, reivindicada}` | `{criada, contexto_pronto, resultado_entregue, em_revisao, reivindicada}` |
| 2026-08-16 | `13:56Z` | `{contexto_pronto, em_revisao}` | idem |
| 2026-08-18 | `15:16Z` | `{em_conformidade, montando_contexto, reivindicada}` | idem |
| 2026-08-19 | `03:45Z` | `{montando_contexto, reivindicada}` | `+ contexto_pendente` |
| 2026-08-19 (vivo) | `23:21Z` | `{bloqueada, reivindicada}` | `+ contexto_pendente` |

| versao | denominador | identico a `{top-1}` | travessias nao-top-1 | no piso (`<= 1h`) | estados distintos nao-top-1 |
|---|---|--:|--:|--:|--:|
| v1 (`04:15Z`) | producao | 1 de 8 | 14 | 8 | 7 |
| v1 (`04:15Z`) | simetrico | 0 de 8 | 17 | 10 | 8 |
| **corrigida (`16:16Z`)** | **producao** | **1 de 8** | **14** | **8** | **7** |
| corrigida (`16:16Z`) | simetrico | 0 de 8 | 18 | 10 | 8 |

**Resposta: NAO — identico em 1 de 8 sob producao, 0 de 8 sob o denominador simetrico, nas duas
versoes de 15/ago.** O criterio de morte **nao disparou** em nenhuma das quatro combinacoes, e a
tarefa nao falhou por ele.

Leitura quantificada (corrigida, producao): conjunto vazio em 1 ponto (13/ago); top-1 nao cruza
e outro cruza em **4** (16, 18, 19, 19-vivo); so o top-1 em 1 (12/ago); travessias nao-top-1 por
ponto `0/0/3/2/2/3/2/2`, soma **14**; estados distintos que o alarme nunca olha: **sete**
(`bloqueada`, `contexto_pronto`, `em_conformidade`, `em_revisao`, `montando_contexto`,
`reivindicada`, `resultado_entregue`). Sob o denominador simetrico sao **oito**: entra
`contexto_pendente`. A frase da v1 *"sete"* estava certa para o denominador de producao e
incompleta por nao dizer qual denominador.

### 5.1 Criterio de morte de `OP-650` (R4)

`OP-650` pre-registrou: *"se o conjunto for identico ao publicado nos oito pontos — em particular
se `contexto_pendente` NAO entrar em 19/ago e 19/ago-vivo, e se `criada` NAO sair em 12/ago"*,
a divergencia 4-em-8 de `RC-T-105` esta errada. **Medido** no `T` da v1 (`reentrega.txt` §5,
"versao v1, denominador simetrico"): `criada` **sai** em 12/ago (`r_sim = 1.00`, contra `r =
1.68`); `contexto_pronto` **entra** em 15/ago (`r_sim = 2.00`); `contexto_pendente` **entra** em
19/ago (`r_sim = 5.12`, contra `r = 1.32`) e em 19/ago-vivo (`3.95`, contra `1.43`). **Muda em 4
de 8, como o parecer mediu. O criterio de morte de `OP-650` nao disparou.** No `T` corrigido
tambem sao 4 de 8, com 15/ago ganhando dois estados (`contexto_pronto 1.80` e `em_revisao 2.00`)
em vez de um.

**Correcao da v1 §8.2:** a v1 afirmou *"o efeito pratico esta medido"* sobre os achados 1 e 2 de
`RC-T-072`. Estava medido so o achado 1 (forma media x mediana). O achado 2 (denominador) esta
medido agora, acima.

## 6. Controle — shuffle (papel, secao 4)

O controle da v1 (30 seeds, embaralhando qual `dt` pertence a cada instante de fechamento dentro
de cada estado) esta inalterado para os sete pontos em que `T` nao mudou — o programa nao mudou e
a saida regenerou byte a byte (`medicao.txt` §4). Para 15/ago rodei o mesmo controle, com as
mesmas sementes (`s * 2654435761`, `s = 1..30`), nas duas versoes (`reentrega.txt` §8):

| 15/ago | `k` real | `<k>` shuffle | `sigma` | min | max | real acima das 30? |
|---|--:|--:|--:|--:|--:|---|
| v1 `04:15Z` | 3 | 1.30 | 1.04 | 0 | 4 | nao |
| **corrigido `16:16Z`** | 3 | 1.17 | 0.64 | 0 | **2** | **SIM** |

Quadro dos oito pontos, versao corrigida: o `k` real fica acima das 30 realizacoes em **1 de 8**
(15/ago), e nao em 0 de 8 como a v1 publicou. Isto **nao** muda a leitura da v1: sob troca
exata de `dt` dentro do estado, a chance de um ponto ficar acima de todas as 30 realizacoes e no
maximo `1/31`, e a de pelo menos um dos oito ficar e no maximo `1 - (30/31)^8 = 0.231`
(`node -e "console.log(1-Math.pow(30/31.8))"`, tratando os pontos como independentes, o que eles
nao sao — a cadeia e a mesma). Um ponto em oito e compativel com o acaso. **A multiplicidade
continua registrada como artefato e nao promovida.** `M = 30`, percentil resolvivel `p96.7`;
nada aqui sustenta afirmacao a p99. O controle **nao** foi rodado sob o denominador simetrico
(secao 9).

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

**7.1 — Metade das travessias vem do piso de resolucao.** Inalterado em contagem: **8 das 14**
travessias nao-top-1 tem `media_horas <= 1h` (`reentrega.txt` §5, versao corrigida, producao). A
v1 e `RC-T-105` esperavam que corrigir 15/ago mudasse a contagem porque `contexto_pronto` e
`em_revisao` saem do piso; **medido, nao muda**: no `T` corrigido os dois saem do piso
(`2.5h`, `0.9h`) mas **nao cruzam** (`r = 1.44` e `0.22`), entao nao entram na contagem. O teste
discriminante que a v1 propos (`horas()` a 3 casas) foi feito depois por `T-162`; ver 10.1.

**7.2 — Sob a forma mediana.** Inalterado (v1 §7.2). A varredura completa sob mediana foi feita
depois por `T-163`; ver 10.1. Nao a refiz.

**7.3 — Em 14 e 15/ago o maior `r` do ponto nao e o do top-1.** Corrigido para 15/ago
(`reentrega.txt` §6): em 14/ago `resultado_entregue 2.25` x `criada 2.19` (inalterado); em
15/ago, no `T` corrigido, `resultado_entregue` tem **`1.61`** contra **`1.55`** de `criada` — a
diferenca cai de `0.42` (v1, `2.04 x 1.62`) para **`0.06`**. O exemplo deixa de ilustrar
*"outro estado piorando mais rapido"*: `0.06` esta dentro do que o arredondamento a duas casas de
`r` e a uma casa de `horas()` mexe. E o maior `r` com `n >= 5` do ponto passa a ser
`reivindicada` (`2.00`, `media_h = 0.1`), um estado no piso (7.1). O que sobra de 7.3 e 14/ago,
e com diferenca de `0.06` tambem.

**7.4 — `bloqueada` em 18/ago tem `n = 0`.** Inalterado.

**7.5 — Em 12 e 13/ago, corrigido.** A v1 disse que ali *"a janela de 2 dias cobre a cadeia
INTEIRA"* e que por isso `r == 1`. Medido (`reentrega.txt` §7): **em todos os estados de 12 e
13/ago, zero passagens fechadas ficam fora da janela** — essa metade estava certa. Mas `r == 1`
so vale nos estados **sem intervalo aberto**. `criada` tem `34` passagens = `20` fechadas + **`14`
abertas** em 12/ago, e `34` = `22` + **`12`** em 13/ago; `passagens` soma o intervalo aberto de
cada tarefa viva (`vazaoAsOf`, ramo do status as-of) e o intervalo aberto nunca entra na janela.
Por isso `criada` tem `r = 1.68` em 12/ago e `0.63` em 13/ago, e `r_sim = 1.00` nos dois.
`contexto_pronto` em 13/ago (1 aberta) da `r = 0` pelo mesmo mecanismo com `rec2d = 0`. O
mecanismo e o mesmo do achado 2 (secao 5.1), visto em outro ponto.

**7.6 — Nova: no `T` corrigido de 15/ago o shuffle separa.** Secao 6. *Esperado:* o padrao da v1
(nenhum ponto acima). *Observado:* 15/ago corrigido tem `k = 3` contra max `2`. *Por que e
estranho:* a v1 usou exatamente esse ponto, no `T` errado, como parte da evidencia de que o
controle nao separa. *Teste que distingue fenomeno de acaso:* mais seeds (com `M = 30` so se
resolve `p96.7`) e o mesmo teste nos minutos vizinhos que tambem fecham a projecao (`16:17Z`).
**Nao rodei** — aumentar `M` depois de ver o resultado seria escolher o controle que aprova; vai
como proposta.

**7.7 — Nova: o maior `r_sim` do corpus nao cruza.** Em 19/ago `bloqueada` tem `r = 2.35` e
`r_sim = 6.41` (`media_horas_fechadas = 3.7` contra `media_horas = 10.1`, 8 abertas), maior que o
`5.12` de `contexto_pendente` que `RC-T-105` chamou de maior distorcao do corpus — mas `n(2d) =
3 < 5`, entao nao e avaliavel pelo limiar (`reentrega.txt` §4, 19/ago). Registro para que ninguem
leia `contexto_pendente` como o caso extremo sem essa ressalva.

## 8. Classificacao, e o que ela nao significa

**Estado de execucao: `passou`. Rigor alcancado: R2.** `passou` = o criterio pre-registrado nao
disparou (1 de 8 sob producao, 0 de 8 sob o denominador simetrico). Nao e hipotese provada, nao e
claim, nao autoriza mexer em `retrospectiva.js`.

| afirmacao | sustentada por | forca |
|---|---|---|
| `criada` e o top-1 nos oito pontos e o alarme so olha para ela | ground truth de `criada` + conferencia das 204 celulas | **forte** |
| em 4 dos 8 pontos o top-1 nao cruza e outro estado cruza | mesma cadeia; 16 e 18/ago reproduzem a projecao 30/30; 19/ago so 22/30; 19-vivo sem projecao | **media** — 2 dos 4 pontos auditados por projecao; depende do limiar e do piso (7.1) |
| a resposta ao criterio de morte nao depende do denominador | 1 de 8 e 0 de 8 (secao 5) | **media** |
| "varios estados estao piorando ao mesmo tempo" | contagem de travessias | **artefato** — shuffle nao separa em 7 de 8 (secao 6) |

R2 e nao R3 pelo mesmo motivo da v1: o controle obrigatorio nao sustenta a multiplicidade.

### 8.1 Limite temporal

A cadeia congelada termina em `2026-08-26T14:05:36457Z` e cobre 114 tarefas. Nada aqui alcanca o
fluxo depois disso.

### 8.2 Custo dos pareceres contra ancestrais

`RC-T-072` (contra `T-072`) traz dois achados que alcancam esta grandeza. Achado 1 (forma):
medido na v1 §7.2 e por `T-163`. Achado 2 (denominador): **medido nesta volta**, secao 5.1. A
tranquilizacao de `RC-T-072` achado 2 — que `criada` tem 0% de intervalo aberto e as duas razoes
coincidem ali — **nao vale nesta cadeia**: `criada` tem 14 abertas em 12/ago e a razao cai de
`1.68` para `1.00` (7.5).

## 9. O que NAO foi medido

- **nao recalibrei `W`** nem a forma; nao alterei `LIMIARES`;
- **nao troquei o `T` de 19/ago** nem de nenhum outro ponto alem de 15/ago (4.2);
- **nao rodei o shuffle sob o denominador simetrico**, nem com mais de 30 seeds (7.6);
- **nao rodei a varredura a 3 casas nem sob mediana** — `T-162` e `T-163` fizeram, e cito o que
  elas publicam, sem reproduzir os numeros delas (10.1);
- **nao conferi o oitavo ponto** contra projecao: ele nao tem uma;
- **nao li nada fora do bundle** depois do congelamento, e nao afirmo nada sobre o interior das
  ferramentas excluidas em `Exclusoes`.

## 10. Transferencia — a estrutura abstrata se aplica a outra frente?

**Sim**, como na v1: *um detector chaveado no argmax de uma grandeza A dispara sobre a serie de
uma grandeza B, quando A e B nao coincidem.* Frente candidata e risco de falsa analogia como na
v1 §10 (`fila-parada`, populacoes disjuntas por `OP-223`, risco alto). Acrescento uma: **o
denominador de uma razao que soma intervalos abertos e fechados** — qualquer achado que divida uma
janela de fechados por uma media que inclui abertos herda a distorcao de 7.5 e 5.1, com efeito
maior onde ha mais tarefa viva presa. Transferencia gera hipotese, nao prova.

### 10.1 Efeito a jusante em `T-162` e `T-163` (R6) — proposta, nao reescrita

Lido nas copias congeladas de `RES-T-162` e `RES-T-163`:

- **`T-162`** (`falhou`, 3 casas): rodou 15/ago no `T` antigo (P2) e no corrigido (P3); o
  veredito *"14 de 14 sobrevivem"* foi lido na tabela P1/P2 de 15/ago, no `T` antigo. No `T`
  corrigido, sob producao a 1 casa, as duas travessias nomeadas de 15/ago continuam cruzando
  (`resultado_entregue 1.61`, `reivindicada 2.00`), e o P3 dela tambem as mostra cruzando. O
  veredito nao muda; os valores de 15/ago na tabela §3 dela (`2.5 / 2.04`, `0.2 / 2.00`) sao do
  `T` antigo. A §7 dela declara o denominador simetrico nao medido: medido aqui (5.1);
- **`T-163`** (`concluida`, mediana): ja usa o `T` corrigido; a coluna de comparacao *"sob media
  (RES-T-105 §5, T nao corrigido)"* traz para 15/ago `{criada, resultado_entregue,
  reivindicada}`, que tem **os mesmos membros** no `T` corrigido (4.1), entao a contagem *"1 dos
  8"* dela nao muda. Ela declara nao ter recontado o denominador simetrico.

Nenhum conjunto que as duas publicam muda de membros por esta reentrega. Vai como proposta de
oportunidade `registro` em `outbox/propostas.md`, para que o efeito fique escrito fora desta
pasta.

## 11. Preflight

Ver o fim desta rodada: o resultado de `npm run research:preflight` esta registrado no motivo da
transicao para `resultado_entregue` e na secao 11.1 abaixo.

### 11.1 Resultado

`npm run research:preflight` rodado nesta rodada, depois de escrever a outbox: **PASSOU** —
`[RESEARCH] PASSOU: 7175 documentos, 7175 IDs`. O erro de `C-020` que a v1 registrou nao aparece
mais nesta corrida; nao investiguei por que, porque esta fora do bundle.
