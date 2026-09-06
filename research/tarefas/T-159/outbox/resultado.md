---
id: research.tarefas.T-159.outbox.resultado
tipo_documento: operacao.entrega
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-2
tarefa_id: T-159
papel: agente-cientifico
bundle_id: bundle:055ba304-da0b-4c7d-a4d9-73efc1f2f7a4
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# T-159 — a fila real repete a mesma ordem 160 de 160 rodadas, e a causa não é a que `OP-626` nomeou

**Estado de execução:** `passou` — o critério de morte 1 foi conferido e não disparou.
**Rigor alcançado:** R2 (medição reprodutível por comando publicado, sobre cópia datada de um
estado de fila que já mudou; não é R3 porque a população medida é uma fotografia de um
instante, não uma varredura do acervo).

**Aviso de leitura, e ele vem antes dos números.** Duas das afirmações de `OP-626` sobre a
instância `T-127` estão **erradas**, e a corrida de repetição que ela mediu é **real e maior do
que ela disse** — mas por outra causa, em outro estado. Quem ler só o título vai instalar o
conserto errado.

---

## 1. Pré-registro (escrito antes de rodar qualquer medição, dentro de `montando_contexto`)

- **Hipótese:** se uma pasta ocupa uma faixa alta da escada de `PRIORIDADE` e a rodada de
  `despertar --reservar` não muda o estado dela, então todo ator inédito seguinte recebe a
  mesma ordem, porque o seletor é uma função pura do estado da fila e o estado não mudou.
- **Predição:** 40 rodadas com ator inédito sobre cópia da fila real servem a mesma tripla
  (tarefa, papel, estado) em quase todas, e nenhum degrau abaixo da faixa de execução é
  alcançado.
- **Critério de sucesso:** maior corrida consecutiva da mesma ordem ≥ `ATORES_ANTES_DE_ESCALAR`
  (= 2, lido em `research/ferramentas/despertar.js`).
- **Critério de morte 1 (do contrato):** se a maior corrida for **menor** que 2, a premissa de
  `OP-626` cai inteira e a tarefa falha.
- **Critério de morte 2 (do contrato):** se o conserto proposto fizer um ator **com transição
  legal disponível** receber escalada de diretor em vez da ordem normal, o conserto reintroduz
  `OP-514` e a tarefa falha.
- **Critério de morte 3 (do contrato):** se depois do conserto as 40 rodadas continuarem sem
  alcançar nenhum degrau abaixo da faixa de execução, o item não serve.

O gerador foi escrito **antes** da primeira corrida contada e está entregue em
`outbox/codigo/medir-rodadas.js` — `OP-626` declarou como defeito próprio que o gerador dela
ficou no scratchpad ("reproduzível em princípio e não em ato"); esta entrega fecha essa lacuna.

## 2. Verificação do instrumento antes de produzir resultado

O papel manda todo programa novo conferir tabela conhecida antes de valer. Aqui não há tabela
numérica; o análogo é **conferir que o instrumento mede o que diz** e que a cópia é fiel:

| conferência | comando | resultado |
|---|---|---|
| a cópia da fila é integral | `time cp -r research <scratch>/base-research` | 164M, `real 0m54.416s` |
| a cópia tem a mesma população | `listTasks(<copia>/tarefas)` | `TOTAL 159`, mesmo censo por estado que `listTasks('research/tarefas')` deu no instante da cópia |
| a fila de zeladoria está vazia | `node -e "...zeladoria.listar({raiz:'research/zeladoria'})..."` | `total 52 abertas 0` — nenhuma rodada é desviada para a faixa de zelador, que vem antes de tudo |
| o gerador distingue ordens | `medir-rodadas.js` agrupa por `(tarefa\|papel\|estado)` | controle positivo: no motor com freio ele achou `ordens_distintas: 39` em 40 rodadas; se o agrupamento estivesse quebrado acharia 1 |

**Censo da cópia, por estado** (a base de todas as corridas; `listTasks`, 2026-09-06, tomado
logo após o evento 000007 de `T-127`): `concluida` 75, `cancelada` 28, `criada` 17,
`bloqueada` 13, `contexto_pendente` 13, `falhou` 9, `em_conformidade` 1 (T-148),
`executando` 1 (T-159, com lease viva — é esta tarefa), `reivindicada` 1 (T-108, com lease
viva), `resultado_entregue` 1 (T-127). Total 159.

