---
id: bundle:63e25748-dc3d-4587-94ac-016fcb14e911:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:63e25748-dc3d-4587-94ac-016fcb14e911
---

# Instrucoes

VOLTA 2 de T-159, com o contrato REESCOPADO pelo diretor no evento 000010 (2026-09-07T01:49:33.653Z) e a tarefa reaberta no evento 000011. O objetivo e o do `## Objetivo` de tarefa.md HOJE, nao o do evento 000001: publicar a versao corrigida de `outbox/resultado.md`, cujo veredito de topo seja derivavel das tabelas que a propria entrega publica. ESCOPO: aplicar os MENORES CONSERTOS ja nomeados, item a item, pelos dois pareceres abertos — `RC-T-159` (6 achados: 1 bloqueante, 2 maiores, 3 menores) e `RC-T-159-r2` (3 achados, em especial o achado 1, que diz que `executando` e `reivindicada` ficam SEM FREIO com o conserto proposto, que essa e a faixa que `OP-626` nomeou, e que instalar o prototipo NAO fecha `OP-626`). Aplicar o conserto que o parecer nomeia, nao um maior nem um seu; discordancia se registra no motivo da transicao de entrega, nao se aplica calada nem se ignora. NAO HA MEDICAO NOVA A FAZER, e isso e contrato: o criterio de morte 3 do contrato reescopado diz que, se fechar qualquer um dos nove achados exigir rodada de medicao nova, a premissa do reescopo caiu, a tarefa FALHA e volta ao diretor em vez de crescer. Por isso este bundle e pequeno de proposito: ele congela os dois pareceres, a outbox atual inteira (o objeto do conserto), o contrato reescopado, os dois eventos que o justificam, `OP-626`, `T-161` e a mesma base normativa e de codigo da volta 1. RECONTAGEM DE ARTEFATO JA PUBLICADO NAO E MEDICAO NOVA: recomputar `abaixoDaFaixaDeExecucao` do gerador entregue sobre as linhas ja publicadas de `rodadas-V1.json`/`rodadas-V2.json` le dados congelados e nao roda `despertar` nenhuma vez — foi o que o proprio diretor fez no evento 000010. RE-RODAR o gerador, sim, seria medicao nova E seria pior que o defeito: as corridas V1/V2 rodaram sobre copias em scratchpad (`resumo.root` aponta para `.../scratchpad/V1-research/tarefas` e `.../V2-research/tarefas`) que nao existem mais, e a fila viva mudou; re-rodar produziria OUTRO dataset com os mesmos nomes de arquivo, quebrando os `sha256` publicados e trocando a evidencia por baixo dos dois pareceres. A alternativa que o proprio parecer oferece — marcar o campo como obsoleto dentro do JSON — preserva as linhas medidas. PROIBIDO: instalar o conserto (isso e `T-161`); medir de novo; promover claim; classificar; escrever fora de `research/tarefas/T-159/outbox/`; editar os pareceres, `OP-626`, `OP-632`, `T-161` ou `despertar.js`; encerrar `OP-626`. Usar as 113 rodadas de `rodadas-V2b.json` como satisfacao do criterio 3, omitir que `executando`/`reivindicada` ficam sem freio, ou afirmar que o conserto fecha `OP-626` fazem a tarefa falhar pelo item 4 do criterio novo. Criterio de aceitacao: a entrega declara o que corrigiu, achado a achado, o que decidiu sobre a regeneracao dos JSON e por que, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
