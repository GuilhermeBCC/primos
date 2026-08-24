---
id: bundle:e7883c8c-87e4-4a93-98b9-c38fcc2b911b:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:e7883c8c-87e4-4a93-98b9-c38fcc2b911b
---

# Instrucoes

Proposta pelo executor de T-068, confirmada por agente-2. Motivo declarado: RES-T-067 secao 10.3 registra que o paralelismo por linha "e real e daria no maximo 12x nesta maquina" e que nunca foi medido, o nivel A rodou em 1 thread nas tres entregas (T-065, T-067 e T-068), e T-068 declarou no pre-registro que deixava essa alavanca de fora para nao fazer as duas leituras do braco 2 divergirem — a afirmacao de 12x segue sendo a unica linha do acervo sobre custo paralelo do nivel A e segue sem lastro medido CRITERIO DE MORTE: falha se o speedup medido ficar abaixo de 2x com 12 processos (o custo sequencial da recorrencia aditiva de Pascal domina e a alavanca do bundle de T-068 secao 4.1 nao existe na pratica), e falha tambem se qualquer rodada paralela devolver T diferente do T serial 150 070 250, caso em que o resultado e o T divergente e o numero de processos que o produziu NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