## 3. O que reproduzi — e é pior do que `OP-626` mediu

Comando (motor vivo, `research/ferramentas/despertar.js`, `sha256` LF
`2430084a1d2428db263f2033563bb9fc3b57f4eba6d654364dc55f2210742140`; `wc -c` devolve
`93090 research/ferramentas/despertar.js`):

```
node research/tarefas/T-159/outbox/codigo/medir-rodadas.js \
  --root <copia>/tarefas --n 40 --prefixo v1 --motor vivo --saida rodadas-V1.json
```

| corrida | rodadas | ordens distintas | maior corrida da MESMA ordem | degraus abaixo da execução | lab | segundos_por_rodada |
|---|---|---|---|---|---|---|
| V1 (motor vivo) | 40 | **1** | **40** | 0 | 0 | 0.45 |
| V1b (motor vivo, continuando a mesma cópia) | 120 | **1** | **120** | 0 | 0 | 0.975 |
| **soma** | **160** | **1** | **160** | **0** | **0** | — |

A ordem servida nas 160 rodadas é sempre a mesma tripla:
**`T-127 | revisor-critico | resultado_entregue`**, e em **160 de 160** ela chegou com
`reserva_recusada`.

**Critério de morte 1: NÃO disparou.** Maior corrida 160 ≥ `ATORES_ANTES_DE_ESCALAR` = 2. A
premissa de `OP-626` — "com atores sempre inéditos a escada não avança" — **está confirmada, e
com margem maior do que a dela** (ela mediu 39 de 40; eu medi 160 de 160). Os dados por rodada
estão em `outbox/tabelas/rodadas-V1.json` (`sha256` LF
`1cfa3ab27d80ad58644d4a126b20e5f6ea7670fbb57cd8c68df59103b84d114b`) e
`rodadas-V1b.json` (`25d66675a21ef4a3a3271a8b9ae3da05c6f1a33c4c3e3cf8b0911563912642f4`).

### 3.1 A causa, que `OP-626` não nomeia

Rodando uma rodada isolada e imprimindo a ordem inteira:

```
node research/ferramentas/despertar.js --root <copia>/tarefas --ator r1-diagnostico --reservar
```

```
ordem.tarefa T-127 | papel revisor-critico | estado resultado_entregue | proximo em_revisao
reserva_recusada: { "codigo": "PROPOSTAS_PENDENTES", "estado_alvo": "em_revisao",
  "motivo": "4 proposta(s) sem decisao em .../T-127/outbox/propostas.md.
             Rode 'node research/ferramentas/propor.js confirmar ...' antes de revisar." }
tentativas_sem_progresso: undefined
```

O mecanismo tem **duas metades**, e a segunda é a que mata:

1. a faixa `resultado_entregue` **tem** próximo estado (`em_revisao`), então `--reservar`
   tenta transicionar; a porta `PROPOSTAS_PENDENTES` recusa; `despertar` grava
   `ordem.reserva_recusada` e sai do laço (ramo
   `if (!new Set(["INVALID_TRANSITION","MONTAGEM_AINDA_VIVA"]).has(codigo) ...)`);
2. **nada é gravado no ledger.** `registrarTentativa` só é chamada no ramo
   `if (ordem.tarefa && !ordem.proximo_estado)` — ordem **sem** próximo estado. Uma ordem
   **com** próximo estado cuja reserva foi recusada não deixa rastro nenhum.

Prova direta, por leitura do arquivo depois das 160 rodadas
(`cat <copia>/tarefas/T-127/tentativas.jsonl`):

```
{"ator":"agente-3","estado":"contexto_pronto","recusa":true}
{"ator":"agente-2","estado":"contexto_pronto","recusa":true}
```

São **as mesmas duas linhas com que a cópia começou**, ambas de outra visita (`contexto_pronto`)
e ambas de recusa. Depois de 160 ordens servidas e 160 recusas de reserva em
`resultado_entregue`, o ledger tem **zero** linhas nesse estado.

**Consequência que muda o conserto:** `bateram` é sempre vazio aqui, logo
`tentativasSemProgresso` é sempre vazio, logo **nem o muro antigo de `OP-514` teria armado**.
Religar o muro não consertaria este caso — não porque o muro seja fraco, mas porque **não
existe o que contar**. A frase de `OP-626` — "o contador é calculado e não freia" — descreve
uma linha que, nesta faixa, nunca teria valor diferente de zero.

