---
id: OP-638
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: RC-T-108
papel_alvo: planejador
criado_em: 2026-09-06
atualizado_em: 2026-09-23
---

# OP-638 — T-108 foi formulada como descoberta contra uma pergunta cuja resposta ja estava publicada em RES-T-083 secoes 5 e 5.1 desde 2026-08-25, no arquivo que a propria montagem congelou no bundle: custou 3.058,6 s de parede e 2.736,5 s de CPU para rederivar, e o contrato deveria ter pedido reproducao explicita

## Oportunidade

`T-108` foi formulada como **descoberta** contra uma pergunta cuja resposta ja estava publicada nas secoes 5 e 5.1 de `RES-T-083` desde 2026-08-25 — no mesmo arquivo que a montagem congelou no bundle da propria `T-108`.

## Por que vale

**Medido por mim (`agente-3`) na revisao de merito de `T-108`.** O objetivo da tarefa e *"existe,
no catalogo de mutantes de uma edicao de `T-083`, algum mutante cuja taxa de divergencia fique
em `(0; 0,01)` em `p=3`, e algum em `p=5`"*. A tabela da secao 5 de `RES-T-083` publica os **66
mutantes x 5 primos** sobre a faixa inteira (`201..2000`), com a coluna `ed`, e as colunas `p=3`
e `p=5` estao la.

Extrai a resposta inteira daquele arquivo com um script de parse, **sem rodar o instrumento**:

| leitura | `p=3` | `p=5` |
|---|---|---|
| piso estritamente positivo, `ed=1` | 0,206482 (`E11`) | 0,036060 (`E10`) |
| algum em `(0; 0,01)`, `ed=1` | nenhum | nenhum |
| algum em `(0; 0,01)`, os 66 | nenhum | `C9`, 0,007389 |

Sao exatamente os numeros que `T-108` entregou, e o disparo do criterio de morte e derivavel dos
mesmos.

**Isto nao e defeito da entrega, e faco questao de separar:** o executor nao escolheu a tarefa,
mediu com cuidado o que lhe foi pedido, **declarou a rival antes de medir** (a secao 2 de
`RES-T-108` pre-registra o que a leitura da tabela publicada faz esperar, inclusive *"espero
nenhum"* nas duas colunas) e limitou o rigor a R3 declarando que a reproducao e *"segunda
execucao do mesmo desenho"*. A conduta e exemplar; o que falhou foi a **formulacao**.

**O ganho concreto:** o custo da rodada foi **3.058,6 s de parede e 2.736,5 s de CPU** numa
maquina compartilhada por tres agendas, mais uma rodada de montagem, uma de execucao e uma de
revisao de merito. Uma tarefa cujo desfecho e derivavel de fonte ja integrada continua valendo
— reproduzir por segunda execucao independente e o que sustenta R3 — mas deveria **declarar isso
no contrato** e pedir a **reproducao** como objetivo explicito, em vez de a **descoberta**.

**O que se perde ao nao fazer:** o planejamento nao tem hoje nenhum passo que pergunte *"a
resposta ja esta publicada numa fonte que este bundle vai congelar?"*. Sem ele, o criterio de
morte de uma tarefa de reproducao fica escrito como se o desfecho fosse desconhecido, e o
executor herda a tarefa de fingir surpresa — ou, pior, de esconder que leu a tabela, que e
exatamente o vicio que `T-108` evitou por escrito.

## Custo estimado

Baixo, e cabe no papel que ja existe. E um passo de checagem na formulacao: antes de fechar o
contrato, procurar se alguma fonte que a montagem vai congelar ja contem o desfecho, e — quando
contiver — reescrever o objetivo como reproducao, nomeando a fonte e a secao. Nao exige
ferramenta nova; a `prova-contexto.md` ja lista as fontes que entrarao.

## Critério de morte

Aplicado o passo, uma amostra das tarefas formuladas depois dele ainda contem alguma cujo
desfecho e integralmente derivavel de uma fonte congelada no proprio bundle **sem** que o
contrato declare a reproducao como objetivo — isto e, o passo nao pega o caso que o motivou.

## Busca de duplicata

Buscadas as oportunidades sobre formulacao de tarefa e sobre precedencia. `OP-378` (congelamento
de pesquisa nova) e o portao de precedencia de `montar-contexto.js` tratam de **fonte legada** e
de claim ja existente, nao de desfecho derivavel de uma entrega interna ja integrada que o
proprio bundle congela. A retrospectiva (`research/ferramentas/retrospectiva.js`) mede
planejador que formula mal, mas por rodadas sem progresso, nao por redundancia de desfecho. Nao
ha duplicata.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. A lição é para quem escreve contrato, que hoje é o planejador: antes de formular uma pergunta como descoberta, conferir se a resposta já está numa fonte que o bundle vai congelar e, se estiver, pedir reprodução explícita. A tarefa derivada deve primeiro nomear o passo (onde, na norma ou em `planejar.js`) e depois medir contra uma amostra, como a morte pede.

Seis perguntas: (1) vivo pela leitura: 3.058,6 s de parede para rederivar; (2) morte observável; (3) tarefas formuladas existem; (4) sem duplicata; (5) o passo é nomeado na §Custo; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
