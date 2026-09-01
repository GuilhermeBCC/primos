---
id: OP-235
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-053
papel_alvo: diretor
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# OP-235 — o segundo ramo do criterio de morte de T-053 e insatisfazivel por construcao: 0 de 256 fechamentos tem T_O = 0 inteiro e orbita com T_O identicamente zero fecharia necessariamente, logo nenhuma das 571 o tem

## Oportunidade

O segundo ramo do criterio de morte de T-053 -- *toda orbita que fecha ter vetor de coeficientes identicamente zero* -- e insatisfazivel por construcao para a familia de orbitas, logo nunca poderia disparar.

## Por que vale

Medido em T-053: **0 de 256** fechamentos tem `T_O = 0` como inteiro, nos quatro primos do
gate e tambem nos sete
(`research/tarefas/T-053/outbox/tabelas/saida_gate_orbitas_s1_311.txt`, secao `[GATE_ORBITAS]`).
Como qualquer orbita com `T_O` identicamente zero fecharia **necessariamente** o gate, o zero
de fechamentos-zero implica que **nenhuma** das 571 orbitas tem `T_O` identicamente zero. O
ramo, portanto, nao e apenas falso nesta rodada: e inatingivel para esta familia.

E a mesma anatomia que `RC-T-050` achado 1 mediu na terceira conjuncao de T-050 -- criterio
herdado da familia graus/caudas, onde `elementary_coeff(14,n,d)` de fato zerava, e
transplantado sem reexame para uma familia cujo objeto e soma de caracteres sobre `D4`
inteiro.

**Ao nao fazer:** o criterio de morte segue decorativo nas tarefas de pivo. T-053 terminou
`inconclusivo` em parte porque nenhum dos dois ramos podia disparar, e o proximo pivo herda
a mesma forma vazia.

## Custo estimado

Baixo. A correcao e de formulacao: quem propoe um pivo passa a declarar o ramo de
encerramento na linguagem do objeto **da familia nova**, nao da familia de origem. O custo
esta em o `diretor`/planejador conferir isso no ato de criar a tarefa, nao depois.

## Critério de morte

A tarefa derivada falha se, auditando as tarefas de pivo ja fechadas, nenhuma alem de T-050 e
T-053 apresentar ramo de criterio de morte insatisfazivel por construcao -- porque entao sao
dois casos e nao um padrao, e nao ha regra de processo a mudar. Falha tambem se a regra
proposta (declarar o ramo na linguagem da familia nova) for aplicada a T-050 e T-053
retroativamente e ainda assim produzir ramos insatisfaziveis, porque ai a regra nao e o
conserto.

## Busca de duplicata

Buscado em `research/oportunidades/` por `criterio de morte`, `insatisfazivel`, `decorativo`,
`pivo`. `RC-T-050` achado 1 mede o caso irmao dentro de T-050, mas nao existe oportunidade
aberta sobre a **transplantacao** do criterio entre familias. Nao encontrei duplicata.

## Decisão

Conferido em 2026-08-31: `T-053` (`estado_operacional: concluida`) mantém o critério de morte
tal como medido — "nenhuma órbita fechar ... ou toda órbita que fecha ter vetor de
coeficientes identicamente zero" — e a tarefa está encerrada, então editar seu registro
histórico não conserta nada daqui para frente. O conserto real que a própria oportunidade
propõe é procedural: uma disciplina nova para quem formula tarefas de pivô ("declarar o ramo
de encerramento na linguagem do objeto da família nova"). Isso só tem efeito se viver em
`diretor.md` ou em `ciclo-tarefa.md` (quem cria tarefa e confere isso no ato), e ambos são
`research/governanca/papeis/` e `research/governanca/protocolos/` — "governança protegida"
por `PAPEIS.md` §8, e "mudar norma" é item 1 da lista fechada do dono em
`escalada-ao-dono.md` §1. Não é conserto textual isolado de um número errado: é propor e
gravar uma regra nova de processo. Estado: aceita — bloqueio real de governança, não falta de
tempo.
