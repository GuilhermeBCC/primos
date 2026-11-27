---
id: bundle:d76c10b6-9f87-431c-8ad9-9f1b461bee7a:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:d76c10b6-9f87-431c-8ad9-9f1b461bee7a
---

# Instrucoes

Ordem do dono (Guilherme) em chat 2026-11-27: Fazer Z-109. Contexto: research/zeladoria/Z-109-falta-subcomando-oportunidades-js-aceitar-e-tarefas-js-creat.md, research/oportunidades/OP-1018-*.md (Decisao, leitura C), research/ferramentas/oportunidades.js (sem-desfecho por volta da linha 500 e 656; encerrar e ORIGENS_QUE_ENCERRAM na 372), research/testes/operacao.test.js (teste T-307 como molde). Entregar diffs na outbox, nao editar a ferramenta nem o protocolo no lugar; quem instala e o revisor-integrador. Rodar a suite com o diff aplicado numa copia e relatar contagens com o comando. oportunidades.js nao e nivel 3. Nao modificar README, AGENTS, MANIFESTO, OBJETIVOS, validar.js, catraca-normativa.js. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras; scripts em arquivo.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
