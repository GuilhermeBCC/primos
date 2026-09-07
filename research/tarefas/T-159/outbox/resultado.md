---
id: research.tarefas.T-159.outbox.resultado
tipo_documento: operacao.entrega
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-2
tarefa_id: T-159
papel: agente-cientifico
bundle_id: bundle:63e25748-dc3d-4587-94ac-016fcb14e911
bundle_id_volta_1: bundle:055ba304-da0b-4c7d-a4d9-73efc1f2f7a4
criado_em: 2026-09-06
atualizado_em: 2026-09-07
---

# T-159 — com atores que não agem, a fila real repete a mesma ordem 160 de 160 rodadas; a causa não é a que `OP-626` nomeou; e o conserto proposto **não** satisfaz o critério de morte 3 do contrato

**Estado de execução:** `falhou`. O contrato original de `T-159` traz **três** critérios de
morte, e o veredito de topo é a conjunção deles, não o melhor deles:

| critério de morte do contrato original | o que faz a tarefa falhar | medido | disparou? |
|---|---|---|---|
| 1 | maior corrida da mesma ordem **menor** que `ATORES_ANTES_DE_ESCALAR` (= 2) | `maior_corrida_da_mesma_ordem` 40 em `rodadas-V1.json`, 120 em `rodadas-V1b.json` | **não** |
| 2 | ator com transição legal disponível recebendo escalada de diretor | zero linhas com `tipo_ordem` de escalada em `rodadas-V2.json` (40 rodadas) | **não** |
| 3 | depois do conserto, 40 rodadas **continuarem** sem alcançar nenhum degrau abaixo da faixa de execução | `rodadas_com_degrau_abaixo_da_execucao` recontado **0** em 40 (`recontar-degraus.js rodadas-V2.json`); `rodadas_que_alcancaram_lab` **0** | **SIM — DISPAROU** |

O critério 3 é o item que perguntava se o conserto **serve**. Ele disparou, e o contrato original
diz, com essas palavras, que nesse caso "o item não serve" e a tarefa falha. **É esse o veredito
de topo, e ele não é derrotado por nenhum dos outros dois.** A versão anterior desta entrega
declarava `passou` nomeando só o critério 1; isso estava errado e é o achado 1 de `RC-T-159`.

**O que o reescopo mudou, e o que não mudou.** Em `2026-09-07T01:49:33.653Z` (evento `000010`) o
diretor reescopou o contrato desta tarefa. O reescopo **não revoga** o critério 3: ele registra
que disparou e transforma o registro na entrega. O que se entrega aqui, portanto, é a metade (i)
do trabalho original — a medição do defeito, que sobreviveu a dois pareceres de mérito — mais o
**registro explícito** de que a metade (ii) — propor um conserto que destrave o que está abaixo —
**morreu pelo critério 3**.

**Rigor alcançado:** R2 (medição reprodutível por comando publicado, sobre cópia datada de um
estado de fila que já mudou; não é R3 porque a população medida é uma fotografia de um
instante, não uma varredura do acervo). **A volta 2 não acrescenta rigor porque não acrescenta
medição:** ela só reconta artefatos já publicados e corrige texto.

**Aviso de leitura, e ele vem antes dos números.** Duas das afirmações de `OP-626` sobre a
instância `T-127` estão **erradas**, e a corrida de repetição que ela mediu é **real e maior do
que ela disse** — mas por outra causa, em outro estado. E o conserto proposto aqui **não alcança
a faixa que `OP-626` nomeou** (`executando` e `reivindicada`): ver §5.4. Quem ler só o título vai
instalar o conserto errado.

**O número do título carrega uma ressalva que não pode viajar sem ele** (`RC-T-159-r2`, achado
3): as 160 rodadas são de **atores que recebem ordem e não fazem nada**. Com a mesma ferramenta e
o mesmo motor vivo, sobre uma cópia da fila em que a porta que travava já tinha sido liberada, o
crítico mediu **40 ordens distintas em 40 rodadas** [relato: RC-T-159-r2 achado 3; nao reproduzi] — o oposto. O que a corrida mede é uma
propriedade do **seletor**, não uma previsão de rodadas perdidas em produção. Ver §8, primeiro
item.

---

## 0. Errata da volta 2 — o que mudou nesta versão e por quê

Esta seção é nova. Ela existe porque a versão anterior desta entrega foi julgada por dois
pareceres de mérito, **ambos abertos**, e o contrato reescopado manda aplicar, item a item, o
"menor conserto" que cada um deles nomeia. Nenhuma medição nova foi feita, e por contrato não
podia ser (critério de morte 3 do contrato reescopado).

