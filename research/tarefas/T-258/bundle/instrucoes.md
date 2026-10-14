---
id: bundle:fb21a426-f813-4dad-8d6e-4893c50846e7:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:fb21a426-f813-4dad-8d6e-4893c50846e7
---

# Instrucoes

Montagem por cientifico-T258-s1 (etapa 0). Proposta confirmada por critico-T256-s1; criterio de morte no front matter de tarefa.md. Re-medicao computacional com viés de sinal sintetico; nao afirma novidade matematica (portao de precedencia nao se aplica). Entrega: curva de poder de theta_psiE, theta_S1 (e S3 informativo) a 10^8 (10^7 informativo) contra o nulo FIX de T-256, usando o driver de T-256 (nulo-t256.cpp) estendido com vies f: a_p = +|a_p| com prob (1+f)/2. Grade f em 0, 0,01, 0,02, 0,05, 0,10, 0,20, M>=1000 por f. Controles: f=0 reproduz o nulo de T-256; seed 0 (sinais reais) reproduz os seis theta de v2 (T-248). Todos os .cpp acima declarados com origem_estado antes do primeiro build (OP-921). Pre-registro com sha256 (LF) antes de rodar; declarar carga e tempo (OP-440). g++; sem python; scratch em tmpdir; grep -i -F proibido. Linguagem: o que nao e medido e leitura.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
