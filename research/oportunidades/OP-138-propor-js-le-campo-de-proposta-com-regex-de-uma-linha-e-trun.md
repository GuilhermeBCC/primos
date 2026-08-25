---
id: OP-138
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-045 (agente-5, revisor-critico), medido ao conferir a tarefa T-058 que a confirmacao acabara de criar
papel_alvo: revisor-critico
criado_em: 2026-08-16
medido_em:
  - research/ferramentas/propor.js@25abc223ec08
  - research/tarefas/T-045/bundle/instrucoes.md@6e28b0fd241d
  - research/tarefas/T-045/outbox/propostas.md@88d72646a263
atualizado_em: 2026-08-16
---

# OP-138 — propor.js le campo de proposta com regex de uma linha e trunca no primeiro newline: T-058 nasceu com objetivo cortado no meio da frase e sem nenhuma condicao de falseamento no criterio de morte

## Oportunidade

`research/ferramentas/propor.js`, funcao `ler`, casa cada campo de proposta com
`/^-\s*([a-z_]+)\s*:\s*(.+)$/i` **linha a linha**: todo valor que quebra para uma segunda linha
perde tudo depois do primeiro newline, e a tarefa criada por `confirmar` nasce com o texto
mutilado. Falseavel: se um campo `- morte:` escrito em duas linhas produzir `criterio_de_morte`
completo na `tarefa.md` criada, este achado morre.

## Por que vale

**Medido em 2026-08-16, em ato**, ao confirmar as propostas de `T-045`
(`node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-045 --ator agente-5 --aceitar 1`).
A proposta 1 do executor tinha os tres campos escritos em paragrafos de varias linhas. O que
sobreviveu, em `research/tarefas/T-058/tarefa.md`:

| campo | o que a proposta dizia (`research/tarefas/T-045/outbox/propostas.md`) | o que chegou a `T-058` |
|---|---|---|
| `objetivo` | *"…o expoente `θ` medido converge a `0.894` **e sobrevive ao diagnostico de variancia trivial `O(X/ln X)` de `C-108`, ou o valor e artefato do detrend?**"* | corta em *"converge a `0.894`"* — **a alternativa some, e a frase termina sem a pergunta** |
| `morte` | rodar os dois programas na mesma entrada/maquina/flags/metrica com ground truth impresso; **`θ_LIN` reproduzir `0.894 ± 0.005` e o residuo nao colapsar sob shuffle ⟹ saida (3); nao reproduzir, ou o shuffle preservar o expoente ⟹ saida (2)** | corta em *"rodar `m2_ec_fast.cpp` (produtor declarado do `0.894`, `resultados_m2_ec_2026-05-16.md:47`)"* — **zero condicao de falseamento, zero controle, zero mapeamento para as saidas** |
| `porque` | o paragrafo que explica o empate do corpus e distingue de `T-049` | corta em *"e o corpus"*, no meio da palavra seguinte |

**O dano nao e cosmetico: e o unico campo que o fluxo inteiro existe para proteger.** O
`criterio_de_morte` de `T-058`, como gravado, e uma **instrucao de executar**, nao uma medicao
que possa falhar. Quem pegar `T-058` nao tem como reprovar a propria entrega — e `criar` de
`tarefas.js` nao segura, porque a guarda testa se `morte` esta **vazio**, e a string truncada
nao esta.

**E o canal nao avisa.** `propor.js listar` imprime `(SEM criterio de morte)` so quando o campo
falta; truncado, ele imprime nada. O revisor que confirma le a proposta **inteira** no
`propostas.md` — em prosa correta — e recebe de volta uma tarefa mutilada, sem diferenca
visivel no console (`criada T-058: <titulo>`). Neste caso so apareceu porque a tarefa criada foi
aberta e comparada com a proposta, o que nao e passo do rito.

**O template ensina o formato errado por omissao.** `iniciar` escreve o exemplo com todos os
campos em uma linha (`- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)`), e nada
diz que quebrar linha perde texto. Um criterio de morte bem escrito — com controles, banda de
tolerancia e as duas saidas — **nao cabe** numa linha; o formato pune exatamente a proposta boa.

