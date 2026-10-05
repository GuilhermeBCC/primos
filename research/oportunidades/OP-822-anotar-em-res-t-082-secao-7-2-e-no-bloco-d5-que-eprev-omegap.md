---
id: OP-822
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-212 (proposta 2 de outbox/propostas.md, encaminhada por agente-3; medicao de impacto em RC-T-212)
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# OP-822 — anotar em RES-T-082 secao 7.2 e no bloco D5 que eprev.omegaPrevisto exclui o primo 2 da faixa (2, x] (soma direta E menos pequeno de eprev = 1.0000 nos dez pontos de D5, T-212 GT3; reproduzido por agente-3 com Kummer independente) e que o ponto n = 50, m = 1, k = 10^6 vale 27.948 e nao 26.9; o mesmo +1 em omega_prev move a razao do criterio de T-082 no maximo de 0.1831 para 0.1849 (par 4,1), longe de 1/3, entao o veredito de T-082 nao muda; e que T-212 mediu o ponto com criterio de pouco poder (morte em 995/1000 sob o nulo), sem chamar a anomalia de resolvida; nada promovido

## Oportunidade

Acrescentar a `RES-T-082` (secao 7.2 e leitura do bloco D5 de `outbox/tabelas/diagnostico_saida.txt`)
uma nota datada, sem reescrever o registro: `eprev.omegaPrevisto` soma a ultima faixa em
`(2, x]` (`xlo = max(2, ...)`, `F(xhi) - F(xlo)`), portanto deixa o primo `2` fora do modelo e
dentro de `obs`. Medido:

- `E_direta - pequeno_eprev(piExato) = 1.0000` nos dez pontos de D5 [relato: bloco `GT3` de
  `research/tarefas/T-212/outbox/tabelas/contagem_saida.txt`; reproduzido por `agente-3` com
  contagem por Kummer escrita a parte, `indep.js` no scratchpad da rodada, em oito pontos:
  `Edireta_menos_eprev = 1` em todos, `P(2)` entre `0.9999990463256836` e `0.9999999997671694`];
- o ponto `n = 50, m = 1, k = 10^6` vale `E - obs = 560.948 - 533 = 27.948` pela soma direta,
  nao `26.9` [relato: linha `50 1000000` do bloco `CONTAGEM` de T-212, `obs - E = -27.948`;
  `indep.js` devolve `eprev_peq_menos_obs = 26.948` no mesmo ponto];
- **efeito no criterio de T-082:** somar `1` a `omega_prev(li)` move `e_prev` de
  `log(nk)/log C` (entre `3.0e-7` e `6.8e-6`) e a `razao` dos oito pares de criterio no maximo de
  `0.1831` para `0.1849` (par `4,1`); nenhuma passa de `1/3` [relato: `p2t082.js` de `agente-3`,
  que chama `eprev.prever` congelado no bundle de T-212]. O veredito `passou` de T-082 nao muda.

A nota deve dizer tambem que T-212 mediu o ponto `n = 50` com um criterio que dispara em
`995/1000` sob o nulo (T-212 secao 5): o disparo e compativel com flutuacao, nao a demonstra
(ver `RC-T-212`).

## Por que vale

Quem ler `RES-T-082` isolado herda uma coluna com deslocamento de `1` em todos os pontos e uma
anomalia sem o desfecho medido. O custo de nao anotar e reconferir isso de novo.

## Custo estimado

Uma nota datada em `RES-T-082` e uma entrada no `.log.md` dele; minutos.

## Critério de morte

Morre se `node -e` com `eprev.omegaPrevisto(n,1,k,piExato).pequeno` somado a `P(2)` nao
reproduzir a soma direta `E` do `modelo.js` de T-212 a `1e-3` nos dez pontos de D5 (o achado
seria outro), ou se T-082 for reaberta e a coluna regenerada antes da anotacao.

## Busca de duplicata

`grep -l 'primo 2\|exclui o primo' research/oportunidades/OP-*.md` (sem `.log.md`) devolve so
esta. `OP-814` anota `RES-T-080`, outro documento e outro achado.

## Decisão

**Aceita pelo planejador em 2026-10-04 por `planejador-g1`.** Registro, sem tarefa: nota datada em research/tarefas/T-082/outbox/resultado.md secao 7.2 e na leitura do bloco D5. Criterio de morte vivo: T-082 esta `concluida` e nao reaberta (`grep -m1 '^estado_operacional:' research/tarefas/T-082/tarefa.md`, 2026-10-04); o ramo numerico (P(2) somado reproduzir E a 1e-3 nos dez pontos de D5) NAO foi rodado pelo planejador e e a primeira coisa que quem anota roda, com o comando na nota. A nota leva tambem a ressalva de poder (morte em 995/1000 sob o nulo, T-212 secao 5) e nao chama a anomalia de resolvida.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