| # | achado | onde ele foi tratado |
|---|---|---|
| `RC-T-159` 1 (`bloqueante`) | veredito de topo `passou`, e resgate do critério 3 por 113 rodadas que são a mesma escalada travada da §7 | cabeçalho, acima; fim da §6 |
| `RC-T-159` 2 (`maior`) | V1 e V2 rodaram sobre cópias **diferentes**; três números da §6 não se derivam dos artefatos | §6, tabela e texto; §2 |
| `RC-T-159` 3 (`maior`) | a rival mais barata ("`T-127` deixou de ser servida") não foi construída nem excluída | §5.3, nova |
| `RC-T-159` 4 (`menor`) | `rodadas-V2.json` publica `2` onde a prosa afirma `0` | errata **dentro do JSON**, §0.1 abaixo e §8 |
| `RC-T-159` 5 (`menor`) | `ordens_distintas: 39` conta pares (pasta, estado), não pastas; a §4.1 rotula `estado` como "estado servido" | §4.1 e §6 |
| `RC-T-159` 6 (`menor`) | o título da §7 afirma "mais dois degraus"; só um foi medido no motor vivo | título da §7 |
| `RC-T-159-r2` 1 (`maior`) | o conserto **não freia** `executando` nem `reivindicada`, que é a faixa que `OP-626` nomeou | §4.1; §5, direção (a); §5.4, nova |
| `RC-T-159-r2` 2 (`menor`) | o protótipo alarga `atoresQueBateram` sem declarar | §8, item novo |
| `RC-T-159-r2` 3 (`menor`) | o número central é contingente a uma porta e a atores inertes; o título não carrega a ressalva | título e cabeçalho |

**Divergências que registro em vez de aplicar calado** (papel §9.1 — a devolução vincula o defeito
demonstrado, não a redação sugerida):

1. **`RC-T-159` achado 4 manda "regerar as duas tabelas"; eu marquei erro em uma só, e digo por
   quê.** Recontei os cinco JSON entregues com `recontar-degraus.js`, que reaplica sobre as
   `linhas` já publicadas a mesma `abaixoDaFaixaDeExecucao` exportada pelo gerador entregue.
   Existe **exatamente uma** divergência entre `resumo` publicado e recontagem, e ela está em
   `rodadas-V2.json` (publicado `2`, recontado `0`). Em `rodadas-V1.json` o campo publicado **já
   é `0`** e coincide com a recontagem: não há nada obsoleto ali para marcar, e marcar destruiria
   um `sha256` válido sem defeito por trás (papel §6 e §9.1). O que estava errado sobre `V1` era a
   **prosa** da §8 da volta 1, que dizia "os campos afetados são apenas esse contador em
   `rodadas-V1.json` e `rodadas-V2.json`"; essa frase está corrigida na §8.
2. **`RC-T-159-r2` achado 2 e o item (c) do achado 1 nomeiam consertos que ficam fora do que este
   papel pode escrever.** Marcar a linha nova com um campo que `atoresQueBateram` ignore mudaria
   `outbox/codigo/despertar-com-freio.js`, cujo `sha256` já está publicado e conferido pelos dois
   críticos, e é objeto de `T-161`. Escrever no critério de morte de `T-161` é escrever fora da
   minha outbox. Fiz a parte que me cabe: **declarei** os dois pontos aqui (§8 e §5.4), com a
   consequência escrita por extenso, e deixo nomeada a pendência de que o critério de morte de
   `T-161` ainda não a absorve — texto lido em `research/tarefas/T-161/tarefa.md`, congelado no
   bundle desta volta.

### 0.1 A decisão sobre regenerar os JSON, e por que ela é essa

`RC-T-159` achado 4 oferece duas saídas: *"regerar as duas tabelas com o gerador entregue [...],
ou marcar o campo como `obsoleto` dentro do próprio JSON"*. **Escolhi a segunda, e não é por
economia.** Regenerar seria pior que o defeito, por três razões conferíveis:

1. **a raiz das corridas não existe mais.** `resumo.root` de `rodadas-V1.json` e `rodadas-V1b.json`
   aponta para `.../scratchpad/V1-research/tarefas`, e o de `rodadas-V2.json`/`rodadas-V2b.json`
   para `.../V2-research/tarefas`. Conferi por `test -e` nas três raízes (`V1-research`,
   `V2-research`, `V5-research`): **ausentes**;
2. **a fila viva mudou desde 2026-09-06.** Uma corrida nova não reproduziria estas linhas; ela
   produziria **outro dataset** gravado com o **mesmo nome de arquivo**. Isso quebraria os
   `sha256` publicados e trocaria a evidência por baixo dos dois pareceres, que os recalcularam e
   conferiram;
3. **o contrato reescopado proíbe.** O critério de morte 3 dele diz que, se fechar qualquer um dos
   nove achados exigir rodada de medição nova, a premissa do reescopo caiu e a tarefa falha e
   volta ao diretor. Recontar linhas congeladas **não é** medição nova — não roda `despertar`
   nenhuma vez —, mas re-rodar o gerador seria.

**O `sha256` de `rodadas-V2.json` mudou, e digo exatamente o que mudou.** O arquivo agora tem um
bloco `resumo.errata_volta_2` que descreve o campo obsoleto, o valor correto, as duas linhas
responsáveis e o comando que reproduz. **O valor errado foi preservado onde estava**, de
propósito: os bytes originais são citados por `sha256` em três lugares que não se reescrevem —
`RC-T-159` achado 4, `RC-T-159-r2` item 8 de *O que não caiu*, e o campo `fonte_sha256` do evento
`000010` desta tarefa.