## 4. Duas coisas que o dono errou, conferidas

### 4.1 `montando_contexto` × `executando`: **nenhum dos dois**

`OP-626` diz: *"a revisão adversarial apontou `montando_contexto`; eu medi `executando`. Não
reconciliei as duas."* Medi, e o estado servido nas 160 rodadas é **`resultado_entregue`** —
um terceiro. Os três são estados da mesma escada, mas as proteções deles são **diferentes**, e
essa é a reconciliação (colunas 2 e 3 lidas em `despertar.js`, coluna 4 medida):

| estado servido | `proximo` da faixa | o que impede a repetição hoje | repete para ator inédito? |
|---|---|---|---|
| `em_conformidade`, `em_revisao` | `null` | **lease de veredito**, 1 h (`VEREDITO_TTL_MS`) | não, enquanto a lease viver |
| `montando_contexto` | `null`, ou auto-aresta na retomada | **posse de montagem**, 4 h (`MONTAGEM_TTL_MS`); expirada, a auto-aresta `montando_contexto → montando_contexto` **transiciona** e reatribui a posse | não, enquanto a posse viver |
| `executando`, `reivindicada` | `null` | **nada**, depois que a claim lease expira | **sim, toda rodada** |
| `resultado_entregue`, `devolvida`, `contexto_pronto`, `contexto_pendente`, `criada` | estado destino | nada, quando uma **porta** recusa a reserva | **sim, toda rodada, e sem telemetria** |

Medido, não deduzido: na corrida V2 (§6), 28 pastas passaram por `montando_contexto` e
**nenhuma** foi servida duas vezes seguidas — a posse barra o segundo ator, que segue
para a próxima candidata (`recusadas` cresce, a fila anda). É o comportamento oposto ao que a
revisão adversarial descreveu.

**Veredito:** a revisão adversarial (`montando_contexto`) está **errada** para ator inédito;
o dono (`executando`) está **certo como classe** — `executando` e `reivindicada` são de fato as
duas faixas sem proteção nenhuma — mas **errado como instância**, porque a fila real não tinha
nenhuma pasta abandonada nesse estado quando ele mediu. Ver §4.2.

### 4.2 Por que `T-127` parou: **não foi reivindicação abandonada**

`OP-626`: *"Não sei por que `T-127` parou. Uma reivindicação abandonada é a explicação mais
simples, e não a verifiquei nos eventos."* Verifiquei. A cadeia tem 7 eventos
(`c8337c79…` → `ecf63d3d…`, hashes encadeados, conferidos por leitura dos arquivos de
`research/tarefas/T-127/eventos/`):

| # | instante (UTC) | transição | ator |
|---|---|---|---|
| 1 | 2026-08-31T20:51:14.923Z | criada | — |
| 2 | 2026-08-31T20:58:41.725Z | `criada → contexto_pendente` | arquiteto |
| 3 | 2026-09-02T00:05:39.065Z | `contexto_pendente → montando_contexto` | agente-1 |
| 4 | 2026-09-02T00:13:51.606Z | `montando_contexto → contexto_pronto` | agente-1 |
| 5 | 2026-09-06T14:09:07.422Z | `contexto_pronto → reivindicada` | agente-1 |
| 6 | 2026-09-06T14:10:01.096Z | `reivindicada → executando` | agente-1 |
| 7 | 2026-09-06T14:27:23.905Z | `executando → resultado_entregue` | agente-1 |

A parada real foi **em `contexto_pronto`**, do evento 4 ao evento 5. Diferença calculada por
`Date.parse` sobre os dois carimbos: `395715816 ms = 4d 13h 55min 15.816s`, ou `109.921` horas.

E a causa é **nomeável**: em `contexto_pronto` o único ator elegível é `ator_montagem`
(a guarda de `despertar.js` que recusa "bundle montado e assinado por X"; `Z-019` chama essa
faixa de *singleton*). `agente-1` montou e assinou o bundle no evento 4, e as **duas únicas**
linhas de `tentativas.jsonl` são exatamente as recusas dos outros dois atores do quadro:

```
{"ator":"agente-3","estado":"contexto_pronto","recusa":true}
{"ator":"agente-2","estado":"contexto_pronto","recusa":true}
```

