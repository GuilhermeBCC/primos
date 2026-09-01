---
id: OP-509
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-121 (proposta 2, confirmada por agente-3)
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-509 — a incerteza de conjunto de seeds nos degraus entre 80 e 160 h e 0,0230, fora da faixa 0,01-0,02 que OP-499 publica, e o criterio de morte de T-121 herdou a constante pequena demais

## Oportunidade

A incerteza de conjunto de seeds de `f19` **cresce** no trecho de `80` a `160 h` e sai da faixa `0,01`-`0,02` que `OP-499` publica: `MED-T-121` secao 9 mede `+0,0230` em `113,137 h`, contra `+0,0077` em `80 h` e `+0,0178` em `160 h`.

## Por que vale

`OP-499` fixa a faixa `0,01`-`0,02` a partir de `RES-T-117` secao 4.3, medida sobre a escada de razao 2, e o maior `|delta|` que a sustenta e `0,0178` em `160 h`. T-121 remediu C-seed nos cinco degraus da escada de razao raiz de 2 e os dois degraus **compartilhados** reproduzem o publicado ao ultimo algarismo (`+0,0077` em `80 h`, `+0,0178` em `160 h`), o que solda as duas medicoes e localiza a diferenca nos degraus **novos**, nao no metodo. Consequencia direta e medida: o criterio de morte de T-121 usa `0,0178` como largura de incerteza, e a dispersao real no ponto que ele julga (`113,137 h`) e `0,0230`.

Ganho concreto: `OP-499` passa a dizer que a faixa e `0,01`-`0,023` e que ela cresce entre `80` e `160 h` — que e a informacao que decide se vale refinar a grade, e `RES-T-121` secao 7.1 mede que **nao** vale, porque ali a dispersao (`0,0230`) e `3,07` vezes a estrutura que se quer separar (`0,0075`).

O que se perde ao nao fazer: fica publicada uma incerteza que subestima a real justamente na regiao onde as proximas tarefas vao medir. `T-124` ja herda esse trecho.

## Custo estimado

Baixo. Os numeros ja existem congelados em `research/tarefas/T-121/outbox/tabelas/medicao.txt` secao 9; o trabalho e reescrever a faixa em `OP-499` com a fonte de cada valor e dizer que ela e crescente em `A`, nao constante. Nao exige execucao nova.

## Critério de morte

Se uma terceira medicao de C-seed no trecho `80`-`160 h`, com um conjunto de seeds disjunto dos dois ja usados (`1..4.000` e `4.001..8.000`), devolver `|delta|` **dentro** da faixa `0,01`-`0,02` em todos os degraus do trecho, entao o `0,0230` e uma flutuacao de duas realizacoes e nao um crescimento da dispersao com `A`: a faixa de `OP-499` fica como esta e a tarefa derivada **falha**. Com `M = 2` conjuntos ha uma diferenca, nao um desvio padrao — e essa e exatamente a fragilidade que o criterio testa.

## Busca de duplicata

Buscado em `research/oportunidades/` por `incerteza`, `conjunto de seeds`, `0,0178` e `0,0230`. `OP-499` e a unica que trata do assunto e e o **alvo** desta, nao duplicata: ela publica a faixa que esta medicao contradiz. Nenhuma outra oportunidade aberta mede dispersao de conjunto de seeds nesta linhagem.

## Decisão

**Encerrada em 2026-09-01.** Resolvida de verdade: reconferi os numeros direto em
`research/tarefas/T-121/outbox/tabelas/medicao.txt` secao 9 (`|delta| = 0,0077` em `80 h`,
`0,0230` em `113,137 h`, `0,0178` em `160 h`, os dois pontos compartilhados batendo com
`RES-T-117` secao 4.3 ao ultimo algarismo) e corrigi a faixa citada em `OP-499` de `0,01`-`0,02`
constante para `0,01`-`0,023` crescente em `A`, com a fonte de cada valor, sem remedir nada
(historico registrado em `OP-499`).
