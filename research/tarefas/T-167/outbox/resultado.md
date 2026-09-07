---
id: T-167-resultado
tipo_documento: operacao.execucao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-167
papel: agente-cientifico
ator: agente-2
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# T-167 — a maquina de estados da oportunidade tem entrada em `em_tarefa` e nenhuma saida

**Estado de execucao: `passou`. Rigor alcancado: R2.** `passou` significa apenas que a
execucao satisfez o criterio pre-registrado — nao e hipotese provada nem claim confirmado.
Quem julga merito e o `revisor-critico`; quem integra e o `revisor-integrador`.

**Nenhum dos quatro criterios de morte disparou.** O criterio 1 nao disparou porque `orfas`
deu **16** pela reproducao estrita (`>= 10`) e **nenhuma** das listadas tem tarefa vinculada
em estado nao terminal. Os tres refutadores do criterio 2 foram procurados por experimento e
por varredura e **nenhum apareceu**. O criterio 3 nao disparou porque este documento **nao
escolhe** estado nenhum: a secao 7 e dossie, nao decisao. O criterio 4 nao disparou porque
`OP-626`, `OP-632`, `RC-T-159-r2` e `T-161` **nao foram lidos, nao foram congelados e nao
foram tocados** — `OP-626` aparece so como um id dentro de contagens agregadas, do mesmo jeito
que qualquer outra das 653 oportunidades.

**Achado que muda o numero central, e para cima:** as nove oportunidades que `OP-651` deixou
`sem classificar` **nao** sao anteriores a convencao de vinculo. Elas seguem a convencao, e o
carimbo esta la, escrito a mao com **negrito** — `Encaminhada para **\`T-012\`**`. A regex do
caminho B do gerador nao tolera os dois asteriscos. Com o grifo tolerado, o alcance vai a
**29 de 29** e as orfas passam de **16 para 25**.

## 0. Pre-registro, congelado antes de medir

**Escrito dentro de `montando_contexto`, em 2026-09-07, ANTES de qualquer medicao desta
tarefa.** O `sha256` desta secao, calculado sobre o arquivo no instante do congelamento, vai
no motivo da transicao `montando_contexto -> contexto_pronto`, que e evento append-only da
cadeia de `research/tarefas/T-167/eventos/`. Quem quiser conferir que o criterio nao foi
escrito depois do resultado compara os dois.

> **Como conferir, ja que este arquivo cresceu depois.** O pino do evento 4 e
> `1a78ad0f1bf30a28c7b54f6b1ddfe035053d4a7f7d9aa17b3732f50fdc789e58`, 4273 bytes, e cobre o
> arquivo **como ele estava no congelamento**, quando so tinha esta secao 0. A copia
> byte-identica daquele arquivo esta em `outbox/tabelas/pre-registro-congelado.txt`, e o
> `sha256` dela **confere com o pino** (conferido por comando em 2026-09-07T16:13Z). O texto
> abaixo e o mesmo texto daquela copia; a copia e que autentica, nao esta reproducao.

### Hipotese

**Se** a maquina de estados da oportunidade (`aberta -> aceita -> em_tarefa -> encerrada`,
secao 5 de `research/governanca/protocolos/oportunidades.md`) tem entrada automatica em
`em_tarefa` e nenhuma saida automatica, **entao** o acervo acumula um residuo mensuravel de
oportunidades `em_tarefa` cuja unica tarefa vinculada ja esta em estado terminal de
`tarefas.js` (`concluida`, `falhou`, `cancelada`), **porque** nenhum caminho de codigo le o
desfecho da tarefa derivada para escrever o campo `estado` da oportunidade de origem.

### Predicoes, uma por peca

