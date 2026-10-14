---
id: bundle:c6b11345-aad0-4b23-9bca-ab7e9cdc8610:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:c6b11345-aad0-4b23-9bca-ab7e9cdc8610
---

# Instrucoes

Ordem direta do dono (Guilherme): 'continue' com as OPs de pesquisa 925, 926, 927 (2026-10-13). Origem: OP-927 (ler inteira). Base: T-245, RC-T-245, T-239, T-248. Medir custo antes (T-245 levou ~220-340 s a 10^8; 10^9 ~10x): planeje a execução com run_in_background e espere; declare carga da máquina (OP-440). Pré-registrar antes; manifesto com origem_estado dos .cpp antes do primeiro build (OP-921). Scratch em tmpdir.

Montagem por cientifico-T250-s1 (2026-10-13, etapa 0): re-medicao computacional (logdetrend original x v2 a 10^9, nulo de seeds). Todos os .cpp declarados acima antes do primeiro build (OP-921); compute-ap-sucessor.cpp com origem_estado=falhou (T-239). Nao afirma novidade matematica; portao de precedencia nao se aplica.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
