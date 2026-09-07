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
que qualquer outra das **654** oportunidades que o acervo tinha as 16:51:05Z.

**Achado que muda o numero central, e para cima:** as nove oportunidades que `OP-651` deixou
`sem classificar` **nao** sao anteriores a convencao de vinculo. Elas seguem a convencao, e o
carimbo esta la, escrito a mao com **negrito** — `Encaminhada para **\`T-012\`**`. A regex do
caminho B do gerador nao tolera os dois asteriscos. Com o grifo tolerado, o alcance vai a
**29 de 29** e as orfas passam de **16 para 25**.

## Rodada 2 — o que esta entrega foi devolvida para consertar

Esta e a **segunda** entrega. A primeira teve o merito aprovado com ressalvas por `agente-1`
(evento `000009`) e foi depois **devolvida por defeito formal** por `agente-3` (evento
`000010`), pelos mesmos tres defeitos, conferidos por caminho proprio dele. Os tres eram
**textuais**; nenhum derrubou numero central nenhum, e nenhum criterio de morte disparou nas
duas rodadas. Fica registrado aqui, e nao so no evento, porque quem le este documento tem de
saber o que nele ja esteve errado.

| parecer | o defeito da rodada 1 | o que mudou nesta rodada |
|---|---|---|
| `RC-T-167` (maior) | o **caminho D** do instrumento produziu um vinculo **falso** — `vinculo-v2-R1.json` publicou `OP-651 -> T-159`, e `T-159` nao e a tarefa derivada de `OP-651`, e sim a tarefa em cujo fechamento ela nasceu. E o limite declarado na secao 4 (*"sobre as 20 ... nao acrescentaram nem removeram nada"*) era falso, refutado pela tabela da propria entrega | **D saiu do instrumento**, de `medir-orfas-v2.js`, da secao 4, da secao 5, da secao 7.2 e da proposta 1. O falso positivo esta nomeado na secao 4 e reproduzido por comando proprio. Os 25 e o `sem_vinculo: 0` foram **remedidos so com B2** e nao mudaram |
| `RC-T-167-r2` (maior) | *"a unica `cancelada` do acervo, `T-001`"* (secao 7.1) — afirmacao sobre o repositorio que o repositorio contradiz | o escopo do parentese virou o escopo que a medicao sustenta, e as contagens do acervo inteiro foram **medidas por comando novo** (`medir-estados-acervo.js`) e publicadas na secao 7.1 |
| `RC-T-167-r3` (menor) | a reproducao da secao 0 se declarava *"o mesmo texto daquela copia"* e era abreviada em 17 linhas | as 17 linhas foram **restauradas**, e a identidade virou conferencia por comando (`conferir-secao0.js`) em vez de afirmacao |

**Ressalva do integrador, endereçada sem parecer aberto:** a celula da secao 7.1 para a opcao
"estado novo" dizia *"e o unico que nao mente nem reabre o laco"*. Num dossie que existe para
**nao** decidir, isso e prosa direcional. A tabela 7.1 foi reescrita para que cada opcao
apareca pelo mesmo par — o que ela custa e o que ela quebra — sem adjetivo que ordene as
opcoes entre si. Ver a nota ao pe da tabela.

**O que NAO mudou, e e o ponto:** os numeros centrais. `16` orfas na leitura estrita, `25` com
o grifo tolerado, `29 de 29` de alcance, `0` `PROJECTION_MISMATCH`, nenhum dos tres
refutadores. Todos remedidos nesta rodada, com hora nova, e todos iguais.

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
> `sha256` dela **confere com o pino** — reconferido por mim em **2026-09-07T16:57Z**: 4273
> bytes, digest identico. O que vem abaixo e a **integra** da secao 0 daquela copia (as
> linhas 15 a 75 do arquivo, verbatim); o unico acrescimo e este proprio bloco, que nao
> estava no congelamento. **Na rodada 1 esta reproducao era abreviada e mesmo assim se
> declarava o mesmo texto** — defeito nomeado por `RC-T-167-r3` e confirmado na devolucao de
> `agente-3`. Medi o corte por caminho proprio antes de desfaze-lo: **17 linhas de conteudo
> da copia congelada faltavam** (o desdobramento dos quatro criterios de morte e o bloco
> inteiro *"O que ja esta declarado ANTES de medir"*), e uma decima oitava estava truncada.
> Estao restauradas, e a identidade **deixou de depender de leitura humana**:
> `node research/tarefas/T-167/outbox/codigo/conferir-secao0.js`
> (`outbox/tabelas/secao0-verbatim-R1.json`) compara as 61 linhas uma a uma e devolve
> `verbatim: true`, `divergencias: []`, `selo_confere: true`. O comparador **descarta as
> linhas desta nota** antes de comparar, entao reescrever a nota nao move o veredito — e por
> isso a hora carimbada no JSON pode ser anterior a ultima edicao deste bloco sem que isso
> invalide o resultado. A copia e que autentica, nao esta reproducao.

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
a entrega, e nao medicao. Em particular:

- **criterio 1** dispara se `orfas < 10` ou se alguma das 15 listadas tiver tarefa vinculada
  em estado nao terminal no disco de hoje;
