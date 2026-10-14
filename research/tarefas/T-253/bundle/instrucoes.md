---
id: bundle:c8d5fbc3-c62d-46db-99a7-ed18a4cea448:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:c8d5fbc3-c62d-46db-99a7-ed18a4cea448
---

# Instrucoes

Montagem por cientifico-T253-s1 (etapa 0): re-medicao computacional, sem afirmacao de novidade matematica; portao de precedencia nao se aplica. Todos os .cpp declarados nesta tabela antes do primeiro build (OP-921). Scratch em tmpdir. Pre-registrar antes de compilar. Medir carga (OP-440). Proposta pelo executor de T-252, confirmada por critico-T252-s1. Motivo declarado: T-252 mostrou que as replicas LEG de T-245/T-250 sao correlacionadas; o p95 de T-245 precisa ser recalculado sem esse defeito (a 10^7 o piloto de T-252 ja indica mu(v2) abaixo do p95 de FIX, M=400, nao e resultado de T-245) CRITERIO DE MORTE: falha se mu(v2) em alguma escala ficar acima do p95 tipo 7 de FIX com M>=1000 NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
