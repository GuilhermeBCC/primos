---
id: bundle:b711ec9a-fe62-411c-b77e-e324aa3fbea2:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:b711ec9a-fe62-411c-b77e-e324aa3fbea2
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-754-*.md (medida em T-179). Entradas: research/ferramentas/planejar.js linha 371 (`.slice(0, 400)`, grep em 2026-09-24), research/testes/planejar.test.js. Saidas: copia corrigida e teste na outbox, com um caso acima e um abaixo do limite. NAO fazer: nao reescrever o `## Objetivo` de tarefas ja criadas (sao historico); nao mudar tituloDeTarefa nem o criterio de morte gravado. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Nota da montagem (agente-1, 2026-09-25): planejar.js linha 371 grava `objective: (op.oportunidade || op.titulo).split(<quebra de linha>).join(" ").slice(0, 400)` (sed -n 371p). createTask em tarefas.js faz `String(input.objective || input.title || "").trim()` (linha 1032) e o parse de volta le `## Objetivo` ate `## Instrucoes` (linha 1096); o conserto nao pode produzir texto que quebre esse parse. "Identico ao de hoje" abaixo do limite significa: para entrada de ate 400 caracteres depois do join, o objective novo e byte a byte igual ao antigo. O caso real acima do limite e T-179 (objetivo gerado de OP-694, ambos no bundle). Os testes novos vao em outbox/codigo/ como arquivo proprio com node:test.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