| artefato | `sha256` LF antes | `sha256` LF depois | bytes | o que mudou |
|---|---|---|---|---|
| `outbox/tabelas/rodadas-V2.json` | `2877e5bb964e8cd6dabd09342cd80ce9c6a27e35908db64379ffd591e61c5cb3` | `ff8169cdf6cfa2637a2edd3dd9aa418bbf41e1a68298cdf4d21e6ee390128016` | 17939 → 20913 | acrescentado `resumo.errata_volta_2`; `linhas` e os demais campos de `resumo` **bit-idênticos**, conferido por comparação estrutural contra a cópia congelada em `bundle/arquivos/` |
| `outbox/tabelas/rodadas-V1.json`, `-V1b`, `-V2b`, `-V5` | — | **inalterados** | — | nenhuma divergência entre `resumo` e recontagem; nada a marcar |
| `outbox/codigo/recontar-degraus.js` | — | `4e46d2617cf789c18ffb8f9a549bc249ee9ad3bb9822e7d0e934f586fad45871` | 5229 | **novo**: o comando que reproduz a errata |

Comando publicado, e ele é o que produz todo número desta volta:

```
node research/tarefas/T-159/outbox/codigo/recontar-degraus.js
node research/tarefas/T-159/outbox/codigo/recontar-degraus.js rodadas-V2.json
```

### 0.2 Anomalia encontrada na montagem da volta 2, e que não silencio

`research/ferramentas/despertar.js` **mudou no disco** depois desta entrega, por outro ator. O
`build` do bundle da volta 2 recusou com `HASH_MISMATCH` e o `refresh` registrou a deriva:

| | valor |
|---|---|
| `sha256` que esta entrega publica (e que as medições rodaram contra) | `2430084a1d2428db263f2033563bb9fc3b57f4eba6d654364dc55f2210742140` |
| `sha256` do arquivo no disco em 2026-09-07 | `2b9b752ad024ec6d84c480764169b1ed8981e9df407460115a75dc66f048689d` (96113 bytes) |
| commit | `2b41bef2` (2026-09-06) |
| tamanho da mudança | `git diff 82676f17 2b41bef2 -- research/ferramentas/despertar.js` → `1 file changed, 41 insertions(+), 3 deletions(-)` |

O bloco novo se identifica, no próprio comentário, como `Z-056`, e acrescenta duas funções
(`freioDoParecer`, `avisoDoFreio`) que roteiam aviso ao diretor na faixa de **bloqueada**. Isso
**não** é o conserto de `T-159` e **não** toca nenhuma faixa medida aqui. O pino publicado por
esta entrega continua autenticando o arquivo contra o qual as medições rodaram — é por isso que
ele não foi reescrito (papel §6 e §9.1) — mas **quem for reproduzir `T-159` hoje pega outro
`despertar.js`**. O limite fica declarado; nada aqui afirma que `Z-056` esteja certo ou errado.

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

**Censo da cópia, por estado** (`listTasks`, 2026-09-06, tomado logo após o evento 000007 de
`T-127`): `concluida` 75, `cancelada` 28, `criada` 17, `bloqueada` 13, `contexto_pendente` 13,
`falhou` 9, `em_conformidade` 1 (T-148), `executando` 1 (T-159, com lease viva — é esta tarefa),
`reivindicada` 1 (T-108, com lease viva), `resultado_entregue` 1 (T-127). Total 159.

> **Correção da volta 2 (`RC-T-159`, achado 2).** A volta 1 chamava este censo de *"a base de
> todas as corridas"*. **Ele não é.** Ele descreve **uma** cópia, tomada num instante, e as
> corridas rodaram sobre **duas** cópias distintas — os `resumo.root` dos artefatos dizem
> `.../scratchpad/V1-research/tarefas` para `rodadas-V1.json`/`-V1b` e
> `.../scratchpad/V2-research/tarefas` para `rodadas-V2.json`/`-V2b`. Este censo pertence ao
> lado V1. **Nenhum artefato publica censo da cópia V2**, e nenhum foi tomado. O que se sabe da
> cópia V2 é o que ela serviu: recontando as linhas dos dois JSON daquele lado
> (`recontar-degraus.js`), 31 pastas distintas, das quais **30 nunca foram servidas do lado V1**
> — entre elas `T-153`, `T-154`, `T-155` e `T-156`. Do lado V1 nada se pode inferir sobre o
> conteúdo da cópia: as 160 rodadas serviram **uma** pasta só (`T-127`), então a ausência de uma
> tarefa nas linhas de V1 não é prova de que a cópia não a continha.

## 3. O que reproduzi — e é pior do que `OP-626` mediu

