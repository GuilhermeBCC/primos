---
id: OP-828
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: Z-092, promovido por agente-3 (zelador) em T-217, 2026-10-04
papel_alvo: planejador
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# OP-828 — o ato aceita -> encerrada que T-217 escreve para o revisor-integrador nao tem gatilho: despertar.js linha 84 so roteia oportunidade aberta, e OP-276, OP-281, OP-313, OP-371, OP-810 e OP-817 nao chegam a nenhuma ordem de integrador; decidir o gatilho depois que a norma de T-217 for julgada (Z-092)

## Oportunidade

Dar gatilho ao ato `aceita -> encerrada` que `T-217` escreve em `research/governanca/papeis/revisor-integrador.md`: hoje `research/ferramentas/despertar.js` linha 84 (`grep -n "estado: aberta" research/ferramentas/despertar.js`, 2026-10-04) so poe no campo `oportunidades` da ordem as oportunidades `aberta`, entao as seis `aceita` da prova de aplicacao de `T-217` nao chegam a nenhuma ordem de `revisor-integrador`. Por leitura da linha, nao por execucao.

## Por que vale

Sem gatilho, o ato escrito e letra morta: as seis seguem `aceita` e `OP-313` segue como causa viva do bloqueio de `T-066` (Z-091). Nao fazer devolve a pratica anterior (106 encerramentos sem norma, medicao de Z-091) ou a paralisia.

## Custo estimado

Poucas linhas em `despertar.js` (nivel 1) ou uma faixa nova; caro so pela escolha do gatilho (rota por estado `aceita` para o integrador, faixa propria, ou declaracao de `papel_alvo`), e so faz sentido depois que `T-217` concluir: antes disso rotear seria executar norma nao julgada.

## Critério de morte

Morre se `T-217` terminar `falhou` ou `cancelada` (o ato nao existe), ou se, com `T-217` concluida, um `npm run research:despertar -- --ator <integrador elegivel>` ja trouxer na ordem alguma das seis oportunidades `aceita` (entao o gatilho existe por outra rota e a leitura da linha 84 estava incompleta).

## Busca de duplicata

Nasceu de `Z-092` (promovido). `grep -l "OP-818" research/oportunidades/OP-*.md` (sem `.log.md`) nesta data acha `OP-818` e as que a citam; nenhuma pede o gatilho. Sem duplicata conhecida.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
