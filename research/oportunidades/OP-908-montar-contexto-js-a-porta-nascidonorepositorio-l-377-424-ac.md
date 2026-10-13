---
id: OP-908
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: Z-098 (T-231, OP-881); zelador-2026-10-12-s1 promoveu por tocar montar-contexto.js, que T-237 pode remontar
papel_alvo: agente-cientifico
criado_em: 2026-10-12
atualizado_em: 2026-10-13
---

# OP-908 — montar-contexto.js: a porta nascidoNoRepositorio (l.377/424) aceita fonte externa sem cabecalho, sidecar nem historico em qualquer diretorio

## Oportunidade

`research/ferramentas/montar-contexto.js:377` (`nascidoNoRepositorio`, chamada em l.424) aceita como fonte de bundle qualquer arquivo fora das raizes proibidas e do ledger, sem exigir front matter, bloco `research-meta` nem sidecar `.meta.md`; recusar o arquivo sem cabecalho (ou restringir a porta a superficie que FONTES-E-ESCRITA.md nomear, OP-898) fecha o caminho por onde `fontes-t225/` entrou com 50 arquivos sem cabecalho (OP-881).

## Por que vale

Fonte sem cabecalho entra no bundle congelado e so e reprovada depois, e so para `fontes-tNNN` (case-sensitive; `fontes-T232/` e `fontes-externas-t232/` seguem invisiveis, medido por critico-T231-s1). Origem: Z-098. O zelador nao resolveu porque o conserto muda o que o bundle aceita e T-237 pode remontar bundle agora; a regra tambem pode tocar o que FONTES-E-ESCRITA.md declara (OP-898).

## Custo estimado

Uma rodada: guarda na porta, teste com fonte com e sem cabecalho, e conferencia de que os bundles congelados existentes (montar-contexto plan/verify) continuam verificando. Cara por exigir decidir se a recusa vale para bundles ja pinados.

## Critério de morte

Morre se, medido em copia, `npm run research:validate` ja reprova toda fonte sem cabecalho em qualquer diretorio (nao so `fontes-tNNN`) antes do congelamento, tornando a guarda na porta redundante.

## Busca de duplicata

Origem Z-098 (fila de zeladoria) e OP-881/OP-898 citadas no proprio item; nao varri outras OPs com motor controlado, entao nao afirmo ausencia de duplicata alem dessas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
