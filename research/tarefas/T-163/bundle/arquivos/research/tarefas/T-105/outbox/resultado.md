---
id: RES-T-105
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-07
tarefa_id: T-105
papel: agente-cientifico
ator: agente-2
bundle_id: bundle:db851713-99f8-4dd8-9179-5e87a44d7b03
estado_execucao: passou
rigor: R2
---

# RES-T-105 — varrer todos os estados, e nao so o top-1 por soma vitalicia

> **Nao promovo claim.** A barra e `AGENTS.md` §2.5 e quem a atravessa e o
> `revisor-integrador`. Nada abaixo e veredito de merito.

## 0. Aceite do bundle (papel, secao 1)

- **digest do bundle**: `bundle:db851713-99f8-4dd8-9179-5e87a44d7b03`, montado em
  `2026-09-07T01:53:26.095Z`. `totalBytes` comparado ao teto: **831.798 de 1.000.000**
  (83,2%), decomposto em tarefa 1.206 + papel congelado 28.999 + manifesto de montagem 32.567
  + instrucoes 7.107 + fontes congeladas 761.919 — a soma dos cinco componentes que
  `prova-contexto.md` publica, e nao o tamanho do diretorio;
- **62 fontes congeladas**, todas com `sha256` em `prova-contexto.md`;
- **nao-truncamento**: `grep -c SENTINELA-T-105-INSTRUCOES-COMPLETAS bundle/instrucoes.md` = 1;
- **objetivo unico**: um; **criterio de morte**: presente no front matter e no corpo de
  `bundle/tarefa.md`; **outbox declarada**: `resultado.md` mais `codigo/*.js`,
  `tabelas/*.txt|csv|json|tsv`, `propostas.md` como opcionais;
- **entradas acessiveis**: as duas entradas criticas foram conferidas por `sha256` **pelo
  proprio programa**, que aborta se divergirem — cadeia congelada
  `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, instrumento
  `dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`. Nao abortou;
- **conflito bloqueante aberto contra T-105**: nenhum. Os pareceres bloqueantes que o bundle
  carrega (`RC-T-072`) sao contra **ancestrais**, e o custo disso esta declarado na secao 8.2,
  antes das limitacoes e nao enterrado nelas.

**Aceito.** Nenhum motivo de recusa do papel secao 1 se aplica.

## 1. Hipotese, pre-registrada (papel, secao 2)

- **Hipotese:** se `gargalo-espera-recente` e chaveado em `m.vazao.gargalo` —
  `espera_por_estado[0]`, o TOP-1 por **soma vitalicia** —, entao existem instantes em que o
  estado de maior **degradacao recente** nao e o top-1, **porque** as duas grandezas tem
  denominadores diferentes: a soma vitalicia so cresce e ordena por historia acumulada
  (`OP-225`), enquanto a razao `media_recente_horas / media_horas` mede a janela de 2 dias
  contra a propria historia daquele estado e **pode cair**.
- **Predicao:** ao rodar a varredura de todos os estados nos oito pontos de `RES-T-047`
  secao 4, o conjunto que cruza o limiar **nao** sera `{top-1}` em todos os oito.
- **Criterio de sucesso:** apoiada se, em ao menos um ponto, o conjunto que cruza diferir de
  `{top-1}`.
- **Criterio de morte (pre-registrado no contrato da tarefa, nao reescrito aqui):**
  *"rodar a varredura de todos os estados contra os oito pontos de RES-T-047 secao 4. Se o
  conjunto de estados que cruza o limiar for **identico ao top-1 nos oito pontos**, a
  varredura nao acrescenta informacao e a tarefa falhou."*
- **Rigor pretendido:** R2 — medicao sobre cadeia congelada, com ground truth contra tabela
  publicada e controle de embaralhamento. **Nao** R3: o controle nao separou (secao 6), e
  digo isso aqui, no pre-registro, e nao so no fim.

**O que NAO foi decidido por mim:** os oito pontos (`RES-T-047` §4), os oito instantes `T`
calibrados por minuto (`RES-T-072` §2), e os tres numeros do limiar
(`LIMIARES.janelaRecenteDias = 2`, `razaoEsperaRecente = 1.5`, `passagensRecentesMin = 5`,
lidos de `research/ferramentas/retrospectiva.js` congelado). Nenhum deles foi escolhido depois
de ver resultado.

## 2. Instrumento, entrada e a copia verbatim

**Programa:** `outbox/codigo/varredura-estados.js`, `sha256`
`88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84`, 28.515 B.
**Saida bruta integral:** `outbox/tabelas/medicao.txt`, `sha256`
`621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827`, 17.338 B. Os dois digests
sao de bytes **em LF** (nenhum `\r` nos arquivos, conferido: o digest bruto e o digest
LF-normalizado coincidem), conforme a politica `* text=auto eol=lf` de `.gitattributes`.

Comando unico, rodado da pasta da tarefa:

```
node outbox/codigo/varredura-estados.js > outbox/tabelas/medicao.txt
```

**Entrada.** `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
57.505 B, **1.296 linhas**, **114 tarefas**, primeiro evento `2026-08-11T20:57:50.063Z`,
ultimo `2026-08-26T14:05:36.457Z`. Artefato de outbox de tarefa **concluida**, logo imutavel.
**Esta e a unica entrada de cadeia**: `research/tarefas/*/eventos/` (a arvore viva) esta em
`Exclusoes` e nao foi lida. Essa e a diferenca deliberada em relacao a `RES-T-072` §2, que leu
a arvore viva e teve de declarar isso como decisao de escopo a ser julgada.

