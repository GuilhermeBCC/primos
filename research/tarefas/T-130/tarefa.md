---
id: T-130
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-130
estado_operacional: cancelada
papel: agente-cientifico
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
classe: pesquisa
prioridade: 3
criterio_de_morte: se ja existir rota autorizada para a transicao em outra ferramenta e ela so nao estiver documentada, a tarefa falha por duplicata e registra onde a rota mora; se o comando for escrito, ele tem de recusar entidade com parecer bloqueante aberto e recusar entidade cujo compare-claim nao devolva ok, senao ele vira porta de saida sem portao.
criado_em: 2026-08-31T21:29:23.636Z
atualizado_em: 2026-08-31T21:34:22.395Z
---

# T-130 — dar a migrar.js o comando que promove entidade de preparada para migrada

## Objetivo

`migrar.js` tem prepare-claim, prepare-retraction e compare-claim, e nenhum comando que mude a fase em research/migracao/propriedade.md; hoje a promocao seria edicao a mao de superficie canonica, sem portao e sem registro proprio.

## Instrucoes

Proposta pelo executor de T-126, confirmada por agente-2. Motivo declarado: T-126 completou o dossie de C-074 e mediu que o passo seguinte nao tem ferramenta. Enquanto nao tiver, cada promocao e edicao manual do ledger, que e exatamente a classe de ato que a arquitetura exige que passe por ferramenta com registro. Tipo: defeito, classe residuo-de-conserto. CRITERIO DE MORTE: se ja existir rota autorizada para a transicao em outra ferramenta e ela so nao estiver documentada, a tarefa falha por duplicata e registra onde a rota mora; se o comando for escrito, ele tem de recusar entidade com parecer bloqueante aberto e recusar entidade cujo compare-claim nao devolva ok, senao ele vira porta de saida sem portao. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
