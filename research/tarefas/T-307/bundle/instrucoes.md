---
id: bundle:e0be0011-40f4-49f6-91b5-8f5d0f568519:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:e0be0011-40f4-49f6-91b5-8f5d0f568519
---

# Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-27: 'Consertar OP-1018'. Contexto: research/oportunidades/OP-1018-oportunidades-js-encerrar-aceita-qualquer-estado-de-origem-a.md, research/governanca/papeis/revisor-integrador.md (secao 1, aceita->encerrada), os .log.md das quatro OPs. Entregar diffs na outbox (nao editar a ferramenta no lugar); quem instala e o revisor-integrador. Se a norma for ambigua, nao decidir a norma: entregar as duas leituras e o diff para a mais estrita, e marcar a decisao como do planejador ou do dono. oportunidades.js nao e nivel 3 (ARQUIVOS_N3 em catraca-normativa.js:64-71). Nao modificar README, AGENTS, MANIFESTO, OBJETIVOS, validar.js, catraca-normativa.js. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras; scripts em arquivo.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