| # | teste | predicao pre-registrada |
|---|---|---|
| 1 | medidor proprio, escrito do zero, sobre o acervo em disco | `orfas >= 10`, e nenhuma das orfas listadas em `OP-651` com tarefa vinculada em estado NAO terminal |
| 2 | portao `PROJECTION_MISMATCH` (`tarefas.js:966`) sobre TODAS as tarefas | zero divergencias entre `tarefa.md` e a reducao dos eventos; se houver divergencia numa tarefa citada por alguma orfa, o rotulo daquela linha cai |
| 3 | varredura simetrica: oportunidades `encerrada` com tarefa vinculada viva | numero desconhecido; sem predicao de valor, so de existencia do defeito simetrico |
| 4 | terceiro caminho de vinculo para as 9 `sem_vinculo` | ou existe um sinal de vinculo fora dos dois caminhos do gerador e fora do campo `oportunidade:` dos eventos, ou se declara que nao ha |
| 5 | guarda de duplicata de `planejar.triar` | o id da OP nunca esta no titulo da tarefa por construcao, logo `estado: em_tarefa` e hoje o unico freio contra recriacao |

### Criterio de sucesso

A entrega **passa** se as cinco pecas forem medidas por comando proprio, com hora carimbada,
e se cada numero publicado nomear o comando que o gerou.

### Criterio de morte, herdado verbatim do contrato

Os quatro criterios do campo `criterio_de_morte` de `research/tarefas/T-167/tarefa.md` valem
sem alteracao. Os criterios 1 e 2 sao medicao; os criterios 3 e 4 sao portao de conduta sobre
a entrega, e nao medicao.

### Rigor pretendido

**R2** — medicao reproduzivel por artefato versionado na outbox, sobre acervo vivo, com o
limite de que o acervo se move entre execucoes e por isso cada numero sai com hora.

## 1. Instrumentos e ambiente

| artefato | o que faz |
|---|---|
| `outbox/codigo/medir-orfas.js` | medidor independente: estado de tarefa REDUZIDO DOS EVENTOS, front matter por `parseMarkdownFile`, portao `PROJECTION_MISMATCH` rodado por `readTask` em cada tarefa |
| `outbox/codigo/medir-orfas-v2.js` | peca 4: o terceiro caminho de vinculo (B2 e D) e o alcance que ele acrescenta |
| `outbox/codigo/medir-simetrica.js` | peca 3: a varredura simetrica, com o ALCANCE medido a parte da contagem |
| `outbox/codigo/procurar-refutadores.js` | criterio 2: varredura mecanica pelos tres refutadores |
| `outbox/codigo/sonda-transicao-terminal.js` | criterio 2, refutadores (a) e (b) por EXPERIMENTO, em raiz temporaria fora do repositorio |
| `outbox/codigo/medir-guarda-duplicata.js` | peca 5: a guarda de `planejar.triar` reimplementada do fonte e aplicada ao acervo |

Cada tabela em `outbox/tabelas/*.json` carrega o proprio `medido_em`. **Todo numero desta
entrega vem de um desses arquivos**, e a hora citada e a do JSON, nao a da redacao.

**`npm run research:preflight` esta quebrado, e nao conta para nada aqui.**
`node research/ferramentas/validar.js` (o que o script npm executa), rodado por
`procurar-refutadores.js` em 2026-09-07T16:11Z, sai com `exit 1`, 4 linhas, **1 erro**:
`research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`
— `OP-636`, de outro ator, nao consertado por mim. Mais dois avisos de digest fora do
protocolo (`research/migracao/propriedade.md` e um parecer). **Zero** das 4 linhas fala do par
oportunidade/tarefa. O detalhe esta em `outbox/tabelas/refutadores-R1.json`.

## 2. Peca 1 — reproducao por caminho proprio

`outbox/tabelas/medicao-R1.json` (**2026-09-07T16:06:35Z**, 626 ms) e
`outbox/tabelas/medicao-R2.json` (**2026-09-07T16:12:55Z**):

| grandeza | R1 (16:06:35Z) | R2 (16:12:55Z) |
|---|---:|---:|
| oportunidades no acervo | 653 | 653 |
| `encerrada` | 389 | 389 |
| `aceita` | 132 | 132 |
| `aberta` | 72 | 72 |
| `recusada` | 31 | 31 |
| `em_tarefa` | 29 | 29 |
| tarefas lidas | 167 | 167 |
| **orfas** | **16** | **16** |
| vivas | 4 | 4 |
| vinculo quebrado | 0 | 0 |
| sem vinculo por A ou B | 9 | 9 |