**Instrumento.** `vazaoAsOf`, `mediana`, `horas` e `GRADE_W` sao **copia verbatim** de
`bundle/arquivos/research/tarefas/T-106/outbox/codigo/replay.js`. A igualdade foi conferida
pelo extrator canonico `research/ferramentas/extrair-declaracao-js.js` (congelado no bundle),
e nao por inspecao nem por contador local de chaves:

| declaracao | bytes na origem | bytes na copia | veredito |
|---|--:|--:|---|
| `vazaoAsOf` | 2.980 | 2.980 | IDENTICOS |
| `mediana` | 187 | 187 | IDENTICOS |
| `const horas =` | 56 | 56 | IDENTICOS |
| `const GRADE_W =` | 41 | 41 | IDENTICOS |

`carregarCadeias`, `grade` e `main` de `replay.js` **nao** foram copiados: eles varrem a
arvore viva, que e leitura fora do bundle. O programa exporta a interface reutilizavel
(`vazaoAsOf`, `mediana`, `horas`, `GRADE_W` mais `cadeiasDoCsv`, `passagensAsOf`,
`kEmbaralhado`, `razao`, `cruza`, `PONTOS` e o proprio `relatorio`), pela mesma razao que fez
`replay.js` existir: `RC-T-072` achado 3 mediu que o replay de `RES-T-072` nao estava no
repositorio e teve de ser reimplementado. A saida bruta e byte a byte identica antes e depois
de acrescentar os `exports` (`sha256` de `medicao.txt` inalterado), entao a interface e inerte
a medicao. `research/ferramentas/retrospectiva.js` **nao foi
executado** — entrou so como leitura, e e dele que vem o significado de `media_recente_horas`,
`media_horas`, `passagens` e `vazao.gargalo`, e o texto do achado.

**Ambiente** (papel, secao 5, informativo e nao base de custo): Node `v26.7.0`, Windows,
12 nucleos, 11.118 MB livres de 24.280 MB no instante da medicao, `loadavg` do processo `0,0,0`.
Tempo de parede de uma corrida completa: **146 ms**. O programa e single-thread e
deterministico; nao publico este numero como base de custo para outra tarefa, porque tempo de
parede desta maquina divide nucleos com outras agendas (`OP-440`).

## 3. Ground truth — antes de qualquer numero novo (papel, secao 3)

### 3.1 Contra `RES-T-047` secao 4: 23 de 24 celulas identicas

