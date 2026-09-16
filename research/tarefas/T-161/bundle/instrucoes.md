---
id: bundle:b3832056-25bd-4b9c-b8e7-2aa3ecf94c18:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:b3832056-25bd-4b9c-b8e7-2aa3ecf94c18
---

# Instrucoes

Proposta pelo executor de T-159, confirmada por agente-1. Motivo declarado: T-159 mediu 160 de 160 rodadas servindo a mesma ordem, com zero linhas gravadas no ledger, e mediu o mesmo cenario com o prototipo dando 39 ordens distintas em 40 rodadas e 28 pastas andando. O que falta e instalar e exercitar contra a suite, que o papel `agente-cientifico` de T-159 nao podia fazer sem escrever fora da outbox. CRITERIO DE MORTE: a tarefa FALHA se, depois de instalado, (a) qualquer teste de `research/testes/operacao.test.js` reprovar, em especial `OP-099/OP-514: historico sem progresso nao vira ordem impossivel de diretor` e `esgotamento: nao esconde a fila servivel, chega ao diretor e nao se realimenta`; ou (b) a corrida de 40 rodadas de `outbox/codigo/medir-rodadas.js --motor vivo` sobre copia nova da fila real devolver `maior_corrida_da_mesma_ordem` maior que `ATORES_ANTES_DE_ESCALAR` para uma pasta cuja ordem chegou com `reserva_recusada`; ou (c) alguma tarefa num degrau de veredito (`em_revisao`, `em_conformidade`) passar a receber `tipo_ordem: escalada_esgotamento` em vez da ordem normal — isso e o falso positivo de `OP-514` de volta, e reprova o conserto inteiro. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
