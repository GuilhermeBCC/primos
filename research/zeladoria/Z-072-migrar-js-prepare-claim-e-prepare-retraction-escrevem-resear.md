---
id: Z-072
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/migrar.js
origem: T-132 montagem, agente-3, 2026-09-11
ator_fechamento: agente-2
criado_em: 2026-09-11
atualizado_em: 2026-09-11
---

# Z-072 — migrar.js prepare-claim e prepare-retraction escrevem research/migracao/propriedade.md sem appendHistory: desde cbb821fd (2026-09-06, 5 linhas C-043/C-092/C-093/C-094/C-112) validar.js avisa que propriedade.md mudou fora do protocolo

## O que esta errado

`research/ferramentas/migrar.js:113` (`prepareClaim`) e `:233` (`prepareRetraction`) gravam
`research/migracao/propriedade.md` por `atomicWrite` e nao chamam `appendHistory`; so `promote`
(`:340`) chama. Medido em 2026-09-11: `node research/ferramentas/validar.js` passa com o aviso
`research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada
do historico`. A ultima entrada de `propriedade.log.md` e a #36 (2026-08-31); o commit
`cbb821fd` (2026-09-06 11:16) inseriu 5 linhas `preparada` (`C-043`, `C-092`, `C-093`, `C-094`,
`C-112`, carimbos 11:14:57-58) sem entrada de historico nenhuma.

## O menor conserto

Chamar `appendHistory(ownershipPath, { motivo, tipo: "extensao", papel, origem: "migrar.js
prepare-claim <ID>" })` logo depois dos dois `atomicWrite` (mesmo padrao de `:339-347`, sem
desfazer a escrita se o historico falhar), e registrar uma entrada de correcao em
`propriedade.log.md` para as 5 linhas de 2026-09-06, para o digest voltar a bater. Distinto de
`OP-709` (predicado da guarda de `promote`) e de `OP-531` (qual papel promove).
