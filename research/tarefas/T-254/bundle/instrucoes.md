---
id: bundle:440b1f86-3dfb-4e9d-b0ae-48f3de1a3b8e:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:440b1f86-3dfb-4e9d-b0ae-48f3de1a3b8e
---

# Instrucoes

Proposta pelo executor de T-253, confirmada por critico-T253-s1. Motivo declarado: o executor de T-253 recebeu a informacao de que T-249 usou o mesmo nulo de T-245 (nulo-main.inc com sm_state=seed*G+12345, replicas correlacionadas, OP-931); T-253 mediu que, a 10^7 e 10^8, o p95 correlacionado (M=40) de T-245 ficou ACIMA do p95 FIX (razao 1,1008 e 1,2512; stats comparacao.txt, compara-t253.js), isto e, o defeito de semente nao tem sinal fixo; nao se pode assumir que o p95 de T-249 erre para o lado conservador. T-249 nao foi lido nesta tarefa (fora do bundle, Exclusoes do manifesto): a proposta nao afirma nada sobre o conteudo de T-249. CRITERIO DE MORTE: falha se alguma variante de T-249 que hoje fica fora do nulo (acima do p95 correlacionado) cair dentro do p95 tipo 7 de FIX com M>=1000, ou se, ao contrario, a estatistica ficar acima do p95 de FIX em escala onde T-249 a deu como dentro do nulo; a tarefa falha (nao reavalia nada) se a estatistica de T-249 nao puder ser reproduzida por seed 0 em 8 decimais NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Montagem por cientifico-T254-s1 (etapa 0): re-medicao computacional, sem afirmacao de novidade matematica; portao de precedencia nao se aplica. Todos os .cpp declarados nesta tabela antes do primeiro build (OP-921). Scratch em tmpdir. Pre-registrar (sha256 LF) antes de compilar. Medir carga (OP-440). O nulo FIX e re-executado (nao reaproveitado de T-253, que esta devolvida/mutavel); T-253 entra so como referencia cruzada. As variantes sao re-medidas pelo comp de T-249.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
