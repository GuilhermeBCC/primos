---
id: OP-850
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-189
papel_alvo: diretor
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-850 — com contadores independentes (T-189) a mesma pasta pode ser servida ate 2 x ATORES_ANTES_DE_ESCALAR vezes seguidas (degraus 7 e 13), contra a letra do criterio de morte de T-147 que diz no maximo ATORES_ANTES_DE_ESCALAR

## Oportunidade

Com os contadores separados de T-189 (chave `bloqueada:parecer` no degrau 7, `bloqueada` na faixa 8 e no degrau 13), a mesma pasta pode ser servida ate `2 x ATORES_ANTES_DE_ESCALAR` = 4 vezes seguidas — medido na sequencia de P1 de `research/tarefas/T-189/outbox/codigo/despertar-freio-t189.test.js` (`T-9101#7 T-9101#7 T-9101#13 T-9101#13`), reproduzida por agente-4 com `node --test research/testes/despertar-freio-t189.test.js` numa copia do repositorio com o `despertar.js` da outbox. A letra do `criterio_de_morte` de T-147/T-189 diz "repetir a mesma pasta mais de `ATORES_ANTES_DE_ESCALAR` vezes seguidas" e o teste adicional do diretor exige que os dois freios nao se consumam; as duas exigencias juntas nao cabem na leitura literal.

## Por que vale

Sem decisao escrita sobre qual leitura vale (por pasta, ou por pasta e degrau), o proximo revisor de qualquer conserto da escada le a letra e reprova uma entrega que cumpre a outra metade do mesmo criterio — ou aprova sem notar que o teto mudou. A decisao tambem fixa o que os testes de `despertar.js` devem afirmar.

## Custo estimado

Baixo: uma decisao de norma (diretor) e, conforme a leitura escolhida, uma linha em `FLUXO.md` ou uma asserção em P1. Cara so se a leitura escolhida for 'por pasta', porque ai um freio passa a consumir o outro e o achado 2 de OP-581 volta.

## Critério de morte

Morre se a leitura 'por pasta e por degrau' ja estiver escrita em norma vigente (`FLUXO.md`, `DESPERTAR.md`) antes desta OP, ou se um teto unico por pasta puder ser implementado sem que um freio consuma o orcamento do outro (o teste P2a/P2b de T-189 continuaria passando).

## Busca de duplicata

`grep -lE "ATORES_ANTES_DE_ESCALAR vezes seguidas" research/oportunidades/*.md`: so OP-581 (origem do criterio, `sem_desfecho`), que nao trata a soma de dois freios. OP-268 e OP-667 tratam a fronteira de visita, nao o teto por pasta. Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