**As 16 orfas, com o estado da tarefa REDUZIDO DOS EVENTOS** (`medicao-R1.json`, campo
`orfas`): `OP-004 T-013:concluida`, `OP-018 T-032:falhou`, `OP-024 T-042:concluida`,
`OP-031 T-043:concluida`, `OP-032 T-044:concluida`, `OP-053 T-045:concluida`,
`OP-054 T-046:concluida`, `OP-056 T-048:concluida`, `OP-057 T-049:concluida`,
`OP-085 T-050:concluida`, `OP-119 T-054:concluida`, `OP-121 T-055:concluida`,
`OP-564 T-146:concluida`, `OP-591 T-148:concluida`, `OP-602 T-151:concluida`,
`OP-626 T-159:concluida`.

**Criterio de morte 1: NAO dispara.** `16 >= 10`, e as 16 tem, todas, tarefa vinculada em
estado terminal — nenhuma em estado nao terminal. As 15 que `OP-651` listou estao integralmente
contidas nestas 16; a decima sexta e `OP-591`, que o proprio planejador ja tinha registrado.

**Concordancia com o gerador de `OP-651`, na mesma janela de relogio.**
`node research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`, rodado por mim as
**16:12:54Z** (`outbox/tabelas/gerador-op651-R1.json`), devolve os MESMOS numeros: 653, 389
`encerrada`, 132 `aceita`, 72 `aberta`, 31 `recusada`, 29 `em_tarefa`, 167 tarefas, 16 orfas,
4 vivas, 9 sem vinculo, 0 vinculo quebrado. Os dois medidores sao independentes na leitura do
estado da tarefa (eventos x projecao) e no parser de front matter, e concordam.

**O acervo se moveu, e o movimento e informacao.** Onde `OP-651` mediu `28 em_tarefa / 3
vivas` e o planejador `28 / 3`, eu meco `29 / 4`. A diferenca e **`OP-651` ela mesma**: a
triagem a levou a `em_tarefa` e ela aponta para `T-167`, que estava `executando` durante a
medicao. `aberta` caiu de 73 (segunda leitura do planejador) para 72. As grandezas que carregam
a decisao — 389 `encerrada` e as 16 orfas — nao mudaram.

## 3. Peca 2 — o portao `PROJECTION_MISMATCH`, que era a peca que podia derrubar o numero

`medir-orfas.js` chama `readTask(root, id)` — a funcao que **contem** a linha 966 — para cada
tarefa, e captura a excecao. Nao e reimplementacao do portao: e o portao.

| grandeza | valor | fonte |
|---|---:|---|
| tarefas conferidas | 167 | `medicao-R1.json`, `peca_2_projection_mismatch.tarefas_conferidas` |
| divergencias `PROJECTION_MISMATCH` | **0** | mesmo campo, `divergencias` |
| tarefas sem cadeia de eventos reduzivel | **0** | mesmo campo, `tarefas_sem_cadeia_reduzivel` |

Repetido as 16:12:55Z (`medicao-R2.json`): **0** de novo.

**Consequencia.** A ressalva que `OP-651` declarou — *"o estado da tarefa foi lido da projecao
`tarefa.md`, nao reduzido dos eventos"* — cai: nesta janela as duas leituras coincidem em
todas as 167 tarefas, e a contagem de orfas nao se apoia num rotulo nao conferido. Esta era a
peca com poder de derrubar o numero, e ela **nao** o derrubou.

## 4. Peca 4 — o terceiro caminho existe, e o numero central sobe

**Como foi achado: lendo os nove documentos congelados no bundle, nao adivinhando.**

O primeiro caminho que tentei foi o obvio — mencao do id da OP em qualquer lugar da pasta da
tarefa — e ele **falha por ruido**, o que fica registrado porque foi medido:
`medicao-R1.json`, `peca_4_terceiro_caminho`, propoe para `OP-007` as candidatas `T-105`,
`T-109` e `T-124`. A leitura do documento mostra que a tarefa de origem e **`T-009`**. Mencao
nao e origem, e este caminho teria produzido vinculo falso — a mesma razao pela qual o zelador
descartou o campo `oportunidade:` dos eventos.

**O que a leitura mostrou.** Todos os nove documentos carregam o carimbo de encaminhamento na
propria secao `## Decisao`, com grifo:

| documento | linha | texto |
|---|---:|---|
| `OP-003` | 61 | `Encaminhada para **\`T-012\`**` |
| `OP-007` | 83 | `Encaminhada para **\`T-009\`**` |
| `OP-008` | 69 | `Encaminhada para **\`T-010\`**` |
| `OP-009` | 61 | `Encaminhada para **\`T-011\`**` |
| `OP-010` | 96 | `Encaminhada para **\`T-008\`**` |
| `OP-011` | 85 | `Encaminhada para **\`T-014\`**` |
| `OP-012` | 64 | `Encaminhada para **\`T-015\`**` |
| `OP-015` | 65 | `Encaminhada para **\`T-008\`**` |
| `OP-105` | — | `**Tarefa derivada: \`T-052\`**`, e a linha 5 do `.log.md`: `aceita -> em_tarefa: T-052 criada por ordem direta do dono` |

Numeros de linha por `grep -n "ncaminhada para\|ncaminhado para"` sobre as copias congeladas em
`research/tarefas/T-167/bundle/arquivos/research/oportunidades/`, em 2026-09-07T16:07Z.

**Por que o gerador nao os ve.** O caminho B dele e
`/[Ee]ncaminhada para\s*\`?(T-\d{3,})\`?/`: depois de `\s*` ele aceita no maximo uma crase, e
o que vem a seguir sao **dois asteriscos**. Nao e convencao ausente — e tolerancia de markup
ausente. `OP-105` acrescenta uma segunda redacao (`Tarefa derivada:`) que o padrao tambem nao
preve.

**O que muda quando o instrumento tolera o grifo** (`outbox/tabelas/vinculo-v2-R1.json`,
**2026-09-07T16:08:21Z**):

| grandeza | so A e B | com B2 e D |
|---|---:|---:|
| `em_tarefa` alcancadas por algum caminho | 20 de 29 | **29 de 29** |
| recuperadas pelo caminho novo | — | **9** |
| **orfas** | **16** | **25** |
| vivas | 4 | 4 |
| sem vinculo | 9 | **0** |

Das nove recuperadas, **nove** vieram por B2 (o grifo) e **zero** precisaram de D (o
`.log.md`) — campo `recuperadas`, sublistas `so_por_B2` e `so_por_D`. As nove sao todas orfas:
`OP-003 T-012`, `OP-007 T-009`, `OP-008 T-010`, `OP-009 T-011`, `OP-010 T-008`,
`OP-011 T-014`, `OP-012 T-015`, `OP-015 T-008`, `OP-105 T-052` — todas `concluida`.

**Limite declarado:** B2 e D nao foram validados fora das nove; sobre as 20 que A ou B ja
alcancavam eles nao acrescentaram nem removeram nada, o que e consistente mas nao e prova de
que nao produzem falso positivo em outro acervo.

## 5. Peca 3 — a varredura simetrica, e por que o zero dela nao e um zero

`outbox/tabelas/simetrica-R1.json`, **2026-09-07T16:09:06Z**, 554 ms:

| grandeza | valor |
|---|---:|
| `encerrada` no acervo | 389 |
| com vinculo recuperavel por A, B, B2 ou D | **3** |
| entre essas, com tarefa ainda VIVA | **0** |
| que mencionam algum `T-NNN` em algum lugar | 368 |
| que mencionam `T-NNN` e mesmo assim nao sao vinculaveis | 365 |

As tres alcancadas: `OP-019 -> T-034:concluida`, `OP-055 -> T-047:concluida`,
`OP-111 -> T-057:concluida`. Nenhuma com tarefa viva.

**O numero que carrega esta peca e o alcance, e nao a contagem.** O instrumento chega a
**3 de 389**. O `0` de defeitos simetricos vale sobre esses 3, e sobre mais nada: para as
outras 386 a resposta correta e *"nao ha instrumento"*, e nao *"nao ha defeito"*. A explicacao
mais economica para o alcance baixo — e ela **nao foi testada**, fica como hipotese — e que a
maioria das 389 nunca passou por `em_tarefa`: `oportunidades.js encerrar` aceita fechar a
partir de qualquer estado, e nao existe carimbo de encaminhamento em oportunidade que nunca
virou tarefa.

## 6. Peca 5 — a guarda de duplicata: o achado do planejador PROCEDE, e e pior do que ele disse