- **criterio 2** dispara se aparecer um dos tres refutadores — escrita automatica do `estado`
  da OP de origem na transicao terminal, portao que a exija, ou varredura de alcance geral que
  falhe por causa do par. **Achar um deles nao e derrota: encerra o item por engano de
  premissa, e e desfecho legitimo.** Esta entrega procura os tres de verdade;
- **criterio 3** dispara se esta entrega ESCOLHER qual estado e o certo para oportunidade
  orfa. Ela instrui a decisao e nao a toma;
- **criterio 4** dispara se esta entrega mexer em `OP-626`, `OP-632`, `RC-T-159-r2` ou
  `T-161`. Nenhum dos quatro foi lido nem sera tocado.

### Rigor pretendido

**R2** — medicao reproduzivel por artefato versionado na outbox, sobre acervo vivo, com o
limite de que o acervo se move entre execucoes e por isso cada numero sai com hora.

### O que ja esta declarado ANTES de medir, para nao virar racionalizacao depois

- o acervo se moveu duas vezes hoje durante a triagem (`647/15` do zelador, `652/16` e
  `653/16` do planejador). Divergencia com esses numeros **nao** e erro por si so;
- `npm run research:preflight` esta quebrado hoje por `research/evidencias/brain/C-020/`
  (`OP-636`, outro ator). Se ele contar para alguma conclusao, isso vai dito;
- esta tarefa **nao** aplica conserto nenhum e **nao** move `estado` de oportunidade nenhuma.

## 1. Instrumentos e ambiente

| artefato | o que faz |
|---|---|
| `outbox/codigo/medir-orfas.js` | medidor independente: estado de tarefa REDUZIDO DOS EVENTOS, front matter por `parseMarkdownFile`, portao `PROJECTION_MISMATCH` rodado por `readTask` em cada tarefa |
| `outbox/codigo/medir-orfas-v2.js` | peca 4: o terceiro caminho de vinculo (**B2, e so B2** desde a rodada 2) e o alcance que ele acrescenta |
| `outbox/codigo/medir-simetrica.js` | peca 3: a varredura simetrica, com o ALCANCE medido a parte da contagem |
| `outbox/codigo/procurar-refutadores.js` | criterio 2: varredura mecanica pelos tres refutadores |
| `outbox/codigo/sonda-transicao-terminal.js` | criterio 2, refutadores (a) e (b) por EXPERIMENTO, em raiz temporaria fora do repositorio |
| `outbox/codigo/medir-guarda-duplicata.js` | peca 5: a guarda de `planejar.triar` reimplementada do fonte e aplicada ao acervo |
| `outbox/codigo/auditar-caminhos-vinculo.js` | **rodada 2**, `RC-T-167`: varre `RE_B2` sobre o acervo inteiro e audita, isolado e fora de qualquer vinculo, o saldo do caminho D que foi retirado |
| `outbox/codigo/medir-estados-acervo.js` | **rodada 2**, `RC-T-167-r2`: a distribuicao de estado das 167 tarefas do acervo por reducao de eventos, e a mesma distribuicao restrita ao escopo que a secao 7.1 mede |
| `outbox/codigo/conferir-secao0.js` | **rodada 2**, `RC-T-167-r3`: compara linha a linha a secao 0 deste arquivo com a copia congelada, e confere o selo contra o pino do evento `000004` |

Cada tabela em `outbox/tabelas/*.json` carrega o proprio `medido_em`. **Todo numero desta
entrega vem de um desses arquivos**, e a hora citada e a do JSON, nao a da redacao.

**As tabelas da rodada 1 nao foram reescritas nem apagadas.** `vinculo-v2-R1.json` continua na
outbox exatamente como estava, porque e ela que **prova** o defeito que `RC-T-167` nomeou: o
`OP-651 -> T-159` falso esta impresso ali. As tabelas da rodada 2 vem com nome proprio
(`medicao-R3.json`, `vinculo-v3-semD.json`, `caminhos-vinculo-R1.json`,
`estados-acervo-R1.json`, `secao0-verbatim-R1.json`), para que nenhuma hora de uma rodada seja
lida como se fosse da outra.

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

| grandeza | R1 (16:06:35Z) | R2 (16:12:55Z) | **R3 (16:51:05Z, rodada 2)** |
|---|---:|---:|---:|
| oportunidades no acervo | 653 | 653 | **654** |
| `encerrada` | 389 | 389 | **389** |
| `aceita` | 132 | 132 | **132** |
| `aberta` | 72 | 72 | **73** |
| `recusada` | 31 | 31 | **31** |
| `em_tarefa` | 29 | 29 | **29** |
| tarefas lidas | 167 | 167 | **167** |
| **orfas** | **16** | **16** | **16** |
| vivas | 4 | 4 | **4** |
| vinculo quebrado | 0 | 0 | **0** |
| sem vinculo por A ou B | 9 | 9 | **9** |

