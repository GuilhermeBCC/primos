---
id: bundle:6a5f832e-af18-4cb9-b3ec-5d2957cbe456:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:6a5f832e-af18-4cb9-b3ec-5d2957cbe456
---

# Instrucoes

Proposta pelo executor de T-256, confirmada por critico-T256-s1. Motivo declarado: T-256 mostra que os theta de v2 cabem num nulo de soma de media zero; falta o mesmo teste para o original, que e o numero que o documento publicou (psi_E 1.500 vs p97,5 do nulo de v2 a 10^8 [relato: tabelas/stats_t256.txt, linha FIX 10^8 theta_psiE], mas |a_p| do original e outro: nao comparavel sem medir) CRITERIO DE MORTE: a leitura 'o theta 1,500 publicado e efeito de a_p com sinal/magnitude defeituosos, nao de soma de media zero' e abandonada se theta_psiE do original a 10^8 (1.5001 em T-248 resumo.tsv) cair dentro de [p2,5;p97,5] do nulo do original (fonte: tabelas da outbox) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Montagem por cientifico-T259-s1 (etapa 0): re-medicao computacional (nulo de sinais), nao afirma novidade matematica; portao de precedencia nao se aplica. Entrega: theta_S1, theta_psiE, theta_S3 do psiE ORIGINAL (compute_ap_fast de m2_ec_psiE.cpp, sem v2) a 10^7 e 10^8 contra nulo FIX (sinais sorteados, |a_p| do original preservado, incluindo os zeros: ~50% inertes + sentinela de falha) M>=1000; controle positivo: seed 0 reproduz resumo.tsv de T-248 (orig). Pergunta: o theta publicado (1.423, 1.500, 0.918) vem da censura/sinal defeituoso (fora do nulo) ou e compativel com acaso? Linguagem: compativel/incompativel com o nulo; nada sobre GRH; nao promover claim. Todos os .cpp acima declarados antes do primeiro build (OP-921). Declarar carga e tempo (OP-440). Afirmacao sobre repositorio nomeia o comando (AGENTS.md 2.10); grep -i -F proibido. Pre-registro com sha256 antes de rodar.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