`outbox/tabelas/guarda-duplicata-R1.json`, **2026-09-07T16:12:43Z**, e
`medicao-R1.json`, `peca_5_guarda_de_duplicata`:

| grandeza | valor |
|---|---:|
| titulos de tarefa lidos | 167 |
| titulos que contem algum `OP-NNN` | **18** |
| desses 18, quantos citam a PROPRIA oportunidade de origem da tarefa | **0** |
| oportunidades `em_tarefa` conferidas | 29 |
| quantas teriam o proprio id no titulo que `planejar.criar` produziria hoje | **0** |
| para quantas a guarda dispararia | **2** |
| para quantas a guarda dispararia APONTANDO A TAREFA CERTA | **0** |

**O mecanismo, conferido no fonte.** `triar` faz
`tarefas.find((t) => new RegExp(\`\\b${op.id}\\b\`).test(String(t.titulo || "")))`, e o titulo
vem de `tituloDeTarefa(op.titulo)` com
`titulo: (parsed.body.match(/^#\s+\S+\s+—\s+(.+)$/m) || [])[1]` — o texto **depois** do
travessao do `# OP-NNN — <titulo>`. O id fica a esquerda do travessao e nunca entra.
`tituloDeTarefa` so trunca em 120 caracteres; nao acrescenta nada.

**Os dois disparos sao acidentes, e apontam para a tarefa errada:** `OP-053` casaria com o
titulo de `T-058` (a origem real e `T-045`) e `OP-591` com o de `T-149` (a origem real e
`T-148`). Ou seja, a guarda hoje e **cega para o caso que deveria barrar e falsa-positiva para
dois casos que nao deveria**. Dos 18 titulos com `OP-NNN`, 15 sao a mesma citacao `OP-016` nos
lotes de migracao.

**Consequencia, e ela e ordem de operacoes e nao preferencia:** confirmado que `estado:
em_tarefa` e hoje o unico freio efetivo contra recriacao da mesma tarefa pelo planejador. **Um
desfecho que devolva a oportunidade orfa a `aceita` ou a `aberta` a torna candidata de novo, e
a guarda nao a barra em 29 de 29 casos.**

## 7. Dossie de decisao — as tres perguntas de norma, SEM escolher nenhuma

**Esta secao instrui a decisao e nao a toma.** Escolher aqui e o criterio de morte 3.

### 7.1 Qual estado e o certo para uma oportunidade cuja tarefa terminou sem resolve-la

O passivo, medido em 2026-09-07T16:08:21Z (`vinculo-v2-R1.json` mais `criado_em` lido dos
documentos): **25 orfas**, sendo **24** com tarefa `concluida` e **1** com tarefa `falhou`
(`OP-018 -> T-032`). Por mes de criacao: **21 de agosto** (2026-08-10 a 2026-08-16) e
**4 de setembro** (`OP-564` 09-01, `OP-591` 09-04, `OP-602` 09-04, `OP-626` 09-06).

| opcao | documentos que move hoje | onde a norma muda | custo de codigo | o que ela custa |
|---|---:|---|---|---|
| `encerrada` | 25 | nenhum (estado ja existe) | zero | colide com o schema: `research/schemas/oportunidade.schema.md` diz que *"`estado: encerrada` exige apontar o artefato que a resolveu"*, e para a subfaixa em que nada resolveu nao ha artefato a apontar. Para `OP-018` (tarefa `falhou`) e afirmacao falsa |
| `aceita` | 25 | secao 5 do protocolo (ganha aresta de volta) | zero | perde o registro de que ja teve tarefa, e **reabre o laco de recriacao**: guarda cega em 29 de 29 (secao 6) |
| `aberta` | 25 | secao 5 (aresta de volta) | zero | perde tambem a decisao do planejador; mesmo laco de recriacao |
| estado novo (ex.: `sem_desfecho`) | 25 | secao 5 do protocolo, **e** o schema | 4 pontos: `oportunidades.js` `STATES` (linha 47), `validar.js` `OPPORTUNITY_STATES` (linha 252), a ordem de coluna do painel (`painel/quadro.js`) e o schema | e o unico que nao mente nem reabre o laco, e o unico que muda a lista de estados |
| nao mover estado; so uma varredura que reclame | **0** | nenhum | um medidor mais o ponto onde ele e renderizado | nao resolve o rotulo errado que a triagem seguinte le; e o que `retrospectiva.js` ja faz hoje para 2 documentos |

