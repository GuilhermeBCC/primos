---
id: bundle:2f12bb7f-284b-43ee-ba2e-c10914848e07:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:2f12bb7f-284b-43ee-ba2e-c10914848e07
---

# Instrucoes

Proposta pelo executor de T-263, confirmada por critico-T263-s1. Motivo declarado: T-263 anomalia 2: S1 final real esta a 59.9 sd do nulo por contagem (z), enquanto P_w=0.6241 > P_cnt=0.6017; isso e estrutura sinal-modulo que o nulo de contagem e o theta nao veem CRITERIO DE MORTE: a leitura 'o nivel da soma bruta de S1 (4760770089) exige modulo maior nos a_p positivos' e abandonada se a razao Σ_{a>0}|a|/Σ_{a<0}|a| do original cair dentro de [p2,5;p97,5] da distribuicao por permutacao (fonte: tabelas da outbox) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Montagem por cientifico-T266-s1 (etapa 0): re-medicao computacional sobre os a_p do psiE ORIGINAL (compute_ap_fast com defeito) a 10^8, regenerados pelo modo ap de nulo-t263.cpp (verbatim de T-263). Teste de permutacao: rotulos de sinal permutados entre os a_p != 0 (contagem de positivos fixa), estatistica R = soma_{a>0}|a| / soma_{a<0}|a|, M>=1000. Controle positivo: contagens pos/neg regeneradas (1440485 / 953387) e S1 final (4760770089), soma|a| (1.918305e10) de T-263. Nao afirma novidade matematica; portao de precedencia nao se aplica. v2 (a_p corretos) fora do bundle: a tarefa mede o ORIGINAL e nao pede comparacao. Mecanismo do defeito (guarda que nunca testa -c[0], T-249) so entra como hipotese declarada, nunca como fato medido aqui. Todos os .cpp declarados antes do primeiro build (OP-921). Declarar carga e tempo (OP-440). Afirmacao sobre repositorio nomeia o comando (AGENTS.md 2.10); grep -i -F proibido. Pre-registro com sha256 antes de rodar. Se o criterio de morte disparar, entregar em resultado_entregue e deixar o revisor-critico praticar a transicao terminal. Na entrega, responder: a estrutura abstrata aplica-se a outra frente? sim/nao.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