| ponto | `T` | pub `horas` | obt | pub `pass` | obt | pub `media_h` | obt |
|---|---|--:|--:|--:|--:|--:|--:|
| 2026-08-12 | `2026-08-12T22:31Z` | 193,5 | **193,4** | 34 | 34 | 5,7 | 5,7 |
| 2026-08-13 | `2026-08-14T01:21Z` | 543,9 | 543,9 | 34 | 34 | 16 | 16 |
| 2026-08-14 | `2026-08-14T23:46Z` | 785 | 785 | 41 | 41 | 19,1 | 19,1 |
| 2026-08-15 | `2026-08-15T04:15Z` | 808 | 808 | 41 | 41 | 19,7 | 19,7 |
| 2026-08-16 | `2026-08-16T13:56Z` | 975 | 975 | 52 | 52 | 18,7 | 18,7 |
| 2026-08-18 | `2026-08-18T15:16Z` | 1339,6 | 1339,6 | 64 | 64 | 20,9 | 20,9 |
| 2026-08-19 | `2026-08-19T03:45Z` | 1353,2 | 1353,2 | 68 | 68 | 19,9 | 19,9 |
| 2026-08-19 (vivo) | `2026-08-19T23:21Z` | 1359,2 | 1359,2 | 71 | 71 | 19,1 | 19,1 |

**Celulas conferidas: 24. Iguais: 23. Divergentes: 1.** A unica divergencia e `193,4` contra
`193,5` no primeiro ponto — **0,1h**, e e exatamente a mesma divergencia que `RES-T-072` §2
publicou na coluna "erro em `horas`" para esse mesmo ponto. Isto e, a minha reconstrucao
reproduz a reconstrucao anterior **inclusive no residuo**; o `T` de 22:31Z e um ajuste por
minuto contra um valor publicado com uma casa decimal, e nenhum minuto do dia fecha os
193,5 exatos.

### 3.2 Contra `RES-T-072` secao 6: 24 de 24 celulas identicas

| ponto | pub `rec2d` | obt | pub `n` | obt | pub `r` | obt |
|---|--:|--:|--:|--:|--:|--:|
| 2026-08-12 | 9,6 | 9,6 | 20 | 20 | 1,68 | 1,68 |
| 2026-08-13 | 10,1 | 10,1 | 22 | 22 | 0,63 | 0,63 |
| 2026-08-14 | 41,8 | 41,8 | 14 | 14 | 2,19 | 2,19 |
| 2026-08-15 | 32 | 32 | 19 | 19 | 1,62 | 1,62 |
| 2026-08-16 | 26,9 | 26,9 | 22 | 22 | 1,44 | 1,44 |
| 2026-08-18 | 27,4 | 27,4 | 16 | 16 | 1,31 | 1,31 |
| 2026-08-19 | 20,7 | 20,7 | 18 | 18 | 1,04 | 1,04 |
| 2026-08-19 (vivo) | 14,8 | 14,8 | 18 | 18 | 0,77 | 0,77 |

**Celulas conferidas: 24. Iguais: 24. Divergentes: 0.** E `criada` e o top-1 por soma
vitalicia em **8 dos 8** pontos — conferido, e nao suposto.

### 3.3 O que este ancoramento exercita, e o que ele NAO exercita (`OP-447`)

As 48 celulas acima sao todas do estado `criada`, **um** dos dez estados que a varredura le.
Existe perturbacao da cadeia que move a varredura e deixa o ancoramento fixo? **Existe, e e
trivial**: mover qualquer `dt` de `reivindicada`, de `montando_contexto` ou de
`resultado_entregue` altera a varredura e nao toca nenhuma das 48 celulas, porque nenhuma
delas le esses estados. O ancoramento valida **o laco** (a atribuicao de intervalo a estado, a
janela por instante de fechamento, o arredondamento de `horas()`) e valida **os numeros de
`criada`**; ele **nao** valida os numeros dos outros nove estados, que nunca foram publicados
por ninguem. Digo "48 de 48 conferem no que cobrem", e nao "a varredura esta conferida".

## 4. A varredura — todos os estados, nos oito pontos

Limiar de producao, nao escolhido aqui: `W = 2d`, `r >= 1,5`, `n >= 5`, com
`r = media_recente_horas / media_horas` do **mesmo** estado. A tabela completa dos oito pontos
x dez estados esta em `outbox/tabelas/medicao.txt` §2. Aqui vao os quatro pontos em que o
top-1 **nao** cruza — que sao o objeto da tarefa — e os dois em que ele cruza acompanhado.

**2026-08-16** (`T = 2026-08-16T13:56Z`) — top-1 `criada` com `r = 1,44`, **nao cruza**:

