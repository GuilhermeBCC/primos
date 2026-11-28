---
id: bundle:5ddc9576-4647-4d2e-b84b-f48324cf314b:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:5ddc9576-4647-4d2e-b84b-f48324cf314b
---

# Instrucoes

Decisao do dono (Guilherme) em chat 2026-11-27, texto literal: Sim, ligar OP à tarefa, respondendo a pergunta se decidia agora a parte (b) da Z-109 (tarefas.js create --oportunidade), que DEC-006 secao 6d/6e deixava aberta como acoplamento novo tarefas.js -> research/oportunidades/. A decisao autoriza esse acoplamento so para este ato. Nao decide o gancho de saida (quem move em_tarefa ao concluir, 6d) nem a faixa falhou/cancelada (6b). Contexto: research/zeladoria/Z-109-*.md, research/tarefas/T-308/ (molde recente), research/ferramentas/planejar.js marcarEmTarefa, research/ferramentas/oportunidades.js aceitarOportunidade. Verificar se tarefas.js esta em ARQUIVOS_N3 (research/ferramentas/catraca-normativa.js:64-71); se estiver, declarar e seguir o quorum que a catraca exigir. Entregar diffs na outbox, nao editar no lugar; quem instala e o revisor-integrador. Rodar node test/run.js < /dev/null com o diff numa copia (git archive HEAD; git -c core.autocrlf=false apply) e relatar contagens. Nao modificar README, AGENTS, MANIFESTO, OBJETIVOS, validar.js, catraca-normativa.js. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras; scripts em arquivo.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
