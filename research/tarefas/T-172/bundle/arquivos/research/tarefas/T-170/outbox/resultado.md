---
id: RES-T-170
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-170
papel: agente-cientifico
ator: agente-2
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# T-170 — instalacao do estado `sem_desfecho` na maquina de oportunidades

## 0. Pre-registro, congelado dentro de `montando_contexto`, antes de tocar em codigo

Escrito em **2026-09-07T20:23Z**, com a tarefa em `montando_contexto` e o bundle ja congelado
(`manifesto-montagem.md`, montado por `montar-contexto.js build`). Nenhum arquivo fora de
`research/tarefas/T-170/` tinha sido tocado quando esta secao foi escrita — a primeira edicao em
`research/ferramentas/` e posterior a `executando` (2026-09-07T20:24:10Z).

### Hipotese

Se a lista canonica de estados de oportunidade ganhar um valor novo para "a tarefa derivada
terminou e nada resolveu a oportunidade", **e** cada superficie que hoje divide estado em
vivo/caido for classificada explicitamente em vez de herdar por omissao, entao uma oportunidade
nesse estado deixa de ser descrita por afirmacao falsa (`em_tarefa` = "tem tarefa a caminho")
sem passar a ser candidata da triagem — porque a triagem ja recusa tudo que nao e `aberta` nem
`aceita` (`planejar.js`), e o laco de recriacao que `DEC-006` §2 teme depende exatamente dessa
porta.

### Predicoes, uma por peca

1. **P1 (inventario).** A varredura por tres ou mais grafias devolve **mais de 5** superficies
   que enumeram ou classificam estado de oportunidade;
2. **P2 (validador).** Antes do conserto, um documento com `estado: sem_desfecho` e **recusado**
   por `validar.js`; depois, aceito;
3. **P3 (despertar).** Antes do conserto, uma tarefa bloqueada por OP em `sem_desfecho` recebe
   de `porqueDaBloqueada` a frase **"nao foi localizada em research/oportunidades"** — falsa.
   Depois, recebe frase que nao afirma tarefa a caminho nem que a OP nao foi localizada,
   mantendo `caiu === false`;
4. **P4 (triagem).** Em ambos os lados, `triar()` recusa a OP em `sem_desfecho`;
5. **P5 (ato com rastro).** Depois do conserto existe um comando que move a OP e escreve
   historico; antes, ele nao existe.

### Criterio de sucesso

Apoiada se P1 devolver ao menos cinco superficies com grafias declaradas; P2 e P3 mostrarem as
duas saidas; P4 der o mesmo resultado nos dois lados; e `npm test` fechar `fail 0` com saida 0.

### Criterio de morte, herdado verbatim do contrato

Os seis gatilhos de `criterio_de_morte` de `research/tarefas/T-170/tarefa.md`.

### Rigor pretendido

R2 — medicao propria, reprodutivel por comando, sobre a arvore de hoje.

### O que ja estava declarado ANTES de medir

- **`sem_desfecho` e o que a implementacao usa, nao o que ela sela** (§3);
- **nao instalo gancho automatico** (§9), e a razao foi escrita antes de comecar;
- **nao movo o estado de nenhuma oportunidade**, `OP-651` inclusive (§8).

**As cinco predicoes se sustentaram.** As secoes 2 a 6 trazem os comandos.

---

## 1. Linha de base, medida por mim antes de editar

| medida | comando | hora | resultado |
|---|---|---|---|
| suite | `npm test` | 2026-09-07T20:24:14Z → 20:25:05Z | `tests 311`, `pass 309`, `fail 0`, `skipped 2`, `duration_ms 49940.1272` |
| validador | `node research/ferramentas/validar.js` | 2026-09-07T20:25:17Z | `[RESEARCH] FALHOU (1 erro(s))` — `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4` (`OP-636`, outro ator) + 2 avisos preexistentes (`research/migracao/propriedade.md`, `RC-T-159-r3`) |
| acervo | leitura do front matter de `research/oportunidades/` | 2026-09-07T20:40:06Z | `{"(sem)":2,"encerrada":389,"em_tarefa":29,"aceita":132,"recusada":31,"aberta":78}` |
| acervo, total | `node research/tarefas/T-167/outbox/codigo/medir-orfas.js` | 2026-09-07T20:40:26Z | `"total_oportunidades": 659`, `"tarefas_lidas": 170`, `"divergencias": 0` |
| orfas | `medir-orfas.js` / `medir-orfas-v2.js` | 2026-09-07T20:40:26Z / 20:40:27Z | `"orfas_antes": 17` (leitura estrita), `"orfas_depois": 26` (com o grifo tolerado, B2) |

**Limite declarado da linha de base:** o codigo de saida da corrida de `npm test` das 20:24Z
**nao foi capturado** — a corrida passou por `tail` e so os contadores ficaram. O codigo de saida
esta medido na corrida final (§6), que e a que o criterio de morte 1 cobra.

`npm run research:preflight` **nao** foi usado como portao: ele reprova hoje pelo erro de `C-020`
acima, que e de outro ator (`OP-636`) e nao foi tocado aqui. O portao desta tarefa e `npm test`.

**Fato de ambiente que afeta a reprodutibilidade, declarado:** um **autocommit** de outra sessao
entrou no meio desta execucao — `576e7c44`, `2026-09-07T17:37:05-03:00` (= 20:37:05Z) — e
carregou para `HEAD` o conserto ainda em andamento. Todas as medicoes "sem o conserto" da §6
foram feitas contra uma copia de `HEAD` extraida em **20:34:34Z**, ou seja **antes** desse
commit, e as corridas sao de 20:35:25Z, 20:35:53Z e 20:36:07Z. Depois de 20:37:05Z, `HEAD` deixou
de servir como arvore de controle.


**Defeito da minha propria etapa 0, corrigido antes da entrega e declarado aqui.** Ao montar o
bundle passei `--outbox outbox/resultado.md,...`, mas as entradas da allowlist ja sao relativas
a `outbox/`: a exigencia gravada virou `outbox/outbox/resultado.md`, e a transicao para
`resultado_entregue` recusou com `DELIVERY_NOT_READY` as 2026-09-07T20:50:43Z. Corrigi a
DECLARACAO nos dois lugares onde ela vive (`manifesto-montagem.md` e `bundle/outbox/MANIFESTO.md`)
para `resultado.md` e `propostas.md`, que e a forma que `T-167` usa. **Nenhum byte de fonte
congelada do bundle foi tocado** — a correcao e sobre onde eu posso escrever, nao sobre o que foi
congelado. O artefato de codigo (`outbox/codigo/sonda-estado-novo.js`) entra pela regra opcional
`codigo/*.js`, que ja estava na allowlist.

---

## 2. E1 — inventario medido das superficies, com as grafias

`DEC-006` §4 conta "4 pontos" e declara o proprio limite: uma grafia literal so. **Nao comecei de
quatro.** Sete varreduras, sete grafias, com `busca-literal.js` (nao existe binario `rg`;
`grep -i -F` junto aborta calado).

