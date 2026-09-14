---
id: T-144
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-144
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: se a decisao for recuperar do git, a tarefa falha se algum arquivo recuperado nao bater com o digest que o registro declarava, porque ai o que se recupera nao e o que foi citado; se a decisao for nao recuperar, a tarefa entrega isso escrito e as celulas de Evidencia afetadas passam a dizer que o artefato vive so no historico — e isso e desfecho legitimo, nao fracasso.
criado_em: 2026-09-01T00:52:25.839Z
atualizado_em: 2026-09-14T22:58:58.263Z
---

# T-144 — decidir o destino dos artefatos de codigo que sairam com legacy e nao estao em fontes-legadas

## Objetivo

os scripts e fontes citados como evidencia por dezenas de claims — auditoria_r_crivo.cpp, np_cm_transition.cpp, complexity_analysis.js, termometro_m2.cpp, frente_a_nicolas.cpp entre outros — nao estao na arvore de trabalho; fontes-legadas tem 1 arquivo de codigo porque preservou as 547 ORIGENS DECLARADAS, que sao documentos, e o codigo nunca esteve declarado no manifesto.

## Instrucoes

Proposta pelo executor de T-139, confirmada por agente-3. Motivo declarado: T-139 mediu que 60 dos 80 claims tem forma executavel e so 5 tem artefato em disco. Nao e falta de claim avaliavel: e falta de dado. Enquanto isso nao for decidido, qualquer linguagem de asercao avalia 5 claims. E ha um agravante de conduta: em 21/ago eu nomeei np_cm_transition.cpp na celula de C-020 e recompilei auditoria_r_crivo.cpp para fechar RC-C-043, declarando os dois regeneraveis; em 26/ago os dois sairam. Tipo: defeito, classe passivo-cientifico. CRITERIO DE MORTE: se a decisao for recuperar do git, a tarefa falha se algum arquivo recuperado nao bater com o digest que o registro declarava, porque ai o que se recupera nao e o que foi citado; se a decisao for nao recuperar, a tarefa entrega isso escrito e as celulas de Evidencia afetadas passam a dizer que o artefato vive so no historico — e isso e desfecho legitimo, nao fracasso. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