| estado | `horas` | `pass` | `media_h` | `n(2d)` | `rec2d` | `r` | cruza |
|---|--:|--:|--:|--:|--:|--:|---|
| `criada` (TOP-1) | 975 | 52 | 18,7 | 22 | 26,9 | 1,44 | nao |
| `contexto_pronto` | 95,5 | 26 | 3,7 | 12 | 5,9 | **1,59** | **SIM** |
| `em_revisao` | 56,2 | 23 | 2,4 | 13 | 4,3 | **1,79** | **SIM** |

**2026-08-18** (`T = 2026-08-18T15:16Z`) — top-1 `criada` com `r = 1,31`, **nao cruza**:

| estado | `horas` | `pass` | `media_h` | `n(2d)` | `rec2d` | `r` | cruza |
|---|--:|--:|--:|--:|--:|--:|---|
| `criada` (TOP-1) | 1339,6 | 64 | 20,9 | 16 | 27,4 | 1,31 | nao |
| `em_conformidade` | 34,4 | 23 | 1,5 | 12 | 2,4 | **1,60** | **SIM** |
| `montando_contexto` | 31,8 | 56 | 0,6 | 10 | 1,9 | **3,17** | **SIM** |
| `reivindicada` | 6,3 | 32 | 0,2 | 9 | 0,4 | **2,00** | **SIM** |

**2026-08-19** (`T = 2026-08-19T03:45Z`) — top-1 `criada` com `r = 1,04`, **nao cruza**:

| estado | `horas` | `pass` | `media_h` | `n(2d)` | `rec2d` | `r` | cruza |
|---|--:|--:|--:|--:|--:|--:|---|
| `criada` (TOP-1) | 1353,2 | 68 | 19,9 | 18 | 20,7 | 1,04 | nao |
| `montando_contexto` | 32,6 | 61 | 0,5 | 13 | 1,5 | **3,00** | **SIM** |
| `reivindicada` | 12 | 37 | 0,3 | 10 | 0,8 | **2,67** | **SIM** |

**2026-08-19 (vivo)** (`T = 2026-08-19T23:21Z`) — top-1 `criada` com `r = 0,77`, **nao cruza**:

| estado | `horas` | `pass` | `media_h` | `n(2d)` | `rec2d` | `r` | cruza |
|---|--:|--:|--:|--:|--:|--:|---|
| `criada` (TOP-1) | 1359,2 | 71 | 19,1 | 18 | 14,8 | 0,77 | nao |
| `bloqueada` | 406,7 | 35 | 11,6 | 12 | 30,4 | **2,62** | **SIM** |
| `reivindicada` | 12,9 | 42 | 0,3 | 15 | 0,6 | **2,00** | **SIM** |

Nos dois pontos em que `criada` cruza, ela cruza **acompanhada**: em 14/ago o conjunto e
`{criada 2,19; resultado_entregue 2,25; contexto_pronto 2,00; reivindicada 2,00}` — e o maior
`r` do ponto **nao e o do top-1**; em 15/ago e
`{criada 1,62; resultado_entregue 2,04; reivindicada 2,00}`, mesmo padrao.

## 5. Resposta ao criterio de morte, na forma pre-registrada

**Pergunta:** o conjunto de estados que cruza o limiar e **identico ao top-1 nos oito pontos**?

| ponto | conjunto que cruza | tamanho | top-1 | `conjunto == {top-1}`? |
|---|---|--:|---|---|
| 2026-08-12 | `{criada}` | 1 | `criada` | **SIM** |
| 2026-08-13 | `{}` (vazio) | 0 | `criada` | NAO |
| 2026-08-14 | `{criada, resultado_entregue, contexto_pronto, reivindicada}` | 4 | `criada` | NAO |
| 2026-08-15 | `{criada, resultado_entregue, reivindicada}` | 3 | `criada` | NAO |
| 2026-08-16 | `{contexto_pronto, em_revisao}` | 2 | `criada` | NAO |
| 2026-08-18 | `{em_conformidade, montando_contexto, reivindicada}` | 3 | `criada` | NAO |
| 2026-08-19 | `{montando_contexto, reivindicada}` | 2 | `criada` | NAO |
| 2026-08-19 (vivo) | `{bloqueada, reivindicada}` | 2 | `criada` | NAO |

