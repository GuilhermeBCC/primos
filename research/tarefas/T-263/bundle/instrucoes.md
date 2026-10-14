---
id: bundle:cf350558-1627-42f2-be2c-a65c2bd16d57:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:cf350558-1627-42f2-be2c-a65c2bd16d57
---

# Instrucoes

Proposta pelo executor de T-259, confirmada por critico-T259-s1. Motivo declarado: T-259 mostra que o original esta fora do nulo simetrico, mas esse nulo destroi o vies de sinal (a_p>0: 1440485, a_p<0: 953387 [relato: tabelas/out_nulo.txt, linha G1b]), entao nao separa 'vies de sinal' de 'estrutura de sinal / erro de magnitude'; o nulo com vies faz essa separacao CRITERIO DE MORTE: a leitura 'o vies medio de sinal de a_p do original explica o theta publicado' e abandonada se theta_psiE do original a 10^8 (1.5001) cair fora de [p2,5;p97,5] desse nulo com vies (fonte: tabelas da outbox) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Montagem por cientifico-T263-s1 (etapa 0): re-medicao computacional (nulo de sinais com vies P(+)=pos/(pos+neg) do original, |a_p| e zeros do original preservados), M>=1000; nao afirma novidade matematica; portao de precedencia nao se aplica. Controle positivo: seed 0 reproduz resumo.tsv de T-248. Linguagem: compativel/incompativel com o nulo; nada sobre GRH; nao promover claim. Todos os .cpp declarados antes do primeiro build (OP-921). Declarar carga e tempo (OP-440). Afirmacao sobre repositorio nomeia o comando (AGENTS.md 2.10); grep -i -F proibido. Pre-registro com sha256 antes de rodar. Se o criterio de morte disparar, entregar em resultado_entregue e deixar o revisor-critico praticar a transicao terminal. Na entrega, responder: a estrutura abstrata aplica-se a outra frente? sim/nao.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