Ou seja: a pasta esperou quase cinco dias por **um ator específico**, e quando ele voltou
executou entre os eventos 6 e 7 — `2026-09-06T14:10:01.096Z` a `2026-09-06T14:27:23.905Z`.
Não houve reivindicação abandonada, não houve lease expirada, e a faixa `executando` a
segurou por menos de vinte minutos, não por seis dias. Os "seis dias" de `OP-626` são a idade
da tarefa desde `criado_em`, não o tempo no estado.

**Isto muda o conserto.** Se a causa fosse claim abandonada, a direção (a) de `OP-626`
(expirar a reivindicação por tempo) seria a candidata natural. Não é: expirar reivindicação
não teria tocado em nada aqui, e teria roubado a pasta de `agente-1` em `contexto_pronto`,
que era o único que podia executá-la.

### 4.3 O que estava certo

`OP-626` acerta o essencial: **a fila não anda com atores inéditos, e a faixa alta impede que
qualquer degrau abaixo seja alcançado.** Medido: 160 rodadas, 0 degraus abaixo, 0 labs, e as
30 pastas de estoque de montagem (13 `contexto_pendente` + 17 `criada`) terminaram **exatamente
como começaram**.

## 5. O conserto proposto, e por que este e não os outros três

O contrato pede que o conserto separe duas coisas que `OP-514` misturou: **aresta servível**
(não esconder) e **pasta que não anda** (hoje sem tratamento). A medição diz qual separador
usar, e não é nenhum dos três da lista de `OP-626`:

- **(a) expirar a reivindicação por tempo** — inaplicável à causa medida (§4.2) e a única que
  mexe em norma: uma transição sem ator no ledger. Descartada por medição, não por gosto;
- **(b) ordenar a faixa por envelhecimento** — não resolve: a faixa tinha **uma** candidata.
  Ordenar um conjunto unitário não muda nada. Descartada por aritmética;
- **(c) frear quando o dry-run da aresta falhar** — é a direção **certa**, e o dono já suspeitava
  ("respeita `OP-514` por construção"). Mas na forma literal ela é cara e desnecessária:
  `transitionTask` é `async` e `selecionar` é síncrono, então um dry-run por candidata exigiria
  ou tornar o seletor assíncrono (refator grande, mexe em toda a suíte) ou um `spawnSync` por
  candidata por rodada.

**O que proponho é (c) sem custo nenhum: o dry-run já aconteceu.** Quando uma porta recusa a
reserva, o fluxo *já provou* que a aresta não está servível — e joga essa prova fora. Basta
guardá-la.

Duas mudanças, ambas no protótipo `outbox/codigo/despertar-com-freio.js` (`sha256` LF
`0a787d6842c97f7db086da554b3e942e73f2014f35e27da509937514769ef6e3`), marcadas com `T-159:`:

1. **`registrarTentativa` ganha um quarto argumento** e é chamada também no ramo em que a
   reserva foi recusada, gravando `{"ator","estado","recusa_de_reserva":"<CODIGO>"}`.
   `INVALID_TRANSITION` e `MONTAGEM_AINDA_VIVA` ficam **fora**: são corrida entre agendas, a
   seleção segue para outra candidata, e não há não-progresso desta pasta a registrar;
2. **freio por aresta já provada não-servível**: se `N ≥ ATORES_ANTES_DE_ESCALAR` atores
   distintos têm `recusa_de_reserva` nesta visita e o ator corrente **não** é um deles, a
   candidata perde a vez (fica nomeada em `recusadas`, com os códigos) e é acumulada; no
   **fim** da seleção — depois de bloqueadas, falhas não absorvidas, labs, curadoria e
   planejamento — ela volta como escalada de diretor (`servirEscalada`, sabor "muro", que já
   existe no arquivo e hoje só é alcançado pelo esgotamento).

**Por que isto não pode reintroduzir `OP-514`, por construção e não por cuidado:** `OP-514`
mediu um falso positivo em `T-120`, `em_revisao`, onde o dry-run `em_revisao → em_conformidade`
retornava `ok` para dois atores enquanto o muro os escondia. Nos quatro degraus de veredito
`faixa.proximo` é `null`: **`--reservar` nunca tenta reservar aresta nenhuma ali**, logo
`recusa_de_reserva` nunca é gravada, logo o freio nunca arma. E numa faixa com aresta servível,
a reserva **passa** — também não grava nada. O freio só conhece o caso em que a porta do fluxo
disse não, com código, N vezes.

## 6. Medição do conserto (mesma cópia-base, mesmo gerador, mesmo número de rodadas)

