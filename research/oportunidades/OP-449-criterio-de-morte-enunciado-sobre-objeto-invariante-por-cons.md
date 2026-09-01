---
id: OP-449
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-113
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-449 — criterio de morte enunciado sobre objeto invariante por construcao a manipulacao testada: o de T-113 compara ordenacao restrita com ordenacao completa, que sao identicas por heranca de ordem para todo filtro puro, e disparou sem que nenhum dado pudesse evita-lo

## Oportunidade

O criterio de morte de `T-113` manda comparar *"a ordenacao de `Q` restrita aos `W` que `C2`
admite"* com *"a ordenacao de `Q` sobre os sete `W`"*, e falhar a tarefa se as duas forem
identicas. Sob a leitura literal — a ordem relativa dos `W` sobreviventes — as duas sao
identicas **por necessidade matematica**: a ordem relativa de um subconjunto e herdada da
ordem total e nao pode depender do que foi removido, e `C2` e um filtro puro, que avalia cada
`W` isoladamente contra um limiar fixo e nao recomputa `Q` dos sobreviventes. Logo o criterio
dispara para todo filtro puro, sobre toda grade, com todo dado: **nenhuma medicao poderia
te-lo evitado**, e o disparo nao carrega informacao nenhuma sobre a interacao entre `C2` e `Q`
que o objetivo da tarefa nomeia.

Medido em `RES-T-113` secoes 1.2, 4.3 e 5, em 2026-08-26, e conferido pelo revisor: o
instrumento `outbox/codigo/reconciliacao.js` reproduz `outbox/tabelas/ordenacoes_c2.txt` byte
a byte numa segunda execucao, e `L1 = identica` nas duas grades e nos tres casos do bracket.

A prova de que `C2` **de fato filtra** esta na mesma entrega: `RES-T-113` secao 4.1 mede que o
vetor de postos absolutos da grade primaria muda em tres dos cinco `W` admissiveis
(`[5,4,1,2,7]` vira `[4,3,1,2,5]`), porque `W = 10d`, de posto 3 sob `Q`, e reprovado por
cobertura mediana `0,871`. Recomputado pelo revisor a partir das colunas publicadas em
`RES-T-107` secao 3.2: confere.

## Por que vale

Tarefas continuam nascendo com criterio que so pode dar um resultado, e o fluxo registra
`falhou` sem distinguir **"a hipotese morreu"** de **"a pergunta nunca foi feita"** — que sao
coisas diferentes e que o `revisor-integrador` precisa separar no degrau terminal. O custo de
nao fazer e que o registro de `falhou` de `T-113` entra na fila indistinguivel de uma morte
informativa.

## Custo estimado

Baixo para diagnosticar, alto para consertar em geral. Diagnosticar uma ocorrencia e leitura
mais aritmetica sobre documento congelado. O conserto sistemico — algum portao que recuse
criterio cujo antecedente e decidido antes de olhar o dado — nao esta desenhado, e desenha-lo
e trabalho de `diretor`, nao de execucao.

## Criterio de morte

Derivado da medicao do executor, e nao autorado aqui: se existir alguma grade, algum limiar de
`C2` e algum conjunto de dados sob os quais a ordenacao de `Q` restrita aos admissiveis
**difira** da subsequencia induzida da ordenacao de `Q` sobre os sete `W`, entao o criterio de
`T-113` era sensivel ao filtro e esta oportunidade nao tem objeto. `RES-T-113` secao 1.2 da a
demonstracao de que isso e impossivel para filtro puro; exibir um contraexemplo a derruba.

## Busca de duplicata

Feita pelo revisor no ato da confirmacao, e o resultado **nao e limpo** — registro em vez de
silenciar:

- o executor argumentou nao-duplicacao so contra `OP-138` (truncamento de campo) e contra
  `RC-T-106` achado 5 (achado numa entrega, nao defeito de fila). Nos dois casos ele esta
  certo, e nos dois casos eles nao sao os vizinhos mais proximos;
- os vizinhos mais proximos, que a proposta **nao** enderecou: o grupo de causa-raiz
  *"formulacao de criterio e instrumento"* de `research/oportunidades/agrupamentos/OP-241-356-causas-raiz.md`,
  com 20 oportunidades cuja leitura operacional e *"criterio e insatisfazivel, satisfazivel
  pelo motivo errado, ambiguo ou abaixo da resolucao"* (`OP-250, 254, 255, 258, 276, 282, 292,
  293, 300, 301, 311, 313, 319, 330, 337, 342, 347, 349, 350, 351`);
- e, dentro desse grupo, `OP-364` e a anatomia **espelhada**: *"o ponto de 10^6 do criterio de
  morte de T-096 e T-098 nao pode falhar: a restricao a 4 janelas comuns e no-op e
  `|restrito - livre| = 4.0e-11` por construcao"*. La a restricao e no-op e o ramo **nunca**
  dispara; aqui a restricao e no-op e o ramo **sempre** dispara. Mesmo defeito, sinal trocado.

Aceita assim mesmo, e o motivo: o grupo declara explicitamente que *"nao afirma que todos os
sintomas sejam duplicatas"*, a fila ja registra 20 instancias do mesmo grupo, e a medicao desta
e propria (o instrumento e a tabela desta entrega). Se o `curador` julgar que `OP-449` deve ser
absorvida por `OP-364` ou pelo agrupamento, **a informacao para faze-lo esta toda aqui** — foi
por isso que registrei a busca em vez de a omitir.

## Decisão

Bloqueado. Conferi o diagnóstico: `C2` é filtro puro (avalia cada `W` isoladamente contra
limiar fixo) e a ordenação de um subconjunto é herdada por necessidade matemática da ordenação
total — o critério de `T-113` compara duas coisas que só podem ser iguais, e a medição citada
(`RES-T-113` §§1.2, 4.3, 5) sustenta isso. O diagnóstico é real e específico desta ocorrência.

O próprio "Custo estimado" desta oportunidade diz que o conserto **sistêmico** — um portão que
recuse critério de morte cujo antecedente já está decidido antes de olhar o dado — "não está
desenhado, e desenhá-lo é trabalho de `diretor`, não de execução". `papel_alvo: diretor`
confirma o mesmo. Corrigir isto de verdade também depende de uma segunda decisão que não é
minha: se `T-113` deve ter seu registro de `falhou` reclassificado como "a pergunta nunca foi
feita" em vez de "a hipótese morreu" — distinção que a própria oportunidade atribui ao
`revisor-integrador` no degrau terminal, não a este conserto. A "Busca de duplicata" também
deixa em aberto se `curador` deve absorver isto em `OP-364` ou no agrupamento
`OP-241-356-causas-raiz.md`; não decido isso por eles.
