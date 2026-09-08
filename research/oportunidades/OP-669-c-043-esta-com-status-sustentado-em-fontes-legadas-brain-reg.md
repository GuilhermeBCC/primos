---
id: OP-669
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: sem_desfecho
origem: revisao adversarial da migracao do passivo de DEC-006 7.3, achado 1; conferido por zelador em 2026-09-07
papel_alvo: diretor
criado_em: 2026-09-07
atualizado_em: 2026-09-08
---

# OP-669 — C-043 esta com status sustentado em fontes-legadas/brain/REGISTRY.md linha 166 apontando auditoria_r_crivo.cpp como evidencia, e esse arquivo nao existe em lugar nenhum da arvore

## Oportunidade

**Enunciado falseavel:** existe pelo menos um claim marcado como sustentado (`✅`) no registro
canonico cuja **unica** evidencia nomeada e um arquivo de codigo que nao existe na arvore — isto
e, a condicao 1 da barra de `AGENTS.md` secao 2.5 (artefato regeneravel) esta violada num claim
que o registro declara em pe.

Ele falsifica-se com um comando: se o arquivo aparecer na arvore, ou se a celula nomear outra
evidencia que exista, o enunciado cai.

## Por que vale

**Medido por mim em 2026-09-07, 21:00:23 e 21:00:32 (relogio local, saida de `date` no mesmo
comando).**

1. O claim e o status:

```
sed -n '166p' fontes-legadas/brain/REGISTRY.md
```

devolve a celula de `C-043` com status `✅` e, na coluna Evidencia,
`` `auditoria_r_crivo.cpp` (autocontido: sem argumentos, entradas fixas no fonte; compilar e
executar e o comando) ``. A propria celula declara que **rodar o arquivo e o comando** — a
evidencia e execucao, nao prosa.

2. O arquivo:

```
find . -name "*auditoria_r_crivo*" -not -path "./.git/*" -not -path "./.claude/*"
```

**saida vazia**, com `EXIT=0` (o `find` rodou; nao ha o que casar).

3. A unica ocorrencia do nome na arvore e a propria citacao:

```
node research/ferramentas/busca-literal.js buscar --termo auditoria_r_crivo \
  --em fontes-legadas/brain/REGISTRY.md
```

`"total_hits": 1`, `"linha": 166` — a mencao esta, o artefato nao.

**Por que agora, e por que isto nao e o que ja esta registrado.** O sumico deste `.cpp` ja foi
**medido** nesta rodada, no motivo de encerramento de `OP-015`, e nao foi levado a `OP-018`, cujo
**criterio de morte proprio** era exatamente este: *"se, para qualquer uma das tres entidades
(C-020, C-043, C-097), o artefato regeneravel exigido pela condicao 1 da barra NAO puder ser
produzido a partir do que existe hoje no repositorio (...), a tarefa falha por criterio proprio e
registra a entidade como sustentada por evidencia inexistente"*. `OP-018` foi `encerrada` em
2026-09-07 sem que esse ponto fosse enfrentado, e o encerramento **nao esta sendo contestado
aqui**: ele fecha o enunciado que contava *pareceres bloqueantes abertos*, e os tres estao
`resolvida`. O que sobra sem dono e outra coisa — a entidade continua marcada `✅`.

## Custo estimado

**Barato de medir, caro so na escolha, e a escolha nao e de quem registra.** As rotas sao as
mesmas tres que `OP-545` ja nomeia para o caso irmao, e a diferenca de preco entre elas nao mudou:

1. **restaurar** o arquivo de `329f324e^` para uma raiz declarada, com procedencia;
2. **rebaixar o status** de `C-043` no registro — mexe na superficie canonica e e do dono;
3. **anotar** a celula com a linha *"lastro fora da arvore desde `329f324e`"* — o mais barato, e o
   unico que nao pretende resolver.

Nenhuma delas cabe neste documento: **o zelador nao escreve em `fontes-legadas/`**, e mudar
status de claim e ato do dono. Este item **nomeia o defeito e para**.

## Critério de morte

Morre se for medido que a evidencia de `C-043` **nao depende de execucao** — isto e, se a
classificacao `✅` se sustentar por artefato que exista hoje na arvore (dossie, saida gravada,
prova) sem precisar do `.cpp`. Basta apontar esse artefato existente e o item cai.

Nao morre por argumento sobre a plausibilidade do claim: a medicao e a **existencia do artefato**,
como o proprio criterio de morte de `OP-018` dizia.

## Busca de duplicata

Buscado com `node research/ferramentas/busca-literal.js buscar --termo auditoria_r_crivo --termo
regeneravel --em research/oportunidades` em 2026-09-07 21:02:29 (`"total_hits": 53`), e conferido
o estado de cada candidata por `head` do front matter:

- **`OP-545`** (`aceita`, papel_alvo `diretor`) — **a candidata direta, e nao cobre.** O enunciado
  dela e `parecer fechado → codigo`: mede 10 de 21 **pareceres** cujo lastro saiu da arvore, e
  `auditoria_r_crivo.cpp` aparece la como o lastro de `RC-C-043`. O eixo aqui e outro:
  `claim vivo com status ✅ → evidencia`. Uma resposta nao decide a outra — restaurar os arquivos
  tornaria os 10 pareceres conferiveis **e** este claim sustentado, mas *anotar* os pareceres
  (rota 3 de `OP-545`) deixaria `C-043` marcado `✅` do mesmo jeito. **Optei por item proprio em
  vez de estender `OP-545`** porque `OP-545` esta `aceita`: o enunciado e a medicao dela ja foram
  triados pelo diretor, e reescreve-los para caber outro eixo apagaria o que foi aceito. Se o
  diretor preferir absorver, a absorcao e ato dele e este item e o lugar onde a decisao fica;
