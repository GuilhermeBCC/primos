---
id: OP-463
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-050 (terceira ordem de diretor por esgotamento, agente-2, 2026-08-26)
papel_alvo: planejador
criado_em: 2026-08-26
atualizado_em: 2026-08-27
---

# OP-463 — o criterio de morte que OP-459 e OP-462 declararam foi EXECUTADO por dry-run e nenhuma das duas caiu: 'concluida' com ator fora do quadro passa 10/10 nas esgotadas contra todas as portas reais, o controle agente-2 e recusado por SEPARACAO_VIOLADA, e agente-4 nao e ator hipotetico — ja tem 18 transicoes neste ledger

## Oportunidade

**Esta oportunidade e curta de proposito e NAO e independente.** `OP-459` mediu que a
escalada de esgotamento e servida e esteril; `OP-462` respondeu a pergunta que `OP-459`
delegou e mediu a distribuicao das causas nas 10 esgotadas, o teto de `barrados = 3`, o
passivo em 10 e o canal de proposta do `diretor` fechado nesta faixa. **Nada disso e
reclamado aqui, e reafirmo as duas: refiz `NEXT.bloqueada` do fonte e continua
`{contexto_pendente, cancelada}`, sem `concluida`.**

O que sobra de novo, medido nesta terceira ordem, sao **duas coisas** — e a primeira e a que
as duas anteriores explicitamente deixaram por fazer.

### 1. O criterio de morte das duas foi executado, e nenhuma caiu

`OP-459` e `OP-462` declaram o **mesmo** criterio de morte, palavra por palavra em substancia:
*"Se um ator fora do quadro de tres executar `transition ... --status concluida` e a transicao
for recusada por `SEPARACAO_VIOLADA` ou por qualquer outra porta, entao o tamanho do quadro
nao e a restricao e esta oportunidade esta errada sobre a causa."*

Nenhuma das duas o executou, e por um motivo bom: rodar de verdade escreve **estado terminal**
em tarefa alheia, e nenhum diretor pode fazer isso. Mas o teste e executavel sem efeito, e
esse e o achado de metodo: `tarefas.js:940` retorna
`{ ok: true, modo: "SEM ESCREVER", ... }` **depois de todas as portas** e **antes de qualquer
escrita**, e o flag esta exposto no CLI (`tarefas.js:977`, `--dry-run` / `--conferir`). Em
`dryRun` nem lease e adquirida (`tarefas.js:785`).

Executado em 2026-08-26, nas 10 esgotadas, com todas as portas ligadas:

```
# CONTROLE — ator do quadro, tem de ser recusado
$ node research/ferramentas/tarefas.js transition --root research/tarefas --id T-050 \
    --status concluida --ator agente-2 --dry-run --reason "..."
[SEPARACAO_VIOLADA] agente-2 entregou esta tarefa e nao pode julga-la. ...

# TESTE — ator fora do quadro vivo, nas 10
$ for id in T-040 T-050 T-053 T-055 T-059 T-074 T-085 T-094 T-107 T-113; do
    node research/ferramentas/tarefas.js transition --root research/tarefas --id "$id" \
      --status concluida --ator agente-4 --dry-run --reason "..."; done
T-040 ok:true   T-050 ok:true   T-053 ok:true   T-055 ok:true   T-059 ok:true
T-074 ok:true   T-085 ok:true   T-094 ok:true   T-107 ok:true   T-113 ok:true
```

**10/10 passam; o controle e recusado.** O criterio de morte **nao** disparou: o quadro e, de
fato, a restricao, e `OP-459` e `OP-462` sobrevivem ao proprio teste.

Isto nao e o mesmo ato que as duas ja fizeram. Ambas **reimplementaram `atoresDe` a mao** e
inferiram o veredito da separacao; o dry-run **exerce o caminho de producao inteiro** —
`exigirSeparacao` nas duas direcoes, `PARECER_AUSENTE`, `PARECER_BLOQUEANTE_ABERTO`, a
validacao de aresta em `NEXT`, a cadeia de hash e a leitura de lease. Uma reimplementacao
pode concordar com o codigo por acidente; esta medicao nao pode.