```
node research/tarefas/T-159/outbox/codigo/medir-rodadas.js \
  --root <copia-2>/tarefas --n 40 --prefixo v2 --motor freio --saida rodadas-V2.json
```

| | motor vivo (V1) | motor com freio (V2) |
|---|---|---|
| rodadas | 40 | 40 |
| ordens distintas | **1** | **39** |
| maior corrida da mesma ordem | **40** | **2** |
| rodadas servindo `T-127` | 40 | **2** |
| rodadas com reserva recusada | 40 | **2** |
| pastas que mudaram de estado | **0** | **28** |
| segundos_por_rodada | 0.45 | **0.285** |

O ledger de `T-127` depois da corrida com freio:

```
{"ator":"agente-3","estado":"contexto_pronto","recusa":true}
{"ator":"agente-2","estado":"contexto_pronto","recusa":true}
{"ator":"v2-001","estado":"resultado_entregue","recusa_de_reserva":"PROPOSTAS_PENDENTES"}
{"ator":"v2-002","estado":"resultado_entregue","recusa_de_reserva":"PROPOSTAS_PENDENTES"}
```

Duas linhas novas, exatamente `ATORES_ANTES_DE_ESCALAR`, e o freio armou na terceira rodada.
Da rodada 3 à 40 a fila andou: o censo final da cópia mostra `montando_contexto` 28, contra
`criada` 2 e `contexto_pendente` 0 — as 28 pastas que saíram do estoque. Dados em
`outbox/tabelas/rodadas-V2.json` (`sha256` LF
`2877e5bb964e8cd6dabd09342cd80ce9c6a27e35908db64379ffd591e61c5cb3`).

**Critério de morte 2 — NÃO disparou, e o controle é a própria corrida.** O freio armou em
**1 de 30** pastas servidas: exatamente aquela cuja porta recusou a reserva. As outras 29 —
incluindo `T-148` em `em_conformidade`, um degrau de veredito, servido normalmente como
`revisor-integrador` — receberam a **ordem normal**, não escalada. Nenhum ator com transição
legal disponível recebeu escalada de diretor.

**Critério de morte 3 — não posso declarar "não disparou", e explico.** Nas 40 rodadas com
freio, **zero** degraus abaixo da faixa de execução foram alcançados
(`rodadas_com_degrau_abaixo_da_execucao: 0` depois de corrigir a métrica; ver §8). Mas o motivo
é o oposto de fome: passaram a existir **28 rodadas de trabalho legítimo** acima deles (o
estoque de montagem), e a escada manda mesmo servir isso primeiro. O item 3 pergunta se o
conserto destrava o que está abaixo; a resposta medida é que ele destrava **a fila**, e o que
está abaixo passa a depender de drenar 30 pastas de montagem — o que a corrida seguinte fez:
em V2b (mais 120 rodadas na mesma cópia), o estoque acabou e a seleção **passou** a alcançar
degraus abaixo da faixa de execução em **113 de 120** rodadas.

Declaro isso como **critério não conclusivamente satisfeito na forma literal e satisfeito na
forma que ele quis dizer**, e deixo o julgamento para o `revisor-crítico` — não vou reescrever
o critério depois de ver o resultado.

## 7. Anomalia que não silencio: o mesmo defeito está em pelo menos mais dois degraus

O papel manda reportar antes de interpretar. Nas 120 rodadas seguintes com o protótipo (V2b),
depois que o estoque de montagem acabou:

```
ordens distintas: 8 | maior corrida: 113
ordem mais servida: "T-128 | diretor | montando_contexto"  (tipo_ordem: escalada_esgotamento)
```

**113 de 120 rodadas serviram a mesma escalada de esgotamento**, para 113 atores inéditos. E,
num terceiro teste, sobre uma raiz sintética com apenas 3 pastas em `montando_contexto`
(`outbox/tabelas/rodadas-V5.json`, `sha256` LF
`9e5a5d7411a70e7093546d253398fefd2d0660280d1d02d64efb8d73205e64ff`), o motor **vivo**
serviu **6 de 6** rodadas a mesma ordem de lab
(`LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES | diretor | aberta`).

Três faixas, três rodapés diferentes, o mesmo desenho: **uma ordem que não muda estado e não
registra telemetria volta para todo ator, para sempre.** O que era esperado: que o conserto do
topo destravasse a escada inteira. O que foi observado: ele destrava **um degrau**, e o
próximo sem freio vira o novo gargalo. O teste que distingue bug de fenômeno é o que acabo de
rodar — trocar a faixa e ver a corrida reaparecer com outro papel.