- **`OP-576`** (`aberta`, papel_alvo `diretor`) — mesmo evento (`329f324`), terceiro eixo:
  `tarefa viva → codigo`. [relato: corpo de `OP-576`, lido por mim em 2026-09-07 21:02:40] mede a
  perda em massa de arquivos de codigo e nomeia `m2_ec_logdetrend.cpp` (objetivo de `T-089`) e
  `m2_generic_run.cpp` (`RETRACTIONS.md` R-09/R-10). Nao mede claim nenhum, e nao cita
  `auditoria_r_crivo.cpp`;
- **`OP-010`** (`encerrada`) e **`OP-015`** (`encerrada`) — sobre o **conteudo** de `C-043` (o
  script contradiz o claim; a auditoria erra ao dizer que ambos os ajustes contradizem). As duas
  supoem o `.cpp` legivel; nenhuma pergunta se ele existe;
- **`OP-177`** (`encerrada`) — `C-043` contra `C-051`/`R-07` na assinatura GUE. Outro objeto;
- **`OP-018`** (`encerrada`) — contava pareceres bloqueantes **abertos**, e os tres estao
  resolvidos. **Nao e duplicata e nao esta sendo reaberta.**

## O que NAO se sustenta

- **Nao se sustenta que o encerramento de `OP-018` foi errado.** Ele fecha o enunciado que
  `OP-018` escreveu, e esse enunciado conta pareceres abertos. Este item nao pede reversao, nao
  move estado nenhum e nao contesta os 25 atos da migracao;
- **Nao se sustenta que `C-043` esta refutado.** O que esta medido e a **ausencia do artefato**,
  nao a falsidade do numero. Confundir as duas coisas seria o erro que `OP-015` ja registra;
- **Nao se sustenta que o arquivo foi perdido para sempre.** Ele e recuperavel por arqueologia de
  commit (`329f324e^`); o que nao e verdade e que seja **regeneravel por terceiro** hoje, que e o
  que a condicao 1 cobra;
- **Nao se sustenta que este item vale para todos os claims do registro.** Foi medido **um**:
  `C-043`. Se ha outros na mesma situacao, isso e varredura que ninguem fez, e afirma-la aqui
  seria numero sem comando.

## Decisão

**Aceita pelo planejador em 2026-09-07 por `agente-3`.** Encaminhada para `T-173`.

**Critério declarado (`DEC-004` §1).** Aceita como classe 2 da ordem do papel — defeito de
rastreabilidade: citação que não alcança. As seis perguntas: (1) o critério da oportunidade
segue vivo — o artefato continua ausente da árvore, conferido por mim em 2026-09-07 21:26:45;
(2) há critério de morte, e ele foi **reescrito no escopo da tarefa** (§2.2 do papel): o
critério de `OP-669` mede a *existência do defeito* e a tarefa faz *preparação e censo*, de
modo que herdá-lo verbatim inverteria o sinal; (3) o artefato é produzível — recuperável por
`git show 329f324e~1:...`, `sha256 62982adb…`; (4) não é duplicata: `OP-545` mede
`parecer fechado → código` e `OP-576` mede `tarefa viva → código`, e nenhuma das duas
mede `claim vivo → evidência`; (5) o menor conserto está nomeado, e a triagem mediu que
**ele não é aplicável por papel nenhum** — nenhuma ferramenta do repositório escreve em
`fontes-legadas/`, e `preparar-linhagem.js aplicar` (único ato que toca
`research/migracao/propriedade.md`, do `revisor-integrador`) é `.md`-only e recusa
destino fora de `research/linhagens/`; por isso `T-173` entrega o **pedido** e para, e
aplicar é escalada ao dono; (6) cabe num ciclo — 80 linhas de claim, 72 sustentadas, 51
citações distintas de arquivo de código (medido em 2026-09-07 21:30:13/21:30:25).

**Escopo ampliado pelo dono na mesma rodada:** além do caso de `C-043`, `T-173` varre o
`REGISTRY` inteiro, porque a checagem de citações de `329f324e` tem furo comprovado — o
`REGISTRY` já citava o `.cpp` **no próprio commit que o apagou**
(`git show 329f324e:fontes-legadas/brain/REGISTRY.md | grep -c auditoria_r_crivo` → `1`),
o arquivo nunca esteve no manifesto (`grep -rn auditoria_r_crivo research/migracao/` → vazio,
`EXIT=1`), e o placar publicado naquele commit conta *"citações que viram ponteiro vazio: 1
(um .exe)"* — esta não foi contada.

**O que esta aceitação NÃO decide.** Não rejulga `C-043` e não move o status dele;
`RC-C-043` achado 3 (`maior`) continua aberto. Não contesta nem reverte o encerramento de
`OP-018`. Não absorve `OP-545`: se `T-173` medir que as duas cobrem o mesmo conjunto, a
absorção é ato do diretor e o achado volta registrado.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
