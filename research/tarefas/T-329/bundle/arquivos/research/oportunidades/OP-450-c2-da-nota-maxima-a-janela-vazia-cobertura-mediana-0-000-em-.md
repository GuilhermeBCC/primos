---
id: OP-450
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-113
papel_alvo: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-450 — C2 da nota maxima a janela vazia: cobertura mediana 0,000 em W = 0,5d na grade primaria porque n = 0 em 3 de 5 instantes, e a guarda da mesma secao 1.4 de RES-T-106 reprova o mesmo W por m = 2

## Oportunidade

`C2` admite `W` se `mediana_t [n(W,t) / passagens(W,t)] <= 0,50` (`RES-T-106` secao 1.4). Na
grade primaria, `W = 0,5d` recebe `cobertura mediana = 0,000` — o **melhor** valor possivel —
porque `n = 0` em tres dos cinco instantes, isto e, **porque nao ha fechamento nenhum na
janela**. A **guarda declarada na mesma secao 1.4** reprova esse mesmo `0,5d`, com `m = 2`
instantes validos.

Os dois criterios do mesmo paragrafo discordam sobre o mesmo `W`, e discordam no sentido pior:
o de **admissibilidade** aprova por ausencia de dado o que o de **computabilidade** reprova por
ausencia de dado. A causa e que `cobertura` e uma razao cujo numerador vai a zero, e razao de
numerador nulo nao distingue *"janela bem dimensionada"* de *"janela vazia"* — falta o piso, e
`C2` so tem teto.

Medido em `RES-T-113` secoes 3.1 e 7.1. Conferido pelo revisor contra a fonte primeira, que
`RES-T-113` leu por transcricao: `research/tarefas/T-106/outbox/tabelas/varredura_w.txt`
(`sha256 cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12`, 5.256 B, conferido
vivo no ato desta revisao) publica, para a grade primaria top-1 movel, `n` por instante de
`W = 0,5d` como `6 / 6 / 0 / 0 / 0`, `cobertura mediana 0.000` e `n>=1` igual a `2`. As tres
colunas confirmam a leitura, celula a celula.

## Por que vale

`C2` e o unico filtro de admissibilidade vivo no criterio `C`, e `RC-T-106` achado 5 ja mediu
que o outro (`C1`) e inalcancavel por construcao. Se `C2` tambem for permissivo justamente onde
ha menos dado, **o criterio `C` inteiro nao tem etapa de admissibilidade que funcione**, e quem
trocar `C3` por outra estatistica seleciona sobre um conjunto que ninguem filtrou.

O que se perde ao nao fazer: o defeito e invisivel enquanto a guarda estiver por perto para
tapa-lo — e a guarda e de `RES-T-106`, entrega `bloqueada` sob parecer bloqueante aberto. Se
ela cair no conserto, `C2` fica sozinho admitindo a janela vazia.

## Custo estimado

Baixo. Todas as colunas necessarias ja estao publicadas em `RES-T-106` secao 4 e em
`varredura_w.txt`; medir a discordancia e leitura mais aritmetica, sem medicao nova. O que
custa e **decidir o piso**, e essa decisao nao pode ser tomada depois de ver estes dados.

## Criterio de morte

Derivado da medicao do executor, e nao autorado aqui: se em toda grade medida nenhum `W`
receber `cobertura mediana` baixa por `n = 0` — isto e, se todo `W` que `C2` admite tiver
`n >= 1` em ao menos tres instantes —, entao `C2` nunca aprova janela vazia no regime observado
e a discordancia com a guarda nao tem objeto.

## Busca de duplicata

- **`RC-T-106` achado 3** — mede que a entrega-mae imprimiu `0,5d` sem marca em duas tabelas.
  E defeito de **apresentacao**; aqui o objeto e a **definicao** de `C2`. Nao e duplicata, e o
  executor ja tinha nomeado esta distincao;
- **`RC-T-106` achado 5** — mede que `C1` e inalcancavel por compartilhar o piso 10 com o
  criterio de morte. Objeto diferente (`C1`, nao `C2`), e e achado em parecer, nao item de fila;
- **`OP-445`** (residuo de `T-106`) e **`OP-448`** (portao de outbox) sao de fluxo e nao tocam a
  definicao de `C2`.

Nao encontrei na fila oportunidade cujo objeto seja a definicao de `C2`.

## Decisão

Bloqueado. Reconferi o sha256 de `research/tarefas/T-106/outbox/tabelas/varredura_w.txt`
(`cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12`) e a linha `W=0,5`
(`6/6/0/0/0`, cobertura mediana `0.000`, `n>=1` = `2`): a medição bate exatamente com o que
esta oportunidade cita.

Não conserto porque a própria oportunidade é explícita sobre o que trava: "o que custa é
**decidir o piso**, e essa decisão não pode ser tomada depois de ver estes dados." Eu só
cheguei a este ponto depois de ler exatamente o caso em que `W = 0,5d` recebe nota máxima por
`n = 0` — qualquer piso que eu escolhesse agora estaria contaminado pelo mesmo resultado que
ele precisa excluir, o vício que este projeto existe para impedir (pré-registro antes de ver o
dado). Consertar de verdade exige uma tarefa nova, com o piso travado antes de rodar contra
grade ainda não examinada — e este lote proíbe explicitamente criar tarefa nova ou rodar
`planejar.js`. Além disso, o objeto (a definição de `C2`, `RES-T-106` §1.4) vive numa entrega
já entregue e hoje `bloqueada` sob parecer próprio (`RC-T-106` achado 5, sobre `C1`); mudar a
definição de `C2` ali por cima de um parecer aberto não é decisão para tomar dentro deste
conserto.
