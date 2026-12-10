---
id: OP-304
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-066
papel_alvo: revisor-critico
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-066/outbox/codigo/varredura.js@c5fd49babeb5
atualizado_em: 2026-12-10
---

# OP-304 — o documento que se declara base de C-013 registra LINEAR 0.893 e LOG 0.547 e nao contem 0.894 em nenhuma linha

## Oportunidade

`resultados_m2_ec_logdetrend_2026-05-17.md:2` se declara "Documento base para o claim
C-013" e nao contem `0.894` em nenhuma linha; registra `LINEAR = 0.893` e elege
`LOG = 0.547` como melhor resultado.

## Por que vale

Um leitor que siga o localizador declarado pelo proprio documento nao encontra o numero
registrado. Nao fazer mantem em aberto se `0.894` x `0.893` e arredondamento da mesma
corrida ou duas medicoes distintas — e `C-013` ja esta retratado (R-09, R-10), o que torna
a ambiguidade sobre qual numero foi medido mais custosa, nao menos.

## Custo estimado

Baixo se for redacao (apontar `m2_ec_fast.cpp`, 14-16/mai, como documento base em vez do
de 17/mai). Medio se exigir execucao: e exatamente o que a tarefa `T-087` (criada no mesmo
ato) vai medir.

## Critério de morte

Falha se `0.894` for achado em alguma linha de
`resultados_m2_ec_logdetrend_2026-05-17.md`, porque entao o documento base contem o numero
e nao ha divergencia de localizador.

## Busca de duplicata

Medido em T-066 (Parte B de `varredura.js`): 3 acertos no arquivo, todos por `C-013` ou
`theta_EC`, zero por `0.894`. Reconferido pelo `revisor-critico` (agente-1) com
`grep -c 0.894`: 0. Registrado como anomalia A7.1 da entrega, deliberadamente nao
interpretada ali.

## Decisão

**aceita.** Conferido em 2026-08-31: o alvo,
`fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md`,
continua sem `0.894` em linha nenhuma, e continua vivendo em `fontes-legadas/`, escrita
reservada ao dono por `PAPEIS.md` §7. O próprio texto da oportunidade já nomeia a rota barata
(redação: apontar `m2_ec_fast.cpp` de 14-16/mai como documento base) e a rota cara
(reexecução, que é o que `T-087` mediu) — as duas exigem editar o documento legado ou criar
tarefa nova; `T-087` já existe e está concluída, então a rota cara já foi percorrida por outra
tarefa. A rota barata continua bloqueada por escrita em `legacy/`. Nada foi tocado.
