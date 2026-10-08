---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-08T12:43:46.754Z
atualizado_em: 2026-10-08T12:43:46.754Z
id: c086fcfe-7e79-439e-8f48-3c297e000b17
evento_id: c086fcfe-7e79-439e-8f48-3c297e000b17
tarefa_id: T-204
sequencia: 6
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-08T12:43:46.754Z
hash_anterior: 9c888bd4ea3deff5f9a1fc097006d08ac3feb189583d84fa9db7a14e2fab462f
hash: dab2f3642fe97b83f36cb13f91c3aa46315a70b43429e256f39c12645afe199f
estado_anterior: bloqueada
estado_destino: contexto_pendente
motivo: Diretor (agente-1) reabre T-204: a causa (OP-789, aceita, parte 1) esta na montagem, nao fora dela. Conferido por comando: busca-literal.js linha 508 ainda lanca CORPUS_VAZIO sem nomear a raiz (grep -a -n) e sem commit desde 2026-09-24 (git log), entao OP-770 segue viva (em_tarefa); os tres arquivos existem (ls); a copia de T-188 tem o mesmo sha256 da viva (sha256sum 31ed901c). parseMarkdownFile de metadata.js le os ids de cabecalho research.ferramenta.rg-em-lotes.v1, research.ferramentas.busca-literal e EVD-A-BRAIN-C-074, que researchFrameworkSource aceita para caminho em research/. Remontagem: usar esses ids nas tres linhas de Arquivos (ou move-las para Exclusoes com motivo) e so assinar contexto_pronto com Referencias nao resolvidas vazia na prova-contexto.md. Nova entrega: a mesma de tarefa.md, sem mudanca de escopo. A parte 2 de OP-789 (porta de contexto_pronto) fica fora desta tarefa, com o sucessor de T-203 (bloqueada por OP-791).
ator: agente-1
---

# Evento 000006 — tarefa.transicao

## Motivo

Diretor (agente-1) reabre T-204: a causa (OP-789, aceita, parte 1) esta na montagem, nao fora dela. Conferido por comando: busca-literal.js linha 508 ainda lanca CORPUS_VAZIO sem nomear a raiz (grep -a -n) e sem commit desde 2026-09-24 (git log), entao OP-770 segue viva (em_tarefa); os tres arquivos existem (ls); a copia de T-188 tem o mesmo sha256 da viva (sha256sum 31ed901c). parseMarkdownFile de metadata.js le os ids de cabecalho research.ferramenta.rg-em-lotes.v1, research.ferramentas.busca-literal e EVD-A-BRAIN-C-074, que researchFrameworkSource aceita para caminho em research/. Remontagem: usar esses ids nas tres linhas de Arquivos (ou move-las para Exclusoes com motivo) e so assinar contexto_pronto com Referencias nao resolvidas vazia na prova-contexto.md. Nova entrega: a mesma de tarefa.md, sem mudanca de escopo. A parte 2 de OP-789 (porta de contexto_pronto) fica fora desta tarefa, com o sucessor de T-203 (bloqueada por OP-791).
