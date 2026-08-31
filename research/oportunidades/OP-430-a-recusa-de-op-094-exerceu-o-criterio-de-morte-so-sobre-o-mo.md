---
id: OP-430
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-040 (agente-2, revisor-critico), achado do executor agente-1 confirmado por medicao independente
papel_alvo: planejador
criado_em: 2026-08-26
atualizado_em: 2026-08-31
---

# OP-430 — a recusa de OP-094 exerceu o criterio de morte so sobre o modo de colisao e a perda de caracteres segue viva: 2 de 65 IDs de sato-s4 gravados truncados em 54 chars sem marca de elisao, no nome do arquivo e no campo id

## Oportunidade

`OP-094` mediu duas coisas — perda de caracteres no `id` e no nome do arquivo, e a folga
nula de unicidade que produz colisao — e a recusa exerceu o criterio de morte so sobre a
segunda; a primeira segue viva e medida.

## Por que vale

Achado do executor `agente-1` em `research/tarefas/T-040/outbox/propostas.md` (proposta 2,
2026-08-25), recusado por forma (`OP-429`) e **reconfirmado por medicao independente** hoje.

`OP-094` esta `recusada`, `atualizado_em: 2026-08-24`, `papel_alvo: montador-contexto`. O
criterio de morte que ela mesma escreveu nomeia o modo de colisao, e a decisao de recusa
(planejador, 2026-08-24) rodou exatamente esse criterio, com comando citado: `idsUnicos`
detecta a colisao antes de escrever e reprocessa os caminhos, produzindo IDs distintos. **A
colisao nao reproduz, e nisso a recusa esta certa** — nao peco que seja revertida.

A perda de caracteres nao foi tocada por esse teste, e `RC-T-040` achado 3 a mediu neste
lote: **2 de 65** IDs de `sato-s4` gravados truncados em 54 chars sem marca de elisao, no
nome do arquivo **e** no campo `id` do front matter:

| origem | `id` gravado | perdido |
|---|---|---|
| `ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md` | `STV-ajuste-quinticas-tamanho48-remanescentes-c4-gamma-` | `v1` (e termina em hifen nu) |
| `estrutura_par_residual_grande_wedges_arvores_v1_beta.md` | `STV-estrutura-par-residual-grande-wedges-arvores-v1-be` | `ta` de `beta`, sufixo que carrega status |

O que se perde ao nao fazer: oportunidade recusada nao volta a fila, entao o achado que
**sobreviveu** ao teste morre junto com o que nao sobreviveu. E a auditoria de fidelidade do
lote segue marcando o criterio *"nenhum ID historico renumerado"* como **confere** — o que e
verdade e nao cobre isto, porque estes IDs vem de slug e nao sao IDs historicos
`B-`/`N-`/`P-`/`exp-`. Os 2 de 65 ja estao gravados em `outbox/linhagens/stv/` e sobem com
o lote.

O eixo generico — recusa que exerce o criterio de morte sobre uma so das medicoes da
oportunidade — vale alem deste caso, mas nao o afirmo medido: medi um.

## Custo estimado

Baixo para a medicao, medio para o conserto. A medicao e comparar o `id` emitido com o nome
da origem nos 65 preparados de `sato-s4`. O conserto e de `preparar-linhagem.js` e tem
escolha de projeto embutida (marca de elisao, ou hash curto, ou limite maior), que nao e
desta oportunidade decidir.

## Critério de morte

Comparar o `id` emitido com o slug da origem nos 65 preparados de `sato-s4` em
`research/tarefas/T-040/outbox/linhagens/stv/`, e falhar se os 2 medidos acima **nao**
aparecerem truncados. Morre se aparecerem intactos, ou se `preparar-linhagem.js` ja emitir
marca de elisao — em qualquer dos dois a perda nao existe.

## Busca de duplicata

Buscado em `research/oportunidades/` por `trunca`, `54 chars`, `elisao` e `preparar-linhagem`.
`OP-094` (`recusada`) e a origem e cobre o **modo de colisao**, que nao reproduz; esta cobre
a **perda de caracteres**, que o criterio dela nao testou. `OP-075` (`encerrada`) e elisao de
declaracao transcrita, outro campo e outra rota. Nao abro contra `OP-094` porque oportunidade
recusada nao reabre.

## Decisão

**Encerrada em 2026-08-31.** `research/ferramentas/preparar-linhagem.js` preserva o teto
histórico, mas deixou de cortar o slug em silêncio: quando o nome excede o limite, o ID termina
em `-e-<10 hex>`, calculado sobre o slug completo. A regra vale tanto para `idPara` quanto para
o caminho de desambiguação de `idsUnicos`; IDs que já cabem permanecem byte a byte iguais e a
guarda de unicidade continua sendo a última barreira.

A regressão reproduz as duas origens medidas nesta oportunidade, exige a marca de elisão,
recusa hífen terminal, confere o teto de 54 caracteres e mantém um ID curto inalterado. Os
arquivos antigos da outbox de `T-040` não foram reescritos: `tarefa.md` registra a tarefa como
`cancelada`, e alterar a fotografia histórica apagaria justamente a evidência do defeito.
