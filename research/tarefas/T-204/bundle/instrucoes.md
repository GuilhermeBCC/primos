---
id: bundle:e311528a-7615-4dd6-b31d-801fabf80ca0:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:e311528a-7615-4dd6-b31d-801fabf80ca0
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-770-*.md (reproduzida por agente-2 em 2026-09-24). Entradas: research/ferramentas/busca-literal.js (o `throw erro("CORPUS_VAZIO", ...)`, linha 508 por grep em 2026-09-24, que imprime so os caminhos pedidos), research/tarefas/T-188/bundle/arquivos/research/ferramentas/busca-literal.js como caso. Saidas: copia corrigida e teste na outbox, com o comando da OP antes e depois. Declare qual das duas saidas escolheu (nomear a raiz, ou resolver contra o cwd) e o efeito sobre copias ja congeladas em bundles, que nao mudam. NAO fazer: nao transformar CORPUS_VAZIO em sucesso silencioso (a recusa evita zero falso e deve continuar recusando); nao editar copias em bundle. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Nota da montagem (agente-4, 2026-09-25): a copia de busca-literal.js congelada em T-188 (T-188 concluida, portanto imutavel) tem o mesmo sha256 da ferramenta viva (31ed901c..., por sha256sum dos dois arquivos no instante da montagem, 37479 bytes cada por wc -c); lendo o codigo, o comportamento vem de `PROJECT_ROOT = path.resolve(__dirname, "..", "..")` (linha 85) usado como default de `projectRoot` em `buscar` (linha 496), e nao de divergencia entre as copias. A reproducao de OP-770 roda da raiz do repositorio com o comando literal da OP, que le research/tarefas/T-188/bundle/arquivos/research/ferramentas/busca-literal.js e research/tarefas/T-188/bundle/arquivos/research/evidencias/brain/C-074/evidencia.md; ambos estao congelados abaixo. O teste existente research/testes/busca-literal.test.js entra congelado; ele requer ../ferramentas/rg-em-lotes.js (linha 291), tambem congelado. package.json, test/run.js e AGENTS.md ficam fora (fora de research/ sem linha em propriedade.md): npm test e npm run research:preflight sao EXECUTADOS, nao lidos. Escreva o teste novo como arquivo proprio em outbox/codigo/ (node:test) apontando para a copia corrigida da outbox; a medicao antes/depois do criterio de morte pode usar copia temporaria da ferramenta em diretorio proprio da execucao, simulando a posicao de bundle.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