**Resposta: NAO — identico em 1 de 8, diferente em 7 de 8.** O criterio de morte **nao
disparou**, e a tarefa nao falhou por ele.

Leitura quantificada, sem interpretacao ainda:

- pontos com conjunto **vazio**: **1** (13/ago) — o alarme fica calado e a varredura tambem;
- pontos em que o **top-1 nao cruza e outro estado cruza**: **4** (16, 18, 19 e 19-vivo/ago);
- pontos em que **so o top-1 cruza**: **1** (12/ago);
- estados **nao-top-1** que cruzam, por ponto: `0 / 0 / 3 / 2 / 2 / 3 / 2 / 2`, **soma 14**;
- estados distintos que o alarme atual nunca olha e que cruzaram ao menos uma vez: **sete** —
  `resultado_entregue`, `contexto_pronto`, `reivindicada`, `em_revisao`, `em_conformidade`,
  `montando_contexto`, `bloqueada`.

`criada` e o top-1 nos **oito** pontos e nao troca de identidade dentro deles (0 trocas). A
troca que `OP-366` mede acontece em `2026-08-22T16:00Z`, **depois** dos oito — conferido aqui,
e nao herdado.

## 6. Controle — e ele NAO separou (papel, secao 4)

Embaralhei **qual `dt` pertence a cada instante de fechamento**, dentro de cada estado,
preservando a marginal dos `dt` e o conjunto de instantes: e o mesmo controle de `RES-T-072`
§7, agora sobre a lista inteira em vez de so o top-1. `k` = quantos estados cruzam naquele
ponto. **30 seeds.**

| ponto | `k` real | `⟨k⟩` shuffle | `σ` | min | max | real acima das 30? |
|---|--:|--:|--:|--:|--:|---|
| 2026-08-12 | 1 | 1,00 | 0,00 | 1 | 1 | nao |
| 2026-08-13 | 0 | 0,00 | 0,00 | 0 | 0 | nao |
| 2026-08-14 | 4 | 1,77 | 1,12 | 0 | 4 | nao |
| 2026-08-15 | 3 | 1,30 | 1,04 | 0 | 4 | nao |
| 2026-08-16 | 2 | 1,20 | 0,95 | 0 | 4 | nao |
| 2026-08-18 | 3 | 1,23 | 0,80 | 0 | 4 | nao |
| 2026-08-19 | 2 | 1,50 | 1,20 | 0 | 4 | nao |
| 2026-08-19 (vivo) | 2 | 1,33 | 0,94 | 0 | 3 | nao |

**Em nenhum dos oito pontos o `k` real fica acima das 30 realizacoes embaralhadas.** O `k`
real esta acima da media em 6 dos 8, mas o maximo embaralhado alcanca ou supera o real em
todos. Distribuicao bruta em `medicao.txt` §4.1 (por exemplo, 14/ago: `k=0` em 4 seeds, `k=1`
em 9, `k=2` em 9, `k=3` em 6, `k=4` em 2).

**Consequencia, e nao a escondo:** pelo criterio do papel secao 4 — *"colapsou em qualquer um:
registre artefato e nao promova"* —, **a MULTIPLICIDADE nao esta sustentada como dependencia
temporal**. O numero de estados que cruzam num ponto e reproduzivel por embaralhamento que
preserva a marginal dos tempos. Registro isso como **artefato** e nao promovo.

⚠️ Com `M = 30` o percentil extremo resolvivel e `1 − 1/30 ≈ p96,7`. Nada aqui sustenta
afirmacao a p99, em nenhuma direcao.

**O que o colapso NAO derruba.** O criterio de morte da tarefa nao e sobre `k` ser maior que
o acaso; e sobre a **identidade** do conjunto contra a identidade do top-1. Que `criada` seja
o top-1 nos oito e que ela **nao cruze** em quatro deles nao e questao de contagem: sao valores
lidos da mesma cadeia congelada que reproduz o ground truth celula a celula, e a comparacao
`r(criada) < 1,5` nos quatro pontos e uma afirmacao sobre uma unica serie, nao sobre uma
multiplicidade. O que o embaralhamento derruba e a leitura *"varios estados estao piorando ao
mesmo tempo"*; o que ele nao toca e *"nesses quatro pontos, o estado que o alarme olha nao
cruza"*.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

