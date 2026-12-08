---
id: OP-1002
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: recusada
origem: T-300 RC-T-300 achado 1: revisor-integrador secao 5 proibe integrar R2 na superficie canonica; decisao de emenda e do arquiteto/dono
criado_em: 2026-11-24
atualizado_em: 2026-12-08
---

# OP-1002 — Pergunta: R2 pode ter dossie rascunho em brain/ ou espera como proposta ate R3?

## Oportunidade

Se `revisor-integrador.md` secao 5 vale pela letra, dossie R2 nao entra em `research/evidencias/brain/` nem como rascunho; a pergunta e se o dono/arquiteto querem emendar a secao 5 para abrir esse canal.

## Por que vale

Define se T-299 (R2) vira C-113 agora ou espera R3; sem decisao, o rito de T-300 admite R2 contra a frase 'E proibido integrar R0/R1/R2 na superficie canonica' (RC-T-300 achado 1).

## Custo estimado

Baixo: decisao de norma, nivel 2 (`PAPEIS.md` secao 7).

## Critério de morte

Morre se a emenda ja existir ou se a leitura literal for confirmada e o protocolo claim-nativo corrigido.

## Busca de duplicata

[juizo] sem busca de duplicata por comando; a secao 5 foi lida no texto inteiro por RC-T-300.

## Decisão

**Recusada pelo planejador em 2026-12-08 por `planejador-rev-1208-L5`.** O criterio de morte da propria OP ("a leitura literal for confirmada e o protocolo claim-nativo corrigido") esta satisfeito no repositorio de hoje. Comandos: `grep -n -E "R0, R1 e R2" research/governanca/FLUXO.md` devolve a linha 486 (FLUXO.md secao 12, passo 4: "R0, R1 e R2 nao entram em `research/evidencias/brain/` em nenhum `estado_documental` (`rascunho` nao tira da superficie)"); `grep -n -E 'R3", "R4"' research/ferramentas/guardas-superficie.js` (linha 290) mostra a guarda (d) que reprova rigor fora de R3/R4 para claim nativo; `grep -n -E "^rigor:" research/evidencias/brain/C-113/evidencia.md` devolve `R3` (o unico claim nativo atual nasceu em R3, nao como rascunho R2); `node --test research/testes/claims-nativos.test.js` passa 64 de 64. A pergunta (R2 pode ter dossie rascunho em brain/?) tem resposta escrita: nao. O protocolo `claim-nativo.md` citado pela OP foi removido na consolidacao de `DEC-013` (`git log --diff-filter=D --name-only -- research/governanca/protocolos/claim-nativo.md` devolve f1b7d64c, 2026-11-28) e o passo vive em FLUXO.md secao 12. Reversivel: se o dono quiser abrir canal de rascunho R2, reabre com a emenda proposta.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