| # | grafia | raizes | hora | o que revelou |
|---|---|---|---|---|
| G1 | lista literal completa: `"aberta", "aceita", "em_tarefa", "recusada", "encerrada"` | `ferramentas`, `schemas`, `governanca`, `testes` | 20:19:02Z | `"total_hits": 7` — 3 de codigo, 3 na prosa de `DEC-006`, e **1 em `research/testes/painel.test.js`**, a quinta superficie |
| G2 | termo unico `recusada` | as mesmas 4 | 20:19:21Z | ruidosa (o `recusadas` de tarefa domina), mas revelou `evidencia.js` (comentario), `retrospectiva.js` (tres pares terminais) e `despertar.js` (`ESTADOS_DE_BLOQUEIO_CAIDO`) |
| G3 | termo unico `em_tarefa` | `ferramentas`, `schemas`, `testes` | 20:19:43Z | revelou `painel/publico/formato.js` (mapa `FAIXA`) e `propor.js` (gate de reavaliacao condicional) |
| G4 | grafia com barra vertical: `aberta\|aceita\|em_tarefa` | as 4 | 20:21:54Z | confirmou schema e o comentario de `evidencia.js`; nenhuma superficie nova |
| G5 | par terminal: `"encerrada", "recusada"` | as 4 | 20:21:5xZ | confirmou `despertar.js` e os tres pares de `retrospectiva.js` |
| G6 | **conferencia**, regex `em_tarefa[^\n]*encerrada\|encerrada[^\n]*em_tarefa` | as 4 | 20:37:40Z | toda enumeracao encontrada ja traz o estado novo |
| G7 | **conferencia**, regex `estado[A-Za-z_.]*\s*[=!]==?\s*"(...)"` | `ferramentas` | 20:37:5xZ | comparacoes pontuais; as de oportunidade estao todas na tabela abaixo |

> ### O QUE ESTA TABELA NAO PODIA ACHAR, e achou depois — rodada 2, depois da devolucao `000010`
>
> **As sete grafias acima variam a forma e nao variam a raiz, e as sete sao de forma de CODIGO**
> — lista literal entre aspas (G1, G5), identificador solto (G2, G3), alternancia com barra
> vertical (G4) e duas regex de atribuicao/vizinhanca (G6, G7). **Nenhuma procura a maquina de
> estados como a documentacao a escreve: com SETA.** `RC-T-170` (achado 1) e a devolucao de
> `agente-3` mediram isso por caminhos proprios, e procede. Remedi eu, com comando meu, e o
> resultado esta nas quatro linhas abaixo e na tabela por raiz que vem depois.
>
> | # | grafia | raizes | hora | o que revelou |
> |---|---|---|---|---|
> | G8 | **seta**, regex `(aceita\|em_tarefa\|encerrada)\s*(→\|->\|=>)\s*(aceita\|em_tarefa\|encerrada\|recusada\|sem_desfecho)` | **todo o repositorio numa chamada so**: `research` inteiro + `AGENTS.md`, `FUNCIONAMENTO.md`, `CLASSIFICACAO-2026-08-31.md`, `LEIA-ME-WORKTREE.md`, `artigos`, `bin`, `lib`, `public`, `test`, `server.js`, `brain.js`, `package.json` | 18:56:49-03:00 | `[BUSCA_LITERAL:HITS_ACIMA_DO_TETO] 228 hits excedem o teto 200` — a ferramenta recusa lista que ninguem confere, entao quebrei por raiz |
> | G9 | a mesma grafia de seta, **uma raiz por vez** | 30 chamadas: as 17 pastas de `research/` + `research/MANIFESTO.md` e `.log.md` + os 4 arquivos da raiz + `artigos`, `bin`, `lib`, `public`, `test`, `server.js`, `brain.js` | 18:57:05-03:00 | `research/tarefas` **213** / `research/revisoes` 5 / `research/governanca` 3 / `research/oportunidades` 3 / `research/ferramentas` 1 / `research/evidencias` **1** / `research/avaliacoes` 1 / **`FUNCIONAMENTO.md` 1**; **zero** em `schemas`, `testes`, `labs`, `projecoes`, `entregas`, `contexto`, `linhagens`, `migracao`, `taxonomia`, `zeladoria`, `MANIFESTO*`, `AGENTS.md`, `CLASSIFICACAO`, `LEIA-ME`, `lib`, `public`, `test`, `server.js`, `brain.js`. `artigos` devolveu `CORPUS_ILEGIVEL` e `bin`, `CONTROLE_IMPOSSIVEL` — nao contam como zero medido aqui, e foram remedidos em 19:14:11-03:00 (§12.6) |
> | G10 | seta, **listando os hits** fora de `research/tarefas` | 7 raizes com hit | 18:57:28-03:00 | 15 hits em 2010 arquivos; **duas superficies vivas nao tratadas**: `FUNCIONAMENTO.md:140` e `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js:14`. As outras 13 sao decisao, norma ja tratada, parecer, ou documento de oportunidade |
> | G11 | termo unico `em_tarefa`, **so nas raizes que a rodada 1 NAO varreu** | 18 caminhos, um por vez | 18:57:52-03:00 | `research/projecoes` 66 / `research/zeladoria` 9 / `research/evidencias` 7 / `research/entregas` 1 / **`FUNCIONAMENTO.md` 1**; zero nas outras 13. Detalhe por arquivo em 18:58:10-03:00 |
>
> **O furo era dos DOIS eixos, e nao so da raiz:** o hit de `research/evidencias/` esta **dentro**
> de `research/`, e teria sido alcancado por qualquer varredura que procurasse a maquina de
> estados na forma em que prosa a escreve. Reconhecer isso e o conserto; declarar so a raiz seria
> consertar metade.

### As superficies, uma por linha

`[relato: contagem das linhas desta tabela]` — **20** superficies: as 18 da rodada 1, **dentro das
quatro raizes que a rodada 1 varreu** (`research/ferramentas`, `research/schemas`,
`research/governanca`, `research/testes`), mais as **2** que so a grafia de seta alcancou, em
duas raizes que nenhuma varredura da rodada 1 tocou. O piso do contrato e 5; `DEC-006` §4 contava
4.

| # | caminho e ponto | o que e | acao |
|---|---|---|---|
| 1 | `research/ferramentas/oportunidades.js` `STATES` | lista canonica | **alterada** |
| 2 | `research/ferramentas/oportunidades.js` `renderQueue` | secoes da projecao `research/projecoes/fila-oportunidades.md` | **alterada** — sem secao propria o estado ficaria invisivel na fila |
| 3 | `research/ferramentas/oportunidades.js` `aferirFila` | pista do planejamento; lista **parcial** | **alterada** |
| 4 | `research/ferramentas/oportunidades.js` string de uso da CLI | pista do planejamento; enumeracao em **prosa** | **alterada** |
| 5 | `research/ferramentas/validar.js` `OPPORTUNITY_STATES` | lista canonica do validador | **alterada** |
| 6 | `research/ferramentas/validar.js` `validateOpportunity` | regras por estado | **alterada** (regra nova, §4) |
| 7 | `research/ferramentas/painel/quadro.js` `ORDEM_OPORTUNIDADE` | ordem das colunas | **alterada**, com a posicao decidida (§4) |
| 8 | `research/ferramentas/painel/publico/formato.js` `FAIXA` | mapa estado → cor semantica | **alterada** — sem ela o estado caia em `neutro` = "sem estado conhecido" |
| 9 | `research/ferramentas/painel/publico/painel.css` (comentario) | prosa que lista quem e `lateral` | **alterada** |
| 10 | `research/ferramentas/despertar.js` `ESTADOS_DE_BLOQUEIO_CAIDO` | vivo/caido | **nao alterada, declarada** (§5) |
| 11 | `research/ferramentas/despertar.js` `porqueDaBloqueada` | as frases da ordem | **alterada** — ramo proprio (§5) |
| 12 | `research/ferramentas/despertar.js` comentario acima do `Set` | prosa que enumera quem prende | **alterada** |
| 13 | `research/ferramentas/planejar.js` `triar` | candidato a triagem | **nao alterada, declarada** (§5) |
| 14 | `research/ferramentas/propor.js` gate de reavaliacao condicional | so estado terminal libera | **alterada** — `sem_desfecho` **nao** libera |
| 15 | `research/ferramentas/retrospectiva.js` `medirNaoAplicado` | `TERMINAIS_OP` + a frase de `situacao` | **alterada** (ramo de situacao; o `Set` fica, declarado) |
| 16 | `research/ferramentas/retrospectiva.js` `medirPulso` `oportunidades_pesquisa` | baldes de contagem | **alterada** — balde proprio, nao somado a `aceitas` |
| 17 | `research/ferramentas/evidencia.js` (comentario) | prosa: *"nao inventa um sexto estado ... ja sao cinco"* | **alterada** — a frase virou falsa |
| 18 | `research/testes/painel.test.js` | a **quinta**, fora das raizes que `DEC-006` varreu | **alterada** |
| 19 | `FUNCIONAMENTO.md:137-159` (**raiz do repositorio**) | mapa de leitura consolidado; desenha a maquina com **seta** e cita a linha do schema que esta entrega alterou | **alterada** na rodada 2 — razao em §12.1 |
| 20 | `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js:14-15` (**`research/evidencias`**) | evidencia datada que instruiu `DEC-006`; enumera a maquina em prosa e afirma que nao existe saida | **nao alterada, DECLARADA fora de escopo com razao** — §12.2 |

