---
id: Z-098
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: montar-contexto.js
origem: T-231 (proposta 2 do executor cientifico-T231-s1, confirmada por critico-T231-s1)
ator_fechamento: zelador-2026-10-12-s1
op: OP-908
criado_em: 2026-10-11
atualizado_em: 2026-10-12
---

# Z-098 — porta nascido no repositorio de montar-contexto.js aceita fonte externa sem cabecalho em qualquer diretorio

## O que esta errado

`research/ferramentas/montar-contexto.js:377` (`nascidoNoRepositorio`, chamada em l.424) aceita como fonte de bundle qualquer arquivo fora das raízes proibidas e do ledger, sem exigir cabeçalho, sidecar nem histórico, e foi por essa porta que `fontes-t225/` entrou com 50 arquivos sem cabeçalho (OP-881). O `validar.js` candidato de T-231 só reprova depois, e só para diretório de primeiro nível com nome `fontes-tNNN` (case-sensitive: `fontes-T232/` e `fontes-externas-t232/` continuam invisíveis, medido por critico-T231-s1 em cópia no scratchpad).

## O menor conserto

Na porta `nascidoNoRepositorio`, recusar arquivo que não tenha front matter, bloco `research-meta` ou sidecar `<arquivo>.meta.md` (mesma regra que o candidato de T-231 aplica a `fontes-tNNN/`), ou restringir a porta à superfície que `FONTES-E-ESCRITA.md` vier a nomear (OP-898). Mexe em ferramenta do fluxo: passa por tarefa e parecer.
