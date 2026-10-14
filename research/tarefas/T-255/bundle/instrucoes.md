---
id: bundle:8fb6b7d4-3bb3-4684-a2c2-204d7bdaa053:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:8fb6b7d4-3bb3-4684-a2c2-204d7bdaa053
---

# Instrucoes

Ordem direta do dono (Guilherme): 'continue' com OP-932, OP-928, OP-899 (2026-10-14). Origem: OP-932. Base: T-245, T-252 (nulo FIX), T-253 (só mu), T-254. Pré-registro com sha256 antes de rodar; manifesto com origem_estado de todos os .cpp antes do primeiro build (OP-921). Scratch em tmpdir; g++; sem python.

Montagem por cientifico-T255-s1 (etapa 0): re-medicao computacional (theta_lin por replica no nulo FIX), sem afirmacao de novidade matematica; portao de precedencia nao se aplica. Todos os .cpp declarados nesta tabela antes do primeiro build (OP-921), com origem_estado. Scratch em tmpdir; g++; sem python. Pre-registrar (sha256 LF) antes de compilar. Medir carga (OP-440). O nulo FIX e re-executado com driver estendido (nulo-t252.inc + funcao de theta por replica); theta_lin do original e de v2 vem das tabelas de T-245 (4 casas impressas), nao sao re-medidos. Criterio de morte (tarefa.md): abandonar 'theta nao discrimina' se |theta_lin(orig)-theta_lin(v2)| > p95 de |theta_lin - mediana| do nulo FIX M>=1000 a 10^7 ou 10^8.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
