---
id: bundle:318c74d5-a61e-4ae8-91f1-c703ac544a60:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:318c74d5-a61e-4ae8-91f1-c703ac544a60
---

# Instrucoes

Objetivo: em tarefas.js, aceitar contexto_pronto -> executando (aresta nova) somente quando o ator e o signatario de contexto_pronto e nao e julgador, adquirindo a lease de execucao (EXECUCAO_CLAIM_TTL_MS) e imprimindo o token em linha propria. Texto integral em bundle/tarefa.md.

PRE-CONDICAO (RC-T-272 achado 2; propostas.md de T-272): ANTES de implementar, comparar com o rival nao excluido (elevar CLAIM_TTL_MS ou permitir renovar a lease de reivindicacao antes de executando), pelo criterio de menor mudanca que elimina OP-935/OP-937 sem enfraquecer guarda alguma (exclusividade, separacao de atores, montou===ator). O criterio de escolha e pre-registrado (sha256) ANTES da comparacao. Medir se o rival cobre tambem devolvida->reivindicada->executando.

DECLARACAO (OP-947): o bundle inclui RC-T-272, RES-T-272 (resultado.md) e PROP-T-272 (propostas.md) porque a proposta de origem ordenava; sem eles o criterio do achado 2 ficaria fora do bundle.

Implementacao: editar COPIA de tarefas.js em tmpdir, testar, so entao substituir; tarefas.js e nivel 3 (catraca-normativa.js: 2 ancoras linhaInteira em tarefas.js devem permanecer). Testes automatizados novos cobrindo os quatro casos do criterio de morte e devolvida->reivindicada->executando; suite existente deve passar. Documentar em FLUXO.md/papel via historico.js. Escrita autorizada: outbox/ e os arquivos de ferramenta/teste/doc citados na tarefa; NAO promover claim; NAO escrever em legacy/.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
