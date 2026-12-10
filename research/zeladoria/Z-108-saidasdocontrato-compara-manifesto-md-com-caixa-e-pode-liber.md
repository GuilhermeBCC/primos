---
id: Z-108
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: MANIFESTO.md
origem: T-305 RC-T-305 achados 1 e 2; integrador-t305
ator_fechamento: sub-orq1210-d
op: OP-1089
criado_em: 2026-11-27
atualizado_em: 2026-12-10
---

# Z-108 — saidasDoContrato compara MANIFESTO.md com caixa e pode liberar nome que o contrato manda nao entregar ou nome reservado do Windows

## O que esta errado

`research/ferramentas/montar-contexto.js:702` (`saidasDoContrato`, T-305) reserva `MANIFESTO.md` por `politica === "MANIFESTO.md"`, sensivel a caixa (RC-T-305 achado 1: `outbox/manifesto.md`, `outbox/Manifesto.MD` e `outbox/RESULTADO.md` entram como opcionais e `validateOutboxWrite` os permite; em NTFS `RESULTADO.md` e `resultado.md` sao o mesmo arquivo). E o contrato pode liberar a escrita de nome que ele mesmo manda nao entregar (`"Nao entregar prova.md."` -> `["prova.md"]`) e de nome reservado do Windows (`outbox/nul.md`, `outbox/.md`) (RC-T-305 achado 2). Efeito medido pelo critico: nenhum (a escrita fica em `<tarefa>/outbox/`, e o autor do contrato concede a permissao); e guarda mal escrita, nao caminho livre. Nota: o alvo de criacao foi roteado como `MANIFESTO.md` pela ferramenta; o arquivo a consertar e `montar-contexto.js`.

## O menor conserto

Comparar sem caixa (`politica.toLowerCase() === "manifesto.md"`), descartar nome que ja esta em `outbox` ou `saidasDoPapel` sem caixa, e recusar nome-base reservado do Windows (`con`, `nul`, `prn`, `aux`, `com1..9`, `lpt1..9`) e nome que comeca por `.`; um teste por ataque, no estilo de `ataque1.js` de RC-T-305. Nao toca `validar.js` nem norma.