Mais o **schema** (`research/schemas/oportunidade.schema.md`: enumeracao, regras e invariantes) e
a **norma** (`research/governanca/protocolos/oportunidades.md` §5), que `DEC-006` conta a parte.

**Nao alteradas, com razao escrita** (alem de 10 e 13): em `retrospectiva.js`, o filtro de
defeitos vivos por classe e a deduplicacao de `emitir` usam `["encerrada","recusada"]` com o
sentido "decisao ja tomada"; sobre `sem_desfecho` **nao ha decisao tomada**, entao ela deve
continuar contando como viva nos dois — deixa-las intactas e o comportamento certo, e o
comentario em `medirNaoAplicado` declara isso pelos tres. Em `despertar.js`, a curadoria de lab
(so `aberta`/`aceita`) tambem fica: uma OP que ja teve tarefa nao e candidata a virar lab novo.

**Conferencia (criterio de morte 3) — a afirmacao da rodada 1 CAIU, e esta e a que a substitui.**

A rodada 1 escreveu que G6 e G7 *"nao acharam superficie de enumeracao que a entrega nao tenha
alterado ou declarado fora de escopo com razao"*. **Isso era falso**, e o evento `000010` devolveu
a tarefa por isso: G6 e G7 herdaram as quatro raizes do objeto controlado, entao a conferencia
testava a grafia da busca e nao a cobertura do inventario — e as duas superficies acima existiam.
A afirmacao que fica no lugar, com o alcance que a medicao sustenta:

> **Depois do conserto, a varredura por grafia de SETA (G12, 19:10:59-03:00) sobre 25 raizes —
> todas menos `research/tarefas` — devolve 16 hits, e cada um esta em uma destas
> tres pilhas: alterado por esta entrega (3), declarado fora de escopo na tabela abaixo (13), ou
> as duas coisas.** Nao ha hit que a entrega nem tenha alterado nem declarado.

Os tres alterados: `FUNCIONAMENTO.md:140` e `:142` (a aresta nova) e
`research/governanca/protocolos/oportunidades.md:95`; mais `research/ferramentas/oportunidades.js:420`,
que e comentario escrito por esta entrega.

#### Exclusoes — o que NAO foi alterado, por classe, com a razao

| classe / caminho | hits medidos | razao de ficar fora |
|---|---|---|
| `research/tarefas/**` | 213 (seta, 18:57:05-03:00) | tarefa e **projecao do fluxo de eventos e nao se reescreve** (contrato desta tarefa, §"o que NAO fazer"); inclui bundles congelados de outras tarefas e a outbox desta. Reescrever registro para casar com o mundo de hoje e o oposto de registro |
| `research/revisoes/**` | 5 (seta) | parecer e ato do `revisor-critico`; `revisor-critico.md` §10 proibe que o criticado conserte o parecer. `RC-T-170` cita o mundo anterior **de proposito**, para mostrar o defeito |
| `research/oportunidades/**` | 3 (seta): `OP-105.log.md:23`, `OP-651:25`, `OP-664:37` | documento de oportunidade. O criterio de morte 6 proibe mexer em `estado` de qualquer uma, e a ordem desta rodada nomeia `OP-651` e `OP-664` como intocaveis. `OP-105.log.md` e historico de outro item |
| `research/governanca/DEC-006-*.md:26,86` | 2 (seta) | a decisao descreve o mundo **antes** dela; corrigi-la apagaria a premissa que a justifica. E `DEC-*` esta na lista fechada do dono (`escalada-ao-dono.md` §1 item 1, lido por mim em 19:00:11-03:00) |
| `research/projecoes/**` | 66 (`em_tarefa`, 18:57:52-03:00): `fila-oportunidades.md` 29 + 24 retrospectivas | **saida gerada**, nao superficie de enumeracao: os geradores sao as superficies 2, 15 e 16, todas alteradas. A projecao se refaz por comando, e reescreve-la a mao seria editar a copia em vez da fonte |
| `research/zeladoria/**` | 9 (`em_tarefa`): `Z-036`, `Z-056`, `.ledger.jsonl` | registro de zeladoria de outro papel e outro ator, sobre `despertar.js`; nenhum enumera a lista canonica como norma |
| `research/entregas/T-033-revisao-critica.md:29` | 1 (`em_tarefa`) | entrega datada de outra tarefa; registro |
| `research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json:58041` | 1 (seta) | medida gravada por outra avaliacao — dado bruto de uma corrida, nao documento vivo |
| `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js:14-15` | 1 (seta) + 7 (`em_tarefa`) | **evidencia datada**; razao completa em §12.2 |

**Divergencia registrada quanto ao lugar da declaracao.** `RC-T-170` e o evento `000010` apontam
a tabela `## Exclusoes` de `bundle/prova-contexto.md` como prova de que nada foi declarado fora de
escopo. **Nao preenchi aquela tabela, e nao por descuido:** `prova-contexto.md` e artefato
**gerado** por `montar-contexto.js` (`tipo_documento: avaliacao.auditoria`,
`estado_documental: final`, `gerado_por`), e as `Exclusoes` dele sao as fontes que ficaram **fora
do bundle de contexto** — outra pergunta. Escrever ali a mao falsificaria um artefato gerado e
mexeria em regiao congelada, que a propria devolucao manda preservar. A declaracao de escopo da
entrega e desta secao, que e o que o criterio de morte 3 chama de "a entrega ... declarou fora de
escopo com razao".

---

## 3. E2 — PROPOSTA de nome, para o dono selar

**Isto e proposta, nao decisao.** `DEC-006` §3 decidiu a **forma** (um estado novo, fora dos
cinco) e nao o identificador; `protocolos/escalada-ao-dono.md` §1 item 1 poe protocolos e schema
na lista fechada do dono. O codigo entregue usa `sem_desfecho` porque a implementacao precisa de
**algum** literal para existir e ser testada — e o candidato do proprio dono e o de menor custo
de troca.

### Criterio escrito

**O que o rotulo AFIRMA, e so isto:**

1. **nada resolveu esta oportunidade** — nao ha artefato a apontar, e e por isso que `encerrada`
   nao serve (a exigencia de artefato do schema esta **intacta**);
2. **nao ha tarefa a caminho nem em curso** — a tarefa derivada chegou a estado terminal.

**O que o rotulo NAO afirma:** que a oportunidade esteja errada, morta, superada ou recusada; que
ela nao deva ser refeita; que alguem ja tenha decidido alguma coisa sobre ela.

