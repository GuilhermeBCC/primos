---
id: bundle:33a0b459-b342-449b-a51b-f8561d9fb92b:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:33a0b459-b342-449b-a51b-f8561d9fb92b
---

# Instrucoes

Oportunidades de origem: research/oportunidades/OP-721-*.md e research/oportunidades/OP-639-*.md. Mesmo arquivo e mesma familia de defeito (transicao que fecha ou congela tarefa sem o ator que a separacao exige), por isso uma tarefa so. Entradas: research/ferramentas/tarefas.js (EXIGEM_ATOR, linha 814 por grep em 2026-09-24; bloco QUORUM_INSUFICIENTE, linha 932, que le `status === "concluida" || status === "devolvida"`), research/testes/operacao.test.js (testes OP-081 e OP-714, que protegem a saida `bloqueada` de ator barrado por separacao). Saidas: na outbox, a copia corrigida de tarefas.js e os testes novos, com a medicao antes/depois numa raiz temporaria. tarefas.js esta em ARQUIVOS_ANCORADOS de catraca-normativa.js: a instalacao passa pelo quorum de nivel 3. NAO fazer: nao mexer nas rotas de quorum de nivel 3 que sao objeto de T-196 (OP-701), viva; nao mudar NEXT (arestas do grafo); nao reescrever eventos historicos com `ator: null`. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). CRITERIO DE MORTE: ver campo. Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