Comando (motor vivo, `research/ferramentas/despertar.js`, `sha256` LF
`2430084a1d2428db263f2033563bb9fc3b57f4eba6d654364dc55f2210742140`; `wc -c` devolve
`93090 research/ferramentas/despertar.js`) — **esse pino e desta corrida, e o arquivo no disco
mudou depois, por outro ator: ver §0.2**:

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

> **Rótulo corrigido na volta 2 (`RC-T-159`, achado 5).** A coluna 1 lê-se "estado servido", mas o
> campo `estado` das linhas dos JSON é o estado **depois** da transição, não o servido:
> `despertar` sobrescreve `ordem.estado_atual` quando a reserva passa. Por isso a mesma pasta
> aparece duas vezes na distribuição de `rodadas-V2.json`, em dois estados. Recontado com
> `recontar-degraus.js rodadas-V2.json`: **39** pares `(tarefa|papel|estado)` distintos para
> **27** pastas distintas servidas — as 12 de diferença são pastas contadas num segundo estado.
> `ordens_distintas` é medida legítima de **movimento da fila**; não é contagem de pastas, e o
> nome honesto do campo seria `estado_apos`.

Medido, não deduzido: na corrida V2 (§6), **25** pastas distintas transicionaram para
`montando_contexto` (`estado_final_das_pastas_tocadas` de `recontar-degraus.js`) e **nenhuma** foi
servida duas vezes seguidas — a posse barra o segundo ator, que segue para a próxima candidata
(`recusadas` cresce, a fila anda). É o comportamento oposto ao que a revisão adversarial
descreveu.

**Veredito:** a revisão adversarial (`montando_contexto`) está **errada** para ator inédito;
o dono (`executando`) está **certo como classe** — `executando` e `reivindicada` são de fato as
duas faixas sem proteção nenhuma — mas **errado como instância**, porque a fila real não tinha
nenhuma pasta abandonada nesse estado quando ele mediu. Ver §4.2.

> **A linha que faltava, e ela é o achado 1 de `RC-T-159-r2`.** Dizer que `executando` e
> `reivindicada` "são as duas faixas sem proteção nenhuma" e parar aí esconde a consequência que
> importa para quem for instalar o conserto: **nessa faixa o contador de `despertar.js:1111-1112`
> ENCHE e mesmo assim não freia.** É o oposto do que acontece em `resultado_entregue`, onde o
> contador fica vazio (§3.1). O crítico mediu: numa raiz com uma única pasta em `executando` e a
> lease reescrita para o passado, 8 rodadas de ator inédito gravaram **8 linhas** em
> `tentativas.jsonl` e serviram **a mesma ordem 8 de 8** [relato: RC-T-159-r2 achado 1; nao reproduzi], com motor vivo **e** com o protótipo —
> resultados idênticos. Logo `atoresQueBateram` devolve 8 contra `ATORES_ANTES_DE_ESCALAR` = 2.
> **É exatamente o que `OP-626` afirmou**, e é a faixa que o conserto proposto aqui **não
> alcança**. Ver §5.4. *(Medição de `RC-T-159-r2`, achado 1; citada com caminho, não remedida —
> a volta 2 não roda medição.)*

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

- **(a) expirar a reivindicação por tempo** — **não aplicável à instância medida** (§4.2: `T-127`
  parou em `contexto_pronto`, não por reivindicação abandonada) e a única que mexe em norma: uma
  transição sem ator no ledger. **A classe, porém, segue viva** — a volta 1 escreveu aqui
  "descartada por medição, não por gosto", e isso generalizava de uma instância para a faixa
  inteira. `RC-T-159-r2` mediu a faixa e ela não está resolvida: ver §5.4. O que a medição desta
  entrega descarta é (a) **como explicação de por que `T-127` parou**, não (a) como direção de
  conserto para `executando`/`reivindicada`;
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

### 5.3 A explicação rival mais barata, que a volta 1 não construiu (`RC-T-159`, achado 3)

**A rival é: "`T-127` deixou de ser servida".** Qualquer intervenção que retire `T-127` da faixa
produz a mesma tabela da §6 — pares distintos 39, 25 pastas andando, maior corrida 2. Uma linha
que pule uma candidata cuja reserva acabou de ser recusada nesta visita, **sem** gravar
`recusa_de_reserva` no ledger, **sem** contar atores distintos e **sem** rotear para
`servirEscalada`, daria o mesmo número. **V2 não distingue as duas intervenções, e esta entrega
não construiu a alternativa.** Declaro o limite, que é o mesmo tipo dos nove da §8:

- **metade 1 do conserto — gravar `recusa_de_reserva` e frear.** Medida por V2, e a medição a
  sustenta;
- **metade 2 — devolver a candidata freada como escalada de diretor no fim da seleção.** **Não há
  medição nenhuma que a sustente.** Em V2 ela nunca disparou (zero linhas de
  `escalada_esgotamento` em 40 rodadas — é por isso que o critério de morte 2 não disparou). O
  único lugar desta entrega onde o destino `servirEscalada` aparece **medido** é V2b, e ali ele é
  um laço de 113 rodadas sem progresso (§7). Ou seja: **a metade não-medida do conserto roteia
  para o único destino que esta entrega mediu como travado.**