**Restricao de ordem, medida e nao opinada:** as opcoes `aceita` e `aberta` so ficam seguras
**depois** que a guarda de duplicata parar de ser cega. Isso e consequencia da secao 6, nao
preferencia minha.

**A subfaixa que nenhuma opcao unica cobre bem:** tarefa `falhou` e tarefa `cancelada` nao sao
o mesmo caso de `concluida`. Hoje ha **1** orfa de `falhou` e **0** de `cancelada` (a unica
`cancelada` do acervo, `T-001`, pertence a `OP-577`, que tambem aponta para `T-158` viva e por
isso **nao** e orfa).

### 7.2 Quem deveria mover

| gancho | alcance hoje | o que ele custa |
|---|---|---|
| `revisor-integrador` ao concluir | precisa do vinculo OP->tarefa: **20 de 29** por A ou B, **29 de 29** com B2/D (secao 4) | ato humano num ponto que ja existe; nao acopla ferramentas |
| portao na transicao terminal de `tarefas.js` | idem | **hoje `tarefas.js` nao escreve uma linha em `research/oportunidades/`**: so le, e so a oportunidade CAUSADORA DE BLOQUEIO (`estadoDaOportunidade` linha 349, `bloqueiosAbertos` 366, `oportunidadeDoUltimoBloqueio` 381). Fazer a maquina de tarefas escrever na fila de oportunidades e acoplamento novo |
| varredura de `retrospectiva.js` com o filtro `retrospectiva:` retirado | com o filtro, alcanca **2** documentos do acervo; sem ele, alcancaria 29 pelo caminho `corpo.includes(o.id)` | esse caminho e o **ruidoso**: e o mesmo que propos `T-105/T-109/T-124` para `OP-007`, cuja origem e `T-009` (secao 4). Retirar o filtro sem trocar o vinculo troca "nao mede" por "mede errado" |

### 7.3 O que fazer com o passivo ja formado

25 documentos, 21 de agosto e 4 de setembro. `research/ferramentas/planejar.js:248` registra
que retroativo obrigatorio ja mordeu este repositorio duas vezes (`OP-019`, `OP-028`). As
saidas conhecidas — corrigir todas, corrigir so as de setembro, corrigir nenhuma e so parar a
hemorragia daqui para frente — **nao sao escolhidas aqui**.

## 8. Especificacao do conserto, NAO aplicada

Texto, e nada aplicado. Nenhum arquivo fora de `research/tarefas/T-167/` foi tocado.

### 8.1 Conserto zero, e ele e independente da decisao de norma

**A regex de vinculo do gerador esta cega para grifo.** Trocar
`/[Ee]ncaminhada para\s*\`?(T-\d{3,})\`?/` por algo que tolere `**`, `_` e a redacao
`Tarefa derivada:` leva o alcance de 20/29 para 29/29 **sem tocar em norma nenhuma**. Qualquer
gancho que a decisao 7.2 escolha depende desse vinculo, entao este conserto vem antes dos
outros. O regex medido nesta tarefa esta em `outbox/codigo/medir-orfas-v2.js`, constante
`RE_B2`.

### 8.2 O gancho, e o que acontece com `falhou` e `cancelada`

Descrevo o formato, nao a escolha (a escolha e 7.1/7.2):

- **`concluida`** — a tarefa respondeu. O desfecho da OP depende da decisao 7.1;
- **`falhou`** — duas subfaixas que a maquina ja distingue e que um conserto **nao pode
  tratar junto**: `tarefas.js` exige, ao falhar, `--por-criterio-de-morte` **ou**
  `--oportunidade OP-NNN` (`FALHA_SEM_RASTRO`, linhas 1215 e 1217). Falha *pelo criterio de
  morte* e resultado — a pergunta foi respondida com "nao". Falha *com oportunidade nova* e
  achado que voltou para a fila, e ali a OP de origem quase certamente **nao** deve fechar;
- **`cancelada`** — a tarefa nunca respondeu nada. Fechar a OP de origem por cancelamento
  seria a afirmacao mais fraca das tres.