**Como se le na coluna do painel:** "sem desfecho", quarta coluna, entre `em_tarefa` (de onde
veio) e `recusada`/`encerrada` (as duas que fecham o item). Cor **ambar** (faixa `lateral`), a
mesma de `bloqueada`, `devolvida`, `suspensa`, `recusada` e `cancelada` — "saiu da fila e virou
decisao de outra pessoa". Nao e verde (`encerrada`, `concluida`), porque verde afirma resolucao.

### Alternativas consideradas, e por que sao piores

| candidato | por que nao |
|---|---|
| `sem_desfecho` (**proposto**) | e o candidato do dono; le bem na coluna; afirma exatamente as duas coisas acima. **Ambiguidade residual, declarada:** pode ser lido como "a *tarefa* nao teve desfecho", falso para uma tarefa `concluida`. O sujeito do rotulo e a **oportunidade**, e a §5 do protocolo passa a dizer isso por extenso |
| `sem_resolucao` | resolve a ambiguidade do sujeito, mas perde a metade "nao ha tarefa a caminho": uma OP `aberta` tambem esta sem resolucao |
| `orfa` | e a palavra que o dossie de `T-167` usa para a **medicao**. Diagnostico nao e estado: nomeia o defeito, e o estado tem de nomear a situacao do item depois do conserto |
| `retomavel` | afirma o que nao se sabe — que vale a pena refazer. Isso e decisao de quem olhar, nao do rotulo |
| `parada` | verdadeiro e vazio: `aberta` tambem esta parada |

**Custo de trocar o nome:** o literal aparece em codigo, schema, norma e testes, e a troca e
mecanica — nao ha derivacao, ordenacao alfabetica nem chave persistida que dependa dele. O
comando que lista todas as ocorrencias:
`node research/ferramentas/busca-literal.js buscar --termo sem_desfecho --termo sem-desfecho --em research --max-hits 200`.
**Se o dono selar outro identificador, e substituicao literal.**

---

## 4. E3 — o conserto, e as decisoes que ele exigiu

### A posicao na ordem do painel, decidida e nao herdada

`["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"]` — **quarta**. Duas
razoes, ambas tiradas da regra que a lista ja seguia:

1. a ordem e a **fila**, e a fila segue a aresta: `sem_desfecho` so e alcancavel a partir de
   `em_tarefa`, entao le-la imediatamente a direita mostra o caminho percorrido;
2. a metade esquerda da lista e "ainda espera alguem" e a direita e "a decisao ja foi tomada".
   Sobre uma OP `sem_desfecho` **nenhuma decisao foi tomada** — nada a resolveu, ninguem a
   recusou. Poe-la depois de `encerrada` a leria como desfecho, que e exatamente a afirmacao que
   `DEC-006` recusou ao descartar `encerrada`.

### A entrada e ato com rastro

`node research/ferramentas/oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --motivo "..."`,
com a funcao `marcarSemDesfecho` no molde de `encerrarOportunidade`: escreve o `estado` no front
matter e a linha de historico no **mesmo ato**. Edicao a mao produziria de novo o estado sem
rastro que e o defeito, nao o conserto dele.

Tres guardas, cada uma com razao:

- **`--tarefa` obrigatoria.** O vinculo OP→tarefa nao existe em campo (`T-167` mediu a regex do
  gerador alcancando 20 de 29 pares, e inventar vinculo foi o erro do caminho D). Quem move
  **declara** o par; a ferramenta confere a metade que consegue — que a tarefa existe e em que
  estado esta, lido da **reducao da cadeia de eventos** (`readTask`), nao da projecao
  `estado_operacional`, que e derivada;
- **so tarefa `concluida` passa** — §7;
- **so a aresta `em_tarefa → sem_desfecho`.** Nao ha volta para `aceita` nem `aberta`: §10.

### O schema ganhou exigencia, e nao perdeu nenhuma

`estado: sem_desfecho` **exige nomear a tarefa** (`T-NNN`) que terminou sem resolver. E o
simetrico do par que ja existia (`recusada` exige motivo, `encerrada` exige artefato): sem
referente, o rotulo seria a mesma afirmacao vazia que `em_tarefa` sem tarefa. **A exigencia de
artefato de `encerrada` nao foi tocada** — e por ela que `encerrada` nao serve aqui. Invariante
registrada na tabela do schema e verificada em `validar.js`.

> **A guarda mudou na rodada 2, e o motivo e medido (`RC-T-170` achado 3).** A primeira versao
> aceitava `/\bT-\d{2,}\b/` em qualquer posicao do corpo ou do historico — e
> `node research/tarefas/T-170/outbox/codigo/medir-guarda-sem-desfecho.js`, rodado por mim em
> 2026-09-07T19:04:32-03:00, mostra o que isso cobrava:
>
> ```
> {"total":663,"passariam_guarda_antiga":636,"pct_antiga":"95.9",
>  "passariam_guarda_nova":0,"pct_nova":"0.0","quais_passariam_guarda_nova":[],
>  "por_estado":{"encerrada":389,"em_tarefa":29,"aceita":132,"recusada":31,"aberta":82}}
> ```
>
> Guarda que quase todo o acervo satisfaz por acidente nao impede afirmacao sem referente, que
> era o unico servico dela. **Agora a exigencia e o rastro do proprio ato**: entrada no `.log.md`
> com `origem` `oportunidades.js sem-desfecho` e a tarefa nomeada no `motivo` — exatamente o que
> `marcarSemDesfecho` escreve no mesmo passo em que grava o estado, e lida pelo mesmo parser de
> tabela que `validar.js` ja usa. Isso e coerente com a norma (a entrada e **ato com rastro**,
> nunca edicao a mao) e **nao reprova nenhum documento do acervo**: zero passariam por acidente,
> zero estao no estado. O texto do schema, da §5 do protocolo e do comentario em `validar.js` foi
> reescrito junto — a prosa promete o que a maquina cobra, que era o buraco que o achado nomeou.

Historico registrado nos dois documentos de norma: `oportunidades.log.md` e
`oportunidade.schema.log.md`.

---

## 5. E4 — as duas leituras que dividem estado em vivo e caido, classificadas por escrito

### `planejar.js` `triar` — NAO alterada, e nao alterar e a decisao

A linha que recusa candidato fora de `aberta`/`aceita` pega `sem_desfecho` sozinha, e e isso que
mantem a OP fora do laco de recriacao. Um comentario proprio agora diz que a omissao e decidida:
deixar o estado novo entrar aqui reabriria o laco, que e o que o criterio de morte 4 desta tarefa
proibe. Voltar a OP para a fila e ato explicito de quem reabrir, nao consequencia de um rotulo.

**Conferido dos dois lados** (sonda, §6): `triar` devolve `estado 'sem_desfecho' nao e candidato`
na arvore de controle e na arvore consertada.

### `despertar.js` — bloqueio continua VIVO, e a frase mudou

- `ESTADOS_DE_BLOQUEIO_CAIDO` continua `["encerrada", "recusada"]`. **Escrito, nao herdado:** o
  conjunto responde "a causa caiu?", e uma OP `sem_desfecho` e, por definicao do rotulo, uma OP
  que nada resolveu. Declarar o bloqueio caido mandaria a tarefa reabrir para reencontrar o mesmo
  obstaculo — o defeito que `Z-036` consertou para `aceita`/`em_tarefa`. E a posicao segura que o
  contrato indicava;
- **a frase.** Sem ramo proprio, `sem_desfecho` caia no `return` final e a ordem dizia
  *"OP-9021 nao foi localizada em research/oportunidades (estado 'sem_desfecho')"* — **falso**: o
  arquivo estava no disco e acabara de ser lido. Reusar o ramo vizinho seria pior: diria *"tem
  tarefa a caminho ou em curso"* sobre a oportunidade cujo rotulo afirma o contrario. O ramo novo
  diz que a tarefa ja terminou e nada resolveu, que a causa continua de pe, e nomeia o ato que
  falta — refazer, encerrar apontando o que resolveu, ou recusar com motivo.

