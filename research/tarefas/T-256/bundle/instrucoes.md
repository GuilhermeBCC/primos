---
id: bundle:7d7e494f-0955-4d91-b0bd-dd31e799c5e3:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:7d7e494f-0955-4d91-b0bd-dd31e799c5e3
---

# Instrucoes

Ordem direta do dono (Guilherme): 'continue' com OP-932, OP-928, OP-899 (2026-10-14). Origem: OP-928. Base: T-248 (psiE original e v2; θ v2 com R² baixo), T-252 (nulo FIX), RC-T-248. Pré-registro com sha256 antes de rodar; manifesto com origem_estado de todos os .cpp antes do primeiro build (OP-921). Linguagem: 'compatível/incompatível com o nulo', sem afirmar nada sobre GRH. Scratch em tmpdir; g++; sem python.

Montagem por cientifico-T256-s1 (etapa 0): re-medicao computacional (nulo de sinais), nao afirma novidade matematica; portao de precedencia nao se aplica. Entrega: theta_S1, theta_psiE, theta_S3 de compute_ap_fast_v2 dentro de m2_ec_psiE (main reproduzido bit a bit no driver de snapshots) contra nulo FIX (M>=1000) a 10^7 e 10^8; controle positivo: seed 0 (sinais reais de v2) reproduz resumo.tsv de T-248 (v2). Linguagem: compativel/incompativel com o nulo; nada sobre GRH. Todos os .cpp acima estao declarados antes do primeiro build (OP-921). Declarar carga e tempo (OP-440). Afirmacao sobre repositorio nomeia o comando (AGENTS.md 2.10); grep -i -F proibido.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