O argumento de construção acima (nos quatro degraus de veredito `faixa.proximo` é `null`, logo o
freio nunca arma ali) continua válido **contra reintroduzir `OP-514`**; ele **não** é evidência de
que a metade 2 seja necessária, nem de que seu destino funcione.

Registro que a rival **procede e foi reproduzida por terceiro**: `RC-T-159-r2` refez a tabela da
§6 com o protótipo sobre uma pasta diferente (`T-159` no lugar de `T-127`) e obteve o mesmo
resultado — o que é exatamente o que se espera de uma rival que não depende de qual pasta é.

### 5.4 O que este conserto **não** alcança: `executando` e `reivindicada` (`RC-T-159-r2`, achado 1)

Esta subseção é a consequência que a volta 1 não escreveu, e ela muda o que quem instalar o
conserto deve esperar dele.

| faixa | o contador de `despertar.js:1111-1112` | o freio proposto arma? | medido |
|---|---|---|---|
| `resultado_entregue` e as outras faixas com aresta e porta | fica **vazio** — nada é gravado no ledger (§3.1) | **sim**: o protótipo passa a gravar `recusa_de_reserva`, e é essa linha nova que o freio lê | V2, §6 |
| `executando`, `reivindicada` | **enche** — 8 linhas em 8 rodadas [relato: RC-T-159-r2 achado 1] | **não, nunca**: nessas faixas `faixa.proximo` é `null`, `--reservar` não tenta aresta nenhuma, `recusa_de_reserva` jamais é gravada, e o freio lê **só** `atoresComReservaRecusada` | `RC-T-159-r2`, achado 1: 8 de 8 rodadas idênticas com e sem o protótipo |

**Três consequências, e escrevo as três porque nenhuma delas estava na volta 1:**

1. **a faixa que `OP-626` nomeou continua sem freio depois deste conserto.** `OP-626` fala de
   reivindicação abandonada em `executando`; o diagnóstico dela — "o contador é calculado e não
   freia" — está **certo nessa faixa** e é ali que o protótipo é idêntico ao motor vivo;
2. **instalar o protótipo NÃO fecha `OP-626`.** O conserto cobre **uma** das duas classes de fome
   medidas nesta casa (porta que recusa aresta servível), não as duas. Encerrar `OP-626` como
   resolvida depois de instalar seria fechar uma oportunidade cujo objeto nem foi tocado;
3. **o critério de morte de `T-161` hoje não diz isso.** Li o texto vigente em
   `research/tarefas/T-161/tarefa.md` (congelado no bundle desta volta): ele reprova a instalação
   se a suíte falhar, se `maior_corrida_da_mesma_ordem` passar de `ATORES_ANTES_DE_ESCALAR` para
   pasta cuja ordem chegou com `reserva_recusada`, ou se um degrau de veredito passar a receber
   `escalada_esgotamento`. **Nenhum dos três exercita `executando` nem `reivindicada`** — todos os
   três dependem de `reserva_recusada` ou de degrau de veredito. **Não escrevo em `T-161`**: este
   papel só escreve na própria outbox. Deixo a pendência nomeada aqui, que é onde ela pode viver.

**Não é hipotético, e tem data:** o crítico registrou `research/tarefas/T-108` em `executando`
com lease de `agente-2` expirando em `2026-09-06T18:33:55.209Z` [relato: RC-T-159-r2, secao Oportunidades; nao conferi o arquivo de lease]. Se não for renovada, a fila real
ganha a instância exata de `OP-626` numa faixa **acima** de todo o estoque de montagem, e nem o
motor vivo nem o protótipo a freiam. *(Observação com prazo, herdada de `RC-T-159-r2`; não a
remedi — a volta 2 não roda medição.)*

## 6. Medição do conserto (duas cópias diferentes, mesmo gerador, mesmo número de rodadas)

```
node research/tarefas/T-159/outbox/codigo/medir-rodadas.js \
  --root <copia-2>/tarefas --n 40 --prefixo v2 --motor freio --saida rodadas-V2.json
```

> **Aviso que a volta 1 não dava, e é o achado 2 de `RC-T-159`.** A volta 1 abria esta seção com
> *"(mesma cópia-base, mesmo gerador, mesmo número de rodadas)"*. **As duas colunas abaixo não
> são um A/B sobre a mesma população.** V1 rodou sobre `.../scratchpad/V1-research/tarefas` e V2
> sobre `.../scratchpad/V2-research/tarefas` — duas cópias, tiradas em instantes diferentes, e o
> lado V2 serviu 30 pastas que o lado V1 nunca serviu, entre elas `T-153` a `T-156` (§2). A
> **direção** do resultado não cai por
> isso — o mecanismo é determinístico e `T-127` bloquearia qualquer cópia que a contivesse
> naquele estado —, mas o **controle declarado** cai: isto é uma corrida sobre uma cópia contra
> uma corrida sobre outra, sem censo publicado para a segunda.

