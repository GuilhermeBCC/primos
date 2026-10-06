---
id: T-193
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-193
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: a tarefa falha se (1) algum dos quatro artefatos nomeados (legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md; legacy/brain/codigo/shared/algoritmos/em_validacao_3/entropia_salto_quadratico.js; legacy/brain/objetivos/obj_5_fisica_termodinamica/README.md; legacy/brain/objetivos/obj_5_fisica_termodinamica/analises/horizonte_eventos_primos.md) nao sair por git show 329f324e^:<caminho> com o sha256 do blob registrado na entrega; (2) a entrega propuser valor de rigor ou modo_sustentacao para C-083 ou C-044 sem citar linha do artefato recuperado que o sustenta; (3) a entrega escrever em legacy/, obsidian/, fontes-legadas/ ou research/evidencias/, ou restaurar arquivo no working tree. Se os artefatos existirem e ainda assim nao decidirem os campos, a entrega registra por campo o que falta, e isso e desfecho valido, nao morte
criado_em: 2026-09-23T19:04:59.317Z
atualizado_em: 2026-10-06T21:02:24.981Z
---

# T-193 — derivar rigor e modo_sustentacao de C-083 e C-044 a partir dos artefatos no historico git (OP-742)

## Objetivo

Ler por git show 329f324e^ os quatro artefatos que T-160 declarou inexistentes e, com eles, propor rigor e modo_sustentacao de C-083 e C-044 com a linha que sustenta cada valor, ou declarar por campo que o artefato nao decide (OP-742).

## Instrucoes

Origem research/oportunidades/OP-742-busca-de-existencia-de-artefato-em-t-160-varre-so-o-working-.md (defeito, achado em RC-T-160; OP-743 foi encerrada como duplicata dela e transferiu o escopo). Triada e aceita por planejador-g1 em 2026-09-23; respostas na secao Decisao da OP. CONTEXTO. T-160 (estado falhou) declarou C-083 e C-044 sem evidencia localizavel porque buscou so no working tree. O planejador conferiu em 2026-09-23: git show 329f324e^:legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md | wc -l devolve 212; git ls-tree -r --name-only 329f324e^ lista os tres artefatos de C-044 nos caminhos do criterio de morte. T-127 (bloqueada) e a tarefa que precisa desses dois campos. O QUE FAZER. (1) Ler os quatro artefatos so por git show, sem gravar copia no working tree; registrar para cada um o commit, o caminho, o numero de linhas e o sha256 do conteudo. (2) Para C-083 e C-044, propor rigor e modo_sustentacao com a linha do artefato que sustenta cada valor, no mesmo formato de campo que T-127 usa; onde o artefato nao decidir, dizer o que falta. (3) Entregar em outbox/resultado.md, com os comandos. NAO FACA. Nao restaurar arquivo do git para o working tree nem para fontes-legadas/ (decisao de destino citavel fica fora deste escopo; se for necessaria, registrar oportunidade). Nao editar research/evidencias/, REGISTRY, propriedade.md nem T-127. Nao alterar ferramenta de busca nem norma para passar a olhar git history: a parte estrutural de OP-742 fica fora desta tarefa. Nao promover claim nem classificar no canonico: a proposta de campo e insumo para T-127. Nao usar grep -i -F junto. CRITERIO DE MORTE: a tarefa falha se (1) algum dos quatro artefatos nomeados (legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md; legacy/brain/codigo/shared/algoritmos/em_validacao_3/entropia_salto_quadratico.js; legacy/brain/objetivos/obj_5_fisica_termodinamica/README.md; legacy/brain/objetivos/obj_5_fisica_termodinamica/analises/horizonte_eventos_primos.md) nao sair por git show 329f324e^:<caminho> com o sha256 do blob registrado na entrega; (2) a entrega propuser valor de rigor ou modo_sustentacao para C-083 ou C-044 sem citar linha do artefato recuperado que o sustenta; (3) a entrega escrever em legacy/, obsidian/, fontes-legadas/ ou research/evidencias/, ou restaurar arquivo no working tree. Se os artefatos existirem e ainda assim nao decidirem os campos, a entrega registra por campo o que falta, e isso e desfecho valido, nao morte Criterio de aceitacao: os dois claims tem cada campo proposto com linha citada ou declarado nao decidivel com o motivo, e a entrega declara o que mediu, o que nao mediu e o limite do que afirma.