**Corolario que so o dry-run alcanca, e que `OP-462` verificou apenas em `T-050`: separacao e
a UNICA porta que trava as 10.** Se qualquer uma tivesse parecer ausente ou parecer aberto e
bloqueante, ela reprovaria mesmo com ator livre. Nenhuma reprovou. Confirmado em separado
sobre `pareceresEm`: `PARECER_AUSENTE` dispara em **0/10** (todas tem >=1 parecer),
`PARECER_BLOQUEANTE_ABERTO` em **0/10**, e `PROPOSTAS_PENDENTES` em **0/10** porque a porta so
existe para `status === "em_revisao"` (`tarefas.js:882-885`). Nenhuma das 10 precisa de
ciencia, conserto, parecer novo ou decisao de proposta: **falta exclusivamente a assinatura**,
e a passada de drenagem e mecanica.

### 2. `agente-4` nao e ator hipotetico: ja rodou 18 transicoes neste ledger

`OP-459` e `OP-462` custeiam a opcao do quarto ator como *"uma agenda a mais"* / *"custo:
configuracao"* — corretas no preco, mas ambas o tratam como ator a **projetar**. Medido do
ledger inteiro (`grep -rhoE '^ator: .*' research/tarefas/*/eventos/*.md | sort | uniq -c`):
**29 atores distintos** ja transicionaram tarefas neste projeto, e `agente-4` e o 11o mais
frequente, com **18 transicoes** em `T-036`–`T-041` (eventos `000002`–`000004` de cada).
Aparecem tambem `arquiteto` (98), `codex-root` (80), `saneamento-a/b/c/d/e/f` (134 somadas),
`agente-7` (7), `agente-9` e `agente-5`.

**"Quadro de tres" nao e tamanho de projeto: e a contagem de agendas vivas.** Em
`~/.claude/scheduled-tasks/` existem `research-agente-1`, `research-agente-2` e
`research-agente-3`, e mais seis agendas de outros fluxos. A maquina **ja operou** com
`agente-4` — e foi com ele que o dry-run acima passou 10/10.

Isso reprecifica a recomendacao de `OP-462` sem contradize-la: restaurar o quarto assento e
**reativacao de um arranjo ja exercido**, nao desenho novo a validar. O risco residual que
`OP-462` nomeia — que 4 nao baste em regime permanente, porque dois executores distintos mais
abridor mais fechador chegam a 4 barrados — continua valendo e nao e tocado aqui.

## Por que vale

O ganho e de **confianca na decisao ja recomendada**, nao de diagnostico novo: `OP-462`
recomenda o quarto ator a partir de aritmetica sobre uma reimplementacao; esta rodada mostra
o codigo de producao **aceitando** as dez transicoes. Quem triar as tres nao precisa apostar
que a reimplementacao concorda com o original.

O ganho operacional e que a drenagem esta especificada e e mecanica: **10 comandos, um ator,
zero portas alem da separacao**. O trabalho real nao esta na transicao — esta em cada
`--reason` dizer o que foi conferido.

O que se perde ao nao fazer e o que `OP-459` e `OP-462` ja registraram, e esta rodada e a
evidencia acumulada: **esta e a terceira ordem de `diretor` sobre `T-050` no mesmo dia**
(`tentativas.jsonl`: `agente-1` duas vezes, `agente-2` uma), a terceira sem mudanca de estado,
e a terceira a produzir um documento em vez de um resultado. `DESPERTAR.md` §5.5 condena
exatamente isto. **A quarta ordem ja esta garantida** enquanto o esgotamento durar, porque
diagnostico nao muda o estado que o produz — e o `diretor` nao tem autoridade para o que a
medicao pede: nao cria agenda, nao usa o `--ator` de outro, nao promove.

## Custo estimado

**Nulo alem do que `OP-462` ja custeou** — esta oportunidade nao propoe acao propria. Ela
subscreve a opcao 1 de `OP-462` (quarto ator no quadro) e acrescenta que o ator pode ser
`agente-4`, ja exercido. As opcoes 2 e 3 de `OP-462` (usar `arquiteto`/`codex-root`; rever se
a montagem barra do rito) ficam como estao, com a mesma ressalva: `codex-root` montou a volta
2 de `T-050` (eventos `000017`/`000018`) e o dry-run acima **nao** o testa — usei `agente-4`
justamente para nao contaminar a medicao com essa questao aberta.

