---
id: bundle:e39ef328-bea5-4ec9-ae9d-e21acc1d7fdf:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:e39ef328-bea5-4ec9-ae9d-e21acc1d7fdf
---

# Instrucoes

Objetivo: em tarefas.js, aceitar reivindicada -> reivindicada quando a lease de claim venceu e o ator e o dono dela (o mesmo que reivindicou), mantendo CLAIM_TTL_MS em 5 min e o teste de operacao.test.js linha 230 intacto. Texto integral em bundle/tarefa.md.

PRE-CONDICAO: antes de implementar, comparar a opcao nova (variante B) com BASE/R1a/R1b/R2/A pelos mesmos 10 pares do harness comparar_opcoes_t273.js, com criterio pre-registrado (sha256) ANTES da comparacao. Nao reler T-273 alem do bundle.

CRITERIO DE MORTE (literal da tarefa): morre se, num teste automatizado, ator diferente do dono da lease vencida readquirir a claim, ou lease viva ser readquirida, ou se devolvida -> reivindicada -> executando com intervalo de 6 min nao chegar a executando, ou se a suite existente (198 testes de operacao.test.js) perder qualquer teste. O criterio de aceitacao MEDE: o executor deve tentar refutar tambem por caminho nao previsto (ex.: dono vencido contra reivindicacao concorrente, reivindicar por ator que julgou).

Implementacao: editar COPIA de tarefas.js em tmpdir, testar, so entao substituir; tarefas.js e nivel 3 (catraca-normativa.js: ancoras linhaInteira em tarefas.js devem permanecer; nao editar catraca-normativa.js nem AGENTS.md). Testes automatizados novos cobrindo os quatro casos do criterio de morte. Documentar via historico.js. Escrita autorizada: outbox/ e os arquivos de ferramenta/teste/doc citados na tarefa. NAO promover claim; NAO escrever em legacy/ nem em research/tarefas/T-325 ou T-328.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
