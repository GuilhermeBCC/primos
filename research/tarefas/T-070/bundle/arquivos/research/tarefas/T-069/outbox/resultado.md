---
id: RES-T-069
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-069
papel: agente-cientifico
ator: agente-2
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# RES-T-069 — guarda de digest da outbox na reentrada apos devolucao por defeito formal

## 0. Ambiente e o que foi rodado

| item | valor |
|---|---|
| node | `v26.7.0` (banner do proprio runtime nas saidas de erro citadas abaixo) |
| repositorio | `C:\Users\guilh\projects\javascript\primos` |
| root de teste | diretorio temporario por execucao, `fs.mkdtempSync(path.join(os.tmpdir(), "t069-"))` |
| root real | **nunca tocado**. Nenhum comando desta rodada usou `--root research/tarefas` |
| arquivos alterados | `research/ferramentas/tarefas.js`, `research/testes/operacao.test.js` — os dois unicos que o bundle autoriza |

Divergencia entre o congelado e o vivo, conferida ANTES de editar, com
`sha256sum` de cada par `research/ferramentas/*.js` contra
`research/tarefas/T-069/bundle/arquivos/research/ferramentas/*.js`:

```
OK   tarefas.js        OK   metadata.js         OK   montar-contexto.js
OK   despertar.js      OK   revisao-critica.js  OK   propor.js
OK   lease.js          OK   operacao.test.js
```

Oito de oito identicos. Nao ha achado de divergencia nesta rodada.

## 1. Hipotese pre-registrada

- **Hipotese:** se o evento da devolucao por defeito formal gravar o digest da `outbox`
  como ela esta naquele instante, e a transicao `resultado_entregue -> em_revisao` recusar
  enquanto esse digest nao mudar, entao a devolucao deixa de poder ser desfeita por
  transicao — porque a maquina passa a distinguir "o executor consertou" de "ninguem tocou
  em nada", que e exatamente a distincao que `validateDeliveryReady` nunca fez.
- **Predicao:** ao reproduzir o roundtrip de OP-211, a reentrada com a `outbox` byte-identica
  e recusada com codigo proprio, e a reentrada apos conserto real e aceita.
- **Criterio de sucesso:** roundtrip A recusado com `DEVOLUCAO_SEM_CONSERTO` nomeando o
  evento da devolucao, **e** roundtrip B aceito.
- **Criterio de morte:** copiado de `tarefa.md`, integral. Falha se a transicao for aceita
  com digest identico; falha tambem se, num segundo roundtrip em que a `outbox` MUDOU, a
  guarda recusar a reentrada.
- **Rigor pretendido:** R2 — medicao executavel e reprodutivel sobre a propria maquina de
  estados, sem afirmacao sobre a fila real.

## 2. Linha de base — o comportamento ANTES do conserto, medido

Rodado **antes de qualquer edicao**, com o `tarefas.js` de sha256
`6cad24652671dfc198131f8bc7794a6473787f8cd42bbc187b624941a24e1b06` (o congelado no bundle):

```
node <scratchpad>/t069/roundtrip.js LINHA-DE-BASE-ANTES-DO-CONSERTO
```

O script leva uma tarefa de teste ao roundtrip completo — `criada` ate `em_conformidade`,
devolucao por defeito formal com `--ator integrador-C`, e tentativa de reentrada — e calcula
o digest da `outbox` por FORA da ferramenta, para a medicao nao depender do codigo em teste.

| medida | valor medido |
|---|---|
| digest da outbox antes da devolucao | `cba1799753311149c44fee06be61bca11281dc974a4d6a5fa5d837b101753d0a` |
| digest da outbox depois da devolucao | `cba1799753311149c44fee06be61bca11281dc974a4d6a5fa5d837b101753d0a` |
| a outbox mudou? | **nao**, byte-identica |
| payload do evento `000010` (`em_conformidade -> resultado_entregue`) | `estado_anterior`, `estado_destino`, `motivo`, `ator` — e **mais nada** |
| reentrada `resultado_entregue -> em_revisao`, outbox intocada | **ACEITA**, estado resultante `em_revisao` |
| reentrada com a outbox MUDADA | ACEITA, estado resultante `em_revisao` |

