---
id: bundle:9832d173-8eae-45b9-88d3-30e5e55828df:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:9832d173-8eae-45b9-88d3-30e5e55828df
---

# Instrucoes

Proposta pelo executor de T-255, confirmada por critico-T255-s1. Motivo declarado: T-255 mede so a dispersao de theta sob nulo e compara com um unico delta (uma realizacao de orig e v2, 4 casas); delta <= p95D e ausencia de evidencia de discriminacao, nao medida de potencia. theta_lin subtrai mu*pi, entao a deriva linear deve ser quase invisivel a ele; isto e leitura do metodo, nao medida (cf. resultado.md de T-255 secao 8). CRITERIO DE MORTE: falha se, para mu_inj igual ao mu(original) de T-245, a fracao for acima de 5 por cento em alguma escala (theta discrimina a deriva) ou se, em todas as mu_inj da grade, a fracao ficar dentro de 3 pontos percentuais da fracao sem deriva (theta e cego a deriva linear por construcao; "nao discrimina" passa de ausencia de evidencia a propriedade medida). NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Montagem por cientifico-T262-s1 (etapa 0): re-medicao computacional (potencia de theta_lin com deriva injetada), sem afirmacao de novidade matematica; portao de precedencia nao se aplica. Todos os .cpp declarados nesta tabela antes do primeiro build (OP-921). Scratch em tmpdir; g++; sem python; sem git add/stash/checkout. Pre-registrar (sha256 LF) antes de compilar. Medir carga (OP-440). O nulo FIX e re-executado com driver estendido de T-255 (nulo-t255.inc) que injeta deriva por primo; o limiar p95D vem de T-255 stats_7/8 (0,28207 a 10^7; 0,18456 a 10^8) e e recomputado dos theta base. Declarar como a saturacao de theta_lin no teto 1,2000 da grade de alpha (OP-933) afeta a medida. Critério de morte (tarefa.md) aplicado como escrito. Se o criterio de morte disparar, entregue em resultado_entregue e deixe o revisor-critico praticar a transicao terminal.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
