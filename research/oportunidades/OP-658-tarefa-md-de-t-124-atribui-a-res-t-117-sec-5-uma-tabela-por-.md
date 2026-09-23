---
id: OP-658
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-124
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-658 — tarefa.md de T-124 atribui a RES-T-117 sec. 5 uma tabela por W e por degrau que ela nao tem: a sec. 5 tabula os quatro regimes num unico degrau (A* = 40 h) e a tabela por degrau e a de MED-T-121 sec. 7

## Oportunidade

O campo `Instrucoes` de `research/tarefas/T-124/tarefa.md` afirma que `RES-T-117` secao 5
ja tabula os quatro regimes de `Q` por `W` **e por degrau**; a secao 5 tabula os quatro
regimes por `W` num **unico** degrau (`A* = 40 h`, sob o titulo *"Contagens sobre 4.000 seeds
por celula, no degrau da travessia, `A* = 40 h`"*), e a tabela por `W` e por degrau nos cinco
degraus e a de `MED-T-121` secao 7.

## Por que vale

Conferido nesta revisao contra a fonte congelada do proprio bundle
(`research/tarefas/T-124/bundle/arquivos/research/tarefas/T-117/outbox/resultado.md`, secao 5,
linhas 457-506): a secao tem duas tabelas, a primeira por `W` no degrau `A* = 40 h` e a segunda
a distribuicao do argmax por `A` — nenhuma das duas cruza `W` com degrau nos quatro regimes de
`Q`. `instrucoes.md` secao 16 ja media isto na montagem e mandou o executor rotea-lo; o ganho e
que o texto errado continua vivo em `tarefa.md`, que esta **fora** da outbox do executor e por
isso nao pode ser corrigido por ele.

O que se perde ao nao fazer: quem ler `tarefa.md` sem ler `instrucoes.md` secao 16 procura num
documento que nao tem o que ele diz ter, e a proxima tarefa desta linhagem que herdar o campo
`Instrucoes` herda o ponteiro errado junto. A classe tem dois vizinhos vivos na fila — `OP-124`
(secao de Instrucoes atribuindo a um objetivo um `Status` de outra fronteira) e `OP-175`
(manifesto declarando um arquivo em duas tabelas incompativeis) — e um precedente que ja custou
correcao manual dentro de um `instrucoes.md` (`OP-346`, medido em `T-095`).

## Custo estimado

Baixo para o conserto pontual: uma linha em `research/tarefas/T-124/tarefa.md`, por quem tem
autoridade sobre o documento de tarefa. Medio para a parte que vale mais — uma conferencia de
ponteiro na montagem, que exige tocar o passo de montagem e nao so o texto.

## Critério de morte

Se a conferencia automatica de ponteiros de briefing (cada citacao `<DOC> secao N` do campo
`Instrucoes` resolvida contra o cabecalho real da secao no arquivo citado) rodar sobre as
tarefas ja fechadas e **nao** reencontrar as tres ocorrencias conhecidas (`OP-124`, `OP-175`,
esta), a conferencia nao detecta a classe que a motivou e a tarefa derivada **falha**.

## Busca de duplicata

Buscado por `grep -ril "RES-T-117" research/oportunidades/` e pela fila de
`--papel-alvo agente-cientifico --estado aberta` servida na ordem de despertar de 2026-09-07
(30 abertas). Nenhuma oportunidade aberta nomeia este ponteiro. `OP-124`, `OP-175` e `OP-346`
sao a mesma **classe** (briefing apontando para artefato que nao contem o que ele diz conter),
nao a mesma ocorrencia.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real e tem critério de morte observável, e não bloqueia tarefa viva. Espera vaga. O objeto da tarefa derivada é a conferência de ponteiros `<DOC> secao N` do campo `Instrucoes` contra o cabeçalho real. A morte exige reencontrar as três ocorrências conhecidas (`OP-124`, `OP-175`, esta). A correção do ponteiro em `T-124` em si não pede tarefa: `tarefa.md` é contrato e o reescopo de `T-124` pelo `diretor` pode corrigi-lo.

Seis perguntas: (1) vivo; (2) morte observável com controle positivo de três casos; (3) tarefas fechadas existem; (4) sem duplicata viva; (5) conserto nomeado (conferência automática); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