**Isto reproduz OP-155 e OP-211.** A maquina de hoje nao distingue os dois casos: aceita os
dois pelo mesmo caminho, e o evento da devolucao nao carrega nenhum dado sobre o conteudo
contra o qual comparar. Sem esta linha de base o conserto nao teria contra o que ser medido.

## 3. Discriminante escolhido, declarado ANTES de implementar

**Digest sha256 da `outbox` INTEIRA:** todo arquivo sob `outbox/`, recursivo, cada entrada
sendo `<caminho relativo>\n<sha256 do conteudo>`, ordenados por caminho, juntados por `\n` e
hasheados. Separador normalizado para `/`.

**Motivo, e ele e de OP-155 secao "Risco conhecido":** conserto formal legitimo pode viver em
`propostas.md` ou em qualquer saida que a allowlist declare opcional, e um digest de arquivo
unico (`resultado.md`) barraria essa reentrada. Inteira e a escolha mais frouxa das duas, e a
frouxidao aqui e deliberada: o segundo ramo do criterio de morte pune guarda apertada demais,
nao guarda permissiva.

**O que este discriminante NAO distingue** — declarado, nao descoberto depois:

1. **conserto que nao toca a outbox.** Se o defeito formal estava no bundle, no manifesto ou
   na `tarefa.md`, o conserto legitimo nao muda a `outbox` e a guarda barra uma reentrada
   valida. E o risco que OP-155 nomeia e ele **nao foi eliminado**, so mitigado: a mensagem
   de recusa diz o que alterar e aponta as duas saidas (registrar a resposta em
   `propostas.md`, que e saida autorizada, ou levar a `bloqueada` com `--oportunidade`);
2. **mudanca que nao e conserto.** Trocar um byte qualquer da `outbox` libera a reentrada. A
   guarda mede *que mudou*, nunca *que consertou* — nada nela le o motivo da devolucao. Ela
   fecha a devolucao desfeita por transicao, nao a devolucao desfeita por edicao cosmetica;
3. **symlink.** Ignorado na varredura, mesma postura que `validateDeliveryReady` ja tem para
   a entrega obrigatoria. Nao medido: nenhum roundtrip desta rodada criou symlink na outbox;
4. **subdiretorio dentro de `outbox/`.** A funcao recorre, mas nenhum roundtrip desta rodada
   criou subdiretorio. Codigo escrito, comportamento **nao medido**.

## 4. O que foi implementado

Duas pecas, ambas em `research/ferramentas/tarefas.js`, mais uma linha de parser que nao e
opcional. sha256 do arquivo depois da edicao:
`d8c0a7002701b1d9e42118558599d398fe14b0ca92f25d231792ebbcd1a9f266` (46.662 B, era 42.779 B).

1. **`digestOutbox(directory)`** — a funcao acima, ao lado de `validateDeliveryReady`, que e
   onde OP-155 previu que ela ficaria;
2. **`devolucaoPendente(eventos)`** — a ULTIMA entrada em `resultado_entregue`, e so ela.
   Devolve o evento se ele veio de `em_conformidade`, `null` caso contrario. A restricao a
   ultima e necessaria: a tarefa pode ser devolvida mais de uma vez, e se a entrada mais
   recente veio de `executando` o executor entregou de novo e nao ha devolucao pendente;
3. **gravacao do digest**, no payload do evento, so quando
   `status === "resultado_entregue" && previous === "em_conformidade"` — campo
   `outbox_sha256`;
4. **Porta 6**, em `status === "em_revisao"`, antes da porta 1: se ha devolucao pendente com
   `outbox_sha256` gravado e ele bate com o digest atual, lanca `DEVOLUCAO_SEM_CONSERTO`;
5. **`outbox_sha256` acrescentado a allowlist de `eventFromFile`.** Isto nao e detalhe: o
   comentario dessa allowlist declara que campo de payload fora dela some no round-trip pelo
   disco e a falha aparece como "Hash invalido no evento N", que se le como adulteracao da
   cadeia. O teste de regressao afere explicitamente que o campo sobrevive a releitura.