| | motor vivo (V1) | motor com freio (V2) |
|---|---|---|
| rodadas | 40 | 40 |
| pares `(tarefa\|papel\|estado)` distintos (campo `ordens_distintas`) | **1** | **39** |
| maior corrida da mesma ordem | **40** | **2** |
| rodadas servindo `T-127` | 40 | **2** |
| rodadas com reserva recusada | 40 | **2** |
| **pastas distintas servidas** | **1** | **27** |
| **pastas distintas que transicionaram** | **0** | **25** |
| rodadas de transição efetivada | **0** | **37** |
| segundos_por_rodada | 0.45 | **0.285** |

As três linhas de pasta e de transição (`pastas distintas servidas`, `pastas distintas que
transicionaram`, `rodadas de transição efetivada`) **não existem no `resumo` dos artefatos**: são
recontadas das `linhas` de `outbox/tabelas/rodadas-V1.json` e `rodadas-V2.json` por
`node research/tarefas/T-159/outbox/codigo/recontar-degraus.js`. Correções da volta 2: onde a
volta 1 publicava "pastas que mudaram de estado: **28**", a recontagem dá **25**; e onde ela
chamava **39** de "ordens distintas", a chave é o par `(tarefa|papel|estado)` com `estado`
**posterior** à transição, para **27** pastas distintas (§4.1).

O ledger de `T-127` depois da corrida com freio:

```
{"ator":"agente-3","estado":"contexto_pronto","recusa":true}
{"ator":"agente-2","estado":"contexto_pronto","recusa":true}
{"ator":"v2-001","estado":"resultado_entregue","recusa_de_reserva":"PROPOSTAS_PENDENTES"}
{"ator":"v2-002","estado":"resultado_entregue","recusa_de_reserva":"PROPOSTAS_PENDENTES"}
```

Duas linhas novas, exatamente `ATORES_ANTES_DE_ESCALAR`, e o freio armou na terceira rodada.
Da rodada 3 à 40 a fila andou. **Nenhum artefato publica censo final da cópia V2, e nenhum foi
tomado** — a volta 1 afirmava aqui um censo (`montando_contexto` 28, `criada` 2,
`contexto_pendente` 0) que não se deriva de nada publicado, e a frase está retirada. O que se
deriva das linhas, por `recontar-degraus.js rodadas-V2.json`, é o estado final das **pastas
tocadas**: `montando_contexto` 25, `em_conformidade` 1 (T-148), `resultado_entregue` 1 (T-127) —
27 pastas ao todo, e nada sobre as demais pastas da cópia, que a corrida não tocou. Dados em
`outbox/tabelas/rodadas-V2.json` (`sha256` LF
`ff8169cdf6cfa2637a2edd3dd9aa418bbf41e1a68298cdf4d21e6ee390128016` desde a errata da volta 2;
era `2877e5bb964e8cd6dabd09342cd80ce9c6a27e35908db64379ffd591e61c5cb3` antes dela — §0.1).

**Critério de morte 2 — NÃO disparou, e o controle é a própria corrida.** O freio armou em
**1 de 27** pastas servidas: exatamente aquela cuja porta recusou a reserva. As outras 26 —
incluindo `T-148` em `em_conformidade`, um degrau de veredito, servido normalmente como
`revisor-integrador` — receberam a **ordem normal**, não escalada. Nenhum ator com transição
legal disponível recebeu escalada de diretor.

**Critério de morte 3 — DISPAROU.** Nas 40 rodadas com freio, **zero** degraus abaixo da faixa de
execução foram alcançados e **zero** rodadas alcançaram lab
(`recontar-degraus.js rodadas-V2.json`: `rodadas_com_degrau_abaixo_da_execucao` 0,
`rodadas_que_alcancaram_lab` 0). O item 3 do contrato pergunta se o conserto destrava o que está
abaixo, e a resposta medida é **não**.

**O resgate que a volta 1 tentou aqui é circular, e está retirado.** A volta 1 argumentava que o
critério estava "satisfeito no espírito" porque em V2b — mais 120 rodadas na mesma cópia, depois
de o estoque de montagem drenar — a seleção passou a alcançar degraus abaixo da faixa de execução
em **113 de 120** rodadas. **Essas 113 rodadas são exatamente as 113 rodadas que a §7 reporta como
o defeito remanescente.** Recontei as linhas de `rodadas-V2b.json` uma a uma:

- as 113 linhas com `tipo_ordem: "escalada_esgotamento"` são as rodadas **8 a 120**;
- **todas as 113** são a mesma tripla `T-128 | diretor | montando_contexto`;
- **todas as 113** têm `proximo: null`, e **zero** delas efetivou transição;
- em 120 rodadas houve **7** transições efetivadas, todas nas rodadas 1 a 7.