A coluna R3 e a **remedicao da rodada 2**, `outbox/tabelas/medicao-R3.json`, 729 ms, mesmo
comando (`node research/tarefas/T-167/outbox/codigo/medir-orfas.js`). Entre R2 e R3 o acervo
ganhou **uma** oportunidade `aberta` — 653 -> 654, `aberta` 72 -> 73 — de outro ator, fora
desta tarefa. **Nenhuma grandeza que carrega a decisao se moveu**: `encerrada`, `em_tarefa`,
`orfas`, `vivas`, `vinculo quebrado` e `sem vinculo` sao identicos nas tres leituras, e as 16
orfas sao as mesmas 16, nome por nome.

**As 16 orfas, com o estado da tarefa REDUZIDO DOS EVENTOS** (`medicao-R1.json`, campo
`orfas`): `OP-004 T-013:concluida`, `OP-018 T-032:falhou`, `OP-024 T-042:concluida`,
`OP-031 T-043:concluida`, `OP-032 T-044:concluida`, `OP-053 T-045:concluida`,
`OP-054 T-046:concluida`, `OP-056 T-048:concluida`, `OP-057 T-049:concluida`,
`OP-085 T-050:concluida`, `OP-119 T-054:concluida`, `OP-121 T-055:concluida`,
`OP-564 T-146:concluida`, `OP-591 T-148:concluida`, `OP-602 T-151:concluida`,
`OP-626 T-159:concluida`.

**Criterio de morte 1: NAO dispara, e nao disparou tambem na remedicao.** `16 >= 10`, e as 16
tem, todas, tarefa vinculada em estado terminal — nenhuma em estado nao terminal. As 15 que
`OP-651` listou estao integralmente contidas nestas 16; a decima sexta e `OP-591`, que o
proprio planejador ja tinha registrado. Conferido de novo em `medicao-R3.json`
(**16:51:05Z**): a mesma lista de 16, os mesmos estados, `vinculo_quebrado: []`.

**Concordancia com o gerador de `OP-651`, na mesma janela de relogio.**
`node research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`, rodado por mim as
**16:12:54Z** (`outbox/tabelas/gerador-op651-R1.json`), devolve os MESMOS numeros: 653, 389
`encerrada`, 132 `aceita`, 72 `aberta`, 31 `recusada`, 29 `em_tarefa`, 167 tarefas, 16 orfas,
4 vivas, 9 sem vinculo, 0 vinculo quebrado. Os dois medidores sao independentes na leitura do
estado da tarefa (eventos x projecao) e no parser de front matter, e concordam.

**O acervo se moveu, e o movimento e informacao.** Onde `OP-651` mediu `28 em_tarefa / 3
vivas` e o planejador `28 / 3`, eu meco `29 / 4`. A diferenca e **`OP-651` ela mesma**: a
triagem a levou a `em_tarefa` e ela aponta para `T-167`, que estava `executando` durante a
medicao. `aberta` caiu de 73 (segunda leitura do planejador) para 72, e voltou a 73 as
16:51:05Z. As grandezas que carregam a decisao — 389 `encerrada` e as 16 orfas — nao mudaram
em nenhuma das cinco leituras do dia.

## 3. Peca 2 — o portao `PROJECTION_MISMATCH`, que era a peca que podia derrubar o numero

`medir-orfas.js` chama `readTask(root, id)` — a funcao que **contem** a linha 966 — para cada
tarefa, e captura a excecao. Nao e reimplementacao do portao: e o portao.

| grandeza | valor | fonte |
|---|---:|---|
| tarefas conferidas | 167 | `medicao-R1.json`, `peca_2_projection_mismatch.tarefas_conferidas` |
| divergencias `PROJECTION_MISMATCH` | **0** | mesmo campo, `divergencias` |
| tarefas sem cadeia de eventos reduzivel | **0** | mesmo campo, `tarefas_sem_cadeia_reduzivel` |

Repetido as 16:12:55Z (`medicao-R2.json`): **0** de novo. E de novo na rodada 2, as
**16:51:05Z** (`medicao-R3.json`, `peca_2_projection_mismatch`): `tarefas_conferidas: 167`,
`divergencias: 0`, `detalhe: []`, `tarefas_sem_cadeia_reduzivel: []`. Um quarto caminho, escrito
nesta rodada e independente deste, chega ao mesmo lugar: `medir-estados-acervo.js` compara, para
as 167 tarefas, a distribuicao por reducao de eventos contra a distribuicao pelo front matter
`estado_operacional`, e devolve `divergencias_projecao_x_eventos: []` as **16:54:45Z**.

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

**O que muda quando o instrumento tolera o grifo** (`outbox/tabelas/vinculo-v3-semD.json`,
**2026-09-07T16:54:00Z**, 640 ms, `node research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js`
ja **sem** o caminho D):

| grandeza | so A e B | com B2 |
|---|---:|---:|
| `em_tarefa` alcancadas por algum caminho | 20 de 29 | **29 de 29** |
| recuperadas pelo caminho novo | — | **9** |
| **orfas** | **16** | **25** |
| vivas | 4 | 4 |
| sem vinculo | 9 | **0** |