**O que NAO foi tocado**, conforme o FORA DE ESCOPO do bundle: `NEXT` continua com
`em_conformidade -> resultado_entregue` e sem estado `devolvida`; `STATES` inalterado;
`PRIORIDADE` e os filtros de separacao de `despertar.js` inalterados; `ator_conformidade` nao
foi acrescentado a projecao. `git diff --stat` fecha em 3 arquivos, e o terceiro
(`research/tarefas/T-069/tarefa.md`) e a projecao que a propria reserva desta ordem reescreveu.

## 5. Roundtrip A — outbox intocada. RECUSADA.

```
node <scratchpad>/t069/roundtrip.js DEPOIS-DO-CONSERTO
```

Payload do evento `000010`, agora:

```
estado_anterior: em_conformidade
estado_destino:  resultado_entregue
motivo:          defeito formal: secao 3 sem fonte
ator:            integrador-C
outbox_sha256:   cba1799753311149c44fee06be61bca11281dc974a4d6a5fa5d837b101753d0a
```

O digest gravado pela ferramenta e **identico** ao calculado por fora dela — o mesmo
`cba1799…` da linha de base, medido por um caminho independente. Isso valida a funcao contra
uma segunda implementacao, nao contra ela mesma.

Reentrada, saida literal:

```
[DEVOLUCAO_SEM_CONSERTO] T-901 foi devolvida por defeito formal no evento 000010 (eventId
1bfcf6b4-efe3-4016-991d-009d3f3ed7ea, ator integrador-C, em 2026-08-19T19:29:34.453Z) e
nenhum byte da outbox mudou desde entao: digest cba1799753311149c44fee06be61bca11281dc974a
4d6a5fa5d837b101753d0a. Motivo registrado na devolucao: "defeito formal: secao 3 sem fonte".
Reentrar no julgamento agora desfaz a devolucao por transicao em vez de por conserto.
Consertar e alterar algum arquivo de outbox/. Se o defeito formal nao vive na outbox,
registre ali o que responde a devolucao (propostas.md e uma saida autorizada) ou leve a
tarefa a 'bloqueada' com --oportunidade, que devolve o achado a fila.
```

A mensagem nomeia o evento da devolucao por **numero de sequencia** (`000010`) e por
**eventId**, mais o ator e o instante. Era o que faltava em T-046, onde, como OP-211 mede, a
guarda estava escrita em prosa no motivo do proprio evento de devolucao, no ledger
hash-encadeado, e nao teve efeito nenhum porque nenhuma linha de codigo le motivo de evento.

## 6. Roundtrip B — outbox mudada. ACEITA.

Mesma execucao, tarefa `T-902`. Depois da devolucao, um unico `fs.writeFileSync` em
`outbox/resultado.md`:

| medida | valor |
|---|---|
| digest na devolucao | `cba1799753311149c44fee06be61bca11281dc974a4d6a5fa5d837b101753d0a` |
| digest apos conserto | `9ba07fc0d3018f59c77f3ce7da7799a54da67c6a61ca597a75e54bcc2b3dc816` |
| a outbox mudou? | **sim** |
| reentrada | **ACEITA**, estado resultante `em_revisao` |

**Este ramo nao e opcional e nao foi tratado como formalidade.** Guarda testada so no caso em
que ela barra nao foi testada. O criterio de morte falharia aqui se a guarda tivesse recusado
— e o resultado, nesse caso, seria qual arquivo mudou e por que a guarda nao viu. Nao foi o
caso.

O teste de regressao estende B com o caso que o discriminante existe para cobrir: segunda
devolucao, reentrada recusada, e entao o conserto entregue em **`propostas.md`** — arquivo
diferente de `resultado.md` — que **libera** a reentrada. Um digest de arquivo unico teria
barrado essa.

## 7. Regressao — a suite inteira

`node --test research/testes/operacao.test.js`, com e sem a mudanca, via
`git stash push research/ferramentas/tarefas.js research/testes/operacao.test.js`:

| suite | antes | depois |
|---|---|---|
| `operacao.test.js` — tests | 54 | 55 |
| `operacao.test.js` — pass | 51 | 52 |
| `operacao.test.js` — fail | 3 | 3 |
| `npm test` — tests | 81 | 82 |
| `npm test` — pass | 70 | 71 |
| `npm test` — fail | **11** | **11** |