**7.1 — Metade das travessias vem de estados cujo `media_horas` esta no piso de resolucao.**
*Esperado:* que os estados que cruzam tivessem esperas comparaveis. *Observado:* 8 das 14
travessias nao-top-1 tem `media_horas <= 1h`, e varias tem `r` inteiro por construcao —
`reivindicada` com `media_h = 0,2` e `rec2d = 0,4` da `r = 2,00` exatamente, em quatro pontos
diferentes; `contexto_pronto` com `0,2 → 0,4` da o mesmo. *Por que e estranho:* `horas()`
arredonda a **uma casa** (`Math.round(ms/HORA*10)/10`), entao o piso e `0,1h` e uma razao entre
dois valores de uma casa proxima do piso pode ser inteiramente ruido de quantizacao — a mesma
familia de defeito que `OP-339` mede com o sinal invertido. *Teste que distingue bug de
fenomeno:* recomputar a varredura com `horas()` a 3 casas e ver quais das 14 sobrevivem — que
e literalmente o que `T-120` fez para outra grandeza. **Nao rodei esse teste**: mudar a
resolucao do instrumento e alterar o instrumento depois de aceitar (papel, secao 10). Vai como
proposta.

**7.2 — Sob a forma MEDIANA, 14 das 17 travessias desaparecem — e uma NOVA aparece.**
`RC-T-072` achado 1 propoe a mediana como forma da grandeza recente. Recomputando `r` com
`mediana_recente_horas` no numerador, **das 17 travessias medidas sob a media, so 3 continuam
acima de 1,5**: `criada` em 14/ago (`2,53`), `criada` em 15/ago (`2,20`) e `bloqueada` em
19/ago-vivo (`2,15`). Das **14 travessias nao-top-1, sobrevive UMA** — `bloqueada`.

E a troca nao e so subtrativa. Medindo `criada` sob as duas formas nos oito pontos
(`medicao.txt` §5.5, tabela completa), os conjuntos de pontos em que o top-1 cruza sao
**diferentes**, nao encaixados:

| forma | pontos em que `criada` cruza |
|---|---|
| media (producao) | 12/ago (1,68), 14/ago (2,19), 15/ago (1,62) |
| mediana | 14/ago (2,53), 15/ago (2,20), **16/ago (1,65)** |

Em 12/ago `criada` cruza sob media (1,68) e **nao** cruza sob mediana (1,49); em 16/ago
acontece o inverso — **nao** cruza sob media (1,44) e **cruza** sob mediana (1,65). Sao tres
pontos em cada forma, com dois em comum: trocar a forma **troca quais instantes acendem**, e
nao apenas quantos.

*Por que e estranho:* a escolha media/mediana nao deveria decidir quais instantes o alarme
acusa, e decide. *Teste que distingue bug de fenomeno:* e o mesmo de `OP-373`, que ja mede que
media e mediana ordenam os sete `W` candidatos de jeito oposto — o padrao aqui e o mesmo com
outro eixo. **Nao toquei na forma nem em `W`** — `OP-371` esta aberta e as Instrucoes do
bundle proibem.

**Limite desta secao, declarado:** a linha "3 das 17" cobre apenas as travessias que existem
**sob a media**. Nao rodei uma varredura completa sob a forma mediana, entao **nao afirmo qual
e o conjunto que cruza por ponto sob a mediana** — `criada` em 16/ago e prova de que existe ao
menos um caso que a media perde e a mediana ve, e a contagem completa exigiria a varredura
inteira, que seria trocar a forma da grandeza depois de aceitar.

**7.3 — Em 14/ago o maior `r` do ponto nao e o do top-1, e em 15/ago tambem nao.** Em 14/ago
`resultado_entregue` tem `r = 2,25` contra `2,19` de `criada`; em 15/ago `resultado_entregue`
tem `2,04` contra `1,62`. *Por que e estranho:* nos dois pontos em que o alarme de producao
**acende**, o texto que ele emite nomeia `criada`, e ha outro estado piorando mais rapido no
mesmo instante. *Teste:* ja esta na secao 4; a distincao entre "maior soma" e "maior razao"
e a propria hipotese, e ela se separa nesses dois pontos.