As nove recuperadas sao todas orfas, e todas por B2: `OP-003 T-012`, `OP-007 T-009`,
`OP-008 T-010`, `OP-009 T-011`, `OP-010 T-008`, `OP-011 T-014`, `OP-012 T-015`,
`OP-015 T-008`, `OP-105 T-052` — todas `concluida` (campo `recuperadas`, sublista `so_por_B2`).

### 4.1 O caminho D foi retirado, e a razao e um vinculo falso que esta entrega publicou

A rodada 1 propunha um quarto caminho, `D` — *"linha da tabela `## Entradas` do `.log.md` que
menciona `em_tarefa` e nomeia um `T-NNN`"*. **Ele estava errado, e o contraexemplo estava
impresso na tabela desta propria entrega.** `agente-1` o achou (`RC-T-167`) e `agente-3` o
confirmou por caminho proprio na devolucao. `outbox/tabelas/vinculo-v2-R1.json` (rodada 1,
16:08:21Z), **linha 52**, dentro da lista `vivas_depois`, publica:

```
"OP-651 -> T-159:concluida,T-167:executando"
```

`T-159` **nao** e a tarefa derivada de `OP-651` — e a tarefa em cujo fechamento `OP-651`
nasceu. A tarefa derivada e esta, `T-167`, e A ja a alcancava. D acrescentou `T-159` porque a
regra aceita **qualquer** `T-NNN` numa linha de tabela que contenha a palavra `em_tarefa`, e a
linha 1 do historico de `OP-651` tem as duas coisas por acidente: cita `T-159` como **origem do
registro** e a palavra `em_tarefa` porque descreve o defeito de **outra** oportunidade. E o
mesmo modo de falha do caminho C, que esta entrega ja havia descartado tres paragrafos acima —
**mencao nao e origem** — e a entrega o repetiu sem perceber.

Remedido por caminho proprio nesta rodada, com o instrumento isolado em
`outbox/codigo/auditar-caminhos-vinculo.js` (`outbox/tabelas/caminhos-vinculo-R1.json`,
**2026-09-07T16:54:11Z**, 808 ms):

| grandeza do caminho D | valor |
|---|---:|
| oportunidades (`em_tarefa` + `encerrada`) a que D acrescenta algum `T-NNN` que A, B e B2 nao dao | **1** |
| dessas, quantas **nao** tinham vinculo nenhum sem D — ou seja, o credito real de D | **0** |

A unica linha e `OP-651`, `ja_tinha_vinculo_sem_D: ["T-167"]`, `extra_por_D: ["T-159"]`, com a
linha do `.log.md` que a produziu impressa no JSON. **Saldo medido de D: zero vinculo
verdadeiro, um falso.** Por isso D saiu do instrumento — `medir-orfas-v2.js` hoje usa A, B e
B2, e mais nada — saiu da proposta 1 e saiu das secoes 5 e 7.2. A regra nao foi apagada: esta
reproduzida, isolada e fora de qualquer vinculo, em `auditar-caminhos-vinculo.js`, para que o
saldo dela continue conferivel por comando.

**Consequencia para os numeros: nenhuma.** `vinculo-v3-semD.json`, medido so com B2 as
16:54:00Z, devolve `orfas_depois: 25`, `alcance_com_B2: 29`, `sem_vinculo_depois: 0` — os
mesmos da rodada 1 — e a linha de `OP-651` volta a ser `OP-651 -> T-167:executando`, so.
`OP-651` era classificada `viva` com ou sem `T-159`, porque `T-167` esta viva; o defeito nunca
tocou nenhuma grandeza publicada. Isso e o que o torna **formal**, e nao o que o torna
inofensivo: o instrumento que a proposta 1 encaminharia para a fila iria com ele dentro.

### 4.2 A tolerancia de B2, essa sim, foi varrida sobre o acervo inteiro

A rodada 1 afirmou que B2 nao produz vinculo falso sem publicar a varredura que o defende.
`agente-1` fez a dele e ela passou; esta e a minha, no mesmo arquivo
`caminhos-vinculo-R1.json`, **2026-09-07T16:54:11Z**, sobre os **654** documentos de
`research/oportunidades/`:

| grandeza | valor |
|---|---:|
| documentos lidos (corpo e `.log.md`) | 654 |
| casamentos de `RE_B2` no acervo inteiro | **59** |
| casamentos que apontam tarefa que o caminho B **nao** ja alcancava | **9** |
| desses 9, quantos caem na secao `## Decisão` | **9** (100%) |
| desses 9, quantos apontam `T-NNN` que nao existe no acervo | **0** |

As nove sao exatamente as nove recuperadas — `OP-003` L50, `OP-007` L70, `OP-008` L56,
`OP-009` L50, `OP-010` L85, `OP-011` L74, `OP-012` L52, `OP-015` L53 (todas
`Encaminhada para **\`T-NNN\`**`) e `OP-105` L109 (`Tarefa derivada: \`T-052\``), com o texto
casado e o cabecalho da secao impressos no JSON, campo `detalhe_alem_de_B`. **Nenhum casamento
caiu fora de `## Decisão`**, e nenhuma prosa do tipo *"a tarefa derivada T-NNN"* foi capturada
em documento nenhum. A tolerancia de grifo le carimbo, e nao prosa.