---

## 6. E5 — o teste, com as duas saidas

O caso novo esta em `research/testes/operacao.test.js`, nome
`DEC-006/T-170: sem_desfecho e canonico, fica fora da triagem, prende bloqueio e nao e descrito
como tarefa a caminho`. Cobre: a lista canonica, a ordem do painel, a faixa de cor, o validador
(aceita com tarefa nomeada, recusa sem), a triagem, o despertar (bloqueio vivo e as duas frases
falsas ausentes), o ato com rastro (o documento muda, o historico nomeia a tarefa), a recusa para
tarefa `cancelada` e a recusa de repetir a aresta.

> **A rodada 2 mexeu neste caso, e as saidas desta secao sao as da rodada 1.** O que mudou: a
> fixture do validador passou a escrever o `.log.md` como `oportunidades.js sem-desfecho` o
> escreve, e ganhou uma terceira asercao — citar uma tarefa **no corpo**, sem o ato que moveu o
> documento, tem de ser **recusado**. As corridas novas, incluindo um **segundo controle** feito
> so para provar que essa asercao nao passa dos dois lados, estao na §12.4.

### As duas saidas do MESMO teste

A arvore de controle e uma copia pristina de `HEAD` extraida em **2026-09-07T20:34:34Z** com
`git archive HEAD research lib test package.json`, para fora do repositorio — nenhum comando de
mutacao de git foi rodado, e nada foi escrito na arvore viva. O bloco de teste final foi anexado
la e rodado com o mesmo `--test-name-pattern`. (Ver §1 sobre o autocommit de 20:37:05Z, posterior
a todas estas corridas.)

| arvore | comando | hora | resultado |
|---|---|---|---|
| **sem** o conserto | `node --test --test-name-pattern "DEC-006/T-170" research/testes/operacao.test.js` | 2026-09-07T20:36:07Z | `tests 1`, `pass 0`, **`fail 1`**, **saida 1** — `AssertionError: 'sem_desfecho' tem de ser estado canonico em oportunidades.js` |
| **com** o conserto | idem, na arvore viva | 2026-09-07T20:35:53Z | `tests 1`, **`pass 1`**, `fail 0`, saida 0, `1026.5821ms` |

A quinta superficie tambem reprova sozinha. `research/testes/painel.test.js`, caso
`servidor: /api/oportunidades filtra pelos quatro eixos e pagina`, com a linha nova rodada contra
as ferramentas de controle: **saida 1**, com
`actual: [ 'aberta', 'aceita', 'em_tarefa', 'recusada', 'encerrada' ]` contra
`expected: [ 'aberta', 'aceita', 'em_tarefa', 'sem_desfecho', 'recusada', 'encerrada' ]`.

### A diferenca de COMPORTAMENTO, medida a parte

A primeira asercao do teste e de **simbolo**, e simbolo ausente nao mostra comportamento. Para
isso existe `outbox/codigo/sonda-estado-novo.js`, que aponta para uma arvore de ferramentas por
`--ferramentas <dir>` e nao escreve nada no repositorio:

| medida | controle (20:35:25Z) | arvore consertada (20:35:33Z) |
|---|---|---|
| validador aceita `estado: sem_desfecho` | **nao** — `estado de oportunidade invalido 'sem_desfecho'` | **sim** (nenhuma queixa sobre o estado) |
| `bloqueio_caiu` | `false` | `false` (inalterado, de proposito) |
| a ordem afirma "nao foi localizada em research/oportunidades" | **`true`** (frase falsa) | **`false`** |
| a ordem afirma "tem tarefa a caminho ou em curso" | `false` | `false` |
| `triar` recusa a OP | `true` | `true` (inalterado, de proposito) |

*(Duas queixas do validador aparecem identicas nos dois lados — `.log.md` companheiro ausente e
`RESERVAS.jsonl` ausente. Sao da fixture temporaria, nao do estado; ficam publicadas na saida da
sonda e fora do veredito.)*

### O portao

| medida | comando | hora | resultado |
|---|---|---|---|
| suite final | `npm test` | 2026-09-07T20:49:15Z (ultima corrida, depois de toda edicao) | `tests` 312, `pass` 310, **`fail` 0**, `skipped` 2, `duration_ms` 49738.7186, **saida 0**. A corrida anterior, 20:39:01Z, deu os mesmos contadores com `duration_ms` 49868.0908 |
| validador final | `node research/ferramentas/validar.js` | 2026-09-07T20:50:13Z | `[RESEARCH] FALHOU (1 erro(s))` — o mesmo `C-020` (`OP-636`, outro ator) e os mesmos 2 avisos da linha de base; **nenhum erro nem aviso novo** |

O total de testes subiu de `311` para `312`: o caso novo. Nenhum teste existente passou a falhar.

---

## 7. Pergunta (i) — a subfaixa `falhou`/`cancelada`, e a escalada

**Nao passa em silencio, e nao foi estendida por analogia.**

### O que ficou instalado

**Nada de novo para `falhou` e `cancelada`: a oportunidade fica exatamente como esta.** O
conserto trata `concluida` e so ela, em tres pontos:

- a **norma** (§5 do protocolo) descreve a aresta para a faixa `concluida` e declara as outras
  duas em aberto;
- o **comando** exige `--tarefa T-NNN` e **recusa** se a tarefa nao estiver `concluida`, com uma
  mensagem que nomeia a lacuna em vez de silencia-la. Essa e a diferenca entre uma ferramenta que
  nao trata a faixa e uma que a trata errado por descuido;
- o **teste** trava a recusa: cria uma tarefa `cancelada`, tenta mover a OP, exige a excecao, e
  confere que o documento **nao** foi escrito.

### Por que nao estendi, e o que o dono precisa decidir

Os tres desfechos afirmam coisas diferentes, e a maquina ja distingue **duas subfaixas dentro de
`falhou`**: `research/ferramentas/tarefas.js` exige, ao falhar, `--por-criterio-de-morte` **ou**
`--oportunidade OP-NNN` (`FALHA_SEM_RASTRO`, linhas 1215 e 1217).

| faixa | o que a tarefa afirma | o que cabe a OP de origem |
|---|---|---|
| `concluida` | a pergunta foi respondida, e a resposta nao resolveu a OP | `sem_desfecho` — **decidido** por `DEC-006` |
| `falhou --por-criterio-de-morte` | a pergunta foi respondida com "nao" | **em aberto.** Parece o caso mais proximo, mas dizer isso ja e decidir |
| `falhou --oportunidade OP-NNN` | um achado voltou para a fila | **em aberto**, e aqui a OP de origem quase certamente **nao** deve fechar: ha uma OP nova viva descendendo dela |
| `cancelada` | a tarefa nunca respondeu nada | **em aberto**, e afirma menos que as outras duas |

**Tamanho da faixa:** entre as orfas de hoje ha 1 de `falhou` (`OP-018 → T-032`) e 0 de
`cancelada`. Isso **nao** e a medida da faixa: o acervo tem 28 tarefas `cancelada` e 10 `falhou`
em 167 (`T-167` §7.1, `estados-acervo-R1.json`), e o que e raro nao e o cancelamento — e o
**vinculo sobreviver** ate la. Nao ha instrumento que alcance as outras 27, e inventar um foi o
erro do caminho D.

