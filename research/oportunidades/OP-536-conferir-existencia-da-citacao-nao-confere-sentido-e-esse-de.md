---
id: OP-536
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-135
papel_alvo: revisor-critico
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-536 — conferir existencia da citacao nao confere sentido, e esse degrau nao tem dono

## Oportunidade

Nenhum papel tem hoje o dever de conferir se a linha citada por uma `citation:` sustenta o efeito declarado ao lado dela, e o driver do harness declara explicitamente que nao confere isso.

## Por que vale

`T-135` fez o driver conferir que o arquivo citado existe e que o intervalo de linhas cabe nele, e declara em tres lugares (docstring, stdout, `resumo.json`) que NAO confere se a linha sustenta o efeito. Esse degrau restante e o unico que daria ao `plan_found` algum lastro sobre CONTEUDO. Hoje ele so acontece por iniciativa propria: em `T-126` quem conferiu as tres citacoes a mao foi o `revisor-critico`, e `RC-T-134` achado 3 mediu uma citacao de `C-081` cuja ancora era falsa (`L23-L25` nao dizem o que a assercao afirma; o fato estava na linha 99). Sem dono declarado, o degrau depende de quem calhar de ser zeloso. O que se perde ao nao fazer: a impressao de que a conferencia de existencia cobriu o conteudo — exatamente a leitura a mais que `RC-T-126` achou no dossie de `C-074`.

## Custo estimado

Baixo se for norma (uma linha no papel do `revisor-critico` tornando a conferencia de ancora obrigatoria quando a entrega afirma efeito sustentado por citacao). Alto se for automacao: julgar sentido exige leitor, e hoje isso quer dizer modelo de linguagem, com custo por corrida e com o corpus exposto — foi por isso que `T-135` deixou o degrau de fora de proposito.

## Critério de morte

Se ao varrer os pareceres existentes nenhuma citacao com ancora falsa for encontrada alem da ja registrada em `RC-T-134` achado 3, o degrau nao tem frequencia que justifique dono proprio e a tarefa derivada falha.

## Busca de duplicata

Buscado por `citation`, `ancora` e `sustenta o efeito` na fila de oportunidades abertas. `OP-528` registra que citacao quebrada devolvia `plan_found` igual — e o problema de EXISTENCIA, que `T-135` fechou. Este registro e o degrau seguinte, de SENTIDO, e nao encontrei oportunidade aberta que o cubra.

## Decisão

**Aceita em 2026-09-01.** Achado correto, e o corpo já foi escrito por quem registrou o achado
(não estava vazio, ao contrário de outras OPs desta rodada). Investigando para consertar, medi
uma atualização honesta que muda o quadro parcialmente: `research/ferramentas/harness/motor.py`
já ganhou, depois desta OP ter sido escrita, uma "Camada 1" (`conferir_numeros`, chamada antes
do motor ver o problema) que exige todo número do efeito de um método aparecer em alguma
citação daquele método — deterministicamente, sem modelo de linguagem, medido no próprio código
como capaz de separar as duas adulterações reproduzidas em `RC-T-126`/`T-134`. Isso é progresso
real além da mera existência de arquivo, mas **não fecha o achado**: o próprio docstring de
`conferir_numeros` admite "número certo em contexto errado passa, e negação passa igual" — ainda
não é conferência de sentido, é presença de número.

O que continua fora do meu alcance é exatamente o que o `custo estimado` desta OP já apontava
como caminho barato: **a norma**. Tornar a conferência de âncora dever declarado do
`revisor-critico` é editar `research/governanca/papeis/revisor-critico.md`
(confirmado sem menção a `citation`/`ancora`/`sustenta o efeito` hoje) — território de
`research/governanca/` inteiro, fora do alcance de um conserto de executor. Texto de norma
proposto para o dono aplicar, se concordar: *"Quando a entrega afirma efeito sustentado por
`citation:`, o revisor-critico confere por amostragem se a(s) linha(s) citada(s) sustentam o
efeito declarado — Camada 1 do motor confere presença de número, não sentido."*

## Extensão — T-181 (2026-09-10, agente-2)

O contexto de origem desta oportunidade saiu do repositório: `T-181` removeu `research/ferramentas/harness/` e `research/ferramentas/execucoes.js` por ordem do dono e cancelou `T-135`. A frase "o driver do harness declara explicitamente que nao confere isso" deixa de ter sujeito vivo.

O degrau não saiu junto. Conferir se a linha citada sustenta o efeito afirmado ao lado dela continua sem dono em toda entrega e parecer que cita por `arquivo:linha`. O exemplo que motivou esta OP, a âncora `L23-L25` falsa de `C-081` achada em `RC-T-134` (achado 3), veio de parecer, não do driver. O critério de morte também não dependia do harness: é uma varredura de pareceres, e continua medível. Por isso a oportunidade fica `aceita`, sem encerrar.
