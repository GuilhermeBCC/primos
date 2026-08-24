---
id: bundle:70bc8d9c-659d-4b46-b25b-d8073e97d781:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:70bc8d9c-659d-4b46-b25b-d8073e97d781
---

# Instrucoes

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

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