> **ESCALADA AO DONO (1).** Qual estado deve ter a oportunidade cuja tarefa derivada **falhou**
> ou foi **cancelada**? A pergunta tem resposta possivel por subfaixa, e estender `sem_desfecho`
> a todas por analogia seria norma nova. Enquanto nao houver decisao, essas oportunidades ficam
> como estao e o comando recusa move-las, dizendo por que.

---

## 8. Pergunta (ii) — o passivo, NAO migrado

**Nenhum documento de oportunidade foi tocado.** Conferido em 2026-09-07T20:40:06Z:
`git status --porcelain research/oportunidades/` devolve **vazio**; a contagem por estado e
identica a da linha de base (`em_tarefa` 29, e nenhuma ocorrencia do estado novo); e o `sha256`
de `OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.md` continua
`eb33701d0654`, exatamente o digest que `DEC-006` §7 cita. `OP-651` segue `em_tarefa`, como o
criterio de morte 4 dela exige.

Passivo remedido por mim em 2026-09-07T20:40:26Z: `"orfas_antes": 17` (leitura estrita),
`"orfas_depois": 26` (com B2), sobre 29 `em_tarefa` — os mesmos numeros que `DEC-006` publica.

### O que falta para a migracao virar UM comando

O instrumento roda hoje: `research/tarefas/T-167/outbox/codigo/medir-orfas.js` (leitura estrita)
e `medir-orfas-v2.js` (com a tolerancia B2). Conferi que nenhum dos dois tem `writeFileSync` nem
`mkdirSync`: sao leitores.

**Onde ele deveria morar para virar varredura permanente:** dentro de
`research/ferramentas/retrospectiva.js`, na secao **"Nao aplicado"**, que ja e a secao cujo
proposito e "achado que nao fechou" e que ja resolve o par OP→tarefa por `corpo.includes(o.id)`.
O que falta la e o alcance: a secao so olha oportunidades com `origem: retrospectiva:<chave>` —
2 documentos do acervo. Retirar esse filtro sem trocar o vinculo troca "nao mede" por "mede
errado" (dossie §7.2).

**O que falta para a migracao ser um comando, em ordem:**

1. **o conserto zero de vinculo (B2 e so B2)** — tolerar grifo (`**`, `_`) e a redacao
   `Tarefa derivada:` na regex do gerador, dentro da secao `## Decisão`. Leva o alcance de 20/29
   para 29/29 sem tocar em norma. O regex esta em `medir-orfas-v2.js`, constante `RE_B2`;
2. **o nome selado pelo dono** (§3). Migrar com o identificador ainda em proposta seria migrar
   duas vezes;
3. **a decisao da faixa `falhou`/`cancelada`** (§7), senao a migracao ou deixa documento de fora
   sem dizer, ou o inclui por analogia;
4. so entao: um `--migrar` que, para cada par (OP `em_tarefa`, tarefa `concluida`), chame
   `marcarSemDesfecho` com o motivo carimbado. A funcao ja existe e ja escreve historico, entao o
   comando e um laco sobre a lista do medidor.

**Nao executei nenhum dos quatro.** `planejar.js` registra que retroativo obrigatorio ja mordeu
este repositorio duas vezes (`OP-019`, `OP-028`), e migrar esta fora de escopo por contrato.

---

## 9. Pergunta (iii) — quem move: NAO instalei gancho

**Decisao, tomada e escrita antes de comecar (§0):** a transicao e **ato de quem conclui a
tarefa**, e **nao ha gancho automatico**.

**Onde ela entra no rito:** no `revisor-integrador`, ao atestar a conformidade
(`em_conformidade → concluida`). E o unico ator que le a outbox da tarefa e a oportunidade de
origem no mesmo passo, e o ultimo ponto do rito em que alguem esta olhando para o par. Escrito na
§5 do protocolo.

**Por que nao o gancho, e as tres razoes sao do contrato e nao minhas:**

1. qualquer gancho depende do vinculo OP→tarefa, e o **conserto zero (B2)** vem antes — item
   proprio, com regex a trocar e varredura a refazer;
2. fazer `tarefas.js` escrever em `research/oportunidades/` seria **acoplamento novo**: hoje ela
   so **le** de la, e so a oportunidade causadora de bloqueio;
3. `DEC-006` §6d deixou "quem move" explicitamente em aberto — escolher o gancho aqui seria
   decidir o que a decisao nao decidiu.

**O acoplamento que eu criei, declarado:** `oportunidades.js` passou a **ler** de
`research/tarefas/` (`readTask`, por `require` tardio) para conferir que a tarefa nomeada existe
e esta `concluida`. E leitura, na direcao oposta a que o dossie apontou como acoplamento novo, e
existe para que a restricao a `concluida` seja fato de maquina e nao so prosa. Nao ha ciclo:
`tarefas.js` nao requer `oportunidades.js`.

> **ESCALADA AO DONO (2).** Instalar gancho automatico na transicao terminal, ou manter o ato
> humano do `revisor-integrador`? A resposta muda o item 1 da §8 de "pre-requisito" para "nao
> necessario", e e a §6d de `DEC-006`.

**O achado 2 de `RC-T-170` procede, e eu nao posso consertar sozinho.** A resposta acima nomeia o
`revisor-integrador` como quem move a oportunidade, e escreve o dever **na norma** — mas o arquivo
de papel que esse ator le nao diz nada disso, e `DESPERTAR.md` §3 manda o ator **nao procurar
norma fora do arquivo do papel**. Medi por comando meu, em 2026-09-07T19:13:11-03:00:

```
$ node research/ferramentas/busca-literal.js buscar --regex \
    --termo "sem[_-]desfecho|oportunidade de origem|oportunidades\.js" \
    --em research/governanca/papeis/revisor-integrador.md
  "conclusao": "zero ocorrencias para as consultas declaradas em 1 arquivo(s), COM controle
   positivo 'integrador' reencontrado ... 0 linha descartada por divergencia de matcher"
```

Zero, com controle positivo — a ausencia e da consulta, e a consulta cobre as tres grafias pelas
quais o dever apareceria. **Nao editei o arquivo, e a razao nao e escopo de conveniencia:**
`research/governanca/papeis/` esta na **lista fechada do dono** (`escalada-ao-dono.md` §1 item 1,
lido por mim em 2026-09-07T19:00:11-03:00, que nomeia os papeis como governanca protegida e
acrescenta *"nenhum papel do fluxo edita norma, nem a que descreve o proprio papel"*). O parecer
previu exatamente esta saida: *"ou, se mexer em arquivo de papel exceder o escopo, a terceira
escalada ao dono"*.

> **ESCALADA AO DONO (3).** O dever de mover a oportunidade esta escrito na §5 do protocolo e
> **nao** no papel de quem deve cumpri-lo. O item que fecha o buraco e uma linha na lista de
> conformidade de `research/governanca/papeis/revisor-integrador.md`, na forma: *"se a tarefa
> nasceu de oportunidade, mova-a com `oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN
> --motivo ...` ou registre por que nao"*. **Enquanto essa linha nao existir, o comando existe e
> nao tem chamador** — que e o defeito de `DEC-006` deslocado um nivel, e nao o defeito
> consertado. So o dono pode escrever essa linha.

---

## 10. Restricao de ordem — respeitada, e por que nao foi acionada

`DEC-006` §5, transcrita do dossie §7.1: *"as opcoes `aceita` e `aberta` so ficam seguras
**depois** que a guarda de duplicata parar de ser cega"* — medida cega em 29 de 29.

**A implementacao nao roteia a OP de volta a fila por caminho nenhum.** A unica aresta que ela
cria e `em_tarefa → sem_desfecho`; `marcarSemDesfecho` recusa qualquer estado de origem que nao
seja `em_tarefa` (travado por teste), e `triar` continua recusando o estado novo (medido nos dois
lados). A guarda de duplicata **nao foi tocada** — e item proprio (`DEC-006` §6a).

