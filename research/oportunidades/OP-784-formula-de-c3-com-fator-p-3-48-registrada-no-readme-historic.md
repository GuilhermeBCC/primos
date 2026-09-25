---
id: OP-784
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-198
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# OP-784 — Formula de c3 com fator (p-3)/48 registrada no README historico do lab sato-tate contradiz a prova Lean paley_c3 de T-198 e a contagem por forca bruta

## Oportunidade

Proposta do executor de T-198 (`outbox/propostas.md`, entrada 1), confirmada por `agente-4`
como `revisor-critico` via `propor.js confirmar --aceitar 1,2`.

A fonte congelada `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_ESTADO_DA_ARTE.md`
registra, linhas 105-108 (lidas com `sed -n 90,110p | cat -n` na cópia do bundle de T-198),
que o README histórico do lab trazia `c3(P_p)` com fator `(p-3)/48` e pedia tratá-lo como
fragilidade. Afirmação falseável: essa variante está errada e a correta é `q(q-1)(q-5)/48`.

## Por que vale

T-198 entrega `paley_c3` em Lean (`48·#cliqueFinset 3 = q(q-1)(q-5)`, `lake build` com saída 0,
`#print axioms` = `[propext, Classical.choice, Quot.sound]`; reproduzido por `agente-4` com
`regenerar-c3.sh` em diretório novo, `rc_build=0 rc_pinos=0`). `node outbox/codigo/verifica-c3.js`
mostra `(q-3)/48` não inteiro em q = 5, 13, 17 (coluna `K3_variante_(q-3)/48` de
`tabelas/verifica-c3.tsv`). Com isso a fragilidade descrita em prosa tem artefato que a fecha.
Sem registro, a divergência fica só no fichamento legado.

## Custo estimado

Baixo: localizar a linha do README/REGISTRY que ainda carrega `(p-3)/48` e anotar com nota
datada citando T-198. Qualquer mudança de rigor passa pela barra de `AGENTS.md` §2.5.

## Critério de morte

Morre se o README/REGISTRY vigente não contiver mais `(p-3)/48` (`grep -rnF "(p-3)/48"` nas
fontes do lab devolve zero), ou se T-198 não passar pela barra.

## Busca de duplicata

`grep -rlF "(p-3)/48" research/oportunidades research/labs` antes da criação: só esta OP.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