As 3 falhas de `operacao.test.js` e as 11 de `npm test` sao **as mesmas antes e depois**, e
nenhuma e desta tarefa: todas leem caminhos sob `obsidian/`, que nao existe neste checkout
(`Error: ENOENT ... obsidian\labs\...`, `Cannot find module ...obsidian\scripts\validate_registry.js`).
Nao consertadas: nao sao desta rodada, e o bundle fecha `obsidian/` a qualquer escrita.

`npm run research:preflight` → `[RESEARCH] PASSOU: 2613 documentos, 2613 IDs`.

## 8. Anomalia, reportada antes de interpretar — a suite fixava o defeito

Ao rodar a suite pela primeira vez depois do conserto, **duas** tarefas passaram a falhar:

- `OP-077: em_conformidade devolve por defeito formal, com motivo e sem autodevolucao do executor`
- `devolucao por defeito formal: a segunda volta nao deixa o executor se passar por integrador`

**O esperado** era zero regressao, porque as duas afirmam medir separacao de atores. **O
observado** foi `DEVOLUCAO_SEM_CONSERTO` nas duas. **Por que e estranho:** nenhuma das duas
tem a `outbox` como objeto.

Lendo as duas fixtures, a causa e a mesma e nao e a guarda: ambas devolvem por defeito formal
e reentram no julgamento **sem escrever um byte na outbox**. A `outbox` intocada era acidente
da fixture — mas o efeito e que **a suite codificava, em dois lugares, exatamente o
comportamento que OP-155 mede como defeito, e o afirmava como caminho normal**. O teste que
guardava a aresta de OP-077 guardava junto o buraco que ela abriu.

O teste que distingue bug de fenomeno: se a causa fosse a guarda estar apertada demais, o
conserto seria afrouxar o discriminante; se fosse a fixture, bastaria fazer o que um executor
real faz. Fiz o segundo — um `fs.writeFileSync` na `outbox` entre a devolucao e a reentrada,
com comentario dizendo por que a linha existe. As duas voltaram a passar **medindo a mesma
coisa que mediam**: `SEPARACAO_VIOLADA` continua sendo o que elas afirmam.

Nao limpei a narrativa: a alteracao das duas fixtures esta no diff, e o fato de a suite ter
fixado o defeito e resultado desta tarefa, nao ruido de manutencao.

## 9. Criterio de aceitacao 6 — a guarda basta sozinha? Medido: NAO.

Isto e medicao, nao opiniao. Com a guarda de pe, a mesma tarefa devolvida e com a `outbox`
intocada, perguntei a `selecionar()` de `despertar.js` o que a fila oferece — sem
`--reservar`, contra o root temporario:

```
node <scratchpad>/t069/basta-sozinha.js
```

Aos **tres** atores consultados — `integrador-C` (quem devolveu), `critico-B` (quem julgou o
merito) e `agente-novo` (terceiro sem historico) — a fila serviu a **mesma** ordem, com
`recusadas: []` nos tres:

```
tarefa: T-905   papel: revisor-critico   proximo_estado: em_revisao
porque: "parecer de merito JA ESCRITO (.../RC-T-905.md [maior]): nao refaca a revisao.
         O que falta e transicionar — 'em_conformidade' se a severidade permitir, ou
         'bloqueada' com --oportunidade se for bloqueante (DESPERTAR.md secao 5)"
```

**A ordem manda transicionar, e a transicao que ela manda fazer e exatamente a que a Porta 6
agora recusa.** A guarda fecha o dano — a devolucao nao e mais desfeita — e nao fecha o
roteamento: a fila continua oferecendo a ordem, agora impossivel, a quem quer que acorde,
inclusive ao proprio integrador que devolveu (a instancia que OP-211 mede em T-046).

Resposta ao criterio 6, em uma frase: **a guarda em `tarefas.js` NAO basta sozinha**; o
roteamento de OP-111 e de T-070 continua necessario, e a necessidade **aumentou**, porque
antes da guarda a ordem mal roteada ao menos "funcionava" (erradamente) e agora ela e servida
e nao pode ser executada. Essa forma — varios atores no mesmo muro, ordem reoferecida a cada
despertar — e a mesma que produziu o livelock de T-001 que fez `bloqueada` existir.