---

## 11. O que eu NAO conferi, e nao estou afirmando

> Esta lista e da **rodada 1**. A rodada 2 acrescentou itens proprios, e eles estao na §12.6 —
> inclusive um que esta lista nao sabia que faltava: a conferencia da rodada 1 nao variou a raiz.

- **o codigo de saida da corrida de `npm test` da linha de base** (20:24Z): os contadores foram
  capturados, o `exit code` nao. O da corrida final foi medido, e e 0;
- **o painel renderizado.** Alterei a ordem das colunas e o mapa de faixa, e o teste do servidor
  confere a ordem devolvida pela API; **nao abri a tela** nem conferi a cor ambar no navegador.
  Como o acervo nao tem nenhum documento no estado novo, a coluna nao aparece hoje em tela
  nenhuma;
- **o comando `sem-desfecho` contra o acervo real.** Foi exercitado so em raizes temporarias de
  `os.tmpdir()`, pelo teste. Roda-lo contra o acervo mudaria o estado de uma oportunidade, que e
  o criterio de morte 6;
- **as 27 tarefas `cancelada` sem vinculo conhecido** (§7). Nao afirmo que nao tenham
  oportunidade de origem; afirmo que nao ha instrumento que as alcance;
- **se `sem_desfecho` e o melhor nome.** Ofereci criterio e alternativas (§3); a comparacao e de
  gosto informado, nao de medicao, e quem sela e o dono;
- **`research/ferramentas/painel/publico/*.js` alem de `formato.js`.** As varreduras cobriram o
  diretorio e so `formato.js` classifica estado; nao li as outras telas linha a linha;
- **`validateNormVsCode` nao tem par para estado de oportunidade.** Conferi que os pares
  existentes cobrem estados de *tarefa*, papeis e classes — nao a lista de oportunidade. E
  precisamente isso que permitiu a contagem de `DEC-006` §4 divergir sem ninguem notar. **Nao
  consertei aqui** (superficie nova, fora do objeto da tarefa); vai como proposta em
  `outbox/propostas.md`;
- **os contadores brutos das varreduras ruidosas G2 e G3** nao sao publicados: eles mudam com o
  proprio conserto (os comentarios novos contem as palavras varridas), e o que sustenta o
  inventario e a lista de superficies por caminho, nao o total de ocorrencias;
- **nada em `research/evidencias/brain/C-020/`** (`OP-636`, outro ator), nem `T-167`, nem
  `OP-626`, `OP-632`, `RC-T-159-r2`, `T-161`.

---

## 12. Rodada 2 — o conserto da devolucao `000010`, ato a ato

A rodada 1 foi devolvida em 2026-09-07T21:53:10.590Z (evento `000010`, `agente-3`) por **defeito
formal**, com `RC-T-170` corrigido para `bloqueante` e `aberta` por `agente-1`. Os dois mediram a
mesma coisa por caminhos proprios, e **os dois estao certos**: a afirmacao de conferencia da §2
nao se sustentava. Reivindiquei em 2026-09-07T18:56:10-03:00 e passei a `executando` em
18:56:20-03:00, como `agente-2`.

**O que caiu foi o ALCANCE ESCRITO, e o conserto desta rodada e sobre o escrito e sobre duas
superficies** — a maquina de estados instalada na rodada 1 nao mudou, e o portao continua verde.

### 12.1 `FUNCIONAMENTO.md` — decidi **ALTERAR**, e nao declarar

`RC-T-170` e a devolucao sugerem declarar; a ordem desta rodada deixa a escolha comigo, com razao
escrita. **Alterei**, por tres razoes, na ordem em que pesam:

