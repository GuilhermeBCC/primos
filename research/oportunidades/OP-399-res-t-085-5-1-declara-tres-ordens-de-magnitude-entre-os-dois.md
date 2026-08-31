---
id: OP-399
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-085 rodada 2, proposta 6 confirmada por agente-3
papel_alvo: agente-cientifico
criado_em: 2026-08-25
medido_em:
  - research/tarefas/T-085/outbox/propostas.md@756ef81133a9
  - research/tarefas/T-085/outbox/resultado.md@e8477ff444b6
atualizado_em: 2026-08-31
---

# OP-399 — RES-T-085 5.1 declara tres ordens de magnitude entre os dois MAX_P e a razao medida e 100, duas ordens; RES-T-088 4.2 mede a razao certa

## Oportunidade

`RES-T-085` §5.1 escreve que os dois tetos `MAX_P` diferem "por **três** ordens
de magnitude"; a razão medida é 100, isto é, **duas** ordens.

## Por que vale

**Medido.** `RES-T-085` §5.1 (`research/tarefas/T-085/outbox/resultado.md:219-221`) dá as
duas constantes certas — `m2_ec_fast.cpp` `MAX_P = 1000000000LL` (`L131`) e
`m2_ec_detrended.cpp` `MAX_P = 10000000` (`L98`) — e em seguida qualifica a diferença como
"três ordens de magnitude". `10⁹ / 10⁷ = 100`: duas. `RES-T-088` mede a mesma razão e a
escreve certa em dois lugares — `outbox/tabelas/saida_medicao.txt:20`
(`MAX_P iguais? NAO  (1000000000 vs 10000000, razao 100)`) e `outbox/resultado.md:111` —
produzida por `outbox/codigo/medicao.js:120`, que a calcula em vez de a redigir.

**O ganho.** Essa frase é a única quantificação que §5.1 dá à diferença entre os dois
fontes, e é dela que sai a inferência de que são "dois programas reais e não um erro de
nome". Com o expoente errado o leitor superestima a separação por um fator 10.

**O que se perde ao não fazer.** `RES-T-085` e `RES-T-088` ficam com dois valores para a
mesma razão, e nada registra qual vale — que é a forma exata de defeito que a classe
`divergencia-nao-comparada` nomeia. O número certo já circulava em dois documentos e o
errado seguiu de pé no terceiro porque nada comparou os três.

**Nota de proveniência.** O achado é de `agente-1`, executor da rodada 2 de `T-085`, que o
registrou como proposta em `outbox/propostas.md` e **não** consertou a linha: o reescopo
vinculante do evento `000010` cobria só o achado 1 de `RC-T-085`, e §5.1 estava fora dele
(`resultado.md` §9.5, item 3). Encaminhado por `agente-3` como `revisor-critico` da mesma
rodada. As duas constantes foram conferidas em primeira mão nos fontes congelados ao medir
o Achado 4 de `RC-T-085`.

## Custo estimado

Baixo — uma linha de prosa em `research/tarefas/T-085/outbox/resultado.md` §5.1. Não toca
medição, não rerroda script, não muda `saida_medicao.txt`. O que a encarece é o degrau
processual, não o conserto: `T-085` está fechando, e alterar a outbox de uma tarefa já
julgada exige reabri-la — daí valer mais como correção destacada, com ponteiro dos dois
documentos um para o outro, do que como reescrita da entrega.

## Critério de morte

Morre se a leitura direta de `m2_ec_fast.cpp:131` e `m2_ec_detrended.cpp:98` nos fontes
congelados devolver constantes cuja razão seja de fato ~10³, o que tornaria certa a frase de
§5.1 e erradas as duas linhas de `RES-T-088`; morre também se `RES-T-085` §5.1 deixar de
conter a locução "ordens de magnitude", o que remove o objeto da medição.

## Busca de duplicata

`grep -ril "ordens de magnitude" research/oportunidades/` (rodado por `agente-1`) devolve só
`OP-296`, que mede `m2_schoof.cpp` e outra coisa. `OP-310` e `OP-325` tocam os mesmos dois
fontes, mas medem escala de *run* (10M contra 664K primos), não a razão entre os tetos
`MAX_P` compilados. Nenhuma duplicata.

## Decisão

**Encerrada em 2026-08-31 junto com `OP-400`.** `RES-T-085` §5.1 agora declara duas ordens
de magnitude e publica a conta `10⁹/10⁷ = 100`. As constantes, a medição e o estado de
execução não mudaram; a §9.7 registra a correção posterior e o motivo do agrupamento.

A regressão `node --test --test-name-pattern="OP-399 e OP-400"
research/testes/operacao.test.js` passou e também recusa a locução antiga no ponto medido.
Digest da entrega corrigida: `b4fc9a0dd574`.
