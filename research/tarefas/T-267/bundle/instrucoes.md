---
id: bundle:917adfaa-ebf3-4506-8b20-f1aaaef4e377:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:917adfaa-ebf3-4506-8b20-f1aaaef4e377
---

# Instrucoes

Proposta pelo executor de T-264, confirmada por critico-T264-s1. Motivo declarado: em T-264 o criterio de theta teria detectado a cadeia em no maximo 7,05% das replicas ate rho=0,60 (nominal 5%; blocos PODER K1 e PODER K2 de tabelas/stats_t264.txt): o expoente e cego a mudanca de variancia que uma cadeia simetrica produz; sem outra estatistica o 'compativel com o nulo' de T-256 nao diz nada sobre dependencia entre primos vizinhos CRITERIO DE MORTE: abandonada a leitura 'uma estatistica de nivel enxerga a cadeia que theta nao enxerga' se, em K1 com rho=0,30 e a 10^8, a fracao de deteccao da razao for menor que 0,20 (M>=1000; nivel nominal 0,05), medida em outbox/tabelas NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Montagem por cientifico-T267-s1 (etapa 0). Entrega: curva de poder da razao R = S1_final/sqrt(sum a_p^2) (|a_p| de v2 a 10^8; R a 10^7 informativo) contra K1 e K2 no nulo FIX de T-256, driver nulo-t267.cpp derivado de nulo-t264.cpp (mesmo gerador de sinais, bit a bit). Controles: S1_FINAL_REAL e S1final_media de T-264 reproduzidos; variancia medida de R contra a variancia exata da cadeia; G3 com o SE de cadeia pre-registrado (RC-T-264 achado 1). Os .cpp acima declarados com origem_estado antes do primeiro build (OP-921). Pre-registro com sha256 (LF) antes de rodar; declarar carga e tempo (OP-440). g++; sem python; scratch em tmpdir; grep com -i e -F juntos proibido. Linguagem: o que nao e medido e leitura; poder dentro de modelos sinteticos, nunca exclusao. Nao afirma novidade matematica (portao de precedencia nao se aplica).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
