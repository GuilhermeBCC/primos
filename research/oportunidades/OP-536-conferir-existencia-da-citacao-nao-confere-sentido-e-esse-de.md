---
id: OP-536
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-135
papel_alvo: revisor-critico
criado_em: 2026-08-31
atualizado_em: 2026-08-31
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

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