## Critério de morte

O criterio das duas anteriores ja foi executado acima. O que falsifica **esta**:

1. **Se a passada real recusar onde o dry-run passou.** Se um ator nao barrado executar
   `transition --status concluida` **sem** `--dry-run` em qualquer das 10 e for recusado por
   qualquer porta, entao `dryRun` retorna antes de uma verificacao que a escrita faz, o
   metodo desta oportunidade nao vale, e o veredito 10/10 nao pode ser citado como medicao.
   Medicao: rodar sem o flag e comparar com a tabela do item 1. **Este e o unico teste que
   importa, e e barato: e a propria drenagem.**
2. **Se `dryRun` pular alguma porta que so a escrita executa.** Falsificacao mais barata e
   sem efeito: reler `transitionTask` de `tarefas.js:785` a `:940` e achar validacao apos a
   linha 940. Medido nesta rodada: a linha 940 e a ultima antes da escrita, e as portas 3, 4
   e 5 estao todas acima dela.
3. **Se `agente-4` estiver barrado em alguma das 10 por caminho que o dry-run nao ve** —
   coberto pelo item 1.

Nao repito os criterios de `OP-462` (recontar `entregas`/`executores`; procurar
`|barrados ∩ quadro| < 3`): eles sao dela e continuam de pe.

## Busca de duplicata

Buscada e **encontrada**: `OP-462`, criada horas antes nesta mesma tarefa, pela ordem de
`diretor` imediatamente anterior a esta. Registro sem atenuar que **a maior parte do que eu
media ja estava la** — o passivo em 10 com `T-074` entrando, `barrados = 3` nas dez, o quarto
ator destravando todas, a rota a `planejador`, `NEXT.bloqueada` sem `concluida`, e o canal de
`outbox/propostas.md` fechado nesta faixa. Reduzi este documento ao que sobrou em vez de
republicar a medicao dela com outro id.

- **`OP-462`** (`aberta`, mesma tarefa, ordem anterior) — a duplicata quase completa. O que
  ela nao fez: **executar o criterio de morte que ela mesma escreveu**, e medir as portas de
  parecer nas dez (verificou `T-050`). E ela trata `agente-4` como ator a projetar;
- **`OP-459`** (`aberta`, mesma tarefa) — mesmo criterio de morte, nao executado; mede a
  esterilidade da escalada, que nao e tocada aqui;
- **`OP-453`** (`encerrada`) — a metade do despacho, ja consertada. A lista de nove dela e a
  base da contagem de crescimento que `OP-462` publica;
- **`OP-442`** (`aberta`) — oposta em sinal (o codigo barra de MENOS); `T-092` nao esta entre
  as 10. Conserta-la **aumenta** o passivo, e por isso as quatro deveriam cair na mesma
  triagem;
- **`OP-404`**, **`OP-406`**, **`OP-322`** — ja nomeiam "quarto ator" em outras arestas;
  levantamento herdado de `OP-459`, nao refeito.

**Recomendacao explicita ao `planejador`, e ela e contra o meu proprio id:** o conteudo
importa, o id nao. Se a medicao dos itens 1 e 2 for anexada a `OP-462` — que e a portadora do
diagnostico completo — entao **recusar `OP-463` e a decisao certa**, e eu a subscrevo. Abri id
novo apenas porque alterar a oportunidade aberta de outro ator, no meio da triagem dela, e o
tipo de escrita que o fluxo separa por desenho. Tres ids abertos sobre um unico esgotamento
ja sao, eles proprios, sintoma do livelock que os tres documentos descrevem.

## Decisão

**Encerrada por absorção em `OP-462`, em 2026-08-27.** O próprio documento declara que sua
contribuição é executar o critério de morte de `OP-462`, e recomenda não manter dois IDs.
O mecanismo resultante usa subator sob demanda, agora vinculado por `--tarefa`; a regressão
`node --test --test-name-pattern "subator" research/testes/operacao.test.js` passou **2/2**.
