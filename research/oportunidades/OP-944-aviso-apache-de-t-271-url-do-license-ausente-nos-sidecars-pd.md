---
id: OP-944
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-271
criado_em: 2026-10-26
atualizado_em: 2026-10-26
---

# OP-944 — Aviso Apache de T-271: URL do LICENSE ausente nos sidecars, 'PDFs nao reabertos' ausente, e sidecars de comparator/lean-docs ainda dizem LICENSE nao baixado

## Oportunidade

Os 10 sidecars de fontes-t225/openai-math/integral/ remetem ao LICENSE so por wikilink e sha256 para fontes-t271/ (sem URL), o aviso nao diz que os PDFs nao foram reabertos, e os sidecars de comparator/ e lean-docs/ em fontes-t225 ainda dizem LICENSE nao baixado (grep -l "nao foi baixado" fontes-t225 --include=*.md lista ao menos 10 em comparator/).

## Por que vale

Aviso Apache 4(a) autossuficiente se fontes-t225/ for levado sem fontes-t271/; premissa velha removida. Origem: menores 1 e 2 de RC-T-271 e residual de OP-943. Sem remoto hoje, risco so no primeiro push.

## Custo estimado

Pequeno: uma linha por sidecar; cada edicao exige entrada de historico.

## Critério de morte

Falha se o grep acima ja der 0 nos comparator/lean-docs, ou se a decisao do dono for retirar os integrais.

## Busca de duplicata

OP-897 e OP-943 encerradas por integrador-T271-s1; nenhuma outra aberta sobre o tema [relato: nao conferido por busca].

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
