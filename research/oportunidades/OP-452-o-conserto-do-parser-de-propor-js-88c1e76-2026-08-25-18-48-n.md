---
id: OP-452
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-109 (agente-2, agente-cientifico), medido na etapa 0 ao montar o bundle
papel_alvo: diretor
medido_em:
  - research/tarefas/T-109/tarefa.md@6c134329a447
  - research/tarefas/T-108/tarefa.md@540480d053b0
  - research/tarefas/T-089/tarefa.md@724d5df5c806
  - research/tarefas/T-105/tarefa.md@206290350a0d
  - research/tarefas/T-106/tarefa.md@43db58e9b663
  - research/tarefas/T-086/outbox/propostas.md@f4bfaccb312f
  - research/ferramentas/propor.js@cb07b151b828
criado_em: 2026-08-26
atualizado_em: 2026-08-30
---

# OP-452 — o conserto do parser de propor.js (88c1e76, 2026-08-25 18:48) nao reparou as tarefas ja criadas: cinco tarefas vivas (T-089, T-105, T-106, T-108, T-109) ainda carregam objetivo e criterio_de_morte cortados no primeiro newline, cada um prefixo estrito do valor integral da proposta congelada, e T-109 e uma delas

## Oportunidade

`OP-138` e `OP-142` estao **encerradas** porque o parser de `propor.js` passou a preservar
linhas de continuacao (commit `88c1e76`, `2026-08-25 18:48:42 -0300`). O conserto e do
**parser**, e vale so para o que for confirmado dali em diante: nenhuma passada reparou as
`tarefa.md` que ja tinham nascido cortadas. Cinco tarefas em estado nao-terminal ainda
carregam contrato truncado hoje.

Falseavel: se alguma das cinco `tarefa.md` listadas abaixo deixar de ser prefixo estrito do
campo homonimo do bloco de proposta que a gerou, este achado morre.

## Por que vale

**Medido em 2026-08-26, na etapa 0 de `T-109`.** O parser de hoje (`propor.js:56-72`) le o
bloco congelado de `T-086/outbox/propostas.md` e devolve `objetivo` com 226 B e `morte` com
306 B. A `tarefa.md` de `T-109`, gravada em `2026-08-25T03:44:38.527Z` — **14 h 04 min antes
do conserto** — guarda 72 B e 81 B. O parser do pai do conserto (`88c1e76^`) tinha o corpo
do laco reduzido a uma linha, `if (c) campos[c[1].toLowerCase()] = c[2].trim();`: toda linha
que nao casasse `- chave:` era descartada sem aviso.

Rodando `ler()` **de hoje** contra a proposta congelada de cada tarefa e comparando com o
que esta gravado:

| tarefa | estado hoje | origem | objetivo (gravado/integral) | criterio_de_morte (gravado/integral) | gravado e prefixo estrito |
|---|---|---|--:|--:|:-:|
| `T-089` | `bloqueada` | `T-087` | 74 / 240 B | 82 / 261 B | sim |
| `T-105` | `bloqueada` | `T-072` | 81 / 220 B | 84 / 225 B | sim |
| `T-106` | `bloqueada` | `T-072` | 77 / 188 B | 79 / 321 B | sim |
| `T-108` | `bloqueada` | `T-086` | 76 / 223 B | 80 / 355 B | sim |
| `T-109` | `montando_contexto` | `T-086` | 72 / 226 B | 81 / 306 B | sim |

Nas cinco, o valor gravado e prefixo estrito do integral e o corte cai no primeiro newline
fisico do arquivo de propostas — os dez campos ficam na faixa de 72 a 84 B, que e uma unica
linha na largura de quebra desses arquivos.

**O dano nao e cosmetico: e o contrato de falseamento.** O `criterio_de_morte` de `T-109`,
como esta gravado, e `falha se **todo** mutante do catalogo que diverge do lado (A) tambem
discordar do` — nao nomeia o predicado, nem os primos, nem a faixa de `n`. O integral
continua `predicado v > 0 em pelo menos um par, em p=7 ou p=11, na faixa n de 201 a 2000`.
A frase gravada nao pode ser satisfeita nem violada por medicao nenhuma, e `§0.4` do papel
`agente-cientifico` exige critério de morte pre-registrado no bundle. O `objetivo` gravado,
`a cegueira que T-086 secao 7 mediu em E10 — divergencia estritamente`, tampouco enuncia
pergunta: a disjuncao que a torna uma tarefa (`vale para a classe dos mutantes que so tocam
o valor do carry, ou e particular de E10`) esta inteira nas linhas descartadas.