**Cuidado ao comparar estes numeros de linha com os da tabela acima:** os desta varredura sao
**relativos ao corpo** do documento (o que `parseMarkdownFile` devolve em `body`, ja sem o
front matter), e os da tabela da secao 4 sao **relativos ao arquivo**. A diferenca e o tamanho
do front matter de cada documento, que varia: **11 a 13 linhas**, conferido nos oito com
`parseMarkdownFile` em 2026-09-07T17:07Z — `OP-003` L50 no corpo e L61 no arquivo (delta 11),
`OP-007` L70 e L83 (delta 13), `OP-012` L52 e L64 (delta 12). Sao os mesmos casamentos,
contados a partir de origens diferentes.

**Divergencia de contagem com `RC-T-167`, declarada:** o parecer publica **10** casamentos alem
de B e eu meco **9**. Nao e discordancia de fato — sao denominadores diferentes, e conferi qual
e a diferenca. O decimo do parecer e `OP-004`, cujo corpo tem `Encaminhada para **\`T-013\`**`
(que so B2 casa) mas cujo `.log.md`, na linha 21, tem tambem
`encaminhada para T-013 pela saida minima honesta`, **sem grifo** — e o caminho B, que le corpo
e `.log.md`, ja alcanca `T-013` por ali (`grep -n "ncaminhada para"` nos dois arquivos de
`OP-004`, 2026-09-07T16:55Z). O parecer conta **ocorrencias de texto** que a regex velha nao
casaria; eu conto **tarefas que o alcance ganha**. As duas contagens sao verdadeiras, e a que
importa para o alcance de 29/29 e a minha: `OP-004` ja estava entre as 16 orfas da leitura
estrita, e nao entre as 9 recuperadas.

**Limite declarado, agora sem a oracao falsa.** A frase da rodada 1 dizia que B2 e D *"sobre as
20 que A ou B ja alcancavam nao acrescentaram nem removeram nada"*. **Era falsa**, e a tabela
da propria entrega a refutava: D acrescentou `T-159` a `OP-651`, que esta entre as 20. O que
fica de pe, medido: **B2** nao acrescentou nem removeu nada sobre as 20, os 59 casamentos dele
no acervo caem todos em `## Decisão` e apontam todos tarefa existente. O que continua **nao**
provado: que B2 nao produza falso positivo em **outro** acervo, com outra convencao de
redacao — a varredura defende a regra neste repositorio, nesta data, e nao alem disso.

## 5. Peca 3 — a varredura simetrica, e por que o zero dela nao e um zero

A tabela que vale e a da rodada 2, `outbox/tabelas/simetrica-R2.json`,
**2026-09-07T17:04:13Z**, 624 ms, com o instrumento ja **sem** o caminho D:

| grandeza | valor |
|---|---:|
| `encerrada` no acervo | 389 |
| com vinculo recuperavel por A, B ou B2 | **3** |
| entre essas, com tarefa ainda VIVA | **0** |
| que mencionam algum `T-NNN` em algum lugar | 368 |
| que mencionam `T-NNN` e mesmo assim nao sao vinculaveis | 365 |

As tres alcancadas: `OP-019 -> T-034:concluida`, `OP-055 -> T-047:concluida`,
`OP-111 -> T-057:concluida`. Nenhuma com tarefa viva.

**A rodada 1 media isto com D dentro, e dava o mesmo.** `outbox/tabelas/simetrica-R1.json`,
**16:09:06Z**, 554 ms, publica 389 / 3 / 0 / 368 / 365 com as mesmas tres oportunidades —
so que o rotulo daquela tabela era *"por A, B, B2 ou D"*. Um terceiro caminho concorda:
`vinculo-v3-semD.json`, campo `peca_3_simetrica_com_B2`, **16:54:00Z**, tambem 389 / 3 / 0.
Retirar D nao move esta peca: do lado das `encerrada` ele nao alcancava nada que B2 nao alcance.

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

**Reexecutado na rodada 2, ja sem o caminho D** (`outbox/tabelas/guarda-duplicata-R2.json`,
**2026-09-07T17:04:14Z**, 540 ms): `tarefas_lidas: 167`, `oportunidades_em_tarefa: 29`,
`quantas_teriam_o_proprio_id_no_titulo_produzido: 0`, `quantas_a_guarda_barraria: 2`,
`quantas_a_guarda_barraria_APONTANDO_A_TAREFA_CERTA: 0`, e os dois acidentes sao os mesmos dois
(`OP-053` -> `T-058` contra origem `T-045`; `OP-591` -> `T-149` contra origem `T-148`). Esta
peca usava o vinculo so para dizer se a guarda apontaria a tarefa **certa**, e por isso um
caminho que inventa vinculo era o risco errado de correr: com D fora, a coluna
`tarefa_de_origem_de_verdade` de `OP-651` volta a ser `["T-167"]` — na rodada 1 ela trazia
tambem o `T-159` falso. Nenhum dos numeros publicados mudou.

