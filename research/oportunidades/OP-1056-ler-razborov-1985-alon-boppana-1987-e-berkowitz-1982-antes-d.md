---
id: OP-1056
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: research/labs/clique-maximo-espacos/kfloor-parte2-2026-12-03.md §7
destino: lab
criado_em: 2026-12-03
atualizado_em: 2026-12-09
---

# OP-1056 — Ler Razborov 1985, Alon-Boppana 1987 e Berkowitz 1982 antes de usar a triagem por monotonia na parte 2

## Oportunidade

As fontes publicadas sustentam os dois enunciados que a nota
[[research/labs/clique-maximo-espacos/kfloor-parte2-2026-12-03.md]] usa de memória:
- (a) todo circuito só de AND e OR que decide se há um k-clique tem tamanho superpolinomial em n, para k na faixa que a
  fonte dá (Razborov 1985; Alon–Boppana 1987);
- (b) numa função-fatia, o tamanho do circuito só de AND e OR e o do circuito geral diferem por fator polinomial
  (Berkowitz 1982).

## Por que vale

A nota tira deles uma regra de triagem: ideia da parte 2 que só combina "este conjunto é clique" com AND e OR não desce
da barriga no pior caso. Essa regra **fecha rotas**. Pela `AGENTS.md` §2.11, rota fechada com base em leitura de memória
pode estar fechada por engano, e ninguém reconfere o que já foi declarado morto. Ler as três fontes confirma ou derruba a
regra antes que ela seja usada.

## Custo estimado

Três artigos curtos e clássicos. Da ordem de uma sessão de leitura por subagente, com o enunciado exato, as hipóteses
(faixa de k, modelo de circuito, fan-in) e o marcador `[LIDO — §, Teorema]` de cada um.

## Critério de morte

A leitura mostra que algum dos enunciados (a) ou (b), na forma que a nota usa nas §2, §3.2 e §3.4, não está nas fontes.
Por exemplo: a cota de (a) só vale para k fora da faixa que a subida do lab atravessa, ou (b) exige hipótese que a fatia
do K-FLOOR não cumpre. Nesse caso a regra de triagem da §5 da nota cai e a nota recebe entrada de `correcao`.

## Busca de duplicata

- Comando: `grep -l -i -E "Razborov|Boppana|Berkowitz" research/oportunidades/OP-*.md`, GNU grep 3.0, em 2026-12-03,
  sobre os 1029 `.md` de oportunidade sem `.log` (contados por `ls research/oportunidades/*.md | grep -v log | wc -l`).
- Achou OP-972 e OP-990, além desta.
  - OP-972 cita Razborov pela cota de **densidade de triângulos** (l. 96–104), outro resultado.
  - OP-990 cita **Razborov–Rudich** (provas naturais), outro resultado.
- Controle positivo pela mesma varredura com `Krpan`: achou OP-1051 e OP-1052.
- [[research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md]] §3.1 já registrava que a cota monótona de Razborov para
  CLIQUE não estava no site; não abriu oportunidade para lê-la.

## Andamento

- 2026-12-03, arquiteto em chat, a pedido do Guilherme: leitura em
  [[research/labs/clique-maximo-espacos/literatura-monotono-fatias-2026-12-03.md]].
  - (a) e (b) estão nas fontes lidas (Alon–Boppana 1987, Teorema 3.9; Wegener 1987, §6.13). O critério de morte
    **não** se cumpriu. A regra de triagem da nota kfloor-parte2 fica de pé.
  - Achado novo: nem toda fatia do clique é difícil (Wegener §6.14). A §4 da nota kfloor-parte2 recebeu ressalva.
  - Falta: os originais de Razborov 1985 e Berkowitz 1982 não foram lidos, só as duas fontes secundárias.
- A oportunidade segue `aberta`: encerrar é ato do `revisor-integrador`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