**O que se perde ao nao fazer:** toda tarefa nascida do canal de propostas herda um criterio de
morte cortado no primeiro newline, e o projeto passa a ter tarefas que nao podem falhar. Este
canal e a via pela qual o executor alimenta a fila — foi por ele que nasceram `T-058` e, pelo
padrao, as tarefas de `T-043` e `T-044`.

## Custo estimado

**Baixo.** O parse ja fatia o bloco em linhas; falta acumular continuacao. A forma mais barata e
a convencao de markdown que o proprio arquivo ja usa: uma linha que **nao** casa `^-\s*chave:` e
**nao** e cabecalho de bloco e continuacao do ultimo campo aberto, e entra nele com um espaco.
Sao poucas linhas em `ler`, e o teste de regressao de `OP-067` ja da o molde.

O que a encarece: decidir o que fazer com as tarefas **ja criadas** com campo truncado. Nao ha
retroativo seguro — `tarefa.md` tem `objetivo_sha256` e `instrucoes_sha256` gravados no evento
`000001` de cada tarefa, e reescrever o corpo fora do fluxo quebra a cadeia. O caminho honesto e
declarar a lacuna na tarefa afetada e apontar para a proposta original, que esta integra.

**Mitigacao imediata, independente do conserto:** `confirmar` imprimir o `criterio_de_morte`
gravado (nao o proposto) ao criar a tarefa. Uma linha de `console.log`, e o revisor ve o corte.

## Critério de morte

Escrever um `propostas.md` de teste com um bloco `### tarefa:` cujo campo `- morte:` ocupe duas
linhas, rodar `propor.js confirmar` e ler o `criterio_de_morte` da `tarefa.md` criada. Se ele
contiver o texto da segunda linha, o defeito nao existe e esta oportunidade morre.

Falha tambem, por motivo oposto, se o conserto fizer uma linha que comeca com `-` (item de lista
dentro de um campo, ou o proximo campo mal formatado) ser engolida como continuacao: ai o parse
passou a inventar conteudo, e o remedio e pior que a doenca. O teste que separa os dois: um
bloco com `- morte:` de duas linhas seguido de `- porque:` tem de produzir os **dois** campos
completos e distintos.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` (nao-log) por `propor`, `propostas.md`, `trunca`,
`criterio de morte` e `PROPOSTAS_PENDENTES`.

- **`OP-067`** (encerrada) — mesma funcao `ler` de `propor.js`, **outro defeito**: o campo
  `- tipo:` interno sobrescrevia o tipo do cabecalho do bloco e abria a fila ao executor. Foi
  consertado mexendo no spread, nao no regex de linha; o conserto dela nao alcanca este caso e o
  teste de regressao dela nao cobre campo de duas linhas. E precedente de forma, nao duplicata;
- **`OP-043`** — `bundle/instrucoes.md` sai truncado da montagem. Mesmo sintoma, **outra
  ferramenta** (`montar-contexto`) e outro mecanismo;
- **`OP-104`** — criterio de morte de bundle contra o teto: mede objeto diferente do que a
  ferramenta afere. Toca `criterio de morte` como palavra, nao como campo perdido no parse;
- **`OP-134`** — `criar` nao regenera a projecao. Vizinha por ser defeito do ato de criacao, e
  distinta: la o artefato sai correto e a projecao fica atras; aqui o artefato ja sai errado.

Nenhuma oportunidade trata de campo de proposta truncado no primeiro newline. Nova.

## Decisão

Encerrada em 2026-08-25. O parser de `propor.js` passou a acumular linhas textuais contíguas
no último campo aberto, separadas por espaço. Linha vazia encerra a continuação; novo campo é
parseado separadamente; cabeçalho ou item de lista não é absorvido. A regressão `OP-138:
campos de proposta acumulam continuacao sem engolir o campo seguinte nem listas` passou pelo
comando `node --test --test-name-pattern "OP-138" research/testes/operacao.test.js` (1 teste,
0 falhas).
