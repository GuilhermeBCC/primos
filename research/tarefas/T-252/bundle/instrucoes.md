---
id: bundle:bdb9d503-18e1-4505-8d21-a960bc482990:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:bdb9d503-18e1-4505-8d21-a960bc482990
---

# Instrucoes

Origem OP-927/OP-929/RC-T-250. Ler RC-T-250 e T-250/outbox/resultado.md. Pre-registrar criterio e intervalo do p95 antes da corrida. Medir carga (OP-440). Scratch em tmpdir. Nao reescrever o criterio de T-250: a falha dele permanece. Todos os .cpp declarados nesta tabela antes do primeiro build (OP-921). Montagem por cientifico-T252-s1 (etapa 0): re-medicao computacional, nao afirma novidade matematica; portao de precedencia nao se aplica. Hipotese de trabalho H1 (declarada, nao verificada na montagem; lendo nulo-main.inc): a semente sm_state=seed*G+12345 faz as replicas serem deslocamentos umas das outras do mesmo fluxo splitmix64, o que as correlaciona e explicaria sd < sigma_previsto e media deslocada; o executor deve testar H1 por medida, nao por leitura.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