### 8.3 Um teste que falharia hoje

Existe e ja esta escrito: `outbox/codigo/sonda-transicao-terminal.js`. Ele monta uma raiz
temporaria com uma OP `em_tarefa` e uma tarefa que a cita, leva a tarefa a um estado terminal
e compara o `sha256` do documento da OP antes e depois. **Hoje ele registra
`documento_mudou: false`.** Um conserto que instale a saida da maquina de estados faz esse
campo virar `true` e o `estado_da_op_depois` deixar de ser `em_tarefa`. Invertido — asserir
`documento_mudou === true` — o mesmo script e o teste de regressao que falha hoje e passa
depois.

## 9. Criterio de morte 2 — os tres refutadores foram procurados, e nenhum apareceu

### 9.1 Refutador (a): escrita automatica do `estado` da OP de origem na transicao terminal

**NAO encontrado.** Duas evidencias independentes:

1. **Experimento** (`outbox/tabelas/sonda-terminal-R1.json`, **2026-09-07T16:11:31Z**, 74 ms).
   Raiz temporaria em `os.tmpdir()`, nada escrito no repositorio. `OP-900` em `em_tarefa` com
   carimbo para `T-900`; tarefa criada por `createTask` com a linha `Oportunidade de origem`;
   aresta `criada -> cancelada` (terminal, `NEXT.criada.add("cancelada")`). Resultado:
   `sha256` da OP **antes** `2f5e08118106000a9768db705c4d21892881d67cd22d1801f58fade7eefbd5cd`,
   **depois** o mesmo valor, `documento_mudou: false`, `estado_da_op_depois: "em_tarefa"`;
2. **Observacao no acervo**: 25 oportunidades cuja tarefa ja chegou a `concluida` (24) ou
   `falhou` (1) e que continuam `em_tarefa` (secao 4). Se houvesse escrita automatica nessas
   duas arestas, essas 25 nao existiriam.

**Limitacao do instrumento estatico, declarada porque ela e real.**
`procurar-refutadores.js` varreu 447 arquivos `.js` e 2275 chamadas de escrita, e a janela
textual de 3 linhas **nao** pega `planejar.marcarEmTarefa`, que escreve num documento de
oportunidade com o caminho vindo de `op.caminho` — sem a string `oportunidades` por perto.
Falso negativo conhecido, e e exatamente por isso que a sonda comportamental existe. O que a
varredura estatica encontra em codigo de producao (fora de `bundle/`, worktrees e testes) sao
duas escritas: `oportunidades.js:267-268`, que grava a **projecao** `fila-oportunidades.md`, e
`revisao-critica.js:232`, que grava **parecer**.

### 9.2 Refutador (b): portao que exija a escrita antes da transicao terminal

**NAO encontrado.** A mesma sonda: `transicao_terminal_aceita: true`, `recusa: null`,
`estado_final_da_tarefa: "cancelada"` — a transicao terminal foi aceita com a oportunidade de
origem ainda `em_tarefa`.

Mecanicamente (`refutadores-R1.json`, `refutador_b_portao`): `tarefas.js` tem **73**
lancamentos de `taskError`; **22** citam oportunidade numa janela de 12 linhas; **6** citam
tambem estado terminal. Lidos um a um, os 6 sao `SEPARACAO_VIOLADA@846` e
`QUORUM_INSUFICIENTE@852` (separacao de atores), `REASON_REQUIRED@1142` (motivo obrigatorio),
`FALHA_SEM_RASTRO@1215` e `@1217`, e `PARECER_BLOQUEANTE_ABERTO@1246`. **Nenhum le o `estado`
da oportunidade de ORIGEM.**

**O quase-portao, e vale registrar porque e o mais perto que a maquina chega:**
`FALHA_SEM_RASTRO` exige, para falhar uma tarefa, `--por-criterio-de-morte` **ou**
`--oportunidade OP-NNN`. Mas a oportunidade que ele exige e uma **nova**, que devolve o achado
a fila — nao a de origem, e ele nao le o estado de nenhuma das duas.

### 9.3 Refutador (c): varredura de alcance geral que falhe por causa do par

