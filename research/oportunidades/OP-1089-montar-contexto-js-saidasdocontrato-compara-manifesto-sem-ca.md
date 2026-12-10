---
id: OP-1089
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: zeladoria Z-108 (rodada sub-orq1210-d)
papel_alvo: planejador
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# OP-1089 — montar-contexto.js saidasDoContrato: compara manifesto sem caixa e libera nome reservado do Windows ou nome que o contrato manda nao entregar (Z-108)

## Oportunidade

`saidasDoContrato` em `montar-contexto.js:702` compara `MANIFESTO.md` sem ignorar caixa e pode liberar nome que o contrato manda nao entregar ou nome reservado do Windows; comparar sem caixa e recusar `con`, `nul`, `prn`, `aux`, `com1..9`, `lpt1..9` e nomes iniciados por ponto fecha a guarda.

## Por que vale

Guarda mal escrita, sem efeito medido pelo critico de T-305 (escrita fica em `<tarefa>/outbox/`); em NTFS `RESULTADO.md` e `resultado.md` sao o mesmo arquivo.

## Custo estimado

Pequeno: uma funcao e um teste por ataque, no estilo de `ataque1.js` de RC-T-305. Nao toca validar.js nem norma.

## Critério de morte

Um teste por ataque ainda libera o nome, ou o conserto recusa nome legitimo de saida de contrato.

## Busca de duplicata

Zeladoria: nenhuma OP cita Z-108 (grep -l em research/oportunidades). Julgamento sobre o conserto e do planejador.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