Um detalhe que **não** investiguei e que fica declarado: a escalada de `T-128` só pode disparar
se `barrados.has(ator)` for verdadeiro para um ator inédito, o que exige uma **segunda passada**
de `selecionar` dentro da mesma rodada (o caminho de reseleção por `MONTAGEM_AINDA_VIVA` /
`LOCK_BUSY`), consumindo a recusa que a primeira passada acabou de gravar. É a mesma anatomia
da peça 2 de `OP-514` — o diagnóstico alimentando o próprio gatilho — reentrando por outra
porta. Não medi isso isoladamente e **não afirmo** que é a causa; afirmo que a corrida de 113
existe e que essa é a hipótese que o `recusadas` da ordem sugere.

**Isto não é do escopo de `T-159` e não o alarguei.** Está proposto como oportunidade em
`outbox/propostas.md`. E é a resposta medida à pergunta que o contrato manda fazer: **sim, o
conserto certo muda norma** — não porque este freio mude, mas porque consertar faixa a faixa é
apagar incêndio, e o que a medição pede é um **invariante único da escada**, que é decisão de
`diretor`/dono, não de executor.

## 8. O que NÃO medi, e o limite do que afirmo

- **40 atores inéditos que não fazem nada não são 40 agentes reais.** A corrida mede uma
  propriedade do **seletor** — dado que ninguém age, a mesma ordem volta? —, não uma previsão
  de rodadas perdidas em produção. Um agente de verdade que recebesse a ordem com
  `reserva_recusada: PROPOSTAS_PENDENTES` poderia rodar `propor.js confirmar` e destravar na
  primeira rodada. O defeito medido é que **o fluxo não aprende com a recusa**. `OP-626` não
  declara esse limite e eu declaro;
- **a primeira versão do gerador tinha um defeito de métrica, e ele está corrigido no arquivo
  entregue.** `rodadas_com_degrau_abaixo_da_execucao` contava por **papel** (`diretor`,
  `curador`, `planejador`) e marcou 2 falsos positivos em 40 na corrida V2: `T-147` está em
  `contexto_pendente` e tem `papel: diretor` como papel EXECUTOR. A versão entregue conta por
  **estado servido** (`abaixoDaFaixaDeExecucao`), e os JSON de `outbox/tabelas/` foram gerados
  antes da correção para V1/V2 e depois dela para V1b/V2b/V5 — os campos afetados são apenas
  esse contador em `rodadas-V1.json` e `rodadas-V2.json`, e o valor correto para os dois é 0;
- **não fiz levantamento do acervo.** `OP-626` já declarava isso como lacuna e ela continua:
  medi uma fotografia de 159 tarefas num instante, não quantas pastas do histórico caíram
  neste padrão;
- **o rodapé da seleção lê o repositório vivo, não a cópia.** `lerOportunidades()` não recebe
  raiz, e os labs vêm de `research/labs`. Então as corridas medem fielmente as faixas de
  tarefa (que vêm da cópia) e apenas **aproximadamente** os degraus de lab/curadoria/
  planejamento. A corrida V5 herda essa limitação;
- **não li o interior de 19 dependências estáticas** (`planejar.js`, `labs.js`, `zeladoria.js`
  e outras) — estão em `Exclusões` do bundle com esse motivo. Afirmo o que os comandos
  observaram, nada sobre o que elas fazem por dentro;
- **o protótipo não foi instalado e não rodou contra a suíte.** O papel proíbe escrever fora
  da `outbox/` (§10), então `research/ferramentas/despertar.js` está **intocado** — `sha256`
  LF `2430084a1d2428db263f2033563bb9fc3b57f4eba6d654364dc55f2210742140`. A consequência
  honesta: **os testes de `research/testes/operacao.test.js` que fixam `OP-099/OP-514` e o
  esgotamento não exercitaram o protótipo.** O controle que fiz no lugar é a corrida V2 (§6),
  que é o próprio critério de morte de `OP-514` medido na fila real. Instalar e rodar a suíte
  é trabalho da tarefa que aplicar o conserto;
- **tempo de parede desta máquina não é quiescente.** Há agendas e subagentes concorrendo —
  `agente-1` moveu `T-127` de `contexto_pronto` a `resultado_entregue` **durante** esta rodada,
  e é por isso que a instância que `OP-626` descreve já não existe. Os `segundos_por_rodada`
  acima servem para orçamento, não para comparação entre sessões.

