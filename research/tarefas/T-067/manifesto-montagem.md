---
id: montagem:T-067:70d5c108-4a32-4a96-8d93-f175df6a17c7
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-24
atualizado_em: 2026-08-24
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-067
papel: agente-cientifico
tarefa_sha256: 559e0c7f8c1855a18000e8a1abf2aed4842f5a62ed952b1f9ea8081ada51298b
outbox: [resultado.md]
outbox_opcional: [coluna-aritmetica.csv, coluna-aritmetica.py, propostas.md]
---

# Plano de contexto — T-067

## Instrucoes

Faça somente o conserto editorial residual delimitado por `OP-360`, preservando a leitura
de mérito de `RC-T-067`. A outbox existente continua viva e e o alvo da edicao; nao foi
congelada como fonte.

Antes de editar, confira textualmente em `outbox/resultado.md` que:

1. a secao 1 ainda contem a frase residual `nao sao lastro aritmetico` (aceite também a
   grafia acentuada); e
2. a secao 16 declara concluidas as quatro correcoes.

Se qualquer uma das duas condições faltar, o criterio de morte da tarefa dispara: nao edite
e registre que o objeto de `OP-360` nao existe. Se ambas estiverem presentes:

- na secao 1, remova ou substitua apenas a negacao residual, mantendo somente a distincao
  sustentada: o nivel B pressupoe Legendre e nao fornece implementacao independente dela;
- na secao 16, reconcilie a declaracao das quatro correcoes com esse texto final;
- registre o texto antes e depois e declare expressamente que nenhuma execucao cientifica
  foi feita.

**Proibido:** executar script, teste, benchmark, comando de medicao ou remedicao; alterar
CSV, dado, numero, `coluna-aritmetica.py` ou `propostas.md`; reabrir as outras tres
correcoes; mudar `RC-T-067`, claim ou qualquer outro arquivo cientifico. A edicao autorizada
vive somente em `outbox/resultado.md` e nao pode mudar nenhum algarismo.

Critérios de aceitação: a busca textual deixa de encontrar a negacao residual na secao 1;
a secao 16 continua coerente; o diff contem somente prosa, sem alteração de dado ou numero;
e a entrega declara zero execuções científicas.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| OP-360 | research/oportunidades/OP-360-t-067-declara-corrigida-a-secao-1-mas-preserva-a-negacao-de-.md | a34c5fbe2b098132cbd23f4d494fca7cd8f07c468c2080afb557e8c878533f40 | medicao exata da frase residual e criterio de encerramento |
| RC-T-067 | research/revisoes/RC-T-067-as-duas-colunas-dao-t-identico-em-todo-primo-medido-5-pontos.md | 41d397a38a5fdca205379964d2947e6617fd5e1f12dd1bf9570afde0922bab4e | parecer de merito que define a distincao textual sustentada |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