E a métrica que produz o **113** não mede o que a frase da volta 1 afirmava: em
`outbox/codigo/medir-rodadas.js`, `abaixoDaFaixaDeExecucao` devolve `true` para
`tipo_ordem === "escalada_esgotamento"` **por auto-declaração da ordem**, não por observação de
progresso. Chamar isso de "a seleção passou a alcançar degraus abaixo" é usar o mesmo conjunto de
linhas como prova de que a fila destravou (§6) e como prova de que a fila continua travada (§7).
**Não ofereço mais essas 113 rodadas como satisfação do critério 3**; elas são o defeito, não a
solução, e o critério 3 disparou.

## 7. Anomalia que não silencio: o mesmo defeito está em mais um degrau medido no motor vivo, e num segundo medido só no protótipo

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

**A ressalva que o título da volta 1 não carregava (`RC-T-159`, achado 6):** das duas faixas
extras, a de **lab** (V5, 6 de 6) rodou com `"motor":"vivo"`; a da **escalada** (V2b, 113 de 120)
rodou com `"motor":"freio"` — o protótipo. Conferido nos campos `resumo.motor` dos dois arquivos
por `recontar-degraus.js`. **Não há medição de motor vivo para a faixa de escalada**, e o título
da §7 agora diz isso.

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
  declara esse limite e eu declaro. **A volta 2 acrescenta a medição que fecha isto
  (`RC-T-159-r2`, achado 3):** o crítico rodou a mesma ferramenta, o mesmo motor **vivo** e sem
  conserto nenhum, sobre duas cópias da fila real tiradas com uma hora de diferença — na cópia A,
  com as propostas desta outbox ainda pendentes, 40 rodadas deram **1** ordem distinta e maior
  corrida **40**; na cópia B, com as propostas já decididas por `agente-1`, as mesmas 40 rodadas
  deram **40** ordens distintas e maior corrida **1**. O que separa "fila congelada" de "fila
  andando" **não é o motor: é um ato de um ator**, e a própria ordem nomeia o comando que o faz.
  O `160 de 160` do título vale **com atores que não agem**, e a ressalva viaja junto com o
  número — está no título e no cabeçalho desde a volta 2;
- **a primeira versão do gerador tinha um defeito de métrica, e ele está corrigido no arquivo
  entregue.** `rodadas_com_degrau_abaixo_da_execucao` contava por **papel** (`diretor`,
  `curador`, `planejador`) e marcou 2 falsos positivos em 40 na corrida V2: `T-147` está em
  `contexto_pendente` e tem `papel: diretor` como papel EXECUTOR. A versão entregue conta por
  **estado servido** (`abaixoDaFaixaDeExecucao`), e os JSON de `outbox/tabelas/` foram gerados
  antes da correção para V1/V2 e depois dela para V1b/V2b/V5. **Correção da volta 2 (`RC-T-159`,
  achado 4):** a volta 1 dizia que "os campos afetados são apenas esse contador em
  `rodadas-V1.json` e `rodadas-V2.json`" e deixava o artefato como estava, de modo que quem
  reproduzisse lia `2` enquanto a prosa dizia `0`. Recontei os cinco JSON com
  `recontar-degraus.js` e existe **exatamente uma** divergência entre `resumo` publicado e
  recontagem, em `rodadas-V2.json` (publicado `2`, recontado `0`); as duas linhas responsáveis são
  `i=35` e `i=36`, ambas `T-147 | diretor`, em `contexto_pendente` e `montando_contexto`. Em
  `rodadas-V1.json` o campo publicado **já é `0`**: ele nunca esteve errado, porque nenhuma das 40
  linhas de V1 tem papel de rodapé. O artefato `rodadas-V2.json` foi corrigido **dentro do
  próprio JSON** (bloco `resumo.errata_volta_2`, com o comando que reproduz); `rodadas-V1.json`
  ficou intocado. Detalhes, `sha256` antigo e novo, e por que não regerei: §0.1;
