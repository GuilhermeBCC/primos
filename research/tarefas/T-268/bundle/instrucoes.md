---
id: bundle:588e2b0c-fae4-493b-95c5-8ae40118e71a:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:588e2b0c-fae4-493b-95c5-8ae40118e71a
---

# Instrucoes

Origem: OP-941. Montagem por cientifico-T268-s1 (etapa 0). Medir, a 1e8, f+(x) (fracao de a_p>0 entre a_p!=0) em faixas de x=|a_p|/(2 sqrt p) de largura 0,01 (100 faixas; 10 faixas de 0,1 por soma) para o a_p do psiE ORIGINAL (m2_ec_psiE.cpp verbatim, regenerado pelo modo ap de nulo-t263.cpp) e para o de v2 (compute_ap_fast_sucessor de m2_ec_fast_v2.cpp), e contar primo a primo as discordancias por tipo (sinal trocado, zero no lugar de valor, valor diferente, e v2 zero onde o original tem valor) com matriz de classes de a_p pelos seis candidatos +-(2s+t), +-(s+2t), +-(t-s) com (s,t) de cornacchia_v2. Previsao algebrica de RC-T-266 pre-registrada com sha256 ANTES de qualquer compilacao e corrida. Atribuicao causal so se a contagem primo a primo sustentar; caso contrario, compatibilidade. T-249 (out_comp_8: 486650 divergencias, 6 nao nulas, 3 com sinal trocado entre original e v2) ja foi lido na montagem: e dado previo e o pre-registro o declara. CRITERIO DE MORTE (front matter da tarefa, aplicado como escrito). Todos os .cpp (m2_ec_psiE.cpp, m2_ec_fast_v2.cpp, nulo-t263.cpp) declarados antes do primeiro build (OP-921). Declarar carga e tempo (OP-440). Afirmacao sobre repositorio nomeia o comando (AGENTS.md 2.10); grep -i -F proibido. Nao afirma novidade matematica; portao de precedencia nao se aplica (a OP-941 registra a busca de duplicata). Nao promover claim. Na entrega, responder se a estrutura abstrata se aplica a outra frente (sim/nao).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