**7.4 — `bloqueada` em 18/ago tem `n = 0`, e por isso nao e avaliavel.** Com `n(2d) = 0`,
`media_recente_horas` e `null` e `r` e `—`. Nao e "esperou 0h": e **ausencia de medida**, e o
codigo de `retrospectiva.js:196-198` distingue os dois de proposito. Registro porque um leitor
apressado contaria `bloqueada` como "nao cruzou" nos oito pontos, quando em 18/ago ela nao foi
sequer testada.

**7.5 — Em 12 e 13/ago a janela de 2 dias cobre a cadeia INTEIRA.** Nesses dois pontos varios
estados tem `n(2d) == passagens` (por exemplo `montando_contexto` 20 de 20 em 12/ago), porque
o repositorio tinha menos de dois dias de historia. Ali `media_recente_horas == media_horas`
por construcao e `r == 1` exatamente — o que explica a coluna de `1` daqueles dois pontos e o
conjunto vazio de 13/ago. *Por que e estranho:* dois dos oito pontos do criterio de morte sao
regime de aquecimento em que a grandeza recente e, por identidade, a grandeza cumulativa.
*Teste:* ja feito — a coluna `n(2d)` contra `pass` em `medicao.txt` §2 mostra a coincidencia.

## 8. Classificacao, e o que ela nao significa

**Estado de execucao: `passou`. Rigor alcancado: R2.**

`passou` significa **apenas** que a execucao satisfez o criterio pre-registrado: o conjunto que
cruza **nao** foi identico ao top-1 nos oito pontos (foi em 1 de 8). Nao e hipotese provada,
nao e claim confirmado, e nao autoriza mexer em `retrospectiva.js`.

R2 e nao R3 porque o controle obrigatorio **nao separou** (secao 6): a multiplicidade e
reproduzivel por embaralhamento. As tres afirmacoes desta entrega tem forcas diferentes e
declaro cada uma:

| afirmacao | sustentada por | forca |
|---|---|---|
| `criada` e o top-1 nos oito pontos e o alarme so olha para ela | ground truth 48/48 no que cobre + leitura do codigo congelado | **forte** |
| em 4 dos 8 pontos o top-1 nao cruza e ao menos um outro estado cruza | a mesma cadeia congelada, mesma reproducao | **media** — depende do limiar de producao e do piso de `horas()` (7.1) |
| "quatro estados estao piorando ao mesmo tempo" | contagem de travessias | **artefato** — o shuffle nao separou (secao 6) e a mediana mata 14 de 17 (7.2) |

### 8.1 Limite temporal, declarado

A cadeia congelada termina em `2026-08-26T14:05:36.457Z` e cobre 114 tarefas. **Nada nesta
entrega alcanca o fluxo depois dessa data**, e o repositorio hoje tem 161 pastas de tarefa.
Em particular, a troca de top-1 de `OP-366` e tudo que veio depois de 26/ago estao fora.

### 8.2 Custo do parecer bloqueante contra ancestral

`RC-T-072` esta aberto e bloqueante contra `T-072`, e os achados 1 e 2 dele alcancam a
grandeza que esta varredura reusa. **O efeito pratico esta medido, nao suposto**: o achado 1
(forma media x mediana) derruba 14 das 17 travessias e **cria uma que a media nao via**
(`criada` em 16/ago), como a secao 7.2 mostra com numero.

O que isso faz com a secao 5, dito sem extrapolar:

- **o que sobrevive.** `criada` continua sendo o top-1 nos oito pontos sob qualquer forma —
  a ordenacao do top-1 e por `horas` (soma vitalicia), que a forma da janela nao toca. E
  continua havendo ponto em que o top-1 nao cruza: sob mediana, `criada` fica abaixo de 1,5 em
  **5 dos 8** (12, 13, 18, 19 e 19-vivo), contra 5 dos 8 sob media (13, 16, 18, 19, 19-vivo);
- **o que muda.** *Quais* pontos sao esses muda: 12/ago sai do conjunto que acende e 16/ago
  entra;