**O que se perde ao nao fazer:** as cinco tarefas seguem na fila com contrato que o executor
nao pode cumprir nem abandonar. Quem montar qualquer uma delas bate no mesmo muro que esta
rodada bateu, e a saida honesta — bloquear — devolve a tarefa a fila sem reparar a causa.
A alternativa desonesta e mais provavel: reconstruir o objetivo lendo a proposta de origem e
seguir executando. Isso seria o montador escolhendo o proprio contrato depois de ver o
material, que e exatamente o vicio que a etapa 0 do papel declara existir para impedir
(`§0.5`, "a tentacao aqui e maior que era, porque quem monta agora e quem quer executar").

## Custo estimado

Baixo, e conhecido linha a linha. O valor integral de cada campo ja e recuperavel por
`ler()` de hoje sobre a `propostas.md` congelada da tarefa de origem — foi assim que esta
medicao foi feita, e as cinco origens existem e estao no repositorio. O que **nao** e barato
e decidir quem escreve: `tarefa.md` nao e da `outbox/`, e nenhum papel de execucao pode
toca-la. O reparo e do `diretor`, por reescopo, e as quatro tarefas em `bloqueada` ja estao
onde `DESPERTAR.md` §5.5 diz que esperam por ele.

Risco a nomear: reescrever `objetivo` e `criterio_de_morte` de tarefa viva muda o contrato
depois de a tarefa existir. Aqui o texto de destino nao e novo — e o que a proposta
declarava e o que a confirmacao pretendia gravar —, mas isso precisa ficar escrito no evento
de transicao, com o digest da `propostas.md` de origem, ou o reparo vira alteracao de escopo
sem rastro.

### Escopo companheiro absorvido de OP-443

O mesmo reparo dirigido de `T-105` e `T-106` deve restaurar também `classe: plataforma`,
declarada literalmente como `- classe pretendida: plataforma` nos dois blocos congelados de
`research/tarefas/T-072/outbox/propostas.md`. Aqui essa grafia antiga é evidência histórica
específica dessas duas tarefas, não uma chave aproximada que o parser passe a aceitar.

O reparo continua sendo uma única intervenção rastreada sobre cada contrato vivo: restaura
`objetivo`, `criterio_de_morte` e, somente nessas duas tarefas, `classe`. `propor.js` mantém o
parser estrito; para propostas futuras sem a chave exata `- classe:`, conserva o default
`pesquisa` e agora o declara em aviso persistido na decisão.

## Critério de morte

A tarefa derivada falha se, para qualquer uma das cinco, o campo gravado **nao** for prefixo
estrito do campo homonimo do bloco de proposta de origem lido por `ler()` — isto e, se a
divergencia tiver outra causa que nao o descarte de continuacao. Falha tambem se a
`propostas.md` de origem nao existir ou nao contiver bloco de titulo identico ao titulo da
tarefa, caso em que o valor integral nao e recuperavel e o reparo tem de ser reescopo
declarado, nao restauracao.

## Busca de duplicata

Buscado por `continuacao`, `OP-138` e `truncad` em `research/oportunidades/`, e por `T-109`
no mesmo diretorio.

- **`OP-138`** (`divergencia-nao-comparada`, `estado: encerrada`) — descreve o defeito **no
  parser**, medido em `T-058`. Encerrada em 2026-08-25
  pelo arquiteto, motivo: "o parser preserva continuacoes textuais sem engolir campos
  seguintes, cabecalhos ou listas, com regressao dedicada". Nao cobre o residuo: o
  encerramento afirma o parser, nao as tarefas ja gravadas.
- **`OP-142`** (`residuo-de-conserto`, `estado: encerrada`) — corrobora `OP-138` em `T-056`,
  encerrada no mesmo turno como duplicata declarada. Mesmo limite.
- **`OP-443`** (`residuo-de-conserto`, `estado: aberta`) — tambem mede `T-105`/`T-106`
  nascendo erradas por `propor.js confirmar`, e e a **vizinha mais proxima**. Mas o campo e
  outro (`classe`, gravada `pesquisa` por default) e o mecanismo e outro: la a chave
  `classe pretendida` nao casa `[a-z_]+` e a linha e jogada fora por **nao ser chave**; aqui
  as linhas sao continuacao legitima de chave valida e eram descartadas por o laco antigo
  nao ter ramo de continuacao. `OP-443` nao mede `objetivo` nem `criterio_de_morte`, e nao
  alcanca `T-089`, `T-108` e `T-109`.
- **`OP-434`** — cita `T-109` so na tabela de estados, sobre `despertar.js` nao ler `classe`.
  Eixo distinto.

Nada encontrado cobre "tarefas ja criadas continuam truncadas depois de o parser ser
consertado".

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
