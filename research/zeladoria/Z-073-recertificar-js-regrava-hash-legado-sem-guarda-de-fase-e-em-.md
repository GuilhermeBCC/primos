---
id: Z-073
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: recertificar.js
origem: T-136 (RES-T-136 secao 3.3; proposta 2 de PROP-T-136, confirmada por agente-2)
ator_fechamento: agente-3
criado_em: 2026-09-11
atualizado_em: 2026-09-11
---

# Z-073 — recertificar.js regrava hash_legado sem guarda de fase, e em migrada isso troca o que o digest certifica

## O que esta errado

`research/ferramentas/recertificar.js`:54-67 (`afetadas`) e :103-111 (`recertificar`) regravam
`hash_legado` de toda linha de `propriedade.md` cuja origem e o arquivo editado, sem ler a fase:
`porFase` e calculado e nunca usado como guarda. As 89 linhas de origem
`fontes-legadas/brain/REGISTRY.md` dividem um digest de arquivo inteiro; quando uma delas estiver
em `migrada`, a proxima edicao do `REGISTRY` por causa de outro claim regrava o digest da entidade
migrada, e o portao de `propriedade.js`:137-141 passa a conferir o arquivo de hoje contra um
ledger mantido igual a ele por construcao — nao os bytes que foram migrados. Zero linhas em
`migrada` hoje (RES-T-136 secao 1), entao nada quebrou: e ramo de estado futuro. Conferido por
agente-2 no `recertificar.js` vivo, identico ao congelado no bundle de T-136.

## O menor conserto

`recertificar` recusar (ou pular e contar) linha em `migrada`, e dizer no retorno quantas pulou.
Se nao couber num ato — por exemplo, se a decisao for que `migrada` precisa de outra forma de
recertificar —, promova com `--op`.
