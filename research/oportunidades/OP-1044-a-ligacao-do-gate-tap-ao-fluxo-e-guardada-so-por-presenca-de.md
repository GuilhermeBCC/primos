---
id: OP-1044
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-318 (OP-1040), parecer RC-T-318 achado 2, ator sub-orq-ab
criado_em: 2026-11-30
atualizado_em: 2026-11-30
---

# OP-1044 — a ligacao do gate TAP ao fluxo e guardada so por presenca de linha: if (root) return 0 em guardas-superficie.js e node -e 0 em research:superficies desligam o gate sem reprovar

## Oportunidade

A ligacao do gate TAP ao preflight e guardada por presenca de linha, nao por alcance. Medido pelo sub-orq-aa na copia (RC-T-318, achado 2): inserir `if (root) return 0;` logo antes da linha ancorada de `gate-testes-quorum.js` em `research/ferramentas/guardas-superficie.js` deixa `catraca-normativa.js conferir` em PASSOU (35 ancoras); trocar o script `research:superficies` de `package.json` por `node -e 0` tambem (so a linha de `research:preflight` e ancora). Nos dois o gate TAP deixa de rodar e nada reprova. O teste T-318 (g) so cobre a remocao da linha.

## Por que vale

O criterio de T-318 "o gate roda no fluxo" e mais fragil do que o resultado §4 sugere: a ancora prova que o texto esta no arquivo, nao que e executado. Quem desliga o gate por retorno antecipado ou por script vazio passa o preflight.

## Custo estimado

Pequeno: ancorar a linha de `research:superficies` em `package.json` e acrescentar teste que injeta `return` antes da chamada e `node -e 0` no script e exige reprovacao; ou teste que roda `guardas-superficie.js main` e confere que o gate foi invocado. O que encarece: guardar alcance de codigo por texto e sempre contornavel (o mesmo limite de T-317/T-318), e `package.json` e arquivo de nivel 3 so em duas linhas.

## Critério de morte

Morre se, com o conserto, as duas variantes (`if (root) return 0;` antes da chamada e `research:superficies` trocado por `node -e 0`) reprovarem em `conferir` ou no preflight mantendo Q0 aceito e as 35 ancoras, ou se o teste novo nao for visto vermelho antes de verde.

## Busca de duplicata

Lendo `research/oportunidades/OP-1041-*.md` (so TAP em `concluida`) e o resultado de T-318 §4: nenhuma OP trata da ligacao do gate. Mesma varredura `grep -a -l -E "esvazi|QZ|node -e 0" research/oportunidades/*.md` da OP-1043 nao achou OP de quorum alem das ja citadas; sem controle positivo, ausencia nao sustentada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