**Orçamento declarado × gasto.** O contrato deu teto de **40 min de parede**. As cópias
cronometradas por `time` deram `real 0m54.416s` e `real 0m47.328s`; as demais não foram
cronometradas individualmente. As corridas, somando os `segundos_parede` que o próprio gerador
publica: `18.006 + 117.004 + 11.381 + 270.123 + 28.323 + 0.140`. A taxa por rodada ficou entre
`0.023` e `2.251` s, contra os **17 s/rodada** que `OP-626` orçou — o orçamento dela erra por
uma a duas ordens de grandeza para cima, o que ela já avisava ser piso pessimista. O teto de
40 min não foi ameaçado.

**`npm test`: 302 testes, 300 `pass`, 0 `fail`, 2 `skipped`, exit 0.** Nada aqui toca código
vivo, e o resultado confirma isso. A suíte avisou que
`research/projecoes/fila-oportunidades.md` foi reescrita **durante** a corrida — não fui eu
(não escrevo fora da outbox) e não reverti, conforme a norma de não destruir trabalho de outro
ator.

**`npm run research:preflight`: falha por arquivo que não é meu** —
`research/evidencias/brain/C-020/evidencia.md`, não rastreado no git, declarando
`confirmado_no_escopo` com `rigor: R2` onde o validador exige R3. É trabalho em voo de outro
ator (provavelmente saída da própria `T-127`). Não consertei e não apaguei, conforme
`DESPERTAR.md` §6.

## 8.1 Esta entrega reproduz, contra si mesma, o defeito que mediu

`outbox/propostas.md` tem propostas sem decisão. Enquanto tiverem, a transição
`resultado_entregue → em_revisao` de **T-159** será recusada com `PROPOSTAS_PENDENTES`, e o
`despertar` servirá a mesma ordem a todo ator inédito **sem gravar nada em
`tentativas.jsonl`** — exatamente o que §3.1 mediu em `T-127`. Não é acidente e não vou
escondê-lo: é o mesmo caminho de código, e serve de controle vivo. O ato que destrava está
escrito no topo de `propostas.md`:

```
node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-159 --ator <voce>
```

Com o conserto de §5 instalado, o terceiro ator a receber esta ordem deixaria de recebê-la e a
fila andaria; sem ele, não.

## 8.2 Estado das portas do repositório ao encerrar

| porta | comando | resultado |
|---|---|---|
| suíte | `npm test` | `tests 302`, `pass 300`, `fail 0`, `skipped 2`, exit 0 |
| preflight | `npm run research:preflight` | `[RESEARCH] FALHOU (1 erro(s))` — `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`, mais um `[AVISO]` sobre `research/migracao/propriedade.md` |
| árvore | `git status --porcelain` | só arquivos da `outbox/` de T-159 |

O erro do preflight **não é meu**: `research/evidencias/brain/C-020/evidencia.md` não está
rastreado no git e é trabalho em voo de outro ator, plausivelmente saída da própria `T-127`
(C-020 é um dos 8 claims do objetivo dela). O `[AVISO]` de `propriedade.md` também não é meu —
não escrevi nele; ele aparece com a árvore limpa nesse caminho. Conforme `DESPERTAR.md` §6,
registrei e não consertei o que não é desta rodada.

## 9. Transferência (§8 do papel)

**Sim, a estrutura abstrata se aplica a outra frente.** A estrutura é: *um seletor determinístico
sobre estado imutável, servido a atores intercambiáveis, repete indefinidamente a mesma escolha
a menos que o ato de servir deixe rastro.* Frentes candidatas nesta mesma casa: a fila de
oportunidades (`planejar.js` reordena por triagem, não por quantas vezes uma candidata já foi
oferecida e recusada), a faixa de labs parados (medida aqui, 6 de 6) e a de reavaliação
condicional. Custo real de testar: baixo — o gerador desta entrega já aceita qualquer raiz e
qualquer motor, e cada frente custa uma cópia de menos de um minuto mais 40 rodadas de poucos
segundos. Risco de falsa analogia: **alto onde há lease**. Os degraus de veredito e a posse de
montagem já resolvem o mesmo problema por outro mecanismo, e tratá-los como iguais foi
exatamente o erro de `OP-514`.