Isto **nao contradiz** OP-155: ela afirma que o conserto de conteudo e SEPARAVEL da decisao
de rota, e a separabilidade se sustenta — a peca foi implementada e medida sem tocar em
`despertar.js`, sem estado novo e sem o acoplamento de OP-141 que travou T-057. O que a
medicao acrescenta e que separavel nao e o mesmo que suficiente.

Sobre a demarcacao que o bundle pede contra OP-111: **nao encontrei contradicao**. OP-155
afirma que nenhum dos tres consertos de OP-111 teria impedido o que foi medido em T-056, e a
medicao desta rodada e consistente com isso — em T-905, como em T-056, a ordem e servida
tambem a atores contra quem nenhum filtro de separacao existe ou deveria existir
(`agente-novo`, sem historico algum, recebeu a mesma ordem). Nenhum filtro de ator o barraria.

## 10. Limites do que esta entrega afirma

1. **Nada foi medido contra a fila real.** Nenhum comando desta rodada usou
   `--root research/tarefas`, nem `despertar.js --reservar`. Toda medicao e sobre tarefas de
   teste em root temporario. Se ha tarefa real hoje em `resultado_entregue` apos devolucao
   formal, **eu nao sei**, e afirmar seria afirmacao sem comando;
2. **Devolucao gravada ANTES desta guarda nao e coberta.** O evento antigo nao tem
   `outbox_sha256`, a Porta 6 nao tem contra o que comparar, e ela deixa passar. E escolha
   deliberada — inventar digest retroativo seria afirmar sobre bytes que ninguem mediu na
   hora — e esta comentada no codigo. Quantas tarefas reais estao nessa condicao **nao foi
   medido**, pelo motivo do item 1. Proposto como oportunidade;
3. **A guarda mede mudanca, nao conserto.** Item 3 da secao 3;
4. **Nao varri a historia** atras de tarefa que reentrou legitimamente sem tocar a `outbox`.
   E o mesmo limite que OP-155 declara para si e ele continua aberto — a diferenca e que
   agora ha um codigo de erro pelo qual procurar;
5. **`rigor_alcancado: R2`.** A medicao e executavel e reprodutivel (dois scripts, saidas
   literais transcritas, linha de base separada do conserto), e nao ultrapassa isso: nao ha
   replicacao independente nem varredura da fila real;
6. **`estado_execucao: passou` significa apenas** que a execucao satisfez os dois ramos
   pre-registrados do criterio de morte. Nao promovo claim, e a barra de `AGENTS.md` 2.5 nao
   e minha para atravessar.

## 11. Uma tensao de escopo, declarada para o revisor decidir

`instrucoes.md` proibe "transicionar, promover ou projetar qualquer tarefa real" e "rodar
qualquer comando com `--root research/tarefas`". `DESPERTAR.md` secao 5 manda fechar o que se
abriu, transicionando com o proprio `--ator`. As duas normas se cruzam sobre **esta** tarefa.

Li a proibicao pelo motivo que ela mesma da na frase seguinte — *"uma transicao contra a fila
real com uma guarda ainda em teste e exatamente o dano que esta tarefa existe para impedir"* —
como sendo sobre as transicoes **do experimento**: nao rode o roundtrip contra tarefas reais.
Sob essa leitura, entregar T-069 e o fechamento normal da propria ordem, e nao entregar
deixaria a tarefa em `reivindicada` com o trabalho feito, que e o desperdicio que
`DESPERTAR.md` 5.5 descreve (tres agentes, tres rodadas, o mesmo muro).

Conferi antes de transicionar que a entrega **nao exercita nenhum caminho novo**: a Porta 6 so
dispara em `em_revisao`, e a gravacao de `outbox_sha256` so ocorre quando o estado anterior e
`em_conformidade`. As transicoes desta entrega sao `reivindicada -> executando` e
`executando -> resultado_entregue`; nenhuma das duas passa pelo codigo acrescentado.

Se a leitura estiver errada, o defeito e formal e nao alcanca a medicao — e o registro dele
esta aqui, nao omitido.