- **o que eu NAO sei.** Se o conjunto de estados que cruza por ponto, sob mediana, continua
  diferindo de `{top-1}` em 7 de 8. Isso exigiria a varredura completa sob a outra forma, que
  nao rodei (7.2). **Nao afirmo que o criterio de morte teria o mesmo veredito sob mediana** —
  afirmo apenas que ele nao foi avaliado sob ela.

Digo isso agora e nao nas limitacoes.

## 9. O que NAO foi medido

- **nao recalibrei `W`** nem a forma da grandeza. `OP-371` esta aberta e as Instrucoes do
  bundle proibem; `OP-373` mede por que as duas sao uma decisao so;
- **nao rodei a varredura com `horas()` em 3 casas**, que e o teste discriminante de 7.1.
  Mudar a resolucao do instrumento depois de aceitar seria alterar escopo;
- **nao rodei a varredura completa sob a forma MEDIANA.** O que medi sob mediana e (a) as 17
  travessias que existem sob a media e (b) `criada` nos oito pontos. Isso e suficiente para
  dizer que a forma troca quais instantes acendem, e **insuficiente** para dizer qual e o
  conjunto que cruza por ponto sob mediana (7.2, limite declarado);
- **nao medi fora dos oito pontos.** Nenhuma grade complementar, nenhum instante de 20/ago em
  diante. Os oito sao o criterio, e sair deles seria escolher amostra depois de ver resultado;
- **nao propus nem escrevi conserto** em `retrospectiva.js`. A tarefa mede; quem decide o
  conserto e outro papel;
- **nao li a arvore viva de eventos**, nem `research/projecoes/` alem dos sete arquivos
  congelados, nem qualquer coisa fora do bundle;
- **nao afirmo nada sobre o interior** das 34 ferramentas `.js` excluidas nem das cinco
  dependencias estaticas de `retrospectiva.js` declaradas em `Exclusoes`.

## 10. Transferencia — a estrutura abstrata se aplica a outra frente?

**Sim.** A estrutura abstrata e: *um detector chaveado no argmax de uma grandeza A dispara
sobre a serie de uma grandeza B, quando A e B nao coincidem.* Aqui `A = soma vitalicia` e
`B = razao recente`, e elas divergem em 7 dos 8 pontos.

- **frentes candidatas:** (a) `fila-parada`, que ordena `paradas` por horas abertas e reporta
  as 6 primeiras — mesmo padrao de "olhar so o topo de um ranking"; (b) qualquer achado de
  `retrospectiva.js` cujo texto nomeie um item selecionado por `sort(...)[0]`;
- **custo real de testar:** baixo para (a) — o instrumento ja existe e a cadeia congelada ja
  esta neste bundle; a varredura seria a mesma com outra grandeza no lugar de `r`;
- **risco de falsa analogia:** alto. `paradas` e `espera_por_estado` correm sobre populacoes
  **disjuntas** (`OP-223`), e `fila-parada` nao tem razao nenhuma — o gatilho dele e contagem
  absoluta com corte em horas. O argumento "argmax errado" nao transporta automaticamente para
  um gatilho que nao usa argmax.

Transferencia gera hipotese, nao prova. Vai como proposta.

## 11. Preflight

`npm run research:preflight` rodado ao final desta rodada. **FALHOU, e nao por nada que esta
rodada escreveu:**

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a
        ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Conferido por `git status --porcelain`: os unicos caminhos que esta rodada tocou sao
`research/tarefas/T-105/` (bundle, eventos, manifesto de montagem e outbox). Nem
`research/evidencias/` nem `research/migracao/propriedade.md` foram escritos por mim.

**Nao abro oportunidade nova**, porque o erro ja esta registrado: `OP-007` (*"C-020 confirmado
no registro sem evidencia que sustente"*), `OP-018` (*"3 entidades com parecer bloqueante
aberto: C-020, C-043, C-097"*) e `OP-627` (*"preparar C-020 colide com RC-C-020 achado 2"*)
cobrem exatamente esta entidade. Abrir uma quarta seria duplicata. Registro aqui, na saida,
como `DESPERTAR.md` §6 manda, e **nao conserto o que nao e meu nesta rodada**.

O aviso sobre `propriedade.md` e igualmente anterior a esta rodada: o arquivo entrou no bundle
por leitura, congelado por `sha256`, e nao foi escrito.
