---
id: OP-1019
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: RC-T-307 (item 7) e OP-982
papel_alvo: curador
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# OP-1019 — Enunciado de C-091 no REGISTRY legado escreve 1,1048986 onde o produto (1-sqrt2)zeta(1/2) vale 0,6048986

## Oportunidade

A linha de `C-091` em `fontes-legadas/brain/REGISTRY.md` escreve a constante como `(1-\sqrt2)\zeta(\tfrac12) = 1.1048986` (`grep -n "C-091" fontes-legadas/brain/REGISTRY.md`, linha 207, GNU grep 3.0), e o produto vale 0,6048986: `T-306` reproduziu com `node research/tarefas/T-306/outbox/codigo/t306-op982.js` (relato do `.log.md` de `OP-982`, entrada 3; o hash e o produto ali registrados nao foram rerodados por mim). O enunciado deve ser corrigido, ou declarado incorreto por nota, pelo rito do artefato afetado.

## Por que vale

`OP-982` foi encerrada em 2026-11-27 com a nota datada em `C-091` e a correcao do enunciado declarada "so no REGISTRY legado e nao aplicavel em fase preparada"; o defeito do enunciado continua de pe (o proprio `--motivo` diz que `OP-982` nao morreu). Sem esta OP o defeito fica registrado so como nota dentro de uma OP `encerrada`, que a triagem nao serve (`planejar.js` serve `aberta` e `aceita`).

## Custo estimado

Baixo se a correcao couber no rito de entidade em fase `preparada`; o que a encarece e a regra de propriedade (`research/migracao/propriedade.md`), que decide quem pode escrever no REGISTRY legado.

## Critério de morte

Morre se a medicao do produto `(1-sqrt2)*zeta(1/2)` por comando proprio de quem trata a OP der 1,1048986 (e nao 0,6048986), ou se o REGISTRY legado ja tiver o enunciado corrigido (`grep -n "C-091" fontes-legadas/brain/REGISTRY.md` sem `1.1048986`).

## Busca de duplicata

`grep -l -E "C-091" research/oportunidades/OP-*.md` (sem `.log.md`; GNU grep 3.0; 1017 arquivos [relato: `wc -l` da lista, desta sessao], contando esta): 10 OPs citam `C-091`, a propria incluida, medido por `grep -l -E 'C-091'` as 2026-11-27; a unica sobre o erro do enunciado e `OP-982`, hoje `encerrada`. Controle positivo: o mesmo comando reencontrou `OP-982` e `OP-1000`. Esta OP e a continuacao declarada da `OP-982`, nao segunda linha para o mesmo item aberto.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