**Consequencia, e ela e ordem de operacoes e nao preferencia:** confirmado que `estado:
em_tarefa` e hoje o unico freio efetivo contra recriacao da mesma tarefa pelo planejador. **Um
desfecho que devolva a oportunidade orfa a `aceita` ou a `aberta` a torna candidata de novo, e
a guarda nao a barra em 29 de 29 casos.**

## 7. Dossie de decisao — as tres perguntas de norma, SEM escolher nenhuma

**Esta secao instrui a decisao e nao a toma.** Escolher aqui e o criterio de morte 3.

### 7.1 Qual estado e o certo para uma oportunidade cuja tarefa terminou sem resolve-la

O passivo, remedido em **2026-09-07T16:54:00Z** (`vinculo-v3-semD.json`, ja sem o caminho D,
mais o campo `criado_em_das_orfas` do mesmo arquivo): **25 orfas**, sendo **24** com tarefa
`concluida` e **1** com tarefa `falhou` (`OP-018 -> T-032`). Por mes de criacao: **21 de
agosto** (2026-08-10 a 2026-08-16) e **4 de setembro** (`OP-564` 09-01, `OP-591` 09-04,
`OP-602` 09-04, `OP-626` 09-06). Identico ao que a rodada 1 publicou.

| opcao | documentos que move hoje | onde a norma muda | custo de codigo | o que ela quebra, e o que ela deixa de fora |
|---|---:|---|---|---|
| `encerrada` | 25 | nenhum (estado ja existe) | zero | colide com o schema: `research/schemas/oportunidade.schema.md` linha 47 diz *"`estado: encerrada` exige apontar o artefato que a resolveu"*, e para a subfaixa em que nada resolveu nao ha artefato a apontar. Para `OP-018` (tarefa `falhou`) o rotulo afirma o que nao aconteceu |
| `aceita` | 25 | secao 5 do protocolo (ganha aresta de volta) | zero | perde o registro de que ja teve tarefa, e **reabre o laco de recriacao**: a guarda de duplicata e cega em 29 de 29 (secao 6) |
| `aberta` | 25 | secao 5 (aresta de volta) | zero | perde tambem a decisao do planejador; mesmo laco de recriacao |
| estado novo (ex.: `sem_desfecho`) | 25 | secao 5 do protocolo, **e** o schema | 4 pontos: `oportunidades.js` `STATES` (linha 47), `validar.js` `OPPORTUNITY_STATES` (linha 252), a ordem de coluna do painel (`painel/quadro.js`) e o schema | e a unica das cinco que muda a **lista de estados**: custo pago em quatro arquivos e no schema, que se propaga a toda ferramenta que enumere estado de oportunidade, e que as outras quatro nao tem. Em troca, nao esbarra na exigencia de artefato da linha 47 do schema e nao devolve a OP a fila do planejador |
| nao mover estado; so uma varredura que reclame | **0** | nenhum | um medidor mais o ponto onde ele e renderizado | nao resolve o rotulo errado que a triagem seguinte le; e o que `retrospectiva.js` ja faz hoje para 2 documentos |

> **Como esta tabela deve ser lida.** As cinco linhas estao no mesmo formato de proposito: o que
> a opcao custa e o que ela deixa de fora, nas duas ultimas colunas, sem adjetivo que ordene
> uma opcao acima de outra. Na rodada 1 a celula de "estado novo" dizia que ele *"e o unico que
> nao mente nem reabre o laco"* — verdadeiro pelas medicoes citadas, mas escrito como
> recomendacao, e recomendacao aqui e o criterio de morte 3. O integrador de `T-167` marcou a
> frase e ela foi reescrita: os dois fatos que ela carregava continuam na tabela (nao colide
> com o schema, nao reabre o laco), e o superlativo saiu. **A escolha e do dono.**

**Restricao de ordem, medida e nao opinada:** as opcoes `aceita` e `aberta` so ficam seguras
**depois** que a guarda de duplicata parar de ser cega. Isso e consequencia da secao 6, nao
preferencia minha.

**A subfaixa que nenhuma opcao unica cobre bem:** tarefa `falhou` e tarefa `cancelada` nao sao
o mesmo caso de `concluida`. Entre as 25 orfas ha hoje **1** de `falhou` (`OP-018 -> T-032`) e
**0** de `cancelada`.

**O tamanho real da aresta `cancelada`, e este e um conserto da rodada 1.** A entrega anterior
escreveu aqui *"a unica `cancelada` do acervo, `T-001`"*. **A frase era falsa sobre o
repositorio** — `RC-T-167-r2` a refutou e `agente-3` confirmou na devolucao. `T-001` e a unica
`cancelada` **entre as tarefas vinculadas as 29 oportunidades `em_tarefa`**, que e o unico
escopo que a medicao da rodada 1 tocava; sobre o acervo inteiro a entrega afirmou sem ter
rodado o comando. Rodei-o. `node research/tarefas/T-167/outbox/codigo/medir-estados-acervo.js`
(`outbox/tabelas/estados-acervo-R1.json`, **2026-09-07T16:54:45Z**, 972 ms), com o estado
reduzido da cadeia de eventos das 167 tarefas:

| escopo | tarefas | `cancelada` | `falhou` | `concluida` | terminais |
|---|---:|---:|---:|---:|---:|
| **acervo inteiro** (`research/tarefas/T-*`) | 167 | **28** | **10** | **78** | **116** |
| vinculadas as 29 `em_tarefa` (o que a secao 7.1 mede) | 29 | **1** (`T-001`) | **1** (`T-032`) | 23 | 25 |

A distribuicao completa do acervo, campo `acervo.por_estado`: `concluida` 78, `cancelada` 28,
`criada` 24, `bloqueada` 15, `falhou` 10, `contexto_pendente` 6, `em_conformidade` 3,
`contexto_pronto` 1, `executando` 1, `montando_contexto` 1 — soma **167**, o mesmo denominador
que a peca 1 usa. As 28 `cancelada` sao `T-001` a `T-007`, `T-016` a `T-020`, `T-025` a
`T-031`, `T-038`, `T-040`, `T-058`, `T-098`, `T-099`, `T-110`, `T-111`, `T-126` e `T-130`; as
10 `falhou` sao `T-032`, `T-061`, `T-071`, `T-074`, `T-108`, `T-113`, `T-118`, `T-120`, `T-121`
e `T-122`. O mesmo arquivo publica a leitura pela projecao `estado_operacional` ao lado, e
`divergencias_projecao_x_eventos` vem **vazio**: as duas leituras dao a mesma distribuicao.

**O que essa correcao muda para quem decide, e nao e pouco.** Com `28` no lugar de `1`,
`cancelada` deixa de parecer um caso historico unico que um conserto pode tratar como canto.
O que e raro nao e o cancelamento — sao **28 de 167 tarefas**, 16,8% do acervo. O que e raro e a
**sobrevivencia do vinculo OP->tarefa** ate o cancelamento: das 28 canceladas, exatamente **1**
aparece vinculada a uma oportunidade `em_tarefa`. Isso e o alcance de vinculo da secao 4
aparecendo de novo, do outro lado. Nao afirmo que as outras 27 nao tenham oportunidade de
origem — afirmo que **nao ha instrumento** que as alcance, que e coisa diferente, e e a mesma
distincao que a secao 5 faz para as 386 `encerrada`.

**O que continua NAO medido aqui:** quantas das 27 canceladas restantes tem, de fato,
oportunidade de origem. Medi-lo exigiria um caminho de vinculo que hoje nao existe, e inventar
um foi exatamente o erro do caminho D (secao 4.1). Fica declarado como buraco, e nao fechado
por estimativa.

### 7.2 Quem deveria mover

| gancho | alcance hoje | o que ele custa |
|---|---|---|
| `revisor-integrador` ao concluir | precisa do vinculo OP->tarefa: **20 de 29** por A ou B, **29 de 29** com B2 (secao 4) | ato humano num ponto que ja existe; nao acopla ferramentas |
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

**O escopo deste conserto e B2, e so B2 — e essa restricao e resultado da rodada 2.** A
rodada 1 propunha junto um caminho `D` pelo `.log.md`; ele produzia vinculo falso e foi
retirado (secao 4.1). Quem for aplicar isto deve tolerar grifo no **carimbo**, na secao
`## Decisão`, e nao ler linha de historico procurando `T-NNN` perto da palavra `em_tarefa`. O
que sustenta a tolerancia e a varredura da secao 4.2: 59 casamentos no acervo, 9 alem do
alcance de B, todos em `## Decisão`, nenhum apontando tarefa inexistente.

### 8.2 O gancho, e o que acontece com `falhou` e `cancelada`

Descrevo o formato, nao a escolha (a escolha e 7.1/7.2):

- **`concluida`** — a tarefa respondeu. O desfecho da OP depende da decisao 7.1;
- **`falhou`** — duas subfaixas que a maquina ja distingue e que um conserto **nao pode
  tratar junto**: `tarefas.js` exige, ao falhar, `--por-criterio-de-morte` **ou**
  `--oportunidade OP-NNN` (`FALHA_SEM_RASTRO`, linhas 1215 e 1217). Falha *pelo criterio de
  morte* e resultado — a pergunta foi respondida com "nao". Falha *com oportunidade nova* e
  achado que voltou para a fila, e ali a OP de origem quase certamente **nao** deve fechar;
- **`cancelada`** — a tarefa nunca respondeu nada, entao um desfecho que feche a OP de origem
  por cancelamento afirma menos do que os outros dois. **O tamanho desta aresta foi corrigido
  na rodada 2 e ela nao e um canto:** sao **28 tarefas `cancelada` em 167** no acervo
  (`estados-acervo-R1.json`, 16:54:45Z), e nao uma. O que hoje e raro e o vinculo sobreviver
  ate la — **1** das 28 aparece ligada a uma oportunidade `em_tarefa` (secao 7.1). Um gancho
  que so trate `concluida` deixa de fora uma faixa cujo tamanho real ninguem mediu, porque
  falta instrumento de vinculo, e nao porque a faixa seja pequena.

### 8.3 Um teste que falharia hoje