1. **esta entrega e que tornou o documento falso.** `FUNCIONAMENTO.md` §"Oportunidade" cita
   `research/schemas/oportunidade.schema.md` — a linha exata da enumeracao que a rodada 1 mudou —
   e desenhava a maquina com cinco estados. A segunda porta do gatilho 3 ("declarar fora de
   escopo com razao") existe para superficie que **nao se deve tocar**; nao para uma que o
   proprio conserto deixou mentindo sobre o arquivo que ela manda o leitor abrir. Declarar aqui
   seria registrar a divergencia norma-vs-documento em vez de fecha-la, e essa divergencia e a
   classe de defeito que `T-170` existe para remover;
2. **nao e governanca do dono.** `escalada-ao-dono.md` §1 item 1 fecha a lista em `AGENTS.md`,
   `README.md`, `DEC-*`, `research/governanca/papeis/`, `research/governanca/protocolos/` e *"os
   demais documentos de `research/governanca/`"*. `FUNCIONAMENTO.md` esta na raiz e nao e nenhum
   deles — li o protocolo por comando meu em 2026-09-07T19:00:11-03:00. E o §2 do mesmo protocolo
   e explicito: *"Na duvida entre decidir e escalar: decida, registre o criterio"*;
3. **alterar nao sela o nome, e eu escrevi isso dentro do arquivo.** O bloco novo termina com uma
   citacao em destaque: *"O identificador `sem_desfecho` e PROPOSTA ao dono, nao decisao de
   agente (`DEC-006` §3) ... Se o nome mudar, mudam os tres no mesmo ato"*. O gatilho 5 proibe
   selar; um marcador de provisoriedade e o oposto de selar. O documento tambem se declara
   derivado (*"a fonte de verdade continua sendo os arquivos individuais"*), entao ele acompanha
   o schema por construcao.

**O que escrevi:** a aresta `em_tarefa → sem_desfecho` no bloco da maquina, o paragrafo do que o
rotulo afirma e do que nao afirma, o comando que e a unica entrada (ato com rastro), e o aviso de
proposta. Corrigi tambem a linha citada no titulo da secao, que apontava para
`oportunidade.schema.md:26` e hoje aponta para a enumeracao em `:25` (medido em
2026-09-07T19:01:54-03:00).

**Conferido depois (G12, 19:10:59-03:00):** o arquivo passou de 1 hit de seta para 2 —
`:140` (as arestas antigas) e `:142` (a nova).

### 12.2 `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js` — decidi **DECLARAR**

Aqui a escolha e a inversa, e a razao principal e cientifica e nao de escopo:

1. **e evidencia datada.** `tipo_documento: evidencia.codigo`, escrita para medir o mundo **antes**
   do conserto: as 25 oportunidades presas em `em_tarefa`. As linhas 14-15 sao a descricao do
   mundo que ela mediu. O proprio arquivo declara, nas linhas 32-33, a politica de copia
   divergente — *"este script e evidencia e tem de continuar rodando igual mesmo que a ferramenta
   mude depois"*. Reescrever a prosa de uma evidencia para casar com o mundo posterior a ela e
   editar o registro, nao consertar o defeito;
2. **esta fora do escopo de escrita desta rodada.** A ordem lista o que posso escrever
   (`research/ferramentas/`, `research/schemas/`, `research/testes/`,
   `research/governanca/protocolos/oportunidades.md`, `research/tarefas/T-170/`) e abre exececao
   nominal so para `FUNCIONAMENTO.md`. `research/evidencias/` nao esta la;
3. **o limite que isso deixa, declarado e nao escondido:** enquanto a linha 15 estiver como esta,
   quem ler aquele script le que *"nenhuma ferramenta deste repositorio escreve a saida quando a
   tarefa derivada atinge um estado TERMINAL"* — **falso desde a rodada 1 para a faixa
   `concluida`**, e verdadeiro ainda para `falhou` e `cancelada`. Nomeio o conserto exato, de uma
   linha, para quem tiver o escopo: acrescentar depois da linha 15
   *"ERRATA 2026-09-07: `T-170` instalou a saida para a faixa `concluida`
   (`oportunidades.js sem-desfecho`); a afirmacao acima descreve o mundo medido antes disso"*.
   **Nao a apliquei**, e essa e a divergencia registrada 2 da §12.5.

### 12.3 Achado 3 — a guarda que quase nao cobrava nada

Consertada nesta rodada, com a medicao e o texto novo na §4. O parecer a classificou `menor` e
disse que caberia na tarefa sucessora; consertei aqui porque a prosa do schema **ja estava
publicada** afirmando simetria com `recusada` e `encerrada`, e prosa que promete mais do que a
maquina cobra e o defeito de origem desta tarefa em escala menor. Custo: cinco linhas em
`validar.js`, o texto de duas normas e uma asercao nova no teste.

### 12.4 O portao e os dois controles, com as saidas

| corrida | arvore | hora | resultado |
|---|---|---|---|
| teste do caso `DEC-006/T-170` | **viva, com o conserto** | 19:05:58-03:00 | `tests 1`, `pass 1`, `fail 0` |
| **controle 1** — `git archive ee212397` (commit anterior a primeira edicao de codigo) com o `operacao.test.js` de hoje por cima | **sem o conserto** | 19:07:05 e 19:08:16-03:00 | `tests 1`, `pass 0`, **`fail 1`**, `AssertionError: 'sem_desfecho' tem de ser estado canonico em oportunidades.js`. **Saida 1** medida na segunda corrida: na primeira eu li a saida por `tail` e o codigo que apareceu era o do `tail`, nao o do runner — repeti sem o cano justamente por isso |
| **controle 2** — `git archive HEAD` (`7ca424b4`, o conserto da rodada 1, com a guarda FROUXA) com o mesmo teste por cima | **com o estado, sem o achado 3** | 19:08:05-03:00 | `tests 1`, `pass 0`, **`fail 1`**, **saida 1**, `AssertionError: rotulo sem referente ... o validador tem de pegar` |

O controle 2 e novo desta rodada e existe por uma razao: sem ele, a asercao nova de achado 3
poderia ser decorativa — passando dos dois lados e nao travando regressao nenhuma, que e
exatamente o que o gatilho 2 proibe. **Ela reprova contra a guarda frouxa.**

**`npm test`, as duas corridas, e por que a primeira nao conta como reprovacao:**

- 19:08:27 → 19:09:53-03:00: `tests 312`, `pass 310`, `fail 0`, `skipped 2`, **saida 1**. A saida
  1 **nao** veio de teste: veio da guarda de projecao da suite, que acusou
  `research/projecoes/fila-zeladoria.md` reescrita **durante** a corrida. Li o diff, como a
  propria guarda manda: a projecao passou de "Abertas: 0" para "Abertas: 1" com `Z-061`, item de
  zeladoria sobre `despertar.js` e `T-078` — **outro ator, outra sessao**, escrito em 19:09:34
  (`mtime` medido em 19:10:05-03:00). E a causa 2 das duas que a guarda nomeia: falso positivo.
  **Nao rodei `git checkout`** — e proibido nesta rodada e apagaria trabalho nao commitado de
  outra sessao;
- 19:10:22 → 19:11:48-03:00: `tests 312`, `pass 310`, `fail 0`, `skipped 2`, **saida 0**;
- **corrida final, depois de toda edicao desta rodada** (incluindo o registro de historico das
  duas normas): 19:16:52 → 19:18:09-03:00: `tests 312`, `pass 310`, `fail 0`, `skipped 2`,
  `duration_ms 76589.2488`, **saida 0**. **Gatilho 1 satisfeito.**

O total de testes nao subiu: as asercoes novas entraram no caso que ja existia.

**Gatilho 6, remedido em 2026-09-07T19:14:11-03:00:** `OP-651` segue `estado: em_tarefa` e
`OP-664` segue `aberta`; a contagem por estado de 19:04:32-03:00 nao tem a chave `sem_desfecho`
— **zero documentos migrados**, e nenhum estado de oportunidade mudou por minha mao.

**`validar.js`, comparado contra a base declarada** (falha por `research/evidencias/brain/C-020/`,
`OP-636`, outro ator, mais 2 avisos preexistentes): em 19:14:17-03:00 apareceram **4** avisos —
dois deles meus, `oportunidade.schema.md` e `protocolos/oportunidades.md` mudados fora do
protocolo. Registrei o historico dos dois por `historico.js registrar` em 19:14:41-03:00
(entradas 4 e 6) e reconferi em 19:14:48-03:00: **1 erro (o de `C-020`) e os 2 avisos
preexistentes** — exatamente a base, nem um a mais.

### 12.5 Divergencias registradas

1. **Onde a exclusao e declarada.** O parecer e a devolucao apontam a tabela `## Exclusoes` de
   `bundle/prova-contexto.md` como prova de que nada foi declarado. Nao a preenchi: e artefato
   **gerado** por `montar-contexto.js`, `estado_documental: final`, e as exclusoes dele sao as
   fontes deixadas fora do bundle de contexto — outra pergunta. Preencher a mao falsificaria
   artefato gerado e mexeria em regiao congelada. **A declaracao de escopo vive na §2 desta
   entrega**, que e o que o criterio de morte 3 pede;
2. **O menor conserto do achado 1 nao foi seguido inteiro.** Ele nomeia errata de uma linha no
   script de evidencia; eu **declarei** em vez de alterar, pela razao da §12.2, e escrevi a
   errata exata para quem tiver escopo. Divirjo do conserto sugerido, nao do achado — o achado
   procede, e por isso a superficie entrou no inventario como linha 20;
3. **Nao trato a contagem de superficies como numero comparavel entre rodadas.** A rodada 1
   disse "18"; esta diz "20" porque acrescenta duas em raizes que a rodada 1 nao varreu. Nao
   afirmo que 20 seja o total do repositorio: afirmo que e o total **das raizes e grafias
   declaradas**, e a §2 agora publica raiz ao lado de grafia justamente para que a proxima
   varredura possa achar a 21a sem precisar derrubar a frase.

### 12.6 O que a rodada 2 NAO conferiu

- **nao reconferi as 18 superficies da rodada 1 uma a uma.** `agente-1` as reconferiu contra
  `ee212397` e nao achou superficie declarada que nao tivesse mudado; **eu me apoiei nisso**, e
  digo que me apoiei em medicao de terceiro em vez de refazer;
- **`artigos/` e `bin/` so foram varridos com a grafia de seta**, em 19:14:11-03:00: `total_hits`
  0 em 78 arquivos, com controle positivo (`documentclass`) reencontrado. Nao varri esses dois
  com as outras grafias, e a saida da propria ferramenta declara o limite: *"ausencia PARA ESTAS
  CONSULTAS E ESTE CORPUS"*;
- **`research/tarefas/` (213 hits de seta) nao foi lido item a item.** Declarei a raiz inteira
  fora de escopo por classe — registro e projecao de eventos —, e nao afirmo que nao haja, entre
  esses 213, algum documento que se comporte como norma viva;
- **nao recomputei `frozen_sha256` do bundle**, entao nao afirmo, por hash, que a regiao congelada
  esta intacta; afirmo que nao escrevi la;
- **nao abri o painel**, pelo mesmo motivo da §11: nenhum documento esta no estado novo;
- **nao fechei `RC-T-170`, nao mexi na severidade dele e nao rejulguei o merito** — fechar parecer
  e do critico. Nao toquei em `OP-651`, `OP-664`, `OP-626`, `OP-632`, `RC-T-159-r2`, `T-161` nem
  em `research/evidencias/brain/C-020/`.