**NAO encontrado.** `node research/ferramentas/validar.js` em 2026-09-07T16:11Z: `exit 1`, 4
linhas, 1 erro (`C-020`, `OP-636`, de outro ator) e 2 avisos de digest. O campo
`linhas_sobre_o_par_oportunidade_x_tarefa` do JSON vem **vazio**.

`despertar.js` — a outra varredura de alcance geral — le estado de oportunidade em quatro
lugares, e nenhum e a de origem: linhas 84 e 569 filtram `estado: aberta` (sugestao e
congelamento de `OP-378`), e as linhas 650-661 (`causaDoBloqueio`, `porqueDaBloqueada`, com
`ESTADOS_DE_BLOQUEIO_CAIDO`) tratam da oportunidade **causadora de bloqueio**. Lido nas copias
congeladas do bundle.

`retrospectiva.js` `medirNaoAplicado` (linhas 969-1009) reconhece o sintoma, mas: filtra por
`origem` comecando em `retrospectiva:` (constante `MARCA`, linha 782; limite declarado nas
linhas 866-870) e o que produz e **prosa** — o proprio teste do repositorio
(`research/testes/operacao.test.js`, linhas 2476-2512) afirma sobre `r.itens[0].situacao`, um
texto, e nao sobre transicao de estado nem portao. Nao transiciona, nao falha, nao entra em
fila.

## 10. O que eu NAO conferi, e nao estou afirmando

- **nao rodei `npm test`** nem a suite `research/testes/`; nada aqui afirma que a suite passa
  ou falha;
- **nao li `research/testes/operacao.test.js` inteiro** (379538 B): li as linhas 2476-2512,
  e so sobre elas afirmo;
- **nao li `OP-626`, `OP-632`, `RC-T-159-r2` nem `T-161`**, de proposito (criterio de morte 4).
  `OP-626` aparece nesta entrega apenas como um id dentro de contagens agregadas;
- **nao validei B2 e D fora das nove `sem_vinculo`.** Eles nao mudaram nenhuma das 20 linhas
  que A ou B ja alcancavam, o que e consistente, mas nao prova ausencia de falso positivo;
- **nao testei a hipotese** de que as 386 `encerrada` inalcancaveis nunca passaram por
  `em_tarefa`; e a explicacao mais economica do alcance de 3/389, e fica como hipotese;
- **nao sondei as arestas `-> concluida` e `-> falhou`** com a sonda temporaria (exigem bundle
  e lease). Para elas a evidencia e observacional: 24 e 1 instancias reais no acervo;
- **nao investiguei o duplo encaminhamento de `OP-577`** (`T-001` e `T-158` no mesmo dia), que
  `OP-651` deixou anotado como nao medido;
- **nao afirmo nada sobre o interior** de `metadata.js`, `papeis.js`, `lease.js`,
  `historico.js`, `evidencia.js`, `labs.js`, `artefatos-aposentados.js`, `propriedade.js` nem
  `montar-contexto.js`, todos declarados em `Exclusoes` do manifesto de montagem;
- **nao decidi** nenhuma das tres perguntas de norma, **nao apliquei** conserto nenhum, **nao
  movi** o campo `estado` de oportunidade nenhuma, **nao promovi claim** e **nao classifiquei**
  nada.

## 11. A estrutura abstrata se aplica a outra frente?

**Sim.** A estrutura e: *maquina de estados com entrada automatizada e saida manual, cujo
vinculo entre as duas pontas so existe como texto em prosa*. Duas frentes candidatas, ja
visiveis neste repositorio e **nao medidas** por mim:

1. **`OP-477`**, que `OP-651` cita como vizinha de mesma forma: a faixa de zelador sem
   transicao terminal. Custo de testar: baixo — mesmo molde de medidor, outro diretorio;
2. **a propria relacao parecer/tarefa**: `revisao-critica.js` escreve `estado: aberta` e o
   fechamento e ato humano (`resolver`/`retirar`), e o vinculo parecer->tarefa tambem e
   textual (o `alvo` no nome do arquivo).

**Risco de falsa analogia, declarado:** as tres tem forma igual e consequencias diferentes.
Aqui o rotulo errado engana a triagem seguinte; em parecer bloqueante o rotulo errado trava
uma tarefa. Transferencia gera hipotese, nao prova.