- **o protótipo alarga `atoresQueBateram` sem declarar (`RC-T-159-r2`, achado 2), e o impacto
  medido hoje é zero.** `atoresQueBateram` seleciona por `if (!t.recusa)`; a linha nova que o
  protótipo grava é `{"ator","estado","recusa_de_reserva":"<CODIGO>"}` e **não** tem o campo
  `recusa`, então ela passa a contar como "bateu". Isso muda `tentativasSemProgresso`
  (diagnóstico) e, em princípio, `atoresQueBateram(dir, "bloqueada")`, que porteia dois degraus.
  O crítico conferiu que hoje o impacto é **zero** — os degraus que leem a chave `bloqueada`
  servem com `proximo_estado: null`, então nenhuma linha `recusa_de_reserva` é gravada com
  `estado: "bloqueada"`, e em 262 rodadas de revisão nenhuma apareceu [relato: RC-T-159-r2 achado 2; nao reproduzi]. É **acoplamento não
  declarado, não defeito observado**, e agora está declarado. O menor conserto que o parecer nomeia
  (marcar a linha nova com um campo que `atoresQueBateram` ignore, ou prender o comportamento com
  um caso na suíte) mora dentro de `despertar-com-freio.js` ou do critério de morte de `T-161`;
  este papel não escreve em nenhum dos dois, e a divergência está registrada em §0;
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
  da `outbox/` (§10), então `research/ferramentas/despertar.js` está **intocado por mim** —
  `sha256` LF `2430084a1d2428db263f2033563bb9fc3b57f4eba6d654364dc55f2210742140` no instante
  desta medição. **Não por todos:** outro ator o mudou depois (§0.2). A consequência
  honesta: **os testes de `research/testes/operacao.test.js` que fixam `OP-099/OP-514` e o
  esgotamento não exercitaram o protótipo.** O controle que fiz no lugar é a corrida V2 (§6),
  que é o próprio critério de morte de `OP-514` medido na fila real. Instalar e rodar a suíte
  é trabalho da tarefa que aplicar o conserto. **Este limite foi fechado por terceiro, e o
  resultado é favorável:** `RC-T-159-r2` redirecionou o `require` de
  `research/ferramentas/despertar.js` para o protótipo por preload e rodou
  `node --test research/testes/operacao.test.js` — **182 testes, 182 `pass`, 0 `fail`** [relato: RC-T-159-r2, item 4 de "O que nao caiu"; nao reproduzi], o mesmo
  número da linha de base, incluindo os dois casos de `OP-099/OP-514` e de esgotamento. Ressalva
  que fica, e é do próprio parecer: **nenhum caso da suíte exercita `recusa_de_reserva`**, então
  verde significa "sem regressão", não "coberto". *(Medição do crítico, citada com caminho; a
  volta 2 não a refez.)*;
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

> **Estado desta subseção na volta 2.** O texto abaixo descreve `2026-09-06`, quando as propostas
> desta outbox estavam pendentes. Elas foram decididas por `agente-1` na mesma rodada, e o
> controle vivo virou medição de terceiro: é exatamente a "cópia B" de `RC-T-159-r2`, achado 3,
> citada na §8. Mantenho o texto como registro do que foi observado, não como descrição do agora.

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

> **Estas três linhas são de `2026-09-06`, e a volta 2 NÃO as refez.** Rodar a suíte ou o
> preflight de novo seria medição nova, que o critério de morte 3 do contrato reescopado proíbe,
> e leria o repositório fora do bundle congelado, que o papel §10 proíbe na etapa 1. Elas
> descrevem o instante da volta 1 e não afirmam nada sobre o estado do repositório hoje. O que a
> volta 2 sabe do repositório de hoje está na §0.2, e veio do `build` do próprio bundle.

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

## 10. O que esta entrega **não** afirma, e o que continua aberto (volta 2)

Escrito por último de propósito, porque é a parte que mais viaja mal quando fica implícita.

1. **Não afirmo que o conserto proposto sirva.** O critério de morte 3 do contrato original
   perguntava isso e **disparou** (§6). O que a medição sustenta é mais estreito: o protótipo
   destrava **um** degrau — a faixa com aresta e porta —, e o degrau seguinte sem freio vira o
   novo gargalo (§7);
2. **Não afirmo que instalar o protótipo feche `OP-626`.** Ele não alcança `executando` nem
   `reivindicada`, que é a faixa que `OP-626` nomeou (§5.4). `OP-626` segue apontando para esta
   tarefa e **não** é coberta pelo que se instala em `T-161`;
3. **Não afirmo que a metade "escalada" do conserto seja necessária, nem que funcione.** Ela nunca
   disparou em V2, e o único lugar onde seu destino aparece medido é o laço de 113 rodadas de V2b
   (§5.3, §7);
4. **Não afirmo A/B controlado entre V1 e V2.** São duas cópias, tiradas em instantes diferentes,
   e não há censo publicado da segunda (§2, §6);
5. **Não afirmo nada sobre `Z-056`**, que mudou `research/ferramentas/despertar.js` depois desta
   entrega (§0.2). Só registro que quem reproduzir `T-159` hoje pega outro arquivo;
6. **Não promovo claim, não classifico e não fecho parecer.** `RC-T-159` (bloqueante) e
   `RC-T-159-r2` (maior) continuam **abertos**, e fechá-los é ato do `revisor-crítico`, depois de
   ver esta correção. A barra de promoção é `AGENTS.md` §2.5 e quem a atravessa é o
   `revisor-integrador`;
7. **Não instalei nada.** `research/ferramentas/despertar.js` continua sem uma linha minha; a
   instalação é objeto de `T-161`;
8. **Não refiz nenhuma medição, e isso é contrato, não preguiça.** Tudo que a volta 2 acrescenta
   sai de `recontar-degraus.js` sobre linhas já publicadas, ou é citação com caminho de um dos
   dois pareceres — marcada como `[relato: ...]` onde aparece.

**Pendência nomeada que não posso escrever eu mesmo:** o critério de morte de `T-161` não diz que
instalar o protótipo deixa `executando` e `reivindicada` sem freio, nem que a instalação não
fecha `OP-626`. Ler §5.4, item 3. Corrigir aquele critério é ato de `diretor`; esta entrega o
deixa registrado e não o executa.