Existe e ja esta escrito: `outbox/codigo/sonda-transicao-terminal.js`. Ele monta uma raiz
temporaria com uma OP `em_tarefa` e uma tarefa que a cita, leva a tarefa a um estado terminal
e compara o `sha256` do documento da OP antes e depois. **Hoje ele registra
`documento_mudou: false`.** Um conserto que instale a saida da maquina de estados faz esse
campo virar `true` e o `estado_da_op_depois` deixar de ser `em_tarefa`. Invertido — asserir
`documento_mudou === true` — o mesmo script e o teste de regressao que falha hoje e passa
depois.

## 9. Criterio de morte 2 — os tres refutadores foram procurados, e nenhum apareceu

> **Escopo temporal desta secao, declarado.** Todas as horas citadas abaixo sao da **rodada
> 1**, entre 16:11Z e 16:12Z. Nenhum dos tres defeitos consertados na rodada 2 toca esta secao
> — nem `procurar-refutadores.js` nem `sonda-transicao-terminal.js` usam caminho de vinculo —,
> entao eu **nao** as reexecutei, e nao publico hora nova onde nao houve medicao nova. A
> unica coisa que a rodada 2 acrescenta aqui e de segunda mao: as 25 orfas que sustentam a
> segunda evidencia de 9.1 foram remedidas as 16:54:00Z e continuam 25.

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
- **nao validei B2 fora deste repositorio e desta data.** Dentro dele eu varri: 654 documentos,
  59 casamentos, 9 alem do alcance de B, todos em `## Decisão`, nenhum apontando tarefa
  inexistente (secao 4.2, `caminhos-vinculo-R1.json`, 16:54:11Z). Isso e mais do que a rodada 1
  tinha e ainda **nao** e prova de que a regra nao produza falso positivo em acervo com outra
  convencao de redacao. Sobre o caminho `D` nao ha limite a declarar: ele foi **medido errado**,
  produziu um vinculo falso e foi retirado (secao 4.1);
- **nao testei a hipotese** de que as 386 `encerrada` inalcancaveis nunca passaram por
  `em_tarefa`; e a explicacao mais economica do alcance de 3/389, e fica como hipotese;
- **nao sei quantas das 27 outras tarefas `cancelada` do acervo tem oportunidade de origem.**
  Sao 28 canceladas em 167 e so `T-001` e alcancavel a partir de uma `em_tarefa`; para as
  outras 27 a resposta certa e *"nao ha instrumento"*, e nao *"nao ha vinculo"*. Nao estimei o
  numero, porque inventar um caminho de vinculo para fecha-lo foi exatamente o erro da rodada 1;
- **nao sondei as arestas `-> concluida` e `-> falhou`** com a sonda temporaria (exigem bundle
  e lease). Para elas a evidencia e observacional: 24 e 1 instancias reais no acervo;
- **nao investiguei o duplo encaminhamento de `OP-577`** (`T-001` e `T-158` no mesmo dia), que
  `OP-651` deixou anotado como nao medido;
- **nao afirmo nada sobre o interior** de `metadata.js`, `papeis.js`, `lease.js`,
  `historico.js`, `evidencia.js`, `labs.js`, `artefatos-aposentados.js`, `propriedade.js` nem
  `montar-contexto.js`, todos declarados em `Exclusoes` do manifesto de montagem;
- **na rodada 2 eu NAO reexecutei tudo.** Reexecutei o que o conserto tocava, direta ou
  indiretamente: `medir-orfas.js` (R3, 16:51:05Z), `medir-orfas-v2.js` sem D (16:54:00Z),
  `medir-simetrica.js` sem D (17:04:13Z), `medir-guarda-duplicata.js` sem D (17:04:14Z) e os
  tres instrumentos novos (16:54:11Z, 16:54:45Z, 16:57Z). **Nao** reexecutei
  `procurar-refutadores.js`, `sonda-transicao-terminal.js` nem o gerador de `OP-651`: nenhum
  dos tres usa caminho de vinculo, e para eles a hora publicada continua sendo a da rodada 1,
  dita como tal na secao 9. O criterio de morte 2 nesta rodada se apoia, portanto, na medicao
  da rodada 1 mais o argumento estrutural que `agente-1` e `agente-3` conferiram por conta
  propria — e nao numa reexecucao minha;
- **nao li os pareceres `RC-T-167`, `RC-T-167-r2` e `RC-T-167-r3` como fonte de numero.** Li-os
  como enunciado do defeito, e remedi cada numero por comando meu antes de publicar. Onde a
  minha contagem difere da do parecer — os 9 casamentos alem de B contra os 10 dele — a
  divergencia esta declarada na secao 4.2, com a causa, em vez de alinhada em silencio;
- **nao decidi** nenhuma das tres perguntas de norma, **nao apliquei** conserto nenhum, **nao
  movi** o campo `estado` de oportunidade nenhuma, **nao promovi claim**, **nao classifiquei**
  nada, **nao fechei parecer nenhum** e **nao encerrei oportunidade nenhuma**. Fora de
  `research/tarefas/T-167/` nao escrevi um byte nas duas rodadas.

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
